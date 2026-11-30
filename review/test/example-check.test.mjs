// review/example-check.mjs on French Unit 4 (content/fr/orders/unit4.json), which needs the French frequency file.
// A listed spelling teaches the headword the acceptance run reads it as, and no other: devant (Unit 2 Lesson 10, the
// preposition) is spelled like the present participle of devoir, and must not make devoir known before Unit 4 Lesson 3.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const ORDER = join(REPO, 'content', 'fr', 'orders', 'unit4.json');
const noFrequency = (() => { const r = spawnSync(process.execPath, ['--input-type=module', '-e', `import { checkFrequency } from ${JSON.stringify(join(REPO, 'scripts/plan/accept/pack.mjs'))}; checkFrequency(${JSON.stringify(REPO)}, 'fr');`], { encoding: 'utf8' }); return r.status !== 0; })();

function check(lines) {
  const dir = mkdtempSync(join(tmpdir(), 'la-examples-'));
  try {
    const file = join(dir, 'examples.txt');
    writeFileSync(file, `${lines.join('\n')}\n`);
    return spawnSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', join(REPO, 'review', 'example-check.mjs'), 'fr', ORDER, '4', file], { encoding: 'utf8' });
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

test('a verb is not known before the lesson that lists it, even when an earlier word is spelled like one of its forms', { skip: noFrequency && 'no French frequency file on this machine' }, () => {
  const run = check(['1|Je dois partir.', '3|Je dois partir.']);
  assert.equal(run.status, 1, run.stdout + run.stderr);
  assert.match(run.stdout, /^4\.1: NOT KNOWN by this lesson: dois/m);
  assert.match(run.stdout, /^4\.3: all tokens known by this lesson/m);
});

test('a sentence of words taught by its lesson passes', { skip: noFrequency && 'no French frequency file on this machine' }, () => {
  const run = check(['2|Ça coûte combien ?', '6|Je n\'ai vu personne.', '8|Je ne trouve mes clés nulle part.']);
  assert.equal(run.status, 0, run.stdout + run.stderr);
});
