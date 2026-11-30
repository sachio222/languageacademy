# Shared-code changes the Norwegian pack forced

Stage (c) of the any-language design asks for a pack with no change to shared code. Norwegian needed three. None is
applied; each has a test here that fails until the change is made. The tests sit outside `scripts/graph/test/` and
`scripts/plan/test/`, so `pnpm graph:test` and `pnpm plan:test` do not run them.

| Test | Shared file | Change |
|---|---|---|
| `add-words-neuter.test.mjs` | `scripts/graph/add-words.mjs` | `GENDERS` gains `n`, so the word builder takes an et noun. Until then the pack builds through `scripts/graph/nb/build-words.mjs`. |
| `pair-kind-sound.test.mjs` | `scripts/graph/pairs.mjs` | `COGNATE_KINDS` gains `sound` (design section 4.7). Until then the pair file records the guide words as `close` with `by: "sound"`. |
| `book-cognates-known.test.mjs` | `scripts/plan/accept/book.mjs` | The run with no written course reads the pair file and counts its cognates as known from the start in every order, as the course-mode run does (`base.mjs`). Until then the Lesson 4 guide is charged as 101 taught words and fails the 35-minute size check. |

Run them with `node --test scripts/graph/nb/shared-changes/`.
