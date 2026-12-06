// Englisch Klasse 6 – Unit 2, Vorbereitung auf die Ex (Wunsch des Nutzers, 2026-12-03).
// Grundlage: die Hefteinträge der Kinder „The comparison of adjectives“ (23.11.), „Relative pronouns“ (30.11.) und
// „Relative and contact clauses“ (04.12., ergänzt 2026-12-06), dazu der Kasten „Comparing things“ im Vokabelteil
// (S. 206) und die Übung S. 28/9 (03.12.) nur als Muster – alle Sätze selbst formuliert, keine Sätze aus Buch oder
// Heft übernommen.
// Hinweis: Kein Komma und kein Semikolon in `correct` von Freitext-Fragen – die trennen dort
// Alternativen. Weitere richtige Lösungen → alternativeCorrect.

const EXAM = 'en6-u2';

const T = {
  comp: ['en_comparison', 'Comparison of adjectives'],
  rel: ['en_relative', 'Relative pronouns'],
  con: ['en_contact', 'Contact clauses'],
};

const q = (id, [topic, topicLabel], category, rest) => ({
  id: `en6-u2-${id}`,
  exam: EXAM,
  topic,
  topicLabel,
  category,
  difficulty: 1,
  ...rest,
});

// Alle Schreibweisen eines Satzes mit Relativsatz: jede Kombination aus Anfang, Pronomen ('' = contact clause) und Rest.
const forms = (heads, pronouns, tails) =>
  heads.flatMap((h) => pronouns.flatMap((p) => tails.map((t) => [h, p, t].filter(Boolean).join(' '))));
const others = (correct, all) => all.filter((a) => a !== correct);

const questionsEN6U2 = [
  // ---------- The comparison of adjectives (Heft 23.11.) ----------
  // Einsilbig: -er / -est
  q('comp-1', T.comp, 'grammar', {
    type: 'multiple_choice', question: 'Ben is the ___ boy in our class.', options: ['tallest', 'most tall', 'taller'], correct: 'tallest',
    hint: 'einsilbig · the …', explanation: 'tall – taller – the tallest: Einsilbige Adjektive bekommen -er und -est.',
  }),
  q('comp-2', T.comp, 'grammar', {
    type: 'multiple_choice', question: 'A cheetah is ___ than a horse.', options: ['faster', 'more fast', 'fastest'], correct: 'faster',
    hint: 'than → Komparativ', explanation: 'fast – faster – the fastest. Beim Vergleichen mit „than“ steht der Komparativ.',
  }),
  q('comp-3', T.comp, 'grammar', {
    type: 'fill_gap', question: 'The water in the lake is ___ than the water in the river. (clean)', correct: 'cleaner',
    hint: 'einsilbig + than', explanation: 'clean – cleaner – the cleanest',
  }),
  q('comp-4', T.comp, 'grammar', {
    type: 'fill_gap', question: 'Mount Everest is the ___ mountain in the world. (high)', correct: 'highest',
    hint: 'einsilbig · the …', explanation: 'high – higher – the highest',
  }),
  // Konsonant verdoppeln nach kurzem Vokal
  q('comp-5', T.comp, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'Welcher Satz ist richtig?',
    options: ['My dog is bigger than your dog.', 'My dog is biger than your dog.', 'My dog is more big than your dog.'], correct: 'My dog is bigger than your dog.',
    hint: 'Achtung: kurzer Vokal', explanation: 'big – bigger – the biggest: Nach einem kurzen Vokal wird der letzte Konsonant verdoppelt.',
  }),
  q('comp-6', T.comp, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'Today is ___ than yesterday. Let’s go swimming! (hot)', correct: 'hotter',
    hint: 'kurzer Vokal → Konsonant verdoppeln', explanation: 'hot – hotter – the hottest',
  }),
  q('comp-7', T.comp, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'This is the ___ film I have ever seen. I cried all the time. (sad)', correct: 'saddest',
    hint: 'kurzer Vokal → Konsonant verdoppeln', explanation: 'sad – sadder – the saddest',
  }),
  q('comp-8', T.comp, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'thin – thinner – ___', options: ['the thinnest', 'the thinest', 'the most thin'], correct: 'the thinnest',
    hint: 'kurzer Vokal', explanation: 'thin – thinner – the thinnest: Doppel-n wie bei big – bigger – the biggest.',
  }),
  // Zweisilbig auf -y, -er, -le, -ow
  q('comp-9', T.comp, 'grammar', {
    type: 'multiple_choice', question: 'Our new teacher is ___ than our old one.', options: ['funnier', 'funnyer', 'more funny'], correct: 'funnier',
    hint: 'zwei Silben, Endung -y', explanation: 'funny – funnier – the funniest: Aus -y wird -i.',
  }),
  q('comp-10', T.comp, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'Lisa is the ___ girl in our street. She’s always smiling. (happy)', correct: 'happiest',
    hint: '-y → -iest', explanation: 'happy – happier – the happiest',
  }),
  q('comp-11', T.comp, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'My bag is ___ than yours. I can hardly carry it!', options: ['heavier', 'more heavy', 'heavyer'], correct: 'heavier',
    hint: 'zwei Silben, Endung -y', explanation: 'heavy – heavier – the heaviest',
  }),
  q('comp-12', T.comp, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'simple – simpler – ___', options: ['the simplest', 'the simpleest', 'the simplist'], correct: 'the simplest',
    hint: 'zwei Silben, Endung -le', explanation: 'simple – simpler – the simplest: Bei -le kommt nur -r bzw. -st dazu.',
  }),
  q('comp-13', T.comp, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'This street is ___ than our street. Two cars can’t pass. (narrow)', correct: 'narrower',
    hint: 'zwei Silben, Endung -ow', explanation: 'narrow – narrower – the narrowest',
  }),
  // more / the most
  q('comp-14', T.comp, 'grammar', {
    type: 'multiple_choice', question: 'The book is ___ than the film.', options: ['more exciting', 'excitinger', 'most exciting'], correct: 'more exciting',
    hint: 'langes Adjektiv + than', explanation: 'exciting – more exciting – the most exciting',
  }),
  q('comp-15', T.comp, 'grammar', {
    type: 'multiple_choice', question: 'For me, Maths is the ___ subject.', options: ['most difficult', 'difficultest', 'more difficult'], correct: 'most difficult',
    hint: 'langes Adjektiv · the …', explanation: 'difficult – more difficult – the most difficult',
  }),
  q('comp-16', T.comp, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'My new phone was ___ ___ than my old one. (expensive)', correct: 'more expensive',
    hint: 'mehr als zwei Silben', explanation: 'expensive – more expensive – the most expensive',
  }),
  q('comp-17', T.comp, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'That’s the ___ ___ dress in the shop! (beautiful)', correct: 'most beautiful',
    hint: 'langes Adjektiv · the …', explanation: 'beautiful – more beautiful – the most beautiful',
  }),
  // Unregelmäßig
  q('comp-18', T.comp, 'grammar', {
    type: 'multiple_choice', question: 'My marks are ___ this year than last year.', options: ['better', 'gooder', 'more good'], correct: 'better',
    hint: 'unregelmäßig', explanation: 'good – better – the best',
  }),
  q('comp-19', T.comp, 'grammar', {
    type: 'multiple_choice', question: 'It rained all day, and I lost my phone. It was the ___ day of my holiday!', options: ['worst', 'baddest', 'worse'], correct: 'worst',
    hint: 'unregelmäßig · the …', explanation: 'bad – worse – the worst',
  }),
  q('comp-20', T.comp, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'Who is the ___ player in your team? (good)', correct: 'best',
    hint: 'unregelmäßig', explanation: 'good – better – the best',
  }),
  q('comp-21', T.comp, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'My cold is ___ today than yesterday. I’m staying in bed. (bad)', correct: 'worse',
    hint: 'unregelmäßig + than', explanation: 'bad – worse – the worst',
  }),
  // Gemischt
  q('comp-22', T.comp, 'grammar', {
    type: 'word_order', difficulty: 2, question: 'Bring die Wörter in die richtige Reihenfolge:',
    words: ['the most', 'This', 'game', 'exciting', 'is', 'of the year'], correct: 'This is the most exciting game of the year',
    hint: 'This is + the most + Adjektiv + Nomen', explanation: 'This is the most exciting game of the year.',
  }),
  q('comp-23', T.comp, 'grammar', {
    type: 'translate', difficulty: 3, question: 'Schreib auf Englisch: „Englisch ist leichter als Mathe.“',
    correct: 'English is easier than Maths', alternativeCorrect: ['English is easier than Math'],
    hint: 'easy → -y wird -i', explanation: 'English is easier than Maths. – easy – easier – the easiest; „als“ = than',
  }),
  q('comp-24', T.comp, 'grammar', {
    type: 'translate', difficulty: 3, question: 'Schreib auf Englisch: „Das ist das beste Eis der Welt!“',
    correct: 'This is the best ice cream in the world', alternativeCorrect: ['That is the best ice cream in the world'],
    hint: '„der Welt“ = in the world', explanation: 'This is the best ice cream in the world! – good – better – the best',
  }),
  q('comp-25', T.comp, 'grammar', {
    type: 'translate', difficulty: 3, question: 'Schreib auf Englisch: „Mein Bruder ist größer als ich.“',
    correct: 'My brother is taller than me', alternativeCorrect: ['My brother is taller than I am', 'My brother is bigger than me', 'My brother is bigger than I am'],
    hint: 'größer (Körper) = taller', explanation: 'My brother is taller than me. – tall – taller – the tallest',
  }),

  // ---------- Relative pronouns (Heft 30.11.) ----------
  // who = Personen, which = Dinge, that = Personen und Dinge, whose = Besitz
  q('rel-1', T.rel, 'grammar', {
    type: 'multiple_choice', question: 'I have a friend ___ can play the drums.', options: ['who', 'which', 'whose'], correct: 'who',
    hint: 'a friend = Person', explanation: 'who steht für Personen: a friend who can play the drums',
  }),
  q('rel-2', T.rel, 'grammar', {
    type: 'multiple_choice', question: 'We watched a film ___ was really scary.', options: ['which', 'who', 'whose'], correct: 'which',
    hint: 'a film = Ding', explanation: 'which steht für Dinge: a film which was really scary',
  }),
  q('rel-3', T.rel, 'grammar', {
    type: 'multiple_choice', question: 'The woman ___ lives next door is a doctor.', options: ['who', 'which', 'whose'], correct: 'who',
    hint: 'the woman = Person', explanation: 'The woman who lives next door … – who für Personen',
  }),
  q('rel-4', T.rel, 'grammar', {
    type: 'multiple_choice', question: 'This is the bike ___ I got for my birthday.', options: ['which', 'who', 'whose'], correct: 'which',
    hint: 'the bike = Ding', explanation: 'the bike which I got … – which für Dinge. Hier könnte man which auch weglassen (contact clause): the bike I got …',
  }),
  q('rel-5', T.rel, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'Do you know the boy ___ dog is always barking?', options: ['whose', 'who', 'which'], correct: 'whose',
    hint: 'wem gehört der Hund?', explanation: 'whose = dessen/deren (Besitz): the boy whose dog …',
  }),
  q('rel-6', T.rel, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'I’ve got a cat ___ fur is completely black.', options: ['whose', 'which', 'who'], correct: 'whose',
    hint: 'das Fell gehört der Katze', explanation: 'whose geht für Personen und Dinge/Tiere: a cat whose fur …',
  }),
  q('rel-7', T.rel, 'grammar', {
    type: 'multiple_choice', question: 'Welches Relativpronomen kann für Personen UND Dinge stehen?', options: ['that', 'who', 'which'], correct: 'that',
    hint: 'Heft: „… for people and things“', explanation: 'that geht für Personen und Dinge – who nur für Personen, which nur für Dinge.',
  }),
  q('rel-8', T.rel, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'Welcher Satz ist richtig?',
    options: ['The girl who sits next to me is from Spain.', 'The girl which sits next to me is from Spain.', 'The girl whose sits next to me is from Spain.'],
    correct: 'The girl who sits next to me is from Spain.',
    hint: 'the girl = Person', explanation: 'The girl who sits next to me … – who für Personen',
  }),
  q('rel-9', T.rel, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'Welcher Satz ist richtig?',
    options: ['That is the song which made the band famous.', 'That is the song who made the band famous.', 'That is the song whose made the band famous.'],
    correct: 'That is the song which made the band famous.',
    hint: 'the song = Ding', explanation: 'the song which made the band famous – which für Dinge',
  }),
  q('rel-10', T.rel, 'grammar', {
    type: 'multiple_choice', question: 'Was ist ein Relativsatz (relative clause)?',
    options: ['Ein Nebensatz, der ein Nomen genauer beschreibt', 'Ein Hauptsatz, der eine Frage stellt', 'Ein Satz im simple past'],
    correct: 'Ein Nebensatz, der ein Nomen genauer beschreibt',
    hint: 'Heft: „subordinate clauses …“', explanation: 'Relative clauses are subordinate clauses which describe the noun.',
  }),
  q('rel-11', T.rel, 'grammar', {
    type: 'fill_gap', question: 'My aunt is a singer ___ performs on stage every weekend.', correct: 'who', alternativeCorrect: ['that'],
    hint: 'a singer = Person', explanation: 'a singer who (oder that) performs … – who für Personen',
  }),
  q('rel-12', T.rel, 'grammar', {
    type: 'fill_gap', question: 'Where is the cake ___ was in the fridge?', correct: 'which', alternativeCorrect: ['that'],
    hint: 'the cake = Ding', explanation: 'the cake which (oder that) was in the fridge – which für Dinge',
  }),
  q('rel-13', T.rel, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'That’s the girl ___ brother plays in our band.', correct: 'whose',
    hint: 'Besitz: ihr Bruder', explanation: 'the girl whose brother … – whose = deren/dessen',
  }),
  q('rel-14', T.rel, 'grammar', {
    type: 'fill_gap', question: 'A juggler is a person ___ can throw and catch lots of balls.', correct: 'who', alternativeCorrect: ['that'],
    hint: 'a person', explanation: 'a person who (oder that) can … – who für Personen',
  }),
  q('rel-15', T.rel, 'grammar', {
    type: 'fill_gap', question: 'I’d like to live in a house ___ has a big garden.', correct: 'which', alternativeCorrect: ['that'],
    hint: 'a house = Ding', explanation: 'a house which (oder that) has a big garden',
  }),
  q('rel-16', T.rel, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'Is that the house ___ roof is green?', correct: 'whose',
    hint: 'das Dach gehört zum Haus', explanation: 'the house whose roof … – whose auch bei Dingen',
  }),
  q('rel-17', T.rel, 'grammar', {
    type: 'fill_gap', question: 'The players ___ won the match got a cup.', correct: 'who', alternativeCorrect: ['that'],
    hint: 'the players = Personen', explanation: 'The players who (oder that) won … – who für Personen',
  }),
  q('rel-18', T.rel, 'grammar', {
    type: 'fill_gap', difficulty: 2, question: 'I can’t find the key ___ opens the garden door.', correct: 'which', alternativeCorrect: ['that'],
    hint: 'the key = Ding', explanation: 'the key which (oder that) opens … – which für Dinge',
  }),
  q('rel-19', T.rel, 'grammar', {
    type: 'word_order', difficulty: 2, question: 'Bring die Wörter in die richtige Reihenfolge:',
    words: ['is my uncle', 'who', 'The man', 'a red hat', 'is wearing'], correct: 'The man who is wearing a red hat is my uncle',
    hint: 'Der Relativsatz steht direkt hinter „The man“.', explanation: 'The man who is wearing a red hat is my uncle.',
  }),
  q('rel-20', T.rel, 'grammar', {
    type: 'translate', difficulty: 3, question: 'Schreib auf Englisch: „Ich habe eine Freundin, die drei Sprachen spricht.“',
    correct: 'I have a friend who speaks three languages',
    alternativeCorrect: ['I have got a friend who speaks three languages', 'I have a friend that speaks three languages', 'I have got a friend that speaks three languages'],
    hint: 'Freundin = Person', explanation: 'I have a friend who speaks three languages. – Im Englischen kein Komma vor who.',
  }),
  q('rel-21', T.rel, 'grammar', {
    type: 'translate', difficulty: 3, question: 'Schreib auf Englisch: „Wir haben ein Auto, das sehr alt ist.“',
    correct: 'We have a car which is very old',
    alternativeCorrect: ['We have got a car which is very old', 'We have a car that is very old', 'We have got a car that is very old'],
    hint: 'Auto = Ding', explanation: 'We have (got) a car which is very old. – which für Dinge',
  }),
  q('rel-22', T.rel, 'grammar', {
    type: 'translate', difficulty: 3, question: 'Schreib auf Englisch: „Kennst du den Jungen, dessen Schwester in meiner Klasse ist?“',
    correct: 'Do you know the boy whose sister is in my class',
    hint: 'dessen = Besitz', explanation: 'Do you know the boy whose sister is in my class? – whose = dessen/deren',
  }),

  // ---------- Relative and contact clauses (Heft 04.12.) ----------
  // Nach dem Relativpronomen kommt ein Verb → Pronomen = Subjekt → nötig.
  // Nach dem Relativpronomen kommt ein Subjekt → Pronomen = Objekt → kann weg (contact clause).
  q('con-1', T.con, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'Kann man das Relativpronomen weglassen? „The treasure which we found was very old.“',
    options: ['Ja – nach which kommt das Subjekt „we“.', 'Nein – nach which kommt ein Verb.', 'Nein – which darf man nie weglassen.'],
    correct: 'Ja – nach which kommt das Subjekt „we“.',
    hint: 'Welches Wort kommt nach which?', explanation: 'Nach which kommt „we“ (Subjekt) → which ist das Objekt → weglassen: The treasure we found was very old.',
  }),
  q('con-2', T.con, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'Kann man das Relativpronomen weglassen? „The girl who helped me is in Year 7.“',
    options: ['Nein – nach who kommt das Verb „helped“.', 'Ja – nach who kommt ein Subjekt.', 'Ja – who kann man immer weglassen.'],
    correct: 'Nein – nach who kommt das Verb „helped“.',
    hint: 'Welches Wort kommt nach who?', explanation: 'Nach who kommt ein Verb → who ist das Subjekt des Relativsatzes → you need it.',
  }),
  q('con-3', T.con, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'In welchem Satz kann man das Relativpronomen weglassen?',
    options: ['The film that we watched was boring.', 'The film that was on TV was boring.', 'The dog that sleeps in the kitchen is old.'],
    correct: 'The film that we watched was boring.',
    hint: 'Suche: Relativpronomen + Subjekt', explanation: 'that we watched: Nach that kommt „we“ → that ist Objekt → The film we watched was boring.',
  }),
  q('con-4', T.con, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'In welchem Satz darf man das Relativpronomen NICHT weglassen?',
    options: ['The man who lives next door is a cook.', 'The man who I met at the club is a cook.', 'The cake which my dad baked was great.'],
    correct: 'The man who lives next door is a cook.',
    hint: 'Suche: Relativpronomen + Verb', explanation: 'who lives: Nach who kommt ein Verb → who ist Subjekt → you need it.',
  }),
  q('con-5', T.con, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'Welcher Satz ist richtig?',
    options: ['The jacket I bought yesterday is too small.', 'The boy plays the guitar is my brother.', 'The bus goes to the zoo is late.'],
    correct: 'The jacket I bought yesterday is too small.',
    hint: 'Contact clause nur, wenn danach ein Subjekt kommt', explanation: 'The jacket (which) I bought … – „I“ ist Subjekt, also darf which fehlen. In den anderen Sätzen fehlt who bzw. which vor dem Verb.',
  }),
  q('con-6', T.con, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: 'Welcher Satz ist richtig?',
    options: ['The woman who teaches us French is from Paris.', 'The woman teaches us French is from Paris.', 'The woman which teaches us French is from Paris.'],
    correct: 'The woman who teaches us French is from Paris.',
    hint: 'Person + Verb danach', explanation: 'who teaches: Nach who kommt ein Verb → who ist Subjekt und muss stehen. which nur für Dinge.',
  }),
  q('con-7', T.con, 'grammar', {
    type: 'multiple_choice', question: 'Was ist eine contact clause?',
    options: ['Ein Relativsatz ohne Relativpronomen', 'Ein Hauptsatz mit „and“', 'Ein Relativsatz mit whose'],
    correct: 'Ein Relativsatz ohne Relativpronomen',
    hint: 'Heft: Contact clause', explanation: 'Eine contact clause ist ein Relativsatz ohne who/which/that – möglich, wenn das Pronomen das Objekt ist.',
  }),
  q('con-8', T.con, 'grammar', {
    type: 'multiple_choice', question: 'Wann braucht man das Relativpronomen?',
    options: ['Wenn danach ein Verb kommt – es ist das Subjekt des Relativsatzes.', 'Wenn danach ein Subjekt kommt – es ist das Objekt des Relativsatzes.', 'Immer, ohne Ausnahme.'],
    correct: 'Wenn danach ein Verb kommt – es ist das Subjekt des Relativsatzes.',
    hint: 'Heft: „You need it.“', explanation: 'Relativpronomen + Verb → Pronomen = Subjekt → you need it.',
  }),
  q('con-9', T.con, 'grammar', {
    type: 'multiple_choice', question: 'Wann kann man das Relativpronomen weglassen?',
    options: ['Wenn es das Objekt des Relativsatzes ist – danach kommt ein Subjekt.', 'Wenn es das Subjekt des Relativsatzes ist – danach kommt ein Verb.', 'Nur bei whose.'],
    correct: 'Wenn es das Objekt des Relativsatzes ist – danach kommt ein Subjekt.',
    hint: 'Heft: „You don’t need it.“', explanation: 'Relativpronomen + Subjekt → Pronomen = Objekt → you don’t need it (contact clause).',
  }),
  q('con-10', T.con, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: '„The song which they played last was my favourite.“ – Was ist which in diesem Relativsatz?',
    options: ['Objekt – danach kommt das Subjekt „they“.', 'Subjekt – danach kommt ein Verb.', 'Ein Verb'],
    correct: 'Objekt – danach kommt das Subjekt „they“.',
    hint: 'Welches Wort folgt?', explanation: 'which they played: „they“ ist Subjekt → which ist Objekt → The song they played last was my favourite.',
  }),
  q('con-11', T.con, 'grammar', {
    type: 'multiple_choice', difficulty: 2, question: '„The dog which barks all night lives next door.“ – Was ist which in diesem Relativsatz?',
    options: ['Subjekt – danach kommt das Verb „barks“.', 'Objekt – danach kommt ein Subjekt.', 'Ein Nomen'],
    correct: 'Subjekt – danach kommt das Verb „barks“.',
    hint: 'Welches Wort folgt?', explanation: 'which barks: Nach which kommt ein Verb → which ist Subjekt → you need it.',
  }),
  q('con-12', T.con, 'grammar', {
    type: 'translate', difficulty: 2, question: 'Lass das Relativpronomen weg (contact clause): „The pizza that we made was delicious.“',
    correct: 'The pizza we made was delicious',
    hint: 'that streichen', explanation: 'The pizza we made was delicious. – Nach that kommt „we“ (Subjekt), also darf that weg.',
  }),
  q('con-13', T.con, 'grammar', {
    type: 'translate', difficulty: 2, question: 'Lass das Relativpronomen weg (contact clause): „The foreign language which I want to learn is Spanish.“',
    correct: 'The foreign language I want to learn is Spanish',
    hint: 'which streichen', explanation: 'The foreign language I want to learn is Spanish. – Nach which kommt „I“ (Subjekt).',
  }),
  q('con-14', T.con, 'grammar', {
    type: 'translate', difficulty: 2, question: 'Lass das Relativpronomen weg (contact clause): „Is this the jacket that you lost?“',
    correct: 'Is this the jacket you lost',
    hint: 'that streichen', explanation: 'Is this the jacket you lost? – Nach that kommt „you“ (Subjekt).',
  }),
  q('con-15', T.con, 'grammar', {
    type: 'translate', difficulty: 2, question: 'Lass das Relativpronomen weg (contact clause): „The people who we met in Florida were very nice.“',
    correct: 'The people we met in Florida were very nice',
    hint: 'who streichen', explanation: 'The people we met in Florida were very nice. – Nach who kommt „we“ (Subjekt).',
  }),
  q('con-16', T.con, 'grammar', {
    type: 'word_order', difficulty: 2, question: 'Bring die Wörter in die richtige Reihenfolge (contact clause):',
    words: ['is very exciting', 'I', 'The book', 'am reading'], correct: 'The book I am reading is very exciting',
    hint: 'Nomen + Subjekt + Verb …', explanation: 'The book I am reading is very exciting. – „(which) I am reading“ beschreibt the book.',
  }),
  q('con-17', T.con, 'grammar', {
    type: 'word_order', difficulty: 2, question: 'Bring die Wörter in die richtige Reihenfolge (contact clause):',
    words: ['was great', 'Mia', 'The presentation', 'gave yesterday'], correct: 'The presentation Mia gave yesterday was great',
    hint: 'Nomen + Subjekt + Verb …', explanation: 'The presentation Mia gave yesterday was great. – „(which) Mia gave yesterday“ beschreibt the presentation.',
  }),
  q('con-18', T.con, 'grammar', {
    type: 'translate', difficulty: 3, question: 'Schreib auf Englisch: „Das ist der Schatz, den wir gefunden haben.“',
    correct: 'This is the treasure we found',
    alternativeCorrect: others('This is the treasure we found', forms(['This is the treasure', 'That is the treasure'], ['', 'which', 'that'], ['we found', 'we have found'])),
    hint: 'den = Objekt → Pronomen kann weg', explanation: 'This is the treasure (which/that) we found. – Nach dem Pronomen kommt „we“, also geht es auch ohne.',
  }),
  q('con-19', T.con, 'grammar', {
    type: 'translate', difficulty: 3, question: 'Schreib auf Englisch: „Das Mädchen, das wir dort sehen, ist meine Schwester.“',
    correct: 'The girl we can see there is my sister',
    alternativeCorrect: others('The girl we can see there is my sister', forms(['The girl'], ['', 'who', 'that'], ['we can see there is my sister', 'we see there is my sister'])),
    hint: 'das = Objekt → Pronomen kann weg', explanation: 'The girl (who/that) we can see there is my sister. – Nach dem Pronomen kommt „we“.',
  }),
  q('con-20', T.con, 'grammar', {
    type: 'translate', difficulty: 3, question: 'Schreib auf Englisch: „Ich kenne ein Mädchen, das jonglieren kann.“',
    correct: 'I know a girl who can juggle', alternativeCorrect: ['I know a girl that can juggle'],
    hint: 'jonglieren = to juggle · Pronomen + Verb?', explanation: 'I know a girl who can juggle. – Nach who kommt ein Verb (can) → who ist Subjekt und muss stehen.',
  }),
  q('con-21', T.con, 'grammar', {
    type: 'translate', difficulty: 2, question: 'Schreib den Satz mit Relativpronomen: „The club I joined meets on Fridays.“',
    correct: 'The club which I joined meets on Fridays', alternativeCorrect: ['The club that I joined meets on Fridays'],
    hint: 'the club = Ding', explanation: 'The club which (oder that) I joined meets on Fridays. – which für Dinge; als contact clause darf es fehlen.',
  }),
];

export default questionsEN6U2;
