# Dry run of the model review: French Unit 4

**This is a self-review by the team's own model (Claude, Anthropic), not an outside review.** It applies the rubric in `model-review.md` to French Unit 4 so an outside reviewer can see the depth and format expected. It cannot stand in for an outside model's review or a native speaker's.

French Unit 4 passes its acceptance run at this commit and follows the method on lesson size and on words taught before use: every word of its 40 example sentences is taught by its lesson. It falls short on reuse: 33 of the 84 spellings it teaches do not come back within the next three units. The first line of its write-up also gives numbers that this commit's run does not print.

## What was reviewed

- Commit `4a7d4f25c120b0549acf35c920e493ed9e5fd672`, exported with `git archive` into a clean folder; every command below ran there, never in a working copy.
- Order files `content/fr/orders/unit4.json` (sha256 `135854fa9769…`) and `unit7.json` (`cf2f95e33025…`, for reuse over Units 5 to 7); the write-up's Unit 4 section in `review/sources/fr-units-1-12.md` (`6fe359a9ab99…`).
- Commands: `accept.mjs fr content/fr/orders/unit4.json 4 --lessons --series 100 --why`; `audit.mjs fr content/fr/orders/unit4.json 4`; `reuse.mjs fr 7 --list --writeups review/sources/fr-units-1-12.md`; `guide-sweep.mjs fr`; `example-check.mjs fr content/fr/orders/unit4.json 4` on the 40 example sentences of `native-checklist-fr.md` rows `U4.*.s*`. The frequency file matched its pinned sha256 (`790a8fea…e7ad`).
- No web source was opened, and no outside service was used.

## The seven rules

| Rule | How it was checked | Result |
|---|---|---|
| 1. Taught before used | `example-check.mjs`, each of the 40 sentences against what Units 1 to 3 and Unit 4 up to its lesson list | Pass: 40 of 40 |
| 2. Lesson size | `accept.mjs --lessons`, first-pass minutes | Pass: Lessons 4 and 8 at 35 minutes, the other lessons 30 to 34, the guide 10 |
| 3. Verbs get their own lessons | Each lesson's spellings in the order file | Lessons 3 (*devoir*), 4 (*faire*) and 8 (*revenir*) are verb lessons. Two departures: F4, F8 |
| 4. Examples positive and natural | Read every sentence, as a model and not a native speaker | Pass: no sentence dwells on illness, sadness or tiredness; all read as everyday French to the model |
| 5. Each lesson has a cause | The write-up's "Each lesson's place and fillers" | Four causes written as "not recorded": F5 |
| 6. Readings use only taught words | `audit.mjs` section 1, against the write-up's table for Reading 4 | One unexplained word and one disagreement: F1; pattern share below 70%: F6 |
| 7. Reuse within three units | `reuse.mjs fr 7 --list` with the write-up's examples | 51 of 84 spellings come back in Units 5 to 7 in some form (61%); 33 do not: F2 |

Also checked: the run's verdict line, the hour-by-hour series and the end-of-unit counts against the write-up's first line (F3), and `guide-sweep.mjs fr` (PASS: no guide row reads "none").

## Findings

| Id | Where | Rule | Failure class | Evidence | Severity |
|---|---|---|---|---|---|
| F1 | Lesson 9, Reading 4 | 6. Readings use only taught words | Examples use untaught words | `audit.mjs`: *éditeurs* is in the reading's text, questions and glossary, and in no lesson or table of the order; the write-up's list of the reading's words does not name it. The audit also lists *paie* as not had, while the write-up and the run treat it as a form of a Reference word that the reading's table teaches; the two disagree. *carrefour* and *Germain* are glossed as names, as the write-up says. | fix |
| F2 | Lessons 1 to 8 | 7. Reuse within three units | none | `reuse.mjs`: "Unit 4 \| 84 \| 31 (37%), 51 (61%)"; not back within three units: 33 spellings, among them *monsieur*, *madame*, *gentil*, *délicieux*, six of the numbers 30 to 100, *coûter*, *cher*, *rendez-vous*, *rien*, *personne*, and 9 of the 12 verbs of Lesson 7; 11 never come back by Unit 7 (*soirée*, *carafe*, *cinquante*, *quatre-vingts*, *quatre-vingt-dix*, *coûter*, *cher*, *entrer*, *préparer*, *retour*, *nulle part*). | fix |
| F3 | Write-up, Unit 4 first line | Every number in the write-up equals the run | Stale numbers in write-ups | Write-up: "J, 984,054 against today's 713,513 (1.38 times …); against … a book order (Édito A1) 3.29 times, and in a Duolingo order 5.39 times … over the first 100 hours, 0.90". Run at this commit: "985180 vs 711117", plan ÷ today 1.39, book 3.50, Duolingo 6.00, 100 hours 0.91. The hour-by-hour figures and end-of-unit S in the same line match the run. | fix |
| F4 | Lesson 2, *coûter* | 3. Verbs get their own lessons; every spelled form is a word | A spelling read as another word | The lesson lists the infinitive *coûter* while its sentence says *Ça coûte combien ?*; the write-up: "*coûter* is listed, not *coûte*, because the run read *coûte* as the noun *coût*". The learner says *coûte*, and the run charges *coûter*. Since 2026-11-30 an order file can name a headword (`coûte [coûter]`), which would let the lesson list the form it uses. A verb in a numbers lesson is also a departure from rule 3; its reason (asking a price) is stated. | fix |
| F5 | Lessons 1, 3, 7, 8 | 5. Each lesson has a cause | Loop steps skipped | Write-up: Lesson 1, "the cause for moving it into this lesson, and *pain* out to Unit 3, is not recorded"; Lesson 3, "the cause for putting it before *faire* is not recorded"; Lesson 7, "the choice of the twelve is not recorded"; Lesson 8, "Its place last is not recorded". | fix |
| F6 | Lesson 9, Reading 4 | 6. A reading uses at least 70% of the patterns known by then | none | Write-up, rules section: "The readings written in 2024 are kept as approved stories, and their coverage is low: … Readings 3 to 5 between 36% and 57%." A stated exception. | note |
| F7 | Lesson 1, *juste* | Every spelling read as the word the lesson means | A spelling read as another word | The checklist's "read as" column: *juste* (as in *juste un café*, "just a coffee") reads as the adjective *juste*; the lesson means the adverb. | note |
| F8 | Lesson 7 | 3. Verbs get their own lessons | none | Twelve regular *-er* verbs in one lesson; the write-up gives the reason (each one is usable at once in the present, after *aller*, *vouloir* and *aimer*, and in the past). A group of regular verbs, as Norwegian Unit 1 Lesson 10 also has. | note |
| F9 | The example-word check (all French units) | 1. Taught before used | Examples use untaught words | The team's check marked a headword known when any reading of an earlier listed spelling could name it. *devant* (Unit 2 Lesson 10, the preposition) is spelled like a participle of *devoir*, so "Je dois partir." passed at Unit 4 Lesson 1, two lessons before *devoir* is taught. `review/example-check.mjs` now places only the headword the run reads; rerun on every example of Units 3 to 15 (1,115 sentences), it flags no untaught word that the old check passed. | fix (done in the kit's copy) |
| F10 | Units 5, 7, 8, 10, 11, 12 (outside Unit 4) | Names are in the graph | none | The sweep in F9 finds four names that `curriculum-graph/languages/fr/names.json` lacks: *Lille*, *Victor*, *Québec*, *Léo*. The team's check lists them by hand. | note |

## The failure classes

| Class | Result |
|---|---|
| Planned to the limits, never measured | Not found: the run measures the unit and reproduces |
| Gaming the measure | Not found in Unit 4: 12 of today's words move to Unit 5, each named in the write-up; the run holds 67 plan additions equally in both orders |
| Helping or hurting a comparison order | Not checked here beyond the run: the Édito A1 and Duolingo sources were not opened |
| A word relisted inside a phrase to pass a check | Not found: the multi-word spellings (*excusez-moi*, *nulle part*, *rendez-vous*, *quatre-vingt-dix*) are taught whole and read as such |
| A spelling read as another word | Found: F4, F7 |
| Forms charged but taught nowhere | Not found: `audit.mjs` section 2 lists 0 orphans in today's Unit 4, and 2 earlier ones (*ma*, *sa*) charged with their headword |
| A tense without its everyday forms | Not found: Lesson 6 lists the past participles a learner needs first (*vu*, *eu*, *été*, *pu*, *voulu*, *dû*) |
| Examples use untaught words | Found: F1 (reading), F9 (the check itself) |
| Unnatural or regional language | Not found by the model; for a native speaker (`native-checklist-fr.md`, rows `U4.*`) |
| Wrong facts | Not checked: the two culture notes cite service-public.gouv.fr and the euro's start date; no source was opened |
| Guides credited with nothing | Not found: `guide-sweep.mjs fr` PASS; Lesson 5's guide states its rule |
| Stale numbers in write-ups | Found: F3 |
| A claim reported without a rerun | Not found: the run reproduces |
| Loop steps skipped | Found: F5 |
| A run before its prediction | Not found for Unit 4: the drill fix records "Predicted before the run: 37.5 hours, 1.41 times today; result 37.5 hours and 1.41, a hit"; the later change to 1.38 in F3 has no prediction in the write-up |
| Words dropped | Not found: the write-up lists the 12 words moved to Unit 5, and the run's order problems equal today's (21 against 21) |
| A size measured in the wrong minutes | Not found: the write-up cites first-pass minutes from the run |
| Where the plan trails is left out | Not found: the write-up names 20 hours, 35 hours and from 47.5 hours, and the run's series agrees |
| A change to the run that favours one side | Not found for Unit 4 |

Count by class: two in A spelling read as another word (F4, F7), two in Examples use untaught words (F1, F9), one in Stale numbers in write-ups (F3), one in Loop steps skipped (F5), and four in no class (F2, F6, F8, F10). Severity: 0 blocks, 6 fix (one already made in the kit), 4 notes.

## What this dry run could not check

- Whether each sentence is natural French and each culture note true: that needs a native speaker (`native-checklist-fr.md`) and the cited sources.
- Reading 4's own text: it is a written module of the 2024 course, and the native checklist lists only the plan's sentences.
- Whether the Édito A1 and Duolingo orders match their sources.

**Verdict.** French Unit 4 follows the method's rules on size and on words taught before use, and its run reproduces at this commit; it should not be shown as finished until 33 of its words get a later use (F2) and its write-up carries this commit's numbers (F3).
