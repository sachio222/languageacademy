# How a course is planned

A Language Academy course is planned whole, on paper, before any unit is written: every unit, with every word of every lesson, every guide and every reading. This page gives the method a plan follows in any language, what a plan holds, and how it is checked. French specifics are in `PLANNING-FRENCH.md`.

## The goal, and how a plan is scored

The course may start slowly, and then it speeds up much faster than a textbook. A plan is judged by one number: how many sentences the learner can say at equal study hours, against today's course with the same items. Every size limit below is a limit, never the goal. A plan that passes every limit and is slower is wrong.

The items are fixed: the words and patterns the course teaches. Only their order changes. For a lesson *l*:

```
minutes     t(l) = c0 + cw·|W(l)| + cf·|F(l)| + cp·|P(l)|,  plus u every e lessons (reading, practice, exam);
            a guide 10 min, plus cw for each word and cf for each form it lists
time        T_k  = Σ_{i≤k} t(l_i) + u·⌊k/e⌋
verbs       Vc_k = { v known : a present form of v, or a present paradigm that covers v, is taught by lesson k }
phrases     VP_k = Σ_{p ∈ P≤k with a verb slot} |{ v ∈ Vc_k : p accepts v }|
                   (a frame with a verb of its own in Vc_k, such as vouloir or aller + infinitive, takes every known verb)
complements K_k  = Σ_{p ∈ P≤k with another slot and no verb of its own} |{ w ∈ W≤k ∪ Free : p accepts w }|
frames      F_k  = Σ_{p ∈ P≤k whose own verb is in Vc_k} |{ w ∈ W≤k ∪ Free, not a verb : p accepts w }|   (c'est, il y a + noun)
sentences   S_k  = VP_k · (1 + K_k) + F_k
score       J_H(L) = (1/H) ∫₀ᴴ S_L(t) dt
fill        η(l) = |W(l)| / (12 − |F(l)|)
```

*W(l)* is the new headwords of the lesson, *F(l)* its new spelled forms, *P(l)* its new patterns, *Free* the words open from the start (Reference pages and cognates). A noun on its own is no sentence: with no verb the learner can conjugate, *S* counts only frames. Every spelled form is a new word to a beginner and is charged where a vocabulary table first lists it, in every order: irregular forms (*suis*, *vais*), regular forms (*parle*, *livres*), and the forms of Reference and cognate verbs. *c0*, *cw*, *cp*, *u* and *e* are fitted by `plan:speed` on the written lessons, and *cf = cw*. *η* says how much of a lesson's room teaches new words; its 12 is the lesson size the plan worked to until 2026-11-29, kept as a yardstick, and it limits nothing.

**Two kinds of minutes.** *t(l)* is study minutes: the first pass through a lesson plus the reviews that follow, fitted on the written lessons. It times *S* and *J* and nothing else; by it a lesson of 12 new words takes about 60 minutes. The size limit below is in first-pass minutes, which the course's time estimator gives for a lesson written to its recipe (`scripts/content/prep/time.mjs`, with `content/<lang>/recipes/time.json` and `lesson.json`); by it the first pass of the same lesson takes about 31 minutes. The fitted minutes cannot check the size limit, and the first-pass minutes are never used for the score.

A pattern counts the known words of its open slot, and only once what it needs is known: its patterns, and its own words. A relative clause counts the nouns it can follow, after the learner knows its pronoun (*qui*, *que*, *dont*); a headless relative (*ce que*) follows no noun and counts verbs. The slots are in `curriculum-graph/languages/fr/method-roles.json`, the needs in the graph, and `scripts/plan/test/fr-slots.test.mjs` holds them to each pattern's label.

`plan:speed` still prints its older measure, reach, in which a noun alone counts, and the method rule's order under it. Neither decides a plan.

**A unit is accepted only when all of these hold**, measured by the acceptance run with every input frozen (repo commit, costs, item set). The run is `scripts/plan/accept/accept.mjs <lang> <order.json> <unit>` in the course repository (for French, `node accept.mjs <order.json> <unit>` from `unit-plans/accept/` runs the same tool): Units 1 to the unit come from the order file, later units are today's course less what the order moved earlier, and words the plan adds to unwritten lessons are held in the same place in both. It prints PASS or FAIL and exits non-zero on FAIL.

- *J* from the start to the unit's last lesson is higher than today's course over the same hours;
- *J* over the first 50 and 100 hours is higher than today's, judged once the planned units reach those hours (before that, later units are still today's);
- it is faster under four cost variants: as fitted, no fixed lesson cost, no reading, practice or exam time, and forms free;
- every hard limit holds, and there are no more order problems than in today's course;
- every word it lists is in the graph, or is added to it.

**Before every run, the expected numbers are written down in `unit-plans/accept/predictions.md`, and the result under them.** A result more than 10% off stops the work until the miss is explained; two misses in a row go to Jake. A unit gets at most two revisions to pass; then the numbers and the reason go to Jake. The acceptance run must pass the locked Units 1 and 2 and must reject the Units 3 to 10 withdrawn on 2026-11-28; if it does not, the run is broken. A planning agent gets this page and the acceptance run, and returns the run's output verbatim; it is rerun before anything is accepted. A unit is shown to Jake with its numbers on the first line.

How Units 3 and 4 were planned, with their exact orders, the recorded cause of each lesson and the corrections behind them: `unit-plans/WORKED-EXAMPLES.md`.

## Order of work

1. Plan every unit up to the level the course aims for, one unit at a time, each accepted by the acceptance run before the next is planned.
2. Check the order: every word taught once, every pattern taught before it is used, common words before rare ones.
3. Read the plan from start to finish as a learner would, and fix what does not make sense.
4. Lock the plan. Units are then written in order, one at a time.

Tests are not planned in detail at this stage. A practice set and an exam get one line each.

## The method

- **A warm-up opens every course.** The first lesson teaches words the learner already knows from common knowledge: French *bonjour*, *merci*, *café*; Spanish *hola*; Japanese *sayonara*, *arigatō*; German *danke schön*; Chinese *xièxie*; Arabic *inshallah*. It sets common ground before anything is built on it. The plan keeps it as written and never re-plans it.
- **Structure first, with the words that fill it.** Each lesson adds the piece with the largest gain in sentences, and the frequent words that fill its slots, so every later word fits every pattern at once.
- **Review is built in.** A lesson uses only what came before it and reuses what the last lessons taught. There is no separate review track.
- **Words are taught where they are first used.** A new word gets a card in the module that first uses it. Every spelled form is a new word to a beginner (*suis*, *es* and *est* are three) and counts toward the lesson's size; a verb's forms are subcards of the verb. Each word is taught once in the whole course.
- **Common words first.** The course runs generally from more common words to less common ones, unit by unit. A common word of a higher level may come before a lower level is reached.
- **Guides teach.** A guide may explain a pattern first or gather what lessons showed, and what it teaches counts. A lesson never depends on something only a guide says. The plan records what every guide teaches: its rule, the patterns it teaches first, the patterns it gathers from earlier lessons, and any word no lesson teaches. The acceptance run counts a pattern from the guide when no earlier lesson lists it, and charges the guide for each word and form it lists. No guide is credited with nothing (`accept/guide-sweep.mjs`).
- **Readings are lessons.** Every unit ends with a reading, then a practice set and an exam that teach nothing. A reading uses at least 70% of the patterns known by then, and its table teaches the words it uses that are not taught yet.
- **Readings come in four kinds.** A story; an article on a custom, a piece of history or a place; an exposition with no characters or plot; and a reading where a character learns alongside the reader. Most units keep a story. About one reading in three is another kind, more often once the learner can follow an article.
- **Every reading has a type.** A type names the human situation a reading is about: a new place, a friendship, a family celebration, cultures meeting, what the country is known for. The list is shared by every language, in `scripts/plan/reading-types.json`, and each part of a reading names one. A type is separate from the kind: a mystery can be told as a story or as news articles.
- **A type is a guide to the feel, not a rule.** A French reading on the Vikings who settled Normandy, a Spanish one on the Moors in al-Andalus and a Swedish one on the Sami and the settlers of the north are all one type, cultures meet. Each language tells its own country's instance. Its plan may also pick a different type at that point when the culture has a better fit with a similar feel: what the country is known for can be French philosophy, German engineering or Italian food; a national celebration can be the 14th of July, the Day of the Dead or Midsummer. The plan says why in one line (`type_note`). No reading is ever translated or adapted from another language's course, and no plan is required to match another plan's type at the same point.
- **Real situations.** Each unit has one setting: a cast, places, and real things to get done. The learner finishes each unit able to do something observable.
- **The country is part of the course.** Units carry the country's history and customs where their settings hold them. A lesson carries a two-line note where a custom meets one of its words.
- **The lead is from the country.** The lead of each stretch of units is a native of the country, with a first name a beginner reads as from there. The people around the lead show the country as it is. A visitor may ask what a learner would ask; the text stays in the language as natives use it.
- **How people talk.** Dialogue uses the small words of speech and the short forms people say. Lessons seed them, and guides gather them. The learner uses the small words; slang is for recognition and is never asked for.
- **Framed prompts.** After the first unit, no bare sentence to translate. Prompts are situations, transformations and gap-fills.
- **Size.** A lesson, a reading or a practice set fits five days of light study at the smallest daily option, which is 35 first-pass minutes. The acceptance run measures a planned lesson with the course's time estimator: one row for every spelling the lesson lists, each form counted, one card for each pattern, and the Verb forms step when it teaches a verb's forms. A lesson of a locked unit that is over the limit is reported and does not fail the run, since it cannot change. There is no limit on the number of new words. The earlier limit of 12 was a working number, and the research found no best number of words for a lesson: set size matters little for retention when spacing is equal (Nakata and Webb 2016, among others). A unit exam fits one sitting: at most 35 items and 25 minutes. Work that does not fit becomes more lessons or more units. There is no cap on either.
- **Reuse.** Every new word comes back in a later lesson or reading at spaced intervals. What a learner keeps depends on spacing, retrieval and reuse. `accept/reuse.mjs` reports, for each unit, the share of its words that appear again in the examples or readings of the next three units, and lists the words that never come back.
- **No images until the stories are locked.** Readings are planned and written as text. A character's look is recorded in the cast list.

## What a plan holds

A plan is one file for each language, `content/<lang>/course-plan.json` in the code repository. Its format is `scripts/plan/schema/la-course-plan@1.json`. For each unit it gives:

- a title, and what the learner can do at the end;
- the setting: cast, places and situations;
- the history and customs the unit carries, and a sound focus;
- every module in order: its permanent key, its kind, its title, every word and pattern it teaches, its goal, the situation it opens and closes in, its first-pass minutes, and any culture note or spoken words;
- for a reading: its parts with the kind and type of each, its premise, the patterns it must use, its length, and what its questions ask;
- for a unit exam: its items, minutes and what it checks;
- notes on why the unit is built this way, and points to settle when it is written.

The plan also lists words the graph does not hold yet, each under the module that teaches it, and topics kept for the next level. Positions, word counts and the point where each level is reached are computed, never stored.

## How a plan is checked

`pnpm plan:check` checks the whole plan against the written course and the language graph:

- each word is taught once, and not again after the written course teaches it;
- every word and pattern is in the graph, or the word is listed to be added;
- a pattern is taught, practised or required by a reading only when what it needs is known;
- every reading part names a type from the shared list;
- every module is within its size;
- each level is reached by the unit the plan names.

When the machine has a frequency list for the language, the check also prints how common each unit's typical new word is, as a band. Frequency values are kept out of every course file.

The same tools make the readable plan (`pnpm plan:md`), the course page with every word and its meaning (`pnpm plan:page`), the planned module files (`pnpm plan:stubs`) and one writer brief for each module (`pnpm plan:brief <unit>`). `scripts/plan/README.md` in the repository says how to run them and what a new language supplies.
