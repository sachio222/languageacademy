// Without the frequency files (they are never committed; a reviewer gets them from the team), every plan test that
// needs one skips, with the reason, and none fails. This runs every other test file of this folder in a child process
// whose LA_FREQUENCY_DIR is an empty folder, and asserts that nothing fails. A new test that needs a frequency file
// marks itself with skipWithoutFrequency(lang) from ./needs-frequency.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SELF = basename(fileURLToPath(import.meta.url));

test('without the frequency files, every plan test that needs one skips and none fails', { timeout: 600000 }, () => {
  const empty = mkdtempSync(join(tmpdir(), 'la-nofreq-'));
  try {
    const files = readdirSync(HERE).filter((f) => f.endsWith('.test.mjs') && f !== SELF).map((f) => join(HERE, f));
    const env = { ...process.env, LA_FREQUENCY_DIR: empty };
    delete env.NODE_TEST_CONTEXT; // a test runner of its own, not a child of this one
    const r = spawnSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', '--test', '--test-reporter=spec', ...files], { env, encoding: 'utf8', maxBuffer: 1 << 28 });
    const out = `${r.stdout}${r.stderr}`;
    const n = (k) => Number(out.match(new RegExp(`ℹ ${k} (\\d+)`))?.[1] ?? NaN);
    const failing = [...out.matchAll(/^test at (.*)$/gm)].map((m) => m[1]);
    assert.equal(n('fail'), 0, `tests that fail without the frequency files:\n${failing.join('\n')}`);
    assert.equal(r.status, 0);
    assert.ok(n('skipped') > 0, 'no test skipped, so none needs a frequency file: check that the child really ran without one');
  } finally { rmSync(empty, { recursive: true, force: true }); }
});
