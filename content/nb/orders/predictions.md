# Norwegian predictions and results

Each prediction is written before the run it predicts. A number more than 10% off is a MISS.

## Unit 1, version A, written before the first acceptance run (2026-11-30, 05:27 UTC)

Order file: `content/nb/orders/unit1.json`, written from the approved plan (`pilots/norwegian-unit-1.md` in the planning notes). Command: `node scripts/plan/accept/accept.mjs nb content/nb/orders/unit1.json 1`. No acceptance run, probe or scoring script had been run on the Norwegian pack when this was written; `pack-check nb` and a read of every spelling through the run's spelling reader had been run.

### What the hand count of the pilot says

The pilot counted S by hand with French study costs fitted on written lessons (29.2 minutes a lesson, 2.58 a word, 1.37 a pattern, 10 for a guide whose words are recognised, not taught): S = 77,552 at the end of Unit 1, after 12.29 study hours. As taught, the LearnNoW order in its most favourable arrangement reached at most 49,715 and the Duolingo order 3,614 at about the same hours.

### Where the run must differ, and by how much

1. **Costs.** The run takes costs from the recipe time constants, which Norwegian copies from French: c0 19.8 minutes a lesson, cw 1.25 a word or form, cp 2.63 a pattern, and 25.0 minutes for a reading, practice set and exam after every tenth teaching lesson (the same recipes gave these numbers on the test pack in stage (b)).
2. **The guide's 101 words are charged as taught.** In no-course mode no word is known from the start and the run ignores the pair file, so Lesson 4 costs 10 + 101 × 1.25 = 136.25 minutes and its first pass is held to the 35-minute limit like any lesson. The plan counts the guide at 10 minutes.
3. **Slots.** The run counts every known adverb in the verb-second pattern (13 at the end, where the pilot counted 8 time and place words), and every known adjective after *det er* and *dette er* (24 at the end, where the pilot counted 16 that make sense there).

### Predicted numbers

Study minutes, lesson by lesson (c0 + 1.25 a spelling charged + 2.63 a pattern): 31.1, 40.1, 45.2, guide 136.3, 40.2, guide 10, 34.9, 42.7 (*kan* and *vil* bring their headwords *kunne* and *ville* as well as the forms), 38.8, 38.7, 37.6, 62.6 (the tenth teaching lesson carries the 25.0 unit minutes), 34.9, guide 10, reading 3.8. Total 606.7 minutes: **10.1 hours** to the end of Unit 1.

S after each lesson by the run's rules: 0, 2, 51, 279, 8,270, 8,270, 16,330, 26,818, 40,172, 55,508, 69,758, 78,188, 79,126, 79,126, 79,440.

| Measure | Prediction | Arithmetic |
|---|---|---|
| Hours to the end of Unit 1 | 10.1 | the minutes above |
| VP at the end | 312 | 8 verb-slot patterns × 39 conjugable verbs, as the pilot counts |
| K at the end | 253 | 3 noun patterns × 72 nouns + 13 adverbs + 24 adjectives |
| F at the end | 192 | 2 frames × (72 nouns + 24 adjectives) |
| S at the end | 79,440 | 312 × 254 + 192; 2.4% above the pilot's 77,552 |
| J of the plan over 10.1 h | about 23,000 | S held over each lesson's minutes, summed and divided by 606.7 |
| J of the book order | about 18,000, the least sure number here | the book order teaches the same items by frequency with LearnNoW's patterns placed early, 12 spellings to a lesson; at 19.8 minutes a lesson it needs about 740 minutes for all the items, so at 10.1 hours it has done about four fifths |
| J plan ÷ book | about 1.3 | |
| J check | pass | |
| 50 h and 100 h checks | not judged (the plan ends at 10.1 h) | |
| Sensitivity variants | all faster, least sure for "no fixed lesson cost", which removes the book's per-lesson overhead | |
| Size check | **FAIL**: Lesson 1.4, the guide, at 136 first-pass minutes; every other lesson at 35 or under (1.2 and 1.3 at 35) | |
| Order problems | pass, 0 in the plan | every pattern comes after its needs and a carrier word |
| Every listed word in the graph | pass | the read check found none unread |
| First lesson only warm-up words | pass | |
| Negative controls | both fail, so the check passes: the book order fed in as the plan ties the book (J equal), and a seeded random order falls well below it | |
| Verdict | **FAIL**, on the size check alone | the guide is charged as 101 taught words |

### Result (run at 05:31 UTC; output saved with the run in `EXPECTED.txt` once recorded)

`ACCEPTANCE Unit 1: FAIL`, on two checks: the size check (Lesson 1.4, the guide, 136 first-pass minutes) and the negative controls (a seeded random order beats the book order: J 5,577 against 3,461).

| Measure | Predicted | Run | Score |
|---|---|---|---|
| Hours to the end of Unit 1 | 10.1 | 10.1 | HIT |
| VP, K, F, S at the end | 312, 253, 192, 79,440 | 312, 253, 192, 79,440 | HIT |
| S by lesson | 0, 2, 51, 279, 8,270 ... 79,440 | 51 at 2.5 h, 8,270 at 5 h, 40,172 at 7.5 h, 79,126 at 10 h | HIT |
| J of the plan | about 23,000 | 22,991 | HIT |
| J of the book order | about 18,000 | 4,212 | MISS, 77% low |
| J plan ÷ book | about 1.3 | 5.46 | MISS |
| Sensitivity variants | all faster | all faster | HIT |
| Size check | FAIL, guide 1.4 at 136 min | FAIL, 1.4 guide 136 min | HIT |
| Order problems | pass, 0 in the plan | pass, 0 against 1 | HIT |
| Words in the graph, warm-up | pass, pass | pass, pass | HIT |
| Negative controls | both fail | the book order as the plan fails (3,394 against 3,394); the random order passes (5,577 against 3,461), so the check fails | MISS |
| Verdict | FAIL on the size check alone | FAIL on the size check and the controls | MISS |

The plan's own numbers came out as predicted. The two misses are one fault: the book order is far weaker than predicted, weak enough that a random order beats it. At 10.1 hours the book order has taught 119 of the 190 words, and S is 20,678 with VP 200 and K 102, against 79,440 for the plan; at 5 hours its S is 540. The plan's lead does not come from its order alone: the guide buys 101 words for 136 minutes, 1.35 minutes a word, where the book pays 19.8 minutes for every 12 spellings, about 2.9 minutes a word.

### Next link, predicted before it is checked (2026-11-30, 05:40 UTC)

Why is the book order below a random order? The book order sorts the A1 words by frequency, and every word here is A1. In a subtitle list the most frequent words are pronouns, prepositions, articles, conjunctions, question words, numbers and greetings, and those 42 words fill no slot except through the patterns of later lessons (13 adverbs fill only the verb-second slot). A random order mixes verbs and nouns in from the start. Check: list the book order as the run builds it (`controlOrders`, read only, no scoring) and count word classes in its first 48 words. Prediction: at least 30 of the first 48 are words of class F, I or D (not noun, verb or adjective); at most 6 are verbs; at most 8 are nouns.

Result: 38 of the first 48 are such words, 6 are verbs (*ha*, *være*, *se*, *ville*, *gå*, *kunne*), 2 are nouns (*dag*, *vær*) and 2 adjectives. HIT. The book order's first five lessons (about 3 hours) teach *jeg, det, du, ikke, en, og, i, vi, på, å, til, han* and the like, and two of its lessons hold only patterns, so its S is 54 at 2.5 hours and 540 at 5 hours. A random order spreads nouns and verbs from the start and does better.

What the chain shows: the run's rule for the book order (A1 words by frequency, the source's grammar points at their chapters) assumes an item set that holds a whole A1 inventory (design section 4.8: "the pack's core lists through the level the plan aims at plus every item the order files list"). Here the item set is only what Unit 1 lists, because `nb-A1.json` holds only Unit 1's items, so the 42 function words and 13 adverbs make up a quarter of it and all come first. The part to fix is that core list, which is data: a sourced Norwegian A1 inventory would give the book order the frequent nouns and verbs a textbook teaches early. No such list was found, so it is not fixed here, and no other run was made to see what a larger list would do. Until then the Norwegian run cannot accept a unit: its book order is weaker than chance on this item set, and the random control says so.

### Record and reruns (2026-11-30)

- `verify.mjs nb --record`, then `verify.mjs nb`: `REPRODUCED: all 1 runs match EXPECTED.txt`.
- The same pack copied onto a clean `git archive` of course-main at `68fef6f` (no other uncommitted change): `pack-check nb` ok, `verify nb` REPRODUCED, `verify fr` REPRODUCED (15 runs), `verify zz` REPRODUCED (2 runs), `plan:test` 118 pass, `graph:test` 697 pass, 13 todo, 0 fail. So the Norwegian result needs no change to shared code and moves no French or test-pack run.
- `audit.mjs nb` does not run: it reads a written course plan (`content/nb/course-plan.json`) and stops with an uncaught error. Reading 1 was checked instead by reading every line of it, and every example of Lessons 1 to 14, through the run's spelling reader: no word is outside the graph, and none is untaught by its lesson.

## Unit 1, version A, second run: the book order from the book's own word lists (written 2026-11-30, 07:10 UTC, before the run)

The plan is unchanged (`unit1.json`). Three things changed since the first run, and this run is the first to see them together:

1. The no-course run now counts the 101 words of the pair file (`curriculum-graph/pairs/en-nb/cognates.json`) as known from the start in every compared order, as the French run counts its cognates. The guide in Lesson 4 is charged its 10 reading minutes, and no order pays to teach those words.
2. Norwegian ids keep æ, ø and å (`nb:lex:skål` beside `nb:lex:skal`). No number depends on an id's spelling.
3. The book order takes its words from the book.

### The rule for an outside order's words, written before the order was built

The source is the vocabulary list of each LearnNoW chapter, `https://www.ntnu.edu/learnnow/<chapter>/vocabulary`, chapters 1 to 12, read on 2026-11-30 at 06:56 UTC. Each row gives the word, its transcription, its inflection, its English, the text where it is first used (01A to 12D) and a word class (n, v, a, d, p). The app order uses the same rule on duome.eu's word list by skill (`https://duome.eu/vocabulary/en/nb/skills`, read 2026-11-30 at 06:57 UTC), skills 1 to 62, the share the app baseline already counts as A1.

- **Which headword a row names.** The row's word, read whole the way the run reads a spelling (`resolve.mjs`, `word`): a lemma or a form of one. A verb printed as a form with its infinitive in brackets, *er (å være)*, names the infinitive. A bracketed note, *å (infinitive marker)*, is dropped. Where the row gives a word class, a headword of that class is chosen over a homograph. A proper name, and a row that reads to no headword (a phrase such as *hyggelig å hilse på deg!*, or a word the pack does not hold), names none.
- **Where a word goes.** At the first chapter whose list names it. Inside a chapter, by the text where the book first uses it (01A before 01B), then in the list's own order. On duome.eu, by skill, then in the list's order.
- **Words no list names** follow the last listed chapter in the level-by-level order (frequency inside a level), as every word did before.
- **Patterns.** Each pattern the book's grammar list names keeps its chapter, as before, and now goes after that chapter's words: the place the share rule gave it (chapter *i* of 12 at share *i*/12 of the level's words) is the end of chapter *i*. Every other pattern keeps its level-by-level place among the words.
- Each word's place is a move in `baselines/book.json` (and `app.json`) with the row quoted as printed and the chapter and text named.

Nothing in this rule looks at the plan, at S or at J. It was written, and the moves built, before any run on them.

### What the moves hold

LearnNoW's lists name 158 of the pack's 190 headwords. Of the 89 words the plan teaches (the 190 less the 101 the pair file makes known), they name 84: 10 in chapter 1 (*du, hei, hva, jeg, på, å, være, norsk, fra, hvor*), 33 in chapter 2 (among them *bo, ha, snakke, han, hun, vi, en, ei, et, ikke, ja, nei, takk, gutt, jente*), 19 in chapter 3 (*jobbe, spise, kunne, ville, måtte, venn, bil, hus*, the numbers to six), 9 in chapter 4, 7 in chapter 5, and 6 in chapters 6 to 9. The five it does not name are warm-up words: *fjord, skål, ski, troll, viking*. duome.eu's first 62 skills name 83 of the 89, spread over 34 skills.

### Predicted numbers

The plan's costs and S series are those of the first run, less the guide's 126.25 minutes. Its words in the guide are now known in every order before Lesson 1, which raises S by a few hundred before the present tense and changes nothing from Lesson 5 on (S after Lesson 5 already counted them).

| Measure | Prediction | Arithmetic |
|---|---|---|
| Hours to the end of Unit 1 | 8.0 | 606.7 − 126.25 = 480.4 minutes |
| S at the end, VP, K, F | 79,440; 312, 253, 192 | the same items known at the end |
| J of the plan over 8.0 h | about 29,000 | S after Lessons 5 to 15 held over each lesson's minutes: 8,270 × 44.9 + 16,330 × 42.7 + 26,818 × 38.8 + 40,172 × 38.7 + 55,508 × 37.6 + 69,758 × 62.6 + 78,188 × 34.9 + 79,126 × 13.8 = 13.94 million, divided by 480.4 |
| J of the book order | about 25,000, range 20,000 to 30,000, the least sure number here | 89 words, 35 spelled forms and 20 patterns in lessons of 12 spellings and 2 patterns: about 12 lessons, 12 × 19.8 + 124 × 1.25 + 20 × 2.63 + 25.0 = 471 minutes, so the book order also teaches every item in about 7.9 hours. The present tense comes at the end of chapter 2, after 43 words, about 3.0 hours in; then the 29 verbs the pair file makes known can head a sentence, and S is about 165 × 67 = 11,000 (five verb-slot patterns × 33 verbs, times 56 nouns and 10 adverbs plus one), against 8,270 for the plan at 2.8 hours. The infinitive frames come at the end of chapter 3, about 4.8 hours in, against 4.2 for the plan |
| J plan ÷ book | about 1.15, range 0.95 to 1.45 | |
| J check against the book | pass, the least sure verdict here | the ratio's range reaches below 1 |
| 50 h, 100 h | not judged | the plan ends at 8.0 h |
| Sensitivity variants | all faster, least sure for "no fixed lesson cost" | |
| Size check | pass: the guide at 10 minutes; Lessons 1.2 and 1.3 at 35 | |
| Order problems, words in the graph, warm-up | pass, pass, pass | |
| Book order as the plan | fails, J equal to the book's | the same order scored twice |
| Random order, seed 1 | fails, J about half the book's | a random order puts the present tense at a random place among 109 items, on average after half of them, about 4 hours in, and mixes in the 13 adverbs and the numbers before the verbs |
| Negative controls check | pass | both fail |
| App order (printed only) | J below the book's | duome.eu spreads the same words over 34 skills, so the app reaches the infinitive frames later |
| Verdict | **PASS**, least sure on the J check against the book | |

If the random control passes again, the cause is found by backward chain before anything is changed.

### Result (run at 07:11 UTC; recorded in `EXPECTED.txt`)

```
ACCEPTANCE Unit 1: PASS   (unit1.json; reference: book order, no written course; cf = 1.25; c0 19.8, cw 1.25, cp 2.63, 25.0 min every 10)
  pass  J over the first 8.0 h (to the end of Unit 1) beats the book order: 29031 vs 18453
  pass  every sensitivity variant faster than the book order: as fitted: faster; no fixed lesson cost: faster; no reading, practice, exam time: faster; forms free (cf = 0): faster
  pass  no lesson over 35 first-pass minutes: none (longest 1.3, 35 min)
  pass  order problems not above the book order: 0 vs 2
  pass  every listed word in the graph: 0 not found
  pass  the first lesson teaches only warm-up words: yes
  pass  negative controls fail: book order as the plan FAIL (J 18236 vs 18236); random order, seed 1 FAIL (J 13408 vs 15839)
  plan 29031, book 18453 (1.57), duolingo 24703 (1.18), level 17228 (1.69)
  S by study hours 2.5 / 5 / 7.5 / 10: plan 279 / 40172 / 78188 / 79440; book 36 / 13001 / 73812 / 79440
item set: 89 words, 20 patterns, 35 spelled forms; words known from the start: 101
```

| Measure | Predicted | Run | Score |
|---|---|---|---|
| Hours to the end of Unit 1 | 8.0 | 8.0 | HIT |
| S, VP, K, F at the end | 79,440; 312, 253, 192 | the same | HIT |
| J of the plan | about 29,000 | 29,031 | HIT |
| J of the book order | about 25,000 (20,000 to 30,000) | 18,453 | MISS, 26% low |
| J plan ÷ book | about 1.15 (0.95 to 1.45) | 1.57 | MISS |
| J check, sensitivity variants | pass, all faster | pass, all faster | HIT |
| Size check | pass, guide 10 min | pass, guide 10 min, longest lesson 1.3 at 35 | HIT |
| Order problems, words in the graph, warm-up | pass | pass (0 against 2), pass, pass | HIT |
| Book order as the plan | fails, J equal | fails, 18,236 against 18,236 | HIT |
| Random order, seed 1 | fails, J about half the book's | fails, 13,408 against 15,839 (0.85) | HIT on the verdict, MISS on the number |
| App order | J below the book's | 24,703, above the book's 18,453 | MISS |
| Verdict | PASS | PASS | HIT |

The three misses have one cause. The book order as the run builds it (`controlOrders`, listed lesson by lesson) reaches the present tense in its fifth lesson, at 2.96 hours, as predicted. Its infinitive frames come in its ninth and tenth lessons, at 5.25 and 6.08 hours, not at 4.8: chapter 3 lists 19 of the taught words, and with their 11 spelled forms (*jobber*, *biler*, *bilen*, *huset* and others, which the book order charges with their nouns and verbs) they fill two lessons of 12 spellings before the chapter's grammar comes, and the tenth lesson holds two patterns and no word because a lesson takes at most two. So the book's S is 13,001 at 5 hours against 40,172 for the plan, which has *kan* and *vil* in Lesson 8 at 4.2 hours. The app baseline moves the present tense to skill 3 and moves none of the infinitive frames, so its frames keep their evenly spread level-by-level places, which come before the end of the book's chapter 3; the prediction assumed the opposite without listing the app order.

The random control fails by a smaller margin than predicted (0.85 of the book's J, not 0.5) because seed 1 puts the present tense in its third lesson, at 1.86 hours, and *vil* + infinitive in its second.

### What the first run's random control was telling (2026-11-30, 07:20 UTC)

The first run's backward chain blamed the core list. The record now says otherwise. Between the two runs, a snapshot of every run was taken after the pair file's cognates became known words and before the book took its words from its lists (scratchpad `nbfollow/after12/`, not predicted on its own). In it, with the old frequency fill, the book order's J was already 26,215 and the random control already failed (13,408 against 24,419). So the random order passed in the first run because the 101 cognates were charged as taught words: the frequency fill put them late in the book order, after the function words, and a random order spread them through. Once every order knows them from the start, the frequency fill is no longer weaker than chance. That snapshot also failed the sensitivity check ("no fixed lesson cost": slower), so the frequency-filled book was a stronger reference than the book's own lists are; the book's lists are what the book teaches, which is the reason to use them.

### Record and reruns (2026-11-30)

- `verify.mjs nb --record`, then `verify.mjs nb`: REPRODUCED.

## Unit 2, version A: predictions written before any run (2026-11-30, 10:15 UTC)

Unit 2 is the blind test. The comparison rules were frozen at 09:44 UTC, before any Unit 2 lesson was planned (`FREEZE.md`, commit `8f6c707`, 21 files). Order file: `content/nb/orders/unit2.json` (Units 1 and 2; Unit 1 is `unit1.json` unchanged), written by `pilots/norwegian-scripts/unit2_order.py` from the plan `pilots/norwegian-unit-2.md` in the planning notes. The scored command is `node content/nb/orders/run-unit2.mjs`, which checks the freeze and then runs `accept.mjs nb content/nb/orders/unit2.json 2`.

Run before this was written: `pack-check nb` after the Unit 2 words and patterns were added (ok), and a read of every Unit 2 spelling through the run's spelling reader (all 147 read whole, no homograph split). No acceptance run, audit, `controlOrders` or other part of the scoring code has run on Unit 2.

### How the numbers below were counted

A hand count written from the rules as `PLANNING-METHOD.md`, `book.json`'s description and the comments of `score.mjs` state them (scratchpad `nbu2/sim.py`, `variants.py`, `control.py`); it calls none of the run's code. Checked first against the recorded Unit 1 run, on Unit 1's items alone: plan J 29,029 (recorded 29,031), book 18,444 (18,453), app 24,692 (24,703), S at 2.5, 5 and 7.5 hours 36, 13,001 and 73,812 for the book (as recorded), controls 18,234 against 18,234 and 13,407 against 15,836 (recorded 18,236, 18,236, 13,408, 15,839).

Costs as recorded: c0 19.8 a lesson, cw 1.25 a word or form, cp 2.63 a pattern, 25.0 minutes after every tenth teaching lesson, 10 for a guide. Unit 2's ninth teaching lesson (2.10) is the twentieth of the course and carries the 25.0.

### What the frozen book order does with Unit 2's items

The book file places a word only where LearnNoW's chapter lists named a headword the pack held on 2026-11-30, so all 98 Unit 2 words follow the 84 listed Unit 1 words, by subtitle frequency. Its moves name only Unit 1 patterns, so the 11 Unit 2 patterns keep their places in the even spread of all 31 A1 patterns over 187 words, in id order: `chunk.bli-med` and `chunk.fordi` land early (about 4.6 hours, with *med* and *fordi* pulled in as their words), `frame.ha-lyst-til` at 8.7 h, `frame.pleie-a-infinitive` at 10.0 h, `frame.skal-infinitive` at 10.6 h, `noun.definite-plural` at 11.2 h, `noun.possessive` at 12.3 h and `pronoun.object` at 12.9 h. LearnNoW itself lists many Unit 2 words in chapters 1 to 3 (*hete*, *deg*, *oss*, *reise*, *ta*, *kjøre*, *vente*, *skal*, *meg*, *min*, *din*, *gjøre*, *bli*, *familie*, *mandag*) and names "Auxiliary verbs" and "Nouns: inflection" in chapter 3. So the frozen book order teaches Unit 2's material later than LearnNoW does, which favours the plan. The freeze holds it as it is for this run; its size is measured afterwards, as a separate probe, predicted first.

### Predicted numbers

| Measure | Prediction | Arithmetic |
|---|---|---|
| Hours to the end of Unit 2 | 16.5 (Unit 1 8.0) | 480.4 minutes for Unit 1, then 2.1 to 2.15 and the reading: 32.6, 34.9, guide 10.0, 39.9, 34.9, 32.3, 37.3, 34.8, 33.8, 57.3 (with the 25.0), 32.4, 34.8, 27.3, 27.4, 35.1, reading table 5.0: 990.3 minutes |
| VP, K, F, S at the end of Unit 2 | 636, 591, 278, 376,790 | VP: 12 verb-slot patterns (8 of Unit 1, *pleier å*, *har lyst til å*, *skal*, the object pronoun) × 53 verbs = 636; K: 5 noun patterns × 107 nouns + 24 adverbs + 32 adjectives = 591; F: 2 frames × (107 + 32) = 278; S = 636 × 592 + 278 |
| S after each Unit 2 lesson | 104,194; 133,794; 133,794; 162,994; 193,683; 215,531; 240,572; 264,425; 288,442; 309,242; 330,256; 349,470; 357,066; 364,062; 372,972; 376,790 | `sim.py` |
| J of the plan over 16.5 h | 137,500 | S held over each lesson's minutes from hour 0 |
| J of the book order | 107,600 | the frozen book order as above: 28 lessons, ends at 16.64 h |
| J plan ÷ book | 1.28 | |
| J of the app order, the level order | 117,600 (1.17), 122,500 (1.12) | printed only |
| S at 10 and 20 hours (`--series 100`) | plan 162,994 and 376,790; book 98,586 and 376,790 | |
| J check against the book | pass | |
| 50 h and 100 h | not judged: the plan ends at 16.5 h | |
| Sensitivity variants | all faster: as fitted 1.28; no reading, practice or exam time 1.25; forms free 1.35; no fixed lesson cost 1.04, the least sure, since its costs come from a fit through the origin of the recipe grid that the count assumed is exactly linear | |
| Size check | pass; longest Unit 2 lesson 2.4 at 33 first-pass minutes, longest overall 1.3 at 35 | first pass of 2.1 to 2.15: 26, 29, guide, 33, 28, 28, 30, 30, 27, 28, 27, 30, 25, 23, 28 |
| Order problems | plan 0; book 2 or more | every Unit 2 pattern comes after its needs |
| Every listed word in the graph; first lesson only warm-up words | pass, pass | |
| Book order as the plan | fails: 103,435 against 103,435 over 16.25 h | the same order scored twice |
| Random order, seed 1 | fails: 76,200 against 84,400 over 15.0 h (0.90) | `control.py`, which writes out the seeded shuffle |
| Negative controls check | pass | both fail |
| Verdict | **PASS** | the check most at risk is the "no fixed lesson cost" variant |
| Audit, reading | 22 lines, about 270 words, 0 not known; patterns shown 28 of 31 listed by then, the three not shown being the paradigms `verb.present`, `adj.neuter-t` and `adj.plural-e`, which have no detector | `unit2_check.py` finds 0 untaught words in 348 lines |
| Audit, examples of Units 1 and 2 | 312 lines, about 1,900 words, 0 not known | |
| `verify nb` after recording | REPRODUCED, 2 runs: Unit 1 unchanged by the new words | Unit 1's item set and spellings do not include any new word |

### Fix before the scored run, and the predictions it moves (2026-11-30, 10:24 UTC)

`pack-check nb` printed ok. The audit (`audit.mjs nb content/nb/orders/unit2.json 2`, output kept in scratchpad `nbu2/out-audit.txt`) found four spellings no lesson lists: *familien* (2.7, 2.10 and the reading), *stjerner* and *stjernene* (2.12) and *Vaflene* (the reading). Each is a noun whose stem changes before its ending (*familie*, *stjerne*, *vaffel*), so a learner meets a new spelling; the audit counts as known only a lemma with a listed ending added, and the hand check had been looser. The method asks that every form a learner meets is taught, so each is now listed where it is first used: *familien* in 2.7, *vaflene* in 2.8 (with the example *Hvor er vaflene? Bamse!*), *stjerner* and *stjernene* in 2.12. The audit then found 0 words not known in 313 lesson lines and 22 reading lines. No pattern, word or lesson moved.

The four forms add 5.0 study minutes and change no S. Recounted by the same scripts, these predictions replace the table's:

| Measure | Prediction after the fix |
|---|---|
| Hours to the end of Unit 2 | 16.6 (995.3 minutes) |
| J of the plan; of the book order; plan ÷ book | 138,200; 108,500; 1.27 |
| J of the app order | 117,800 (1.17) |
| Sensitivity variants | as fitted 1.27; no reading, practice or exam time 1.24; forms free 1.36; no fixed lesson cost 1.03, still the least sure |
| First pass of Lessons 2.7, 2.8 and 2.12 | 33, 30 and 33; the longest Unit 2 lessons are now 2.4, 2.7 and 2.12, at 33 |
| Book order as the plan | fails, 104,076 against 104,076 over 16.3 h |
| Random order, seed 1 | fails, 72,100 against 90,400 over 15.4 h (0.80) |
| S at the end, VP, K, F; verdict | unchanged: 376,790, 636, 591, 278; **PASS** |

### Result (run once at 10:12 UTC through `run-unit2.mjs`, which printed `freeze ok: 21 files match FREEZE.md`; recorded in `EXPECTED.txt`)

```
ACCEPTANCE Unit 2: PASS   (unit2.json; reference: book order, no written course; cf = 1.25; c0 19.8, cw 1.25, cp 2.63, 25.0 min every 10)
  pass  J over the first 16.6 h (to the end of Unit 2) beats the book order: 138214 vs 108513
  pass  J over the first 50 h (judged once the plan reaches 50 h): not yet: plan ends at 16.6 h
  pass  J over the first 100 h (judged once the plan reaches 100 h): not yet: plan ends at 16.6 h
  pass  every sensitivity variant faster than the book order: as fitted: faster; no fixed lesson cost: faster; no reading, practice, exam time: faster; forms free (cf = 0): faster
  pass  no lesson over 35 first-pass minutes: none (longest 1.3, 35 min)
  pass  order problems not above the book order: 0 vs 5
  pass  every listed word in the graph: 0 not found
  pass  the first lesson teaches only warm-up words: yes
  pass  negative controls fail: book order as the plan FAIL (J 104092 vs 104092); random order, seed 1 FAIL (J 72064 vs 90419)
end of Unit 2: plan 16.6 h, 21 patterns, S 376790, 187 words, VP 636, K 591, F 278 | book at the same hours: 21 patterns, S 367244, 184 words, VP 636, K 576, F 272
  plan     138214   book 108513 (1.27)   duolingo 117859 (1.17)   level 122136 (1.13)
S by study hours 10 / 20: plan 162994 / 376790; book 98586 / 376790
item set: 187 words, 31 patterns, 76 spelled forms; words known from the start: 101
```

| Measure | Predicted (after the audit fix) | Run | Score |
|---|---|---|---|
| Hours to the end of Unit 2 | 16.6 | 16.6 | HIT |
| S, VP, K, F at the end | 376,790; 636, 591, 278 | the same | HIT |
| J of the plan | 138,200 | 138,214 | HIT |
| J of the book order | 108,500 | 108,513 | HIT |
| J plan ÷ book | 1.27 | 1.27 | HIT |
| J of the app order; level order | 117,800; 122,500 (first table) | 117,859; 122,136 | HIT |
| S at 10 and 20 h | plan 162,994, 376,790; book 98,586, 376,790 | the same | HIT |
| Sensitivity variants | all faster | all faster | HIT (the run prints no ratio, so the 1.03 for "no fixed lesson cost" is not checked) |
| Size check | pass, longest 1.3 at 35; Unit 2 longest 33 | pass, longest 1.3 at 35; 2.4, 2.7, 2.12 at 33 | HIT |
| Order problems | plan 0, book 2 or more | 0 vs 5 | HIT |
| Words in the graph, warm-up | pass, pass | pass, pass | HIT |
| Book order as the plan | fails, 104,076 = 104,076 | fails, 104,092 = 104,092 | HIT |
| Random order, seed 1 | fails, 72,100 vs 90,400 | fails, 72,064 vs 90,419 | HIT |
| Verdict | PASS | PASS | HIT |
| Audit after the fix | reading 0 not known, 28 of 31 patterns shown; examples 0 not known | the same (313 lines, 1,920 words) | HIT |

Every number came out within 0.3% of the hand count. That is no evidence that the method is right; it shows the run does what its rules say and the hand count applied the same rules.

### Record (2026-11-30)

- `runs.json` lists `unit2.json 2`; `verify.mjs nb --record`, then `verify.mjs nb`: `REPRODUCED: all 2 runs match EXPECTED.txt`. Unit 1's lines in `EXPECTED.txt` are unchanged.
- `review/make-checklist.mjs nb --write`: 1,682 lines to check, Unit 2's lessons and reading among them; `--check` prints in step. Unit 2's sentences carry no English there, since the tool takes English only from the Unit 1 write-up snapshot it names.

### How much the freeze helped the plan: a hand count, predicted first (2026-11-30, 10:40 UTC)

This is not a rerun and changes no file of the repository; the recorded verdict stands. The frozen book file places no Unit 2 word or pattern from LearnNoW's own lists. The question an outside reviewer will ask is what the result would have been if it did, by the same rule. The hand count (`nbu2/sim.py`, which matched the scored run to within 0.03%) builds that order in memory:

- Words: each Unit 2 headword goes to the first LearnNoW chapter whose vocabulary list (`nbfollow/learnnow.tsv`, read 2026-11-30) names it, read whole, a verb printed with its infinitive in brackets naming the infinitive; inside a chapter by text, then by the list's order. Unit 1 words keep their places in `book.json`.
- Patterns: a Unit 2 pattern moves only where a chapter's grammar list names it, as LearnNoW's "What to learn" page prints the lists (read 2026-11-30): `pronoun.object` to chapter 3 ("Pronouns: object form"), `frame.skal-infinitive` to chapter 3 ("Auxiliary verbs"), `noun.definite-plural` to chapter 3 ("Nouns: inflection"), `adj.plural-e` to chapter 5 ("Adjectives"), `noun.possessive` to chapter 9 ("Possessives"), `chunk.fordi` to chapter 11 ("Fordi and derfor"). `frame.pleie-a-infinitive` and `frame.ha-lyst-til` stay where they are, as `frame.like-a-infinitive` does, although chapter 6 names "Verbs: infinitive constructions".

Prediction: the book order's J rises from 108,500 to about 123,000 (range 112,000 to 135,000), because *skal*, the object pronouns and the definite plural come at the end of chapter 3, about 3 to 4 hours in, where the frozen order has them after 10 hours. The plan ÷ book ratio falls from 1.27 to about 1.12 (1.02 to 1.23), and the plan still beats it; "no fixed lesson cost", at 1.03 against the frozen book, is likely to fall below 1.

Result (hand count `nbu2/probe.py`, `probe2.py`; costs read from the run's own cost model, `recipeCost`, which with the frozen book gives 138,214 against 108,513, the scored run's numbers to the unit):

- LearnNoW's lists name 82 of Unit 2's 98 words: 2 in chapter 1, 10 in chapter 2, 18 in chapter 3, 11 each in chapters 4 and 5, and the rest in chapters 6 to 12. Not named: *brunost*, *datter*, *deilig*, *mi*, *mitt*, *mørk*, *mørketid*, *nord*, *nordlys*, *sky*, *stjerne*, *sønn*, *tog*, *vaffel*, *vårt*, *våre* (with the warm-up words *fjord*, *ski*, *skål*, *troll*, *viking*, which no list names).

| Measure | Predicted | Count | Score |
|---|---|---|---|
| J of the book order extended by its own rule | about 123,000 (112,000 to 135,000) | 110,385 | MISS, 10% below |
| J plan ÷ extended book | about 1.12 | 1.25 | MISS |
| "No fixed lesson cost" against the extended book | below 1 | 128,488 against 135,640: 0.95, slower | HIT |
| "No reading, practice, exam time" | (not predicted) | 1.23 | |

Why the book gained so little: the book file puts a moved pattern after its chapter's words, so the 28 Unit 2 words of chapters 2 and 3 now come before the present tense (end of chapter 2) and the auxiliary verbs (end of chapter 3), which pushes both later. S at 2.5 hours falls from 7,168 to 372; from 10 hours on the extended book is ahead of the frozen one (116,669 against 98,586). The prediction counted the earlier patterns and missed the later present tense.

What it means for the blind test. As fitted, the plan beats the book by 1.27 under the frozen file and by 1.25 under the file extended by its own rule, so the J check does not depend on the freeze. One sensitivity variant does: with no fixed cost a lesson (c0 = 0, a word 3.03 and a pattern 7.53 minutes, the fit through the origin), the plan leads the frozen book by 1.03 and trails the extended book at 0.95. Under the extended file the run would print FAIL on "every sensitivity variant faster than the book order". With no fixed cost a lesson, the plan's lead comes only from the order of its items, and the extended book's chapter 3 holds *skal*, the object pronouns and the definite plural. A candidate fix to the plan, not counted here: bring *skal* and the object pronouns forward to Unit 2 Lessons 1 and 2, since each adds a verb slot for every known verb. The scored plan stays as it is.

## Units 1 and 2 against the outside orders completed from their whole sources: predictions written before any run (2026-11-30, appended at 10:47:37 UTC by the file log; the runs started after it)

The comparison rules are those of the second freeze in `FREEZE.md` (10:46 UTC): the book order now places every word of LearnNoW's twelve chapter vocabularies and every grammar item its twelve lists name, and the app order every entry of duome.eu's skills 1 to 62. The plans are unchanged (`unit1.json`, `unit2.json`); ten listed spellings that new homographs share now name their headword, and each of the 358 listed spellings reads to the same headwords as before. No acceptance run, `controlOrders` call or audit has run since the freeze.

### How the numbers were counted

The hand count of the Unit 2 record (`sim.py`, `variants.py`, `control.py`, copied to scratchpad `nbbase/hc/`, with the unit number made a setting), on readings dumped from the extended pack. It calls none of the run's scoring code. Checked first on the first-freeze orders: Unit 1 plan 29,029, book 18,444, app 24,692 (recorded 29,031, 18,453, 24,703); Unit 2 plan 138,214, book 108,479, app 117,836 (recorded 138,214, 108,513, 117,859). The item sets do not change: 89 words, 20 patterns and 35 forms for Unit 1; 187, 31 and 76 for Unit 2; 101 words known from the start.

### What the completed book order does differently

- LearnNoW's lists name 82 of Unit 2's 98 words; each now sits in its chapter.
- The object pronouns, *skal* and the definite plural now come at the end of chapter 3, the adjective plural at the end of chapter 5, *har lyst til å* and *pleier å* at the end of chapter 6, *fordi* at the end of chapter 8, the possessive at the end of chapter 9.
- Three Unit 1 patterns move as well: *hvor mange* to chapter 1 (earlier than before), *liker å* to chapter 6 and *i dag* to chapter 10 (both later). *på* with a day moves to chapter 10.
- Inside a chapter, every listed word comes before the chapter's patterns, so the 28 Unit 2 words of chapters 2 and 3 push the present tense and the modal verbs later than in the first-freeze order.

### Unit 1

| Measure | Prediction | Source |
|---|---|---|
| Hours; S, VP, K, F at the end | 8.0; 79,440, 312, 253, 192 | unchanged plan |
| J of the plan | 29,029 | hand count |
| J of the book order; plan ÷ book | 16,554; 1.75 (first freeze 18,453, 1.57) | hand count |
| J of the app order; level order | 25,941 (1.12); 17,228 (1.69) | hand count; the level order does not change |
| S at 2.5 / 5 / 7.5 / 10 h | plan 279 / 40,172 / 78,188 / 79,440; book 18 / 9,959 / 62,966 / 79,440 | hand count |
| Sensitivity variants (plan ÷ book) | as fitted 1.75; no fixed lesson cost 1.16; no reading, practice or exam time 1.61; forms free 1.94: all faster | `variants.py` |
| Size check | pass, longest 1.3 at 35 | unchanged plan |
| Order problems; words in the graph; warm-up | pass; pass; pass | plan has 0 order problems |
| Book order as the plan | fails, J 16,015 against 16,015 (window 7.94 h) | `control.py` |
| Random order, seed 1 | fails, J 13,407 against 14,245 (0.94), the closest margin in this table | `control.py` |
| Verdict | **PASS** | |

### Unit 2

| Measure | Prediction | Source |
|---|---|---|
| Hours; S, VP, K, F at the end | 16.6; 376,790, 636, 591, 278 | unchanged plan |
| J of the plan | 138,214 | hand count |
| J of the book order; plan ÷ book | 97,705; 1.41 (first freeze 108,513, 1.27) | hand count |
| J of the app order; level order | 119,104 (1.16); 122,136 (1.13) | hand count; level order unchanged |
| S at 10 / 20 h | plan 162,994 / 376,790; book 106,206 / 376,790 | hand count |
| Sensitivity variants (plan ÷ book) | as fitted 1.41; **no fixed lesson cost 0.92, slower**; no reading, practice or exam time 1.38; forms free 1.53 | `variants.py` |
| Size check | pass, longest 1.3 at 35; Unit 2 longest 33 | unchanged plan |
| Order problems; words in the graph; warm-up | pass; pass; pass | |
| Book order as the plan | fails, J 93,269 against 93,269 (window 16.26 h) | `control.py` |
| Random order, seed 1 | fails, J 72,064 against 84,664 (0.85) | `control.py` |
| Verdict | **FAIL**, on "every sensitivity variant faster than the book order" alone | |

Each unit is run once, Unit 2 through `run-unit2.mjs`, which checks the freeze first; Unit 1 after `freeze-check.mjs`.

### Results (run once each at 10:47 UTC, after `freeze-check.mjs` printed `freeze ok: 24 files match FREEZE.md`; output kept in scratchpad `nbbase/run-u1.txt` and `run-u2.txt`, recorded in `EXPECTED.txt`)

```
ACCEPTANCE Unit 1: PASS   (unit1.json; reference: book order, no written course; cf = 1.25; c0 19.8, cw 1.25, cp 2.63, 25.0 min every 10)
  pass  J over the first 8.0 h (to the end of Unit 1) beats the book order: 29031 vs 16563
  pass  every sensitivity variant faster than the book order: as fitted: faster; no fixed lesson cost: faster; no reading, practice, exam time: faster; forms free (cf = 0): faster
  pass  no lesson over 35 first-pass minutes: none (longest 1.3, 35 min)
  pass  order problems not above the book order: 0 vs 3
  pass  every listed word in the graph: 0 not found
  pass  the first lesson teaches only warm-up words: yes
  pass  negative controls fail: book order as the plan FAIL (J 15989 vs 16179); random order, seed 1 FAIL (J 13382 vs 14379)
  plan 29031, book 16563 (1.75), duolingo 25952 (1.12), level 17228 (1.69)
  S by study hours 2.5 / 5 / 7.5 / 10: plan 279 / 40172 / 78188 / 79440; book 18 / 9959 / 62966 / 79440

ACCEPTANCE Unit 2: FAIL   (unit2.json, through run-unit2.mjs; same costs)
  pass  J over the first 16.6 h (to the end of Unit 2) beats the book order: 138214 vs 97752
  FAIL  every sensitivity variant faster than the book order: as fitted: faster; no fixed lesson cost: SLOWER; no reading, practice, exam time: faster; forms free (cf = 0): faster
  pass  no lesson over 35 first-pass minutes: none (longest 1.3, 35 min)
  pass  order problems not above the book order: 0 vs 9
  pass  every listed word in the graph: 0 not found
  pass  the first lesson teaches only warm-up words: yes
  pass  negative controls fail: book order as the plan FAIL (J 93297 vs 93859); random order, seed 1 FAIL (J 72100 vs 85131)
  end of Unit 2: plan 16.6 h, S 376790, VP 636, K 591, F 278 | book at the same hours: S 317602, 160 words, VP 636, K 498, F 238
  plan 138214, book 97752 (1.41), duolingo 119145 (1.16), level 122136 (1.13)
  S by study hours 10 / 20: plan 162994 / 376790; book 106206 / 376790
```

| Measure | Predicted | Run | Score |
|---|---|---|---|
| Unit 1: J plan; book; plan ÷ book | 29,029; 16,554; 1.75 | 29,031; 16,563; 1.75 | HIT |
| Unit 1: app; level | 25,941; 17,228 | 25,952; 17,228 | HIT |
| Unit 1: S at 2.5 / 5 / 7.5 / 10 h, plan and book | as predicted | the same | HIT |
| Unit 1: sensitivity variants | all faster | all faster | HIT |
| Unit 1: size, order problems, words, warm-up | pass | pass (order problems 0 vs 3) | HIT |
| Unit 1: book order as the plan | fails, 16,015 = 16,015 | fails, 15,989 against 16,179 | HIT on the verdict and within 1.2%; MISS on "equal" |
| Unit 1: random order, seed 1 | fails, 13,407 against 14,245 | fails, 13,382 against 14,379 | HIT |
| Unit 1: verdict | PASS | PASS | HIT |
| Unit 2: J plan; book; plan ÷ book | 138,214; 97,705; 1.41 | 138,214; 97,752; 1.41 | HIT |
| Unit 2: app; level | 119,104; 122,136 | 119,145; 122,136 | HIT |
| Unit 2: S at 10 / 20 h | plan 162,994 / 376,790; book 106,206 / 376,790 | the same | HIT |
| Unit 2: sensitivity variants | no fixed lesson cost slower (0.92), the rest faster | the same (the run prints no ratio) | HIT |
| Unit 2: size, order problems, words, warm-up | pass | pass (0 vs 9) | HIT |
| Unit 2: book order as the plan | fails, 93,269 = 93,269 | fails, 93,297 against 93,859 | HIT on the verdict and within 0.7%; MISS on "equal" |
| Unit 2: random order, seed 1 | fails, 72,064 against 84,664 | fails, 72,100 against 85,131 | HIT |
| Unit 2: verdict | FAIL on the sensitivity check alone | FAIL on the sensitivity check alone | HIT |

The one miss is the same in both units: the book order fed in as the plan no longer ties the book order. Under the first freeze it tied exactly. The control is written as spellings with no headword named (`book.mjs` `asOrder`), and three form spellings it lists now also read as forms of new nouns: *jobber* (of *jobb* as well as *jobbe*) and *drikker* (of *drikk*) in Unit 1, and *møter* (of the noun *møte*) in Unit 2. The control is charged for those extra forms and the book order is not. The control still fails, as it must; it fails by a little more than it did, which makes it a slightly weaker test of the run. Fixing it needs a change to shared code (the control would have to write the headword it means), so it is reported here and not changed.

### Why Unit 2 fails "no fixed lesson cost": the backward chain (on the hand count that reproduced both runs above)

1. **Outcome.** With no fixed cost a lesson (each word 3.04 minutes and each pattern 7.54, the run's grid fitted through the origin), the plan's window to the end of Unit 2 is 18.71 hours; J is 128,481 for the plan and 139,933 for the book, 0.918. The plan would need 214,232 more sentence-hours (11,452 × 18.71) to tie.
2. **Where the deficit sits.** By two-hour band, book minus plan: 2 to 4 h 8,526; 4 to 6 h 38,063; 6 to 8 h 29,838; 8 to 10 h 75,834; 10 to 12 h 71,638; 12 to 14 h 17,340; 14 to 16 h −29,432; 16 to 18 h −4,253; the last 0.71 h 7,113. Under this variant Unit 1 ends at 10.0 h, so 152,266 of the 214,232 (71%) builds up during Unit 1's hours, which this revision cannot touch.
3. **What makes the book's S higher there.** VP: at 8 h the book has 378 verb phrases against the plan's 312, at 10 h 440 against 312. The book teaches every verb-slot pattern early under this variant: the modal frames at 3.26 to 3.51 h, *skal* at 4.68 h, the object pronouns at 4.93 h, *liker å* and *pleier å* at 5.18 h, *har lyst til å* at 6.04 h, all inside LearnNoW's chapters 3 and 6. The plan teaches the modal frames at 5.23 and 7.58 h, *liker å* at 6.82 h, and the four others only in Unit 2: *pleier å* and *har lyst til å* at 10.26 h, *skal* at 12.53 h, the object pronouns at 15.05 h.
4. **What Unit 2 would need.** To pass with Unit 1 as it is, Unit 2's hours must turn a 62,000 sentence-hour deficit into a 152,000 lead: an average S about 24,600 higher than now across the 8.7 hours of Unit 2.
5. **What the method's order gives.** The method orders a unit's lessons by the largest gain in S per study minute, one step at a time (`nbbase/hc/greedy2.py`). With the run's fitted costs that order is plan A's order exactly (Lesson 2.1 first at 760 sentences a minute, then 2.2 at 847, 2.4 at 731, 2.5 at 879 ...); with the variant's own costs it swaps 2.4 and 2.5 and moves 2.7 after 2.10, and scores 0.919. Opening Unit 2 with *skal* (2.5) and the object pronouns (2.9), the change the record had named as a candidate, scores lower: 0.902 (0.901 the other way round), because those two lessons gain fewer sentences per minute at the start of Unit 2 (494 and 293) than *pleier å* and *har lyst til å* (760), the definite plural (652) and the possessive (563).

**Conclusion.** No reordering of Unit 2's lessons passes, and the order the method gives is the order already scored. A version B with no teaching cause would be a change made to pass, which the method does not allow, so none was made. The part that would have to change is Unit 1's span: the plan teaches *skal*, the object pronouns and the infinitive frames after the whole of Unit 1, where LearnNoW teaches them in its first three and sixth chapters. That is a question about Unit 1, which Jake approved; it goes to him with these numbers through the reviewer.

The verdict does not rest on the new pattern moves a reviewer may question (*liker å*, *pleier å* and *har lyst til å* at chapter 6, *fordi* at chapter 8, *i dag* and *på* with a day at chapter 10, *hvor mange* at chapter 1): the earlier probe, which moved only the six Unit 2 patterns and placed *fordi* at chapter 11, also gave 0.95 on this variant.

## Version B of Units 1 and 2: the planning rule, written before any planning (2026-11-30, 11:06 UTC)

Version A stays on record unchanged: `unit1.json`, `unit2.json` and both write-ups. Version B is a second order of the same lessons, made by the one rule below. When this was written, no lesson had been ordered, no gain counted and no example checked for version B.

**The rule.** Version B orders lessons by the largest gain per study minute, where the minutes are the worst case across the four cost variants.

How the rule is applied:

- **Lessons.** The lessons of version A's Units 1 and 2 as A writes them: the same words, forms, patterns and examples.
- **Each step.** Every remaining lesson is tried next, and the one with the largest gain in S per worst-case minute goes next. S is counted by the run's slot rules (S = VP × (1 + K) + F, the 101 cognates known from the start) with the hand count that reproduced both recorded runs (scratchpad `nbbase/hc/sim.py`). Ties go to version A's order.
- **Worst-case minutes.** A lesson's minutes under each of the four variants the run prints: as fitted (19.8 a lesson, 1.25 a word or form, 2.63 a pattern); no fixed lesson cost (0, 3.04, 7.54, the cost grid fitted through zero); no reading, practice or exam time (as fitted, for a lesson); forms free (as fitted, forms at 0). The largest of the four is the lesson's minutes; for a lesson it is the larger of the first two. The 25.0 minutes of a reading, practice set and exam fall on every tenth teaching lesson, whatever lesson stands there, so they belong to no lesson.
- **What must come first.** A lesson can go next only when every pattern its patterns need is taught by then. A word its patterns need that a later lesson or a reading's table teaches (*å* and *til* for *har lyst til å*) moves into it, so the frame is taught whole.
- **Guides** add nothing to S and are not ranked. Each stays beside what it explains: the noun-forms guide (2.3) right after the definite plural, and the verb-second guide (1.14) right after the lesson that puts a time word first (1.11), the last word-order rule it gathers.
- **Units.** Unit 1 keeps version A's number of teaching lessons, eleven with the warm-up, and Unit 2 takes the other fourteen. A guide goes with the lesson before it. Reading 1, its practice set and its exam end Unit 1; Reading 2, its practice set and its exam end Unit 2.
- **Examples.** A moved lesson keeps its examples. An example or reading line that uses a word not taught by then is rewritten with taught words, keeping its sense where it can, or the word joins the reading's table (at most ten words). The write-up lists each change.
- **Scoring.** The rule reads the plan's own S and costs, never the book order, the app order or J. Version B is scored once per unit under the second freeze in `FREEZE.md`. If it fails, the cause is traced backward from the saved numbers, and no version C is made in this pass.

Limits that still bind:

- Lesson 1.1, the warm-up, stays first and unchanged.
- Lessons 1.2 to 1.5 keep the order Jake approved on 2026-11-29 as the start of the course (`pilots/norwegian-lessons-1-5.md`), with the guides 1.4 and 1.6 where they are; the rule starts after Lesson 1.6.
- Jake's rulings: teach *en*, *ei* and *et*; cognates are words the learner recognises by ear.
- Every word and pattern of Units 1 and 2 stays in the two units, unless the rule moves one between them.
- The readings stay.
- Each lesson takes at most 35 first-pass minutes.

## Version B: the order the rule gave, and predictions written before the runs (2026-11-30, 11:14 UTC)

### The order

The rule was applied by `greedyB.py` (scratchpad `nbB/`, on the hand count of `nbbase/hc/`); its output is in `nbB/greedyB.out`. Lessons 1.1 to 1.6 stay as they are. Then, step by step (A's lesson, gain in S, worst-case minutes and the variant that sets them, gain a minute, runner-up):

| Step | A lesson | Gain in S | Worst-case minutes | Gain a minute | Runner-up |
|---|---|---|---|---|---|
| 1 | 1.7 plurals | 8,060 | 37.9 (no fixed cost) | 213 | 1.9 (168) |
| 2 | 2.1 *pleier å*, *har lyst til å* | 9,293 | 39.4 (no fixed cost) | 236 | 1.8 (178) |
| 3 | 1.9 definite | 12,759 | 48.5 (no fixed cost) | 263 | 1.10 (226) |
| 4 | 1.10 everyday verbs, *liker å* | 14,891 | 44.0 (no fixed cost) | 339 | 2.2 (334) |
| 5 | 2.2 definite plural | 17,612 | 37.9 (no fixed cost) | 465 | 1.8 (355) |
| 6 | 1.8 *kan*, *vil* | 27,928 | 59.1 (no fixed cost) | 473 | 2.5 (453) |
| 7 | 2.5 *skal* | 20,179 | 37.9 (no fixed cost) | 532 | 2.4 (491) |
| 8 | 2.4 possessives | 29,600 | 50.1 (no fixed cost) | 591 | 1.11 (542) |
| 9 | 1.11 *må*, time word first | 28,845 | 45.5 (no fixed cost) | 635 | 2.6 (528) |
| 10 | 2.6 travel verbs | 20,264 | 32.3 (as fitted) | 627 | 2.8 (520) |
| 11 | 2.8 *lage* | 22,115 | 39.5 (no fixed cost) | 560 | 2.7 (541) |
| 12 | 2.7 *hete* | 25,470 | 45.6 (no fixed cost) | 559 | 2.9 (549) |
| 13 | 2.9 object pronouns | 22,278 | 36.3 (no fixed cost) | 613 | 2.11 (558) |
| 14 | 2.11 days | 19,754 | 32.4 (as fitted) | 609 | 2.10 (566) |
| 15 | 2.10 visiting | 19,528 | 32.3 (as fitted) | 605 | 2.12 (412) |
| 16 | 2.12 winter | 18,614 | 42.5 (no fixed cost) | 438 | 1.12 (436) |
| 17 | 1.12 adjectives | 20,406 | 45.5 (no fixed cost) | 449 | 2.13 (261) |
| 18 | 2.13 *gjøre* | 7,524 | 27.3 (as fitted) | 276 | 2.14 (252) |
| 19 | 2.14 *vite* | 6,924 | 27.4 (as fitted) | 252 | 2.15 (224) |
| 20 | 2.15 *bli* | 8,838 | 39.4 (no fixed cost) | 224 | 1.13 (82) |
| 21 | 1.13 numbers | 3,182 | 37.9 (no fixed cost) | 84 | |

The two guides follow their lessons (2.3 after 2.2, 1.14 after 1.11). The frame of step 2 pulls *til* out of Reading 1's table and *å* out of Lesson 1.10. Unit 1 takes the first eleven teaching lessons, so version B's units are:

- Unit 1: A's 1.1 to 1.7, then 2.1, 1.9, 1.10, 2.2, the guide 2.3, 1.8 and 2.5 (B 1.1 to 1.14), Reading 1, practice set, exam.
- Unit 2: A's 2.4, 1.11, the guide 1.14, 2.6, 2.8, 2.7, 2.9, 2.11, 2.10, 2.12, 1.12, 2.13, 2.14, 2.15, 1.13 (B 2.1 to 2.15), Reading 2, practice set, exam.

Order files: `unit1.B.json` (Unit 1) and `unit2.B.json` (Units 1 and 2), written by `nbB/genB.py`; each lesson names its A lesson in `fromA`. Every one of the 358 spellings and every pattern of A is in B, in the same lessons except *til* and *å*. 50 example lines and 9 of Reading 1's 14 lines were rewritten (`nbB/fixesB.json`), and 3 example lines dropped, because they used a word, a form or a word order B has not taught by then. A word check of every line (`nbB/checkB.py`, the audit's rule written out) finds 0 words not known by their lesson, and a scan for the time-word-first order and adjective *-t* forms before their lessons (`nbB/scanB.py`) finds none.

### How the numbers were counted

`nbB/predictB.py` runs the hand count of `nbbase/hc/` (`sim.py`, `control.py`, the variants of `variants.py`) on another order file; it calls none of the run's scoring code. On `unit2.json` it gives version A's recorded predictions exactly (Unit 1: 29,029 against 16,554; Unit 2: 138,214 against 97,705, no fixed lesson cost 0.918). Outputs: `nbB/predictB.out`, `nbB/chainB1.out`.

### Unit 1, version B (`unit1.B.json`, 1)

The item set changes: B's Unit 1 lists the words and patterns of A's 2.1, 2.2 and 2.5, so the run's items are 104 words, 24 patterns and 39 forms (A: 89, 20, 35). The core list `nb-A1.json` still holds every item of A's Unit 1, so *må*, the time word first, the adjectives and the numbers stay in the item set, and B teaches them only in Unit 2.

| Measure | Prediction |
|---|---|
| Hours to the end of Unit 1 | 7.9 (472.8 minutes) |
| S, VP, K, F at the end | 118,994; 400, 296, 194 |
| S at 2.5 / 5 / 7.5 / 10 h | plan 279 / 38,382 / 98,813 / 118,994; book 18 / 15,652 / 59,746 / 127,264 |
| J of the plan; of the book order; plan ÷ book | 30,683; 17,274; 1.78 |
| J of the app order | 28,276 (1.09) |
| Sensitivity variants (plan ÷ book) | as fitted 1.78, faster; **no fixed lesson cost 0.83, slower** (window 9.38 h, 30,466 against 36,792); no reading, practice or exam time 1.64, faster; forms free 2.17, faster |
| Size check | pass: longest 1.3 at 35; B 1.8 (A 2.1 with *til* and *å*) 28, B 1.10 (A 1.10 less *å*) 31 |
| Order problems; words in the graph; warm-up | plan 0, pass; pass; pass |
| Book order as the plan | fails, J about equal to the book's (14,774 both by the hand count; the run's control reads three homograph forms differently, so a gap of about 1% is expected, as in A) |
| Random order, seed 1 | fails, 5,988 against 15,063 (0.40) |
| Verdict | **FAIL**, on "every sensitivity variant faster than the book order" alone |

Why, by the chain on the hand count (`chainB1.out`): with no fixed lesson cost, B's Unit 1 window is 9.38 hours and the plan falls 59,324 sentence-hours short, 57,545 of them after 6 hours. The book order teaches *kan* and *vil* at 3.8 hours, *må* at 4.1 and *skal* at 5.6; B teaches *kan* and *vil* at 8.7 and *skal* at 9.3, and *må* not in Unit 1. The rule put *kan* and *vil* sixth: their lesson charges twelve spellings and three patterns (the headwords *kunne* and *ville* and the chunk *i dag* among them), 59.1 minutes at the worst case, the most of any lesson.

### Unit 2, version B (`unit2.B.json`, 2)

The item set, the outside orders and the controls are those of A's Unit 2 run: the same 187 words, 31 patterns and 76 forms, and the same total minutes, so the window is the same 16.6 hours and the controls the same numbers.

| Measure | Prediction |
|---|---|
| Hours to the end of Unit 2 | 16.6 (995.3 minutes) |
| S, VP, K, F at the end | 376,790; 636, 591, 278 |
| S at 10 / 20 h | plan 197,703 / 376,790; book 106,206 / 376,790 |
| J of the plan; of the book order; plan ÷ book | 152,864; 97,752 as recorded for A (hand count 97,705); 1.56 |
| J of the app order; level order | 119,145 (1.28); 122,136 (1.25), both as recorded for A |
| Sensitivity variants (plan ÷ book) | as fitted 1.56; **no fixed lesson cost 1.035** (144,811 against 139,933), the least sure; no reading, practice or exam time 1.53; forms free 1.70: all faster |
| Size check | pass: longest 1.3 at 35; Unit 2 longest 33 (B 2.1, 2.6, 2.10) |
| Order problems; words in the graph; warm-up | plan 0, pass; pass; pass |
| Book order as the plan | fails: 93,297 against 93,859, as recorded for A |
| Random order, seed 1 | fails: 72,100 against 85,131, as recorded for A |
| Verdict | **PASS** |

### Audit and record (predicted)

- `audit.mjs nb unit1.B.json 1`: Reading 1, 14 lines, 0 words not known; at least 14 of the 19 patterns listed by then shown; examples of Unit 1, 0 not known.
- `audit.mjs nb unit2.B.json 2`: Reading 2 as in A (22 lines, 273 words, 0 not known, 28 of 31 patterns); examples of Units 1 and 2, 310 lines, 0 not known.
- After `runs.json` lists both B runs: `verify nb --record`, then `verify nb`: REPRODUCED, 4 runs; A's two records unchanged.

## Version B: results (each unit run once at 11:14 UTC, after `freeze-check.mjs` printed `freeze ok: 24 files match FREEZE.md`; output kept in scratchpad `nbB/run-u1.txt` and `run-u2.txt`, recorded in `EXPECTED.txt`)

```
ACCEPTANCE Unit 1: FAIL   (content/nb/orders/unit1.B.json; reference: book order, no written course; cf = 1.25; c0 19.8, cw 1.25, cp 2.63, 25.0 min every 10)
  pass  J over the first 7.9 h (to the end of Unit 1) beats the book order: 30686 vs 17289
  FAIL  every sensitivity variant faster than the book order: as fitted: faster; no fixed lesson cost: SLOWER; no reading, practice, exam time: faster; forms free (cf = 0): faster
  pass  no lesson over 35 first-pass minutes: none (longest 1.3, 35 min)
  pass  order problems not above the book order: 0 vs 8
  pass  every listed word in the graph: 0 not found
  pass  the first lesson teaches only warm-up words: yes
  pass  negative controls fail: book order as the plan FAIL (J 14844 vs 14926); random order, seed 1 FAIL (J 5973 vs 15225)
  end of Unit 1: plan 7.9 h, S 118994, VP 400, K 296, F 194 | book at the same hours: S 69854, VP 262, K 265, F 162
  plan 30686, book 17289 (1.77), duolingo 28298 (1.08), level 16356 (1.88)
  S by study hours 2.5 / 5 / 7.5 / 10: plan 279 / 38382 / 98813 / 143116; book 18 / 15652 / 59746 / 127264

ACCEPTANCE Unit 2: PASS   (content/nb/orders/unit2.B.json; same costs)
  pass  J over the first 16.6 h (to the end of Unit 2) beats the book order: 152863 vs 97752
  pass  every sensitivity variant faster than the book order: as fitted: faster; no fixed lesson cost: faster; no reading, practice, exam time: faster; forms free (cf = 0): faster
  pass  no lesson over 35 first-pass minutes: none (longest 1.3, 35 min)
  pass  order problems not above the book order: 0 vs 9
  pass  every listed word in the graph: 0 not found
  pass  the first lesson teaches only warm-up words: yes
  pass  negative controls fail: book order as the plan FAIL (J 93297 vs 93859); random order, seed 1 FAIL (J 72100 vs 85131)
  end of Unit 2: plan 16.6 h, S 376790, VP 636, K 591, F 278 | book at the same hours: S 317602, 160 words, VP 636, K 498, F 238
  plan 152863, book 97752 (1.56), duolingo 119145 (1.28), level 122136 (1.25)
  S by study hours 10 / 20: plan 197703 / 376790; book 106206 / 376790
```

| Measure | Predicted | Run | Score |
|---|---|---|---|
| Unit 1: hours; S, VP, K, F | 7.9; 118,994, 400, 296, 194 | the same | HIT |
| Unit 1: J plan; book; plan ÷ book | 30,683; 17,274; 1.78 | 30,686; 17,289; 1.77 | HIT |
| Unit 1: app | 28,276 | 28,298 | HIT |
| Unit 1: S at 2.5 / 5 / 7.5 h, plan and book; book at 10 h | as predicted | the same | HIT |
| Unit 1: plan S at 10 h | 118,994 | 143,116 | MISS: the hand count stops at the end of Unit 1; the run goes on to teach the rest of the item set in the level-by-level order. No J or verdict uses it (every window ends by 9.4 h) |
| Unit 1: sensitivity variants | no fixed lesson cost slower (0.83), the rest faster | the same (the run prints no ratio) | HIT |
| Unit 1: size, order problems, words, warm-up | pass (1.3 at 35; B 1.8 at 28, B 1.10 at 31), plan 0 | the same; 0 vs 8 | HIT |
| Unit 1: book order as the plan | fails, J about equal, gap about 1% | fails, 14,844 against 14,926 (0.5%) | HIT |
| Unit 1: random order, seed 1 | fails, 5,988 against 15,063 | fails, 5,973 against 15,225 | HIT |
| Unit 1: verdict | FAIL on the sensitivity check alone | FAIL on the sensitivity check alone | HIT |
| Unit 2: hours; S, VP, K, F | 16.6; 376,790, 636, 591, 278 | the same | HIT |
| Unit 2: J plan; book; plan ÷ book | 152,864; 97,752; 1.56 | 152,863; 97,752; 1.56 | HIT |
| Unit 2: app; level | 119,145; 122,136 | the same | HIT |
| Unit 2: S at 10 / 20 h | plan 197,703 / 376,790; book 106,206 / 376,790 | the same | HIT |
| Unit 2: sensitivity variants | all faster, no fixed lesson cost the least sure (1.035) | all faster | HIT |
| Unit 2: size, order problems, words, warm-up | pass, plan 0 | pass, 0 vs 9 | HIT |
| Unit 2: controls | 93,297 against 93,859; 72,100 against 85,131 | the same | HIT |
| Unit 2: verdict | PASS | PASS | HIT |

### Audit and record

- `audit.mjs nb unit1.B.json 1`: Reading 1, 14 lines and 165 words, 0 not known; it shows 17 of the 19 patterns listed by then (not shown: the present paradigm, which has no detector, and *pleier å*); examples of Unit 1, 122 lines, 0 not known. HIT (predicted 0 not known and at least 14 of 19).
- `audit.mjs nb unit2.B.json 2`: Reading 2, 22 lines and 273 words, 0 not known, 28 of 31 patterns; examples of Units 1 and 2, 310 lines and 1,878 words, 0 not known. HIT.
- `runs.json` lists `unit1.B.json 1` and `unit2.B.json 2` after A's two runs. `verify.mjs nb --record`, then `verify.mjs nb`: `REPRODUCED: all 4 runs match EXPECTED.txt`. A's 22 recorded lines are unchanged (the diff of `EXPECTED.txt` only adds lines). HIT.
- `review/make-checklist.mjs nb` reads the last run in `runs.json`, so it now takes `unit2.B.json`. `--write` regenerated `review/native-checklist-nb.md` (3,723 lines to check), and `--check` prints in step. The English for its sentences still comes only from the Unit 1 write-up snapshot (`review/sources/nb-unit-1.md`), so B's rewritten lines and every Unit 2 line carry no English there; the write-ups have it.
- `node --test content/nb/orders/*.test.mjs` (11 pass) and `node --test review/test/*.test.mjs` (20 pass).

### Why B's Unit 1 fails "no fixed lesson cost": the backward chain (on the hand count, which matched every printed number above to within 1.1%)

1. **Outcome.** With no fixed cost a lesson, B's Unit 1 window is 9.38 hours. J is 30,466 for the plan and 36,792 for the book order, 0.83. The plan is 59,324 sentence-hours short.
2. **Where.** 57,545 of them (97%) build up after 6 hours: 21,022 from 6 to 8 hours and 36,523 from 8 hours to the end.
3. **Why there.** At 8 hours the book order has 347 verb phrases against the plan's 259, at 9 hours 406 against 351. Under this variant the book teaches *kan* and *vil* at 3.8 hours, *må* at 4.1 and *skal* at 5.6. B teaches *pleier å* and *har lyst til å* at 4.9, *liker å* at 6.5, *kan* and *vil* at 8.7, *skal* at 9.3, and *må* only in Unit 2.
4. **Why *kan* and *vil* come late.** The rule ranked their lesson sixth. It charges twelve spellings (*kan*, *vil* and their headwords *kunne*, *ville* among them) and three patterns, one of them the chunk *i dag*, which adds no sentence. At the worst case that is 59.1 minutes, the most of any lesson, so its gain a minute (178 at step 2, 355 at step 5) stayed below the frames, the definite forms and the definite plural until step 6.
5. **Why the comparison is harder than for A's Unit 1.** B's Unit 1 lists A's 2.1, 2.2 and 2.5, so the run's item set for Unit 1 now holds *skal*, *pleier å*, *har lyst til å* and the definite plural, which LearnNoW teaches in its chapters 3 and 6. Under this variant the book order's J over Unit 1 rises from 24,361 (A's item set, window 9.71 h) to 36,792. The core list `nb-A1.json` also keeps *må*, the time word first, the adjectives and the numbers in Unit 1's item set, and the book teaches *må* at 4.1 hours, while B teaches them in Unit 2.
6. **What the learner gets.** Counted on one item set, B is ahead of A at every point (`nbB/abB.py`, a hand count made after the runs, not predicted): J over the first 9.38 hours with no fixed lesson cost is 30,484 for B and 26,532 for A (1.15); at the ends of A's and B's Units 1 and 2 under all four variants, B's J is 1.09 to 1.18 times A's.

What the chain finds: B's Unit 1 fails because the rule puts the *kan* and *vil* lesson after four cheaper lessons, and because moving A's 2.1, 2.2 and 2.5 into Unit 1 brings their textbook chapters into Unit 1's comparison. To tie, the plan would need an average S 6,326 higher over the 9.38 hours, nearly all of it after 6 hours. No version C was made; the rule allows none in this pass.

## Version C of Units 1 and 2: the planning rule, written before any planning (2026-11-30, 11:27 UTC)

Versions A and B stay on record unchanged. Version C is the last version of these two units; no version D follows, whatever C scores. When this was written, no C lesson had been planned, counted or checked.

**The rule.**

1. Each lesson teaches only the forms a learner says in it. A modal lesson teaches the present form (*kan*, *vil*, *må*, *skal*) as the word. The infinitive (*kunne*, *ville*, *måtte*, *skulle*) is taught only when a sentence needs it. No lesson carries a chunk that adds no sentence.
2. The modal frames come as early as the lessons they build on allow. Each modal is a verb lesson of its own, or the modals are one lesson if the size limit allows. They follow the first verb group, so they have verbs to take.
3. Otherwise, order by B's rule: largest gain per worst-case minute.

How the rule is applied:

- **The modal lesson.** The four frames need only the subject pronouns of Lesson 1.2 (`constructions.json`). The first verb group is the verbs a learner has by Lesson 1.5: the 30 verbs heard in the cognate guide (1.4), which a learner recognises in the infinitive, and *ha*, *komme*, *like* and *drikke* of Lesson 1.5. Lessons 1.2 to 1.6 are fixed, so the earliest place is right after Lesson 1.6. One lesson lists *kan*, *vil*, *må* and *skal*, the four frames, and only the fillers its own sentences say, taken from A's Lesson 1.8. If its first pass is over 35 minutes, each modal gets a lesson of its own instead.
- **What leaves the modal lessons.** *må* leaves A's 1.11, which keeps its words and the time-word-first order. *skal* leaves A's 2.5, which keeps its words as a lesson on plans. The chunk *i dag* leaves A's 1.8 for the lesson where a time phrase starts a sentence (A's 1.11), and *kveld* goes with it. A filler of A's 1.8 that the modal lesson does not say goes to the first lesson whose sentences say it.
- **Every other lesson.** A listed form that none of the lesson's sentences says gets a sentence that says it. Where no natural sentence at this level needs it (an infinitive such as *pleie*), it is no longer listed; its headword is still taught by the forms the lesson says. Lessons 1.2 to 1.5 are not changed.
- **What the run charges.** The run reads *kan* as a form of *kunne*: listing *kan* places the headword *kunne* and charges the form as well (`book.mjs`, `scoreOrder`), in every compared order alike. Rule 1 changes what a lesson lists and says; it cannot stop that charge, and the predictions count it as the run does.
- **Order.** After the modal lesson, every remaining lesson is ranked as in B: the largest gain in S per worst-case minute goes next, the minutes the largest of the four cost variants, ties to A's order, a frame taking the words its pattern needs (`greedyB.py` with the lessons above).
- **Guides.** The noun-forms guide (A's 2.3) right after the definite plural; the verb-second guide (A's 1.14) right after the time-word-first lesson.
- **Units.** Unit 1 takes the first eleven teaching lessons, as in A and B, and Unit 2 the rest. Reading 1, its practice set and its exam end Unit 1; Reading 2, its practice set and its exam end Unit 2.
- **Examples.** A lesson keeps A's examples, or B's rewrite of a line where B's fits C's order. A line that uses a word, a form or a pattern C has not taught by then is rewritten with taught words, keeping its sense where it can. The write-ups list each change.
- **Scoring.** Each unit is scored once under the second freeze in `FREEZE.md`. If a unit fails, the cause is traced backward from the saved numbers and reported; no further version is made.

Limits that still bind: Lesson 1.1 unchanged; Lessons 1.2 to 1.5 in the order Jake approved; three genders; cognates by ear; at most 35 first-pass minutes a lesson; the readings stay, rewritten only where an untaught word would appear; every Unit 1 and 2 word and pattern stays within the two units.

**How C differs from B.**

- B kept every A lesson whole and only changed the order. C changes what four of A's lessons hold: the modals leave A's 1.8, 1.11 and 2.5 and become one lesson; *i dag* and *kveld* move to the time-word-first lesson; the other fillers of A's 1.8 move to where they are said.
- B ranked the *kan*/*vil* lesson by its cost like any other, which put it sixth after Lesson 1.6, *skal* seventh and *må* in Unit 2. C places all four modals by rule 2 before any ranking, so they come first after Lesson 1.6; the ranking orders only what follows.
- B listed every form A listed. C lists only forms its lessons' sentences say, and adds a sentence where a listed form had none.
- What does not change: the warm-up, Lessons 1.2 to 1.6, the cost rule, the item set's source, the freeze, and the run.

## Version C: the lessons the rule gave, and predictions written before the runs (2026-11-30, 11:33 UTC)

### The lessons

The changes to A's lessons are in scratchpad `nbC/contentC.json`; `nbC/makeApre.py` applies them to `unit2.json`, `nbC/greedyC.py` orders the result (output `nbC/greedyC.out`), and `nbC/genC.py` writes `unit1.C.json` and `unit2.C.json`. Each lesson names its A lesson in `fromA`.

- **The modal lesson, C 1.7** (from A's 1.8): *kan*, *vil*, *må*, *skal*, *gjerne*, *også*, *sammen*, *på*, *tur*, *i*, and the four frames. Ten listed spellings and four patterns: 31 first-pass minutes (`nbC/fp.mjs`, the run's `firstPassOf` on the nb recipes), so the four modals are one lesson. Thirteen example lines, every one built on words of Lessons 1.1 to 1.6 and the cognate verbs. The run charges it nine words (the four headwords *kunne*, *ville*, *måtte*, *skulle* among them), four forms and four patterns.
- *litt* moves to A's 1.10, which says *jeg snakker litt norsk*. *kveld* and the chunk *i dag* move to A's 1.11, now "When: i dag, i kveld, and the time word first" (nine spellings, two patterns, 28 minutes). A's 2.5 keeps its eight words as "Plans: next week, the weekend, by plane", with no pattern.
- *pleie* and *hete* are no longer listed: no sentence of their lessons needs the infinitive, and *pleier* and *heter* still teach the headwords. Eighteen lines were added so that each listed form is said in its lesson (*Byen er fantastisk!*, *God helg!*, *Vil du bli med? Ja, gjerne!* ...). Lesson 1.2 lists *være*, *hun*, *dere* and *det* without saying them; it is one of the fixed lessons and stays as it is.

The ranking after C 1.7 (A lesson, gain in S, worst-case minutes, gain a minute):

| Step | A lesson | Gain in S | Worst-case minutes | Gain a minute | Runner-up |
|---|---|---|---|---|---|
| 1 | 1.7 plurals | 18,480 | 37.9 | 488 | 1.9 (383) |
| 2 | 1.9 definite | 18,567 | 48.5 | 383 | 2.1 (289) |
| 3 | 2.2 definite plural | 18,480 | 37.9 | 488 | 2.1 (432) |
| 4 | 2.1 *pleier å*, *har lyst til å* (takes *til* and *å*) | 22,642 | 39.4 | 575 | 1.10 (481) |
| 5 | 1.10 everyday verbs, *liker å* | 28,091 | 47.0 | 598 | 2.4 (482) |
| 6 | 2.4 possessives | 31,119 | 50.1 | 622 | 2.6 (439) |
| 7 to 20 | 2.6, 2.8, 2.7, 2.11, 2.9, 2.10, 2.12, 1.11, 1.12, 2.5, 2.13, 2.14, 2.15, 1.13 | | | | |

So C's units are:

- Unit 1: A's 1.1 to 1.6, the modal lesson, 1.7, 1.9, 2.2, the guide 2.3, 2.1, 1.10, 2.4 (C 1.1 to 1.14), Reading 1, practice set, exam.
- Unit 2: A's 2.6, 2.8, 2.7, 2.11, 2.9, 2.10, 2.12, 1.11, the guide 1.14, 1.12, 2.5, 2.13, 2.14, 2.15, 1.13 (C 2.1 to 2.15), Reading 2, practice set, exam.

Every line that uses a word, a form or a pattern C teaches later was rewritten: 62 lines, 25 of them with B's rewrite word for word, and 5 lines dropped (`nbC/fixesC.json`). Most of them follow from the time-word-first lesson coming in Unit 2: every earlier line that said *i dag*, *i kveld* or *i morgen*, or put a time word first, had to change. Ten of Reading 1's 14 lines changed: six take B's rewrite, four are new. Reading 1's table is *velkommen* and *men*. Checks on the order file: `nbB/checkB.py` (the audit's word rule written out) finds 0 words not known by their lesson in 365 lines; `nbC/scanC.py` finds no time word first, no *-t* form, no *hvor mange*, no plural *-e* and no *i dag*, *i kveld* or *i morgen* before its lesson; `nbC/said.py` finds every listed form said in its lesson except the four of Lesson 1.2.

### How the numbers were counted

`nbB/predictB.py` on `unit2.C.json` with NMAX 1 and 2 (output `nbC/predictC.out`), and `nbbase/hc/chain.py` on the Unit 1 variant (output `nbC/chainC1.out`). Hand count only; no acceptance code has run on a C file.

### Unit 1, version C (`unit1.C.json`, 1)

The item set grows again: C's Unit 1 lists A's 2.1, 2.2 and 2.4 and the modals *må* and *skal*, so the run's items are 111 words, 25 patterns and 39 forms (A 89, 20, 35; B 104, 24, 39).

| Measure | Prediction |
|---|---|
| Hours to the end of Unit 1 | 8.1 (484 minutes) |
| S, VP, K, F at the end | 156,228; 451, 345, 182 |
| S at 2.5 / 5 / 7.5 h | plan 279 / 55,894 / 125,107; book 18 / 15,388 / 70,918; book at 10 h 137,284. The plan's S at 10 h is not predicted: after Unit 1 the run teaches the rest of the item set in the level order, which the hand count does not follow |
| J of the plan; of the book order; plan ÷ book | 40,209; 20,328; 1.98 |
| J of the app order | 32,454 (1.24); the level order is not counted by hand |
| Sensitivity variants (plan ÷ book) | as fitted 1.98, faster; **no fixed lesson cost 0.87, slower** (window 9.86 h, 39,248 against 44,963); no reading, practice or exam time 1.80, faster; forms free 2.37, faster |
| Size check | pass: longest 1.3 at 35; the modal lesson 31 |
| Order problems; words in the graph; warm-up | plan 0, pass; pass; pass |
| Book order as the plan | fails, J about equal to the book's (16,448 both by hand; the run's reading of three homograph forms gave a gap of 0.5 to 1.2% in A and B) |
| Random order, seed 1 | fails, 17,861 against 18,008 (0.992): the least sure line of this table, with a margin smaller than the 1% the run has differed from the hand count on this control |
| Verdict | **FAIL**, on "every sensitivity variant faster than the book order" alone |

Why, on the hand count (`chainC1.out`): with no fixed lesson cost the four modals arrive at 4.83 hours (the book: *kan* and *vil* 3.84, *må* 4.09, *skal* 5.56), against 8.65 hours for *kan* and *vil* in B. The plan still falls 56,344 sentence-hours short (B: 59,324): 8,079 of them between 4 and 6 hours, where the book has 170 to 231 filler words in slots against the plan's 66 to 132; 20,378 between 6 and 8 hours, where the book has *pleier å* and *liker å* at 7.03 hours and reaches 440 verb phrases at 8 hours against the plan's 360; 29,229 after 8 hours.

### Unit 2, version C (`unit2.C.json`, 2)

The item set, the outside orders and the controls are those of A's and B's Unit 2 runs.

| Measure | Prediction |
|---|---|
| Hours to the end of Unit 2 | 16.6 (995 minutes) |
| S, VP, K, F at the end | 376,790; 636, 591, 278 |
| S at 10 / 20 h | plan 220,458 / 376,790; book 106,206 / 376,790 |
| J of the plan; of the book order; plan ÷ book | 162,979; 97,752 as recorded; 1.67 |
| J of the app order; level order | 119,145 (1.37); 122,136 (1.33), both as recorded |
| Sensitivity variants (plan ÷ book) | as fitted 1.67; no fixed lesson cost 1.09 (152,261 against 139,933); no reading, practice or exam time 1.63; forms free 1.82: all faster |
| Size check | pass: longest 1.3 at 35 |
| Order problems; words in the graph; warm-up | plan 0, pass; pass; pass |
| Book order as the plan; random order, seed 1 | fail: 93,297 against 93,859; 72,100 against 85,131, as recorded |
| Verdict | **PASS** |

### Audit and record (predicted)

- `audit.mjs nb unit1.C.json 1`: Reading 1 and the examples of Unit 1, 0 words not known.
- `audit.mjs nb unit2.C.json 2`: Reading 2 (22 lines, 273 words) and the examples of Units 1 and 2, 0 words not known.
- After `runs.json` lists both C runs: `verify nb --record`, then `verify nb`: REPRODUCED, 6 runs; the A and B records unchanged.

## Version C: results (each unit run once at 11:33 UTC, after `freeze-check.mjs` printed `freeze ok: 24 files match FREEZE.md`; output kept in scratchpad `nbC/run-u1.txt` and `run-u2.txt`, recorded in `EXPECTED.txt`)

```
ACCEPTANCE Unit 1: FAIL   (content/nb/orders/unit1.C.json; reference: book order, no written course; cf = 1.25; c0 19.8, cw 1.25, cp 2.63, 25.0 min every 10)
  pass  J over the first 8.1 h (to the end of Unit 1) beats the book order: 40213 vs 20346
  FAIL  every sensitivity variant faster than the book order: as fitted: faster; no fixed lesson cost: SLOWER; no reading, practice, exam time: faster; forms free (cf = 0): faster
  pass  no lesson over 35 first-pass minutes: none (longest 1.3, 35 min)
  pass  order problems not above the book order: 0 vs 8
  pass  every listed word in the graph: 0 not found
  pass  the first lesson teaches only warm-up words: yes
  pass  negative controls fail: book order as the plan FAIL (J 16465 vs 16625); random order, seed 1 FAIL (J 17871 vs 18190)
  end of Unit 1: plan 8.1 h, S 156228, VP 451, K 345, F 182 | book at the same hours: S 81026, VP 304, K 265, F 162
  plan 40213, book 20346 (1.98), duolingo 32485 (1.24), level 21261 (1.89)
  lesson 1.7 (the modal lesson): W 10, F 4, P 4, first pass 31, charged 47.8

ACCEPTANCE Unit 2: PASS   (content/nb/orders/unit2.C.json; same costs)
  pass  J over the first 16.6 h (to the end of Unit 2) beats the book order: 162978 vs 97752
  pass  every sensitivity variant faster than the book order: as fitted: faster; no fixed lesson cost: faster; no reading, practice, exam time: faster; forms free (cf = 0): faster
  pass  no lesson over 35 first-pass minutes: none (longest 1.3, 35 min)
  pass  order problems not above the book order: 0 vs 9
  pass  every listed word in the graph: 0 not found
  pass  the first lesson teaches only warm-up words: yes
  pass  negative controls fail: book order as the plan FAIL (J 93297 vs 93859); random order, seed 1 FAIL (J 72100 vs 85131)
  end of Unit 2: plan 16.6 h, S 376790, VP 636, K 591, F 278 | book at the same hours: S 317602, 160 words, VP 636, K 498, F 238
  plan 162978, book 97752 (1.67), duolingo 119145 (1.37), level 122136 (1.33)
```

The runs were made with `--why --lessons` and without `--series`, so they print no S by study hours; the predicted S at 2.5, 5, 7.5, 10 and 20 hours is not scored.

| Measure | Predicted | Run | Score |
|---|---|---|---|
| Unit 1: hours; S, VP, K, F | 8.1; 156,228, 451, 345, 182 | the same | HIT |
| Unit 1: J plan; book; plan ÷ book | 40,209; 20,328; 1.98 | 40,213; 20,346; 1.98 | HIT |
| Unit 1: app | 32,454 (1.24) | 32,485 (1.24) | HIT |
| Unit 1: sensitivity variants | no fixed lesson cost slower (0.87), the rest faster | the same (the run prints no ratio) | HIT |
| Unit 1: size; the modal lesson | pass, longest 1.3 at 35; modal lesson 31 | the same | HIT |
| Unit 1: what the run charges the modal lesson | "nine words, four forms and four patterns" | ten words, four forms, four patterns (47.8 minutes, the hand count's figure) | MISS on the word count in the text: *i* was left out of the prose; the hand count charged all ten, so no number above moves |
| Unit 1: order problems, words, warm-up | plan 0, pass | 0 vs 8, pass | HIT |
| Unit 1: book order as the plan | fails, J about equal, gap 0.5 to 1.2% | fails, 16,465 against 16,625 (1.0%) | HIT |
| Unit 1: random order, seed 1 | fails, 17,861 against 18,008, the least sure line | fails, 17,871 against 18,190 | HIT |
| Unit 1: verdict | FAIL on the sensitivity check alone | FAIL on the sensitivity check alone | HIT |
| Unit 2: hours; S, VP, K, F | 16.6; 376,790, 636, 591, 278 | the same | HIT |
| Unit 2: J plan; book; plan ÷ book | 162,979; 97,752; 1.67 | 162,978; 97,752; 1.67 | HIT |
| Unit 2: app; level | 119,145 (1.37); 122,136 (1.33) | the same | HIT |
| Unit 2: sensitivity variants | all faster, no fixed lesson cost 1.09 | all faster | HIT |
| Unit 2: size, order problems, words, warm-up | pass, plan 0 | pass, 0 vs 9 | HIT |
| Unit 2: controls | 93,297 against 93,859; 72,100 against 85,131 | the same | HIT |
| Unit 2: verdict | PASS | PASS | HIT |

### Audit and record

- `audit.mjs nb unit1.C.json 1`: Reading 1, 14 lines and 158 words, 0 not known; it shows 17 of the 20 patterns listed by then (not shown: the present paradigm, which has no detector, *må* and *pleier å*); examples of Unit 1, 129 lines and 736 words, 0 not known. HIT.
- `audit.mjs nb unit2.C.json 2`: Reading 2, 22 lines and 273 words, 0 not known, 28 of 31 patterns; examples of Units 1 and 2, 329 lines and 1,976 words, 0 not known. HIT.
- `runs.json` lists `unit1.C.json 1` and `unit2.C.json 2` after the four A and B runs. `verify.mjs nb --record` ("recorded 6 runs"), then `verify.mjs nb`: `REPRODUCED: all 6 runs match EXPECTED.txt`. The diff of `EXPECTED.txt` only adds C's 22 lines. HIT.
- `node --test content/nb/orders/*.test.mjs`: 11 pass.

### Why C's Unit 1 fails "no fixed lesson cost": the backward chain (on the hand count, which matched every printed number above to within 0.2%)

1. **Outcome.** With no fixed cost a lesson, C's Unit 1 window is 9.86 hours. J is 39,248 for the plan and 44,963 for the book order, 0.87. The plan is 56,344 sentence-hours short, an average S 5,714 lower over the window (`nbC/chainC1.out`).
2. **What the last stage would need.** The book's J over that window depends only on the item set and the window. Counted on A's Unit 1 items it is 25,219; on B's, 41,211; on C's, 44,981 (`nbC/bookitems.py`). C's own J counts only what C has taught, so on A's items C would lead the book, 39,248 to 25,219 (1.56).
3. **One stage back: why the book's J rises with the item set.** C's Unit 1 lists 22 more words and 5 more patterns than A's: A's Unit 2 lessons on *pleier å* and *har lyst til å*, the definite plural and the possessives, and the modals *må* and *skal*. Every one of them joins the item set, and LearnNoW teaches most of them early: *skal* and the definite plural in chapter 3, *pleier å* and *har lyst til å* in chapter 6. Under this variant the book order has 440 verb phrases at 8 hours against C's 360, and 170 to 231 fillers in slots between 5 and 6 hours against C's 66 to 132.
4. **Where the plan's own S trails.** The four modals arrive at 4.83 hours, against 3.84 to 5.56 in the book and 8.65 to 9.28 in B, so the modal frames are no longer behind. The gap builds after them: 8,079 sentence-hours from 4 to 6 hours, 20,378 from 6 to 8, 29,229 after 8. The modal lesson is charged 69.7 minutes under this variant (ten words and four forms at 3.04, four patterns at 7.54), and C teaches *pleier å* at 7.72 hours and *liker å* at 8.92, where the book teaches both at 7.03.
5. **What the learner gets.** Counted on one item set (`nbC/abc.py`, made after the runs, not predicted), C is ahead of A and of B at the end of every version's Unit 1 and at the end of Unit 2, under all four variants: 1.18 to 1.40 times A's J and 1.05 to 1.24 times B's.

What the chain finds: C's Unit 1 fails because the comparison grows with what C teaches. Moving three Unit 2 lessons and two modals into Unit 1 adds their LearnNoW chapters to Unit 1's item set, and the textbook teaches those early, so the book's J over Unit 1 under this variant rises by 78% (25,219 to 44,981), while C's J is 35% above A's on the same items. The part that would have to change is Unit 1's content (A's Unit 2 lessons kept out of Unit 1, where rule 3's ranking put them) or the rule that sets Unit 1's item set from the lessons it lists. Neither is changed: C is the last version.
