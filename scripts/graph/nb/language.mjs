// The language module of Norwegian Bokmål (scripts/graph/language.mjs lists the members). Words are runs of letters
// (with a hyphen inside a compound kept whole), forms come from the shared form index (scripts/graph/forms.mjs),
// answers are checked as plain text, and there is no app dictionary yet.
//
// fold keeps æ, ø and å: they are letters of the Norwegian alphabet, not accented a, o and ae, and folding them would
// make på meet pa and skål meet skal. Other accents fold away (kafé meets kafe).
import { makeForms } from '../forms.mjs';

export const norm = (s) => String(s).toLowerCase().replace(/[’ʼ‘]/g, "'").normalize('NFC');
export const fold = (s) => norm(s)
  .replace(/[æøå]/g, (c) => ({ æ: '\u0001', ø: '\u0002', å: '\u0003' })[c])
  .normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC')
  .replace(/[\u0001\u0002\u0003]/g, (c) => ({ '\u0001': 'æ', '\u0002': 'ø', '\u0003': 'å' })[c]);

const RUN = /\p{L}+(?:-\p{L}+)*/gu;

function tokenize(text) {
  const tokens = [];
  let sentence = 0;
  let prev = 0;
  const source = String(text).normalize('NFC');
  for (const m of source.matchAll(RUN)) {
    if (tokens.length && /[.!?\n]/.test(source.slice(prev, m.index))) sentence += 1;
    prev = m.index + m[0].length;
    tokens.push({ surface: m[0], norm: norm(m[0]), fold: fold(m[0]), clitic: false, sentence });
  }
  return tokens;
}

// A whole string in English: it has an English function word and no letter only Norwegian writes. Words both languages
// spell alike (i, to, men, for) are left out of the test.
const ENGLISH = /\b(the|is|are|a|an|you|it|this|that|we|they|and|of|what|where|hello|thanks)\b/i;
const isNativeText = (s) => ENGLISH.test(String(s)) && !/[æøå]/i.test(String(s));
const targetIn = (text, _mode, isWord) => (tokenize(text).some((t) => isWord?.(t.fold)) ? [String(text).trim()] : []);
const plain = (s) => String(s).trim().toLowerCase().replace(/[\s.!?]+$/, '');
function checkAnswer(item, typed, ctx = {}) {
  const right = ctx.blank != null ? item.blanks?.[ctx.blank] : item;
  return [right?.answer, ...(right?.accept ?? [])].filter(Boolean).some((a) => plain(a) === plain(typed));
}

export default {
  code: 'nb',
  locale: 'nb',
  exampleWord: 'hytte',
  fold, norm, tokenize, lenient: (t) => String(t),
  ...makeForms({ fold, norm }),
  isNativeText, targetIn,
  targetWordTest: (graph, index) => (key) => graph.names.has(key) || index.has(key),
  checkAnswer,
  dictionaryForms: async () => new Set(),
  popupKeys: (t) => [t.fold, t.fold],
};
