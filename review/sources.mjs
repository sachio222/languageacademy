// sources: the planning notes a reviewer reads, kept as snapshots in review/sources/ so the kit works from the
// repository alone. The originals live in the team's planning notes, which are not in this repository.
//
//   node review/sources.mjs                 check: each snapshot still has the sha256 SOURCES.json records
//   node review/sources.mjs --from <dir>    copy each file again from the planning notes at <dir> and rewrite
//                                           SOURCES.json (the team does this; a reviewer only checks)
// Exit 0 ok, 1 a snapshot differs from its record or is missing, 2 bad input.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'sources');
const LIST = join(DIR, 'SOURCES.json');
const sha = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');

// Each snapshot and where it comes from, relative to the root of the planning notes.
const UNIT_PLANS = 'projects/product/curriculum/research/course-plan/unit-plans';
export const FILES = [
  ['PLANNING-METHOD.md', `${UNIT_PLANS}/PLANNING-METHOD.md`, 'The method: how a course is planned, how a plan is scored (S and J), and the rules every lesson follows.'],
  ['WORKED-EXAMPLES.md', `${UNIT_PLANS}/WORKED-EXAMPLES.md`, 'How French Units 3 and 4 were planned, with the cause of each lesson and the loop every unit goes through.'],
  ['fr-units-1-12.md', `${UNIT_PLANS}/units-1-12.md`, 'French Units 1 to 12 as planned and written up: every lesson, its words, the cause of its place, its example sentences and culture notes.'],
  ['fr-units-13-15.md', `${UNIT_PLANS}/units-13-on.md`, 'French Units 13 to 15, written up the same way.'],
  ['fr-predictions.md', `${UNIT_PLANS}/accept/predictions.md`, 'The French record: every prediction written before a run, its result, and every review ("drill") of a unit.'],
  ['nb-unit-1.md', `${UNIT_PLANS}/pilots/norwegian-unit-1.md`, 'Norwegian Unit 1 as planned and written up, with its sentence counts and its own native-speaker list.'],
  ['any-language-design.md', 'notes/plans/2026-11-29-any-language-pipeline.md', 'The design for running the tools on any language: the language pack, hard cases, contracts and proof table, build stages, and what each stage proved.'],
  ['failure-classes.md', 'agents/skills/plan-language-course/references/failure-classes.md', 'Each kind of planning error found so far, how to spot it, how to check for it, and the case behind it.'],
  ['plan-language-course-SKILL.md', 'agents/skills/plan-language-course/SKILL.md', 'The procedure the team\'s model follows to plan, review and present a unit.'],
];

export function main(argv) {
  const i = argv.indexOf('--from');
  if (i >= 0) {
    const root = argv[i + 1];
    if (!root || !existsSync(root)) { process.stderr.write('usage: node review/sources.mjs [--from <planning notes root>]\n'); return 2; }
    const files = FILES.map(([name, from, what]) => { copyFileSync(join(root, from), join(DIR, name)); return { name, from, what, sha256: sha(join(DIR, name)) }; });
    writeFileSync(LIST, `${JSON.stringify({ schema: 'la-review-sources@1', about: 'Snapshots of the planning notes, copied into the repository so a reviewer can read them here. "from" is the path in the team\'s planning notes, which are not in this repository. node review/sources.mjs checks each snapshot against its sha256.', files }, null, 2)}\n`);
    console.log(`copied ${files.length} files and wrote ${LIST}`);
    return 0;
  }
  if (!existsSync(LIST)) { process.stderr.write(`no ${LIST}\n`); return 2; }
  const { files } = JSON.parse(readFileSync(LIST, 'utf8'));
  let bad = 0;
  for (const f of files) {
    const p = join(DIR, f.name);
    const now = existsSync(p) ? sha(p) : null;
    if (now !== f.sha256) { bad += 1; console.log(`${f.name}: ${now ? `sha256 ${now}, not the recorded ${f.sha256}` : 'missing'}`); }
  }
  console.log(bad ? `${bad} snapshot${bad === 1 ? '' : 's'} differ` : `ok: ${files.length} snapshots as recorded`);
  return bad ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = main(process.argv.slice(2));
