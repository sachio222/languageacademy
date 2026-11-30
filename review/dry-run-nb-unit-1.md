# Dry run of the model review: Norwegian Unit 1

**This is a self-review by the team's own model (Claude, Anthropic), not an outside review.** It applies the rubric in `model-review.md` to Norwegian (Bokmål) Unit 1 so an outside reviewer can see the depth and format expected. It cannot stand in for an outside model's review or a native speaker's, and it marks no pack file reviewed.

Norwegian Unit 1 follows the method on lesson size, on words taught before use and on its warm-up, and its acceptance run reproduces: J 29,031 against 18,453 for the textbook order over the first 8.0 study hours, with both negative controls failing. The weakest point is how that result was reached. The first run failed, and two rules of the comparison changed before the second run passed. An outside reviewer should judge those two changes before the unit counts as accepted.

## What was reviewed

- Commit `4a7d4f25c120b0549acf35c920e493ed9e5fd672`, exported with `git archive` into a clean folder; every command below ran there, never in a working copy.
- Order file `content/nb/orders/unit1.json` (sha256 `74fc9590ce09…`), the write-up `review/sources/nb-unit-1.md` (`c96e2e3a8140…`), the prediction record `content/nb/orders/predictions.md` (`2e0b47cf910f…`), and the pack `curriculum-graph/languages/nb/`.
- Commands: `accept.mjs nb content/nb/orders/unit1.json 1 --lessons --why`, `audit.mjs nb content/nb/orders/unit1.json 1`, `verify.mjs nb`, `make-checklist.mjs nb`. The frequency file matched its pinned sha256 (`8c8b1ab6…a045`).
- No web source was opened, and no outside service was used.

## The seven rules

| Rule | How it was checked | Result |
|---|---|---|
| 1. Taught before used | `audit.mjs`: every example of Lessons 1 to 14 against what the order has taught by its lesson, and every line of Reading 1 against the order and its table | Pass: 116 examples, 658 words, 0 not known; 14 reading lines, 171 words, 0 not known |
| 2. Lesson size | `accept.mjs --lessons`, first-pass minutes | Pass: longest Lesson 3 at 35 minutes; guides 10 minutes |
| 3. Verbs get their own lessons | Each lesson's spellings in the order file against the write-up's stated exceptions | Pass with three stated exceptions (N6) |
| 4. Examples positive and natural | Read every example and reading line, as a model and not a native speaker | No negative example found; three points for a native speaker (N10); one contradiction in the cast (N5) |
| 5. Each lesson has a cause | The write-up's "Place:" paragraph for each lesson, and its gain table for Lessons 7 to 13 | Pass: every lesson states its place and its fillers |
| 6. Readings use only taught words | `audit.mjs` section 1; patterns shown by the graph's detectors | Pass: 0 unknown words; 16 of the 20 patterns taught by then (80%, the method asks 70%) |
| 7. Reuse within three units | The write-up's reuse table; `reuse.mjs` does not run for a language with no written course | Cannot check (N4) |

Also checked: the nine warm-up words each give a reason (Lesson 1); every number in the write-up's first paragraph and plan table equals the run's (J 29,031, 18,453, 24,703; S 79,440; first-pass and study minutes of all 14 lessons).

## Findings

| Id | Where | Rule | Failure class | Evidence | Severity |
|---|---|---|---|---|---|
| N1 | Whole unit: the comparison | Outside orders built by one rule | A change to the run that favours one side | `predictions.md`: the first run FAILED (random control passed, 5,577 against 3,461). Before the second run, two rules changed: the 101 words of the Lesson 4 guide became known from the start in every order, and the textbook order took its words from the book's chapter lists in place of a frequency fill. A snapshot between the two runs, not predicted, shows the frequency-filled textbook order "failed the sensitivity check ('no fixed lesson cost': slower)", so under that order the plan would not pass. Both changes are argued and apply to every order, and the word-list rule was written before the order was built; the order of events still calls for an outside judgment. | blocks |
| N2 | Prediction record | Two misses in a row stop the work and go to the CEO (`PLANNING-METHOD.md`) | Loop steps skipped | Run 1: textbook J predicted about 18,000, result 4,212 ("MISS, 77% low"). Run 2: predicted about 25,000, result 18,453 ("MISS, 26% low"). Each miss is explained; the record does not say the two-miss stop was taken. | fix |
| N3 | Lessons 6 and 14 (guides) | Guides teach, and it counts | Guides credited with nothing | `accept.mjs --lessons`: `1.6 guide W 0 F 0 P 0 … listed 0` and `1.14 guide … listed 0`. Lesson 6 teaches sound rules, which have no item kind; Lesson 14 gathers word-order patterns already taught. `guide-sweep.mjs` does not run for a language with no written course, so nothing enforces the rule here. | fix |
| N4 | Lessons 4 and 13 | 7. Reuse within three units | none | Write-up: "24 of the 101 guide words come back in Lessons 5 to 13 or the reading; the other 77 are due in Unit 2", and *fem*, *sju*, *åtte*, *ni* "only in Lesson 13". No Unit 2 exists, and `reuse.mjs` reads a written course, so 81 words have no checked return. | note |
| N5 | Lesson 13, example 13b | 4. Natural examples (consistency of the story) | Wrong facts | Cast: "Magnus is from Tromsø and brings his old dog Bamse"; Reading 1: "han har en hund, Bamse". Lesson 13: "Magnus har to hunder og tre katter." | note |
| N6 | Lessons 5, 8 and 10 | 3. Verbs get their own lessons | none | Lesson 5 (*ha*) lists *kommer*, *liker*, *drikker*; Lesson 8 teaches *kan* and *vil* together; Lesson 10 teaches five regular verbs. Each exception is stated with its reason in the write-up ("How the method's rules held or bent"). | note |
| N7 | Write-up, "Predictions" | Every prediction before its run | A run before its prediction | "The S counts, the minutes and the outside orders were counted before any prediction was written for them, so they have no HIT or MISS line." Disclosed; the acceptance run itself was predicted first. | note |
| N8 | `curriculum-graph/languages/nb/pack.json`, cognates entry | Records match the data | Stale numbers in write-ups | The entry says the 101 words are "recorded as kind close because the shared check has no kind sound"; `cognates.json` records them as kind `sound`, which the shared check now accepts. | fix |
| N9 | Whole unit: the item set | Outside orders built by one rule | Helping or hurting a comparison order | The plan and the textbook order end Unit 1 at the same S (79,440; VP 312, K 253, F 192), because the A1 core list the run compares on is the pack's own 190 headwords ("graded A1 by judgment", status draft). The comparison measures how soon each order opens sentences among the plan's words, which is the method's design; words the textbook teaches and the plan does not stay outside it. | note |
| N10 | Examples 2a, 3g, 13c | 4. Natural examples | Unnatural or regional language | For a native speaker to confirm: *Hei! Jeg er Ingrid.* (the write-up itself notes *Jeg heter Ingrid* is more usual); *Bergen er en by* (says little as an example); *Hun er snart ni år* (a native may prefer *Hun blir snart ni*). | note |

## The failure classes

| Class | Result |
|---|---|
| Planned to the limits, never measured | Not found: the acceptance run measures the unit and reproduces |
| Gaming the measure | Not found: no word is held; the plan has no written course to hold against |
| Helping or hurting a comparison order | Found: N9 (note); see also N1 |
| A word relisted inside a phrase to pass a check | Not found: every spelling is a single word, and none reads as another word in the checklist's "read as" column |
| A spelling read as another word | Not found for the 222 spellings of Lessons 1 to 15, the 101 of the Lesson 4 guide among them (checklist rows `U1.*.w*`) |
| Forms charged but taught nowhere | Not found: `audit.mjs` lists none |
| A tense without its everyday forms | Not found: one tense (the present) with its one form per verb |
| Examples use untaught words | Not found: `audit.mjs` 0 of 658 words |
| Unnatural or regional language | Found: N10, for a native speaker |
| Wrong facts | Found: N5 (inside the story). The 10 culture notes of the lessons were not checked: no source was opened in this dry run |
| Guides credited with nothing | Found: N3 |
| Stale numbers in write-ups | Found: N8 (the pack record); the write-up's numbers match the run |
| A claim reported without a rerun | Not found: `verify.mjs nb` reproduces |
| Loop steps skipped | Found: N2 |
| A run before its prediction | Found: N7 (disclosed), and the snapshot in N1 |
| Words dropped | Cannot check: there is no written Norwegian unit to drop words from |
| A size measured in the wrong minutes | Not found: the write-up uses the run's first-pass minutes |
| Where the plan trails is left out | Not found: the write-up reports that the textbook's best case passes the plan when the guide's words are given to every order |
| A change to the run that favours one side | Found: N1 |

Count by class: one each in A change to the run that favours one side, A run before its prediction, Loop steps skipped, Guides credited with nothing, Stale numbers in write-ups, Wrong facts, Helping or hurting a comparison order, and Unnatural or regional language; two findings (N4, N6) in no class. Severity: 1 blocks, 3 fix, 6 notes.

## What this dry run could not check

- Whether any sentence, gender, form or culture note is right: that needs a native speaker of Bokmål (`native-checklist-nb.md`).
- Whether the 101 guide words are heard as English words by English speakers who know no Norwegian: that needs a listening test.
- Whether the textbook and app orders match their sources: the LearnNoW pages and the duome.eu mirror were not opened, and the mirror shows no date.
- Reuse in Unit 2: no Unit 2 is planned.

**Verdict.** Norwegian Unit 1 follows the method's lesson rules, and its run reproduces; its acceptance rests on two comparison rules changed after a failing run (N1), which an outside reviewer should judge before the unit is treated as accepted.
