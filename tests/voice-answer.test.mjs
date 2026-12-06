import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MIC_BLOCKED_MESSAGE,
  appendSpokenText,
  cleanFinalTranscript,
  getSpeechRecognitionConstructor,
  mapSpeechError,
  shouldHideVoiceAnswer,
} from "../lib/speechText.ts";

test("cleanFinalTranscript capitalises first letter and converts spoken punctuation", () => {
  assert.equal(
    cleanFinalTranscript("sound travels as vibrations full stop"),
    "Sound travels as vibrations.",
  );
  assert.equal(
    cleanFinalTranscript("in solids comma particles are close together full stop"),
    "In solids, particles are close together.",
  );
  assert.equal(
    cleanFinalTranscript("why does pitch depend on frequency question mark"),
    "Why does pitch depend on frequency?",
  );
  assert.equal(
    cleanFinalTranscript("pitch depends on frequency full stop loudness depends on amplitude full stop"),
    "Pitch depends on frequency. Loudness depends on amplitude.",
  );
});

test("cleanFinalTranscript never alters science words, decimals, or abbreviations", () => {
  assert.equal(
    cleanFinalTranscript("the time period is 0.5 seconds full stop"),
    "The time period is 0.5 seconds.",
  );
  assert.equal(
    cleanFinalTranscript("chlorophyll in chloroplasts absorbs light e.g. red and blue full stop"),
    "Chlorophyll in chloroplasts absorbs light e.g. red and blue.",
  );
  assert.equal(
    cleanFinalTranscript("compressions and rarefactions in longitudinal waves"),
    "Compressions and rarefactions in longitudinal waves",
  );
  assert.equal(
    cleanFinalTranscript("sound travels faster full stop. in solids comma. steel"),
    "Sound travels faster. In solids, steel",
  );
});

test("appendSpokenText appends with a space and never wipes typed text", () => {
  assert.equal(
    appendSpokenText("", "sound needs particles full stop"),
    "Sound needs particles.",
  );
  assert.equal(
    appendSpokenText("Sound travels in waves.", "it needs a medium full stop"),
    "Sound travels in waves. It needs a medium.",
  );
  assert.equal(
    appendSpokenText("Sound travels faster", "in solids than in air full stop"),
    "Sound travels faster in solids than in air.",
  );
  assert.equal(
    appendSpokenText("In solids, ", "particles are packed closely full stop"),
    "In solids, particles are packed closely.",
  );
  assert.equal(
    appendSpokenText("Sound needs a medium", "full stop"),
    "Sound needs a medium.",
  );
  assert.equal(
    appendSpokenText("Already typed answer", "   "),
    "Already typed answer",
  );
  assert.equal(
    appendSpokenText("Hello", "world full stop", 8),
    "Hello wo",
  );
});

test("mapSpeechError returns exact blocked message and silences benign codes", () => {
  assert.equal(mapSpeechError("not-allowed"), MIC_BLOCKED_MESSAGE);
  assert.equal(mapSpeechError("service-not-allowed"), MIC_BLOCKED_MESSAGE);
  assert.equal(
    MIC_BLOCKED_MESSAGE,
    "Microphone blocked — allow it in the browser settings, or type your answer.",
  );
  assert.equal(mapSpeechError("no-speech"), null);
  assert.equal(mapSpeechError("aborted"), null);
  assert.ok(mapSpeechError("audio-capture")?.includes("type your answer"));
});

test("getSpeechRecognitionConstructor detects standard, webkit, or unsupported browsers", () => {
  class FakeSpeech {}
  assert.equal(getSpeechRecognitionConstructor({ SpeechRecognition: FakeSpeech }), FakeSpeech);
  assert.equal(getSpeechRecognitionConstructor({ webkitSpeechRecognition: FakeSpeech }), FakeSpeech);
  assert.equal(getSpeechRecognitionConstructor({}), null);
  assert.equal(getSpeechRecognitionConstructor(undefined), null);
});

test("shouldHideVoiceAnswer hides exact-spelling and numeric-only questions only", () => {
  assert.equal(shouldHideVoiceAnswer({ id: "q1", question: "Explain echoes" }), false);
  assert.equal(shouldHideVoiceAnswer({ id: "q2", exact: true }), true);
  assert.equal(shouldHideVoiceAnswer({ id: "q3", exactSpelling: true }), true);
  assert.equal(shouldHideVoiceAnswer({ id: "q4", numeric: true }), true);
  assert.equal(shouldHideVoiceAnswer({ id: "q5", inputMode: "numeric" }), true);
  assert.equal(shouldHideVoiceAnswer({ id: "q6", answerType: "number" }), true);
});
