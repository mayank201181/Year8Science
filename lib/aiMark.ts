// Shared types, strict response validation, and client helper for /api/mark.

export const MAX_STUDENT_ANSWER_CHARS = 4000;

export interface AiMarkSchemePoint {
  point: string;
  keywords?: string[];
}

export interface AiMarkPointResult {
  point: string;
  awarded: boolean;
  reason: string;
}

export type AiMarkVerdict = "full" | "partial" | "none";

export interface AiMarkResult {
  awarded: number;
  marks: number;
  points: AiMarkPointResult[];
  verdict: AiMarkVerdict;
  feedback: string;
}

export interface AiMarkRequest {
  questionId?: string;
  question: string;
  marks: number;
  markScheme: AiMarkSchemePoint[];
  modelAnswer: string;
  studentAnswer: string;
  level?: string;
}

export type AiMarkCallResult =
  | { ok: true; result: AiMarkResult }
  | { ok: false; code: "rate_limited" | "no_key" | "failed"; error: string };

function extractJsonObject(raw: string): string | null {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  return candidate.slice(start, end + 1);
}

/**
 * Parse and strictly validate the AI examiner's JSON response against the
 * authoritative mark scheme and maximum mark count. Clamps awarded marks to 0..maxMarks.
 */
export function validateAiMarkResponse(
  rawText: string,
  markScheme: readonly AiMarkSchemePoint[],
  maxMarks: number,
): AiMarkResult | null {
  if (!Number.isFinite(maxMarks) || maxMarks < 1 || markScheme.length === 0) return null;
  const safeMax = Math.max(1, Math.min(30, Math.round(maxMarks)));
  const jsonStr = extractJsonObject(rawText);
  if (!jsonStr) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonStr);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  const obj = parsed as Record<string, unknown>;
  if (!Array.isArray(obj.points)) return null;

  const rawPoints = obj.points as Array<Record<string, unknown>>;
  if (rawPoints.length === 0) return null;

  const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
  const byNorm = new Map<string, Record<string, unknown>>();
  for (const rp of rawPoints) {
    if (rp && typeof rp === "object" && typeof rp.point === "string") {
      byNorm.set(norm(rp.point), rp);
    }
  }

  const points: AiMarkPointResult[] = [];
  for (let i = 0; i < markScheme.length; i++) {
    const official = markScheme[i];
    const match =
      (rawPoints.length === markScheme.length ? rawPoints[i] : undefined) ??
      byNorm.get(norm(official.point)) ??
      rawPoints[i];
    if (!match || typeof match !== "object" || typeof match.awarded !== "boolean") {
      return null;
    }
    const reasonRaw = typeof match.reason === "string" ? match.reason.trim() : "";
    points.push({
      point: official.point,
      awarded: match.awarded,
      reason: (reasonRaw || (match.awarded ? "Clearly stated in your answer." : "Not clearly shown in your answer.")).slice(0, 220),
    });
  }

  const pointsAwarded = points.filter((p) => p.awarded).length;
  let awarded: number;
  if (markScheme.length >= safeMax) {
    awarded = Math.max(0, Math.min(safeMax, pointsAwarded));
  } else if (typeof obj.awarded === "number" && Number.isFinite(obj.awarded)) {
    awarded = pointsAwarded === 0 ? 0 : Math.max(0, Math.min(safeMax, Math.round(obj.awarded)));
  } else {
    awarded = Math.max(0, Math.min(safeMax, pointsAwarded));
  }

  const verdict: AiMarkVerdict =
    awarded >= safeMax ? "full" : awarded > 0 ? "partial" : "none";

  const rawFeedback = typeof obj.feedback === "string" ? obj.feedback.trim() : "";
  const fallbackFeedback =
    verdict === "full"
      ? "Great work — you covered every mark-scheme point clearly."
      : verdict === "partial"
        ? "Good start — check the unticked mark-scheme points below to see what to add for full marks."
        : "Not quite there yet — compare your answer with the model answer and mark-scheme points below.";

  return {
    awarded,
    marks: safeMax,
    points,
    verdict,
    feedback: (rawFeedback || fallbackFeedback).slice(0, 500),
  };
}

/** Client-side call to POST /api/mark with timeout and safe fallback error codes. */
export async function requestAiMark(
  payload: AiMarkRequest,
  timeoutMs = 60000,
): Promise<AiMarkCallResult> {
  if (typeof fetch !== "function") {
    return { ok: false, code: "failed", error: "Fetch unavailable." };
  }
  if (payload.studentAnswer.length > MAX_STUDENT_ANSWER_CHARS) {
    return {
      ok: false,
      code: "failed",
      error: `Answer is too long (maximum ${MAX_STUDENT_ANSWER_CHARS} characters).`,
    };
  }
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch("/api/mark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller?.signal,
    });
    const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    if (!res.ok) {
      const code =
        res.status === 429 || data?.code === "rate_limited"
          ? "rate_limited"
          : res.status === 503 || data?.code === "no_key"
            ? "no_key"
            : "failed";
      const error = typeof data?.error === "string" ? data.error : "AI marking unavailable.";
      return { ok: false, code, error };
    }
    if (
      !data ||
      typeof data.awarded !== "number" ||
      typeof data.marks !== "number" ||
      !Array.isArray(data.points) ||
      (data.verdict !== "full" && data.verdict !== "partial" && data.verdict !== "none") ||
      typeof data.feedback !== "string"
    ) {
      return { ok: false, code: "failed", error: "Unexpected response from marker." };
    }
    return {
      ok: true,
      result: {
        awarded: Math.max(0, Math.min(data.marks, Math.round(data.awarded))),
        marks: data.marks,
        points: (data.points as AiMarkPointResult[]).map((p) => ({
          point: String(p.point ?? ""),
          awarded: Boolean(p.awarded),
          reason: String(p.reason ?? ""),
        })),
        verdict: data.verdict,
        feedback: data.feedback,
      },
    };
  } catch {
    return { ok: false, code: "failed", error: "Could not reach AI marker." };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
