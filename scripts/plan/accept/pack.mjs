// What one language supplies to the acceptance tools: its pack. The tools hold no language's words, ids or sources;
// they read them here.
//
//   curriculum-graph/languages/<lang>/settings.json
//     rowPrefixes     words a vocabulary row may start with that are not the word itself (subject pronouns), in the
//                     order they are tried; the run strips the first that matches, with any spaces after it
//     sentenceForms   { cells: [cell prefixes], paradigms: [pattern ids] }: a verb heads a sentence once a form in one
//                     of these cells, or one of these paradigms, is taught
//     formPatterns    { cell prefix: pattern id }: in an outside order, a verb form of that cell waits for that pattern
//     regularForms    { cells, suffixes, elision: { cell, pattern } }: the forms the audit counts as known from their
//                     headword alone (a regular plural or feminine) or from an elision pattern
//     whyPatterns     optional: the patterns whose lesson accept --why prints
//     acceptance      optional: { reference: "course" | "book" }; "book" runs the no-course mode (book.mjs), against
//                     the textbook order with costs from the recipe time constants. Default "course".
//   curriculum-graph/languages/<lang>/spelling-fallbacks.json   optional
//     kept            { spelling: { ids, form, why } }: read this way before the form index, so the recorded runs
//                     reproduce; each says why the form index reads it otherwise
//     unreadable      { spelling: { ids, form, why } }: read this way only when the form index cannot read it
//   curriculum-graph/languages/<lang>/baselines/book.json, app.json   the two outside orders (la-baseline@1)
//   curriculum-graph/languages/<lang>/frequency.json                  optional: the frequency file's pin
//   content/<lang>/orders/                                            order files, guides.json, plan-state.json,
//                                                                      runs.json and EXPECTED.txt
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { frequencyDir } from '../frequency.mjs';

export class PackError extends Error {}

export function packPaths(repoRoot, lang) {
  if (!/^[a-z]{2,3}$/.test(String(lang))) throw new PackError(`language code must be two or three lowercase letters, not ${JSON.stringify(lang)}`);
  const graph = join(repoRoot, 'curriculum-graph', 'languages', lang);
  return { graph, orders: join(repoRoot, 'content', lang, 'orders'), modules: join(repoRoot, 'content', lang, 'modules'), baselines: join(graph, 'baselines') };
}

const readJson = (file) => {
  try { return JSON.parse(readFileSync(file, 'utf8')); } catch (e) { throw new PackError(`${file}: ${e.code === 'ENOENT' ? 'missing' : e.message}`); }
};

function baselineOf(file) {
  const b = readJson(file);
  if (b.schema !== 'la-baseline@1') throw new PackError(`${file}: schema must be la-baseline@1`);
  for (const m of b.moves ?? []) {
    if (!b.levels?.[m.level]?.units) throw new PackError(`${file}: a move of ${m.pattern} names level ${m.level}, which has no unit count`);
    if (!(m.unit >= 0 && m.unit <= b.levels[m.level].units)) throw new PackError(`${file}: ${m.pattern} sits at unit ${m.unit} of ${m.level}, outside 0 to ${b.levels[m.level].units}`);
  }
  for (const m of b.words ?? []) {
    if (!b.levels?.[m.level]?.units) throw new PackError(`${file}: the word move of ${m.id} names level ${m.level}, which has no unit count`);
    if (!(m.unit >= 1 && m.unit <= b.levels[m.level].units)) throw new PackError(`${file}: ${m.id} sits at unit ${m.unit} of ${m.level}, outside 1 to ${b.levels[m.level].units}`);
  }
  return b;
}

/** The pack of one language, as the acceptance tools read it. */
export function readPack(repoRoot, lang) {
  const paths = packPaths(repoRoot, lang);
  if (!existsSync(paths.graph)) throw new PackError(`no pack for ${lang}: expected ${paths.graph}`);
  const settingsFile = join(paths.graph, 'settings.json');
  const s = readJson(settingsFile);
  const need = (k, ok) => { if (!ok(s[k])) throw new PackError(`${settingsFile}: ${k} is missing or malformed`); return s[k]; };
  const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
  const fallbacksFile = join(paths.graph, 'spelling-fallbacks.json');
  const fb = existsSync(fallbacksFile) ? readJson(fallbacksFile) : {};
  const stateFile = join(paths.orders, 'plan-state.json');
  return {
    lang,
    paths,
    rowPrefixes: need('rowPrefixes', Array.isArray),
    sentenceForms: need('sentenceForms', (x) => isObj(x) && Array.isArray(x.cells) && Array.isArray(x.paradigms)),
    formPatterns: need('formPatterns', isObj),
    regularForms: need('regularForms', (x) => isObj(x) && Array.isArray(x.cells) && Array.isArray(x.suffixes)),
    whyPatterns: s.whyPatterns ?? [],
    // acceptance.reference: "course" (today's written course, the default) or "book" (no written course: book.mjs)
    reference: s.acceptance?.reference ?? 'course',
    fallbacks: { kept: fb.kept ?? {}, unreadable: fb.unreadable ?? {} },
    baselines: { book: baselineOf(join(paths.baselines, 'book.json')), app: baselineOf(join(paths.baselines, 'app.json')) },
    locked: existsSync(stateFile) ? readJson(stateFile).locked_units ?? [] : [],
  };
}

/**
 * The frequency file the run reads, checked against the pack's pin (curriculum-graph/languages/<lang>/frequency.json,
 * { schema, file, sha256, source }). With a pin, a missing file or another checksum stops the run. Without one, the run
 * reads whatever file is there, as before. No value of the file is read here or printed; only its checksum.
 *   -> { file, sha256, pinned }
 */
export function checkFrequency(repoRoot, lang, dir = frequencyDir()) {
  const pinFile = join(packPaths(repoRoot, lang).graph, 'frequency.json');
  const pin = existsSync(pinFile) ? readJson(pinFile) : null;
  const file = join(dir, pin?.file ?? `${lang}.tsv`);
  if (!existsSync(file)) {
    if (!pin) return { file: null, sha256: null, pinned: false };
    throw new PackError(`no frequency file for ${lang}: expected ${file} with sha256 ${pin.sha256} (${pinFile}; source: ${pin.source}). Set LA_FREQUENCY_DIR to the folder that holds ${pin.file}.`);
  }
  const sha256 = createHash('sha256').update(readFileSync(file)).digest('hex');
  if (pin && sha256 !== pin.sha256) throw new PackError(`frequency file ${file}: checksum differs from the pin in ${pinFile}: pinned ${pin.sha256}, found ${sha256}. The recorded runs were made with the pinned file (source: ${pin.source}).`);
  return { file, sha256, pinned: !!pin };
}
