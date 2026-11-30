// How the acceptance tools read a listed spelling back to the graph's headwords, for any language.
//
// makeResolver({ graph, pack }) -> { norm, word, read, strip, spellings, bare, key }
//   A spelling may name the headword its lesson teaches, for a homograph: `blipi [blop]` in the test language. The
//   name in square brackets is a headword id, the key of one (the part after <lang>:lex:), or a lemma. word() and read()
//   then read the spelling as that headword alone: no form when the spelling is its lemma, else a form. The form need
//   not be in the graph, which may leave a homograph's form out on purpose, so that every table holding the other
//   word's form does not credit this one. A name that is no headword leaves the spelling unread (null), so the run
//   reports it under "not in the graph".
//   word(s)       one written word, or a whole fixed spelling, -> { ids, isForm } or null. Tried in this order:
//                   1. the pack's kept readings (spelling-fallbacks.json kept), so the recorded runs reproduce; a
//                      kept entry with no ids keeps the spelling unread;
//                   2. a headword's lemma: every headword with that lemma, and no form;
//                   2a. a name: a spelling written with a capital whose fold the graph's names hold (names.json) reads
//                      as a name, { ids: [], isForm: false, name: true }: known, with no headword;
//                   3. an irregular form in the graph's forms: the first headword the forms file lists it under;
//                   4. the language's form index: every headword whose paradigms generate the spelling;
//                   5. the pack's fallbacks for what the form index cannot read (spelling-fallbacks.json unreadable).
//   read(s)       a listed spelling: a kept reading of the whole phrase (an entry with phrase: true, and with
//                 unread: the parts the graph cannot read, which the run still reports), else word(s), else the
//                 language's own tokens, each read by word(). A token the graph
//                 cannot read is returned in unread, so the run reports the spelling instead of reading it as if
//                 the token were not there. -> { ids, isForm, unread } or null when no token reads.
//   strip(s)      a vocabulary row with its leading row prefix taken off (the pack's rowPrefixes): a prefix comes off
//                 only as a whole word, before a space or straight after an apostrophe (j'ai), so onze and jeunes keep
//                 their start. A row with no prefix comes back as written, trimmed, so a name keeps its capital.
//   spellings(c)  a lesson's spellings cell as a list: an array as it is, or text split on commas outside brackets,
//                 with bracketed notes and asterisks dropped.
//   norm(s)       the language's written form, trimmed: the key every lookup uses.
//   bare(s)       the spelling without its named headword (`suis [suivre]` -> `suis`); key(s) is norm(bare(s)), the
//                 key a tool uses for the spelled form itself.
import { languageOf } from '../../graph/language.mjs';

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const NAMED = /^(.*?)\s*\[([^\]]+)\]\s*$/;

// A spelling and the headword it names, if any: { text, head }.
export function named(s) {
  const m = NAMED.exec(s ?? '');
  return m ? { text: m[1].trim(), head: m[2].trim() } : { text: s ?? '', head: null };
}
export const bare = (s) => named(s).text;

export function spellings(cell) {
  if (Array.isArray(cell)) return cell;
  const out = []; let d = 0; let cur = '';
  for (const ch of cell ?? '') { if (ch === '(') d += 1; if (ch === ')') d -= 1; if (ch === ',' && d === 0) { out.push(cur); cur = ''; } else cur += ch; }
  out.push(cur);
  return out.map((x) => x.replace(/\(.*\)/g, '').replace(/[*]/g, '').trim()).filter(Boolean);
}

export function makeResolver({ graph, pack }) {
  const L = languageOf(graph);
  const index = L.buildFormIndex(graph);
  const isWord = L.targetWordTest(graph, index);
  const norm = (s) => L.norm(s).trim();
  const byLemma = new Map();
  for (const h of graph.headwords) { const k = norm(h.lemma); if (!byLemma.has(k)) byLemma.set(k, []); byLemma.get(k).push(h.id); }
  const irregular = new Map();
  for (const f of graph.forms ?? []) { const k = norm(f.surface ?? ''); if (k && !irregular.has(k)) irregular.set(k, f.of); }
  const table = (t, keep = () => true) => new Map(Object.entries(t ?? {}).filter(([, v]) => keep(v)).map(([k, v]) => [norm(k), { ids: v.ids, isForm: !!v.form, unread: v.unread ?? [] }]));
  const entry = (e) => (e ? { ids: e.ids, isForm: e.isForm } : e);
  const kept = table(pack.fallbacks?.kept, (v) => !v.phrase);
  const keptPhrase = table(pack.fallbacks?.kept, (v) => !!v.phrase);
  const unreadable = table(pack.fallbacks?.unreadable);
  const prefix = pack.rowPrefixes?.length ? new RegExp(`^(?:${pack.rowPrefixes.map(escape).join('|')})(?:\\s+|(?<='))`) : null;
  const names = graph.names ?? new Set();
  const isName = (s) => /^\p{Lu}/u.test(String(s).trim()) && names.has(L.fold(String(s).trim()));
  const hwIds = new Set(graph.headwords.map((h) => h.id));

  // The headwords a bracketed name points to: a headword id, then the key of an id, then every headword with that lemma.
  function headsNamed(name) {
    if (hwIds.has(name)) return [name];
    const id = `${graph.lang}:lex:${name}`;
    if (hwIds.has(id)) return [id];
    return byLemma.get(norm(name)) ?? [];
  }

  // A spelling read as the headword it names: its lemma, else a form of it; null when the name is no headword.
  function namedWord(text, head) {
    const want = headsNamed(head);
    if (!want.length) return null;
    const w = norm(text);
    const lemmaOf = want.filter((id) => (byLemma.get(w) ?? []).includes(id));
    if (lemmaOf.length) return { ids: lemmaOf, isForm: false };
    // a lemma naming several headwords: keep the ones whose forms or paradigms give the spelling, if any do
    const ids = new Set((graph.forms ?? []).filter((f) => want.includes(f.of) && norm(f.surface ?? '') === w).map((f) => f.of));
    const toks = L.tokenize(w, { isWord });
    if (toks.length === 1) for (const r of L.lookupTokenStrict(index, toks[0])) if (r.via !== 'lemma' && want.includes(r.headwordId)) ids.add(r.headwordId);
    return { ids: ids.size ? [...ids] : want, isForm: true };
  }

  function word(s) {
    const { text, head } = named(s);
    if (head) return namedWord(text, head);
    const w = norm(s);
    if (kept.has(w)) return kept.get(w).ids.length ? entry(kept.get(w)) : null; // a kept entry with no ids keeps it unread
    if (byLemma.has(w)) return { ids: byLemma.get(w), isForm: false };
    if (isName(s)) return { ids: [], isForm: false, name: true };
    if (irregular.has(w)) return { ids: [irregular.get(w)], isForm: true };
    const toks = L.tokenize(w, { isWord });
    if (toks.length === 1 && toks[0].norm === w) {
      const ids = [...new Set(L.lookupTokenStrict(index, toks[0]).filter((r) => r.via === 'generated').map((r) => r.headwordId))];
      if (ids.length) return { ids, isForm: true };
    }
    return entry(unreadable.get(w)) ?? null;
  }

  function read(s) {
    if (named(s).head) { const r = word(s); return r ? { ...r, unread: [] } : null; }
    const phrase = keptPhrase.get(norm(s));
    if (phrase) return phrase; // its unread parts, if any, are listed in the entry, so the run still reports them
    const whole = word(s);
    if (whole) return { ...whole, unread: [] };
    const toks = L.tokenize(s, { isWord });
    if (toks.length < 2) return null;
    const parts = toks.map((t) => word(L.strictKey(t)));
    const ids = parts.filter(Boolean).flatMap((p) => p.ids);
    return ids.length ? { ids, isForm: false, unread: toks.filter((t, i) => !parts[i]).map((t) => t.surface) } : null;
  }

  const strip = (s) => { const n = norm(s); const m = prefix?.exec(n); return m ? n.slice(m[0].length) : String(s ?? '').trim(); };
  const key = (s) => norm(bare(s));
  return { norm, word, read, strip, spellings, bare, key, language: L, index, isWord };
}
