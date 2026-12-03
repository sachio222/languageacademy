// The checker on the real French plan, held against the tools it takes its numbers from. These tests need the
// planning notes (the vault) and the French frequency file on this machine, and are skipped without them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { sources, vaultDir } from '../adapters/fr.mjs';
import { REPO_ROOT } from '../rows.mjs';

const frequency = join(process.env.LA_FREQUENCY_DIR ?? join(process.env.HOME ?? '', '.languageacademy', 'frequency'), 'fr.tsv');
const skip = (!existsSync(vaultDir(REPO_ROOT)) && 'the planning notes are not on this machine') || (!existsSync(frequency) && 'the French frequency file is not on this machine');

const load = async () => {
  const { courseContext } = await import('../context.mjs');
  const { checkPlan } = await import('../report.mjs');
  const s = sources({ repoRoot: REPO_ROOT });
  const order = JSON.parse(readFileSync(s.orderFile(), 'utf8'));
  const ctx = await courseContext({ repoRoot: REPO_ROOT, lang: 'fr' });
  return { s, order, ctx, results: checkPlan({ ctx, order, sources: s, units: [...new Set(order.lessons.map((l) => l.unit))].filter((u) => u <= s.plannedThrough) }) };
};
const loaded = skip ? null : await load();

test('size is the acceptance run\'s first-pass minutes for every teaching lesson', { skip }, async () => {
  const { runAccept } = await import('../../plan/accept/accept.mjs');
  const { s, order, results } = loaded;
  const run = await runAccept({ repoRoot: REPO_ROOT, lang: 'fr', order, orderFile: s.orderFile(), N: s.plannedThrough, args: ['--lessons'] });
  const theirs = new Map(run.lines.join('\n').split('\n').map((l) => /^lesson\t(\d+\.\d+)\tlesson\t.*\tfirst pass ([\d.]+)\t/.exec(l)).filter(Boolean).map((m) => [m[1], Number(m[2])]));
  const lessons = results.units.flatMap((u) => u.lessons);
  assert.equal(theirs.size, lessons.length, 'the same teaching lessons');
  for (const l of lessons) assert.equal(Math.round(l.rows.size.data.minutes * 10) / 10, theirs.get(l.key), l.name);
});

test('the plan has 230 teaching lessons in Units 1 to 26, 21 of them locked', { skip }, () => {
  const lessons = loaded.results.units.flatMap((u) => u.lessons);
  assert.equal(lessons.length, 230);
  assert.deepEqual(lessons.filter((l) => l.locked).map((l) => l.key).filter((k) => k.startsWith('3.')), ['3.6', '3.7']);
  assert.equal(lessons.filter((l) => l.locked).length, 21);
});

test('no row is PROVEN where the checker had nothing to read', { skip }, () => {
  for (const l of loaded.results.units.flatMap((u) => u.lessons)) {
    for (const row of ['purpose', 'everyday', 'place', 'same-day']) assert.equal(l.rows[row].status, 'UNKNOWN', `${l.name} ${row}`);
    if (l.rows.examples.status === 'FAILED') for (const row of ['leans-on', 'forms']) assert.equal(l.rows[row].status, 'UNKNOWN', `${l.name} ${row}`);
  }
});

test('a failing row that blocks in a locked lesson is "locked: reported"', { skip }, () => {
  const locked = loaded.results.units.flatMap((u) => u.lessons).filter((l) => l.locked);
  const failing = locked.flatMap((l) => Object.values(l.rows)).filter((r) => r.status === 'FAILED');
  assert.ok(failing.length > 0);
  assert.ok(failing.every((r) => r.locked === true && r.level === 'blocks'));
});

test('only a row at level blocks is ever FAILED, and the exit code counts those outside locked lessons', { skip }, async () => {
  const { blockingFailures, exitCode } = await import('../report.mjs');
  const { results } = loaded;
  const all = [...results.units.flatMap((u) => u.lessons.flatMap((l) => Object.values(l.rows))), ...results.units.flatMap((u) => Object.values(u.rows))];
  assert.ok(all.filter((r) => r.status === 'FAILED').every((r) => r.level === 'blocks'));
  assert.ok(all.filter((r) => r.level === 'judged').every((r) => r.status === 'UNKNOWN' && /^needs a reviewer/.test(r.evidence)));
  assert.ok(all.filter((r) => r.level === 'reported').every((r) => r.status === null || r.status === 'UNKNOWN'));
  assert.equal(blockingFailures(results).length, results.counts.blocking);
  assert.equal(exitCode(results), results.counts.blocking > 0 ? 1 : 0);
});

test('a word the graph cannot read never fails leans-on on the French plan', { skip }, () => {
  for (const l of loaded.results.units.flatMap((u) => u.lessons)) {
    const row = l.rows['leans-on'];
    if (row.status === 'FAILED') assert.ok(row.data.misses.length > 0, `${l.name}: FAILED with a word of the graph taught later or never`);
    if (row.data?.unread?.length && !row.data.misses.length) assert.equal(row.status, 'UNKNOWN', l.name);
  }
});
