// The French reproduction lists name every file an acceptance run reads. One run is traced with
// scripts/plan/accept/trace-loads.mjs (every module loaded, every file read); each traced file inside the repository
// must have a line in content/fr/orders/SHA256SUMS, and so must verify's own inputs (runs.json, EXPECTED.txt and every
// order file runs.json names). When the planning notes are on this machine and their shim (accept/accept.mjs) runs
// this repository's tools, the run goes through the shim, and every traced file must also have a line in
// accept/repro/SHA256SUMS, read from accept/. A clean export of a commit (review/rerun.sh) is not the repository the
// shim runs, so there the run is traced in the export itself.
// The lists are regenerated with scripts/plan/accept/sha-list.mjs, which traces every recorded run.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkFrequency } from '../accept/pack.mjs';
import { shimServes } from './shim-serves.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const ORDERS = join(REPO, 'content', 'fr', 'orders');
const TRACER = join(REPO, 'scripts', 'plan', 'accept', 'trace-loads.mjs');
// The planning notes' accept folder: in the vault named by LA_VAULT, else in the team's standard layout, where the vault
// sits beside this repository as <parent>/agent_workspaces/language_academy and this one is <parent>/woodshed/<name>.
const VAULT = process.env.LA_VAULT ?? resolve(REPO, '..', '..', 'agent_workspaces', 'language_academy');
const VAULT_ACCEPT = join(VAULT, 'projects', 'product', 'curriculum', 'research', 'course-plan', 'unit-plans', 'accept');
const listed = (file, root) => new Set(readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => {
  const p = join(root, l.replace(/^[0-9a-f]{64} {2}/, ''));
  return existsSync(p) ? realpathSync(p) : p;
}));
const frequencyMissing = (() => { try { checkFrequency(REPO, 'fr'); return false; } catch { return true; } })();

function trace(cwd, args) {
  const dir = mkdtempSync(join(tmpdir(), 'la-trace-'));
  const out = join(dir, 'trace.txt');
  try {
    try {
      execFileSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', '--import', TRACER, ...args], { cwd, env: { ...process.env, LA_TRACE_FILE: out }, stdio: ['ignore', 'ignore', 'pipe'], maxBuffer: 1 << 28 });
    } catch (e) { if (e.status !== 1) throw e; } // a FAIL run exits 1
    return [...new Set(readFileSync(out, 'utf8').split('\n').filter(Boolean))].map((p) => (existsSync(p) ? realpathSync(p) : p));
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

test('the planning notes\' shim is traced only when it runs the tools of the repository under test', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'la-shim-'));
  try {
    const shim = (repo) => { writeFileSync(join(dir, 'accept.mjs'), '// shim\n'); writeFileSync(join(dir, 'course-repo.mjs'), `export const REPO = ${JSON.stringify(repo)};\n`); };
    assert.equal(await shimServes(dir, REPO), false, 'no shim files yet');
    shim(join(tmpdir(), 'some-other-clone'));
    assert.equal(await shimServes(dir, REPO), false, 'a shim that runs another clone (a clean export rerun on the team\'s machine)');
    shim(REPO);
    assert.equal(await shimServes(dir, REPO), true, 'a shim that runs this repository');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('every file a French acceptance run reads has a line in the reproduction lists', { skip: frequencyMissing && 'no French frequency file on this machine' }, async () => {
  const viaVault = await shimServes(VAULT_ACCEPT, REPO);
  const files = viaVault ? trace(VAULT_ACCEPT, ['accept.mjs', 'unit15.json', '15']) : trace(ORDERS, [join(REPO, 'scripts', 'plan', 'accept', 'accept.mjs'), 'fr', 'unit15.json', '15']);
  const repoReal = realpathSync(REPO);
  const inRepo = files.filter((p) => !relative(repoReal, p).startsWith('..'));
  assert.ok(inRepo.length > 100, `only ${inRepo.length} files traced`);
  const { runs } = JSON.parse(readFileSync(join(ORDERS, 'runs.json'), 'utf8'));
  const verifyInputs = ['runs.json', 'EXPECTED.txt', ...runs.map(([f]) => f)].map((f) => realpathSync(join(ORDERS, f)));
  const repoList = listed(join(ORDERS, 'SHA256SUMS'), REPO);
  const missing = [...new Set([...inRepo, ...verifyInputs])].filter((p) => !repoList.has(p)).map((p) => relative(repoReal, p));
  assert.deepEqual(missing, [], `content/fr/orders/SHA256SUMS lacks ${missing.length} files the run reads`);
  if (viaVault) {
    const vaultList = listed(join(VAULT_ACCEPT, 'repro', 'SHA256SUMS'), VAULT_ACCEPT);
    const vaultMissing = files.filter((p) => !p.includes('/.languageacademy/') && !vaultList.has(p));
    assert.deepEqual(vaultMissing, [], `accept/repro/SHA256SUMS lacks ${vaultMissing.length} files the run reads`);
  }
});
