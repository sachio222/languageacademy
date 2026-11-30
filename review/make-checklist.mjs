// make-checklist: the native-speaker checklist of one language, generated from its data so it stays in step with it.
//
//   node review/make-checklist.mjs <lang>            print the checklist
//   node review/make-checklist.mjs <lang> --write    write review/native-checklist-<lang>.md
//   node review/make-checklist.mjs <lang> --check    exit 1 when review/native-checklist-<lang>.md differs from a fresh one
//
// What it reads, all inside this repository:
//   - the language's order file: the last run in content/<lang>/orders/runs.json, which lists every planned lesson
//     of Units 1 to N with the spellings it teaches (and, for a language with no written course, its examples);
//   - the plan's write-up, a snapshot in review/sources/ (PLANS below): example sentences, their English, culture
//     notes, and a list of the plan's least sure points when it has one;
//   - the pack (curriculum-graph/languages/<lang>/ and the files scripts/plan/accept/pack-contract.mjs lists), for the
//     items each file's contract says a native speaker signs off;
//   - the run's own spelling reader (scripts/plan/accept/resolve.mjs), so each spelling shows the headword the
//     tools read it as. A spelling read as the wrong word is a finding.
// Samples ("a 10% sample of the rest", "30 sample words") are fixed: an item is in the 10% sample when the first
// eight hex digits of sha256("<lang>:<id>") are 0 modulo 10, and the 30 sample words are the 30 headwords with
// paradigms whose sha256 is smallest. The same data always gives the same checklist.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve as resolvePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadGraph } from '../scripts/graph/load.mjs';
import { codeDir, packFiles } from '../scripts/plan/accept/pack-contract.mjs';
import { readPack } from '../scripts/plan/accept/pack.mjs';
import { makeResolver, named } from '../scripts/plan/accept/resolve.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolvePath(HERE, '..');

// Where each language's write-up is, and the first unit the plan re-plans (French Units 1 and 2 are the written
// course, locked; the plan starts at Unit 3).
const PLANS = {
  nb: { name: 'Norwegian (Bokmål)', plans: ['review/sources/nb-unit-1.md'], fromUnit: 1 },
  fr: { name: 'French', plans: ['review/sources/fr-units-1-12.md', 'review/sources/fr-units-13-15.md'], fromUnit: 3 },
};

const sha = (x) => createHash('sha256').update(x).digest('hex');
const inSample = (lang, id) => parseInt(sha(`${lang}:${id}`).slice(0, 8), 16) % 10 === 0;
const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
const row = (id, item, shown) => `| ${cell(id)} | ${cell(item)} | ${cell(shown)} |  |  |  |`;
const HEAD = ['| Line | To check | Shown with | Yes | No | Fix |', '|---|---|---|---|---|---|'];
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const lowerTrim = (s) => String(s).toLowerCase().normalize('NFC').trim();

/** The pieces of an order file's spelling cell: { spelling, context }, where context is a phrase in parentheses. */
export function pieces(cellValue) {
  if (Array.isArray(cellValue)) return cellValue.map((s) => ({ spelling: named(s).text, context: '' }));
  const out = []; let d = 0; let cur = '';
  for (const ch of cellValue ?? '') { if (ch === '(') d += 1; if (ch === ')') d -= 1; if (ch === ',' && d === 0) { out.push(cur); cur = ''; } else cur += ch; }
  out.push(cur);
  return out.map((p) => ({ spelling: p.replace(/\(.*\)/g, '').replace(/\*/g, '').trim(), context: (p.match(/\((.*)\)/)?.[1] ?? '').replace(/\*/g, '').trim() })).filter((p) => p.spelling);
}

/** Sentences of an italic example block: the spans that end as a sentence ends, split into sentences. A span that
 * ends otherwise is a word or a pattern's name (*ne … personne*), not an example. */
export function sentencesIn(line) {
  const out = [];
  for (const m of line.matchAll(/\*([^*]+)\*/g)) {
    const span = m[1].trim();
    if (!/[.!?…»]$/.test(span)) continue;
    for (const s of span.split(/(?<=[.!?…»])\s+(?=[A-ZÀ-ÖØ-Ý«])/u)) if (s.trim()) out.push(s.trim());
  }
  return out;
}

/** French write-ups: examples and culture notes by unit and lesson, from each accepted unit's "Each lesson's place" bullets. */
function frenchPlan(texts) {
  const examples = new Map(); const notes = new Map();
  const add = (map, k, v) => { if (!map.has(k)) map.set(k, []); if (!map.get(k).includes(v)) map.get(k).push(v); };
  for (const text of texts) {
    let unit = null;
    for (const line of text.split('\n')) {
      const h = line.match(/^## Unit (\d+) \((planned|locked)/);
      if (h) { unit = Number(h[1]); continue; }
      if (/^## /.test(line)) { unit = null; continue; }
      if (unit === null) continue;
      const b = line.match(/^- (\d+)(?: to \d+)?: (.*)$/);
      if (!b) continue;
      const k = `${unit}.${Number(b[1])}`;
      const [body, note] = b[2].split(/ Culture notes?: /);
      for (const s of sentencesIn(body)) add(examples, k, { text: s, gloss: '' });
      if (note) add(notes, k, note.trim());
    }
  }
  return { examples, notes, leastSure: [] };
}

/** Norwegian pilot: English for each example, culture notes by lesson, and the plan's own "least sure first" list. */
function norwegianPlan(texts, lessons) {
  const gloss = new Map(); const notes = new Map(); const leastSure = [];
  const readingLesson = lessons.find((l) => l.kind === 'reading')?.lesson;
  for (const text of texts) {
    let lesson = null; let inList = false;
    for (const line of text.split('\n')) {
      const h = line.match(/^## Lesson (\d+):/);
      if (h) { lesson = Number(h[1]); inList = false; continue; }
      if (/^## Reading/.test(line)) { lesson = readingLesson; inList = false; continue; }
      if (/^## Native-speaker checklist/.test(line)) { lesson = null; inList = true; continue; }
      if (/^## /.test(line)) { lesson = null; inList = false; continue; }
      const ex = line.match(/^- \((?:\d+|R)[a-z]\) \*(.+)\* (.*)$/);
      if (ex) gloss.set(ex[1].trim(), ex[2].trim());
      const n = line.match(/^Culture note: (.*)$/);
      if (n && lesson !== null) { const k = `1.${lesson}`; if (!notes.has(k)) notes.set(k, []); notes.get(k).push(n[1].trim()); }
      if (inList && /^- /.test(line)) leastSure.push(line.slice(2).trim());
    }
  }
  return { gloss, notes, leastSure };
}

export async function makeChecklist(lang, repoRoot = REPO) {
  const conf = PLANS[lang];
  if (!conf) throw new Error(`no plan sources are set for ${lang}; add it to PLANS in review/make-checklist.mjs`);
  const pack = readPack(repoRoot, lang);
  const packJson = readJson(join(pack.paths.graph, 'pack.json'));
  const graph = loadGraph(join(repoRoot, 'curriculum-graph'), lang, { languageModule: join(repoRoot, codeDir(lang, packJson.code), 'language.mjs'), native: packJson.native });
  const R = makeResolver({ graph, pack });
  const hw = new Map(graph.headwords.map((h) => [h.id, h]));
  const wordList = readJson(join(pack.paths.graph, 'word-list.json'));
  const glossOf = new Map(wordList.map((w) => [`${w.lemma}|${w.pos}`, w.gloss]));
  const { runs } = readJson(join(pack.paths.orders, 'runs.json'));
  const orderName = runs[runs.length - 1][0];
  const order = readJson(join(pack.paths.orders, orderName));
  const lessons = order.lessons.filter((l) => l.unit >= conf.fromUnit);
  const planTexts = conf.plans.map((p) => readFileSync(join(repoRoot, p), 'utf8'));
  const plan = lang === 'nb' ? norwegianPlan(planTexts, lessons) : frenchPlan(planTexts);

  // Every form the graph knows, by headword: cell -> spellings.
  const formsOf = new Map();
  for (const readings of R.index.values()) for (const r of readings) {
    if (!r.cell) continue;
    if (!formsOf.has(r.headwordId)) formsOf.set(r.headwordId, new Map());
    const m = formsOf.get(r.headwordId);
    if (!m.has(r.cell)) m.set(r.cell, new Set());
    m.get(r.cell).add(r.surface);
  }
  const formsText = (id) => [...(formsOf.get(id) ?? new Map())].sort(([a], [b]) => a.localeCompare(b)).map(([c, s]) => `${c} ${[...s].join(' / ')}`).join('; ');

  const readAs = (spelling) => {
    const r = R.read(spelling);
    if (!r) return 'read as: not in the graph';
    if (r.name) return 'read as: a name';
    const words = [...new Set(r.ids)].map((id) => { const h = hw.get(id); return h ? `${h.lemma} (${h.pos}${glossOf.get(`${h.lemma}|${h.pos}`) ? `, "${glossOf.get(`${h.lemma}|${h.pos}`)}"` : ''})` : id; });
    return `read as: ${words.join(' + ')}${r.isForm ? ', a form' : ''}${r.unread?.length ? `; cannot read ${r.unread.join(', ')}` : ''}`;
  };

  // Words of Units 1 and 2, for the pack items the contract asks to check in full there.
  const early = new Set(order.lessons.filter((l) => l.unit <= 2).flatMap((l) => pieces(l.spellings).map((p) => lowerTrim(p.spelling))));
  const inScope = (text, id) => early.has(lowerTrim(text)) || inSample(lang, id);

  const out = [];
  const sources = [`content/${lang}/orders/${orderName}`, ...conf.plans];
  out.push(`# Native-speaker checklist: ${conf.name}`, '');
  out.push(`This checklist is for a native speaker of ${conf.name} who is asked to check the course plan and its language data. Each line is one thing to check. Put an x under Yes when it is right as a native speaker would say or write it, an x under No when it is wrong, and under Fix write what a native speaker would say instead. Leave a line empty when you did not check it. For a culture or history note, Yes means it is true; please name your source under Fix when you can. A spelling row also shows the word the planning tools read it as; if that reading is wrong (a verb read as a noun, say), mark No.`, '');
  out.push('Send the answers back as a filled copy of this file, or as a review record (`review/record-schema.json`) that lists each line by its id under `checklist`. A line you leave empty counts as not checked.', '');
  const lastUnit = Math.max(...lessons.map((l) => l.unit));
  out.push(`The lessons below are ${lastUnit === conf.fromUnit ? `Unit ${lastUnit}` : `Units ${conf.fromUnit} to ${lastUnit}`} of the plan: every spelling each lesson teaches and every example sentence the plan gives for it. The pack items after them are the language data a native speaker signs off: genders, forms, the patterns' example sentences, names, the warm-up words, the words a learner of English recognises, and the culture notes.`, '');
  out.push('Generated by `node review/make-checklist.mjs ' + lang + ' --write` from these files (sha256 first 12 characters):', '');
  for (const s of [...sources, ...packFiles({ lang, native: packJson.native, code: packJson.code }).filter((f) => f.signoff && !/^None/.test(f.signoff) && existsSync(join(repoRoot, f.path))).map((f) => f.path)]) out.push(`- \`${s}\` ${sha(readFileSync(join(repoRoot, s))).slice(0, 12)}`);
  out.push('');

  if (plan.leastSure.length) {
    out.push('## The plan\'s least sure points, first', '', 'The plan lists these as the points its authors are least sure of. Each also appears below in its lesson.', '', ...HEAD);
    plan.leastSure.forEach((t, i) => out.push(row(`first-${i + 1}`, t, '')));
    out.push('');
  }

  out.push('## Lessons', '');
  for (const l of lessons) {
    const k = `${l.unit}.${l.lesson}`;
    out.push(`### Unit ${l.unit}, Lesson ${l.lesson}: ${String(l.title).replace(/\*/g, '')}`, '');
    const rows = [];
    pieces(l.spellings).forEach((p, i) => rows.push(row(`U${l.unit}.L${l.lesson}.w${i + 1}`, p.spelling, [p.context ? `as in: ${p.context}` : '', readAs(p.spelling)].filter(Boolean).join('; '))));
    const ex = lang === 'nb' ? (l.examples ?? []).map((t) => ({ text: t, gloss: plan.gloss.get(t) ?? '' })) : (plan.examples.get(k) ?? []);
    ex.forEach((e, i) => rows.push(row(`U${l.unit}.L${l.lesson}.s${i + 1}`, e.text, e.gloss ? `meaning: ${e.gloss}` : 'a sentence the plan gives')));
    (plan.notes.get(k) ?? []).forEach((n, i) => rows.push(row(`U${l.unit}.L${l.lesson}.n${i + 1}`, n, 'a culture note: is it true?')));
    if (rows.length) out.push(...HEAD, ...rows); else out.push('Nothing to check: this lesson teaches no spelling and the plan gives it no sentence.');
    out.push('');
  }

  out.push('## Language data in the pack', '');
  out.push('Each part names the file and what its contract (`scripts/plan/accept/pack-contract.mjs`) asks a native speaker to sign off.', '');
  for (const f of packFiles({ lang, native: packJson.native, code: packJson.code })) {
    if (!f.signoff || /^None/.test(f.signoff)) continue;
    const abs = join(repoRoot, f.path);
    if (!existsSync(abs)) continue;
    const rows = [];
    const data = f.path.endsWith('.json') ? readJson(abs) : null;
    switch (f.key) {
      case 'word-list':
        for (const w of data) if (inScope(w.lemma, `${w.lemma}|${w.pos}`)) rows.push(row(`word:${w.lemma}/${w.pos}`, w.lemma, [w.pos, w.gender ? `gender ${w.gender}` : '', w.gloss ? `"${w.gloss}"` : ''].filter(Boolean).join(', ')));
        break;
      case 'headwords': {
        const listed = new Set(wordList.map((w) => w.lemma));
        if (graph.headwords.every((h) => listed.has(h.lemma))) { out.push(`### ${f.path}`, '', 'Built from the word list by the shared builder; the word-list lines above cover every headword.', ''); continue; }
        for (const h of graph.headwords) if (inScope(h.lemma, h.id)) rows.push(row(`hw:${h.id}`, h.lemma, [h.pos, h.gender ? `gender ${h.gender}` : '', glossOf.get(`${h.lemma}|${h.pos}`) ?? ''].filter(Boolean).join(', ')));
        break;
      }
      case 'forms':
        for (const x of data) if (inScope(x.surface, x.id)) rows.push(row(`form:${x.id}`, x.surface, `${x.cell} of ${hw.get(x.of)?.lemma ?? x.of}`));
        break;
      case 'paradigms':
        for (const p of data) {
          const users = graph.headwords.filter((h) => (h.paradigms ?? []).includes(p.id));
          const byPos = new Map();
          for (const h of users) if (!byPos.has(h.pos) && formsOf.has(h.id)) byPos.set(h.pos, h);
          if (!byPos.size) { rows.push(row(`paradigm:${p.id}`, p.label, 'no headword uses it yet')); continue; }
          for (const [pos, h] of byPos) rows.push(row(`paradigm:${p.id}:${h.lemma}`, `${h.lemma} (${pos}): ${formsText(h.id)}`, `rule: ${p.label}`));
        }
        break;
      case 'constructions':
        for (const c of data) {
          rows.push(row(`cx:${c.id}`, c.label, 'does the label describe the pattern rightly?'));
          (c.examples?.match ?? []).forEach((s, i) => rows.push(row(`cx:${c.id}#${i + 1}`, s, 'an example of the pattern above')));
        }
        break;
      case 'method-roles': {
        const sp = data.selfPredicating ?? [];
        const cx = new Map(graph.constructions?.map?.((c) => [c.id, c]) ?? []);
        for (const id of sp) (cx.get(id)?.examples?.match ?? []).forEach((s, i) => rows.push(row(`self:${id}#${i + 1}`, s, 'a full sentence with no verb?')));
        if (!sp.length) { out.push(`### ${f.path}`, '', 'No pattern makes a whole sentence without a verb in this language, so there is nothing to sign off here.', ''); continue; }
        break;
      }
      case 'names':
        for (const n of data) rows.push(row(`name:${n.id}`, n.surface, 'does it read as a name from the country?'));
        break;
      case 'warm-up':
        for (const w of data) rows.push(row(`warm-up:${w.lemma}`, w.lemma, [`"${w.gloss}"`, w.why ? `why: ${w.why}` : ''].filter(Boolean).join('; ')));
        break;
      case 'book': case 'app':
        rows.push(row(`${f.key}:source`, data.source?.title ?? '', `${data.source?.url ?? ''} (read ${data.source?.retrieved ?? 'no date'})`));
        for (const m of data.moves ?? []) rows.push(row(`${f.key}:${m.pattern}`, m.quote ?? '(no quote)', `${m.at ?? `unit ${m.unit}`}: placed as ${m.pattern}`));
        for (const m of data.words ?? []) rows.push(row(`${f.key}:${m.id}`, m.quote ?? '(no quote)', `${m.at ?? `unit ${m.unit}`}: ${hw.get(m.id)?.lemma ?? m.id}`));
        break;
      case 'cognates':
        for (const w of data.words ?? []) rows.push(row(`cognate:${w.id}`, `${hw.get(w.id)?.lemma ?? w.id} = ${w.native}`, `kind ${w.kind}: ${w.kind === 'sound' ? 'heard as the English word?' : 'same meaning?'}`));
        for (const x of data.falseFriends ?? []) rows.push(row(`false-friend:${x.id ?? x.word ?? JSON.stringify(x)}`, typeof x === 'string' ? x : [x.word ?? hw.get(x.id)?.lemma ?? x.id, x.native, x.means ?? x.note ?? ''].filter(Boolean).join(' / '), 'a false friend: right?'));
        break;
      case 'inflect': {
        const sample = graph.headwords.filter((h) => (h.paradigms ?? []).length && formsOf.has(h.id)).map((h) => [sha(`${lang}:${h.id}`), h]).sort(([a], [b]) => a.localeCompare(b)).slice(0, 30).map(([, h]) => h);
        for (const h of sample) rows.push(row(`inflect:${h.id}`, `${h.lemma}: ${formsText(h.id)}`, `${h.pos}; every form right?`));
        break;
      }
      case 'writing-notes':
        for (const [i, line] of readFileSync(abs, 'utf8').split('\n').filter((x) => /^- /.test(x)).entries()) rows.push(row(`note:${i + 1}`, line.slice(2), 'true, and right for the country?'));
        break;
      default:
        out.push(`### ${f.path}`, '', `Sign-off: ${f.signoff} Not a native speaker's line-by-line check; listed so nothing in the contract is missed.`, '');
        continue;
    }
    out.push(`### ${f.path}`, '', `Sign-off: ${f.signoff}`, '');
    if (rows.length) out.push(...HEAD, ...rows); else out.push('No item of this file falls in the sample.');
    out.push('');
  }
  return `${out.join('\n').trimEnd()}\n`;
}

export async function main(argv) {
  const [lang, flag] = argv;
  if (!lang || !PLANS[lang] || (flag && !['--write', '--check'].includes(flag))) { process.stderr.write(`usage: node review/make-checklist.mjs <${Object.keys(PLANS).join('|')}> [--write|--check]\n`); return 2; }
  const text = await makeChecklist(lang);
  const file = join(HERE, `native-checklist-${lang}.md`);
  if (flag === '--write') { writeFileSync(file, text); console.log(`wrote ${file}: ${text.split('\n').filter((l) => /^\| [^-L]/.test(l)).length} lines to check`); return 0; }
  if (flag === '--check') {
    const have = existsSync(file) ? readFileSync(file, 'utf8') : '';
    if (have === text) { console.log(`native-checklist-${lang}.md is in step with the data`); return 0; }
    const a = have.split('\n'); const b = text.split('\n');
    const i = a.findIndex((x, j) => x !== b[j]);
    console.log(`native-checklist-${lang}.md differs from the data; first at line ${i + 1}:\n  - ${a[i] ?? ''}\n  + ${b[i] ?? ''}\nrun node review/make-checklist.mjs ${lang} --write`);
    return 1;
  }
  process.stdout.write(text);
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = await main(process.argv.slice(2));
