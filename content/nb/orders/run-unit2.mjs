// The scored run of Norwegian Unit 2: checks the freeze (FREEZE.md), then runs the acceptance run on unit2.json.
//   node content/nb/orders/run-unit2.mjs [--repo <root>] [any flag of accept.mjs: --series 100, --why, --lessons]
// Exit 2 without scoring when a frozen file is missing or differs; otherwise the acceptance run's own exit code.
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkFreeze } from './freeze-check.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const i = args.indexOf('--repo');
const repoRoot = i < 0 ? resolve(HERE, '..', '..', '..') : resolve(args[i + 1]);
const pass = i < 0 ? args : [...args.slice(0, i), ...args.slice(i + 2)];

const r = checkFreeze({ repoRoot });
if (!r.ok) {
  console.error('run-unit2 refuses to score Norwegian Unit 2: the comparison rules differ from FREEZE.md');
  for (const c of r.changed) console.error(`  ${c.path} (${c.why})`);
  process.exit(2);
}
console.log(`freeze ok: ${r.checked} files match FREEZE.md`);
const run = spawnSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', join(repoRoot, 'scripts/plan/accept/accept.mjs'), 'nb',
  join(repoRoot, 'content/nb/orders/unit2.json'), '2', '--repo', repoRoot, ...pass], { stdio: 'inherit' });
process.exit(run.status ?? 2);
