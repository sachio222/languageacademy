// Inflection rules of the made-up test language zz, for the word builder (scripts/graph/add-words.mjs): a verb ends in
// -i and takes the present and past paradigms; a noun takes the plural; nothing else inflects. zz has no irregular
// spellings, so cells is always empty.
export function inflect(entry) {
  if (entry.pos === 'verb') {
    if (!entry.lemma.endsWith('i')) throw new Error(`zz/inflect: the verb ${entry.lemma} must end in -i`);
    return { paradigms: ['zz:cx:verb.present', 'zz:cx:verb.past'], cells: [] };
  }
  if (entry.pos === 'noun') return { paradigms: ['zz:cx:plural'], cells: [] };
  return { paradigms: [], cells: [] };
}
