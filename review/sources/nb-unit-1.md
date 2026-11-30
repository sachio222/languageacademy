# Norwegian for English speakers: Unit 1, planned by the Language Academy method

Units 1 and 2 now exist in three versions, and the method recommends version C, the last. Version A, the plan in this file that Jake approved, passes Unit 1's acceptance run against the LearnNoW textbook order under all four ways the run costs study time, and fails Unit 2 under one of them, the one with no fixed cost a lesson. Version B teaches A's lessons in the order of the largest gain in sentences per study minute, each lesson costed at the most it takes under any of the four; it passes Unit 2 and fails Unit 1 under that one variant. Version C teaches *kan*, *vil*, *må* and *skal* together in Lesson 7, right after the lessons Jake approved, lists in each lesson only the forms its sentences say, and orders the rest as B does. Over the 16.6 study hours of both units a learner on C can say 162,978 sentences on average (J), against 152,863 on B, 138,214 on A and 97,752 on the textbook order. C passes Unit 2 under all four variants and fails Unit 1 under the no-fixed-cost variant (0.87 of the textbook order; B 0.83), because the lessons it brings into Unit 1 bring their textbook chapters into Unit 1's comparison, and the textbook teaches those early. Counted on the same words and patterns, a learner on C can say more sentences than a learner on A or B at the end of each version's Unit 1 and at the end of Unit 2, under every way of costing time: 1.18 to 1.40 times as many as on A, 1.05 to 1.24 times as many as on B. No version passes every check of both units. Versions B and C, with each lesson that moved and why, are in the sections "Version B" and "Version C" at the end of this file; version A below is unchanged.

This plans the whole of Unit 1 of a Norwegian (Bokmål) course for English speakers, built only from the method in `PLANNING-METHOD.md`, so that Jake can judge whether the method carries over from French. It replaces `norwegian-lessons-1-5.md`, which Jake approved on 2026-11-29 with two rulings: teach all three genders (*en*, *ei*, *et*), and treat cognates as words heard, since the app plays every word aloud. The method scores a plan by S, the number of sentence shapes a learner can build from the verbs, patterns and words taught so far. By that count, a learner who finishes Unit 1, after about 12.3 study hours, can build 77,552 sentence shapes. Of those, 70,018 depend on Lesson 4, a guide to Norwegian words an English speaker already knows by ear, and no English speaker has yet listened to that list.

The acceptance run accepts this Unit 1 (stage (c) of the any-language design, 2026-11-30). Rerun from the course repository on a Norwegian language pack, it takes its costs from the course's recipe time constants: the plan reaches the end of Unit 1 after 8.0 study hours with 79,440 sentence shapes, and its average over those hours (J) is 29,031, against 16,563 for the LearnNoW textbook order of the same words and patterns (1.75 times as many) and 25,952 for the Duolingo order. The plan is faster under all four cost variants. The run also feeds it two orders it must reject, and it rejects both: the textbook order given as the plan does not beat the textbook order (15,989 against 16,179), and a shuffled order falls below it (13,382 against 14,379). Every lesson fits in 35 first-pass minutes. These are the numbers since both outside orders were completed from their whole sources on 2026-11-30: every word of LearnNoW's twelve chapter vocabularies and of the Duolingo skills 1 to 62 now has its place, and every grammar item LearnNoW's chapter lists name sits at its chapter. Before that, the textbook order averaged 18,453 (1.57) and the Duolingo order 24,703; the textbook order now teaches *liker å* in its chapter 6 and *i dag* in its chapter 10, later than the frequency rule had put them. The first run that day failed; three changes stand between the two. The run now counts the 101 words of the Lesson 4 guide as known from the start in every compared order, as it counts French cognates, so the guide costs its 10 reading minutes. The textbook order takes its words from LearnNoW's own chapter vocabulary lists, chapter by chapter, where it took them from a frequency list. Norwegian word ids keep æ, ø and å, so *skål* and *skal* stay apart. The run's hours are shorter than this plan's hand count of 12.3 because its costs are the recipe constants, not costs fitted on written French lessons, and its S is 2.4% higher because it counts every known adverb and adjective in a slot. Where its numbers differ from the hand count below, the run's are quoted beside them. Run record: `content/nb/orders/predictions.md` and `EXPECTED.txt` in the course repository; `node scripts/plan/accept/verify.mjs nb` reruns it.

The unit follows Ingrid Haugen, a young woman from Bergen, through a weekend at her family's cabin by a fjord. By its end a learner can introduce themselves and their friends, say what people have, like, want, can and must do, ask who, what, where, when and how, count to ten, talk about the weather, and plan a day at the cabin together.

What was checked, and how:
- Every example sentence, and every line of the reading, was checked word by word against the words its lesson and earlier lessons teach, the guide's list, the reading's table and the cast's names: a script reads this file, splits each Norwegian example into words and tests each one. I also read each sentence. Neither found an untaught word. The same script builds the reuse table.
- First-pass minutes are the acceptance run's (`accept.mjs nb ... --lessons`), from the recipe constants Norwegian copies from French. The hand count's estimates were 4 minutes higher for Lessons 2, 5 and 10 (35, 34, 35) and 1 lower for Lesson 9 (30): the run adds the Verb forms step only where a lesson lists two or more forms of one verb besides its infinitive, and those three list one each.
- Study minutes use the costs the acceptance run fitted on written French lessons: 29.2 minutes a lesson, 2.58 a new word or form, 1.37 a new pattern, 10 a guide, and 54.5 for a unit's reading, practice set and exam together. These are French numbers, used here as working numbers.
- S was counted by a script that applies the slot rules in the "Sentence count" section, after each lesson. The same script tried every remaining lesson at each step and confirms that each lesson is the one with the largest gain per study minute.
- Noun genders for *lampe*, *melk*, *suppe*, *tid* and *ku* were checked in Bokmålsordboka (ord.uib.no), each tagged both masculine and feminine.
- Five culture notes were looked up on 2026-11-29: the holiday-home figure (SSB), the right to roam (Miljødirektoratet), *påskekrim* (Dagbladet), English proficiency (EF EPI) and Bergen's rainfall (Bergen kommune). The others name a source a reviewer can check but were not looked up in this session.
- The two outside orders come from named web pages, retrieved on 2026-11-29, and were counted by the same script and rules.

What is not checked:
- When this plan was made no Norwegian language pack existed. The pack built on 2026-11-30 holds every word, form, gender and pattern of this unit and passes the pack check (`pack-check nb`); its genders, forms and patterns are a model's work, and no native speaker has checked them.
- No native speaker has reviewed any sentence, form, gender or culture note.
- No English speaker has listened to the guide's words to test whether they are recognised by ear.
- The Duolingo order comes from a third-party mirror that shows no date.
- No prediction was written before the counts in this version, so none of its numbers has a HIT or MISS line. The two predictions written before the checks are in "Predictions".

Two kinds of minutes appear below. First-pass minutes are the time to go through a lesson once, and every lesson must fit in 35 of them. Study minutes add the reviews, and they time S only.

## Plan

| Lesson | Title | New words and forms, every form counted | Patterns | Count | First pass (run) | Study minutes (hand count) | Study minutes (run) |
|---|---|---|---|---|---|---|---|
| 1 | Warm-up: words you already know | hei, ja, nei, takk, skål, ski, fjord, troll, viking | none | 9 | 27 | 52.4 | 31.0 |
| 2 | *være*: I am, you are | være, er, jeg, du, han, hun, vi, dere, de, det, her, fra | subject pronoun + verb; yes/no question with the verb first | 12 | 31 | 62.9 | 40.0 |
| 3 | *en*, *ei* and *et*: first nouns | en, ei, et, den, og, ikke, hytte, by, bil, venn, jente, gutt, barn, hus | *en*/*ei*/*et* + noun, by gender; *det er* + noun or adjective; *ikke* after the verb | 14 | 35 | 69.4 | 45.2 |
| 4 | Guide: Norwegian words you already know by ear | 52 nouns with *en*, *ei* or *et*, 20 adjectives and 29 verbs, listed under Lesson 4 | none | guide, 101 | 10 | 10 | 10.0 |
| 5 | *ha*, and the present of every verb | ha, har, bra, tid, nå, hva, hvor, kommer, liker, drikker | present = infinitive + *-r*; question word + verb; *ha det* | 10 | 30 | 59.1 | 40.2 |
| 6 | Guide: Letters and sounds | none; teaches the sound rules listed under Lesson 6 | none | guide | 10 | 10 | 10.0 |
| 7 | More than one: plurals | biler, jenter, hytter, gutter, venner, byer, hunder, katter, mange, noen | plural *-er*, and no ending on short *et* nouns | 10 | 29 | 56.4 | 34.9 |
| 8 | *kan* and *vil*: can and want | kan, vil, gjerne, sammen, også, tur, kveld, litt, i, på | *kan* + verb; *vil* + verb; *i dag*, *i morgen*, *i kveld* | 10 | 30 | 59.1 | 42.7 |
| 9 | The cabin, the fjord: *bilen*, *hytta*, *huset* | der, dette, ved, hytta, huset, bilen, fjorden, jenta, gutten, byen, kaffen | definite suffix *-en*, *-a*, *-et*; *dette er* + noun | 11 | 31 | 60.3 | 38.8 |
| 10 | Everyday verbs, and what you like to do | snakke, snakker, spise, spiser, lese, leser, bo, bor, jobbe, jobber, å, norsk, engelsk | *liker å* + verb | 13 | 31 | 64.1 | 38.7 |
| 11 | *må*, and when | må, snart, først, så, hjem, når, hvem, hvordan, middag | *må* + verb; time word first, verb second | 9 | 28 | 55.2 | 37.5 |
| 12 | Big, nice, warm: adjectives and weather | fin, fint, stor, stort, varmt, kaldt, godt, veldig, vær, været | adjective before a noun, by gender; *-t* after *et* nouns and *det* | 10 | 30 | 57.7 | 62.5 |
| 13 | Numbers 1 to 10 | to, tre, fire, fem, seks, sju, åtte, ni, ti, år | *hvor mange* | 10 | 29 | 56.4 | 34.9 |
| 14 | Guide: The verb comes second | none; gathers the word-order rules of Lessons 2, 5 and 11 | none | guide | 10 | 10 | 10.0 |
| 15 | Reading 1: Velkommen til hytta! | table: velkommen, til, men | | 3 | about 9 | | 3.8 |
| 16 | Unit 1 Practice: situations at the cabin; teaches nothing | none | | | under 35 | |  |
| 17 | Unit 1 Exam: 30 items in 25 minutes on introducing people, asking, planning the day and the weather | none | | | 25 | |  |

Total: 683.0 study minutes for Lessons 1 to 14, plus 54.5 for the reading, practice set and exam: 737.5 minutes, 12.29 hours. The run charges 480.2 minutes, 8.0 hours: 476.4 for Lessons 1 to 14, which include the 25.0 minutes it charges for a reading, practice set and exam with Lesson 12, the tenth teaching lesson, and 3.8 for the reading's word table. Names are glossed and not counted, as the French plan glosses *Café de la Paix*: Ingrid, Magnus, Sofie, Henrik, Bamse (a dog), Bergen, Oslo, Tromsø, London and *Norge* (Norway). *en*, *ei* and *et* also mean "one", so Lesson 13 starts at *to*.

Cast and setting. The lead is Ingrid Haugen, late twenties, from Bergen, fair-haired and quick to laugh. Her friend Magnus is from Tromsø and brings his old dog Bamse. Sofie and Henrik come from Oslo with their two children. The unit takes place over a Saturday at the Haugen family's cabin by a fjord: arriving, coffee, a hike, a cold swim and dinner.

## Lesson 1: Warm-up: words you already know

Place: the method opens every course with words the learner already holds from common knowledge, and never re-plans that lesson. Jake approved this one. S stays at 0, since no verb is known yet.

Each word, and why it qualifies: *hei* is Norway's everyday hello and sounds like English "hey"; *ja* is known from German and Scandinavian film and television; *nei* sounds like "nay", the weakest of the nine, kept because it pairs with *ja*; *takk* shares its root with "thank" and is the first word most visitors learn; *skål* is the Scandinavian toast, which English writes "skol"; English took *ski* and *fjord* from Norwegian (Merriam-Webster, etymologies); *troll* is the creature of Norwegian folk tales, spelled as English spells it; and Norwegian spells *viking* the same way.

Left out: *slalåm* (English "slalom" comes from it, but the word is rare in daily speech), *hygge* (English took it from Danish; Norwegians mostly say *kos* and *koselig*) and *uff da* (Norwegian-American). Young Norwegians greet each other with *halla*; it is shown for recognition and never asked for.

- (1a) *Hei!* Hi!
- (1b) *Hei, hei!* Hi there! (also a casual goodbye)
- (1c) *Takk!* Thanks!
- (1d) *Ja, takk!* Yes, please!
- (1e) *Nei, takk.* No, thank you.
- (1f) *Skål!* Cheers!
- (1g) *Ski? Ja, takk!* Skiing? Yes, please!
- (1h) *Troll? Nei, takk!* Trolls? No, thanks!

Culture note: *ski* is said "shee" in Norwegian, and Norwegians say they *går på ski*, "go on skis", where English says "go skiing".

After it, the learner can greet, thank, accept, refuse and toast, and knows four words of the country by name.

## Lesson 2: *være*: I am, you are

Place: S needs a verb the learner can put in a sentence, and *være* (to be) gives the most sentences for the fewest words. Norwegian has one present form for every person, *er*, so the verb costs two spellings, *være* and *er*. French *être* costs seven (*être*, *suis*, *es*, *est*, *sommes*, *êtes*, *sont*), which is why French Unit 1 needs a pronoun lesson and an *être* lesson, while here the pronouns and the verb fit one lesson. S goes from 0 to 2. Fillers: *her* and *fra* give *er* a place and an origin to point at, the first two things people say on meeting. The yes/no question needs no new word: the verb comes first (*Er du her?*), the first case of Norwegian verb-second word order.

- (2a) *Hei! Jeg er Ingrid.* Hi! I'm Ingrid.
- (2b) *Jeg er fra Bergen.* I'm from Bergen.
- (2c) *Er du fra Norge?* Are you from Norway?
- (2d) *Nei, jeg er fra London.* No, I'm from London.
- (2e) *Magnus er her. Han er fra Tromsø.* Magnus is here. He's from Tromsø.
- (2f) *Vi er fra Norge.* We're from Norway.
- (2g) *De er fra Oslo.* They're from Oslo.
- (2h) *Takk, Magnus! Skål!* Thanks, Magnus! Cheers!

Culture note: Norwegians say *du* to almost everyone, a doctor, a manager or a stranger in a shop. A polite *De* exists, but it is rarely heard today.

After it, the learner can say who is here and where people come from, and ask both as questions.

## Lesson 3: *en*, *ei* and *et*: first nouns

Place: with one verb known, the next largest gain is a slot that holds nouns. *en*/*ei*/*et* + noun multiplies every verb phrase by every known noun, and *det er* + noun turns each noun into a sentence of its own. S goes from 2 to 51. Gender: every noun is taught with its article in its row: *en* for masculine nouns, *ei* for feminine and *et* for neuter. *den* refers back to an *en* or *ei* noun, and *det* to an *et* noun, so *den* is taught here with the choice it depends on. The cards of *ei* nouns note that Bokmål also allows *en* for them (*en jente*), so a learner who hears both is not confused. Two nouns here are feminine, *ei hytte* and *ei jente*; the textbook lists *jente (ei)* and Duolingo teaches *jenta*. Fillers: the nouns of Ingrid's weekend, chosen because later lessons reuse every one: *hytte*, *by*, *bil*, *venn*, *jente*, *gutt*, *barn*, *hus*. *og* joins two nouns. *ikke* is one word that adds a verb-slot pattern (*Det er ikke en bil*), and the lesson has room for it.

- (3a) *Det er en fjord.* That's a fjord.
- (3b) *Det er ei hytte.* It's a cabin.
- (3c) *Det er ikke et hus, det er ei hytte.* It's not a house, it's a cabin.
- (3d) *Er det et troll? Nei, det er et barn!* Is that a troll? No, it's a child!
- (3e) *Magnus er en venn fra Tromsø.* Magnus is a friend from Tromsø.
- (3f) *Han er en viking!* He's a Viking!
- (3g) *Bergen er en by.* Bergen is a city.
- (3h) *Er det en bil? Ja, den er her.* Is that a car? Yes, it's here.
- (3i) *Det er ei jente og en gutt.* It's a girl and a boy.

Culture note: Norway has more than 400,000 holiday homes, most of them *hytter*, cabins in the mountains, in the forest or by the sea (Statistics Norway, SSB, fritidsbygg statistics).

After it, the learner can name things, say what something is and is not, and point back to it with *den* or *det*.

## Lesson 4: Guide: Norwegian words you already know by ear

Place: after *en*, *ei* and *et*, so each word is given with its gender, and before Lesson 5, whose *-r* rule makes this guide's 29 verbs usable at once. The method counts what a guide teaches from its position, as the French plan counts its cognate guide. S goes from 51 to 263.

What the guide teaches: words an English speaker recognises when they hear them. Every card has the speaker button, and the learner listens before reading. Words were chosen by sound and meaning, not by spelling: *melk*, *brød*, *hånd* and *kjøkken* look unlike "milk", "bread", "hand" and "kitchen", but are heard as them. Lesson 6 then explains the letters that hide the likeness.

- Nouns with *en*: film, buss, taxi, pizza, banan, sjokolade, kafé, restaurant, park, bank, student, telefon, kaffe, te, vin, salat, fisk, katt, hund, sko, hatt, båt, sommer, vinter, dag, morgen, arm, sofa, kopp, mann.
- Nouns with *ei*: melk, suppe, natt, hånd, kake, lampe, bok, mus, ku.
- Nouns with *et*: hotell, problem, teater, museum, land, navn, glass, program, brød, eple, egg, skip, kjøkken.
- Adjectives: god, ny, varm, kald, lang, ung, rik, fri, full, perfekt, populær, moderne, normal, interessant, fantastisk, glad, grønn, brun, blå, rød.
- Verbs, as infinitives: komme, drikke, finne, hjelpe, svømme, synge, danse, vinne, sende, starte, stoppe, åpne, se, høre, like, smile, bake, vaske, drømme, studere, parkere, trene, sjekke, ringe, lande, koste, takke, sitte, gå.
- Endings, heard for recognition and counted nowhere: *-sjon* is "-tion" (*stasjon*), *-tet* is "-ty" (*universitet*), *-isk* is "-ic" (*typisk*). False friends: *time* is an hour, *gift* means married, *fart* is speed, *rar* is strange, and *barn* (Lesson 3) is a child. *skip* sounds like "ship" and means it.

- (4a) *Det er en restaurant.* It's a restaurant.
- (4b) *Er det et hotell? Ja, og det er moderne.* Is that a hotel? Yes, and it's modern.
- (4c) *Det er en fantastisk film.* It's a fantastic film.
- (4d) *Det er ikke en katt, det er en hund!* It's not a cat, it's a dog!
- (4e) *Hun er en fantastisk student.* She's a fantastic student.
- (4f) *Er det sjokolade? Ja, takk!* Is that chocolate? Yes, please!
- (4g) *Er det ei kake? Ja, og et eple!* Is that a cake? Yes, and an apple!
- (4h) *Det er perfekt!* That's perfect!

Culture note: English holds words the Vikings brought from Old Norse, among them "sky", "egg" and "window", from *vindauga*, "wind eye" (Online Etymology Dictionary). Norwegian grew from the same Old Norse.

After it, the learner recognises 101 more words when they hear them, and can say what dozens of everyday things are.

## Lesson 5: *ha*, and the present of every verb

Place: Norwegian builds the present of a regular verb by adding *-r* to the infinitive, and the form is the same for every person: *ha*, *har*; *komme*, *kommer*. One rule makes *ha* and the guide's 29 verbs usable at once, so the known verbs rise from 1 to 31, and S goes from 263 to 8,254. French needs five new spellings for each *-er* verb (*parle*, *parles*, *parlons*, *parlez*, *parlent*); Norwegian needs one. *ha* is the model because it is regular and, after *være*, the verb people use most. Fillers: *tid* gives *ha* its most common object (*Har du tid?*). *bra* gives *Ha det bra* (bye) and *Jeg har det bra* (I'm fine). *nå* (now) answers when. *hva* and *hvor* come here because one question-word pattern takes all 31 verbs; the question word comes first and the verb second. *kommer*, *liker* and *drikker* show the rule on three guide verbs and are counted as forms.

- (5a) *Har du ei hytte? Ja, og den er perfekt!* Do you have a cabin? Yes, and it's perfect!
- (5b) *Har du tid? Nei, ikke nå.* Do you have time? No, not now.
- (5c) *Hvor kommer du fra? Jeg kommer fra Bergen. Det er en fantastisk by!* Where are you from? I'm from Bergen. It's a fantastic city!
- (5d) *Hva drikker du? Kaffe, takk!* What are you drinking? Coffee, please!
- (5e) *Jeg har det bra, takk.* I'm fine, thanks.
- (5f) *Har du ski? Ja, de er her.* Do you have skis? Yes, they're here.
- (5g) *Vi har et hus og en bil.* We have a house and a car.
- (5h) *Kommer dere? Ja, vi kommer!* Are you coming? Yes, we're coming!
- (5i) *Har du barn? Ja, ei jente og en gutt.* Do you have children? Yes, a girl and a boy.
- (5j) *Jeg har en venn fra Tromsø, og han liker troll!* I have a friend from Tromsø, and he likes trolls!
- (5k) *Ha det bra!* Bye! (word for word: have it good)

Culture note: Norwegian has no everyday word for "please". *Takk* does the job when ordering (*Kaffe, takk*), and *vær så snill* is kept for a real favour. *Ha det bra*, "have it good", is the everyday goodbye, often cut to *Ha det!*

After it, the learner can say what anyone has, likes, drinks or does with any of 31 verbs, deny it, and ask what, where and whether.

## Lesson 6: Guide: Letters and sounds

Place: right after the learner has heard the guide's words and used three of them, so the spellings that looked strange get their explanation. Sounds fill no slot, so S stays at 8,254; the guide costs 10 minutes. What it teaches counts as taught from here: each rule below, with the taught words that show it, and the cards keep the speaker button.

- Vowels: *å* sounds like "aw" in "saw" (*skål*, *båt*, *hånd*, *gå*, *åpne*); *ø* like the vowel of "fur" with rounded lips (*brød*, *høre*, *svømme*); *æ* like "a" in "bad" (*være*); *y* like "ee" with rounded lips (*by*, *ny*, *synge*); *o* is often "oo" (*sko*, "shoe"; *bok*, "book"; *god*).
- Consonants: *j* sounds like English "y" (*jeg*, said "yai"; *ja*; *fjord*); *sk* before *i* or *y*, and *sj*, sound like "sh" (*ski*, "shee"; *skip*, "ship"; *sjokolade*, *sjekke*); *kj* sounds like the soft "h" of "huge" (*kjøkken*).
- Silent letters: *h* before *v* and *j* (*hva*, *hvor*, *hjelpe*); *d* after *l*, *n* or a long vowel (*kald*, *land*, *hund*, *hånd*, *god*, *brød*, *glad*); *t* in *det* ("deh").
- Length: a double consonant makes the vowel before it short (*takk*, *katt*, *natt*, against the long vowel of *dag*).
- *æ*, *ø* and *å* are the last three letters of the Norwegian alphabet, after *z*.

After it, the learner can link the spelling of each word they know to the sound they heard, and sound out new words close enough to recognise them.

## Lesson 7: More than one: plurals

Place: the largest gain per study minute at this point (see "Why each lesson is where it is"). One rule, add *-er*, gives every known noun a plural, and the plural pattern adds the 65 known nouns to K a second time. S goes from 8,254 to 16,314. Short *et* nouns take no ending (*hus*, *barn*, *troll*), and *ski* keeps its form too, so these are already plurals the learner can say. Plural forms are counted where they are listed; the plurals of guide nouns are known by the rule and charged where a later table lists them. Fillers: the plurals of the nouns the next lessons use (*biler*, *jenter*, *hytter*, *gutter*, *venner*, *byer*) and of the two pets (*hunder*, *katter*), with *mange* (many) and *noen* (some, someone), the two words people put before a plural.

- (7a) *Vi har mange venner.* We have lots of friends.
- (7b) *Det er mange hytter her.* There are lots of cabins here.
- (7c) *Liker du hunder? Ja, og katter!* Do you like dogs? Yes, and cats!
- (7d) *Bergen og Oslo er byer.* Bergen and Oslo are cities.
- (7e) *Har du noen venner her? Ja, mange!* Do you have any friends here? Yes, lots!
- (7f) *Det er noen jenter og gutter her.* There are some girls and boys here.
- (7g) *Det er mange biler her.* There are lots of cars here.
- (7h) *Er det troll her? Nei!* Are there trolls here? No!
- (7i) *Har dere ski? Ja, vi har mange ski.* Do you have skis? Yes, we have lots of skis.

After it, the learner can talk about more than one of anything they know.

## Lesson 8: *kan* and *vil*: can and want

Place: each of *kan* and *vil* takes the bare infinitive of every known verb (*Jeg kan komme*, *Vil du ha kaffe?*), as French *pouvoir* and *vouloir* do. Each has one present form, so the pair costs two spellings and adds 74 verb phrases (two frames that take 33 verbs each, and two new verbs for the four operators). S goes from 16,314 to 26,802. The dictionary forms *kunne* and *ville* are shown on the cards for reference and are not counted or asked, since no Unit 1 sentence uses them. Exception to "a verb gets its own lesson": *kan* and *vil* share one lesson. Each has a single form and they work the same way, so together they fill one lesson. Fillers: *gjerne* (gladly) makes the polite wish *Jeg vil gjerne* and the polite yes *Ja, gjerne!*. *i*, *på*, *tur* and *kveld* give the plans people make with these verbs (*gå på tur*, *i dag*, *i morgen*, *i kveld*), using *dag* and *morgen* from the guide. *sammen*, *også* and *litt* are the small words of making plans.

- (8a) *Vil du ha kaffe? Ja, gjerne!* Would you like some coffee? Yes, please!
- (8b) *Jeg vil gjerne se en fjord.* I'd like to see a fjord.
- (8c) *Vi kan gå på tur i morgen.* We can go for a hike tomorrow.
- (8d) *Kan noen hjelpe? Ja, jeg kan!* Can someone help? Yes, I can!
- (8e) *Vi kan synge og danse sammen.* We can sing and dance together.
- (8f) *Jeg kan ikke komme i dag.* I can't come today.
- (8g) *Hun vil også ha ei kake.* She wants a cake too.
- (8h) *Kan du være her i kveld?* Can you be here this evening?
- (8i) *Har du tid i dag? Litt!* Do you have time today? A little!
- (8j) *Kan vi se en film i kveld?* Can we watch a film this evening?

Culture note: *gå på tur*, going out for a walk or a hike, is a national habit, and the Outdoor Recreation Act of 1957 (*friluftsloven*) gives everyone the right to walk across uncultivated land, the right to roam (Norwegian Environment Agency, *allemannsretten*).

After it, the learner can say what anyone can or wants to do with any known verb, and make and turn down plans for today, tomorrow and this evening.

## Lesson 9: The cabin, the fjord: *bilen*, *hytta*, *huset*

Place: Norwegian puts "the" on the end of the noun: *-en* for *en* nouns (*bilen*), *-a* for *ei* nouns (*hytta*), *-et* for *et* nouns (*huset*). Like the plural, the rule adds every known noun to K once more. S goes from 26,802 to 40,140. Regular definite forms are known once the noun and the rule are taught, and are charged where a table first lists them. Fillers: the definite forms of the weekend's places and people (*hytta*, *huset*, *bilen*, *fjorden*, *byen*, *jenta*, *gutten*) and of the first thing anyone is offered (*kaffen*). *dette er* (this is) presents each of them, *der* (there) answers *her*, and *ved* (by) places the cabin by the fjord.

- (9a) *Vi er på hytta.* We're at the cabin.
- (9b) *Dette er hytta.* This is the cabin.
- (9c) *Hytta er ved fjorden.* The cabin is by the fjord.
- (9d) *Er kaffen her? Ja, den er der.* Is the coffee here? Yes, it's over there.
- (9e) *Fjorden er fantastisk!* The fjord is fantastic!
- (9f) *Jenta og gutten er på hytta.* The girl and the boy are at the cabin.
- (9g) *Hvor er huset? Det er i Oslo.* Where is the house? It's in Oslo.
- (9h) *Kaffen er god!* The coffee is good!
- (9i) *Magnus vil svømme i fjorden.* Magnus wants to swim in the fjord.
- (9j) *Kan du parkere bilen der?* Can you park the car there?

Culture note: Norwegians say *på hytta*, "at the cabin", and many spend Easter there. Easter is also crime season, *påskekrim*, when publishers and broadcasters bring out crime stories. The custom is usually traced to a 1923 advertisement for the novel *Bergenstoget plyndret i natt*, laid out like a news story. The novel was by Nordahl Grieg and Nils Lie, and Gyldendal ran the advertisement on the front page of Aftenposten (Dagbladet, "Ha en uhyggelig påske").

After it, the learner can talk about the particular cabin, car, fjord or person everyone means, and show them round with *dette er*.

## Lesson 10: Everyday verbs, and what you like to do

Place: once the present rule is known, regular verbs come in a group. Five common native verbs, *snakke* (speak), *spise* (eat), *lese* (read), *bo* (live) and *jobbe* (work), each with its present form, and *liker å* + verb, which takes every known verb. S goes from 40,140 to 55,476. Fillers: *norsk* and *engelsk* fill *snakke* at once (*Snakker du engelsk?*), and *å* is the infinitive marker that *liker å* needs. No fillers are verbs.

- (10a) *Snakker du engelsk? Ja, og jeg snakker litt norsk.* Do you speak English? Yes, and I speak a little Norwegian.
- (10b) *Jeg liker å lese.* I like reading.
- (10c) *Hvor bor du? Jeg bor i Bergen.* Where do you live? I live in Bergen.
- (10d) *Vi spiser på hytta i kveld.* We're eating at the cabin this evening.
- (10e) *Hun jobber i byen.* She works in town.
- (10f) *Liker du å bake? Ja, og jeg liker å spise kake!* Do you like baking? Yes, and I like eating cake!
- (10g) *Hva leser du? Ei fantastisk bok!* What are you reading? A fantastic book!
- (10h) *Jeg vil snakke norsk!* I want to speak Norwegian!
- (10i) *Jobber du i dag? Nei, ikke i dag!* Are you working today? No, not today!
- (10j) *Hun liker også å svømme.* She likes swimming too.

Culture note: Norway is in the "very high proficiency" band of the EF English Proficiency Index (second in the 2024 edition), and many Norwegians switch to English when they hear an accent. *Jeg vil snakke norsk!* asks them to stay in Norwegian.

After it, the learner can say where people live and work, what they speak, eat and read, and what they like to do.

## Lesson 11: *må*, and when

Place: *må* (must, have to) takes every known verb, like *kan* and *vil*, and a time word at the start of a sentence moves the verb in front of the subject: *I dag er vi på hytta*. Together they make the largest gain left. S goes from 55,476 to 68,478. Fillers: *snart*, *først* and *så* (soon, first, then) are the time words a plan needs, and each can start a sentence. *når*, *hvem* and *hvordan* complete the question words; they add no pattern, since Lesson 5's pattern takes any question word, but the learner needs them in their first conversation. *hjem* (home) follows *må* with no verb (*Jeg må hjem*). *middag* is dinner, the day's main meal.

- (11a) *Når kommer du? Snart!* When are you coming? Soon!
- (11b) *Hvem er det? Det er Magnus!* Who is it? It's Magnus!
- (11c) *Hvordan har du det? Jeg har det bra, takk.* How are you? I'm fine, thanks.
- (11d) *I dag er vi på hytta.* Today we're at the cabin.
- (11e) *Først spiser vi middag, så kan vi gå på tur.* First we have dinner, then we can go for a walk.
- (11f) *Nå må jeg hjem.* Now I have to go home.
- (11g) *Må du jobbe i dag? Nei, i dag kan jeg være her.* Do you have to work today? No, today I can be here.
- (11h) *I kveld vil vi spise sammen.* This evening we want to eat together.
- (11i) *Hvor vil du bo? I Bergen!* Where do you want to live? In Bergen!
- (11j) *Kan du snakke litt norsk? Ja, litt!* Can you speak a little Norwegian? Yes, a little!

Culture note: *middag* is the main hot meal, and many Norwegian families eat it in the late afternoon, around four or five o'clock, with a lighter *kveldsmat* later in the evening. A native reviewer should confirm the usual time.

After it, the learner can say what has to happen and when, ask who, when and how, and start a sentence with a time word as Norwegians do.

## Lesson 12: Big, nice, warm: adjectives and weather

Place: an adjective before a noun takes every known adjective into a new slot (*en fin by*, *ei stor hytte*), and the *-t* rule (*et stort hus*, *det er varmt*) lets 11 more adjectives follow *det er*. S goes from 68,478 to 76,614. Fillers: *fin* and *stor* (nice, big) are everyday words for a place, each with its *-t* form. *varmt*, *kaldt* and *godt* are the *-t* forms of guide adjectives that weather and food need. *veldig* (very) and *vær*, *været* (weather) give the talk about weather every Norwegian conversation has.

- (12a) *Det er varmt i dag!* It's warm today!
- (12b) *Hvordan er været? Det er fint!* What's the weather like? It's nice!
- (12c) *Det er ei stor hytte.* It's a big cabin.
- (12d) *Huset er stort.* The house is big.
- (12e) *Dette er et fint hus.* This is a nice house.
- (12f) *Kaffen er veldig god!* The coffee is very good!
- (12g) *Det er godt!* That's good! (about food)
- (12h) *Fjorden er veldig kald!* The fjord is very cold!
- (12i) *Det er kaldt, og vi vil hjem.* It's cold, and we want to go home.
- (12j) *Hun leser ei fin bok.* She's reading a nice book.
- (12k) *Bilen er stor, og hytta er fin.* The car is big, and the cabin is nice.

Culture note: Bergen is among the wettest cities in Europe, with a normal of 2,495 millimetres of precipitation a year for 1991 to 2020 (Bergen kommune, "Tall som beskriver klima i Bergen"), and Norwegians call it *regnbyen*, "the rain city".

After it, the learner can describe people, places and things, and talk about the weather.

## Lesson 13: Numbers 1 to 10

Place: numbers fill no slot under the method's measure, so S rises only by the noun *år*, from 76,614 to 77,552, and the gain table puts them last. They stay in Unit 1, as French Unit 1 keeps its Numbers 1 to 10 lesson, because the unit's goal needs them: counting people, children and days, and giving an age. *en*, *ei* and *et* already mean "one". *sju* and *syv* are both correct Bokmål for seven; the lesson teaches *sju* and shows *syv*.

- (13a) *Hvor mange er dere? Vi er seks.* How many of you are there? Six.
- (13b) *Magnus har to hunder og tre katter.* Magnus has two dogs and three cats.
- (13c) *Hun er snart ni år.* She'll soon be nine.
- (13d) *Det er åtte hytter her, og sju biler.* There are eight cabins here, and seven cars.
- (13e) *Hvor mange barn har du? To, en gutt og ei jente.* How many children do you have? Two, a boy and a girl.
- (13f) *Jenta er seks, og gutten er fire.* The girl is six, and the boy is four.
- (13g) *Tre kaffe, takk!* Three coffees, please!
- (13h) *Er huset stort? Ja, veldig!* Is the house big? Yes, very!
- (13i) *Det er fire jenter og fem gutter her.* There are four girls and five boys here.
- (13j) *Norge har mange byer.* Norway has many cities.
- (13k) *Hvordan er været i Tromsø? Det er kaldt!* What's the weather like in Tromsø? It's cold!
- (13l) *Bamse er ti år.* Bamse is ten.

After it, the learner can count to ten, ask how many, and give anyone's age up to ten.

## Lesson 14: Guide: The verb comes second

Place: after the last word-order case is taught (Lesson 11), before the reading. It teaches nothing new and gathers four rules the learner has used, each with its examples: a statement keeps the verb second (*Jeg bor i Bergen*, 10c); a time word first moves the subject behind the verb (*I dag er vi på hytta*, 11d); a yes/no question puts the verb first (*Kommer dere?*, 5h); a question word comes first, then the verb (*Hvor bor du?*, 10c). It adds where *ikke* goes: after the verb (*Jeg kan ikke komme i dag*, 8f). S is unchanged; the guide costs 10 minutes.

## Reading 1: Velkommen til hytta! (Welcome to the cabin!)

Kind: story. Type: *meeting-people* (`scripts/plan/reading-types.json`: "Someone says who they are and introduces the people, animals and things around them"; practises to be and to have, likes and numbers). Premise: Ingrid welcomes her friends to the family cabin on a Saturday, introduces each of them, and the day goes on through coffee, a cold swim, a hike and dinner. Length: 171 words. Table: *velkommen* (welcome), *til* (to), *men* (but). Patterns it must use, and does: 18 of the 19 the unit has taught by then (95%), all but *hvor mange*. The method asks for at least 70%.

- (Ra) *Hei! Jeg er Ingrid, og jeg er fra Bergen.* Hi! I'm Ingrid, and I'm from Bergen.
- (Rb) *Dette er hytta ved fjorden. Den er ikke stor, men den er veldig fin.* This is the cabin by the fjord. It isn't big, but it's very nice.
- (Rc) *Det er fint vær i dag, men det er ikke varmt.* The weather is lovely today, but it isn't warm.
- (Rd) *I dag er vi fire venner og to barn på hytta.* Today there are four friends and two children at the cabin.
- (Re) *Hvem er det? Det er Magnus! Han er en venn fra Tromsø, og han har en hund, Bamse.* Who's that? It's Magnus! He's a friend from Tromsø, and he has a dog, Bamse.
- (Rf) *Bamse er ti år, og han liker fisk.* Bamse is ten, and he likes fish.
- (Rg) *Når kommer Sofie og Henrik? Nå! Der er de!* When are Sofie and Henrik coming? Now! There they are!
- (Rh) *De bor i Oslo. Henrik jobber i en bank, og Sofie snakker norsk og engelsk.* They live in Oslo. Henrik works in a bank, and Sofie speaks Norwegian and English.
- (Ri) *De har to barn, ei jente og en gutt. Jenta er seks, og gutten er tre.* They have two children, a girl and a boy. The girl is six, and the boy is three.
- (Rj) *Henrik liker å lese, og Sofie liker å bake. Hun har ei kake!* Henrik likes reading, and Sofie likes baking. She has a cake!
- (Rk) *Hva drikker vi? Kaffe? Ja, gjerne! Det er godt.* What are we drinking? Coffee? Yes, please! It's good.
- (Rl) *Magnus vil svømme i fjorden. «Fjorden er kald, Magnus!» «Ja, men det er fantastisk!»* Magnus wants to swim in the fjord. "The fjord is cold, Magnus!" "Yes, but it's fantastic!"
- (Rm) *Først må vi gå på tur sammen, så spiser vi middag på hytta.* First we have to go for a walk together, then we eat dinner at the cabin.
- (Rn) *Kan du komme i morgen? Velkommen til hytta! Ha det bra!* Can you come tomorrow? Welcome to the cabin! Bye!

Questions (one line): ten comprehension items on who came, from where, with whom, what each person likes, and what they do first.

## Predictions

Written into this file, with the reading, before the checks first ran on 2026-11-29; each result comes from the check run after it:
- The example script finds no untaught word in Lessons 1 to 14 or the reading. Result: none in 116 examples and 14 reading lines. HIT.
- The reading uses at least 14 of the patterns taught by then (70%). Result: Lessons 1 to 14 list 20 patterns, not 19, and the graph's detectors find 16 of them in the reading (`node scripts/plan/accept/audit.mjs nb content/nb/orders/unit1.json 1`, 2026-11-30). HIT. The four they do not find: the present tense, which is a paradigm and has no detector; *hvor mange*, which the reading does not use; and the adjective before a noun and its *-t* after an *et* noun, which *fint vær* (Rc) shows and the two detectors miss.
- Not predicted, and corrected after the first check: the reading's length (171 words, not the 144 first written), the number of guide words that come back (24, not 34), and five words that came back nowhere (*gjerne*, *ved*, *bilen*, *spise*, *varmt*), now each used in a later example.

The S counts, the minutes and the outside orders were counted before any prediction was written for them, so they have no HIT or MISS line. The next version predicts them first.

## Sentence count after each lesson

The method's measure is S = VP × (1 + K) + F. The rules below apply it as `PLANNING-METHOD.md` defines it, made concrete for Norwegian; every order in the comparison is counted by the same rules.
- Conjugable verbs (Vc): verbs with a taught present form, or covered by the taught *-r* rule.
- VP: for each pattern with a verb slot, the number of conjugable verbs it takes. Operators (subject pronoun, verb-first question, *ikke*, question word) take every conjugable verb. A frame with its own verb (*kan*, *vil*, *må*, *liker å*) takes every conjugable verb once its own verb is known.
- K: for each pattern with a noun slot (article, plural, definite), the number of known nouns; for the fronted time word, the number of known time and place words that can start a sentence (*her*, *der*, *nå*, *snart*, *først*, *så*, *i dag*, *i morgen*: 8); for the adjective before a noun, the number of known adjectives (23).
- F: for each frame whose own verb is known (*det er*, *dette er*), the nouns plus the adjectives whose form after *det* is taught and makes sense. Those adjectives are *perfekt*, *moderne*, *interessant*, *fantastisk* and *bra* from Lesson 5, and from Lesson 12 also *varmt*, *kaldt*, *godt*, *fint*, *stort*, *langt*, *fullt*, *normalt*, *populært*, *brunt* and *rødt*: 16.
- Guide words count as known from Lesson 4, as the French run counts its cognates. Chunks fill no slot. S counts sentence shapes, not checked meanings.

| After | Vc | Verb-slot patterns | VP | K | F | S |
|---|---|---|---|---|---|---|
| Lesson 1 | 0 | none | 0 | 0 | 0 | 0 |
| Lesson 2 | 1: *være* | pronoun, verb-first question: 2 | 2 × 1 = 2 | 0 | 0 | 2 |
| Lesson 3 | 1 | adds *ikke*: 3 | 3 | article × 12 nouns = 12 | 12 + 0 = 12 | 3 × 13 + 12 = 51 |
| Lesson 4 | 1 | 3 | 3 | 12 + 52 guide nouns = 64 | 64 + 4 = 68 | 3 × 65 + 68 = 263 |
| Lesson 5 | 31: *være*, *ha*, 29 guide verbs | adds question word: 4 | 4 × 31 = 124 | 65 (adds *tid*) | 65 + 5 = 70 | 124 × 66 + 70 = 8,254 |
| Lesson 6 | 31 | 4 | 124 | 65 | 70 | 8,254 |
| Lesson 7 | 31 | 4 | 124 | 2 × 65 = 130 | 70 | 124 × 131 + 70 = 16,314 |
| Lesson 8 | 33: adds *kunne*, *ville* | adds *kan*, *vil*: 6 | 6 × 33 = 198 | 2 × 67 = 134 (adds *tur*, *kveld*) | 67 + 5 = 72 | 198 × 135 + 72 = 26,802 |
| Lesson 9 | 33 | 6 | 198 | 3 × 67 = 201 | 2 frames × 72 = 144 | 198 × 202 + 144 = 40,140 |
| Lesson 10 | 38: adds 5 verbs | adds *liker å*: 7 | 7 × 38 = 266 | 3 × 69 = 207 (adds *norsk*, *engelsk*) | 2 × 74 = 148 | 266 × 208 + 148 = 55,476 |
| Lesson 11 | 39: adds *måtte* | adds *må*: 8 | 8 × 39 = 312 | 3 × 70 + 8 time words = 218 | 2 × 75 = 150 | 312 × 219 + 150 = 68,478 |
| Lesson 12 | 39 | 8 | 312 | 3 × 71 + 8 + 23 adjectives = 244 | 2 × (71 + 16) = 174 | 312 × 245 + 174 = 76,614 |
| Lesson 13 | 39 | 8 | 312 | 3 × 72 + 8 + 23 = 247 | 2 × (72 + 16) = 176 | 312 × 248 + 176 = 77,552 |
| Lesson 14 | 39 | 8 | 312 | 247 | 176 | 77,552 |

Without the guide's words, Unit 1 would end at 7,534, so 70,018 sentence shapes depend on the guide. S counts shapes, so it is never compared across languages; French K, for one, also counts noun gender as its own pattern.

### Why each lesson is where it is

After Lesson 6 the script tried every remaining content lesson at each step and kept the one with the largest gain in S per study minute. At every step the lesson this plan puts next is the one with the largest gain:

| Step | Next lesson (gain per study minute) | Runner-up (gain per study minute) | Last (gain per study minute) |
|---|---|---|---|
| after Lesson 6 | Lesson 7, plurals (143) | Lesson 9, definite (135) | Lesson 13, numbers (2) |
| after Lesson 7 | Lesson 8, *kan* and *vil* (177) | Lesson 9, definite (135) | numbers (4) |
| after Lesson 8 | Lesson 9, definite (221) | Lesson 10, everyday verbs (160) | numbers (7) |
| after Lesson 9 | Lesson 10, everyday verbs (239) | Lesson 11, *må* (194) | numbers (11) |
| after Lesson 10 | Lesson 11, *må* (236) | Lesson 12, adjectives (120) | numbers (14) |
| after Lesson 11 | Lesson 12, adjectives (141) | Lesson 13, numbers (17) | |

Lessons 1 to 6 keep the order Jake approved. The guide in Lesson 6 has no gain in S and sits where a learner needs it, right after the words it explains.

## Where each word comes back within the unit

Built by the example script from the labelled examples above (R marks the reading).

| Taught in | Words, and where they come back |
|---|---|
| Lesson 1 | *fjord* 3a, 8b; *hei* 2a, Ra; *ja* 3h, 4b, 4f; *nei* 2d, 3d, 5b; *ski* 5f, 7i; *skål* 2h; *takk* 2h, 4f, 5d; *troll* 3d, 5j, 7h; *viking* 3f |
| Lesson 2 | every word comes back: *de* 5f; *dere* 5h; *det* 3a; *du* 5a; *er* 3a; *fra* 3e; *han* 3f; *her* 3h; *hun* 4e; *jeg* 5c; *vi* 5g; *være* 8h |
| Lesson 3 | every word comes back: *barn* 5i; *bil* 5g; *by* 5c; *den* 5a; *ei* 4g; *en* 4a; *et* 4b; *gutt* 5i; *hus* 5g; *hytte* 5a; *ikke* 4d; *jente* 5i; *og* 4b; *venn* 5j |
| Lesson 4 | 24 of the 101 guide words come back in Lessons 5 to 13 or the reading; the other 77 are due in Unit 2 |
| Lesson 5 | *bra* 11c, Rn; *drikker* Rk; *ha* 8a, 8g, Rn; *har* 7a, 7e, 7i; *hva* 10g, Rk; *hvor* 9g, 10c, 11i; *kommer* 11a, Rg; *liker* 7c, 10b, 10f; *nå* 11f, Rg; *tid* 8i |
| Lesson 7 | *biler* 13d; *byer* 13j; *gutter* 13i; *hunder* 13b; *hytter* 13d; *jenter* 13i; *katter* 13b; *mange* 13a, 13e, 13j; *noen* 8d; *venner* Rd |
| Lesson 8 | *gjerne* Rk; *i* 9g, 9i, 10c; *kan* 9j, 11e, 11g; *kveld* 10d, 11h; *litt* 10a, 11j; *også* 10j; *på* 9a, 9f, 10d; *sammen* 11h, Rm; *tur* 11e, Rm; *vil* 9i, 10h, 11h |
| Lesson 9 | *bilen* 12k; *byen* 10e; *der* Rg; *dette* 12e, Rb; *fjorden* 12h, Rb, Rl; *gutten* 13f, Ri; *huset* 12d, 13h; *hytta* 10d, 11d, 12k; *jenta* 13f, Ri; *kaffen* 12f; *ved* Rb |
| Lesson 10 | *bo* 11i; *bor* Rh; *engelsk* Rh; *jobbe* 11g; *jobber* Rh; *lese* Rj; *leser* 12j; *norsk* 11j, Rh; *snakke* 11j; *snakker* Rh; *spise* 11h; *spiser* 11e, Rm; *å* Rj, Rj |
| Lesson 11 | *først* Rm; *hjem* 12i; *hvem* Re; *hvordan* 12b, 13k; *middag* Rm; *må* Rm; *når* Rg; *snart* 13c; *så* Rm |
| Lesson 12 | *fin* Rb; *fint* Rc; *godt* Rk; *kaldt* 13k; *stor* Rb; *stort* 13h; *varmt* Rc; *veldig* 13h, Rb; *vær* Rc; *været* 13k |
| Lesson 13 | *fire* Rd; *seks* Ri; *ti* Rf; *to* Rd, Ri; *tre* Ri; *år* Rf; *fem*, *ni*, *sju* and *åtte* only in Lesson 13 |

Four words do not come back after their own lesson: *fem*, *sju*, *åtte* and *ni*. The practice set and the exam must use each of them, and Unit 2's first lessons should too.

## Comparison with a textbook order and Duolingo's order

Sources, both retrieved on 2026-11-29:
- Textbook: *Learn Norwegian on the Web* (LearnNoW), the open course of the Norwegian University of Science and Technology (NTNU). Chapter grammar is at ntnu.edu/learnnow/info/toc/what-to-learn, and word lists at ntnu.edu/learnnow/1/vocabulary, /2/vocabulary and /3/vocabulary. Chapter 1 names word order and questions. Chapter 2 names personal pronouns, the present tense, the indefinite noun, negation and *i* or *på*. Chapter 3 names object pronouns, *den* or *det*, auxiliary verbs, noun inflection, the genitive and *det* as subject. *På vei* (Cappelen Damm), the most used classroom book, was the first choice, but its chapter contents could not be fetched.
- App: Duolingo's Norwegian course from English, with skill order and words from duome.eu (duome.eu/skills/en/nb and /vocabulary/en/nb/skills), a third-party mirror that shows no date. Its skills run Basics 1, Family 1, Basics 2, Greetings, Food 1, Work 1, Hobbies 1, Places 1, Introductions. Duolingo's own unit list could not be fetched, so this order is unverified.

One rule, applied to every order:
- Items: the words each source lists for its units, names removed, each spelling counted once.
- Lessons: each unit is cut into lessons of at most 12 spellings, in the source's order, and costed with the study minutes above.
- Patterns: a pattern counts from the earlier of two points: the first lesson of the unit whose grammar heading names it, or the first word that shows it (*en*, *ikke*, *hvor*, a definite form such as *broren*, *min*, a modal such as *kan*). The verb-first question counts from the first verb in every order. Where a heading names a pattern it is credited even when no word shows it, which favours the textbook. Chapter 3's "noun inflection" is credited as three noun patterns (definite, plural and definite plural), and its genitive as a fourth.
- S: the slot rules of the section above.
- Cognates: counted twice, once as taught, where only this plan teaches the guide, and once with the guide's 101 words given to every order from its first lesson.
- Equal time: each order is read at the last lesson it finishes within this plan's 12.29 hours. LearnNoW lists each chapter's words by word class, not in teaching order, so its items are taken in the order most favourable to the book: the script picks, one spelling at a time, whichever raises S most.

| Order, read at | Hours | S as taught | S with the guide's 101 words given to every order |
|---|---|---|---|
| This plan, end of Unit 1 | 12.29 | 77,552 | 77,552 |
| LearnNoW, Chapters 1 and 2 and the first 24 spellings of Chapter 3, in its most favourable order | 11.71 | 49,715 at most | 244,894 at most |
| Duolingo, Basics 1 to Hobbies 1 (seven skills) | 11.80 | 3,614 | 25,249 |

As taught, this plan ends Unit 1 with 1.6 times the book's best case and 21 times Duolingo's count, at about the same hours. With the guide's words given to every order, the book's best case is 3.2 times this plan. LearnNoW's Chapter 3 names five noun patterns and four modal verbs (*kan*, *må*, *skal*, *vil*) under two headings, and the most favourable order puts all of them in its first two lessons, where each one multiplies the free words.

The fair reading is the first column. Each order is credited with what it teaches, and the guide is something this plan teaches and pays 10 minutes for. A learner on another course meets *melk* or *svømme* only when that course teaches them, and no other order shows the learner that these words exist or how the spelling hides them. The second column is an upper bound for the outside orders. It is not their real order: the textbook's numbers already assume its chapters run in the order best for it, which its own word lists do not show.

What the comparison says about this plan: its lead over the textbook as taught comes from the guide. Without the guide's words, Unit 1 would end at 7,534, well below the textbook's best case of 49,715. The textbook teaches *skal* and object pronouns (*meg*, *deg*, *dem*) within the same hours, and this plan does not; both are candidates for the start of Unit 2. Duolingo's lessons are costed here as Language Academy lessons, which their real length is not.

## How the method's rules held or bent for Norwegian

- **One present form for every person.** Decision: count every spelling as the method says. *er*, *har* and *kan* are one word each. *være* and its pronouns fit one lesson. The *-r* rule makes a verb usable for one spelling instead of French's five, and the modals for one each. Covered: the run keys forms on headword and spelling, so one spelling serves all persons, and section 4.6 of the any-language design names the present cell in `sentenceForms`.
- **Three genders.** Decision, by Jake's ruling: teach *en*, *ei* and *et* with each noun in Lesson 3, give feminine nouns their *ei* forms (*ei jente*, *jenta*), and note on each card that Bokmål also allows *en*. Covered by section 4.4 (gender is a property of the headword, taught with its article in the row). The genders are pack data and need a native check.
- **Definite suffix.** Decision: Lesson 9, one lesson after the plurals, with *-en*, *-a* and *-et*, where the gain table puts it. Its regular forms are known once the noun and the rule are taught, and are charged where a table first lists them. The definite plural (*bilene*, *husene*) waits for Unit 2. Covered by section 4.5, data only.
- **Verb-second word order.** Decision: three patterns, taught where their words arrive: the verb-first question (Lesson 2), question word + verb (Lesson 5), and a time word first (Lesson 11). A guide (Lesson 14) gathers them with the place of *ikke*. Not covered: the design has no word-order case. Each pattern needs a Norwegian detector in `constructions.json`; whether a token-order detector can express "verb second" is unknown until one is written.
- **Cognates.** Decision, by Jake's ruling: the guide in Lesson 4 lists 101 words an English speaker recognises when they hear them, each card with the speaker button. A second guide (Lesson 6) teaches the letters and sounds that hide the likeness, and its rules count as taught. Partly covered: section 4.7 and the pair folder (`curriculum-graph/pairs/en-nb/`, not yet created) hold the words, and the kind `sound` that 4.7 adds for loanwords fits words recognised by ear. The design has no item kind for a sound rule; until it has one, a sound rule is recorded as the guide's teaching, as French records the Liaison guide.
- **Verbs in their own lessons.** Two exceptions. Lesson 5, the lesson for *ha*, lists *kommer*, *liker* and *drikker*, present forms of three guide verbs, to show the *-r* rule on verbs the learner already knows by ear; French Unit 3 Lesson 4 did the same with *parler*. Lesson 8 teaches *kan* and *vil* together, since each has a single form and they work the same way. Lesson 10 is a group of regular verbs, which the method provides for.
- **Numbers.** Decision: kept in Unit 1 for its goal, although they add almost nothing to S; placed last, where the gain table puts them.

## Native-speaker checklist, least sure first

- *ei* nouns and their *-a* forms: *ei hytte*, *hytta*, *ei jente*, *jenta*, *ei kake*, *ei bok*, *ei fin bok*, *ei stor hytte* (3b, 3c, 3i, 4g, 5a, 5i, 8g, 9a, 9b, 9f, 10d, 11d, 12c, 12j, 12k, 13e, Rb, Rd, Ri, Rj, Rm, Rn). Does the mix of *ei* nouns with *en* forms elsewhere sound natural to a speaker from Oslo, and to one from Bergen?
- The guide's genders: *ei* for *melk*, *suppe*, *natt*, *hånd*, *kake*, *lampe*, *bok*, *mus*, *ku*, and *ei tid*; *en* for *taxi*, *te*, *kopp*, *pizza*.
- *Det er fint vær i dag*, *Det er godt*, *Det er varmt i dag* (12a, 12g, Rc, Rk), and the *-t* forms *fint*, *stort*, *godt*, *varmt*, *kaldt*.
- Plural *ski*, and *de* for things: *Har du ski? Ja, de er her.* and *Har dere ski? Ja, vi har mange ski.* (5f, 7i).
- *Hei! Jeg er Ingrid.* (2a, Ra), against the more usual *Jeg heter Ingrid*.
- *Kaffe, takk!* and *Tre kaffe, takk!* (5d, 13g), and the claim that *takk* stands in for "please".
- Ages with and without *år*: *Hun er snart ni år*, *Bamse er ti år*, *Jenta er seks* (13c, 13f, 13l, Rf, Ri).
- *I dag er vi fire venner og to barn på hytta* and *Vi er seks* (13a, Rd).
- *Ja, litt!* and *Har du tid i dag? Litt!* (8i, 11j).
- *Hvor vil du bo? I Bergen!* and *Det er kaldt, og vi vil hjem* (11i, 12i).
- The jokes: *Han er en viking!*, *Er det et troll? Nei, det er et barn!*, *Er det troll her? Nei!*, *han liker troll* (3d, 3f, 5j, 7h).
- *Bergen er en by* (3g): is *by* right for a city of Bergen's size?
- *Der er de!* (Rg) for people who have just arrived.
- Present forms by the *-r* rule, all heard in the guide: *finner*, *hjelper*, *svømmer*, *synger*, *danser*, *vinner*, *sender*, *starter*, *stopper*, *åpner*, *ser*, *hører*, *smiler*, *baker*, *vasker*, *drømmer*, *studerer*, *parkerer*, *trener*, *sjekker*, *ringer*, *lander*, *koster*, *takker*, *sitter*, *går*.
- The sound rules of Lesson 6, each with its example words, and whether *sko*, *bok*, *skip* and *kjøkken* are heard as "shoe", "book", "ship" and "kitchen".
- Every other example: 1a to 1h, 2b to 2h, 3a, 3e, 3h, 4a to 4f, 4h, 5b, 5c, 5e, 5g, 5h, 5k, 7a to 7g, 8a to 8f, 8h, 8j, 9c to 9e, 9g to 9j, 10a to 10c, 10e to 10j, 11a to 11c, 11e to 11h, 12b, 12d to 12f, 12h, 13b, 13d, 13h to 13k, and every line of the reading.
- Culture notes: *du* to almost everyone; more than 400,000 holiday homes; *ski* said "shee" and *gå på ski*; Old Norse "sky", "egg", "window"; *takk* for "please"; *Ha det bra*; the right to roam and the 1957 act; *påskekrim* and its 1923 advertisement; Norway's English proficiency; *middag* in the late afternoon; Bergen's rainfall and *regnbyen*; *sju* and *syv*; *halla* as a greeting of the young.

## Open questions for Jake, each with a default

- The listening test of the guide's 101 words with real English speakers has not been run. Default: before a Norwegian pack is built, play each word to English speakers who know no Norwegian, and take off the list any word most of them do not recognise. Most of the unit's S rests on this list.
- *Jeg heter Ingrid* (my name is) is the usual first sentence, but *hete* is a verb, so it waits for its own lesson. Default: Unit 2, Lesson 1, with *Hva heter du?*
- *skal* (shall, for plans) and the object pronouns (*meg*, *deg*, *dem*) come early in the textbook and are not in this unit. Default: Unit 2 opens with them, since the same gain rule ranks a fourth modal high.
- Bokmål only, with Nynorsk forms left out. Default: keep, and show a dialect form only where a culture note needs it.
- The unit runs 12.3 study hours against 9.0 for locked French Unit 1 by the same costs. Default: keep it as one unit, since every lesson fits its 35 minutes and the unit has one setting and one goal.

## Version B (2026-11-30)

Version B teaches version A's lessons in another order, set by one rule written before any lesson was ordered (`content/nb/orders/predictions.md` in the course repository, "Version B of Units 1 and 2: the planning rule", 11:06 UTC). Lessons go in the order of the largest gain in S per study minute, and a lesson's minutes are the most it takes under any of the four cost variants the acceptance run checks: as fitted (19.8 minutes a lesson, 1.25 a word or form, 2.63 a pattern), no fixed lesson cost (0, 3.04, 7.54), no reading, practice or exam time, and forms free. Lessons 1 to 6 keep the order Jake approved. Unit 1 keeps eleven teaching lessons, the warm-up included, and Unit 2 takes the other fourteen. The order files are `content/nb/orders/unit1.B.json` and `unit2.B.json`; each lesson names its version A lesson in `fromA`. The steps of the rule are in scratchpad `nbB/greedyB.out`.

### Where Unit 1's lessons went, and why

Gain a minute is the rise in S per worst-case study minute at the step where the rule placed the lesson. The runner-up is the lesson with the next largest gain at that step.

| Version A | Version B | Why it is there |
|---|---|---|
| Lessons 1 to 7, 9 and 10 | Lessons 1 to 7, 9 and 10 | Lessons 1 to 6 by Jake's approval. Lesson 7 (Plurals) has the largest gain after them (213 a minute; runner-up the definite forms, 168), and so do Lesson 9 (Definite forms, 263) and Lesson 10 (Everyday verbs, 339) at their steps |
| Lesson 8 (*kan* and *vil*) | Lesson 13 | Its twelve spellings and three patterns cost 59.1 minutes at the worst case, the most of any lesson, so cheaper lessons outranked it until the sixth step (473 a minute) |
| Lesson 11 (*må*, and when) | Unit 2, Lesson 2 | Ninth at 635 a minute, after Unit 1's eleven teaching lessons were full |
| Lesson 12 (Adjectives and weather) | Unit 2, Lesson 11 | 449 a minute at the seventeenth step: each adjective fills one slot, while a frame or a noun form multiplies every verb or noun the learner knows |
| Lesson 13 (Numbers 1 to 10) | Unit 2, Lesson 15 | 84 a minute, the smallest gain of all, since numbers fill no slot |
| Lesson 14 (Guide: the verb comes second) | Unit 2, Lesson 3 | Right after the lesson that puts a time word first, the last rule it gathers |
| Unit 2, Lesson 1 (*pleier å* and *har lyst til å*) | Lesson 8 | 236 a minute right after the plurals (runner-up *kan* and *vil*, 178): two frames that take every known verb |
| Unit 2, Lesson 2 (Definite plural) | Lesson 11 | 465 a minute once the plural and the definite are taught |
| Unit 2, Lesson 3 (Guide: the four forms of a noun) | Lesson 12 | Right after the definite plural |
| Unit 2, Lesson 5 (*skal*) | Lesson 14 | 532 a minute after *kan* and *vil* (runner-up the possessives, 491) |

Two words moved into Lesson 8 with the *har lyst til å* frame, so the frame is taught whole: *til*, from Reading 1's word table, and *å*, from Lesson 10. Every other word, form and pattern stays in the lesson where version A teaches it.

### Examples rewritten for version B

Each line below used a word, a form or a word order that version B has not taught by then. In B, *på*, *i*, *kan*, *vil*, *litt*, *kveld* and *også* come in Lesson 13; *må*, *hvem*, *når*, *først*, *så*, *middag* and the time word first in Unit 2, Lesson 2; *fin*, *stor*, *veldig*, *vær* and the *-t* forms in Unit 2, Lesson 11; the numbers in Unit 2, Lesson 15. Unit 2's lessons that moved into Unit 1 have their rewritten lines in the Unit 2 write-up.

| Line | Version A | Version B |
|---|---|---|
| 9a | *Vi er på hytta.* | *Hytta er her!* The cabin is here! |
| 9f | *Jenta og gutten er på hytta.* | *Jenta og gutten er her.* The girl and the boy are here. |
| 9g | *Hvor er huset? Det er i Oslo.* | *Hvor er bilen? Den er ved huset.* Where's the car? It's by the house. |
| 9i | *Magnus vil svømme i fjorden.* | *Magnus har lyst til å se fjorden.* Magnus would like to see the fjord. |
| 9j | *Kan du parkere bilen der?* | *Parkerer du bilen der? Ja!* Are you parking the car there? Yes! |
| 10a | *Snakker du engelsk? Ja, og jeg snakker litt norsk.* | *Snakker du engelsk? Ja, og jeg snakker norsk!* Do you speak English? Yes, and I speak Norwegian! |
| 10c | *Hvor bor du? Jeg bor i Bergen.* | *Hvor bor du? Jeg bor ved fjorden.* Where do you live? I live by the fjord. |
| 10d | *Vi spiser på hytta i kveld.* | *Hva spiser vi? Fisk!* What are we eating? Fish! |
| 10e | *Hun jobber i byen.* | *Hun studerer, og han jobber.* She studies, and he works. |
| 10h | *Jeg vil snakke norsk!* | *Jeg har lyst til å snakke norsk!* I'd like to speak Norwegian! |
| 10i | *Jobber du i dag? Nei, ikke i dag!* | *Jobber du nå? Nei, ikke nå!* Are you working now? No, not now! |
| 10j | *Hun liker også å svømme.* | *Hun liker å svømme!* She likes swimming! |
| Rb | *... Den er ikke stor, men den er veldig fin.* | *Dette er hytta ved fjorden. Den er ikke ny, men den er perfekt.* This is the cabin by the fjord. It isn't new, but it's perfect. |
| Rc | *Det er fint vær i dag, men det er ikke varmt.* | *Det er sommer, og alle har lyst til å være ute.* It's summer, and everyone wants to be outside. |
| Rd | *I dag er vi fire venner og to barn på hytta.* | *Vi har venner og barn på hytta i helga.* We have friends and children at the cabin this weekend. |
| Re | *Hvem er det? Det er Magnus! ...* | *Er det Magnus? Ja! Han er en venn fra Tromsø, og han har en hund, Bamse.* Is that Magnus? Yes! He's a friend from Tromsø, and he has a dog, Bamse. |
| Rf | *Bamse er ti år, og han liker fisk.* | *Bamse liker fisk, og han liker å svømme!* Bamse likes fish, and he likes swimming! |
| Rg | *Når kommer Sofie og Henrik? Nå! Der er de!* | *Kommer Sofie og Henrik? Ja, nå! «Hei, Sofie! Hei, Henrik!»* Are Sofie and Henrik coming? Yes, now! "Hi, Sofie! Hi, Henrik!" |
| Ri | *De har to barn, ei jente og en gutt. Jenta er seks, og gutten er tre.* | *De har barn, ei jente og en gutt. Barna er ute med Bamse.* They have children, a girl and a boy. The children are outside with Bamse. |
| Rk | *Hva drikker vi? Kaffe? Ja, gjerne! Det er godt.* | *Hva drikker vi? Kaffe? Ja, gjerne! Kaffen er god.* What are we drinking? Coffee? Yes, please! The coffee is good. |
| Rm | *Først må vi gå på tur sammen, så spiser vi middag på hytta.* | *Vi skal gå på tur sammen, og vi skal spise på hytta i kveld.* We're going for a walk together, and we'll eat at the cabin this evening. |

Reading 1 keeps its story and its 14 lines. It now has 165 words, its table holds *velkommen* and *men*, and it shows 17 of the 19 patterns taught by then by the graph's detectors. Checked three ways: a script tests every word of every line against what version B has taught by then (scratchpad `nbB/checkB.py`, the audit's rule written out); a second script looks for a time word first and an adjective's *-t* form before their lessons (`nbB/scanB.py`); and the run's audit (`audit.mjs nb content/nb/orders/unit1.B.json 1`) finds 0 words not known in Unit 1's 122 example lines and in the reading. No native speaker has read the new lines.

### Results for Unit 1

Every number below was predicted before the run (`predictions.md`, "Version B: the order the rule gave, and predictions written before the runs", 11:14 UTC) and came out within 1.1%; the one MISS is a number no check uses. B's Unit 1 run compares its own items, which include A's Unit 2 Lessons 1, 2 and 5, so its textbook and Duolingo numbers differ from A's.

| | Version A | Version B |
|---|---|---|
| Study hours to the end of Unit 1 | 8.0 | 7.9 |
| Sentence shapes at the end (S) | 79,440 | 118,994 |
| J of the plan against the textbook order | 29,031 against 16,563 (1.75) | 30,686 against 17,289 (1.77) |
| J against the Duolingo order | 25,952 (1.12) | 28,298 (1.08) |
| Faster than the textbook order as fitted; with no reading, practice or exam time; with forms free | yes, yes, yes | yes, yes, yes |
| Faster with no fixed lesson cost (hand count ratio) | yes (1.16) | **no (0.83)** |
| Textbook order fed in as the plan | fails, 15,989 against 16,179 | fails, 14,844 against 14,926 |
| Random order, seed 1 | fails, 13,382 against 14,379 | fails, 5,973 against 15,225 |
| Longest lesson | 1.3 at 35 first-pass minutes | the same |
| Verdict | PASS | FAIL, on "no fixed lesson cost" alone |

Why B's Unit 1 fails, traced backward on the hand count. With no fixed lesson cost, Unit 1 ends at 9.38 hours, and the plan is 59,324 sentence-hours short of the textbook order, 97% of it after 6 hours. Under that variant the textbook teaches *kan* and *vil* at 3.8 hours, *må* at 4.1 and *skal* at 5.6; B teaches *kan* and *vil* at 8.7, *skal* at 9.3 and *må* in Unit 2. The rule put *kan* and *vil* sixth because their lesson is the dearest at the worst case: it charges the headwords *kunne* and *ville* beside *kan* and *vil*, and the chunk *i dag*, which adds no sentence. Moving three Unit 2 lessons into Unit 1 also brings their textbook chapters into Unit 1's comparison: the textbook order's J over Unit 1 under that variant is 36,792 on B's items, against 24,361 on A's. Counted on the same items, B is still ahead of A over those hours (30,484 against 26,532). No version C was made.

### What a learner notices in version B

- By the end of Unit 1, about 8 study hours in, the learner can say what people usually do, would like to do, can, want and are going to do (*pleier å*, *har lyst til å*, *kan*, *vil*, *skal*), and talk about all the cars, cabins and children (*bilene*, *hyttene*, *barna*). In version A, *pleier å*, *har lyst til å*, *skal* and the definite plural wait for Unit 2.
- *på* and *i* (at, in) arrive in Lesson 13 instead of Lesson 8, so the lessons before it say *her*, *der* and *ved fjorden* where version A says *på hytta* and *i Bergen*.
- *må* and starting a sentence with a time word move to the second lesson of Unit 2. Adjectives such as *fin* and *stor*, and talk about the weather, move to Unit 2, Lesson 11. The numbers come last, in Unit 2, Lesson 15, so the learner cannot give an age or count to ten until the end of Unit 2.
- Reading 1 tells the same afternoon at the cabin with plans (*skal*, *har lyst til å*) in place of numbers and weather.

## Version C (2026-11-30)

Version C is the last version of Units 1 and 2. Its rule was written before any lesson was planned (`content/nb/orders/predictions.md` in the course repository, "Version C of Units 1 and 2: the planning rule", 11:27 UTC), in three parts:

1. Each lesson teaches only the forms a learner says in it. A modal lesson teaches the present form (*kan*, *vil*, *må*, *skal*) as the word, and the infinitive (*kunne*, *ville*, *måtte*, *skulle*) only when a sentence needs it. No lesson carries a chunk that adds no sentence.
2. The modal frames come as early as the lessons they build on allow, after the first verb group, so they have verbs to take: each modal in a lesson of its own, or all four in one lesson if it fits in 35 first-pass minutes.
3. Every other lesson goes in version B's order: the largest gain in sentences per study minute, each lesson costed at the most it takes under any of the four cost variants.

C differs from B in three ways. B kept A's lessons whole and only reordered them; C changes what four of them hold. B ranked the *kan* and *vil* lesson by its cost, which put it at Lesson 13; C places all four modals by rule 2 before any ranking. And C lists only the forms its lessons' sentences say. The order files are `content/nb/orders/unit1.C.json` and `unit2.C.json`; each lesson names its version A lesson in `fromA`. The steps of the ranking are in scratchpad `nbC/greedyC.out`.

### What changed inside the lessons

- **One modal lesson.** Lesson 7 teaches *kan*, *vil*, *må* and *skal*, their four frames, and the fillers its sentences say: *gjerne*, *også*, *sammen*, *på*, *tur* and *i*. Ten spellings and four patterns take 31 first-pass minutes, so the four modals fit in one lesson. The frames need only the subject pronouns of Lesson 2. The verbs they take are the 30 verbs of the Lesson 4 guide, which a learner hears in the infinitive, and *ha*, *komme*, *like* and *drikke* of Lesson 5. So the lesson comes right after Lesson 6, the earliest place the approved lessons leave.
- **What the run still charges.** The acceptance run reads *kan* as a form of *kunne* and charges the headword *kunne* beside the form, whatever the lesson lists, in every compared order alike. The lesson lists no infinitive, yet the run charges it ten words, four forms and four patterns: 47.8 study minutes as fitted, 69.7 with no fixed lesson cost.
- ***i dag* and *kveld*.** The chunk *i dag* (with *i kveld* and *i morgen*) and the word *kveld* leave A's Lesson 8 for the lesson where a time phrase starts a sentence: A's Lesson 11, now "When: *i dag*, *i kveld*, and the time word first", without *må*.
- ***litt*** moves to A's Lesson 10, which says *jeg snakker litt norsk*.
- ***skal*** leaves A's Unit 2, Lesson 5, which keeps its eight words as "Plans: next week, the weekend, by plane".
- **Forms said.** *pleie* and *hete* are no longer listed: no sentence of their lessons needs the infinitive, and *pleier* and *heter* still teach the verbs. Eighteen lines were added so that every other listed form is said in its lesson, such as *Byen er fantastisk!* and *God helg!*. Lesson 2 lists *være*, *hun*, *dere* and *det* without saying them; it is one of the lessons Jake approved and stays as it is.

### Where Unit 1's lessons went, and why

Gain a minute is the rise in S per worst-case study minute at the step where the ranking placed the lesson; the runner-up had the next largest gain at that step.

| Version A | Version C | Why it is there |
|---|---|---|
| Lessons 1 to 6 | Lessons 1 to 6 | Jake's approval |
| Lesson 8 (*kan* and *vil*) | Lesson 7, now *kan*, *vil*, *må* and *skal* | Rule 2: the earliest place after the first verb group; one lesson, since it takes 31 first-pass minutes |
| Lesson 7 (Plurals) | Lesson 8 | The largest gain after the modals, 488 a minute (runner-up the definite forms, 383) |
| Lesson 9 (Definite forms) | Lesson 9 | 383 a minute (runner-up *pleier å* and *har lyst til å*, 289) |
| Unit 2, Lesson 2 (Definite plural) | Lesson 10 | 488 a minute once the plural and the definite are taught |
| Unit 2, Lesson 3 (Guide: the four forms of a noun) | Lesson 11 | Right after the definite plural |
| Unit 2, Lesson 1 (*pleier å* and *har lyst til å*) | Lesson 12 | 575 a minute (runner-up the everyday verbs, 481). It also teaches *til* and *å*, the frame's own words |
| Lesson 10 (Everyday verbs) | Lesson 13 | 598 a minute; it now also teaches *litt* |
| Unit 2, Lesson 4 (Possessives) | Lesson 14 | 622 a minute, the last of Unit 1's eleven teaching lessons (runner-up the travel verbs, 439) |
| Lesson 11 (*må*, and when) | Unit 2, Lesson 8, without *må*, with *i dag* and *kveld* | 425 a minute at the fourteenth step |
| Lesson 14 (Guide: the verb comes second) | Unit 2, Lesson 9 | Right after the time-word lesson |
| Lesson 12 (Adjectives and weather) | Unit 2, Lesson 10 | 436 a minute |
| Lesson 13 (Numbers 1 to 10) | Unit 2, Lesson 15 | 84 a minute, the smallest gain of all |
| Unit 2, Lesson 5 (*skal*) | *skal* in Lesson 7; the rest Unit 2, Lesson 11 | 443 a minute for the lesson on plans |

### Example lines in version C

A line that used a word, a form or a pattern C teaches later was rewritten: 62 lines in the two units, 25 of them B's rewrite word for word, and 5 lines dropped. Most of them follow from the time-word lesson coming in Unit 2: every earlier line that said *i dag*, *i kveld* or *i morgen*, or put a time word first, now says *nå* or puts the day at the end (*Jeg reiser til Tromsø på fredag*). Below are every line of the lessons new to Unit 1 and the lines that changed in the others, with English.

Checked three ways: a script tests every word of every line against what C has taught by then (scratchpad `nbB/checkB.py`, the audit's rule written out); a second looks for a time word first, an adjective's *-t* form, a plural *-e*, *hvor mange* and *i dag*, *i kveld* or *i morgen* before their lessons (`nbC/scanC.py`); and the run's audit (`audit.mjs nb content/nb/orders/unit1.C.json 1`) finds 0 words not known in Unit 1's 129 example lines and in the reading. A third script (`nbC/said.py`) finds every listed form said in its lesson, except the four of Lesson 2. No native speaker has read the new lines.

**Lesson 7: kan, vil, må, skal: can, want, must, shall** (version A: Lesson 8)

- (7a) *Vil du ha kaffe? Ja, gjerne!* Would you like some coffee? Yes, please!
- (7b) *Jeg vil gjerne se en fjord.* I'd like to see a fjord.
- (7c) *Kan du hjelpe? Ja, jeg kan!* Can you help? Yes, I can!
- (7d) *Vi kan synge og danse sammen.* We can sing and dance together.
- (7e) *Hun vil også ha ei kake.* She wants a cake too.
- (7f) *Jeg kan ikke komme nå.* I can't come now.
- (7g) *Vi kan gå på tur sammen.* We can go for a walk together.
- (7h) *Må du gå nå? Ja, ha det bra!* Do you have to go now? Yes, bye!
- (7i) *Du må se Bergen!* You must see Bergen!
- (7j) *Skal vi se en film? Ja, gjerne!* Shall we watch a film? Yes, let's!
- (7k) *Hva skal du drikke? Kaffe, takk!* What are you going to drink? Coffee, please!
- (7l) *Hun skal studere i Oslo.* She's going to study in Oslo.
- (7m) *Skal vi bake ei kake sammen?* Shall we bake a cake together?

**Lesson 9: The cabin, the fjord: bilen, hytta, huset** (version A: Lesson 9), the lines that changed

- (9k) *Byen er fantastisk!* The city is fantastic!

**Lesson 10: bilene, hyttene, barna: the definite plural** (version A: Unit 2, Lesson 2)

- (10a) *Alle barna er ute.* All the children are outside.
- (10b) *Hvor er bilene? De er ved hytta.* Where are the cars? They're by the cabin.
- (10c) *Vennene kommer nå!* The friends are coming now!
- (10d) *Jentene og guttene vil synge sammen.* The girls and the boys want to sing together.
- (10e) *Hyttene er ved fjorden.* The cabins are by the fjord.
- (10f) *Er alle vennene her? Ja, alle!* Are all the friends here? Yes, all of them!
- (10g) *Barna vil være ute.* The children want to be outside.
- (10h) *Jeg liker byene i Norge.* I like the cities in Norway.
- (10i) *Vi liker husene i Bergen.* We like the houses in Bergen.
- (10j) *Er Bamse ute? Ja, og barna også!* Is Bamse outside? Yes, and the children too!
- (10k) *Hei, hei! Hvor er barna? De sitter i bilen.* Hi there! Where are the children? They're sitting in the car.

**Lesson 12: pleier å and har lyst til å: what you usually do, and what you feel like doing** (version A: Unit 2, Lesson 1)

- (12a) *Har du lyst til å komme til Tromsø?* Do you feel like coming to Tromsø?
- (12b) *Ja! Jeg har lyst til å se Tromsø.* Yes! I'd love to see Tromsø.
- (12c) *Vi pleier å gå på tur sammen.* We usually go for walks together.
- (12d) *Hva pleier du å drikke? Te, takk.* What do you usually drink? Tea, please.
- (12e) *Magnus drikker alltid kaffe.* Magnus always drinks coffee.
- (12f) *Henrik og Sofie ser ofte film.* Henrik and Sofie often watch films.
- (12g) *Hun svømmer aldri i fjorden. Den er kald!* She never swims in the fjord. It's cold!
- (12h) *Har dere lyst til å se en film sammen? Ja, gjerne!* Would you like to watch a film together? Yes, let's!
- (12i) *Ingrid har lyst til å synge og danse.* Ingrid feels like singing and dancing.
- (12j) *Bamse har alltid lyst til å svømme!* Bamse always wants to swim!
- (12k) *Har noen lyst til å bake ei kake? Jeg!* Does anyone feel like baking a cake? Me!
- (12l) *Ingrid vinner alltid!* Ingrid always wins!
- (12m) *Jeg pleier å bake brød.* I usually bake bread.

**Lesson 13: Everyday verbs, and what you like to do** (version A: Lesson 10), the lines that changed

- (13d) *Vi spiser sammen på hytta.* We eat together at the cabin.
- (13i) *Jobber du nå? Nei, ikke nå!* Are you working now? No, not now!
- (13k) *Vil du bo i Bergen? Ja, gjerne!* Would you like to live in Bergen? Yes, I'd love to!
- (13l) *Jeg må jobbe nå.* I have to work now.

**Lesson 14: min, din, hans: whose** (version A: Unit 2, Lesson 4)

- (14a) *Dette er hytta mi.* This is my cabin.
- (14b) *Er det bilen din? Nei, den er ikke min.* Is that your car? No, it isn't mine.
- (14c) *Huset mitt er i Bergen.* My house is in Bergen.
- (14d) *Vennene mine bor i Oslo.* My friends live in Oslo.
- (14e) *Hvor er telefonen min? Jeg finner den ikke!* Where's my phone? I can't find it!
- (14f) *Bilen min er rød. Er bilen din ny?* My car is red. Is your car new?
- (14g) *Har vennene dine det bra?* Are your friends well?
- (14h) *Kaffen din er fantastisk!* Your coffee is fantastic!
- (14i) *Bamse er hunden hans.* Bamse is his dog.
- (14j) *Sofie og mannen hennes bor i Oslo.* Sofie and her husband live in Oslo.
- (14k) *Hytta vår er ved fjorden.* Our cabin is by the fjord.
- (14l) *Huset vårt er ikke i Oslo. Det er i Bergen.* Our house isn't in Oslo. It's in Bergen.
- (14m) *Er det barna deres? Ja, de er våre!* Are those your children? Yes, they're ours!
- (14n) *Boka di er her.* Your book is here.
- (14o) *Har du lyst til å se huset mitt?* Would you like to see my house?
- (14p) *Er det huset ditt? Ja, det er mitt.* Is that your house? Yes, it's mine.

**Reading 1: Reading 1: Velkommen til hytta!** (version A: Reading 1), the lines that changed

- (Rb) *Dette er hytta ved fjorden. Den er ikke ny, men den er perfekt.* This is the cabin by the fjord. It isn't new, but it's perfect.
- (Rc) *Det er sommer, og alle har lyst til å være ute.* It's summer, and everyone wants to be outside.
- (Rd) *Vennene mine og barna er på hytta.* My friends and the children are at the cabin.
- (Re) *Er det Magnus? Ja! Han er en venn fra Tromsø, og han har en hund, Bamse.* Is that Magnus? Yes! He's a friend from Tromsø, and he has a dog, Bamse.
- (Rf) *Bamse liker fisk, og han liker å svømme!* Bamse likes fish, and he likes swimming!
- (Rg) *Kommer Sofie og Henrik? Ja, nå! «Hei, Sofie! Hei, Henrik!»* Are Sofie and Henrik coming? Yes, now! "Hi, Sofie! Hi, Henrik!"
- (Ri) *De har barn, ei jente og en gutt. Barna er ute.* They have children, a girl and a boy. The children are outside.
- (Rk) *Hva drikker vi? Kaffe? Ja, gjerne! Kaffen er god.* What are we drinking? Coffee? Yes, please! The coffee is good.
- (Rm) *Vi skal gå på tur sammen, og vi skal spise på hytta.* We're going for a walk together, and we'll eat at the cabin.
- (Rn) *Kan du også komme? Velkommen til hytta! Ha det bra!* Can you come too? Welcome to the cabin! Bye!

Reading 1 keeps its story and its 14 lines, ten of them changed. It has 158 words, its table holds *velkommen* and *men*, and it shows 17 of the 20 patterns taught by then.

The lines version C writes or takes from version B in Unit 2 are listed here as well, with English, so that the native-speaker checklist, which reads this file, shows them; the Unit 2 write-up sets each beside version A's line.

**Unit 2, Lesson 1: Going places: reise, ta, kjøre, vente**

- (1a) *Jeg skal reise til Tromsø!* I'm going to travel to Tromsø!
- (1b) *Hvor reiser du? Til Tromsø! Jeg tar båten fra Bergen.* Where are you travelling? To Tromsø! I'm taking the boat from Bergen.
- (1f) *Vi venter på flyplassen.* We're waiting at the airport.
- (1g) *Hvor lenge skal du være i Tromsø? Ikke lenge!* How long will you be in Tromsø? Not long!
- (1k) *Kan du sjekke hvor bussen stopper?* Can you check where the bus stops?
- (1m) *Liker du å reise? Ja, og jeg reiser ofte!* Do you like travelling? Yes, and I travel often!
- (1o) *Hun reiser ofte til Bergen.* She often travels to Bergen.
- (1p) *Kan du vente litt? Ja, gjerne.* Can you wait a bit? Yes, of course.
- (1q) *Tromsø har en flyplass.* Tromsø has an airport.

**Unit 2, Lesson 2: lage: food and meals**

- (2d) *Kari lager laks til barna.* Kari is making salmon for the children.
- (2i) *Vafler og brunost? Perfekt!* Waffles and brown cheese? Perfect!
- (2j) *Brunost er populær i Norge.* Brown cheese is popular in Norway.
- (2l) *Vi spiser fisk og salat.* We're having fish and salad.
- (2n) *Suppe er deilig!* Soup is delicious!
- (2q) *Kari lager mange vafler, og Bamse vil ha en!* Kari makes lots of waffles, and Bamse wants one!
- (2s) *Skal vi lage pizza?* Shall we make pizza?
- (2u) *Vil du ha en vaffel? Ja, takk!* Would you like a waffle? Yes, please!

**Unit 2, Lesson 3: heter: names in the family**

- (3f) *Har du brødre? Ja, og søstre!* Do you have brothers? Yes, and sisters!
- (3j) *Vi er mange i familien.* There are lots of us in the family.
- (3k) *Er det broren din? Ja, det er broren min!* Is that your brother? Yes, it's my brother!
- (3l) *Ingrid er et fantastisk navn!* Ingrid is a fantastic name!
- (3n) *Har du familie i Norge? Ja, mor og far.* Do you have family in Norway? Yes, my mother and father.
- (3o) *Har du en bror? Nei, men jeg har ei søster.* Do you have a brother? No, but I have a sister.
- (3p) *Barn og foreldre er velkommen!* Children and parents are welcome!

**Unit 2, Lesson 4: Days of the week**

- (4a) *Er det mandag? Nei, det er tirsdag.* Is it Monday? No, it's Tuesday.
- (4b) *Jeg reiser til Tromsø på fredag.* I'm travelling to Tromsø on Friday.
- (4f) *Jeg må jobbe på mandag.* I have to work on Monday.
- (4h) *Vi lager vafler hver lørdag.* We make waffles every Saturday.
- (4i) *Jeg har fri på tirsdag, og vi ser en film på onsdag.* I'm off on Tuesday, and we're watching a film on Wednesday.
- (4l) *Vi vasker bilen på lørdag.* We're washing the car on Saturday.
- (4m) *Vi skal på museum på søndag. Det er interessant!* We're going to a museum on Sunday. It's interesting!

**Unit 2, Lesson 5: meg, deg, oss: me, you, us**

- (5c) *Magnus ringer meg på lørdag.* Magnus is calling me on Saturday.

**Unit 2, Lesson 6: Visiting: besøke, hente, møte**

- (6c) *Jeg møter foreldrene hans på fredag.* I'm meeting his parents on Friday.
- (6d) *Er du hjemme på søndag?* Are you at home on Sunday?
- (6e) *Vi er inne, og barna er ute.* We're inside, and the children are outside.
- (6f) *Hytta er koselig!* The cabin is cosy!
- (6g) *Familien hans er hyggelig.* His family is nice.
- (6m) *Vi spiser på en restaurant i byen på lørdag.* We're eating at a restaurant in town on Saturday.
- (6n) *Vil du møte Kari? Ja, gjerne!* Would you like to meet Kari? Yes, I'd love to!

**Unit 2, Lesson 7: Winter in the north: snow, dark and the northern lights**

- (7b) *Det er mørketid, og vi ser ikke sola.* It's the dark season, and we don't see the sun.
- (7c) *Det er mørkt, men det er koselig.* It's dark, but it's cosy.
- (7i) *Vi har lyst til å se sola!* We'd love to see the sun!
- (7k) *Det er en mørk natt, og det er mange stjerner.* It's a dark night, and there are lots of stars.
- (7n) *Det er nordlys på himmelen!* There are northern lights in the sky!
- (7o) *Det er sol og blå himmel!* It's sunny with a blue sky!
- (7p) *Se! En stjerne!* Look! A star!

**Unit 2, Lesson 10: Big, nice, warm: adjectives and weather**

- (10l) *Det er fint vær!* The weather is nice!

**Unit 2, Lesson 11: Plans: next week, the weekend, by plane**

- (11p) *God helg!* Have a nice weekend!

**Unit 2, Lesson 13: vite: I know, and why**

- (13n) *Vil du vite hvor Magnus bor?* Do you want to know where Magnus lives?

**Unit 2, Lesson 14: bli: getting cold, staying on, coming along**

- (14f) *Bamse er gammel, men han liker snø.* Bamse is old, but he likes snow.
- (14l) *Sigrid har noen små katter.* Sigrid has some little cats.
- (14m) *Vil du bli med? Ja, gjerne!* Do you want to come along? Yes, I'd love to!

### Results for Unit 1

Version C's numbers were predicted before its run (`predictions.md`, "Version C: the lessons the rule gave, and predictions written before the runs", 11:33 UTC) and came out within 0.2%; the one MISS is a word count in the prediction's prose. Each version's Unit 1 run compares its own items, and C's Unit 1 holds A's Unit 2 Lessons 1, 2 and 4 and the modals *må* and *skal*, so the textbook and Duolingo numbers differ between columns.

| | Version A | Version B | Version C |
|---|---|---|---|
| Study hours to the end of Unit 1 | 8.0 | 7.9 | 8.1 |
| Sentence shapes at the end (S) | 79,440 | 118,994 | 156,228 |
| J of the plan against the textbook order | 29,031 against 16,563 (1.75) | 30,686 against 17,289 (1.77) | 40,213 against 20,346 (1.98) |
| J against the Duolingo order | 25,952 (1.12) | 28,298 (1.08) | 32,485 (1.24) |
| Faster than the textbook order as fitted; with no reading, practice or exam time; with forms free | yes, yes, yes | yes, yes, yes | yes, yes, yes |
| Faster with no fixed lesson cost (hand count ratio) | yes (1.16) | **no (0.83)** | **no (0.87)** |
| Textbook order fed in as the plan | fails, 15,989 against 16,179 | fails, 14,844 against 14,926 | fails, 16,465 against 16,625 |
| Random order, seed 1 | fails, 13,382 against 14,379 | fails, 5,973 against 15,225 | fails, 17,871 against 18,190 |
| Longest lesson | 1.3 at 35 first-pass minutes | the same | the same; the modal lesson 31 |
| Verdict | PASS | FAIL, on "no fixed lesson cost" alone | FAIL, on "no fixed lesson cost" alone |

Why C's Unit 1 fails, traced backward on the hand count. With no fixed lesson cost, C's Unit 1 ends at 9.86 hours, and the plan's J is 39,248 against the textbook order's 44,963. The modals are no longer late: they arrive at 4.83 hours, where the textbook teaches *kan* and *vil* at 3.84, *må* at 4.09 and *skal* at 5.56. The shortfall comes from what Unit 1 is compared on. The textbook order's J over those hours depends only on the words and patterns in the comparison: 25,219 on A's Unit 1 items, 44,981 on C's. C's Unit 1 adds 22 words and 5 patterns, A's Unit 2 lessons on *pleier å* and *har lyst til å*, the definite plural and the possessives, and *må* and *skal*, and LearnNoW teaches most of them early: *skal* and the definite plural in its chapter 3, *pleier å* and *har lyst til å* in chapter 6. On A's items C would lead the textbook order by 1.56. To pass, Unit 1 would have to keep A's Unit 2 lessons out, which rule 3's ranking put in, or the comparison would have to stop growing with the lessons a unit lists. Neither is changed: C is the last version.

### What a learner notices in version C

- In Lesson 7, under four study hours in, the learner meets *kan*, *vil*, *må* and *skal* together and can say what people can, want, must and are going to do with every verb they already know by ear: *Vil du ha kaffe?*, *Du må se Bergen!*, *Skal vi se en film?* In version A, *må* waits for Lesson 11 and *skal* for Unit 2; in version B, *kan* and *vil* wait for Lesson 13 and *må* for Unit 2.
- Each modal comes as the word the learner says. No card asks for *kunne*, *ville*, *måtte* or *skulle*.
- Every later verb lesson can lean on the modals: *Vil du bo i Bergen?*, *Jeg må jobbe nå.*
- *i dag*, *i kveld* and starting a sentence with a time word come in Unit 2, Lesson 8. Until then the lessons say *nå*, or put the day at the end of the sentence.
- As in B, Unit 1 ends with what people usually do and would like to do, the definite plural and whose things are, and adjectives, the weather and the numbers wait for Unit 2.
- Fewer Unit 1 words come back in Unit 2: 38 of 197 do not (B 30 of 191, A 18 of 198), most of them possessive forms now taught at the end of Unit 1 (*mitt*, *ditt*, *vår*, *vårt*, *hennes*, *dine*) and guide verbs such as *synge* and *svømme*. The reuse rule allows three units, so Units 3 and 4 can still bring them back.
