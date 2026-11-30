import type { QA } from "./types";

export type Verdict = "correct" | "partial" | "incorrect";

export interface QAResult {
  coverage: number; // 0..1
  verdict: Verdict;
  creditedPoints: boolean[]; // per mark point: was it credited?
  hitCount: number;
  total: number;
}

/**
 * Auto-assess a typed written answer against a mark scheme by keyword
 * coverage. This is deliberately generous: any keyword for a mark point
 * counts that point. It runs fully client-side (no LLM needed).
 */
/**
 * Lower-case and strip punctuation, keeping a decimal point that sits between two
 * digits so "0.04" stays one number. Applied to the answer AND to each keyword.
 */
function normalise(s: string): string {
  return s
    .toLowerCase()
    .replace(/(\d)\.(?=\d)/g, "$1\u0000")
    .replace(/[^a-z0-9\s\u0000]/g, " ")
    .replace(/\u0000/g, ".")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Word-ish boundary match: the keyword must start or end at a word boundary.
 * A keyword that starts/ends with a digit must not sit inside a longer number
 * (no digit or decimal point immediately before/after): "4" is not in "0.04", "14" or "4.5".
 */
export function keywordMatches(answer: string, keyword: string): boolean {
  const text = ` ${normalise(answer)} `;
  const k = normalise(keyword);
  if (!k) return false;
  const digitStart = /^\d/.test(k);
  const digitEnd = /\d$/.test(k);
  for (let i = text.indexOf(k); i >= 0; i = text.indexOf(k, i + 1)) {
    const before = text[i - 1] ?? " ";
    const after = text[i + k.length] ?? " ";
    if (before !== " " && after !== " ") continue;
    if (digitStart && /[\d.]/.test(before)) continue;
    if (digitEnd && /[\d.]/.test(after)) continue;
    return true;
  }
  return false;
}

export function gradeQA(qa: QA, answer: string): QAResult {
  const credited = qa.markScheme.map((mp) => mp.keywords.some((kw) => keywordMatches(answer, kw)));
  const hitCount = credited.filter(Boolean).length;
  const total = qa.markScheme.length || 1;
  const coverage = hitCount / total;
  let verdict: Verdict = "incorrect";
  if (coverage >= 0.75) verdict = "correct";
  else if (coverage >= 0.34) verdict = "partial";
  // Empty / trivially short answers are always incorrect.
  if (answer.trim().length < 3) {
    return { coverage: 0, verdict: "incorrect", creditedPoints: credited.map(() => false), hitCount: 0, total };
  }
  return { coverage, verdict, creditedPoints: credited, hitCount, total };
}

export const VERDICT_META: Record<Verdict, { label: string; emoji: string; className: string }> = {
  correct: { label: "Correct!", emoji: "✅", className: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  partial: { label: "Partially right", emoji: "🟡", className: "text-amber-700 bg-amber-50 border-amber-200" },
  incorrect: { label: "Needs work", emoji: "🔴", className: "text-rose-700 bg-rose-50 border-rose-200" },
};
