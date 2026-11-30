// review/check-records.mjs: a signed review record can be cited only while the files it reviewed are unchanged, and a
// pack file may be marked "reviewed" only when such a record covers its current checksum.
// Each test builds a throwaway git repository with a one-file pack, so no real pack data is read or changed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkRecords } from '../check-records.mjs';

const WORDS = 'curriculum-graph/languages/xx/word-list.json';
const PACK = 'curriculum-graph/languages/xx/pack.json';
const RECORD = 'review/records/xx/2026-12-01-native.json';
const sha = (text) => createHash('sha256').update(text).digest('hex');

function repo() {
  const root = mkdtempSync(join(tmpdir(), 'la-records-'));
  const git = (...args) => execFileSync('git', ['-c', 'user.email=t@example.invalid', '-c', 'user.name=t', '-c', 'commit.gpgsign=false', ...args], { cwd: root, encoding: 'utf8' }).trim();
  const write = (rel, text) => { mkdirSync(dirname(join(root, rel)), { recursive: true }); writeFileSync(join(root, rel), text); };
  git('init', '-q');
  write(WORDS, '[{"lemma":"hus","pos":"noun","gender":"n"}]\n');
  write(PACK, JSON.stringify({ schema: 'la-pack@1', lang: 'xx', native: 'en', files: { [WORDS]: { status: 'checked', by: 't', date: '2026-12-01', source: 's' } } }, null, 2));
  git('add', '-A'); git('commit', '-q', '-m', 'pack');
  const commit = git('rev-parse', 'HEAD');
  return { root, git, write, commit, cleanup: () => rmSync(root, { recursive: true, force: true }) };
}

function record(commit, over = {}) {
  return {
    schema: 'la-review-record@1',
    reviewer: { role: 'native-speaker', qualification: 'native speaker of the language, language teacher' },
    date: '2026-12-01',
    commit,
    scope: 'genders of every word in the word list',
    files: [{ path: WORDS, sha256: sha('[{"lemma":"hus","pos":"noun","gender":"n"}]\n'), checked: 'all' }],
    findings: [{ id: 'F1', file: WORDS, where: 'hus', rule: 'gender', evidence: 'et hus is right', resolution: { status: 'no-change', note: 'confirmed' } }],
    verdict: 'every gender is right',
    signed: { by: 'the reviewer named by role above', statement: 'I reviewed the files listed, at the commit named, and the findings are mine.' },
    ...over,
  };
}

const markReviewed = (r, extra = {}) => r.write(PACK, JSON.stringify({ schema: 'la-pack@1', lang: 'xx', native: 'en', files: { [WORDS]: { status: 'reviewed', by: 'reviewer', date: '2026-12-01', source: 's', review: RECORD, sha256: sha(readFileSync(join(r.root, WORDS), 'utf8')), ...extra } } }, null, 2));
const messages = (res) => res.problems.map((p) => `${p.file}: ${p.message}`).join('\n');

test('a valid record whose files are unchanged can be cited', async () => {
  const r = repo();
  try {
    r.write(RECORD, JSON.stringify(record(r.commit)));
    const res = await checkRecords({ repoRoot: r.root, cite: [RECORD] });
    assert.deepEqual(res.problems, [], messages(res));
    assert.deepEqual(res.current, [RECORD]);
  } finally { r.cleanup(); }
});

test('a record that names a commit this repository does not have fails', async () => {
  const r = repo();
  try {
    r.write(RECORD, JSON.stringify(record('0123456789abcdef0123456789abcdef01234567')));
    const res = await checkRecords({ repoRoot: r.root });
    assert.match(messages(res), /names commit 0123456789ab.* which this repository does not have/);
  } finally { r.cleanup(); }
});

test('a record whose file hash is not the hash of that file at its commit fails', async () => {
  const r = repo();
  try {
    const bad = record(r.commit);
    bad.files[0].sha256 = sha('something else');
    r.write(RECORD, JSON.stringify(bad));
    const res = await checkRecords({ repoRoot: r.root });
    assert.match(messages(res), /word-list\.json at .* has sha256 [0-9a-f]{12}.*, not the [0-9a-f]{12}.* the record gives/);
  } finally { r.cleanup(); }
});

test('a record whose file changed since the review is stale: listed as stale, and citing it fails', async () => {
  const r = repo();
  try {
    r.write(RECORD, JSON.stringify(record(r.commit)));
    r.write(WORDS, '[{"lemma":"hus","pos":"noun","gender":"m"}]\n');
    const all = await checkRecords({ repoRoot: r.root });
    assert.deepEqual(all.problems, [], messages(all));
    assert.deepEqual(all.stale.map((s) => s.record), [RECORD]);
    const cited = await checkRecords({ repoRoot: r.root, cite: [RECORD] });
    assert.match(messages(cited), /stale: .*word-list\.json changed since the review/);
  } finally { r.cleanup(); }
});

test('a record with a missing field or a bad value fails, naming the field', async () => {
  const r = repo();
  try {
    const bad = record(r.commit, { date: '1 December' });
    delete bad.reviewer.role;
    r.write(RECORD, JSON.stringify(bad));
    const res = await checkRecords({ repoRoot: r.root });
    assert.match(messages(res), /reviewer: role is required/);
    assert.match(messages(res), /date: .*does not match/);
  } finally { r.cleanup(); }
});

test('a pack file marked reviewed with a current record that covers it passes', async () => {
  const r = repo();
  try {
    r.write(RECORD, JSON.stringify(record(r.commit)));
    markReviewed(r);
    const res = await checkRecords({ repoRoot: r.root });
    assert.deepEqual(res.problems, [], messages(res));
  } finally { r.cleanup(); }
});

test('a pack file marked reviewed fails once the file changes', async () => {
  const r = repo();
  try {
    r.write(RECORD, JSON.stringify(record(r.commit)));
    markReviewed(r);
    r.write(WORDS, '[{"lemma":"hus","pos":"noun","gender":"m"}]\n');
    const res = await checkRecords({ repoRoot: r.root });
    assert.match(messages(res), /pack\.json: .*word-list\.json is marked reviewed, but no current record covers its sha256/);
  } finally { r.cleanup(); }
});

test('a pack file marked reviewed with no record, or a record that does not list it, fails', async () => {
  const r = repo();
  try {
    markReviewed(r);
    let res = await checkRecords({ repoRoot: r.root });
    assert.match(messages(res), /names review record .*2026-12-01-native\.json, which is missing/);
    r.write(RECORD, JSON.stringify(record(r.commit, { files: [], findings: [] })));
    res = await checkRecords({ repoRoot: r.root });
    assert.match(messages(res), /no current record covers its sha256/);
  } finally { r.cleanup(); }
});

test('a review by the team\'s own model cannot mark a pack file reviewed', async () => {
  const r = repo();
  try {
    r.write(RECORD, JSON.stringify(record(r.commit, { reviewer: { role: 'team-model', qualification: 'the model that wrote the pack', model: 'model name and version' } })));
    markReviewed(r);
    const res = await checkRecords({ repoRoot: r.root });
    assert.match(messages(res), /a self-review by the team's own model cannot mark a file reviewed/);
  } finally { r.cleanup(); }
});

test('a finding about a file the record does not list makes the record invalid', async () => {
  const r = repo();
  try {
    r.write(RECORD, JSON.stringify(record(r.commit, { files: [] })));
    const res = await checkRecords({ repoRoot: r.root });
    assert.match(messages(res), /finding F1 is about .*word-list\.json, which files does not list/);
  } finally { r.cleanup(); }
});

test('the command relays pack-check: a whole test pack with a reviewed file passes, and fails once that file changes', async () => {
  const ZZ = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'scripts', 'graph', 'test', 'fixtures', 'lang-zz');
  const root = mkdtempSync(join(tmpdir(), 'la-records-zz-'));
  const git = (...args) => execFileSync('git', ['-c', 'user.email=t@example.invalid', '-c', 'user.name=t', '-c', 'commit.gpgsign=false', ...args], { cwd: root, encoding: 'utf8' }).trim();
  const zzWords = 'curriculum-graph/languages/zz/word-list.json';
  const zzPack = 'curriculum-graph/languages/zz/pack.json';
  const zzRecord = 'review/records/zz/2026-12-01-outside-model.json';
  const cli = () => spawnSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), '..', 'check-records.mjs'), '--repo', root], { encoding: 'utf8', env: { ...process.env, LA_FREQUENCY_DIR: join(root, 'frequency') } });
  try {
    cpSync(ZZ, root, { recursive: true });
    git('init', '-q'); git('add', '-A'); git('commit', '-q', '-m', 'zz');
    const words = readFileSync(join(root, zzWords));
    mkdirSync(join(root, 'review', 'records', 'zz'), { recursive: true });
    writeFileSync(join(root, zzRecord), JSON.stringify({ ...record(git('rev-parse', 'HEAD')), reviewer: { role: 'outside-model', qualification: 'a model outside the team', model: 'test' }, files: [{ path: zzWords, sha256: sha(words), checked: 'all' }], findings: [] }));
    const pack = JSON.parse(readFileSync(join(root, zzPack), 'utf8'));
    pack.files[zzWords] = { ...pack.files[zzWords], status: 'reviewed', review: zzRecord, sha256: sha(words) };
    writeFileSync(join(root, zzPack), JSON.stringify(pack, null, 2));
    let run = cli();
    assert.equal(run.status, 0, run.stdout + run.stderr);
    assert.match(run.stdout, /current: review\/records\/zz\/2026-12-01-outside-model\.json/);
    writeFileSync(join(root, zzWords), words.toString().replace(/\]\s*$/, ']\n\n'));
    run = cli();
    assert.equal(run.status, 1, run.stdout + run.stderr);
    assert.match(run.stdout, /no current record covers its sha256/);
    assert.match(run.stdout, /pack-check: .*word-list\.json changed since its review/);
    assert.match(run.stdout, /stale: review\/records\/zz\/2026-12-01-outside-model\.json/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('a pack file with an open finding in its record is not reviewed', async () => {
  const r = repo();
  try {
    const open = record(r.commit);
    open.findings[0].resolution = { status: 'open', note: 'gender of hus disputed' };
    r.write(RECORD, JSON.stringify(open));
    markReviewed(r);
    const res = await checkRecords({ repoRoot: r.root });
    assert.match(messages(res), /finding F1 on it is still open/);
  } finally { r.cleanup(); }
});
