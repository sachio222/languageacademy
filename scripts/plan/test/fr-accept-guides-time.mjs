// Checks for two behaviours of the acceptance run, each run on a small change to a recorded French order
// (content/fr/orders/withdrawn.json and unit3.json), in this process, so no file is written:
//   1. a guide that lists words stays a guide: 10 minutes plus cw a word, not a teaching lesson;
//   2. a pattern a guide gathers counts from the guide's place when no earlier lesson lists it, and changes nothing
//      when an earlier lesson lists it;
//   3. the size check is the first-pass limit: a verb lesson runs the Verb forms step, a lesson of a locked unit over the
//      limit is reported only, 13 spellings with no verb pass, and a planned lesson of 23 fails and is named.
// guidesTimeChecks() -> [{ name, ok, detail }]. fr-accept-guides-time.test.mjs asserts them; run this file to print them.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runAccept } from '../accept/accept.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const load = (f) => JSON.parse(readFileSync(join(REPO, 'content', 'fr', 'orders', f), 'utf8'));

async function run(order, n) {
  const { lines } = await runAccept({ repoRoot: REPO, lang: 'fr', order, orderFile: 'order.json', N: n, args: ['--lessons'] });
  const out = lines.join('\n');
  const g = (re) => out.match(re);
  const rows = new Map(lines.filter((l) => l.startsWith('lesson\t')).map((l) => { const c = l.split('\t'); return [c[1], { kind: c[2], first: Number((c[6] ?? '').replace(/\D+/g, '')), charged: Number((c[7] ?? '').replace(/[^\d.]+/g, '')) }]; }));
  return {
    out,
    verdict: g(/^ACCEPTANCE Unit \d+: (\w+)/m)?.[1],
    cw: Number(g(/cw ([\d.]+)/)?.[1]),
    lessons: Number(g(/Units 1-\d+: plan (\d+) lessons/)?.[1]),
    patterns: Number(g(/end of Unit \d+: plan [\d.]+ h, (\d+) patterns/)?.[1]),
    carried: g(/taught at the start of Unit \d+: \d+ \(([^)]*)\)/)?.[1] ?? '',
    j: g(/^  (?:pass|FAIL)  J over the first [\d.]+ h \(to the end[^\n]*/m)?.[0],
    orderProblems: g(/order problems not above today: ([^\n]*)/)?.[1],
    size: g(/^  (pass|FAIL)  no lesson over ([^:\n]*): ([^\n]*)/m),
    rows,
  };
}

export async function guidesTimeChecks() {
  const results = [];
  const check = (name, ok, detail) => results.push({ name, ok, detail });
  const copy = (o) => JSON.parse(JSON.stringify(o));
  const at = (order, unit, lesson) => order.lessons.find((l) => l.unit === unit && l.lesson === lesson);
  const Q = ['fr:cx:q.est-ce-que', 'fr:cx:q.intonation', 'fr:cx:q.inversion'];

  // ---- Units 1 and 2 of withdrawn.json (the locked units)
  const w = load('withdrawn.json');
  const base2 = await run(w, 2);
  check('base: withdrawn.json 2 passes', base2.verdict === 'PASS', base2.verdict);

  // 1. the Negation guide (2.2) lists rien and jamais
  const v1 = copy(w); at(v1, 2, 2).spellings = ['rien', 'jamais'];
  const r1 = await run(v1, 2);
  check('1a a guide that lists two words is still no teaching lesson', r1.lessons === base2.lessons, `${r1.lessons} lessons, base ${base2.lessons}`);
  const g1 = r1.rows.get('2.2');
  check('1b it is charged 10 minutes plus cw a word', !!g1 && g1.kind === 'guide' && Math.abs(g1.charged - (10 + 2 * r1.cw)) < 0.06, g1 ? `${g1.kind}, ${g1.charged} min, expected ${(10 + 2 * r1.cw).toFixed(1)}` : 'no --lessons row for 2.2');
  check('1c its words are placed, not carried into the next unit', !/\brien\b|\bjamais\b/.test(r1.carried) && /\brien\b/.test(base2.carried), `carried: ${r1.carried}`);

  // 2. the Questions guide (2.9) gathers three question patterns
  const v2 = copy(w); at(v2, 2, 8).patterns = at(v2, 2, 8).patterns.filter((p) => !Q.includes(p)); at(v2, 2, 9).gathers = Q;
  const r2 = await run(v2, 2);
  check('2a a pattern only a guide gathers counts by the end of the unit', r2.patterns === base2.patterns, `${r2.patterns} patterns, base ${base2.patterns}`);
  const v3 = copy(w); at(v3, 2, 9).gathers = Q;
  const r3 = await run(v3, 2);
  check('2b gathering what an earlier lesson lists changes no J and no order problem', r3.j === base2.j && r3.orderProblems === base2.orderProblems, `${r3.j} | ${r3.orderProblems}`);

  // ---- 3. the size check
  check('3a the size check is the first-pass limit, and the locked units pass it', /^\d+ first-pass minutes$/.test(base2.size?.[2] ?? '') && base2.size?.[1] === 'pass', base2.size?.[0]?.trim() ?? 'no such check line');
  const etre = base2.rows.get('1.3'); const numbers = base2.rows.get('1.4');
  check('3b a verb lesson runs the Verb forms step: être, 12 spellings and 2 patterns, takes 35 minutes', etre?.first === 35, `1.3 first pass ${etre?.first}`);
  check('3c a lesson with no verb forms does not: Numbers 1 to 10 takes under 30', (numbers?.first ?? 99) < 30, `1.4 first pass ${numbers?.first}`);
  check('3d a lesson of a locked unit over the limit is reported and does not fail the run', /locked units, reported only: [^;]*\b2\.4 \d+ min/.test(base2.size?.[3] ?? '') && (base2.rows.get('2.4')?.first ?? 0) > 35, `${base2.size?.[3]}; 2.4 first pass ${base2.rows.get('2.4')?.first}`);
  const u = load('unit3.json');
  const split = (s) => s.split(', ');
  const failing = (r) => (r.size?.[3] ?? '').split('; in locked units')[0];
  const v4 = copy(u); const a4 = at(v4, 3, 11); const b4 = at(v4, 3, 12);
  a4.spellings = [...split(a4.spellings), ...split(b4.spellings)].join(', '); b4.spellings = '';
  const r4 = await run(v4, 3);
  check('3e a planned lesson of 23 spellings fails the run and is named', r4.size?.[1] === 'FAIL' && /\b3\.11 \d+ min/.test(failing(r4)) && r4.verdict === 'FAIL', r4.size?.[0]?.trim());
  const v5 = copy(u); const a5 = at(v5, 3, 11); const b5 = at(v5, 3, 12);
  const moved = split(b5.spellings)[0]; a5.spellings = `${a5.spellings}, ${moved}`; b5.spellings = split(b5.spellings).slice(1).join(', ');
  const r5 = await run(v5, 3);
  check('3f a lesson of 13 spellings and no verb is within the limit', !/\b3\.11\b/.test(failing(r5)) && (r5.rows.get('3.11')?.first ?? 99) <= 35, `3.11 first pass ${r5.rows.get('3.11')?.first}; ${r5.size?.[0]?.trim()}`);
  return results;
}

/** Prints the checks as the vault's test-guides-time.mjs always has; exit 1 on any failure. */
export async function printGuidesTimeChecks() {
  const results = await guidesTimeChecks();
  for (const r of results) console.log(`${r.ok ? 'ok  ' : 'FAIL'}  ${r.name}${r.detail ? `: ${r.detail}` : ''}`);
  const failed = results.filter((x) => !x.ok).length;
  console.log(failed ? `${failed} of ${results.length} checks FAILED` : `all ${results.length} checks pass`);
  return failed ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = await printGuidesTimeChecks();
