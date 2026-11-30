---
name: plan-language-course
description: Use when planning, re-planning, reviewing (drilling), accepting or presenting Language Academy course units or lessons in any language (French, Norwegian, Italian, or a language with no language pack yet); when a planner reports a unit as PASS, accepted or ready for Jake; when writing a unit write-up, a pilot plan or a status message about a course plan; or when briefing a subagent for any of that work. Keywords - acceptance run, accept.mjs, order file, sentence measure S and J, predictions.md, drill, language pack, pilot, warm-up lesson.
---

# Plan, review and present a Language Academy course

## Overview

A Language Academy course is planned whole, on paper, one unit at a time, by one method that is the same in every language. A plan is judged by what a learner meets in each lesson, and scored by one number: how many sentences the learner can say at equal study hours, against a reference order of the same words and patterns. Size limits are limits, never the goal.

**Core rule: make no claim without its evidence.** A number comes from a run or count made in this session. An example is right because someone read it and a script checked its words. A fact has a source. Whatever nobody checked is listed as not verified.

This skill gives the procedure and points to the record. It does not replace the files below; read them.

Source of truth: `/Users/jupiter/dev/agent_workspaces/language_academy/agents/skills/plan-language-course/` (in the vault's git repository). Installed copy: `~/.claude/skills/plan-language-course/`, byte-identical. Edit the vault copy only, then resync: log each copied file in `~/.claude/file-ops.log.jsonl`, run `cp -R "<vault copy>/." ~/.claude/skills/plan-language-course/`, and confirm `diff -r` of the two folders prints nothing.

## Paths and what to read

- **V** = `/Users/jupiter/dev/agent_workspaces/language_academy` (vault)
- **U** = `V/projects/product/curriculum/research/course-plan/unit-plans`
- **A** = `U/accept` (the French planner's folder: generators, shims that run the acceptance tools for French, and links to the French order files). Since stage (a) of the design the tools are `R/scripts/plan/accept/`, the French order files, guide data and run record `R/content/fr/orders/`, and the French pack data `R/curriculum-graph/languages/fr/`
- **R** = `/Users/jupiter/dev/woodshed/languageacademy-course-main` (code repository, branch `course-main`)
- **New language** (stage (b) of the design, 2026-11-29): `node R/scripts/plan/accept/new-language.mjs <lang> --native en` writes a starter pack and `R/curriculum-graph/languages/<lang>/PACK-BRIEF.md`, the file-by-file guide to filling it; `node R/scripts/plan/accept/pack-check.mjs <lang>` checks the pack and prints `ok` when it is whole. A pack whose `settings.json` sets `acceptance.reference` to `book` has no written course: `accept.mjs <lang> <order.json> <N>` then compares the plan with the pack's textbook order, takes costs from the recipe time constants and runs two negative controls that must fail. The steps in order are in `R/scripts/plan/README.md`, "Starting a new language"; the test pack `R/scripts/graph/test/fixtures/lang-zz` shows each one
- **M** = `/Users/jupiter/.claude/projects/-Users-jupiter-dev-agent-workspaces-language-academy/memory`

| File | What it holds | Read it |
|---|---|---|
| `U/PLANNING-METHOD.md` | The method, the sentence measure, the acceptance checks | Always, in full |
| `U/WORKED-EXAMPLES.md` | French Unit 3 and 4 orders, the cause of each lesson, the corrections in time order, the loop (part D) | Always |
| `A/PLANNER-BRIEF.md` | The brief every French planning agent gets: hard rules, the loop with its evidence, how output is judged | Before planning with the tools or briefing a planner |
| `A/predictions.md` | Every prediction and result, every "Drill of ..." note and "Jake's ruling". Its last entries give the current state of the runs | Before predicting and before reviewing |
| `U/units-1-12.md`, `U/units-13-on.md` | French Units 1 to 15 as written up. Units 5 to 15 are the model for a write-up | Before writing up |
| `U/pilots/norwegian-unit-1.md` | A whole Unit 1 for a language with no pack, made from the method alone: the model for Mode B. It replaces `U/pilots/norwegian-lessons-1-5.md`, the first five lessons, which Jake approved with two rulings (`references/rulings.md`, "Other languages") | Before planning a language with no pack |
| `V/notes/plans/2026-11-29-any-language-pipeline.md` | The design for running the tools on any language: language pack (section 3), hard cases (4), build stages (7), risks (8) | Before planning any language other than French |
| `R/scripts/plan/README.md`, `R/curriculum-graph/languages/fr/` | The plan tools, and the French data a pack is modelled on | When touching the plan file or a pack |
| `U/fact-check.md` | A fact-check of culture notes against web sources | Before checking facts |
| `M/MEMORY.md` and the `feedback_*.md` files it lists | Jake's standing rulings | Always; `references/rulings.md` sorts the ones that decide planning questions |

Beside this file: `references/failure-classes.md` (each failure this project hit, with its case and source), `references/templates.md` (prediction, write-up, pilot plan, drill note, status message), `references/rulings.md`, and `scripts/` (review scripts kept from the French drills).

## Terms

- **Item.** A word or a pattern the course teaches. A **spelled form** (*suis*, *es*, *est*) is a new word to a beginner and is counted wherever a lesson lists it.
- **S and J.** S is the number of sentences a learner can say after a lesson: S = VP × (1 + K) + F, defined in `U/PLANNING-METHOD.md`. J is the average of S over the first H study hours.
- **Order file.** One JSON file that lists every lesson of Units 1 to N with the spellings and patterns each teaches (`A/unit3.json`). A generator (`A/gen-unit3.mjs`) writes it.
- **Acceptance run.** `node accept.mjs <order.json> <N>` from A. It prints PASS or FAIL for Unit N.
- **Today's course.** The French course as written, the run's reference order. **Baselines** are two outside orders of the same items: a textbook's and an app's.
- **First-pass minutes** are the time to go through a lesson once; the size limit is 35 of them. **Study minutes** are first pass plus reviews, fitted on written lessons; they time S and J only. The two are different numbers and never stand in for each other.
- **Held word.** A word the plan adds that no lesson places yet; the run keeps it in the same place in both orders, the start of Unit N+1. Today's course is credited only with what its written lessons teach (since 2026-11-30), so today's order also holds there every plan addition the order does place, and every word only the order lists; the order is charged and credited for those where it lists them. The run prints both counts.
- **Language pack.** Everything one language supplies to the tools (design, section 3).
- **Drill.** The review of a planned unit, recorded in `A/predictions.md` as "ON PAR, accepted" or "NOT accepted as is".

## Which mode

| | Mode A: tools | Mode B: no pack |
|---|---|---|
| Applies when | The language has a pack and the acceptance tools | The language has no pack |
| After stage (a), 2026-11-29 | French only. Stage (a) of the design moved the tools to `R/scripts/plan/accept/` with no French in them; no other language has a pack yet | Every other language |
| Score | The acceptance run | A count of S by slot rules written out in the plan, by hand or by script |
| Words you may use in a report | PASS, FAIL, accepted | "counted by hand", "not verified". Never PASS or accepted |

Check the current state before choosing. A language is in Mode A only when `ls R/curriculum-graph/languages` shows its folder and the shared acceptance tools exist at `R/scripts/plan/accept/`, where stage (a) of the design moves them. A report of PASS for a language with no pack cannot be true.

The design names two pack pilots for after stages (a) and (b): Italian Units 1 and 2, then Japanese Unit 1. A Mode B plan can be made before then, as the Norwegian pilots were.

**The French size check on 2026-11-29.** The check changed that day from 12 spellings to 35 first-pass minutes. The last entries of `A/predictions.md` name the French lessons that are over the limit and say what was decided about them. Read those entries before treating a size FAIL in a French run as new. Report the verdict the run prints, and name the check that fails. On that date the record did not say whether a unit that fails the size check alone still counts as accepted; write "fails the size check only", and take the word "accepted" from the newest entry that settles it.

## Plan

The loop has six steps, the same six as `U/WORKED-EXAMPLES.md` part D. Follow them in order. Each leaves evidence that goes into your return.

1. **Read and gather.** Read the files in the table that apply.
   - Mode A: also read the rules, the Unit 3 to 5 sections and the withdrawn proposal for your unit in `U/units-1-12.md`, as `A/PLANNER-BRIEF.md` lists them. Gather the words and forms of today's Unit N not yet placed, the words carried in from Unit N-1, today's modules for Units N and N+1, and the unit's reading module.
   - Mode B: gather what makes this language cheap or costly per sentence (forms per verb, genders and articles, script, word order, cognates with the learner's language); warm-up candidates with a source for each; a cast whose lead is a native of the country; and two outside orders. The outside orders are a widely used beginner textbook and the best-known app's course, each with public unit contents, a URL and a retrieval date. Name a first choice you could not fetch, and mark an undated source or a mirror as unverified.
2. **Decide the lessons.** Lesson 1 of a course is the warm-up. After it, each lesson adds the piece with the largest gain in S, with the frequent words that fill its slots. Write down the cause of each lesson's place and of its fillers as you decide them. "Lesson rules" below apply. In Mode A the lessons are written as the generator `A/gen-unitN.mjs`; in Mode B, as the plan table of the pilot file `U/pilots/<language>-<lessons or unit>.md`. In the Norwegian unit a script tests the order: at each step it tries every remaining lesson, and the lesson the plan puts next is the one with the largest gain in S per study minute.
3. **Predict before any run or count.** A probe is a run: predict it too.
   - Mode A: append to `A/predictions.md` under `# Unit N, version X, written before the run (date)`: end hours, VP, K and S at the unit's end, J plan ÷ today, the 50-hour and 100-hour ratios, the verdict, and the arithmetic.
   - Mode B: write in the pilot file, under a heading that says "written before the counts" with the date: the spellings, first-pass minutes and study hours you expect for each lesson, S after each lesson, S for each outside order at equal time, and the one rule that builds both outside orders. `A/predictions.md` is the French record; no other language goes into it.
4. **Run or count.**
   - Mode A, from A (the commands print Node warning lines that mention `MODULE_TYPELESS`; leave them out of what you return):
     ```
     node gen-unitN.mjs > unitN.json
     node guide-sweep.mjs                        # must print PASS
     node unit-audit.mjs unitN.json N            # reading lacks nothing; no orphan forms
     node accept.mjs unitN.json N --series 100
     node accept.mjs unitN.json N --why
     node accept.mjs unitN.json N --lessons      # first-pass minutes of every lesson
     node reuse.mjs N --list                     # words that do not come back within three units
     ```
   - Mode B:
     - Count S after each lesson in a table (conjugable verbs, verb-slot patterns, VP, K, F, S), by the slot rules of `U/PLANNING-METHOD.md` written out for this language. Count by hand and redo the sums with a script, or count with a script that applies the written rules.
     - First-pass minutes of a lesson, from A: `node --input-type=module -e "import { build } from './base.mjs'; const { firstPass, fiveDay } = await build(); console.log(firstPass(12, 2, true), fiveDay)"`. The arguments are the spellings listed, the patterns, and whether the lesson lists two or more forms of one verb. Apart from Node warnings it prints `35 35`: the lesson's minutes and the limit. These are French recipe constants; say they are working numbers.
     - Study minutes from the fitted French costs, also as working numbers. The first line of any acceptance run prints them (`node accept.mjs withdrawn.json 2`); on 2026-11-29 they were 29.2 minutes a lesson, 2.58 a new word or form, 1.37 a pattern, and 54.5 for a reading, practice set and exam after every tenth teaching lesson. A guide costs 10 minutes plus the word cost for each word and form it teaches. A cognate guide costs 10 minutes and no more: its words are recognised, not taught, and count as known from the guide's place. Both Norwegian pilots and the French run count cognates this way.
     - Check every example word by word with a script: split each example into words and test each against the words taught up to that lesson, the guide lists and the cast names. Then read every sentence.
     - Keep both scripts in `U/pilots/scripts/` and name them in the pilot file, so a reviewer can rerun them. Create the folder if it is missing, and log the mkdir. The Norwegian pilots kept no script file, so their counts can only be redone from the rules they print.
     - Build a table of where each word comes back.
     - Count both outside orders by the rule you wrote in step 3, and report the result even where an outside order wins.
5. **Score the prediction.** Write HIT or MISS under it with the result. A prediction with any number more than 10% off is a MISS: explain it in one line from the numbers. Two predictions in a row that miss, across units too: stop; the numbers and the explanation go to Jake. A FAIL: explain it from the saved numbers before any new run, then fix the lessons as the next version (B, then C) with a new prediction. When the cause is not known, load `find-the-wrong-part-via-backward-chain` first. Still failing after two revisions: stop; the numbers and the reason go to Jake. A revision is a change with a teaching cause. If the only change that passes has none, stop and report that.
6. **Write up** with the template that fits (`references/templates.md`). Load `jake-house-writing` first and run its ship check.

**Then hand over for review.** Return the run output verbatim, the prediction with its HIT or MISS line, the evidence for each of the six steps, and every judgment call the record does not decide. A planner never accepts its own unit. A planning subagent reports to its reviewer, also when a stop above says Jake; the reviewer or the lead takes it to him.

The re-plan covers French Units 3 to 15 (Units 1 and 2 locked). Jake ruled on 2026-11-29 that everything after Unit 15 no longer counts: `U/units-13-29.md` and `content/fr/course-plan.json` Units 16 to 30 are an earlier plan, made before the acceptance run. Do not re-plan or modify them one by one; glance at them for inspiration if useful, then plan from scratch with this method. Units 16 on are owned by the partner session CourseBuilder-2 (`notes/plans/2026-11-29-french-partner-brief.md`, write-ups in `U/units-16-on.md`).

When a subagent plans, give it `A/PLANNER-BRIEF.md` and this skill by name.

### Lesson rules

`U/PLANNING-METHOD.md`, "The method", is the full list. Planners most often break these:

- **Warm-up.** Only words the learner already knows from common knowledge, each with why it qualifies and a source, plus the words left out and why. No verb, so S is 0. A fixed phrase counts as one spelling and may carry a pattern card of its own, as *s'il vous plaît* and *au revoir* do in the French warm-up. French lists 13 spellings and Norwegian 9; the limit is the 35 minutes. An existing warm-up is never re-planned. A new language's warm-up is planned on your own judgment and shown with the plan.
- **Every spelled form** a lesson teaches is listed and counted.
- **A verb gets its own lesson** with its forms. Its fillers are non-verbs that its patterns take. An exception needs a clear reason, stated in the write-up.
- **A pattern goes in the lesson whose words fill its slots.**
- **A tense arrives with its everyday forms.** A form a learner needs that today's course never teaches is listed where it belongs; the plan alone pays for it, and the write-up says so. No rare forms.
- **Fillers and examples** are positive and natural, and use only words already taught.
- **Guides teach.** Record each guide's rule, the patterns it teaches first, the patterns it gathers and any word no lesson teaches (`A/guides.fr.json`, placed with `guide()`). No guide row reads "none".
- **Size.** No lesson over 35 first-pass minutes. There is no number of words to reach. Work that does not fit becomes more lessons or more units.
- **Reuse.** Every new word comes back in a lesson's examples or a reading within the next three units.
- **Fixed items.** No word is dropped. It is placed in a lesson, sent to a later module with a reason, or moved to the next unit and listed. A word is held or placed for a teaching reason, never to move a ratio.
- **A unit ends** with a reading, a practice set and an exam. Every word the reading uses is taught before it or listed in its table.

## Review (the drill)

Accept nothing on a report. Do all of this yourself, in order, and write what you did in the drill note (`references/templates.md`).

1. **Find the run and rerun every check.** Run every command of Plan step 4 yourself, with one change: send the generator's output to a scratch file and diff it against the planner's order file, so the planner's file stays as evidence. Your numbers must equal the report's. If the run itself changed, also run `node accept.mjs withdrawn.json 2` (must PASS), `node accept.mjs withdrawn.json 10` (must FAIL) and `node repro/verify.mjs`.
2. **Check the predictions.** Each was written before its run, probes included, and each has a HIT or MISS line.
3. **Match write-up to generator.** Every lesson row shows exactly the generator's spellings and count (`scripts/rowcheck.mjs`). Every number in the write-up traces to the current run output.
4. **Read every example as a native speaker would.** Natural, right register, positive, and something people say. Fix or list each sentence that fails.
5. **Check that every example word is taught** by its lesson, with a script (`scripts/exwall.mjs`), and explain every miss.
6. **Check each lesson as a learner meets it.** A tense has its everyday forms; no lesson is empty of new words; each verb has its own lesson or a stated exception; each lesson's place and fillers have a cause.
7. **Check every fact against a source:** culture notes, dates, names, usage notes.
8. **Check the comparison orders.** Each baseline move comes from the source's own words, by one rule, with nothing placed to help or hurt either side.
9. **Walk the failure classes** listed below, with the table in `references/failure-classes.md`, and record each result.
10. **Get a second, independent reviewer.** Your drill note records your verdict first. Then a fresh agent receives the files and this skill, and none of your findings. Its findings become a fixes list. A unit is not locked or written before this review.
11. **Check fixes after they land.** Each fix gets a prediction first and a pre-fix copy of its generator. Regenerate and rerun every later unit, since each order file builds on the one before. A verifier who did not make the fixes then diffs each generator against its pre-fix copy, checks each write-up fix, and reruns steps 1, 3 and 5.

In Mode B, steps 1 and 3 become: recount S from the pilot file, rerun its two scripts, and recompute the minutes. Steps 4 and 7 also produce the native-speaker checklist, least sure first. No model's reading replaces a native speaker; say so.

Review scripts from the French drills are in the `scripts/` folder of this skill; run them from the skill's folder or give the full path. They read the French tools through A by absolute path (the shims there), so they serve Mode A. For another language, write the same check against that language's pilot file.

The run reads a spelling with `makeResolver` in `R/scripts/plan/accept/resolve.mjs`: the whole spelling as a lemma or a listed form, then the graph's form index, then token by token, with French's kept readings and fallbacks in `R/curriculum-graph/languages/fr/spelling-fallbacks.json`. `res.mjs` and `exwall.mjs` import that same function, so they read words as the run does. A homograph a lesson lists names its headword in the order file, `fait [faire]` (since 2026-11-30); the write-up row shows the spelling without the name, and `rowcheck.mjs` compares them that way. Check every spelling of a verb lesson with `res.mjs` for a form read as another word.

- `node scripts/res.mjs "bonnes, coûte"` prints the headword the run reads for each spelling, and any part of it the graph cannot read.
- `node scripts/exwall.mjs unitN.json N examples.txt` takes one example a line, written `lesson|text`, and prints every word not known by that lesson. Names come from the graph's `names.json`, plus a short list of cast and place names it lacks. A word written with a hyphen or an apostrophe that is a headword (*week-end*, *aujourd'hui*) is read whole. It reports a verb form the graph does not generate as not in the graph.
- `node scripts/rowcheck.mjs` compares every write-up row of Units 3 to 16 with the generator's spellings and count, and exits 1 on a mismatch. A count that carries the note "locked" (Unit 3 Lessons 6 and 7) is read by its number. `node --test scripts/rowcheck.test.mjs` tests that rule.

### Failure classes this project hit

Walk every one in step 9. `references/failure-classes.md` gives each class its tell, its check, and the case and source behind it.

- Planned to the limits, never measured
- Gaming the measure: a word held, placed or cut to move a ratio
- Helping or hurting a comparison order
- A word relisted inside a phrase to pass a check
- A spelling read as another word
- Forms charged but taught nowhere
- A tense without its everyday forms
- Examples that use untaught words
- Unnatural or regional language
- Wrong facts
- Guides credited with nothing
- Stale numbers in write-ups
- A claim reported without a rerun
- Loop steps skipped
- A run before its prediction
- Words dropped
- A size measured in the wrong minutes
- Where the plan trails is left out
- A change to the run that favours one side

## Present

- **Numbers on the first line**, in one sentence that names its subject. Everything after that sentence is about the lessons.
- **Say the true state.** If the review is not finished, the first line says "planned and not accepted yet", and reported numbers are given as reported, not as checked.
- **The lesson table lists every form**, with first-pass minutes or a count.
- **Say why each lesson is where it is**, and why its fillers are there.
- **Say what is verified and what is not**, each with how it was checked.
- **Show documents as Artifact pages.** Build an HTML page from the write-up (load `artifact-design` first), publish it with the Artifact tool and give Jake the link. Never open a raw `.md` for him.
- **When talking about lessons, numbers mean lessons only.** Write "Lesson 4 (Numbers)". Every other list gets bullets.
- **Plain, direct sentences.** Load `jake-house-writing` before drafting and run its ship check.
- Report exceptions and decisions already made, with their source. Give each open question a default.
- A Mode B plan can go to Jake before a second reviewer has read it, as the first Norwegian pilot did, when the message says so.
- **Outside review.** The kit is `R/review/`, front door `R/review/README.md`: `rerun.sh <commit> --freq <dir>` reruns every check from a clean export and prints PROVEN, FAILED or UNKNOWN per claim; `model-review.md` is the prompt and rubric for another model; `native-checklist-<lang>.md` (`make-checklist.mjs`) is for a native speaker; findings come back as records that `check-records.mjs` holds to `pack.json`.

Templates for the unit write-up, the pilot plan and the status message: `references/templates.md`.

## What needs Jake

| Stop and bring it to Jake | Report it, and keep working | Decide it yourself, and state the source |
|---|---|---|
| Two prediction misses in a row | Verb-lesson exceptions (Jake: "There is no rule that I need to approve these before you finish") | Unit and lesson numbers, splits, how many lessons or units, where content sits |
| A unit still failing after two revisions, with the numbers and the reason | Everyday forms the plan alone pays for, and any check that fails because of them | Settings the method decides: working costs, which limits stand, where a file lives |
| Any change to a unit or lesson he locked, to a warm-up, or to an early lesson he counts as part of the introduction | Held words, with the cause for each | Graph and pack data (levels, each noun's gender, forms): a second reviewer checks accuracy; no sign-off |
| A lead who is not a native of the country | Where the plan trails the reference | Reading type, with its one-line note |
| Resizing accepted lessons to fill the room the time limit leaves | Gaps found in today's items | Which textbook and app are the baselines (Plan step 1) |
| Pushes, and any public claim | Open content questions for a new language, each with a default: which country and variety of the language, which genders the course teaches, how cognates count, the warm-up list, first sentences, lead and setting | Anything else the method and his rulings answer |

Never bring Jake a question about the run's accounting. The two stops at the top of the table go to him as numbers and a reason, with no question about how the run counts. A planner who thinks the run is wrong, or meets a word the run cannot read, says so in the return and stops. The reviewer then adds the word to the graph or changes how the run reads it, with a prediction first and the proof cases after. Jake: "Make good lessons for humans. Period."

Rulings in force, with their sources, including the two for Norwegian (teach *en*, *ei* and *et*; cognates are words the learner recognises by ear, with the app's speaker button, and not words read on sight): `references/rulings.md`.

## Red flags: stop and go back

- You are about to write PASS, accepted or "it's good" and the run output is not in front of you.
- You ran something before writing its prediction.
- A check failed and you are changing how the word is listed, not what the lesson teaches.
- As a planner, you want to edit `accept.mjs`, its costs or its checks. As a reviewer, you are changing the run with no prediction written and no proof cases planned.
- You are placing or holding a word because of what it does to a ratio.
- You are about to tell Jake a rule is "never" or "always" when his ruling was a default.
- You are asking Jake where something goes, or what a number should be.
- Your write-up says a thing was checked and you cannot name the script, the source or the person.
