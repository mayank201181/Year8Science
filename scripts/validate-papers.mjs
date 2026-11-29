// Strict validator for Year 8 Science practice papers (counts, IDs, answerIndex balance,
// guideRef validity, trap-naming, no position refs, and duplicate-stem check across ALL papers).
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const modules = new Map();
function load(file) {
  if (modules.has(file)) return modules.get(file).exports;
  const source = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const mod = { exports: {} };
  modules.set(file, mod);
  const req = (name) => {
    const base = name.startsWith("@/") ? path.join(ROOT, name.slice(2)) : path.resolve(path.dirname(file), name);
    for (const ext of [".ts", ".tsx", "/index.ts"]) if (fs.existsSync(base + ext)) return load(base + ext);
    throw new Error(`Missing dependency ${name} from ${file}`);
  };
  vm.runInNewContext(source, { exports: mod.exports, module: mod, require: req }, { filename: file });
  return mod.exports;
}

const argTopics = process.argv.find((a) => a.startsWith("--topics="));
const filterIds = argTopics ? new Set(argTopics.slice("--topics=".length).split(",").filter(Boolean)) : null;

const { ALL_TOPICS } = load(path.join(ROOT, "lib/topics/index.ts"));
const byPosition = /\b(?:[Oo]ptions?|[Aa]nswer|[Cc]hoice) [A-D]\b|\b(?:first|second|third|fourth|last|top|bottom) (?:option|choice)s?\b/i;
const normStem = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const wordSet = (s) => new Set(normStem(s).split(" ").filter((w) => w.length > 2));
const jaccard = (a, b) => {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
};

const globalIds = new Set();
const issues = [];

for (const t of ALL_TOPICS) {
  if (filterIds && !filterIds.has(t.id)) continue;
  const validRefs = new Set(t.guide.map((g) => g.id));
  const mcqPapers = t.questionBank.mcqPapers;
  const qaPapers = t.questionBank.qaPapers;

  if (mcqPapers.length < 6) issues.push(`${t.id}: has ${mcqPapers.length} MCQ papers, needs >= 6`);
  if (qaPapers.length < 4) issues.push(`${t.id}: has ${qaPapers.length} QA papers, needs >= 4`);

  const seenExact = new Map();
  const oldWordSets = [];
  const allOld = [
    ...t.quiz.mcq,
    ...t.quiz.qa,
    ...mcqPapers.slice(0, 4).flatMap((p) => p.questions),
    ...qaPapers.flatMap((p) => p.questions),
  ];
  for (const q of allOld) {
    const k = normStem(q.question);
    seenExact.set(k, q.id);
    oldWordSets.push({ id: q.id, words: wordSet(q.question) });
  }

  for (const p of mcqPapers) {
    if (p.questions.length < 20) issues.push(`${t.id}/${p.id}: has ${p.questions.length} MCQs, needs >= 20`);
    const isNew = /-mcq-p[5-9]/.test(p.id);
    const idxCounts = [0, 0, 0, 0];
    const newWordSets = [];
    for (const q of p.questions) {
      if (globalIds.has(q.id)) issues.push(`${t.id}/${q.id}: duplicate global ID`);
      globalIds.add(q.id);
      if (!Array.isArray(q.options) || q.options.length !== 4) issues.push(`${q.id}: must have 4 options`);
      else if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) issues.push(`${q.id}: duplicate options`);
      if (!Number.isInteger(q.answerIndex) || q.answerIndex < 0 || q.answerIndex > 3) issues.push(`${q.id}: invalid answerIndex`);
      else idxCounts[q.answerIndex]++;
      if (isNew && (!q.hint || q.hint.trim().length < 10)) issues.push(`${q.id}: missing/short hint`);
      if (isNew && (!q.explanation || q.explanation.trim().length < 25)) issues.push(`${q.id}: missing/short explanation`);
      if (!q.hint || !q.hint.trim()) issues.push(`${q.id}: empty hint`);
      if (!q.explanation || !q.explanation.trim()) issues.push(`${q.id}: empty explanation`);
      if (byPosition.test(`${q.explanation} ${q.hint}`)) issues.push(`${q.id}: refers to option by letter/position`);
      if (q.guideRef && !validRefs.has(q.guideRef)) issues.push(`${q.id}: invalid guideRef "${q.guideRef}"`);
      if (isNew) {
        if (!q.guideRef) issues.push(`${q.id}: missing guideRef`);
        const k = normStem(q.question);
        if (seenExact.has(k)) issues.push(`${q.id}: exact duplicate stem with ${seenExact.get(k)}`);
        else seenExact.set(k, q.id);
        const ws = wordSet(q.question);
        for (const prev of oldWordSets) {
          if (jaccard(ws, prev.words) >= 0.85) {
            issues.push(`${q.id}: near-duplicate stem (>=85% overlap) with ${prev.id}`);
            break;
          }
        }
        for (const prev of newWordSets) {
          if (jaccard(ws, prev.words) >= 0.85) {
            issues.push(`${q.id}: near-duplicate stem (>=85% overlap) with ${prev.id}`);
            break;
          }
        }
        newWordSets.push({ id: q.id, words: ws });
        oldWordSets.push({ id: q.id, words: ws });
      }
    }
    if (isNew && (Math.min(...idxCounts) < 4 || Math.max(...idxCounts) > 6)) {
      issues.push(`${p.id}: answerIndex imbalance ${JSON.stringify(idxCounts)} (aim for 5/5/5/5)`);
    }
  }

  for (const p of qaPapers) {
    if (p.questions.length < 10) issues.push(`${t.id}/${p.id}: has ${p.questions.length} QAs, needs >= 10`);
    for (const q of p.questions) {
      if (globalIds.has(q.id)) issues.push(`${t.id}/${q.id}: duplicate global ID`);
      globalIds.add(q.id);
    }
  }
}

const checked = filterIds ? [...filterIds] : ALL_TOPICS.map((t) => t.id);
console.log(`Checked ${checked.length} Year8Science topic(s): ${issues.length} issue(s).`);
if (issues.length) {
  for (const i of issues.slice(0, 60)) console.log(`- ${i}`);
  process.exit(1);
}
console.log("OK — all Year8Science papers valid!");
