// Answers written on paper: the photo is shrunk on the device and sent to /api/photo, which copies
// out the handwriting. The words go into the answer box, the student checks them, and the answer is
// then marked like any typed one. Photos are never saved.

export const MAX_PHOTOS = 3;
/** Longest side sent, in pixels: sharp enough for small handwriting. */
export const MAX_PHOTO_SIDE = 1600;
/** Largest original we try to open (some phone cameras make files of 30 MB and more). */
export const MAX_PHOTO_FILE_BYTES = 40 * 1024 * 1024;
/** Largest shrunk photo, as base64 text: three of them stay under Vercel's 4.5 MB request limit. */
export const MAX_PHOTO_BASE64_CHARS = 1_350_000;
export const MAX_QUESTION_CHARS = 1500;
/** Marks a word the reader could not make out. */
export const GAP = "[?]";

/** "full" copies everything written; "final" also picks out the final answer for a one-line box. */
export type PhotoMode = "full" | "final";

export type PhotoErrorCode = "unreadable" | "no_answer" | "rate_limited" | "not_ready" | "not_image" | "offline" | "failed";

export type PhotoReadResult = { ok: true; text: string; answer: string } | { ok: false; code: PhotoErrorCode };

export const PHOTO_ERROR_TEXT: Record<PhotoErrorCode, string> = {
  unreadable: "I couldn't read that photo. Take it again in good light, with the page flat and filling the picture.",
  no_answer: "I couldn't find a handwritten answer to this question in that photo. Try another photo, or type your answer.",
  rate_limited: "That's all the photos I can read today. Please type your answer.",
  not_ready: "Photo reading isn't switched on yet. Please type your answer.",
  not_image: "I couldn't open that file. Try a JPG or PNG photo.",
  offline: "You seem to be offline. Check your connection, then try the photo again.",
  failed: "Something went wrong while reading the photo. Try again, or type your answer.",
};

// ---------------------------------------------------------------- text
/** Add what was read below anything already typed. */
export function appendPhotoText(current: string, added: string): string {
  const next = added.trim();
  if (!next) return current;
  return current.trim() ? `${current.trimEnd()}\n${next}` : next;
}

function tag(raw: string, name: string): string | null {
  const m = raw.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, "i"));
  return m ? m[1].trim() : null;
}

/** Read the model's reply. Null means it can't be used (for example, it was cut short). */
export function parsePhotoReply(reply: string, mode: PhotoMode): PhotoReadResult | null {
  // The model sometimes thinks aloud first, so only its last complete reply counts.
  const raw = reply.slice(Math.max(0, reply.lastIndexOf("<status>")));
  const status = tag(raw, "status")?.toLowerCase();
  if (status === "unreadable" || status === "no_answer") return { ok: false, code: status };
  if (status !== "ok") return null;
  const text = tag(raw, "text");
  if (text === null || /<\/?(status|text|answer)>/i.test(text)) return null;
  if (mode === "full") {
    if (!text) return { ok: false, code: "no_answer" };
    return onlyGaps(text) ? { ok: false, code: "unreadable" } : { ok: true, text, answer: "" };
  }
  const answer = (tag(raw, "answer") ?? "").replace(/\s+/g, " ").trim();
  if (/<\/?(status|text|answer)>/i.test(answer)) return null;
  if (!answer) return { ok: false, code: "no_answer" };
  return onlyGaps(answer) ? { ok: false, code: "unreadable" } : { ok: true, text, answer };
}

function onlyGaps(s: string): boolean {
  return s.includes(GAP) && !/[\p{L}\p{N}]/u.test(s.split(GAP).join(""));
}

/** The photos in a request, as base64 JPEG. Null when the list isn't one we accept. */
export function cleanPhotos(raw: unknown): string[] | null {
  if (!Array.isArray(raw) || raw.length < 1 || raw.length > MAX_PHOTOS) return null;
  for (const p of raw) {
    // "/9j/" is how every JPEG starts in base64.
    if (typeof p !== "string" || p.length > MAX_PHOTO_BASE64_CHARS || !p.startsWith("/9j/") || !/^[A-Za-z0-9+/]+={0,2}$/.test(p)) return null;
  }
  return raw as string[];
}

/** Size that fits inside `maxSide`, never larger than the original. */
export function fitSize(width: number, height: number, maxSide = MAX_PHOTO_SIDE): { width: number; height: number } {
  const scale = Math.min(1, maxSide / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

// ---------------------------------------------------------------- browser
/**
 * Shrink one photo and turn it into a JPEG data URL. Drawing it afresh also drops the camera and
 * location details that phones store in photos.
 */
export async function shrinkPhoto(file: File): Promise<string> {
  if (file.size <= 0 || file.size > MAX_PHOTO_FILE_BYTES) throw new Error("not_image");
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    let side = MAX_PHOTO_SIDE;
    for (const quality of [0.82, 0.7, 0.6, 0.5]) {
      const { width, height } = fitSize(img.naturalWidth, img.naturalHeight, side);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) break;
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      const data = canvas.toDataURL("image/jpeg", quality);
      if (data.startsWith("data:image/jpeg;base64,") && data.length <= MAX_PHOTO_BASE64_CHARS) return data;
      side = Math.round(side * 0.9);
    }
  } finally {
    URL.revokeObjectURL(url);
  }
  throw new Error("not_image");
}

/** Send shrunk photos (data URLs) to be read. */
export async function readPhotos(
  photos: string[],
  question: string,
  mode: PhotoMode,
  answerType: string | undefined,
  signal: AbortSignal,
): Promise<PhotoReadResult> {
  if (navigator.onLine === false) return { ok: false, code: "offline" };
  try {
    const res = await fetch("/api/photo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        photos: photos.map((p) => p.slice(p.indexOf(",") + 1)),
        question: question.slice(0, MAX_QUESTION_CHARS),
        mode,
        answerType,
      }),
      signal,
    });
    const data = (await res.json().catch(() => null)) as PhotoReadResult | null;
    if (data?.ok === true && typeof data.text === "string" && typeof data.answer === "string") return data;
    if (data?.ok === false && data.code in PHOTO_ERROR_TEXT) return data;
  } catch {
    // Falls through: a dropped connection, a time-out or an unexpected reply.
  }
  return { ok: false, code: "failed" };
}
