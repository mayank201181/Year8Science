"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  appendSpokenText,
  DEFAULT_SPEECH_LANG,
  useSpeechToText,
} from "@/lib/useSpeechToText";

export interface VoiceAnswerButtonProps {
  /** Current text in the written-answer box (spoken chunks append, never wipe). */
  value: string;
  /** Called with the updated full answer text when a final spoken chunk arrives. */
  onText: (nextValue: string) => void;
  /** Optional character limit matching the textarea. */
  maxLength?: number;
  /** Disable while marking or after submission. */
  disabled?: boolean;
  /** Hide completely (e.g. exact-spelling or numeric-only questions). */
  hidden?: boolean;
  /** Change when moving to another question so active dictation resets cleanly. */
  resetKey?: string | number;
  /** Speech recognition BCP-47 language tag (defaults to en-GB). */
  lang?: string;
}

export function VoiceAnswerButton(props: VoiceAnswerButtonProps) {
  if (props.hidden) return null;
  return <VoiceAnswerControl key={props.resetKey} {...props} />;
}

function VoiceAnswerControl({
  value,
  onText,
  maxLength,
  disabled = false,
  lang = DEFAULT_SPEECH_LANG,
}: VoiceAnswerButtonProps) {
  const latestValueRef = useRef(value);
  useEffect(() => {
    latestValueRef.current = value;
  }, [value]);

  const handleFinalText = useCallback(
    (rawChunk: string) => {
      const next = appendSpokenText(latestValueRef.current, rawChunk, maxLength);
      if (next !== latestValueRef.current) {
        latestValueRef.current = next;
        onText(next);
      }
    },
    [maxLength, onText],
  );

  const { supported, listening, interim, error, start, stop } = useSpeechToText({
    onFinalText: handleFinalText,
    lang,
    disabled,
  });

  if (!supported) return null;

  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={listening ? stop : start}
          disabled={disabled}
          aria-pressed={listening}
          aria-label={listening ? "Stop speaking your answer" : "Speak your answer"}
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            listening
              ? "border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100"
              : "border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
          }`}
        >
          {listening ? (
            <>
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-600" />
              </span>
              <span>■ Stop</span>
            </>
          ) : (
            <span>🎤 Speak</span>
          )}
        </button>

        {listening && (
          <span
            role="status"
            aria-live="polite"
            className="text-sm font-medium text-rose-700"
          >
            Listening…
          </span>
        )}
      </div>

      {listening && interim && (
        <p
          aria-live="polite"
          className="rounded-lg border border-indigo-100 bg-indigo-50/60 px-3 py-1.5 text-sm italic text-slate-600"
        >
          {interim}
        </p>
      )}

      {error && (
        <p role="alert" className="text-xs font-medium text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}
