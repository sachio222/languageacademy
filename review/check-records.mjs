// check-records: can each signed review record still be cited, and is every pack file marked "reviewed" covered by one?
//
//   node review/check-records.mjs [--cite <record> ...] [--repo <root>]
//
// A record (review/record-schema.json, saved under review/records/) names a commit and the sha256 of each file it
// reviewed at that commit. For every record this check asks:
//   - is it well formed (the schema)?
//   - does the repository have its commit, and is each sha256 the hash of that file at that commit?
//   - is it current: does each file still have that sha256 in this checkout? A record whose file changed is stale.
//     It stays in the folder as history, but it can no longer be cited.
// For every pack (curriculum-graph/languages/<lang>/pack.json) it asks, of each file marked "reviewed": does the
// record its entry names exist, is it valid and current, does it list this file with the file's current sha256, was
// it made by someone other than the team's own model, and is no finding on the file still open or disputed? The same
// packs then go through pack-check (scripts/plan/accept/pack-check.mjs), which reports a reviewed file whose checksum
// changed since its review, and its review-related problems are printed here too.
// --cite <record> names a record someone wants to cite: it must be valid and current, or the check fails.
//
// Prints one line per problem, then the current and stale records, then "ok" or the number of problems.
// Exit 0 ok, 1 problems, 2 not a git checkout or bad arguments.
// checkRecords({ repoRoot, cite? }) -> { problems: [{ file, message }], current: [record paths], stale: [{ record, files }] }
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve as resolvePath, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolvePath(HERE, '..');
const SCHEMA = JSON.parse(readFileSync(join(HERE, 'record-schema.json'), 'utf8'));
const RECORDS_DIR = 'review/records';
const BLOCKING = new Set(['open', 'disputed']);
const sha = (buf) => createHash('sha256').update(buf).digest('hex');
const toPosix = (p) => p.split(sep).join('/');

/** The subset of JSON Schema that record-schema.json uses, so the schema file stays the one contract. */
function validate(value, schema, at, out) {
  const here = at || 'record';
  if ('const' in schema && value !== schema.const) { out.push(`${here}: must be ${JSON.stringify(schema.const)}`); return; }
  if (schema.enum && !schema.enum.includes(value)) { out.push(`${here}: ${JSON.stringify(value)} is not one of ${schema.enum.join(', ')}`); return; }
  const type = schema.type;
  if (type === 'object') {
    if (!value || typeof value !== 'object' || Array.isArray(value)) { out.push(`${here}: must be an object`); return; }
    for (const k of schema.required ?? []) if (!(k in value)) out.push(`${here}: ${k} is required`);
    for (const [k, v] of Object.entries(value)) {
      const sub = schema.properties?.[k];
      if (!sub) { if (schema.additionalProperties === false) out.push(`${here}: ${k} is not a field of a record`); continue; }
      validate(v, sub, at ? `${at}.${k}` : k, out);
    }
  } else if (type === 'array') {
    if (!Array.isArray(value)) { out.push(`${here}: must be a list`); return; }
    value.forEach((v, i) => validate(v, schema.items ?? {}, `${here}[${i}]`, out));
  } else if (type === 'string') {
    if (typeof value !== 'string') { out.push(`${here}: must be text`); return; }
    if (schema.minLength && value.length < schema.minLength) out.push(`${here}: must have at least ${schema.minLength} characters`);
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) out.push(`${here}: ${JSON.stringify(value)} does not match ${schema.pattern}`);
  } else if (type === 'integer') {
    if (!Number.isInteger(value)) out.push(`${here}: must be a whole number`);
  }
}

function listRecords(root) {
  const dir = join(root, RECORDS_DIR);
  const found = [];
  const walk = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else if (n.endsWith('.json')) found.push(toPosix(relative(root, p))); } };
  if (existsSync(dir)) walk(dir);
  return found.sort();
}

function gitOf(root) {
  return {
    hasCommit: (c) => { try { execFileSync('git', ['-C', root, 'cat-file', '-e', `${c}^{commit}`], { stdio: 'ignore' }); return true; } catch { return false; } },
    fileAt: (c, path) => { try { return execFileSync('git', ['-C', root, 'show', `${c}:${path}`], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 30 }); } catch { return null; } },
  };
}

/** Judge one record: { valid, problems, staleFiles, data }. */
function judge(root, git, rel) {
  const problems = [];
  let data;
  try { data = JSON.parse(readFileSync(join(root, rel), 'utf8')); } catch (e) { return { valid: false, problems: [`not readable JSON: ${e.message}`], staleFiles: [], data: null }; }
  validate(data, SCHEMA, '', problems);
  if (problems.length) return { valid: false, problems, staleFiles: [], data };
  if (!git.hasCommit(data.commit)) return { valid: false, problems: [`names commit ${data.commit}, which this repository does not have`], staleFiles: [], data };
  const staleFiles = [];
  for (const f of data.files) {
    const then = git.fileAt(data.commit, f.path);
    if (then === null) { problems.push(`${f.path} is not in commit ${data.commit.slice(0, 12)}`); continue; }
    const thenSha = sha(then);
    if (thenSha !== f.sha256) { problems.push(`${f.path} at ${data.commit.slice(0, 12)} has sha256 ${thenSha}, not the ${f.sha256} the record gives`); continue; }
    const now = join(root, f.path);
    const nowSha = existsSync(now) && statSync(now).isFile() ? sha(readFileSync(now)) : null;
    if (nowSha !== f.sha256) staleFiles.push({ path: f.path, now: nowSha });
  }
  const listed = new Set(data.files.map((f) => f.path));
  for (const x of data.findings) if (x.file && !listed.has(x.file)) problems.push(`finding ${x.id} is about ${x.file}, which files does not list`);
  return { valid: problems.length === 0, problems, staleFiles, data };
}

function packFilesOf(root) {
  const dir = join(root, 'curriculum-graph', 'languages');
  if (!existsSync(dir)) return [];
  return readdirSync(dir).map((lang) => ({ lang, rel: `curriculum-graph/languages/${lang}/pack.json` })).filter((p) => existsSync(join(root, p.rel)));
}

export async function checkRecords({ repoRoot = REPO_ROOT, cite = [] } = {}) {
  const root = resolvePath(repoRoot);
  const git = gitOf(root);
  const problems = [];
  const bad = (file, message) => problems.push({ file, message });
  const stored = listRecords(root);
  const judged = new Map();
  const judgeOnce = (rel) => { if (!judged.has(rel)) judged.set(rel, existsSync(join(root, rel)) ? judge(root, git, rel) : null); return judged.get(rel); };

  for (const rel of stored) { const j = judgeOnce(rel); for (const m of j.problems) bad(rel, m); }

  for (const rel of cite.map((c) => toPosix(relative(root, resolvePath(root, c))))) {
    const j = judgeOnce(rel);
    if (!j) bad(rel, 'cited, but there is no such record');
    else if (!j.valid) { if (!stored.includes(rel)) for (const m of j.problems) bad(rel, m); }
    else for (const s of j.staleFiles) bad(rel, `stale: ${s.path} changed since the review (sha256 now ${s.now ?? 'none: the file is gone'}); this record cannot be cited`);
  }

  for (const pack of packFilesOf(root)) {
    let p;
    try { p = JSON.parse(readFileSync(join(root, pack.rel), 'utf8')); } catch { continue; } // pack-check reports an unreadable pack.json
    for (const [path, e] of Object.entries(p?.files ?? {})) {
      if (e?.status !== 'reviewed') continue;
      const file = join(root, path);
      const nowSha = existsSync(file) && statSync(file).isFile() ? sha(readFileSync(file)) : null;
      const j = typeof e.review === 'string' ? judgeOnce(e.review) : null;
      if (!j) { bad(pack.rel, `${path} names review record ${e.review ?? '(none)'}, which is missing`); continue; }
      if (!j.valid) { bad(pack.rel, `${path} names review record ${e.review}, which is not valid`); continue; }
      if (j.data.reviewer.role === 'team-model') bad(pack.rel, `${path}: its record ${e.review} is a self-review by the team's own model; a self-review by the team's own model cannot mark a file reviewed`);
      const covers = j.data.files.some((f) => f.path === path && f.sha256 === nowSha);
      if (!covers) bad(pack.rel, `${path} is marked reviewed, but no current record covers its sha256 (now ${nowSha ?? 'none'}); set it back to checked until it is reviewed again`);
      if (e.sha256 !== nowSha) bad(pack.rel, `${path}: pack.json gives sha256 ${e.sha256 ?? 'none'}, the file has ${nowSha ?? 'none'}`);
      for (const x of j.data.findings) if (x.file === path && BLOCKING.has(x.resolution.status)) bad(pack.rel, `${path}: finding ${x.id} on it is still ${x.resolution.status} in ${e.review}`);
    }
  }

  const current = []; const stale = [];
  for (const rel of stored) {
    const j = judged.get(rel);
    if (!j?.valid) continue;
    if (j.staleFiles.length) stale.push({ record: rel, files: j.staleFiles.map((s) => s.path) }); else current.push(rel);
  }
  return { problems, current, stale };
}

/** pack-check's own problems about reviewed files, for each pack that marks any file reviewed. */
async function packCheckReviewProblems(root) {
  const out = [];
  const marksReviewed = (pk) => { try { return Object.values(JSON.parse(readFileSync(join(root, pk.rel), 'utf8')).files ?? {}).some((e) => e?.status === 'reviewed'); } catch { return false; } };
  const packs = packFilesOf(root).filter(marksReviewed);
  if (!packs.length) return out;
  // The tools of this checkout judge the pack at root, as pack-check --repo does.
  const { checkPack } = await import(pathToFileURL(join(REPO_ROOT, 'scripts', 'plan', 'accept', 'pack-check.mjs')).href);
  for (const pk of packs) {
    const { problems } = await checkPack({ repoRoot: root, lang: pk.lang });
    for (const p of problems) if (p.file === pk.rel && /review/.test(p.message)) out.push({ file: p.file, message: `pack-check: ${p.message}` });
  }
  return out;
}

export async function main(argv) {
  const args = [...argv];
  const take = (n) => { const i = args.indexOf(n); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
  const root = resolvePath(take('--repo') ?? REPO_ROOT);
  const cite = [];
  for (let c = take('--cite'); c; c = take('--cite')) cite.push(c);
  if (args.length) { process.stderr.write('usage: node review/check-records.mjs [--cite <record> ...] [--repo <root>]\n'); return 2; }
  try { execFileSync('git', ['-C', root, 'rev-parse', '--git-dir'], { stdio: 'ignore' }); } catch { process.stderr.write(`${root} is not a git checkout; a record's commit cannot be checked without one\n`); return 2; }
  const res = await checkRecords({ repoRoot: root, cite });
  const problems = [...res.problems, ...(await packCheckReviewProblems(root))];
  const lines = problems.map((p) => `${p.file}: ${p.message}`);
  for (const r of res.current) lines.push(`current: ${r}`);
  for (const s of res.stale) lines.push(`stale: ${s.record} (changed since the review: ${s.files.join(', ')})`);
  if (!res.current.length && !res.stale.length) lines.push(`note: no records under ${RECORDS_DIR}`);
  lines.push(problems.length ? `${problems.length} problem${problems.length === 1 ? '' : 's'}` : 'ok');
  process.stdout.write(`${lines.join('\n')}\n`);
  return problems.length ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = await main(process.argv.slice(2));
