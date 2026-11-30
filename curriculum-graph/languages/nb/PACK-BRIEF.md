# Filling the nb language pack

A language pack holds everything one language gives the plan tools: its words, forms and patterns, how its patterns fill a sentence, two outside orders of the same items, its warm-up words, its names and its own code. With a pack that passes `pack-check`, a planner can write order files for Units 1 to N, and one acceptance run accepts or rejects each unit by the same measure the other languages use. The learner's language is en.

This brief takes each file in the order to fill it. Each section says what goes in the file, where its content may come from, how `pack-check` judges it and what a native speaker signs off. Check the pack after each file:

```
node scripts/plan/accept/pack-check.mjs nb
```

It prints one line for each problem, naming the file, and ends with `ok` when the pack is whole.

Rules for every file:

- Content comes from open corpora, openly licensed lists or published books and courses. Name each source with its URL and the date it was read.
- Frequency values never enter the repository. The frequency file stays on the machine; the pack holds only its checksum (`frequency.json`).
- `pack.json` records each file as `draft` (a model or a person wrote it), `checked` (pack-check passed with it) or `reviewed` (a signed review record names it). A model may set draft and checked, never reviewed. A reviewed file that changes goes back to checked.
- Nothing a model writes is accepted on its word: a unit is accepted only by a reviewer's rerun of the acceptance run.

## `curriculum-graph/languages/nb/word-list.json` (required)

- **What goes in it.** The words the course may teach, as the word builder reads them: [{ lemma, pos, level, gloss, gender?, class?, like?, forms?, reading? }]. graph:add-words builds headwords.json and forms.json from it.
- **Sources.** Open corpora, openly licensed lists or published sources only; name each with its URL and the date read. Levels from a published level list (CEFR for European languages; the local scale goes in cefrSource for others).
- **How pack-check judges it.** A non-empty list; every entry has lemma, pos and gloss; every entry has a headword with the same lemma and part of speech (run graph:add-words after each change).
- **Native-speaker sign-off.** Gender, part of speech and gloss of every word of Units 1 and 2, and of a 10% sample of the rest.

## `curriculum-graph/languages/nb/headwords.json` (required)

- **What goes in it.** One entry per word: [{ id: "<lang>:lex:<key>", lemma, pos, cefr, cefrSource, paradigms[], senses[], dictionaryId, parts?, reading? }]. Built by graph:add-words; edit word-list.json, not this file.
- **Sources.** Built from word-list.json.
- **How pack-check judges it.** A non-empty list; ids unique and of the language; lemma, pos, cefr (A1 to C2), a cefrSource that says how the level was decided, a paradigms list whose every id is in paradigms.json, and a senses list.
- **Native-speaker sign-off.** As word-list.json.

## `curriculum-graph/languages/nb/forms.json` (required, may stay empty)

- **What goes in it.** Spellings no paradigm builds: [{ id, of, cell, surface }], an irregular form of the headword `of` in the cell `cell`. May be empty.
- **Sources.** Open corpora, openly licensed lists or published sources only; name each with its URL and the date read. A conjugation or declension table from an openly licensed dictionary.
- **How pack-check judges it.** A list; every entry has an id of the language, a cell and a surface, and its `of` is a headword.
- **Native-speaker sign-off.** Every form of Units 1 and 2, and a 10% sample of the rest.

## `curriculum-graph/languages/nb/paradigms.json` (required, may stay empty)

- **What goes in it.** Rules that build regular forms: [{ id, label, cefr, cefrSource, needs[], rules: [{ cell, strip, add, prefix?, from? }] }]. A rule takes strip off the end of the lemma and adds add. May be empty for a language without inflection.
- **Sources.** Open corpora, openly licensed lists or published sources only; name each with its URL and the date read. A grammar of the language.
- **How pack-check judges it.** A list; every entry has an id of the language, a label, a level with its source, needs that are patterns or headwords of the graph, and rules with a cell.
- **Native-speaker sign-off.** One worked verb, noun and adjective per paradigm, with every form listed.

## `curriculum-graph/languages/nb/constructions.json` (required)

- **What goes in it.** The patterns: [{ id, label, cefr, cefrSource, needs[], detect, examples: { match[], noMatch[] } }]. detect is the step pattern that finds the construction in a sentence (scripts/graph/detect.mjs); examples are sentences it must and must not find.
- **Sources.** Open corpora, openly licensed lists or published sources only; name each with its URL and the date read. The grammar points of a published level inventory.
- **How pack-check judges it.** A non-empty list; ids of the language and unique; needs resolve; every construction with a detector finds each of its match examples and none of its noMatch examples, read with the language's own module.
- **Native-speaker sign-off.** Every example is a sentence a native speaker says, and each label describes the pattern correctly.

## `curriculum-graph/languages/nb/method-roles.json` (required)

- **What goes in it.** How the patterns map to the roles of the teaching method and which word classes each slot takes (scripts/plan/method-score.mjs): kernelNeededBy, kernelVerbNeeds, chunkFamilies, wrapperFamilies, operatorFamilies, slotExact, slotFamily, slotDefault, wordClass, roleExact, frameVerbs, markers, and selfPredicating (patterns that make a whole clause with no verb, counted as sentences on their own).
- **Sources.** Written from the constructions file and the method; no outside source.
- **How pack-check judges it.** wordClass names at least one class; every pattern named in slotExact, roleExact, frameVerbs, markers and selfPredicating is a construction; every frame verb and marker word is a headword; every match example of a selfPredicating pattern holds no verb.
- **Native-speaker sign-off.** Each selfPredicating example is a full sentence.

## `curriculum-graph/languages/nb/settings.json` (required)

- **What goes in it.** What the checker and the acceptance run read about the language: levelOrder, reference, formLevels, rowPrefixes (words a vocabulary row may start with that are not the word), sentenceForms ({ cells, paradigms }: the forms that let a verb head a sentence), formPatterns ({ cell prefix: pattern }: in an outside order a form waits for that pattern), regularForms ({ cells, suffixes }), whyPatterns, and acceptance.reference ("book" for a language with no written course, so the run compares the plan with the textbook baseline).
- **Sources.** Written from the constructions and paradigms files.
- **How pack-check judges it.** rowPrefixes a list; sentenceForms names at least one cell or paradigm, and every paradigm is in paradigms.json; every formPatterns and whyPatterns pattern, and the elision pattern, is a construction; acceptance.reference is "course" or "book".
- **Native-speaker sign-off.** None.

## `curriculum-graph/languages/nb/names.json` (required)

- **What goes in it.** The names the lessons may use: [{ id: "<lang>:name:<key>", surface, reading? }]. The lead of the story is a native of the country, and the name reads as from there.
- **Sources.** Lists of common first names published by the country's statistics office.
- **How pack-check judges it.** A non-empty list; every id is a name id of the language; every entry has a surface.
- **Native-speaker sign-off.** Each name reads as from the country, and the lead is a native.

## `curriculum-graph/languages/nb/course-map.json` (required, may stay empty)

- **What goes in it.** Checker corrections per written module (scripts/graph/load.mjs): {} until a course is written.
- **Sources.** None.
- **How pack-check judges it.** An object.
- **Native-speaker sign-off.** None.

## `curriculum-graph/languages/nb/script.json` (optional)

- **What goes in it.** Only when the learner cannot read the script: [{ id: "<lang>:scr:<key>", glyph, reading, set, needs[] }], one entry per character a lesson teaches.
- **Sources.** Open corpora, openly licensed lists or published sources only; name each with its URL and the date read. The standard character table of the script.
- **How pack-check judges it.** When present: every entry has an id of the language, a glyph and a reading, and every character of every spelling in the graph is listed.
- **Native-speaker sign-off.** Each reading.

## `curriculum-graph/languages/nb/warm-up.json` (required)

- **What goes in it.** The words of the first lesson: words a learner has already heard before any lesson (greetings, famous words). [{ lemma, gloss, evidence: { source, url } }]. The first lesson of every order file teaches only these.
- **Sources.** Each word needs evidence that English speakers know it: a dictionary of loanwords, a list of words borrowed into English, or a widely read source, with its URL.
- **How pack-check judges it.** A non-empty list; every entry has a lemma that the graph reads, a gloss and evidence with a source and a URL (a repository path written repo:<path> is reported as a note); the first lesson of each order file lists only warm-up words.
- **Native-speaker sign-off.** Each warm-up word is one a beginner has already heard.

## `curriculum-graph/languages/nb/baselines/book.json` (required)

- **What goes in it.** The textbook order, schema la-baseline@1: the source ({ title, publisher, year, url, retrieved }), each level's number of units, and each move { pattern, level, unit, quote }: the unit where the book teaches that grammar item, with the book's own words for it.
- **Sources.** A widely used beginner textbook of the language with a public table of contents or teacher's guide. Quote it; never paraphrase into quote.
- **How pack-check judges it.** Schema la-baseline@1; a source with title, publisher, year, an http URL and the date read; at least one move; every move names a construction of the graph, a level with a unit count, a unit inside it, and a quote.
- **Native-speaker sign-off.** Each quote matches its source.

## `curriculum-graph/languages/nb/baselines/app.json` (required)

- **What goes in it.** The app order, the same shape as book.json, from the best-known app's course for this language.
- **Sources.** The app's public unit titles, or a dated record of them.
- **How pack-check judges it.** As book.json.
- **Native-speaker sign-off.** Each quote matches its source.

## `curriculum-graph/languages/nb/exponents.json` (optional, may stay empty)

- **What goes in it.** How the language performs the shared functions (curriculum-graph/core/functions.json): [{ function, nodes[], note }].
- **Sources.** Written from the constructions file.
- **How pack-check judges it.** When present: a list; every function and node exists.
- **Native-speaker sign-off.** None.

## `curriculum-graph/languages/nb/reading-limits.json` (optional, may stay empty)

- **What goes in it.** Headwords whose forms the checker cannot yet read in running text: [{ id, cells }].
- **Sources.** None.
- **How pack-check judges it.** When present: a list; every id is a headword.
- **Native-speaker sign-off.** None.

## `curriculum-graph/languages/nb/spelling-fallbacks.json` (optional, may stay empty)

- **What goes in it.** Readings of listed spellings that the form index reads otherwise or cannot read: { kept, unreadable }, each { spelling: { ids, form, why } }.
- **Sources.** None.
- **How pack-check judges it.** When present: every id is a headword of the graph.
- **Native-speaker sign-off.** None.

## `curriculum-graph/core/levels/nb-A1.json` (required)

- **What goes in it.** The A1 core list: { lang, level, status, frozen, words[], constructions[] }: what a learner must have to reach A1. A2 and B1 lists follow the same shape.
- **Sources.** Open corpora, openly licensed lists or published sources only; name each with its URL and the date read. A published A1 vocabulary and grammar inventory.
- **How pack-check judges it.** Words and constructions not both empty; every id is in the graph at this level; status draft with frozen null, or approved with frozen the approval date.
- **Native-speaker sign-off.** The team approves each list (status approved).

## `curriculum-graph/core/levels/nb-A2.json` (optional)

- **What goes in it.** The A2 core list, as A1.
- **Sources.** As A1.
- **How pack-check judges it.** As A1, when present.
- **Native-speaker sign-off.** As A1.

## `curriculum-graph/core/levels/nb-B1.json` (optional)

- **What goes in it.** The B1 core list, as A1.
- **Sources.** As A1.
- **How pack-check judges it.** As A1, when present.
- **Native-speaker sign-off.** As A1.

## `curriculum-graph/pairs/en-nb/cognates.json` (optional)

- **What goes in it.** Words the learner's language already gives: { lesson, words: [{ id, native, kind }], falseFriends[] }. No file means no cognates.
- **Sources.** A dictionary of the two languages; each cognate is judged by meaning, not spelling alone.
- **How pack-check judges it.** When present: the shape scripts/graph/pairs.mjs checks, and every id is a headword.
- **Native-speaker sign-off.** Each cognate is judged by meaning.

## `scripts/graph/nb/language.mjs` (required)

- **What goes in it.** The language module: the members scripts/graph/language.mjs lists (fold, norm, tokenize, the form lookups, isNativeText, targetIn, targetWordTest, checkAnswer, dictionaryForms, popupKeys, locale, exampleWord). It is code the tools run: it may import only node: built-ins, scripts/graph/ and its own folder, unless pack.json lists the import under outsideImports with a reason.
- **Sources.** Written by a model or a person; copy the test language's module (scripts/graph/test/fixtures/lang-zz/language.mjs) as a start.
- **How pack-check judges it.** It loads with every member and names this language; every import, followed through the pack's own files, stays inside node: built-ins, scripts/graph/ (another language's folder excepted) and the pack's folder, or is listed in pack.json.
- **Native-speaker sign-off.** Reviewed like any code.

## `scripts/graph/nb/inflect.mjs` (required)

- **What goes in it.** The inflection rules for the word builder: export function inflect(entry, rulesOf) returning { paradigms, cells }.
- **Sources.** Written from paradigms.json.
- **How pack-check judges it.** It exports a function inflect; its imports follow the rule of language.mjs.
- **Native-speaker sign-off.** The forms of 30 sample words.

## `content/nb/course.json` (required)

- **What goes in it.** The written course, schema la-course@1: { schema, language, native, units[], shelf, retired }. units stays an empty list until lessons are written.
- **Sources.** None.
- **How pack-check judges it.** Schema la-course@1, language and native as the pack names them, and a units list.
- **Native-speaker sign-off.** None.

## `content/nb/recipes/lesson.json` (required)

- **What goes in it.** How a lesson module is built and sized (la-recipe@1). Copy the existing language's recipe and change only what the language needs.
- **Sources.** None.
- **How pack-check judges it.** Present and valid, as content:validate reads the recipes.
- **Native-speaker sign-off.** None.

## `content/nb/recipes/guide.json` (required)

- **What goes in it.** How a guide module is built and sized (la-recipe@1). Copy the existing language's recipe and change only what the language needs.
- **Sources.** None.
- **How pack-check judges it.** Present and valid, as content:validate reads the recipes.
- **Native-speaker sign-off.** None.

## `content/nb/recipes/reading.json` (required)

- **What goes in it.** How a reading module is built and sized (la-recipe@1). Copy the existing language's recipe and change only what the language needs.
- **Sources.** None.
- **How pack-check judges it.** Present and valid, as content:validate reads the recipes.
- **Native-speaker sign-off.** None.

## `content/nb/recipes/practice.json` (required)

- **What goes in it.** How a practice module is built and sized (la-recipe@1). Copy the existing language's recipe and change only what the language needs.
- **Sources.** None.
- **How pack-check judges it.** Present and valid, as content:validate reads the recipes.
- **Native-speaker sign-off.** None.

## `content/nb/recipes/unit_exam.json` (required)

- **What goes in it.** How a unit exam module is built and sized (la-recipe@1). Copy the existing language's recipe and change only what the language needs.
- **Sources.** None.
- **How pack-check judges it.** Present and valid, as content:validate reads the recipes.
- **Native-speaker sign-off.** None.

## `content/nb/recipes/time.json` (required)

- **What goes in it.** The time constants every study-time estimate uses (la-time@1). A language with a script to learn adds s_per_character.
- **Sources.** Working numbers until the app measures time on task.
- **How pack-check judges it.** Present and valid, as content:validate reads it.
- **Native-speaker sign-off.** None.

## `content/nb/writing-notes.md` (required)

- **What goes in it.** Notes for lesson writers: the country and variety the course teaches, the cast with the lead from the country, and the country notes a writer needs, each with a source.
- **Sources.** Each culture or history note names its source.
- **How pack-check judges it.** Present, not empty, and with no FILL: line left.
- **Native-speaker sign-off.** Each culture and history note is true.

## `curriculum-graph/languages/nb/frequency.json` (required)

- **What goes in it.** The pin of the frequency file: { schema: "la-frequency-pin@1", file, sha256, source }. The file itself, lemma<TAB>value lines with a higher value for a more common word, stays on the machine at ~/.languageacademy/frequency/<file> (or under $LA_FREQUENCY_DIR) and never enters the repository.
- **Sources.** An openly licensed frequency list (a subtitle or web corpus list with a stated licence); source names it, its URL and its licence.
- **How pack-check judges it.** Schema la-frequency-pin@1, a file name, a 64-character sha256 and a source. When the file is on this machine, its sha256 matches the pin.
- **Native-speaker sign-off.** None.

## `curriculum-graph/languages/nb/pack.json` (required)

- **What goes in it.** The record of the pack: schema la-pack@1, the language code, the learner's language (native), optionally the code folder (code) and the imports of the pack's code that leave scripts/graph (outsideImports, each with from, imports and why), and one entry per file under files: { status, by, date, source }. status is draft (a model or a person wrote it), checked (pack-check passed with it) or reviewed (a signed review record names it: review is the record's path and sha256 the file's checksum when it was reviewed).
- **Sources.** Written by whoever fills the pack. A model may set draft and checked, never reviewed.
- **How pack-check judges it.** Schema, code and native as given; an entry for every required file, each with a known status; a reviewed entry names a review record that exists, and the file still has the reviewed checksum. A reviewed file that changed is reported until its entry goes back to checked.
- **Native-speaker sign-off.** None.

## When pack-check prints ok

1. Set each file's status in `pack.json` to `checked`, with the date.
2. Plan Unit 1 with the `plan-language-course` skill: the warm-up lesson first, then each lesson by the largest gain in sentences. Write each unit as an order file in `content/nb/orders/`, and write the prediction before any run.
3. Run the acceptance run: `node scripts/plan/accept/accept.mjs nb content/nb/orders/unit1.json 1`. With `acceptance.reference` set to `book` in settings.json, it compares the plan with the textbook baseline, takes costs from the recipe time constants, and runs two negative controls that must fail.
4. List each accepted run in `content/nb/orders/runs.json`, then record it: `node scripts/plan/accept/verify.mjs nb --record`. A reviewer reruns `node scripts/plan/accept/verify.mjs nb` and must see REPRODUCED.
