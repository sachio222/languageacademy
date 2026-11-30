# Checking the Language Academy course plans from this repository

Language Academy plans each language course on paper, unit by unit, and accepts a unit only when a scoring run shows that its lessons let a learner say more sentences per hour of study than another order of the same words and grammar. This folder lets three kinds of reviewer check that work without the team in the room: a software engineer reruns every check from a clean copy of the repository, another AI model reviews a unit against the planning method, and a native speaker checks every sentence and every word of language data. Each brings findings back as a signed record that the repository itself checks.

At commit `4a7d4f2` a clean copy reproduces every recorded run: the 15 French runs (French Units 3 to 15 accepted, and the two control cases described below), the one Norwegian run (Unit 1 accepted), and the test language's two runs. No native speaker and no outside model has reviewed anything yet. The saved output of that rerun is `rerun-4a7d4f2.txt`.

## What the method claims

A course is a sequence of units. Each unit is a run of lessons that ends with a reading, a practice set and an exam. A lesson teaches words and grammar patterns. A guide is a short lesson that explains a rule; what it teaches counts. A reading is a story or article whose word table teaches any word no lesson taught. The first lesson of every course is a warm-up of words the learner already knows (French *bonjour*, Norwegian *takk*).

The method scores an order of lessons by how many sentences a learner could build after each lesson:

- **S**, the sentence shapes a learner can build after a lesson: S = VP × (1 + K) + F.
- **VP** counts the verbs the learner can conjugate, once for each grammar pattern with a verb slot that takes them.
- **K** counts the known words that fill the patterns' other slots (nouns after an article, adjectives after a noun).
- **F** counts the words that fill frames carrying their own verb (French *c'est* + noun, Norwegian *det er* + noun).
- **J** is the average of S over the first hours of study. A higher J means the learner can say more, sooner.

Hours come from a cost model: minutes per lesson, per new word, per new spelled form and per new pattern, plus a reading, practice set and exam every ten lessons. **First-pass minutes**, the time to go through a lesson once by the course's time estimator, are a separate number: no lesson may take more than 35 of them.

The claim, for each accepted unit: from the start of the course to the end of that unit, J for the plan is higher than J for a reference order of the same words and patterns, and stays higher under four changes to the cost model. French compares with today's written French course. A language with no written course compares with the order of a published textbook, and the run then also scores two orders it must reject, the **negative controls**: the textbook's order fed in as if it were the plan, and a randomly shuffled order (seeded, so it repeats). If either passes, the run could not tell a good order from a bad one, and the unit fails. Every unit must also keep each lesson within 35 first-pass minutes, list only words the language data holds, and open with the warm-up.

Everything one language supplies to the tools is its **language pack**: word list, forms, grammar patterns with example sentences, names, warm-up words, the textbook's and an app's orders with quotes from each source, the frequency list's checksum, and a small code module (`curriculum-graph/languages/<lang>/`, `scripts/graph/<lang>/`, `content/<lang>/`). Its record, `pack.json`, marks each file `draft` (written), `checked` (`pack-check` passes with it) or `reviewed` (a signed review record covers its current checksum).

The method in full is `sources/PLANNING-METHOD.md`. `sources/any-language-design.md` gives the contracts of the tools, the proof of each claim, and what each build step proved.

## Where each reviewer starts

| Reviewer | Start with | Then |
|---|---|---|
| Software engineer | `rerun.sh` (below) | The checks table; `sources/any-language-design.md`, section 6, for the contracts |
| Another AI model | `model-review.md`: the prompt, the rubric and what to give the model | `dry-run-nb-unit-1.md` and `dry-run-fr-unit-4.md`, two worked examples by the team's own model |
| Native speaker | `native-checklist-nb.md` (Norwegian Bokmål) or `native-checklist-fr.md` (French) | Yes, No or Fix on each line |

## Rerun everything

You need git, Node 26 or later (tested on 26.7.0), pnpm 10 (tested on 10.33.0), `shasum` and the two frequency files. The French file is not in the repository and is not public: ask the team for `fr.tsv` and check its sha256 against `curriculum-graph/languages/fr/frequency.json` (`790a8fea…e7ad`). The Norwegian file is made from a public list:

```
mkdir freq && cd freq
curl -sSLo no_50k.txt https://raw.githubusercontent.com/hermitdave/FrequencyWords/525f9b560de45753a5ea01069454e72e9aa541c6/content/2018/no/no_50k.txt
shasum -a 256 no_50k.txt     # d5808d8ec04603b765c09c06a03f0273ccf36bb35a3902287e56b7e7d872ca92
tr ' ' '\t' < no_50k.txt > nb.tsv
shasum -a 256 nb.tsv         # 8c8b1ab64cfb117847b35adb5b2f5af57b1565a6c4638e5834d745289093a045
```

Then, from a clone of the repository:

```
review/rerun.sh 4a7d4f2 --freq /path/to/freq
```

`rerun.sh` exports the commit with `git archive` into a new folder, so no file outside that commit can take part; installs the locked dependencies with `pnpm install --frozen-lockfile --ignore-scripts`; runs every check below from that folder; and prints one line per claim: **PROVEN** (the check ran and showed the claim), **FAILED** (it ran and showed the opposite) or **UNKNOWN** (it could not run, for example without a frequency file). The logs stay in the work folder it names. Exit 0 means every claim is PROVEN, 1 that one FAILED, 3 that none FAILED and one is UNKNOWN.

No dependency's install script runs. Four installed packages declare one, and `rerun.sh` lists each as a FLAG line: `@clerk/shared` (prints a telemetry notice and writes a file under the home folder), `core-js` (prints a banner), `esbuild` (`install.js` can download its binary over https when the platform package is missing) and `sharp` (checks for, or builds, its native image library). The planning tools import none of them; they use Node's own modules only.

## The checks: what each proves and what it does not

Each command runs from the repository root and reads files only. `rerun.sh` runs the first eight.

| Check | Command | Proves | Does not prove |
|---|---|---|---|
| Pack whole | `node scripts/plan/accept/pack-check.mjs fr` (and `nb`) | Every required file of the pack is there and well formed; every reference resolves; every pattern finds its own example sentences and none of its counter-examples; every warm-up word and name is in the data; the pack's code imports nothing it has not declared | That any gender, form, gloss or sentence is right |
| Inputs unchanged | `shasum -a 256 -c content/fr/orders/SHA256SUMS` | The 557 files the French runs read have the recorded checksums | That their content is right |
| Inputs listed | `node review/trace-check.mjs fr` | A traced French run reads no file inside the repository that `SHA256SUMS` leaves out | Anything about Norwegian, which has no checksum list |
| Runs reproduce | `node scripts/plan/accept/verify.mjs fr` (and `nb`) | Every recorded run gives the same verdict and the same J figures as `content/<lang>/orders/EXPECTED.txt`; for Norwegian this includes both negative controls failing | That the cost constants are right, or that a learner learns faster: no learner has been measured |
| The run can reject | `node scripts/plan/accept/accept.mjs fr content/fr/orders/withdrawn.json 2` must PASS; `… withdrawn.json 10` must FAIL | The run accepts the French Units 1 and 2 the team locked, and rejects the Units 3 to 10 it withdrew on 2026-11-28 as slower | That it rejects every bad plan |
| Guards | `pnpm plan:test`, `pnpm graph:test` | The tools behave as their tests state, including a sweep that fails if a shared tool holds any language's words | Behaviour the tests do not cover |
| Review records | `node review/check-records.mjs` | Every record names a commit the repository holds and the true checksum of each file at that commit; each record is current or stale; no pack file is marked reviewed without a current record from someone other than the team's own model | That a reviewer's findings are right |
| Checklists in step | `node review/make-checklist.mjs nb --check` (and `fr`) | The native-speaker checklist lists the current order files, write-ups and pack data | Anything about the language |
| Snapshots unchanged | `node review/sources.mjs` | The planning notes in `sources/` are the copies their checksums record | That the team's own copies have not moved on since |
| Example words taught (French) | `node review/example-check.mjs fr content/fr/orders/unit4.json 4 <examples.txt>` | Each word of each example sentence (one per line, `lesson|text`) is taught by its lesson | That the sentence is natural |
| One unit in detail | `node scripts/plan/accept/accept.mjs <lang> <order file> <N> --lessons --series 100 --why`; `audit.mjs`; `reuse.mjs` | Lesson sizes, hour-by-hour S, the reading's words and patterns, reuse over the next three units | See `model-review.md` |

## Where the evidence lives

| What | Where |
|---|---|
| The method; how French Units 3 and 4 were planned; the planning procedure | `sources/PLANNING-METHOD.md`, `sources/WORKED-EXAMPLES.md`, `sources/plan-language-course-SKILL.md` |
| Each kind of planning error found so far | `sources/failure-classes.md` |
| French unit write-ups and their prediction record | `sources/fr-units-1-12.md`, `sources/fr-units-13-15.md`, `sources/fr-predictions.md` |
| Norwegian Unit 1 write-up and its prediction record | `sources/nb-unit-1.md`, `content/nb/orders/predictions.md` |
| Order files, run lists and recorded results | `content/fr/orders/`, `content/nb/orders/` (`unitN.json`, `runs.json`, `EXPECTED.txt`) |
| Checksums of every input of the French runs | `content/fr/orders/SHA256SUMS` |
| Language packs and their status | `curriculum-graph/languages/fr/`, `curriculum-graph/languages/nb/`, each with `pack.json` |
| The acceptance tools | `scripts/plan/accept/`; how to run them, `scripts/plan/README.md` |
| The design: contracts, proof table, what each build step proved | `sources/any-language-design.md` |
| This commit's clean rerun | `rerun-4a7d4f2.txt` |
| Review records | `records/`, shape in `record-schema.json` |

The files in `sources/` are snapshots of the team's planning notes, which are not in this repository; `sources/SOURCES.json` gives each one's origin and checksum.

## What is not proven

- **No native review yet.** No native speaker has read any Norwegian or French sentence, gender, form or culture note under this kit. In `pack.json` no file of either pack is `reviewed`; five Norwegian files are still `draft` (the warm-up words, both outside orders, the A1 core list, the cognate list and the writing notes).
- **The time constants are working numbers.** The minutes per lesson, word, form and pattern come from `content/<lang>/recipes/time.json`, which marks most of them as working. French fits its costs on its written lessons; Norwegian, with no written lessons, uses the recipe constants directly. No study time has been measured on a learner.
- **No learner has been measured.** S and J count the sentence shapes a learner could build from what has been taught. They do not measure what learners can say.
- **The textbook orders are counted as A1 by judgment.** LearnNoW, the Norwegian textbook, states no CEFR level (CEFR grades learners from A1, beginner, to C2); its 12 chapters are counted as A1. The share of each app course counted as A1 is also a judgment, and the Norwegian A1 word list is the pack's own 190 words, marked draft.
- **The French frequency file is not in the repository.** A reviewer gets it from the team and checks it by its sha256. The list it was made from is not recorded.
- **The Norwegian app order comes from an undated mirror.** Duolingo's Norwegian course was read through duome.eu, a third-party site that shows no date or course version.
- **The 101 Norwegian words an English speaker should recognise by ear** (the guide in Norwegian Lesson 4) have not been played to English speakers. Most of Norwegian Unit 1's S rests on them.
- **Reuse is unchecked for Norwegian.** The reuse report needs a written course, and there is no Norwegian Unit 2 yet.
- **French readings' own text** is the 2024 written course; the native checklist lists the plan's sentences, not the readings' text.
- **One machine so far.** Every rerun to date ran on one macOS machine (arm64, Node 26.7.0, pnpm 10.33.0).

## Known differences when rerunning from a clean copy

- On a machine that holds the team's planning notes at the fixed path `scripts/plan/test/accept-sha-list.test.mjs` names, that one test runs its trace through the notes, which use the team's own working copy and not the clean copy, and it fails with "only 0 files traced". `rerun.sh` says so on the plan:test line. On a machine without the notes the test takes its other branch. `trace-check.mjs` runs that branch's check on the clean copy, and it passes (528 files traced, all listed).
- Without the French frequency file, seven tests of `pnpm plan:test` fail with "no frequency file for fr" instead of skipping (126 pass, 7 fail, 2 skipped at `4a7d4f2`). `rerun.sh` then marks the French claims UNKNOWN and says why on the plan:test line.
- A clean copy in a folder whose path contains `/src/` makes one graph test report every module as French app code, because its pattern matches `/src/` anywhere in a path. `rerun.sh` puts the copy in `repo/`.

## Sending a review back

A reviewer fills in a record in the shape of `record-schema.json`: role (native speaker, outside model or outside engineer) and qualification, with a name only if they choose to give it; the date; the full commit hash; the sha256 of each file they reviewed at that commit; each finding with where it is, the rule, the evidence and a severity; a verdict; and a signed statement. A model's findings come in the JSON shape `model-review.md` asks for and map one to one onto the record. A native speaker may instead return the filled checklist; the team copies each answered line into the record's `checklist` list by its id.

Records go in `records/<lang>/`. Once the team sets each finding's resolution, a pack file the record covers may be marked `reviewed` in `pack.json`, with the record's path and the file's sha256. `node review/check-records.mjs` then holds that mark to the file: if the file changes, the record becomes stale, the check fails until the mark goes back to `checked`, and `pack-check` reports the same. A review by the team's own model never marks a file reviewed.

## Rulings the team has made

These decide questions a reviewer would otherwise raise as findings:

- Every course opens with the warm-up, and that lesson is never re-planned.
- Every spelled form is a separate word for a beginner (French *suis*, *es*, *est* are three).
- A verb gets its own lesson by default; an exception is allowed when the write-up states its reason.
- A lesson may take at most 35 first-pass minutes; there is no limit on the number of words.
- Examples are positive, and natural for the country whose language is taught; the lead character is a native of that country.
- Norwegian teaches all three genders (*en*, *ei*, *et*), and the words an English speaker recognises count when they are recognised by ear, through the app's speaker button, not on sight.

Sources: `sources/plan-language-course-SKILL.md` and `sources/nb-unit-1.md`.
