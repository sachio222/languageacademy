# Reviewing one unit plan: a prompt and rubric for an outside model

This file lets a model from outside the team check one planned unit of a Language Academy course against the planning method, and report what it finds in a fixed shape that becomes a signed review record. The team runs the commands below, gives the model their output with the prompt, and keeps the model's answer. Nothing in this repository sends anything to a model service; whoever runs the review chooses the model and sends the prompt.

Two worked examples apply this rubric to Norwegian Unit 1 and French Unit 4: `dry-run-nb-unit-1.md` and `dry-run-fr-unit-4.md`. Both are self-reviews by the team's own model and are labelled so. They show the expected depth and format, and are not outside reviews.

## Terms the prompt uses

- **Unit, lesson, guide, reading.** A course is a sequence of units. A unit is a run of lessons that ends with a reading, a practice set and an exam. A lesson teaches words and grammar patterns. A guide is a short lesson that explains a rule; it may teach new material, and what it teaches counts. A reading is a story or article whose word table teaches the words it uses that no lesson taught.
- **Warm-up.** The first lesson of every course: words the learner already knows from common knowledge (French *bonjour*, Norwegian *takk*). It is never re-planned.
- **Spelling, headword, form.** A headword is a dictionary entry (*faire*). A form is another spelling of it (*fais*, *fait*). Every spelled form counts as a new word for a beginner, so *suis*, *es* and *est* are three words.
- **Pattern.** A grammar construction or fixed phrase (negation with *ne … pas*; *det er* + noun), with a slot that takes words of one class.
- **Order file.** One JSON file that lists every lesson of Units 1 to N with the spellings and patterns each teaches (`content/<lang>/orders/unitN.json`).
- **S, VP, K, F.** S is the number of sentence shapes a learner can build after a lesson: S = VP × (1 + K) + F. VP counts the verbs the learner can conjugate, once for each pattern with a verb slot that takes them. K counts the known words that fill the patterns' other slots. F counts the words that fill frames carrying their own verb (*c'est* + noun).
- **J.** The average of S over the first H hours of study. A higher J means the learner can say more, sooner.
- **First-pass minutes and study minutes.** First-pass minutes are the time to go through a lesson once, from the course's time estimator; the size limit is 35 of them. Study minutes add the reviews that follow, and they time S and J only. One never stands in for the other.
- **Reference order and outside orders.** The acceptance run compares the plan with another order of the same words and patterns. French compares with today's written course; a language with no written course compares with a textbook's order. Both also show two outside orders, a textbook's and an app's, each built from its source by one written rule.
- **Negative controls.** For a language with no written course, the run also scores two orders it must reject: the textbook order fed in as if it were the plan, and a seeded random order. If either passes, the run could not tell a good order from a bad one, and the unit fails.
- **Acceptance run.** `node scripts/plan/accept/accept.mjs <lang> <order file> <N>`. It prints `ACCEPTANCE Unit N: PASS` or `FAIL` and one line per check.
- **Language pack.** Everything one language supplies to the tools: word list, forms, patterns, names, warm-up words, the outside orders, and a small code module (`curriculum-graph/languages/<lang>/`, `scripts/graph/<lang>/`).

## What to give the model

Run these from the repository root at the commit under review (French Unit 4 shown; replace the language, file and unit). Each command reads files only.

```
node scripts/plan/accept/accept.mjs fr content/fr/orders/unit4.json 4 --lessons --series 100 --why
node scripts/plan/accept/audit.mjs fr content/fr/orders/unit4.json 4
node scripts/plan/accept/reuse.mjs fr 7 --list          # French only: the order three units on, for reuse
node review/example-check.mjs fr content/fr/orders/unit4.json 4 <examples.txt>   # French only
node review/make-checklist.mjs fr                      # the unit's rows give its spellings and sentences
```

For a language with no written course (Norwegian), `audit.mjs` checks every example of the order file, and `reuse.mjs` and `example-check.mjs` do not run.

Then give the model, in this order: the prompt below; `review/sources/PLANNING-METHOD.md`; `review/sources/failure-classes.md`; the unit's write-up (`review/sources/fr-units-1-12.md` or `fr-units-13-15.md`, the section for the unit, or `review/sources/nb-unit-1.md`); the order file's lessons for the unit; and the command outputs above.

## The prompt

```
You are reviewing one unit of a language course plan for a team you do not work for. Your job is to find
where the plan breaks its own method, using only the files given. Report findings; do not rewrite the plan.

The method's rules you check (quoted from PLANNING-METHOD.md unless marked):
1. Taught before used. "Words are taught where they are first used." "A lesson uses only what came before
   it and reuses what the last lessons taught." Every word of every example sentence and every reading line
   must be taught by that lesson or earlier, be free from the start (Reference pages, cognates), or be a name.
2. Lesson size. "A lesson, a reading or a practice set fits five days of light study at the smallest daily
   option, which is 35 first-pass minutes." Use the run's first-pass minutes, never study minutes.
3. Verbs get their own lessons. (Planning skill) "A verb gets its own lesson with its forms. Its fillers are
   non-verbs that its patterns take. An exception needs a clear reason, stated in the write-up."
4. Examples positive and natural. (Planning skill) "Fillers and examples are positive and natural, and use
   only words already taught." "How people talk. Dialogue uses the small words of speech and the short forms
   people say." Early examples never dwell on illness, sadness or tiredness.
5. Each lesson has a cause. "Each lesson adds the piece with the largest gain in sentences, and the frequent
   words that fill its slots." The write-up must give the cause of each lesson's place and of its fillers.
   A cause written as "not recorded" is a finding.
6. Readings use only taught words. "Every unit ends with a reading ... A reading uses at least 70% of the
   patterns known by then, and its table teaches the words it uses that are not taught yet."
7. Reuse within three units. (Planning skill) "Every new word comes back in a lesson's examples or a reading
   within the next three units."
Also check: the warm-up is only words the learner already knows, each with a reason; every number in the
write-up equals the run output given; every prediction was written before its run; the outside orders were
built by one rule from their sources, with nothing placed to help or hurt either side.

For each rule, state what you checked and against which file or output. Then walk the failure classes in
failure-classes.md one by one and say for each: found (with the finding id), not found, or cannot check
from these files.

You are not a native speaker unless you say you are. A sentence you think is unnatural is a finding with
severity "note" and the words "for a native speaker to confirm". Never mark a fact true or false without a
source given in the files; list it as not checked.

Answer in this shape, as JSON, and nothing else:
{
  "unit": "<lang> Unit <N>",
  "commit": "<the commit the outputs name>",
  "checked": [ { "rule": "<1 to 7 or other>", "how": "<what you compared>", "result": "<pass | finding ids>" } ],
  "failureClasses": [ { "class": "<name as in failure-classes.md>", "result": "found F3 | not found | cannot check" } ],
  "findings": [ { "id": "F1", "where": "Lesson 2, example 4", "rule": "<rule number and name>",
                  "class": "<failure class or none>", "evidence": "<quote the line of the file or output>",
                  "severity": "blocks | fix | note" } ],
  "cannotCheck": [ "<what the files do not let you check, and what would>" ],
  "verdict": "<one sentence: does the unit follow the method, with the worst finding named>"
}
Severity: "blocks" when the unit should not be accepted until it is fixed; "fix" when it should be fixed
but does not change the acceptance; "note" for a judgment call or something to confirm.
```

## How the answer becomes a record

Each finding maps to one entry of `findings` in a review record (`review/record-schema.json`) with `resolution: { "status": "open" }`. The reviewer role is `outside-model`, the qualification names the provider, model and version as run, `commit` is the full hash, and `files` lists the order file and write-up with their sha256 at that commit. The team then sets each finding's resolution (`fixed` with the commit, `no-change` with the reason, or `disputed`). `node review/check-records.mjs` checks the record against the repository.

## The failure classes, in short

`review/sources/failure-classes.md` gives each class with the case behind it. The tell, and the check:

| Class | Tell | Check |
|---|---|---|
| Planned to the limits, never measured | The write-up says the limits hold and gives no J | The acceptance run's output |
| Gaming the measure | A word held, placed or cut with no teaching reason | Every held or moved word has a cause a learner would recognise |
| Helping or hurting a comparison order | An outside order no real book follows | One rule per order; each move quotes its source |
| A word relisted inside a phrase to pass a check | A multi-word spelling with one new part | The headword the run reads for each spelling (checklist rows) |
| A spelling read as another word | The run reads a spelling as a different headword | The "read as" column of the checklist |
| Forms charged but taught nowhere | The audit lists orphan forms | `audit.mjs` section 2 |
| A tense without its everyday forms | A new tense with no irregular forms listed | Name the forms a learner needs; find the lesson for each |
| Examples use untaught words | An example needs a word from a later lesson | `example-check.mjs` or `audit.mjs` |
| Unnatural or regional language | Reads as translated, bookish or from another country | Native-speaker checklist |
| Wrong facts | A culture note with no source | Each note has a source |
| Guides credited with nothing | A guide lists nothing it teaches | `guide-sweep.mjs` (French); the order file's guide rows |
| Stale numbers in write-ups | The write-up's numbers differ from the run's | Compare each number with the output given |
| A claim reported without a rerun | A verdict with no run output | The output given |
| Loop steps skipped | A step of the planning loop has no evidence | The write-up and the prediction record |
| A run before its prediction | A result with no prediction above it | The prediction record |
| Words dropped | A word of today's unit is in no lesson | The audit, and the moved and deferred lists |
| A size measured in the wrong minutes | A 35-minute claim made from study minutes | `--lessons` |
| Where the plan trails is left out | Only the winning ratios are reported | The hour-by-hour series |
| A change to the run that favours one side | A rule applied to one order alone, or changed after a failing run | The proof cases; the prediction record around any change |
