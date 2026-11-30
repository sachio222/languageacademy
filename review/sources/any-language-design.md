# Planning a Language Academy course in any language: design

Language Academy plans a course on paper, unit by unit, and accepts each unit only when a scoring run says its order of lessons lets a learner say more sentences per study hour than a reference order. Today that run works for French alone. This design makes it run for any language from one set of tools plus a language pack, and names the proof for each step.

The method is already written without French in it (`PLANNING-METHOD.md`), and the course repository's checker already reads a second, made-up language with no French code loaded. French is still built into the tools at 29 places: 8 need data moved into a pack, 17 need a small code hook, and 4 need a design change. Section 2 lists them, section 4 decides the hard cases, and section 7 gives the build order.

The design assumes the two method changes approved on 2026-11-29: what a guide teaches is credited where the guide teaches it, and the limit of 12 new words a lesson becomes a limit of 35 first-pass minutes (the time to go through a lesson once, before reviews) with a check that every new word comes back in the next three units.

Paths: **V** is `projects/product/curriculum/research/course-plan/unit-plans/` in this vault; **R** is the course repository `~/dev/woodshed/languageacademy-course-main`, branch `course-main`, commit `c068dda` (its working tree also holds uncommitted edits to `scripts/plan/brief.mjs`, `cli.mjs`, `context.mjs` and one test). Line numbers in `V/accept/` are those of `accept.mjs` sha256 `a4e698f1…`, `base.mjs` `c1c04adb…` and `unit-audit.mjs` `113bc174…`, the three files `V/accept/repro/SHA256SUMS` lists first.

Terms used below, each as its source defines it:

- **Headword, form, cell.** A headword is one entry of the course word list (`fr:lex:parler`). A form is another spelling of it (*parle*, *parlons*), and its cell names which one (`prs.1sg`). Source: `R/curriculum-graph/README.md`, "Words used here".
- **Pattern.** A grammar construction or fixed phrase (`fr:cx:neg.ne-pas`) with a detector that finds it in a sentence, or a paradigm, a rule that builds regular forms. A pattern's **slot** is the word class it takes; its **needs** are what must be known first; a **carrier** is a word that must be known for it to work (*vouloir* for *vouloir* + infinitive). Source: `R/scripts/plan/speed.mjs:8-11`, `method-score.mjs:63-78`.
- **S and J.** S is the count of sentences a learner can say after a lesson: S = VP · (1 + K) + F, where VP counts verbs the learner can conjugate in patterns with a verb slot, K counts known words in other slots, and F counts words in frames that carry their own verb (*c'est* + noun). J is the average of S over the first H study hours. Source: `V/PLANNING-METHOD.md`, "The goal, and how a plan is scored".
- **Order file.** One JSON file listing every lesson of Units 1 to N with the spellings and patterns each teaches (`V/accept/unit3.json`). The **acceptance run** is `node accept.mjs <order.json> <N>`, which prints PASS or FAIL.
- **Today's course.** The French course as written, which the run uses as its reference order. **Baselines** are two outside orders of the same items: a textbook's and an app's.
- **CEFR.** The Common European Framework of Reference for Languages, which grades learners A1 (beginner) to C2.
- **Language pack.** Everything one language supplies: its data files, its small language module and its outside baselines (section 3). The **pack validator**, `pack-check`, is the command that checks one (section 7b).

## 1. The claim to prove

Given a language pack that passes the pack validator, and no change to any shared tool, a planner (a model or a person) can produce order files for Units 1 to N of that language, and one command accepts or rejects each unit by the same measure and the same checks French uses. Four things make this checkable. (1) The shared tools hold no language's words, endings or pattern ids: a sweep test fails on any such literal. (2) The French runs still reproduce: `node repro/verify.mjs` prints `REPRODUCED` against an unchanged `EXPECTED.txt`. (3) A second language from the same family (Italian) is planned through Units 1 and 2 with an empty diff on shared code. (4) A language with another script, no spaces and suffix chains (Japanese) is planned through Unit 1, with every shared-code change it forces listed and French still reproducing. An outside model or expert can rerun every command from a clean copy and gets the same output.

## 2. Where French is built in

Each row was read at the lines given. Kind says what a new language needs: **data** (a pack file), **hook** (a small change to shared code, same behaviour for French), **design** (the rule itself changes; decided in section 4).

| # | Where | What it assumes | Kind |
|---|---|---|---|
| 1 | `V/accept/accept.mjs:10, 64, 179`; `base.mjs:4`; `unit-audit.mjs:7-9`; `parse.mjs:3` | Absolute paths to one machine's repository and vault, and to `content/fr/modules` | hook |
| 2 | `accept.mjs:20`, `unit-audit.mjs:19`, `next.mjs:12`, `rule25.mjs:7` call `build()` with no language; `base.mjs:18` defaults to `'fr'`; `accept.mjs:179` reads roles for `'fr'` | The language is French | hook |
| 3 | `accept.mjs:47` `ENDS`, 49 ending pairs (*-issons* to *-ir*, *-euse* to *-eux*); copied at `unit-audit.mjs:35`; a 9-pair copy at `next.mjs:18` | A spelling is read back to its headword by French endings | design |
| 4 | `accept.mjs:27` (own `norm`), `:80-82` and `unit-audit.mjs:51-53` (split on spaces, apostrophes, hyphens; add *e* to an elided word) | Words are split by spaces; elision is French | hook |
| 5 | `accept.mjs:59` `SUBJ` (*je, j', tu, il, …*) stripped from a table row | Rows carry French subject pronouns. `R/scripts/graph/fr/language.mjs:25-29` already holds the same list as `persons` | data |
| 6 | `accept.mjs:65`; `unit-audit.mjs:79-82` read `vocabulary[].fr`, `glossary[].fr`, `passage[].fr` | Target-language text sits under a key named `fr` | hook |
| 7 | `accept.mjs:182` `/^fr:cx:verb\.(er\|ir\|re)\.present$/`; `:183` `/^prs\./` | A verb is usable once a French present form or present paradigm is taught | data |
| 8 | `accept.mjs:181` `pos === 'verb'`, `:191`, `:195`; `R/scripts/plan/method-score.mjs:84`; `R/scripts/plan/check.mjs:294` | Every sentence has a conjugated verb | design |
| 9 | `accept.mjs:228` `TENSE`, six cell prefixes mapped to French patterns. Five repeat `R/curriculum-graph/languages/fr/settings.json` `formLevels.tenses`; `ptcp` is only here | Which pattern a verb form waits for in a baseline order | data |
| 10 | `accept.mjs:229-246` `EDITO`, `DUO`, `DUOLINGO`, with unit counts 13 and 53, 46, 500 | The outside baselines are Édito A1 and Duolingo French | data |
| 11 | `base.mjs:29` (level files A1, A2, B1); `R/scripts/plan/speed.mjs:35, 116-132`; `R/scripts/graph/levels-data.mjs:14, 22, 54` | Items are graded in CEFR; level sources name Lexique and Eaquals | data |
| 12 | `accept.mjs:23, 99-149` (today's head, tail, held and dropped words), `unit-audit.mjs:21-22`; `base.mjs:49-56` and `R/scripts/plan/speed-report.mjs:64-65` (costs fitted on written lessons) | A written course exists to compare with and to fit costs on | design |
| 13 | `accept.mjs:76, 130, 279, 323`; `R/scripts/plan/speed.mjs:259`; `R/content/fr/recipes/lesson.json` `size.new_words.max` | A lesson holds at most 12 spellings. The approved change replaces this with first-pass minutes (`R/scripts/content/prep/time.mjs:29`) | hook |
| 14 | `accept.mjs:124` `/^guide/i` on the title | A guide is found by its English title | hook |
| 15 | `accept.mjs:50-56` `spellings()` parses "a, b (*note*)" | Commas, parentheses and asterisks never belong to a spelling. Arrays already pass (`:51`) | hook |
| 16 | `accept.mjs:349` prints two French pattern ids under `--why` | Debug output | hook |
| 17 | `unit-audit.mjs:99-107` `regularCovers`: `fr:cx:elision`, cells `pl\|f\|fpl`, suffixes *s, x, e, es* | Regular forms are French. `R/scripts/graph/timeline.mjs:96-104` holds the same rule without French | hook |
| 18 | `unit-audit.mjs:138` `localeCompare(…, 'fr')` | Sort order | hook |
| 19 | `V/accept/gen-unit*.mjs`, `withdrawn.json`, `repro/verify.mjs:13`, `repro/fr-slots.test.mjs` | The order files, run list and slot test are French. They are the French plan itself | data |
| 20 | `R/scripts/graph/forms.mjs:44-46` | A paradigm rule can only strip and add at the end of the lemma | hook |
| 21 | `R/scripts/plan/method-score.mjs:21`, `R/scripts/graph/add-words.mjs:27` import `fold.mjs`; `R/scripts/plan/cognates.mjs:14` has its own fold with *ç* | Accents fold as in Latin script, outside the language module | hook |
| 22 | `R/scripts/content/prep/time.mjs:42` (`wordsIn` splits on whitespace), `:78`, `:114` (`pattern === 'er'`); `R/scripts/plan/check.mjs:56`; `R/scripts/graph/timeline.mjs:40`; `cognates.mjs:50` | A word is a run between spaces | hook |
| 23 | `R/scripts/plan/cognates.mjs:53, 62, 93` (family keys `fr`, `en`), `:56-60` (the `er-verbs` family and English "to …") | The pair is English and French | hook |
| 24 | `R/scripts/graph/pairs.mjs:13` `COGNATE_KINDS` | A cognate is recognised by its spelling | hook |
| 25 | `R/scripts/content/schema/module.mjs:142, 163, 190`; `R/scripts/graph/content-course.mjs:104`; `R/scripts/plan/page.mjs:61`; `la-course-plan@1.json:282` (`can_do_example_fr`); `R/scripts/content/word-ids.mjs:10`; `bundle.mjs:99, 136` | Written module files name target text `fr` and native text `en`. Outside the planning path; needed before a non-French lesson is written | design |
| 26 | `R/scripts/graph/report.mjs:127-398`; `functions.mjs:141` | Report prose says "French". `pairs.mjs:20-21` already has `languageName(code)` | hook |
| 27 | `R/scripts/plan/frequency.mjs:16-19` | Word frequency comes from `~/.languageacademy/frequency/<lang>.tsv`, one file per language | data |
| 28 | `R/scripts/graph/fr/language.mjs`, `fr/inflect.mjs` (loaded by code at `language.mjs:65`, `add-words.mjs:159`) | Each language writes its own module; the loader already takes any code | data |
| 29 | `R/scripts/plan/check.mjs:49-56, 159-163` `castNames` | A name in a cast line is a capitalised word, matched to `names.json` by spelling | hook |

`R/package.json:27-33` passes `fr` to every `plan:*` script; `node scripts/plan/cli.mjs <command> <lang>` already takes any language (`R/scripts/plan/README.md:10-11`), so nothing changes there. That README's "No tool changes" (`:70`) holds for `plan:check`, `plan:md`, `plan:page`, `plan:stubs` and `plan:brief`; it does not hold for the acceptance tools, which live in the vault.

## 3. The language pack

A pack reuses the French shapes wherever they are already free of French. **New** marks what this design adds. "Who" says who can produce a first version: M a model, E a native-speaker expert, C a corpus or published source. Every file is checked by `pack-check` (section 7b) unless another check is named.

| File | Schema | Need | Who | Checked by |
|---|---|---|---|---|
| `R/curriculum-graph/languages/<lang>/word-list.json` | `[{ lemma, pos, level, gloss, gender?, class?, like?, forms?, reading? }]` | required | M, then E | `graph:add-words <lang>` builds every entry |
| `…/headwords.json` | `[{ id: "<lang>:lex:<key>", lemma, pos, cefr, cefrSource, paradigms[], senses[], dictionaryId, parts?, reading? }]` | required | built | ids unique; every paradigm exists |
| `…/forms.json` | `[{ id, of, cell, surface }]`: what no paradigm builds | required, may be empty | M, then E | every `of` is a headword |
| `…/paradigms.json` | `[{ id, label, cefr, cefrSource, needs[], rules: [{ cell, strip, add, prefix?, from? }] }]` (`prefix`, `from` **new**) | required | M, then E | one worked verb, noun and adjective per paradigm, forms listed by E |
| `…/constructions.json` | `[{ id, label, cefr, cefrSource, needs[], detect, examples: { match[], noMatch[] } }]` | required | M, then E | `graph:test` runs every example through its detector |
| `…/method-roles.json` | as French, plus `selfPredicating: [pattern ids]` (**new**, section 4.6) | required | M | `<lang>-slots.test.mjs`, one assertion per pattern family |
| `…/settings.json` | `levelOrder`, `reference`, `formLevels`, plus **new** `sentenceForms: { cells, paradigms[] }`, `formPatterns: { cellPrefix: pattern }`, `rowPrefixes: []` | required | M | every id exists |
| `…/names.json` | `[{ id, surface, reading? }]` | required | M, then E | cast names resolve (`plan:check`, `cast_name_unknown`) |
| `…/course-map.json` | `{}` until a course is written | required | none | shape |
| `…/script.json` (**new**) | `[{ id: "<lang>:scr:<key>", glyph, reading, set, needs[] }]` | only when the learner cannot read the script | C, then E | every glyph in every spelling is listed |
| `…/warm-up.json` (**new**) | `[{ lemma, gloss, evidence: { source, url } }]`: words a learner has already heard | required | M, then E | the plan's first lesson teaches only these |
| `…/baselines/book.json`, `app.json` (**new**) | `{ source: { title, publisher, year, url, retrieved }, levels: { A1: { units } }, moves: [{ pattern, level, unit, quote }] }` | both required | C | every `pattern` exists; every move has the source's own words in `quote` |
| `…/exponents.json`, `reading-limits.json` | as French | optional (`R/scripts/graph/load.mjs:120-124`) | M | shape |
| `R/curriculum-graph/core/levels/<lang>-A1.json` (A2, B1 later) | `{ lang, level, status, frozen, words[], constructions[] }` | A1 required | C, M, then E | ids exist; `status` and `frozen` agree (`levels-data.mjs:36-45`) |
| `R/curriculum-graph/pairs/<native>-<lang>/cognates.json` | `{ lesson, words: [{ id, native, kind }], falseFriends[] }`; `kind` gains `sound` (**new**) | optional; absent means none | M, then E | `checkPairShape` (`pairs.mjs:28`) |
| `…/near-cognates.json`, `glosses.json` | families with keys `target`, `native` (renamed); `{ glosses: { id: text } }` | optional | M | members computed (`cognates.mjs:45`) |
| `R/scripts/graph/<lang>/language.mjs` | the members `R/scripts/graph/language.mjs:48-54` lists: `fold`, `norm`, `tokenize`, form lookups, `isNativeText`, `checkAnswer`, … | required | M | `language()` refuses a module that lacks one (`:75-76`) |
| `R/scripts/graph/<lang>/inflect.mjs` | `inflect(entry, rulesOf)` returns `{ paradigms, cells }` | required | M | forms of 30 sample words confirmed by E |
| `R/content/<lang>/course.json`, `recipes/*.json`, `writing-notes.md` | `la-course@1`; French recipes copied, `time.json` gains `s_per_character` when there is a script; cast and country notes | required | M, then E | `content:validate --lang <lang>` |
| `R/content/<lang>/orders/unitN.json` | `la-order@1` (section 6, data contract) | one per planned unit | M | the acceptance run |
| Frequency ranks | `lemma<TAB>value`, from an openly licensed list | required for a new pack (section 8, risk 1) | C | sha256 printed in every run header |

Reading types are not in a pack: `R/scripts/plan/reading-types.json` is shared, and each plan picks from it. A pack also carries `pack.json` (**new**): `{ schema: "la-pack@1", lang, native, files: { name: { status, by, date, source } } }`, the one place that says whether each file is a draft, checked or reviewed.

## 4. Hard cases, each decided

**4.1 Languages written without spaces (Japanese, Chinese).** The pack's `tokenize` splits text by longest match against the pack's own form index, names and script list. No outside analyzer is used. Reason: course text may only contain words the graph holds, so a closed dictionary is enough, the result is the same on every machine, and no new package enters the build. A run of characters the index cannot read becomes one token that the run reports as "not in the graph". Where two splits are possible, `pack-check` lists the sentence and an `overrides` entry in `course-map.json` settles it. Every word count (row 22) uses the token count. Order files list spellings as arrays (row 15).

**4.2 Scripts to learn before words (kana, kanji, Cyrillic, Arabic).** A character is a graph item of kind `scr`, which `R/scripts/graph/ids.mjs:1` already reserves. It has a time cost (`s_per_character`), it is taught by a lesson like any item, and a spelling needs its characters. The taught-before rule (a lesson may use only what an earlier lesson taught) then flags a word spelled with a character no lesson has taught. Alphabets and syllabaries are taught in the lessons right after the warm-up, as many characters per lesson as the first-pass minutes allow, each lesson with words spelled only from characters known so far. Characters that run to thousands (kanji) have no track of their own: each is taught with the first word that uses it. "Every spelled form is a word" keeps its meaning: a word first taught in kana and later written in kanji gets a second spelled form, charged like any form. Romanization is a `reading` shown beside a word and is never a counted spelling. Characters fill no slot, so S does not move in a script lesson; every compared order pays the same script time. Reason: one mechanism (items with needs and a cost) covers every script, and the course "may start slowly" by its own goal statement.

**4.3 Suffix chains and compounds.** A chain the course teaches (*tabemasu*, *tabemasen deshita*) is a form with its own cell, built by a paradigm rule that may start from another cell (`from`, row 20) as well as from the lemma. Each taught chain is one spelled form and pays once. Reason: that is what a learner memorises, and it reuses the form mechanism unchanged. A compound the course teaches (*Krankenhaus*, *sjukhus*) is its own headword with optional `parts`. A compound of known parts that no lesson teaches counts as recognised and never as taught, the same way near-cognate families do (`R/scripts/plan/speed.mjs:29-31`); a family is a target-language ending that regularly answers a native one, such as *-tion*. The pack lists its linking letters so the tokenizer can try the split.

**4.4 Case and gender (German).** Gender is a property of the headword and is taught with the noun's article in its row; `rowPrefixes` strips the article when the row is read. Each case form of an article, pronoun or adjective ending is a form with a cell (`acc.m.sg`). A spelling shared by several cells of one headword is charged once, which the run already does by keying forms on headword and spelling (`accept.mjs:36-39`). Each case is a pattern with a noun slot whose needs name the article forms. S gets no new term. Reason: S counts sentence shapes, not agreement, and that is already true of French, where the graph says of adjective agreement that "which noun an adjective agrees with is not visible in the tokens" (`constructions.json`, `fr:cx:adj.agreement`). A participle prefix (*ge-*) uses the new `prefix` field. Stem changes (*Haus*, *Häuser*) are listed in `forms.json`; there is no stem-change engine.

**4.5 Definite suffixes (Swedish).** This case needs data only. A noun paradigm for each declension builds the definite and plural cells with `strip` and `add`, which `forms.mjs:44-46` already does. A regular definite form is known once its noun and its paradigm are taught (`timeline.mjs:100-101`), and pays as a spelled form where a table first lists it.

**4.6 Sentences with no conjugated verb, or no subject.** S is restated so it stays true: *a sentence counts only when it has a predicate the learner can put in a form that heads a sentence.* That is (a) a verb with a taught form in a cell the pack lists under `sentenceForms` (French: the present), (b) a frame whose own predicate word is such a verb (*c'est* + noun; Japanese noun or adjective + *desu*), or (c) a pattern the pack lists as `selfPredicating`, a clause complete with no verb (Russian *Eto kniga*, an Arabic nominal sentence), counted in F from the lesson that teaches it. A noun alone is still no sentence. `pack-check` holds each `selfPredicating` pattern to its own examples: every `match` example must contain no verb-class word, and a native reviewer confirms each is a full sentence. S has no subject term. A language that requires a subject says so in a pattern's `needs`, as French does; Italian and Japanese leave it out. For French, `selfPredicating` is empty and `sentenceForms` names the present, so no French number moves.

**4.7 No cognates with the learner's language.** A missing pair folder already means none: the loader returns an empty pair (`pairs.mjs:62`), `cognateOpening` returns nothing (`timeline.mjs:122`) and `readFamilies` returns null (`cognates.mjs:74`), so the only words free from the start are those on the course's Reference pages (alphabet, numbers, days). Loanwords written in another script (Japanese words in katakana taken from English) are that pair's cognates, with the new kind `sound`, and open at the lesson the pair file names: the katakana lesson. The warm-up does not depend on cognates.

**4.8 No course to compare with.** For a language with no written course, the reference order is the pack's textbook baseline. A unit passes when J for the plan is higher than J for the book order to the unit's end, and over 50 and 100 hours once reached, under the same four cost variants. The app order and the plain level-by-level order are printed beside it. The item set is the pack's core lists through the level the plan aims at plus every item the order files list; items after Unit N follow the level-by-level order in every compared order, so they never help one side. Costs come from the recipe time constants on a fixed grid of lesson sizes until the language has 20 written teaching modules. Two negative controls must fail for every language before any unit is accepted: the book order fed in as the plan, and a seeded random order. A unit where every order still has S = 0 (a script unit) is judged by its other checks, and J is judged from the first unit where S is above zero. Reason: the goal statement is "much faster than a textbook", the book order comes from a source by one mechanical rule, and the two controls show that the run can reject an order.

## 5. What stays fixed, and the tool that checks it

| Rule (from `V/PLANNING-METHOD.md`, "The method") | Checked by | State |
|---|---|---|
| A warm-up of known words opens the course and is never re-planned | `pack-check`: the first lesson's words are all in `warm-up.json`; the run leaves lesson 1.1 unsized (`accept.mjs:76`) | new check |
| Structure first, with the words that fill it | `plan:check`: `structure_stops`, `no_carrier`, `marker_without_pattern` (`R/scripts/plan/check.mjs:283-302`); the run's J | exists |
| Every spelled form is a word | the run charges each form once (`accept.mjs:58-68, 114-126`); `unit-audit.mjs` section 2 lists forms no lesson spells | exists, French-bound until stage (a) |
| Verbs get their own lessons | audit line `verb_as_filler`: a verb lesson that lists another new verb. Reported for the write-up to justify; it is a default and has approved exceptions | new report |
| Guides teach, and it counts | `timeline.mjs` teaches at a guide's position; `guide-sweep.mjs` fails a guide that teaches nothing (the approved change) | landing |
| Readings are lessons | `unit-audit.mjs` section 1: every reading word is taught or in its table | exists |
| Lessons fit 35 first-pass minutes, and words come back | the run's time check (`time.mjs:29`: 5 days × (10 − 3) minutes); the reuse report over Units N+1 to N+3, which reads each order entry's `examples` until lessons are written; `graph:due` windows 2, 5, 12, 30 once written (`core/settings.json`) | landing |
| Each reading names a shared type | `plan:check` `reading_type_unknown` (`check.mjs:222`) | exists |
| Cast and country: the lead is from the country | `plan:check` `cast_name_unknown`; the native-speaker checklist confirms the name reads as from there | tool plus reviewer |
| Slang is for recognition | the taught-before rule fails a recognition-only word in a typed answer (`R/scripts/graph/rules/taught-before.mjs:268`) | exists, written course |
| No bare translation after Unit 1 | `translateAllowedThroughUnit` (`core/settings.json`), `rules/translation.mjs:15` | exists |
| Outside baselines by one mechanical rule | `placedOrder` (`accept.mjs:249-258`): a pattern moves only where the source names it; `pack-check` refuses a move with no `quote` | exists, data moves to the pack |

Two rules have no tool: whether a sentence is natural, and whether a culture note is true. Both go to the native-speaker checklist (section 7e).

## 6. Contracts

**Scope.** Users: a planner (model or person), a reviewer who reruns, an outside model or expert. Use cases: check a pack, accept a unit, reproduce every run, hand a kit to a reviewer. Scale: one run reads 3,826 headwords and took 10 seconds here (`accept.mjs withdrawn.json 2`); no latency target. Out of scope: writing lessons, the player app, audio, images, and the module-file keys of row 25.

**Boundary map.** Each hop names its owner.

1. Pack author to pack files. Owner of truth: the course repository at a commit.
2. Pack files to `pack-check`. Owner: its exit code and printed problems.
3. Planner to order file, with a prediction written first in `predictions.md`. Owner: the committed order file.
4. Order file to the acceptance run. Owner: the run's stdout and exit code, recorded in `EXPECTED.<lang>.txt`.
5. Accepted orders to `course-plan.json`, checked by `plan:check`, then stubs and briefs. Owner: the plan file at a commit.
6. Review kit to an outside reviewer and back as a signed review record. Owner: the record file at a commit.

**API (commands; all under `node scripts/plan/cli.mjs`, no network, no auth).**

| Command | Input | Output | Exit |
|---|---|---|---|
| `pack-check <lang> [--native <code>]` | the pack | one line per problem, then `ok` | 0 ok, 1 problems, 2 no such pack |
| `accept <lang> <order.json> <N> [--series h] [--why]` | pack, order file, frequency file | header with repo commit, pack version and frequency sha256; `ACCEPTANCE Unit N: PASS\|FAIL`; one line per check | 0 PASS, 1 FAIL, 2 bad input |
| `audit <lang> <order.json> <N>` | same | reading coverage; forms no lesson spells | 0, or 2 bad input |
| `verify <lang> [--record]` | the language's run list | `REPRODUCED: all n runs match` or `DIFFERENT` | 0 or 1 |
| `new-language <lang> --native <code>` | none | a starter pack; refuses an existing folder | 0 or 1 |
| `review-kit <lang> --out <dir>` | pack, orders, records | the kit folder | 0 or 1 |

**Data.**

| Field | Rule | Owner |
|---|---|---|
| Language code | `^[a-z]{2,3}$` (`R/scripts/graph/language.mjs:72`) | pack |
| Node id | `<lang>:<kind>:<key>`, kinds `lex, form, cx, name, snd, scr, reg` (`ids.mjs:1`); never changes once committed (`curriculum-graph/README.md`) | pack |
| Order file `la-order@1` | `{ schema, lang, native, lessons: [{ unit, lesson, kind, title, spellings: [], patterns: [], script: [], examples: [], readingOf? }], defer? }`; `kind` is `lesson, guide, reading, practice, unit_exam` | planner |
| A spelling | resolves through the language's form index to one or more headwords; an unresolved token fails the run | pack |
| Costs `c0, cw, cf, cp, u, e` | fitted, never typed; printed in the run header | tools |
| Frequency values | read locally; only ranks order words; no value is printed (`speed.mjs:32`) | machine |

**Event.** None. Every tool is a batch command that reads files and prints.

**State.**

| Thing | From to | Trigger | Who |
|---|---|---|---|
| Pack file | draft to checked | `pack-check` exits 0 | tool |
| Pack file | checked to reviewed | a signed review record names the file and commit | native reviewer or second model |
| Core list | draft to approved, with `frozen` date | team approval (`levels-data.mjs:36-45`) | team |
| Unit | planned to predicted | prediction appended to `predictions.md` | planner |
| Unit | predicted to run | `accept` | planner |
| Unit | run to accepted | reviewer's rerun prints PASS, the result is within 10% of the prediction, and `verify --record` stores it | reviewer |
| Unit | accepted to locked | CEO | CEO |

Invariants: a prediction comes before its run; a unit gets at most two revisions (`V/PLANNING-METHOD.md`); the negative controls fail and, for French, the two proof cases hold (`withdrawn.json`: the locked Units 1 and 2 pass, and the Units 3 to 10 withdrawn on 2026-11-28 fail); a reviewed file that changes drops back to checked.

**Failure.**

| Hop | What breaks | What happens |
|---|---|---|
| 2 | A required file is missing or malformed | `pack-check` exits 1 and names the file; `accept` runs `pack-check` first and refuses |
| 4 | A spelling cannot be read | FAIL on "every listed word in the graph". The new resolver never splits a phrase and drops the part it cannot read, which `accept.mjs:80` does today |
| 4 | A baseline names a pattern the graph lacks | pack error at hop 2. Today the run prints "skipped" and goes on (`accept.mjs:247-248`) |
| 4 | No frequency file | the run stops for a pack that requires one; it does not fall back to equal weights silently |
| 4 | Prediction more than 10% off | work stops until the miss is explained; two in a row go to the CEO |
| 4 | Rerun differs from `EXPECTED` | `verify` exits 1; nothing is accepted until the cause is found by working back from the changed number |
| 6 | Reviewer cannot reproduce | the unit drops to run; the kit's hash list says which input differs |

**Observability.** Recorded: `predictions.md` (prediction, then result), `EXPECTED.<lang>.txt` (every run's PASS line and J figures), `SHA256SUMS` (every input file), `pack.json` (file states), review records. Success signal: `REPRODUCED`. Failure signal: a non-zero exit. Recipient: the reviewer, then the CEO for a second miss.

**Flow (accept one unit).** Write the generator, produce the order file, run `audit`, append the prediction, run `accept`, score the prediction, write the unit up, reviewer reruns, `verify --record`.

**Security.** No secrets, no network. Inputs are local JSON; `pack-check` validates shape before any tool reads a pack. A language module is code the tools execute, so a pack's `language.mjs` and `inflect.mjs` are reviewed like any code and may import nothing outside `scripts/graph/`; a test enforces the import list. The frequency file stays out of the repository where its licence requires.

**When a model plans or fills a pack.** (1) Nothing is accepted on a model's word: only the reviewer's rerun and its exit code accept a unit. (2) A model-filled pack file is `draft`; it never becomes `reviewed` without a signed record. (3) A model's message cannot change `EXPECTED`, a core list's `status`, or a lock. (4) Every run is a pure function of repo commit, pack, order file and frequency file, so a rerun repeats the result; `graph:add-words` changes nothing when run twice.

**Proof table (2026-11-29).**

| Claim | Evidence | Checked from | Status |
|---|---|---|---|
| The shared checker and content loader read a second language with no French code loaded | `node --test scripts/graph/test/language.test.mjs` in R: 5 pass, 0 fail | the test run | PROVEN |
| The acceptance tools are the recorded versions | Since stage (a): `shasum -a 256 -c content/fr/orders/SHA256SUMS` from R lists every tool and French input; `V/accept/repro/SHA256SUMS` lists the shims and generators | the files | PROVEN |
| No other language has a pack | `ls R/curriculum-graph/languages` prints `fr`; `cli.mjs check it` prints "no course plan for it" | the repository | PROVEN |
| The French runs reproduce on today's working tree | Corrected on 2026-11-29: the FAILED result first written here was taken while the reading edits were half made. Once they were committed (R `1d6f5b7`) and `EXPECTED.txt` was recorded again, `node repro/verify.mjs` printed `REPRODUCED: all 15 runs match EXPECTED.txt` before stage (a) began, and again after it (section 9) | the run | PROVEN |
| The French runs reproduce at a commit of R | R `1d6f5b7` plus the uncommitted stage (a) changes (section 9); reproduction from a clean checkout of the commit that holds them is not yet run | the run, on the working tree | UNKNOWN |
| The French runs reproduce on another machine | The frequency file is pinned: `curriculum-graph/languages/fr/frequency.json` holds its sha256 `790a8fea…e7ad`, and a run with no file or another file stops with exit 2 (both cases run). No run on another machine yet | the run, here | UNKNOWN |
| The acceptance run works for a second language | cannot run: rows 1 to 19. Since stage (b) the run reads a made-up language with no written course (section 9, "Stage (b) done"); no real second language has a pack yet | not checked | UNKNOWN |
| A pack can be checked against section 3, and started from a template | Since stage (b): `pack-check fr` and `pack-check zz` exit 0; each required zz file removed in turn fails and is named; `new-language zzy` then `pack-check zzy` names the 14 files left to fill (`R/scripts/plan/test/pack-check.test.mjs`, `new-language.test.mjs`) | the test runs | PROVEN |
| On the zz test pack, with no written course, the run accepts a good order and rejects both negative controls | Since stage (b): a good order passes Units 1 and 2; the book order as the plan and a seeded random order fail; a unit with S = 0 in every order is judged by its other checks (`R/scripts/plan/test/accept-book.test.mjs`) | the test runs | PROVEN |
| S ranks orders sensibly in a language with cases, a script or no copula | no run exists | not checked | UNKNOWN |

**Open items.** Each UNKNOWN is settled by a stage in section 7: reproduction at a commit by (a), another machine by (e), a second language by (c), other language types by (d).

## 7. Build plan

Each stage names the test written first, what guards it, and its proof.

**(a) Move French out of the acceptance tools.** First tests: a parity test that resolves every spelling of `withdrawn.json` and `unit3.json` to `unit15.json` both ways, through `ENDS` and through the language's form index, and lists every difference; a sweep test that fails when `accept`, `base` or `audit` source contains `fr:`, `'fr'` or `/fr/`. Then: the tools move to `R/scripts/plan/accept/` and take `<lang>` and the repo root (rows 1, 2); `SUBJ`, the present test, `TENSE` and the two baselines move to the French pack (rows 5, 7, 9, 10); spellings resolve through the form index, with the French ending pairs kept as `languages/fr/spelling-fallbacks.json` only for spellings the parity test shows the index cannot read (row 3). `TENSE` goes to a new `formPatterns` key, not into `formLevels.tenses`, because `levels-data.mjs:1-7` gives participle cells no level and adding `ptcp` there would change `graph:check`. Guards: `pnpm plan:test` and `pnpm graph:test` (76 and 697 passing, as `repro/README.md` records). Proof: `node repro/verify.mjs` prints `REPRODUCED` with `EXPECTED.txt` byte-identical, and the frequency file's sha256 joins `SHA256SUMS`. This stage starts after the two approved method changes land, so it moves the 35-minute check and the guide credit, not the 12-word cap.

**(b) Pack validator, starter, and the run with no written course.** First tests: the fixture language `scripts/graph/test/fixtures/lang-zz`, grown into a full pack, passes `pack-check`; the same pack with each required file removed in turn fails and names the file; the French pack passes. For 4.8: on the fixture of `scripts/plan/test/speed.test.mjs:18-32`, the book order fed in as the plan fails and a seeded random order fails. Then `new-language` writes a starter pack and a brief a model can fill, file by file, in the order of section 3. Guard: `language.test.mjs`. Proof: `pack-check fr` and `pack-check zz` exit 0; `verify fr` still prints `REPRODUCED`.

**(c) Pilot one: Italian, Units 1 and 2.** Same family, Latin script, cognates with English. First test: `it-slots.test.mjs`, written from each pattern's label before any order file. Work: fill the pack, plan Unit 1 (warm-up first) and Unit 2 by the loop in `V/WORKED-EXAMPLES.md` part D, predictions first. Guards: `pack-check it`, `graph:test`, `plan:check it`, the two negative controls. Proof: `accept it` prints PASS for both units; `verify it` prints `REPRODUCED`; `git diff <stage-b tag> -- scripts ':!scripts/graph/it'` prints nothing; `verify fr` unchanged. The pilot is data-only in the sense that no shared file changes; the Italian language module and inflection rules are new code inside the pack.

**(d) Pilot two: Japanese, Unit 1.** First tests, each failing before its hook: the tokenizer splits an unspaced sentence by longest match and flags an unknown run (4.1); a word spelled with an untaught character is flagged (4.2); a paradigm rule builds a chain from another cell (4.3); `wordsIn` counts tokens (row 22); a `sound` cognate opens at the katakana lesson (4.7). Work: the pack, with `script.json`, and Unit 1: warm-up, kana lessons, first frames. Guards: every earlier proof. Proof: `pack-check ja` exits 0; `audit ja` shows no spelling with an untaught character; `accept ja` prints its checks, with J judged from the first unit where S is above zero (4.8); `verify fr` and `verify it` unchanged; the write-up lists every shared-code change this pilot forced.

**(e) Outside-review kit.** First test: the kit, unpacked beside a clean `git archive` of the repository on a machine with no vault, runs `verify <lang>` and prints `REPRODUCED`. The kit holds: the method (`PLANNING-METHOD.md`, `WORKED-EXAMPLES.md`), the pack with `pack.json`, the order files and write-ups, `predictions.md`, `EXPECTED.<lang>.txt`, `SHA256SUMS`, the frequency ranks or their sha256 and where to get the file, `RERUN.md` with every command, and a native-speaker checklist: each sentence is something a native says; each warm-up word is one a beginner has heard; each name reads as from the country and the lead is a native; each culture and history note is true, with a source; gender, forms and cells are right in a stated sample; each baseline `quote` matches its source; each cognate is judged by meaning; slang is confirmed by a speaker under 25 (`V/PLANNING-FRENCH.md`). The reviewer signs one record, `reviews/<lang>/<date>-<name>.json`: who they are (model and version, or person and qualification), the commit, each command rerun with the sha256 of its output, each checklist line as pass, fail or not checked, and their findings. A record with a line not checked reviews only the lines it checked.

## 8. Risks and open items, each with a default

1. **The frequency file is not pinned, and the French one cannot be shared freely.** Baseline orders sort words by it (`speed.mjs:120`). Default: every new pack uses an openly licensed list and ships it in the kit; for French, the kit gives the file's sha256 and the reviewer receives the file directly.
2. **S may rank orders poorly where shape and correctness part ways** (German case, Japanese politeness levels). Default: keep S, print VP, K and F with it, never compare S across languages, and let the native checklist judge the sentences.
3. **A model-drafted pack holds wrong genders or forms.** Default: a second model checks every item of Units 1 and 2 and a 10% sample of the rest; a native reviewer signs the same sample. No file is `reviewed` on the first model's word.
4. **A language may lack a textbook with a public grammar-by-unit table, or an app with public unit titles.** Default: name the candidates per language before stage (c) (for example a current A1 coursebook from a national publisher and Duolingo's course), record `retrieved` dates, and stop the pilot if either source cannot be quoted.
5. **Time constants are working numbers** (`R/content/fr/recipes/time.json` marks most as "working"), and `s_per_character` has no measurement. Default: reuse the French constants, set `s_per_character` to 60 as a working number, and rely on the four cost variants until the app measures time on task.
6. **Module files name target text `fr`** (row 25). Default: before the first non-French lesson is written, the schema takes `target` and `native`, and French files are read through aliases so none changes. The planning pilots do not need it.
7. **CEFR is foreign to some languages' own scales.** Default: grade every pack in CEFR and record the local level (JLPT, HSK) in `cefrSource`.
8. **Longest-match splitting can pick a wrong split.** Default: `pack-check` lists every sentence with two full splits; an override settles each.
9. **German separable verbs** put one verb in two places. Default: one headword; its finite forms are two-token forms; a detector with `skip` reads them. Decide the form shape in the German pack, not in shared code, unless the detector cannot express it.
10. **Root-and-pattern morphology and right-to-left text (Arabic)** are outside both pilots. Default: forms listed in `forms.json`; text direction is the player's concern.
11. **The acceptance tools and the plan record sit in the vault; the repository holds the plan tools.** Default: tools and order files move to the repository in stage (a); the vault keeps the write-ups and this design.

## 9. Stage (a) done (2026-11-29)

The acceptance tools now run from the course repository for any language with a pack, hold no French, and reproduce every recorded French run. Nothing is committed: R `course-main` is at `1d6f5b7` with the changes below in its working tree, and the vault holds the shims.

**Where things are.** Tools: `R/scripts/plan/accept/` (`accept.mjs`, `audit.mjs`, `base.mjs`, `guides.mjs`, `guide-sweep.mjs`, `reuse.mjs`, `verify.mjs`, and new `pack.mjs` and `resolve.mjs`). Each takes `<lang>` first and `--repo <root>`, defaulting to its own repository. French data: `R/curriculum-graph/languages/fr/settings.json` (`rowPrefixes`, `sentenceForms`, `formPatterns`, `regularForms`, `whyPatterns`), `baselines/book.json` (Édito A1, 30 moves) and `baselines/app.json` (Duolingo, 14 moves), `spelling-fallbacks.json`, and `frequency.json`, the frequency pin. Order files, `guides.json`, `plan-state.json`, `runs.json`, `EXPECTED.txt` and `SHA256SUMS`: `R/content/fr/orders/`. The vault's `accept/` keeps the generators, shims under the old names, and links to the order files.

**Parity.** `R/scripts/plan/test/fr-accept-parity.test.mjs` reads every spelling of `withdrawn.json` and `unit3.json` to `unit15.json` (1,824) and every vocabulary row of today's course (3,499 inputs in all) with the old ending table and with the form index. They differed on 58 inputs. Seven were forms the graph lacked; the graph gained them (twelve form entries, prediction in `predictions.md` first). Four rows have no right graph form (*France*, *Marie*, and *onze* and *jeunes*, which the row-prefix strip cuts to *ze* and *unes*) and stay as fallbacks with their reasons. 27 are kept readings: the index reads them otherwise, mostly correctly (*donne* as *donner*, where the table read *don*; *c'est* as *ce* + *est*, where it read the letter *c* + *est* "east"), and keeping the old reading keeps the record. Fixing them moves runs, so it waits for a decision. Three spellings of `withdrawn.json` have a part the graph cannot read; the run now names them.

**Proof** (on this machine, R `1d6f5b7` plus the changes):

| Check | Result |
|---|---|
| `node repro/verify.mjs` | `REPRODUCED: all 15 runs match EXPECTED.txt`; `EXPECTED.txt` sha256 `c4291432…65c7` before and after |
| `withdrawn.json 2`, `withdrawn.json 10` | PASS, FAIL |
| Full output of all 15 runs with `--lessons --series 100 --why`, before and after | the same line for line, except one new line a run (the frequency sha256) and three more "not in the graph" entries in `withdrawn.json 10` |
| `node gen-unitN.mjs` against `unitN.json`, Units 3 to 16 | identical |
| CourseBuilder-2's `unit16.json 16` | PASS, J 71,790,700 against 65,609,171, as before the move |
| `pnpm plan:test`, `pnpm graph:test` | 99 pass; 697 pass, 13 todo, 0 fail |
| Sweep test on the old tools | 51 French literals found in the old `accept.mjs`, `base.mjs`, `unit-audit.mjs`, `guides.mjs`, `guide-sweep.mjs` and `reuse.mjs`; none in the new |
| Frequency file missing, or another file | the run stops with exit 2 and names the expected sha256 |

**Done otherwise than written.** Spellings resolve through the form index, but 27 recorded spellings keep the old table's reading (`kept`), which the design did not foresee; the design allowed fallbacks only for spellings the index cannot read. The order files keep their old shape (no `schema`, `lang` or `kind` field), so the generators write them byte for byte. The run header prints the frequency sha256, not yet the repository commit or a pack version (stage b). The lesson size is the 35-minute first pass in the acceptance run and now in `plan:check` too: `content/fr/recipes/lesson.json` lost `new_words.max 12`, and `lesson_words_over` became `lesson_first_pass_over`, computed from what the lesson teaches by the time model. The run still packs carried words and outside orders 12 spellings to a lesson, since changing that moves every J.

**Found on the way.** The row-prefix strip has no word boundary, so *ils* is read as *il* + *s* and *onze* as *on* + *ze*; kept as it was. Fifteen *-er* verbs in `headwords.json` (*prêter*, *marier*, *garder*, *compter* and others) have no present, participle or subjunctive paradigm, so the form index cannot read *prêtes* or *marient*; adding the paradigms moves S, so it waits for a decision.

### Stage (b) done (2026-11-29)

A language pack can now be started from a template, checked file by file, and its units accepted or rejected with no written course to compare with. Nothing is committed: R `course-main` is at `cfabcdc` with the changes below in its working tree.

**What was built.**

- `R/scripts/plan/accept/pack-contract.mjs` lists every file of section 3, in that order: whether it is required, whether it may stay empty, and the four parts of its brief (what goes in it, sources, how `pack-check` judges it, native-speaker sign-off). `pack-check.mjs` judges a pack by this list and `new-language.mjs` writes from it, so the checker and the brief cannot drift.
- `pack-check <lang>` (`pnpm pack:check <lang>`): one line per problem, naming the file, then `ok`; exit 0, 1, or 2 for no such pack. Besides each file's shape it loads the graph with the pack's own language module and checks: every graph reference (`validateGraph`), every detector against its `match` and `noMatch` examples, every name in `method-roles.json` and `settings.json`, every baseline move, the warm-up words through the run's own spelling reader, the first lesson of every order file against `warm-up.json`, each `selfPredicating` example for a verb (4.6), every character against `script.json` when there is one, the frequency pin against the local file, and the pack's code imports, followed through its own files.
- `new-language <lang> --native <code>` (`pnpm pack:new`): every file of the contract in an empty or skeleton shape, the recipes copied from the default language, a `pack.json` with every file a draft, and `PACK-BRIEF.md`. It refuses a language that has a pack and a code that is not two or three lowercase letters.
- `R/scripts/plan/accept/book.mjs`, the run of 4.8. `accept.mjs` hands over to it when the pack's `settings.json` sets `acceptance.reference` to `"book"`, as `new-language` writes it; French has no such key, so its runs take the old path.
- `R/scripts/plan/accept/score.mjs`: S, J, the outside orders and the lesson timing, moved out of `accept.mjs` unchanged, so both modes score by one piece of code. It adds 4.6: a `selfPredicating` pattern counts its known words in F. The French list is empty.
- The test language `R/scripts/graph/test/fixtures/lang-zz` is now a whole pack, laid out as a repository: 47 words, 3 paradigms, 11 constructions with detectors and examples, baselines, a warm-up, core lists for A1 and A2, its own made-up frequency file, an order file for Units 1 and 2, and a recorded run.
- The French pack gained `warm-up.json` (the 13 words of the written warm-up lesson) and `pack.json` (every file `checked`, none `reviewed`, and three declared imports outside `scripts/graph`). `R/content/fr/orders/SHA256SUMS` now lists the changed and new tool files.

**The pack contract as `pack-check` enforces it.** Required: `pack.json`, `word-list.json`, `headwords.json`, `forms.json` (may be empty), `paradigms.json` (may be empty), `constructions.json`, `method-roles.json`, `settings.json`, `names.json`, `course-map.json` (may be `{}`), `warm-up.json`, `baselines/book.json`, `baselines/app.json`, `frequency.json` (the pin), `core/levels/<lang>-A1.json`, the code folder's `language.mjs` and `inflect.mjs`, and `content/<lang>/` `course.json`, the six recipe files and `writing-notes.md`. Optional, checked when present: `script.json`, `exponents.json`, `reading-limits.json`, `spelling-fallbacks.json`, the A2 and B1 core lists, and `pairs/<native>-<lang>/cognates.json`.

**The no-course run.** Reference: the book order. Item set: the core lists through the order's `targetLevel` (A1 by default), every item the order file lists, and what its patterns need; patterns get neutral positions (ids sorted), so no order's sequence leaks into the level-by-level order. Costs: the recipe time constants on lessons of 1 to 12 words and 0 to 2 patterns, fitted the same way the course mode fits written lessons, plus a reading, practice set and exam every 10 teaching lessons. Checks: J to the end of Unit N against the book, J over 50 and 100 hours once reached, the four cost variants, the 35-minute size, order problems not above the book, every listed word and pattern in the graph, the first lesson only warm-up words, and the two negative controls. Each control is written as an order file, cut at the plan's hours to the end of Unit N, and scored by the same path as the plan, on J alone. The header names the repository commit, a sha256 over the pack's files and the frequency file's sha256. On zz:

```
ACCEPTANCE Unit 1: PASS   (unit2.json; reference: book order, no written course; cf = 1.25; c0 19.8, cw 1.25, cp 2.63, 25.0 min every 10)
  pass  J over the first 2.9 h (to the end of Unit 1) beats the book order: 129 vs 47
  pass  negative controls fail: book order as the plan FAIL (J 28 vs 28); random order, seed 1 FAIL (J 8 vs 27)
ACCEPTANCE Unit 2: PASS   ... J over the first 3.9 h: 427 vs 254; controls: book order as the plan FAIL (J 92 vs 92); random order, seed 1 FAIL (J 75 vs 197)
```

**Proof** (on this machine, R `cfabcdc` plus the changes):

| Check | Result |
|---|---|
| `node scripts/plan/accept/verify.mjs fr` | `REPRODUCED: all 15 runs match EXPECTED.txt`; `EXPECTED.txt` sha256 `c4291432…65c7` before and after |
| Full output of all 15 French runs with `--lessons --series 100 --why`, before and after | identical (`diff -r` prints nothing), after the scoring moved to `score.mjs` and again after the hand-over to `book.mjs` |
| `shasum -a 256 -c content/fr/orders/SHA256SUMS` | every line OK |
| `pack-check fr`, `pack-check zz` | `ok`, exit 0 (French with six notes: the warm-up cites the written lesson, one app move has no quote, three declared imports, the file states) |
| `pack-check` with each of the 25 required zz files removed in turn | fails, and a problem names that file as missing |
| `new-language zzy --native en`, then `pack-check zzy` | exit 1, 23 problems naming the 14 files still to fill; `new-language zz2` refused |
| `accept zz unit2.json 1` and `2`; the book order as the plan; a seeded random order; a Unit 1 of warm-up only | PASS, PASS; FAIL; FAIL; PASS with J and the controls not judged (S is 0 in every order) |
| `verify zz` | `REPRODUCED: all 2 runs match EXPECTED.txt` |
| `pnpm plan:test`, `pnpm graph:test`, `pnpm content:test` | 118 pass; 697 pass, 13 todo, 0 fail; 453 pass, 0 fail |

**Done otherwise than written.**

- The 4.8 tests run on the zz pack, not on the fixture of `speed.test.mjs`, which is a graph held in memory with no pack for the run to read.
- `zz2` is not a valid language code (`R/scripts/graph/language.mjs:72` allows two or three lowercase letters), so the starter test uses `zzy` and checks that `zz2` is refused.
- A baseline move with `quote: null` and an `at` naming where the source places it is printed as a note, not refused. The French app move for `fr:cx:subj.il-faut-que` has no quote; dropping the move would change French runs, and filling it would invent a quote.
- Section 6 says a pack's code may import nothing outside `scripts/graph/`. The French code imports three such files: the live app's answer checker and dictionary reader. `pack.json` declares each under `outsideImports` with a reason, and `pack-check` prints each as a note; an undeclared one fails.
- The French warm-up words cite the written warm-up lesson (`repo:` path), not an outside source per word; `pack-check` prints that as a note.
- Only the no-course run starts with `pack-check`, and only its header names the commit and the pack's sha256. The French run does neither, so that no French output changes.
- In the no-course run no word is known from the start: Reference pages and cognates open nothing, because 4.7 opens cognates at a written lesson. Settle in stage (c), where Italian has English cognates.
- `audit`, `reuse` and `guide-sweep` still read a written course plan, so they do not run for a language with no course yet.
- Two control rules the design did not state: each control is cut at the plan's hours to the end of Unit N, so a short outside order does not end before Unit N (it printed `J NaN vs NaN` before the cut); and the controls, like J, are judged from the first unit where S is above zero.
- `verify` now records the negative-controls line, and passes a relative `LA_FREQUENCY_DIR` on as an absolute path: each run starts in the orders folder, where a relative path pointed nowhere and the run stopped with exit 2.

**Found on the way.**

- While the zz baselines had no move for the present tense, the level-by-level order put the present paradigm last among the A1 patterns, the book order could conjugate almost no verb in Unit 1, and a seeded random order beat it (J 86 vs 13 over 2.9 hours, on a Unit-1-only item set). The random control did its job and failed the unit. The zz baselines now place the present as a real course does (book unit 2, app unit 1). A pack's baselines need a move for the tense that lets a verb head a sentence, or the book is a weak reference.
- The first good zz order, with lessons of four to eight words, lost to the book order (J 138 vs 241 over 3.9 hours): at 19.8 fixed minutes a lesson, small lessons cost more time than they open sentences. The order that passes fills each lesson to twelve spellings.

### Stage (c) done (2026-11-30)

The acceptance run accepts a unit planned for a second language. Norwegian (Bokmål) Unit 1, the plan in `V/pilots/norwegian-unit-1.md`, passes against the LearnNoW textbook order with both negative controls failing, and the French and test-pack records are unchanged by the shared changes. Nothing is committed: R `course-main` is at `bd135b1` with the changes below in its working tree.

**The Norwegian run** (`node scripts/plan/accept/verify.mjs nb` reproduces it):

```
ACCEPTANCE Unit 1: PASS   (unit1.json; reference: book order, no written course; cf = 1.25; c0 19.8, cw 1.25, cp 2.63, 25.0 min every 10)
  pass  J over the first 8.0 h (to the end of Unit 1) beats the book order: 29031 vs 18453
  pass  every sensitivity variant faster than the book order
  pass  no lesson over 35 first-pass minutes: none (longest 1.3, 35 min)
  pass  negative controls fail: book order as the plan FAIL (J 18236 vs 18236); random order, seed 1 FAIL (J 13408 vs 15839)
  plan 29031; book 18453 (1.57); duolingo 24703 (1.18); level 17228 (1.69)
```

**What changed in shared code, each with a test that failed first:**

- `scripts/graph/add-words.mjs`: the gender `n` (Norwegian *et*), and the ID key folded with the language's own fold, so Norwegian IDs keep æ, ø and å (`nb:lex:skål` beside `nb:lex:skal`, `nb:lex:på`). French and the test pack fold as before: `scripts/graph/test/id-fold.test.mjs` checks every French headword's key and every French word-list ID. The Norwegian pack is now built by the shared builder (`nb-add-words.test.mjs` rebuilds it byte for byte), and `scripts/graph/nb/build-words.mjs` is gone.
- `scripts/graph/pairs.mjs`: the cognate kind `sound` (4.7); the Norwegian pair file records its 101 words with it.
- `scripts/plan/accept/book.mjs`: the pair file's cognates are known from the start in every compared order, as in the course mode, so the Lesson 4 guide costs its 10 reading minutes.
- `scripts/plan/accept/score.mjs` `placedOrder`, `pack.mjs`, `pack-check.mjs`: a baseline may list its words (`words`, one move per word with the source's row quoted). Each listed word goes to the first unit that lists it, in the list's order; a moved pattern goes after its unit's words. With no `words`, the order is the old one (`accept-baseline-words.test.mjs`).
- `scripts/plan/accept/audit.mjs` hands a language with no written course to the new `audit-book.mjs`, which reads the order file alone: Norwegian Unit 1 has 0 unknown words in 116 examples and 14 reading lines, and the reading shows 16 of the 20 listed patterns by the graph's detectors.
- `scripts/plan/accept/resolve.mjs`: a row prefix comes off only as a whole word, and a capitalised spelling `names.json` holds reads as a name. This moved French runs; see below.
- `scripts/plan/accept/trace-loads.mjs` and `sha-list.mjs` write `content/fr/orders/SHA256SUMS` and the planning notes' `repro/SHA256SUMS` from a trace of every file the recorded runs load and read (557 and 590 files, among them `course-map.json`, `extract-teaches.mjs` and `detect.mjs`); `accept-sha-list.test.mjs` fails when a traced file has no line.

**The book order's words.** The first run failed its random control. The rule that built the book order took the words of the item set by frequency, and the item set charged the 101 cognates as taught words; frequency put them late and a random order spread them through, so the random order won. With the cognates known in every order the frequency-filled book order already beat chance (26,215 against a random 13,408), and the plan led it on J but not under "no fixed lesson cost". The book order now takes its words from LearnNoW's own chapter vocabulary lists (`https://www.ntnu.edu/learnnow/<chapter>/vocabulary`, chapters 1 to 12, read 2026-11-30), by a rule written before the order was built (`content/nb/orders/predictions.md`); the lists name 84 of the 89 words the plan teaches. The app order takes its words the same way from duome.eu's skill lists, skills 1 to 62 (a mirror; unverified).

**French.** The shared changes leave every recorded French run and the test pack's runs byte for byte as they were. Two fixes then moved French numbers, each predicted first and every moved number checked (`V/accept/predictions.md`, "Spelling reader fixes and importer"): today's course now charges the regular *ils/elles* present forms its tables list (the old strip read *ils parlent* as *il* + *s parlent*), and *onze*, *jeunes* and *France* no longer read as *z*, *un* and *franc*. Verdicts are unchanged (Units 3 to 15 PASS, `withdrawn.json 2` PASS, `withdrawn.json 10` FAIL, CourseBuilder-2's `unit16.json 16` PASS); J plan ÷ today rises by 0.000 to 0.019, most in Units 12 to 16, where today's new rows sit. `EXPECTED.txt` is recorded again (old copy kept). The graph gained *importer* and the words CourseBuilder-2's Unit 17 needs (*telle*, *tels*, *telles*; *grosse*, *grosses*; *auquel* to *desquelles*, read as *à* or *de* plus *lequel*; *papi*, *mamie*; the name *Loire*; *recette*, *four*; *fiancée*, *fiancées*), and *four* left the checker's English-only list, whose rule is that a word stays there only until the word list has it. None of these moved a Unit 3 to 15 run or `unit16.json 16`; `withdrawn.json 10` lists *recette*, so it reports one spelling fewer not in the graph, with the same J and verdict. *normal* stays out: as a French headword it changes how the course converter reads the English label "That's the normal form!", and `content:migrate --check` then finds a conflict in `2024-01-24-common-special-forms-2`.

**Proof** (this machine, R `bd135b1` plus the changes):

| Check | Result |
|---|---|
| `verify.mjs nb`, `verify.mjs fr`, `verify.mjs zz` | REPRODUCED (1, 15 and 2 runs) |
| `pack-check fr`, `nb`, `zz` | ok |
| `shasum -a 256 -c content/fr/orders/SHA256SUMS` (root), `repro/SHA256SUMS` (from `accept/`) | every line OK |
| `pnpm plan:test`, `pnpm graph:test`, `pnpm content:test` | 135 pass; 708 pass, 13 todo, 0 fail; 453 pass (about 15 minutes) |

**Left open.**

- No native speaker has checked the Norwegian pack, the plan's sentences or its genders, and no English speaker has listened to the guide's 101 words.
- LearnNoW states no CEFR level; its 12 chapters are counted as A1 by judgment. The duome.eu mirror shows no date or course version.
- `reuse.mjs` and `guide-sweep.mjs` still read a written course plan and do not run for Norwegian.
- `pnpm content:test` takes about 15 minutes: `migrate-main-merge.test.mjs` runs the golden test inside a clone with `spawnSync`, which its 300-second timeout cannot interrupt. It passes.

### Stage (e) done (2026-11-30)

An outside engineer, another model and a native speaker can now each check the plans from the course repository alone. The kit is `R/review/`, uncommitted, built against R `course-main` at `4a7d4f2`; it changes nothing in `scripts/plan/accept/`, in any order file or in any pack data. Stage (d), the Japanese pilot, is not built; (e) came first.

**What was built** (front door `R/review/README.md`):

- `rerun.sh <commit> --freq <dir>`: exports the commit with `git archive`, installs with `pnpm install --frozen-lockfile --ignore-scripts`, runs every check and prints PROVEN, FAILED or UNKNOWN per claim. Four installed packages declare install scripts (`@clerk/shared`, `core-js`, `esbuild`, `sharp`); none runs, and each is printed as a FLAG line. `esbuild`'s can download a binary over https; the planning tools import none of the four.
- `trace-check.mjs <lang>`: traces one run from a checkout and lists files it reads that `SHA256SUMS` omits.
- `model-review.md`: terms, the commands whose output a model is given, the prompt (seven rules quoted from `PLANNING-METHOD.md` and the skill), the failure classes, and a JSON answer that maps onto a review record. Worked dry runs, labelled as self-reviews by the team's model: `dry-run-nb-unit-1.md`, `dry-run-fr-unit-4.md`.
- `make-checklist.mjs <lang> [--write|--check]` and `native-checklist-nb.md` (1,174 lines to check), `native-checklist-fr.md` (4,763): every spelling of every planned lesson with the headword the run reads it as, every example sentence (Norwegian with its English), every culture note, and the pack items each file's contract asks a native speaker to sign off, with fixed 10% and 30-word samples. Generated from the clean copy of `4a7d4f2`.
- `record-schema.json`, `records/`, `check-records.mjs`: a signed record (role and qualification, date, commit, sha256 of each file at that commit, findings with resolutions, verdict, statement). The check fails on a record whose commit the repository lacks or whose hash is not the file's at that commit, reports a record as stale once a file it lists changes, fails on `--cite` of a stale record, and fails when `pack.json` marks a file reviewed without a current record from a reviewer other than the team's own model, or with a finding on it still open; it relays pack-check's own "changed since its review" problem.
- `example-check.mjs`: the team's example-word check (`exwall.mjs`) with repository-relative paths, and one fix (below).
- `sources/` with `SOURCES.json` and `sources.mjs`: snapshots of the method, the French and Norwegian write-ups, the French prediction record, this design, the failure classes and the skill, each with its origin and sha256.
- Tests in `R/review/test/`: `check-records` 12, `make-checklist` 6, `example-check` 2.

**Proof** (this machine, R `4a7d4f2` exported with `git archive`; output saved as `R/review/rerun-4a7d4f2.txt`):

| Check | Result |
|---|---|
| `rerun.sh 4a7d4f2 --freq ~/.languageacademy/frequency` | PROVEN 13, FAILED 1, UNKNOWN 0: dependencies install; fr and nb frequency files match their pins; `pack-check fr`, `nb` ok; 557 `SHA256SUMS` lines OK; trace of `unit15.json 15` finds 528 files, none unlisted; `verify fr` 15, `verify nb` 1, `verify zz` 2 runs REPRODUCED; `withdrawn.json 2` PASS, `withdrawn.json 10` FAIL; `graph:test` 708 pass, 13 todo; `plan:test` 134 pass, 1 fail (below) |
| The same with an empty frequency folder | fr and nb frequency lines, the trace, `verify fr`, `verify nb` and both proof cases UNKNOWN; pack-check, `SHA256SUMS`, `verify zz` and `graph:test` PROVEN; `plan:test` 126 pass, 7 fail, 2 skipped |
| The Norwegian frequency file rebuilt from its public source | `no_50k.txt` sha256 `d5808d8e…ca92`, `nb.tsv` `8c8b1ab6…a045`, both as pinned |
| `node --test review/test/check-records.test.mjs` | before the check existed (a stub): 10 tests, 1 pass, 9 fail; after: 12 pass, 0 fail (two tests added on the way, one of them failing first) |
| `example-check.mjs` against `exwall.mjs`, Unit 4's 40 sentences | identical output; after the fix, the one planted untaught sentence is caught and the 40 still pass |
| `make-checklist.mjs nb --check` in the working tree | in step; `fr --check` differs while the working tree holds uncommitted edits to `curriculum-graph/languages/fr/constructions.json` |

**Found on the way.**

- *Clean copy against working copy.* `scripts/plan/test/accept-sha-list.test.mjs` traces through the planning notes' shim whenever the notes sit at their fixed path. The shim runs the repository `LA_COURSE_REPO` names, by default the working copy, so in a clean copy on this machine the test traced 0 files and failed. On a machine without the notes it takes its repository branch, which `trace-check.mjs` reproduces on the clean copy and which passes. Suggested change, not made (`scripts/plan/test/` is outside the kit): take the notes' branch only when the shim's repository is the one under test.
- *Tests that need the French frequency file.* Seven `plan:test` tests stop with "no frequency file for fr" instead of skipping, as `accept-sha-list` does.
- *A folder named `src`.* The first clean copy sat in `<work>/src/`; `fixtures/lang-zz/run.mjs` treats any path containing `/src/` as French app code, so `graph:test` reported 45 French modules loaded. `rerun.sh` now uses `<work>/repo/`.
- *Homographs in the example check.* `exwall.mjs` places every headword any reading of a listed spelling could name: *devant* (Unit 2 Lesson 10) is also a participle of *devoir*, so "Je dois partir." passed at Unit 4 Lesson 1, before *devoir* (4.3). `example-check.mjs` places only what the run reads (test first). Swept over all 1,115 example sentences of French Units 3 to 15, it finds no untaught word the old check passed; it flags only four names `fr/names.json` lacks (*Lille*, *Victor*, *Québec*, *Léo*), which `exwall.mjs` lists by hand. The skill's `exwall.mjs` has the same flaw.
- *Reuse needs the write-ups.* `reuse.mjs` reads the write-ups' example sentences only with `--writeups`; without it, French Unit 4 shows 37 of 84 spellings back within three units, with it 51.
- *Dry-run findings, worst first.* Norwegian Unit 1's acceptance rests on two comparison rules changed between a failing and a passing run, and an unpredicted snapshot between them shows the frequency-filled textbook order beating the plan under "no fixed lesson cost". French Unit 4: 33 of 84 spellings do not come back within three units. French Unit 4's write-up gives J 984,054 against 713,513 (1.38), the run at `4a7d4f2` 985,180 against 711,117 (1.39). Also: Norwegian guides 6 and 14 list nothing the run credits, and `guide-sweep.mjs` does not run for Norwegian; Norwegian `pack.json` says the cognates are "recorded as kind close" while the file records kind `sound`.

**Left open.**

- No outside model, engineer or native speaker has reviewed anything; no record exists, and no pack file is `reviewed`.
- Every rerun so far ran on this machine; another machine is still UNKNOWN (section 6).
- French reading texts are not on the native checklist; they are written modules of the 2024 course.
- Reuse for Norwegian cannot be checked until Unit 2 exists.
