# How Units 3 and 4 were planned (worked examples)

Units 3 and 4 of the French course were re-planned on 2026-11-28 and both pass the acceptance run (`accept/accept.mjs`). This page keeps their lesson orders exactly as built, the recorded cause of each lesson, and the corrections that shaped how they were built. A later unit is built by the same loop (part D). Scoring and acceptance are in `PLANNING-METHOD.md`; the unit write-ups are in `units-1-12.md`; predictions and results are in `accept/predictions.md`.

## A. The orders, as written in the generators

`accept/gen-unit3.mjs` (writes `unit3.json`; Units 1 and 2 come from `withdrawn.json`):

```js
const L = (lesson, title, spellings, patterns = [], extra = false, readingOf) => ({ unit: 3, lesson, title, extra, spellings, patterns, ...(readingOf ? { readingOf } : {}) });
const unit3 = [
  L(1, 'Contractions: *au*, *du* and places', 'du, au, aux, travail, école, gare, bureau, magasin, marché, boulangerie, toilettes, pain', ['fr:cx:contraction.de', 'fr:cx:contraction.a', 'fr:cx:article.partitive']),
  L(2, '*aller*, and what you are going to do', 'aller, vais, vas, allons, allez, vont, y (*on y va*, *allons-y*), gauche (*à gauche*), droite (*à droite*), près (*près de*), pied (*à pied*)', ['fr:cx:frame.aller-infinitive', 'fr:cx:chunk.on-y-va', 'fr:cx:chunk.vas-y', 'fr:cx:chunk.allons-y']),
  L(3, '*venir*', "venir, viens, vient, venons, venez, viennent, d' (*d'où*), pays, fête, plaisir (*avec plaisir*), loin"),
  L(4, '*parler*, and every verb in -er', 'parle, parles, parlons, parlez, parlent, français, anglais, langue, mot, phrase, lentement, vite', ['fr:cx:verb.er.present']),
  L(5, 'Guide: Silent -ent', ''),
  { ...lockedPartir.find((l) => l.lesson === 6) },
  { ...lockedPartir.find((l) => l.lesson === 7) },
  L(8, 'Verbs like *parler*: what you like to do', 'aimer, regarder, chercher, trouver, travailler, manger, jouer, écouter, donner, rester, habiter, danser', ['fr:cx:frame.aimer-infinitive']),
  L(9, 'Guide: Verb patterns', ''),
  L(10, 'Object pronouns', 'me, voici, là, déjà, souvent, toujours, parfois, tous, jours (*tous les jours*)', ['fr:cx:pronoun.direct-object', 'fr:cx:adverb.placement']),
  L(11, 'My, your, his and her', 'mes, ton, ta, tes, son, ses, père, mère, frère, sœur, fils, fille', ['fr:cx:possessive.adjective']),
  L(12, 'Our, your, their', 'notre, nos, votre, vos, leur, leurs, famille, parents, mari, grand-père, grand-mère'),
  L(13, 'Mine and yours', 'mien, mienne, tien, tienne, sien, sienne, nôtre, vôtre, clés, valise, place, manteau', ['fr:cx:possessive.pronoun']),
  L(14, 'Reading 3: La Première Page', '', [], true, '2024-02-03-reading3'),
  L(15, 'Unit 3 Practice', '', [], true),
  L(16, 'Unit 3 Exam', '', [], true),
];
```

Lessons 6 and 7 are copied unchanged from `withdrawn.json`, where they read:

```json
{"unit":3,"lesson":6,"title":"*partir*, and when you leave","extra":false,"spellings":"partir, pars, part, partons, partez, partent, demain, aujourd'hui, ce soir, bientôt, tard","patterns":[],"readingOf":null}
{"unit":3,"lesson":7,"title":"In a little while, before and after","extra":false,"spellings":"moment, tout, heure, suite, après, avant, en, vacances, m', suffit","patterns":[],"readingOf":null}
```

`accept/gen-unit4.mjs` (writes `unit4.json`; Units 1 to 3 come from `unit3.json`):

```js
const L = (lesson, title, spellings, patterns = [], extra = false, readingOf) => ({ unit: 4, lesson, title, extra, spellings, patterns, ...(readingOf ? { readingOf } : {}) });
const unit4 = [
  L(1, 'At the café and the shop', 'excusez-moi, monsieur, madame, journée (*bonne journée*), soirée (*bonne soirée*), nuit (*bonne nuit*), beaucoup (*merci beaucoup*), gentil (*c\'est gentil*), voudrions (*nous voudrions*), carafe (*une carafe d\'eau*), juste (*juste un café*), délicieux', ['fr:cx:chunk.excusez-moi']),
  L(2, 'Numbers 30 to 100, and prices', 'trente, quarante, cinquante, soixante, soixante-dix, quatre-vingts, quatre-vingt-dix, cent, euro, euros, coûter (*ça coûte combien ?*), cher'),
  L(3, '*devoir*', 'devoir, dois, doit, devons, devez, doivent, argent, crédit (*carte de crédit*), heures (*à six heures*), midi, tôt, rendez-vous'),
  L(4, '*faire*', 'faire, fais, fait, faisons, faites, font, courses (*faire les courses*), cuisine, sport, temps (*quel temps fait-il ?*, *de temps en temps*), matin, week-end', ['fr:cx:chunk.de-temps-en-temps']),
  L(5, 'Guide: Masculine or feminine from the ending', ''),
  L(6, 'What you did: the past with *avoir*', 'hier, dernier, dernière, rien, jamais, personne, vu, eu, été, pu, voulu, fini', ['fr:cx:ptcp.er', 'fr:cx:ptcp.ir', 'fr:cx:ptcp.re', 'fr:cx:passe-compose.avoir', 'fr:cx:neg.ne-personne']),
  L(7, 'More verbs like *parler*', 'penser, passer, demander, rentrer, entrer, marcher, montrer, oublier, rencontrer, préparer, inviter, porter'),
  L(8, '*revenir*, and where you have been', 'revenir, reviens, revient, revenons, revenez, reviennent, semaine, prochain, prochaine, retour (*de retour*), partout (*quelque part*), nulle (*nulle part*)', ['fr:cx:chunk.quelque-part', 'fr:cx:chunk.nulle-part']),
  L(9, 'Reading 4: La nouvelle époque de Marie', '', [], true, '2024-03-30-reading-4'),
  L(10, 'Unit 4 Practice', '', [], true),
  L(11, 'Unit 4 Exam', '', [], true),
];
```

Unit 4 version A differed in three lines: Lesson 2 listed `coûte (*ça coûte combien ?*)`; Lesson 4 listed `temps (*quel temps fait-il ?*)` with no pattern; Lesson 8 was `L(8, '*revenir*, and next week', 'revenir, reviens, revient, revenons, revenez, reviennent, semaine, prochain, prochaine, mois, retour (*de retour*)')`. Unit 3 passed as first written.

## B. Recorded cause of each lesson

Sources: `units-1-12.md` (planned Unit 3 and 4 sections, "Why it is faster"; withdrawn Unit 3 and 4 sections, "Why" and "Changes"), the memory files, `accept/predictions.md`, and the session transcript (cited by line number). Where a planned lesson repeats a withdrawn lesson's words, the cause given for those words in the withdrawn section is cited.

Unit 3

- 3.1 Contractions: "*au* and *à la* need places to point at, and *venir* and *aller* reuse those places right after" (withdrawn Unit 3, Why); same words as withdrawn Lesson 1. *pain* added here: cause not recorded.
- 3.2 *aller*: "*aller* + infinitive is taught with *aller* ... every verb the learner knows becomes a plan ... The withdrawn plan taught *aller* without it" (Unit 3, Why); fillers: "going somewhere needs distance and direction" (withdrawn Unit 3, Why). Its place before *venir*: cause not recorded.
- 3.3 *venir*: "the fillers say where someone comes from and where they are asked to come" (withdrawn Unit 3, Why); "*revenir* and its six forms leave Unit 3 for Unit 4" (Unit 3, Why). Its place after *aller*: cause not recorded.
- 3.4 *parler* and -er: "The -er present comes here, from Unit 4 ... The same endings conjugate the 33 other -er verbs the learner already has from the Reference pages and the cognates" (Unit 3, Why); transcript 3598: "the biggest gain is the regular *-er* present, which would make about 34 verbs the learner already knows conjugable now rather than in Unit 4". *français*, *anglais*, *lentement*: "languages, and how well or slowly someone speaks, fill *parler* at once" (withdrawn Unit 4, Why, Lesson 6). *langue*, *mot*, *phrase*, *vite*: cause not recorded.
- 3.5 Guide: Silent -ent: "The Silent -ent guide moves to Unit 3, after *venir*" (Unit 2, Changes); "after *veulent*, *peuvent*, *voient* and *viennent*, the learner has four verbs that show the pattern" (withdrawn Unit 3, Why). Its place after 3.4 rather than straight after *venir*: cause not recorded.
- 3.6 *partir*, and when you leave: locked by Jake, copied unchanged (gen-unit3.mjs comment "locked: partir, and when you leave"; transcript 887, Jake: "Yep, lock that"); it replaced a lesson with "one word card, partir" (transcript 831).
- 3.7 In a little while, before and after: Jake's words, transcript 856 ("add the expression for soon. In a little while ... after this before that") and 878 ("I'm leaving right now ... the indignant female leaving a bad date"); locked.
- 3.8 Verbs like *parler*: "Lesson 8 is the -er verbs' own lesson, with *aimer* + infinitive ... Its twelve verbs are common and pleasant. Today's Unit 3 fillers *cacher*, *mentir*, *pleurer* and *casser* are not used" (Unit 3, Why); transcript 3537: those fillers break "the positive-start rule". Its place after the *partir* lessons: cause not recorded.
- 3.9 Guide: Verb patterns: today's Unit 3 holds this guide (transcript 3531, "Understanding Verb Patterns"). Its place and content: cause not recorded.
- 3.10 Object pronouns: "frequency words give the pronoun whole sentences to sit in" (withdrawn Unit 3, Why); "Time Adverbs is removed. Units 2 and 3 now teach *toujours*, *souvent*, *parfois*, *déjà*" (withdrawn Unit 4, Changes). `adverb.placement` came with today's Time Adverbs lesson (transcript 3591); its move to 3.10: cause not recorded.
- 3.11 My, your, his and her: "family is what people most often say *mon*, *ta* and *ses* about"; split because "Reading 2's table already teaches *mon*, *ma* and *sa*, which leaves 12 new forms and no room for fillers" (withdrawn Unit 3, Why and Changes).
- 3.12 Our, your, their: "the plural owners fit the wider family" (withdrawn Unit 3, Why).
- 3.13 Mine and yours: "belongings give *le mien* something to claim"; "keeps the singular forms only" (withdrawn Unit 3, Why and Changes).
- 3.14 Reading 3: transcript 3598: "Reading 3 keeps its object pronouns, possessives and the *venir*, *aller* and *partir* verbs in Unit 3"; "Reading 3 uses *viens*, *vais au*, *mon*, *ton*, *ses*, *le mien*, *le tien* ... all are taught before it" (Unit 3, Why).
- 3.15 Practice and 3.16 Exam: "Every unit ends with a reading, then a practice set and an exam that teach nothing" (PLANNING-METHOD.md, The method).
- Left out of Unit 3: Putting It Together "teaches no new spelling, so it is removed" (withdrawn Unit 3, Changes); *revenir*, *chatte*, *chienne*, *rien*, *jamais*, *ceci*, *cela* and twelve Reference forms move to Unit 4 (Unit 3, Why).

Unit 4

- 4.1 At the café and the shop: "the unit is set in a Paris café, so the polite words arrive with the things people ask for there" (withdrawn Unit 4, Why); transcript 3876: "I'm building Unit 4 around the café setting". *délicieux* is used by Reading 4 (Unit 4, Why); its move into 4.1, and *pain*'s move out to 3.1: cause not recorded.
- 4.2 Numbers 30 to 100, and prices: "the unit's goal is to ask the price" (withdrawn Unit 4, Why); numbers above 20 "move to the unit where prices first come up" (Unit 2, Changes). *coûter* replaced *coûte* in version B because "*coûte* was read as the noun *coût*" (transcript 3899).
- 4.3 *devoir*: "*devoir* takes every verb the learner knows ... its second meaning, to owe, uses Lesson 2's prices" (withdrawn Unit 4, Why); Reading 4 uses *dois*, *argent*, *carte de crédit*, *six heures* (Unit 4, Why). Its place before *faire*, the reverse of the withdrawn plan: cause not recorded.
- 4.4 *faire*: "*faire* takes the nouns of daily life, and its fillers are what people most often say they do" (withdrawn Unit 4, Why). `chunk.de-temps-en-temps` was added in version B (predictions.md: "Prediction B (nulle part etc. placed, coûter fixed, de temps en temps)"); today's Time Adverbs lesson carried it (transcript 3591), and that lesson is removed (Unit 4, Why).
- 4.5 Guide: Masculine or feminine from the ending: "it comes after four lessons of new nouns, so the learner has plenty of *un* and *une* to sort" (withdrawn Unit 4, Why).
- 4.6 The past with *avoir*: "The past with *avoir* comes here, from Unit 5: every verb the learner can conjugate gets a past ... and the negations Unit 2 taught get their words" (Unit 4, Why); transcript 3876: "the passé composé with avoir moves up from Unit 5". *rien* and *jamais* arrive from Unit 3's moved list; `neg.ne-personne` came with today's Everyday Nouns (transcript 3591). Its place sixth: cause not recorded.
- 4.7 More verbs like *parler*: "twelve more common -er verbs, each a verb the learner can say at once in the present, the past and after *aller*, *vouloir* and *aimer*" (Unit 4, Why). Choice of the twelve: cause not recorded.
- 4.8 *revenir*, and where you have been: moved from Unit 3 (Unit 3, Why); "coming back pairs with leaving" (withdrawn Unit 3, Why, Lesson 8). Version A failed with "NEW ORDER PROBLEM fr:cx:neg.nul before fr:cx:chunk.nulle-part" (transcript 3909): "I cut today's place-words lesson, which dropped *nulle part*" (transcript 3915). Version B added *partout*, *quelque part*, *nulle part* and their chunk patterns, and sent *mois* to Unit 5. Its place last: cause not recorded.
- 4.9 Reading 4: transcript 3876: "Reading 4 now covers devoir, paie, argent and the other listed vocabulary without any past tense or faire"; "all are taught by Lesson 9 or in its table. It uses no past" (Unit 4, Why).
- 4.10 Practice and 4.11 Exam: as 3.15 and 3.16.
- Left out of Unit 4: two Negation lessons, Time Adverbs, Location Adverbs and Everyday Nouns "are removed as in the withdrawn plan"; *aimer*, *chercher*, *trouver* and *parler* "are already taught in Unit 3, so the four lessons the withdrawn plan gave them are not needed"; *mois* and twelve unplaced words with thirteen Reference forms move to Unit 5 (Unit 4, Why).

## C. Corrections that shaped how units are built, in time order

- 2026-11-25: a lesson fits about five days of light study; oversized work becomes more lessons or units (memory `feedback_lesson_size.md`).
- 2026-11-26: each new word leans on what came before and supports what comes next, ahead of "taught before used" (memory `feedback_builds_on_prior.md`).
- 2026-11-28, earlier session: verbs get their own intro; fillers are non-verbs by default, not an absolute ban (memory `feedback_verbs_own_intro.md`).
- Plan the course whole, not lesson by lesson; "Our course is allowed to start slower, but it speeds up much faster" (transcript 224; memory `project_replan_units_1_12.md`).
- Lesson 1, the warm-up, is never touched (transcript 511; memory `feedback_warmup_lesson_sacrosanct.md`).
- Every spelled form is a word to a beginner (transcript 572; memory `feedback_every_form_is_a_word.md`).
- Early fillers are positive, not *malade* or *triste* (transcript 604; memory `feedback_positive_start.md`).
- Units 1 and 2 and the two *partir* lessons locked by Jake, with his words in the *partir* lessons (transcript 856, 878, 887, 931; `units-1-12.md`).
- Units 3 to 10, planned by subagents to the size caps and never measured, were measured slower than today's course and withdrawn (transcript 1884, 2105; memory `feedback_measure_before_good.md`; `units-1-12.md` withdrawn note).
- No cap of two guides a unit: Jake, "no one say no more than 2 fucking guides" (transcript 2132, answering transcript 1881).
- Jake asked for "MATHEMATICAL FUNCTIONS ... LOSS ... SYSTEMATIC INSRUCTIONS ... FAILSAFES" (transcript 2338): scoring spec, acceptance run proved on locked Units 1 and 2 (PASS) and withdrawn Units 3 to 10 (FAIL), prediction before every run (transcript 2371; PLANNING-METHOD.md).
- Measure's ideal order corrected: relative clauses count nouns and need their pronoun word (predictions.md, "slot fix"; memory `project_replan_units_1_12.md`); then `dont` and `où` needs corrected after review (predictions.md; transcript 3332).
- Rule weighed by slots: prediction missed by +20%, explained, no change to plans (predictions.md).
- Reach replaced by sentences S: "a noun on its own no longer counts" (transcript 3516; predictions.md, "sentence measure"; PLANNING-METHOD.md: reach and rule "Neither decides a plan"). Today's S at 25 h missed its window; explained as guessed magnitudes, no change (predictions.md).
- Unit 3 version A: J missed by +117%, explained (more verb-slot patterns and three infinitive frames than counted); second miss in a row, so it went to Jake (predictions.md).
- Regular forms charged to the plan only made locked Unit 2 fail a variant; withdrawn, then regular forms charged in both orders where first listed, and a plan guide costs 10 minutes (predictions.md; transcript 3615, 3664).
- Jake asked for velocity (transcript 3805): sentences per hour showed Unit 3 behind today past 45 hours; hour-by-hour readout added and the caveat written into Unit 3 (transcript 3824, 3831, 3846).
- Unit 4 version A: 50-hour ratio missed (explained: later units still today's, 15 dropped words take two extra lessons) and one new order problem; version B placed *nulle part*, *quelque part*, *partout*, listed *coûter* and added *de temps en temps*; `accept.mjs` gained the ending rule that reads *nulle* as *nul* (predictions.md; transcript 3899, 3909, 3915, 3933).
- Unit 5 version A: S missed by -19%, explained (*avoir besoin de* + noun counts as a frame, F); 46 dropped words led to a lunch-and-dinner lesson and `defer` (predictions.md; compaction summary, transcript 4119).
- Slang is for recognition: Unit 5 slang sent to the slang and verlan guides (gen-unit5.mjs comment; PLANNING-METHOD.md, How people talk; transcript 1198). No message from Jake setting this was found.
- Baselines: textbook and Duolingo orders scored "same method", with no help to the books (transcript 4142, 4422, 4439, 4484); textbook prediction missed by -82% and was rebuilt on Edito A1's unit positions (predictions.md).
- Jake: "What you have NOW is what works" and "use the same methods" (transcript 4567, 4595): this page records the orders and causes instead of new rules.

## D. The loop, as it was run

1. Read the withdrawn proposal for the unit, today's modules for the unit and the next, and the unit's reading (transcript 3530 to 3582 for Unit 3; 3855 to 3869 for Unit 4).
2. Write `accept/gen-unitN.mjs`, which reads `unit(N-1).json` (Unit 3 read `withdrawn.json`) and adds the unit with `L(lesson, title, spellings, patterns, extra, readingOf)`; run `node gen-unitN.mjs > unitN.json`.
3. Write the prediction in `accept/predictions.md`: end hours, VP, K, S, J against today, PASS, and from Unit 4 the 50-hour ratio.
4. Run `node accept.mjs unitN.json N` from `accept/`, with `--why` for order problems and `--series 100` for sentences by hour.
5. Record HIT or MISS under the prediction. A miss is explained in one line; a FAIL is fixed in the generator as the next version, with a new prediction, and run again. After a change to the run itself, rerun `withdrawn.json 2` (must PASS) and `withdrawn.json 10` (must FAIL).
6. Write the unit into `units-1-12.md`: numbers on the first line, lesson table, why it is faster, what the reading uses, and words moved to the next unit.
