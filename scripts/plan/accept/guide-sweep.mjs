// Guide sweep: no guide of the plan may be credited with nothing. Exit 1 on any finding.
//   node scripts/plan/accept/guide-sweep.mjs <lang> [--orders <dir>] [--writeups <a.md,b.md>] [--generators <dir>] [--repo <root>]
// 1. Write-ups (--writeups; none by default): no guide row is empty or reads "none". A row of a locked or planned unit
//    shows the guide's rule and credit from the guide data, word for word; a row of a withdrawn proposal shows the
//    rule recorded for it there.
// 2. Order files (unit<N>.json in --orders, default content/<lang>/orders): every guide entry has items (spellings or
//    patterns) or a stated rule, and carries exactly the data file's patterns, gathers and rule.
// 3. Generators (gen-unit<N>.mjs in --generators, default the orders folder): no guide is written as a bare
//    L(n, 'Guide: ...') entry.
// 4. Data (content/<lang>/orders/guides.json): every guide has items or a rule, every pattern id is in the graph, and
//    every guide is in the last order.
// It also prints the patterns that are counted from a guide's place: those the guide lists, and those it gathers
// that no earlier lesson of the last order lists.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve as resolvePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { guidesFile, isGuide, readGuidesFile, rowText } from './guides.mjs';
import { packPaths } from './pack.mjs';

const REPO_ROOT = resolvePath(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

export function runGuideSweep({ repoRoot = REPO_ROOT, lang, orders, writeups = [], generators, data, dataName }) {
  const paths = packPaths(repoRoot, lang);
  orders ??= paths.orders;
  generators ??= orders;
  data ??= readGuidesFile(guidesFile(repoRoot, lang));
  dataName ??= `content/${lang}/orders/guides.json`;
  const findings = [];
  const bad = (where, what) => findings.push(`${where}: ${what}`);
  const short = (id) => id.replace(/^[a-z]+:cx:/, '');
  const empty = (cell) => !cell.trim() || /^none\b/i.test(cell.trim());
  const items = (e) => (Array.isArray(e.spellings) ? e.spellings.length > 0 : !!(e.spellings ?? '').trim()) || (e.patterns ?? []).length > 0;

  // ---- 1. write-up rows
  let rows = 0;
  for (const file of writeups) {
    let unit = null; let kind = null;
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      const h = line.match(/^## Unit (\d+) \(([^)]*)\)/);
      if (h) { unit = Number(h[1]); kind = /withdrawn/.test(h[2]) ? 'withdrawn' : 'plan'; return; }
      if (/^## /.test(line)) { unit = null; return; }
      if (!unit || !line.startsWith('|')) return;
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (!/^\d+$/.test(cells[0] ?? '') || !/^Guide\b/i.test(cells[1] ?? '')) return;
      rows += 1;
      const slot = `${unit}.${cells[0]}`; const where = `${basename(file)}:${i + 1} Unit ${unit} Lesson ${cells[0]} (${kind}) "${cells[1]}"`;
      const cell = cells[2] ?? '';
      if (empty(cell)) { bad(where, `the row reads "${cell}"`); return; }
      if (kind === 'plan') {
        const g = data.guides[slot];
        if (!g) bad(where, `no guide ${slot} in ${dataName}`);
        else if (g.title !== cells[1]) bad(where, `the data file calls it "${g.title}"`);
        else if (cell !== rowText(g)) bad(where, 'the row differs from the data file\'s rule and credit');
      } else if (data.withdrawn?.[slot] !== undefined && cell !== data.withdrawn[slot]) bad(where, 'the row differs from the rule recorded for the withdrawn guide');
    });
  }

  // ---- 2. order files, 3. generators
  const units = readdirSync(orders).map((f) => f.match(/^unit(\d+)\.json$/)?.[1]).filter(Boolean).map(Number).sort((a, b) => a - b);
  const ordersRead = []; let last = null;
  for (const n of units) {
    const order = JSON.parse(readFileSync(join(orders, `unit${n}.json`), 'utf8')); ordersRead.push(n); last = order;
    for (const l of order.lessons.filter(isGuide)) {
      const where = `unit${n}.json ${l.unit}.${l.lesson} "${l.title}"`;
      if (!items(l) && !(l.rule ?? '').trim()) { bad(where, 'neither items nor a stated rule'); continue; }
      const g = data.guides[`${l.unit}.${l.lesson}`];
      if (!g) { bad(where, `not in ${dataName}`); continue; }
      if (l.rule !== g.rule) bad(where, 'rule differs from the data file');
      if (JSON.stringify(l.patterns ?? []) !== JSON.stringify(g.patterns ?? [])) bad(where, 'patterns differ from the data file');
      if (JSON.stringify(l.gathers ?? []) !== JSON.stringify(g.gathers ?? [])) bad(where, 'gathers differ from the data file');
    }
    const gen = join(generators, `gen-unit${n}.mjs`);
    if (existsSync(gen)) readFileSync(gen, 'utf8').split('\n').forEach((line, i) => { if (/^\s*L\(\s*\d+\s*,\s*['"`]Guide\b/i.test(line)) bad(`gen-unit${n}.mjs:${i + 1}`, 'a guide written as a bare L() entry; use guide() from guides.mjs'); });
  }

  // ---- 4. data
  const known = new Set([...JSON.parse(readFileSync(join(paths.graph, 'constructions.json'), 'utf8')), ...JSON.parse(readFileSync(join(paths.graph, 'paradigms.json'), 'utf8'))].map((c) => c.id));
  for (const [slot, g] of Object.entries(data.guides)) {
    if (!items(g) && !(g.rule ?? '').trim()) bad(`${dataName} ${slot}`, 'neither items nor a rule');
    for (const p of [...(g.patterns ?? []), ...(g.gathers ?? [])]) if (!known.has(p)) bad(`${dataName} ${slot}`, `${p} is not in the graph`);
    if (last && !last.lessons.some((l) => `${l.unit}.${l.lesson}` === slot && l.title === g.title)) bad(`${dataName} ${slot}`, `"${g.title}" is not in the last order file`);
  }

  // ---- report: what is counted from a guide's place
  const counted = [];
  if (last) {
    const before = new Set();
    for (const l of last.lessons) {
      if (isGuide(l)) {
        const first = [...(l.patterns ?? []).map((p) => `${short(p)} (taught here)`), ...(l.gathers ?? []).filter((p) => !before.has(p)).map((p) => { const later = last.lessons.find((x) => (x.patterns ?? []).includes(p)); return `${short(p)} (gathered; ${later ? `Lesson ${later.unit}.${later.lesson} lists it later` : 'no lesson lists it'})`; })];
        if (first.length) counted.push(`  ${l.unit}.${l.lesson} ${l.title}: ${first.join(', ')}`);
      }
      for (const p of [...(l.patterns ?? []), ...(isGuide(l) ? l.gathers ?? [] : [])]) before.add(p);
    }
  }

  const guides = last ? last.lessons.filter(isGuide) : [];
  const out = [];
  out.push(`guide sweep (${lang}): ${rows} guide rows in the write-ups; order files unit${ordersRead[0]}.json to unit${ordersRead.at(-1)}.json; ${guides.length} guides in the last order, ${Object.keys(data.guides).length} in ${dataName}`);
  out.push(`guides of the last order with items: ${guides.filter(items).length}; with a rule: ${guides.filter((l) => (l.rule ?? '').trim()).length}; with neither: ${guides.filter((l) => !items(l) && !(l.rule ?? '').trim()).length}`);
  out.push(`patterns counted from a guide's place:\n${counted.join('\n') || '  none'}`);
  if (findings.length) { out.push(`FAIL: ${findings.length} findings`); for (const f of findings) out.push(`  ${f}`); }
  else out.push('PASS: no guide row reads "none" or is empty, and every guide has items or a stated rule');
  return { lines: out, ok: findings.length === 0 };
}

export function main(argv) {
  const take = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
  const repoRoot = resolvePath(take('--repo') ?? REPO_ROOT);
  const orders = take('--orders'); const writeups = take('--writeups'); const generators = take('--generators');
  const [lang] = argv;
  if (!lang) { process.stderr.write('usage: node scripts/plan/accept/guide-sweep.mjs <lang> [--orders <dir>] [--writeups <a.md,b.md>] [--generators <dir>] [--repo <root>]\n'); return 2; }
  const { lines, ok } = runGuideSweep({ repoRoot, lang, orders: orders && resolvePath(orders), writeups: writeups ? writeups.split(',').map((f) => resolvePath(f)) : [], generators: generators && resolvePath(generators) });
  process.stdout.write(`${lines.join('\n')}\n`);
  return ok ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = main(process.argv.slice(2));
