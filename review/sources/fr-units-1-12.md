# Units 1 to 12: the re-plan

Units 1 to 12 were written in 2024, before the course was planned whole, and were patched one lesson at a time. This file re-plans them under `PLANNING-METHOD.md` and the teaching-method report (`reports/2026-11-24-teaching-method/`). Nothing here is written into the course yet. Locked parts are written to the plan file in the code repository once all twelve units are planned.

**Accepted units** (each passes `accept/accept.mjs`, passes `accept/unit-audit.mjs` (Unit 5's unlisted forms were carried into Unit 6 and are placed there, except the conditionals of *devoir* and *faire*, which Unit 8 lists, and of *aller*, which Unit 10 lists, by the reviewer's ruling), and was drilled against Units 3 to 5; the drill notes are in `accept/predictions.md`): 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, and in `units-13-on.md` 13, 14, 15. After the conditional move (2026-11-29), every one of these units passes every check of the run, the no-fixed-lesson-cost variant included. Locked by Jake: 1, 2, and Unit 3's *partir* lessons.

**Numbers rerun on 2026-11-29, after the final drill fixes.** The run now places a written module of a still-planned unit in its plan slot, so Readings 14 and 15 fall in their own units; Unit 8 no longer lists *ans*, Unit 10 lists *aient*, and Readings 7, 8, 10, 11, 14 and 15 were corrected, so a unit's reading, practice set and exam take 54.5 minutes in the run. Every number in the units below comes from that rerun (`accept.mjs unitN.json N --series 100 --why`, `unit-audit.mjs` and the no-fixed-lesson-cost variant, outputs in scratchpad `finalfix/after/`): the first lines, the sentence counts, VP, K and F, the hours, the variant ratios, the 10-hour marks and the audit counts. Every check passes.

**Guides credited, and the size limit now in time (2026-11-29).** Every guide's row now says what the guide teaches, from `accept/guides.fr.json`, and `accept/guide-sweep.mjs` fails if a row reads "none". One guide moves numbers: the Unit 9 guide on the past with *être* shows the pluperfect with *être*, so the run counts that pattern from Unit 9 Lesson 5, where it counted it from Unit 15 Lesson 5. J rises by 0.4% to 1.5% in Units 9 to 15, and Units 3 to 8 are unchanged. The check "no lesson over 12 spellings" is now "no lesson over 35 first-pass minutes", measured by the course's time estimator (`PLANNING-METHOD.md`, Size, and "Two kinds of minutes"). Locked Unit 2 Lesson 4 (*vouloir*) takes 37 minutes by it; the run reports that lesson and does not fail on it. A new report, `accept/reuse.mjs`, gives the share of each unit's words that come back in the next three units. Runs: scratchpad `guidescap/out/after2/`; the prediction and result are in `accept/predictions.md`.

**Lessons cut to 35 minutes (2026-11-29).** Unit 3 Lesson 2 (*aller*), Unit 5 Lesson 4 (the imperfect of *être* and *avoir*) and Unit 9 Lesson 2 (*il faut*) each listed 12 spellings and 4 patterns and teach a verb's forms, which the estimator counts once as rows and once in the 4-minute Verb forms step: 37 minutes. From each, two words moved to another lesson of the same unit whose sentences use them: *à gauche* and *à droite* went to Unit 3 Lesson 1, with the places a visitor asks for; *génial* and *toute* to Unit 5 Lesson 6, the evening out; *chaleur* and *dehors* to Unit 9 Lesson 8, the imperfect of weather and habits. The three lessons now take 35 minutes, and the lessons that took the words take 35, 33 and 34. Every word is still taught once, and Units 3 to 15 pass every check of the run. The unit hours did not change, plan J moved by under 0.05% in every unit, and one ratio moved at two decimals (Unit 8 over the first 50 hours, 1.29 to 1.30). The versions before are kept as `accept/gen-unit3.pre-trim.mjs`, `gen-unit5.pre-trim.mjs` and `gen-unit9.pre-trim.mjs`; runs in scratchpad `trim/after/`; the prediction and result are in `accept/predictions.md`.

## Rules this re-plan follows

- **The goal is speed, scored as `PLANNING-METHOD.md` sets out: sentences reached at equal study hours, against the method rule. A unit is accepted only by the acceptance run.** The limits below are limits.
- The warm-up lesson (Famous Words & Greetings) is kept as written. It sets common ground from words the learner already knows.
- Every spelled form is a new word: *suis*, *es* and *est* are three words. A lesson fits 35 first-pass minutes, every form counted (`PLANNING-METHOD.md`, Size). Until 2026-11-29 the limit was 12 spellings a lesson, and the lessons below were sized to it.
- Every guide's row says what the guide teaches: its rule, then how the run credits it. The rows come from `accept/guides.fr.json`.
- Each structural piece arrives with the words that fill it, so every lesson leaves the learner able to say new sentences the same day.
- Early fillers and examples are positive.
- Verbs keep their own lessons; no verb is added to another verb's lesson as a filler.
- A word is taught where it is first used, once.
- A reading uses at least 70% of the patterns known by then (`PLANNING-METHOD.md`). The rule applies to the readings written for this plan, Readings 14 and 15. The readings written in 2024 are kept as approved stories, and their coverage is low: Reading 11 18%, Reading 13 43%, and Readings 3 to 5 between 36% and 57%. Raising it means extending those readings later.

## Unit 1 (locked by Jake, 2026-11-28)

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Famous Words & Greetings | bonjour, bonsoir, merci, oui, non, s'il vous plaît, pardon, au revoir, voilà, café, bon, bien, salut | 13, kept as written |
| 2 | Core Pronouns | je, tu, il, elle, nous, vous, ils, elles, on | 9 |
| 3 | *être* | être, suis, es, est, sommes, êtes, sont, c'est, ici, heureux, sympa, calme | 12 |
| 4 | Numbers 1 to 10 | un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix | 10 |
| 5 | Articles, with first nouns | une, le, la, l', les, livre, chat, maison, ami, amie, homme, femme | 12 |
| 6 | Guide: Cognates | Many French words are English words with the same or nearly the same spelling, said the French way and kept with their article: *un restaurant*, *un hôtel*, *une banque*, *une idée*. It teaches 212 cognates a learner reads on sight, among them *restaurant*, *hôtel*, *cinéma*, *musée*, *banque*, *chocolat*, *croissant*, *moment*, *idée*, *question*, *difficile*, *différent*, *adorer*, *arriver*, *changer*, *continuer*. They need no card, and the run counts them as known from the first lesson in every order, so the guide adds no pattern and no charged word. | guide, 212 |
| 7 | *avoir* | avoir, j'ai, as, a, avons, avez, ont, chien, voiture, enfant, jour | 11 |
| 8 | Plurals | des, livres, chats, maisons, chiens, voitures, enfants, amis | 8 |
| 9 | Guide: Liaison | A final consonant that is silent on its own is said when the next word starts with a vowel sound (*les amis*, *vous avez*, and *ils ont* against *ils sont*), and *le*, *la* and *je* drop their vowel there (*l'ami*, *j'ai*). It teaches a sound rule and no new word; it gathers elision, which Lesson 3 lists. | guide |
| 10 | Basic Connectors | et, mais, ou, aussi, très, content, contente, grand, grande | 9 |
| 11 | Reading 1 | same story; every noun it uses is taught earlier in the unit | |
| 12 | Unit 1 Practice | none | |
| 13 | Unit 1 Exam | none | |

Changes from the written unit:

- Articles move before *avoir*, so *avoir* has things to have (*j'ai un chien*).
- Numbers 1 to 10 come in as a breather after *être*. Unit 2's numbers lesson starts at *onze*.
- The Basic Nouns lesson is removed; its nouns are taught in Articles and *avoir*. *chose* moves to where a lesson first needs it.
- *chatte* and *chienne* are dropped: both are vulgar slang in everyday French.

## Unit 2 (locked by Jake, 2026-11-28)

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Numbers 11 to 20 | onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt, zéro, ans | 12 |
| 2 | Guide: Negation | *ne … pas* goes round the verb (*je ne suis pas*), *un*, *une* and *des* become *de* after it (*je n'ai pas de chat*), and *plus*, *rien* or *jamais* takes the place of *pas*. It teaches five patterns first, and the run counts them from here: *ne … pas*, *pas de*, *ne … plus*, *ne … rien* and *ne … jamais*. *ne*, *n'*, *pas* and *plus* are Reference words, counted as known in every order; *rien* and *jamais* are listed, and paid for, in Unit 4 Lesson 6. | guide |
| 3 | This and that | ça, ce, cet, cette, ces, va (*ça va*), porte, table, sac, photo | 10 |
| 4 | *vouloir* | vouloir, veux, veut, voulons, voulez, veulent, voudrais, te (*s'il te plaît*), quelque, chose, encore, maintenant | 12 |
| 5 | At the café and the hotel | thé, verre, eau, carte, addition, billet, chambre, clé | 8 |
| 6 | *pouvoir* | pouvoir, peux, peut, pouvons, pouvez, peuvent, peut-être, sûr (*bien sûr*), accord (*d'accord*) | 9 |
| 7 | *voir* | voir, vois, voit, voyons, voyez, voient, là-bas, mer, ville, plage | 10 |
| 8 | Question Words | que, quoi, qui, où, quand, comment, pourquoi, combien, quel, quelle, qu' | 11 |
| 9 | Guide: Questions | Any statement becomes a question in three ways: *est-ce que* in front (*Est-ce que tu as un chat ?*), a rising voice (*Tu as un chat ?*), or the verb and its pronoun swapped (*As-tu un chat ?*). It gathers the three question patterns Lesson 8 lists and adds when to use each; no new word. | guide |
| 10 | Prepositions | avec, dans, sur, sous, devant, derrière, entre, à, de, pour, chez | 11 |
| 11 | Stressed Pronouns | moi, toi, lui, eux, plus (*moi non plus*), ensemble, seul, seule | 8 |
| 12 | Describing people | petit, petite, jeune, beau, belle, bel, bonne, joli, jolie, autre | 10 |
| 13 | Old and new | nouveau, nouvelle, nouvel, vieux, vieille, vieil, belles, vieilles | 8 |
| 14 | Reading 2: Rendez-vous en Normandie | same story; table: mon, ma, sa, en Normandie | |
| 15 | Unit 2 Practice | none | |
| 16 | Unit 2 Exam | none | |

Changes from the written unit:

- Numbers split: 1 to 10 in Unit 1, 11 to 20 here, 21 to 100 move to the unit where prices first come up.
- Demonstratives, *ça* Survival Phrases and Determiners + Nouns become one lesson, This and that; Determiners + Nouns becomes its exercises. *ceci* and *cela* become a note. *porte* moves here from Prepositions.
- *vouloir* splits in two (about 17 words with its forms); *chose* is taught here, where it is first used.
- *pouvoir* and *voir* get fillers that are not verbs. *ville* moves from Reading 2's table to *voir*; *là-bas* moves from Unit 4.
- Prepositions come before Stressed Pronouns, so *avec moi*, *chez toi* work.
- Adjectives split in two (about 16 words).
- The Silent -ent guide moves to Unit 3, after *venir*, so Unit 2 holds two guides.

## Unit 3 (planned 2026-11-28, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit3.json 3`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences the learner can say, averaged over the first 29.5 study hours (J), 513,033 against today's course's 217,938 (2.35 times; 2.39 before the pass); against the same items in a book order (Édito A1) 4.32 times, and in a Duolingo order 6.23 times; at the end of the unit 2.36 million against 0.55 million; faster under all four cost variants (no fixed lesson cost: 2.23 times); no lesson takes more than 35 first-pass minutes; order problems 21, as today; every word in the graph. Behind today at 20 hours (267,094 sentences against 281,083).** Lessons 6 and 7 are the locked *partir* lessons, unchanged.

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Contractions: *au*, *du* and places | du, au, aux, travail, école, gare, bureau, magasin, marché, boulangerie, toilettes, pain, gauche (*à gauche*), droite (*à droite*) | 14 |
| 2 | *aller*, and what you are going to do | aller, vais, vas, allons, allez, vont, y (*on y va*, *vas-y*, *allons-y*), près (*près de*), loin, pied (*à pied*) | 10 |
| 3 | *venir* | venir, viens, vient, venons, venez, viennent, d' (*d'où*), pays, fête, plaisir (*avec plaisir*) | 10 |
| 4 | *parler*, and every verb in -er | parle, parles, parlons, parlez, parlent, français, anglais, langue, mot, peu (*un peu*), lentement, vite | 12 |
| 5 | Guide: Silent -ent | With *ils* and *elles* the verb ends in -ent, which is written and never said: *ils veulent*, *ils peuvent*, *ils voient*, *ils viennent*, *ils parlent*. It teaches a sound rule and no new word; it gathers the -er present, which Lesson 4 lists. | guide |
| 6 | *partir*, and when you leave | partir, pars, part, partons, partez, partent, demain, aujourd'hui, ce soir, bientôt, tard | 11, locked |
| 7 | In a little while, before and after | moment, tout, heure, suite, après, avant, en, vacances, m', suffit | 10, locked |
| 8 | Verbs like *parler*: what you like to do | aimer, regarder, chercher, trouver, travailler, manger, jouer, écouter, donner, rester, habiter, danser | 12 |
| 9 | Guide: Verb patterns | In the present, the *je*, *tu*, *il* and *ils* forms of a verb sound alike, *nous* takes -ons and *vous* takes -ez; *être*, *avoir* and *aller* keep their own forms (*sont*, *ont*, *vont*). It gathers the -er present (Lesson 4) across the verbs of Lessons 2 to 8; no new word. | guide |
| 10 | Object pronouns | me, voici, là, déjà, souvent, toujours, parfois, tous, jours (*tous les jours*) | 9 |
| 11 | My, your, his and her | mes, ton, ta, tes, son, ses, père, mère, frère, sœur, fils, fille | 12 |
| 12 | Our, your, their | notre, nos, votre, vos, leur, leurs, famille, parents, mari, grand-père, grand-mère | 11 |
| 13 | Mine and yours | mien, mienne, tien, tienne, sien, sienne, nôtre, vôtre, clés, valise, place, manteau | 12 |
| 14 | Reading 3: La Première Page | same story; table: rouge, jaune; the book titles and Café de la Paix are glossed as names | |
| 15 | Unit 3 Practice | none | |
| 16 | Unit 3 Exam | none | |

Why it is faster:

- **The -er present comes here, from Unit 4.** Lesson 4 teaches the endings on *parler*, which the learner already has from the Reference pages. The same endings conjugate the other -er verbs the learner already has from the Reference pages and the cognates: *adorer*, *visiter*, *voyager*, *aider*, *arriver*, *changer*, *continuer* and more. One lesson makes all of them verbs the learner can say: *je visite*, *vous voyagez*, *nous continuons*. The Lesson 4 card carries two spelling notes: a verb in -ger or -cer keeps its sound before -ons (*nous voyageons*, *nous commençons*), and *préférer* writes *è* before a silent ending (*je préfère*). *je préfère* and *tu préfères* are taught whole in Unit 13, Lesson 3.
- ***aller* + infinitive is taught with *aller*** (Lesson 2): every verb the learner knows becomes a plan, *je vais voir la mer*, *on va visiter le marché*. The withdrawn plan taught *aller* without it.
- **Lesson 8 is the -er verbs' own lesson**, with *aimer* + infinitive: *j'aime danser*, *tu aimes jouer ?*, *j'adore voyager*. Its twelve verbs are common and pleasant. Today's Unit 3 fillers *cacher*, *mentir*, *pleurer* and *casser* are not used.
- *revenir* and its six forms leave Unit 3 for Unit 4, with *chatte*, *chienne*, *rien*, *jamais*, *ceci* and *cela*, which locked Units 1 and 2 do not place. Twelve forms of Reference words that today teaches in Units 1 to 3 go with them. Unit 4's plan places all of these.

**Not yet faster past 45 hours.** With Units 4 on still today's, the plan's sentences (S) at 50 hours are 0.90 of today's (6.09 million against 6.76 million), and 0.86 at 100 hours; J over the first 50 hours is 1.16 times today's, and over the first 100 hours 0.88. Unit 3 runs 5 hours longer than today's, and today's later lessons keep their fixed cost after their -er verbs moved here. Unit 4's plan must win that time back; the 50- and 100-hour checks decide it.

Reading 3 uses *viens*, *vais au*, *mon*, *ton*, *ses*, *le mien*, *le tien*, *l'* and *le* as object pronouns, and *part*; all are taught before it. The audit (`accept/unit-audit.mjs unit3.json 3`) finds 78 of its 83 words taught; the five others are *ma* and *sa* (Reading 2's table), *comte* and *lieues* (the book titles) and *paix* (Café de la Paix).

Each lesson's place and fillers (causes from `WORKED-EXAMPLES.md` part B and the withdrawn Unit 3; where neither records one, the cause the order shows):

- 1: *au* and *à la* need places to point at, and *aller* and *venir* reuse those places right after (withdrawn Unit 3). *pain* fills the lesson's third pattern, the partitive *du*. A visitor who asks where a place is gets *à gauche* or *à droite* for an answer, so the two directions sit with the places (moved here from Lesson 2 to keep Lesson 2 within 35 minutes, 2026-11-29): *Il est au bureau. Elle est à l'école. Du pain, s'il vous plaît ! Les toilettes ? C'est à gauche. La boulangerie est à droite.*
- 2: *aller* + infinitive comes with *aller*, so every verb the learner knows becomes a plan (Why, above), and going somewhere needs distance and a way to get there (withdrawn Unit 3); *loin* moved here from Lesson 3 in the drill (2026-11-29), beside *près*. It comes after Lesson 1, whose places and directions it uses: *Je vais à la gare. Je vais voir la mer. C'est loin ? Non, c'est près. On y va à pied ? La gare ? C'est à droite. On y va ? Allons-y ! Vas-y !*
- 3: the fillers say where someone comes from and where they are asked to come (withdrawn Unit 3). It comes after Lesson 1, whose places it uses, and before the Silent -ent guide, which uses *viennent*: *Il vient du travail. Tu viens à la fête ? Avec plaisir ! Vous venez de quel pays ?*
- 4: the -er present makes about 34 verbs the learner already has conjugable here rather than in Unit 4 (Why, above). Languages, and how well or slowly someone speaks, fill *parler* at once (withdrawn Unit 4, Lesson 6). *un peu* moved here from Unit 7 Lesson 1 in the drill, since *je parle un peu français* uses it. The cause for *langue*, *mot* and *vite* is not recorded: *Vous parlez anglais ? Je parle un peu français. Vous pouvez parler lentement, s'il vous plaît ? Tu parles vite ! C'est quel mot ? Le français est une belle langue.*
- 5: after *veulent*, *peuvent*, *voient* and *viennent*, the learner has four verbs that show the pattern (withdrawn Unit 3); the guide comes after Lesson 4, whose *parlent* it also uses.
- 6 and 7: locked by Jake, unchanged: *Je pars bientôt. Tu pars ce soir ? Nous partons tard.* Lesson 7 closes on a woman walking out of a bad date: *Tu es sympa mais non. Ça suffit. Je m'en vais ! Tu pars ? Maintenant ? Oui. Tout de suite. Au revoir !*
- 8: the -er verbs' own lesson, with *aimer* + infinitive; its twelve verbs are common and pleasant, and today's fillers *cacher*, *mentir*, *pleurer* and *casser* would break the positive start (Why, above). It comes after Lesson 4, whose endings it uses: *J'aime danser. Tu aimes jouer ? J'adore voyager.*
- 9: today's Unit 3 holds this guide; it comes after Lessons 4 and 8, whose verbs it uses.
- 10: frequency words give the pronoun whole sentences to sit in (withdrawn Unit 3); they come here because today's Time Adverbs lesson is removed (withdrawn Unit 4): *Je le vois souvent. Le voici ! Je te vois. Tu viens me voir ?*
- 11: family is what people most often say *mon*, *ta* and *ses* about. Reading 2's table already teaches *mon*, *ma* and *sa*, which leaves twelve forms and no room for fillers, so the possessives split in two (withdrawn Unit 3): *Mon frère est sympa. Ta sœur est là ? C'est son fils.*
- 12: the plural owners fit the wider family (withdrawn Unit 3): *Notre famille. Leurs parents. Votre mari.*
- 13: belongings give *le mien* something to claim, and only the singular forms are taught (withdrawn Unit 3): *C'est ta place ? Non, c'est la mienne. C'est le tien ?*
- 14 to 16: Reading 3 keeps its object pronouns, possessives and the verbs *venir*, *aller* and *partir* in Unit 3; the practice set and the exam teach nothing.

Every example word above is taught by its lesson (`exwall.mjs`, scratchpad `drill345/ex/ex3.txt`). The spelling notes on the Lesson 4 card name forms no lesson lists (*voyageons*, *commençons*, *préfère*); they show the rule and are not examples.

Withdrawn-plan fixes that still apply: the exercise rewrites listed under the withdrawn Unit 3 (*je te vois* and *il vous voit*; *C'est le tien ?*; *Avec qui tu veux aller ?*; places instead of *je viens avec ça*; *je viens de chez moi*), *tu viens me voir ?* as an Object Pronouns exercise, the Putting It Together sentences as exercises in Lessons 10 and 13, *Je me casse* for recognition only, and *aujourd'hui* out of Reading 3's table, since Lesson 6 teaches it.

Drill fixes (2026-11-29). An independent drill of Units 3 to 5 moved *loin* from Lesson 3 to Lesson 2 and added *vas-y* to Lesson 2's *y*; Lesson 4 now lists *un peu* where it listed *phrase*, a Reference word that cost nothing, so Unit 7 Lesson 1 no longer lists *peu*. The version before is kept in `accept/gen-unit3.pre-drill345.mjs`. Predicted before the run: 29.5 hours, 2.40 times today (`accept/predictions.md`); result 29.5 hours and 2.39, a hit.

Size trim (2026-11-29). Lesson 2 listed 12 spellings and 4 patterns and teaches *aller*'s forms: 37 first-pass minutes against 35. *gauche* and *droite* moved to Lesson 1, so Lesson 2 takes 35 minutes (10 spellings) and Lesson 1 35 (14 spellings, 3 patterns). The unit still ends at 29.6 hours; J went from 523,586 to 523,424 (2.39 times today, as before), and at 20 hours the plan has 268,055 sentences, where it had 266,133. Predicted before the run: hours unchanged, J within 0.1%, both lessons at 35 minutes; a hit. The version before is kept in `accept/gen-unit3.pre-trim.mjs`.

How it is measured (`PLANNING-METHOD.md`): a sentence needs a verb the learner can conjugate, so *S* = verb phrases × (1 + complements) + frames with their own verb (*c'est* + noun). Every spelled form is charged where it is first listed, in both orders: irregular forms, regular forms (*parle*, *livres*) and the forms of the Reference and cognate verbs (*suis*, *es*, *est*).

## Unit 4 (planned 2026-11-28, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit4.json 4`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences averaged over the first 37.5 study hours (J), 984,054 against today's 713,513 (1.38 times; 1.41 before the pass); against the same items in a book order (Édito A1) 3.29 times, and in a Duolingo order 5.39 times; at the end of the unit 3.68 million against 2.30 million; faster under all four cost variants (no fixed lesson cost: 1.18 times); no lesson takes more than 35 first-pass minutes; order problems 21, as today; every word in the graph. Behind today at 20 hours (267,094 sentences against 283,210) and at 35 hours (2.60 million against 2.66 million), and from 47.5 hours, but for 75 hours, while Units 5 on are today's: sentences (S) at 50 hours 0.92 of today's (7.02 million against 7.63 million), and 0.88 at 100 hours; J over the first 50 hours 1.13 times today's, over the first 100 hours 0.90.**

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | At the café and the shop | excusez-moi, monsieur, madame, journée (*bonne journée*), soirée (*bonne soirée*), nuit (*bonne nuit*), beaucoup (*merci beaucoup*), gentil (*c'est gentil*), voudrions (*nous voudrions*), carafe (*une carafe d'eau*), juste (*juste un café*), délicieux | 12 |
| 2 | Numbers 30 to 100, and prices | trente, quarante, cinquante, soixante, soixante-dix, quatre-vingts, quatre-vingt-dix, cent, euro, euros, coûter (*ça coûte combien ?*), cher | 12 |
| 3 | *devoir* | devoir, dois, doit, devons, devez, doivent, argent, crédit (*carte de crédit*), heures (*à six heures*), midi, tôt, rendez-vous | 12 |
| 4 | *faire* | faire, fais, fait, faisons, faites, font, courses (*faire les courses*), cuisine, sport, temps (*quel temps fait-il ?*, *de temps en temps*), matin, week-end | 12 |
| 5 | Guide: Masculine or feminine from the ending | The ending of a noun often gives its gender: -tion, -té and -ure are feminine (*une question*, *une université*, *une voiture*), and -ment, -age and -eau are masculine (*un moment*, *un garage*, *un château*). It teaches a rule on top of noun gender (Unit 1 Lesson 5) and no new word. | guide |
| 6 | What you did: the past with *avoir* | hier, dernier, dernière, rien, jamais, personne, vu, eu, été, pu, voulu, dû (*j'ai dû partir*) | 12 |
| 7 | More verbs like *parler* | penser, passer, demander, rentrer, entrer, marcher, montrer, oublier, rencontrer, préparer, inviter, porter | 12 |
| 8 | *revenir*, and where you have been | revenir, reviens, revient, revenons, revenez, reviennent, semaine, prochain, prochaine, retour (*de retour*), partout (*quelque part*), nulle part | 12 |
| 9 | Reading 4: La nouvelle époque de Marie | same story; table: problème, vie, meilleur, alors, autres, miam, paie, Fin; the park, district, café and crossroads are glossed as names | |
| 10 | Unit 4 Practice | none | |
| 11 | Unit 4 Exam | none | |

Why it is faster:

- **The past with *avoir* comes here, from Unit 5** (Lesson 6): every verb the learner can conjugate gets a past, *j'ai mangé au marché*, *tu as vu la mer ?*, and the negations Unit 2 taught get their words, *je n'ai rien vu*, *je n'ai jamais dansé*, *je n'ai vu personne*. The regular participles (*parlé*, *fini*) come from the endings; the irregular ones are counted as words, *dû* among them (*j'ai dû partir*). *aller*, *venir*, *partir*, *rester*, *arriver*, *entrer*, *rentrer* and *revenir* take *être*, taught in Unit 8.
- **Lesson 7 is twelve more common -er verbs**, each a verb the learner can say at once in the present and after *aller*, *vouloir* and *aimer*, and all but *entrer* and *rentrer* in the past with *avoir* (they take *être*, Unit 8).
- *aimer*, *chercher*, *trouver* and *parler* are already taught in Unit 3, so the four lessons the withdrawn plan gave them are not needed. Today's two Negation lessons, Time Adverbs, Location Adverbs and Everyday Nouns are removed as in the withdrawn plan (see its notes and the Ledger); *nulle part*, *quelque part* and *partout* go to Lesson 8.
- Reading 4 uses *dois*, *paie*, *argent*, *carte de crédit*, *six heures*, *jamais*, *personne*, *nous voudrions*, *gentil* and *délicieux*; all are taught by Lesson 9 or in its table. It uses no past. *le meilleur* (table) and *nous voudrions* (Lesson 1) are taught whole, before Unit 5 teaches the superlative and the conditional.
- Moved to Unit 5: *mois*, and twelve words today's Units 1 to 4 teach that this plan has not placed: *chatte*, *chienne*, *ceci*, *cela*, *rarement*, *vivre*, *main*, *tête*, *quelqu'un*, *espèces*, *tableau*, *art*, with thirteen forms of Reference words.

Each lesson's place and fillers (causes from `WORKED-EXAMPLES.md` part B and the withdrawn Unit 4; where neither records one, the cause the order shows):

- 1: the unit is set in a Paris café, so the polite words arrive with what people ask for there (withdrawn Unit 4). Reading 4 uses *délicieux*; the cause for moving it into this lesson, and *pain* out to Unit 3, is not recorded. *nous voudrions* is taught whole: *Bonjour, madame ! Une carafe d'eau, s'il vous plaît. Merci beaucoup, c'est gentil ! Juste un café, s'il vous plaît. C'est délicieux.* Culture notes: a French shopper says *Bonjour, madame* on walking in, and in a restaurant drinking water is free on request, with a sign that says so (service-public.gouv.fr, F22387).
- 2: the unit's goal is to ask the price, and the learner needs to understand the answer (withdrawn Unit 4). *coûter* is listed, not *coûte*, because the run read *coûte* as the noun *coût*: *Le pain ? Un euro. Ce n'est pas cher ! Ça coûte combien ? Cinquante euros.* Culture note: France has paid in euros since 2002.
- 3: *devoir* takes every verb the learner knows, and its second meaning, to owe, uses Lesson 2's prices (withdrawn Unit 4); Reading 4 uses *dois*, *argent*, *carte de crédit* and *six heures*. It comes after Lesson 2, whose prices it uses; the cause for putting it before *faire* is not recorded: *Je dois travailler demain. Je te dois combien ? Vingt euros. J'ai un rendez-vous à midi. Je dois partir tôt. Je peux payer avec ma carte ?*
- 4: *faire* takes the nouns of daily life, and its fillers are what people most often say they do (withdrawn Unit 4); *de temps en temps* came with today's Time Adverbs lesson, which is removed: *Je fais les courses le matin. Il fait beau ! Qu'est-ce que tu fais demain ? Je fais du sport de temps en temps.*
- 5: the guide comes after four lessons of new nouns, so the learner has plenty of *un* and *une* to sort (withdrawn Unit 4).
- 6: the past with *avoir* moves here from Unit 5 (Why, above). *rien* and *jamais* come from Unit 3's moved list, and *ne … personne* came with today's Everyday Nouns. *dû* replaced *fini* in the drill (2026-11-29): *fini* comes from the -ir participle rule on *finir*, a Reference verb, and a learner of *devoir* needs *j'ai dû* the same day. The lesson comes after Lessons 3 and 4, whose *dû* and *fait* it uses: *J'ai mangé au marché. Tu as vu la mer ? Je n'ai rien vu. Je n'ai jamais dansé. Je n'ai vu personne. J'ai dû partir. J'ai fait les courses. Samedi dernier, j'ai fini mon livre.*
- 7: twelve more -er verbs (Why, above); the choice of the twelve is not recorded. The lesson comes after Lesson 6, whose past it uses: *Je pense à toi. Tu passes chez moi ce soir ? Je demande l'addition. J'ai oublié mes clés ! J'ai rencontré Marie au marché. Je vous invite ! Je rentre tard.*
- 8: *revenir* moved here from Unit 3 (Unit 3, Why), and coming back pairs with leaving (withdrawn Unit 3). *quelque part*, *nulle part* and *partout* come from today's Location Adverbs lesson, which is removed; version A left them out and failed with an order problem (*ne … nul* before *nulle part*). *nulle part* is listed whole, one spelling as *nulle* was, so the lesson also teaches the noun *part* of *quelque part* and *nulle part* (today @51). Its place last is not recorded: *Je reviens tout de suite. Il revient la semaine prochaine. Je suis de retour ! Je ne trouve mes clés nulle part. Il y a des chats partout !*
- 9 to 11: Reading 4 uses *devoir*, *paie*, *argent* and the other words above, without the past or *faire*; the practice set and the exam teach nothing.

Every example word above is taught by its lesson (`exwall.mjs`, scratchpad `drill345/ex/ex4.txt`).

Withdrawn-plan fixes that still apply: the exercise rewrites listed under the withdrawn Unit 4, except the one for *J'ai trouvé ça hier* and *je ne mange jamais*, which no longer applies, since Unit 3 now teaches *trouver* and *manger* and Lesson 6 the past and *jamais*; the culture notes above; and Reading 4's two flagged lines (*au carrefour de l'Odéon*, and *Nous allons voir la femme ici*).

Drill fixes (2026-11-29). Lesson 6 lists *dû* where it listed *fini*, so Unit 9 Lesson 9 no longer lists *dû*. The version before is kept in `accept/gen-unit4.pre-drill345.mjs`. Predicted before the run: 37.5 hours, 1.41 times today; result 37.5 hours and 1.41, a hit.

## Unit 5 (planned 2026-11-28, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit5.json 5`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences averaged over the first 48.5 study hours (J), 1,777,461 against today's 1,332,642 (1.33 times; 1.35 before the pass); against the same items in a book order (Édito A1) 2.21 times, and in a Duolingo order 3.97 times; at the end of the unit 6.30 million against today's 4.10 million at its own end; faster under all four cost variants (no fixed lesson cost: 1.14 times); no lesson takes more than 35 first-pass minutes; order problems 21, as today; every word in the graph. Behind today at 20 hours (267,094 sentences against 285,337), and from 62.5 hours while Units 6 on are still today's (11.76 million against 12.87 million at 62.5 hours). Sentences (S) at 50 hours 1.09 times today's (6.45 million against 5.90 million), and at 100 hours 0.93; J over the first 50 hours 1.31 times today's, over the first 100 hours 0.96.**

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Breakfast: *il y a* and *du*, *de la* | croissant, croissants, baguette, beurre, lait, jus (*un jus d'orange*), orange, sucre, œufs, fruits, pomme, petit-déjeuner | 12 |
| 2 | *boire* | boire, bois, boit, buvons, buvez, boivent, vin, bière, bouteille, tasse, santé (*Santé !*), soif | 12 |
| 3 | Lunch and dinner | déjeuner, dîner, viande, poulet, poisson, légumes, frites, riz, pâtes, pizza, sel, poivre | 12 |
| 4 | How it was: *c'était*, *il y avait* | étais, était (*c'était*), étions, étiez, étaient, avais, avait (*il y avait*), avions, aviez, avaient | 10 |
| 5 | What you need: *avoir faim*, *avoir besoin de* | faim, raison, tort, envie (*avoir envie de*), chaud, froid, peur, sommeil, besoin (*j'ai besoin de partir*), mois, quelqu'un, faisait (*il faisait chaud*) | 12 |
| 6 | Verbs for an evening out | appeler, apporter, retrouver, raconter, chanter, dessiner, étudier, gagner, garder, fermer, monter, laisser, génial, toute (*toute la nuit*) | 14 |
| 7 | Guide: Which past? | The imperfect sets the scene and the passé composé says what happened: *J'avais faim et j'ai mangé une pomme.* It gathers the imperfect (Lesson 4) and the past with *avoir* (Unit 4 Lesson 6); no new word. | guide |
| 8 | More and less | moins, trop, tableau, tableaux, couleurs, peintre, peintures, étoiles, soleil, lumière, art, gens | 12 |
| 9 | Better and best | meilleure, meilleures, mieux, préféré, préférée, fromage, gâteau, glace, dessert, plat, tarte (*une tarte aux pommes*), pommes | 12 |
| 10 | Could and would like | pourrais, pourrait, pourrions, pourriez, pourraient, voudrait, voudriez, voudraient, aimerais, serveur, volontiers, terrasse (*en terrasse*) | 12 |
| 11 | Reading 5: La fée verte | same story; table: autour, dit, sourit, se, retrouvent (*ils se retrouvent*), appelle (*je l'appelle*), boisson (*leur boisson favorite*), fait voir (*elle fait voir des fées*, it makes you see fairies; taught whole), fées, vertes; Vincent van Gogh, Paul Gauguin and Arles are glossed as names; *absinthe*, *artiste*, *hôtel*, *continue* and *favorite* are glossed as cognates | |
| 12 | Unit 5 Practice | none | |
| 13 | Unit 5 Exam | none | |

Why it is faster:

- **The imperfect** (Lesson 4) gives every verb the learner can conjugate a second past, from the endings of *être* and *avoir*: *c'était sympa*, *il y avait du soleil*, *on dansait tard*. The Lesson 4 card says the imperfect stem is the *nous* form less -ons (*nous avons*, *j'avais*; *nous dansons*, *on dansait*), and *être* is the one exception (*j'étais*). Lesson 5 adds *il faisait chaud* (*nous faisons*).
- ***avoir besoin de* + infinitive** (Lesson 5) takes every verb the learner knows, and + noun every thing: *j'ai besoin de partir*, *j'ai besoin d'un café*.
- **The conditional** (Lesson 10) opens with *pourrais* and *voudrait*, in the shape *je voudrais* and the imperfect already gave, and the endings conjugate every verb: *j'aimerais voyager*, *on pourrait manger en terrasse*. One lesson, not the withdrawn plan's three. Correction (2026-11-28, found by `scratchpad/u6data/unit-audit.mjs`): the conditional forms today teaches in Unit 5 for *devoir* (*devrais*, *devrait*, *devrions*, *devriez*, *devraient*), *faire* (*ferais*, *ferait*, *ferions*, *feriez*, *feraient*) and *aller* (*irais*, *irait*, *irions*, *iriez*, *iraient*) are in no Unit 5 lesson. Neither are *bu* (of *boire*), *mangeons* or *paie*. The run charged their time, but no lesson lists them, and an earlier version of this line said they "come in a later unit" without placing them. *bu* and *mangeons* are listed in Unit 6 Lesson 13; *devrais* to *devraient* and *ferais* to *feraient* in Unit 8 Lesson 6 (the run charges them with *devoir* and *faire* in Unit 4, so the audit shows them unlisted in Units 5 to 7, by the reviewer's ruling); *irais* to *iraient* in Unit 10 Lesson 10. *paie* is taught by Reading 4's table.
- **Lesson 6 is twelve more common -er verbs**, including the ones Reading 5 uses (*appeler*, *apporter*, *retrouver*). Its card notes that *appeler* doubles its l before a silent ending: *j'appelle*, *il appelle*; *nous appelons*, *vous appelez* (*appelles* and *appellent* come in Unit 8).
- The food words go to the lessons whose frames they fill (breakfast with *il y a* and *du*, drinks with *boire*, meals in Lesson 3, dishes people rank in Lesson 9), as in the withdrawn plan. *aimer* and the past with *avoir* are already taught in Units 3 and 4, so today's lessons for them go.
- Today's slang lesson goes, as in the withdrawn plan: slang is for recognition. Its words are taught on Unit 26's slang guide (*fou*, *cool*, *dingue*, *grave*, *vachement*, *hyper*, *top* and others) and Unit 29's verlan guide (*ouf*, *chelou*); the run charges them there (`defer` in `unit5.json`). *même* and *mal* stay in Unit 7's Modifiers.
- Reading 5 uses *boivent*, *c'était*, *nous avons mangé*, *plus beau que*, *meilleures*, *préféré*, *couleurs*, *étoiles*, *tableau*, *peintures* and *gens*, all taught by Lesson 10, and *autour* (*autour du café*), *je l'appelle*, *boisson* (*leur boisson favorite*) and *elle fait voir des fées*, which its table teaches. The audit (`accept/unit-audit.mjs unit5.json 5`) finds 147 of its 156 words taught; the nine others are *appelle*, *autour*, *dit* and *sourit* (in today's table), *boisson*, *favorite* and *fées* (in Lesson 11's table and glosses above, not yet in today's table), *fin* (Reading 4's table) and *van* (Vincent van Gogh). Reading 5 in the code repository (`content/fr/modules/2024-04-13-reading-5.json`) is the shipping course and is not changed here: its writers add *boisson* to its vocabulary table. The graph lacked *boisson*, *fée* and *favori*, and *tarte* for Lesson 9; all four are now in it (`curriculum-graph/languages/fr/word-list.json`, committed on course-main as `30804a0`).
- Moved to Unit 6, not yet placed: *chatte*, *chienne*, *ceci*, *cela*, *rarement*, *vivre*, *main*, *tête*, *espèces*, *pire*, *correct*, *fort*, *express*, *bœuf*, *porc*, *tomate*, *pomme de terre*, *haricots*.

Each lesson's place and fillers (causes from the withdrawn Unit 5 and the lines above; where neither records one, the cause the order shows):

- 1: *il y a* with *du* and *de la* is how a visitor asks what a café has, and breakfast is the first meal a visitor orders there (withdrawn Unit 5): *Il y a des croissants ? Je voudrais du pain et du beurre. Un jus d'orange, s'il vous plaît.* Culture note: in 2022 UNESCO listed the craft and culture of the baguette as intangible cultural heritage.
- 2: drinks and what they come in fill *boire* (withdrawn Unit 5); the cause for moving *soif* here from the past of *avoir* is not recorded: *Je bois une tasse de thé. Une bouteille de vin pour la table ? Santé ! Tu as soif ?* Culture note: the French say *Santé !* and look each other in the eye when glasses touch.
- 3: the meal words go to their own lesson, since Unit 3 already teaches *manger* (lines above); the cause for *sel* and *poivre*, which the withdrawn plan left for later, is not recorded. The lesson comes after Lesson 1, whose *du* and *des* it uses: *Qu'est-ce que tu manges au déjeuner ? Du poulet et des légumes. Le sel et le poivre, s'il vous plaît.*
- 4: *c'était* grows out of *c'est*, and the time words say when (withdrawn Unit 5). The lesson teaches the ten forms and no filler, since its sentences need only words taught before it (*sympa*, *soleil*, *tard*). *génial* and *toute* moved to Lesson 6 to keep this lesson within 35 minutes (2026-11-29): *Hier, c'était sympa ! La semaine dernière, nous étions à Lille. Il y avait du soleil. On dansait tard.*
- 5: French says hunger and thirst with *avoir*, so these words fill the new forms at once (withdrawn Unit 5), and *avoir besoin de* takes every verb (lines above). *faisait* joined the lesson in the drill (2026-11-29): *il faisait chaud* sits beside *j'ai chaud*, the weather with *faire* and a person with *avoir*. *mois* and *quelqu'un* moved in from Unit 4; their place here is not recorded. The examples stay positive: *J'avais faim. Tu avais raison ! J'ai besoin d'un café. Tu as froid ? Viens au soleil ! J'ai sommeil après un bon dîner. Hier, il faisait chaud. Il y a quelqu'un ? Dans un mois, je pars en vacances !*
- 6: twelve more -er verbs, with the three Reading 5 uses (lines above); the choice of the other nine, and the lesson's place, are not recorded. An evening out is told the morning after, so *génial* and *toute* come here from Lesson 4 (2026-11-29); Reading 5, after this lesson, uses *toute la nuit*: *Tu peux appeler Paul ? Nous appelons Paul ce soir. J'apporte le vin. On retrouve Paul au café. Elle chante bien. Tu étudies le français ? On a gagné ! Le magasin ferme à midi. Il raconte sa journée. On a chanté toute la nuit. C'était génial !*
- 7: after Lessons 4 to 6 the learner owns both pasts and can tell the scene from the event (withdrawn Unit 5): *J'avais faim et j'ai mangé une pomme.*
- 8: Reading 5 compares the café by night and by day, and the painting words give the comparison things to compare (withdrawn Unit 5); *tableau* and *art* moved in from Unit 4: *Les couleurs sont plus belles le soir. Il y a moins de gens le matin. Il y a trop de choses à voir ! C'est trop bon !* Culture note: Van Gogh came to Arles in 1888 for the southern light and painted many of his best-known pictures there.
- 9: taste is what people rank most, and *mieux* sits beside *meilleur* so the two are not mixed up (withdrawn Unit 5); *tarte* was taught only in a gloss and is listed since the drill: *C'est la meilleure tarte aux pommes ! J'aime mieux le thé. Le fromage, c'est mon plat préféré.* Culture note: de Gaulle is said to have asked how anyone could govern a country with *deux cent quarante-six* cheeses.
- 10: polite requests belong at the café table (withdrawn Unit 5): *Vous pourriez parler lentement ? On pourrait manger en terrasse ? Volontiers ! J'aimerais voyager. Je ne voudrais pas de café.* Culture note: a waiter is called *Monsieur* or *Madame*, never *garçon*, and cafés set their tables out on the *terrasse*.
- 11 to 13: Reading 5 uses only words its lessons or its table teach; the practice set and the exam teach nothing.

Every example word above is taught by its lesson (`exwall.mjs`, scratchpad `drill345/ex/ex5.txt`).

Withdrawn-plan fixes that still apply: the exercise fixes and Reading 5 notes listed under the withdrawn Unit 5, and the culture notes above, except the fix for *il devrait travailler*, which no longer applies, since Unit 3 teaches *travailler*; the *devrais*, *irais* and *pourriez* fixes move with those forms to Unit 8 Lesson 6 and Unit 10 Lesson 10.

Drill fixes (2026-11-29). Lesson 5 lists *faisait* (*il faisait chaud*), so Unit 9 Lesson 8 no longer lists it. The reviewer named Lesson 4, which already lists twelve spellings, and its example would use *chaud* before Lesson 5 teaches it; Lesson 5 had room and teaches *chaud*. Lesson 9 lists *tarte*, which the run reads as a graph word today's course never teaches, so it costs the plan nothing in the run. The version before is kept in `accept/gen-unit5.pre-drill345.mjs`. Predicted before the run: 48.6 hours, 1.35 times today; result 48.6 hours and 1.35, a hit.

Size trim (2026-11-29). Lesson 4 listed 12 spellings and 4 patterns and teaches ten forms of *être* and *avoir*: 37 first-pass minutes against 35. *génial* and *toute* moved to Lesson 6, so Lesson 4 takes 35 minutes (10 spellings) and Lesson 6 33 (14 spellings). The unit still ends at 48.7 hours; J went from 1,784,231 to 1,785,015 (1.35 times today, as before): Lesson 4 is charged 115.0 study minutes instead of 120.1, so the imperfect counts from five minutes sooner. Predicted before the run: hours unchanged, J within 0.1%, Lesson 4 at 35 and Lesson 6 at 33 minutes; a hit. The version before is kept in `accept/gen-unit5.pre-trim.mjs`.

## Unit 6 (planned 2026-11-28, version B, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit6.json 6`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences averaged over the first 62.0 study hours, 3,323,082 against today's 2,897,867 (1.15 times; 1.16 before the pass, 1.15 before the drill fixes to Units 6 to 12, 1.14 before the conditional move); over the first 50 hours 1.26 times (1.29 before the pass, 1.28 before the drill fixes to Units 6 to 12; 1.31 before the conditional move, since the run now charges the conditionals of *devoir* and *faire* with those verbs in Unit 4); at the end of the unit 11.6 million against today's 8.4 million at its own end (55.4 h); at 100 hours, with Units 7 on still today's, 0.91. Against the same items in a book order (Édito A1) 1.75 times, and in a Duolingo order 2.75 times, over 62.0 hours. Faster under all four cost variants (no fixed lesson cost: 1.02 times); no lesson takes more than 35 first-pass minutes; order problems 21, as today; every word in the graph; no word of today's Units 1 to 6 left unplaced. Behind today at 20 hours (267,094 against 285,337), at 35 hours (2.60 million against 2.62 million), at 60 hours (11.01 million against 11.02 million) and from 62.5 hours, but for 72.5 hours (17.6 million against 18.7 million at 70 hours).** Version A (60.5 h, 1.18 times) was rejected because it skipped steps of the planning loop; it is kept in `accept/gen-unit6.A.mjs`. Version B before the gap-fill pass is kept in `accept/gen-unit6.pre-gapfill.mjs`. The gap-fill version, with the conditional lessons still in Unit 6, is kept in `accept/gen-unit6.pre-condmove.mjs`.

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | What you will do: the future | irai, ira, ferai, fera, verra (*on verra*), pourrons, viendrons, train (*en train*), fois (*la prochaine fois*), premier, première (*la première fois*), tour (*la tour Eiffel*) | 12 |
| 2 | Will be, will have: *ce sera parfait*, *il y aura de la neige* | serai, seras, sera (*ce sera parfait*), serons, serez, seront, aurai, auras, aura (*il y aura*), aurons, aurez, auront | 12 |
| 3 | Verbs like *parler*, and *être en train de* | inventer, signer, contacter, calmer, prêter, allumer, ranger, avancer, déposer, durer, former, accrocher | 12 |
| 4 | *prendre* | prendre, prends, prend, prenons, prenez, prennent, pris, bus, ligne (*la ligne 4*), ceci, cela, rarement | 12 |
| 5 | *dire*, and saying *que* | dire, dis, disons, dites, disent, vrai (*c'est vrai*), vérité, comme (*comme on dit*), histoire, long, longue (*une longue histoire*), pire (*il y a pire*) | 12 |
| 6 | *apprendre*, and *apprendre à* | apprendre, apprends, apprend, apprenons, apprenez, apprennent, appris, par, cœur (*par cœur*), début (*au début*), correct, fort | 12 |
| 7 | *comprendre*, and asking for help | comprendre, comprends, comprend, comprenons, comprenez, comprennent, compris, aide (*demander de l'aide*), permission, demande | 10 |
| 8 | *mettre* | mettre, mets, met, mettons, mettez, mettent, mis, pantalon, chemise, chaussures | 10 |
| 9 | More verbs like *parler* | engager, attacher, allonger, dépasser, cesser, interroger, identifier, serrer (*serrer la main*), main, téléphoner, imaginer | 11 |
| 10 | *vivre* | vivre, vis, vit, vivons, vivez, vivent, vécu, adresse, espace, partie (*ça fait partie de la vie*) | 10 |
| 11 | *dormir* | dormir, dors, dort, dormons, dormez, dorment, dormi (*tu as bien dormi ?*), lit | 8 |
| 12 | Describing someone: eyes, hair, voice | œil, yeux, cheveux, visage, voix, tête, corps | 7 |
| 13 | Ordering a meal: *commander* | commander, mangeons, bu, bœuf, porc, tomate, haricots (*des haricots verts*), terre (*pommes de terre*), express (*un express*), prix, espèces (*en espèces*) | 11 |
| 14 | Reading 6: Un voyage en famille | same story; every word it uses is taught by Lesson 13; Marie, Paris and la Tour Eiffel are glossed as names | |
| 15 | Unit 6 Practice | none | |
| 16 | Unit 6 Exam | none | |

Why it is faster (at the end of the unit, plan against today: verb phrases VP 2,952 against 2,320; complements K 3,860 against 3,515; frames F 1,216 against 768):

- **The future** (Lesson 1) gives every verb the learner can conjugate a future, from the endings and today's six irregular forms: *J'irai à Paris en train. On ira voir la tour Eiffel ! Nous pourrons voir la mer.*
- **Three frames take every verb the learner knows**: *être en train de* (Lesson 3), *apprendre à* (Lesson 6, from today's Unit 7) and *demander de* (Lesson 7): *Je suis en train de ranger. J'apprends à danser. Il me demande de venir.*
- **Twenty-two -er verbs** (Lessons 3 and 9) are conjugated by the present the learner already has.
- **Seven verbs get their own lesson with their present and past participle.** Today teaches *apprenez* and *apprennent* in Unit 7, *compris* in Unit 9 and the forms of *vivre* and *dormir* in Unit 11; here each comes with its verb, so all seven can be conjugated from Unit 6.

Why it is longer: Unit 6 ends 6.8 hours after today's (62.1 h against 55.3 h), in 13 lessons against today's 10. It lists what today teaches later or no lesson spelled: *bu* and *mangeons*, which Unit 5 left unlisted; the forms of *dire*; *première*; the full presents and participles above; since the gap-fill pass, the future of *être* and *avoir*; and, since the drill fixes, *on verra*. Today never teaches the last two. That cost is why the plan falls behind today from 70 hours, while Units 7 on are still today's.

Each lesson's place and fillers:

- 1: the largest gain comes first, as today opens Unit 6: the future endings give a future to every verb the learner can conjugate, and the six irregular forms are the ones today teaches here. *verra* (drill fixes) is the future people say every day with *voir* (*on verra*, we'll see); today never teaches it, so the plan alone pays for it. Reading 6 uses *train*, *la première fois* and the Tour Eiffel: *J'irai à Paris en train. On ira voir la tour Eiffel ! La prochaine fois, je ferai la cuisine. Demain, il fera beau. Nous pourrons voir la mer. Nous viendrons la semaine prochaine. C'est la première fois que je vais à Paris ! Tu viens samedi ? On verra !* Culture note: the Tour Eiffel was built for the 1889 World's Fair.
- 2: the future of *être* and *avoir* follows the future at once (gap-fill pass, below).
- 3: twelve verbs and a frame for all of them are the next largest gain; Reading 6 says *Ton frère est en train de prendre ses livres*. The twelve are today's Unit 6 additions with a neutral or positive sense: *Je suis en train de ranger ma chambre. Tu me prêtes ton livre ? On allume la lumière ? Le film dure deux heures. Signez ici, s'il vous plaît. Je dépose ma valise à l'hôtel. Qui a inventé le croissant ? Je vous contacte demain.*
- 4: *prendre* is Reading 6's most used verb (*ça prend trois heures*), and *apprendre* and *comprendre* build on its forms. *bus*, *ligne* and *rarement* say what you take and how often; *ceci* and *cela* are today's words here, and their cards mark them as careful French, with *ça* as everyday French: *On prend le bus ou le train ? Je prends rarement le bus. On prend la ligne 4 ? Je prends ceci, s'il vous plaît. Cela dit, j'aime bien le train.*
- 5: *dire que* takes any sentence the learner can say; Reading 6 uses *dis* and *dire*. *vrai*, *vérité*, *comme* and *histoire* are today's words for its *dire* lesson (@73); *long* comes from today's essential-nouns lesson (@80) for *une longue histoire*, and *pire* was carried in from Unit 5 (today @57, its comparisons lesson) for *il y a pire*: *Tu dis que c'est vrai ? Comme on dit… C'est une longue histoire ! Je dis toujours la vérité. Il y a pire !*
- 6 and 7: the forms of *prendre* with a prefix, right after it. Learning words fill *apprendre*: *Au début, j'ai appris les mots par cœur. Ma phrase est correcte ? Tu es fort en français !* When you do not understand, you ask: *Je ne comprends pas. Je peux demander de l'aide ? Tu as demandé la permission ? J'ai une petite demande : tu peux parler lentement ?*
- 8: the cause of its place is not recorded. *pantalon*, *chemise* and *chaussures* are today's words for its *mettre* lesson (@76), the clothes people put on: *Je mets ma chemise. Tu peux mettre la table ? J'ai mis mon pantalon dans la valise.*
- 9: the second group of -er verbs, less common than Lesson 3's; *téléphoner* and *imaginer* come in from Units 4 and 3 to fill the group, and *main* from Lesson 12, for *serrer la main*. *posséder* and *soulever* are held (drill fixes): their stems change before a silent ending (*il possède*, *je soulève*), forms today never teaches, as Units 7 and 8 hold *céder* and *enlever*: *Je serre la main de Paul. Tu peux identifier ce mot ? Le restaurant engage un serveur. Tu me téléphones ce soir ? J'imagine la mer en été.*
- 10 and 11: Reading 6 does not need them, so they follow its verbs. *adresse*, *espace* and *partie* go where people live. 10: *Je vis à Lille. Tu vis où ? J'ai vécu deux ans à Paris. Quelle est ton adresse ? Il y a de la place dans la voiture ? Dans la nouvelle maison, il y a beaucoup d'espace ! Ça fait partie de la vie !* 11: *Tu as bien dormi ? Le chat dort sur le lit.*
- 12: the cause of its place is not recorded. Today's essential-nouns lesson (@80) gives the face and body, with *tête* carried in from Unit 5; *avoir* describes someone with them, and *main* is known from Lesson 9: *Marie a les cheveux longs et les yeux verts. Elle a une belle voix. Il a les yeux bleus. Elle a un beau visage. Tu as les mains froides ! Le sport, c'est bon pour le corps et pour la tête.*
- 13: the cause of its place is not recorded. The meat and vegetables carried from Unit 5 are ordered with *commander*, today's restaurant verb, and with the forms Unit 5 left unlisted (*paie* is taught by Reading 4's table): *Je voudrais commander, s'il vous plaît. Je prends le poulet avec des haricots verts. Le porc ou le bœuf ? Le prix est sur la carte. Une salade de tomates ? Nous mangeons du bœuf avec des pommes de terre. J'ai bu un express. Je paie en espèces.* In a café *un express* is an espresso, and a bistro writes its *plat du jour* on a slate (culture notes).
- The conditionals of *devoir*, *faire* and *aller*, which Unit 5 left unlisted, are no longer here (conditional move, below): *tu devrais* and *je ferais* have their lesson in Unit 8, after the commands, and *j'irais* in Unit 10, before "If I were rich", with the guide "Will and Would, One Stem" after it.

Reading 6 uses *prendre*, *ça prend*, *comprends que*, *apprendre*, *apprends*, *dis*, *dire*, *la première fois*, *je suis en train de* and *c'est vrai*; the audit (`accept/unit-audit.mjs unit6.json 6`) finds all 126 of its words taught. Its table entry *tu me dis* comes from *qu'est-ce que tu me dis toujours ?*: the present of *dire* with *me* (Unit 3).

Words moved:

- To later modules of today's course: *chatte* and *chienne* to Unit 26's slang guide, since Unit 1 dropped them as vulgar slang in everyday French; *attendre* to Unit 14's "-re verbs like *attendre*", the module built on it; today teaches none of its forms before then.
- Held in the same place in both orders, at the start of Unit 7: *trembler*, *hurler*, *reculer* and *enfuir* (early fillers stay positive, as Unit 3 held *cacher*, *mentir*, *pleurer* and *casser*), *obtenir*, *convaincre*, *repartir*, *appartenir*, *endormir* and *couvrir*, irregular verbs with no form taught before Unit 7; and, since the drill fixes, *posséder* and *soulever*, whose stems change before a silent ending (*possède*, *soulève*), forms today never teaches, as Units 7 and 8 hold *céder* and *enlever*.
- Moved in from today's Units 9 to 12: *lit* and *cheveux*, for the sentences above; *vécu* from Unit 10. *sud*, *campagne* and *conseil* now come with the conditional lessons, in Units 8 and 10.
- Today's *donner* and *avoir besoin de* lessons go: Units 3 and 5 teach both, and their words go to Lessons 9 and 10. Today's essential-nouns lesson is spread over Lessons 1, 5, 6, 10 and 12.

Withdrawn-plan points: the future of *être* and *avoir* (*serai*, *aurai*, *il y aura*) has had its own lesson since the gap-fill pass (Lesson 2), with the withdrawn plan's sentences *Ce sera parfait !* and *Il y aura de la neige*. Kept: the guide after the conditionals (now in Unit 10), a participle in each verb lesson, the *dire*, *prendre*, *comprendre* and *mettre* sentences and the Tour Eiffel and *express* notes. Reading 6 needs none of the withdrawn plan's moved-in words. Exercise fixes that still apply: *je ne vais pas aller* becomes *je ne vais pas y aller*; *nous disons une histoire* becomes *nous disons la vérité*; commands (*prends-le*, *donne-moi*) wait for Unit 8; *ça met du temps* becomes *ça prend du temps*; *je demande de partir* goes, and *demander de* takes taught verbs (*Il me demande de venir*); *sur Amazon* becomes *en ligne*; the practice blank *Le ___ est grand* gets a cue; the exam keeps to 35 items of situations, transformations and gap-fills. No longer needed: the *tu mangeras* / *il partira* fix (the future endings now give them). Dropped: the Chandeleur and flowers notes, since no lesson teaches *crêpe* and today's *donner* lesson is gone.

Gap-fill pass (2026-11-29). A learner who says *j'irai* needs *je serai* and *il y aura* the same week, and Unit 15 Lesson 9 uses *aurai*, *auras*, *aura*, *seras*, *sera* and *serons*. Today's course never teaches any future form of *être* or *avoir*, so the new Lesson 2 lists all twelve, and the plan alone pays for them. They share one set of endings (*-ai*, *-as*, *-a*, *-ons*, *-ez*, *-ont*) on two stems, so one lesson teaches both verbs, as Unit 8 Lesson 1 and Unit 10 Lesson 2 do. Its fillers are Reference words, so they take no spelling: *Ce sera parfait ! Je serai à Paris demain. Tu seras là ce soir ? Nous serons en vacances la semaine prochaine. Vous serez contents ! Ils seront chez nous à huit heures. Demain, il y aura de la neige ! Il y aura du monde à la fête. J'aurai vingt ans en mai. Tu auras la réponse demain. Nous aurons le temps. Vous aurez une belle chambre. Ils auront faim !* (every word taught by Lesson 2: `exwall.mjs`, scratchpad `gapdata/ex/ex6.txt`). The lesson costs 60 minutes, and a fixed unit overhead (54.5 minutes after every tenth teaching lesson in the current run) now falls inside Unit 6 instead of at the start of Unit 7, so the unit ends 1.8 hours later and the ratio over the unit falls from 1.20 to 1.14. Lessons 2 to 18 become 3 to 19.

Conditional move (2026-11-29). After the gap-fill pass, Units 8 and 10 failed the check that charges no fixed cost per lesson and 4.95 minutes per word and form. The two conditional lessons and the guide added no sentences here, since Unit 5 already counts the conditional, so they move to where the learner uses them: *tu devrais* and *je ferais* to Unit 8, after the commands (advice is the soft form of a command), and *j'irais* to Unit 10, before "If I were rich", with the guide after it. The ten forms *devrais* to *devraient* and *ferais* to *feraient* are not listed in Units 6 and 7. Today teaches them in Unit 5, so the run charges them with *devoir* and *faire* in Unit 4, and the audit shows them as unlisted forms in Units 6 and 7 (21 in section 2(c), against 9 before); the reviewer allowed this because Unit 8 lists them. The forms of *aller* are excluded there as forms of a Reference word. Unit 6 now ends at 62.0 hours instead of 64.3, and the unit overhead that fell on its old Lesson 15 now falls in Unit 7. Lessons 17 to 19 become 14 to 16. Predicted by arithmetic before the run (scratchpad `gapdata/cm3.mjs`, on timeline dumps it reproduces exactly): 62.0 hours, 1.155, 1.288 at 50 hours, 1.027 in that variant. Result: 62.0, 1.155, 1.288 and 1.027, a hit.

Drill fixes to Units 3 to 5 (2026-11-29). Lesson 13 no longer lists *paie*, which Reading 4's table teaches; the run now charges it with the other unlisted forms of Reference words, after the unit. The unit's other changes come from Units 3 to 5 (`accept/predictions.md`). The version before is kept in `accept/gen-unit6.pre-drill345.mjs`.

Drill fixes to Units 6 to 12 (2026-11-29). Lesson 1 lists *verra* (*on verra*), charged to the plan alone; Lesson 9 holds *posséder* and *soulever* and takes *main* from Lesson 12; Lessons 1, 3, 4, 7, 9, 10, 12 and 13 now give their example sentences, every word taught by its lesson (`exwall.mjs`, scratchpad `drill612/ex/ex6.txt`). The held block grows to 108, so both verbs leave the plan from 6.9 to the end of its window, and today's order loses them from its own modules (@74, @79) until its held block at 55.2 hours: the ratio over the unit rises from 1.15 to 1.16 and the no-fixed-lesson-cost variant from 1.020 to 1.022. The version before is kept in `accept/gen-unit6.pre-drill612.mjs`; the prediction and result are in `accept/predictions.md`.

Prediction written before the run (version B, before the gap-fill pass and the conditional move): end at about 63 hours, 1.15 times today, 1.32 at 50 hours, 0.96 at 100 hours, S about 14 million. Result: 62.5 hours, 1.20, 1.31, 0.92, all inside 10%; S 11.6 million, 17% under, a miss: K rose 360 in the unit, about 5 for each of its 79 new headwords, not the 13 assumed.

## Unit 7 (planned 2026-11-29, version C, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit7.json 7`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences averaged over the first 70.7 study hours, 4,756,837 against today's 4,061,126 (1.17 times; 1.18 before the pass, 1.17 before the drill fixes to Units 6 to 12, 1.16 before the conditional move); over the first 50 hours 1.25 times; at the end of the unit 17.4 million against today's 12.0 million at its own end (66.0 h); at 100 hours, with Units 8 on still today's, 1.09. Against the same items in a book order (Édito A1) 1.64 times, and in a Duolingo order 2.32 times, over 70.7 hours. Faster under all four cost variants (no fixed lesson cost: 1.05 times); no lesson takes more than 35 first-pass minutes; order problems 21, as today; every word in the graph; no word of today's Units 1 to 7 left unplaced. Behind today at 90 hours (33.4 million against 37.7 million).** Version A failed one check: the run could not read *bonnes*. Version B listed *bonnes idées*, which the run split and then dropped *bonnes* unchecked and uncharged, so the reviewer rejected it. Version C lists *bonnes* after the run learned the ending *-nnes* → *-n*, as it learned *nulle* → *nul* in Unit 4; the proof runs still hold (Unit 2 PASS, Unit 10 FAIL) and Units 3 to 6 are unchanged.

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | *savoir*: what you know, and *si* | savoir, sais, sait, savons, savez, savent, su (*je l'ai su hier*), vraiment (*je ne sais pas vraiment*) | 8 |
| 2 | Verbs for class, and *commencer à*, *décider de* | réviser, enseigner, poser (*poser une question*), décider, exprimer, emprunter, enregistrer, rapporter, rechercher, plaisanter, parier, accorder | 12 |
| 3 | *connaître*: people and places | connaître, connais, connaît, connaissons, connaissez, connaissent, connu (*j'ai connu Paul à Lille*), connaissance (*faire connaissance*), peuple, population | 10 |
| 4 | *croire*, and how sure you are | croire, crois, croit, croyons, croyez, croient, cru (*je ne l'ai pas cru*), soi (*croire en soi*), preuve, probablement, sûrement, certainement | 12 |
| 5 | What you think: *penser que*, *donc*, *en fait* | sembler (*il me semble que*), pensée, pensées, donc (*je pense, donc je suis*), en fait, fait (*c'est un fait*), bah, presque, seulement, ainsi (*et ainsi de suite*), certain, certains | 12 |
| 6 | Guide: *que* + a whole sentence | After *dire*, *savoir*, *croire*, *penser* and *parier*, French keeps *que* before a whole sentence, where English can drop "that", and *que* becomes *qu'* before a vowel: *Je pense qu'il vient.* It gathers the pattern verb + *que* + sentence (Unit 6 Lesson 5); no new word. The plan adds this guide; today's course has none. | guide |
| 7 | At school: the class, the lesson, the students | cours, leçon, classe, étudiant, étudiante, étudiants, étude, apprentissage, questions, réponses, idées, choses | 12 |
| 8 | Step by step: *d'abord*, *ensuite*; the same and badly | abord (*d'abord*), ensuite, pendant (*pendant des heures*), même (*la même chose*), mal (*pas mal*), mots, phrases, bons, bonnes (*de bonnes idées*; *les questions sont très bonnes*) | 9 |
| 9 | More verbs like *parler* | louer, retirer, augmenter, verser, résister, envier, abandonner, autoriser | 8 |
| 10 | Reading 7: L'Art d'Apprendre | same text; table: *alors* (Reading 4's table); *magnifique*, *révision*, *méthode* and *finalement* are Reference words; *essentielles* is in its glossary; Socrate is glossed as a name | |
| 11 | Unit 7 Practice | none | |
| 12 | Unit 7 Exam | none | |

Why it is faster (at the end of the unit, plan against today: verb phrases VP 4,300 against 3,201; complements K 3,999 against 3,664; frames F 1,254 against 795; Unit 7 raised the plan's VP from 2,952, K from 3,860 and F from 1,216):

- **Five frames take every verb the learner knows.** *savoir* + infinitive is today's; four come from later units of today's course: *savoir* + a question word (today Unit 12), *si* + present (Unit 13), and *commencer à*, *décider de* (Unit 9): *Tu sais parler anglais ? Vous savez où est la gare ? Si tu veux, on va au café. Je commence à comprendre. J'ai décidé d'apprendre le français.* Without the four, version A ended the unit with VP 3,751 and S 15.1 million, and its 100-hour ratio was 0.98 (probe P1 on version A, `accept/predictions.md`; the probes were not rerun after later passes).
- **Twenty-one -er verbs** (Lessons 2, 5 and 9; *sembler* in Lesson 5 since the gap-fill pass) are conjugated by the present the learner already has, and *savoir*, *connaître* and *croire* get their own lessons: 24 verbs gain a present in this unit (145 known verbs at its end, 131 of them conjugable, by `scratchpad u15data/verbcount.mjs`).
- **Eight teaching lessons and a guide, against today's eleven lessons**, for the same words: Unit 7 takes 8.7 hours (62.1 to 70.8 h), today's 10.6 (55.3 to 65.9 h).
- How much of the 100-hour change comes from this unit: with today's Unit 7 lessons copied in unchanged (probe P0, on version A), the ratio was 0.95. In that run, the step from 0.92 to 0.95 came from the 106 held plan additions, mostly -er verbs, which sit at the start of Unit 8 in both orders, and the rest from Unit 7's lessons. In the current runs the ratio rises from 0.92 after Unit 6 to 1.09.

Each lesson's place and fillers:

- 1: the largest gain comes first: three frames and *si*, all carried by *savoir*. *si* is a Reference word, so only its frame is new; Reading 7 uses *si* four times (*si on ne pose pas de questions, on ne pense pas*). The filler is the word Reading 7 puts with *savoir*, beside *un peu* from Unit 3: *Je sais parler un peu français. Je ne sais pas vraiment.* *su* means "found out": *Je l'ai su hier.* The noun *le savoir* has the verb's spelling and adds none.
- 2: twelve verbs and two frames for all of them are the next largest gain. Ten of the verbs are today's Unit 7 additions; *décider* comes from today's Unit 9 with *décider de*. *Je peux poser une question ? Elle enseigne le français à Lille. Tu révises avec moi ce soir ? J'aime exprimer mes idées en français. Je peux emprunter ton livre ? Je te le rapporte demain. J'enregistre ma voix. Je recherche un appartement à Lille. Tu plaisantes ! Je parie que tu sais la réponse. On accorde l'adjectif avec le nom. Tu m'aides à réviser ?*
- 3: *connaître* follows *savoir* so the two can be set side by side: *Je sais qui c'est, mais je ne le connais pas. Tu connais un bon café ? On a fait connaissance au café. À Lille, la population est jeune.* Culture notes: *Le 14 juillet 1789, le peuple de Paris prend la Bastille.* The Quartier latin in Paris is named for the Latin its students spoke in the Middle Ages.
- 4: *croire que* works like *dire que* (Unit 6), and the adverbs answer *tu crois que… ?*: *Je crois que oui. Je te crois ! Tu crois qu'il vient ? Probablement. Sûrement ! On doit croire en soi. C'est la preuve que tu peux apprendre.*
- 5: *penser* has been conjugable since Unit 4, so it needs no verb lesson; this lesson gives it what people say around an opinion: *Je pense que c'est une bonne idée. En fait, je ne sais pas. Bah, je ne sais pas. J'ai presque fini ! J'ai seulement dix euros. On parle, on mange, et ainsi de suite. Certains pensent que c'est difficile. Tu es certain ? Bien sûr que oui ! Une pensée pour toi.* *fait*, the noun today teaches with its everyday nouns (@80), sits beside *en fait*: *C'est un fait : on mange bien en France !* Culture note: Descartes wrote *Je pense, donc je suis* in French, in his *Discours de la méthode* of 1637, so that readers without Latin could follow it.
- 6: the guide comes once the learner has met *que* after *dire*, *savoir*, *croire*, *penser* and *parier*: French never drops *que* the way English drops "that", and *que* becomes *qu'* before a vowel.
- 7: Reading 7 is about study, and its nouns and plurals come together here: *Le cours est à huit heures. En classe, on parle français. Elle est étudiante à la Sorbonne. Tu fais des études ? L'apprentissage d'une langue prend du temps. Les étudiants posent des questions. J'apprends beaucoup de choses !* Culture note: the Sorbonne takes its name from a college: Robert de Sorbon founded the college in 1253, and Louis IX confirmed it in 1257.
- 8: Reading 7 gives its advice in steps (*D'abord… Ensuite… Après… Finalement*), and *même* and *mal*, sent here by Unit 5, are in the same text: *D'abord, on dit bonjour. Ensuite, on prend un café. J'étudie pendant des heures. C'est la même chose. Pas mal ! Je comprends mal. Vous êtes bons en français ! Tu as de bonnes idées.*
- 9: Reading 7 does not use these verbs, so they come after the lessons it needs, as in Unit 6. All eight are today's Unit 7 additions: *On loue une voiture pour le week-end ? Je dois retirer de l'argent. Les prix augmentent. Je verse le lait dans le café. Je ne résiste pas au chocolat ! Tu pars en vacances ? Je t'envie ! Je n'abandonne jamais ! Les chiens sont autorisés sur la plage ?* Holding them instead would raise the ratio (1.24 to the end of the unit, probe P2), because today would then lose them from its own Unit 7; the plan keeps them, since nothing in the teaching calls for holding them.

Reading 7 uses *sais*, *sait*, *connais*, *croit*, *si*, *pendant des heures*, *d'abord*, *ensuite*, *la même chose*, *mal*, *poser des questions*, *réviser*, *croire en soi*, *certains pensent que* and *la preuve*. The audit (`accept/unit-audit.mjs unit7.json 7`) finds 141 of its 144 words taught. The three others: *alors*, taught by Reading 4's table; *essentielles*, in Reading 7's glossary; and *étudiante*, spelled in Lesson 7 but missing from the graph, which should add it. No form today teaches in Unit 7 is left out of a lesson.

Words moved:

- In from later units: *décider* and the two frames from today's Unit 9, *savoir* + a question word from Unit 12, and *si* + present from Unit 13.
- Held in the same place in both orders, now at the start of Unit 8: *trembler*, *hurler*, *reculer* and *enfuir* (early fillers stay positive, and nothing in this unit calls for them); *obtenir*, *convaincre*, *repartir*, *appartenir*, *endormir* and *couvrir* (today's course teaches no form of any of them, so they cannot be conjugated); *posséder* and *soulever* (Unit 6: their changed forms *possède* and *soulève* are never taught). Of today's Unit 7 additions, 27 are held: the irregular verbs with no taught form (*atteindre*, *réduire*, *intervenir*, *décevoir*, *conclure*, *convenir*, *haïr*, *retenir*, *contenir*); *réagir*, *correspondre* and *rompre*, whose -ir and -re presents today teaches only in Unit 14; *exagérer*, *céder*, *renvoyer*, *appuyer* and *achever*, whose changed forms (*exagère*, *cède*, *renvoie*, *appuie*, *achève*) today never teaches; *lancer*, which no Unit 7 sentence needs (Unit 3's card teaches the -cer rule, so *lançons* is no missing form); *adresser* (held because the graph had no -er present for it until 2026-11-30; whether a lesson should place it now is open); *nommer*, since French says *appeler* for naming a pet or a child; and *éclater*, *réclamer*, *imposer*, *provoquer*, *éliminer*, *éloigner* and *ennuyer*, which are negative or have no pleasant sentence from taught words.
- *même* and *mal* are placed in Lesson 8, so Unit 5's `defer` entries for them go.

Withdrawn-plan points: kept are the *savoir* and *si* card, *savoir* with a question word, the *que* guide, the *connaître* and *savoir* contrast, *croire en soi*, *donc* with Descartes, and the Sorbonne, Quartier latin and Descartes notes. Dropped: separate lessons for *étudier*, *apprendre*, *enseigner* and *réviser* (*étudier* is taught in Unit 5, *apprendre* in Unit 6, and the other two are regular -er verbs, now in Lesson 2), and the words moved in from Units 8 to 11, which Reading 7 does not need. *ainsi* is placed (*et ainsi de suite* is everyday speech), since the items are fixed. *connu* and *cru* have no lesson, because today's course never teaches them; that is a gap in today's items for Jake to decide, like the future of *être* and *avoir*. Exercise fixes that still apply: *On apprend en pratiquant* becomes *On apprend tous les jours*; accept *tu m'apprends* (*apprendre quelque chose à quelqu'un*); accept both *Je sais la réponse* and *Je connais la réponse*; *Je sais son nom, mais je ne le connais pas* becomes *Je sais qui c'est, mais je ne le connais pas*; *Je crois à ça* becomes *J'y crois*; *Peut-être il comprend* becomes *Il comprend peut-être*; *Je crois ça, quoi* becomes *C'est vrai, quoi*; *Ça va mal* and *Il va mal* become *Pas mal !* and *Je comprends mal*; *on connaît les gens* becomes *On connaît tout le monde ici*; question 9 of Reading 7 drops *vous comprendez les idées* and *je comprends mes idées*; the small words get situations, not single words to translate; the exam keeps to 35 items. The withdrawn fix for *Bon, on commence ?* no longer applies: *commencer* is a Reference word.

Gap-fill pass (2026-11-29). Lessons 3 and 4 now list the participles *connu* and *cru*, which today's course never teaches, so a learner can say what they knew and believed the day each verb is taught; the plan alone pays for them: *J'ai connu Paul à Lille. Tu as connu mon grand-père ? Je ne l'ai pas cru ! Tu m'as cru ? J'ai cru que c'était vrai.* Lesson 5 now lists *sembler*, one of the 45 additions to today's Units 1 to 5 held since this unit for want of a sentence; an opinion lesson needs it: *Il me semble que c'est vrai. Il me semble que tu as raison. Ça me semble bien. Tu sembles content !* Every word of these examples is taught by its lesson (`exwall.mjs`, scratchpad `gapdata/ex/ex7.txt`). Today's order now teaches *sembler* at its own module (@27), which raises today's sentences early; with Unit 6's new lesson, the ratio over the unit falls from 1.21 to 1.16. The accepted version C is kept in `accept/gen-unit7.pre-gapfill.mjs`.

Drill fixes to Units 3 to 5 (2026-11-29). Lesson 1 no longer lists *peu*, which Unit 3 Lesson 4 now teaches. The version before is kept in `accept/gen-unit7.pre-drill345.mjs`.

Drill fixes to Units 6 to 12 (2026-11-29). No Unit 7 lesson changed. Its numbers moved with Unit 6: *posséder* and *soulever* are held in both orders, and the ratio over the unit rises from 1.17 to 1.18 (no fixed lesson cost: 1.044, as before). The Sorbonne note, the cause given for *lancer*, the verb counts and the probe labels are corrected, and Reading 7 gains a flag.

Prediction written before the run (version A): end at about 71 hours, VP about 4,400, S about 17.8 million, 1.10 times today, 1.31 at 50 hours, 0.95 at 100 hours. Result: 71.0 hours, VP 4,331, S 17.4 million, 1.21 (9.8% over, inside 10%), 1.31, all hits; 1.09 at 100 hours, 15% over, a miss: today's line past 66 hours moved, because the held additions grew from 106 to 133 and now sit at the start of Unit 8, after today's longer Unit 7. Version B was predicted to equal A and did. Version C was predicted within 1% of B (1.21, 1.31, 1.09, 71.0 h) and came in at 1.21, 1.31, 1.09, 71.1 h: a hit. Two misses in a row (Unit 6 B's S, then this unit's 100-hour ratio) went to Jake, as Unit 3's did.

## Unit 8 (planned 2026-11-29, version C, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit8.json 8`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences averaged over the first 80.7 study hours, 7,406,497 against today's 6,085,825 (1.22 times; 1.15 before the conditional move); over the first 50 hours 1.27 times (1.30 before the pass, 1.29 before the size trims); at the end of the unit 30.5 million against today's 21.8 million at its own end (75.6 h); at 100 hours, with Units 9 on still today's, 1.18. Against the same items in a book order (Édito A1) 1.57 times, and in a Duolingo order 2.22 times, over 80.7 hours. Faster under all four cost variants (no fixed lesson cost: 6,997,379 against 6,817,570 over 85.4 hours, 1.026 times; 1.016 before the pass, 1.015 before the final drill fixes, 1.018 before the drill fixes to Units 6 to 12, 0.97 before the conditional move); no lesson takes more than 35 first-pass minutes; order problems 21, as today; every word in the graph; no word of today's Units 1 to 8 left unplaced. Ahead of today at every 10-hour mark from 10 to 100 hours.** Version A (83.0 h, 1.08 times) failed one check: with no fixed lesson cost it was slower than today (0.938). It is kept in `accept/gen-unit8.A.mjs`; what B changed and why is under "Version A".

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Commands: *écoute*, *sois gentil*, *allons-y* | sois, soyez, soyons, aie, ayez, ayons, confiance (*aie confiance*) | 7 |
| 2 | Verbs with *se*: *je m'appelle*, *je me réveille* | appelles, appellent, réveiller, laver, habiller, dépêcher, amuser, coucher, intéresser, habituer, presser, renseigner | 12 |
| 3 | What you did this morning: *je suis allée*, *je me suis réveillée* | venu (*je suis venu*), devenir, devenu, naître, né (*je suis né à Lille*), née, mourir, mort (*il est mort en 1885*) | 8 |
| 4 | Commands with pronouns: *dépêche-toi*, *vas-y*, *prends-en* | avis (*dis-moi ton avis*) | 1 |
| 5 | Guide: *y* and *en* | *y* stands for a place already named (*j'y vais*) and *en* for something named with *de* or a number (*j'en veux*, *j'en ai deux*); both go before the verb, inside *ne … pas* (*je n'y vais pas*), and after a command (*vas-y*, *prends-en*). It gathers *y*, *en* and commands with a pronoun, which Lesson 4 lists; no new word. | guide |
| 6 | What you should do: *tu devrais*, *je ferais* | devrais, devrait, devrions, devriez, devraient, ferais, ferait, ferions, feriez, feraient, conseil | 11 |
| 7 | Each other: *on se voit*, *on se fait la bise* | embrasser, confier, échanger, saluer, croiser, bise (*faire la bise*) | 6 |
| 8 | Guide: *se*, yourself and each other | The pronoun matches the person (*je me*, *tu te*, *il se*, *nous nous*, *vous vous*, *ils se*); *m'*, *t'* and *s'* come before a vowel; *ne* goes before the pronoun (*je ne me réveille pas*); the pronoun stays with an infinitive (*je dois me dépêcher*); the past takes *être*; and with a plural subject *se* can mean each other (*on se voit*). It gathers verbs with *se* (Lesson 2), their past (Lesson 3) and each other (Lesson 7); no new word. The plan adds this guide; today's course has none. | guide |
| 9 | More verbs like *parler*: on the phone and in town | raccrocher, déranger, recommander, emporter, assurer, modifier, supprimer, améliorer | 8 |
| 10 | More verbs like *parler*: a day out | assister, baisser, ramasser, plonger, avaler, concerner, réaliser | 7 |
| 11 | *se lever* and *se promener*: *è* before a silent ending | lever, lève, lèves, lèvent, promener, promène, promènes, promènent | 8 |
| 12 | *se souvenir* | se souvenir, souviens, souvient, souvenons, souvenez, souviennent, souvenu | 7 |
| 13 | Since when, and then: *depuis*, *puis*, *enfin* | depuis, puis, enfin, retard (*en retard*), vol, semaines, minutes | 7 |
| 14 | Reading 8: Ma Journée | same story; table: *parce que*, *nouveaux*, *comprenais* (glossary); *appelle* and *dit* are known from Reading 5's table, *ma* and *sa* from Reading 2's; *typique* is a Reference word; la Sorbonne is glossed as a name | |
| 15 | Unit 8 Practice | none | |
| 16 | Unit 8 Exam | none | |

Why it is faster (at the end of the unit, plan against today: verb phrases VP 7,437 against 5,758; complements K 4,067 against 3,725; frames F 1,275 against 807; Unit 8 raised the plan's VP from 4,300, K from 3,999 and F from 1,254):

- **Twelve patterns, each with a verb slot.** The commands (Lesson 1), *se* (Lesson 2) and the pronouns after a command (Lesson 4) take every verb the learner can conjugate; *sois* and *aie* (Lesson 1), the past with *être*, the reflexive past and agreement (Lesson 3) and "each other" (Lesson 7) are carried by verbs the learner owns, so each takes every known verb.
- **Thirty-three verbs gain a present** (181 known verbs at the end of the unit, 164 of them conjugable; Unit 7 ended at 145 and 131; `scratchpad u15data/verbcount.mjs`): 30 regular -er verbs in Lessons 2, 7, 9 and 10, and *se lever*, *se promener* and *se souvenir* with their own forms.
- **Eleven teaching lessons and two guides, against today's twelve lessons and one guide**: Unit 8 takes 10.0 hours (70.8 to 80.8 h), today's 9.6 hours (65.9 to 75.5 h) with the same 24 additions in it. Lesson 6, from Unit 6, takes 58 minutes of that.
- **The 100-hour change**, from 1.09 after Unit 7 to 1.18: with today's Unit 8 lessons copied in unchanged and all 48 of its additions held (probe Q0 on version A, `accept/predictions.md`; the probes were not rerun after later passes), the ratio was 1.13: the held block grew to 181 and moved to the start of Unit 9 in both orders; version B's lessons took it from 1.13 to 1.19. The past with *être*, pulled from today's Unit 9 (Lesson 3), was 0.02 of that (probe R1 on version B: 1.17 without it). The held block now holds 158 additions: in the plan it starts at 80.8 hours, in today's order at 75.5 hours.

Each lesson's place and fillers:

- 1: the largest gain comes first: four patterns, built only on verbs the learner owns. A command is a sentence the learner can already say, without its subject, and the *tu* command of an -er verb drops its -s: *Écoute bien ! Pense à moi ! Parle lentement ! Regardez le tableau. Venez avec nous ! Mangeons ensemble ! Allons-y !* *être* and *avoir* have their own command forms, said in phrases: *Sois gentil avec ta sœur. Soyons gentils ! N'aie pas peur ! Aie confiance. Ayez confiance en vous.* *confiance* is today's Unit 8 word. Reading 8's teacher speaks in commands. Culture note: the French say *Bon courage !* to anyone with work or an exam ahead.
- 2: the next largest gain: *se* takes every verb the learner can conjugate, and ten -er verbs fill it, the verbs Reading 8 opens with. *appelles* and *appellent* are the forms today teaches in Unit 8 for *appeler* (Unit 5). Five verbs are today's Unit 8 words, four its additions, and *coucher* a Unit 9 addition, since the day ends with it: *Je m'appelle Élodie. Comment tu t'appelles ? Mes amis s'appellent Paul et Léo. Je me réveille à sept heures. Je me lave et je m'habille. Je me dépêche ! On s'amuse bien. Je me couche à onze heures. Tu t'intéresses à l'art ? Je m'habitue à Paris. Ne te presse pas ! Je me renseigne à la gare.* Culture note: from 1803 to 1993, French law limited first names to those in calendars and ancient history.
- 3: three patterns carried by *être*, each taking every verb the learner knows. The reflexive past needs the past with *être*, which today teaches only in Unit 9, after the reflexive past; here the past with *être* comes first, on verbs the learner owns, and the reflexive past leans on it. The participles follow Unit 4's rule, and the endings agree as adjectives do: *Ce matin, je me suis réveillée à sept heures. Ensuite, je me suis lavée et je me suis habillée. Je suis allée à la Sorbonne. Nous nous sommes bien amusés ! Hier soir, je suis rentrée tard. Tu t'es couché à quelle heure ?* Version C adds the participles today teaches with this tense, and their verbs, because a learner who can say *je suis allée* needs *je suis venu*, *je suis né* and *il est mort* the same day: *Je suis venu en train. Elle est née à Lille. Van Gogh est mort en 1890. Il est devenu peintre.* *parti* comes from the -ir participle rule (*elle est partie ce matin*); the graph has no participle of *partir*, and the run reads a listed *parti* as the noun, so it is not listed. *mort* is listed as *mort [mourir]*, so the run reads it as the participle of *mourir* and charges it here.
- 4: the pronoun goes after the verb, so Lesson 1's commands take Unit 3's pronouns and Lesson 2's verbs: *Dépêche-toi ! Amuse-toi bien ! Habille-toi ! Prends-le ! Donne-moi ton numéro. Vas-y ! Tu veux du café ? Oui, j'en veux bien. Prends-en !* These are the commands the withdrawn Unit 6 left for Unit 8 (*prends-le*, *donne-moi*). *avis*, an addition of today's Unit 8: *Dis-moi ton avis ! À mon avis, c'est une bonne idée.*
- 5: the guide follows the commands, so *vas-y* and *allons-y* (Unit 3) are known commands when it explains *y*, and *j'en veux bien* when it explains *en*.
- 6: advice is the soft form of a command, so it follows the commands and their guide. The lesson comes from Unit 6 (conditional move, below): Unit 5 counts the conditional, and today teaches *devrais* to *devraient* and *ferais* to *feraient* in Unit 5, so the lesson adds no sentences and can wait for the verbs it is used with most. Lesson 2's *se* verbs fill it, and *conseil* (today's Unit 12) names what it gives: *Tu devrais te coucher tôt. Tu devrais venir avec nous ! Vous devriez demander de l'aide. On devrait partir maintenant. Il devrait arriver à huit heures. Nous devrions parler à Marie. Elles devraient se dépêcher ! À ta place, je ferais la même chose. Qu'est-ce que tu ferais à ma place ? Elle ferait la cuisine avec plaisir. Avec plus de temps, nous ferions les courses ensemble. Vous feriez ça pour moi ? Avec un peu plus de temps, ils feraient du sport le matin. Un petit conseil : dépêche-toi ! Merci pour le conseil !* Units 6 and 7 do not list these ten forms. The run charges them with *devoir* (Unit 4 Lesson 3) and *faire* (Unit 4 Lesson 4) there, and the audit shows them as unlisted forms in those two units; the reviewer allowed this because this lesson lists them.
- 7: "each other" is carried by verbs the learner knows (*aimer*, *voir*, *parler*, *comprendre*, *aider*), and Reading 8 needs it. The fillers are -er verbs people do to each other: *embrasser*, *bise* and *croiser* come from later in today's course, *saluer* is a Unit 11 addition, *confier* and *échanger* today's Unit 8 additions: *On se voit demain ? Les étudiants s'aident. Nous nous comprenons bien. Ils s'aiment. On se fait la bise. On se salue tous les matins. On se croise souvent au café. On se confie tout. On s'échange nos numéros.* Culture note: friends greet each other with kisses on the cheek, and how many depends on the region.
- 8: the guide gathers Lessons 2 to 7: the pronoun matches the person; *m'*, *t'* and *s'* come before a vowel; *ne* goes before the pronoun (*je ne me réveille pas*); the pronoun stays with an infinitive (*je dois me dépêcher*, Reading 8); the reflexive past takes *être*; and with a plural subject, *se* can mean "each other".
- 9 and 10: Reading 8 does not use these verbs, so they come after the lessons it needs, as in Units 6 and 7. All fifteen are today's Unit 8 additions: *Je raccroche, à demain ! Je ne te dérange pas ? Je vous recommande le poisson. Sur place ou à emporter ? Je t'assure, c'est vrai ! Je peux modifier ma phrase ? Tu peux supprimer cette photo ? Je veux améliorer mon français. J'assiste à un cours à la Sorbonne. Tu peux baisser la musique ? Je ramasse des pommes dans le jardin. On plonge dans la mer ! J'avale mon café et je pars. Cette question concerne tout le monde. Elle réalise son projet.* Culture note: a café asks *sur place ou à emporter ?*, and the price can differ.
- 11: two verbs with one rule: *e* becomes *è* before a silent ending (*lève*, *lèves*, *lèvent*; *promène*, *promènes*, *promènent*), and the -er rule gives *levons*, *levez*, *promenons* and *promenez*. Today teaches *lève* and *lèves*; *promener* is a Unit 8 addition. Two verbs and their forms add little, so the lesson comes late: *Je me lève tôt. Tu te lèves à quelle heure ? Le soleil se lève. Lève la main ! Lève-toi ! Ils se lèvent tard le dimanche. Je me promène dans le jardin. Tu promènes le chien ?*
- 12: *se souvenir* has the endings of *venir* (*je me souviens*, *il se souvient*, like *je viens*, *il revient*), and Reading 8 ends on it (*je me souviens de tout*). One verb with seven forms adds little, so it comes late: *Tu te souviens de moi ? Je me souviens de ta voix. Je ne me souviens pas de son nom. Ils se souviennent de tout. Je me suis souvenue de son nom.* Culture note: in Proust's *Du côté de chez Swann* (1913), the taste of a madeleine dipped in tea brings back the narrator's childhood.
- 13: no new pattern, so it comes last. Reading 8 uses *puis* and *pendant quelques minutes*; *en retard* is today's Unit 8 word, *vol* an addition; the plurals say how long, and *ans* is taught in Unit 2 Lesson 1: *J'apprends le français depuis deux ans. J'habite à Lille depuis trois semaines. D'abord je me lève, puis je me lave. Enfin, je me couche ! Je suis en retard ! Mon vol part à sept heures.* The withdrawn Unit 6's *au début* and *à la fin* come back with no new spelling (Unit 6 teaches *début*, Reading 4's table *fin*): *Au début, c'était difficile. À la fin, tout le monde danse !*

Every example word above is taught by its lesson or an earlier one, or is a Reference word (checked lesson by lesson by `scratchpad u15data/exwall.mjs` on `drill612/ex/ex8.txt`, with the names skipped; Lesson 6's *pareil*, not taught, became *la même chose* in the conditional move).

Reading 8 uses *je m'appelle*, *je me réveille*, *je me lève*, *je me lave*, *je m'habille*, *je me prépare*, *je dois me dépêcher*, *on s'amuse*, *les étudiants s'aident*, *nous nous comprenons*, *on se voit*, *on se parle*, *je me souviens*, *Écoutez bien ! Pensez en français ! Parlez avec vos amis !*, *puis* and *quelques minutes*. The audit (`accept/unit-audit.mjs unit8.json 8`) finds 126 of its 133 words taught. The seven others are in reading tables: *comprenais* (Reading 8's glossary), *nouveaux* and *parce que* (its vocabulary), *appelle* and *dit* (Reading 5's table: *je l'appelle*, *on dit*), *ma* and *sa* (Reading 2's table). No form today teaches in Unit 8 is left out of a lesson.

Words moved:

- Placed from today's Unit 8 additions (24): *intéresser*, *habituer*, *presser*, *renseigner* (Lesson 2); *avis* (4); *confier*, *échanger* (7); *raccrocher*, *déranger*, *recommander*, *emporter*, *assurer*, *modifier*, *supprimer*, *améliorer*, *assister*, *baisser*, *ramasser*, *plonger*, *avaler*, *concerner*, *réaliser* (9 and 10); *promener* (11); *vol* (13).
- In from Unit 6: the lesson "What you should do", with *conseil* (today's Unit 12 addition).
- In from later units: *coucher* (Unit 9 addition) and *saluer* (Unit 11 addition); *embrasser*, *croiser* and *bise* (today Units 11, 26 and 29); the past with *être* (today Unit 9).
- Today's lessons that go: Reflexive Pronouns (its pattern goes to Lesson 2); Morning Routine, Getting Ready and Daily Actions (their verbs to Lessons 2, 10 and 11); Reflexive Verbs in Past Tense (to Lesson 3); Reciprocal Reflexives (to Lesson 7); Commands tu, Commands vous and Irregular Commands (to Lesson 1); Commands with Pronouns (to Lesson 4). Their cards for taught words (*tôt*, *préparer*, *écouter*, *montrer*, *gentil*) become examples.
- Held in the same place in both orders, at the start of Unit 9 (158):
  - 24 of today's Unit 8 additions: *inscrire*, *accueillir*, *ressentir* and *apercevoir* (irregular; today teaches no form of them); *réunir*, *nourrir* and *trahir* (the -ir present, today Unit 14); *mordre*, *étendre* and *prétendre* (the -re present, today Unit 14); *récupérer* and *ramener* (their changed forms *récupère* and *ramène* are never taught); *fâcher*, *piquer*, *écraser* and *mensonge* (negative, and nothing in Unit 8 calls for them); *creuser* (no natural sentence from taught words); *travers* (*à travers* goes with today's Unit 9 place words); *cheval*, *point*, *force*, *chasse*, *protection* and *faveur* (no Unit 8 sentence needs them).
  - 134 held since today's Units 1 to 7. Irregular, with no form taught anywhere (32): *suivre*, *détruire*, *servir*, *offrir*, *mentir*, *promettre*, *taire*, *disparaître*, *reprendre*, *prévoir*, *résoudre*, *refaire*, *plaindre*, *fuir*, *poursuivre*, *craindre*, *obtenir*, *convaincre*, *repartir*, *appartenir*, *endormir*, *enfuir*, *couvrir*, *atteindre*, *réduire*, *intervenir*, *décevoir*, *conclure*, *convenir*, *haïr*, *retenir*, *contenir*. No -er present in the graph (4): *occuper*, *marier*, *compter*, *adresser*. The -ir or -re present, today Unit 14 (11): *choisir*, *réfléchir*, *obéir*, *réagir*, *entendre*, *répondre*, *vendre*, *défendre*, *détendre*, *rompre*, *correspondre*. Changed forms today never teaches (18): *posséder* and *soulever* (Unit 6), *répéter*, *envoyer*, *renvoyer*, *emmener*, *amener*, *mener*, *enlever*, *achever*, *espérer*, *exagérer*, *céder*, *régler*, *inquiéter*, *jeter*, *rappeler*, *appuyer*; Unit 14 teaches *espérer* and *répéter* with their changed forms (14.3, 14.5). No Unit 8 sentence needs them (2): *recommencer* and *lancer* (Unit 3's card teaches the -cer rule, so *recommençons* and *lançons* are no missing forms). Negative (22), as Units 3, 6 and 7 held theirs: *tuer*, *cacher*, *pleurer*, *casser*, *crier*, *frapper*, *accuser*, *attaquer*, *menacer*, *gêner*, *énerver*, *moquer*, *trembler*, *hurler*, *reculer*, *éliminer*, *éclater*, *réclamer*, *éloigner*, *provoquer*, *imposer*, *ennuyer*. *nommer*: French says *appeler* for naming a pet or a child (Unit 7).
  - The other 44 of the 134 have no teaching cause to wait: 27 regular -er verbs with a neutral or positive sense (*manquer*, *arrêter*, *prier*, *quitter*, *tirer*, *lâcher*, *toucher*, *bouger*, *ignorer*, *tromper*, *échapper*, *désirer*, *vérifier*, *charger*, *traiter*, *supposer*, *prouver*, *jurer*, *remarquer*, *avouer*, *étonner*, *empêcher*, *risquer*, *arranger*, *reposer*, *débarrasser*, *pardonner*) and 17 nouns, adjectives and one adverb (*explication*, *impression*, *aventure*, *silence*, *identité*, *tourisme*, *journaliste*, *fantastique*, *général*, *sérieux*, *attentif*, *impossible*, *nécessaire*, *victoire*, *sang*, *police*, *exactement*). Each is an addition to a module of today's Units 1 to 5. Placed in Unit 8, each is taught in its module in today's first five units but only at 71 to 80 hours in the plan: the 28 verbs and *recommencer* placed here failed the no-fixed-lesson-cost check (probe R3 on version B: 0.962, and 1.10 at 50 hours); the six that version A placed (*répéter*, *arrêter*, *quitter*, *inquiéter*, *tromper*, *reposer*) passed at 1.01 but brought the unit to 1.17 and 50 hours to 1.23 (probe R2 on version B). Unit 7 held all of them, and since the gap-fill pass its Lesson 5 places a 45th, *sembler*; Unit 6 placed two others of the kind (*téléphoner*, *imaginer*) to fill an -er group. Whether they go into Unit 8, a later unit, or the accepted Units 1 to 7 is for Jake.

Version A: it listed 19 forms that a rule already gives (*appelons*, *levons*, *écoute*, *regardez*, *dépêche*, *allé* and others), which Units 4 to 7 never list (`scratchpad u8data/regforms.mjs`); it placed the six early additions above; it pulled fillers its sentences could do without (*prénom*, *enchanté*, *avance*, *vers*, *jusqu'à*, *et demie*, *enfance*, *sage*, *prêt*); and it followed Reading 8's day rather than the method's order of gain. B drops the 19 forms, holds the six with the other early additions, keeps the fillers its sentences need, and orders the lessons by gain.

Withdrawn-plan points: kept are the *y* and *en* guide after the commands, a guide on *se* that teaches "each other", commands taught in phrases (*Sois gentil ! Aie confiance ! Bon courage !*), and the first-name, Proust and *Bon courage* notes. The withdrawn order (the reflexive past after the past with *être*) is kept inside Unit 8 rather than in Unit 9. Dropped: a lesson for each reflexive verb (the regular ones are one -er group, Lesson 2, as Units 3 to 7 group -er verbs); separate lessons for commands and for *sois* and *aie*; and the moved-in fillers Reading 8 does not use (*vers*, *jusqu'à*, *et demie*, *cheveux*, *oiseaux*, *lit*, *en forme*, *en avance*, *enfance*, *photos*, *jean*, *t-shirt*, *bonnet*, *chaudement*, *prêt*, *jardin*, *sage*, *excuse-moi*, *répète*, *ne t'inquiète pas*; *souvenirs*, *surnom*, *savon* and *bal* are not in the graph), with the denim and *bal des pompiers* notes that went with them. Exercise fixes that still apply: *Ils s'appellent les étudiants* becomes *Ils s'appellent Paul et Léo*; *Pense !*, *Prends !* and *Parle !* get objects (*Pense à moi ! Prends ton manteau ! Parle lentement !*); *Sois !*, *Soyez !*, *Aie !* and *Ayez !* are taught in phrases (*Aie !* alone sounds like *Aïe !*); *Aie courage !* becomes *Bon courage !*; *Ayons confiance !* is glossed "Let's be confident"; *nous nous aimons* is glossed "we love each other"; the negative commands are pleasant (*N'aie pas peur ! Ne te presse pas !*); prompts are situations, not single words to translate; the exam keeps to 35 items, and its reflexive-past items stay, since Lesson 3 teaches that past. No longer needed: the fixes for *Finalement, j'arrive* and *Ils se regardent* (*arriver* is a Reference word, and Unit 3 teaches *regarder*).

Gap-fill pass (2026-11-29). No Unit 8 lesson changed. Units 6 and 7 then listed 14 forms today's course never teaches (the future of *être* and *avoir*, *connu*, *cru*) and *sembler*, and the run failed the check that charges no fixed cost per lesson and 4.95 minutes per word and form: 6,863,608 against 7,080,652 over 86.3 hours (0.97 times).

Conditional move (2026-11-29). Lesson 6 came from Unit 6, where it was the last teaching lesson and added no sentences. Moving it out of Unit 6 does not save its ten forms there: today teaches them in Unit 5, so the run charges them with *devoir* and *faire* in Unit 4 whenever Units 1 to N leave them unlisted. Placed in Unit 8, the lesson lists them where the learner uses them with the commands, and the check passes: 7,006,150 against 6,867,449 over 85.6 hours (1.02 times). The forms of *aller* and the guide went to Unit 10. Old Lessons 6 to 15 become 7 to 16. The version before the move is kept in `accept/gen-unit8.pre-condmove.mjs`. Predicted by arithmetic before the run (scratchpad `gapdata/cm3.mjs`), and checked first on a scratch order: 80.7 hours, 1.217, 1.296 at 50 hours, 1.020 in that variant. Result: 80.7, 1.218, 1.296 and 1.020, a hit.

Drill fixes to Units 3 to 5 (2026-11-29). No Unit 8 lesson changed; its numbers moved with Units 3 to 7.

Drill fixes to Units 6 to 12 (2026-11-29). Lesson 3's title says *je me suis réveillée*, and its example *Ensuite, je me suis lavée et je me suis habillée* drops *je me suis levée*: *lever* is taught in Lesson 11. Lesson 6's conditional examples give a reason (*Avec plus de temps, nous ferions les courses ensemble*). Every example is now checked by its lesson. The numbers moved with Unit 6: with *posséder* and *soulever* held, the check with no fixed lesson cost falls from 1.018 to 1.015, still faster. The version before is kept in `accept/gen-unit8.pre-drill612.mjs`.

Final drill fixes (2026-11-29). Lesson 13 no longer lists *ans*, which Unit 2 Lesson 1 teaches (8 spellings become 7). The run had charged the second listing, so the plan's Unit 8 ends at 80.8 hours instead of 80.9, and both J fall by 0.17% over the shorter window; the ratio stays 1.22. The old order run on the fixed code gives the old numbers exactly, so the change comes from *ans* alone. Reading 8's teacher now says *Écoutez… Pensez… Parlez* to the class, and its table drops the unused cards *on se pose des questions*, *Écoute bien !*, *Pense !*, *Parle !* and *tes amis*.

Prediction written before the run (version A): end at about 82.8 hours, VP about 7,700, S about 31.5 million, 1.10 times today, 1.27 at 50 hours, 1.08 at 100 hours, with the no-fixed-lesson-cost variant the risk. Result: 83.0 hours, VP 7,684, S 31.6 million, 1.08, 1.23, 1.09, all hits, and FAIL on that variant (0.938). A check of that variant's numbers was predicted at 0.95 to 0.999 and came in at 0.938, a miss: A's longer unit costs more there than estimated. Version B was predicted at 80.2 hours, VP 7,420, S 30.1 million, 1.16, 1.31, 1.12 and 1.02 on that variant, and came in at 80.2 hours, VP 7,426, S 30.2 million, 1.21 (4% over), 1.31, 1.19 (6% over) and 1.03: all hits. The probes R1 to R3 were hits too. One miss, not two in a row.

## Unit 9 (planned 2026-11-29, version A, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit9.json 9`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences averaged over the first 89.4 study hours, 10,088,206 against today's 8,194,103 (1.23 times; 9,979,842 against 8,117,294 before the pass, 9,944,354 before the guide credit, 1.17 before the conditional move); over the first 50 hours 1.26 times; at the end of the unit 38.3 million against today's 29.4 million at its own end (86.2 h); at 100 hours, with Units 10 on still today's, 1.20, not yet judged because the plan ends Unit 9 at 89.4 hours. Against the same items in a book order (Édito A1) 1.54 times, and in a Duolingo order 2.14 times, over 89.4 hours. Faster under all four cost variants (no fixed lesson cost: 1.08 times); no lesson takes more than 35 first-pass minutes; order problems 18, against today's 21; every word in the graph; no word of today's Units 1 to 9 left unplaced. Ahead of today at every 10-hour mark from 10 to 100 hours.**

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Verbs like *parler*, and what had happened: *j'avais déjà…* | organiser, annuler, souhaiter, féliciter, épouser, apprécier, terminer, signifier, comparer, concentrer, exiger, raser | 12 |
| 2 | *il faut*, and why: *car*, *puisque*, *à cause de* | falloir, faut (*il faut partir*), fallait (*il fallait partir*), faudra (*il faudra partir*), car, puisque, grâce (*grâce à toi*), cause (*à cause de*), motif (*c'est pour quel motif ?*), exemple (*par exemple*) | 10 |
| 3 | *sortir*: *je sors ce soir* | sortir, sors (*je sors ce soir*), sort (*elle sort du travail*), sortons, sortez, sortent, sortie (*la sortie*) | 7 |
| 4 | Going out and going back: *je suis sortie*, *elle est venue* | tomber, retourner, venue (*elle est venue*), venus, venues, après-midi, bagage (*mes bagages*) | 7 |
| 5 | Guide: The past with *être*: which verbs, which endings | Verbs of coming, going and change (*aller*, *venir*, *partir*, *arriver*, *naître*, *mourir* and their like) and every verb with *se* build the past with *être*; the participle then agrees with the subject as an adjective does (*elle est partie*, *ils sont partis*), a group of men and women takes the masculine (*Pierre et Marie sont partis*), and the same verbs keep *être* in the pluperfect (*elle était déjà partie*). It gathers the past with *être*, the past of verbs with *se* and participle agreement (Unit 8 Lesson 3). It teaches the pluperfect with *être* first: the run counts that pattern from here, and Unit 15 Lesson 5 gives it its lesson. No new word. | guide |
| 6 | Where things are: *au-dessus*, *en dessous*, *parmi* | parmi, dessus (*au-dessus de*), dessous (*en dessous de*), fenêtre, assis (*il est assis*), asseoir (*s'asseoir*), assieds (*assieds-toi*, *je m'assieds*), asseyez (*asseyez-vous*), endroit, banc, fond (*au fond de*), travers (*à travers*) | 12 |
| 7 | Finding the place: *en face de*, *au bout de*, *au bord du lac* | face (*en face de*), milieu (*au milieu de*), bout (*au bout de*), coin (*au coin de*), distance, proche, lointain, lac, bord (*au bord de*), vers | 10 |
| 8 | *il faisait beau*: the imperfect of the verbs you use most | prenais, voulais, vouliez, voulait, mangeais, comprenais, savais, chaque, habitude (*d'habitude*), repos (*un jour de repos*), chaleur, dehors | 12 |
| 9 | Scene and event: *soudain*, *tout à coup*, *le lendemain* | soudain, coup (*tout à coup*), remarquer, lendemain (*le lendemain*), chance (*quelle chance !*), surprise (*quelle surprise !*), rencontre, célèbre | 8 |
| 10 | Reading 9: Une Histoire du Passé | same story; table: *vue*, *vus* (*elle nous a vus*), *celles*; *autour*, *jardin*, *fin*, *dit*, *ma* and *parce que* are known from the tables of Readings 2, 4, 5 and 8; le Jardin du Luxembourg, la Sorbonne, le Café de Flore, Lyon, *Amélie* and Le Procope are glossed as names; *qui est derrière le cinéma* is glossed whole and *ce que nous voulons faire* is a table card; *si beau* is glossed "*si* here means so" | |
| 11 | Unit 9 Practice | none | |
| 12 | Unit 9 Exam | none | |

Why it is faster (at the end of the unit, plan against today: verb phrases VP 8,788 against 7,245; complements K 4,337 against 4,028; frames F 1,360 against 1,255; Unit 9 raised the plan's VP from 7,437, K from 4,067 and F from 1,275):

- **Two frames from today's Unit 10 take every verb the learner knows** (199 at the end of the unit): the pluperfect, *j'avais déjà* + participle (Lesson 1, today @137), and *il faut* + infinitive (Lesson 2, today @131): *Quand je suis arrivée, ils avaient déjà commencé. Il faut partir, il est tard !* Without them version A ended the unit at VP 8,179, and its ratio was 1.22 to the end of the unit and 1.18 at 100 hours (probe S1 on version A, `accept/predictions.md`; the probes were not rerun after later passes).
- **Fourteen verbs gain a present**: the twelve -er verbs of Lesson 1, and *tomber* and *retourner* in Lesson 4; *falloir* gains *il faut*. *sortir* gets its present in Lesson 3 too, but the run does not count it as conjugable: its present forms are ones today never teaches, and the graph gives it no present paradigm. The unit ends with 199 known verbs, 182 of them conjugable (Unit 8: 181 and 164; `scratchpad u15data/verbcount.mjs`).
- **Eight teaching lessons and a guide, against today's ten and a guide** (today's Passé Composé of -er Verbs lesson teaches only additions, now held): Unit 9 takes 8.7 hours (80.8 to 89.5 h), today's 10.6 hours (75.6 to 86.2 h). Today's Unit 9 adds more to VP, K and F than the plan's (VP +1,487 against +1,148, K +303 against +270, F +448 against +85) because it teaches what the plan already taught in Units 3 to 8: *entrer*, *rester*, *monter*, *jouer*, *décider*, *devenir*, *naître* and *mourir*, the past with *être*, *décider de* and *commencer à*, and *il y a*, whose nouns make most of today's F.
- **The 100-hour change**, from 1.18 after Unit 8 to 1.19: with today's Unit 9 lessons copied in unchanged and all 53 of its additions held (probe S0 on version A), the ratio was 1.16: the held block grew to 210 and moved behind Unit 9 in both orders. Version A's lessons took it from 1.16 to 1.21, 0.03 of it from the two pulled frames (S1 against A). The held block now holds 190 additions; it starts at 89.5 hours in the plan and at 86.2 hours in today's order.

Each lesson's place and fillers:

- 1: the largest gain comes first: twelve verbs the present conjugates at once, and a frame that takes every verb. All twelve are today's Unit 9 additions, the ones that are positive and conjugable. The pluperfect is built from *j'avais* (Unit 5) and the participles (Unit 4), so it brings no new form, and a story in the past needs what had happened before it: *On organise une fête pour Marie samedi. J'avais déjà terminé mon café. Le vol est annulé ! Je te souhaite une bonne journée. Je te félicite ! Il a épousé son amie d'école. J'apprécie beaucoup ton aide. Qu'est-ce que ça signifie ? On compare les prix. Je me concentre sur mon travail. Ce travail exige beaucoup de temps. Il se rase tous les matins. Tu avais oublié tes clés ?* Culture note: in France only the civil wedding at the town hall is legal, and a religious ceremony may follow it but never come first.
- 2: *il faut* takes every verb, and the reason words build the sentences around it; Reading 9 opens on a reason (*j'étais content parce que c'était le week-end*) and gives others with *car*, *comme* and *grâce à*: *Il faut prendre le bus. Il ne faut pas oublier tes clés. Je suis content parce que c'est samedi ! On va au parc, car il fait beau. Puisque tu es là, on y va ! Grâce à toi, j'ai trouvé mes clés ! À cause du soleil, il faut boire beaucoup d'eau. Par exemple, on peut aller au cinéma.* *le motif* is the reason an office or a doctor's asks for: *Bonjour, c'est pour quel motif ? J'ai rendez-vous à dix heures.* *exemple* is an addition. *chaleur* and *dehors* moved to Lesson 8 to keep this lesson within 35 minutes (2026-11-29).
- 3: *sortir* gets its own lesson with its present before its past, as every verb lesson since Unit 3 has; Reading 9 uses *j'ai voulu sortir* and *ma sortie*. Today never teaches *sors*, *sort*, *sortons*, *sortez* or *sortent*, so the plan alone pays for them; *sort* is listed as *sort [sortir]*, so the run reads it as the verb form and not as the noun *sort* (fate, today @170): *Je sors ce soir avec des amis. Tu sors avec nous ? Elle sort du travail à six heures. Nous sortons dîner samedi. Vous sortez souvent ? Ils sortent du cinéma. Où est la sortie ?*
- 4: the past with *être* (Unit 8) gets the rest of the verbs today teaches with it, and *venir*'s other participles; Reading 9 uses *j'ai voulu sortir*, *elle est venue* and *ma sortie*. *sorti*, *tombé* and *retourné* come from Unit 4's participle rule. *tomber* falls on dates and nights here, since the withdrawn plan found *Elles sont tombées hier* unpleasant: *Samedi après-midi, je suis sortie avec des amis. On est sortis ensemble. Marie est venue à notre table. Vous êtes venus en train ? Mes sœurs sont venues ensemble. Il est retourné à Lyon avec ses bagages. Mon anniversaire tombe un samedi ! La nuit tombe.* *après-midi* comes from Reading 9, *bagage* is an addition.
- 5: the guide follows Lesson 4, when the learner has the past with *être* on fifteen verbs (*aller*, *venir*, *partir*, *arriver*, *entrer*, *rester*, *monter*, *rentrer*, *revenir*, *devenir*, *naître*, *mourir*, *sortir*, *tomber*, *retourner*) and on the *se* verbs. It gathers them, shows the endings agreeing as adjectives do, shows that a group of men and women takes the masculine (*Pierre et Marie sont partis*), and that these verbs keep *être* in the pluperfect (*elle était déjà partie*).
- 6 and 7: place words add complements and no verb, so they follow the verb lessons; things in a room come before places in a town, as in the withdrawn plan. Reading 9 puts Pierre *assis sur un banc*, the narrator *près du lac* and *vers lui*, and the café *à côté des fenêtres*: *Le tableau est au-dessus du lit. Il habite juste en dessous de chez moi. Pierre est assis sur un banc, sous un arbre. Elle est assise à côté de moi. Tout le monde est assis ? Parmi les étudiants, il y a des Français. La chambre est au fond, à gauche. Je regarde la mer à travers la fenêtre. C'est un endroit calme. Assieds-toi sur le banc ! Asseyez-vous près de la fenêtre, madame. Je m'assieds au fond de la classe.* Then: *Le café est en face du jardin. Il y a un arbre au milieu de la place. La gare est au bout de la rue. La boulangerie est au coin de la rue. On mange au bord du lac ? Il y a des arbres le long du lac. On arrive vers midi. Le café le plus proche, s'il vous plaît ? C'est à quelle distance d'ici ? Il vient d'un pays lointain. Pour aller à la gare, il faut prendre le bus.* *assis* is taught as a position after *être*; *assise* follows Unit 8's agreement. *assieds* and *asseyez* (gap-fill pass) are the forms of *s'asseoir* people say; the graph holds *je m'assieds* and not *je m'assois*, so the lesson teaches *je m'assieds*, and today never teaches either form. *travers* was held by Unit 8 for these lessons; *fond* and *bord* are additions; *coin* comes from today's Unit 11, as the withdrawn plan moved it. *tout le monde* (a fixed phrase today teaches in Unit 4) is listed by no lesson of Units 4 to 8, although Units 7 and 8 use it in examples; Lesson 6 lists it. Culture notes: the banks of the Seine in Paris have been on UNESCO's World Heritage list since 1991, and the *bouquinistes* sell old books from green boxes along them (Lesson 7). Baron Haussmann rebuilt much of Paris between 1853 and 1870, and his stone apartment buildings still line its streets (Lesson 7).
- 8: the imperfect forms today teaches for the verbs the learner uses most. Unit 5 already counts the imperfect, so they add no sentence and come late, before Lesson 9, which leans on them. Reading 9 uses *il faisait*, *je voulais*, *il voulait*, *je le comprenais* and *je ne savais pas*; *faisait* has been taught since Unit 5 Lesson 5 (*il faisait chaud*). *mangions*, *levais* and *aimait* come from Unit 5's endings and are not listed: *Hier, il faisait beau. D'habitude, je prenais le bus. Quand j'étais petite, je voulais être peintre. Vous vouliez un café ? Pierre voulait un nouveau travail. Chaque samedi, je mangeais au marché. Je ne comprenais pas le français. Je ne savais pas ! Le samedi, c'était mon jour de repos. Avec la chaleur, je mangeais dehors tous les soirs.* *repos* and *chaleur* are additions. *chaleur* and *dehors* came here from Lesson 2 (2026-11-29): the weather and what people used to do are what the imperfect describes, and Reading 9, after this lesson, uses *dehors*.
- 9: with both pasts owned, *soudain* and *tout à coup* break a scene in the imperfect with an event in the past, the way Reading 9 is told, and *pendant que* holds the scene: *Nous mangions quand, soudain, Marie est venue à notre table. Quelle surprise ! J'étais au parc quand, tout à coup, j'ai vu Pierre. Tout à coup, j'ai remarqué Pierre sur un banc. Tu as remarqué ? Il a changé ! Pendant que nous mangions, il faisait beau. Le lendemain, je suis rentré à Paris. Marie a dû partir à neuf heures. Tu as de la chance ! Grâce à cette rencontre, nous avons passé l'après-midi ensemble. Le Café de Flore est très célèbre.* *dû*, the one participle today teaches in Unit 9, has been listed in Unit 4 Lesson 6 since the drill of Units 3 to 5 (*j'ai dû partir*). *surprise* is the noun Reading 9 uses (*Quelle surprise !*), moved up from today's Unit 16; the graph's participle of *surprendre* stays in the table. *lendemain* is an addition, and *remarquer* (gap-fill pass) is one of the 45 additions to today's Units 1 to 5 held since Unit 7. Culture note: in *Amélie* (2001), Amélie works at the Café des Deux Moulins in Montmartre, a real café you can visit.

Every example word above is taught by its lesson or an earlier one, or is a Reference word (checked lesson by lesson by `scratchpad u15data/exwall.mjs` on `drill612/ex/ex9.txt`, with the names skipped).

Reading 9 uses *il faisait*, *je voulais*, *il était assis sur un banc*, *vers lui*, *soudain*, *dehors*, *car*, *grâce à cette rencontre*, *à côté des fenêtres*, *elle est venue*, *Marie a dû partir*, *je ne savais pas*, *je le comprenais*, *célèbre*, *l'après-midi* and *ma sortie*. The audit (`accept/unit-audit.mjs unit9.json 9`) finds 228 of its 237 words taught. The nine others: *celles*, *vue* and *vus* (Reading 9's table; *vus* agrees with *nous* before *avoir*, a rule no lesson needs yet), and *autour*, *jardin*, *fin*, *dit*, *ma* and *parce* (tables of Readings 2, 4, 5 and 8). No form today teaches in Unit 9 is left out of a lesson; *celles* is in Reading 9's table. The run reads *venue* as the noun (an arrival, not a course word) and charges *venir*'s participle with *venir* at 3.3; it is listed because a learner who says *je suis venu* needs *elle est venue* the same day, as Unit 8 listed *mort*, which the run reads as the noun.

Words moved:

- Placed from today's Unit 9 additions (19): *organiser*, *annuler*, *souhaiter*, *féliciter*, *épouser*, *apprécier*, *terminer*, *signifier*, *comparer*, *concentrer*, *exiger*, *raser* (Lesson 1); *exemple* (2); *bagage* (4); *fond* (6); *bord* (7); *repos*, *chaleur* (8); *lendemain* (9). From the held block: *travers* (6) and, in the gap-fill pass, *remarquer* (9).
- In from later units: *falloir* and *il faut* + infinitive (today Unit 10) and the pluperfect (today Unit 10); *coin* (Unit 11); the noun *surprise* (Unit 16).
- Today's lessons that go: Causal Words (to Lesson 2), Spatial Prepositions (6), More Spatial Relations (7), *être* Verbs and Participle Agreement (4), Imparfait Formation (8), Passé Composé vs Imparfait (9). Passé Composé of -er Verbs and the two Irregular Past Participles lessons go: Unit 4 teaches the participle rules and *eu*, *été*, *vu*, *voulu*, *pu*, Unit 6 *compris*, *chance* goes to Lesson 9 and *dû* to Unit 4 Lesson 6. Past Tense Composition goes: Unit 7 teaches *décider* and its frames. Their cards for taught words (*parce que*, *comme*, *près de*, *loin de*, *la gare*, *décider de*) become examples.
- Held in the same place in both orders, at the start of Unit 10 (190):
  - 34 of today's Unit 9 additions: *prononcer* (its changed form *prononçons* is never taught, as Unit 7 held *lancer*); *élever* and *libérer* (*élève* and *libère* are never taught, as Unit 8 held *espérer* and *enlever*); *planter* (as *adresser*: the graph had no -er present for it until 2026-11-30; whether a lesson should place it now is open); *joindre*, *paraître*, *vaincre*, *conquérir* and *souffrir* (irregular; today teaches no form of them); *fournir*, *envahir* and *guérir* (the -ir present, today Unit 14); *exploser*, *meurtre*, *maladie*, *médicament*, *soldat* and *armée* (war, crime or illness; nothing in Unit 9's day out calls for them, and fillers stay positive); *papier*, *règle*, *recherche*, *condition*, *carrière*, *légende*, *conséquence*, *alliance*, *affaire*, *chef*, *patron*, *équipe*, *paix*, *état*, *président* and *société* (no Unit 9 sentence needs them, as Unit 8 held *cheval* and *point*).
  - 156 held since today's Units 1 to 8, each for the cause Unit 8 gives above. The causes still hold in Unit 9: today still teaches no form of the 36 irregular verbs, the -ir and -re presents still come in Unit 14, the changed forms are still never taught, nothing in Unit 9 calls for the negative verbs, and no Unit 9 sentence needs *cheval*, *point*, *force*, *chasse*, *protection* or *faveur*. The 45 additions to today's Units 1 to 5 with no teaching cause to wait stay held, as the Unit 8 drill kept them.

Gaps in today's items, filled in the gap-fill pass: the future of *être* and *avoir* (Unit 6 Lesson 2), *connu* and *cru* (Unit 7 Lessons 3 and 4), and in this unit *il fallait* and *il faudra* (Lesson 2), the present of *sortir* (Lesson 3) and *assieds-toi*, *asseyez-vous* and *je m'assieds* (Lesson 6). Today never teaches any of them, and the plan alone pays for them.

Withdrawn-plan points: kept are the reasons first (*Je suis content parce que c'est samedi !*), *en dessous de* for *au-dessous de*, *assis* as a position, *au coin de* moved up, the guide on the past with *être* after its lessons, the scene-and-event lesson with *soudain*, *tout à coup* and *le lendemain*, and the bouquinistes, Haussmann, *Amélie* and Le Procope notes (Le Procope opened in 1686 and calls itself the oldest café in Paris; Reading 9). Not needed: own lessons for *habiter*, *décider*, *rentrer* and the six participles (Units 3, 4 and 7 teach them), and the reflexive-past lessons (Unit 8, Lesson 3); *sortir* has no present in today's course, so it joins Lesson 3; the two imperfect lessons become one, since Unit 5's endings give every form except the ones Lesson 7 lists; *pluie* (Unit 12) is not pulled, since *soleil* (Unit 5) gives the weather reason and *chaleur* (Lesson 8) the summer scene. Placed although the withdrawn plan dropped or left them: *motif*, *distance* and *lointain*, since the items are fixed. Not added: *assise*, *étagère*, *lampe* and *revenu*, *revenue*, *revenus*, *revenues*, which are not in today's items. Exercise fixes that still apply: *Je ne viens pas parce que je suis malade* becomes *Je suis content parce que c'est samedi !*; *On va partir puisque tu es là* becomes *Puisque tu es là, on y va !*; *Grâce à mon aide, tu as fini à temps* becomes *Grâce à toi, j'ai trouvé mes clés !*; *il-y-a des français* becomes *il y a des Français*; *au-dessous* becomes *en dessous de* with a noun, and *sofa* becomes *lit*; *rivière*, *route* and *fontaine* give way to *Il y a des arbres le long du lac* and *Il y a un arbre au milieu de la place*; *Mets-toi à côté de moi* becomes *Viens à côté de moi !*; *Tu as été content ?* becomes *Tu étais content ?*, *On a été à Paris* becomes *On est allés à Paris*, *Je n'ai pas eu raison* becomes *Tu as eu raison !*; *Vous avez mis mon manteau ?* becomes *Où est-ce que tu as mis mon manteau ?*; the *être* items drop *descendue* (*descendre* has no lesson) and *Elles sont tombées hier*, and *On est sorti ensemble* becomes *On est sortis ensemble*; *Tu étais où ?* is glossed "Where were you?"; *Ce jour-là, j'ai été malade* becomes *Ce jour-là, il faisait beau*; *Je marchais tranquillement* becomes *J'étais au parc*; the practice blank *La banque est ___ de l'école* (French says *devant l'école*) and *à cause de du* are fixed; the reflexive-past items get situations, not bare English to translate; the exam keeps to 35 items and drops *au-dessous de*. No longer needed, because the verbs are now taught: the fixes for *commencer*, *travailler*, *aider*, *fini*, *écouté*, *marcher*, *appelé*, *jouais*, *étudiait*, *habitaient*, *allions*, *vouliez* and *arrivé*. Kept: *comme* is labelled everyday French. Dropped: the *rentrée* note (no Unit 9 lesson teaches *la rentrée*).

Gap-fill pass (2026-11-29). Lesson 2 now lists *il fallait* and *il faudra* beside *il faut*: *Hier, il fallait partir tôt. Il fallait le dire ! Demain, il faudra prendre le train. Il faudra partir à huit heures, car il y a du monde.* The new Lesson 3 gives *sortir* its present, and *sortir* and *sortie* move there from the past-with-*être* lesson (now Lesson 4). Lesson 6 adds the forms of *s'asseoir*, and Lesson 9 adds *remarquer*, a held early addition a scene broken by an event needs. Every example is taught by its lesson (`exwall.mjs`, scratchpad `gapdata/ex/ex9.txt`). Lessons 3 to 11 become 4 to 12. The unit takes 55 minutes more, and today's order now teaches *sembler* and *remarquer* at its own modules (@27 and @60), so the ratio over the unit falls from 1.23 to 1.17. The accepted version A is kept in `accept/gen-unit9.pre-gapfill.mjs`.

Drill fixes to Units 3 to 5 (2026-11-29). Lesson 8 no longer lists *faisait* (Unit 5 Lesson 5) and Lesson 9 no longer lists *dû* (Unit 4 Lesson 6), so the unit ends 0.1 hours sooner. The version before is kept in `accept/gen-unit9.pre-drill345.mjs`.

Drill fixes to Units 6 to 12 (2026-11-29). No Unit 9 lesson changed. Lessons 6 and 7 replace *Mes chaussures sont en dessous du lit* with *Il habite juste en dessous de chez moi*, Reading 9's table glosses *qui est derrière le cinéma* whole and *si beau*, and Reading 9 gains four flags. Every example is now checked by its lesson. The numbers moved with Unit 6 (no fixed lesson cost: 1.061 to 1.059).

Prediction written before the run: end at about 88.4 hours, VP about 8,560, K about 4,230, S about 36.2 million, 1.24 times today, 1.31 at 50 hours, 1.22 at 100 hours, and about 1.05 with no fixed lesson cost. Result: 88.4 hours, VP 8,585, K 4,337, S 37.2 million, 1.23, 1.31, 1.21 and 1.08: all hits. The probes S0 and S1 were hits too.

Guide credit (2026-11-29). The guide (Lesson 5) shows the pluperfect with *être* (*elle était déjà partie*), so the run now counts that pattern from the guide, where it counted it from Unit 15 Lesson 5. The pattern takes every verb the learner knows, 203 more verb phrases at the end of the unit (VP 8,788 against 8,585), and S ends at 38.1 million against 37.2 million. Predicted before the run: J 9.99 million and VP 8,786; result 9,981,368 and 8,788, a hit. The same rerun put the size check on first-pass time: Lesson 2 lists 12 spellings and 4 patterns and teaches three forms of *falloir*, 37 minutes against the limit of 35. It is not resized here.

Size trim (2026-11-29). *chaleur* and *dehors* moved from Lesson 2 to Lesson 8, so Lesson 2 takes 35 first-pass minutes (10 spellings, 4 patterns) and Lesson 8 34 (12 spellings). Lesson 2's examples now give the weather reason with *soleil* (*À cause du soleil, il faut boire beaucoup d'eau*) and go out with *au parc* (*On va au parc, car il fait beau*). The unit still ends at 89.5 hours; J went from 9,981,368 to 9,979,842 (1.23 times today, as before; 1.28 over the first 50 hours). Predicted before the run: hours unchanged, J within 0.1%, Lesson 2 at 35 and Lesson 8 at 34 minutes; a hit. The version before is kept in `accept/gen-unit9.pre-trim.mjs`.

## Unit 10 (planned 2026-11-29, version B, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit10.json 10`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences averaged over the first 102.6 study hours, 15,200,685 against today's 12,645,784 (1.20 times; 1.19 before the guide credit, 1.14 before the conditional move); over the first 50 hours 1.26 times (1.28 before the pass); over the first 100 hours, judged because the plan reaches 100 hours, 14,053,519 against 11,670,810 (1.20; 1.19 before the guide credit, 1.14 before the conditional move); at the end of the unit 61.4 million against today's 51.5 million at its own end (101.7 h). Against the same items in a book order (Édito A1) 1.53 times, and in a Duolingo order 2.11 times, over 102.6 hours. Faster under all four cost variants (no fixed lesson cost: 14,788,032 against 14,222,419 over 108.4 hours, 1.040 times; 1.030 before the pass, 1.019 before the guide credit, 1.018 before the final drill fixes, 1.026 before the drill fixes to Units 6 to 12, 0.99 before the conditional move); no lesson takes more than 35 first-pass minutes; order problems 18, against today's 21; every word in the graph; no word of today's Units 1 to 10 left unplaced. Ahead of today at every 10-hour mark from 10 to 100 hours.** Version A had the same lessons in another order and passed at 1.21; what B changed is under "Version A".

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Verbs like *parler*, and *il faut que tu manges* | rêver, briller, respecter, emménager, débrouiller, insister, consoler, transformer, fabriquer, représenter, situer, vider | 12 |
| 2 | *il faut que* with *être*, *avoir*, *aller* and *faire* | soit, soient, aies, ait, aille (*il faut que j'y aille*), ailles, fasse, fasses, ménage (*faire le ménage*), lessive (*faire la lessive*), poubelle, sage | 12 |
| 3 | *je veux que*: a wish for someone else | vienne, viennes, parte, partes, dise (*il faut que je te dise quelque chose*), dises, deviennent, rêve, ange (*tu es un ange*) | 9 |
| 4 | A feeling + *que*: *je suis contente que tu sois là* | puisse, puisses, puissions, aient (*je suis contente qu'ils aient leur billet*), heureuse, triste, désolé, regretter, reconnaissant, dommage (*c'est dommage que*) | 10 |
| 5 | Not so sure: *je ne pense pas que*, *je doute que* | sache, saches, douter, viendra, sauras, impossible (*c'est impossible !*), hasard (*par hasard*), expert | 8 |
| 6 | Before, so that, although: *avant que*, *pour que*, *bien que* | comprenne, comprennes, prenne (*il faut que je prenne le bus*), prennes, pont, quartier, couverture | 7 |
| 7 | Guide: Which *que* changes the verb | After *que*, a need, a wish, a feeling, a doubt, and *avant que*, *pour que* and *bien que* change the verb (*il faut que tu partes*); *je pense que*, *je sais que* and *parce que* keep it (*je pense qu'il vient*). For -er verbs the changed forms are forms the learner owns. It gathers the nine subjunctive patterns of Lessons 1 to 6; no new word. | guide |
| 8 | Having it done: *je fais réparer*, *je me fais couper les cheveux* | couper, réparer, maquiller, nettoyer, examiner, construire, panne (*en panne*), propriétaire, serrure, fuite (*une fuite d'eau*) | 10 |
| 9 | More verbs like *parler*: *ça glisse !*, *il ne faut pas gaspiller* | glisser, gaspiller, polluer, pollution, bloquer, marquer, juger, citer | 8 |
| 10 | Where you would go: *j'irais* | irais, irait, irions, iriez, iraient, campagne, sud, nord | 8 |
| 11 | If I were rich: *si j'étais*, *je serais* | serais, serait (*ce serait génial*), serions, seriez, seraient, aurais, aurait (*il y aurait*), aurions, auriez, auraient, trésor, retraite (*à la retraite*) | 12 |
| 12 | Guide: Will and Would, One Stem | The future and the conditional share one stem and differ in the ending: *je serai* and *je serais*, *j'aurai* and *j'aurais*, *j'irai* and *j'irais*, *je ferai* and *je ferais*, *nous pourrons* and *nous pourrions*. It gathers the future (Unit 6 Lesson 1) and the conditional (Unit 5 Lesson 10); no new word. | guide |
| 13 | If I had known: *si j'avais su* | réussir, perdre, concours, espoir | 4 |
| 14 | While doing: *en mangeant*, *en marchant* | mangeant, faisant (*en faisant les courses*), prenant, rapidement, facilement, complètement, sérieusement, courant (*au courant*) | 8 |
| 15 | *acheter* and *essayer*: the stem changes before a silent ending | acheter, achète, achètes, achètent, achèterais, essayer, essaie, essaies, essaient, cadeau, parfum | 11 |
| 16 | Reading 10: Mes Rêves et Mes Espoirs | same story; table: *sens* (*je me sens mieux*), *soutiennent* (*me soutiennent*), *réussisse* and *réussissions* (the *-iss-* stem comes in Unit 14 Lesson 1); glossary: *assise*, *savait*, *saura*; *appelle*, *dit*, *ma*, *sa*, *fin* and *parce que* are known from the tables of Readings 2, 4, 5 and 8; Notre-Dame, Montmartre, le Louvre, la Seine, la Tour Eiffel, Nice, Bordeaux, Sophie and Marc are glossed as names | |
| 17 | Unit 10 Practice | none | |
| 18 | Unit 10 Exam | none | |

Why it is faster (at the end of the unit, plan against today: verb phrases VP 13,328 against 11,936; complements K 4,599 against 4,287; frames F 1,443 against 1,336; Unit 10 raised the plan's VP from 8,788, K from 4,337 and F from 1,360):

- **Fourteen frames, each taking every verb the learner knows** (230 at the end of the unit): nine with the subjunctive (*il faut que*, *je veux que*, a feeling + *que*, *je ne pense pas que*, *je doute que*, *il est possible que*, *avant que*, *pour que*, *bien que*), *il est* + adjective + *de*, *si* + the imperfect, *si* + the pluperfect, *faire* + a verb and *en* + -ant. After *que*, an -er verb keeps the forms the learner owns (*il faut que tu manges*, *avant que nous parlions*), so every frame opens on known verbs, and the ten verbs with their own subjunctive forms get them in the lesson whose frame first needs them.
- **Thirty-one verbs join** (230 known at the end of the unit, 211 of them conjugable; Unit 9 ended at 199 and 182; `scratchpad u15data/verbcount.mjs`): nineteen -er verbs in Lessons 1 and 9, seventeen of them today's Unit 10 additions; *regretter* and *douter* with their frames; the five -er verbs of Lesson 8 and *construire*; *réussir* and *perdre* (in the past and after other verbs); *acheter* and *essayer*. *devenir* becomes conjugable with *deviennent*.
- **Thirteen teaching lessons and two guides, against today's sixteen and a guide**: Unit 10 takes 13.2 hours (89.5 to 102.7 h), Lesson 10 and the guide from Unit 6 included, today's 15.4 hours (86.2 to 101.6 h), with the same 34 placed additions in it. Today's Unit 10 adds more to VP than the plan's, and about as much to K and F (VP +4,691 against +4,507, K +259 against +262, F +81 against +83) because it also teaches the pluperfect and *il faut* + infinitive, which the plan taught in Unit 9. The plan stays ahead because its Units 3 to 9 gave it more verbs, and because its Unit 10 is shorter.
- **The 100-hour change**, from 1.19 after Unit 9 (13,543,440 against 11,410,552) to 1.19 (13,799,108 against 11,600,870): in the Unit 9 run both orders spend their last hours before 100 on the held additions. With today's Unit 10 copied in unchanged and all 95 of its additions held (probe T0 on version A, `accept/predictions.md`; the probes were not rerun after later passes), both orders taught Unit 10 inside 100 hours, and the ratio was 1.20; version B's lessons took it to 1.22. The held block now holds 250 additions; it starts at 102.7 hours in the plan and at 101.6 hours in today's order.

Each lesson's place and fillers:

- 1: the largest gain comes first: twelve verbs the present conjugates at once, and *il faut que*, which takes every verb. After *que*, an -er verb uses the present form for *je*, *tu*, *il* and *ils* and the imperfect form for *nous* and *vous*, so the frame needs no new spelling. *rêver* and *briller* are Reading 10's words (*je voulais simplement rêver*, *les lumières brillaient*); the other ten are the positive or neutral, conjugable -er verbs of today's Unit 10 additions: *Il faut que tu manges ! Il faut que je travaille demain. Il faut que nous parlions. Je rêve d'habiter à Montmartre. Le soleil brille ! Je respecte ton avis. On emménage à Lille en septembre ! Je me débrouille en français. Viens avec nous, j'insiste ! Elle console son petit frère. On a transformé la chambre en bureau. On fabrique ce fromage en Normandie. Ce tableau représente la Seine. Le musée se situe au bord de la Seine. Je vide ma valise et je me couche.* Culture note: the Musée d'Orsay opened in 1986 in the Gare d'Orsay, a railway station built for the World's Fair of 1900.
- 2: the forms today teaches with *il faut que* (@129) for the four verbs people use most, in what has to be done at home and before going out. *ménage*, *lessive* and *poubelle* are today's Unit 10 additions, *sage* today's word: *Il faut que je fasse le ménage. Il faut qu'on fasse la lessive. Il faut que tu fasses attention ! Il faut que tu vides la poubelle. Il faut que j'aille à la banque. Bon, il faut que j'y aille ! Il faut que tu ailles voir le Louvre ! Il faut que tu aies confiance en toi. Il faut qu'elle ait son billet. Il faut que ce soit parfait. Il faut que les enfants soient sages. Il faut que tu sois là à huit heures.* *sois*, *soyons*, *soyez*, *aie*, *ayons* and *ayez* are known from Unit 8's commands. Note: *Bon, il faut que j'y aille* is how a call or a visit ends.
- 3: a wish for someone else is *je veux* + a verb (Unit 2) with a person in it, and *venir* and *partir* fill it. Reading 10 is about dreams (*je veux que ma vie soit différente*, *je veux que mes rêves deviennent réalité*); *deviennent* is the form today teaches there for *devenir* (Unit 8), and *ange* is today's wish-lesson addition: *Je veux que tu viennes à ma fête ! J'aimerais qu'elle vienne avec nous. Je ne veux pas que tu partes ! J'aimerais que tu restes avec nous. J'ai un rêve : je veux que ma vie soit différente. Je veux que mes rêves deviennent réalité. Merci, tu es un ange ! Ma mère veut que je mange bien. Il faut que je te dise quelque chose. Je veux que tu me dises tout !* *dise* and *dises* (drill fixes) are the subjunctive of *dire* these frames call for every day; today never teaches them, so the plan alone pays for them.
- 4: the feelings the learner owns (*content*, *heureux*) now take a whole sentence. *aient* (final drill fixes, from Unit 15 Lesson 8) is the form of *avoir* this frame first needs; today never teaches it, so the plan alone pays for it. *triste*, *désolé* and *regretter* are today's words for this frame, *reconnaissant* and *heureuse* Reading 10's, and *dommage* comes from today's Unit 12 additions, since *c'est dommage que* is the everyday way to say it: *Je suis contente que tu sois là ! Je suis heureuse que nous puissions partir ensemble. Je suis triste que tu partes. Je suis désolée que tu ne puisses pas venir. C'est dommage qu'il ne puisse pas venir. Je suis contente qu'ils aient leur billet. Je regrette que tu partes si tôt. Je suis reconnaissante que tu sois là pour moi. Quel dommage !* The second frame, *il est* + adjective + *de*, takes every verb: *Il est important de bien dormir. C'est génial de te voir !*
- 5: doubt sets *je pense que* (Unit 6) against its negative, and possibility sits with it: *Je pense qu'il vient. Je ne pense pas qu'il vienne. Je ne pense pas qu'il sache. Je ne crois pas que ce soit vrai. Je doute que ce soit possible. Il est possible qu'il vienne demain. Il est impossible qu'il vienne ce soir. C'est impossible ! Rien n'est impossible. Il viendra peut-être. Il faut que tu saches une chose. Tu le sauras bientôt. Je l'ai rencontré par hasard. Je ne suis pas expert, mais je ne pense pas que ce soit difficile.* *viendra* is the future today teaches in its possibility lesson (@144), *sauras* the one Reading 10 uses (*tu ne sauras jamais*); *hasard* and *expert* are today's Unit 10 additions; *impossible* (gap-fill pass) is one of the 45 additions to today's Units 1 to 5 held since Unit 7, and a lesson on what is possible needs it.
- 6: three frames with no verb of their own, so they follow the frames a verb carries; Reading 10 uses *avant que nous parlions*. *pont* and *quartier* are Reading 10's words, *couverture* an addition: *Avant que tu partes, on prend un café ? Il faut rentrer avant qu'il fasse nuit. On se promène dans le quartier avant qu'il fasse nuit. Avant que tu partes, on prend une photo sur le pont ? Je parle lentement pour que tu comprennes. Je te donne une couverture pour que tu n'aies pas froid. Bien qu'il fasse froid, on mange dehors ! Bien que ce soit loin, on y va à pied. Il faut que je prenne le bus à huit heures. Avant que tu prennes le train, on prend un café ?* *prenne* and *prennes* (drill fixes) are spelled like *comprenne* and *comprennes*, so they come in the same lesson; today never teaches them, and the plan alone pays for them. Culture note: the Pont Neuf, the "new bridge", finished in 1607, is the oldest standing bridge in Paris.
- 7: the guide follows the six subjunctive lessons. It sorts the phrases that change the verb after *que* (a need, a wish, a feeling, a doubt, *avant que*, *pour que*, *bien que*) from those that keep it (*je pense que*, *je sais que*, *parce que*), and shows on one page that the -er forms after *que* are forms the learner owns.
- 8: of the lessons left, *faire* + a verb adds the most: a frame carried by *faire*, so it takes every verb, and six verbs that fill it, today's words for this frame (@140). The fillers are what people have done for them: *Ma voiture est en panne : je la fais réparer. Je me fais couper les cheveux samedi. Elle se fait maquiller pour la fête. Ils font construire une maison au bord de la mer. Je fais nettoyer mon manteau. On a fait examiner le tableau par un expert. Le propriétaire fait changer la serrure. Il y a une fuite d'eau : il faut la faire réparer. Ça me fait penser à toi. Je fais venir Marie pour que tu sois content. On coupe le gâteau ? Tu peux réparer la porte ?* *construire* is taught as an infinitive after *faire*, since today teaches none of its forms. *panne*, *propriétaire*, *serrure* and *fuite* are additions. Culture note: the Eiffel Tower was built in two years for the World's Fair of 1889, on a permit for twenty years.
- 9: seven more -er verbs, all today's Unit 10 additions, and *pollution* with *polluer*. Reading 10 does not use them, so they come after the frames, as Units 6 to 8 placed their second -er groups; they come before the conditional and *si* lessons and the lessons after them because seven verbs, each taken by every frame the learner knows, add more sentences than those lessons: *Attention, ça glisse ! Il ne faut pas gaspiller l'eau. Les voitures polluent la ville. La pollution, c'est un vrai problème. La rue est bloquée. Ce voyage m'a beaucoup marqué. Il ne faut pas juger les gens. Elle cite souvent Victor Hugo.*
- 10: the conditional of *aller*, from Unit 6 (conditional move, below). Today teaches *irais* to *iraient* in Unit 5 and the plan's Unit 6 listed them; they add no sentences, since Unit 5 already counts the conditional, so they come just before *si* + the imperfect, the lesson whose sentences use them most (*Si j'avais le temps, j'irais à la plage*). The fillers are where people would go: *sud* and *campagne* from today's Units 11 and 12, *nord* a Reference word: *Si j'avais le temps, j'irais dans le sud. J'irais bien à la campagne demain. Tu irais où, toi ? On irait bien au cinéma ce soir, non ? Nous irions dans le nord en train. Vous iriez à Lille avec nous ? Ils iraient bien à la mer en été.*
- 11: *si* + the imperfect, with the result in the conditional. The learner owns both halves from Unit 5; the lesson adds *être* and *avoir* in the conditional, which Reading 10 uses (*tu serais*, *si j'étais toi*): *Si j'étais riche, j'aurais une maison à la mer. Si j'étais toi, je serais content. Si j'avais le temps, j'irais à la plage. Si on trouvait un trésor, ce serait génial ! S'il faisait beau, il y aurait du monde au parc. Si j'étais à la retraite, je voyagerais partout. Tu serais un excellent professeur. Si on avait plus de temps, on pourrait marcher toute la nuit.* *serais* and *aurais* are the forms today teaches (@136); *serait* and *aurait* are listed so that *ce serait* and *il y aurait* can be said, and *serions*, *seriez*, *seraient*, *aurions*, *auriez* and *auraient* (drill fixes, from Unit 15 Lessons 2 and 3) give every other person: *Si nous avions plus de temps, nous serions plus heureux. Avec une maison à la mer, ils seraient contents. Si nous gagnions, nous aurions une maison à la mer.* Today never teaches these eight forms, so the plan alone pays for them. *trésor* and *retraite* are additions.
- 12: the guide sets each conditional beside its future on one stem: *serais* and *serai*, *aurais* and *aurai* (Unit 6 Lesson 2), *irais* and *irai*, *ferais* and *ferai*, *pourrions* and *pourrons*, with *devrais* (Unit 8 Lesson 6) on the stem *devr-*. It comes right after Lesson 11, once *serais* and *aurais* are known.
- 13: *si* + the pluperfect (Unit 9) says what would have happened, and Reading 10 ends on it (*si j'avais su, j'aurais continué mes études*). *j'aurais* and *je serais* + a participle appear inside this frame only; the past conditional as a tense is today's Unit 15. *réussir* and *perdre* are today's words (Reading 10: *je n'ai pas réussi*, *j'avais déjà perdu espoir*); their present comes with the -ir and -re presents (today Unit 14), so they are taught in the past and after other verbs, by Unit 4's participle rules: *Si j'avais su, je serais venue plus tôt. Si j'avais su, je t'aurais appelé. Si tu avais travaillé, tu aurais réussi. Tu vas réussir ! J'ai réussi le concours ! Elle a réussi son examen. J'ai perdu mes clés. Il ne faut jamais perdre espoir.* *concours* is an addition. Culture note: many *grandes écoles* choose their students by a competitive exam, the *concours*.
- 14: one rule gives the -ant form: the *nous* stem + -ant gives every verb except *être*, *avoir* and *savoir* (*mangeant* from *mangeons*, the form today teaches, @139; *faisant* from *faisons* and *prenant* from *prenons*, drill fixes, which today never teaches and the plan alone pays for), and *en* + -ant says two things at once; Reading 10 uses *en rentrant*. *J'apprends en faisant* restores the withdrawn plan's sentence: *J'apprends en faisant. J'écoute de la musique en prenant le bus.* The -ment adverbs are today's Common Adverbs words and say how: *On parle en mangeant. J'écoute de la musique en marchant. En rentrant, j'ai vu Marc. Elle chante en travaillant. J'apprends facilement en écoutant. J'ai appris le français en regardant des films. Il mange rapidement. C'est complètement fini ! Il faut qu'on parle sérieusement. Tu es au courant ?* *courant* is an addition.
- 15: two verbs whose stem changes before a silent ending, by the rule Unit 8 taught with *se lever*: *e* becomes *è* (*achète*, *achètes*, *achètent*, and *achèterais* through the conditional) and *y* becomes *i* (*essaie*, *essaies*, *essaient*); *achetons* and *essayez* follow the -er rule. Two verbs add little, so the lesson comes last, before the reading that opens its daydream on *j'achèterais* and ends on *il faut essayer*: *J'achète du pain tous les matins. Tu achètes les billets ? Ils achètent des fleurs au marché. Nous achetons un cadeau pour Marie. J'achète un parfum pour ma mère. Si j'étais riche, j'achèterais une petite maison à Montmartre. J'essaie de parler français tous les jours. Essaie ce fromage ! Tu essaies encore une fois ? Ils essaient de comprendre. Il faut que tu essaies ! Je peux l'essayer ?* *essaie*, *essaies* and *achèterais* are the forms today teaches (Reading 10); *achète*, *achètes*, *achètent* and *essaient* are never taught by today and are charged to the plan alone. *cadeau* comes from today's Unit 11 additions, *parfum* from Unit 10's. Culture note: in a clothes shop, *Je peux l'essayer ?* asks to try something on, in *la cabine d'essayage* (for recognition).

Every example word above is taught by its lesson or an earlier one, or is a Reference word (checked lesson by lesson by `scratchpad u15data/exwall.mjs` on `drill612/ex/ex10.txt`, with the names skipped).

Reading 10 uses *je veux que ma vie soit différente*, *j'étais contente qu'il soit là*, *j'ai peur que ce soit difficile*, *il faut que tu essaies*, *il faut que tu saches*, *avant que nous parlions*, *si j'étais riche, j'achèterais*, *si j'étais toi*, *si j'avais su, j'aurais continué*, *en rentrant*, *tu ne sauras jamais*, *j'avais déjà perdu espoir*, *je n'ai pas réussi*, *mes rêves deviennent réalité*, *le pont* and *ce quartier*. The audit (`accept/unit-audit.mjs unit10.json 10`) finds 270 of its 283 words taught. The thirteen others: *sens*, *soutiennent* and *réussisse* (Reading 10's table; *réussisse* is the -ir subjunctive, which today teaches in Unit 14); *assise*, *savait* and *saura* (its glossary); *appelle*, *dit*, *ma*, *sa*, *fin* and *parce* (tables of Readings 2, 4, 5 and 8); and *dame*, from the accepted answer *notre dame*, which the reading places. The run places *sentir* and *soutenir* at the reading, with *sens* and *soutiennent*; a listed *sens* would be read as the noun *sens* (today @222), so *sentir* stays in the table. No form today teaches in Unit 10 is left out of a lesson; *sens*, *soutiennent* and *réussisse* are in Reading 10's table. *réussissions*, which the run reads through its -ir ending rule, needs the same *-iss-* stem and joins the table. Three counted patterns the reading uses are not taught yet: the past conditional (*j'aurais continué*, inside *si j'avais su*; today Unit 15), the indirect object pronouns (*je lui ai parlé*; today Unit 11) and *où* after a noun (*ce quartier où les artistes ont vécu*; today Unit 13).

Words moved:

- Placed from today's Unit 10 additions (34): *respecter*, *emménager*, *débrouiller*, *insister*, *consoler*, *transformer*, *fabriquer*, *représenter*, *situer*, *vider* (Lesson 1); *ménage*, *lessive*, *poubelle* (2); *ange* (3); *hasard*, *expert* (5); *couverture* (6); *panne*, *propriétaire*, *serrure*, *fuite* (8); *glisser*, *gaspiller*, *polluer*, *pollution*, *bloquer*, *marquer*, *juger*, *citer* (9); *trésor*, *retraite* (11); *concours* (13); *courant* (14); *parfum* (15).
- In from later units: *cadeau* (today's Unit 11 addition) and *dommage* (today's Unit 12 addition).
- Today's lessons that go: the two forms lessons (each form goes to the frame that first uses it, Lessons 2 to 6, as the withdrawn plan said); Necessity Phrases (Lessons 1 and 2); Wish Phrases (3); Emotion Phrases (4); Opinion Phrases and Possibility Phrases (5); Before, So That and Although Phrases (6); Service Phrases (8); Hypotheticals (11); Past Regret Phrases (13); Common Adverbs and While Doing Phrases (14); Had Already Done Phrases (Unit 9 teaches the pluperfect). Their cards for taught words (*cheveux*, *froid*, *lentement*) become examples.
- Held in the same place in both orders, at the start of Unit 11 (250):
  - 61 of today's Unit 10 additions: *apparaître*, *cuire*, *transmettre* and *admettre* (irregular; today teaches no form of them); *causer* and *placer* (as *adresser*: the graph had no -er present for it until 2026-11-30; whether a lesson should place it now is open); *applaudir* (the -ir present, today Unit 14); *geler*, *suggérer* and *rejeter* (*gèle*, *suggère* and *rejette* are never taught, as Unit 8 held *jeter* and *espérer*; since the drill fixes, Unit 12 Lesson 7 places *geler* with *gèle*); *nier*, *enfermer*, *brûler*, *paresseux*, *malheur*, *larme*, *adieu*, *cimetière*, *monstre* and *fantôme* (harsh, sad or frightening, and fillers stay positive); *prison*, *défense*, *prisonnier*, *tribunal*, *loi*, *juge*, *justice* and *jugement* (courts and crime; nothing in a unit about wishes and dreams calls for them); *songer*, *justifier* and *conserver* (no natural sentence from taught words, as Unit 8 held *creuser*); *esprit*, *intention*, *volonté*, *sécurité*, *contrôle*, *sol*, *fer*, *odeur*, *huile*, *crème*, *membre*, *discours*, *modèle*, *courrier*, *maître*, *agent*, *instruction*, *goutte*, *rayon*, *abri*, *acte*, *parti*, *puissance*, *autorité*, *éducation*, *conviction*, *évidence*, *empereur*, *hauteur* and *statue* (no Unit 10 sentence needs them, as Unit 9 held *papier* and *règle*).
  - 189 held since today's Units 1 to 9, each for the cause Units 8 and 9 give. The causes still hold in Unit 10: today still teaches no form of the 41 irregular verbs, the -ir and -re presents still come in Unit 14, the changed forms are still never taught (Lesson 15 lists changed forms only for *acheter* and *essayer*, whose other forms today's Reading 10 teaches), nothing in Unit 10 calls for the negative words, and no Unit 10 sentence needs the nouns Unit 9 held. The 45 additions to today's Units 1 to 5 with no teaching cause to wait stay held, as the Unit 8 drill kept them.

Gaps in today's items: *serai* and *aurai*, *connu* and *cru*, the present of *sortir*, the forms of *s'asseoir*, and *il fallait* and *il faudra*, which today never teaches, are listed since the gap-fill pass (Units 6, 7 and 9). Not fixed, new in this unit: today teaches *sens* but no other present form of *sentir*; *deviennent* (Unit 10) and *devient* (Unit 12) but not *deviens*, *devenons* or *devenez*; no present form of *acheter* and no *essaient*, though Reading 10 uses *achèterais* and *essaies* (Lesson 15 lists them, charged to the plan alone); and no subjunctive forms beyond the ones Lessons 2 to 6 list (no *fassions*; *aient*, which today never teaches either, is listed in Lesson 4 since the final drill fixes). Since the drill fixes, Lessons 3 and 6 list *dise*, *dises*, *prenne* and *prennes*, Lesson 11 the other persons of *serais* and *aurais*, and Lesson 14 *faisant* and *prenant*; today never teaches them, and the plan alone pays for them.

Version A (`accept/gen-unit10.A.mjs`): the same lessons and spellings, with *si* + the imperfect, *si j'avais su*, and *acheter* and *essayer* as Lessons 8 to 10, the causative as 11, the gérondif as 12 and the second -er group as 13. It passed at 1.21 (14,092,367 against 11,619,813). B orders the lessons after the guide by gain: the causative and the second -er group add more sentences than the two *si* lessons and *acheter* and *essayer*, and B is 1.22 (14,159,267). The end of the unit is the same in both, since the items are the same.

Withdrawn-plan points: kept are the forms inside the frames that use them, one or two verbs a frame; the -er forms after *que* shown as forms the learner owns; *si* + the imperfect built from known halves, with *être* and *avoir* added; *si j'avais su* with *avoir*, showing *je serais venue* inside the phrase; *faire* + a verb with *construire* taught whole after *faire*; the adverbs as fillers where a frame uses them; the Which *que* guide after the subjunctive lessons; *dommage*, *ménage*, *lessive* and *concours* placed; and the *concours*, Pont Neuf, Notre-Dame, Montmartre and Louvre notes (Building on Notre-Dame de Paris began in 1163; after the fire of April 2019, the cathedral reopened in December 2024. Picasso had his studio at the Bateau-Lavoir in Montmartre, and Renoir painted the *Bal du moulin de la Galette* there in 1876. The Louvre was a royal palace before it opened as a museum in 1793; Reading 10). Not needed: own lessons for *arriver*, *commencer*, *finir*, *aider* and *continuer* (Reference or cognate words; the -er rule of Unit 3 conjugates the -er ones, and *finir*'s present waits for the -ir lesson) and for *devenir* (Unit 8); separate lessons for *perdre* and *réussir*, whose present is not taught before Unit 14, so both join Lesson 13; *essayer* joins *acheter* in Lesson 15, under one rule. *se faire couper les cheveux* stays here rather than in a later unit: the graph counts the present *je me fais couper* as the causative. The withdrawn moved-in words Unit 10 no longer needs (*invités*, *aventure*, *journaliste*, *carrière*, *patient*, *avocat*, *ordinateur*, *plan*, *exactement*) stay where the record holds them. Exercise fixes that still apply: *je voyagerais le monde* becomes *Si j'étais riche, j'irais partout dans le monde*; *sérieusement fatigué* becomes *Il faut qu'on parle sérieusement*; the exam's *je me fais réparer ma voiture* is marked wrong, as French says *je fais réparer ma voiture*; *si elle m'avait dit* becomes *si elle me l'avait dit*, and the exam keeps to *si j'avais su* and the phrases Lesson 13 teaches; *j'explique pour que tu comprennes* becomes *Je parle lentement pour que tu comprennes*; *je suis désolé que tu sois malade* and *bien qu'elle soit malade* become *Je suis contente que tu sois là* and *Bien qu'il fasse froid, on sort*; *Bien que je sois fatigué, je t'aide pour que tu partes avant qu'il soit trop tard* strings three frames together and becomes *Bien que je sois fatiguée, je viens avec toi*; *c'est bon de partir tôt* becomes *c'est bien de partir tôt*; *J'étais malade, alors hier j'ai décidé de rester à la maison* becomes *Il faisait beau, alors j'ai décidé de sortir*; *Avant que tu partes, parlons en mangeant* becomes *Avant que tu partes, on prend un café ?*; *Je fais venir Marie pour que tu sois content* is one of Lesson 8's examples; *si tu étais ici* becomes *si tu étais là*; the exam's Reading 10 item that accepts *sais* for *sauras* goes; the forms lessons' bare forms to translate become situations and gap-fills; the exam keeps to 35 items and drops *qui*, *que*, *où*, *dont* and *ce que* after a noun, which Unit 10 does not teach. No longer needed, because the verbs are now taught or free: the fixes for *on marcherait*, *voyagerais*, *j'achèterais une maison*, *Je ne veux pas que tu tombes*, *travailler*, *écouter* and *pratiquer*. Of the eight words the withdrawn plan found over the table, six are now taught (*achèterais*, *voyagerais*, *adorent*, *marchent*, *brillaient*, *existe*); *sens* and *soutiennent* stay in the table. Carried from the withdrawn plan's notes: the *quart d'heure de politesse* is given once, with the invitation in Unit 13 Lesson 4, and the card fix that *il se peut que* is everyday French, not formal, applies to Lesson 5, which takes today's Possibility Phrases card.

Gap-fill pass (2026-11-29). Lesson 5 now lists *impossible* beside *il est possible que* (every example taught by Lesson 5: `exwall.mjs`, scratchpad `gapdata/ex/ex10.txt`). With the forms Units 6, 7 and 9 then listed for the plan alone, the run failed the check that charges no fixed cost per lesson and 4.95 minutes per word and form: 13,856,849 against 13,966,240 over 107.7 hours (0.99 times). The accepted version B is kept in `accept/gen-unit10.pre-gapfill.mjs`.

Conditional move (2026-11-29). Lesson 10 (*j'irais*) and the guide (Lesson 12) came from Unit 6, where they added no sentences. *j'irais* comes just before "If I were rich", whose sentences use it; the guide comes right after it, once *serais* and *aurais* are known. The check passes: 14,309,275 against 13,966,065 over 107.7 hours (1.02 times). Old Lesson 10 becomes 11 and old 11 to 16 become 13 to 18. Lesson 8's *Ils font construire une maison à la campagne* became *Ils font construire une maison au bord de la mer*, since *campagne* now comes in Lesson 10. Every new example is taught by its lesson (`exwall.mjs` on scratchpad `gapdata/cond/ex10.txt`, after *ce week-end*, which the check splits at the hyphen, became *demain*). The version before the move is kept in `accept/gen-unit10.pre-condmove.mjs`. Predicted by arithmetic before the run (scratchpad `gapdata/cm3.mjs`): 102.2 hours, 1.189, 1.285 at 50 hours, 1.191 at 100 hours, 1.024 in that variant. Result: 102.2, 1.190, 1.285, 1.191 and 1.025, a hit.

Drill fixes to Units 6 to 12 (2026-11-29). Lessons 3 and 6 list *dise*, *dises*, *prenne* and *prennes*; Lesson 11 takes *serions*, *seriez*, *seraient*, *aurions*, *auriez* and *auraient* from Unit 15 and lists 12 spellings; Lesson 14 lists *faisant* and *prenant*. Today never teaches any of the twelve, so the plan alone pays for them: the unit takes 31 minutes more as fitted and 59 minutes more with no fixed lesson cost, where it adds no sentence. The check with no fixed lesson cost falls from 1.026 to 1.018 and still passes; predicted by arithmetic at 1.015 (`accept/predictions.md`). Lesson 1's *Qu'est-ce que tu fabriques ?* becomes *On fabrique ce fromage en Normandie*. Every new example is taught by its lesson (`exwall.mjs`, scratchpad `drill612/ex/ex10.txt`). The version before is kept in `accept/gen-unit10.pre-drill612.mjs`.

Final drill fixes (2026-11-29). Lesson 4 lists *aient* (*Je suis contente qu'ils aient leur billet.*), moved from Unit 15 Lesson 8: a feeling + *que* with *ils* first needs it here, and today never teaches it, so the plan alone pays for it (9 spellings become 10). The plan's J over the unit rises by 0.03% and its 100-hour J by 0.04%; every ratio is unchanged to two decimals. Lesson 10's *On irait au cinéma ce soir ?* becomes *On irait bien au cinéma ce soir, non ?*. Reading 10's table drops the unused cards *m'aies dit* and *j'aie perdu* and the glossary row *achèterait*.

Prediction written before the run (version A): end at about 100.0 hours, VP about 13,000, K about 4,530, S about 59 million, 1.19 times today, 1.31 at 50 hours, 1.19 at 100 hours, and about 1.06 with no fixed lesson cost. Result: 100.1 hours, VP 13,092, K 4,577, S 59.9 million, 1.21, 1.31, 1.21 and 1.05: all hits. Probe T0 (today's Unit 10 copied) was predicted at 99.2 hours, S about 54 million and 1.21 at 100 hours, and came in at 99.2 hours, 53.3 million and 1.20: a hit. Version B was predicted at the same end numbers as A and 1.22, and came in identical to A at the end and at 1.22 (14,159,267): a hit. No miss.

## Unit 11 (planned 2026-11-29, version B, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit11.json 11`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences averaged over the first 113.9 study hours, 20,561,246 against today's 17,359,760 (1.18 times; 1.17 before the guide credit, 1.18 before the drill fixes to Units 6 to 12, 1.14 before the conditional move); over the first 50 hours 1.25 times (1.27 before the pass); over the first 100 hours 14,053,519 against 11,807,914 (1.19; 1.18 before the guide credit, 1.13 before the conditional move); at the end of the unit 77.7 million against today's 66.9 million at its own end (114.4 h). Against the same items in a book order (Édito A1) 1.54 times, and in a Duolingo order 2.07 times, over 113.9 hours. Faster under all four cost variants (no fixed lesson cost: 1.08 times); no lesson takes more than 35 first-pass minutes; order problems 18, against today's 21; every word in the graph; no word of today's Units 1 to 11 left unplaced. Ahead of today at every 10-hour mark from 10 to 100 hours.** Version A had no lessons for *offrir*, *envoyer* and *recevoir*; what B changed is under "Version A".

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Verbs like *parler*, and *je lui parle* | profiter, attirer, inspirer, partager, accompagner, corriger, traverser, tourner, renverser, évoquer | 10 |
| 2 | *attendre*, and every verb in -re | attendre, attends, attend, attendons, attendez, attendent, patience (*un peu de patience*) | 7 |
| 3 | Verbs like *attendre*: *je t'entends*, *ça dépend* | entendre, répondre, vendre, défendre, détendre, correspondre, étendre, prétendre, dépend (*ça dépend*), boulanger | 10 |
| 4 | *offrir*: *je lui offre* | offrir, offre (*je lui offre*), offres, offrons, offrez, offrent, offert (*il m'a offert*) | 7 |
| 5 | *envoyer*: *je t'envoie* | envoyer, envoie, envoies, envoient, courrier, paquet | 6 |
| 6 | *recevoir*: what you get | recevoir, reçois, reçoit, recevons, recevez, reçoivent, reçu (*j'ai reçu*), message | 8 |
| 7 | Two pronouns, *je te le donne*, and the people you celebrate | âge (*quel âge as-tu ?*), date (*date de naissance*), naissance, invité, tante, bébé, amour, amitié, couple, camarade, enfance | 11 |
| 8 | Guide: Two pronouns before the verb | Before the verb, two pronouns keep one order: *me*, *te*, *nous*, *vous*, then *le*, *la*, *les*, then *lui*, *leur*, then *y* and *en* (*je te le donne*, *je le lui dis*, *je leur en parle*); after a command the order is *Donne-le-moi !* It gathers two pronouns together (Lesson 7), *lui* and *leur* (Lesson 1) and commands with a pronoun (Unit 8 Lesson 4); no new word. | guide |
| 9 | Work and free time: *je travaille dur*, *je regarde la télé* | dur, boulot, patron, équipe, foot, télé, forme (*en forme*) | 7 |
| 10 | Asking the way: *tout droit jusqu'au feu* | ouest, est (*à l'est*), droit (*tout droit*), jusqu' (*jusqu'à*), feu (*au feu rouge*), plan, lieu, mademoiselle | 8 |
| 11 | France today: its people, places and history | habitant, siècle, plusieurs, étranger, patrimoine, œuvre, mémoire, entier (*le monde entier*), inoubliable, découvrir, également, avenir | 12 |
| 12 | Everyday life: food, school and the planet | quotidien, quotidienne (*la vie quotidienne*), goût, nourriture, sorte (*une sorte de*), ferme, matière, valeur, citoyen, déchet, mondial | 11 |
| 13 | Reading 11: La France moderne | same article; table: *garde*, *homologues*, *au-delà*, *reconnu*, *produits*, *se déplacer*, and *arc*, *champ*, *moulin*, *coq*, *unième* and *bouillabaisse* inside the names Arc de Triomphe, Champs-Élysées, Moulin Rouge, coq au vin, vingt et unième siècle and bouillabaisse; *permet*, *préfèrent*, *culturelles*, *européennes* and *enrichissent* are forms of Reference and cognate words that today teaches here; glossary: *étrangères*, *collective*; *fin* and *sa* are known from the tables of Readings 2 and 4; Paris, Lyon, Marseille, Bordeaux, Nice, Cannes, Versailles, Montmartre, the Mediterranean, Claude Monet, Auguste Renoir and Vincent van Gogh are glossed as names | |
| 14 | Unit 11 Practice | none | |
| 15 | Unit 11 Exam | none | |

Why it is faster (at the end of the unit, plan against today: verb phrases VP 15,292 against 13,621; complements K 5,080 against 4,867; frames F 1,599 against 1,525; Unit 11 raised the plan's VP from 13,328, K from 4,599 and F from 1,443):

- **Two pronoun patterns take every verb the learner can conjugate**: *lui* and *leur* before the verb (Lesson 1) and two pronouns together (Lesson 7), both from today's *donner* lesson (@150). The learner owns *lui* (Unit 2), *leur* (Unit 3), the object pronouns (Unit 3) and *en* (Unit 8), so neither pattern needs a new spelling.
- **Twenty-two verbs join, and the -re present comes with *attendre***. Ten -er verbs in Lesson 1; *attendre* in Lesson 2 with the five forms today teaches for it (@155), which are the -re endings; the -re present rule, pulled from today's Unit 14 (@189) as Unit 3 pulled the -er present into the *parler* lesson, conjugates *perdre* (Unit 10), *dépendre* and *descendre* (Reference words) at once; eight more -re verbs in Lesson 3; *offrir* in Lesson 4, *envoyer* in Lesson 5 and *recevoir* in Lesson 6, with the forms a learner says. *découvrir* joins as an infinitive. `scratchpad u15data/verbcount.mjs` counts 253 known verbs at the end of the unit (230 after Unit 10).
- **Eleven teaching lessons and a guide, against today's seven and a guide**: Unit 11 takes 11.3 hours (102.7 to 114.0 h). Today's Unit 11 ends at 114.3 hours. Today's Unit 11 and the thirteen held additions this unit places (which today's order now teaches in Units 1 to 10) add more K and F than the plan's Unit 11 (K +580 against +481, F +189 against +156), because today's Unit 11 also teaches nouns the plan taught in Units 2 to 10 (*clé*, *mari*, *grand-mère*, *rendez-vous*, *gauche*, *droite*, *pied*, *coin*, *sud*, *est*, *cadeau*, *peintre*, *plat*, *vacances*, *campagne*). The plan adds more VP (+1,938 against +1,685): it conjugates the -re verbs and *offrir*, *envoyer* and *recevoir*, which today leaves to Unit 14, while today's Unit 11 adds the present of *dormir* and *vivre* (@152), which the plan taught in Unit 6, and of *attendre* (@155).
- **The 50- and 100-hour change**, from 1.28 and 1.19 after Unit 10: the plan is unchanged below 100 hours. Today's order now teaches the thirteen held additions placed here at their own modules (*entendre* @18, *envoyer* @23, *offrir* @31, *répondre* and *vendre* @32, *défendre* @59, *détendre* @67, *correspondre* @92, *étendre* @107, *prétendre* @109, *patron* and *équipe* @118, *courrier* @137), and the frames that take every known verb count the verbs among them from there. Today's 50-hour J rises from 1,519,345 to 1,535,577 (1.27) and its 100-hour J from 11,600,870 to 11,740,313 (1.18); its 20-hour value moves from 188,105 to 190,887. The held block holds 246 additions and starts at 114.0 hours in the plan and 114.3 hours in today's order.

Each lesson's place and fillers:

- 1: the largest gain comes first: ten verbs the present conjugates at once, and *lui* and *leur*, which take every verb. *profiter*, *attirer* and *inspirer* are Reading 11's (*profiter du soleil*, *Paris attire des millions de visiteurs*, *les peintres inspirent*); *tourner* is today's directions word; the other six are the positive, conjugable -er verbs of today's Unit 11 additions. The pronoun sentences use verbs the learner owns: *Je lui donne un cadeau. Tu lui téléphones ce soir ? Je leur parle en français. Elle me raconte sa journée. Je leur montre la ville. Je lui souhaite une bonne journée. On profite du soleil ! Paris attire beaucoup de touristes. Ce tableau m'inspire. On partage une pizza ? Je t'accompagne à la gare. Tu peux corriger ma phrase ? On traverse la rue ici. Tournez à gauche, puis à droite. Attention, tu vas renverser ton café ! Ça t'évoque quoi ?* Culture note: UNESCO put the gastronomic meal of the French on its list of intangible heritage in 2010.
- 2: today teaches *attendre*'s present here (@155) and Reading 11 uses *ils attendent*. Unit 6 had sent *attendre* to today's -re lesson in Unit 14 on the cause that no form is taught before it, which no longer holds, so the verb gets its own lesson with its forms. *attendu* comes from Unit 4's participle rule. *patience* is the word people say while they wait, a later addition (@181): *J'attends le bus. Tu attends quelqu'un ? Elle attend son train depuis dix minutes. Nous attendons Marie au café. Vous attendez depuis quand ? Ils attendent depuis vingt minutes. J'ai attendu une heure ! Un peu de patience ! Je perds toujours mes clés. On descend à la prochaine station. Attends-moi ! Je t'attends devant la gare.* Culture note: the Paris Métro opened in July 1900, for the World's Fair.
- 3: eight held additions whose only cause to wait was the -re present, now taught, and *dépend*, which Reading 11 uses and today teaches there (@157). They follow Lesson 2's rule, as Unit 3's -er group followed *parler*. *répondre* takes *lui* from Lesson 1. *boulanger*, a Unit 11 addition, is the person who sells the bread: *Tu m'entends ? Je t'entends très bien. Je lui réponds demain. Il ne répond pas au téléphone. Le boulanger vend du pain et des croissants. Ils vendent des fleurs au marché. Le samedi, je me détends. Elle défend toujours ses amis. Ça correspond à ton idée ? J'étends la lessive au soleil. Il prétend qu'il parle cinq langues ! Tu viens ce soir ? Ça dépend ! Ça dépend de toi.* Culture note: since a 1998 law, only a baker who kneads and bakes the bread on site may call the shop a *boulangerie*.
- 4: a celebration needs giving, and *offrir* takes *lui* and *leur* from Lesson 1. Today teaches no form of *offrir* (a held addition, @31), so the forms a learner says are listed here and charged to the plan alone: *offres*, *offrons*, *offrez*, *offrent* and *offert* (the participle is irregular). *offre* is listed for *je lui offre*, as *offre [offrir]*, so the run reads it as the verb form and not as the noun *offre* (today @356). *offrir* and *envoyer* get a lesson each (drill fixes): each has a full set of forms, and they share no rule: *Pour son anniversaire, je lui offre des fleurs. Qu'est-ce que tu lui offres ? On offre un cadeau à Marie. Nous lui offrons un dîner. Vous offrez quoi à votre mère ? Ils nous offrent un café. Il m'a offert un livre.* Culture note: guests at a French dinner often bring flowers or wine; chrysanthemums are kept for graves and are not given as a present.
- 5: a celebration with someone far away needs *envoyer*, which takes *lui* and *leur* too. Today never teaches *envoie*, *envoies* or *envoient* (a held addition, @23), the stem change the -er rule does not give, so they are listed and charged to the plan alone; *envoyons*, *envoyez* and *envoyé* come from the -er and participle rules. *courrier*, held since Unit 10 because no sentence needed it, and *paquet* (today @261) are what people send: *Je t'envoie une photo. Tu m'envoies ton adresse ? Elle envoie une carte à sa grand-mère. Ils nous envoient une lettre de Lyon. Je lui ai envoyé des fleurs. Le courrier arrive à dix heures. J'envoie un paquet à ma mère.*
- 6: *recevoir* is what comes back: a held addition of today's Unit 11 (@149), of which today teaches no form, so it gets its own lesson with its present and *reçu*, all charged to the plan alone. *message* (today's Unit 13 addition, @177) is what people receive most: *Je reçois beaucoup de messages. Tu reçois souvent des paquets ? Elle reçoit une lettre de son amie. Nous recevons des amis ce soir. Vous recevez le courrier le matin ? Ils reçoivent des amis à dîner. J'ai reçu un paquet ! J'ai reçu une bonne nouvelle. Merci pour ton message !* Culture note: French post boxes are yellow, the colour of La Poste.
- 7: two pronouns need *lui* and *leur* (Lesson 1), so the pattern comes after the verb lessons. Today's age words and its relationship additions fill a birthday among family and friends, which gives the pronouns things to hand over: *Ton cadeau ? Je te le donne ce soir ! Tu me la prêtes, ta voiture ? Je le lui dis demain. Elle nous les montre. Je leur en parle. C'est l'anniversaire de ma tante. Quel âge a le bébé ? Il a six mois. Quelle est votre date de naissance ? On a trente invités ! C'est un très beau couple. Merci pour ton amitié. C'est un camarade de classe. Mon amour, je pense à toi. Je pense souvent à mon enfance.* *âge*, *date* and *naissance* are today's words; the other eight are Unit 11 additions. Culture notes: many French calendars give a saint's name for each day, and some families still wish *bonne fête* on that day.
- 8: the guide follows Lesson 7, as today's Pronoun Order guide follows its lesson. It sets the order *me*, *te*, *nous*, *vous* before *le*, *la*, *les*, before *lui*, *leur*, before *en*, and shows the order after a command (*Donne-le-moi !*), which Unit 8 taught.
- 9 to 12: these add complements and one infinitive, so they follow the lessons that add verbs and patterns. 9: *dur* and *télé* are today's words; *boulot* and *foot* are Unit 11 additions (*boulot* is familiar; *travail* is the neutral word); *patron* and *équipe*, held since Unit 9 because no sentence needed them, are what a lesson about work needs; *forme* goes with sport: *Je travaille dur cette semaine. C'est dur, mais j'aime mon boulot. J'ai trouvé un nouveau boulot ! Mon patron est très sympa. On travaille en équipe. Le samedi, je joue au foot avec mon équipe. Le soir, je regarde la télé. Il n'y a rien à la télé. Je fais du sport pour rester en forme. Tu es en forme ?* Culture note: the legal working week in France has been 35 hours since 2000.
- 10: today's directions words, after Lesson 1's *tourner* and *traverser* and the place words of Unit 9. *feu* and *mademoiselle* are Unit 11 additions, *plan* is pulled from today's Unit 12 additions (@163), since asking the way calls for a map, and *lieu* is Reading 11's (*ces lieux historiques*); *est* comes with *ouest*, as today teaches them (@156): *Excusez-moi, madame, où est la gare ? Allez tout droit jusqu'au feu, puis tournez à droite. Au feu rouge, tournez à gauche. Traversez ici, c'est plus sûr. Continuez jusqu'à la place. C'est à cinq minutes à pied. Le musée est à l'ouest de la ville. La gare est à l'est. Vous avez un plan de la ville ? On cherche ces lieux sur le plan. Bonjour mademoiselle, je peux vous aider ?* Culture note: since 2012, French official forms no longer offer *Mademoiselle*; *Madame* is used for every woman.
- 11: Reading 11's words for the country, its people and its past, taught before the article that uses them, as Units 9 and 10 moved their readings' words into lessons. *découvrir* is taught as an infinitive, since today teaches none of its forms: *La France a soixante-huit millions d'habitants. Paris attire des visiteurs du monde entier. Notre-Dame a plus de huit siècles. J'ai visité plusieurs musées à Paris. Elle parle plusieurs langues. Le Louvre a des œuvres de plusieurs siècles. Tu as une bonne mémoire ! Ce voyage était inoubliable ! J'aime découvrir de nouveaux lieux. Il y a beaucoup d'étudiants étrangers à Paris. On parle également français au Québec. Les jeunes pensent à l'avenir. Le patrimoine de la France, c'est son histoire.* Culture note: on the third weekend of September, the *Journées du patrimoine* open monuments to visitors, many of them free; France began them in 1984, and they became European in 1991.
- 12: Reading 11's words for daily life, school and the environment, with today's food additions (*goût*, *nourriture*, *sorte*, *ferme*). *quotidienne* is listed because today teaches it at Reading 11 and the reading says *la vie quotidienne*: *Dans la vie quotidienne, je parle français. La nourriture française est délicieuse. Ce fromage a un goût fort. C'est une sorte de gâteau. On achète des œufs à la ferme. Le français est ma matière préférée. L'amitié est une valeur importante. Il faut recycler les déchets. Chaque citoyen peut aider la planète. C'est un problème mondial.* Culture note: since July 2016, French shops no longer give out free single-use plastic bags.

Every example word above is taught by its lesson or an earlier one, or is a Reference word (checked lesson by lesson by `scratchpad u11data/exwall.mjs` on `examples.B.txt`, with the names skipped).

Reading 11 is an article with no characters: a portrait of France today, with the type "what the country is known for". It uses *ils attendent*, *profiter du soleil*, *attire des millions de visiteurs*, *ces lieux historiques*, *plusieurs secteurs*, *le monde entier*, *la mémoire collective*, *inoubliables*, *découvrir la beauté de la campagne*, *la vie quotidienne*, *l'avenir de la planète*, *recycler leurs déchets*, *les citoyens*, *les valeurs*, *les matières*, *mondiales*, *étrangers*, *son patrimoine* and *le vingt et unième siècle*. The audit (`accept/unit-audit.mjs unit11.json 11`) finds 294 of its 314 words taught. The 20 others: *arc*, *bouillabaisse*, *coq*, *delà*, *déplacer*, *homologues*, *moulin*, *reconnu* and *unième* (Reading 11's table and name pieces); *culturelles*, *enrichissent*, *européennes*, *permet* and *préfèrent* (forms of Reference and cognate words today teaches there); *nouveaux* (a form of the Reference word *nouveau* that today teaches at Reading 8); *étrangères* and *collective* (glossary; the run cannot read either); *fin* and *sa* (tables of Readings 2 and 4); and *van*, from Vincent van Gogh. No form today teaches in Unit 11 is left out of a lesson; *reconnu* and *produits* are in Reading 11's table. One counted pattern the reading uses is not taught yet: *qui* after a noun (*un pays qui continue à évoluer*; today Unit 13).

Words moved:

- Placed from today's Unit 11 additions (26): *corriger*, *renverser*, *traverser*, *accompagner*, *partager*, *évoquer* (Lesson 1); *boulanger* (3); *recevoir* (6); *invité*, *bébé*, *tante*, *amour*, *camarade*, *couple*, *amitié*, *enfance* (7); *boulot*, *foot*, *forme* (9); *feu*, *mademoiselle* (10); *sorte*, *ferme*, *goût*, *nourriture* (12). *cadeau* was placed by Unit 10. From the held block (13): *entendre*, *répondre*, *vendre*, *défendre*, *détendre*, *correspondre*, *étendre*, *prétendre* (3); *offrir* (4); *envoyer*, *courrier* (5); *patron*, *équipe* (9).
- In from later units: the -re present rule (today Unit 14, @189); *patience* (addition @181), *message* (addition @177), *paquet* (today @261) and *plan* (today's Unit 12 addition, @163). *attendre* leaves the `defer` list.
- Today's lessons that go: Age and Personal Information (Lesson 7); *donner* (Lessons 1 and 7; *donner* is taught in Unit 3); Daily Life Essentials (*dormir* and *vivre* are taught in Unit 6, *travailler* in Unit 3; *dur* to 9); Search and Find (*chercher* and *trouver* in Unit 3; its additions to 1 and 7); Perception Verbs (*écouter* and *regarder* in Unit 3; *télé* to 9, its additions to 1, 9 and 12); Social Situations (*attendre* to 2; *arriver* is a Reference word and *rester* is taught in Unit 3; its additions to 7 and 10); Directions and Navigation (10; *tourner* to 1). Their cards for taught words (*je dors huit heures*, *je vis à Paris*, *je cherche mes clés*, *j'écoute de la musique*, *j'arrive à neuf heures*, *je reste ici*) become examples.
- Held in the same place in both orders, at the start of Unit 12 (246):
  - 9 of today's Unit 11 additions: *grandir*, *remplir*, *subir* and *vieillir* (the -ir present, today Unit 14); *compléter* (*complète* is never taught, as Unit 8 held *espérer*); *bouffer* and *bosser* (slang for *manger* and *travailler*; slang is for recognition, as Unit 5 sent its slang to the slang guide); *blesser* and *douleur* (injury and pain; fillers stay positive).
  - 237 held since today's Units 1 to 10, each for the cause Units 8 to 10 give. The causes still hold in Unit 11: today still teaches no form of the other irregular verbs, and no lesson of Unit 11 needs one, the -ir present still comes in Unit 14, the changed forms are still never taught, nothing in Unit 11 calls for the negative words, and the nouns no Unit 11 sentence needs stay held (*chef*, *affaire* and *carrière*, since Lesson 9 says *patron* for the boss; *odeur*, *huile* and *crème*, since Lesson 12's food words are today's own). Of the ten -re verbs held for the -re present, *rompre* (to break up) and *mordre* (to bite) stay held as negative, as Units 8 and 10 held *casser* and *brûler*. The 45 additions to today's Units 1 to 5 with no teaching cause to wait stay held, as the Unit 8 drill kept them.

Forms today never teaches: Lessons 4 to 6 list the forms a learner needs to give, send and receive (*offre*, *offres*, *offrons*, *offrez*, *offrent*, *offert*, *envoie*, *envoies*, *envoient*, *reçois*, *reçoit*, *recevons*, *recevez*, *reçoivent*, *reçu*). Today's course never teaches them, so the run charges them to the plan alone and the comparison stays fair; *offre* is charged as the noun *offre*. The other listed forms are ones today teaches in Unit 11 (*attends*, *attend*, *attendons*, *attendez*, *attendent* @155, *jusqu'* @156, *dépend* and *quotidienne* @157), so both orders pay for them.

Gaps in today's items, for Jake (not fixed): today teaches no form of *offrir* or *recevoir* and never teaches *envoie*; Lessons 4 to 6 list them, charged to the plan alone. The -ir present (*je finis*, *je choisis*) still waits for today's Unit 14, and Reading 11's *enrichissent* is the only -ir present form before it. Unit 11 itself needs none of *serai*, *aurai*, *connu*, *cru*, *sors* or the forms of *s'asseoir*, which Units 6 to 9 have listed since the gap-fill pass.

Today's 2024 lessons, carried over: their natural sentences are kept as examples (*Je te le donne. Tu me le donnes ? Je te donne rendez-vous au café. J'attends le bus. Tu attends quelqu'un ? Allez tout droit jusqu'à la gare, puis tournez à gauche. C'est à cinq minutes à pied. Excusez-moi, où est la gare ? Je travaille dur. Je regarde la télé.*). Exercise fixes for the writers: the bare English-to-French items (*I give*, *we work*, *I wait*) become situations and gap-fills; *I'm giving you an appointment* is glossed "Let's meet at the café" for *je te donne rendez-vous au café*; *Ils me donnent l'heure* becomes *Vous avez l'heure ?*; *Le train arrive à trois heures* ("3pm") becomes *à quinze heures*, as timetables in France use the 24-hour clock; the Directions lesson's items on *attendre*, *arriver* and *rester*, and the Search and Find lesson's *je te les donne*, move to the lessons that teach them. Reading 11's flagged lines are fixed in course-main: Vincent van Gogh is no longer called French or an impressionist (*Des artistes comme Claude Monet, Auguste Renoir, et Vincent van Gogh ont créé des œuvres magnifiques en France*); the generation line says *de ses parents*; the tourists look for *un plan*, and question 2 with them; the text says *Les transports publics fonctionnent* and *un rôle important*; question 9 is *Qui les diplomates français rencontrent-ils ?*; the closing line says *tout en regardant vers l'avenir*. Since the final drill fixes, the school line says *À trois ans, les enfants vont déjà à l'école*, since school has been compulsory from age three since 2019, and question 3 asks for *trois ans* (a new item id, `reading-11-3-trois-ans`, because the old answer *six ans* is no longer accepted).

Version A (`accept/gen-unit11.A.mjs`): the same lessons without the *offrir*, *envoyer* and *recevoir* lessons; it held *offrir*, *envoyer*, *recevoir* and *courrier* and reported the missing forms as gaps. It passed at 1.22 (18,523,539 against 15,216,552 over 109.0 h), 1.31 at 50 hours and 1.21 at 100 hours. The reviewer's drill applied the rule that a learner gets the everyday forms today never teaches; B added two lessons (*offrir* with *envoyer*, and *recevoir*; since the drill fixes, Lessons 4 to 6) and fixed two examples (*Ils attendent depuis vingt minutes*, *J'étends la lessive au soleil*).

Gap-fill pass (2026-11-29). No Unit 11 lesson changed. The numbers above moved because Units 6, 7, 9 and 10 now list forms today never teaches and four held early additions (units-1-12.md, those units' gap-fill paragraphs): the plan reaches Unit 11 2.1 hours later, and today's order teaches *sembler*, *remarquer* and *impossible* at its own modules.

Drill fixes to Units 6 to 12 (2026-11-29). *offrir* and *envoyer*, which shared Lesson 4, get a lesson each: each has a full set of forms, and they share no rule. Lesson 5 is *envoyer* with *courrier* and *paquet* (*Le courrier arrive à dix heures. J'envoie un paquet à ma mère.*), and Lesson 6 *recevoir* with *message*; old Lessons 5 to 14 become 6 to 15, and the lesson numbers in `accept/gen-unit11.mjs` follow. The split adds one teaching lesson (29 minutes as fitted, none with no fixed lesson cost) and no spelling, so the unit takes 11.3 hours and the ratio over it falls from 1.18 to 1.17 (no fixed lesson cost: 1.063 to 1.055). *Tu reçois mon message ?* becomes *Tu reçois souvent des paquets ?* and *Monet vit encore dans la mémoire des Français* becomes *Tu as une bonne mémoire !*; every example is taught by its lesson (`exwall.mjs`, scratchpad `drill612/ex/ex11.txt`). The version before is kept in `accept/gen-unit11.pre-drill612.mjs`.

Prediction written before the run (version B): end at about 110.9 hours, VP about 15,110, K about 5,050, S about 76 million, 1.21 times today, 1.31 at 50 hours, 1.21 at 100 hours, and about 1.08 with no fixed lesson cost. Result: 110.8 hours, VP 15,030, K 5,058, S 76.0 million, 1.21, 1.29, 1.20 and 1.09: all hits under the 10% rule; the 50-hour ratio fell below the stated range (1.30 to 1.31), because the range left out that today's order now teaches *envoyer* and *offrir* as words in its first 50 hours. Version A's prediction was a hit on every number too.

## Unit 12 (planned 2026-11-29, version A, passes every check of the acceptance run; for Jake)

**`accept/accept.mjs unit12.json 12`, rerun after the graph correctness pass (2026-11-30), passes every check: sentences averaged over the first 123.0 study hours, 25,583,574 against today's 21,510,914 (1.19 times; 1.17 before the guide credit, 1.19 before the drill fixes to Units 6 to 12, 1.17 before the conditional move); over the first 50 hours 1.25 times (1.27 before the pass); over the first 100 hours 14,053,519 against 11,827,143 (1.19; 1.17 before the guide credit, 1.13 before the conditional move); at the end of the unit 98.6 million against today's 87.2 million at its own end (125.8 h). Against the same items in a book order (Édito A1) 1.51 times, and in a Duolingo order 1.98 times, over 123.0 hours. Faster under all four cost variants (no fixed lesson cost: 1.12 times); no lesson takes more than 35 first-pass minutes; order problems 17, against today's 21; every word in the graph; no word of today's Units 1 to 12 left unplaced. Ahead of today at every 10-hour mark from 10 to 100 hours.**

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Who? *qui est-ce qui*, *qui est-ce que*, and the people at a party | fêter, chanson, parole (*les paroles*), champagne, chaise, avocat, policier, secrétaire, journaliste | 9 |
| 2 | What? *qu'est-ce qui se passe ?* | bruit, conseiller, choix, façon (*de toute façon*), propos (*à propos*), effet (*en effet*) | 6 |
| 3 | Guide: Who and what questions | The first word asks about a person (*qui*) or a thing (*que*), and the last word says whether it does the action (*qui*) or receives it (*que*): *qui est-ce qui parle ?*, *qui est-ce que tu vois ?*, *qu'est-ce qui tombe ?*, *qu'est-ce que tu veux ?* A verb straight after means *qui*; a subject means *que*. It gathers the four long question forms (Lessons 1 and 2, and Unit 2 Lesson 8); no new word. | guide |
| 4 | Questions that expect a yes: *n'est-ce pas ?*, *pourquoi ne pas essayer ?* | miracle, paradis, philosophie, signe (*c'est bon signe*) | 4 |
| 5 | Verbs like *parler*: swim, jump, fly, climb | nager, nageons, nageais, sauter, voler, grimper, respirer, observer, rater, rattraper | 10 |
| 6 | *rendre*: *le soleil me rend heureuse*, and *le ciel devient rouge* | rendre, air (*on prend l'air ?*), glacé, humide, lourd, léger, légère, haut, devient (*le ciel devient rouge*), deviens | 10 |
| 7 | What nature does: *les plantes poussent*, *le vent souffle* | pousser, souffler, fleurir, fleurissent (*les arbres fleurissent*), geler, gèle (*il gèle*), plante, nature, vent | 9 |
| 8 | Weather: *il pleut*, *il neige* | pleuvoir, pleut, plu (*il a plu*), pleuvait, pleuve (*avant qu'il pleuve*), neiger, pluie, météo, goutte, rayon (*un rayon de soleil*), abri (*à l'abri*) | 11 |
| 9 | Animals | oiseau, tortue, écureuil, lapin, papillon, abeille, cheval, animal, animaux, aile, lent | 11 |
| 10 | *courir* | courir, cours (*je cours*), court (*il court*), courons, courez, courent, couru, courait, vitesse (*à toute vitesse*), seconde (*une seconde !*), avance (*en avance*), chauffeur | 12 |
| 11 | Reading 12: Les Questions d'Amélie | same story; every word of its table is now taught by Lessons 1 to 10 or earlier units, so the table serves as the dictionary pop-up; glossary: *irons*, *pourras*, *verras*; *dit*, *fin*, *parce que* and *sa* are known from the tables of Readings 2, 4, 5 and 8; Amélie, Paris and Normandy are glossed as names | |
| 12 | Unit 12 Practice | none | |
| 13 | Unit 12 Exam | none | |

Why it is faster (at the end of the unit, plan against today: verb phrases VP 17,629 against 15,976; complements K 5,580 against 5,410; frames F 1,723 against 1,661; Unit 12 raised the plan's VP from 15,292, K from 5,080 and F from 1,599):

- **Five question patterns take every verb the learner can conjugate**: *qui est-ce qui* and *qui est-ce que* (Lesson 1), *qu'est-ce qui* (Lesson 2), the negative question with inversion and *ne pas* + infinitive (Lesson 4). The learner owns *est-ce que*, inversion and *qu'est-ce que* from Unit 2, so none of the five needs a new spelling.
- ***rendre* + adjective** (Lesson 6) takes every adjective the learner knows, about 141 at the end of the unit (`scratchpad u12data/acc.mjs`), which is most of K's rise.
- **Eighteen verbs join** (271 known at the end of the unit, 253 after Unit 11, `scratchpad u15data/verbcount.mjs`): eight -er verbs in Lesson 5; *fêter* and *conseiller* in the question lessons; *rendre*, by Unit 11's -re rule; *pousser*, *souffler*, *fleurir* and *geler* in Lesson 7; *pleuvoir* and *neiger* in Lesson 8; *courir* in Lesson 10.
- **Nine teaching lessons and a guide, against today's eleven and a guide**: Unit 12 takes 9.2 hours (114.0 to 123.2 h). Today's Unit 12 ends at 125.8 hours, about 11.2 hours after its Unit 11; its lessons are longer because their tables list every present form of each regular verb (*je nage*, *tu nages*, *il nage*...). Today's Unit 12 adds a little more to VP, K and F than the plan's (VP +2,355 against +2,319, K +543 against +500, F +136 against +124), because it also teaches *q.embedded* (the plan's Unit 7) and words the plan taught in Units 2 to 11 (*plan*, *conseil*, *tort*, *dommage*, *grand-père*, *seul*), and today's order now counts *cheval*, *goutte*, *rayon*, *abri* and *geler* from their own modules. The plan stays ahead because its Units 3 to 11 gave it more verbs, and because its Unit 12 is shorter.
- **The 50- and 100-hour change**: none to three figures. The plan is unchanged below 100 hours. Today's order now teaches the five held additions this unit places at their own modules (*cheval* @101; *goutte*, *rayon*, *abri* and *geler* @139), which raises today's 100-hour J from 11,740,313 to 11,759,916 (+0.17%); its 50-hour J moves from 1,535,577 to 1,534,947. The held block holds 271 additions and starts at 123.2 hours in the plan and 125.8 hours in today's order.

Each lesson's place and fillers:

- 1: the largest gain comes first: two patterns that take every verb, with no new spelling. A party is where people ask who is who and who does what; *fêter*, *chanson*, *parole*, *champagne* and *chaise* are today's embedded-question additions (@169), *avocat*, *policier* and *secrétaire* its who-question additions (@166): *On fête l'anniversaire de Léo samedi ! Qui est-ce que tu invites ? Qui est-ce qui apporte le champagne ? Qui est-ce qui chante cette chanson ? Tu connais les paroles ? Qui est-ce qui a pris ma chaise ? Le monsieur en bleu, qui est-ce ? C'est Paul, il est avocat. Qui est-ce qui parle avec Marie ? Son mari, il est policier. Qui est-ce que tu cherches ? La secrétaire de mon père. Qui est-ce que je dois appeler ? Qui est-ce qui est journaliste ? Ma tante est journaliste.* *journaliste* (gap-fill pass) is one of the 45 additions to today's Units 1 to 5 held since Unit 7, and it sits with the other jobs a party asks about. 12.1 lists *qui est-ce que* before *qui est-ce qui*, which needs it; today's Lesson 166 lists them the other way round, so the plan has one order problem fewer than after Unit 11. Culture note: only sparkling wine made in the Champagne region may be sold as champagne.
- 2: *qu'est-ce qui* is the other half of *qu'est-ce que* (Unit 2). *bruit* is today's word for it (@163); *conseiller*, *choix*, *façon* and *propos* are its additions, and *effet* comes from today's natural-phenomena additions (@162), since *en effet* answers a question in conversation: *Qu'est-ce qui se passe ? Qu'est-ce qui fait ce bruit ? Qu'est-ce qui brille dans le ciel ? Qu'est-ce qui te plaît à Paris ? Qu'est-ce qui est important pour toi ? Qu'est-ce que tu me conseilles ? Je te conseille le poisson. C'est un bon choix ! Tu as le choix. De toute façon, on se voit demain. À propos, tu viens samedi ? Il fait froid ce matin. Oui, en effet !* Culture note: in a restaurant, *Qu'est-ce que vous me conseillez ?* asks the server what to choose, and many restaurants write a *plat du jour* on a slate.
- 3: the guide follows Lessons 1 and 2, as today's guide follows its *qui est-ce qui* lesson (@167). It sets *qui* (who) against *que* (what) at the front of the question and *qui* (does it) against *que* (has it done to it) at the back, with one test: a verb after the question means *qui*, a subject means *que*.
- 4: two more patterns that take every verb, after the guide because they build on inversion and *ne pas*. Their fillers are today's rhetorical-question additions (@170), chosen for what a learner says with *n'est-ce pas*, and *signe* from @162: *C'est beau, n'est-ce pas ? Tu viens avec nous, n'est-ce pas ? N'as-tu pas faim ? (written French; people say *Tu n'as pas faim ?*) N'es-tu pas content ? Ne veux-tu pas venir ? Pourquoi ne pas essayer ? Pourquoi ne pas aller à la plage ? Comment ne pas aimer ça ? Cette plage, c'est le paradis ! Il fait beau : c'est bon signe. Tu as trouvé tes clés ? C'est un miracle ! Tu aimes la philosophie ? Moi, j'adore !* Culture note: every pupil in the last year of a general or technological *lycée* studies philosophy, and the *baccalauréat* has a four-hour philosophy exam.
- 5: eight -er verbs the present conjugates at once, each taken by every frame the learner knows, so they come next. *nager*, *sauter*, *voler* and *grimper* are today's movement verbs (@161), with *nageons* and *nageais*, the forms today teaches for the soft *g*; *respirer*, *observer*, *rater* and *rattraper* are today's Unit 12 additions: *Je nage dans la mer tous les étés. Nous nageons ensemble le samedi. Quand j'étais petite, je nageais tous les jours. Le chat saute sur le lit. Je sais nager, mais je ne sais pas voler ! Dans mes rêves, je vole au-dessus de Paris. Les enfants grimpent dans l'arbre. Respire, tout va bien. Ce soir, on observe les étoiles ? Oh non, j'ai raté le bus ! Vite, on peut encore rattraper le train.* Culture note: since 2002, every summer, Paris Plages turns the banks of the Seine into a beach.
- 6: *rendre* + adjective, with *rendre* conjugated by Unit 11's -re rule. Its other sense, to give back, uses the same forms. *devenir* + adjective says the change from the other side, so *devient* (today's Reading 12 form, @172) and *deviens* come here. *glacé* and *humide* are today's words for this frame (@162); *air*, *lourd*, *léger*, *légère* and *haut* are Reading 12's: *Le soleil me rend heureuse. Les vacances me rendent heureux. Cette chanson me rend triste. Le sport rend heureux. Ton message m'a rendue heureuse ! On prend l'air ? L'eau de la mer est glacée ! Je te rends ton livre demain. Ma valise est trop lourde ! Ce sac est très léger. La neige est légère. La tour Eiffel est très haute. Le soir, le ciel devient rouge. Tu deviens très fort en français ! Il fait humide ce matin.* Culture note: in Normandy, in 1892 and 1893, Claude Monet painted Rouen Cathedral more than thirty times, to show how light changes its colour.
- 7 to 10: these add few verbs and mostly complements, so they follow. 7: *pousser* and *souffler* are today's natural-phenomena verbs (@162) and Reading 12's; *fleurir* (today @168) comes as an infinitive with *fleurissent*, the one form today teaches; *plante*, *nature* and *vent* are today's nature words (@160): *Les plantes poussent vite au soleil. Les fleurs poussent dans le jardin. Poussez la porte ! Le vent souffle fort ce soir. Attention, c'est chaud : souffle ! Au printemps, les arbres fleurissent. Le jardin va bientôt fleurir. Les plantes ont besoin d'eau et de soleil. J'aime marcher dans la nature. Il y a du vent ce matin. Il gèle ce matin : attention, ça glisse !* *geler* (drill fixes), held since Unit 10 for its changed form, comes with *gèle*, which today never teaches; the plan alone pays for that form, and today's order teaches *geler* at its own module (@139). Culture note: on French doors, *Poussez* means push and *Tirez* means pull.
- 8: *pleuvoir* with the three forms today teaches (@162) and *pleuve*, which Reading 12 uses after *il est possible que* and *avant que* (Unit 10). *neiger* and *météo* come from today's Unit 13 (@178), since a weather lesson needs them; *neiger* shares *pleuvoir*'s lesson as a verb with one form (*il neige*); a verb loaded into another verb's lesson is an exception, and this one goes to Jake. *goutte*, *rayon* and *abri*, held since Unit 10 because no sentence needed them, are what people say about rain and sun: *Il pleut ! On reste à la maison ? Il a plu toute la nuit. Quand je suis sortie, il pleuvait. La météo dit qu'il va pleuvoir demain. Il est possible qu'il pleuve ce soir. On rentre avant qu'il pleuve ! Regarde, il neige ! J'aime marcher sous la pluie. Une goutte de pluie tombe sur ma tête. Après la pluie, un rayon de soleil ! On reste à l'abri sous un arbre.* Culture note: *il pleut des cordes* (for recognition), it is raining ropes, is how French says it is pouring.
- 9: today's animal words (@160) and Reading 12's *animal*, *animaux* and *aile*, after the verbs that say what animals do (Lesson 5). *cheval*, held since Unit 8 because no sentence needed it, belongs in Normandy, where Reading 12 is set: *Il y a un oiseau dans l'arbre. Les oiseaux chantent le matin. La tortue est lente, mais elle sait nager. L'écureuil grimpe dans l'arbre. Le lapin saute dans l'herbe. Le papillon vole de fleur en fleur. Les abeilles aiment les fleurs. Un oiseau a deux ailes. Quel est ton animal préféré ? J'adore les animaux. En Normandie, il y a beaucoup de chevaux. Le cheval est un bel animal.* Culture note: Normandy breeds more horses than any other French region; the Haras du Pin, a national stud founded under Louis XIV, is called "the Versailles of horses".
- 10: *courir* is one verb with seven forms (@161), the lesson that adds least per minute, so it comes last, before the reading that uses *les écureuils courent*. *vitesse*, *seconde*, *avance* and *chauffeur* are today's multi-clause-question additions (@171) and say how fast and how early: *Je cours tous les matins. Tu cours vite ! Il court pour rattraper le bus. Nous courons ensemble le dimanche. Vous courez avec nous ? Les enfants courent dans le jardin. Hier, j'ai couru une heure ! Quand il était petit, il courait partout. Le train passe à toute vitesse. Attends, une seconde ! On est en avance : on prend un café ? Le chauffeur du bus est très sympa.* *cours* and *court* are listed as *cours [courir]* and *court [courir]*, so the run reads them as forms of *courir*, not as the noun *cours* (Unit 7) and the adjective *court* (today @228), which no Unit 12 sentence needs. Culture note: every April, tens of thousands of runners take part in the Marathon de Paris.

Every example word above is taught by its lesson or an earlier one, or is a Reference word (checked lesson by lesson by `scratchpad u12data/exwall.mjs` on `examples.txt`, with the names skipped; *normandie* was added to the script's list of names).

Reading 12 is a story in which a character learns alongside the reader, with the type "asking why": Amélie, eight, spends a summer day with her grandfather in Normandy and asks why the sky is blue, how birds fly, where rain comes from and why the stars do not fall. It uses *pourquoi le ciel est bleu ?*, *qu'est-ce qui aide les oiseaux à voler ?*, *qui est-ce qui fait ce bruit ?*, *qui est-ce que tu vois ?*, *Elles n'ont pas peur de tomber ?*, *pourquoi ne pas chercher les réponses ?*, *l'air rend le ciel bleu*, *le ciel devient rouge*, *il est possible qu'il pleuve*, *en poussant l'air*, *un oiseau est très léger*, *les écureuils courent et sautent*, *la tortue est l'animal le plus lent du monde*, *le vent souffle* and *elle se demande comment un oiseau sait où il va*. The audit (`accept/unit-audit.mjs unit12.json 12`) finds 282 of its 289 words taught. The seven others: *irons*, *pourras* and *verras* (its glossary), and *dit*, *fin*, *parce* and *sa* (tables of Readings 2, 4, 5 and 8). No form today teaches in Unit 12 is left out of a lesson. Every counted pattern the reading uses is taught by Lesson 10.

Words moved:

- Placed from today's Unit 12 additions (25): *fêter*, *chanson*, *parole*, *champagne*, *chaise*, *avocat*, *policier*, *secrétaire* (Lesson 1); *conseiller*, *choix*, *façon*, *propos*, *effet* (2); *miracle*, *paradis*, *philosophie*, *signe* (4); *respirer*, *observer*, *rater*, *rattraper* (5); *vitesse*, *seconde*, *avance*, *chauffeur* (10). Already placed by earlier units: *plan* (11.10), *conseil* (8.6), *tort* (5.5), *dommage* (10.4), and the pattern *q.embedded* (7.1). From the held block (5): *geler* (7), *goutte*, *rayon*, *abri* (8), *cheval* (9); in the gap-fill pass, *journaliste* (1).
- In from later units: *neiger* and *météo* (today's Unit 13, @178).
- Today's lessons that go: *pourquoi* questions (164) and *comment* questions (165), which teach *est-ce que* with a question word, known since Unit 2; inversion questions (168; inversion is Unit 2's); embedded questions (169; Unit 7); multi-clause questions (171), which strings frames the learner owns. Their words go to Lessons 7 and 9 (*fleurir*, *aile*), their additions are placed or held, and their natural sentences become examples (*Comment ne pas aimer ça ? Pourquoi ne pas essayer ? Je sais nager. Le papillon vole de fleur en fleur.*). Today's nature, movement and natural-phenomena lessons (160 to 162) become Lessons 5 to 9.
- Held in the same place in both orders, at the start of Unit 13 (271):
  - 31 of today's Unit 12 additions: *punir* (the -ir present, today Unit 14); *survivre* (irregular; today teaches no form of it); *considérer* (*considère* is never taught, as Unit 8 held *espérer*); *peine*, *honte*, *pitié*, *colère*, *bêtise*, *faute*, *excuse* and *disputer* (sorrow, shame, anger, blame and quarrels; fillers stay positive); *soin*, *opération*, *patient*, *cerveau* and *traitement* (hospital and treatment, as Unit 9 held *maladie* and *médicament*); *peau*, *genou* and *cou* (body words; no Unit 12 sentence needs them); *destin* (fate; no Unit 12 sentence needs it, nor the noun *sort*, which stays held too); *passé*, *présent*, *type*, *geste*, *résultat*, *marque*, *appareil*, *pièce*, *moteur*, *ordinateur* and *taper* (no Unit 12 sentence needs them, as Unit 9 held *papier* and *règle*).
  - 240 held since today's Units 1 to 11, each for the cause Units 8 to 11 give. The causes still hold in Unit 12: today still teaches no form of the other irregular verbs, and no Unit 12 lesson needs one; the -ir present still comes in Unit 14 (*fleurissent*, the one -ir form today teaches in Unit 12, is listed with *fleurir* and does not pull the rule, as Reading 11's *enrichissent* did not); the changed forms are still never taught; *planter* stays held (the graph had no -er present for it until 2026-11-30; whether a lesson should place it now is open); *piquer* and *mordre* (a bee stings, a dog bites) stay held with the negative verbs, though the animals lesson could use them; *odeur*, *sol*, *hauteur*, *force* and the other held nouns are not needed by a Unit 12 sentence. The 45 additions to today's Units 1 to 5 with no teaching cause to wait stay held, as the Unit 8 drill kept them; one of them, *explication*, would fit Unit 12's questions, and placing it is Jake's call with the rest of the 45.

Forms today never teaches: Lesson 8 lists *pleuve*, which Reading 12 uses twice after Unit 10's frames (*il est possible qu'il pleuve*, *avant qu'il pleuve*), Lesson 6 lists *deviens* (*tu deviens*), the everyday form beside the *devient* today teaches, and Lesson 7 lists *gèle* (*il gèle*). Today's course never teaches any of them, so the run charges them to the plan alone and the comparison stays fair. The other listed forms are ones today teaches in Unit 12 (*nageons*, *nageais* @161; *pleut*, *plu*, *pleuvait* @162; *fleurissent* @168; *légère*, *animaux*, *devient* @172; *cours*, *court*, *courons*, *courez*, *courent*, *couru*, *courait* @161), so both orders pay for them.

Gaps in today's items, for Jake (not fixed): *devenons* and *devenez* are still never taught (no Unit 12 lesson needs them); Reading 12's futures *irons*, *pourras* and *verras* stay in its glossary, as the Will and Would guide of Unit 6 left the future of other verbs. Unit 12 itself needs none of *serai*, *aurai*, *connu*, *cru*, *sors* or the forms of *s'asseoir*, which Units 6 to 9 have listed since the gap-fill pass.

Today's 2024 lessons, carried over: their natural sentences are kept as examples (*Le papillon vole de fleur en fleur. L'écureuil grimpe dans l'arbre. Les plantes ont besoin d'eau. Il a plu. Le soleil me rend heureux. Qu'est-ce qui fait ce bruit ? Qui est-ce que tu cherches ? N'as-tu pas faim ? Comment ne pas aimer ça ? Pourquoi ne pas essayer ? Je sais nager.*). Exercise fixes for the writers: Lesson 160 accepts *il y a des abeille dans le jardin*, which drops the plural *s*; the bare English-to-French items become situations and gap-fills; the multi-clause chains of Lesson 171 (*Comment est-ce que tu penses qu'on pourrait le faire marcher ?*) go, and the exam keeps one frame a question. Reading 12's flagged lines are fixed in course-main: its accepted answers carry their accents, the grandfather no longer says *Je doute que les poissons sachent voler* (he says *Les poissons ne volent pas vraiment*), and Amélie asks *pourquoi le ciel est bleu ?* without inversion.

Gap-fill pass (2026-11-29). Lesson 1 now lists *journaliste* (examples above, every word taught by Lesson 1: `exwall.mjs`, scratchpad `gapdata/ex/ex12.txt`). The other numbers moved because Units 6, 7, 9 and 10 now list forms today never teaches and four held early additions; the plan reaches Unit 12 2.1 hours later. The accepted version A is kept in `accept/gen-unit12.pre-gapfill.mjs`.

Drill fixes to Units 6 to 12 (2026-11-29). Lesson 7 places *geler* with *gèle* (*Il gèle ce matin : attention, ça glisse !*), which today never teaches; Lesson 6 glosses *air* with *on prend l'air ?* and adds *L'eau de la mer est glacée !*, and the carried-over *Le froid rend l'eau glacée* goes. *sort* leaves the held list, *il pleut des cordes* is marked for recognition, and Reading 12 gains a flag. The unit ends 1.0 hour later than before, mostly from Units 10 and 11, so the ratio over it falls from 1.19 to 1.17 (no fixed lesson cost: 1.112 to 1.097). Every example is taught by its lesson (`exwall.mjs`, scratchpad `drill612/ex/ex12.txt`). The version before is kept in `accept/gen-unit12.pre-drill612.mjs`.

Prediction written before the run (version A): end at about 119.9 hours, VP about 17,330, K about 5,500, S about 95 million, 1.23 times today, 1.294 at 50 hours, 1.20 at 100 hours, and about 1.10 with no fixed lesson cost. Result: 119.9 hours, VP 17,283, K 5,548, S 95.9 million, 1.23, 1.294, 1.20 and 1.14: all hits. Order problems came in at 17, one fewer than the 18 predicted, explained in Lesson 1's note. No miss.

> **Units 3 to 10 below are withdrawn (2026-11-28).** They were planned to the size limits and never measured. Measured by the acceptance run (`accept/accept.mjs withdrawn.json 10`, every form charged), they are slower than today's course: sentences the learner can say, averaged to the end of Unit 10, 7.6 million against today's 16.9 million (under the older reach measure, 5,944 against 6,888); 118 lessons through Unit 10 against today's 95, for about the same words and the same 78 patterns; on average 36% of a lesson's room teaches a new word, against the rule's 100%. Locked Units 1 and 2 pass the same run (`withdrawn.json 2`). Their lesson orders are void and are planned again, one unit at a time, by the acceptance run. Kept and still valid: the Ledger's record of where each word came from, the French fixes, and the lists of verbs and words with no lesson. The locked *partir* lessons (Unit 3 Lessons 6 and 7) stand.

## Unit 3 (withdrawn proposal, 2026-11-28)

Lessons 6 and 7, the two *partir* lessons, were locked by Jake on 2026-11-28. The rest is a proposal.

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Contractions: *au*, *du* and places | du, au, aux, travail, école, gare, bureau, magasin, marché, boulangerie, toilettes | 11 |
| 2 | *venir* | venir, viens, vient, venons, venez, viennent, d' (*d'où*), pays, fête, plaisir (*avec plaisir*), loin | 11 |
| 3 | Guide: Silent -ent | The -ent of the *ils* and *elles* form is written and never said: *ils veulent*, *ils peuvent*, *ils voient*, *ils viennent*. | guide |
| 4 | *aller* | aller, vais, vas, allons, allez, vont, y (*on y va*, *allons-y*), gauche (*à gauche*), droite (*à droite*), près (*près de*), pied (*à pied*) | 11 |
| 5 | Guide: Verb patterns | In the present, the *je*, *tu*, *il* and *ils* forms of a verb sound alike, *nous* takes -ons and *vous* takes -ez; *être*, *avoir* and *aller* keep their own forms. | guide |
| 6 | *partir*, and when you leave | partir, pars, part, partons, partez, partent, demain, aujourd'hui, ce soir, bientôt, tard | 11, locked |
| 7 | In a little while, before and after | moment, tout, heure, suite, après, avant, en, vacances, m', suffit | 10, locked |
| 8 | *revenir* | revenir, reviens, revient, revenons, revenez, reviennent, semaine, prochain, prochaine, mois, retour (*de retour*) | 11 |
| 9 | Object pronouns | me, voici, là, déjà, souvent, toujours, parfois, tous, jours (*tous les jours*) | 9 |
| 10 | My, your, his and her | mes, ton, ta, tes, son, ses, père, mère, frère, sœur, fils, fille | 12 |
| 11 | Our, your, their | notre, nos, votre, vos, leur, leurs, famille, parents, mari, grand-père, grand-mère | 11 |
| 12 | Mine and yours | mien, mienne, tien, tienne, sien, sienne, nôtre, vôtre, clés, valise, place, manteau | 12 |
| 13 | Reading 3: La Première Page | same story; table: rouge, jaune (both also on the Colours page); the book titles are glossed as names | |
| 14 | Unit 3 Practice | none | |
| 15 | Unit 3 Exam | none | |

Lesson 6 in full: *Je pars bientôt. Tu pars ce soir ? Nous partons tard.* Lesson 7 teaches *dans un moment*, *tout à l'heure*, *tout de suite*, *après ça*, *avant ça*, *en vacances*, *je m'en vais* (taught whole) and *ça suffit*. It unlocks *À bientôt !* and *À tout à l'heure !*. It closes on a scene: a woman walks out of a bad date.

> — Tu es sympa… mais non. Ça suffit. Je m'en vais !
> — Tu pars ? Maintenant ?
> — Oui. Tout de suite. Au revoir !

*Je me casse* is given as a note for recognition only and is never asked for.

Changes from the written unit:

- *venir* loses *revenir* and its six forms, which become Lesson 8, after *partir*. The card *tu viens me voir ?* becomes an exercise in Object Pronouns, where *me* is taught.
- The Silent -ent guide comes in right after *venir*. With the verb-patterns guide, Unit 3 holds two guides.
- Contractions, *venir* and *aller* take place, distance and direction words moved from Units 4, 7, 9, 11 and 13. The cognates from Unit 1's guide (*restaurant*, *hôtel*, *cinéma*, *parc*, *musée*, *banque*) also fill *au* and *à la* at no cost. *du thé* and *de l'eau* use Unit 2's café words for the "some" meaning.
- *aller* teaches *on y va* and *allons-y* whole. The *y* and *en* guide in Unit 8 explains *y* later.
- The two locked *partir* lessons are now Lessons 6 and 7; their words are unchanged.
- Object Pronouns has one new spelling, *me*. *le*, *la*, *l'*, *les*, *nous*, *vous* and *te* are spellings the learner already knows.
- Possessive Adjectives splits in two. Reading 2's table already teaches *mon*, *ma* and *sa*, which leaves 12 new forms and no room for fillers. Its exercises already use *père*, *mère*, *frère* and *sœur* untaught; now they are taught there.
- Possessive Pronouns keeps the singular forms only; *les miens* and the other plurals wait for a later unit.
- Putting It Together teaches no new spelling, so it is removed. Its sentences (*il l'a*, *je le veux*, *c'est le mien*) become exercises in Lessons 9 and 12.
- *aujourd'hui* leaves Reading 3's table, since Lesson 6 teaches it.
- Exercises to rewrite when the unit is written:
  - *je te veux* and *il vous veut* read as "I want you" in a romantic sense; use *je te vois* and *il vous voit*.
  - *Est-ce le tien ?* is formal written French; use *C'est le tien ?*.
  - *Qui est-ce que tu veux aller ?* is not French; use *Avec qui tu veux aller ?*.
  - *je viens avec ça*, *avec quoi viens-tu ?*, *tu vas avec quoi ?* and *je peux aller avec ça* sound odd; use places instead.
  - *je viens de ma maison* is no longer accepted; *je viens de chez moi* is.

Why:

- Lesson 1 (Contractions): *au* and *à la* need places to point at, and *venir* and *aller* reuse those places right after (*il vient du travail*, *je vais à la gare*).
- Lesson 2 (*venir*): the fillers say where someone comes from and where they are asked to come (*Tu viens à la fête ? Avec plaisir !*).
- Lesson 3 (Silent -ent): after *veulent*, *peuvent*, *voient* and *viennent*, the learner has four verbs that show the pattern.
- Lesson 4 (*aller*): going somewhere needs distance and direction, and *loin* from Lesson 2 comes back (*C'est loin ? Non, c'est près. À droite !*).
- Lesson 8 (*revenir*): coming back pairs with leaving, and Lesson 7's time words fill it at once (*Je reviens tout de suite. Il revient la semaine prochaine.*).
- Lesson 9 (Object pronouns): frequency words give the pronoun whole sentences to sit in (*Je le vois souvent. Le voici !*).
- Lesson 10 (My, your, his and her): family is what people most often say *mon*, *ta* and *ses* about.
- Lesson 11 (Our, your, their): the plural owners fit the wider family (*notre famille*, *leurs parents*, *votre mari*).
- Lesson 12 (Mine and yours): belongings give *le mien* something to claim (*C'est ta place ? Non, c'est la mienne.*).
- Lesson 13 (Reading 3): every word in the story is now taught by the end of the unit, apart from two colours and the names.

## Unit 4 (withdrawn proposal, 2026-11-28)

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | At the café and the shop | excusez-moi, monsieur, madame, journée (*bonne journée*), soirée (*bonne soirée*), nuit (*bonne nuit*), beaucoup (*merci beaucoup*), gentil (*c'est gentil*), voudrions (*nous voudrions*), pain, carafe (*une carafe d'eau*), juste (*juste un café*) | 12 |
| 2 | Numbers 30 to 100, and prices | trente, quarante, cinquante, soixante, soixante-dix, quatre-vingts, quatre-vingt-dix, cent, euro, euros, coûte (*ça coûte combien ?*, taught whole), cher | 12 |
| 3 | *faire* | faire, fais, fait, faisons, faites, font, courses (*faire les courses*), cuisine, sport, temps (*quel temps fait-il ?*, *de temps en temps*), matin, week-end | 12 |
| 4 | *devoir* | devoir, dois, doit, devons, devez, doivent, argent, crédit (*carte de crédit*), heures (*à six heures*), midi, tôt, rendez-vous | 12 |
| 5 | Guide: Masculine or feminine from the ending | The ending of a noun often gives its gender: -tion, -té and -ure are feminine, and -ment, -age and -eau are masculine. | guide |
| 6 | *parler* | parler, parle, parles, parlons, parlez, parlent, français, anglais, peu (*un peu*), lentement, monde (*tout le monde*), rarement | 12 |
| 7 | *aimer* | aimer, aime, aimes, aimons, aimez, aiment, t' (*je t'aime*), vie, musique, meilleur (*le meilleur*), vraiment, alors | 12 |
| 8 | *chercher* | chercher, cherche, cherches, cherchons, cherchez, cherchent, quelqu'un, partout, quelque part, rue, adresse, métro | 12 |
| 9 | *trouver* | trouver, trouve, trouves, trouvons, trouvez, trouvent, personne (*ne … personne*), nulle part, enfin, facile, difficile, intéressant | 12 |
| 10 | Guide: -er verbs | One rule for *parler*, *aimer*, *chercher* and *trouver*: drop -er and add -e, -es, -e, -ons, -ez, -ent. Most French verbs follow it. | guide |
| 11 | Reading 4: La nouvelle époque de Marie | same story; table: ah (*ah bon*), autres, cafés, délicieux, manger, payer, paie, miam, Fin; the park, district, café and crossroads are glossed as names | |
| 12 | Unit 4 Practice | none | |
| 13 | Unit 4 Exam | none | |

Changes from the written unit:

- Survival Phrases becomes At the café and the shop. It keeps its polite words and adds the café words Reading 4 uses (*pain*, *carafe*, *nous voudrions*, *c'est gentil*), with *monsieur* and *madame* from Unit 13. Its cards for words taught in Units 1 to 3 (*je voudrais*, *s'il vous plaît*, *s'il te plaît*, *pardon*, *les toilettes*, *l'addition*, *c'est combien*) become examples. Two culture notes: a French shopper says *Bonjour, madame* on walking in, and a carafe of tap water is free in a restaurant.
- Numbers 21 to 100, held in the Ledger for the unit where prices first come up, are placed in Lesson 2 with *euros* and *ça coûte combien ?*. *vingt et un*, *vingt-deux* and *quatre-vingt-un* are built from words already taught, and a concept card shows the rule. Culture note: France has paid in euros since 2002.
- *faire* and *devoir* each get six fillers that are not verbs. *devoir*'s card *partir maintenant* is removed, since Units 2 and 3 teach both words.
- The two Negation lessons are removed. The Unit 2 negation guide already teaches *ne*, *n'*, *pas*, *plus*, *rien* and *jamais*, so these lessons teach no new spelling. Their sentences become exercises in Lessons 3, 4 and 6 to 9. The two new negation words, *ne … personne* and *ne … nulle part*, come in with *trouver*.
- Time Adverbs is removed. Units 2 and 3 now teach *toujours*, *souvent*, *parfois*, *déjà*, *encore*, *maintenant*, *demain* and *aujourd'hui*. *temps* goes to *faire*, *rarement* to *parler* and *juste* to Lesson 1. *hier* and *avant-hier* wait for Unit 5, where the past of *être* can use them. The card *je mange* is removed: *manger* is in Reading 4's table and has its own lesson in Unit 5.
- Location Adverbs is removed. Units 1 to 3 teach *ici*, *là* and *là-bas*. *partout* and *quelque part* go to *chercher*, *nulle part* to *trouver*.
- Everyday Nouns (29 cards) is removed, and each noun goes where a lesson uses it: *pain* and *carafe* to Lesson 1, *argent* and *crédit* to *devoir*, *temps* to *faire*, *monde* to *parler*, *vie* to *aimer*, *rue* and *quelqu'un* to *chercher*, *personne* to *trouver*. Units 2 and 3 already teach eight of its cards (*eau*, *travail*, *ville*, *place*, *table*, *porte*, *quelque chose*, *addition*). The verbs *travailler*, *vivre* and *habiter*, and the nouns *nom*, *main*, *tête*, *espèces*, *art* and *tableaux*, wait for later lessons (see the Ledger). The gender guide teaches *un tableau*.
- *chercher* and *trouver* split into a lesson each; the written lesson held two verbs in 15 cards. *j'ai trouvé* waits for the past tense in Unit 9. Unit 11's Search & Find no longer teaches either verb.
- *aimer* moves here from Unit 5. Reading 4 uses it twice, and it is the second -er verb after *parler*.
- A new guide, -er verbs, follows the four -er verb lessons. It puts *parler*, *aimer*, *chercher* and *trouver* into one rule: drop -er, add -e, -es, -e, -ons, -ez, -ent. Most French verbs follow it. With the gender guide, Unit 4 holds two guides. Unit 14's verb-patterns guide later sets -er beside -ir and -re.
- The gender guide moves from the end of the unit to Lesson 5, so the two guides are apart.
- Reading 4's table drops every word the lessons now teach. *délicieux* moves into it from Reading 9.
- Exercises to rewrite when the unit is written:
  - *Je n'ai pas un chat* is marked as the right answer. After *pas*, *un* becomes *de*, as the Unit 2 guide teaches: *Je n'ai pas de chat*.
  - *Elle n'est pas une femme* is an odd thing to say; use *Elle n'est pas au café*.
  - "We cannot go" is answered *nous n'allons pas*, which means "we're not going"; use *nous ne pouvons pas y aller*.
  - *Je suis maintenant* is not French. *Il va aujourd'hui*, *je vais souvent* and *je vais maintenant* need a place or *y*: *il y va aujourd'hui*, *j'y vais souvent*, *j'y vais*.
  - *Nous lui faisons voir notre maison* and *Qu'est-ce que tu me fais voir ?* use the causative *faire*, which a beginner does not need; use *Qu'est-ce que tu fais ce week-end ?*.
  - *Pourquoi dois-tu aller ?* needs *y*: *Pourquoi dois-tu y aller ?*. *Je dois être bon* and *Qu'est-ce que tu dois être ?* are not things people say; drop them.
  - *La vie est bonne* is rare; French says *La vie est belle*. *Mon nom est Marc* follows English; French says *Je m'appelle Marc*, which Unit 8 teaches.
  - *Je veux payer avec la carte de crédit* becomes *Je peux payer avec ma carte ?*. *Nous voulons une carafe d'eau* becomes *Une carafe d'eau, s'il vous plaît*.
  - *Je veux le chat, s'il te plaît* is an odd request; use *Un café, s'il te plaît*.
  - *Nous faisons toujours des choses ici* (exam) is not natural; drop it.
  - *J'ai trouvé ça hier* (practice) and *je ne mange jamais* (exam) use the past tense and *manger* before either is taught.
  - Many items are bare sentences to translate. After Unit 1, prompts are situations, transformations and gap-fills.
- Two lines in Reading 4 read oddly; the story is approved, so they are flagged and not changed. *Il est sur le carrefour de l'Odéon* reads better as *au carrefour*. *Nous allons voir la femme ici*, said on the way to order, is unclear.

Why:

- Lesson 1 (At the café and the shop): the unit is set in a Paris café, so the polite words arrive with the things people ask for there (*Bonjour, madame ! Une carafe d'eau, s'il vous plaît. Merci beaucoup, c'est gentil !*).
- Lesson 2 (Numbers and prices): the unit's goal is to ask the price, and the learner needs to understand the answer (*Le pain ? Un euro. Ce n'est pas cher !*).
- Lesson 3 (*faire*): *faire* takes the nouns of daily life, and its fillers are what people most often say they do (*Je fais les courses le matin. Il fait beau ! Qu'est-ce que tu fais ce week-end ?*).
- Lesson 4 (*devoir*): *devoir* takes every verb the learner knows (*Je dois faire les courses*), and its second meaning, to owe, uses Lesson 2's prices (*Je te dois combien ? Vingt euros.*). The time words say when (*J'ai un rendez-vous à midi. Je dois partir tôt.*).
- Lesson 5 (gender guide): it comes after four lessons of new nouns, so the learner has plenty of *un* and *une* to sort.
- Lesson 6 (*parler*): languages, and how well or slowly someone speaks, fill *parler* at once (*Vous parlez anglais ? Je parle un peu français. Vous pouvez parler lentement, s'il vous plaît ?*).
- Lesson 7 (*aimer*): liking needs things to like, and *parler* comes back (*J'aime la vie à Paris. C'est le meilleur café ! J'aime vraiment parler français.*).
- Lesson 8 (*chercher*): looking for something needs places and people to look for (*Excusez-moi, je cherche le métro. Je cherche mes clés partout !*).
- Lesson 9 (*trouver*): finding pairs with looking, and the new negation words say what you cannot find (*Je ne trouve mes clés nulle part. Ah, les voilà ! Enfin !*). *trouver* also gives an opinion (*Je trouve ça facile*).
- Lesson 10 (-er verbs guide): after four -er verbs, one rule covers them and every regular -er verb the learner meets next.
- Lesson 11 (Reading 4): every word in the story is now taught by the end of the unit, apart from nine table words and the names.

## Unit 5 (withdrawn proposal, 2026-11-28)

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Some bread: *il y a* and *du*, *de la* | croissant, croissants, baguette, beurre, lait, jus (*un jus d'orange*), orange, sucre, œufs, fruits, pomme, petit-déjeuner | 12 |
| 2 | *manger* | mange, manges, mangeons, mangez, mangent, déjeuner, dîner, viande, poulet, poisson, légumes, frites | 12 |
| 3 | *boire* | boire, bois, boit, buvons, buvez, boivent, vin, bière, boisson, bouteille, tasse, santé (*Santé !*) | 12 |
| 4 | *être* in the past | étais, était (*c'était*), étions, étiez, étaient, hier, avant-hier, dernier, dernière (*la semaine dernière*), génial, toute (*toute la soirée*), autour (*autour de la table*) | 12 |
| 5 | *avoir* in the past | avais, avait (*il y avait*), avions, aviez, avaient, faim, soif, raison, envie (*avoir envie de*), chaud, froid | 11 |
| 6 | What you ate: the past with *avoir* | mangé, bu, parlé, aimé, cherché, trouvé, repas, dessert, pizza, pâtes, riz | 11 |
| 7 | Guide: Which past? | The imperfect sets the scene and the passé composé says what happened. | guide |
| 8 | More and less | moins, trop, tableaux, couleurs, peintre, peintures, étoiles, soleil, lumière, art, gens | 11 |
| 9 | Better and best | meilleure, meilleures, mieux, préféré, préférée, adore (*j'adore*, taught whole), fromage, gâteau, glace, tarte, pommes (*une tarte aux pommes*) | 11 |
| 10 | Could and would like | pourrais, pourrait, pourrions, pourriez, pourraient, voudrait, voudriez, voudraient, serveur, serveuse, volontiers, terrasse (*en terrasse*) | 12 |
| 11 | Should, and what would you do | devrais, devrait, devrions, devriez, devraient, ferais, ferait, ferions, feriez, feraient, conseil, plutôt | 12 |
| 12 | Where would you go | irais (*j'irais*), irait, irions, iriez, iraient, campagne, montagne, voyage, sud, nord | 10 |
| 13 | Reading 5: La fée verte | same story; table (10 words): dit, demande, regarde, apporte, sourit, appelle, se, retrouvent (*ils se retrouvent*), fées, vertes (*vert* and *verte* are also on the Colours page); Vincent van Gogh, Paul Gauguin and Arles are glossed as names; *absinthe*, *absinthes*, *continue* and *favorite* are glossed as cognates spelled as in English | |
| 14 | Unit 5 Practice | none | |
| 15 | Unit 5 Exam | none | |

Lesson 1 opens on known words, *Il y a du pain ? Il y a du thé et de l'eau.*, then adds the café's breakfast. Lesson 10 opens on endings the learner already owns: *j'étais*, *j'avais* and *je voudrais* end the way *je pourrais* does.

Changes from the written unit:

- The unit opens on food. Everyday Food Nouns (38 cards) is removed, and each noun goes to the lesson whose frame it fills: breakfast to Lesson 1, meals to *manger*, drinks to *boire*, dishes to the past with *avoir*, cheese and cakes to Better and best. Seven of its cards are already taught: *eau* and *thé* in Unit 2, *café* in Unit 1, *pain* in Unit 4, and *salade*, *banane* and *chocolat* on the Cognates guide. *sel*, *poivre*, *bœuf*, *porc*, *express*, *tomate*, *pomme de terre* and *haricots* wait for later lessons (see the Ledger).
- Lesson 1 teaches *il y a*. It is built from three spellings the learner knows (*il*, *y*, *a*), so it adds a pattern and no word. No lesson teaches it today, and Unit 9 is the first to use it. With *du*, *de la* and *des* it asks what a café has (*Il y a des croissants ? Je voudrais du pain et du beurre.*).
- *aimer* has left for Unit 4 Lesson 7. Its cards *aimer bien* and *j'aime ma mère* become examples there. Its exercise *nous aimons travailler* needs a rewrite, since *travailler* has no lesson before Unit 11.
- The pasts of *être* and *avoir* now come before the conditional. Their endings (-ais, -ait, -ions, -iez, -aient) are the conditional's endings, so *je pourrais* and *j'irais* arrive in a shape the learner owns.
- *hier* and *avant-hier*, held in the Ledger, are placed in Lesson 4. *autour* moves there from Unit 9, and *toute* from Unit 7 Lesson 11, because Reading 5 uses both (*autour du café*, *toute la nuit*).
- *avoir faim* and *avoir raison* stay with the past of *avoir*. *soif*, *envie*, *chaud* and *froid* join them. *il y avait* is taught there with no new spelling.
- *manger* and *boire* lose their past forms to Lesson 6, which leaves each verb lesson room for fillers. *manger* counts five forms, since Reading 4's table teaches the infinitive. Its card notes that *mangeons* keeps the e so the g stays soft.
- Lesson 6 teaches the past with *avoir* for the -er verbs the learner knows: *j'ai mangé*, *j'ai parlé*, *j'ai aimé*, *j'ai cherché*, *j'ai trouvé*, and *j'ai bu*. Unit 4's -er guide gives the stem; the participle drops -er and adds -é. These participles move from Unit 9 Lesson 4, and *j'ai trouvé* leaves the place the Ledger held for it in Unit 9.
- Which past? stays, as the unit's one guide, after Lesson 6. By then the learner has met *j'étais*, *j'avais* and *j'ai mangé* in three lessons.
- Comparisons and Intensity splits in two. *plus* is taught in Unit 2, *tout* and *tous* in Unit 3, *cher* and *le meilleur* in Unit 4, so those cards go. *même*, *mal* and *toutes* stay in Unit 7 Lesson 11, which teaches them again today. *pire* waits for a lesson that needs it. More and less takes the painting words Reading 5 uses, with the Ledger's *art* and *tableaux*. Better and best takes the foods people rank.
- Slang: Comparisons and Intensity is removed. Slang is for recognition and is never asked for, and its exam asked for it. *génial* is everyday French and moves to Lesson 4. *trop* moves to Lesson 8, with *c'est trop bon* as a spoken note. *ouf* and *chelou* are already on Unit 29's verlan guide, and *grave* on Unit 26's slang guide. The Quebec and West African cards go to the Reference page on French-speaking countries, for recognition. In France *c'est écœurant* means "it's disgusting", and *c'est malade* is no compliment.
- The two conditional lessons (31 cards) become three, each with fillers: *pouvoir* and the rest of *vouloir* for polite requests at the café, *devoir* and *faire* for advice, and *aller* for trips. *à ta place* ("if I were you") is built from known words and is taught whole in Lesson 11. The card *tu pourrais m'aider ?* is removed: no lesson teaches *aider*.
- Reading 5's table drops every word the lessons now teach. *dit* and *demande* stay in it as glossed forms, and Unit 6's *dire* and *demander* lessons count them as known.
- Culture notes: the baguette joined UNESCO's list of cultural heritage in 2022 (Lesson 1). The French say *Santé !* and look each other in the eye when glasses touch (Lesson 3). Van Gogh came to Arles in 1888 for the southern light and painted many of his best-known pictures there (Lesson 8). De Gaulle is said to have asked how anyone could govern a country with *deux cent quarante-six* cheeses (Lesson 9). A waiter is called *Monsieur* or *Madame*, never *garçon*, and cafés set their tables out on the *terrasse* (Lesson 10).
- Exercises to rewrite when the unit is written:
  - *vous avez mangé bien* is marked as the right answer. The adverb goes before the participle: *vous avez bien mangé*.
  - Practice: *Ce restaurant est que ___ l'autre restaurant* has the blank in the wrong place; use *Ce restaurant est ___ que l'autre*. *Le pain ___ très bon et j'ai du ___ pain* is not French; use *Le pain ___ très bon. J'ai ___ une baguette.*
  - *C'est le ___ restaurant où nous avons mangé* needs *même*, which leaves the unit, and relative *où*, which Unit 13 teaches; drop it.
  - *il devrait travailler* and *ils devraient travailler* use *travailler*, untaught; use *venir* or *partir*.
  - *tu irais là*, *vous iriez là*, *il irait* and *je n'irais pas* need a place or *y*: *Tu irais là-bas ?*, *J'y irais*, *Il n'y irait pas*. *nous pourrions aller* needs one too: *Nous pourrions aller à la plage.*
  - *tu devrais parler*, *tu pourrais voir* and *vous pourriez voir* stop short; give each an object: *Tu devrais parler à Paul. Vous pourriez voir la mer.*
  - *Je ne voudrais pas ça* is stiff; use *Je ne voudrais pas de café.*
  - *j'ai trop de travail* and *il parle mal* are the comparison examples; use pleasant ones: *Il y a trop de choses à voir ! C'est trop bon !*
  - The exam asks for *c'est ouf*, *c'est top*, *c'est vachement bon* and *c'est malade*, and the practice for *top*. Drop them.
  - The exam has 70 items, 53 of them bare sentences to translate. A unit exam holds at most 35 items, and after Unit 1 prompts are situations, transformations and gap-fills. The practice set and the exam also list the past with *être* and *si* + present as tested; Unit 5 teaches neither.
- Lines in Reading 5 that read oddly; the story is approved, so they are flagged and not changed:
  - *« Ce café est très beau, » il dit.* After a quote, French puts the verb first: *dit-il*.
  - *Ils boivent beaucoup de leurs absinthes* reads better as *Ils boivent beaucoup d'absinthe*.
  - *On dit parfois qu'elle fait voir des fées vertes* uses the causative *faire*; it is glossed whole.
  - *C'est une bonne nuit à Arles* reads better as *une belle nuit*.
  - Van Gogh painted *Terrasse du café le soir* in September 1888, a month before Gauguin reached Arles. A one-line note can say the evening is imagined.

Why:

- Lesson 1 (Some bread): *il y a* with *du* and *de la* is how a visitor asks what a café has, and breakfast is the first meal a visitor orders there (*Il y a des croissants ? Un jus d'orange, s'il vous plaît.*).
- Lesson 2 (*manger*): lunch and dinner give *manger* things to eat at once (*Qu'est-ce que tu manges au déjeuner ? Du poulet et des légumes.*).
- Lesson 3 (*boire*): drinks and what they come in fill *boire* (*Je bois une tasse de thé. Une bouteille de vin pour la table ? Santé !*).
- Lesson 4 (*être* in the past): *c'était* grows out of *c'est*, and the time words say when (*Hier, c'était génial ! La semaine dernière, nous étions à Arles.*).
- Lesson 5 (*avoir* in the past): French says hunger and thirst with *avoir*, so these words fill the new forms at once (*J'avais faim. Tu avais raison ! Il y avait des croissants.*).
- Lesson 6 (the past with *avoir*): one rule turns every -er verb the learner knows into a past, and meals give it things to say (*Hier, j'ai mangé une pizza. Tu as trouvé tes clés ?*).
- Lesson 7 (Which past?): after Lessons 4 to 6 the learner owns both pasts and can tell the scene from the event (*J'avais faim et j'ai mangé une pomme.*).
- Lesson 8 (More and less): Reading 5 compares the café by night and by day, and the painting words give the comparison things to compare (*Les couleurs sont plus belles le soir. Il y a moins de gens le matin.*).
- Lesson 9 (Better and best): taste is what people rank most, and *mieux* sits beside *meilleur* so the two are not mixed up (*C'est la meilleure tarte aux pommes ! J'aime mieux le thé.*).
- Lesson 10 (Could and would like): polite requests belong at the café table (*Vous pourriez parler lentement ? On pourrait manger en terrasse ? Volontiers !*).
- Lesson 11 (Should, and what would you do): advice pairs *devoir* with *faire* (*Tu devrais voir les tableaux de Van Gogh ! À ta place, je ferais ça.*).
- Lesson 12 (Where would you go): *aller* in the conditional is how people talk about trips they would like, and *j'irais bien* is taught whole (*J'irais bien dans le sud. Vous iriez à la montagne ou à la campagne ?*).
- Lesson 13 (Reading 5): every word in the story is now taught by the end of the unit, apart from ten table words, three names and four cognates spelled as in English.

## Unit 6 (withdrawn proposal, 2026-11-28)

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Going to: *aller* + a verb | année, fois, premier, première (*la première fois*), après-midi, anniversaire, papa, maman, super | 9 |
| 2 | *dire* | dire, dis, disons, dites, disent, vrai (*c'est vrai*), vérité, mot, mots, comme (*comme on dit*), histoire, longue (*c'est une longue histoire*) | 12 |
| 3 | *prendre* | prendre, prends, prend, prenons, prenez, prennent, pris (*j'ai pris*), train, bus, plat (*le plat du jour*), bœuf | 11 |
| 4 | *comprendre* | comprendre, comprends, comprend, comprenons, comprenez, comprennent, compris (*j'ai compris*), phrase, langue, accent, leçon, vite | 12 |
| 5 | In the middle of: *être en train de* | occupé, occupée, désolé, désolée, film, pique-nique, valises (*faire les valises*), devoirs | 8 |
| 6 | *commander*, at the restaurant | commander, commande, commandes, commandons, commandez, commandent, commandé, porc, express, steak (*un steak frites*), crêpe, ligne (*en ligne*) | 12 |
| 7 | *demander* | demander, demandes, demandons, demandez, demandent, demandé, aide (*demander de l'aide*), prix, numéro, service (*demander un service*) | 10 |
| 8 | What you need: *avoir besoin de* | besoin, parapluie, chargeur, pyjama, short, sandales, dentifrice | 7 |
| 9 | *donner* | donner, donne, donnes, donnons, donnez, donnent, donné, cadeau, cadeaux, fleurs, recette | 11 |
| 10 | *mettre* | mettre, mets, met, mettons, mettez, mettent, mis (*j'ai mis*), pantalon, chemise, chaussures, baskets | 11 |
| 11 | Will be: *être* in the future | serai, seras, sera, serons, serez, seront, parfait, heureuse, retard (*en retard*), ravi, ravie | 11 |
| 12 | Will have: *avoir* in the future | aurai, auras, aura (*il y aura*), aurons, aurez, auront, chance (*avoir de la chance*), réponse, neige | 9 |
| 13 | Guide: Will and Would | parlerai, mangerai, ferai, fera (*il fera beau*), irai, ira, pourrai, verra (*on verra*, taught whole) | guide, 8 |
| 14 | Reading 6: Un Voyage en Famille | same story; table: apprendre, apprends, finir, quelques, restaurants; Marie, Paris and la Tour Eiffel are glossed as names | |
| 15 | Unit 6 Practice | none | |
| 16 | Unit 6 Exam | none | |

Lesson 1 opens on known words: *Je vais manger. On va partir ?* adds no spelling, since *vais*, *va* and every infinitive in it are taught. Lesson 11 opens on endings the learner owns: *je serai*, *tu seras* and *il sera* end the way *j'ai*, *tu as* and *il a* do.

Changes from the written unit:

- Progressive & Future (17 cards, four patterns in one lesson) becomes four lessons. Going to opens the unit as Lesson 1: it is built from *aller* and an infinitive, so it adds a pattern and no spelling, and its fillers are words for plans. *être en train de* becomes Lesson 5. The future gets two lessons, *être* in Lesson 11 and *avoir* in Lesson 12. The negative cards (*je ne peux pas*, *je ne devrais pas*, *je ne vais pas*) become examples, since every word in them is taught. *j'allais* waits for the imperfect of all verbs in Unit 9 Lesson 10.
- Will and Would moves from second place to Lesson 13, after the future of *être* and *avoir*. Unit 5 teaches the conditional of *pouvoir*, *vouloir*, *devoir*, *faire* and *aller*, so the guide sets conditionals the learner owns beside their futures: *je ferais* and *je ferai*, *il irait* and *il ira*, *je pourrais* and *je pourrai*. For -er verbs the stem is the infinitive (*je parlerai*, *je mangerai*). The guide teaches *on verra* whole. By then the learner has met stem plus ending in five lessons: Unit 5 Lessons 10 to 12 and Unit 6 Lessons 11 and 12. It is the unit's one guide.
- *prendre* (26 cards, three verbs) splits. *comprendre* gets its own lesson, Lesson 4, moved up from Unit 7 Lesson 4: Reading 6 uses it twice, and a learner needs *je ne comprends pas* early. *apprendre* keeps its lesson in Unit 7 (Lesson 3), and Reading 6's table teaches *apprendre* and *apprends*. *l'anglais* is taught in Unit 4. *vite* moves to *comprendre* (*Tu comprends vite !*).
- Each verb lesson teaches its past participle, since Unit 5 teaches the past with *avoir*: *pris*, *compris*, *commandé*, *demandé*, *donné* and *mis*. *j'ai dit* needs no card, because Reading 5's table teaches *dit*. These participles leave Unit 9 Lessons 4 and 6.
- *dire* and *demander* count *dit* and *demande* as known, from Reading 5's table. *dire que* takes a whole sentence (*Il dit que c'est vrai.*). *c'est-à-dire*, *on dit que* and *Comment on dit… ?* add no spelling.
- *commander* takes the ordering words the Ledger held for Unit 6, *porc* and *express*; *bœuf* goes to *prendre* (*Je prends le bœuf.*). The card *il commande un steak* used *steak* untaught; *steak* is now taught there. *par téléphone* goes, since no lesson teaches *par* yet.
- *avoir besoin de* has one new spelling, *besoin*; the rest is *avoir*. Its cards *j'ai besoin de dormir*, *le sommeil* and *l'espace* go: *dormir* has its lesson in Unit 11, and the two nouns wait for a lesson that needs them. *aide* moves to *demander*, which comes first. The fillers are things to pack for the trip Reading 6 is about.
- *donner* is taught again in Unit 11 Lesson 2; Unit 11 drops it. *donne-moi* waits for the commands in Unit 8. *donner le livre* and *donner l'adresse* use taught words and become examples.
- *mettre* keeps its clothes and adds *baskets*. The card *mettre du temps* goes: people say *ça prend du temps*, and Lesson 3 teaches *prendre*.
- *demander la permission* and *demander d'attendre* go. The first is stiff, and *attendre* has its lesson in Unit 11.
- Essential Vocabulary (29 cards) is removed. Units 1 to 5 already teach 14 of its cards (*moment*, *heure*, *minute*, *personne*, *famille*, *père*, *mère*, *fils*, *fille*, *frère*, *sœur*, *problème*, *question*, *raison*), and *le fait* is spelled like *il fait*. *année* and *fois* go to Lesson 1, *histoire* and *longue* to *dire*. *au début* and *à la fin* wait for Unit 8 Lesson 1 (temporal words), and *à côté de* for Unit 9 Lesson 3, which already teaches it. *les yeux*, *le visage*, *le corps*, *le cœur* and *la voix* wait for a lesson about the body, with *main* and *tête*. *une partie* waits for a lesson that needs it.
- Words move in from later units because Unit 6 uses them first: *après-midi*, *film*, *commandé* and *parfait* from Reading 9; *mot* and *phrase* from Reading 7; *langue* and *heureuse* from Reading 10; *occupé* from Unit 10 Lesson 15 and *désolé* from Unit 10 Lesson 5; *devoirs* and *chance* from Unit 9 Lesson 5; *leçon* and *réponse* from Unit 7 Lesson 9; *retard* from Unit 8 Lesson 6.
- Reading 6's table (76 cards) drops every word the lessons now teach, and *semaine* and *toute* as the Ledger says. Five words stay: *apprendre*, *apprends*, *finir*, *quelques* and *restaurants*. *bons* is taught by Reading 1's table.
- Culture notes: French bistros write the *plat du jour* on a slate (Lesson 3). In a café, *un café* is an espresso, also called *un express*. On *la Chandeleur*, 2 February, the French eat crêpes; the day is on the Reference page of holidays (Lesson 6). A dinner guest in France often brings flowers or a dessert (Lesson 9). The Eiffel Tower was built for the 1889 World's Fair in Paris (Reading 6).
- Exercises to rewrite when the unit is written:
  - *je ne vais pas aller* (Progressive & Future and the exam) needs a place or *y*: *je ne vais pas y aller*.
  - *tu mangeras*, *il partira*, *nous viendrons* and *nous ne pourrons pas venir* use future forms the unit does not teach; use *je mangerai*, *il ira* and *je ne pourrai pas venir*. *j'allais partir* uses the imperfect of *aller*, which Unit 9 teaches; drop it.
  - *nous disons une histoire*: French tells a story with *raconter*. Use *nous disons la vérité*.
  - *prends-le*, *prends-le, s'il te plaît*, *donne-moi* and *donne-moi ta main* (lessons and exam) are commands, which Unit 8 teaches, and *main* is not taught yet. Use *Tu me donnes la recette ?*.
  - *je donne la voiture à toi* is not French; use *je te donne la voiture*. *tu donnes le chat* and *nous donnons la maison* are odd; give gifts and flowers instead. *nous donnons toujours* needs an object. The concept card's *Tu donnes ton nom* uses *nom*, which waits for Unit 8; *Je te donne mon numéro* works once Lesson 7 teaches *numéro*.
  - *ça met du temps* and *ça met deux heures* become *ça prend du temps* and *ça prend deux heures*. *Apprendre le français, ça prend du temps* comes before the reading teaches *apprendre*; use *Le français, ça prend du temps.*
  - *je demande de partir* is wrong when the one asking is the one leaving; drop it. *elle nous demande d'attendre* and *ils te demandent d'aider* use *attendre* and *aider*, which are not taught; use *Il me demande de venir* and *Elle nous demande de partir*.
  - *tu commandes sur Amazon* names a brand; use *tu commandes en ligne*. *tu ne commandes pas ça* is odd; drop it.
  - *j'ai besoin de dormir* and *elle a besoin de travailler* use verbs taught in Unit 11; use *j'ai besoin de partir* and *elle a besoin de parler*. *J'ai besoin de café* reads better as *J'ai besoin d'un café*.
  - Practice: *Le ___ est grand* has more than one right answer; give a cue.
  - The exam has 76 items, nearly all bare sentences to translate. A unit exam holds at most 35 items, with situations, transformations and gap-fills. The practice set has 50 items, over the working number of about 20.
- Lines in Reading 6 that read oddly; the story is approved, so they are flagged and not changed:
  - *Je suis en train de prendre le train pour Paris*, said at home over the tickets, reads as if the father is on the train now. *Je regarde les billets de train pour Paris* fits the picture.
  - *parler français beaucoup* puts the adverb in the wrong place: *beaucoup parler français*.

Why:

- Lesson 1 (Going to): *aller* plus a verb lets the learner talk about plans with words they own, and the fillers are what families plan (*Qu'est-ce qu'on va faire cet après-midi ? On va faire une fête pour ton anniversaire. Super !*).
- Lesson 2 (*dire*): *dire que* takes any sentence the learner can already say, and the fillers are words about what people say (*C'est vrai ? Comment on dit « train » en anglais ? C'est une longue histoire !*).
- Lesson 3 (*prendre*): French uses *prendre* for transport and for food, so trains and dishes fill it at once (*On prend le train ou le bus ? Je prends le plat du jour.*).
- Lesson 4 (*comprendre*): it has the forms of *prendre* with *com-* in front, so it comes right after, and the fillers are what a learner meets in a new language (*Je ne comprends pas la phrase. J'adore ton accent ! Tu comprends vite !*).
- Lesson 5 (*être en train de*): after three verb lessons the frame has plenty to fill, and people say it when they are busy (*Tu es occupée ? Désolée, je suis en train de faire les valises.*).
- Lesson 6 (*commander*): ordering is the unit's goal, and the fillers are what people order (*Je commande un steak frites et un express. On commande des crêpes ?*).
- Lesson 7 (*demander*): asking for the price, for help and for a favour belongs at the restaurant and on the trip (*On demande le prix ? Je peux te demander un service ? Il m'a demandé mon numéro !*).
- Lesson 8 (*avoir besoin de*): the frame reuses *avoir*, and packing for the trip gives it things to need (*Tu as besoin de ton pyjama ! J'ai besoin d'un parapluie et de mon chargeur.*).
- Lesson 9 (*donner*): gifts, flowers and recipes are what people give (*Je te donne un cadeau ! Tu me donnes la recette ? C'est délicieux !*).
- Lesson 10 (*mettre*): clothes and the table are what people put on and set (*Je mets mes baskets. Tu peux mettre la table ? J'ai mis ma chemise dans la valise.*).
- Lesson 11 (Will be): the future of *être* says how things will be (*Ce sera parfait ! Je serai ravie de venir. Désolé, je serai en retard.*).
- Lesson 12 (Will have): *il y aura* grows out of *il y a*, which the learner owns (*Il y aura de la neige à la montagne ! Tu auras la réponse demain.*).
- Lesson 13 (Will and Would): after the futures of *être* and *avoir*, the learner sees that every future takes the same endings, on the stem the conditional already showed.
- Lesson 14 (Reading 6): every word in the story is now taught by the end of the unit, apart from five table words and three names.

## Unit 7 (withdrawn proposal, 2026-11-28)

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | *on*: what people do, step by step | abord (*d'abord*), ensuite, finalement, pendant (*pendant des heures*), habitude (*d'habitude*), personnes, gentils | 7 |
| 2 | *étudier* | étudier, étudie, étudies, étudions, étudiez, étudient, étudié (*j'ai étudié*), étudiant, étudiante, étudiants, examen, mal (*pas mal*) | 12 |
| 3 | *apprendre* | apprend, apprenons, apprenez, apprennent, appris (*j'ai appris*), par, cœur (*par cœur*), choses, langues, mémoire | 10 |
| 4 | *enseigner* | enseigner, enseigne, enseignes, enseignons, enseignez, enseignent, enseigné, prof, cours, classe, maths, sciences | 12 |
| 5 | *réviser* | réviser, révise, révises, révisons, révisez, révisent, révisé, révision, leçons, notes, bac | 11 |
| 6 | Questions and ideas | questions, réponses, idées, phrases, poser, pose (*poser une question*, taught whole), apprentissage, étude, méthode | 9 |
| 7 | *savoir* | savoir, sais, sait, savons, savez, savent, si (*je ne sais pas si…*), secret | 8 |
| 8 | *connaître* | connaître, connais, connaît, connaissons, connaissez, connaissent, connu, connaissance (*faire connaissance*), endroit, quartier, région | 11 |
| 9 | *penser* | penser, pense, penses, pensons, pensez, pensent, pensé, pensée, pensées, avis (*à mon avis*), important, donc | 12 |
| 10 | *croire* | croire, crois, croit, croyons, croyez, croient, cru, soi (*croire en soi*), preuve, possible | 10 |
| 11 | Guide: *que* + a whole sentence | After *dire*, *savoir*, *penser* and *croire*, French keeps *que* before a whole sentence, where English can drop "that"; *que* becomes *qu'* before a vowel. | guide |
| 12 | Small words of speech | bah, presque, certainement, seulement, probablement, sûrement; *en fait* is taught whole and adds no spelling | 6 |
| 13 | All, some, each | toutes, certains, certaines, chaque, plusieurs, plupart (*la plupart des gens*), même, mêmes | 8 |
| 14 | Reading 7: L'Art d'Apprendre | same text; table: magnifique, essentielles; Socrate is glossed as a name | |
| 15 | Unit 7 Practice | none | |
| 16 | Unit 7 Exam | none | |

Lesson 1 opens on known words: *On va au café ? On y va !* adds no spelling, since Unit 1 teaches *on* and Units 2 and 3 teach the rest. *on dit*, *les gens disent* and *tout le monde* are known too. Lesson 3 opens on *j'apprends*, which Reading 6's table teaches.

Changes from the written unit:

- The written *comprendre* lesson is removed. Unit 6 Lesson 4 teaches all its forms and *compris*, so the lesson teaches no new spelling. Its sentences become exercises in *savoir* and *connaître* (*Je ne comprends pas. Je ne sais pas.*).
- Studying & Reviewing held two verbs, and Learning & Teaching held two more. Each verb now gets its own lesson with fillers: *étudier* (Lesson 2), *apprendre* (Lesson 3), *enseigner* (Lesson 4) and *réviser* (Lesson 5). *apprendre* counts *apprendre* and *apprends* as known from Reading 6's table and places *appris* with its verb, as the Ledger says.
- Talking About People in General teaches no new spelling after Units 1 to 6. *on*, *les gens*, *tout le monde* and *disent* are taught, so its cards become examples. *le peuple* and *la population* go; both are formal and wait for a lesson that needs them. Lesson 1 now teaches how people do things, step by step, the way Reading 7 is built (*D'abord, on doit poser des questions. Ensuite…*). *d'abord*, *ensuite*, *finalement* and *pendant* move from Unit 8 Lesson 1, and *d'habitude* from Unit 9 Lesson 11. *puis* and *depuis* stay in Unit 8.
- Knowledge Nouns loses eight of its thirteen cards. Units 3 to 6 and the guides teach *l'école*, *la leçon*, *la réponse*, *l'idée*, *la question*, *l'université* and *Allons-y*, and *le savoir* is spelled like the verb. What is left joins the plurals Reading 7 uses and *poser une question* to make Lesson 6. *le cours* goes to *enseigner*, *la connaissance* to *connaître* (*faire connaissance*) and *la pensée* to *penser*.
- Each verb lesson teaches its past participle, as in Unit 6: *étudié*, *appris*, *enseigné*, *révisé*, *connu*, *pensé* and *cru*. *su* waits: *j'ai su* means "I found out", and Unit 10's *si j'avais su* is the first to need it.
- *savoir* takes *si*, which no lesson teaches today and Reading 7 uses four times. Its card teaches *Je ne sais pas si c'est vrai* and shows that *si* also means "if".
- *penser* takes *donc*, with Descartes' *Je pense, donc je suis*. *à mon avis* joins it as the everyday way to give an opinion.
- Discourse Markers becomes Small words of speech. *bon*, *alors*, *quoi*, *peut-être* and *bien sûr* are known spellings, so their cards become examples. *ainsi* goes: it belongs to written French and waits for a reading that needs it. *en fait* stays, taught whole.
- Modifiers becomes All, some, each. *toute* left for Unit 5, and *tout*, *tous* and *tout le monde* are taught, so the lesson teaches the words that sit before any noun: *toutes*, *certains*, *certaines*, *chaque*, *plusieurs*, *la plupart*, *même* and *mêmes*. *mal* moves to *étudier* (*si on étudie mal*, *pas mal*) and *classe* to *enseigner*.
- A new guide, *que* + a whole sentence, follows *croire*. By then the learner has met the frame in four lessons: *dire que* (Unit 6 Lesson 2), *savoir que*, *penser que* and *croire que*. It shows that French never drops *que* the way English drops "that", that *que* becomes *qu'* before a vowel, and that *je trouve que* (Unit 4) works the same way. It is the unit's one guide.
- Words move in from later units because Unit 7 uses them first: *étudié* from Unit 9 Lesson 4; *l'endroit* from Unit 9 Lesson 2; *chaque* from Unit 9 Lesson 10; *possible* from Unit 10 Lesson 6; *si* from Unit 10 Lesson 7; *quartier* from Reading 10; *plusieurs*, *région*, *sciences* and *mémoire* from Reading 11. *par* and *cœur*, held in the Ledger, are placed in *apprendre* through *par cœur*.
- Reading 7's table (79 cards) drops every word the lessons now teach. Two words stay, *magnifique* and *essentielles*, and *Socrate* is glossed as a name. *choses*, *questions*, *réponses*, *idées*, *phrases*, *pensées* and *étudiants* are new spellings and are now taught in Lessons 2, 3, 6 and 9. The reading is an article with no plot.
- Culture notes: in France, dinner is often at about eight in the evening (Lesson 1). The Sorbonne in Paris began in 1257 as a college founded by Robert de Sorbon (Lesson 2). Napoleon created the *bac* in 1808, and French students take it at the end of secondary school (Lesson 5). The Latin Quarter in Paris is named for the Latin that its students spoke in the Middle Ages (Lesson 8). Descartes wrote *Je pense, donc je suis* in French, in his *Discours de la méthode* of 1637, so that readers without Latin could follow it (Lesson 9).
- Exercises to rewrite when the unit is written:
  - *On apprend en pratiquant* uses *en* + -ant, which Unit 10 teaches; use *On apprend tous les jours.* *On doit travailler* uses *travailler*, which Unit 11 teaches; use *On doit partir.*
  - The *apprendre* lesson marks *tu m'apprends* as wrong ("you learn me"). It is right: *apprendre quelque chose à quelqu'un* means to teach, as in *Tu m'apprends le français ?*. Accept it.
  - *Je sais la réponse* is heard, but *Je connais la réponse* is more usual; accept both wherever either is the answer.
  - *Je sais son nom, mais je ne le connais pas* uses *nom*, which waits for Unit 8; use *Je sais qui c'est, mais je ne le connais pas.*
  - *Je crois à ça* is stiff; French says *J'y crois.*
  - *Peut-être il comprend* has the wrong word order; use *Il comprend peut-être* or *Peut-être qu'il comprend.* *Je crois ça, quoi* is not something people say; use *C'est vrai, quoi.* *Bon, on commence ?* uses *commencer*, which no lesson teaches yet; use *Bon, on y va ?*.
  - *Ça va mal* and *Il va mal* are the examples for *mal*, and both mean someone is unwell; use *Pas mal !* and *Je comprends mal.*
  - Exam: *on connaît les gens* is odd; use *On connaît tout le monde ici.*
  - Reading 7, question 9, accepts *vous comprendez les idées*, which is not a French form (*comprenez*), and *je comprends mes idées*, which changes the meaning. Remove both.
  - Small words of speech asks for single words to translate (*almost*, *maybe*, *only*); give each a situation, as in *Je suis presque là !*.
  - The exam has 62 items, nearly all bare sentences to translate. A unit exam holds at most 35 items, with situations, transformations and gap-fills.
- Lines in Reading 7 that read oddly; the text is approved, so they are flagged and not changed:
  - *Certains pensent qu'ils ne sont pas bons en apprentissage* reads better as *qu'ils ne sont pas bons pour apprendre*.
  - *Même les choses sont meilleures avec le temps* is unclear; *Tout va mieux avec le temps* says the idea.
  - *On voit les choses entre les idées* is unclear; the idea is the links between ideas.
  - *Je sais parler un peu* needs an object: *Je sais parler un peu français.*
  - *l'apprentissage va avec une question* reads better as *commence par une question*.

Why:

- Lesson 1 (*on*): *on* lets every verb the learner knows speak of people in general, and the sequence words say how a thing is done (*D'habitude, on mange à midi. D'abord, on dit bonjour, ensuite on prend un café. Les gens sont gentils ici !*).
- Lesson 2 (*étudier*): students and exams fill *étudier* at once, and *pas mal* gives a first praise (*J'étudie le français à l'université. Tu as un examen demain ? Oui, j'étudie ce soir.*).
- Lesson 3 (*apprendre*): *apprendre à* takes every verb the learner owns, and the fillers are what people learn (*J'apprends beaucoup de choses ! Il apprend trois langues. Tu as une bonne mémoire !*). *Il n'est jamais trop tard pour apprendre* uses only known words.
- Lesson 4 (*enseigner*): teaching pairs with learning, and the classroom gives it things to teach (*Elle enseigne les maths à l'université. Mon prof de français est très sympa. Le cours est à huit heures.*).
- Lesson 5 (*réviser*): revising comes before an exam, and the *bac* brings in the French school year (*Je révise mes leçons. Tu révises pour le bac ? Elle a de très bonnes notes !*).
- Lesson 6 (Questions and ideas): after four lessons about study, a learner needs to ask and answer in class (*Je peux poser une question ? Voici les réponses. C'est une bonne méthode.*).
- Lesson 7 (*savoir*): *savoir* takes a verb (*Tu sais parler anglais ?*), a whole sentence (*Je sais que c'est vrai*) or a question word (*Vous savez où est la gare ?*), so nearly everything the learner owns fills it; *si* adds the yes-or-no case (*Je ne sais pas si c'est vrai.*).
- Lesson 8 (*connaître*): people and places are what you know this way, and *savoir* comes back beside it (*Tu connais un bon endroit pour manger ? Je connais bien le quartier. Je sais qui c'est, mais je ne le connais pas.*).
- Lesson 9 (*penser*): *penser que* wraps any sentence the learner can say, and *à mon avis* gives the everyday opinion (*Je pense que oui. Je pense à toi ! À mon avis, c'est une bonne idée.*).
- Lesson 10 (*croire*): *croire que* works like *penser que*, and the fillers are about belief and proof (*Je crois que c'est possible ! Je te crois. On doit croire en soi.*).
- Lesson 11 (*que* guide): after *dire*, *savoir*, *penser* and *croire*, one rule covers every verb that takes a sentence after it.
- Lesson 12 (Small words of speech): the words that soften or rank a claim fit the opinions the learner can now give (*Il vient ? Probablement. Sûrement ! En fait, je ne sais pas.*).
- Lesson 13 (All, some, each): these words sit before any noun, so every noun the learner owns multiplies (*Toutes les idées sont bonnes ! Chaque jour, j'apprends un mot. La plupart des gens sont gentils.*).
- Lesson 14 (Reading 7): every word in the text is now taught by the end of the unit, apart from two table words and one name.

## Unit 8 (withdrawn proposal, 2026-11-28)

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Since and then: *depuis* and *puis* | depuis, puis, début (*au début*; *à la fin* adds no spelling, since Reading 4's table teaches *Fin*), an, semaines, minutes, jusqu' (*jusqu'à*), vers (*vers huit heures*), demie (*sept heures et demie*) | 9 |
| 2 | *s'appeler* | appeler, s', appelles, appelons, appelez, appellent, nom, surnom | 8 |
| 3 | *se réveiller* | réveiller, réveille, réveilles, réveillons, réveillez, réveillent, lit (*au lit*), oiseaux, forme (*en forme*) | 9 |
| 4 | *se lever* | lever, lève, lèves, levons, levez, lèvent, main (*lever la main*), tête (*lever la tête*) | 8 |
| 5 | *se laver* | laver, lave, laves, lavons, lavez, lavent, mains (*se laver les mains*), visage, cheveux, savon, chaude (*l'eau chaude*) | 11 |
| 6 | *s'habiller* | habiller, habille, habilles, habillons, habillez, habillent, jean, t-shirt, bonnet, chaudement | 10 |
| 7 | *se préparer* | préparer, prépare, prépares, préparons, préparez, préparent, prêt, prête, prêts | 9 |
| 8 | *se dépêcher* | dépêcher, dépêche, dépêches, dépêchons, dépêchez, dépêchent, pressé, pressée, avance (*en avance*) | 9 |
| 9 | *s'amuser* | amuser, amuse, amuses, amusons, amusez, amusent, jardin, bal | 8 |
| 10 | *se souvenir* | souvenir (also the noun, *un souvenir*), souviens, souvient, souvenons, souvenez, souviennent, souvenirs, yeux, voix, enfance, photos | 11 |
| 11 | Guide: Myself and each other (*se*) | The pronoun matches the person; *m'*, *t'* and *s'* come before a vowel; with a plural subject *se* can mean each other (*On se voit souvent. Nous nous comprenons bien.*). | guide |
| 12 | Commands | écoute, écoutez, regardez, répète, répétez (each taught whole as a command), attention | 6 |
| 13 | Be and have: *sois*, *aie* | sois, soyez, soyons, aie, ayez, ayons, peur (*n'aie pas peur*), confiance (*aie confiance*), courage (*bon courage*), sage (*sois sage*) | 10 |
| 14 | Commands with pronouns | excuse (*excuse-moi*), inquiète (*ne t'inquiète pas*), inquiétez (*ne vous inquiétez pas*), montre (*montre-moi*) | 4 |
| 15 | Guide: *y* and *en* | *y* stands for a place and *en* for some or of them (*Vas-y !*, *Prends-en !*, *j'en ai deux*). | guide |
| 16 | Reading 8: Ma Journée | same story; table: typique, parce que, nouveaux, aident (*les étudiants s'aident*), rentre, comprenais, tout ce qu' (*tout ce qu'on apprend*, glossed whole); la Sorbonne is glossed as a name | |
| 17 | Unit 8 Practice | none | |
| 18 | Unit 8 Exam | none | |

Lesson 1 opens on known words: *D'abord, je prends un café. Ensuite, je pars.* adds no spelling, since Unit 7 Lesson 1 teaches the sequence words. Lesson 2 opens on *je m'appelle*, built from *m'* (Unit 3, *je m'en vais*) and *appelle* (Reading 5's table, *je l'appelle*). Lesson 10 opens on forms the learner owns: *je me souviens* and *il se souvient* end the way *je viens* and *il revient* do.

Changes from the written unit:

- Temporal words keeps *puis* and *depuis*, as the Ledger says. Units 3, 4 and 7 teach *avant*, *après*, *enfin*, *d'abord*, *ensuite*, *finalement* and *pendant*, so their cards become examples. Lesson 1 takes *au début* and *à la fin* from the Ledger, with fillers that say how long and at what time: *un an*, *deux semaines*, *cinq minutes*, *jusqu'à*, *vers* and *et demie*. A concept card shows *depuis* with the present (*je suis à Paris depuis un an*). *il y a* for "ago" (*il y a deux ans*) adds a pattern and no spelling.
- Reflexive Pronouns is removed. *me*, *te*, *nous* and *vous* are taught in Units 1 to 3, and *se* by Reading 5's table, so the lesson teaches one new spelling, *s'*. Its pronoun card becomes the first concept card of *s'appeler*, the first reflexive verb, which takes *nom* from the Ledger.
- Morning Routine, Getting Ready and Daily Actions held eight verbs in three lessons (39 cards). Each verb now gets its own lesson with fillers, Lessons 3 to 10. The order follows the day in Reading 8. *se souvenir* comes last, after the -er verbs, since its forms are those of *venir*.
- The body words in the Ledger are placed: *main* and *tête* with *se lever*, *mains*, *visage* and *cheveux* with *se laver*, *yeux* and *voix* with *se souvenir*. *corps* still waits for a lesson that needs it. A concept card in Lesson 5 shows that French says *je me lave les mains*, with *les*, where English says "my".
- The cards *tôt* and *en retard* are removed; Unit 4 Lesson 4 and Unit 6 Lesson 11 teach them. *Dépêche-toi !* becomes an example in Lesson 14.
- Reflexive Verbs in Past Tense moves to Unit 9. It is the past with *être*, whose endings agree, and Unit 9 Lessons 7 and 8 teach that past with *aller*, *venir* and *partir*. Placed after them, it can be gathered by Unit 9's guide on the past with *être*. The reflexive participles (*réveillé*, *levé* and the rest) move with it, so Unit 8's verb lessons teach no participle, unlike those of Units 6 and 7. Reading 8 uses no reflexive past; Reading 9 does (*je me suis réveillé*).
- Reciprocal Reflexives is removed. Every form it uses is taught (*aimons*, *parlons*, *voit*, *connaissent*, *parlent*, *comprenez*). A new guide, Lesson 11, gathers what Lessons 2 to 10 have shown: the pronoun matches the person; *m'*, *t'* and *s'* come before a vowel; *ne* goes before the pronoun (*je ne me lève pas*); the pronoun stays with an infinitive (*je dois me dépêcher*); and with a plural subject, *se* can mean "each other" (*on se voit demain*, *ils se connaissent*, *nous nous comprenons*). Reading 8 needs that last point. With the *y* and *en* guide, Unit 8 holds two guides.
- Commands tu and Commands vous become one lesson, Lesson 12. Their cards for taught spellings (*mange*, *parle*, *pense*, *viens*, *pars*, *prends*, *regarde*, *mangez*, *parlez*, *venez*, *prenez*) become examples, and the *nous* command (*Mangeons !*, *Allons-y !*) joins with no new spelling. The new spellings are the commands a class hears most, taught whole: *Écoute !*, *Écoutez !*, *Regardez !*, *Répète !* and *Répétez !*. Unit 11 Lesson 6 counts *écoute*, *écoutez* and *regardez* as known. *attention* moves in from Irregular Commands.
- Irregular Commands becomes Be and have. *va*, *allez*, *vas-y*, *allons-y*, *fais* and *faites* are taught spellings, so their cards become examples. It keeps *sois*, *soyez*, *soyons*, *aie*, *ayez* and *ayons*, each in a phrase, with *peur*, *confiance*, *courage* and *sage*. Its *y* concept card goes to the *y* and *en* guide.
- Commands with Pronouns places *donne-moi* and *prends-le* from the Ledger as examples; every spelling in them is taught. Every reflexive verb of the unit becomes a command here (*Lève-toi ! Dépêche-toi ! Amuse-toi bien !*). It adds *Excuse-moi !*, *Ne t'inquiète pas !* and *Montre-moi !*. *Donne-le-moi* and *Montre-la-moi* stay as examples; the rule for two pronouns belongs to Unit 11's pronoun-order guide. Its *en* concept card goes to the *y* and *en* guide.
- The *y* and *en* guide stays after the commands, so *Vas-y !* is a known command when it explains it. The guide teaches *Prends-en !* and *j'en ai deux*.
- Words move in from later units because Unit 8 uses them first: *minutes* from Reading 8; *vers* from Reading 9; *jusqu'à* from Unit 11 Lesson 8; *cheveux* from Unit 10 Lesson 12; *oiseaux* from Unit 12 Lesson 1; *peur* from Unit 10 Lesson 5; *sage* from Unit 10 Lesson 3; *sois* from Unit 10 Lesson 1; *courage* and *soyons* from Reading 10. *lit*, *en forme*, *en avance*, *enfance*, *répète*, *excuse-moi* and *ne t'inquiète pas* come from the plan's additions, which must drop them. *prêt* comes from the locked plan's Unit 14.
- The plan's additions for Unit 8's modules (48 words, such as *raccrocher*, *concerner* and *déranger*) are not taken. Each lesson's fillers are chosen for the slots it teaches.
- Reading 8's word list (45 cards) drops every word Units 1 to 8 now teach. Seven stay in its table: *typique*, *parce que*, *nouveaux*, *aident*, *rentre*, *comprenais* and *tout ce qu'on apprend*, glossed whole, since *ce que* is planned for Unit 13. Unit 9 Lesson 1 counts *parce que* as known.
- Culture notes: from 1803 to 1993, French law limited first names to saints and figures from ancient history (Lesson 2). The word denim comes from *serge de Nîmes*, a cloth from the town of Nîmes, and *jean* from *Gênes*, the French name for Genoa (Lesson 6). On 13 and 14 July, many French fire stations hold a public dance, the *bal des pompiers* (Lesson 9). In Proust's *Du côté de chez Swann* (1913), the taste of a madeleine dipped in tea brings back the narrator's childhood (Lesson 10). The French say *Bon courage !* to anyone with work or an exam ahead (Lesson 13).
- Exercises to rewrite when the unit is written:
  - *Ils s'appellent les étudiants* ("They're called the students") is not something people say; use *Ils s'appellent Paul et Léo.*
  - *Finalement, j'arrive* uses *arriver*, which Unit 11 teaches; use *Finalement, je suis à la maison.* *Ils se regardent* uses *regardent*, also from Unit 11; use *Ils se voient.*
  - *Pense !*, *Prends !*, *Prenez !* and *Parle !* are rarely said alone, and French says *Réfléchis !* for "Think!". Give each an object: *Pense à moi ! Prends ton manteau ! Parle lentement !*
  - *Sois !*, *Soyez !*, *Aie !*, *Ayez !*, *Va !* and *Fais !* are cards on their own, and none is said alone; *Aie !* also sounds like *Aïe !* ("Ouch!"). Teach each in a phrase.
  - *Aie courage !* is rare; French says *Courage !* or *Bon courage !*. *Ayons confiance !* is glossed "Let's trust ourselves"; it means "Let's be confident".
  - *nous nous aimons* is glossed "we love ourselves / we love each other"; keep "we love each other".
  - *Ne me regarde pas !* and *Ne le fais pas !* are the negative-command examples; use pleasant ones: *Ne t'inquiète pas ! N'aie pas peur !*
  - Many items translate a single word (*before*, *after*, *during*, *finally*) or ask for a bare pronoun with no sentence. After Unit 1, prompts are situations, transformations and gap-fills.
  - The exam has 43 items, over the limit of 35, and tests the reflexive past; the practice set has two reflexive-past gaps. Those items move to Unit 9 with the lesson.
- Lines in Reading 8 that read oddly; the story is approved, so they are flagged and not changed:
  - *Avant le café, je ne peux pas penser bien !* puts *bien* in the wrong place: *je ne peux pas bien penser*.
  - *on apprend des mots nouveaux* reads better as *de nouveaux mots*.
  - *On se pose des questions* usually means "we wonder". For students asking each other, *On pose beaucoup de questions* says it.
  - A teacher at the Sorbonne says *vous* to students: *Écoutez bien ! Pensez en français ! Parlez avec vos amis !* Question 5 accepts the *tu* commands and would change with the line.

Why:

- Lesson 1 (Since and then): *depuis* says how long something has gone on, and the fillers give it lengths and times (*J'apprends le français depuis deux semaines. Au début, c'était difficile. Puis, c'était facile ! Je pars vers huit heures et demie.*).
- Lesson 2 (*s'appeler*): naming people, pets and things is the first use of a reflexive verb, and Reading 8 opens on it (*Je m'appelle Élodie. Et toi, comment tu t'appelles ? Comment ça s'appelle en français ? Ravie de faire ta connaissance !*).
- Lesson 3 (*se réveiller*): the day starts here, and Lesson 1's times come straight back (*Je me réveille à sept heures et demie. Les oiseaux me réveillent ! Je me réveille en forme.*). *Tu me réveilles à six heures ?* shows the same verb with an object.
- Lesson 4 (*se lever*): getting up follows waking, and the same verb raises a hand or a head (*Je me lève tôt. Le soleil se lève à six heures. Je lève mon verre à ta santé !*).
- Lesson 5 (*se laver*): washing needs the parts of the body, so three of the Ledger's body words fill it (*Je me lave les mains avec du savon. Tu te laves les cheveux le matin ou le soir ?*).
- Lesson 6 (*s'habiller*): clothes from Unit 6's *mettre* come back beside the new ones (*Je m'habille vite : un jean, un t-shirt et mes baskets. Il fait froid, je m'habille chaudement et je mets mon bonnet.*).
- Lesson 7 (*se préparer*): getting ready leads to being ready (*Tu es prête ? Presque ! Vous êtes prêts ? On y va !*), and *préparer* also takes a meal (*Nous préparons le dîner.*).
- Lesson 8 (*se dépêcher*): hurrying pairs with Unit 6's *en retard* (*Je me dépêche, je suis en retard ! Tu es pressée ? Non, je suis en avance.*).
- Lesson 9 (*s'amuser*): the end of the day is for fun, and the places are known or new (*On s'amuse bien ! Les enfants s'amusent dans le jardin. Au bal du 14 Juillet, tout le monde s'amuse.*).
- Lesson 10 (*se souvenir*): remembering takes the people and moments the learner can name, and Lesson 2's *nom* returns (*Tu te souviens de moi ? Je me souviens de ta voix. C'est une photo de mon enfance. Je ne me souviens pas de son nom.*).
- Lesson 11 (guide): after nine reflexive verbs, one page covers them all and adds "each other", which Reading 8 uses (*On se voit souvent. Nous nous comprenons bien.*).
- Lesson 12 (Commands): a command is a sentence the learner can already say without its subject, so every known verb gives one (*Viens ici ! Mangeons ensemble ! Écoutez ! Répétez, s'il vous plaît.*).
- Lesson 13 (Be and have): *être* and *avoir* have their own command forms, and the fillers are what people say to encourage someone (*Sois sage ! N'aie pas peur ! Bon courage pour ton examen !*).
- Lesson 14 (Commands with pronouns): the pronoun goes after the verb, so the unit's reflexive verbs become the commands of a family morning (*Lève-toi ! Dépêche-toi ! Ne t'inquiète pas ! Montre-moi tes photos !*).
- Lesson 15 (*y* and *en* guide): after *on y va*, *allons-y*, *vas-y* and *je m'en vais*, the learner has met both pronouns, and the guide explains them.
- Lesson 16 (Reading 8): every word in the story is now taught by the end of the unit, apart from seven table words and one name.

## Unit 9 (withdrawn proposal, 2026-11-28)

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | Because and thanks to | car, puisque, grâce (*grâce à*), cause (*à cause de*), pluie, dehors, fatigué, fatiguée | 8 |
| 2 | Above, below, among | dessus (*au-dessus de*), dessous (*en dessous de*), parmi, assis, assise, banc, fenêtre, étagère, lampe | 9 |
| 3 | Next to, across from | côté (*à côté de*), face (*en face de*), milieu (*au milieu de*), bout (*au bout de*), coin (*au coin de*), long (*le long de*), bord (*au bord de*), proche, lac, fenêtres, tables | 11 |
| 4 | *habiter* | habiter, habite, habites, habitons, habitez, habitent, étranger (*à l'étranger*) | 7 |
| 5 | I saw, I could: six more pasts with *avoir* | eu, été, vu, voulu, pu, dû, surprise, rencontre, célèbre, excellent, française | 11 |
| 6 | *décider* | décider, décide, décides, décidons, décidez, décident, décidé, choix, balade (*faire une balade*) | 9 |
| 7 | Went and left: the past with *être* | allé, allée, allés, allées, parti, partie, partis, parties | 8 |
| 8 | Came and came back | venu, venue, venus, venues, revenu, revenue, revenus, revenues | 8 |
| 9 | *sortir* | sortir, sors, sort, sortons, sortez, sortent, sorti, sortie (also the noun, *la sortie*) | 8 |
| 10 | *rentrer* | rentrer, rentres, rentrons, rentrez, rentrent, rentré, rentrée (also the noun, *la rentrée*) | 7 |
| 11 | This morning: reflexive verbs in the past | réveillé, réveillée, levé, levée, lavé, lavée, habillé, habillée | 8 |
| 12 | We had fun: more reflexive verbs in the past | amusé, amusée, amusés, amusées, dépêché, dépêchée, préparé, préparée, levés, souvenu, souvenue | 11 |
| 13 | Guide: The past with *être* | The movement verbs and the verbs with *se* build the past with *être*, and their endings agree with the subject; a group of men and women takes the masculine. | guide |
| 14 | What it was like: the imperfect of every verb | allais (*j'allais*), allait, faisais, faisait, voulais, voulait, aimais, aimait, parlais, samedis (*tous les samedis*) | 10 |
| 15 | What we used to do | pouvais, pouvait, mangeais, mangions, savais, savait, prenais, connaissais, habitais, levais (*je me levais*), appelait (*il s'appelait*) | 11 |
| 16 | Scene and event: *soudain* | soudain, coup (*tout à coup*), lendemain (*le lendemain*), parfaite, journées, sandwichs, surprises | 7 |
| 17 | Reading 9: Une Histoire du Passé | same story; table: commencé (*on a commencé à parler*), entrée (*elle est entrée*), restés (*nous sommes restés*), vus (*elle nous a vus*), dormir, vies, ce que (*ce que nous voulons faire*, glossed whole); le Jardin du Luxembourg, la Sorbonne, le Café de Flore, Lyon, *Amélie* and Le Procope are glossed as names | |
| 18 | Unit 9 Practice | none | |
| 19 | Unit 9 Exam | none | |

Lesson 1 opens on known words: *Pourquoi tu es content ? Parce que c'est samedi !* adds no spelling, since Reading 8's table teaches *parce que* and the Days and months page teaches *samedi*. Lesson 5 opens on *j'ai fait* and *j'ai dit*, spelled like *il fait* and Reading 5's *dit*. Lesson 7 opens on *je suis content* and *je suis contente*: after *être*, the participle takes -e and -s the way an adjective does. Lesson 14 opens on *j'étais*, *j'avais* and *il y avait* from Unit 5: every verb takes those endings, on the stem of its *nous* form (*nous allons*, *j'allais*).

Changes from the written unit:

- Causal & Reason Words becomes Because and thanks to. Reading 8's table teaches *parce que*, Unit 6 teaches *comme*, and Units 2 and 5 teach *pourquoi* and *la raison*, so their cards become examples. *la cause* is taught through *à cause de*. *le motif* goes: it is formal, and *la raison* says the same. The fillers are reasons a day goes well or changes: *dehors* and *fatigué* come from Reading 9, and *pluie* moves up from Unit 12 Lesson 1. The card for *comme* calls it formal; it is everyday French, and the note changes.
- Spatial Prepositions becomes Above, below, among. Unit 2 teaches *devant*, *derrière*, *entre*, *dans*, *sur* and *sous*, Unit 3 *la place* and Unit 7 *l'endroit*, so their cards become examples. *au-dessous de* becomes *en dessous de*, which is what people say. *la position* goes: it is stiff, and a cognate. *assis* and *assise* are taught as positions after *être* (*il est assis*, *elle est assise*); *s'asseoir* still has no lesson.
- More Spatial Relations becomes Next to, across from, and teaches *à côté de* as the Ledger says. *près de*, *loin de*, *autour de*, *la gare* and *ici* are known, so their cards become examples. *la distance* and *lointain* go: no lesson needs the first, and the second belongs to written French. *au coin de* moves up from Unit 11 Lesson 8, *au bord de* comes from the plan's additions for Unit 9, and *lac*, *fenêtres* and *tables* come from Reading 9.
- *habiter*, held in the Ledger for its own lesson, is placed in Lesson 4, right after the place words that fill it. No lesson in Units 1 to 12 teaches it today, and Reading 9 uses *elle habite*.
- Passé Composé of -er verbs is removed. Unit 5 teaches *mangé*, *parlé*, *aimé*, *cherché* and *trouvé*, Unit 6 *demandé* and Unit 7 *étudié*, and *hier* and *déjà* are known. Its rule card becomes review in Lesson 5. *travaillé*, *écouté* and *regardé* wait for their verbs in Unit 11 Lessons 4 and 6.
- The two Irregular Past Participles lessons become one, Lesson 5. Units 6 and 7 teach *pris*, *mis*, *compris* and *appris*; *chance*, *devoirs* and *manteau* moved to Units 3 and 6; and *fait* and *dit* are known spellings. That leaves six participles, *eu*, *été*, *vu*, *voulu*, *pu* and *dû*, with five words for what a good day brings, all from Reading 9. *été* is spelled like *l'été* on the Days and months page; it is counted as new, since its meaning is new.
- Past Tense Composition becomes *décider* (Lesson 6). Its cards *donc*, *alors*, *c'était* and *il y avait* are taught in Units 4, 5 and 7 and become examples. Its one new card was *j'ai décidé de*; *décider* now gets its own lesson and forms, so *décider de* takes every verb the learner owns. The plan of Units 13 to 30 expects this frame from Unit 9. The lesson's story sentences become exercises in Lesson 16.
- *être* Verbs (15 cards, from *aller* to *mourir*) and Participle Agreement become Lessons 7 and 8, with the verbs the learner owns: *aller* and *partir*, then *venir* and *revenir*. Each lesson teaches the -e, -s and -es forms of its participles, so agreement is learned inside them. The other verbs on the cards wait for their own lessons: *arrivé* and *resté* for Unit 11 Lesson 7, *né* for Unit 11 Lesson 1, *tombé* for Unit 12 Lesson 3, *devenu* for *devenir*, and *entré*, *monté*, *descendu*, *mort* and *retourné* for lessons not yet planned.
- *sortir* and *rentrer* get their own lessons, Lessons 9 and 10, each with its participle. Reading 9 uses both, and *rentrer* gets the forms Reading 8's table left out (it teaches *rentre*). *sortie* and *rentrée* are also nouns, *la sortie* (the exit, an outing) and *la rentrée*.
- Reflexive Verbs in Past Tense comes in from Unit 8 as Lessons 11 and 12, after the past with *être* and before its guide, as the Ledger says. Nine participles with all their -e and -s forms make over 30 spellings, so the two lessons teach 19, chosen for the morning and the day out the unit tells. *appelé* goes: French gives a past name in the imperfect, *il s'appelait*, which Lesson 15 teaches. *Je me suis lavé les mains* keeps *lavé* with no -e, because *les mains* follows; a concept card in Lesson 11 shows it. Unit 8's practice and exam items on the reflexive past move here.
- The guide on the past with *être* stays, after Lesson 12. By then the learner has met the pattern in six lessons. It gathers the movement verbs and the reflexive verbs into one rule, shows that a group of men and women takes the masculine (*Pierre et Marie sont partis*), and names the other verbs that take *être* for recognition. It is the unit's one guide.
- Imparfait Formation splits in two, Lessons 14 and 15. Unit 5 teaches the endings through *j'étais* and *j'avais*, so the rule is the stem of the *nous* form plus endings the learner owns. *j'allais* is placed in Lesson 14; the Ledger held it for Lesson 10, the written position. *étions*, *il y avait*, *tous les jours* and *chaque* are taught in Units 3, 5 and 7. *jouais* waits for *jouer*, and *vouliez* for the first lesson that needs it. Reading 9 uses *faisait*, *voulais*, *voulait*, *aimait*, *mangions*, *savais* and *je me levais*; each is taught in one of the two lessons.
- Passé Composé vs Imparfait becomes Lesson 16, Scene and event. Unit 5's Which past? guide teaches the rule, so the lesson adds the words that break into a scene: *soudain*, *tout à coup* and *le lendemain*, which comes from the plan's additions for Unit 9. *quand*, *toujours*, *hier*, *d'habitude* and *tous les jours* are known, and *pendant que*, *à ce moment-là* and *ce jour-là* are built from known spellings. *mangeais* moves to Lesson 15.
- The plan's other additions for Unit 9's modules (60 words, such as *vaincre*, *envahir*, *meurtre* and *médicament*) are not taken. Each lesson's fillers are chosen for the slots it teaches.
- Reading 9's word list (185 cards) drops every word Units 1 to 9 now teach. Seven stay in its table. *commencé*, *restés* and *dormir* are glossed forms of verbs that get their lessons later. *entrée* and *vus* are glossed participles; *vus* agrees with *nous* before *avoir*, a rule no lesson needs yet. *ce que nous voulons faire* is glossed whole, since the plan teaches *ce que* in Unit 13.
- Culture notes: the banks of the Seine in Paris have been on UNESCO's World Heritage list since 1991, and the *bouquinistes* sell old books from green boxes along them (Lesson 3). Baron Haussmann rebuilt much of Paris between 1853 and 1870, and his stone apartment buildings still line its streets (Lesson 4). In *Amélie* (2001), Amélie works at the Café des Deux Moulins in Montmartre, a real café you can visit (Lesson 5). *La rentrée*, in early September, is when France goes back to school and work after the summer holidays (Lesson 10). Le Procope opened in 1686 and calls itself the oldest café in Paris (Reading 9).
- Exercises to rewrite when the unit is written:
  - *Je ne viens pas parce que je suis malade* opens the unit on a sick day; use *Je suis content parce que c'est samedi !*.
  - *On va partir puisque tu es là* does not make sense; use *Puisque tu es là, on y va !*. *Puisque tu es là, on commence* and *Au café, Marie a commencé à parler* (practice) use *commencer*, which has no lesson yet; use *on y va*.
  - *Il ne travaille pas car il est riche*, *À cause de la musique, je ne peux pas travailler*, *Elle a dû travailler hier* and *Pendant que je travaillais* (practice) use *travailler*, which Unit 11 teaches; use *Elle a dû partir tôt* or *À cause de la pluie, on mange à la maison*.
  - *Grâce à mon aide, tu as fini à temps* praises the speaker and uses *fini*, which no lesson teaches; use *Grâce à toi, j'ai trouvé mes clés !*. *Tu as fini ton travail ?* (practice) uses *fini* too.
  - *Comme j'ai le temps, je vais t'aider* uses *aider*, which no lesson teaches; use *Comme j'ai le temps, je viens avec toi.*
  - *Parmi les étudiants, il-y-a des français* writes *il y a* with hyphens and *Français* without its capital; use *Parmi les étudiants, il y a des Français.*
  - *Le parking est au-dessous* and *La cuisine est au-dessous* are not what people say; use *en dessous de* with a noun (*Le chat est en dessous du lit*). *Le chat est derrière le sofa* uses *sofa*, which no lesson teaches; use *le lit*.
  - *On marche le long de la rivière*, *le long de la route* and *une fontaine au milieu de la place* use *marcher*, *rivière*, *route* and *fontaine*, which no lesson teaches; use *Il y a des arbres le long du lac* and *Il y a un arbre au milieu de la place.* *Mets-toi à côté de moi* reads as an order; use *Viens à côté de moi !*.
  - *Tu as été content ?* is not how people ask; French uses the imperfect for a state, *Tu étais content ?*, which Unit 5 teaches. *On a été à Paris* and *J'ai été au cinéma* use *été* for "went", which is casual; teach *On est allés à Paris* in Lesson 7. *Je n'ai pas eu raison* is odd; use *Tu as eu raison !*.
  - *Vous avez mis mon manteau ?* is glossed "Did you put my coat somewhere?"; use *Où est-ce que tu as mis mon manteau ?*.
  - The *être* lessons ask for *arrivé*, *resté*, *entré*, *monté*, *descendue*, *tombé*, *tombées* and *devenu*, whose verbs have no lesson in Unit 9, and *Elles sont tombées hier* is not pleasant. Use *aller*, *partir*, *venir*, *revenir*, *sortir* and *rentrer*. *On est sorti ensemble* reads best as *On est sortis ensemble.*
  - *Tu étais où ?* is glossed "Where did you use to live?"; it means "Where were you?". *Je ___ au café quand tu m'as appelé* uses *appelé* ("called"), which no lesson teaches; use *J'allais au café quand je t'ai vu.*
  - The imperfect and practice items ask for *jouais*, *étudiait*, *travaillait*, *habitaient*, *allions* and *vouliez*, which no lesson teaches. Each exercise uses the forms Lessons 14 and 15 teach.
  - *Ce jour-là, j'ai été malade* (glossed as *je suis tombé malade*) is a sad scene, and *Quand je suis arrivé* and *quand tu as appelé* use verbs not taught; use *Ce jour-là, il faisait beau* and *quand Marie est venue*.
  - *Je marchais tranquillement quand soudain j'ai vu Marie* uses *marcher* and *tranquillement*; use *J'étais au parc quand soudain j'ai vu Marie.* *J'ai fait mes devoirs, ensuite j'ai écouté de la musique* uses *écouté*; use *ensuite j'ai vu un film*.
  - Practice: *La banque est ___ de l'école* marks *devant*, but French says *devant l'école*, with no *de*. *Il est fatigué ___ du travail* marks *à cause de*, which gives *à cause de du*; the blank is *à cause*. *mais hier j'ai marché* uses *marcher*; use *mais hier je suis venu à pied*.
  - The reflexive-past items from Unit 8 ask the learner to translate a bare English sentence. After Unit 1, prompts are situations, transformations and gap-fills.
  - The exam has 40 items, 18 of them bare words or phrases to translate (*in front of*, *I spoke*, *we used to go*). A unit exam holds at most 35 items, with situations, transformations and gap-fills. It also tests *nous avons écouté*, *ils ont travaillé*, *vous finissiez*, *marchait*, *nous sommes arrivés*, *tu es restée* and *au-dessous de*, which the unit does not teach.
- Lines in Reading 9 that read oddly; the story is approved, so they are flagged and not changed:
  - *Je suis allé près du lac quand soudain j'ai vu mon ami Pierre* sets an event against an event. The scene reads better in the imperfect: *J'étais près du lac quand soudain j'ai vu mon ami Pierre.*
  - The Café de Flore is on the boulevard Saint-Germain, not across from the Jardin du Luxembourg; it is a short walk away. *près du jardin* would be true.
  - *À cause du temps, Marie a dû partir* can mean the weather or the hour; *Comme il était tard, Marie a dû partir* says the hour.
  - *Pierre et moi sommes restés un peu plus* reads better as *Pierre et moi, nous sommes restés encore un peu.*
  - *Je suis content que tu sois là* uses *que* with the subjunctive, which Unit 10 teaches; *sois* is known from Unit 8's commands, so the line is glossed. *qui est en face du jardin* and *qui est derrière le cinéma* use *qui* after a noun, which Unit 13 teaches; every spelling in them is known. *si beau* uses *si* for "so"; the gloss says so.

Why:

- Lesson 1 (Because and thanks to): the unit tells a day out, and the reasons come first, with the weather and the mood that decide it (*Il fait beau : on mange dehors ! À cause de la pluie, on mange à la maison. Grâce à toi, j'ai trouvé mes clés !*).
- Lesson 2 (Above, below, among): Unit 2's prepositions gain the ones a room and a park need, and *assis* puts a person in the scene (*Le tableau est au-dessus du lit. Tes clés sont sur l'étagère, sous la lampe. Il est assis sur un banc, sous un arbre. Parmi mes amis, il y a un peintre.*).
- Lesson 3 (Next to, across from): these are the words for finding a place in a town, and Reading 9 uses *en face de* and *à côté de* (*La boulangerie est au coin de la rue. Le café est en face de la gare, à côté du cinéma. On mange au bord du lac ?*).
- Lesson 4 (*habiter*): where you live is said with Lessons 2 and 3's place words (*J'habite à côté de la gare. Tu habites loin ? Ma sœur habite à l'étranger. Nous habitons ici depuis deux ans.*).
- Lesson 5 (six more pasts with *avoir*): these are the participles of the first verbs the course taught, so every frame the learner owns can now look back (*J'ai vu un film excellent ! J'ai eu une belle surprise. On a dû partir tôt, mais on a pu voir la tour Eiffel. J'ai été très contente de te voir !*).
- Lesson 6 (*décider*): *décider de* takes any verb, in the present or the past, and the fillers are what friends decide together (*On a décidé d'aller au cinéma. Tu décides ! On fait une balade au bord du lac ? C'est un bon choix.*).
- Lesson 7 (Went and left): going somewhere is the first thing a weekend story tells, and the endings work like the adjectives the learner owns (*Samedi, je suis allée au marché. Vous êtes allés où ? Le train est déjà parti ! Elles sont parties en vacances.*).
- Lesson 8 (Came and came back): *revenu* is *venu* with *re-* in front, the way Unit 3 builds *revenir* on *venir* (*Tu es venu en train ? Marie est venue à notre table. Ils sont revenus de vacances. Elle est revenue de l'étranger.*).
- Lesson 9 (*sortir*): *sortir* has the forms of *partir* (Unit 3), and going out is what a weekend story is made of (*Tu sors ce soir ? Samedi, je suis sortie avec des amis. Où est la sortie ?*).
- Lesson 10 (*rentrer*): the day ends with going home, and the lesson finishes the verb Reading 8 began (*Vous rentrez à quelle heure ? Hier, je suis rentré tard. C'est bientôt la rentrée !*).
- Lesson 11 (This morning): Unit 8's morning verbs now tell a morning that is over (*Ce matin, je me suis réveillée à sept heures. Tu t'es levé tôt ! Il s'est habillé vite.*). Reading 9 opens on *je me suis réveillé*.
- Lesson 12 (We had fun): the plural forms tell what a group did, and *s'amuser* closes a good day (*On s'est bien amusés ! Les enfants se sont amusés au jardin. Je me suis dépêchée. Tu t'es souvenu de son anniversaire ?*).
- Lesson 13 (guide): after *aller*, *venir*, *partir*, *revenir*, *sortir*, *rentrer* and the reflexive verbs, one page shows which verbs take *être* and how their endings agree.
- Lesson 14 (What it was like): the imperfect paints the scene a story happens in, and the forms are the verbs the learner uses most (*Quand j'étais petite, j'allais à la plage tous les samedis. Il faisait beau. Je voulais être peintre. Mon père aimait la musique.*).
- Lesson 15 (What we used to do): the same rule gives habits and the names of the past (*Le samedi, je me levais tard. Mon chien s'appelait Max. Nous mangions au jardin. J'habitais à Lyon et je connaissais tout le monde.*).
- Lesson 16 (Scene and event): with both pasts owned, *soudain* breaks the scene with an event, the way Reading 9 is told (*Nous mangions des sandwichs quand, soudain, Marie est venue à notre table. Le lendemain, je suis rentré à Paris. C'était une journée parfaite.*).
- Lesson 17 (Reading 9): every word in the story is now taught by the end of the unit, apart from seven table words and six names.

## Unit 10 (withdrawn proposal, 2026-11-28)

| Lesson | Module | New words, every form counted | Count |
|---|---|---|---|
| 1 | If I were rich: *si* + the imperfect | riche, serais, serait, seraient, aurais, aurait, auraient, aimerais (*j'aimerais*), aimerait | 9 |
| 2 | *arriver* | arriver, arrive, arrives, arrivons, arrivez, arrivent, arrivé, arrivée, arrivés, invités, généralement | 11 |
| 3 | *commencer* | commencer, commence, commences, commençons, commencez, commencent, aventure, carrière, match | 9 |
| 4 | *finir* | finis, finit, finissons, finissez, finissent, fini (*c'est fini*), complètement, rapidement | 8 |
| 5 | *perdre* | perdre, perds, perd, perdons, perdez, perdent, perdu, perdue (*je suis perdue*), espoir | 9 |
| 6 | Had already, and if I had known | su (*si j'avais su*), pensais, pensait, croyais, croyait, veille (*la veille*) | 6 |
| 7 | *essayer* | essayer, essaie, essaies, essayons, essayez, essaient, essayé, effort | 8 |
| 8 | It has to happen: *il faut que* with *être* and *avoir* | faut (*il faut*, *il faut que*), soit, soient, aies, ait, patient, patiente, informations, sérieusement | 9 |
| 9 | *il faut que* with *aller* and *faire* | aille, ailles, aillent, allions, fasse, fasses, fassent, ménage (*faire le ménage*), lessive | 9 |
| 10 | *devenir* | devenir, deviens, devient, devenons, devenez, deviennent, devenu, devenue, avocat, avocate, journaliste | 11 |
| 11 | *réussir* | réussir, réussis, réussit, réussissons, réussissez, réussissent, réussi, concours, facilement | 9 |
| 12 | I want you to: *je veux que* | vienne, viennes, réussisse, réussisses, réussissions, rêve, rêves, différent, différente, simplement | 10 |
| 13 | Before you go: *avant que* | parte, partes, partions, parlions, cathédrale, pont, lumières | 7 |
| 14 | Glad you're here: a feeling + *que* | puisse, puisses, puissent, reconnaissant, reconnaissante, surpris, triste, dommage (*c'est dommage que*), regrette (*je regrette que*, taught whole) | 9 |
| 15 | Not so sure: *je ne pense pas que*, *il est possible que* | sache, saches, sachent, doute (*je doute que*, taught whole), certain, certaine, importants, exactement | 8 |
| 16 | *aider* | aider, aides, aidons, aidez, aidé, conseils | 6 |
| 17 | So that: *pour que* | comprenne, comprennes, exemple, plan (a map) | 4 |
| 18 | Although: *bien que* | excellente, artistes, célèbres | 3 |
| 19 | Guide: Which *que* | Some phrases change the verb after *que* and others keep it: *je pense qu'il vient*, *je ne pense pas qu'il vienne*. | guide |
| 20 | *continuer* | continuer, continue, continues, continuons, continuez, continuent, continué, études, route (*bonne route*) | 9 |
| 21 | While doing: *en* + -ant | mangeant, parlant, rentrant, sortant, partant, faisant, prenant, apprenant, cherchant | 9 |
| 22 | Having it done: *faire* + a verb | réparer, construire, nettoyer (each taught whole after *faire*), ordinateur | 4 |
| 23 | Reading 10: Mes Rêves et Mes Espoirs | same story; table (10 words): rester, regardais, marcher, rêver, change, sauras, saura, vécu, renoncerais, retrouvé; Notre-Dame, Montmartre, le Louvre, la Seine, la Tour Eiffel, Nice, Bordeaux, Sophie and Marc are glossed as names; eight more untaught words do not fit (see below) | |
| 24 | Unit 10 Practice | none | |
| 25 | Unit 10 Exam | none | |

Lesson 1 opens on known words: *Si j'avais le temps, j'irais à la plage.* adds no spelling, since Unit 5 teaches *j'avais* and *j'irais*. Lesson 6 opens on *J'avais déjà mangé*: the pluperfect is *avais* from Unit 5 and a participle the learner owns. Lesson 8 opens on *Il faut que tu manges !*: after *que*, an -er verb keeps the forms the learner owns for *je*, *tu*, *il* and *ils*. Lesson 12 opens on *Je veux que tu manges*, and Lesson 14 on *Je suis content que tu sois là*, with *sois* from Unit 8. Lesson 21 opens on *étudiant*, spelled like the noun from Unit 7: the -ant form is the *nous* stem plus -ant (*étudions*, *étudiant*).

Changes from the written unit:

- The unit opens on *si* + the imperfect (Lesson 1). Unit 5 teaches *j'étais*, *j'avais* and the conditional of *pouvoir*, *vouloir*, *devoir*, *faire* and *aller*, and Unit 7 teaches *si*. Lesson 1 adds the conditional of *être* and *avoir*, which Reading 10 uses (*tu serais*, *j'aurais continué*), and *j'aimerais*, the first -er verb in the conditional. The cards *on marcherait* and *nous marcherions* go: *marcher* has its lesson in Unit 12 Lesson 2. *je voyagerais le monde* goes: it is not French, and *voyager* has no lesson.
- The two forms lessons are removed as lessons. Each subjunctive frame now teaches the forms of one or two verbs, so the forms arrive inside the sentence that uses them: *être* and *avoir* with *il faut que* (Lesson 8), *aller* and *faire* (Lesson 9), *venir* and *réussir* with *je veux que* (Lesson 12), *partir* with *avant que* (Lesson 13), *pouvoir* with a feeling (Lesson 14), *savoir* with a doubt (Lesson 15) and *comprendre* with *pour que* (Lesson 17). Unit 8 teaches *sois*, *soyons*, *soyez*, *aie*, *ayons* and *ayez*, and *viennent*, *partent* and *comprennent* are spelled as in the present, so none of them counts again. The *vous* forms and *aient*, *venions*, *puissions*, *sachions* and *fassions* wait for the first lesson that needs each.
- For -er verbs, the forms after *que* are the present forms for *je*, *tu*, *il* and *ils* (*il faut que tu essaies*) and the imperfect form for *nous* (*avant que nous parlions*). Concept cards in Lessons 8, 9 and 13 show it, so every -er verb the learner owns works in every frame with no new spelling.
- Nine verbs get their own lessons: *arriver*, *commencer*, *finir*, *perdre*, *essayer*, *devenir*, *réussir*, *aider* and *continuer*. Reading 10 uses each of them, and the plan of Units 13 to 30 counts eight of them as known: *finir* is the model in its Unit 14 lesson on -ir verbs, *perdre* is an example in its lesson on -re verbs, *essayer* takes *de* in Unit 14, and Unit 17 gives *commencer*, *continuer*, *réussir*, *aider* and *arriver* a new job with *à*. *devenir* has no lesson in Units 1 to 30, and Reading 12 uses it too. *arriver* moves up from Unit 11 Lesson 7, because the pluperfect and Reading 10 need it first (*Quand Marc est arrivé, j'avais déjà fini*). Reading 6's table teaches *finir*, and Reading 9's table *commencé*; their lessons count them as known. Each verb comes just before the frame that first uses it.
- Had Already Phrases and Past Regret Phrases become one lesson, Lesson 6, with *avoir* only. *si j'avais su* is the commonest use of the pluperfect in speech, and *su* is placed there, as the Ledger holds. *j'étais déjà parti* and *elle était déjà partie* go to the plan's Unit 15 lesson on the pluperfect with *être*, which teaches them. *je serais venue* and *j'aurais aimé* are shown as whole phrases built from known spellings; the plan's Unit 15 teaches the past conditional. *pensais* and *croyais* join, since Reading 10 uses *je pensais* and people set the pluperfect against them (*Je croyais que tu avais déjà mangé !*).
- Necessity Phrases becomes Lessons 8 and 9. Unit 8 teaches *sage* and *attention*, so their cards become examples.
- Wish Phrases becomes Lesson 12. The card *je veux qu'il parte*, glossed as wanting someone annoying to go, is replaced by pleasant wishes.
- Emotion Phrases becomes Lesson 14 and comes after *avant que*, so *je suis triste que tu partes* uses forms the learner owns. Units 6 and 8 teach *désolé* and *peur*. The card *je suis désolé que tu sois malade* goes, and *malade* waits for a lesson that needs it.
- Opinion Phrases and Possibility Phrases become one lesson, Lesson 15: both say how sure the speaker is. *peut-être que*, *il se peut que* and *je ne crois pas que* are built from known spellings. The card on *il se peut que* calls it formal; it is everyday French, and the note changes.
- Common Adverbs is removed. Units 4 and 7 teach *vraiment*, *lentement* and *probablement*. The other adverbs become fillers where a frame uses them: *généralement* in Lesson 2, *complètement* and *rapidement* in Lesson 4, *sérieusement* in Lesson 8, *facilement* in Lesson 11, *simplement* in Lesson 12 and *exactement* in Lesson 15. The plan's Unit 17 guide on -ment gathers the rule and counts *rapidement*, *simplement* and *généralement* as met.
- Before, So That and Although Phrases become Lessons 13, 17 and 18. Lessons 17 and 18 teach few new spellings; their weight is a frame that wraps every sentence the learner can say.
- Which *que* stays as the unit's one guide, Lesson 19, after eight lessons with *que* and the subjunctive.
- While Doing Phrases becomes Lesson 21, with verbs the learner owns. *en travaillant*, *en écoutant* and *en marchant* go: *travailler* and *écouter* have their lessons in Unit 11, and *marcher* in Unit 12. *en pratiquant* goes; *pratiquer* has no lesson.
- Service Phrases becomes Lesson 22, *faire* + a verb, for work someone does for you. *réparer*, *construire* and *nettoyer* are taught whole after *faire*. The plan of Units 13 to 30 counts *faire* + a verb as known (Units 19 and 28) and uses *construire* in its passive lesson. *je me fais couper les cheveux*, *je me fais maquiller* and *je me fais examiner* go to the plan's Unit 16 body lesson, which teaches *se faire* + a verb (*Papa s'est fait couper les cheveux*).
- Words come in from the plan's additions for Units 1 to 12 because Unit 10 uses them first: *invités* (Unit 11 Lesson 1), *aventure* and *journaliste* (Unit 1 Plurals), *carrière* (Unit 9 Lesson 2), *patient* (Unit 12 Lesson 9), *avocat* and *ordinateur* (Unit 12 Lesson 7), *dommage* (Unit 12 Lesson 6), *plan* (Unit 12 Lesson 4), *exemple* (Unit 9 Lesson 1), *exactement* (Unit 4), and *ménage*, *lessive* and *concours* (Unit 10's own modules). Each addition must drop its word.
- Reading 10's word list (114 cards) drops every word Units 1 to 10 now teach. Ten words stay in its table: *rester*, *regardais*, *marcher*, *rêver*, *change*, *sauras*, *saura*, *vécu*, *renoncerais* and *retrouvé*. Eight more words in the story are untaught and do not fit: *achèterais*, *voyagerais*, *adorent*, *marchent*, *brillaient*, *sens* (*je me sens mieux*), *existe* and *soutiennent*. Each sits in one line, and each line has a fix built from taught words (see the flagged lines below). Until Jake decides, they are glossed.
- Culture notes: at a dinner at someone's home, French guests often arrive about a quarter of an hour late, the *quart d'heure de politesse*, so the host has time to finish (Lesson 2). Many French *grandes écoles* choose their students by a competitive exam, the *concours* (Lesson 11). Building on Notre-Dame de Paris began in 1163; after the fire of April 2019, the cathedral reopened in December 2024. The Pont Neuf, the "new bridge", is the oldest standing bridge in Paris, finished in 1607 (Lesson 13). In Montmartre, Picasso had his studio at the Bateau-Lavoir, and Renoir painted the *Bal du moulin de la Galette* there in 1876. The Louvre was a royal palace before it opened as a museum in 1793 (Reading 10).
- Exercises to rewrite when the unit is written:
  - *je voyagerais le monde* (hypothetical card) and *si j'étais riche, je voyagerais* (exam): *voyager le monde* is not French, and *voyager* has no lesson. Use *Si j'étais riche, j'irais partout dans le monde.*
  - *si on avait le temps, on marcherait* (card and exam) and *Si j'avais plus de temps, je ___ plus* (practice, answer *voyagerais*) use verbs with no lesson yet; use *Si on avait le temps, on irait à la plage* and *Si j'avais plus de temps, j'irais plus souvent au musée.* *___ j'étais riche, j'achèterais une maison* (practice) becomes *j'aurais une maison*.
  - *sérieusement fatigué* (adverbs) is not idiomatic; use *Il faut qu'on parle sérieusement.*
  - The exam marks *je me fais réparer ma voiture* as right. It is wrong; French says *je fais réparer ma voiture*, as the lesson's own card does.
  - *si elle m'avait dit, j'aurais compris* (exam) needs an object, *si elle me l'avait dit*. With *si j'avais eu le temps, j'aurais aidé*, it asks the learner to build the past conditional, which the plan teaches in Unit 15. Keep *si j'avais su* and the phrases Lesson 6 teaches.
  - *j'explique pour que tu comprennes* (exam) and *Je t'explique ___ tu comprennes* (practice) use *expliquer*, which the plan teaches in Unit 15; use *Je parle lentement pour que tu comprennes.*
  - *Je ne veux pas que tu tombes !* (wish card) uses *tomber*, from Unit 12; use *Je ne veux pas que tu partes !*.
  - *je suis désolé que tu sois malade* (card and exam) and *bien qu'elle soit malade* are sad scenes; use *Je suis contente que tu sois là* and *Bien qu'il fasse froid, on sort.*
  - *Bien que je sois fatigué, je travaille* (card and guide) and *Bien que je sois fatigué, je t'aide pour que tu partes avant qu'il soit trop tard* use *travailler*, from Unit 11, and the second strings three frames together. Use *Bien que je sois fatiguée, je viens avec toi.*
  - *Je pense que c'est bon de partir tôt* (card and practice) reads oddly; French says *c'est bien de partir tôt* or *c'est une bonne idée de partir tôt*.
  - *J'étais malade, alors hier j'ai décidé de rester à la maison* (past regret lesson) opens on illness and uses *rester* before Reading 10; use *Il faisait beau, alors j'ai décidé de sortir.*
  - *Je travaille en écoutant de la musique*, *Je mange lentement en regardant un film* and *J'apprends le français en pratiquant* (while-doing cards) use verbs with no lesson yet; use *On parle en mangeant* and *J'apprends en faisant.* *Avant que tu partes, parlons en mangeant* reads oddly; use *Avant que tu partes, on prend un café ?*. *Je fais venir Marie pour que tu sois content* uses *faire* + a verb before Lesson 22, and becomes an example there.
  - *si tu étais ici* reads better as *si tu étais là*.
  - The exam's Reading 10 item *Si tu ne fais rien, tu ne ___ jamais* accepts *sais*, which changes the meaning; remove it.
  - The forms lessons ask the learner to translate bare forms (*tu sois*, *il aille*), and most lesson items are bare phrases to translate. After Unit 1, prompts are situations, transformations and gap-fills.
  - The exam has 39 items, 29 of them bare sentences to translate. A unit exam holds at most 35 items. The practice set and the exam list *qui*, *que*, *où*, *dont* and *ce que* after a noun as tested; Unit 10 teaches none of them, and the plan teaches them in Unit 13.
- Lines in Reading 10 that read oddly; the story is approved, so they are flagged and not changed:
  - *Tu serais une excellente professeur* mixes genders: *une excellente professeure* or *un excellent professeur*.
  - *Je suis contente qu'il soit là !* sits in a story told in the past; *J'étais contente qu'il soit là !* keeps the tense.
  - *Toi aussi, tu dois continuer avec tes peintures* reads better as *tu dois continuer la peinture*.
  - The eight words over the table each have a fix built from taught words: *j'achèterais une petite maison* can be *j'aurais une petite maison*; *je voyagerais aussi à Nice* can be *j'irais aussi à Nice*; *que mes étudiants adorent la langue* can use *aiment*; the caption *Sophie et Marc marchent vers la Seine* can use *vont*; *Les lumières de la Tour Eiffel brillaient au loin* can be *Au loin, les lumières de la Tour Eiffel étaient belles*; *je me sens mieux* can be *je vais mieux*; *je suis heureuse que cette ville existe* can be *je suis heureuse d'habiter dans cette ville*; and *que mes amis me soutiennent* can be *que mes amis soient là pour moi*.

Why:

- Lesson 1 (If I were rich): the unit is about dreams, and a daydream needs *si* and the conditional. The learner owns both halves from Unit 5, so Lesson 1 adds *être* and *avoir* (*Si j'étais riche, j'aurais une maison à la mer. Si j'étais toi, je serais content ! J'aimerais habiter à Paris.*).
- Lesson 2 (*arriver*): arriving is the event a story sets against what had already happened, and the time words come back (*J'arrive ! Les invités arrivent à huit heures. Généralement, j'arrive à l'heure. Elle est arrivée hier.*).
- Lesson 3 (*commencer*): *commencer à* takes every verb the learner owns, as *décider de* does in Unit 9 (*Le film commence à neuf heures. J'ai commencé à apprendre le français en septembre. Une nouvelle aventure commence !*).
- Lesson 4 (*finir*): the first -ir verb gives the pattern that *réussir* follows in Lesson 11 (*Je finis à six heures. Tu as fini ? C'est complètement fini !*).
- Lesson 5 (*perdre*): Reading 10 turns on lost hope, and the fillers keep it light (*Ne perds pas espoir ! On ne perd pas de temps. Je suis perdue : où est la gare ?*).
- Lesson 6 (Had already): with *arrivé*, *commencé*, *fini* and *perdu* just taught, the pluperfect puts one past before another, and *si j'avais su* says what someone would have done (*Quand Marc est arrivé, j'avais déjà fini. Je pensais que tu avais déjà mangé ! Si j'avais su, je serais venue plus tôt.*).
- Lesson 7 (*essayer*): trying is what Reading 10 is about, and *y arriver* reuses Lesson 2 (*Essaie ce fromage ! On essaie encore une fois ? Fais un effort, tu vas y arriver !*).
- Lesson 8 (*il faut que* with *être* and *avoir*): *il faut que* wraps any sentence the learner can say, and an -er verb needs no new form in it (*Il faut que tu essaies ! Il faut qu'on parle sérieusement. Il faut que tu sois patient.*).
- Lesson 9 (with *aller* and *faire*): going and doing are what people most often say has to happen (*Il faut que tu ailles voir le Louvre ! Il faut que je fasse le ménage. Il faut qu'on fasse une fête !*).
- Lesson 10 (*devenir*): *devenir* has the forms of *venir* with *de-* in front, and it names what someone wants to be (*Qu'est-ce que tu veux devenir ? Je veux devenir avocate. Il est devenu célèbre.*).
- Lesson 11 (*réussir*): it follows the pattern of *finir*, and the fillers are what people pass (*Tu as réussi ton examen ! J'ai réussi le concours ! Tu vas réussir facilement.*).
- Lesson 12 (*je veux que*): a wish for someone else is the next step after *je veux* + a verb, and Lessons 10 and 11 fill it (*Je veux que tu viennes à ma fête ! J'aimerais que tu réussisses. Je veux simplement que ma vie soit différente.*).
- Lesson 13 (*avant que*): an evening in Paris gives the frame its places (*Avant que tu partes, on va voir la cathédrale. Il faut rentrer avant qu'il fasse nuit. Avant que nous partions, on prend une photo sur le pont ?*).
- Lesson 14 (a feeling + *que*): the learner owns *content*, *heureux*, *ravi* and *désolé*, and each now takes a whole sentence (*Je suis ravie que tu puisses venir ! Je suis triste que tu partes. C'est dommage que tu ne puisses pas venir.*).
- Lesson 15 (Not so sure): doubt and possibility set *je pense que* from Unit 7 against its opposite (*Je ne pense pas qu'il sache. Je ne suis pas certaine que ce soit possible. Il faut que tu saches une chose : tes rêves sont importants.*).
- Lesson 16 (*aider*): the friends in Reading 10 help each other, and *aider à* takes any verb (*Tu peux m'aider ? Merci pour tes conseils ! On s'aide toujours.*).
- Lesson 17 (*pour que*): help leads to a purpose (*Je parle lentement pour que tu comprennes. Je t'aide pour que tu puisses partir tôt.*).
- Lesson 18 (*bien que*): the frame sets a good plan against a small obstacle (*Bien qu'il fasse froid, on mange dehors ! Bien que ce soit difficile, c'est une excellente idée.*).
- Lesson 19 (guide): after eight lessons, one page sorts the phrases that change the verb after *que* from those that keep it (*je pense qu'il vient*, *je ne pense pas qu'il vienne*).
- Lesson 20 (*continuer*): Reading 10 ends on the advice to keep going, and Unit 11's directions lesson can use the verb (*Continue, c'est très bien ! Je veux continuer mes études. Bonne route !*).
- Lesson 21 (*en* + -ant): one rule gives a new form of every verb the learner owns, and Reading 10 uses it (*On parle en mangeant. En rentrant, j'ai vu Marc. J'apprends en faisant.*).
- Lesson 22 (*faire* + a verb): *faire* takes a verb for work done for you, and known verbs give its everyday uses (*Je fais réparer mon ordinateur. Ils font construire une maison à la campagne. Ça me fait penser à toi.*).
- Lesson 23 (Reading 10): every word in the story is now taught by the end of the unit, apart from ten table words, nine names and the eight words over the table, each in a line with a fix.

## Ledger: words and modules moved

Each later unit must apply these: drop a moved word from its old place, and place each item marked "to place".

| Item | From | To |
|---|---|---|
| chose | Unit 1 Basic Nouns | Unit 2 Lesson 4 (*vouloir*) |
| chatte, chienne | Unit 1 Basic Nouns | dropped (vulgar slang) |
| numbers 1 to 10 | Unit 2 Numbers | Unit 1 Lesson 4 |
| numbers 21 to 100 (vingt et un … cent) | Unit 2 Numbers | Unit 4 Lesson 2 (Numbers and prices), where prices first come up |
| porte | Unit 2 Prepositions | Unit 2 Lesson 3 |
| ville | Reading 2 table | Unit 2 Lesson 7 (*voir*) |
| là-bas | Unit 4 (location adverbs) | Unit 2 Lesson 7 (*voir*) |
| ensemble | Unit 4 (*parler*) | Unit 2 Lesson 11 |
| clé, eau | new | Unit 2 Lesson 5 |
| Silent -ent guide | Unit 2 | Unit 3 Lesson 3, after *venir* |
| demain | Unit 4 (time adverbs) | Unit 3 Lesson 6 (*partir*) |
| aujourd'hui | Reading 3, Unit 4 (time adverbs) | Unit 3 Lesson 6 |
| ce soir | Reading 4 | Unit 3 Lesson 6 |
| bientôt | Unit 13 reading | Unit 3 Lesson 6 |
| tard | not taught | Unit 3 Lesson 6 |
| moment, tout, heure, suite, après, avant, en, vacances, m' (je m'en vais), suffit | Units 6 to 11 or not taught | Unit 3 Lesson 7 |
| travail | Unit 4 (everyday nouns) | Unit 3 Lesson 1 (Contractions) |
| toilettes | Unit 4 (survival phrases) | Unit 3 Lesson 1 |
| école | Unit 7 (knowledge nouns) | Unit 3 Lesson 1 |
| gare | Unit 9 (more spatial relations) | Unit 3 Lesson 1 |
| marché, boulangerie | Unit 13 (*où* after a place) | Unit 3 Lesson 1 |
| bureau, magasin | not taught | Unit 3 Lesson 1 |
| pays, fête | not taught | Unit 3 Lesson 2 (*venir*) |
| plaisir (avec plaisir) | Reading 11 | Unit 3 Lesson 2 |
| loin | Unit 9 (more spatial relations), Unit 11 (directions) | Unit 3 Lesson 2 |
| y (on y va, allons-y) | Unit 7 (people in general; knowledge nouns) | Unit 3 Lesson 4 (*aller*) |
| à gauche, à droite, à pied | Unit 11 (directions) | Unit 3 Lesson 4 |
| près (près de) | Unit 9 (more spatial relations), Unit 11 (directions) | Unit 3 Lesson 4 |
| revenir and its forms | Unit 3 *venir* | Unit 3 Lesson 8, its own lesson |
| semaine | Reading 6 | Unit 3 Lesson 8 |
| prochain, prochaine | Unit 13 reading | Unit 3 Lesson 8 |
| mois | Reading 9 | Unit 3 Lesson 8 |
| retour (de retour) | not taught | Unit 3 Lesson 8 |
| tu viens me voir ? | Unit 3 *venir* card | Unit 3 Lesson 9, as an exercise |
| voici | Reading 7 | Unit 3 Lesson 9 (Object pronouns) |
| déjà, souvent, toujours, parfois | Unit 4 (time adverbs) | Unit 3 Lesson 9 |
| là | Unit 4 (location adverbs) | Unit 3 Lesson 9 |
| tous, jours (tous les jours) | Unit 7 (modifiers), Unit 9 (imparfait) | Unit 3 Lesson 9 |
| père, mère, frère, sœur, fils, fille | Unit 6 (essential vocabulary) | Unit 3 Lesson 10 |
| famille | Unit 6 (essential vocabulary) | Unit 3 Lesson 11 |
| parents | Reading 11 | Unit 3 Lesson 11 |
| grand-père | Reading 12 | Unit 3 Lesson 11 |
| mari, grand-mère | not taught | Unit 3 Lesson 11 |
| clés | Unit 11 (search and find) | Unit 3 Lesson 12 |
| place (a seat) | Unit 4 (everyday nouns), Unit 9 (spatial prepositions) | Unit 3 Lesson 12 |
| manteau | Unit 9 (irregular past participles) | Unit 3 Lesson 12 |
| valise | not taught | Unit 3 Lesson 12 |
| Putting It Together | Unit 3 | removed; its sentences become exercises in Unit 3 Lessons 9 and 12 |
| les miens, les miennes and the other plural possessive pronouns | not taught | to place: the first lesson that needs them |
| monsieur, madame | Unit 13 (*qui* and *que* after a noun) | Unit 4 Lesson 1 |
| soirée (bonne soirée) | Reading 10 | Unit 4 Lesson 1 |
| gentil, voudrions (nous voudrions) | Reading 4 table | Unit 4 Lesson 1 |
| pain, carafe (une carafe d'eau) | Unit 4 (everyday nouns) | Unit 4 Lesson 1 |
| juste | Unit 4 (time adverbs) | Unit 4 Lesson 1 |
| coûte (ça coûte combien ?) | Unit 4 (survival phrases) | Unit 4 Lesson 2 |
| euro, euros | not taught | Unit 4 Lesson 2 |
| cher | Unit 5 (comparisons) | Unit 4 Lesson 2 |
| temps (quel temps fait-il ?, de temps en temps) | Unit 4 (time adverbs; everyday nouns) | Unit 4 Lesson 3 (*faire*) |
| matin | Reading 4 table | Unit 4 Lesson 3 |
| cuisine | Reading 8 | Unit 4 Lesson 3 |
| week-end | Reading 9 | Unit 4 Lesson 3 |
| courses, sport | not taught | Unit 4 Lesson 3 |
| partir maintenant (card) | Unit 4 *devoir* | removed; both words taught in Units 2 and 3; kept as an example |
| argent, crédit (carte de crédit) | Unit 4 (everyday nouns) | Unit 4 Lesson 4 (*devoir*) |
| heures (à six heures) | Reading 4 table | Unit 4 Lesson 4 |
| tôt | Unit 8 (morning routine) | Unit 4 Lesson 4 |
| rendez-vous | Unit 11 (*donner*) | Unit 4 Lesson 4 |
| midi | not taught | Unit 4 Lesson 4 |
| Masculine or feminine from the ending (guide) | Unit 4, before the reading | Unit 4 Lesson 5 |
| français, anglais | Unit 6 (*prendre*) | Unit 4 Lesson 6 (*parler*) |
| peu (un peu) | Reading 7 | Unit 4 Lesson 6 |
| lentement | Unit 10 (common adverbs) | Unit 4 Lesson 6 |
| monde (tout le monde) | Unit 4 (everyday nouns) | Unit 4 Lesson 6 |
| rarement | Unit 4 (time adverbs) | Unit 4 Lesson 6 |
| aimer and its forms, t' (je t'aime) | Unit 5 (*aimer*) | Unit 4 Lesson 7, its own lesson |
| vie | Unit 4 (everyday nouns) | Unit 4 Lesson 7 |
| musique | Unit 11 (perception verbs) | Unit 4 Lesson 7 |
| meilleur (le meilleur) | Reading 4 table, Unit 5 (comparisons) | Unit 4 Lesson 7 |
| vraiment | Reading 7, Unit 10 (common adverbs) | Unit 4 Lesson 7 |
| alors | Reading 4 table | Unit 4 Lesson 7 |
| chercher & trouver | Unit 4, one lesson | Unit 4 Lessons 8 and 9, a lesson each |
| chercher, trouver and their forms | Unit 11 (search and find) | taught in Unit 4 Lessons 8 and 9; Unit 11 drops them |
| quelqu'un, rue | Unit 4 (everyday nouns) | Unit 4 Lesson 8 (*chercher*) |
| partout, quelque part | Unit 4 (location adverbs) | Unit 4 Lesson 8 |
| adresse | Unit 6 (*donner*) | Unit 4 Lesson 8 |
| métro | Reading 11 | Unit 4 Lesson 8 |
| personne (ne … personne) | Unit 4 (everyday nouns) | Unit 4 Lesson 9 (*trouver*) |
| nulle part | Unit 4 (location adverbs) | Unit 4 Lesson 9 |
| enfin | Unit 8 (temporal words) | Unit 4 Lesson 9 |
| facile | Unit 13 (*ce que* and *ce qui*) | Unit 4 Lesson 9 |
| difficile | Reading 10 | Unit 4 Lesson 9 |
| intéressant | not taught | Unit 4 Lesson 9 |
| -er verbs (guide) | new | Unit 4 Lesson 10, after *parler*, *aimer*, *chercher* and *trouver* |
| délicieux | Reading 9 | Reading 4 table |
| Negation, Negation Part 2 | Unit 4 | removed; no new spelling after the Unit 2 negation guide; sentences become exercises in Unit 4 Lessons 3, 4 and 6 to 9 |
| Time Adverbs | Unit 4 | removed; its words are placed in the rows above and below |
| Location Adverbs | Unit 4 | removed; *partout*, *quelque part* to Lesson 8, *nulle part* to Lesson 9 |
| Everyday Nouns | Unit 4 | removed; its nouns are placed in the rows above and below |
| je mange (card) | Unit 4 (time adverbs) | removed; *manger* is in Reading 4's table and has its own lesson in Unit 5 |
| hier, avant-hier | Unit 4 (time adverbs) | to place: Unit 5's past of *être* (*Hier, j'étais…*) |
| j'ai trouvé | Unit 4 (*chercher* & *trouver*) | to place: Unit 9, the past tense |
| travailler, vivre (vit), habiter (habite) | Unit 4 (everyday nouns) | to place: their own verb lessons (Unit 11's Daily Life Essentials teaches *travailler* and *vivre*) |
| nom | Unit 4 (everyday nouns) | to place: Unit 8 (*s'appeler*) |
| main, tête | Unit 4 (everyday nouns) | to place: the first lesson about the body |
| espèces (en espèces) | Unit 4 (everyday nouns) | to place: the first lesson that teaches *payer* |
| art, tableaux | Unit 4 (everyday nouns) | to place: the first lesson about museums or painting; *un tableau* is taught by the Unit 4 gender guide |
| aimer bien, j'aime ma mère (cards) | Unit 5 (*aimer*) | removed; examples in Unit 4 Lesson 7 |
| Everyday Food Nouns | Unit 5 | removed; its nouns are placed in the rows below |
| croissant, baguette, beurre, lait, jus, orange, sucre, œufs, fruits, pomme | Unit 5 (food nouns) | Unit 5 Lesson 1 (Some bread) |
| croissants | not taught | Unit 5 Lesson 1 |
| petit-déjeuner | Unit 16 plan (Setting the table) | Unit 5 Lesson 1 |
| il y a | not taught; first used in Unit 9 | Unit 5 Lesson 1, a pattern with no new spelling |
| viande, poulet, poisson, légumes, frites | Unit 5 (food nouns) | Unit 5 Lesson 2 (*manger*) |
| déjeuner | Unit 16 plan (Setting the table) | Unit 5 Lesson 2 |
| dîner | Unit 15 reading (plan) | Unit 5 Lesson 2 |
| vin, bière | Unit 5 (food nouns) | Unit 5 Lesson 3 (*boire*) |
| boisson | Reading 5 | Unit 5 Lesson 3 |
| bouteille, tasse | Unit 16 plan (Setting the table) | Unit 5 Lesson 3 |
| santé (*Santé !*) | not taught | Unit 5 Lesson 3 |
| hier, avant-hier | to place (row above) | Unit 5 Lesson 4 (*être* in the past) |
| dernier, dernière | Reading 9 | Unit 5 Lesson 4 |
| génial | Unit 5 (slang) | Unit 5 Lesson 4 |
| toute | Unit 5 (comparisons), Unit 7 (modifiers) | Unit 5 Lesson 4; Unit 7 Lesson 11 drops it |
| autour | Unit 9 (more spatial relations), Reading 5 | Unit 5 Lesson 4 |
| raison (avoir raison) | Unit 5 (*avoir* past), Unit 6 (essential vocabulary) | Unit 5 Lesson 5 (*avoir* in the past); Unit 6 drops *la raison* |
| soif | Unit 14 plan (*désirer*, *servir*) | Unit 5 Lesson 5 |
| envie (avoir envie de) | Unit 16 plan (Round the village) | Unit 5 Lesson 5 |
| chaud, froid | Unit 5 (slang, *c'est chaud*), Unit 12 (natural phenomena) | Unit 5 Lesson 5 |
| il y avait | Unit 9 (imparfait) | Unit 5 Lesson 5, no new spelling |
| mangé, parlé, aimé, cherché, trouvé (j'ai mangé …) | Unit 5 (*manger*), Unit 9 Lesson 4 (passé composé of -er verbs) | Unit 5 Lesson 6 (the past with *avoir*); Unit 9 Lesson 4 drops them |
| j'ai trouvé | to place: Unit 9 (row above) | Unit 5 Lesson 6 |
| bu (j'ai bu) | Unit 5 (*boire*) | Unit 5 Lesson 6 |
| repas | Unit 16 plan (Setting the table) | Unit 5 Lesson 6 |
| dessert | not taught | Unit 5 Lesson 6 |
| pizza, pâtes, riz | Unit 5 (food nouns) | Unit 5 Lesson 6 |
| Which past? (guide) | Unit 5, after *manger* | Unit 5 Lesson 7, after the past with *avoir* |
| Comparisons & Intensity | Unit 5, one lesson | Unit 5 Lessons 8 and 9 |
| plus, cher, le meilleur, tout, tous (cards) | Unit 5 (comparisons) | removed; taught in Units 2 to 4 |
| tableaux, art | to place (row above) | Unit 5 Lesson 8 (More and less), about painting |
| couleurs, peintures, étoiles | Reading 5 | Unit 5 Lesson 8 |
| peintre | Reading 11 | Unit 5 Lesson 8 |
| soleil | Reading 11, Unit 12 (natural phenomena) | Unit 5 Lesson 8 |
| lumière | Reading 12 (*lumières* in Reading 10) | Unit 5 Lesson 8 |
| gens (les gens) | Unit 7 (people in general), Reading 5 | Unit 5 Lesson 8 |
| trop | Unit 5 (comparisons, slang) | Unit 5 Lesson 8; *c'est trop bon* as a spoken note |
| meilleures | Reading 5 | Unit 5 Lesson 9 (Better and best) |
| mieux | Reading 7 | Unit 5 Lesson 9 |
| préféré | Reading 5, Unit 16 plan (*cuisiner*) | Unit 5 Lesson 9 |
| préférée, tarte, pommes | not taught | Unit 5 Lesson 9 |
| adore (j'adore) | Unit 13 (*adorer*) | Unit 5 Lesson 9, taught whole; Unit 13 counts *adore* as known |
| fromage, gâteau, glace | Unit 5 (food nouns) | Unit 5 Lesson 9 |
| pire, le/la pire | Unit 5 (comparisons) | to place: the first lesson that needs it |
| même, mal, toutes | Unit 5 (comparisons) | Unit 7 Lesson 11 (modifiers), which already teaches them |
| Slang: Comparisons & Intensity | Unit 5 | removed; *génial* to Lesson 4, *trop* to Lesson 8 |
| ouf, chelou | Unit 5 (slang) | Unit 29 verlan guide, which already has them |
| grave (c'est grave) | Unit 5 (slang) | Unit 26 slang guide, which already has it |
| fou, nul, cool, top, dingue, mortel, vachement, hyper | Unit 5 (slang) | to place: Unit 26 slang guide, for recognition only |
| c'est malade, capot, écœurant, le fun, poche, ben correct (Quebec); gnama, fort, chaud (West Africa) | Unit 5 (slang) | to place: the Reference page on French-speaking countries, for recognition only |
| Should & Could, Would Forms | Unit 5, two lessons | Unit 5 Lessons 10 to 12, three lessons |
| serveur, serveuse, terrasse (en terrasse) | not taught | Unit 5 Lesson 10 (Could and would like) |
| volontiers | Unit 16 plan (The surprise party) | Unit 5 Lesson 10 |
| tu pourrais m'aider ? (card) | Unit 5 (should and could) | removed; no lesson teaches *aider* |
| conseil | not taught | Unit 5 Lesson 11 (Should, and what would you do) |
| plutôt | Unit 19 plan (The residents' meeting) | Unit 5 Lesson 11 |
| à ta place | not taught | Unit 5 Lesson 11, taught whole, no new spelling |
| campagne | Reading 11 | Unit 5 Lesson 12 (Where would you go) |
| montagne | Unit 16 plan (Round the village) | Unit 5 Lesson 12 |
| voyage | Reading 7, Unit 15 plan (past conditional with *être*) | Unit 5 Lesson 12 |
| sud, nord | Unit 11 (directions) | Unit 5 Lesson 12; Unit 11 keeps *est* and *ouest* |
| dit, demande | Reading 5 table | stay in Reading 5's table; Unit 6's *dire* and *demander* lessons count them as known |
| sel, poivre | Unit 5 (food nouns) | to place: Unit 16 Lesson 4 (Setting the table) |
| bœuf, porc, express | Unit 5 (food nouns) | to place: Unit 6, where meals are ordered (*prendre*, *commander*) |
| tomate, pomme de terre, haricots | Unit 5 (food nouns) | to place: Unit 18 Lesson 5 (What the farm grows), which already plans *pomme de terre* |
| Progressive & Future | Unit 6, one lesson | Unit 6 Lessons 1 (going to), 5 (*être en train de*), 11 and 12 (future of *être* and *avoir*); the rest of the future goes to the Will and Would guide |
| je ne peux pas, je ne devrais pas, je ne vais pas (cards) | Unit 6 (progressive and future) | removed; every word taught; examples in Unit 6 Lesson 1 |
| j'allais | Unit 6 (progressive and future) | Unit 9 Lesson 10 (imperfect of all verbs) |
| viendrons, pourrons, mangeras, partira | Unit 6 (progressive and future) | to place: the first lesson that needs each one |
| année, fois | Unit 6 (essential vocabulary) | Unit 6 Lesson 1 (going to) |
| première, papa, maman, super | Reading 6 | Unit 6 Lesson 1 |
| après-midi | Reading 9 | Unit 6 Lesson 1 |
| premier, anniversaire | not taught | Unit 6 Lesson 1 |
| mot | Reading 7 | Unit 6 Lesson 2 (*dire*) |
| mots | Reading 6 | Unit 6 Lesson 2 |
| histoire, longue (c'est une longue histoire) | Unit 6 (*dire*; essential vocabulary) | Unit 6 Lesson 2 |
| comme (comme on dit) | Unit 6 (*dire*), Unit 9 (causal words) | Unit 6 Lesson 2; Unit 9 Lesson 1 counts *comme* as known |
| dit | Reading 5 table | stays there; Unit 6 Lesson 2 counts it as known, and *j'ai dit* needs no card |
| train | Unit 6 (progressive and future), Reading 6 | Unit 6 Lesson 3 (*prendre*) |
| bœuf | to place: Unit 6 (row above) | Unit 6 Lesson 3 |
| plat (le plat du jour) | not taught | Unit 6 Lesson 3 |
| pris (j'ai pris) | Unit 6 (*prendre*), Unit 9 Lesson 6 (irregular participles 2) | Unit 6 Lesson 3; Unit 9 Lesson 6 drops it |
| prends-le (card) | Unit 6 (*prendre*) | to place: Unit 8 Lesson 12 (commands with pronouns) |
| comprendre and its forms | Unit 6 (*prendre*), Unit 7 Lesson 4 (*comprendre*) | Unit 6 Lesson 4, its own lesson; Unit 7 Lesson 4 drops them |
| compris (j'ai compris) | Unit 9 Lesson 6 | Unit 6 Lesson 4; Unit 9 Lesson 6 drops it |
| phrase | Reading 7 | Unit 6 Lesson 4 |
| langue | Reading 10 | Unit 6 Lesson 4 (also on the Reference page of French-speaking countries) |
| leçon | Unit 7 Lesson 9 (knowledge nouns) | Unit 6 Lesson 4; Unit 7 Lesson 9 drops it |
| vite | Unit 6 (*prendre*) | Unit 6 Lesson 4 |
| accent | not taught as a word (Reference alphabet page, as a written accent) | Unit 6 Lesson 4 |
| apprendre, apprends | Unit 6 (*prendre*), Unit 7 Lesson 3 (*apprendre*) | Reading 6 table; Unit 7 Lesson 3 counts them as known |
| apprend, apprenons, appris, j'apprends le français | Unit 6 (*prendre*) | Unit 7 Lesson 3, which already teaches *apprendre*; *appris* is placed there with its verb |
| occupé | Unit 10 Lesson 15 (although phrases) | Unit 6 Lesson 5 (*être en train de*) |
| désolé | Unit 10 Lesson 5 (emotion phrases) | Unit 6 Lesson 5 |
| devoirs | Unit 9 Lesson 5 (irregular participles 1) | Unit 6 Lesson 5 |
| film | Reading 9 | Unit 6 Lesson 5 |
| occupée, désolée, pique-nique, valises (faire les valises) | not taught | Unit 6 Lesson 5 |
| commandé | Reading 9 | Unit 6 Lesson 6 (*commander*) |
| porc, express | to place: Unit 6 (row above) | Unit 6 Lesson 6 |
| steak | Unit 6 (*commander* example) | Unit 6 Lesson 6 |
| crêpe | not taught | Unit 6 Lesson 6 |
| par (par téléphone) | Unit 6 (*commander*) | to place: the first lesson that needs it |
| demandé | Unit 6 (*demander*), Unit 9 Lesson 4 (passé composé of -er verbs) | Unit 6 Lesson 7 (*demander*); Unit 9 Lesson 4 drops it |
| aide | Unit 6 (*demander*; *avoir besoin de*) | Unit 6 Lesson 7 |
| prix | Reading 6 | Unit 6 Lesson 7 |
| numéro, service (demander un service) | not taught | Unit 6 Lesson 7 |
| demande | Reading 5 table | stays there; Unit 6 Lesson 7 counts it as known |
| permission (demander la permission) | Unit 6 (*demander*) | to place: the first lesson that needs it |
| demander d'attendre (card) | Unit 6 (*demander*) | removed; *attendre* has its lesson in Unit 11 Lesson 7 |
| dormir (j'ai besoin de dormir) | Unit 6 (*avoir besoin de*) | Unit 11 Lesson 4, which already teaches it |
| sommeil, espace | Unit 6 (*avoir besoin de*) | to place: the first lesson that needs them |
| parapluie, chargeur, pyjama, short, sandales, dentifrice | not taught | Unit 6 Lesson 8 (*avoir besoin de*) |
| donner and its forms | Unit 6, Unit 11 Lesson 2 (*donner*) | Unit 6 Lesson 9; Unit 11 Lesson 2 drops them |
| donné, fleurs, recette | not taught | Unit 6 Lesson 9 |
| cadeau, cadeaux | locked plan (Unit 15, The wedding meal; its additions place *cadeau* in Unit 11 Lesson 1) | Unit 6 Lesson 9; the plan's addition must drop it |
| donne-moi (card) | Unit 6 (*donner*) | to place: Unit 8 Lesson 12 (commands with pronouns) |
| mis (j'ai mis) | Unit 6 (*mettre*), Unit 9 Lesson 6 | Unit 6 Lesson 10; Unit 9 Lesson 6 drops it |
| baskets | not taught | Unit 6 Lesson 10 (*mettre*) |
| mettre du temps (card) | Unit 6 (*mettre*) | removed; *ça prend du temps* is taught in Lesson 3 |
| serai, seras, sera, serons, serez, seront, ravi, ravie | not taught | Unit 6 Lesson 11 (Will be) |
| parfait | Reading 9 | Unit 6 Lesson 11 |
| heureuse | Reading 10 | Unit 6 Lesson 11 |
| retard (en retard) | Unit 8 Lesson 6 (daily reflexives) | Unit 6 Lesson 11; Unit 8 Lesson 6 drops it |
| aurai, auras, aura, aurons, aurez, auront | not taught | Unit 6 Lesson 12 (Will have) |
| chance | Unit 9 Lesson 5 | Unit 6 Lesson 12 |
| réponse | Unit 7 Lesson 9 | Unit 6 Lesson 12; Unit 7 Lesson 9 drops it |
| neige | Reference page of colours | Unit 6 Lesson 12 |
| Will and Would (guide) | Unit 6, second place | Unit 6 Lesson 13, after the future of *être* and *avoir* |
| parlerai, ferai, fera, irai, ira | Unit 6 (progressive and future) | Unit 6 Lesson 13 (guide) |
| mangerai, pourrai, verra (on verra) | not taught | Unit 6 Lesson 13 (guide) |
| Essential Vocabulary | Unit 6 | removed; its words are placed in the rows above and below |
| début, fin (au début, à la fin) | Unit 6 (essential vocabulary) | to place: Unit 8 Lesson 1 (temporal words) |
| yeux, visage, corps, cœur, voix | Unit 6 (essential vocabulary) | to place: the first lesson about the body, with *main* and *tête* |
| côté (à côté de) | Unit 6 (essential vocabulary) | Unit 9 Lesson 3 (more spatial relations), which already teaches it |
| partie | Unit 6 (essential vocabulary) | to place: the first lesson that needs it |
| fait (le fait) | Unit 6 (essential vocabulary) | removed; spelled like *il fait*; *en fait* stays in Unit 7 Lesson 10 |
| finir, quelques, restaurants | Reading 6 | stay in Reading 6's table |
| Talking About People in General | Unit 7, Lesson 1 | becomes Unit 7 Lesson 1 (*on*: what people do, step by step); its cards for taught words (*on dit*, *les gens disent*, *tout le monde sait*) become examples |
| peuple, population | Unit 7 (people in general) | to place: the first lesson that needs them |
| personnes, gentils | Unit 7 (people in general) | Unit 7 Lesson 1 |
| abord (d'abord), ensuite, finalement, pendant | Unit 8 Lesson 1 (temporal words), Reading 7 | Unit 7 Lesson 1; Unit 8 Lesson 1 drops them and keeps *puis* and *depuis* |
| habitude (d'habitude) | Unit 9 Lesson 11 (passé composé or imparfait) | Unit 7 Lesson 1; Unit 9 Lesson 11 drops it |
| on apprend en pratiquant, on doit travailler (cards) | Unit 7 (people in general) | removed; *en* + -ant waits for Unit 10, *travailler* for Unit 11 |
| étudier & réviser | Unit 7, one lesson | Unit 7 Lessons 2 and 5, a lesson each |
| étudié (j'ai étudié) | Unit 9 Lesson 4 (passé composé of -er verbs) | Unit 7 Lesson 2 (*étudier*); Unit 9 Lesson 4 drops it |
| étudiant | Reading 7 | Unit 7 Lesson 2 |
| étudiants | Reading 7 (also Readings 8 and 10) | Unit 7 Lesson 2 |
| étudiante, examen | not taught | Unit 7 Lesson 2 |
| mal (pas mal) | Unit 7 Lesson 11 (modifiers) | Unit 7 Lesson 2 (*étudier*) |
| apprendre & enseigner | Unit 7, one lesson | Unit 7 Lessons 3 and 4, a lesson each |
| apprenez, apprennent | Unit 7 Lesson 3 (*apprendre*) | Unit 7 Lesson 3, with *apprend*, *apprenons* and *appris* as the Ledger places them |
| appris (j'ai appris) | Unit 9 Lesson 6 (irregular participles 2) | Unit 7 Lesson 3; Unit 9 Lesson 6 drops it |
| par, cœur (par cœur) | to place (rows above: *par*, and *cœur* with the body words) | Unit 7 Lesson 3; the first body lesson counts *cœur* as known |
| choses | Unit 1 plurals (card not kept in the re-plan), Reading 7 | Unit 7 Lesson 3 |
| mémoire | Reading 11 | Unit 7 Lesson 3 |
| langues | not taught (*langue* is taught in Unit 6) | Unit 7 Lesson 3 |
| enseigner and its forms, enseigné | Unit 7 Lesson 3 (*apprendre* & *enseigner*) | Unit 7 Lesson 4, its own lesson |
| cours | Unit 7 Lesson 9 (knowledge nouns) | Unit 7 Lesson 4 |
| classe (toute la classe) | Unit 7 Lesson 11 (modifiers) | Unit 7 Lesson 4 |
| sciences | Reading 11 | Unit 7 Lesson 4 |
| prof, maths | not taught | Unit 7 Lesson 4 |
| réviser and its forms | Unit 7 Lesson 2 (studying verbs) | Unit 7 Lesson 5, its own lesson |
| révision | Reading 7 | Unit 7 Lesson 5 |
| leçons | Unit 7 (studying verbs example), Reading 8 | Unit 7 Lesson 5 |
| révisé, notes, bac | not taught | Unit 7 Lesson 5 |
| comprendre (lesson) | Unit 7 Lesson 4 | removed; Unit 6 Lesson 4 teaches every form; its sentences become exercises in Unit 7 Lessons 7 and 8 |
| Knowledge Nouns | Unit 7 Lesson 9 | becomes Unit 7 Lesson 6 (Questions and ideas) |
| école, idée, question, université, Allons-y (cards) | Unit 7 (knowledge nouns) | removed; taught in Unit 3 and by the Cognates and gender guides |
| savoir (le savoir) | Unit 7 (knowledge nouns) | removed; spelled like the verb *savoir* (Unit 7 Lesson 7) |
| questions | Reading 7 (also Readings 8 and 11) | Unit 7 Lesson 6 |
| réponses, idées, phrases | Reading 7 | Unit 7 Lesson 6 |
| poser, pose (poser une question) | Reading 7 (*pose* also in Reading 8) | Unit 7 Lesson 6, taught whole as a chunk; other forms of *poser* wait for the lesson that needs them |
| apprentissage, étude | Unit 7 (knowledge nouns), Reading 7 | Unit 7 Lesson 6 |
| méthode | Reading 7 | Unit 7 Lesson 6 |
| savoir and its forms | Unit 7 Lesson 5 | Unit 7 Lesson 7 |
| si | Unit 10 Lesson 7 (hypothetical phrases), Reading 7 | Unit 7 Lesson 7 (*je ne sais pas si…*); Unit 13's *si* + present counts the word as known |
| secret | not taught | Unit 7 Lesson 7 |
| su (j'ai su) | not taught (Unit 10 Lesson 8, *si j'avais su*) | to place: Unit 10 Lesson 8, the first lesson that needs it |
| connaître and its forms | Unit 7 Lesson 6 | Unit 7 Lesson 8 |
| connu | not taught | Unit 7 Lesson 8 |
| connaissance (faire connaissance) | Unit 7 (knowledge nouns), Reading 7 | Unit 7 Lesson 8 (*connaître*) |
| endroit | Unit 9 Lesson 2 (spatial prepositions) | Unit 7 Lesson 8; Unit 9 Lesson 2 drops it |
| quartier | Reading 10 | Unit 7 Lesson 8 |
| région | Reading 11 | Unit 7 Lesson 8 |
| penser and its forms | Unit 7 Lesson 7 | Unit 7 Lesson 9 |
| pensé | Reading 9 | Unit 7 Lesson 9 |
| pensée | Unit 7 (knowledge nouns), Reading 7 | Unit 7 Lesson 9 |
| pensées | Reading 7 | Unit 7 Lesson 9 |
| avis (à mon avis) | locked plan's additions (Unit 8 *s'appeler*) | Unit 7 Lesson 9; the plan's addition must drop it |
| important | not taught | Unit 7 Lesson 9 |
| donc | Unit 7 Lesson 10 (discourse markers), Reading 7 | Unit 7 Lesson 9 (*penser*), with *Je pense, donc je suis* |
| croire and its forms | Unit 7 Lesson 8 | Unit 7 Lesson 10 |
| cru | not taught | Unit 7 Lesson 10 |
| soi (croire en soi), preuve | Reading 7 | Unit 7 Lesson 10 |
| possible | Unit 10 Lessons 6 and 16 | Unit 7 Lesson 10; Unit 10 counts it as known |
| *que* + a whole sentence (guide) | new | Unit 7 Lesson 11, after *dire*, *savoir*, *penser* and *croire* |
| Discourse Markers | Unit 7 Lesson 10 | becomes Unit 7 Lesson 12 (Small words of speech) |
| bon, alors, quoi, peut-être, bien sûr (cards) | Unit 7 (discourse markers) | removed; taught in Units 1, 2 and 4; examples in Unit 7 Lesson 12 |
| bah, presque, certainement, seulement, sûrement | Unit 7 (discourse markers) | Unit 7 Lesson 12 |
| probablement | Unit 7 (discourse markers), Unit 10 Lesson 10 (common adverbs) | Unit 7 Lesson 12; Unit 10 Lesson 10 drops it |
| en fait | Unit 7 (discourse markers), locked plan Unit 13 (*ce que* and *ce qui*) | Unit 7 Lesson 12, taught whole; the plan's Unit 13 lesson must drop it |
| ainsi | Unit 7 (discourse markers) | to place: the first reading that needs it |
| Modifiers | Unit 7 Lesson 11 | becomes Unit 7 Lesson 13 (All, some, each) |
| tout, tous, tout le monde, tout petit (cards) | Unit 7 (modifiers) | removed; taught in Units 2 to 4; examples in Unit 7 Lesson 13 |
| même, toutes | Unit 7 Lesson 11 (modifiers) | Unit 7 Lesson 13 |
| mêmes, certaines, plupart (la plupart) | not taught | Unit 7 Lesson 13 |
| certains | Reading 7 | Unit 7 Lesson 13 |
| chaque | Unit 9 Lesson 10 (imperfect of all verbs) | Unit 7 Lesson 13; Unit 9 Lesson 10 drops it |
| plusieurs | Reading 11 | Unit 7 Lesson 13 |
| magnifique | Reading 7 (also Reading 10) | stays in Reading 7's table; Reading 10 counts it as known |
| essentielles | Reading 7 (not on its word list) | Reading 7's table |
| Temporal & Sequential Words | Unit 8 Lesson 1 | becomes Unit 8 Lesson 1 (Since and then); its cards for words taught in Units 3, 4 and 7 (*avant*, *après*, *enfin*, *d'abord*, *ensuite*, *finalement*, *pendant*) become examples |
| début, fin (au début, à la fin) | to place: Unit 8 Lesson 1 (row above) | Unit 8 Lesson 1; *fin* is known from Reading 4's table, so only *début* is new |
| an, semaines, demie (et demie) | not taught | Unit 8 Lesson 1 |
| minutes | Reading 8 (also Reading 9 and Unit 11 Lesson 8) | Unit 8 Lesson 1 |
| jusqu' (jusqu'à) | Unit 11 Lesson 8 (directions), Reading 12 | Unit 8 Lesson 1; both count it as known |
| vers (vers huit heures) | Reading 9 | Unit 8 Lesson 1 |
| Reflexive Pronouns | Unit 8 Lesson 2 | removed; its only new spelling is *s'*; its pronoun card becomes the first concept card of Unit 8 Lesson 2 (*s'appeler*) |
| s' | Unit 8 (reflexive pronouns, *s'appeler*) | Unit 8 Lesson 2 |
| appelle | Reading 5 table (*je l'appelle*) | stays there; Unit 8 Lesson 2 counts it as known |
| nom | to place: Unit 8 (*s'appeler*) (row above) | Unit 8 Lesson 2 |
| surnom | not taught | Unit 8 Lesson 2 |
| Morning Routine (*se réveiller*, *se lever*) | Unit 8 Lesson 4, one lesson | Unit 8 Lessons 3 and 4, a lesson each |
| tôt (card) | Unit 8 (morning routine) | removed; taught in Unit 4 Lesson 4 |
| lit (au lit) | plan addition (Unit 9 Lesson 8, participle agreement) | Unit 8 Lesson 3 (*se réveiller*); the addition must drop it |
| oiseaux | Unit 12 Lesson 1 (nature and animals) | Unit 8 Lesson 3; Unit 12 Lesson 1 keeps *un oiseau* |
| forme (en forme) | plan addition (Unit 11 Lesson 6, perception verbs) | Unit 8 Lesson 3; the addition must drop it |
| main, tête | to place: the first lesson about the body (rows above) | Unit 8 Lesson 4 (*se lever*: *lever la main*, *lever la tête*) |
| Getting Ready (*se laver*, *s'habiller*, *se préparer*) | Unit 8 Lesson 5, one lesson | Unit 8 Lessons 5, 6 and 7, a lesson each |
| mains, visage | to place: the first lesson about the body (rows above) | Unit 8 Lesson 5 (*se laver*) |
| cheveux | Unit 10 Lesson 12 (service phrases) | Unit 8 Lesson 5; Unit 10 counts it as known |
| savon, chaude (l'eau chaude) | not taught | Unit 8 Lesson 5 |
| jean, t-shirt, bonnet, chaudement | not taught | Unit 8 Lesson 6 (*s'habiller*) |
| prêt | locked plan (Unit 14, *essayer de*, *oublier de*, *décider de*) | Unit 8 Lesson 7 (*se préparer*); the plan's lesson must drop it |
| prête, prêts | not taught | Unit 8 Lesson 7 |
| Daily Actions (*se souvenir*, *s'amuser*, *se dépêcher*) | Unit 8 Lesson 6, one lesson | Unit 8 Lessons 8, 9 and 10, a lesson each |
| en retard (card) | Unit 8 Lesson 6 (daily actions) | removed; taught in Unit 6 Lesson 11 |
| Dépêche-toi ! (card) | Unit 8 Lesson 6 (daily actions) | Unit 8 Lesson 14 (commands with pronouns), as an example |
| pressé, pressée | not taught | Unit 8 Lesson 8 (*se dépêcher*) |
| avance (en avance) | plan addition (Unit 12 Lesson 12, multi-clause questions) | Unit 8 Lesson 8; the addition must drop it |
| jardin | not taught (Reading 9 names the Jardin du Luxembourg) | Unit 8 Lesson 9 (*s'amuser*) |
| bal | not taught | Unit 8 Lesson 9 |
| yeux, voix | to place: the first lesson about the body (rows above) | Unit 8 Lesson 10 (*se souvenir*) |
| enfance | plan addition (Unit 11 Lesson 5, search and find) | Unit 8 Lesson 10; the addition must drop it |
| photos, souvenirs | not taught | Unit 8 Lesson 10 |
| corps | to place: the first lesson about the body | still to place: the first lesson that needs it |
| Reflexive Verbs in Past Tense | Unit 8 Lesson 7 | to place: Unit 9, after Lessons 7 and 8 (the past with *être*) and before its guide; the reflexive participles (*appelé*, *réveillé*, *levé*, *lavé*, *habillé*, *préparé*, *dépêché*, *amusé*, *souvenu*) and their -e and -s forms go with it, with its practice and exam items |
| Reciprocal Reflexives | Unit 8 Lesson 8 | removed; no new spelling; "each other" is taught by Unit 8 Lesson 11 (guide), and the cards become its examples |
| Myself and each other (guide) | new | Unit 8 Lesson 11, after the nine reflexive verbs of Lessons 2 to 10 |
| Commands tu, Commands vous | Unit 8 Lessons 9 and 10 | Unit 8 Lesson 12 (Commands), one lesson; cards for taught spellings (*mange*, *parle*, *pense*, *viens*, *pars*, *prends*, *regarde*, *mangez*, *parlez*, *venez*, *prenez*) become examples |
| écoute, écoutez, regardez | Unit 8 (commands), Unit 11 Lesson 6 (*écouter*, *regarder*) | Unit 8 Lesson 12, taught whole as commands; Unit 11 Lesson 6 counts them as known |
| répète, répétez | plan addition (*répéter*, Unit 1 connectors) | Unit 8 Lesson 12, taught whole as commands; the addition must drop *répéter* |
| attention (fais attention) | Unit 8 Lesson 11 (irregular commands), Unit 10 Lesson 3 | Unit 8 Lesson 12 |
| Irregular Commands | Unit 8 Lesson 11 | becomes Unit 8 Lesson 13 (Be and have); *va*, *allez*, *vas-y*, *allons-y*, *fais* and *faites* are taught spellings and become examples |
| sois | Unit 8 Lesson 11, Unit 10 Lesson 1 (*je sois*, *tu sois*), Reading 9 | Unit 8 Lesson 13; Unit 10 and Reading 9 count it as known |
| soyons | Unit 8 Lesson 11, Reading 10 | Unit 8 Lesson 13 |
| soyez, aie, ayez, ayons, confiance | Unit 8 Lesson 11 | Unit 8 Lesson 13; Reading 10 (*j'aie*) counts *aie* as known |
| peur (n'aie pas peur) | Unit 8 Lesson 11 (concept card), Unit 10 Lesson 5 | Unit 8 Lesson 13; Unit 10 counts it as known |
| courage (bon courage) | Unit 8 Lesson 11 (concept card), Reading 10 | Unit 8 Lesson 13 |
| sage (sois sage) | Unit 10 Lesson 3 (necessity phrases) | Unit 8 Lesson 13; Unit 10 counts it as known |
| y (concept card) | Unit 8 Lesson 11 | Unit 8 Lesson 15 (*y* and *en* guide), which teaches it |
| donne-moi, prends-le | to place: Unit 8 Lesson 12 (rows above) | Unit 8 Lesson 14 (commands with pronouns), as examples; every spelling in them is taught |
| excuse (excuse-moi) | plan addition (Unit 12 Lesson 6, *comment* questions) | Unit 8 Lesson 14, taught whole; the addition must drop it |
| inquiète, inquiétez (ne t'inquiète pas) | plan addition (*inquiéter*, Unit 3 object pronouns) | Unit 8 Lesson 14, taught whole; *inquiète* is also the feminine of *inquiet*, which the plan teaches in Unit 17 |
| montre (montre-moi) | Unit 8 Lesson 12 (*Montre-la-moi*) | Unit 8 Lesson 14; the plan's Unit 17 *une montre* (a watch) is spelled the same |
| Donne-le-moi, Montre-la-moi (two pronouns) | Unit 8 Lesson 12 | examples in Unit 8 Lesson 14; the rule stays with Unit 11's pronoun-order guide |
| en (concept card) | Unit 8 Lesson 12 | Unit 8 Lesson 15 (*y* and *en* guide), which teaches it |
| y and en (guide) | Unit 8 | Unit 8 Lesson 15, kept after the commands |
| typique, nouveaux, aident, rentre, tout ce qu' (tout ce qu'on apprend) | Reading 8 | Reading 8's table |
| parce que | Reading 8, Unit 9 Lesson 1 (causal words), Reading 9 | Reading 8's table; Unit 9 Lesson 1 and Reading 9 count it as known |
| comprenais | Reading 8 (gloss) | Reading 8's table |
| plan additions for Unit 8's modules (48 words, such as *raccrocher*, *concerner*, *déranger*) | locked plan additions | not taken; Unit 8's fillers are chosen for the slots each lesson teaches |
| Causal & Reason Words | Unit 9 Lesson 1 | becomes Unit 9 Lesson 1 (Because and thanks to); its cards for taught words (*parce que*, *comme*, *pourquoi*, *la raison*) become examples |
| car, puisque, grâce (grâce à), cause (à cause de) | Unit 9 Lesson 1 (causal words) | Unit 9 Lesson 1; *la cause* is taught through *à cause de*; Reading 10 counts *grâce à* as known |
| motif (le motif) | Unit 9 Lesson 1 (causal words) | dropped: formal and rare; *la raison* says it |
| pluie | Unit 12 Lessons 1 and 3 (nature, natural phenomena), Reading 12 | Unit 9 Lesson 1; Unit 12 counts it as known |
| dehors | Reading 9 | Unit 9 Lesson 1 |
| fatigué | Reading 9, Unit 10 Lesson 15 (although phrases); used in an example of the Unit 2 negation guide | Unit 9 Lesson 1; Unit 10 counts it as known |
| fatiguée | not taught | Unit 9 Lesson 1 |
| Spatial Prepositions | Unit 9 Lesson 2 | becomes Unit 9 Lesson 2 (Above, below, among); *devant*, *derrière*, *entre*, *dans*, *sur*, *sous* (Unit 2), *la place* (Unit 3) and *l'endroit* (Unit 7) become examples |
| dessus (au-dessus de), parmi | Unit 9 Lesson 2 (spatial prepositions) | Unit 9 Lesson 2 |
| au-dessous de | Unit 9 Lesson 2 (spatial prepositions) | Unit 9 Lesson 2 as *en dessous de* (*dessous*), the form people say |
| position (la position) | Unit 9 Lesson 2 (spatial prepositions) | dropped: stiff, and a cognate |
| fenêtre | Unit 9 Lesson 2, Unit 11 Lesson 6 (*regarder par la fenêtre*) | Unit 9 Lesson 2; Unit 11 counts it as known |
| assis | Unit 9 Lesson 2, Reading 9 | Unit 9 Lesson 2, as a position after *être*; *s'asseoir* still has no lesson (to place) |
| assise, étagère, lampe | not taught | Unit 9 Lesson 2 |
| banc | Reading 9 | Unit 9 Lesson 2 |
| More Spatial Relations | Unit 9 Lesson 3 | becomes Unit 9 Lesson 3 (Next to, across from); *près de*, *loin de*, *autour de*, *la gare* and *ici* become examples |
| face (en face de), milieu (au milieu de), bout (au bout de), long (le long de), proche | Unit 9 Lesson 3 (more spatial relations), Reading 9 | Unit 9 Lesson 3; Unit 11 Lesson 8 counts *à côté de* and *en face de* as known |
| côté (à côté de) | Unit 9 Lesson 3, as the Ledger held it | Unit 9 Lesson 3 |
| coin (au coin de) | Unit 11 Lesson 8 (directions) | Unit 9 Lesson 3; Unit 11 Lesson 8 counts it as known |
| bord (au bord de) | plan addition (Unit 9 Lesson 12, past tense composition) | Unit 9 Lesson 3 |
| lac, fenêtres, tables | Reading 9 | Unit 9 Lesson 3 |
| distance (la distance) | Unit 9 Lesson 3 (more spatial relations) | to place: the first lesson that needs it |
| lointain, lointaine | Unit 9 Lesson 3 (more spatial relations) | to place: the first reading that needs them; they belong to written French |
| habiter and its forms | to place: its own verb lesson (Unit 4 everyday nouns, row above); Reading 9 (*habite*) | Unit 9 Lesson 4, its own lesson |
| étranger (à l'étranger) | not taught | Unit 9 Lesson 4 |
| Passé Composé of -er verbs | Unit 9 Lesson 4 | removed; Units 5 to 7 teach its participles, *hier* and *déjà* are known, and its rule card becomes review in Unit 9 Lesson 5 |
| travaillé | Unit 9 Lesson 4 | to place: with *travailler*, Unit 11 Lesson 4 |
| écouté, regardé | Unit 9 Lesson 4 | to place: with *écouter* and *regarder*, Unit 11 Lesson 6 |
| Irregular Past Participles 1 and 2 | Unit 9 Lessons 5 and 6 | Unit 9 Lesson 5, one lesson; *fait* and *dit* are known spellings |
| eu, été, vu, voulu, pu, dû | Unit 9 Lessons 5 and 6 | Unit 9 Lesson 5; *été* is spelled like *l'été* on the Days and months page; Units 10 and 11 count them as known |
| surprise | Reading 9; locked plan (Unit 16 Lesson 12, *things-senses-accord*) | Unit 9 Lesson 5; the plan's lesson must drop it |
| rencontre, célèbre, excellent, française | Reading 9 | Unit 9 Lesson 5 |
| Past Tense Composition | Unit 9 Lesson 12 | becomes Unit 9 Lesson 6 (*décider*); *donc*, *alors*, *c'était* and *il y avait* become examples; its story sentences become exercises in Unit 9 Lesson 16 |
| décider and its forms, décidé (j'ai décidé de) | Unit 9 Lesson 12, Reading 9 | Unit 9 Lesson 6, its own lesson; the plan's Unit 14 lesson on *décider de* counts it as known |
| choix | plan addition (Unit 12 Lesson 4) | Unit 9 Lesson 6; the addition must drop it |
| balade (faire une balade) | not taught | Unit 9 Lesson 6 |
| *être* Verbs (DR & MRS VANDERTRAMP), Participle Agreement | Unit 9 Lessons 7 and 8 | Unit 9 Lessons 7 (*aller*, *partir*) and 8 (*venir*, *revenir*), each with its -e, -s and -es forms |
| allé, allée, allés, allées, parti, partie, partis, parties | Unit 9 Lessons 7 and 8 | Unit 9 Lesson 7; Unit 10 Lesson 9 counts *parti* and *partie* as known |
| venu, venue, venus, venues | Unit 9 Lessons 7 and 8 | Unit 9 Lesson 8; Unit 10 Lesson 8 counts *venu* as known |
| revenu, revenue, revenus, revenues | not taught | Unit 9 Lesson 8 |
| partie (une partie) | to place (Unit 6 essential vocabulary, row above) | the spelling is taught by Unit 9 Lesson 7 (*elle est partie*); the noun is a new meaning for the first lesson that needs it |
| parti | plan addition (Unit 10 Lesson 13) | the spelling is taught by Unit 9 Lesson 7; the addition must count it as known |
| arrivé, resté | Unit 9 Lesson 7 | to place: with *arriver* and *rester*, Unit 11 Lesson 7 |
| né | Unit 9 Lesson 7 | Unit 11 Lesson 1, which already teaches it |
| tombé | Unit 9 Lesson 7 | to place: with *tomber*, Unit 12 Lesson 3 |
| devenu | Unit 9 Lesson 7 | to place: with *devenir* (Reading 10 lists the verb) |
| entré, monté, descendu, mort, retourné | Unit 9 Lesson 7 | to place: with the lessons of *entrer*, *monter*, *descendre*, *mourir* and *retourner*, which Units 10 to 12 do not have yet |
| mort | plan addition (Unit 9 Lesson 6) | not taken |
| sortir and its forms, sorti, sortie | Unit 9 Lesson 7 (*sorti*), Reading 9 (*sortir*, *sortie*) | Unit 9 Lesson 9, its own lesson |
| sort | plan addition (Unit 12 Lesson 11, *le sort*) | the spelling is taught by Unit 9 Lesson 9 (*il sort*); the addition must count it as known |
| rentrer and its forms, rentré, rentrée | Unit 9 Lesson 7 (*rentré*), Reading 9 | Unit 9 Lesson 10, its own lesson; *rentre* stays in Reading 8's table |
| Reflexive Verbs in Past Tense | to place: Unit 9, after the past with *être* (row above) | Unit 9 Lessons 11 and 12, after Lessons 7 and 8 and before the Lesson 13 guide |
| réveillé, réveillée, levé, levée, lavé, lavée, habillé, habillée | Unit 8 Lesson 7 (reflexive past) | Unit 9 Lesson 11 |
| amusé, amusée, amusés, amusées, dépêché, dépêchée, préparé, préparée, levés, souvenu, souvenue | Unit 8 Lesson 7 (reflexive past) | Unit 9 Lesson 12 |
| appelé | Unit 8 Lesson 7 (reflexive past), as the Ledger held it | not taught as a card; the past of a name is *il s'appelait*, Unit 9 Lesson 15 |
| reflexive-past practice and exam items | Unit 8 practice and exam | Unit 9 practice and exam |
| Past with *être* (guide) | Unit 9, after participle agreement | Unit 9 Lesson 13, after Lessons 7 to 12 |
| Imparfait Formation (all verbs) | Unit 9 Lesson 10 | Unit 9 Lessons 14 and 15 |
| j'allais | Unit 9 Lesson 10, as the Ledger held it (row above) | Unit 9 Lesson 14 (*allais*), the first imperfect lesson |
| allait, faisais, faisait, voulais, voulait, aimais, aimait, parlais | Unit 9 Lesson 10 (imparfait), Reading 9 | Unit 9 Lesson 14 |
| samedis (tous les samedis) | Reading 9 | Unit 9 Lesson 14 |
| pouvais, pouvait, mangeais, mangions, savais, savait, prenais, connaissais, habitais, levais (je me levais), appelait (il s'appelait) | Unit 9 Lessons 10 and 11, Reading 9 | Unit 9 Lesson 15 |
| jouais | Unit 9 Lesson 10 | to place: with *jouer*'s lesson |
| vouliez | Unit 9 Lesson 10 | to place: the first lesson that needs it |
| Passé Composé vs Imparfait | Unit 9 Lesson 11 | becomes Unit 9 Lesson 16 (Scene and event); *quand*, *toujours*, *hier*, *d'habitude* and *tous les jours* are known; *pendant que*, *à ce moment-là* and *ce jour-là* add no spelling |
| soudain, coup (tout à coup) | Unit 9 Lesson 11, Reading 9 | Unit 9 Lesson 16; Unit 13's *du coup* counts *coup* as known |
| lendemain (le lendemain) | plan addition (Unit 9 Lesson 8, participle agreement) | Unit 9 Lesson 16 |
| parfaite, journées, sandwichs, surprises | Reading 9 | Unit 9 Lesson 16 |
| commencé (on a commencé à parler) | Reading 9, Unit 10 Lesson 9 (*il avait déjà commencé*) | Reading 9's table; *commencer* has no lesson yet (to place: its own verb lesson, Unit 10 or later) |
| entrée (elle est entrée) | Reading 9 | Reading 9's table; spelled like *une entrée* in the plan's Unit 16 Lesson 3 |
| restés | Reading 9 | Reading 9's table; Unit 11 Lesson 7 (*rester*) counts it as known |
| vus (elle nous a vus) | Reading 9 | Reading 9's table |
| dormir | Reading 9, Unit 11 Lesson 4 | Reading 9's table; Unit 11 Lesson 4 counts the infinitive as known |
| vies, ce que (ce que nous voulons faire) | Reading 9 | Reading 9's table; *ce que* is glossed whole, since the plan teaches it in Unit 13 |
| s'asseoir | not taught (Unit 9 Lesson 2 teaches *assis*) | to place: its own verb lesson |
| plan additions for Unit 9's modules (60 words, such as *vaincre*, *envahir*, *meurtre*) | locked plan additions | not taken; Unit 9's fillers are chosen for the slots each lesson teaches |
| Hypothetical Phrases (*si j'étais…*) | Unit 10 Lesson 7 | Unit 10 Lesson 1 (If I were rich) |
| riche | Unit 10 Lesson 7 | Unit 10 Lesson 1 |
| serais, serait, seraient, aurais, aurait, auraient | Unit 10 Lesson 8 (*je serais venu*, *j'aurais réussi*), Reading 10 | Unit 10 Lesson 1 (the conditional of *être* and *avoir*) |
| serions, seriez, aurions, auriez | not taught | to place: the first lesson that needs each one |
| aimerais, aimerait (j'aimerais) | Unit 10 Lesson 4 (*j'aimerais que*), Reading 10 | Unit 10 Lesson 1 |
| je voyagerais le monde (card) | Unit 10 Lesson 7 | removed: not French; *voyager* has no lesson |
| on marcherait, nous marcherions (cards) | Unit 10 Lesson 7 | removed; *marcher* has its lesson in Unit 12 Lesson 2 |
| arriver and its forms | Unit 11 Lesson 7 (social situations) | Unit 10 Lesson 2, its own lesson; Unit 11 Lesson 7 drops it and keeps *attendre* and *rester* |
| arrivé | to place: Unit 11 Lesson 7 (row above), Reading 10 | Unit 10 Lesson 2 |
| arrivée, arrivés | Unit 9 guide (*arrivée*, named for recognition) | Unit 10 Lesson 2; *arrivée* is spelled like *l'arrivée* in the plan's Unit 17 travel lesson |
| invités | plan addition (*invité*, Unit 11 Lesson 1) | Unit 10 Lesson 2; the addition must drop it |
| généralement | not taught; the plan's Unit 17 guide counts it as met in Units 1 to 12 | Unit 10 Lesson 2 |
| commencer and its forms | to place: its own verb lesson (Reading 9 row) | Unit 10 Lesson 3; *commencé* stays in Reading 9's table |
| aventure | plan addition (Unit 1 plurals) | Unit 10 Lesson 3; the addition must drop it |
| carrière | plan addition (Unit 9 Lesson 2) | Unit 10 Lesson 3; the addition must drop it |
| match | not taught | Unit 10 Lesson 3 |
| finis, finit, finissons, finissez, finissent, fini | not taught (Reading 6's table teaches *finir*); Unit 10 Lesson 9 (*nous avions déjà fini*), Reading 10 | Unit 10 Lesson 4, *finir*'s own lesson; the plan's Unit 14 lesson on -ir verbs counts *finir* as known |
| complètement, rapidement | Unit 10 Lesson 10 (common adverbs); Reading 11 (*rapidement*) | Unit 10 Lesson 4; Reading 11 counts *rapidement* as known |
| perdre and its forms, perdu, perdue | Reading 10 (*perdu*); the plan's Unit 14 lesson on -re verbs counts *perdre* as known | Unit 10 Lesson 5, its own lesson |
| espoir | Reading 10 | Unit 10 Lesson 5 |
| Had Already Phrases, Past Regret Phrases | Unit 10 Lessons 9 and 8 | Unit 10 Lesson 6, one lesson, with *avoir* only |
| j'étais déjà parti, elle était déjà partie (cards) | Unit 10 Lesson 9 | the plan's Unit 15 lesson on the pluperfect with *être*, which teaches them |
| su (si j'avais su) | to place: Unit 10 Lesson 8 (row above) | Unit 10 Lesson 6 |
| je serais venu, j'aurais réussi (cards) | Unit 10 Lesson 8 | examples in Unit 10 Lesson 6, built from known spellings (*je serais venue*, *j'aurais aimé*); the plan's Unit 15 teaches the past conditional |
| pensais | Reading 10 | Unit 10 Lesson 6 |
| pensait, croyais, croyait | not taught | Unit 10 Lesson 6 |
| veille (la veille) | not taught | Unit 10 Lesson 6 |
| essayer and its forms, essayé | Reading 10; Unit 12 Lesson 11 | Unit 10 Lesson 7, its own lesson; Unit 12 counts it as known; the plan's Unit 14 lesson on *essayer de* counts the verb as known |
| effort | not taught (*efforts* in Reading 11) | Unit 10 Lesson 7 |
| Forms Used After il faut que, More Forms | Unit 10 Lessons 1 and 2 | removed as lessons; each verb's forms go to the frame that uses them, in Unit 10 Lessons 8, 9, 12, 13, 14, 15 and 17 |
| Necessity Phrases | Unit 10 Lesson 3 | Unit 10 Lessons 8 and 9 (*il faut que*) |
| faut (il faut, il faut que) | Unit 10 Lessons 1 and 3, Reading 10 | Unit 10 Lesson 8; Unit 12 Lesson 12 counts it as known |
| soit, ait, aies | Unit 10 Lesson 1, Reading 10 | Unit 10 Lesson 8 |
| soient | Reading 10 | Unit 10 Lesson 8 |
| je sois, tu sois (cards) | Unit 10 Lesson 1 | removed; *sois* is taught in Unit 8 Lesson 13 |
| aient | not taught | to place: the first lesson that needs it |
| patient, patiente | plan addition (*patient*, Unit 12 Lesson 9) | Unit 10 Lesson 8; the addition must drop it |
| informations | Reading 10 | Unit 10 Lesson 8 |
| sérieusement | Unit 10 Lesson 10 | Unit 10 Lesson 8 |
| aille, ailles, fasse, fasses | Unit 10 Lesson 1 | Unit 10 Lesson 9; Unit 12 Lesson 12 counts *fasse* as known |
| aillent, allions, fassent | not taught (*allions* is a practice answer) | Unit 10 Lesson 9 |
| ménage (faire le ménage) | plan addition (Unit 10 had-already phrases) | Unit 10 Lesson 9 |
| lessive | plan addition (Unit 10 necessity phrases) | Unit 10 Lesson 9 |
| devenir and its forms, devenu | to place: *devenir*'s lesson (Unit 9 row for *devenu*); Reading 10 | Unit 10 Lesson 10, its own lesson; Reading 12 counts *devient* and *deviennent* as known |
| devenue | not taught | Unit 10 Lesson 10 |
| avocat, avocate | plan addition (*avocat*, Unit 12 Lesson 7) | Unit 10 Lesson 10; the addition must drop it |
| journaliste | plan addition (Unit 1 plurals) | Unit 10 Lesson 10; the addition must drop it |
| réussir and its forms, réussi | Unit 10 Lesson 8 (*j'aurais réussi*), Reading 10 | Unit 10 Lesson 11, its own lesson; the plan's Unit 17 counts it as known |
| concours | plan addition (Unit 10 common adverbs) | Unit 10 Lesson 11 |
| facilement | Unit 10 Lesson 10, Reading 11 | Unit 10 Lesson 11; Reading 11 counts it as known |
| Wish Phrases | Unit 10 Lesson 4 | Unit 10 Lesson 12 (*je veux que*) |
| vienne, viennes | Unit 10 Lesson 2 | Unit 10 Lesson 12 |
| réussisse, réussissions | Reading 10 | Unit 10 Lesson 12 |
| réussisses | not taught | Unit 10 Lesson 12 |
| rêve, rêves, différente | Reading 10 | Unit 10 Lesson 12 |
| différent | not taught | Unit 10 Lesson 12 |
| simplement | Reading 10 | Unit 10 Lesson 12 |
| je veux qu'il parte (card) | Unit 10 Lesson 4 | removed; pleasant wishes replace it |
| Before Phrases | Unit 10 Lesson 13 | Unit 10 Lesson 13 (*avant que*) |
| parte, partes | Unit 10 Lesson 2 | Unit 10 Lesson 13; Unit 12 Lesson 12 counts *partes* as known |
| parlions | Reading 10 | Unit 10 Lesson 13 |
| partions | not taught | Unit 10 Lesson 13 |
| cathédrale, pont, lumières | Reading 10 | Unit 10 Lesson 13 |
| Emotion Phrases | Unit 10 Lesson 5 | Unit 10 Lesson 14, after *avant que* |
| puisse, puisses | Unit 10 Lesson 2 | Unit 10 Lesson 14 |
| puissent | not taught | Unit 10 Lesson 14 |
| reconnaissante | Reading 10 | Unit 10 Lesson 14 |
| reconnaissant | not taught | Unit 10 Lesson 14 |
| surpris, triste | Unit 10 Lesson 5 | Unit 10 Lesson 14 |
| regrette (je regrette que) | Unit 10 Lesson 5, Reading 10 | Unit 10 Lesson 14, taught whole; *regretter* has no lesson (to place) |
| dommage (c'est dommage que) | plan addition (Unit 12 Lesson 6) | Unit 10 Lesson 14; the addition must drop it |
| malade | Unit 10 Lessons 5 and 15 | to place: the first lesson that needs it |
| Opinion Phrases, Possibility Phrases | Unit 10 Lessons 6 and 16 | Unit 10 Lesson 15, one lesson |
| sache, saches | Unit 10 Lesson 2, Reading 10 | Unit 10 Lesson 15 |
| sachent | not taught | Unit 10 Lesson 15 |
| doute (je doute que) | Unit 10 Lesson 6 | Unit 10 Lesson 15, taught whole; *douter* has no lesson (to place) |
| certain, certaine | not taught (*certains* and *certaines* are Unit 7) | Unit 10 Lesson 15 |
| importants | Reading 10 | Unit 10 Lesson 15 |
| exactement | plan addition (Unit 4 time adverbs) | Unit 10 Lesson 15; the addition must drop it |
| aider and its forms, aidé | Reading 10; *aident* is in Reading 8's table | Unit 10 Lesson 16, its own lesson; *aide* is known from Unit 6 Lesson 7; the plan's Unit 17 counts *aider* as known |
| conseils | not taught (*conseil* is Unit 5) | Unit 10 Lesson 16 |
| So That Phrases | Unit 10 Lesson 14 | Unit 10 Lesson 17 (*pour que*) |
| comprenne, comprennes | Unit 10 Lesson 2 | Unit 10 Lesson 17 |
| exemple | plan addition (Unit 9 Lesson 1) | Unit 10 Lesson 17; the addition must drop it |
| plan (a map) | plan addition (Unit 12 Lesson 4) | Unit 10 Lesson 17; the addition must drop it |
| Although Phrases | Unit 10 Lesson 15 | Unit 10 Lesson 18 (*bien que*) |
| excellente, artistes | Reading 10 | Unit 10 Lesson 18 |
| célèbres | not taught (*célèbre* is Unit 9) | Unit 10 Lesson 18 |
| Which que (guide) | Unit 10 Lesson 17 | Unit 10 Lesson 19, after the eight frame lessons |
| continuer and its forms, continué | Reading 10; Unit 11 Lesson 8 (*continue*, *continuez*); Reading 5 glosses *continue* as a cognate | Unit 10 Lesson 20, its own lesson; Unit 11 Lesson 8 counts *continue* and *continuez* as known; the plan's Unit 17 counts *continuer* as known |
| études | Reading 10 | Unit 10 Lesson 20 |
| route (bonne route) | not taught | Unit 10 Lesson 20 |
| While Doing Phrases | Unit 10 Lesson 11 | Unit 10 Lesson 21 (*en* + -ant) |
| mangeant, parlant | Unit 10 Lesson 11 | Unit 10 Lesson 21 |
| rentrant | Reading 10 | Unit 10 Lesson 21 |
| sortant, partant, faisant, prenant, apprenant, cherchant | not taught | Unit 10 Lesson 21 |
| en travaillant, en écoutant, en marchant (cards) | Unit 10 Lesson 11 | removed; *travailler* and *écouter* have their lessons in Unit 11, *marcher* in Unit 12 |
| en pratiquant (card) | Unit 10 Lesson 11 | removed; *pratiquer* has no lesson (to place) |
| Service Phrases | Unit 10 Lesson 12 | Unit 10 Lesson 22 (*faire* + a verb) |
| réparer, construire, nettoyer | Unit 10 Lesson 12 | Unit 10 Lesson 22, each taught whole after *faire*; their other forms wait for lessons that need them |
| ordinateur | plan addition (Unit 12 Lesson 7) | Unit 10 Lesson 22; the addition must drop it |
| se faire + a verb (je me fais couper les cheveux, je me fais maquiller, je me fais examiner) | Unit 10 Lesson 12 | the plan's Unit 16 body lesson, which teaches *se faire* + a verb; it must add *couper* and *examiner*; *maquiller* is dropped |
| Common Adverbs | Unit 10 Lesson 10 | removed; *vraiment* and *lentement* are Unit 4 and *probablement* Unit 7; the other adverbs are fillers in Unit 10 Lessons 2, 4, 8, 11, 12 and 15; the rule waits for the plan's Unit 17 guide |
| rester, regardais, marcher, rêver, change, sauras, saura, vécu, renoncerais, retrouvé | Reading 10 | Reading 10's table; Unit 11 Lessons 4 (*vivre*), 6 (*regarder*) and 7 (*rester*) and Unit 12 Lesson 2 (*marcher*) count these spellings as known |
| achèterais, voyagerais, adorent, marchent, brillaient, sens (je me sens mieux), existe, soutiennent | Reading 10 | open for Jake: over the table's 10 words; each line has a fix from taught words (Unit 10, flagged lines) |

## Found while planning

- 46 of the 132 lessons in Units 1 to 13 have 13 or more word cards, over the 12-word limit. Each will be split as its unit is planned.
- Open for Jake: whether the plan checker should count every form as a word (today it counts headwords).
- Open for Jake: two words in Unit 3 Lesson 7 are also taught earlier. *moment* is on the Cognates guide in Unit 1, and *en* is in Reading 2's table (*en Normandie*). Each word should keep one card, in one of those places.
- Unit 4 loses many words to Units 2 and 3. Its time-adverbs lesson loses *toujours*, *souvent*, *parfois*, *déjà*, *demain* and *aujourd'hui*, and its location-adverbs lesson loses *là* and *là-bas*. Both lessons need new fillers, or a merge, when Unit 4 is planned. Unit 11's directions lesson keeps *tout droit*, the commands and the compass points.
- For Unit 5: *aimer* now has its own lesson in Unit 4 (Lesson 7), so Unit 5 has no *aimer* lesson; its *aimer bien* and *j'aime ma mère* cards use words already taught. Unit 4 also teaches *cher* and *le meilleur*, so Unit 5's comparisons drop those two cards and keep *meilleure* and *la meilleure*. *hier* and *avant-hier* are waiting for Unit 5's past of *être*. Reading 4's table teaches the infinitive *manger*, so Unit 5's *manger* lesson counts only its other forms.
- Open for Jake: *quelque part* and *nulle part* reuse *part*, a spelling the learner knows from *il part*. Unit 4 counts each phrase as one new word, since *part* means "place" in them.
- For Unit 6: Unit 5 now teaches the conditional of *faire* and *aller*, so the Will and Would guide needs only the future first. Unit 5 teaches *raison*, *toute* and *pizza*: Essential Vocabulary drops *la raison*, Reading 6's table drops *toute*, and *commander une pizza* uses known words. *bœuf*, *porc* and *express* wait for Unit 6's ordering lessons. Reading 5's table teaches *dit* and *demande*, so the *dire* and *demander* lessons count each as known.
- For Units 7 to 12: Unit 5 now teaches the past with *avoir* for -er verbs. Unit 9 Lesson 4 loses *parlé*, *mangé*, *aimé*, *cherché*, *trouvé* and *hier*, and its rule card becomes review. Of its other participles, *travaillé*, *écouté* and *regardé* belong to verbs Unit 11 teaches, after Unit 9. Unit 9 Lesson 11 (passé composé or imparfait) covers what Unit 5's Which past? guide teaches. Unit 7 Lesson 1 loses *les gens*, Unit 9 Lesson 3 loses *autour*, and Unit 11 Lesson 8 loses *sud* and *nord*. Readings 7, 9, 10, 11 and 12 lose from their tables the words Unit 5 now teaches (*mieux*, *voyage*, *dernier*, *dernière*, *lumière*, *peintre*, *soleil*, *campagne*).
- For the plan of Units 13 to 19: these words are now taught in Unit 5 and must leave their planned lessons, or the plan check will find them taught twice: *soif* (Unit 14), *dîner* and *voyage* (Unit 15), *petit-déjeuner*, *déjeuner*, *repas*, *bouteille*, *tasse*, *envie*, *montagne*, *volontiers* and *préféré* (Unit 16), and *plutôt* (Unit 19). Unit 16 Lesson 4 (Setting the table) loses five of its twelve words and needs new fillers. Unit 13 Lesson 9 counts *adore* as known.
- Open for Jake: Reading 5's table holds ten words. Four more words in the story, *absinthe*, *absinthes*, *continue* and *favorite*, are spelled as in English and are glossed as cognates rather than counted. Counted, the table holds 14, and the fix is a line change in the approved story.
- For Unit 7: Unit 6 now teaches *comprendre* and all its forms (Lesson 4), so Unit 7 Lesson 4 teaches no new spelling and should be removed, its sentences becoming exercises. Reading 6's table teaches *apprendre* and *apprends*; Unit 7 Lesson 3 counts them as known and places *appris* with its verb. Unit 6 also teaches *dire*, *comme*, *mot*, *phrase*, *leçon* and *réponse*: Unit 7 Lesson 1's *on dit* and *les gens disent* use known spellings, Unit 7 Lesson 9 loses *la leçon* and *la réponse*, and Reading 7's table loses *mot* and *phrase*.
- For Units 8 to 12: *au début* and *à la fin* wait for Unit 8 Lesson 1. Unit 8 Lesson 6 loses *en retard*. *donne-moi* and *prends-le* wait for Unit 8 Lesson 12. Unit 9 Lesson 1 counts *comme* as known. Unit 9 Lesson 4 loses *demandé*, Lesson 5 loses *chance* and *devoirs*, Lesson 6 loses *pris*, *mis* and *compris* (*dit* is known from Reading 5), and Reading 9 loses *après-midi*, *film*, *commandé* and *parfait*. Unit 10 Lesson 5 loses *désolé*, Lesson 15 loses *occupé*, and Reading 10 loses *langue* and *heureuse*. Unit 11 Lesson 2 (*donner*) teaches no new spelling after Unit 6 and should be removed; its cards (*donner rendez-vous*, *donner raison*, *donner de l'argent*) become examples.
- For the body: *main*, *tête*, *yeux*, *visage*, *corps*, *cœur* and *voix* now have no lesson. Unit 8's getting-ready lesson (*se laver les mains*, *le visage*) is the first that could use some of them. If no lesson in Units 7 to 12 takes them, the plan's Unit 16 body lesson (*avoir mal à*) must add them, since it assumes them known.
- Locked plan: Unit 6 Lesson 9 takes *cadeau* (with *cadeaux*). The plan of Units 13 to 30 holds it for Unit 15 (The wedding meal), and its additions place it in Unit 11 Lesson 1; that addition must drop it. No other Unit 6 word comes from the plan.
- For Unit 8: Lesson 1 (temporal words) loses *pendant*, *d'abord*, *ensuite* and *finalement* to Unit 7 Lesson 1. It keeps *puis* and *depuis* and takes *au début* and *à la fin* from the Ledger, so it needs fillers. *Pense !* in the commands lessons, and *ils se connaissent* and *vous vous comprenez* in the reciprocal lesson, use forms Unit 7 teaches. Reading 8's table loses *pose*, *questions*, *leçons* and *étudiants*.
- For Units 9 to 12: Unit 9 Lesson 2 loses *l'endroit*, Lesson 4 loses *j'ai étudié*, Lesson 6 loses *j'ai appris*, Lesson 10 loses *chaque* and Lesson 11 loses *d'habitude*. Unit 10 counts *possible*, *si* and every form of *savoir*, *penser* and *croire* as known; Lesson 10 loses *probablement*, and *su* is placed in Lesson 8. Reading 9 loses *pensé*, Reading 10 loses *quartier*, *magnifique* and *étudiants*, and Reading 11 loses *plusieurs*, *région*, *sciences*, *mémoire* and *questions*. Unit 12 Lesson 10 (embedded questions) counts *je ne sais pas* and *tu sais pourquoi…* as known.
- For the body: Unit 7 Lesson 3 teaches *cœur* through *par cœur*. The body words left without a lesson are *main*, *tête*, *yeux*, *visage*, *corps* and *voix*.
- Locked plan: the plan's Unit 13 lesson on *ce que* and *ce qui* lists *en fait*, which Unit 7 Lesson 12 teaches (the written Unit 7 already did); that lesson must drop it. Unit 13 also teaches *si* + present, and Reading 7 uses it four times (*Si on ne pose pas de questions, on ne pense pas*). Unit 7 Lesson 7 teaches the word *si* and shows that it means "if", so Unit 13 adds the pattern and no word. The plan's additions place *avis* in Unit 8 *s'appeler*; Unit 7 Lesson 9 teaches it, and that addition must drop it. No Unit 7 word is taken from the plan of Units 13 to 30.
- Open for Jake: Unit 7 Lesson 6 (Questions and ideas) teaches *poser une question* whole, with two forms of *poser*, in a lesson about nouns. It is taught as a chunk, and no verb lesson takes it as a filler. The other forms of *poser* wait for a lesson that needs them.
- Open for Jake: the future beyond *être* and *avoir* is taught by the Will and Would guide (*je parlerai*, *je mangerai*, *je ferai*, *il fera*, *j'irai*, *il ira*, *je pourrai*, *on verra*) rather than by lessons. A lesson for each verb's future would add about 30 forms to Unit 6; the other future forms are placed where a later lesson first needs them.
- For Unit 9: the reflexive past moves in from Unit 8. Place it after Lessons 7 and 8 (the past with *être*) and before the past-with-*être* guide, which can then gather movement verbs and reflexive verbs in one rule. Its nine participles, with their -e and -s forms, come to well over 12 spellings, so it needs two lessons or more. Reading 9 uses *je me suis réveillé* and *je me levais*. Unit 9 Lesson 1 counts *parce que* as known, from Reading 8's table. Reading 9 loses *vers*, *minutes*, *depuis*, *parce que* and *tu sois*. Reading 8's table teaches *rentre* only; Lesson 7's *je suis rentré(e)* still needs *rentrer*'s other forms, or a lesson of its own. Lesson 2 teaches *assis*, and no lesson teaches *s'asseoir*.
- For Units 10 to 12: Unit 10 counts *sois*, *sage*, *peur*, *attention*, *cheveux* and *depuis* as known. Lesson 1 loses *je sois* and *tu sois*, Lesson 3 loses *sage*, Lesson 12 loses *cheveux*, and Reading 10 loses *courage*, *soyons* and *depuis* (*j'aie* is spelled like the command *aie*). Unit 11 Lesson 6 counts *écoute*, *écoutez*, *regarde* and *regardez* as known, and Lesson 8 loses *jusqu'à* and *à cinq minutes*. Unit 12 Lesson 1 loses *les oiseaux* and keeps *un oiseau*; Reading 12 loses *jusqu'à*.
- For the body: Unit 8 now teaches *main*, *mains*, *tête*, *visage*, *cheveux*, *yeux* and *voix*. *corps* still has no lesson. The plan's Unit 16 body lesson (*avoir mal à*) can count the others as known.
- Locked plan: Unit 8 Lesson 7 takes *prêt* (with *prête* and *prêts*) from the plan's Unit 14 lesson on *essayer de*, *oublier de* and *décider de*; that lesson must drop it. Two Unit 8 spellings match plan words: *inquiète* (Lesson 14, from *inquiéter*) is also the feminine of *inquiet* (Unit 17), and *montre* (Lesson 14, "show") is spelled like *une montre* (Unit 17, "a watch"). No other Unit 8 word comes from the plan of Units 13 to 30. *longtemps*, *quart*, *minuit*, *prénom*, *enchanté*, *réveil*, *douche*, *dent* and the plan's clothes would fit Unit 8, and are left in the plan.
- Open for Jake: Lessons 12 and 14 teach commands of verbs that have no lesson yet, taught whole as chunks: *Écoute ! Écoutez ! Regardez ! Répète ! Répétez !* and *Excuse-moi ! Ne t'inquiète pas ! Montre-moi !*. They are what a learner hears most in class and at home. *écouter* and *regarder* get their full lesson in Unit 11; *répéter*, *excuser*, *s'inquiéter* and *montrer* wait for a lesson that needs them.
- Open for Jake: Lesson 14 (Commands with pronouns) teaches four new spellings. The lesson's weight is the pattern, which turns every reflexive verb of the unit into a command (*Lève-toi ! Dépêche-toi ! Amuse-toi bien !*).
- For Unit 10: Unit 9 now teaches *eu*, *été*, *vu*, *voulu*, *pu*, *dû*, the participles of *aller*, *partir*, *venir*, *revenir*, *sortir* and *rentrer* with their -e and -s forms, 19 reflexive participles, and 20 imperfect forms (Lessons 14 and 15). Unit 10 counts them as known. Lesson 8 (*si j'avais su*) counts *venu* and *pu*, Lesson 9 (*j'avais déjà…*) counts *parti*, *partie* and *vu*, and Lesson 15 loses *fatigué*. Reading 10 counts *grâce à* as known. Lesson 9's *il avait déjà commencé* needs *commencer*, which has no lesson in Units 1 to 9; Reading 9's table glosses *commencé* only. *commencer* takes *à* + a verb, and the plan's Unit 17 assumes the verb known, so it should get its own lesson in Unit 10 or soon after. *devenir* is listed in Reading 10 and has no lesson; *devenu* waits for it.
- For Units 11 and 12: Lesson 1 of Unit 11 teaches *né*; Lesson 4 counts *dormir* as known from Reading 9's table and teaches *travaillé*; Lesson 6 counts *fenêtre* as known and teaches *écouté* and *regardé*; Lesson 7 teaches *arrivé* and *resté* and counts *restés* as known; Lesson 8 loses *au coin de*, *à côté de* and *en face de*. Unit 12 Lessons 1 and 3 and Reading 12 lose *la pluie*, and Lesson 3 teaches *tombé* with *tomber*. *jouais* waits for *jouer*.
- Still without a lesson after Unit 9: *entrer*, *monter*, *descendre*, *mourir*, *retourner*, *s'asseoir* and *commencer*. The plan of Units 13 to 30 assumes *une entrée* and the verbs that take *être*; Units 10 to 12 are the place for the most common of them.
- Locked plan: Unit 9 Lesson 5 takes *surprise* from the plan's Unit 16 Lesson 12; that lesson must drop it. Reading 9 uses *Quelle surprise !*, so the word cannot wait. Reading 9's table glosses *entrée* (*elle est entrée*), spelled like the noun *une entrée* in the plan's Unit 16 Lesson 3. *coup* (Lesson 16) is spelled as in Unit 13's *du coup*, which counts it as known. No other Unit 9 word comes from the plan of Units 13 to 30. *bord* and *lendemain* come from the plan's additions for Unit 9's own modules, and *choix* from its addition for Unit 12 Lesson 4, which must drop it. *étage*, *immeuble*, *voisin*, *heureusement*, *debout*, *concert*, *théâtre* and *longtemps* would fit Unit 9, and are left in the plan.
- Open for Jake: Lessons 7, 8, 11, 12, 14 and 15 teach forms of verbs the learner owns, with no filler nouns. Their weight is a pattern applied to every verb the learner knows; each has 8 to 11 new spellings.
- Open for Jake: *arbre* is counted as known, because the Colours page, a Reference page that opens its words, lists *un arbre*. Reading 9 and Lesson 2 use it. If Reference pages do not count as teaching, Lesson 2 takes *arbre* as a tenth word.
- For Unit 11: Unit 10 Lesson 2 now teaches *arriver*, *arrivé*, *arrivée* and *arrivés*. Lesson 7 (wait, arrive, stay) loses *arriver* and keeps *attendre* and *rester*, which should each get their own lesson. Reading 10's table teaches *rester*, *regardais* and *vécu*: Lesson 7 counts the infinitive *rester* as known, Lesson 6 counts *regardais*, and Lesson 4 counts *vécu*. Lesson 8 (directions) counts *continue* and *continuez* as known, from Unit 10 Lesson 20; *tourne* and *tournez* still have no verb lesson. Reading 11 loses *rapidement* and *facilement*. Unit 11's exercises can use *aider*, *essayer*, *réussir*, *commencer*, *finir*, *perdre*, *continuer*, *devenir* and *arriver*, and every frame with *que*.
- For Unit 12: Lesson 2 (movement verbs) counts *marcher* as known, from Reading 10's table. Lesson 11 counts *essayer* as known, and Lesson 12 counts *il faut que*, *fasse* and *partes*. Reading 12 counts *devient* and *deviennent* as known, from Unit 10 Lesson 10. Lesson 1's *lent*, *lente* and *rapide* stay new; Unit 10 teaches *rapidement* only. If Reading 10 keeps *marchent* and *brillaient*, Lessons 2 and 3 count them as known.
- Still without a lesson after Unit 10: *entrer*, *monter*, *descendre*, *mourir*, *retourner*, *s'asseoir*, *regretter*, *douter*, *rêver*, *changer*, *acheter*, *voyager*, *pratiquer*. The plan's Unit 14 lesson on -re verbs counts *descendre* as known, so Unit 11 or 12 should give it a lesson. *malade*, *aient*, *serions*, *seriez*, *aurions* and *auriez* wait for the first lesson that needs each.
- Open for Jake: Reading 10's table cannot fit. After Units 1 to 10, 18 words in the story are untaught; the table holds 10 (*rester*, *regardais*, *marcher*, *rêver*, *change*, *sauras*, *saura*, *vécu*, *renoncerais*, *retrouvé*). The other eight (*achèterais*, *voyagerais*, *adorent*, *marchent*, *brillaient*, *sens*, *existe*, *soutiennent*) each sit in one line. The story can change those eight lines, each with a fix built from taught words (listed under Unit 10), or this table can hold 18 words. Giving *marcher*, *rester* and *regarder* their lessons in Unit 10 would still leave the table over.
- Open for Jake: Unit 10 has 22 lessons before its reading, the most of any unit. Nine are verb lessons, because Reading 10 uses those verbs and the plan of Units 13 to 30 counts eight of them as known. Splitting the unit in two would need a second approved reading.
- Open for Jake: five words are taught whole inside a frame rather than in a verb lesson: *regrette* (*je regrette que*, Lesson 14), *doute* (*je doute que*, Lesson 15), and *réparer*, *construire* and *nettoyer* after *faire* (Lesson 22). Each is the phrase a learner hears; the verbs *regretter* and *douter* have no lesson.
- Open for Jake: Lessons 17 (*pour que*, 4 new words), 18 (*bien que*, 3) and 22 (*faire* + a verb, 4) teach few new spellings. Their weight is a frame that wraps every sentence or verb the learner owns. Lesson 6 (6 words) and Lesson 16 (*aider*, 6) sit at the floor.
- Open for Jake: the Unit 9 guide names *arriver* and *arrivée* for recognition; Unit 10 Lesson 2 counts both as new. Reading 5 glosses *continue* as a cognate; Lesson 20 counts it as new. *aide* is counted as known, from the noun in Unit 6 Lesson 7 (*demander de l'aide*).
- Locked plan: Unit 10 takes no word from the plan's lessons for Units 13 to 30. It takes words from the plan's additions for Units 1 to 12 (*invité*, *aventure*, *journaliste*, *carrière*, *patient*, *avocat*, *ordinateur*, *dommage*, *plan*, *exemple*, *exactement*, *ménage*, *lessive*, *concours*); each addition must drop its word. *arrivée* (Lesson 2) is spelled like *l'arrivée* in the plan's Unit 17 travel lesson. The plan's Unit 16 body lesson teaches *se faire* + a verb, and must add *couper* and *examiner*, which leave Unit 10 with it. The plan's Unit 15 lessons on the pluperfect with *être* and the past conditional take *j'étais déjà parti*, *elle était déjà partie* and *je serais venu*; Unit 10 shows *si j'avais su* and *je serais venue* as phrases only. The plan's Unit 14 lessons count *finir* and *perdre* as known, its *essayer de* lesson counts *essayer*, and its Unit 17 counts *commencer*, *continuer*, *réussir*, *aider* and *arriver*; Unit 10 now teaches all of them. *absolument*, *heureusement*, *doucement*, *occasion*, *prudent*, *vaisselle*, *métier*, *réunion* and *concert* would fit Unit 10, and are left in the plan.
