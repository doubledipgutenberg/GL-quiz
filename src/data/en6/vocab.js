// Englisch Klasse 6 – Vokabeln (Band 2 des Englisch-Lehrwerks; der Name steht nirgends im Repo).
// Quelle: Vokabelteil des Buchs (Unit 1: S. 195–201, Unit 2: S. 205–209) + Vokabelheft der Kinder
// (siehe VOCAB_EN6_U1_review.md und VOCAB_EN6_U2_review.md).
// Diese Datei hat KEINE Importe, damit scripts/export-audio-manifest.mjs sie direkt mit Node lesen kann.
//
// Aufbau wie src/data/fr6/vocab.js: Jede Lieferung ist ein BATCH mit dem Datum, an dem sie ins Quiz
// kam (`added`). „Nur neue Vokabeln“ filtert den Wortschatz auf den jüngsten Batch.
// Felder pro Eintrag: en, de, optional alt (weitere richtige engl. Antworten),
// altDe (weitere richtige dt. Antworten), minAnswers (Ausnahme von „mind. zwei Bedeutungen“ bei ≥ 3 Teilen, z. B.
// bei bloßen Formen wie sollte/solltest), say (gesprochener Text, falls abweichend), sayPhonemes (Laute
// direkt, wenn Kokoro falsch ausspricht – z. B. „what a“ sonst mit Buchstaben-A /eɪ/),
// ex (kurzer Beispielsatz, eigene Formulierung – wird bei Hör-Karten nach dem Wort vorgelesen;
// die [Klammer] markiert die Lücke für den Lückentext, siehe gapOf).
// tip (Tipp zum Lückentext, erst nach Tippen sichtbar; seit 2026-11-16 Pflicht zu jedem ex): inhaltlicher Kontext auf
// Englisch, eine Andeutung – nie das gesuchte Wort, nie die Übersetzung, keine direkte Beschreibung des Worts.

export const COURSE = 'en-6';

const BATCHES = [
  {
    exam: 'en6-u1',
    added: '2026-10-11',
    sections: [
      {
        section: 'Unit 1 – Check-in',
        items: [
          { en: 'embarrassing', de: 'peinlich', ex: 'Oh no, this photo is so [embarrassing]!', tip: 'Everybody at school can see you with chocolate all over your face.' },
          { en: 'to end up', de: 'enden; landen', ex: 'Our ball [ended up] in the river.', tip: "We kicked it too hard – splash! Now it's in the water." },
          { en: 'yearbook', de: 'Jahrbuch', ex: "There's a funny photo of me in the [yearbook].", tip: 'In June, every pupil gets one with all the class photos, and friends write messages in it.' },
          { en: 'real', de: 'echt; richtig; wirklich', ex: 'Is that a [real] eagle?', tip: "It's not a toy and not a photo – it's alive and it's flying!" },
          { en: 'show-off', de: 'Angeber/-in', say: 'show-off', ex: "Don't be such a [show-off]!", tip: "Look at me! I'm the best! My phone is the best!" },
          { en: 'art', de: 'Kunst', ex: '[Art] is my favourite subject.', tip: 'I love painting and drawing pictures at school.' },
          { en: 'what a …', de: 'was für ein/-e …; welch ein/-e …', alt: ['what a'], say: 'what a', sayPhonemes: 'wˈɒt ə', ex: '[What a] nice surprise!', tip: "Grandma is here! I didn't know she was coming!" },
          { en: 'home town', de: 'Heimatstadt', alt: ['hometown'], ex: 'My [home town] is small but nice.', tip: "I was born there and I've lived there all my life." },
          { en: 'likes and dislikes', de: 'Vorlieben und Abneigungen', ex: 'Tell me about your [likes and dislikes].', tip: 'What do you love? What do you hate?' },
          { en: 'huge', de: 'riesig; riesengroß; gewaltig', ex: 'Their new house is [huge]!', tip: 'It has twelve bedrooms and a swimming pool!' },
          { en: 'field', de: 'Feld; Wiese; Weide; Acker', ex: 'There are three horses in the [field].', tip: 'Grass, a fence and lots of space on a farm.' },
          { en: 'hill', de: 'Berg; Hügel', ex: 'We walked up the [hill].', tip: "It's not a mountain, but our legs were tired at the top!" },
          { en: 'outdoors', de: 'draußen; im Freien', ex: 'In summer we often eat [outdoors].', tip: 'When the sun is shining, we have lunch in the garden.' },
          { en: 'indoors', de: 'drinnen; im Haus', ex: "It's raining, so let's play [indoors].", tip: "We can't go into the garden, so we stay in the living room." },
          { en: 'to hang out (with) (infml)', de: 'rumhängen (mit); sich herumtreiben (mit); sich treffen (mit)', alt: ['to hang out with'], say: 'to hang out with', ex: 'I like [to hang out] with my friends at the weekend.', tip: 'We just sit in the park, talk and have fun together.' },
          { en: 'mall', de: 'Einkaufszentrum', alt: ['shopping mall'], ex: "Let's meet at the [mall].", tip: 'We want to go shopping and eat ice cream there.' },
          { en: 'eagle', de: 'Adler', ex: 'The [eagle] is flying over the hill.', tip: "It's a big bird, and it's looking for a mouse from the sky." },
          { en: 'feeling', de: 'Gefühl', ex: 'I have a good [feeling] about the race.', tip: 'I think we can win today – I just know it!' },
          { en: 'embarrassed', de: 'verlegen', ex: 'I was so [embarrassed] when I fell.', tip: 'Everybody laughed, and my face went red.' },
          { en: 'nervous', de: 'nervös; aufgeregt', ex: "I'm always [nervous] before a test.", tip: "My hands are shaking and I can't eat breakfast." },
          { en: 'proud (of)', de: 'stolz (auf)', say: 'proud of', ex: 'My mum is [proud] of me.', tip: 'I got the best mark in the class, and she told everybody!' },
          { en: 'report', de: 'Bericht; Meldung', ex: 'We have to write a [report] about our trip.', tip: 'Write about where we went, what we saw and what we did.' },
          { en: 'during (+ noun)', de: 'während (+ Nomen)', say: 'during', ex: "Please don't talk [during] the film.", tip: 'The cinema is dark and everybody is watching – shhh!' },
        ],
      },
      {
        section: 'Unit 1 – Station 1',
        items: [
          { en: 'actually', de: 'tatsächlich; wirklich; eigentlich', ex: "[Actually], I don't like pizza.", tip: "Everybody thinks I love it, but that's not true!" },
          { en: 'barrel', de: 'Fass; Tonne', ex: 'The [barrel] is full of apples.', tip: 'On the farm, the apples go into a big wooden thing – you can roll it!' },
          { en: 'race', de: 'Wettlauf; Rennen', ex: 'Who won the [race]?', tip: 'Ready, steady, go! The runners start.' },
          { en: 'daughter', de: 'Tochter', ex: 'Mrs Smith has two [daughters].', tip: "Their names are Emma and Lily, and they're both girls." },
          { en: 'wheelchair', de: 'Rollstuhl', ex: 'My grandpa is in a [wheelchair].', tip: "He can't walk any more, so he moves around on wheels." },
          { en: 'to teach', de: 'unterrichten; lehren; beibringen', ex: 'Can you [teach] me to swim?', tip: "I can't swim yet. You're a good swimmer – please show me how!" },
          { en: 'to tease sb', de: 'jmdn. aufziehen; jmdn. hänseln; jmdn. ärgern', alt: ['to tease'], say: 'to tease somebody', ex: 'Please stop [teasing] your little brother!', tip: "Stop laughing at him and calling him 'baby'!" },
          { en: 'latest', de: 'neueste/-r/-s', altDe: ['neuste/-r/-s'], ex: 'Have you heard their [latest] song?', tip: "The band only finished it last week – it's brand new!" },
          { en: 'movie (AE)', de: 'Film', alt: ['film'], say: 'movie', ex: "Let's watch a [movie] tonight.", tip: "Let's get popcorn and turn on the TV." },
          { en: 'movie theater (AE)', de: 'Kino (amerik.)', alt: ['cinema'], say: 'movie theater', ex: 'We went to the [movie theater] on Saturday.', tip: 'We bought popcorn and watched a film on a really big screen.' },
          { en: "There's nothing more exciting than …", de: 'Es gibt nichts Spannenderes als …', alt: ['There is nothing more exciting than'], say: "There's nothing more exciting than", ex: "[There's nothing more exciting than] a horse race.", tip: 'For me, horse races are the best thing in the world – so thrilling!' },
          { en: 'bird', de: 'Vogel', ex: 'A little [bird] is sitting on the bench.', tip: "It's singing in the tree and it has feathers." },
          { en: 'air', de: 'Luft', ex: 'The [air] in the mountains is so fresh.', tip: "Take a deep breath up there – it's so clean!" },
          { en: 'a bit', de: 'ein bisschen; ein wenig', ex: "I'm [a bit] tired today.", tip: "I went to bed late, but I'm OK." },
          { en: 'worried', de: 'beunruhigt; besorgt', ex: "Mum is [worried] because it's late.", tip: "It's late and my brother isn't home yet. Where is he?" },
          { en: 'to move (house)', de: 'umziehen', say: 'to move house', ex: "We're going [to move] house next year.", tip: "We're packing boxes because we want to live in a new place." },
          { en: 'to worry', de: 'sich Sorgen machen', ex: "Don't [worry], everything is OK.", tip: "It's going to be fine – relax!" },
          { en: 'plan', de: 'Plan; Entwurf', ex: 'What are your [plans] for the holidays?', tip: 'Are you going to the beach? Visiting grandma? What will you do?' },
          { en: 'life (pl lives)', de: 'Leben', alt: ['lives'], say: 'life, lives', ex: 'I love my [life] in the country.', tip: 'Every day: animals, fields and fresh air on the farm.' },
          { en: 'to have to', de: 'müssen', ex: 'I [have to] do my homework now.', tip: "Mum says I can't play before it's done." },
          { en: 'to tell', de: 'erkennen; wissen', ex: 'Can you [tell] which twin is Lucy?', tip: 'They look the same! Who is who?' },
          { en: 'to point', de: 'zeigen', ex: "It isn't nice [to point] at people.", tip: "Don't use your finger to show everybody that man!" },
          { en: 'bench', de: 'Bank; Sitzbank', ex: "Let's sit on that [bench].", tip: "We're tired. Look, there's a seat for two in the park." },
          { en: 'to grow up', de: 'aufwachsen; erwachsen werden', ex: 'I [grew up] in a small town.', tip: 'I lived there from when I was a baby until I was ten.' },
        ],
      },
      {
        // Kasten „Numbers“ (S. 197), im Heft am 09.10. eingetragen.
        section: 'Unit 1 – Numbers',
        items: [
          { en: 'one thousand', de: 'eintausend', alt: ['a thousand'], altDe: ['tausend', '1000', '1.000'], ex: '[One thousand] people came to the concert.', tip: '10 × 100' },
          { en: 'ten thousand', de: 'zehntausend', altDe: ['10000', '10.000'], ex: '[Ten thousand] fans watched the match.', tip: '10 × 1,000' },
          { en: 'one hundred thousand', de: 'hunderttausend', alt: ['a hundred thousand'], altDe: ['einhunderttausend', '100000', '100.000'], ex: '[One hundred thousand] people live in this city.', tip: '100 × 1,000' },
          { en: 'one million', de: 'eine Million', alt: ['a million'], altDe: ['1000000', '1.000.000'], ex: '[One million] people visit this museum every year.', tip: '1,000 × 1,000' },
          // Kein '1,5' als Alternative: Komma trennt im Antwort-Check Alternativen.
          { en: 'one point five', de: 'eins Komma fünf', ex: 'The bottle has [one point five] litres of water.', tip: 'A big bottle and half a bottle more.' },
        ],
      },
      {
        // Kasten „City and country“ (S. 197).
        section: 'Unit 1 – City and country',
        items: [
          { en: 'noise', de: 'Lärm', ex: "What's that [noise]?", tip: 'Bang! Crash! Boom! What was that?' },
          { en: 'pollution', de: 'Verschmutzung', ex: 'Cars cause a lot of [pollution].', tip: 'Dirty air and smoke from the exhausts.' },
          { en: 'traffic jam', de: 'Stau', ex: 'We were late because of a [traffic jam].', tip: 'Hundreds of cars on the motorway, and nobody was moving.' },
          { en: 'shopping mall', de: 'Einkaufszentrum', alt: ['mall'], ex: 'The new [shopping mall] has fifty shops.', tip: 'You can buy clothes, shoes and games there – all under one roof.' },
          { en: 'event', de: 'Veranstaltung', ex: 'The school party is a big [event].', tip: 'Music, food, games – everybody is coming!' },
          { en: 'public transport', de: 'öffentlicher Nahverkehr', ex: 'In the city I always use [public transport].', tip: 'I take the bus, the tram and the underground.' },
          { en: 'cheap', de: 'billig', ex: 'This T-shirt was really [cheap].', tip: 'It only cost two pounds!' },
          { en: 'expensive', de: 'teuer', ex: 'The new phone is too [expensive].', tip: "It costs a thousand euros! I can't buy it." },
          { en: 'far away', de: 'weit entfernt', ex: 'My grandma lives [far away].', tip: 'It takes eight hours by car to visit her.' },
          { en: 'space', de: 'Platz', ex: "There isn't enough [space] in my room.", tip: "My bed, my desk and my wardrobe – I can't move!" },
          { en: 'pet', de: 'Haustier', ex: 'Have you got a [pet]?', tip: 'A dog, a cat or a hamster at home?' },
          { en: 'outdoor activity', de: 'Freiluftaktivität', ex: 'Hiking is my favourite [outdoor activity].', tip: 'I love walking in the mountains in the fresh air.' },
        ],
      },
      {
        section: 'Unit 1 – Station 2 (bis „to fix“)',
        items: [
          { en: 'youth', de: 'Jugend', ex: 'My grandpa often talks about his [youth].', tip: 'When he was a teenager, many years ago …' },
          { en: 'close', de: 'nahe', ex: 'Our school is [close] to the park.', tip: 'We can walk there in two minutes.' },
          { en: 'almost', de: 'fast; beinahe', ex: "It's [almost] eight o'clock!", tip: "It's 7:58 – we're late!" },
          { en: 'judge', de: 'Juror/-in; Richter/-in', ex: 'The [judges] liked her song.', tip: 'On the TV show, three people give points to the singers.' },
          { en: 'point', de: 'Punkt; Komma (bei Zahlenangaben)', ex: 'Our team got ten [points].', tip: 'The scoreboard says: Red team 10 – Blue team 8.' },
          { en: 'second', de: 'Sekunde', ex: 'Wait a [second]!', tip: 'Not a minute – just one tick of the clock!' },
          { en: 'turn', de: 'Wendung; Drehung', ex: 'The horse made a fast [turn].', tip: 'It ran straight, then suddenly went left!' },
          { en: 'poor', de: 'arm', ex: 'The [poor] dog is wet and cold.', tip: "Oh, look at him! He has no home and it's raining. I feel sorry for him." },
          { en: 'to get', de: 'werden', ex: 'I always [get] tired after school.', tip: "After school I'm always sleepy." },
          { en: 'to fall off', de: 'herunterfallen; hinunterfallen', ex: "Be careful, don't [fall off] your bike!", tip: 'Ouch! The bike stops and you land on the street.' },
          { en: 'mad', de: 'verrückt; wütend', ex: 'Dad was [mad] because I was late.', tip: 'His face went red and he shouted at me.' },
          { en: 'What a shame!', de: 'Wie schade!', ex: "You can't come? [What a shame!]", tip: "Oh no, I'm sad you won't be at my party." },
          { en: 'to train', de: 'trainieren', ex: 'Our team [trains] every Tuesday.', tip: 'Every Tuesday the players run and play together to get better.' },
          { en: 'to fix', de: 'reparieren; befestigen', ex: 'Can you [fix] my bike, please?', tip: 'My bike is broken. Can you make it work again?' },
        ],
      },
    ],
  },
  {
    exam: 'en6-u1',
    added: '2026-10-12',
    sections: [
      {
        // Vokabelheft, Eintrag vom 12.10. – die Wörter nach „to fix“.
        section: 'Unit 1 – Heft 12.10.',
        items: [
          { en: 'positive', de: 'positiv', ex: 'Her answer was [positive].', tip: "She said: 'Yes! Great idea!'" },
          { en: 'negative', de: 'negativ; verneint', ex: "Don't be so [negative], we can win!", tip: "Stop saying 'We can't! We'll lose!'" },
          { en: 'up', de: 'hinauf; (nach) oben', ex: 'The cat ran [up] the tree.', tip: 'The dog was barking, so the cat climbed to the top.' },
          { en: 'watch', de: 'Armbanduhr', ex: 'My new [watch] was a present from my grandma.', tip: "Now I always know the time – it's on my arm!" },
          { en: 'to be interested (in)', de: 'interessiert sein (an); sich interessieren (für)', alt: ['to be interested in'], say: 'to be interested in', ex: 'Are you [interested] in horses?', tip: 'Do you like reading about horses and watching them?' },
          { en: 'I see.', de: 'Ich verstehe; Aha; Ach so!', ex: 'Oh, [I see]! Now I understand.', tip: "Ah, OK – now it's clear!" },
          { en: 'I mean', de: 'ich meine', ex: '[I mean], he is really nice.', tip: 'Let me say it again in other words …' },
          { en: 'both', de: 'beide', ex: '[Both] of my brothers play football.', tip: 'My two brothers: Tom plays football, and Sam plays too.' },
        ],
      },
    ],
  },
  {
    exam: 'en6-u1',
    added: '2026-10-16',
    sections: [
      {
        // Buch S. 199 (Fotos vom 16.10.), vom Nutzer geprüft; zusätzliche Antworten mit ihm abgestimmt.
        section: 'Unit 1 – Skills: How to use a dictionary',
        items: [
          { en: 'electronic', de: 'elektronisch', ex: 'My little sister has an [electronic] toy that can talk.', tip: 'It has batteries and buttons.' },
          { en: 'search', de: 'Suche; Such-', ex: 'Use the [search] button to find the song.', tip: 'Type the name and the app finds it for you.' },
          { en: 'to look up', de: 'nachschlagen; nachschauen', ex: "Can you [look up] the word 'yearbook' for me?", tip: 'Open the dictionary and find the word.' },
          { en: 'meaning', de: 'Bedeutung; Sinn', ex: 'Do you know the [meaning] of this word?', tip: 'What does this word say in German?' },
          { en: 'time', de: 'Mal', altDe: ['Zeit'], ex: 'We went to London two [times] last year.', tip: 'We went in May and again in August.' },
        ],
      },
      {
        section: 'Unit 1 – Story: What a wonderful world',
        items: [
          { en: 'wonderful', de: 'wunderbar', ex: 'We had a [wonderful] day at the beach.', tip: 'Sun, sea, ice cream – it was perfect!' },
          { en: 'news (sg)', de: 'Nachricht(en); Neuigkeit(en)', altDe: ['Nachrichten', 'Neuigkeiten'], ex: 'Have you heard the [news]? We have a new teacher!', tip: "Guess what? Everybody's talking about it!" },
          { en: 'competition', de: 'Wettbewerb; Turnier', ex: 'Emma won the dance [competition].', tip: 'Twenty girls danced, and Emma got first prize.' },
          { en: 'title', de: 'Titel; Überschrift', ex: 'What is the [title] of your favourite book?', tip: "It's on the cover, in big letters: 'Harry Potter and the …'" },
          { en: 'to feel', de: 'sich anfühlen', altDe: ['anfühlen', 'fühlen', 'sich fühlen'], ex: 'The water [feels] cold today.', tip: 'Put your hand in the lake – brrr!' },
          { en: 'to share', de: 'teilen', ex: 'My brother and I [share] a room.', tip: "There's one room, but two beds – one for me and one for him." },
          { en: 'to enter', de: 'hineingehen; betreten; eintreten; hier: mitmachen', altDe: ['mitmachen'], ex: 'Are you going to [enter] the competition?', tip: 'Will you put your name on the list and join?' },
          { en: 'to be surprised', de: 'überrascht sein', altDe: ['überrascht'], ex: 'Mum was very [surprised] about her birthday party.', tip: "She didn't know about it – all her friends jumped out and shouted 'Happy birthday!'" },
          { en: 'himself', de: 'er/sich (selbst); selber', altDe: ['er selbst', 'sich selbst', 'selbst'], ex: 'Max made the cake all by [himself].', tip: 'Nobody helped him – not Mum, not Dad.' },
          { en: 'dirty', de: 'dreckig; schmutzig', ex: 'Take off your [dirty] shoes, please!', tip: 'You walked in the mud!' },
          { en: 'flower', de: 'Blume', ex: 'Grandpa has lots of [flowers] in his garden.', tip: 'Roses, tulips and daisies.' },
          { en: 'to notice', de: 'bemerken; wahrnehmen', ex: 'Nobody [noticed] the cat under the table.', tip: 'The cat was very quiet, so nobody saw it.' },
          { en: 'drawing', de: 'Zeichnung', ex: 'Your [drawing] of the horse is really good!', tip: 'You made it with a pencil, and it looks just like the horse!' },
          { en: 'could', de: 'konnte/-n; könnte/-n', ex: 'When I was four, I [could] already ride a bike.', tip: 'I learnt to ride a bike very early – at four!' },
          { en: 'confident', de: 'selbstsicher; selbstbewusst', ex: 'Lena is always [confident] before a test.', tip: 'She has learnt everything and she knows she can do it.' },
          { en: 'moment', de: 'Moment; Augenblick', ex: 'Can you wait a [moment]? I need my jacket.', tip: "I'm just getting my jacket – I'll be really quick!" },
        ],
      },
    ],
  },
  {
    // Stoffplan der Schulaufgabe am 26.10.2026: S. 195–201 („embarrassing“ bis „fishing“) inklusive der
    // grünen Kästen. Buch S. 200–201 (Fotos vom 19.10.) + Kasten „American English“ (S. 196, Scan vom 11.10.).
    exam: 'en6-u1',
    added: '2026-10-19',
    sections: [
      {
        section: 'Unit 1 – Story: What a wonderful world (S. 200)',
        items: [
          { en: 'brilliant', de: 'toll; prima; leuchtend', ex: 'Your idea is [brilliant]!', tip: "Wow, that's the best idea ever!" },
          { en: 'to leave', de: 'lassen; verlassen; abfahren; losgehen', ex: "Our bus [leaves] at eight o'clock.", tip: "At 8:00 the bus goes from the bus stop – don't be late!" },
          { en: 'quickly', de: 'schnell', ex: 'Come here [quickly]!', tip: 'Run! Hurry up!' },
          { en: 'eye', de: 'Auge', ex: 'Close your [eyes] and listen.', tip: "Don't look – just listen!" },
          { en: 'bee', de: 'Biene', ex: 'A [bee] is sitting on the flower.', tip: 'Buzz, buzz! It makes honey.' },
          { en: 'clever', de: 'schlau; klug', ex: 'My little sister is very [clever].', tip: "She can read at three and she's great at maths." },
          { en: 'amazing', de: 'unglaublich; toll; erstaunlich', ex: 'The view from the hill is [amazing]!', tip: 'You can see the whole town and the sea from up there – wow!' },
          { en: 'finished', de: 'fertig', ex: 'Are you [finished] with your homework?', tip: 'Is it all done? Can we go out and play now?' },
          { en: 'shocked', de: 'schockiert; geschockt', ex: 'We were [shocked] when we saw the accident.', tip: 'Two cars crashed right in front of us!' },
          { en: 'to steal', de: 'stehlen', ex: 'Did that boy [steal] your phone?', tip: "He took it and ran away – it isn't his!" },
          { en: 'to calm down', de: 'sich beruhigen', altDe: ['beruhigen'], ex: "Please [calm down], it's only a game!", tip: 'Take a deep breath and relax – no shouting!' },
          { en: 'to push', de: 'stoßen; schieben; schubsen', ex: "Don't [push] me!", tip: 'Stop it! I almost fell over!' },
          { en: 'to turn (a)round', de: '(sich) umdrehen; wenden', alt: ['to turn around'], say: 'to turn around', ex: 'Emily [turned around|turned round] when she heard her name.', tip: "Someone called 'Emily!' behind her." },
          { en: 'fight', de: 'Kampf; Streit', ex: 'The two brothers had a [fight] about the TV.', tip: 'They both wanted the remote control, and they shouted at each other.' },
          { en: 'upset', de: 'aufgebracht; bestürzt', ex: 'Lisa is [upset] because she lost her cat.', tip: "She's crying and she's very sad." },
          { en: 'idiot', de: 'Idiot/-in', ex: "Don't call your brother an [idiot]!", tip: "That's rude! He isn't stupid!" },
          { en: 'should', de: 'sollte; solltest; sollten; solltet', minAnswers: 1, ex: 'You [should] go to bed early tonight.', tip: "It's a good idea – tomorrow is a school day!" },
          { en: 'each other', de: 'einander; sich; sich gegenseitig', ex: 'Tom and Max help [each other] with their homework.', tip: 'Tom helps Max, and Max helps Tom.' },
          { en: 'to take out', de: 'herausnehmen', ex: 'Can you [take out] the milk, please?', tip: "Open the fridge – it's on the top shelf." },
          { en: 'paper', de: 'Papier', ex: 'I need a piece of [paper] for my drawing.', tip: 'My pencils are ready – but what do I draw on?' },
          { en: 'ready', de: 'fertig; bereit', ex: "Are you [ready]? Let's go!", tip: 'Have you got your shoes and your jacket on?' },
          { en: 'beginning', de: 'Anfang; Beginn', ex: "I didn't see the [beginning] of the movie.", tip: 'I was late, so I missed the first ten minutes.' },
          { en: 'related', de: 'verwandt; bezogen', ex: "The words 'teach' and 'teacher' are [related].", tip: "They're in the same word family." },
          { en: 'strong', de: 'stark', ex: 'My dad is very [strong].', tip: 'He can carry the heavy sofa on his own!' },
          { en: 'drama', de: 'Theater; Drama', ex: 'We have [drama] club after school.', tip: 'We act in plays on a stage.' },
          { en: 'to hate', de: 'hassen; nicht mögen', ex: 'I [hate] rainy days!', tip: "I really don't like them – grey skies and wet shoes, yuck!" },
        ],
      },
      {
        // Grüner Kasten „Feelings and reactions“ (S. 201) – nervous, embarrassed, surprised, upset, shocked sind schon drin.
        section: 'Unit 1 – Kasten: Feelings and reactions',
        items: [
          { en: 'excited', de: 'aufgeregt', ex: "I'm so [excited] about my birthday!", tip: "Only two more days – I can't wait!" },
          { en: 'angry', de: 'verärgert', altDe: ['wütend', 'sauer'], ex: "Dad is [angry] because I'm late again.", tip: "He's shouting: 'Late again?!'" },
          { en: 'in a good mood', de: 'guter Laune', altDe: ['gute Laune', 'gut gelaunt'], ex: 'Grandma is always [in a good mood].', tip: "She's always smiling and singing." },
          { en: 'in a bad mood', de: 'schlechter Laune', altDe: ['schlechte Laune', 'schlecht gelaunt'], ex: "Leave me alone, I'm [in a bad mood]!", tip: "Everything is terrible today, and I don't want to talk!" },
        ],
      },
      {
        section: 'Unit 1 – Check-out',
        items: [{ en: 'fishing', de: 'Angeln; Fischen; Fischerei', ex: 'My grandpa often goes [fishing] at the lake.', tip: 'He sits by the water with a rod and waits for a bite.' }],
      },
      {
        // Grüner Kasten „American English“ (S. 196): movie, movie theater, mall und hometown sind schon drin.
        // Karte = amerikanisches Wort; das britische Wort zählt beim Schreiben auf Englisch auch.
        section: 'Unit 1 – Kasten: American English',
        items: [
          { en: 'fall (AE)', de: 'Herbst', alt: ['autumn'], ex: 'My birthday is in [fall].', tip: "The leaves are red and brown – it's September or October." },
          { en: 'trash (AE)', de: 'Müll', alt: ['rubbish'], ex: 'Can you take out the [trash], please?', tip: 'Banana peels, empty bottles and old paper – out to the bin!' },
          { en: 'Math (AE)', de: 'Mathe', alt: ['Maths'], ex: 'We have [Math] on Monday and Friday.', tip: 'Numbers and sums: 2 + 2 = 4!' },
          { en: 'program (AE)', de: 'Programm; Sendung', alt: ['programme'], ex: "What's your favorite TV [program]?", tip: 'Do you like cartoons or quiz shows on TV?' },
          { en: 'dialog (AE)', de: 'Dialog', alt: ['dialogue'], ex: 'Read the [dialog] with a partner.', tip: 'Two people are talking: A says something, B answers.' },
          { en: 'organize (AE)', de: 'organisieren', alt: ['organise'], ex: "Let's [organize] a party for Emily!", tip: 'We need music, food and invitations – who does it all?' },
          { en: 'practice (AE)', de: 'üben; trainieren', alt: ['practise'], ex: 'I [practice] the piano every day.', tip: '30 minutes every day, so I get better and better.' },
          { en: 'not anymore (AE)', de: 'nicht mehr', alt: ['not any more'], ex: "We don't live in Berlin [anymore|any more].", tip: 'We lived there before, but now we live in Munich.' },
          { en: 'meter (AE)', de: 'Meter', alt: ['metre'], ex: 'The tree is ten [meters|metres] tall.', tip: "It's as tall as a house with three floors." },
        ],
      },
    ],
  },
  {
    // Unit 2, Buch S. 205–207 (Fotos vom 26.11.): von „drum“ bis einschließlich „stage“ (Wunsch des Nutzers),
    // mit dem grünen Kasten „Music“ (S. 205). Kasten „Comparing things“ (S. 206) = Grammatik, keine Karten.
    // Abschrift: VOCAB_EN6_U2_review.md.
    exam: 'en6-u2',
    added: '2026-11-26',
    sections: [
      {
        section: 'Unit 2 – Station 1: The most awesome music! (S. 205)',
        items: [
          { en: 'drum', de: 'Trommel', ex: 'Listen! Somebody next door is playing a [drum].', tip: "Boom, boom, boom – it's so loud, I can't sleep!" },
          { en: 'singer', de: 'Sänger/-in', ex: 'The [singer] of our band is my best friend.', tip: 'She stands at the front with the microphone.' },
          { en: 'instrument', de: 'Instrument', ex: 'Can you play an [instrument]?', tip: 'The piano, the guitar or the violin, maybe?' },
          // Buch: [kæ'hɒn] – Kokoro sagt sonst „kadschon“.
          { en: 'cajón', de: 'Cajón', alt: ['cajon'], altDe: ['Cajon'], sayPhonemes: 'kahˈɒn', ex: 'At the beach party, Leo played the [cajón|cajon].', tip: 'He sat on a wooden box and hit it with his hands.', sayExPhonemes: 'at ðə bˈiːtʃ pˈɑːti, lˈiːəʊ plˈeɪd ðə kahˈɒn.' },
          { en: 'wooden', de: 'hölzern; aus Holz', ex: 'Grandpa made a [wooden] box for my toys.', tip: 'He cut an old tree in the forest and worked on it for days.' },
          { en: 'less', de: 'weniger', ex: 'I want to watch [less] TV and read more books.', tip: 'Only half an hour a day from now on!' },
          { en: 'one, ones (pl)', de: 'eine/-r/-s', alt: ['one', 'ones'], ex: "I don't like the red shoes. I want the blue [ones].", tip: 'Blue is my favourite colour!' },
          { en: 'member', de: 'Mitglied', ex: 'My sister is a [member] of the swimming club.', tip: 'She goes there every Tuesday and has a club card.' },
        ],
      },
      {
        // Grüner Kasten „Music“ (S. 205): jede Wendung eine Karte; guitar/drums/cajón/maracas stehen schon einzeln.
        section: 'Unit 2 – Kasten: Music',
        items: [
          { en: 'to play an instrument', de: 'ein Instrument spielen', ex: 'Everybody in my family can [play an instrument].', tip: 'Dad has a guitar, Mum has a piano, and I have drums – we make a lot of noise!' },
          { en: 'to play the piano', de: 'Klavier spielen', ex: 'My grandma can [play the piano] really well.', tip: 'Black and white keys – and beautiful music!' },
          { en: 'to play the trombone', de: 'Posaune spielen', ex: 'In the school band, Ben [plays the trombone].', tip: "It's long, loud and made of metal, and one part moves in and out." },
          // „live“ im Satz sonst wie „liv“ → Laute direkt.
          { en: 'to perform live', de: 'live auftreten', ex: 'Our favourite band will [perform live] in Munich next week.', tip: "We've got tickets, so we can see them in person, not just on TV!", sayExPhonemes: 'ˌaʊə fˈeɪvɹɪt bˈand wɪl pəfˈɔːm lˈaɪv ɪn mjˈuːnɪk nˈɛkst wˈiːk.' },
          { en: 'to perform on stage', de: 'auf der Bühne auftreten', ex: 'At the school party, our class will [perform on stage].', tip: 'The whole school will watch us in the big hall!' },
          { en: 'to play a gig', de: 'einen Auftritt haben', ex: 'The band [played a gig] in a small café last night.', tip: 'About 30 people came to listen, and they loved the songs.' },
          { en: 'to have a rehearsal', de: 'eine Probe abhalten', ex: 'We [have a rehearsal] for our play every Friday.', tip: 'The show is next month, and we still forget some lines.' },
          { en: 'to dance to a rhythm', de: 'zu einem Rhythmus tanzen', ex: "This song is great – let's [dance to the rhythm|dance to a rhythm]!", tip: 'Boom-boom-clap, boom-boom-clap – move your feet!' },
          { en: 'to play music', de: 'Musik machen; Musik abspielen', ex: 'My brother and his friends [play music] in the garage.', tip: 'Guitars, drums and lots of noise every Saturday!' },
          { en: 'to listen to music', de: 'Musik hören', ex: 'I always [listen to music] when I do my homework.', tip: "I've got my headphones on, and my favourite songs are on." },
          { en: 'to go to a concert', de: 'zu einem Konzert gehen', ex: 'For my birthday I want to [go to a concert].', tip: 'My favourite band is in town next month!' },
          { en: 'to go to a musical', de: 'zu einem Musical gehen', ex: 'At Christmas we always [go to a musical] in the city.', tip: 'The actors sing and dance on stage to tell a story.' },
        ],
      },
      {
        section: 'Unit 2 – Station 1 (S. 206–207)',
        items: [
          { en: 'few', de: 'wenige', ex: 'Very [few] people came to the party.', tip: 'It was raining, so only four guests were there.' },
          { en: 'would', de: 'würde/-st/-n/-t', ex: 'I [would] love a new bike.', tip: "But it's very expensive, so I'm not sure I'll get one." },
          { en: 'at first', de: 'zuerst; zunächst', ex: '[At first] the water was cold, but then it was great.', tip: 'We jumped into the lake – brrr! Five minutes later we were happy.' },
          // Buch: [mə'rækəz] – Kokoro sagt sonst „ma-RAA-kas“.
          { en: 'maracas', de: 'Rumba-Rasseln', altDe: ['Rumbarasseln'], sayPhonemes: 'məɹˈakəz', ex: 'Shake the [maracas] to the music!', tip: 'They make a sound like rain on a roof.', sayExPhonemes: 'ʃˈeɪk ðə məɹˈakəz tə ðə mjˈuːzɪk!' },
          { en: 'to join', de: 'beitreten; sich anschließen; verbinden', ex: 'Can I [join] your team?', tip: "I'm good at football, and I want to play with you!" },
          { en: 'origin', de: 'Ursprung; Herkunft; Abstammung', ex: 'The word "pizza" is of Italian [origin].', tip: 'It comes from Italy, like spaghetti.' },
          { en: 'Cuban-American', de: 'Amerikaner/-in kubanischer Abstammung', alt: ['Cuban American'], ex: 'My friend Carla is [Cuban-American|Cuban American].', tip: 'She lives in Miami, but her grandparents came from Cuba.' },
          { en: 'Spanish', de: 'spanisch; Spanisch; Spanier/-in', ex: 'My cousin is learning [Spanish] at school.', tip: 'She wants to visit Madrid next summer.' },
          { en: 'common', de: 'üblich; gewöhnlich; (weit) verbreitet; gebräuchlich', ex: "'Smith' is a very [common] name in England.", tip: 'There are lots and lots of people with this name.' },
          { en: 'missing', de: 'fehlend; verschwunden', ex: 'Our cat is [missing]! Have you seen her?', tip: "We can't find her anywhere – not in the garden, not in the house." },
          { en: 'basic', de: 'grundlegend; Grund-', ex: 'First we learn the [basic] rules of the game.', tip: 'Easy things first – the difficult things come later.' },
          { en: 'biology', de: 'Biologie', ex: 'In [biology] we learn about plants and animals.', tip: 'Today we looked at a frog and a flower.' },
          { en: 'subject', de: 'Schulfach; Thema', ex: 'What is your best [subject] at school?', tip: 'Maths, English, Music or PE?' },
          { en: 'rainy', de: 'regnerisch', ex: 'On [rainy] days we stay indoors.', tip: 'Grey sky, wet streets and lots of umbrellas.' },
          { en: 'ocean', de: 'Ozean', ex: 'Sharks and whales live in the [ocean].', tip: "It's big, deep and full of salt water." },
          { en: 'hair', de: 'Haar; Haare', minAnswers: 1, ex: 'My little sister has long red [hair].', tip: 'Mum brushes it every morning.' },
          { en: 'to welcome', de: 'willkommen heißen', ex: "Let's [welcome] our new neighbours with a cake!", tip: "They moved in yesterday – let's say hello and be friendly." },
          // Buch: „High School (weiterführende Schule in den USA, Oberstufe)“ – ein Komma würde die Lösung zerteilen.
          { en: 'high school', de: 'High School (weiterführende Schule in den USA); Oberstufe', altDe: ['weiterführende Schule in den USA'], ex: 'My cousin in Texas goes to [high school].', tip: "She's 16, and she's in 11th grade." },
          { en: 'style', de: 'Stil', ex: 'I really like your [style]! Where did you get that jacket?', tip: 'Your clothes always look cool and different.' },
          { en: 'stage', de: 'Bühne', ex: 'The band is playing on a big [stage] in the park.', tip: 'Everybody can see them, because they are higher than the people.' },
        ],
      },
    ],
  },
  {
    // Unit 2, Buch S. 207–209 (Fotos vom 26.11. und 03.12.): Vorbereitung auf die Ex – ab „to mention“ (Station 2,
    // direkt nach „stage“) bis einschließlich „object“ (Wunsch des Nutzers). Kasten „History“ (S. 208): nur die
    // Verben, die noch keine Karte haben (to colonise = AE-Karte to colonize, to found / to immigrate stehen schon
    // in Station 2). Abschrift: VOCAB_EN6_U2_review.md.
    exam: 'en6-u2',
    added: '2026-12-03',
    sections: [
      {
        section: 'Unit 2 – Station 2: The people who made Florida (S. 207–208)',
        items: [
          { en: 'to mention', de: 'erwähnen', ex: 'Did Lisa [mention] the party?', tip: 'We talked for an hour, but she never said a word about Saturday.' },
          { en: 'to colonize (AE)', de: 'kolonisieren; besiedeln', alt: ['to colonise'], ex: 'The Spanish wanted to [colonize] large parts of America.', tip: 'Their ships brought soldiers and farmers, and they took the land for their king.' },
          { en: 'foam', de: 'Schaum; Gischt', ex: "There's lots of white [foam] on my hot chocolate.", tip: "It's soft and light, like a little cloud on top of the cup." },
          { en: 'sun', de: 'Sonne', ex: "The [sun] is shining – let's go to the beach!", tip: 'Blue sky, no clouds and 30 degrees.' },
          { en: 'to melt', de: 'schmelzen', ex: 'Eat your ice cream quickly, or it will [melt]!', tip: "It's a very hot day, and it's already dripping on your hand." },
          { en: 'rule', de: 'Herrschaft', ex: 'The country was under British [rule] for almost 200 years.', tip: 'The people there had to do what London wanted.' },
          { en: 'not … until', de: 'nicht bevor; erst wenn', alt: ['not until'], say: 'not until', ex: "We won't start dinner [until] Grandma is here.", tip: 'The table is ready, but one chair is still empty.' },
          { en: 'to build', de: 'bauen', ex: "Let's [build] a sandcastle!", tip: "We've got a bucket, a spade and lots of sand." },
          { en: 'runaway', de: 'Ausreißer/-in; Entlaufene/-r', ex: 'The police found the young [runaway] at the train station.', tip: 'He left home without telling his parents and wanted to go to London.' },
          { en: 'to found', de: 'gründen', ex: 'My grandpa [founded] our football club fifty years ago.', tip: 'Before that, the boys in our village had no team to play in.' },
          { en: 'to be born', de: 'geboren werden', ex: 'My little brother [was born] in May.', tip: 'His birthday party is always in the garden because the weather is nice then.' },
          { en: 'immigrant', de: 'Immigrant/-in; Einwanderer/Einwanderin', ex: 'My grandma came to Germany as a young [immigrant] from Italy.', tip: 'She left her home country when she was 20 and started a new life here.' },
          { en: 'to immigrate', de: 'einwandern', ex: 'Many Irish families [immigrated] to the USA a long time ago.', tip: 'They left their green island on big ships and started a new life in New York.' },
          { en: 'attractive', de: 'attraktiv', ex: 'The old town has lots of [attractive] buildings.', tip: 'Tourists love taking photos of them.' },
          { en: 'sense', de: 'Sinn', ex: 'Dogs have a very good [sense] of smell.', tip: 'They can find a sausage in your bag from far away!' },
          { en: 'hearing', de: 'Hören', ex: "Grandpa's [hearing] isn't very good anymore.", tip: "We always have to speak loudly, or he says 'What?'" },
          { en: 'taste', de: 'Geschmack', ex: 'This soup has a strange [taste].', tip: 'Hmm … did you put sugar in it instead of salt?' },
          { en: 'specialty (AE)', de: 'Spezialität; Besonderheit', alt: ['speciality'], ex: "Pancakes are my dad's [specialty].", tip: "He makes them every Sunday, and they're the best in town." },
          { en: 'chili', de: 'Chili', alt: ['chilli'], ex: "Careful – there's a lot of [chili|chilli] in this sauce!", tip: 'My mouth is on fire – give me some water!' },
          { en: 'to exist', de: 'existieren; bestehen', ex: 'Do you think dragons really [exist]?', tip: 'In stories they fly and breathe fire, but has anybody ever seen one?' },
          { en: 'to land', de: 'landen', ex: 'Our plane will [land] in New York at six o’clock.', tip: "Fasten your seatbelts – we're coming down soon!" },
          { en: 'to cook', de: 'kochen', ex: 'Can you [cook] spaghetti?', tip: 'Water, a pot and some tomato sauce – dinner is ready in 15 minutes.' },
          { en: 'class', de: 'Unterricht', ex: "Please don't use your phone in [class].", tip: 'The teacher is explaining something important, so put it in your bag.' },
          { en: 'finally', de: 'schließlich; endlich; zum Schluss; letztlich', ex: 'After three hours in the car, we [finally] arrived at the beach.', tip: "The kids asked 'Are we there yet?' about fifty times." },
          { en: 'to keep away from', de: '(sich) fernhalten von; meiden', ex: '[Keep away from] the fire!', tip: "It's very hot, and you could burn your fingers." },
          { en: 'to keep', de: 'halten; behalten; aufbewahren', ex: 'You can [keep] the book – it’s a present.', tip: "I've read it twice, and I think you'll love it too." },
        ],
      },
      {
        // Kasten „History“ (S. 208) – nur die Verben ohne eigene Karte.
        section: 'Unit 2 – Kasten: History (S. 208)',
        items: [
          { en: 'to conquer', de: 'erobern', ex: 'The Romans wanted to [conquer] many countries.', tip: 'Their soldiers marched far away, and their emperor became more and more powerful.' },
          // Buch: „(be-)siedeln“ – „besiedeln“ extra, weil die Klammer sonst „be siedeln“ ergibt.
          { en: 'to settle', de: '(be-)siedeln', altDe: ['besiedeln', 'siedeln'], ex: 'The first farmers [settled] near the river.', tip: 'There was water for their animals and good land for their fields.' },
          { en: 'to rule', de: 'herrschen; regieren', ex: 'The queen [ruled] the country for 70 years.', tip: 'She sat on the throne for a very long time.' },
          { en: 'to emigrate', de: 'auswandern', ex: 'My uncle wants to [emigrate] to Canada.', tip: 'He wants to leave Germany for good and live near the lakes and forests over there.' },
        ],
      },
      {
        section: 'Unit 2 – Skills: How to give a good presentation (S. 208)',
        items: [
          { en: 'contact', de: 'Kontakt', ex: 'Do you still have [contact] with your friends from Berlin?', tip: 'We moved two years ago, but we still chat every week.' },
          { en: 'audience', de: 'Publikum', ex: 'The [audience] clapped and cheered after the show.', tip: 'Hundreds of people in the theatre stood up.' },
          { en: 'clearly', de: 'klar; deutlich', ex: "Please speak [clearly] – I can't understand you.", tip: "The phone line is bad, and you're talking too fast." },
          { en: 'on time', de: 'pünktlich', ex: 'For once, the bus was [on time]!', tip: 'Usually we wait for ten minutes, but today it came at 7:45, just like on the timetable.' },
          { en: 'several', de: 'einige; mehrere; verschiedene', ex: "I've seen that film [several] times.", tip: 'I know every line by heart!' },
          { en: 'to take a look at', de: 'einen Blick werfen auf', ex: 'Can you [take a look at] my homework?', tip: "I'm not sure all the answers are right." },
          { en: 'personal', de: 'persönlich', ex: "Sorry, I can't tell you – it's [personal].", tip: "It's in my diary, and nobody can read it!" },
          { en: 'to be connected (to/with)', de: 'zusammenhängen; in Zusammenhang stehen (mit)', ex: 'The two stories [are connected] – the same girl is in both.', tip: "Read the first one, and you'll understand the second one better." },
          { en: 'topic', de: 'Thema', alt: ['subject'], ex: 'The [topic] of my presentation is sharks.', tip: "I'll talk for five minutes about these big fish." },
          { en: 'fantastic', de: 'fantastisch; großartig', ex: 'The fireworks were [fantastic]!', tip: 'Red, green and gold stars all over the sky – wow!' },
        ],
      },
      {
        section: 'Unit 2 – Unit task: Join our club! (S. 209)',
        items: [
          { en: 'talk', de: 'Vortrag; Rede', ex: 'Mia gave a [talk] about her trip to Japan.', tip: 'She showed photos and spoke for ten minutes in front of the class.' },
          { en: 'juggling', de: 'Jonglieren', ex: '[Juggling] with three balls is really hard.', tip: "Throw, catch, throw, catch – and don't drop anything!" },
          { en: 'foreign language', de: 'Fremdsprache', ex: 'French is my second [foreign language].', tip: 'My first one is English, of course.' },
        ],
      },
      {
        section: 'Unit 2 – Story: A perfect day for treasure hunting (S. 209)',
        items: [
          { en: 'treasure', de: 'Schatz', ex: 'The pirates hid their [treasure] on a small island.', tip: 'Gold, silver and jewels in a big wooden chest!' },
          { en: 'hunting', de: 'Jagen; Jagd', ex: 'Lions do most of their [hunting] at night.', tip: 'In the dark, it is easier for them to catch a zebra.' },
          { en: 'Europe', de: 'Europa', ex: 'France and Italy are in [Europe].', tip: 'Germany is there too, of course!' },
          { en: 'to uncover', de: 'aufdecken; frei legen', altDe: ['freilegen'], ex: 'The scientists [uncovered] an old Roman road.', tip: 'It was under the ground for 2000 years.' },
          { en: 'to belong (to)', de: 'gehören (zu)', ex: 'Who does this jacket [belong to]?', tip: 'Somebody left it in the classroom yesterday.' },
          { en: 'object', de: 'Gegenstand', ex: "There's a strange [object] in the sky!", tip: "It's round and silver, and it's flying very fast. Is it a UFO?" },
        ],
      },
    ],
  },
];

function slug(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // cajón → cajon
    .replace(/\([^)]*\)/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 40);
}

// Beispielsatz `ex`: Die Lücke für den Lückentext steht in [eckigen Klammern], Alternativen mit |:
//   'Our ball [ended up] in the river.'  ·  'Malabar est un chien de la [S.P.A.|SPA]'
const GAP = /\[([^\]]+)\]/;

/** Beispielsatz zum Vorlesen (ohne Klammern und Alternativen). */
export function exampleText(entry) {
  return (entry.ex || '').replace(/\[([^\]|]*)(\|[^\]]*)?\]/g, '$1');
}

/** Lückentext aus dem Beispielsatz: { sentence: '… ___ …', answer, alternatives } oder null. */
export function gapOf(entry) {
  const m = (entry.ex || '').match(GAP);
  if (!m) return null;
  const [answer, ...alternatives] = m[1].split('|');
  return { sentence: entry.ex.replace(GAP, '___').replace(/\[([^\]|]*)(\|[^\]]*)?\]/g, '$1'), answer, alternatives };
}

// Was gesprochen wird: ohne Hinweise in Klammern und ohne „…“.
export function speechText(entry) {
  if (entry.say) return entry.say;
  return entry.en.replace(/\([^)]*\)/g, '').replace(/…/g, '').replace(/\s+/g, ' ').trim();
}

export const EN6_VOCAB = BATCHES.flatMap((batch) =>
  batch.sections.flatMap((sec) =>
    sec.items.map((item) => ({
      ...item,
      id: `en6_${slug(item.en)}`,
      exam: batch.exam,
      added: batch.added,
      section: sec.section,
    })),
  ),
);

// Doppelte IDs würden Lernhistorie und Audio vermischen → sofort laut scheitern.
const seen = new Set();
for (const v of EN6_VOCAB) {
  if (seen.has(v.id)) throw new Error(`Doppelte Vokabel-ID: ${v.id}`);
  seen.add(v.id);
}
