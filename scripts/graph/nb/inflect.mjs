// Inflection rules of Norwegian Bokmål for the word builder (scripts/graph/add-words.mjs, run for nb through
// build-words.mjs): which paradigms a new word takes, and the spellings no paradigm builds, as [cell, spelling] pairs.
//   verb        the present paradigm (infinitive + -r) unless the word list gives a present form of its own (være er,
//               kunne kan), and the past class the word list names in `class` (et, te, dde); a strong or irregular
//               verb gives its past in `forms`
//   noun        by gender (m en, f ei, n et) and by ending: a noun in -e drops it before the ending; a neuter noun of
//               one syllable has no plural ending
//   adjective   -t with an et noun and -e in the plural; an adjective in -sk, -ig or -t takes no -t (fantastisk,
//               perfekt), and one that ends in a vowel takes neither (moderne, bra)
// Spellings the rules would get wrong are listed in the word list under `forms` (mann, menn; ny, nytt).
const PAST = { et: 'nb:cx:verb.past.et', te: 'nb:cx:verb.past.te', dde: 'nb:cx:verb.past.dde' };
const syllables = (w) => (w.match(/[aeiouyæøå]+/g) ?? []).length;

export function inflect(entry) {
  const { pos, lemma } = entry;
  if (pos === 'verb') {
    const paradigms = [];
    if (!entry.forms?.prs) paradigms.push('nb:cx:verb.present');
    if (PAST[entry.class]) paradigms.push(PAST[entry.class]);
    else if (entry.class !== 'strong' && entry.class !== 'irregular') throw new Error(`nb/inflect: the verb ${lemma} needs class et, te, dde, strong or irregular`);
    return { paradigms, cells: [] };
  }
  if (pos === 'noun') {
    const e = lemma.endsWith('e');
    if (entry.gender === 'm') return { paradigms: [e ? 'nb:cx:noun.m-e' : 'nb:cx:noun.m'], cells: [] };
    if (entry.gender === 'f') return { paradigms: [e ? 'nb:cx:noun.f-e' : 'nb:cx:noun.f'], cells: [] };
    if (entry.gender === 'n') return { paradigms: [e ? 'nb:cx:noun.n-e' : syllables(lemma) === 1 ? 'nb:cx:noun.n-short' : 'nb:cx:noun.n'], cells: [] };
    throw new Error(`nb/inflect: the noun ${lemma} needs gender m, f or n`);
  }
  if (pos === 'adjective') {
    if (/[aeiouyæøå]$/.test(lemma)) return { paradigms: [], cells: [] };
    if (/(sk|ig|t)$/.test(lemma)) return { paradigms: ['nb:cx:adj.plural-e'], cells: [] };
    return { paradigms: ['nb:cx:adj.neuter-t', 'nb:cx:adj.plural-e'], cells: [] };
  }
  return { paradigms: [], cells: [] };
}
