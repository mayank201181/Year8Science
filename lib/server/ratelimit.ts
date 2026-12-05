import { createHmac } from "crypto";
import { readJson, writeJson } from "./blob";

// Daily allowance rate-limiting for public endpoints (AI marking).
// Shared across instances via Vercel Blob when BLOB_READ_WRITE_TOKEN is set,
// backed by a per-instance daily counter so warm bursts cannot slip past.

export interface Daily {
  day: string;
  count: number;
}

const key = (scope: string, id: string) => `ratelimit/${scope}-${id.replace(/[^a-z0-9-]/gi, "")}.json`;

/** Use one of today's uses: the new tally, or null when `limit` is already used up. */
export function countDaily(c: Daily | null, day: string, limit: number): Daily | null {
  const used = c && c.day === day && typeof c.count === "number" ? c.count : 0;
  return used >= limit ? null : { day, count: used + 1 };
}

/**
 * Stable, non-reversible client identifier derived from the first x-forwarded-for hop
 * (or x-real-ip), with IPv6 normalized to /64.
 */
export function clientId(req: Request): string {
  let ip = (req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip")?.trim() || "unknown").toLowerCase();
  if (ip.includes(":") && !ip.includes(".")) {
    const [head, tail] = ip.split("::");
    const h = head ? head.split(":") : [];
    const t = tail ? tail.split(":") : [];
    const groups = tail === undefined ? h : [...h, ...Array<string>(Math.max(0, 8 - h.length - t.length)).fill("0"), ...t];
    ip = `${groups.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, "")).join(":")}::/64`;
  }
  const salt = process.env.AUTH_SECRET || process.env.BLOB_READ_WRITE_TOKEN || "y8-mark-client";
  return createHmac("sha256", salt).update(`client:${ip}`).digest("hex").slice(0, 16);
}

const memDaily = new Map<string, Daily>();

function takeMemoryDaily(k: string, day: string, limit: number): boolean {
  if (memDaily.size >= 5000) {
    for (const [mk, mv] of memDaily) if (mv.day !== day) memDaily.delete(mk);
    if (memDaily.size >= 5000) memDaily.clear();
  }
  const next = countDaily(memDaily.get(k) ?? null, day, limit);
  if (!next) return false;
  memDaily.set(k, next);
  return true;
}

/** Take one of today's (UTC) `limit` uses of `name`. Returns false when exhausted. */
export async function takeDailyAllowance(name: string, limit: number): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  const k = key("daily", name);

  // Fast local check first.
  const localCur = memDaily.get(k);
  if (localCur && localCur.day === day && localCur.count >= limit) return false;

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return takeMemoryDaily(k, day, limit);
  }

  try {
    const cur = await readJson<Daily>(k);
    const mergedCount = Math.max(
      cur && cur.day === day && typeof cur.count === "number" ? cur.count : 0,
      localCur && localCur.day === day ? localCur.count : 0,
    );
    const next = countDaily({ day, count: mergedCount }, day, limit);
    if (!next) {
      memDaily.set(k, { day, count: mergedCount });
      return false;
    }
    memDaily.set(k, next);
    await writeJson(k, next);
    return true;
  } catch {
    return takeMemoryDaily(k, day, limit);
  }
}
