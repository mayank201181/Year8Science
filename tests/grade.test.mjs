import test from "node:test";
import assert from "node:assert/strict";
import { gradeQA, keywordMatches } from "../lib/grade.ts";

// Mark schemes copied from lib/topics/breathing.ts (breathing-qa-p1-q9 and breathing-qa-p2-q23).
const p1q9 = {
  id: "breathing-qa-p1-q9",
  markScheme: [
    { point: "Oxygen in ~21%", keywords: ["21", "twenty-one"] },
    { point: "Oxygen out ~16%", keywords: ["16", "sixteen"] },
    { point: "CO2 in ~0.04%", keywords: ["0.04", "0.03", "very little"] },
    { point: "CO2 out ~4%", keywords: ["4%", "four percent", "about 4"] },
  ],
};
const p2q23 = {
  id: "breathing-qa-p2-q23",
  markScheme: [
    { point: "Exhaled air still has ~16% oxygen", keywords: ["16", "still oxygen", "not all oxygen"] },
    { point: "Only ~4% carbon dioxide / not pure CO2", keywords: ["4", "not pure", "mostly nitrogen", "small amount"] },
  ],
};

test("a numeric keyword does not match inside a longer number", () => {
  assert.equal(keywordMatches("carbon dioxide is 0.04%", "4%"), false);
  assert.equal(keywordMatches("carbon dioxide is 0.04%", "4"), false);
  assert.equal(keywordMatches("there are 14 of them", "4"), false);
  assert.equal(keywordMatches("it is 40%", "4"), false);
  assert.equal(keywordMatches("it is 4.5%", "4"), false);
  assert.equal(keywordMatches("oxygen is 0.16", "16"), false);
  assert.equal(keywordMatches("it is 0.4 N", "0.4"), true);
  assert.equal(keywordMatches("it is 10.4 N", "0.4"), false);
});

test("a numeric keyword still matches the number on its own", () => {
  assert.equal(keywordMatches("carbon dioxide rises to 4%", "4%"), true);
  assert.equal(keywordMatches("carbon dioxide rises to 4.", "4"), true);
  assert.equal(keywordMatches("oxygen falls from 21% to 16%", "16"), true);
  assert.equal(keywordMatches("0.04% carbon dioxide", "0.04"), true);
});

test("word keywords keep their prefix/suffix behaviour", () => {
  assert.equal(keywordMatches("oxygen diffuses into the blood", "diffus"), true);
  assert.equal(keywordMatches("the iodine went blue-black", "blue-black"), true);
});

test("breathing-qa-p1-q9: 0.04% alone does not earn the exhaled 4% point", () => {
  const wrong = gradeQA(p1q9, "Inhaled air is 21% oxygen and 0.04% carbon dioxide; exhaled air is 16% oxygen and 0.04% carbon dioxide.");
  assert.deepEqual(wrong.creditedPoints, [true, true, true, false]);
  const right = gradeQA(p1q9, "Inhaled air is 21% oxygen and 0.04% carbon dioxide; exhaled air is 16% oxygen and 4% carbon dioxide.");
  assert.deepEqual(right.creditedPoints, [true, true, true, true]);
});

test("breathing-qa-p2-q23: 0.04% does not earn the 4% point", () => {
  assert.deepEqual(gradeQA(p2q23, "Exhaled air has 16% oxygen and 0.04% carbon dioxide.").creditedPoints, [true, false]);
  assert.deepEqual(gradeQA(p2q23, "Exhaled air has 16% oxygen and only 4% carbon dioxide.").creditedPoints, [true, true]);
});
