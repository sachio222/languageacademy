// The frequency file is pinned by checksum: a pack that names one in curriculum-graph/languages/<lang>/frequency.json
// gets a run only when the local file is there and has that sha256. No frequency value is written anywhere.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkFrequency } from '../accept/pack.mjs';

function setup(content, pinned) {
  const root = mkdtempSync(join(tmpdir(), 'la-freq-'));
  const freq = join(root, 'freq');
  mkdirSync(freq);
  mkdirSync(join(root, 'curriculum-graph', 'languages', 'zz'), { recursive: true });
  if (content !== null) writeFileSync(join(freq, 'zz.tsv'), content);
  if (pinned) writeFileSync(join(root, 'curriculum-graph', 'languages', 'zz', 'frequency.json'), JSON.stringify({ schema: 'la-frequency-pin@1', file: 'zz.tsv', sha256: pinned, source: 'test' }));
  return { root, freq };
}
const sha = (s) => createHash('sha256').update(s).digest('hex');

test('a pinned file with the pinned checksum passes, and the checksum is returned', () => {
  const { root, freq } = setup('blip\t9\n', sha('blip\t9\n'));
  assert.deepEqual(checkFrequency(root, 'zz', freq), { file: join(freq, 'zz.tsv'), sha256: sha('blip\t9\n'), pinned: true });
  rmSync(root, { recursive: true });
});

test('a pinned file that is missing stops the run with the expected checksum and where to get the file', () => {
  const { root, freq } = setup(null, sha('blip\t9\n'));
  assert.throws(() => checkFrequency(root, 'zz', freq), (e) => /no frequency file/.test(e.message) && e.message.includes(sha('blip\t9\n')) && e.message.includes('zz.tsv') && /source: test/.test(e.message));
  rmSync(root, { recursive: true });
});

test('a pinned file whose checksum differs stops the run and names both checksums', () => {
  const { root, freq } = setup('blip\t8\n', sha('blip\t9\n'));
  assert.throws(() => checkFrequency(root, 'zz', freq), (e) => /checksum differs/.test(e.message) && e.message.includes(sha('blip\t9\n')) && e.message.includes(sha('blip\t8\n')));
  rmSync(root, { recursive: true });
});

test('a pack with no pin runs as before, with or without a file', () => {
  const { root, freq } = setup('blip\t9\n', null);
  assert.deepEqual(checkFrequency(root, 'zz', freq), { file: join(freq, 'zz.tsv'), sha256: sha('blip\t9\n'), pinned: false });
  rmSync(root, { recursive: true });
  const b = setup(null, null);
  assert.deepEqual(checkFrequency(b.root, 'zz', b.freq), { file: null, sha256: null, pinned: false });
  rmSync(b.root, { recursive: true });
});
