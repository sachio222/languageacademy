# Lesson: contract

Draft 2, 2026-12-03. Jake has ruled on the rows `words-in-examples` and `every-verb-conjugated`; the page as a whole is not yet agreed.

A lesson is planned, then written, then shown to a learner. This page says what a lesson promises at each of those hand-offs, which file holds each fact, how the format may change, and how each promise is checked. It is the same for every language. One script will check every lesson of every course against it and write a proof table for each unit; that script is not built yet.

## Terms

- **Lesson.** A teaching module of a unit: new words and forms, the patterns that use them, cards that teach them and exercises that practise them. Guides, readings, practice sets and exams are other kinds and have their own contracts.
- **Plan entry.** What a lesson is planned to teach, before anything is written: its words, patterns, purpose, reason and example sentences.
- **Written lesson.** The module file a learner's app loads: cards and exercises.
- **Language pack.** Everything one language supplies to the tools: its words, forms, patterns, persons, and rules for spelling and answers (`curriculum-graph/languages/<lang>/`, `scripts/graph/<lang>/`).
- **Pair.** The language taught together with the learner's own language, written native first: `en-fr` is French for English speakers.
- **Taught.** Listed by this lesson or an earlier one, a Reference word or listed cognate, a name, or a form made by a rule that an earlier lesson taught.
- **First-pass minutes.** The time model's estimate of going through a lesson once (`scripts/content/prep/time.mjs`). The limit is 35.
- **Locked.** Jake has approved the plan entry and it no longer changes. French Units 1 and 2 and the two *partir* lessons of Unit 3 are locked: 21 lessons.

## 1. Scope

- **Users.** Planners and writers (people and drafting agents), reviewers, native-speaker readers, Jake, and learners through prototype L.
- **Use cases.** Plan a lesson; accept it; write it from its plan; check it; change it later; add a language, a pair, a script or a card attribute without breaking lessons that exist.
- **Scale.** French today: 230 planned teaching lessons in Units 1 to 26. Each further language adds a similar number.
- **Out of scope.** The live app on `main`. The 199 modules written before the current plan: they are models for writers and are not measured against this page. Guides, readings, practice sets, exams, Reference pages, cards and exercise types, each of which gets its own page.

## 2. Boundary map

| Hop | From | To | What crosses | Kept by |
|---|---|---|---|---|
| 1 | Planner | Plan entry | words, patterns, purpose, reason, examples | Course plan |
| 2 | Plan entry | Acceptance run and plan check | the order of all lessons so far | Plan tools (`scripts/plan/`) |
| 3 | Plan entry | Brief (`pnpm plan:brief`, `la-brief@1`) | what to write, what the learner knows by now | Plan tools |
| 4 | Brief | Writer or drafting agent | one file per lesson, with a hash | Drafting pipeline (`pipeline/schemas/`) |
| 5 | Writer | Module file `content/<lang>/modules/<key>.json` | cards and exercises (`la-draft@1` when an agent wrote it) | Course writers |
| 6 | Module file | `pnpm content:validate`, `pnpm graph:check` | format, answers, taught before used | Content pipeline, language graph |
| 7 | Module file | Reviewer, then native-speaker reader | a verdict (`la-review-verdict@1`), then an approval (`la-approval@1`) | Reviewers; Jake arranges native readers |
| 8 | Approved modules | Bundle (`pnpm content:bundle`), L's release checker | `dist-content/bundle.json` | Content pipeline; L build spec |
| 9 | Bundle | Prototype L | the lesson on screen | Prototype L |
| 10 | Lesson | The next lesson | "these words and forms are now known" | Language graph timeline |
| 11 | Lesson | Learner | "after this you can say…" | Nobody yet: no learner data |

## 3. What a lesson promises

Each row has a name, so rows can be added or removed without renumbering. Each row has one of three levels:

- **Blocks.** A learner would hit the failure, or a later step breaks: a word used before it is taught, a taught form never practised, a lesson too long to finish, a file the app cannot load. A script checks it exactly, and the lesson cannot move to its next status.
- **Judged.** A person decides, because no script can: whether the lesson is one thing, whether the French is natural. The reviewer's no sends the lesson back with the reason.
- **Reported.** A number or a share to watch. One miss harms nobody, and reaching 100% would cost bent sentences and re-planning, so it never stops a lesson. A falling share over several units is a reason to look.

The course is measured by what a learner can say after a given number of study hours, at a pace that is easy to keep. A row blocks only when its failure takes away from that.

### As planned

| Row | Promise | Checked by | If it fails |
|---|---|---|---|
| `size` | At most 35 first-pass minutes | script: `accept.mjs <order> <N> --lessons` | blocks; in a locked lesson, reported |
| `forms` | Every form its examples use is listed by this lesson or earlier, or made by a taught rule. The number of forms made by rule for the first time is reported | script, from the pack's forms | blocks for an irregular form that no lesson lists; a form made by a rule taught in words (agreement, the -ger and -cer spelling change) is reported |
| `verbs` | An irregular verb has the lesson to itself, with fillers that are not verbs. A set of regular verbs after their rule is allowed, and the number of verbs is reported | script counts verbs; reviewer for the exception's reason | reported, with the reason |
| `purpose` | A learner could say in a short phrase what the lesson is for, and the words serve it. Fails when a third or more of the list has no link to the purpose and is in no example | reviewer; the phrase itself is a required field | judged |
| `everyday` | Common words a visitor uses; fillers and examples are positive | reviewer; frequency band by script where the frequency file is present | judged |
| `whole-sets` | A small closed set the lesson opens is finished here, or the lesson that finishes it is named (a verb's present forms, the persons of a tense) | script, from the pack's paradigms | reported |
| `leans-on` | Every word of every example is taught by then | script: `exwall.mjs` | blocks when the word is taught later or never; a word the graph cannot read is UNKNOWN and named |
| `same-day` | At least five natural things to say with the new words, or pieces that the very next lesson uses in full | script counts; reviewer judges; native reader confirms | judged |
| `place` | It sits where it does because of what it needs before and what needs it after; the lessons it needs are named and come earlier | script checks the named lessons; reviewer judges the cause | judged |
| `once` | No word or form is listed in two lessons | script: `pnpm plan:check` (`word_twice`) | blocks |
| `reason` | The reason for its place and its fillers is recorded | script: field present | reported |
| `examples` | Example sentences are recorded and each word is checked | script | blocks |
| `words-in-examples` | Every listed word and form is in at least one of the lesson's own examples. One sentence can cover several: *Je veux un chien* covers both *veux* and *chien*. A verb's infinitive is covered by any of its forms | script | reported, as the share of listed words in an example |
| `forms-in-a-row` *(unit level, a number)* | The most new forms in any three lessons in a row is reported. It has no pass or fail | script | reported |
| `comes-back` *(unit level, a number)* | The share of the unit's new words used again within the next three units, with the words that never return. No word is forced back: common words return on their own, and a sentence bent to bring a rare word back is a worse sentence | script: `reuse.mjs` | reported |

### As written

| Row | Promise | Checked by | If it fails |
|---|---|---|---|
| `teaches-the-plan` | The lesson's cards teach exactly the plan entry's words, forms and patterns | script: compare module with plan entry | blocks |
| `card-order` | The verb, then one card for each form with its pronoun in the pack's order of persons, then the other words, then one card for each pattern | script | reported; `earlier-only` blocks the fault a learner would meet |
| `earlier-only` | Each card and exercise uses only words from earlier lessons and earlier cards | `pnpm graph:check` for lessons; the writer's walk-through for cards | blocks |
| `every-form-practised` | Every form the lesson teaches is asked for in a sentence or with its pronoun | script; `scripts/content/verb-sentences.mjs` already finds each form's sentences | blocks |
| `words-in-cards` | Every word and form the lesson teaches is in a card's example or an exercise's answer. One sentence can cover several | script | reported, as a share |
| `every-verb-conjugated` | In a lesson of several regular verbs, each verb is conjugated at least once in the exercises | script | blocks |
| `situations` | After Unit 1, every exercise has a speaker and a situation | script: field present; reviewer for sense | blocks |
| `answers` | Every natural answer is accepted, and each exercise has a hint and feedback on likely mistakes | `pnpm content:validate`; reviewer | blocks |
| `natural` | Every sentence is something a native speaker says | reviewer, then a native-speaker reader | judged; blocks at "read by a native speaker" |
| `size-written` | The written lesson is within 35 first-pass minutes | script: time model on the module | reported to the planner; no planned word is cut |
| `format` | The module file is valid and the bundle passes L's release checker | `pnpm content:validate`, `pnpm content:bundle --check` | blocks |
| `made-from` | The lesson records the contract version, the plan entry's hash, the brief's hash, who or what wrote it, and when | script | blocks |

How each rule is taught to a writer stays where it is: the `build-out-lesson` skill and `scripts/plan/templates/`. They point here for the list of promises and do not repeat it.

## 4. Contracts

### API

No network API. Commands, run from the course repository:

| Command | Input | Output | Exit |
|---|---|---|---|
| `node accept.mjs <order.json> <N> [--lessons]` | order of Units 1 to N | PASS or FAIL for Unit N; minutes for each lesson | 0, 1 |
| `pnpm plan:check` | `content/<lang>/course-plan.json` | `ok` or problems by code | 0, 1 |
| `pnpm plan:brief <unit or lesson key>` | plan, graph, recipes, templates | one brief per lesson, with a hash | 0, 1 |
| `pnpm content:validate` | `content/<lang>` | problems by code | 0, 1 |
| `pnpm graph:check` | modules and graph | words used before taught | 0, 1 |
| `pnpm content:bundle --check` | loaded course | bundle and L's checker result | 0, 1 |
| `pnpm contract:check <lang> lesson <unit number \| all>` | plan entries, examples, the language pack, this page's rows (levels in `scripts/contract/lesson.rows.json`) | one result per lesson and row; one proof table per unit under `.contract-out/<lang>/`; the list of blocking failures | 0 when no row at level blocks has FAILED, 1 otherwise, 2 for a wrong call. UNKNOWN is counted and never passes |

### Data

**Plan entry.** One record per lesson. Today its facts are in four places: the order file row (`content/<lang>/orders/unitN.json`), its generator in the vault, the write-up prose, and an examples file for some units. A second plan format, `content/<lang>/course-plan.json`, is what `plan:check` and `plan:brief` read, and it holds an earlier plan of Units 13 to 30. The contract: one record per lesson, in the course plan; order files and write-up tables are made from it.

| Field | Meaning | Required | Today |
|---|---|---|---|
| `key` | The lesson's name. Never reused; it stays when lessons are reordered | yes | `module_key` in the course plan and module files; absent from order files, which know a lesson by unit and lesson number |
| `lang`, `native` | Language taught; learner's language | yes | once per plan file |
| `type` | A lesson type from the registry (section 5) | yes | not recorded |
| `title` | Planner's title | yes | order row |
| `purpose` | The short phrase a learner could say | yes | not recorded |
| `teaches.words`, `teaches.patterns` | Graph ids | yes | spellings as one string in the order row; ids in the course plan |
| `needs` | Keys of the earlier lessons it leans on | yes | prose |
| `reason` | Why it sits here, why these fillers | yes | prose |
| `examples` | Sentences in the language taught | at least five | prose for Units 3 to 15; a text file for Units 16 to 27; none for most of Units 1 and 2 |
| `writer_notes` | Traps for the writer (*rester* is "to stay") | no | prose |
| `x` | Open slot (section 5) | no | absent |

Never stored, always computed: unit and lesson number, first-pass minutes, the words known by then, the record's hash.

**Records for writing and checking.** These exist as schemas in `pipeline/schemas/` and are reused as they are:

| Record | Holds |
|---|---|
| `la-brief@1` | What one lesson's writer is given |
| `la-draft@1` | A written lesson or "cannot satisfy", with the hash of its brief |
| `la-check-result@1` | One check on one draft: pass, fail, error (the check could not run) or skipped, with findings, the draft's hash and the check's version |
| `la-review-verdict@1` | A reviewer's findings and scores on one draft |
| `la-repair@1` | A repair round on a draft |
| `la-approval@1` | Who approved which content hash, on which checks and verdicts: the pipeline, or Jake |
| `la-pipeline-event@1` | A log in which each entry carries the hash of the one before |
| `la-prompts-lock@1` | The id, version and hash of every prompt and rubric file |

### Event

None. No queue and no messages; every hand-off is a file in git or a record above.

### State

Where the truth is kept: the plan entry for what a lesson teaches; the module file for its cards and exercises; the approval record for whether it may ship; the bundle for what L shows. A status is never typed in by hand; it is what the records show.

| From | To | Evidence | Who may do it |
|---|---|---|---|
| (none) | sketched | a title and a purpose | planner |
| sketched | planned | every required field of the plan entry | planner |
| planned | accepted | every "as planned" row PROVEN or reported; the unit passes the acceptance run; a second reviewer's drill | reviewer, never the planner |
| accepted | locked | Jake's approval | Jake |
| accepted or locked | written | a module file made from the current plan entry (`made-from` matches its hash) | writer |
| written | checked | every scripted "as written" row PROVEN | the checking script only |
| checked | reviewed | a review verdict on this content hash | a reviewer who did not write it |
| reviewed | read by a native speaker | the reader's record on this content hash | a native speaker |
| read by a native speaker | live | an approval record; the bundle that holds it passes L's checker | Jake |
| any later status | stale | the plan entry, the module or this page's version no longer matches the hash a record was made on | the checking script |

Invariants: a lesson's number is never its identity. A locked plan entry does not change; a change needs Jake to unlock it. The first lesson of a course, the warm-up, is never re-planned. A stale lesson keeps its files and loses its status until it is checked again.

### Failure

| What happens | What the system does | Who sees it |
|---|---|---|
| A plan entry changes after its lesson was written | The written lesson becomes stale; the brief's hash no longer matches | proof table for the unit |
| A lesson is removed or its words move | Every later lesson that names it in `needs`, or uses its words, fails `leans-on` or `place` | proof table |
| A drafting agent writes the same lesson twice | The second draft replaces the first at the same key; exercise ids stay the same for the same question | none needed |
| A drafting agent cannot meet the brief | It returns "cannot satisfy" with the reason; nothing is written | the planner |
| A draft is half written or invalid | `content:validate` fails; the lesson stays at its earlier status | the writer |
| A check cannot run (no frequency file, no native reader yet) | The row is UNKNOWN, never PROVEN | proof table |
| This page changes | Every result made on the old version is stale and is run again. A row that a locked lesson newly fails is treated as a fault in the row until shown otherwise | whoever changed the page |
| Two writers change one lesson | git refuses the second push; one writer per lesson key at a time | the second writer |
| The app meets a field or card type it does not know | Decided at bundle time, never on a learner's screen (section 5) | the release check |

### Observability

- **Recorded.** One check result per lesson, row and content hash; one proof table per unit, made by the script; acceptance runs in `content/<lang>/orders/` and the vault's `predictions.md`.
- **Success signal.** Every row of a unit's proof table is PROVEN, or UNKNOWN with the person who can settle it named.
- **Alert.** None today. The checking script's exit code is the only signal, and it is seen by whoever runs it.

## 5. How the format changes

Lessons will gain attributes, lose some, and be written for languages with other scripts and other grammar. These rules keep lessons that exist working when that happens.

| Rule | What it means | Today |
|---|---|---|
| **Fields are named by role** | `target` (language taught) and `native` (learner's language), never a language code | Cards and exercises use `fr`, `en`, `example_fr`, `example_en`. The validator already knows each field's role; the names are French and English |
| **A closed core and one open slot** | Known fields are checked strictly, so a typing mistake is caught. Every object may also carry `x`, an object of named extras (`"x": { "ja.reading": "たべる" }`). Readers ignore extras they do not know and pass them on untouched | Every schema refuses unknown fields, and none has an open slot. Adding one attribute means changing the validator, the bundler and L together |
| **An extra can be promoted** | A trait that has proved itself in `x` becomes a core field in the next version, and a script moves the data | no rule yet |
| **Versions** | Every record names its schema (`la-module@1`). Adding an optional field keeps the version. Renaming, removing or changing the meaning of a field is a new version, with a script that converts every file, and the old version stays readable until the last file is converted | versions are named; no rule says what forces a new one |
| **What a language is like comes from its pack** | Script, writing direction, whether words are separated by spaces, persons and other paradigm cells, reading aids (romanization, kana over kanji, vowel marks), how an answer is compared | The pack holds persons, forms and answer rules. It has no field for script, direction, word separation or reading aids, and several tools split a sentence at spaces |
| **Promises are stated over pack concepts** | "One card for each form in the pack's order of persons", never "six cards" | this page; the writer's skill says six for French and points to the pack for others |
| **Types are a registry** | Lesson types, card types and exercise types are data: each entry has its fields, its promises and the screen part of L that shows it. A language adds a type (a character card for kana or Arabic letters, with the letter's forms by position) without changing the others | item types and step lists are fixed in the validator's code |
| **An unknown type never reaches a learner** | A bundle that holds a card or exercise type the app build cannot show fails the release check | L's checker runs on every bundle; this case is not known to be covered |
| **Text is Unicode in one normal form** | NFC, in the script's own direction; direction is applied by the app from the pack, never typed into a card | the release check compares text in NFC; nothing handles direction |
| **Ids never change and are never reused** | Lesson keys, word ids, card ids and exercise ids. A learner's progress points at them. A removed card leaves its id retired; a replacement names what it replaces | exercise ids and word ids follow this; plan lessons have no key in order files |
| **A course is one pair** | Words in the learner's language (meanings, notes, cues, feedback) belong to the pair. A second pair for the same language taught reuses the sentences in that language and supplies its own words around them | lessons hold English inline; `curriculum-graph/pairs/` holds `en-fr` and `en-nb` data for the graph only |

Tests that hold these rules in place, none built yet: a fixture course in a right-to-left script and one in a script without spaces, beside the existing test pack `lang-zz`; an extra in `x` that must come out of the bundle unchanged; one frozen file of each old version that must still load.

## 6. Flow

1. A planner writes or changes plan entries for a unit.
2. `contract:check` scores the "as planned" rows; the acceptance run scores the unit.
3. A reviewer who did not plan it drills the unit; it is accepted. Jake may lock it.
4. `plan:brief` makes one brief per lesson from the plan entry and what the learner knows by then.
5. A writer or drafting agent writes the module from the brief.
6. `contract:check` scores the "as written" rows and writes check results. The lesson is checked or it goes back to the writer with the failing rows.
7. A reviewer, then a native-speaker reader, record their verdicts on that content hash.
8. Jake approves; the bundle is built and L's release checker passes it.

Synchronous, file by file. Any step can be run again on the same input with the same result.

## 7. When a model plans, writes or reviews

A model that writes a lesson decides what a learner sees, so these hold:

| Invariant | Where it is enforced |
|---|---|
| No lesson is "checked" without a recorded result from the checking script | The script computes status from the files; nothing else writes it |
| Unknown stays UNKNOWN | A row with no check, or a check that could not run, is UNKNOWN in the proof table. "Read by a native speaker" needs a person's record |
| A model's output alone cannot move a lesson forward | A drafting agent writes the module file. It does not write check results or approvals, and a result is valid only for the content hash it names, so an edited file loses it |
| The same request twice has one effect | A lesson is written at its key; a second draft from the same brief hash replaces the first |

Also: a brief is assembled from repository files only, so text inside a lesson is never read as an instruction; each run records its prompts (`la-prompts-lock@1`) and model; a planner never accepts its own unit and a writer never reviews its own lesson. Today all agents work in one checkout, so "does not write" is a rule the hash makes pointless to break, not a permission the system enforces.

## 8. Security

No secrets in any record. The frequency file stays on the machine and is never committed; tools print bands only. Pushes to GitHub go through one account over SSH. Input validation is `content:validate` and the schemas above.

## 9. Proof table

Claims about the course as it stands on 2026-12-03.

| Claim | Evidence | Checked from | Status |
|---|---|---|---|
| No planned lesson of Units 3 to 26 is over 35 first-pass minutes | `accept.mjs unit26.json 26 --lessons`: 230 teaching lessons, one over | order file | PROVEN |
| Every locked lesson is within 35 minutes | same run: Unit 2, Lesson 4 (*vouloir*) is 37 | order file | FAILED, a known exception |
| No word or form is listed twice in Units 1 to 26 | count over `unit26.json`: 2,726 spellings by the acceptance run's splitter (2,719 in teaching lessons, 7 in guides), none twice | order file | PROVEN |
| The same for the Unit 27 draft | a reviewer found *défaire* in Unit 23 and Unit 27 | reviewer's report | FAILED |
| Every word of every recorded example is taught by its lesson | `exwall.mjs`: 57 of 57 in Units 1 to 3, 82 of 82 in Unit 5 | order file and examples | PROVEN for words; UNKNOWN for forms, since the script accepts any form of a taught verb (*Je danserai* passes in the first lesson of a unit) |
| Every listed word is in an example of its own lesson | Unit 5: 46 of 108 are in none | reviewer's count | FAILED for Unit 5; UNKNOWN elsewhere |
| Locked lessons pass every "as planned" row | `pnpm contract:check fr lesson all`, 2026-12-03: no blocking failure in a locked lesson; 19 lessons of Units 1 and 2 have no recorded examples, so `leans-on` and `forms` cannot be checked there; Unit 2, Lesson 4 is 37 minutes (reported) | checker output, `.contract-out/fr/` | UNKNOWN until examples are recorded for Units 1 and 2 |
| A fresh agent planning with the skill meets every "as planned" row | one blind plan of Unit 5: 9 of 9 lessons, three with cells the reviewer could not settle | blind review | PROVEN once; UNKNOWN as a rule |
| A plan lesson has a key that survives reordering | order rows hold unit, lesson, title, spellings, patterns | order file | FAILED |
| What a lesson teaches is kept in one place | four places, and a second plan format | this page, section 4 | FAILED |
| The drafting pipeline's records work on the current plan | schemas and tests exist; not run on Units 3 to 26 | not checked | UNKNOWN |
| Any "as written" row | no lesson has been written from the current plan | none | UNKNOWN |
| L ignores or refuses a field it does not know | not checked | none | UNKNOWN |
| A native speaker has read the examples | no record | none | UNKNOWN |
| A learner can learn a lesson in one sitting | the time model only; no learner data | none | UNKNOWN |

## 10. Open items

| Item | What settles it | Who |
|---|---|---|
| `contract:check` and the per-unit proof table | build it; first run on the 21 locked lessons, and fix any row a locked lesson fails | an agent |
| A strict `forms` check that knows tenses | extend `exwall.mjs` with the pack's paradigms | an agent |
| One plan record per lesson with a key | move order rows, reasons and examples into the course plan; make order files from it | an agent |
| Role-named fields, the `x` slot, the type registry | `la-module@2` and a script that converts every module; L reads both during the change | an agent, then L |
| Script, direction, word separation and reading aids in the pack | add to the pack contract; test with two fixture courses | an agent |
| Whether the drafting pipeline runs on the current plan | one lesson through it, end to end | an agent |
| What L does with a field or type it does not know | read L's loader and checker; add the release check | an agent |
| A second pair for a language already taught | a design, when the first such course is planned | Jake decides when |
| Native-speaker reading | Jake arranges readers | Jake |
