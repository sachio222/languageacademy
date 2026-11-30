// For tests that run on a language's frequency file, which is never committed: skipWithoutFrequency(lang) is false when
// the file is in place with its pinned checksum, and otherwise the reason to skip, for node:test's `skip` option:
//   test('...', { skip: skipWithoutFrequency('fr') }, async () => { ... });
// frequency-skip.test.mjs checks that every plan test still passes or skips without the files.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkFrequency } from '../accept/pack.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

export function skipWithoutFrequency(lang, repoRoot = REPO) {
  try { checkFrequency(repoRoot, lang); return false; } catch { return `no pinned ${lang} frequency file on this machine`; }
}
