"use client";

import { useMemo, useState } from "react";
import type { MCQ, Paper, QA } from "@/lib/types";
import { useStore, type AttemptState } from "@/lib/store";
import { PaperRunner } from "./PaperRunner";

type Selected =
  | { kind: "mcq"; paper: Paper<MCQ> }
  | { kind: "qa"; paper: Paper<QA> }
  | null;

function attemptPct(kind: "mcq" | "qa", questions: (MCQ | QA)[], attempt?: AttemptState): number | undefined {
  if (!attempt || !questions.length) return undefined;
  let answered = 0;
  let pts = 0;
  for (const item of questions) {
    if (kind === "mcq") {
      const a = attempt.answers[item.id];
      if (typeof a === "number") {
        answered += 1;
        if (a === (item as MCQ).answerIndex) pts += 1;
      }
    } else {
      const s = attempt.scores[item.id];
      if (s !== undefined) {
        answered += 1;
        if (s >= 0.75) pts += 1;
        else if (s >= 0.34) pts += 0.5;
      }
    }
  }
  if (answered === 0) return undefined;
  return Math.round((pts / questions.length) * 100);
}

function attemptHasWork(attempt?: AttemptState): boolean {
  if (!attempt) return false;
  return (
    attempt.completed ||
    Object.keys(attempt.answers).length > 0 ||
    Object.keys(attempt.scores).length > 0
  );
}

export function QuestionBank({
  mcqPapers,
  qaPapers,
  topicId,
  storagePrefix,
  guideHref,
}: {
  mcqPapers: Paper<MCQ>[];
  qaPapers: Paper<QA>[];
  topicId?: string;
  storagePrefix: string; // e.g. `bank:photosynthesis` or `exam`
  guideHref?: (ref: string) => string | undefined;
}) {
  const { attempts, clearAttempt, clearAttempts } = useStore();
  const [sel, setSel] = useState<Selected>(null);
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  const allEntries = useMemo(
    () => [
      ...mcqPapers.map((paper) => ({ kind: "mcq" as const, paper, key: `${storagePrefix}:${paper.id}` })),
      ...qaPapers.map((paper) => ({ kind: "qa" as const, paper, key: `${storagePrefix}:${paper.id}` })),
    ],
    [mcqPapers, qaPapers, storagePrefix],
  );

  const hasAnySaved = useMemo(
    () => allEntries.some((entry) => attemptHasWork(attempts[entry.key])),
    [allEntries, attempts],
  );

  function handleConfirmResetAll() {
    clearAttempts(
      allEntries.map((entry) => ({
        key: entry.key,
        bestPct: attemptPct(entry.kind, entry.paper.questions, attempts[entry.key]),
      })),
    );
    setConfirmResetAll(false);
  }

  if (sel) {
    const key = `${storagePrefix}:${sel.paper.id}`;
    return (
      <div className="space-y-4">
        <button
          onClick={() => setSel(null)}
          className="text-sm font-semibold text-indigo-600 hover:underline"
        >
          ← All papers
        </button>
        {sel.kind === "mcq" ? (
          <PaperRunner
            kind="mcq"
            questions={sel.paper.questions}
            storageKey={key}
            title={sel.paper.title}
            topicId={topicId}
            guideHref={guideHref}
          />
        ) : (
          <PaperRunner
            kind="qa"
            questions={sel.paper.questions}
            storageKey={key}
            title={sel.paper.title}
            topicId={topicId}
            guideHref={guideHref}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {allEntries.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">
              {allEntries.length} practice paper{allEntries.length === 1 ? "" : "s"}
            </span>
            <button
              type="button"
              disabled={!hasAnySaved}
              onClick={() => setConfirmResetAll(true)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-45"
            >
              ↺ {topicId ? "Reset all papers in this topic" : "Reset all papers"}
            </button>
          </div>
          {confirmResetAll && (
            <div
              role="alertdialog"
              aria-label="Confirm reset all papers"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-950"
            >
              <p className="min-w-0 flex-1">
                Clear your answers for all practice papers{topicId ? " in this topic" : ""}? Your best scores stay in My Progress.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmResetAll}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  Confirm reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetAll(false)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <PaperGroup
        title="Multiple-choice papers"
        emoji="🔘"
        kind="mcq"
        papers={mcqPapers}
        storagePrefix={storagePrefix}
        onOpen={(paper) => setSel({ kind: "mcq", paper })}
        onReset={(paper, key) =>
          clearAttempt(key, attemptPct("mcq", paper.questions, attempts[key]))
        }
      />
      <PaperGroup
        title="Written-answer papers"
        emoji="✍️"
        kind="qa"
        papers={qaPapers}
        storagePrefix={storagePrefix}
        onOpen={(paper) => setSel({ kind: "qa", paper })}
        onReset={(paper, key) =>
          clearAttempt(key, attemptPct("qa", paper.questions, attempts[key]))
        }
      />
    </div>
  );
}

function PaperGroup<Q extends MCQ | QA>({
  title,
  emoji,
  kind,
  papers,
  storagePrefix,
  onOpen,
  onReset,
}: {
  title: string;
  emoji: string;
  kind: "mcq" | "qa";
  papers: Paper<Q>[];
  storagePrefix: string;
  onOpen: (paper: Paper<Q>) => void;
  onReset: (paper: Paper<Q>, key: string) => void;
}) {
  if (!papers.length) return null;
  return (
    <section>
      <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
        <span>{emoji}</span> {title}
      </h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {papers.map((p) => {
          const key = `${storagePrefix}:${p.id}`;
          return (
            <PaperCard
              key={p.id}
              paper={p}
              kind={kind}
              storageKey={key}
              onOpen={() => onOpen(p)}
              onReset={() => onReset(p, key)}
            />
          );
        })}
      </div>
    </section>
  );
}

function PaperCard<Q extends MCQ | QA>({
  paper,
  kind,
  storageKey,
  onOpen,
  onReset,
}: {
  paper: Paper<Q>;
  kind: "mcq" | "qa";
  storageKey: string;
  onOpen: () => void;
  onReset: () => void;
}) {
  const { attempts, paperBest } = useStore();
  const [confirming, setConfirming] = useState(false);
  const attempt = attempts[storageKey];
  const best = paperBest[storageKey];
  const hasWork = attemptHasWork(attempt);

  const status = useMemo(() => {
    if (!attempt || !hasWork) return { label: "Not started", answered: 0 };
    const answered =
      kind === "mcq"
        ? Object.keys(attempt.answers).length
        : Math.max(Object.keys(attempt.answers).length, Object.keys(attempt.scores).length);
    return {
      label: attempt.completed ? "Completed ✓" : `In progress · Q${attempt.index + 1}`,
      answered,
    };
  }, [attempt, hasWork, kind]);

  const total = paper.questions.length;
  const pct = total ? Math.round((status.answered / total) * 100) : 0;

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-indigo-300 hover:shadow-md">
      <button type="button" onClick={onOpen} className="flex flex-1 flex-col text-left">
        <div className="flex w-full items-center justify-between gap-2">
          <span className="font-bold text-slate-900">{paper.title}</span>
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
            {total} Qs
          </span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span>{status.label}</span>
          {best !== undefined && (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">
              Best: {best}%
            </span>
          )}
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </button>

      {hasWork && !confirming && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
          >
            ↺ Reset &amp; redo
          </button>
        </div>
      )}

      {confirming && (
        <div
          role="alertdialog"
          aria-label={`Confirm reset for ${paper.title}`}
          className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950"
        >
          <p>
            Clear your answers for <strong>{paper.title}</strong>? Your best score stays in My Progress.
          </p>
          <div className="mt-2 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onReset();
                setConfirming(false);
              }}
              className="rounded-lg bg-rose-600 px-2.5 py-1 font-semibold text-white hover:bg-rose-700"
            >
              Confirm reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
