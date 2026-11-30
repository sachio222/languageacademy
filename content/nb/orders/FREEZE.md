# Comparison rules frozen for Norwegian Unit 2

Norwegian Unit 1 passed the acceptance run only after two comparison rules changed between its failing and its passing run: the cognates of the pair file became known from the start, and the textbook order came to follow LearnNoW's chapter word lists. Unit 2 is the blind test of the method on new material. The rules it is scored by were fixed on 2026-11-30 at 09:44 UTC, before any Unit 2 lesson was planned, and none of the files below changes until the Unit 2 run is recorded in `predictions.md` and `EXPECTED.txt`.

- Commit: `8f6c707e086e2372655564e0b9fbad549a27c1b4` (course-main), with no uncommitted change in any file listed here.
- What may change before the run: the Norwegian pack's word data (`word-list.json`, `headwords.json`, `forms.json`, `paradigms.json`, `constructions.json`), which says what each word and pattern is and does not decide how an order is scored, and the order file `unit2.json` with its predictions.
- What may not change: every file listed below. That covers the acceptance tools, both outside orders, the pack's run settings and the cognate list.

`freeze-check.mjs` in this folder reads the list below and stops with exit 2, naming each file, when any file is missing or its sha256 differs. `run-unit2.mjs` runs that check and then the acceptance run; it refuses to score Unit 2 when the check fails. `freeze-check.test.mjs` holds both to this.

## Frozen files (sha256, path from the repository root)

```
ad646424ff27c9aa18df0b3b1fea083f6397aaa5a2ef5920b7f856c267a53ea0  scripts/plan/accept/accept.mjs
14ac9a6a8576a15d7e292345703352133543081c870e4253219420d5bb1ade76  scripts/plan/accept/audit-book.mjs
1a4e67bddec79d22522960c230d0df340ca41641add7691a26bc301da6a031e3  scripts/plan/accept/audit.mjs
9fd1739332bd7f9f7bf615b4bc784f2fba88da7e076d0a85e1f44ea0fbb1e450  scripts/plan/accept/base.mjs
243265601ba4f4d9bce194a62e092eec1aed0a5793634a1a24369fc885406f41  scripts/plan/accept/book.mjs
68e73a22f184d4dae560d96cc70dda75fc7db50a15156daaa1f55a51233a7021  scripts/plan/accept/guide-sweep.mjs
05e31b6a05e10db99ba8b8ffe4439ea2a69abbaad0034e7209f0a620e40dd428  scripts/plan/accept/guides.mjs
91f8fae1d7deb46fc6a57d204793ca6e562dcfb3725c8a13b37a9275ef24d4dc  scripts/plan/accept/new-language.mjs
7a8f46ae9f6b9ec66243b9e6d9b5b5d021b93fcc9e3c718feaa74a0ba9aaff26  scripts/plan/accept/pack-check.mjs
9d1a2969c9ccab2aea76c97aab4af6075d90c2559079c23212d4463fbe9fbf00  scripts/plan/accept/pack-contract.mjs
1d590890ad8042146e757cf5bfe20acd7308d4a1aa9153471185c65fff47a9d6  scripts/plan/accept/pack.mjs
66f7479f66a28fa3b506d4a9aa9cdfd0650a08f337841e287e4a1e2d7f3030bd  scripts/plan/accept/resolve.mjs
be8c367a11fb8feeca089b5b1fdb938cf1612246657c33b975f9e58d8385851b  scripts/plan/accept/reuse.mjs
3573cf6acd89cd23e9d15ae723dfa97c0a988af4c985086448347a56e6e4bb3d  scripts/plan/accept/score.mjs
f32103c030f607289ea905c0580028679a2eecf23dda085009cfc53d8e989286  scripts/plan/accept/sha-list.mjs
a78cbb93b1a0e2854fafc26d9eb9de2822bd19dc044f977557a3306a93c62240  scripts/plan/accept/trace-loads.mjs
e1d59e0b80d91a40481e93c238916def40bb685451be3e65257c8be703784578  scripts/plan/accept/verify.mjs
7f420de7200fded52269f185f908e657d6a54074a77f683e0a8cd5d9f9560438  curriculum-graph/languages/nb/baselines/app.json
cc95cd79175aaeb105b98c4c17614e95ce9f5bee3c553f774cdde9d40cdb171b  curriculum-graph/languages/nb/baselines/book.json
73d1c71215aed47b22776726bc109ba990a481457a5d53b4b70ec362635ea5f8  curriculum-graph/languages/nb/settings.json
ce65e9825559cfdc9a11751d1393731953cbfb594452e8db24f1f0d326860933  curriculum-graph/pairs/en-nb/cognates.json
```

The same lines can be checked by hand from the repository root: copy the block into a file and run `shasum -a 256 -c <file>`.

## What the freeze does not hold

The two outside orders place a word only where LearnNoW's chapter lists or duome.eu's skill lists named a headword the pack held on 2026-11-30. A word the pack gains for Unit 2 has no move in either file, so both outside orders teach it where the level-by-level rule puts it: after every listed word, by frequency. That is the rule as frozen; the Unit 2 record says which new words LearnNoW's lists name, and in which chapter.

# Second freeze, 2026-11-30 at 10:46 UTC: the outside orders cover their whole sources

The first freeze above stays as the record of what Unit 2's first scored run was judged by. `freeze-check.mjs` now checks only the newest list, the one below.

**Why it changed.** The book and app orders were limited to words in the graph; they now cover their whole sources. Under the first freeze, a row of LearnNoW or duome.eu that named a word the pack did not hold placed nothing, so none of Unit 2's 98 words and none of its new patterns had a place from the book, although LearnNoW lists 82 of those words and names the object pronouns, *skal* and the definite plural in chapter 3. A comparison order has to come from its source by one rule, whatever the plan contains.

**What changed, and nothing else.**

- Every word of LearnNoW's twelve chapter vocabularies and of duome.eu's skills 1 to 62 that the pack lacked was added to the pack's word list, each sourced to its row: 1,302 words, from 288 headwords to 1,590. The row rule is the one written in `predictions.md` before the first word moves were built; it now reads every row. Proper names and phrases still name no word.
- `baselines/book.json` and `app.json` were rebuilt from those lists by `baseline-words.mjs`; `baselines-cover.test.mjs` checks that every listed word reads to a headword and sits at the first chapter or skill that lists it. The source lists, as parsed from the pages on 2026-11-30, are in `sources/`.
- Every pattern of the pack was checked against LearnNoW's twelve grammar lists and moved where a list first names it, with the list title and the line of the grammar page that shows it (22 moves added to the 15 frozen ones). The app file's rule, a marker word in a skill's list, was applied to every pattern with its marker words fixed first (13 moves added to the 10).
- Ten spellings the new homographs share are now written with their headword in the order files (`jobber [jobbe]`, `norsk [norsk]`, `engelsk [engelsk]`, `hjem [hjem]`, `tre [tre]`, `drikker [drikke]` in Unit 1; `fly [fly]`, `møte [møte]`, `møter [møte]`, `snø [snø]` in Unit 2), so each of the 358 listed spellings reads to the same headwords as before (checked spelling by spelling).

Not changed: the acceptance tools, the run settings, the cognate list, the plan's lessons. Commit `6ebb986` (course-main) plus the uncommitted files named above.

## Frozen files (sha256, path from the repository root)

```
ad646424ff27c9aa18df0b3b1fea083f6397aaa5a2ef5920b7f856c267a53ea0  scripts/plan/accept/accept.mjs
14ac9a6a8576a15d7e292345703352133543081c870e4253219420d5bb1ade76  scripts/plan/accept/audit-book.mjs
1a4e67bddec79d22522960c230d0df340ca41641add7691a26bc301da6a031e3  scripts/plan/accept/audit.mjs
9fd1739332bd7f9f7bf615b4bc784f2fba88da7e076d0a85e1f44ea0fbb1e450  scripts/plan/accept/base.mjs
243265601ba4f4d9bce194a62e092eec1aed0a5793634a1a24369fc885406f41  scripts/plan/accept/book.mjs
68e73a22f184d4dae560d96cc70dda75fc7db50a15156daaa1f55a51233a7021  scripts/plan/accept/guide-sweep.mjs
05e31b6a05e10db99ba8b8ffe4439ea2a69abbaad0034e7209f0a620e40dd428  scripts/plan/accept/guides.mjs
91f8fae1d7deb46fc6a57d204793ca6e562dcfb3725c8a13b37a9275ef24d4dc  scripts/plan/accept/new-language.mjs
7a8f46ae9f6b9ec66243b9e6d9b5b5d021b93fcc9e3c718feaa74a0ba9aaff26  scripts/plan/accept/pack-check.mjs
9d1a2969c9ccab2aea76c97aab4af6075d90c2559079c23212d4463fbe9fbf00  scripts/plan/accept/pack-contract.mjs
1d590890ad8042146e757cf5bfe20acd7308d4a1aa9153471185c65fff47a9d6  scripts/plan/accept/pack.mjs
66f7479f66a28fa3b506d4a9aa9cdfd0650a08f337841e287e4a1e2d7f3030bd  scripts/plan/accept/resolve.mjs
be8c367a11fb8feeca089b5b1fdb938cf1612246657c33b975f9e58d8385851b  scripts/plan/accept/reuse.mjs
3573cf6acd89cd23e9d15ae723dfa97c0a988af4c985086448347a56e6e4bb3d  scripts/plan/accept/score.mjs
f32103c030f607289ea905c0580028679a2eecf23dda085009cfc53d8e989286  scripts/plan/accept/sha-list.mjs
a78cbb93b1a0e2854fafc26d9eb9de2822bd19dc044f977557a3306a93c62240  scripts/plan/accept/trace-loads.mjs
e1d59e0b80d91a40481e93c238916def40bb685451be3e65257c8be703784578  scripts/plan/accept/verify.mjs
6ba629bf7d41e70f99b778f6a31edf7ce4234eb3eecfe60bf8daf7703c49cfab  curriculum-graph/languages/nb/baselines/app.json
6875321925ff590b42ff10c929ecf126612de2bf4389fbd68f814219cacf5eff  curriculum-graph/languages/nb/baselines/book.json
73d1c71215aed47b22776726bc109ba990a481457a5d53b4b70ec362635ea5f8  curriculum-graph/languages/nb/settings.json
ce65e9825559cfdc9a11751d1393731953cbfb594452e8db24f1f0d326860933  curriculum-graph/pairs/en-nb/cognates.json
920ef351f30a897cb8c93dd65adc25243e278620b0f610723eda4cd5ba4ce70c  content/nb/orders/sources/learnnow-vocabulary.tsv
4e67348554bdb0d4fd0157c0db139343978b86f8a64431aaffcc311a53991059  content/nb/orders/sources/duome-skills-1-62.tsv
727ddb8f34fa8586f51de1967bc44695571f25beb65753af1137cbd16bbd1778  content/nb/orders/baseline-words.mjs
```

The pack's word data may still change (a homograph needs its own id, a form is corrected); the word moves are written into `book.json` and `app.json`, so a later change to the pack moves no frozen word unless those files are rebuilt, and `baselines-cover.test.mjs` fails if a listed word stops reading.
