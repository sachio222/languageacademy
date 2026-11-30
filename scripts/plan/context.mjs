// What a plan is checked against: the course as written, and the same course with the plan counted as if written.
//
// planContext({ repoRoot, lang, plan }) -> { base, projected, stubs, written, moved, after, position, lookups }
//   base       the checker context of the written course only (planned module files are left out), from runCheck
//   stubs      the plan's modules as the projection reads them, in plan order, from placePlan
//   moved      Map<module_key, { position, unitId }>: written modules of a still-planned unit, at their plan slot
//   after      the last position of the written course that the plan leaves where it is
//   projected  base with each stub counted as written from its plan (scripts/graph/projection.mjs), and each moved
//              module at its plan slot
//   position   Map<module_key, position> for the plan's modules not yet written
//   lookups    { headwords, forms, constructions }: Map<id, node> of the language's graph
// Nothing here is specific to a language: the graph and the content loader are given the language code.
import { join } from 'node:path';
import { loadCourse } from '../content/load.mjs';
import { runCheck } from '../graph/check.mjs';
import { projectContext } from '../graph/projection.mjs';
import { levelReport } from '../graph/rules/levels.mjs';
import { planPaths, plain, TEACHES } from './plan.mjs';

/**
 * Where the plan puts its modules in the course. course: the written modules, [{ moduleKey, position, unitId, unitKey }].
 * From the first plan unit with a module not yet written, every plan unit is laid out in plan order: its stubs and its
 * written modules (a reading written ahead of its lessons) each take the next position, so a reading falls in its own
 * unit, before that unit's practice set. The written course before that stays where it is, and each placed unit takes
 * the next unit index.
 * Returns { stubs, moved: Map<module_key, { position, unitId }>, after }.
 */
export function placePlan(plan, course) {
  const written = new Map(course.map((m) => [m.moduleKey, m]));
  const first = plan.units.findIndex((u) => u.modules.some((m) => !written.has(m.module_key)));
  const placed = first < 0 ? [] : plan.units.slice(first);
  const placedKeys = new Set(placed.flatMap((u) => u.modules.map((m) => m.module_key)));
  const stays = course.filter((m) => !placedKeys.has(m.moduleKey));
  const after = Math.max(0, ...stays.map((m) => m.position));
  // The written course numbers only the units it holds, so each placed unit takes the next index after the one before.
  let unitId = Math.max(0, ...stays.map((m) => m.unitId).filter(Number.isInteger));
  const stubs = [];
  const moved = new Map();
  let position = after;
  for (const unit of placed) {
    unitId += 1;
    for (const module of unit.modules) {
      position += 1;
      if (written.has(module.module_key)) { moved.set(module.module_key, { position, unitId }); continue; }
      const teaches = TEACHES[module.kind];
      stubs.push({
        module_key: module.module_key, kind: module.kind, title: plain(module.title), position,
        unit_key: unit.unit_key, unit_index: unitId, unit_name: plain(unit.title),
        plan: {
          words: teaches.includes('words') ? [...module.teaches.words] : [],
          constructions: teaches.includes('constructions') ? [...module.teaches.constructions] : [],
        },
      });
    }
  }
  return { stubs, moved, after };
}

/** The plan's additions to written modules as { module_key: [word ids] }, for written modules only. */
export const additionsOf = (plan, written) => Object.fromEntries(Object.entries(plan.additions ?? {}).filter(([k]) => written.has(k)).map(([k, xs]) => [k, xs.map((x) => x.id)]));

export async function planContext({ repoRoot, lang, plan, dictionaryForms }) {
  const paths = planPaths(repoRoot, lang);
  const content = loadCourse({ root: paths.content, graphDir: paths.graphLang, planned: false });
  const { ctx: base } = await runCheck({ repoRoot, lang, content, dictionaryForms });
  const written = new Set(base.course.map((m) => m.moduleKey));
  const { stubs, moved, after } = placePlan(plan, base.course);
  // The projection counts each moved module at its plan slot; base keeps the written course as the checker reads it.
  const course = base.course.map((m) => (moved.has(m.moduleKey) ? { ...m, ...moved.get(m.moduleKey) } : m));
  const projected = projectContext({ ...base, course }, stubs, additionsOf(plan, written));
  const g = projected.graph;
  const lookups = {
    headwords: new Map(g.headwords.map((h) => [h.id, h])),
    forms: new Map(g.forms.map((f) => [f.id, f])),
    constructions: new Map([...(g.constructions ?? []), ...(g.paradigms ?? [])].map((c) => [c.id, c])),
  };
  return { base, projected, stubs, written, moved, after, position: new Map(stubs.map((s) => [s.module_key, s.position])), lookups };
}

/** Where the course, with the plan counted, reaches each level: { A1: position | null, ... } (through that level). */
export function levelsReached(projected) {
  const report = levelReport(projected);
  return Object.fromEntries(Object.entries(report.levels).map(([level, l]) => [level, l.cumulative.reachedAt]));
}
