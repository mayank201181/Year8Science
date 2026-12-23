import { test } from "node:test";
import assert from "node:assert/strict";
import { appendPhotoText, cleanPhotos, fitSize, MAX_PHOTO_BASE64_CHARS, MAX_PHOTOS, parsePhotoReply } from "../lib/photoAnswer.ts";

const JPEG = "/9j/4AAQSkZJRgABAQAAAQABAAD/2Q==";

test("a photo is added below what is already typed, and never wipes it", () => {
  assert.equal(appendPhotoText("", " Light refracts.\n"), "Light refracts.");
  assert.equal(appendPhotoText("Page one.  ", "Page two."), "Page one.\nPage two.");
  assert.equal(appendPhotoText("Typed", "   "), "Typed");
});

test("the copied answer keeps its lines and mistakes", () => {
  const r = parsePhotoReply("<status>ok</status>\n<text>\n3/4 + 1/6 = 4/10\nso photosinthesis < 5 & > 2\n</text>", "full");
  assert.deepEqual(r, { ok: true, text: "3/4 + 1/6 = 4/10\nso photosinthesis < 5 & > 2", answer: "" });
});

test("a one-line box gets only the final answer", () => {
  const r = parsePhotoReply("<status>ok</status><text>2x = 10\nx = 5</text><answer> x =\n5 </answer>", "final");
  assert.deepEqual(r, { ok: true, text: "2x = 10\nx = 5", answer: "x = 5" });
  assert.deepEqual(parsePhotoReply("<status>ok</status><text>2x = 10</text>", "final"), { ok: false, code: "no_answer" });
});

test("photos that can't be read say so", () => {
  assert.deepEqual(parsePhotoReply("<status>unreadable</status><text></text>", "full"), { ok: false, code: "unreadable" });
  assert.deepEqual(parsePhotoReply("<status>no_answer</status><text></text>", "final"), { ok: false, code: "no_answer" });
  assert.deepEqual(parsePhotoReply("<status>ok</status><text></text>", "full"), { ok: false, code: "no_answer" });
  assert.deepEqual(parsePhotoReply("<status>ok</status><text>[?] [?].</text>", "full"), { ok: false, code: "unreadable" });
  assert.deepEqual(parsePhotoReply("<status>ok</status><text>x = [?]</text><answer>[?]</answer>", "final"), { ok: false, code: "unreadable" });
});

test("only the last complete reply counts when the model thinks aloud first", () => {
  const raw = "They want an <answer> tag after </text>. The fifth character is 平, so I copied it. <status>ok</status> <text> 我喜欢吃平果 </text> <answer>我喜欢吃平果</answer>";
  assert.deepEqual(parsePhotoReply(raw, "final"), { ok: true, text: "我喜欢吃平果", answer: "我喜欢吃平果" });
  assert.equal(parsePhotoReply("<status>ok</status><text>a <answer> b</text><answer>5</answer>", "final"), null);
});

test("a reply that was cut short or came in another form is not used", () => {
  assert.equal(parsePhotoReply("<status>ok</status><text>The light ray", "full"), null);
  assert.equal(parsePhotoReply("Sorry, I can't help with that.", "full"), null);
});

test("only up to three JPEG photos of a sensible size are accepted", () => {
  assert.deepEqual(cleanPhotos([JPEG, JPEG]), [JPEG, JPEG]);
  assert.equal(cleanPhotos([]), null);
  assert.equal(cleanPhotos("x"), null);
  assert.equal(cleanPhotos(Array(MAX_PHOTOS + 1).fill(JPEG)), null);
  assert.equal(cleanPhotos([JPEG, 5]), null);
  assert.equal(cleanPhotos(["iVBORw0KGgo="]), null); // a PNG
  assert.equal(cleanPhotos(["/9j/<script>"]), null);
  assert.equal(cleanPhotos(["/9j/" + "A".repeat(MAX_PHOTO_BASE64_CHARS)]), null);
});

test("photos shrink to fit and are never enlarged", () => {
  assert.deepEqual(fitSize(4032, 3024), { width: 1600, height: 1200 });
  assert.deepEqual(fitSize(1000, 3000), { width: 533, height: 1600 });
  assert.deepEqual(fitSize(800, 600), { width: 800, height: 600 });
});
