// fr: the guide credit and the first-pass size check of the acceptance run, on changes to the recorded French orders
// (fr-accept-guides-time.mjs holds the checks).
import test from 'node:test';
import assert from 'node:assert/strict';
import { guidesTimeChecks } from './fr-accept-guides-time.mjs';

test('fr: guides are credited where they teach, and lessons are held to the first-pass limit', async () => {
  const results = await guidesTimeChecks();
  assert.equal(results.length, 12);
  assert.deepEqual(results.filter((r) => !r.ok).map((r) => `${r.name}: ${r.detail}`), []);
});
