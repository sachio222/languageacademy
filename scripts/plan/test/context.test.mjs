// planContext places the plan in the course: a planned unit's written modules sit in their plan slot, among its stubs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { placePlan, planContext } from '../context.mjs';
import { PLAN_FILE, REPO_ROOT, readPlan } from '../plan.mjs';

const mod = (key, kind = 'lesson') => ({ module_key: key, kind, title: key, teaches: { words: [], constructions: [] } });
const written = (moduleKey, position, unitId, unitKey) => ({ moduleKey, position, unitId, unitKey });

test('a written module of a still-planned unit keeps its plan slot, and each placed unit takes the next index', () => {
  const course = [
    written('w1', 1, 1, 'unit1'), written('w2', 2, 1, 'unit1'),
    written('a-done', 3, 2, 'unit2'),
    written('r3', 4, 3, 'unit3'),
    written('r4', 5, 4, 'unit4'),
  ];
  const plan = { units: [
    { unit_key: 'unit2', title: 'Two', modules: [mod('a-done')] },
    { unit_key: 'unit3', title: 'Three', modules: [mod('l3a'), mod('l3b'), mod('r3', 'reading'), mod('e3', 'unit_exam')] },
    { unit_key: 'unit4', title: 'Four', modules: [mod('l4'), mod('r4', 'reading'), mod('e4', 'unit_exam')] },
    { unit_key: 'unit5', title: 'Five', modules: [mod('l5')] },
  ] };
  const { stubs, moved, after } = placePlan(plan, course);
  assert.equal(after, 3, 'the written course up to the last fully written unit stays where it is');
  assert.deepEqual(stubs.map((s) => [s.module_key, s.position, s.unit_index]), [
    ['l3a', 4, 3], ['l3b', 5, 3], ['e3', 7, 3], ['l4', 8, 4], ['e4', 10, 4], ['l5', 11, 5],
  ]);
  assert.deepEqual([...moved], [['r3', { position: 6, unitId: 3 }], ['r4', { position: 9, unitId: 4 }]]);
});

test('a plan with nothing written in its open units follows the written course', () => {
  const course = [written('w1', 1, 1, 'unit1'), written('w2', 2, 1, 'unit1')];
  const plan = { units: [{ unit_key: 'unit2', title: 'Two', modules: [mod('l2a'), mod('l2b')] }] };
  const { stubs, moved, after } = placePlan(plan, course);
  assert.equal(after, 2);
  assert.deepEqual(stubs.map((s) => [s.module_key, s.position, s.unit_index]), [['l2a', 3, 2], ['l2b', 4, 2]]);
  assert.equal(moved.size, 0);
});

const languages = readdirSync(join(REPO_ROOT, 'content')).filter((lang) => existsSync(join(REPO_ROOT, 'content', lang, PLAN_FILE)));
for (const lang of languages) {
  test(`${lang}: every plan unit sits in one run of positions, in plan order, under one unit index`, async () => {
    const plan = readPlan(REPO_ROOT, lang);
    const { projected } = await planContext({ repoRoot: REPO_ROOT, lang, plan });
    const at = new Map(projected.course.map((m) => [m.moduleKey, m]));
    let previous = null;
    for (const unit of plan.units) {
      const rows = unit.modules.map((m) => at.get(m.module_key));
      rows.forEach((r, i) => {
        assert.ok(r, `${unit.unit_key}: ${unit.modules[i].module_key} is in the course`);
        assert.equal(r.unitKey, unit.unit_key, `${r.moduleKey} is in ${unit.unit_key}`);
        assert.equal(r.unitId, rows[0].unitId, `${r.moduleKey} has the unit index of ${unit.unit_key}`);
        if (i > 0) assert.equal(r.position, rows[i - 1].position + 1, `${r.moduleKey} follows ${rows[i - 1].moduleKey} in ${unit.unit_key}`);
      });
      if (previous) {
        assert.equal(rows[0].position, previous.at(-1).position + 1, `${unit.unit_key} follows the unit before it`);
        assert.equal(rows[0].unitId, previous[0].unitId + 1, `${unit.unit_key} has the next unit index`);
      }
      previous = rows;
    }
  });
}
