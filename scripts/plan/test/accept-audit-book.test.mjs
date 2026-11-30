// The audit of a language with no written course (acceptance.reference "book"): it reads the order file alone and
// checks every example sentence of every lesson, and Unit N's reading, against what the order has taught by that
// lesson, the pair file's cognates and the graph's names. It needs no course plan and no frequency file.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { main, runAudit } from '../accept/audit.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const orderFile = join(REPO, 'content', 'nb', 'orders', 'unit1.json');
const order = () => JSON.parse(readFileSync(orderFile, 'utf8'));

test('nb: the audit runs from the order file, with no written course plan', async () => {
  const lines = await runAudit({ repoRoot: REPO, lang: 'nb', order: order(), orderFile, N: 1 });
  assert.ok(lines.some((l) => /^## 1\. Unit 1 reading/.test(l)), lines.join('\n'));
  assert.ok(lines.some((l) => /^## 2\. Examples of Units 1 to 1/.test(l)), lines.join('\n'));
});

test('nb: an example word no lesson has taught yet is reported with its lesson', async () => {
  const o = order();
  const at = o.lessons.findIndex((l) => l.unit === 1 && l.lesson === 2);
  o.lessons[at] = { ...o.lessons[at], examples: [...(o.lessons[at].examples ?? []), 'Jeg er her med bilen.'] };
  const lines = await runAudit({ repoRoot: REPO, lang: 'nb', order: o, orderFile, N: 1 });
  const miss = lines.filter((l) => /^ {2}1\.2 /.test(l));
  assert.ok(miss.some((l) => /\bmed\b/.test(l)), lines.join('\n'));
  assert.ok(miss.some((l) => /\bbilen\b/.test(l)), lines.join('\n'));
});

test('nb: the command exits 0', async () => {
  const write = process.stdout.write; let out = '';
  process.stdout.write = (s) => { out += s; return true; };
  try { assert.equal(await main(['nb', orderFile, '1']), 0); } finally { process.stdout.write = write; }
  assert.match(out, /## 1\. Unit 1 reading/);
});

test("nb: the reading section names the listed patterns the reading shows, by the graph detectors", async () => {
  const lines = await runAudit({ repoRoot: REPO, lang: 'nb', order: order(), orderFile, N: 1 });
  const line = lines.find((l) => /^patterns the reading shows/.test(l));
  assert.match(line ?? '', /^patterns the reading shows \(graph detectors\): \d+ of \d+ listed by then/, lines.join('\n'));
});
