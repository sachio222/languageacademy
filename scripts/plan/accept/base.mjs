// The inputs every acceptance tool shares, built once per language and repository, read-only: the same universe, cost
// and course modules plan:speed builds, the language's pack, and the size limit of a planned lesson.
//
// build({ repoRoot, lang }) -> { plan, graph, U, ours, cost, free, units, taughtAt, fitRows, firstPass, fiveDay, locked,
//                                pack, paths, frequency, withWords }
//   ours       today's course in order: { position, unit, key, title, kind, written, minutes, added, words, patterns, order }
//   cost       study minutes fitted on today's written lessons: c0 a lesson, cw a word, cp a pattern, unit (reading,
//              practice set and exam) every `every` teaching lessons. S and J are timed with these.
//   firstPass  (rows, patterns, verb) -> first-pass minutes of a planned lesson by the course's time model
//              (scripts/plan/limits.mjs); fiveDay is the limit, the first pass a learner on the smallest daily option
//              covers in five days. These are first-pass minutes, never study minutes.
//   locked     units the plan has locked (content/<lang>/orders/plan-state.json): a size check reports their lessons only
//   frequency  { file, sha256, pinned }: the frequency file read, checked against the pack's pin (pack.mjs)
//   withWords  (ids) -> U with those headwords added, for words an order lists that today's course never teaches
//              (U itself when there are none); each counts as taught after the last module of today's course
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadCourse } from '../../content/load.mjs';
import { loadRecipes } from '../../content/prep/recipes.mjs';
import { moduleMinutes, fiveDayMinutes } from '../../content/prep/time.mjs';
import { cognateOpening } from '../../graph/timeline.mjs';
import { planContext } from '../context.mjs';
import { readRanks } from '../frequency.mjs';
import { firstPassOf } from '../limits.mjs';
import { readRoles } from '../method-score.mjs';
import { planPaths, readPlan } from '../plan.mjs';
import { fitCost, universe } from '../speed.mjs';
import { readFamilies } from '../cognates.mjs';
import { checkFrequency, readPack } from './pack.mjs';

const TEACHING = new Set(['lesson', 'guide']);
// The levels whose core lists the universe reads, as the common European framework names them.
const CORE_LEVELS = ['A1', 'A2', 'B1'];
const built = new Map();

export function build({ repoRoot, lang }) {
  const key = `${repoRoot}|${lang}`;
  if (!built.has(key)) built.set(key, make(repoRoot, lang));
  return built.get(key);
}

async function make(repoRoot, lang) {
  const pack = readPack(repoRoot, lang);
  const frequency = checkFrequency(repoRoot, lang);
  const plan = readPlan(repoRoot, lang);
  const table = readRoles(repoRoot, lang);
  const { projected } = await planContext({ repoRoot, lang, plan });
  const paths = planPaths(repoRoot, lang);
  const graph = projected.graph;
  const hwIds = new Set(graph.headwords.map((h) => h.id));
  const free = new Set([...(projected.reference ?? []), ...cognateOpening(graph, projected.course).keys()].filter((id) => hwIds.has(id)));
  const ranks = readRanks(lang);
  const core = {};
  for (const lv of CORE_LEVELS) {
    const f = join(repoRoot, 'curriculum-graph', 'core', 'levels', `${lang}-${lv}.json`);
    if (existsSync(f)) { const d = JSON.parse(readFileSync(f, 'utf8')); core[lv] = { words: d.words ?? [], constructions: d.constructions ?? [] }; }
  }
  const fam = readFamilies(repoRoot, plan.native, lang, graph);
  const U = universe({ graph, table, taughtAt: projected.timeline.taughtAt, free, ranks, core, families: fam?.members ?? new Map() });
  const added = new Map(Object.entries(plan.additions ?? {}).map(([k, xs]) => [k, new Set(xs.map((x) => x.id))]));
  const content = loadCourse({ root: paths.content, graphDir: paths.graphLang, planned: true });
  const recipes = loadRecipes(paths.content);
  const ordered = [...projected.course].sort((a, b) => a.position - b.position);
  const itemsAt = new Map();
  for (const [id, x] of [...U.words, ...U.patterns]) { if (!itemsAt.has(x.at)) itemsAt.set(x.at, []); itemsAt.get(x.at).push(id); }
  const ours = ordered.map((m) => {
    const json = content.modules.get(m.moduleKey);
    let minutes = 0;
    if (json && recipes.byKind.has(json.kind)) { const t = moduleMinutes(json, recipes.time, { recipe: recipes.byKind.get(json.kind) }); minutes = t.first_pass + t.review; }
    const ids = (itemsAt.get(m.position) ?? []).sort((a, b) => (U.patterns.has(a) ? 1 : 0) - (U.patterns.has(b) ? 1 : 0));
    return { position: m.position, unit: m.unitKey, key: m.moduleKey, title: json?.title ?? m.title, kind: json?.kind ?? m.kind, written: json?.status !== 'planned', minutes,
      added: ids.filter((id) => added.get(m.moduleKey)?.has(id)).length, words: ids.filter((id) => U.words.has(id)), patterns: ids.filter((id) => U.patterns.has(id)), order: ids };
  });
  const fitRows = ours.filter((m) => m.written && TEACHING.has(m.kind) && m.minutes > 0).map((m) => ({ words: m.words.length - m.added, patterns: m.patterns.length, minutes: m.minutes }));
  const fit = fitCost(fitRows);
  const units = [...new Set(ours.map((m) => m.unit))];
  const overheadOf = (u) => ours.filter((m) => m.unit === u && !TEACHING.has(m.kind)).reduce((s, m) => s + m.minutes, 0);
  const teachingOf = (u) => ours.filter((m) => m.unit === u && TEACHING.has(m.kind)).length;
  const unitMin = units.reduce((s, u) => s + overheadOf(u), 0) / units.length;
  const every = Math.max(1, Math.round(units.reduce((s, u) => s + teachingOf(u), 0) / units.length));
  const cost = { c0: Math.max(0, fit.c0), cw: Math.max(0, fit.cw), cp: Math.max(0, fit.cp), unit: unitMin, every, r2: fit.r2 };
  // The item set with headwords added that today's course never teaches (words an order lists): each counted as taught
  // after the last module, so no module of today's course teaches it and every order that places it pays for it.
  const after = Math.max(0, ...ordered.map((m) => m.position)) + 1;
  const extended = new Map();
  const withWords = (ids) => {
    const extra = [...new Set(ids)].filter((id) => !U.words.has(id) && !U.free.has(id)).sort();
    if (!extra.length) return U;
    const k = extra.join(' ');
    if (!extended.has(k)) extended.set(k, universe({ graph, table, taughtAt: new Map([...projected.timeline.taughtAt, ...extra.map((id) => [id, after])]), free, ranks, core, families: fam?.members ?? new Map() }));
    return extended.get(k);
  };
  return { plan, graph, U, ours, cost, free, units, taughtAt: projected.timeline.taughtAt, fitRows, firstPass: firstPassOf(recipes), fiveDay: fiveDayMinutes(recipes.time), locked: pack.locked, pack, paths, frequency, withWords };
}
