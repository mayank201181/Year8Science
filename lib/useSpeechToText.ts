"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  DEFAULT_SILENCE_TIMEOUT_MS,
  DEFAULT_SPEECH_LANG,
  MIC_BLOCKED_MESSAGE,
  getSpeechRecognitionConstructor,
  mapSpeechError,
  type SpeechRecognitionLike,
} from "./speechText";

export {
  DEFAULT_SILENCE_TIMEOUT_MS,
  DEFAULT_SPEECH_LANG,
  MIC_BLOCKED_MESSAGE,
  appendSpokenText,
  cleanFinalTranscript,
  getSpeechRecognitionConstructor,
  mapSpeechError,
  shouldHideVoiceAnswer,
} from "./speechText";

export type {
  SpeechRecognitionAlternativeLike,
  SpeechRecognitionCtor,
  SpeechRecognitionErrorEventLike,
  SpeechRecognitionEventLike,
  SpeechRecognitionLike,
  SpeechRecognitionResultLike,
  SpeechRecognitionResultListLike,
} from "./speechText";

const subscribeNoop = () => () => {};
const getClientSupported = () => getSpeechRecognitionConstructor() !== null;
const getServerSupported = () => false;

export interface UseSpeechToTextOptions {
  onFinalText: (rawChunk: string) => void;
  lang?: string;
  silenceTimeoutMs?: number;
  disabled?: boolean;
}

export interface UseSpeechToTextResult {
  supported: boolean;
  listening: boolean;
  interim: string;
  error: string | null;
  start: () => void;
  stop: () => void;
}

/**
 * Browser Web Speech API hook (`SpeechRecognition || webkitSpeechRecognition`).
 * Zero dependencies, no network proxy. Auto-stops after 60 s of silence or on stop().
 */
export function useSpeechToText({
  onFinalText,
  lang = DEFAULT_SPEECH_LANG,
  silenceTimeoutMs = DEFAULT_SILENCE_TIMEOUT_MS,
  disabled = false,
}: UseSpeechToTextOptions): UseSpeechToTextResult {
  const supported = useSyncExternalStore(subscribeNoop, getClientSupported, getServerSupported);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const committedIndicesRef = useRef<Set<number>>(new Set());
  const onFinalTextRef = useRef(onFinalText);

  useEffect(() => {
    onFinalTextRef.current = onFinalText;
  }, [onFinalText]);

  const clearSilenceTimer = useCallback(() => {
    if (silenceTimerRef.current !== null) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    clearSilenceTimer();
    const rec = recognitionRef.current;
    setListening(false);
    if (!rec) {
      setInterim("");
      return;
    }
    try {
      rec.stop();
    } catch {
      recognitionRef.current = null;
      setInterim("");
    }
  }, [clearSilenceTimer]);

  const armSilenceTimer = useCallback(() => {
    clearSilenceTimer();
    if (silenceTimeoutMs <= 0) return;
    silenceTimerRef.current = setTimeout(() => {
      stop();
    }, silenceTimeoutMs);
  }, [clearSilenceTimer, silenceTimeoutMs, stop]);

  const start = useCallback(() => {
    if (disabled) return;
    const Ctor = getSpeechRecognitionConstructor();
    if (!Ctor) return;

    if (recognitionRef.current) {
      const prev = recognitionRef.current;
      recognitionRef.current = null;
      try {
        prev.abort();
      } catch {
        // Ignore abort errors on already-stopped instances.
      }
    }

    clearSilenceTimer();
    committedIndicesRef.current.clear();
    setError(null);
    setInterim("");

    let recognition: SpeechRecognitionLike;
    try {
      recognition = new Ctor();
    } catch {
      setError("Couldn't start voice input — please type your answer.");
      return;
    }

    recognition.lang = lang;
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onstart = () => {
      if (recognitionRef.current !== recognition) return;
      setListening(true);
      armSilenceTimer();
    };

    recognition.onspeechstart = () => {
      if (recognitionRef.current !== recognition) return;
      armSilenceTimer();
    };

    recognition.onresult = (event) => {
      if (recognitionRef.current !== recognition) return;
      armSilenceTimer();
      const committed = committedIndicesRef.current;
      if (event.resultIndex === 0 && event.results.length === 1 && !event.results[0]?.isFinal) {
        committed.clear();
      }

      let finalChunk = "";
      let interimChunk = "";
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        if (!res) continue;
        const piece = res[0]?.transcript ?? "";
        if (!piece) continue;
        if (res.isFinal) {
          if (!committed.has(i)) {
            committed.add(i);
            finalChunk += (finalChunk ? " " : "") + piece;
          }
        } else {
          interimChunk += (interimChunk ? " " : "") + piece;
        }
      }

      setInterim(interimChunk.trim());
      if (finalChunk.trim()) {
        onFinalTextRef.current(finalChunk);
      }
    };

    recognition.onerror = (event) => {
      if (recognitionRef.current !== recognition) return;
      const msg = mapSpeechError(event.error);
      if (msg) {
        setError(msg);
        clearSilenceTimer();
        setListening(false);
        setInterim("");
      }
    };

    recognition.onend = () => {
      if (recognitionRef.current !== recognition) return;
      recognitionRef.current = null;
      clearSilenceTimer();
      setListening(false);
      setInterim("");
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
      armSilenceTimer();
    } catch (err) {
      recognitionRef.current = null;
      clearSilenceTimer();
      setListening(false);
      setInterim("");
      const name = err instanceof Error ? err.name : "";
      setError(
        name === "NotAllowedError" || name === "SecurityError"
          ? MIC_BLOCKED_MESSAGE
          : "Couldn't start voice input — please type your answer.",
      );
    }
  }, [armSilenceTimer, clearSilenceTimer, disabled, lang]);

  // Stop active listening if the control becomes disabled (e.g. answer is submitted for marking).
  useEffect(() => {
    if (!disabled) return;
    const rec = recognitionRef.current;
    if (!rec) return;
    clearSilenceTimer();
    try {
      rec.stop();
    } catch {
      recognitionRef.current = null;
    }
  }, [disabled, clearSilenceTimer]);

  // Abort cleanly on unmount so speech never leaks across questions or pages.
  useEffect(() => {
    return () => {
      clearSilenceTimer();
      const rec = recognitionRef.current;
      recognitionRef.current = null;
      if (rec) {
        try {
          rec.abort();
        } catch {
          // Ignore abort errors during unmount.
        }
      }
    };
  }, [clearSilenceTimer]);

  return { supported, listening, interim, error, start, stop };
}
