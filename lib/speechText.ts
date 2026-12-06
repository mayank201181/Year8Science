export const DEFAULT_SPEECH_LANG = "en-GB";
export const DEFAULT_SILENCE_TIMEOUT_MS = 60_000;
export const MIC_BLOCKED_MESSAGE =
  "Microphone blocked — allow it in the browser settings, or type your answer.";

export interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

export interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike | undefined;
}

export interface SpeechRecognitionResultListLike {
  length: number;
  [index: number]: SpeechRecognitionResultLike | undefined;
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: SpeechRecognitionResultListLike;
}

export interface SpeechRecognitionErrorEventLike {
  error: string;
  message?: string;
}

export interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  onspeechstart?: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

export type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

/** Return the browser's SpeechRecognition constructor, or null if unsupported. */
export function getSpeechRecognitionConstructor(
  win: unknown = typeof window !== "undefined" ? window : undefined,
): SpeechRecognitionCtor | null {
  if (!win || typeof win !== "object") return null;
  const w = win as {
    SpeechRecognition?: unknown;
    webkitSpeechRecognition?: unknown;
  };
  const ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return typeof ctor === "function" ? (ctor as SpeechRecognitionCtor) : null;
}

/**
 * Light clean-up for a finalised speech chunk only:
 * - convert spoken "full stop", "comma", "question mark" to punctuation
 * - capitalise the first letter (when starting a sentence) and after sentence ends
 * Never rewrites or "corrects" science words (e.g. "period" is left alone).
 */
export function cleanFinalTranscript(
  raw: string,
  { capitalizeStart = true }: { capitalizeStart?: boolean } = {},
): string {
  let text = raw.replace(/\s+/g, " ").trim();
  if (!text) return "";

  text = text
    .replace(/[.,?!]?\s*\bfull stop\b[.,?!]?/gi, ".")
    .replace(/[.,?!]?\s*\bcomma\b[.,?!]?/gi, ",")
    .replace(/[.,?!]?\s*\bquestion mark\b[.,?!]?/gi, "?");

  text = text
    .replace(/\s+([.,?])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

  // Capitalise the next word after a sentence-ending "." or "?", leaving "e.g." / "i.e." intact.
  text = text.replace(
    /(\S*)([.?])(\s+)([a-z])/g,
    (full, word: string, punct: string, space: string, next: string) => {
      if (punct === "." && word.includes(".") && /(?:^|\.)[a-z]$/i.test(word)) {
        return full;
      }
      return `${word}${punct}${space}${next.toUpperCase()}`;
    },
  );

  if (capitalizeStart) {
    text = text.replace(/^([^a-zA-Z0-9]*)([a-z])/, (_, lead: string, ch: string) => `${lead}${ch.toUpperCase()}`);
  }

  return text;
}

/**
 * Append a finalised spoken chunk onto whatever text is already in the answer box.
 * Never wipes existing text; separates with a single space unless starting with punctuation.
 */
export function appendSpokenText(existing: string, spokenRaw: string, maxLength?: number): string {
  const trimmedEnd = existing.trimEnd();
  const capitalizeStart = trimmedEnd.length === 0 || /[.!?\n]$/.test(trimmedEnd);
  const cleaned = cleanFinalTranscript(spokenRaw, { capitalizeStart });
  if (!cleaned) return existing;

  let combined: string;
  if (!existing.trim()) {
    combined = cleaned;
  } else if (/^[.,?]/.test(cleaned)) {
    combined = `${trimmedEnd}${cleaned}`;
  } else if (/\s$/.test(existing)) {
    combined = `${existing}${cleaned}`;
  } else {
    combined = `${existing} ${cleaned}`;
  }

  if (typeof maxLength === "number" && maxLength > 0 && combined.length > maxLength) {
    return combined.slice(0, maxLength);
  }
  return combined;
}

/** Map Web Speech API error codes to short, calm inline messages (or null if silent). */
export function mapSpeechError(errorCode: string): string | null {
  switch (errorCode) {
    case "not-allowed":
    case "service-not-allowed":
      return MIC_BLOCKED_MESSAGE;
    case "audio-capture":
      return "No microphone found — check your device mic, or type your answer.";
    case "network":
      return "Voice input needs an internet connection — please type your answer.";
    case "no-speech":
    case "aborted":
      return null;
    default:
      return "Couldn't start voice input — please type your answer.";
  }
}

/** Hide voice input on questions flagged as testing exact spelling or numeric-only answers. */
export function shouldHideVoiceAnswer(question: unknown): boolean {
  if (!question || typeof question !== "object") return false;
  const q = question as {
    exact?: unknown;
    exactSpelling?: unknown;
    spelling?: unknown;
    numeric?: unknown;
    inputMode?: unknown;
    answerType?: unknown;
  };
  if (q.exact === true || q.exactSpelling === true || q.spelling === true) return true;
  if (q.numeric === true) return true;
  if (q.inputMode === "numeric" || q.inputMode === "decimal") return true;
  if (q.answerType === "numeric" || q.answerType === "number") return true;
  return false;
}
