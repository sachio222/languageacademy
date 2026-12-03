// pnpm contract:check <lang> lesson <unit number | all> [--order <file>] [--out <dir>] [--repo <root>]
//
// Checks the "as planned" rows of the lesson contract (docs/contracts/lesson.md) on a language's plan and writes a
// proof table for each unit under .contract-out/<lang>/ (unitN.md and unitN.json; with "all", also summary.md and
// summary.json).
//   <lang>             a language pack of curriculum-graph/languages/
//   <unit number|all>  one unit, or every planned unit of the order file
//   --order <file>     the order file to check. Default: the language's latest (its adapter says where; without an
//                      adapter, the highest unitN.json among the pack's order files)
// Exit code: 0 when no row at level blocks FAILED outside a locked lesson; 1 when one did; 2 when the call or the
// inputs are wrong. A row's level (blocks, judged, reported) is the `level` field of lesson.rows.json. Judged rows
// (a reviewer decides) and reported rows (a number or a share) never change the exit code. UNKNOWN rows are not
// passes and do not change it either; the last line printed counts them. Each blocking failure is printed with its
// lesson and row.
//
// What a language keeps outside its order file (example sentences, lesson notes, lessons locked one by one) comes
// from scripts/contract/adapters/<lang>.mjs when the language has one. Without an adapter the order file's own
// `examples` and `note` fields are read.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { contextFor } from './context.mjs';
import { blockingFailures, checkPlan, exitCode, summaryLine, writeResults } from './report.mjs';
import { REPO_ROOT } from './rows.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const USAGE = 'usage: pnpm contract:check <lang> lesson <unit number | all> [--order <file>] [--out <dir>] [--repo <root>]';

// a language with no adapter: everything is in the pack's order files
function packSources(ctx) {
  const dir = ctx.pack.paths.orders;
  const last = Math.max(0, ...(existsSync(dir) ? readdirSync(dir) : []).map((f) => Number(/^unit(\d+)\.json$/.exec(f)?.[1] ?? 0)));
  return { available: true, plannedThrough: last, orderFile: () => (last ? join(dir, `unit${last}.json`) : null), gaps: [] };
}

export async function main(argv, { print = (s) => process.stdout.write(`${s}\n`) } = {}) {
  const args = [...argv];
  const take = (name) => { const i = args.indexOf(name); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v ?? null; };
  const repoRoot = resolve(take('--repo') ?? REPO_ROOT);
  const orderArg = take('--order'); const outArg = take('--out');
  const [lang, contract, target] = args;
  if (!lang || contract !== 'lesson' || !/^(all|\d+)$/.test(target ?? '')) { print(USAGE); return 2; }

  let ctx;
  try { ctx = await contextFor({ repoRoot, lang }); } catch (e) { print(`contract:check could not read the language "${lang}": ${e.message}`); return 2; }
  const adapter = join(HERE, 'adapters', `${lang}.mjs`);
  const sources = existsSync(adapter) ? (await import(pathToFileURL(adapter).href)).sources({ repoRoot }) : packSources(ctx);

  const orderFile = orderArg ? resolve(orderArg) : sources.orderFile();
  if (!orderFile || !existsSync(orderFile)) { print(`contract:check found no order file for "${lang}"${sources.why ? `: ${sources.why}` : ''}. Name one with --order <file>.`); return 2; }
  const order = JSON.parse(readFileSync(orderFile, 'utf8'));
  const planned = [...new Set(order.lessons.map((l) => l.unit))].filter((u) => orderArg || !sources.plannedThrough || u <= sources.plannedThrough);
  const units = target === 'all' ? planned : [Number(target)];
  if (!units.length || units.some((u) => !planned.includes(u))) { print(`${orderFile} has no planned Unit ${target}.`); print(USAGE); return 2; }

  const shown = (f) => (relative(repoRoot, f).startsWith('..') ? f : relative(repoRoot, f));
  const results = checkPlan({ ctx, order, units, sources, orderFile: shown(orderFile) });
  const files = writeResults(results, outArg ? resolve(outArg) : join(repoRoot, '.contract-out'));
  for (const u of results.units) {
    const c = u.counts;
    const number = (r) => (r.status === 'UNKNOWN' ? 'UNKNOWN' : r.value ?? r.status);
    print(`Unit ${u.unit}: ${c.PROVEN} PROVEN, ${c.FAILED} FAILED (${c.blocking} block), ${c.UNKNOWN} UNKNOWN (${c.needsReviewer} need a reviewer); forms-in-a-row ${number(u.rows['forms-in-a-row'])}; comes-back ${number(u.rows['comes-back'])}  ${shown(files.find((f) => f.endsWith(`unit${u.unit}.md`)))}`);
  }
  const blocking = blockingFailures(results);
  print(blocking.length ? `Blocking failures (${blocking.length}):` : 'Blocking failures: none');
  for (const f of blocking) print(`  ${f.lesson}, \`${f.row}\`: ${f.evidence}`);
  for (const gap of results.gaps) print(`Note: ${gap}`);
  if (results.unavailable) print(`Note: ${results.unavailable}. The rows that need those files are UNKNOWN.`);
  const summary = files.find((f) => f.endsWith('summary.md'));
  if (summary) print(`Summary: ${shown(summary)}`);
  print(summaryLine(results));
  return exitCode(results);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = await main(process.argv.slice(2));
