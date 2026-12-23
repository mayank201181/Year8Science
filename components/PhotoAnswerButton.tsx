"use client";
// Write it on paper, take a photo: the handwriting is copied into the answer box for the student to check.
import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import {
  appendPhotoText,
  GAP,
  MAX_PHOTOS,
  PHOTO_ERROR_TEXT,
  readPhotos,
  shrinkPhoto,
  type PhotoErrorCode,
  type PhotoMode,
} from "@/lib/photoAnswer";

export interface PhotoAnswerButtonProps {
  /** Text in the answer box now. */
  value: string;
  /** Called with the new text for the answer box. */
  onText: (next: string) => void;
  /** The question being answered, so the right answer is found on a page with several. */
  question: string;
  /** "full" copies everything written into a big box; "final" puts the final answer in a one-line box. */
  mode?: PhotoMode;
  /** Kind of one-line answer (number, fraction, expression …). */
  answerType?: string;
  /** Turn off while marking or once submitted. */
  disabled?: boolean;
  /** Changes with the question, so a photo never lands in the wrong box. */
  resetKey?: string | number;
  /** Another way to answer, shown in the same row (the Speak button). */
  children?: ReactNode;
}

interface Reading {
  photos: string[];
  /** Box text before and after, for Undo. */
  before: string;
  after: string;
  answer: string;
  text: string;
  extra: boolean;
}

export function PhotoAnswerButton(props: PhotoAnswerButtonProps) {
  return <PhotoAnswerControl key={props.resetKey} {...props} />;
}

function PhotoAnswerControl({ value, onText, question, mode = "full", answerType, disabled = false, children }: PhotoAnswerButtonProps) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<PhotoErrorCode | null>(null);
  const [reading, setReading] = useState<Reading | null>(null);
  const [big, setBig] = useState(false);
  const latest = useRef({ value, disabled });
  const request = useRef<AbortController | null>(null);

  useEffect(() => {
    latest.current = { value, disabled };
  }, [value, disabled]);
  useEffect(() => () => request.current?.abort(), []);

  async function choose(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = ""; // so the same photo can be chosen again
    if (!files.length || busy) return;
    const abort = new AbortController();
    request.current = abort;
    const timer = setTimeout(() => abort.abort(), 58_000);
    setBusy(true);
    setError(null);
    try {
      const photos: string[] = [];
      for (const f of files.slice(0, MAX_PHOTOS)) photos.push(await shrinkPhoto(f));
      const res = await readPhotos(photos, question, mode, answerType, abort.signal);
      if (request.current !== abort || latest.current.disabled) return;
      if (!res.ok) {
        setError(res.code);
        return;
      }
      const before = latest.current.value;
      const after = mode === "final" ? res.answer : appendPhotoText(before, res.text);
      latest.current.value = after;
      onText(after);
      setBig(false);
      setReading({ photos, before, after, answer: res.answer, text: res.text, extra: files.length > MAX_PHOTOS });
    } catch {
      if (request.current === abort) setError("not_image");
    } finally {
      clearTimeout(timer);
      if (request.current === abort) setBusy(false);
    }
  }

  function undo() {
    if (!reading) return;
    onText(reading.before);
    setReading(null);
  }

  const gaps = !!reading && (mode === "final" ? reading.answer : reading.text).includes(GAP);
  const working = reading && mode === "final" && reading.text.trim() && reading.text.trim() !== reading.answer ? reading.text.trim() : "";
  const label = busy ? "Reading your writing…" : !reading ? "Photo of my answer" : mode === "final" ? "Use another photo" : "Add another photo";

  return (
    <div>
      <div className="flex flex-wrap items-start gap-x-2.5">
        {children}
        {/* The extra made-up type makes Android offer the camera as well as saved photos. */}
        <input ref={input} type="file" accept="image/*,android/allowCamera" multiple hidden onChange={choose} />
        <button
          type="button"
          onClick={() => input.current?.click()}
          disabled={disabled || busy}
          aria-busy={busy}
          className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? (
            <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" aria-hidden="true" />
          ) : (
            <span aria-hidden="true">📷</span>
          )}
          <span>{label}</span>
        </button>
      </div>

      <div role="status" aria-live="polite">
        {reading && !busy && !error ? (
          <div className="mt-2 rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-sm text-slate-800">
            <div className={big ? "space-y-3" : "flex items-start gap-3"}>
              <button
                type="button"
                onClick={() => setBig(!big)}
                aria-label={big ? "Make the photo smaller" : "Make the photo bigger"}
                className={big ? "block w-full space-y-2" : "h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-300 bg-white"}
              >
                {(big ? reading.photos : reading.photos.slice(0, 1)).map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={src} alt={`Your photo ${i + 1}`} className={big ? "w-full rounded-lg border border-slate-300" : "h-full w-full object-cover"} />
                ))}
              </button>
              <div className="min-w-0 flex-1 space-y-1.5">
                {mode === "final" ? (
                  <p>
                    I read your answer as <strong>{reading.answer}</strong>. If that isn’t what you wrote, change it in the box.
                  </p>
                ) : (
                  <p>
                    <strong>I’ve typed what I read into the box.</strong> Check it against your paper and fix anything I got wrong.
                  </p>
                )}
                {gaps ? <p>I couldn’t read the parts marked {GAP}. Please type them in.</p> : null}
                {reading.extra ? <p>I read the first {MAX_PHOTOS} photos. Add the others next.</p> : null}
                {working ? (
                  <div>
                    <p className="font-semibold">Your working, as I read it:</p>
                    <p className="whitespace-pre-wrap break-words">{working}</p>
                  </div>
                ) : null}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  {value === reading.after ? (
                    <button type="button" onClick={undo} disabled={disabled} className="min-h-[36px] font-semibold text-indigo-700 underline">
                      Undo
                    </button>
                  ) : null}
                  <span className="text-xs text-slate-600">Your photo isn’t saved.</span>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {error && !busy ? (
        <p role="alert" className="mt-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
          {PHOTO_ERROR_TEXT[error]}
        </p>
      ) : null}
    </div>
  );
}
