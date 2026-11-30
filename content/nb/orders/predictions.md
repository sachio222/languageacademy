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
