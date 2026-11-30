// trace-check: does content/<lang>/orders/SHA256SUMS name every file a recorded run of the language reads?
//
//   node review/trace-check.mjs <lang> [<order file> <N>] [--repo <root>]   (default: the last run in runs.json)
//
// It traces one acceptance run, from this checkout's own tools and orders folder, with
// scripts/plan/accept/trace-loads.mjs (every module loaded and every file read), and lists each traced file inside the
// checkout that has no line in SHA256SUMS. This is the check scripts/plan/test/accept-sha-list.test.mjs makes on a
// machine without the planning notes; on a machine with them, that test goes through the planning notes' own copy of
// the run instead, which reads the team's working copy and not this checkout.
// Prints the counts, then "ok" or each missing file. Exit 0 ok, 1 files missing, 2 bad input or the run stopped.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const OWN_REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export function main(argv) {
  const args = [...argv];
  const i = args.indexOf('--repo');
  const REPO = resolve(i >= 0 ? args.splice(i, 2)[1] : OWN_REPO); // the checkout whose tools, orders and list are traced
  const [lang, fileArg, nArg] = args;
  if (!/^[a-z]{2,3}$/.test(lang ?? '')) { process.stderr.write('usage: node review/trace-check.mjs <lang> [<order file> <N>] [--repo <root>]\n'); return 2; }
  const orders = join(REPO, 'content', lang, 'orders');
  const sums = join(orders, 'SHA256SUMS');
  if (!existsSync(sums)) { process.stderr.write(`no ${relative(REPO, sums)}\n`); return 2; }
  const { runs } = JSON.parse(readFileSync(join(orders, 'runs.json'), 'utf8'));
  const [file, n] = fileArg ? [fileArg, Number(nArg)] : runs[runs.length - 1];
  const dir = mkdtempSync(join(tmpdir(), 'la-trace-'));
  const out = join(dir, 'trace.txt');
  try {
    try {
      execFileSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', '--import', pathToFileURL(join(REPO, 'scripts', 'plan', 'accept', 'trace-loads.mjs')).href, join(REPO, 'scripts', 'plan', 'accept', 'accept.mjs'), lang, file, String(n)], { cwd: orders, env: { ...process.env, LA_TRACE_FILE: out }, stdio: ['ignore', 'ignore', 'pipe'], maxBuffer: 1 << 28 });
    } catch (e) { if (e.status !== 1) { process.stderr.write(`the run stopped (exit ${e.status}): ${String(e.stderr ?? '').trim()}\n`); return 2; } }
    const real = (p) => (existsSync(p) ? realpathSync(p) : p);
    const repoReal = realpathSync(REPO);
    const traced = [...new Set(readFileSync(out, 'utf8').split('\n').filter(Boolean).map(real))].filter((p) => !relative(repoReal, p).startsWith('..'));
    const listed = new Set(readFileSync(sums, 'utf8').split('\n').filter(Boolean).map((l) => real(join(REPO, l.replace(/^[0-9a-f]{64} {2}/, '')))));
    const inputs = ['runs.json', 'EXPECTED.txt', ...runs.map(([f]) => f)].map((f) => real(join(orders, f)));
    const missing = [...new Set([...traced, ...inputs])].filter((p) => !listed.has(p)).map((p) => relative(repoReal, p));
    console.log(`traced ${file} ${n}: ${traced.length} files inside the checkout; ${listed.size} lines in ${relative(REPO, sums)}`);
    for (const m of missing) console.log(`missing: ${m}`);
    console.log(missing.length ? `${missing.length} missing` : 'ok');
    return missing.length ? 1 : 0;
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = main(process.argv.slice(2));
