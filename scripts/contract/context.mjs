// What the contract checker knows about one language: its pack, its graph, the reader of listed spellings the
// acceptance run uses (scripts/plan/accept/resolve.mjs), the time model, and what counts as known from the start.
// Nothing here names a language; everything comes from curriculum-graph/languages/<lang>/ and scripts/graph/<lang>/.
//
// lightContext({ repoRoot, lang })   the pack and graph alone: no written course is read and no frequency file is
//                                    needed. Known from the start: the cognates of the pair file. This is the whole
//                                    context of a language with no written course (acceptance.reference "book").
// courseContext({ repoRoot, lang })  a language with a written course: the inputs of the acceptance run
//                                    (scripts/plan/accept/base.mjs build), so Reference words and cognates are known
//                                    from the start exactly as the run and exwall.mjs count them, and a reading row
//                                    places the words of today's reading module.
// contextFor({ repoRoot, lang })     the one that fits the pack.
//
// A context holds: lang, repoRoot, graph, pack, R (the resolver), L (the language module), hwById, free (Set of
// headword ids known from the start), readingWords(moduleKey) -> headword ids and readingSpellings(moduleKey) -> the
// spellings of a written reading's word table, firstPass(rows, patterns, verb) and
// fiveDay (the size limit, first-pass minutes), lockedUnits, course (true when today's course was read), and what
// the form checks need: formsOf(headwordId) -> the readings of every form the graph holds or builds for it, and
// personSuffixes (the person part of the cells a verb heads a sentence with, from the pack's sentenceForms).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadRecipes } from '../content/prep/recipes.mjs';
import { fiveDayMinutes } from '../content/prep/time.mjs';
import { loadGraph } from '../graph/load.mjs';
import { firstPassOf } from '../plan/limits.mjs';
import { codeDir } from '../plan/accept/pack-contract.mjs';
import { readPack } from '../plan/accept/pack.mjs';
import { makeResolver } from '../plan/accept/resolve.mjs';

function finish(base) {
  const { graph, pack } = base;
  const R = makeResolver({ graph, pack });
  const hwById = new Map(graph.headwords.map((h) => [h.id, h]));
  // every form reading of the index, by headword
  const byHead = new Map();
  for (const readings of R.index.values()) for (const r of readings) {
    if (r.via === 'lemma') continue;
    if (!byHead.has(r.headwordId)) byHead.set(r.headwordId, []);
    byHead.get(r.headwordId).push(r);
  }
  const sentenceCells = (pack.sentenceForms?.cells ?? []).map((c) => c.replace(/\.$/, ''));
  const personSuffixes = new Set();
  for (const rs of byHead.values()) for (const r of rs) {
    const [tense, ...rest] = String(r.cell ?? '').split('.');
    if (sentenceCells.includes(tense) && rest.length) personSuffixes.add(rest.join('.'));
  }
  return { ...base, R, L: R.language, hwById, formsOf: (id) => byHead.get(id) ?? [], sentenceCells, personSuffixes };
}

export async function lightContext({ repoRoot, lang }) {
  const pack = readPack(repoRoot, lang);
  const packJson = JSON.parse(readFileSync(join(pack.paths.graph, 'pack.json'), 'utf8'));
  const graph = loadGraph(join(repoRoot, 'curriculum-graph'), lang, { languageModule: join(repoRoot, codeDir(lang, packJson.code), 'language.mjs'), native: packJson.native });
  const recipes = loadRecipes(join(repoRoot, 'content', lang));
  const ids = new Set(graph.headwords.map((h) => h.id));
  return finish({
    repoRoot, lang, graph, pack, course: false,
    free: new Set((graph.pair?.words ?? []).map((w) => w.id).filter((id) => ids.has(id))),
    readingWords: () => [], readingSpellings: () => [],
    firstPass: firstPassOf(recipes), fiveDay: fiveDayMinutes(recipes.time), lockedUnits: pack.locked,
  });
}

export async function courseContext({ repoRoot, lang }) {
  const { build } = await import('../plan/accept/base.mjs');
  const b = await build({ repoRoot, lang });
  const words = new Map(b.ours.map((m) => [m.key, m.words]));
  return finish({
    repoRoot, lang, graph: b.graph, pack: b.pack, course: true,
    free: b.U.free,
    readingWords: (key) => words.get(key) ?? [],
    readingSpellings: (key) => {
      let m; try { m = JSON.parse(readFileSync(join(b.pack.paths.modules, `${key}.json`), 'utf8')); } catch { return []; }
      return m.status === 'planned' ? [] : (m.vocabulary ?? []).map((v) => v?.[lang]).filter((s) => typeof s === 'string');
    },
    firstPass: b.firstPass, fiveDay: b.fiveDay, lockedUnits: b.locked,
  });
}

export const contextFor = ({ repoRoot, lang }) => (readPack(repoRoot, lang).reference === 'book' ? lightContext({ repoRoot, lang }) : courseContext({ repoRoot, lang }));
