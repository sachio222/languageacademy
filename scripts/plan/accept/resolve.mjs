// How the acceptance tools read a listed spelling back to the graph's headwords, for any language.
//
// makeResolver({ graph, pack }) -> { norm, word, read, strip, spellings }
//   word(s)       one written word, or a whole fixed spelling, -> { ids, isForm } or null. Tried in this order:
//                   1. the pack's kept readings (spelling-fallbacks.json kept), so the recorded runs reproduce; a
//                      kept entry with no ids keeps the spelling unread;
//                   2. a headword's lemma: every headword with that lemma, and no form;
//                   3. an irregular form in the graph's forms: the first headword the forms file lists it under;
//                   4. the language's form index: every headword whose paradigms generate the spelling;
//                   5. the pack's fallbacks for what the form index cannot read (spelling-fallbacks.json unreadable).
//   read(s)       a listed spelling: a kept reading of the whole phrase (an entry with phrase: true, and with
//                 unread: the parts the graph cannot read, which the run still reports), else word(s), else the
//                 language's own tokens, each read by word(). A token the graph
//                 cannot read is returned in unread, so the run reports the spelling instead of reading it as if
//                 the token were not there. -> { ids, isForm, unread } or null when no token reads.
//   strip(s)      a vocabulary row with its leading row prefix taken off (the pack's rowPrefixes, tried in order).
//   spellings(c)  a lesson's spellings cell as a list: an array as it is, or text split on commas outside brackets,
//                 with bracketed notes and asterisks dropped.
//   norm(s)       the language's written form, trimmed: the key every lookup uses.
import { languageOf } from '../../graph/language.mjs';

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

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
  const prefix = pack.rowPrefixes?.length ? new RegExp(`^(${pack.rowPrefixes.map(escape).join('|')})\\s*`) : null;

  function word(s) {
    const w = norm(s);
    if (kept.has(w)) return kept.get(w).ids.length ? entry(kept.get(w)) : null; // a kept entry with no ids keeps it unread
    if (byLemma.has(w)) return { ids: byLemma.get(w), isForm: false };
    if (irregular.has(w)) return { ids: [irregular.get(w)], isForm: true };
    const toks = L.tokenize(w, { isWord });
    if (toks.length === 1 && toks[0].norm === w) {
      const ids = [...new Set(L.lookupTokenStrict(index, toks[0]).filter((r) => r.via === 'generated').map((r) => r.headwordId))];
      if (ids.length) return { ids, isForm: true };
    }
    return entry(unreadable.get(w)) ?? null;
  }

  function read(s) {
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

  const strip = (s) => (prefix ? norm(s).replace(prefix, '') : norm(s));
  return { norm, word, read, strip, spellings, language: L, index, isWord };
}
