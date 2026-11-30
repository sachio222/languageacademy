// shimServes(shimDir, repoRoot): true when <shimDir> holds the planning notes' shim (accept.mjs) and its course-repo.mjs
// points at <repoRoot>. Only then does a run through the shim read this repository's files; a clean export of a commit
// (review/rerun.sh) is another folder, and a test there must trace the export itself. Used by accept-sha-list.test.mjs.
import { existsSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function shimServes(shimDir, repoRoot) {
  if (!existsSync(join(shimDir, 'accept.mjs')) || !existsSync(join(shimDir, 'course-repo.mjs'))) return false;
  const { REPO } = await import(`${pathToFileURL(join(shimDir, 'course-repo.mjs')).href}?t=${Date.now()}`);
  return typeof REPO === 'string' && existsSync(REPO) && realpathSync(REPO) === realpathSync(repoRoot);
}
