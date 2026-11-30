// The sizes a planned module may have. One source: the recipes of the language's module kinds
// (content/<lang>/recipes, unit-prep design section 7) and, for what no recipe sets, the planning method (method.json).
//
// readLimits(repoRoot, lang) -> { first_pass, table_words, minutes, exam_items, exam_minutes, guides, recipes }
//   minutes is the five-day rule: what a learner on the smallest daily option covers in five days.
//   first_pass(rows, patterns, verb) is a lesson's first-pass minutes by the course's time model (content/prep/time.mjs)
//   for a lesson written to the language's lesson recipe: one vocabulary row for each word or form it lists, one concept
//   card for each pattern, the recipe's largest item count, and the Verb forms step when it lists two or more forms of
//   one verb. A lesson is held to minutes by this number; it has no cap on its number of words.
// lessonFirstPass(module, limits, lookups) -> that number for one planned lesson of a course plan.
import { loadRecipes } from '../content/prep/recipes.mjs';
import { fiveDayMinutes, moduleMinutes, stepMinutes } from '../content/prep/time.mjs';
import { planPaths, readMethod } from './plan.mjs';

export function firstPassOf(recipes) {
  const recipe = recipes.byKind.get('lesson');
  const verbStep = stepMinutes({ kind: 'lesson', conjugation: {} }, 'verb-forms', recipes.time);
  const ids = (n, p) => Array.from({ length: n }, (_, i) => `${p}${i}`);
  return (rows, patterns, verb = false) => moduleMinutes({ module_key: 'planned', kind: 'lesson', status: 'planned', plan: { words: ids(rows, 'w'), constructions: ids(patterns, 'p') } }, recipes.time, { recipe }).first_pass + (verb ? verbStep : 0);
}

export function readLimits(repoRoot, lang) {
  const recipes = loadRecipes(planPaths(repoRoot, lang).content);
  const size = (kind) => recipes.byKind.get(kind).size;
  return {
    first_pass: firstPassOf(recipes),
    table_words: size('reading').new_words.max,
    minutes: fiveDayMinutes(recipes.time),
    exam_items: size('unit_exam').cap_items,
    exam_minutes: size('unit_exam').cap_minutes,
    guides: readMethod().unit.max_guides,
    recipes,
  };
}

// A planned lesson's first pass: its words and forms are its rows, its constructions its concept cards, and it runs the
// Verb forms step when two or more of its words are forms of one verb.
export function lessonFirstPass(module, limits, lookups) {
  const words = module.teaches.words;
  const perVerb = new Map();
  for (const id of words) {
    const of = lookups.forms.get(id)?.of;
    if (of && lookups.headwords.get(of)?.pos === 'verb') perVerb.set(of, (perVerb.get(of) ?? 0) + 1);
  }
  return limits.first_pass(words.length, module.teaches.constructions.length, [...perVerb.values()].some((n) => n > 1));
}
