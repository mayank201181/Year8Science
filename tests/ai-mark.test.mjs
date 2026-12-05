import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import vm from 'node:vm';

function loadAiMark() {
  const source = ts.transpileModule(readFileSync(new URL('../lib/aiMark.ts', import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const exports = {};
  vm.runInNewContext(source, { exports });
  return exports;
}

const { validateAiMarkResponse } = loadAiMark();

const scheme = [
  { point: 'Light from a source reflects off the object' },
  { point: 'Reflected light enters the eye' },
];

test('validateAiMarkResponse parses clean JSON and matches mark points', () => {
  const res = validateAiMarkResponse(
    JSON.stringify({
      awarded: 2,
      points: [
        { point: scheme[0].point, awarded: true, reason: 'Mentions light bouncing off the book.' },
        { point: scheme[1].point, awarded: true, reason: 'States light reaches our eyes.' },
      ],
      verdict: 'full',
      feedback: 'Spot on!',
    }),
    scheme,
    2,
  );
  assert.equal(res.awarded, 2);
  assert.equal(res.marks, 2);
  assert.equal(res.verdict, 'full');
  assert.equal(res.points.length, 2);
  assert.equal(res.points[0].awarded, true);
});

test('validateAiMarkResponse handles fenced JSON and clamps over-awarded marks', () => {
  const res = validateAiMarkResponse(
    '```json\n{"awarded":99,"points":[{"point":"p1","awarded":true,"reason":"ok"},{"point":"p2","awarded":false,"reason":"missing"}],"verdict":"full","feedback":"Almost."}\n```',
    scheme,
    2,
  );
  assert.equal(res.awarded, 1);
  assert.equal(res.verdict, 'partial');
  assert.equal(res.points[0].point, scheme[0].point);
  assert.equal(res.points[1].awarded, false);
});

test('validateAiMarkResponse rejects malformed JSON or missing boolean awarded', () => {
  assert.equal(validateAiMarkResponse('not json at all', scheme, 2), null);
  assert.equal(
    validateAiMarkResponse('{"awarded":1,"points":[{"point":"p1","awarded":"yes","reason":"x"}]}', scheme, 2),
    null,
  );
});
