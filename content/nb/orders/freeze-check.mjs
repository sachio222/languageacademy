// Checks the files FREEZE.md lists against their recorded sha256.
//   node content/nb/orders/freeze-check.mjs [--repo <root>]
// Exit 0 when every file is present and unchanged; 2, naming each file, when one is missing or differs.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const FREEZE_FILE = join(HERE, 'FREEZE.md');

/** The `sha256  path` lines of the newest freeze in FREEZE.md: the last fenced block that holds such lines. Earlier
 * freezes stay in the file as the record; only the newest one is checked. */
export function frozenList(freezeFile = FREEZE_FILE) {
  const blocks = []; let cur = null;
  for (const line of readFileSync(freezeFile, 'utf8').split('\n')) {
    if (line.trim().startsWith('```')) { if (cur) { if (cur.length) blocks.push(cur); cur = null; } else cur = []; continue; }
    const m = /^([0-9a-f]{64}) {2}(\S+)$/.exec(line.trim());
    if (m) (cur ?? (blocks.push([]), blocks.at(-1))).push({ sha256: m[1], path: m[2] });
  }
  const out = blocks.at(-1) ?? [];
  if (!out.length) throw new Error(`${freezeFile} lists no frozen file`);
  return out;
}

/** { ok, checked, changed: [{ path, why }] } for the repository at repoRoot. */
export function checkFreeze({ repoRoot, freezeFile = FREEZE_FILE }) {
  const list = frozenList(freezeFile);
  const changed = [];
  for (const { sha256, path } of list) {
    const file = join(repoRoot, path);
    if (!existsSync(file)) { changed.push({ path, why: 'missing' }); continue; }
    const now = createHash('sha256').update(readFileSync(file)).digest('hex');
    if (now !== sha256) changed.push({ path, why: 'sha256 differs' });
  }
  return { ok: changed.length === 0, checked: list.length, changed };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--repo');
  const repoRoot = i < 0 ? resolve(HERE, '..', '..', '..') : resolve(args[i + 1]);
  const r = checkFreeze({ repoRoot });
  if (r.ok) console.log(`freeze ok: ${r.checked} files match FREEZE.md`);
  else {
    for (const c of r.changed) console.error(`frozen file changed: ${c.path} (${c.why})`);
    process.exit(2);
  }
}
