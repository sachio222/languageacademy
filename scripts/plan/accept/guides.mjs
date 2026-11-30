// What each guide of a plan teaches, read from the language's guide data: content/<lang>/orders/guides.json
// (schema la-plan-guides@1). No language's guides are named here. A generator calls guide(unit, lesson, title) for each
// guide it places, and credit(lessons) for lessons it takes over from an older order file (the locked units).
//   patterns   patterns the guide teaches first: counted from the guide
//   gathers    patterns earlier lessons list, which the guide puts into one rule; a gathered pattern that no earlier
//              lesson lists is counted from the guide (accept.mjs)
//   spellings  words the guide teaches that no lesson teaches
//   rule       the rule the guide states, in words; every guide needs items or a rule
//
// guideTools(read, nameOf) -> { readGuides, guide, credit }: read(source) returns the data of one guide file; source is
// what the caller passes as the last argument of guide() and credit() (a language code, or another name the reader
// knows); nameOf(source) names that file in an error.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { packPaths } from './pack.mjs';

/** A lesson of an order is a guide when its kind says so, or, in order files with no kind, when its title starts with "Guide". */
export const isGuide = (l) => l.kind === 'guide' || /^guide/i.test(l.title ?? '');
/** The text of a guide's row in the write-up: its rule, then how the run credits it. */
export const rowText = (g) => [g.rule, g.credit].filter(Boolean).join(' ');
const hasItems = (g) => (Array.isArray(g.spellings) ? g.spellings.length > 0 : !!(g.spellings ?? '').trim()) || (g.patterns ?? []).length > 0;

export const guidesFile = (repoRoot, lang) => join(packPaths(repoRoot, lang).orders, 'guides.json');
export const readGuidesFile = (file) => JSON.parse(readFileSync(file, 'utf8'));

export function guideTools(read, name = (source) => String(source)) {
  function entryOf(unit, lesson, title, source) {
    const g = read(source).guides[`${unit}.${lesson}`];
    if (!g) throw new Error(`${name(source)} has no guide at ${unit}.${lesson} ("${title}")`);
    if (g.title !== title) throw new Error(`${name(source)} calls ${unit}.${lesson} "${g.title}", the generator "${title}"`);
    if (!hasItems(g) && !(g.rule ?? '').trim()) throw new Error(`guide ${unit}.${lesson} "${title}" has neither items nor a rule`);
    return g;
  }
  /** The order entry of the guide at unit.lesson. */
  function guide(unit, lesson, title, source) {
    const g = entryOf(unit, lesson, title, source);
    return { unit, lesson, title, extra: false, spellings: g.spellings ?? '', patterns: g.patterns ?? [], gathers: g.gathers ?? [], rule: g.rule };
  }
  /** Lessons taken from an older order file, with each guide's entry filled from the data. Other lessons are untouched. */
  function credit(lessons, source) {
    return lessons.map((l) => {
      if (!isGuide(l)) return l;
      const g = entryOf(l.unit, l.lesson, l.title, source);
      return { ...l, spellings: (g.spellings ?? '') || l.spellings, patterns: g.patterns ?? [], gathers: g.gathers ?? [], rule: g.rule };
    });
  }
  return { readGuides: read, guide, credit };
}

/** The guide tools of one repository: guide(unit, lesson, title, lang) reads content/<lang>/orders/guides.json. */
export const repoGuides = (repoRoot) => guideTools((lang) => readGuidesFile(guidesFile(repoRoot, lang)), (lang) => `content/${lang}/orders/guides.json`);
