// Englisch Klasse 6 – Unit 2, Vorbereitung auf die Ex (Wunsch des Nutzers, 2026-12-03).
// Grundlage: die Hefteinträge der Kinder „The comparison of adjectives“ (23.11.) und „Relative pronouns“ (30.11.),
// dazu der Kasten „Comparing things“ im Vokabelteil (S. 206) und die Übung S. 28/9 (03.12.) nur als Muster –
// alle Sätze selbst formuliert, keine Sätze aus Buch oder Heft übernommen.
// Hinweis: Kein Komma und kein Semikolon in `correct` von Freitext-Fragen – die trennen dort
// Alternativen. Weitere richtige Lösungen → alternativeCorrect.

const EXAM = 'en6-u2';

const T = {
  comp: ['en_comparison', 'Comparison of adjectives'],
  rel: ['en_relative', 'Relative pronouns'],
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
    hint: 'the bike = Ding', explanation: 'the bike which I got … – which für Dinge',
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
];

export default questionsEN6U2;
