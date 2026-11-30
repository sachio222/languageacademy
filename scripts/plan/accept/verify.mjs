// Reruns every recorded acceptance run of a language and compares each with the numbers in its record.
//   node scripts/plan/accept/verify.mjs <lang>                check (exit 1 on any difference, 2 on bad input)
//   node scripts/plan/accept/verify.mjs <lang> --record       write the record from this machine's runs
//   options: --orders <dir> (default content/<lang>/orders), --expected <file> (default EXPECTED.txt there), --repo <root>
// The runs are the pack's runs.json in the orders folder: [order file, unit N] each. Recorded for each run: the verdict
// line, the J checks, the size check, the negative controls (a language with no written course) and the J of the
// four orders. Each run is the command
// `node scripts/plan/accept/accept.mjs <lang> <file> <N>` from the orders folder, so a rerun repeats exactly what a
// reviewer would type. The frequency file is checked against the pack's pin first (pack.mjs checkFrequency).
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve as resolvePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkFrequency, PackError, packPaths } from './pack.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolvePath(HERE, '..', '..', '..');
export const keep = (out) => out.split('\n').filter((l) => /^ACCEPTANCE|^  (pass|FAIL)  (J over|no lesson over|negative controls)|^  [a-z]+ +\d/.test(l)).map((l) => l.replace(/\(.*?json;/, '(json;')).join('\n');

export function main(argv) {
  const take = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
  const repoRoot = resolvePath(take('--repo') ?? REPO_ROOT);
  const ordersArg = take('--orders'); const expectedArg = take('--expected');
  const record = argv.includes('--record');
  const [lang] = argv.filter((a) => !a.startsWith('--'));
  if (!lang) { process.stderr.write('usage: node scripts/plan/accept/verify.mjs <lang> [--record] [--orders <dir>] [--expected <file>] [--repo <root>]\n'); return 2; }
  let orders; let freq;
  try { orders = ordersArg ? resolvePath(ordersArg) : packPaths(repoRoot, lang).orders; freq = checkFrequency(repoRoot, lang); }
  catch (e) { if (e instanceof PackError) { process.stderr.write(`${e.message}\n`); return 2; } throw e; }
  const runsFile = join(orders, 'runs.json');
  if (!existsSync(runsFile)) { process.stderr.write(`no run list: expected ${runsFile}\n`); return 2; }
  const { runs } = JSON.parse(readFileSync(runsFile, 'utf8'));
  const file = expectedArg ? resolvePath(expectedArg) : join(orders, 'EXPECTED.txt');
  const lines = [];
  // Each run starts in the orders folder, so a frequency folder given as a relative path is passed on resolved.
  const env = process.env.LA_FREQUENCY_DIR ? { ...process.env, LA_FREQUENCY_DIR: resolvePath(process.env.LA_FREQUENCY_DIR) } : process.env;
  for (const [f, n] of runs) {
    let out;
    try { out = execFileSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', join(HERE, 'accept.mjs'), lang, f, String(n), '--repo', repoRoot], { cwd: orders, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28 }); }
    catch (e) { if (e.status !== 1) { process.stderr.write(`${f} ${n}: the run stopped (exit ${e.status}): ${String(e.stderr ?? '').trim()}\n`); return 2; } out = e.stdout ?? ''; } // a FAIL run exits 1
    lines.push(`## ${f} ${n}\n${keep(out)}`);
  }
  const now = lines.join('\n');
  console.log(`frequency file: ${freq.sha256 ? `sha256 ${freq.sha256}${freq.pinned ? ', as pinned' : ', no pin'}` : 'none'}`);
  if (record) { writeFileSync(file, now + '\n'); console.log('recorded', runs.length, 'runs'); return 0; }
  if (!existsSync(file)) { process.stderr.write(`no record: expected ${file}; run with --record to write one\n`); return 2; }
  const want = readFileSync(file, 'utf8').trim();
  if (want === now.trim()) { console.log(`REPRODUCED: all ${runs.length} runs match ${basename(file)}`); return 0; }
  console.log(`DIFFERENT from ${basename(file)}`);
  const a = want.split('\n'); const b = now.trim().split('\n');
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) if (a[i] !== b[i]) { console.log(`  first difference at line ${i + 1}:\n  - ${a[i] ?? ''}\n  + ${b[i] ?? ''}`); break; }
  return 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = main(process.argv.slice(2));
