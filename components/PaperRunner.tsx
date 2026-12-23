"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { MCQ, QA } from "@/lib/types";
import { useStore, type AttemptState } from "@/lib/store";
import { scoreSelfAssessment, claimAssessment } from "@/lib/selfAssessment";
import { MAX_STUDENT_ANSWER_CHARS, requestAiMark, type AiMarkResult } from "@/lib/aiMark";
import { optionOrder } from "@/lib/optionOrder";
import { shouldHideVoiceAnswer } from "@/lib/useSpeechToText";
import { InlineMd, MarkdownLite } from "./MarkdownLite";
import { AskAI } from "./AskAI";
import { VoiceAnswerButton } from "./VoiceAnswerButton";
import { PhotoAnswerButton } from "./PhotoAnswerButton";

type Props = {
  storageKey: string;
  title: string;
  /** Used to build "back to the guide" links and namespace stars. */
  topicId?: string;
  /** Build an href for a guide reference, or undefined to hide the link. */
  guideHref?: (guideRef: string) => string | undefined;
  onProgress?: () => void;
} & (
  | { kind: "mcq"; questions: MCQ[] }
  | { kind: "qa"; questions: QA[] }
);

export function PaperRunner(props: Props) {
  const { activeProfile } = useStore();
  // A different profile or paper starts a distinct attempt and transient question state.
  return <PaperAttempt key={`${activeProfile?.id ?? "guest"}:${props.storageKey}:${props.kind}`} {...props} />;
}

function computeAttemptPct(
  kind: "mcq" | "qa",
  questions: (MCQ | QA)[],
  ans: Record<string, number | string>,
  scs: Record<string, number>,
): number {
  if (!questions.length) return 0;
  let pts = 0;
  for (const item of questions) {
    if (kind === "mcq") {
      const a = ans[item.id];
      if (typeof a === "number" && a === (item as MCQ).answerIndex) pts += 1;
    } else {
      const s = scs[item.id];
      if (s !== undefined) {
        if (s >= 0.75) pts += 1;
        else if (s >= 0.33) pts += 0.5;
      }
    }
  }
  return Math.round((pts / questions.length) * 100);
}

function PaperAttempt(props: Props) {
  const { storageKey, title, guideHref, kind, questions } = props;
  const { attempts, paperBest, saveAttempt, clearAttempt, recordPaperBest, award, recordResult } = useStore();
  const [initialAttempt] = useState(() => attempts[storageKey]);

  const [index, setIndex] = useState(() => Math.max(0, Math.min(initialAttempt?.index ?? 0, questions.length - 1)));
  const [answers, setAnswers] = useState<Record<string, number | string>>(() => initialAttempt?.answers ?? {});
  const [scores, setScores] = useState<Record<string, number>>(() => initialAttempt?.scores ?? {});
  const [completed, setCompleted] = useState(initialAttempt?.completed ?? false);

  // Per-question transient UI state (not persisted).
  const [selected, setSelected] = useState<number | null>(null); // current MCQ choice
  const [draft, setDraft] = useState(""); // current QA textarea
  const [showHint, setShowHint] = useState(false);
  const [checked, setChecked] = useState(false); // current question has been checked
  const [showSummary, setShowSummary] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [selfMarks, setSelfMarks] = useState<boolean[]>([]);
  const [marking, setMarking] = useState(false);
  const [aiResults, setAiResults] = useState<Record<string, AiMarkResult>>(() => initialAttempt?.aiResults ?? {});
  const [fallbackReasons, setFallbackReasons] = useState<Record<string, string>>({});
  const claimedResults = useRef(new Set<string>());
  const markReqId = useRef(0);

  // ---- persist on change ----
  const persist = useCallback(
    (next: Partial<AttemptState>) => {
      saveAttempt(storageKey, {
        index,
        answers,
        scores,
        ...(Object.keys(aiResults).length > 0 ? { aiResults } : {}),
        completed,
        updatedAt: Date.now(),
        ...next,
      });
    },
    [saveAttempt, storageKey, index, answers, scores, aiResults, completed],
  );

  const q = questions[index];

  // Restore committed state before rendering a different question or result.
  // Updating this component's state in a guarded render avoids an extra effect
  // render with the previous question's draft/selection visible.
  const committed = q ? answers[q.id] : undefined;
  const score = q ? scores[q.id] : undefined;
  const [visible, setVisible] = useState<{ id?: string; committed?: number | string; score?: number }>({});
  if (q && (visible.id !== q.id || visible.committed !== committed || visible.score !== score)) {
    setVisible({ id: q.id, committed, score });
    setShowHint(false);
    setSelfMarks(kind === "qa" ? (q as QA).markScheme.map(() => false) : []);
    setSelected(kind === "mcq" && typeof committed === "number" ? committed : null);
    setDraft(kind === "qa" && typeof committed === "string" ? committed : "");
    setChecked(kind === "mcq" ? typeof committed === "number" : typeof committed === "string");
  }

  const go = (i: number) => {
    if (marking || i < 0 || i >= questions.length) return;
    setIndex(i);
    persist({ index: i });
    props.onProgress?.();
  };

  // ---- per-question status for the navigator ----
  const statusOf = useCallback(
    (qi: number): "unanswered" | "correct" | "partial" | "incorrect" => {
      const item = questions[qi];
      if (kind === "mcq") {
        const a = answers[item.id];
        if (typeof a !== "number") return "unanswered";
        return a === (item as MCQ).answerIndex ? "correct" : "incorrect";
      } else {
        const s = scores[item.id];
        if (s === undefined) return "unanswered";
        if (s >= 0.75) return "correct";
        if (s >= 0.33) return "partial";
        return "incorrect";
      }
    },
    [answers, scores, kind, questions],
  );

  const answeredCount = useMemo(
    () => questions.filter((_, i) => statusOf(i) !== "unanswered").length,
    [questions, statusOf],
  );

  // ---- checking an MCQ ----
  function checkMcq() {
    if (selected === null) return;
    const mcq = q as MCQ;
    if (!claimAssessment(claimedResults.current, mcq.id, answers[mcq.id] !== undefined)) return;
    const nextAnswers = { ...answers, [mcq.id]: selected };
    setAnswers(nextAnswers);
    setChecked(true);
    const isRight = selected === mcq.answerIndex;
    recordResult(mcq.id, isRight);
    if (isRight) {
      award(`ans:${storageKey}:${mcq.id}`, 1);
    }
    recordPaperBest?.(storageKey, computeAttemptPct(kind, questions, nextAnswers, scores));
    saveAttempt(storageKey, { index, answers: nextAnswers, scores, ...(Object.keys(aiResults).length > 0 ? { aiResults } : {}), completed, updatedAt: Date.now() });
    props.onProgress?.();
  }

  // Written answers are marked by AI against the official mark scheme.
  // Falls back to self-marking if AI marking is unavailable or rate-limited.
  async function checkQa() {
    if (checked || marking || !draft.trim() || draft.length > MAX_STUDENT_ANSWER_CHARS) return;
    const qa = q as QA;
    const qaId = qa.id;
    const answerText = draft.trim();
    const reqId = ++markReqId.current;
    setMarking(true);

    const res = await requestAiMark({
      questionId: qaId,
      question: qa.question,
      marks: qa.marks,
      markScheme: qa.markScheme,
      modelAnswer: qa.modelAnswer,
      studentAnswer: answerText,
      level: "Year 8 Science",
    });

    if (markReqId.current !== reqId) return;
    setMarking(false);

    if (res.ok) {
      const result = res.result;
      const coverage = result.marks > 0 ? Math.max(0, Math.min(1, result.awarded / result.marks)) : 0;
      const nextAnswers = { ...answers, [qaId]: answerText };
      const nextScores = { ...scores, [qaId]: coverage };
      const nextAiResults = { ...aiResults, [qaId]: result };
      setAiResults(nextAiResults);
      setFallbackReasons((prev) => {
        if (!(qaId in prev)) return prev;
        const next = { ...prev };
        delete next[qaId];
        return next;
      });
      setAnswers(nextAnswers);
      setScores(nextScores);
      setChecked(true);
      if (claimAssessment(claimedResults.current, qaId, scores[qaId] !== undefined)) {
        const isCorrect = result.verdict === "full" || coverage >= 0.75;
        const isPartial = !isCorrect && (result.verdict === "partial" || coverage >= 0.33);
        recordResult(qaId, isCorrect);
        if (isCorrect) award(`ans:${storageKey}:${qaId}`, 2);
        else if (isPartial) award(`ans:${storageKey}:${qaId}`, 1);
      }
      recordPaperBest?.(storageKey, computeAttemptPct(kind, questions, nextAnswers, nextScores));
      saveAttempt(storageKey, { index, answers: nextAnswers, scores: nextScores, aiResults: nextAiResults, completed, updatedAt: Date.now() });
      props.onProgress?.();
      return;
    }

    const reason =
      res.code === "rate_limited"
        ? "Mark it yourself — daily AI marking limit reached."
        : "Mark it yourself — AI marking is unavailable right now.";
    setFallbackReasons((prev) => ({ ...prev, [qaId]: reason }));
    const nextAnswers = { ...answers, [qaId]: answerText };
    setAnswers(nextAnswers);
    setChecked(true);
    saveAttempt(storageKey, { index, answers: nextAnswers, scores, ...(Object.keys(aiResults).length > 0 ? { aiResults } : {}), completed, updatedAt: Date.now() });
  }

  function submitQaAssessment() {
    const qa = q as QA;
    if (!checked || !claimAssessment(claimedResults.current, qa.id, scores[qa.id] !== undefined)) return;
    const result = scoreSelfAssessment(selfMarks);
    const nextScores = { ...scores, [qa.id]: result.coverage };
    setScores(nextScores);
    recordResult(qa.id, result.verdict === "correct");
    if (result.verdict === "correct") award(`ans:${storageKey}:${qa.id}`, 2);
    else if (result.verdict === "partial") award(`ans:${storageKey}:${qa.id}`, 1);
    recordPaperBest?.(storageKey, computeAttemptPct(kind, questions, answers, nextScores));
    saveAttempt(storageKey, { index, answers, scores: nextScores, ...(Object.keys(aiResults).length > 0 ? { aiResults } : {}), completed, updatedAt: Date.now() });
    props.onProgress?.();
  }

  function finish() {
    const fullyAnswered = questions.length > 0 && answeredCount === questions.length;
    setCompleted(fullyAnswered);
    setShowSummary(true);
    if (answeredCount > 0) {
      recordPaperBest?.(storageKey, computeAttemptPct(kind, questions, answers, scores));
    }
    if (fullyAnswered) award(`done:${storageKey}`, 10);
    saveAttempt(storageKey, { index, answers, scores, ...(Object.keys(aiResults).length > 0 ? { aiResults } : {}), completed: fullyAnswered, updatedAt: Date.now() });
  }

  const hasAnyProgress =
    Object.keys(answers).length > 0 || Object.keys(scores).length > 0 || completed;

  function handleConfirmReset() {
    const bestPct = answeredCount > 0 ? computeAttemptPct(kind, questions, answers, scores) : undefined;
    clearAttempt?.(storageKey, bestPct);
    claimedResults.current.clear();
    markReqId.current += 1;
    setIndex(0);
    setAnswers({});
    setScores({});
    setCompleted(false);
    setSelected(null);
    setDraft("");
    setShowHint(false);
    setChecked(false);
    setMarking(false);
    setAiResults({});
    setFallbackReasons({});
    setShowSummary(false);
    setConfirmReset(false);
    setSelfMarks(kind === "qa" && questions[0] ? (questions[0] as QA).markScheme.map(() => false) : []);
    setVisible({});
    props.onProgress?.();
  }

  if (!questions.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        These questions are being prepared. Check back soon!
      </div>
    );
  }
  if (!q) return null;

  const navColor: Record<string, string> = {
    unanswered: "bg-slate-100 text-slate-500 hover:bg-slate-200",
    correct: "bg-emerald-500 text-white",
    partial: "bg-amber-400 text-white",
    incorrect: "bg-rose-500 text-white",
  };

  const guideTo = q.guideRef && guideHref ? guideHref(q.guideRef) : undefined;

  return (
    <div className="space-y-4">
      {/* header + progress */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          {paperBest?.[storageKey] !== undefined && (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
              Best: {paperBest[storageKey]}%
            </span>
          )}
          <span>
            Answered <span className="font-semibold text-slate-700">{answeredCount}</span> / {questions.length}
          </span>
          {hasAnyProgress && !confirmReset && (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              ↺ Reset &amp; redo
            </button>
          )}
        </div>
      </div>

      {confirmReset && (
        <div
          role="alertdialog"
          aria-label="Confirm paper reset"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-950"
        >
          <p className="min-w-0 flex-1">
            Clear your answers for <strong>{title}</strong>? Your best score stays in My Progress.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleConfirmReset}
              className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Confirm reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* question navigator */}
      <div className="nav-scroll flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={`relative h-8 w-8 shrink-0 rounded-lg text-sm font-semibold transition ${navColor[statusOf(i)]} ${
              i === index ? "ring-2 ring-offset-2 ring-indigo-500" : ""
            }`}
            aria-label={`Go to question ${i + 1}`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* the question card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            Question {index + 1} of {questions.length}
          </span>
          {kind === "qa" && (
            <span className="text-xs font-medium text-slate-400">{(q as QA).marks} marks</span>
          )}
        </div>

        <p className="mb-4 text-lg font-medium text-slate-900">{q.question}</p>

        {kind === "mcq" ? (
          <McqBody
            mcq={q as MCQ}
            selected={selected}
            checked={checked}
            onSelect={setSelected}
          />
        ) : (
          <QaBody
            draft={draft}
            checked={checked}
            marking={marking}
            onChange={setDraft}
            selfMarks={selfMarks}
            onMarkChange={(i, value) => setSelfMarks((marks) => marks.map((mark, j) => j === i ? value : mark))}
            onSubmit={submitQaAssessment}
            savedCoverage={scores[q.id]}
            aiResult={aiResults[q.id] ?? attempts[storageKey]?.aiResults?.[q.id]}
            fallbackReason={fallbackReasons[q.id]}
            qa={q as QA}
          />
        )}

        {/* hint */}
        <div className="mt-4">
          {!showHint ? (
            <button
              onClick={() => setShowHint(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-700 hover:bg-amber-100"
            >
              💡 Show hint
            </button>
          ) : (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
              <span className="font-semibold">Hint: </span>
              <InlineMd text={q.hint} />
            </div>
          )}
        </div>

        {/* check button + feedback */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {kind === "mcq" ? (
            <button
              onClick={checkMcq}
              disabled={selected === null || checked}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {checked ? "Answer checked" : "Check answer"}
            </button>
          ) : (
            <button
              onClick={checkQa}
              disabled={checked || marking || draft.trim().length === 0 || draft.length > MAX_STUDENT_ANSWER_CHARS}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {marking ? "Marking…" : checked ? (aiResults[q.id] ?? attempts[storageKey]?.aiResults?.[q.id] ? "Marked ✓" : "Compare below") : "Mark my answer"}
            </button>
          )}

          {guideTo && (
            <Link
              href={guideTo}
              className="text-sm font-medium text-indigo-600 underline-offset-2 hover:underline"
            >
              📖 Back to the guide
            </Link>
          )}
        </div>

        {/* MCQ explanation */}
        {kind === "mcq" && checked && (
          <div
            className={`mt-4 rounded-xl border p-4 text-sm ${
              selected === (q as MCQ).answerIndex
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-800"
            }`}
          >
            <p className="mb-1 font-bold">
              {selected === (q as MCQ).answerIndex ? "✅ Correct!" : "🔴 Not quite."}{" "}
              {selected !== (q as MCQ).answerIndex && (
                <span className="font-normal">
                  The answer is <strong>{(q as MCQ).options[(q as MCQ).answerIndex]}</strong>.
                </span>
              )}
            </p>
            <p className="font-normal"><InlineMd text={(q as MCQ).explanation} /></p>
          </div>
        )}

        {/* AI tutor — available once the answer has been checked */}
        {checked && (
          <div className="mt-3">
            <AskAI
              topic={title}
              context={
                kind === "mcq"
                  ? `Question: ${(q as MCQ).question}\nCorrect answer: ${(q as MCQ).options[(q as MCQ).answerIndex]}\nExplanation: ${(q as MCQ).explanation}`
                  : `Question: ${(q as QA).question}\nModel answer: ${(q as QA).modelAnswer}`
              }
              presets={[
                { kind: "why", label: "Explain why" },
                { kind: "example", label: "Give an example" },
              ]}
              buttonLabel="✨ Still confused? Ask the AI tutor"
              placeholder="Ask why, or anything about this question…"
            />
          </div>
        )}
      </div>

      {/* footer nav */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => go(index - 1)}
          disabled={marking || index === 0}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 font-medium text-slate-600 disabled:opacity-40"
        >
          ← Previous
        </button>
        <button
          onClick={finish}
          disabled={marking}
          className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-40"
        >
          Finish & see score
        </button>
        <button
          onClick={() => go(index + 1)}
          disabled={marking || index === questions.length - 1}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 font-medium text-slate-600 disabled:opacity-40"
        >
          Next →
        </button>
      </div>

      {showSummary && (
        <SummaryCard
          title={title}
          questions={questions}
          selfAssessed={kind === "qa" && Object.keys(fallbackReasons).length > 0 && Object.keys(aiResults).length === 0}
          statusOf={statusOf}
          onClose={() => setShowSummary(false)}
          onReset={handleConfirmReset}
          onReview={(i) => {
            setShowSummary(false);
            go(i);
          }}
        />
      )}
    </div>
  );
}

function McqBody({
  mcq,
  selected,
  checked,
  onSelect,
}: {
  mcq: MCQ;
  selected: number | null;
  checked: boolean;
  onSelect: (i: number) => void;
}) {
  // Options are shown in a per-question order; `i` stays the authored index.
  return (
    <div className="space-y-2">
      {optionOrder(mcq).map((i, position) => {
        const opt = mcq.options[i];
        const isSel = selected === i;
        const isCorrect = i === mcq.answerIndex;
        let cls = "border-slate-200 bg-white hover:border-indigo-300";
        if (checked) {
          if (isCorrect) cls = "border-emerald-400 bg-emerald-50";
          else if (isSel) cls = "border-rose-400 bg-rose-50";
          else cls = "border-slate-200 bg-white opacity-70";
        } else if (isSel) {
          cls = "border-indigo-500 bg-indigo-50";
        }
        return (
          <button
            key={i}
            onClick={() => !checked && onSelect(i)}
            disabled={checked}
            className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition ${cls}`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-sm font-bold text-slate-600">
              {String.fromCharCode(65 + position)}
            </span>
            <span className="text-slate-800">{opt}</span>
            {checked && isCorrect && <span className="ml-auto">✅</span>}
            {checked && isSel && !isCorrect && <span className="ml-auto">❌</span>}
          </button>
        );
      })}
    </div>
  );
}

function QaBody({
  draft,
  checked,
  marking,
  onChange,
  selfMarks,
  onMarkChange,
  onSubmit,
  savedCoverage,
  aiResult,
  fallbackReason,
  qa,
}: {
  draft: string;
  checked: boolean;
  marking: boolean;
  onChange: (v: string) => void;
  selfMarks: boolean[];
  onMarkChange: (i: number, value: boolean) => void;
  onSubmit: () => void;
  savedCoverage: number | undefined;
  aiResult: AiMarkResult | undefined;
  fallbackReason: string | undefined;
  qa: QA;
}) {
  const submitted = savedCoverage !== undefined;
  const verdictBanner =
    aiResult?.verdict === "full"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
      : aiResult?.verdict === "partial"
        ? "border-amber-200 bg-amber-50 text-amber-900"
        : "border-rose-200 bg-rose-50 text-rose-900";
  const verdictEmoji =
    aiResult?.verdict === "full" ? "✅" : aiResult?.verdict === "partial" ? "🟡" : "🔴";

  return (
    <div className="space-y-4">
      <div>
        <textarea
          value={draft}
          onChange={(e) => onChange(e.target.value)}
          disabled={checked || marking}
          rows={5}
          aria-label="Your original written answer"
          placeholder="Write your answer here…"
          className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 disabled:opacity-75"
        />
        {!checked && (
          <PhotoAnswerButton
            value={draft}
            onText={onChange}
            question={qa.question}
            disabled={marking}
            resetKey={qa.id}
          >
            <VoiceAnswerButton
              value={draft}
              onText={onChange}
              disabled={marking}
              hidden={shouldHideVoiceAnswer(qa)}
              resetKey={qa.id}
            />
          </PhotoAnswerButton>
        )}
        {!checked && draft.length > 0 && (
          <p
            role={draft.length > MAX_STUDENT_ANSWER_CHARS ? "alert" : undefined}
            aria-live={draft.length >= Math.floor(MAX_STUDENT_ANSWER_CHARS * 0.8) ? "polite" : undefined}
            className={`mt-1 text-right text-xs ${
              draft.length > MAX_STUDENT_ANSWER_CHARS
                ? "font-bold text-rose-600"
                : draft.length >= Math.floor(MAX_STUDENT_ANSWER_CHARS * 0.8)
                  ? "font-semibold text-amber-700"
                  : "text-slate-400"
            }`}
          >
            {draft.length > MAX_STUDENT_ANSWER_CHARS
              ? `${draft.length.toLocaleString()} / ${MAX_STUDENT_ANSWER_CHARS.toLocaleString()} characters — ${(draft.length - MAX_STUDENT_ANSWER_CHARS).toLocaleString()} over the limit (shorten before submitting)`
              : draft.length >= Math.floor(MAX_STUDENT_ANSWER_CHARS * 0.8)
                ? `${draft.length.toLocaleString()} / ${MAX_STUDENT_ANSWER_CHARS.toLocaleString()} characters (approaching limit)`
                : `${draft.length.toLocaleString()} / ${MAX_STUDENT_ANSWER_CHARS.toLocaleString()} characters`}
          </p>
        )}
      </div>

      {marking && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-800"
        >
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-indigo-300 border-t-indigo-600" />
          <span>Marking…</span>
        </div>
      )}

      {checked && aiResult && (
        <div className="space-y-3">
          {/* 1. Score */}
          <div className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-4 ${verdictBanner}`}>
            <p className="text-base font-bold">
              {verdictEmoji} Score: {aiResult.awarded} / {aiResult.marks} {aiResult.marks === 1 ? "mark" : "marks"}
            </p>
            <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
              AI marked
            </span>
          </div>

          {/* 2. Per-point mark scheme breakdown */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="mb-2 text-sm font-bold text-slate-700">Mark scheme</p>
            <ul className="space-y-2.5 text-sm">
              {aiResult.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    aria-label={pt.awarded ? "Awarded" : "Not awarded"}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      pt.awarded
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {pt.awarded ? "✓" : "✕"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={pt.awarded ? "font-medium text-slate-900" : "text-slate-600"}>
                      {pt.point}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{pt.reason}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Feedback */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800">
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-indigo-600">Feedback</p>
            <p>{aiResult.feedback}</p>
          </div>

          {/* 4. Model answer */}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <p className="mb-1 text-sm font-bold text-indigo-800">Model answer</p>
            <MarkdownLite text={qa.modelAnswer} className="text-indigo-900/90" />
          </div>

          {/* 5. Watch out */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <span className="font-bold">Watch out: </span>
            {qa.commonError}
          </div>
        </div>
      )}

      {checked && !aiResult && (
        <div className="space-y-3">
          {!submitted && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              <strong>{fallbackReason || "Mark it yourself"}</strong> — compare your answer with the model
              and tick only the points your answer explained clearly.
            </p>
          )}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <p className="mb-1 text-sm font-bold text-indigo-800">Model answer</p>
            <MarkdownLite text={qa.modelAnswer} className="text-indigo-900/90" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="mb-2 text-sm font-bold text-slate-700">Mark scheme</p>
            <ul className="space-y-2 text-sm">
              {qa.markScheme.map((mp, i) => (
                <li key={i}>
                  {submitted ? (
                    <span>{mp.point}</span>
                  ) : (
                    <label className="flex cursor-pointer items-start gap-2">
                      <input
                        type="checkbox"
                        checked={selfMarks[i] ?? false}
                        onChange={(e) => onMarkChange(i, e.target.checked)}
                        className="mt-1"
                      />
                      <span>{mp.point}</span>
                    </label>
                  )}
                </li>
              ))}
            </ul>
          </div>
          {submitted ? (
            <p className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-sm text-indigo-900">
              Saved score: {Math.round((savedCoverage ?? 0) * qa.marks)} / {qa.marks}{" "}
              {qa.marks === 1 ? "mark" : "marks"}.
            </p>
          ) : (
            <button onClick={onSubmit} className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white">
              Save my self-assessment
            </button>
          )}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <span className="font-bold">Watch out: </span>
            {qa.commonError}
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  title,
  questions,
  selfAssessed,
  statusOf,
  onClose,
  onReset,
  onReview,
}: {
  title: string;
  questions: (MCQ | QA)[];
  selfAssessed: boolean;
  statusOf: (i: number) => "unanswered" | "correct" | "partial" | "incorrect";
  onClose: () => void;
  onReset: () => void;
  onReview: (i: number) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const correct = questions.filter((_, i) => statusOf(i) === "correct").length;
  const partial = questions.filter((_, i) => statusOf(i) === "partial").length;
  const pct = Math.round(((correct + partial * 0.5) / questions.length) * 100);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-xl animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2 text-5xl">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪"}</div>
        <h3 className="text-xl font-bold text-slate-900">{selfAssessed ? "Written practice score (unverified)" : "You scored"} {pct}%</h3>
        <p className="mt-1 text-slate-500">
          {correct} correct{partial > 0 ? `, ${partial} partial` : ""} out of {questions.length}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {questions.map((_, i) => {
            const s = statusOf(i);
            const c =
              s === "correct" ? "bg-emerald-500" : s === "partial" ? "bg-amber-400" : s === "incorrect" ? "bg-rose-500" : "bg-slate-200";
            return (
              <button
                key={i}
                onClick={() => onReview(i)}
                className={`h-7 w-7 rounded-md text-xs font-bold text-white ${c}`}
                title={`Review question ${i + 1}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        {confirming ? (
          <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-left text-sm text-amber-950">
            <p>
              Clear your answers for <strong>{title}</strong>? Your best score stays in My Progress.
            </p>
            <div className="mt-2.5 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onReset}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirm reset
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700"
            >
              Keep going
            </button>
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              ↺ Reset &amp; redo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

