// Writes a reproduction list (SHA256SUMS) from what the recorded runs read, not by hand.
//   node scripts/plan/accept/sha-list.mjs <lang> [--repo <root>]
//       traces `verify.mjs <lang>` (every run of runs.json) with trace-loads.mjs and writes content/<lang>/orders/SHA256SUMS,
//       paths relative to the repository root
//   node scripts/plan/accept/sha-list.mjs --list <SHA256SUMS> --root <dir> -- <command ...>
//       traces <command> run from <dir> and writes <SHA256SUMS> with paths relative to <dir> (the planning notes' list:
//       --root accept --list accept/repro/SHA256SUMS -- node repro/verify.mjs)
// The list holds every traced file, then every file the old list named that still exists (tests and generators a
// reviewer reruns by hand), each once. Files outside the root's tree that are not reached by a relative path from it
// are written with a relative path all the same; the local frequency file is left out, since it is never committed
// (its sha256 is pinned in curriculum-graph/languages/<lang>/frequency.json). SHA256SUMS itself is never listed.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const TRACER = join(HERE, 'trace-loads.mjs');

export function traceCommand(cwd, cmd) {
  const dir = mkdtempSync(join(tmpdir(), 'la-trace-'));
  const out = join(dir, 'trace.txt');
  try {
    const env = { ...process.env, LA_TRACE_FILE: out, NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ''} --import ${pathToFileURL(TRACER).href}`.trim() };
    try { execFileSync(cmd[0] === 'node' ? process.execPath : cmd[0], cmd.slice(1), { cwd, env, stdio: ['ignore', 'ignore', 'inherit'], maxBuffer: 1 << 28 }); } catch (e) { if (e.status !== 1) throw e; }
    return [...new Set(readFileSync(out, 'utf8').split('\n').filter(Boolean))];
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

export function writeList(listFile, root, traced) {
  const rootReal = realpathSync(root);
  const old = existsSync(listFile) ? readFileSync(listFile, 'utf8').split('\n').filter(Boolean).map((l) => l.replace(/^[0-9a-f]{64} {2}/, '')) : [];
  const rel = (p) => relative(root, p);
  const keep = (p) => existsSync(p) && statSync(p).isFile() && !p.includes(`${'/'}.languageacademy${'/'}`) && realpathSync(p) !== realpathSync(listFile);
  const paths = []; const seen = new Set();
  const add = (abs) => { if (!keep(abs)) return; const real = realpathSync(abs); if (seen.has(real)) return; seen.add(real); paths.push(rel(abs)); };
  for (const p of traced) add(p);
  for (const p of old) add(join(root, p));
  const lines = paths.map((p) => `${createHash('sha256').update(readFileSync(join(root, p))).digest('hex')}  ${p}`);
  writeFileSync(listFile, `${lines.join('\n')}\n`);
  return { listed: lines.length, traced: traced.length, kept: old.length, root: rootReal };
}

export function main(argv) {
  const take = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
  const dash = argv.indexOf('--');
  if (dash >= 0) {
    const cmd = argv.slice(dash + 1); argv = argv.slice(0, dash);
    const list = take('--list'); const root = take('--root');
    if (!list || !root || !cmd.length) { process.stderr.write('usage: sha-list.mjs --list <SHA256SUMS> --root <dir> -- <command ...>\n'); return 2; }
    const r = writeList(resolve(list), resolve(root), traceCommand(resolve(root), cmd));
    console.log(`${list}: ${r.listed} files (${r.traced} traced)`);
    return 0;
  }
  const repoRoot = resolve(take('--repo') ?? join(HERE, '..', '..', '..'));
  const [lang] = argv;
  if (!lang) { process.stderr.write('usage: sha-list.mjs <lang> [--repo <root>]\n'); return 2; }
  const orders = join(repoRoot, 'content', lang, 'orders');
  const traced = traceCommand(orders, ['node', '--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', join(HERE, 'verify.mjs'), lang, '--repo', repoRoot]);
  const list = join(orders, 'SHA256SUMS');
  const r = writeList(list, repoRoot, [...traced, join(HERE, 'trace-loads.mjs'), join(HERE, 'sha-list.mjs')]);
  console.log(`${relative(repoRoot, list)}: ${r.listed} files (${r.traced} traced)`);
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = main(process.argv.slice(2));
