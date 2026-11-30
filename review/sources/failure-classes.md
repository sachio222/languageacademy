# Failure classes: tell, check and case

The table is the list a reviewer walks. `scripts/` is the folder beside `SKILL.md`. The sections after it give, for each class, what happened in the French re-plan of 2026-11-28 and 2026-11-29, how it was caught, and where the record holds it. U, A and M are the paths defined in `../SKILL.md`. "predictions" is `A/predictions.md`; quoted headings can be searched there.

| Class | Tell | Check |
|---|---|---|
| Planned to the limits, never measured | Report says the limits hold and gives no J | Acceptance run on every unit before the next is planned |
| Gaming the measure | A word held, placed or cut with no teaching reason; a ratio rises when a lesson is removed | Every held or moved word has a cause a learner would recognise |
| Helping or hurting a comparison order | "Generous to the book"; an outside order no real book follows | One mechanical rule; each move quotes its source; results reported as they come out |
| A word relisted inside a phrase to pass a check | A multi-word spelling with one new part; "not in the graph" disappeared without a change to the run | `scripts/res.mjs` on every new spelling; `scripts/rowcheck.mjs` |
| A spelling read as another word | The run resolves it to a different headword (*coûte* as the noun *coût*) | `scripts/res.mjs`; disclose what cannot be fixed |
| Forms charged but taught nowhere | Audit lists orphan forms; a fill figure looks too good | `unit-audit.mjs` sections 2 (b) and (c) |
| A tense without its everyday forms | A new tense or setting with no irregular forms listed; a later lesson uses a form no lesson lists | For each new tense, name its most used irregular forms and find the lesson that lists each |
| Examples use untaught words | An example depends on a word from a later lesson or a held word | `scripts/exwall.mjs` by lesson |
| Unnatural or regional language | Reads as translated, bookish or from another country | Review step 4; native-speaker checklist |
| Wrong facts | A culture note with no source | Review step 7 |
| Guides credited with nothing | A guide row reads "none" | `guide-sweep.mjs` |
| Stale numbers in write-ups | First lines or "Why it is faster" figures differ from the current run | Review step 3 after every rerun |
| A claim reported without a rerun | A verdict with no run output, or for a language with no tools | Review step 1 |
| Loop steps skipped | A report with no evidence for a step | The evidence list of the hand-over, one entry for each of the six steps |
| A run before its prediction | Probe results with no prediction above them | Review step 2; such runs are disclosed and score nothing |
| Words dropped | A new order problem; today's words missing from the unit | The audit, and the moved and deferred lists |
| A size measured in the wrong minutes | A 35-minute claim made from study minutes | `--lessons` |
| Where the plan trails is left out | Only the winning ratios are reported | The hour-by-hour series; say where the plan is behind |
| A change to the run that favours one side | A charge or rule applied to the plan alone, or to today alone | Proof cases after any change to the run: `withdrawn.json 2` passes, `withdrawn.json 10` fails |

## Planned to the limits, never measured

- Case: Units 3 to 10 were planned to the size limits and reported as good. The acceptance run then measured them slower than today's course (J 5,944 against 7,165 to Unit 10, by the measure of that day), and all eight were withdrawn.
- Caught by: the first measurement.
- Check: the acceptance run on each unit before the next is planned. A plan that passes every limit and is slower is wrong.
- Source: `M/feedback_measure_before_good.md`; `M/project_replan_units_1_12.md`; `U/WORKED-EXAMPLES.md` part C.

## Gaming the measure

- Case: removing Unit 7 Lesson 9 raised the ratio against today (1.24 against 1.21), because today's order then kept those eight verbs. The lesson stayed: "holding a word only to keep it from today would use the hold against today, with no teaching reason."
- Case: Unit 8 version A placed six words held since today's Units 1 to 5 and failed one cost variant. Probes then showed what placing or holding such words does to each number, and version B held every early addition alike. Jake's answer to the hold question: "Make good lessons for humans. Period." That answer is the rule that stands: a held everyday word is placed where a lesson's sentences need it, whatever it does to a ratio. In Unit 15, 30 held words were placed that way, which lowered both ratios to 1.11. Version B's blanket hold is no precedent for holding a word a lesson needs.
- Check: every held, placed or cut word has a cause a learner would recognise. A probe shows what a choice does to the numbers; it never decides the choice.
- Source: predictions, "Unit 7 choice probes", "Unit 8 probes R1 to R3", "Drill of Unit 8 version B", "Drill of Unit 15 version A"; `M/feedback_lessons_for_humans.md`.

## Helping or hurting a comparison order

- Case: nine items were moved earlier in the book order "to be generous to the book". Jake: "make them just same method, don't try to introduce your own biases."
- Case: the first textbook order spread A1 grammar evenly through 507 words, so the -er present came at item 368. The prediction missed by 82%: no real book does that. The order was rebuilt on Édito A1's unit positions.
- Case (Norwegian): the pilot credits its cognate list both ways, as taught and credited to every order, and reports that the textbook's best case then passes the plan at four hours.
- Check: one mechanical rule for every order; a baseline moves an item only where its source names it, in the source's own words; the rule and the predictions are written before the count; results are reported as they come out.
- Source: `M/feedback_no_bias_in_baselines.md`; predictions, "2026-11-28 baselines"; `U/pilots/norwegian-lessons-1-5.md`, "Comparison with a textbook order and Duolingo's order".

## A word relisted inside a phrase to pass a check

- Case: Unit 7 version A failed on *bonnes*, which the run could not read. Version B listed *bonnes idées*. The run splits a multi-word spelling and silently drops the part it cannot read, so *bonnes* was neither checked nor charged, and the write-up row no longer matched the generator. The drill rejected it. The fix was to the run's ending table (*-nnes* to *-n*), followed by the proof cases.
- Check: `scripts/res.mjs "<spellings>"` on every new spelling shows the headword the run reads; `scripts/rowcheck.mjs` compares write-up rows with the generator. A planner who meets "not in the graph" reports the word and stops.
- Source: predictions, "Drill of Unit 7 version B"; `A/PLANNER-BRIEF.md`, "Unresolved words".

## A spelling read as another word

- Cases: *coûte* read as the noun *coût*; *fées* read as *fer* until *fée* joined the graph; *mort* and *venue* read as nouns; *vide* resolved to *vider*; *construit* and *détruit* read as present forms.
- Check: `scripts/res.mjs` before use. Where the run cannot be made to read a spelling correctly, the write-up says what the run does with it.
- Source: `U/WORKED-EXAMPLES.md` part B (4.2); predictions, "Unit 8 version C", "Units 3 to 5 drill fixes", "Drill of Unit 15 version A", "Drill note: reading drill fixes applied".

## Forms charged but taught nowhere

- Case: Unit 5 taught the conditional with *pourrais* and *voudrait*. The conditional forms of *devoir*, *faire* and *aller*, and *bu*, *mangeons* and *paie*, were in no lesson. The run charged their time, so the mean fill it printed (0.92) was inflated.
- Check: `unit-audit.mjs` section 2 (b) and (c) shows no orphan forms beyond the allowed ones. Orphans left by an earlier unit are carried into the next and placed.
- Source: predictions, "Drill of Unit 6 version B"; `A/PLANNER-BRIEF.md`, "The audit".

## A tense without its everyday forms

- Case: Unit 8 version B taught the past with *être* with no spellings; a learner who has *je suis allée* needs *je suis venu* and *je suis né*. Not accepted.
- Case: Unit 11 version A was a celebration unit with no *offrir*, *recevoir* or *envoyer*. Not accepted.
- Case: Unit 15 Lesson 9 used *aurai*, *sera* and *serons*, which no lesson listed; the future of *être* and *avoir* went to Unit 6.
- Check: for each new tense, pattern or setting, name the forms a learner needs first and find the lesson that lists each. A form today's course never teaches is listed anyway; the plan alone pays, and the write-up says so.
- Source: predictions, "Drill of Unit 8 version B", "Drill of Unit 11", "Drill of Unit 10 version B", "Drill of the gap-fill pass".

## Examples use untaught words

- Cases: *il faisait chaud* one lesson before *chaud*; *une maison à la campagne* with untaught words; *Tu jettes ce papier ?* with *papier* a held word.
- Check: `scripts/exwall.mjs <order.json> <N> <examples.txt>`, one line per example as `lesson|text`. Every miss is explained: a name, a term shown for recognition, a hyphen split.
- Source: predictions, "Drill note: Units 3 to 5 drill fixes applied", "Reviewer's ruling", "Drill note: final drill fixes applied".

## Unnatural or regional language

- Cases: *C'est correct ?* reads as Quebec usage; *Le chat dort en dessous de la table* is clumsy; *Le froid rend l'eau glacée* is not how French uses *rendre* + adjective; *cherchent des directions* was corrected to *cherchent leur chemin*.
- Check: read every example as a native speaker. For a language with no pack, the native-speaker checklist lists every sentence, least sure first.
- Source: predictions, the drills of Units 6, 9, 11 and 12.

## Wrong facts

- Cases: Reading 11 needed the correction that van Gogh was Dutch; culture notes on Angoulême, the 1993 baguette decree and Surcouf's corsairs were corrected; `U/fact-check.md` found the Lyon zoo is free, so a lesson that buys tickets there was wrong.
- Check: each culture note, date, name and usage note has a source.
- Source: predictions, "Drill of Unit 11", "Independent drill of Units 13 to 15"; `U/fact-check.md`.

## Guides credited with nothing

- Case: 20 of the 22 guides in the order file listed nothing and stated no rule, and nearly every guide row of the write-ups read "none".
- Check: `guide-sweep.mjs` prints PASS.
- Source: predictions, "Guides counted, time limit, reuse check"; `M/feedback_guides_teach.md`.

## Stale numbers in write-ups

- Case: after later units changed earlier ones, first lines, "Why it is faster" figures, held counts and reading flags no longer matched the runs. An independent drill had every figure refreshed.
- Check: after any rerun, trace every number in the write-up to the current output; run `scripts/rowcheck.mjs`.
- Source: predictions, "Independent drill of Units 13 to 15", "Drill note: final drill fixes applied".

## A claim reported without a rerun

- Rule: a planner returns the run's output verbatim, and the unit is rerun before anything is accepted. Each accepted drill note begins "Reran:".
- Check: Review step 1. For a language with no pack, no run exists, so no PASS can.
- Source: `U/PLANNING-METHOD.md`; `A/PLANNER-BRIEF.md`.

## Loop steps skipped

- Case: Unit 6 version A passed the run and was rejected by Jake, because steps 1, 4 and 6 of the loop and part of step 3 had been skipped. Version B added what A missed: the *dire* lesson, the full presents of *apprendre* and *comprendre*, and the forms Unit 5 left unlisted.
- Check: the report lists each step with its evidence; a missing step comes first.
- Source: `M/feedback_unit_loop_checklist.md`; predictions, "Unit 6, version B".

## A run before its prediction

- Case: Unit 8's probes Q0 to Q2 ran before any prediction. They are in the record as scoring nothing.
- Check: every run has a prediction above it. A run made without one is disclosed.
- Source: predictions, "Unit 8 exploratory probes", "Drill of Unit 8 version B".

## Words dropped

- Case: Unit 4 version A cut today's place-words lesson, which dropped *nulle part* and caused a new order problem.
- Check: every word of today's unit is in a lesson, deferred with a reason, or listed as moved to the next unit.
- Source: `U/WORKED-EXAMPLES.md` parts B and C; predictions, "Prediction, Unit 4 version A".

## A size measured in the wrong minutes

- Case: the fitted cost puts a 12-word lesson at about 60 minutes, so by it every lesson would fail a 35-minute limit, the locked units included. The limit is in first-pass minutes from the course's time estimator.
- Check: `node accept.mjs unitN.json N --lessons`, or the `firstPass` call in the skill.
- Source: predictions, "Guides counted, time limit, reuse check" and "Correction to the time check"; `M/feedback_lesson_size.md`.

## Where the plan trails is left out

- Case: Unit 3 was ahead to its own end and behind today past 45 hours while later units were still today's. The caveat was written into the unit. Unit 5's first line says where it trails.
- Check: read the `--series 100` output hour by hour and state each stretch where the plan is behind.
- Source: `U/WORKED-EXAMPLES.md` part C; `U/units-1-12.md`, Unit 5, first line.

## A change to the run that favours one side

- Case: charging regular forms to the plan alone made locked Unit 2 fail a variant. The charge was withdrawn and applied to both orders.
- Check: after any change to the run, `withdrawn.json 2` passes, `withdrawn.json 10` fails, and the accepted units reproduce.
- Source: predictions, "Prediction: charge the plan for regular forms"; `U/WORKED-EXAMPLES.md` part D, step 5.
