/* =========================================================
   Swoonfolk — story data
   Everything you'd want to edit (people, dialogue, dates)
   lives in this file. Placeholders in curly braces get
   filled in automatically:
     {name}   the match's name        {pname}  the player's name
     {hobby}  a hobby you share        {they} {them} {their} {theyre}  player pronouns
     {cthey} {cthem} {ctheir} {ctheyre}  the match's pronouns
   Capitalise the first letter to capitalise the word: {Cthey}, {They}
   ========================================================= */

const PRONOUN_SETS = {
  'he/him':    { they: 'he',   them: 'him',  their: 'his',   theyre: "he's" },
  'she/her':   { they: 'she',  them: 'her',  their: 'her',   theyre: "she's" },
  'they/them': { they: 'they', them: 'them', their: 'their', theyre: "they're" },
};

/* The player's gender is just for their profile. Nobody in the game is
   locked to (or away from) the player because of it. */
const GENDERS = [
  { id: 'man',         label: 'Man',            emoji: '💙' },
  { id: 'woman',       label: 'Woman',          emoji: '💗' },
  { id: 'nonbinary',   label: 'Non-binary',     emoji: '💛' },
  { id: 'transman',    label: 'Trans man',      emoji: '🩵' },
  { id: 'transwoman',  label: 'Trans woman',    emoji: '🩷' },
  { id: 'genderfluid', label: 'Genderfluid',    emoji: '🌊' },
  { id: 'agender',     label: 'Agender',        emoji: '🤍' },
  { id: 'custom',      label: 'Let me describe it', emoji: '✏️' },
];

/* Who you want to see. Trans folks are included in every category. */
const INTERESTS = [
  { id: 'male',      label: 'Men',              emoji: '💙' },
  { id: 'female',    label: 'Women',            emoji: '💗' },
  { id: 'nonbinary', label: 'Non-binary folks', emoji: '💛' },
  { id: 'everyone',  label: 'Everyone!',        emoji: '🌈' },
];

/* Character avatars: DiceBear "Avataaars" (free for personal & commercial use).
   https://www.dicebear.com/styles/avataaars/  — tweak a character's `look` to restyle them. */
const AVATAR_API = 'https://api.dicebear.com/9.x/avataaars/svg';
const AVATAR_BASE = { eyes: 'happy', mouth: 'smile', eyebrows: 'defaultNatural', facialHairProbability: '0', accessoriesProbability: '0' };

/* Options in the player's avatar maker. kind: 'thumb' shows a mini avatar, 'color' shows a swatch. */
const AVATAR_OPTIONS = [
  { key: 'skinColor', label: 'Skin tone', kind: 'color',
    values: ['ffdbb4', 'edb98a', 'fd9841', 'd08b5b', 'ae5d29', '614335'] },
  { key: 'top', label: 'Hair & headwear', kind: 'thumb',
    values: ['none', 'shortFlat', 'shortWaved', 'shortCurly', 'shortRound', 'theCaesar', 'theCaesarAndSidePart', 'sides',
      'shavedSides', 'frizzle', 'fro', 'froBand', 'dreads', 'dreads01', 'dreads02', 'shaggy', 'shaggyMullet', 'bob', 'bun',
      'curly', 'curvy', 'bigHair', 'longButNotTooLong', 'miaWallace', 'straight01', 'straight02', 'straightAndStrand',
      'frida', 'hijab', 'turban', 'hat', 'winterHat1'] },
  { key: 'hairColor', label: 'Hair color', kind: 'color',
    values: ['2c1b18', '4a312c', '724133', 'a55728', 'b58143', 'd6b370', 'ecdcbf', 'e8e1e1', 'c93305', 'f59797', 'a18cd1', '5199e4'] },
  { key: 'facialHair', label: 'Facial hair', kind: 'thumb',
    values: ['none', 'beardLight', 'beardMedium', 'beardMajestic', 'moustacheFancy', 'moustacheMagnum'] },
  { key: 'accessories', label: 'Glasses', kind: 'thumb',
    values: ['none', 'prescription01', 'prescription02', 'round', 'kurt', 'wayfarers', 'sunglasses'] },
  { key: 'clothing', label: 'Outfit', kind: 'thumb',
    values: ['hoodie', 'shirtCrewNeck', 'shirtVNeck', 'shirtScoopNeck', 'collarAndSweater', 'blazerAndShirt', 'blazerAndSweater', 'graphicShirt', 'overall'] },
  { key: 'clothesColor', label: 'Outfit color', kind: 'color',
    values: ['ff5c5c', 'ff488e', 'ffafb9', 'ffffb1', 'a7ffc4', '65c9ff', '5199e4', '25557c', '929598', '262e33', 'ffffff'] },
  { key: 'eyes', label: 'Eyes', kind: 'thumb', values: ['happy', 'default', 'wink', 'hearts', 'squint', 'side', 'surprised'] },
  { key: 'mouth', label: 'Smile', kind: 'thumb', values: ['smile', 'default', 'twinkle', 'tongue', 'serious'] },
];

/* Optional profile details. Each one filled in adds +1 potential match
   (on top of BASE_MATCHES), up to everyone who fits your interests. */
const BASE_MATCHES = 3;
const PROFILE_DETAILS = [
  { key: 'about', label: 'About me', type: 'text', placeholder: 'A little about you…', max: 140, min: 10 },
  { key: 'job', label: 'What I do', type: 'line', placeholder: 'Barista, student, cat parent…', max: 40 },
  { key: 'anthem', label: 'My anthem', type: 'line', placeholder: 'The song that\'s so you', max: 40 },
  { key: 'loveLanguage', label: 'Love language', type: 'choice',
    options: ['Words of affirmation', 'Quality time', 'Acts of service', 'Gifts', 'Physical touch'] },
  { key: 'dateSpot', label: 'Dream first date', type: 'choice', venues: true },
];

const VIBES = [
  { id: 'sweet',       label: 'Something sweet & cozy',   emoji: '💗' },
  { id: 'witty',       label: 'Someone who makes me laugh', emoji: '😄' },
  { id: 'adventurous', label: 'An adventure partner',      emoji: '🌍' },
];

const HOBBIES = [
  { id: 'coffee',  label: 'Coffee',  emoji: '☕', phrase: 'coffee' },
  { id: 'movies',  label: 'Movies',  emoji: '🎬', phrase: 'movies' },
  { id: 'books',   label: 'Books',   emoji: '📚', phrase: 'books' },
  { id: 'gaming',  label: 'Gaming',  emoji: '🎮', phrase: 'gaming' },
  { id: 'hiking',  label: 'Hiking',  emoji: '🥾', phrase: 'hiking' },
  { id: 'music',   label: 'Music',   emoji: '🎶', phrase: 'music' },
  { id: 'cooking', label: 'Cooking', emoji: '🍳', phrase: 'cooking' },
  { id: 'art',     label: 'Art',     emoji: '🎨', phrase: 'art' },
  { id: 'fitness', label: 'Fitness', emoji: '💪', phrase: 'fitness' },
  { id: 'travel',  label: 'Travel',  emoji: '✈️', phrase: 'travel' },
  { id: 'dancing', label: 'Dancing', emoji: '💃', phrase: 'dancing' },
  { id: 'animals', label: 'Animals', emoji: '🐾', phrase: 'animals' },
];

/* archetype: sweet | witty | adventurous  (decides what they like to hear)
   venue: their favourite date spot (bonus points if you pick it) */
const CHARACTERS = [
  { id: 'leo', name: 'Leo', age: 27, gender: 'male', pronouns: 'he/him', archetype: 'witty',
    hobbies: ['movies', 'gaming', 'cooking'], venue: 'movies', emoji: '🎬', colors: ['#ff9a8b', '#ff6a88'],
    job: 'Line cook', bio: 'Line cook by day, movie critic by night (unpaid, unqualified).',
    opener: 'Hi! Fair warning: I will judge you based on your favorite snack. No pressure. 🍿' },
  { id: 'mateo', name: 'Mateo', age: 29, gender: 'male', pronouns: 'he/him', archetype: 'adventurous',
    hobbies: ['hiking', 'travel', 'fitness'], venue: 'park', emoji: '🏔️', colors: ['#43cea2', '#185a9d'],
    job: 'Trail guide', bio: 'Trail runner, terrible cook, already planning our road trip.',
    opener: 'Hey! Quick: mountains or beaches? There is a correct answer and I\'ll tell you after.' },
  { id: 'theo', name: 'Theo', age: 26, gender: 'male', pronouns: 'he/him', archetype: 'sweet',
    hobbies: ['books', 'coffee', 'art'], venue: 'bookstore', emoji: '✏️', colors: ['#f6d365', '#fda085'],
    job: 'Illustrator', bio: 'I sketch strangers\' dogs in cafés. Ask to see the dog gallery.',
    opener: 'Hi there 😊 I don\'t usually message first, but your profile felt like a warm cup of tea.' },
  { id: 'malik', name: 'Malik', age: 30, gender: 'male', pronouns: 'he/they', prUse: 'he/him', archetype: 'witty',
    hobbies: ['music', 'dancing', 'cooking'], venue: 'dinner', emoji: '🎧', colors: ['#a18cd1', '#fbc2eb'],
    job: 'Music producer', bio: 'I make beats and very serious pasta.',
    opener: 'Okay, I have to ask: what\'s the song you\'d sing at karaoke with zero shame?' },

  { id: 'ava', name: 'Ava', age: 25, gender: 'female', pronouns: 'she/her', archetype: 'sweet',
    hobbies: ['animals', 'cooking', 'books'], venue: 'coffee', emoji: '🐶', colors: ['#fbc2eb', '#a6c1ee'],
    job: 'Vet tech', bio: 'Vet tech, weekend baker, foster mom to too many puppies.',
    opener: 'Hi! My dog saw your profile and insisted I say hello. 🐶' },
  { id: 'priya', name: 'Priya', age: 28, gender: 'female', pronouns: 'she/her', archetype: 'witty',
    hobbies: ['gaming', 'movies', 'art'], venue: 'arcade', emoji: '🕹️', colors: ['#f093fb', '#f5576c'],
    job: 'Game designer', bio: 'Game designer. I will absolutely beat you at kart racing.',
    opener: 'Hello! I\'m contractually obligated to ask: what\'s your all-time favorite video game?' },
  { id: 'jade', name: 'Jade', age: 27, gender: 'female', pronouns: 'she/her', archetype: 'adventurous',
    hobbies: ['travel', 'dancing', 'fitness'], venue: 'dinner', emoji: '💃', colors: ['#ff758c', '#ff7eb3'],
    job: 'Dance instructor', bio: 'Dance instructor and certified passport-stamp collector.',
    opener: 'Hey you! Important question: how do you feel about spontaneous plans?' },
  { id: 'sofia', name: 'Sofia', age: 26, gender: 'female', pronouns: 'she/her', archetype: 'sweet',
    hobbies: ['music', 'coffee', 'art'], venue: 'movies', emoji: '🎶', colors: ['#84fab0', '#8fd3f4'],
    job: 'Singer-songwriter', bio: 'Barista and songwriter. I might write you a song. It won\'t be about you. (Maybe.)',
    opener: 'Hi! I was listening to a really good song and thought "I should message someone nice." So, hi 🎶' },

  { id: 'river', name: 'River', age: 28, gender: 'nonbinary', pronouns: 'they/them', archetype: 'adventurous',
    hobbies: ['hiking', 'animals', 'music'], venue: 'park', emoji: '🌲', colors: ['#56ab2f', '#a8e063'],
    job: 'Park ranger', bio: 'Park ranger. I know the name of every bird you\'ll point at.',
    opener: 'Hey! I just got back from a hike and I\'m feeling brave. Hi. 🌲' },
  { id: 'sage', name: 'Sage', age: 25, gender: 'nonbinary', pronouns: 'they/them', archetype: 'sweet',
    hobbies: ['books', 'art', 'coffee'], venue: 'coffee', emoji: '🌙', colors: ['#c471f5', '#fa71cd'],
    job: 'Bookshop clerk', bio: 'Bookshop clerk, tea snob, painter of tiny watercolors.',
    opener: 'Hello 🌙 Tell me the last book (or movie, I\'m not picky) that made you feel something.' },
  { id: 'kai', name: 'Kai', age: 29, gender: 'nonbinary', pronouns: 'they/them', archetype: 'witty',
    hobbies: ['gaming', 'movies', 'music'], venue: 'arcade', emoji: '👾', colors: ['#4facfe', '#00f2fe'],
    job: 'DJ', bio: 'DJ and retro game collector. My apartment is 60% cables.',
    opener: 'I\'ve rewritten this message four times. This is version five. Hi.' },
  { id: 'ash', name: 'Ash', age: 31, gender: 'nonbinary', pronouns: 'she/they', prUse: 'they/them', archetype: 'adventurous',
    hobbies: ['cooking', 'travel', 'dancing'], venue: 'dinner', emoji: '🥟', colors: ['#f7971e', '#ffd200'],
    job: 'Food truck owner', bio: 'Food truck owner. I\'ve eaten street food on four continents.',
    opener: 'Hi! I made way too many dumplings tonight. Tell me something fun about you while I eat all of them.' },

  { id: 'rosa', name: 'Rosa', age: 29, gender: 'female', pronouns: 'she/her', archetype: 'adventurous',
    hobbies: ['fitness', 'music', 'animals'], venue: 'arcade', emoji: '🛼', colors: ['#ff9a9e', '#fecfef'],
    job: 'Roller derby jammer', bio: 'Roller derby jammer, proud trans woman, softest heart on the track.',
    opener: 'Hi! Just got off the rink and I\'m feeling bold. You\'re cute. That\'s the whole message.' },
  { id: 'eli', name: 'Eli', age: 27, gender: 'male', pronouns: 'he/him', archetype: 'sweet',
    hobbies: ['art', 'books', 'animals'], venue: 'bookstore', emoji: '🌷', colors: ['#d4fc79', '#96e6a1'],
    job: 'Florist', bio: 'Florist and trans guy. I will absolutely name a bouquet after you.',
    opener: 'Hi 🌷 I make bouquets for a living, and your profile made me want to design one called "first message."' },
];

/* What each character looks like (DiceBear Avataaars options) */
const LOOKS = {
  leo:   { top: 'shortWaved', hairColor: '4a312c', skinColor: 'edb98a', facialHair: 'beardLight', facialHairProbability: '100', clothing: 'hoodie', clothesColor: 'ff5c5c' },
  mateo: { top: 'shortCurly', hairColor: '2c1b18', skinColor: 'd08b5b', facialHair: 'beardMedium', facialHairProbability: '100', clothing: 'shirtCrewNeck', clothesColor: '65c9ff' },
  theo:  { top: 'theCaesarAndSidePart', hairColor: 'b58143', skinColor: 'ffdbb4', accessories: 'prescription02', accessoriesProbability: '100', clothing: 'collarAndSweater', clothesColor: 'ffafb9' },
  malik: { top: 'dreads01', hairColor: '2c1b18', skinColor: '614335', facialHair: 'beardLight', facialHairProbability: '100', clothing: 'graphicShirt', clothesColor: '929598' },
  ava:   { top: 'longButNotTooLong', hairColor: 'd6b370', skinColor: 'ffdbb4', clothing: 'shirtScoopNeck', clothesColor: 'ff488e' },
  priya: { top: 'straight01', hairColor: '2c1b18', skinColor: 'ae5d29', accessories: 'round', accessoriesProbability: '100', clothing: 'hoodie', clothesColor: '5199e4' },
  jade:  { top: 'bun', hairColor: '2c1b18', skinColor: 'edb98a', clothing: 'shirtVNeck', clothesColor: 'ff5c5c' },
  sofia: { top: 'curvy', hairColor: '724133', skinColor: 'd08b5b', clothing: 'overall', clothesColor: 'a7ffc4' },
  river: { top: 'shaggy', hairColor: 'a55728', skinColor: 'edb98a', clothing: 'shirtCrewNeck', clothesColor: '25557c' },
  sage:  { top: 'bob', hairColor: 'f59797', skinColor: 'ffdbb4', accessories: 'round', accessoriesProbability: '100', clothing: 'collarAndSweater', clothesColor: 'b1e2ff' },
  kai:   { top: 'frizzle', hairColor: '2c1b18', skinColor: 'ae5d29', accessories: 'wayfarers', accessoriesProbability: '100', clothing: 'hoodie', clothesColor: '3c4f5c' },
  ash:   { top: 'fro', hairColor: '2c1b18', skinColor: '614335', clothing: 'blazerAndShirt', clothesColor: '262e33' },
  rosa:  { top: 'bigHair', hairColor: 'c93305', skinColor: 'd08b5b', clothing: 'shirtVNeck', clothesColor: 'ff488e' },
  eli:   { top: 'shortFlat', hairColor: '724133', skinColor: 'edb98a', facialHair: 'beardLight', facialHairProbability: '100', clothing: 'overall', clothesColor: 'a7ffc4' },
};

/* What each personality responds to.
   loves  -> +2 affection   neutral -> +1   dislikes -> +0 */
const ARCHETYPES = {
  sweet: {
    loves: 'sweet', dislikes: 'bold',
    reactions: {
      love: ['Okay, that\'s really sweet. I\'m blushing a little.', 'You\'re kind of making my heart do a thing. 🥹', 'Aww. I like you, you know that?',
        'Stop, I\'m smiling so hard my face hurts.', 'That might be the nicest thing anyone\'s said to me all week. 💗', 'I\'m saving that one. Mentally. Forever.'],
      ok:   ['Ha, fair enough!', 'I like that 😊', 'Okay, okay, noted!',
        'Ha, I can see that.', 'Cute answer. I\'ll take it.', 'Mm, fair. I like how your brain works.'],
      meh:  ['Oh! Um, wow, straight to it.', 'That\'s... a lot. But I\'ll allow it.', 'Ha... you\'re a bit much, huh?',
        'Whoa. Give me a second to catch up.', 'That was... very confident. 😳', 'Bold! Maybe a little too bold for me right now.'],
    },
    question: {
      text: 'Random question: what\'s your idea of a perfect lazy Sunday?',
      choices: [
        { tone: 'sweet', text: 'Blanket, tea, a good book, and someone to share it with.' },
        { tone: 'witty', text: 'Sleeping until noon and calling it "self-care."' },
        { tone: 'bold',  text: 'Lazy? I\'d drag you somewhere new and buy you breakfast.' },
      ],
    },
  },
  witty: {
    loves: 'witty', dislikes: 'sweet',
    reactions: {
      love: ['HA. Okay, you\'re funny. That\'s dangerous.', 'I just laughed out loud. Out. Loud.', 'Oh, we are going to get along.',
        'That one\'s going in my notes app. Credit to you.', 'Stop, I snorted. That was not a cute noise.', 'You\'re funnier than me and I\'m furious about it. 😂'],
      ok:   ['Ha, nice.', 'Respect.', 'Okay, I see you 👀',
        'Solid. Not my favorite, but solid.', 'I\'ll allow it.', 'A perfectly reasonable answer. Suspiciously reasonable.'],
      meh:  ['That\'s... adorably earnest.', 'Wow, sincere. Bold strategy.', 'Okay, softie 😅',
        'Aww. You\'re a big marshmallow, aren\'t you?', 'So earnest. I\'m going to need a joke to balance that out.', 'That\'s sweet. Painfully sweet. My teeth hurt.'],
    },
    question: {
      text: 'Very important question. Pineapple on pizza: yes or no? Choose wisely.',
      choices: [
        { tone: 'sweet', text: 'I\'ll eat whatever you\'re having, honestly.' },
        { tone: 'witty', text: 'Yes, and I will defend it in court.' },
        { tone: 'bold',  text: 'Let\'s order one of each and settle this in person.' },
      ],
    },
  },
  adventurous: {
    loves: 'bold', dislikes: 'witty',
    reactions: {
      love: ['Yes! That\'s the energy I\'m here for.', 'Oh, I like you. Let\'s go.', 'Okay, NOW we\'re talking!',
        'See, THIS is why I swiped right.', 'You\'re speaking my language now. 🙌', 'Say less. I\'m grabbing my jacket.'],
      ok:   ['Ha, I can work with that.', 'Nice, nice.', 'Okay, I\'m into it.',
        'Sure, sounds good to me.', 'Not bad! A little safe, but not bad.', 'I can get behind that.'],
      meh:  ['Haha... okay, comedian.', 'Cute joke. Now be serious.', 'Mm, deflecting with humor, I see 😏',
        'Funny. Now tell me what you actually want.', 'Jokes are great, but where\'s your sense of adventure?', 'Very cute. Still waiting for the real answer, though.'],
    },
    question: {
      text: 'If you could hop on a plane tomorrow, where are you going?',
      choices: [
        { tone: 'sweet', text: 'Somewhere quiet by the sea. Bring a good playlist.' },
        { tone: 'witty', text: 'Wherever the cheapest flight goes. Adventure is budget-dependent.' },
        { tone: 'bold',  text: 'Anywhere. Pack a bag, I\'ll pick you up at six.' },
      ],
    },
  },
};

/* Questions YOU can ask them (offered after a gift, or any time from the chat).
   Answers depend on their personality. {venue} = their favorite spot, {hobby} = a hobby you share. */
const ASK_BACK = [
  { id: 'day', text: 'Okay, your turn. How\'s your day going?', answers: {
    sweet: ['Honestly? Better now. I was having a slow one and then you showed up. 🥹', 'Pretty good! I helped a stranger carry groceries and they gave me a lemon. Just one. I treasure it.',
      'Slow and sleepy. I made soup and talked to my plants. They\'re great listeners.', 'Kind of a long one, but someone held a door for me and it fixed everything.'],
    witty: ['Spilled coffee, missed the bus, found a dollar. Net positive. Then you texted. Big net positive.', 'Five out of ten. Six now. Don\'t let it go to your head.',
      'I lost an argument with a self-checkout machine. Otherwise fine.', 'Productive! I made a to-do list. Doing it is tomorrow\'s problem.'],
    adventurous: ['I tried a climbing route I\'ve failed six times. Failed it a seventh time. Going back tomorrow!', 'Ran before sunrise, saw a fox, felt like the main character. Strong day.',
      'Took a wrong turn on purpose and found a tiny bakery. Best croissant of my life.', 'Swam in a lake that was way too cold. Screamed. Would do it again.'] } },
  { id: 'perfect', text: 'What\'s your idea of a perfect date?', answers: {
    sweet: ['Something cozy at {venue}, then a long walk where neither of us wants to say goodbye.', 'Honestly? Anything where we lose track of time. Bonus points for snacks.',
      'Cooking dinner together and getting flour absolutely everywhere. Then dessert somewhere cute.', 'Something simple. Good food, slow conversation, holding hands on the way home.'],
    witty: ['{Venue}, mild competitive banter, and you laughing at at least one of my jokes. Two, ideally.', 'One where nobody checks their phone. Unless it\'s to look up who was right. (It\'ll be me.)',
      'One with a plot twist. Like we both order the same weird dish and realize we\'re soulmates.', 'Mini golf. How someone handles the windmill hole tells you everything about them.'],
    adventurous: ['Somewhere neither of us has been. Then {venue} after, to recover.', 'A plan we abandon halfway for a better one. Spontaneity is the date.',
      'Sunrise hike, giant breakfast, nap, then {venue} at night. A full day. A whole saga.', 'Hop on a random bus, ride it to the end of the line, and explore whatever\'s there.'] } },
  { id: 'secret', text: 'Tell me something nobody knows about you.', answers: {
    sweet: ['I still sleep with the stuffed rabbit I had as a kid. His name is Captain. Please be gentle with this information.', 'I write little thank-you notes and never send them. I have a whole box.',
      'I cry at every wedding. Even on TV. Even in commercials.', 'I name the pigeons outside my window. There\'s Gerald, Pickle, and Mrs. Wings.'],
    witty: ['I have a 400-day streak on a language app and I still can\'t order a coffee in Spanish.', 'I practice my "surprised" face for birthday parties. In the mirror. Often.',
      'I\'ve never seen a single Star Wars movie. I just nod and say "classic."', 'My opinions about fonts are too strong. Mention Comic Sans and see what happens.'],
    adventurous: ['I once got lost hiking and was rescued by a very confident goat. Long story. Ask me in person.', 'I\'m secretly terrified of escalators. Cliffs? Fine. Escalators? Absolutely not.',
      'I\'ve been skydiving twice, but I still can\'t do a cartwheel.', 'I once booked a flight to the wrong city. Stayed anyway. Best accident ever.'] } },
  { id: 'smile', text: 'What made you smile today?', answers: {
    sweet: ['A dog in a raincoat. And, um. You. Mostly you. The dog was close though.', 'My neighbor\'s kid waved at me through the window for a full minute. Pure joy.',
      'Someone left a note on a café table that said "you\'re doing great." I took a photo of it.', 'The sunset on my walk home. Pink and orange everywhere. I wished you could see it.'],
    witty: ['A typo in a work email that said "best wishes" as "beast wishes." I\'m using it forever.', 'You did. Ugh. Don\'t make it weird.',
      'A pigeon walked into a shop like it had an appointment. Nobody stopped it.', 'I tried to text "running late" and it became "running lake." I am a lake now.'],
    adventurous: ['Got caught in the rain on my bike and just decided to enjoy it. Ten out of ten. Very wet.', 'Booked a trip I can\'t really afford. Smiling now, crying later.',
      'Reached the top of a hill just as the clouds cleared. Felt like the whole city was mine.', 'A street musician let me play one song on the drums. I was terrible. The crowd loved it.'] } },
  { id: 'into', text: 'What are you really into right now?', answers: {
    sweet: ['Baking bread. It keeps going flat, but my kitchen smells amazing.', 'Pressing flowers! I\'ll make you one. If that\'s not too much. It might be too much.',
      'Learning to knit. I\'ve made one scarf and it\'s mostly holes, but it\'s warm.', 'Collecting secondhand teacups. Every one of them gets a little backstory.'],
    witty: ['Documentaries about extremely niche disasters. The great molasses flood of 1919? Riveting.', 'Being right about things. It\'s a lifestyle.',
      'Ranking every sandwich within five blocks. There\'s a spreadsheet. It has tabs.', 'Learning the names of clouds so I can be insufferable at picnics.'],
    adventurous: ['Learning to surf. The ocean is winning. I respect it.', 'Night hikes. You should come. I\'ll bring the good headlamp.',
      'Kayaking! Mostly in circles so far, but very fast circles.', 'Bouldering. My forearms hate me. My soul is thriving.'] } },
  { id: 'noticed', text: 'What made you swipe right on me?', answers: {
    sweet: ['Your smile, honestly. And your bio felt kind. That\'s rare.', 'You seemed like someone who\'d actually text back. You do! I was right!',
      'Something about your photos felt really genuine. Like you\'d give good hugs.', 'You mentioned {hobby}, and I thought, "oh, we\'d have so much to talk about."'],
    witty: ['Your pictures had zero fish in them. Very refreshing.', 'I liked your vibe. Also you\'re cute. In that order. Okay, maybe the other order.',
      'You looked like someone who\'d appreciate a bad pun. Prove me right.', 'I was swiping very fast and you made me stop. Rude of you. Very rude.'],
    adventurous: ['You looked like someone who\'d say yes to a weird plan. Was I right?', 'Gut feeling. My gut is usually right. Except about street tacos.',
      'You seemed up for anything. I like someone who jumps in with both feet.', 'Saw {hobby} on your profile and thought, "perfect, a partner in crime."'] } },
  { id: 'comfort', text: 'What do you do when you need cheering up?', answers: {
    sweet: ['Blanket burrito, a cartoon I\'ve seen a hundred times, and hot chocolate.', 'Call my best friend and talk about absolutely nothing for an hour.',
      'Bake something. Even if it flops, the kitchen smells like a hug.', 'Honestly? Lately, texting you does the trick. 🥹'],
    witty: ['Watch videos of dogs failing to catch treats. Instant serotonin.', 'Remind myself that somewhere, a goose is having a worse day.',
      'Dramatic music, long shower, pretend I\'m in a music video. Works every time.', 'Complain to my houseplants. They never interrupt.'],
    adventurous: ['Go for a run until I forget what I was sad about.', 'Drive somewhere with the windows down and the music way too loud.',
      'Find the tallest hill nearby and climb it. Perspective helps.', 'Plan a trip. Even if I don\'t take it, the planning fixes me.'] } },
  { id: 'snack', text: 'What\'s your go-to late-night snack?', answers: {
    sweet: ['Toast with honey. Simple, warm, perfect.', 'Leftover cookies, if I haven\'t given them all away.',
      'Cereal, eaten slowly at the counter while the house is quiet.', 'Strawberries. I\'m pretending to be healthy.'],
    witty: ['Cold pizza, eaten in front of the open fridge like a raccoon.', 'A spoonful of peanut butter straight from the jar. No regrets, no witnesses.',
      'Whatever crackers are left, with whatever cheese hasn\'t gone weird.', 'Instant noodles. I have a ranking. It\'s very serious.'],
    adventurous: ['Tacos from the truck on the corner. Midnight tacos hit different.', 'Trail mix. I eat it at home too. It makes me feel outdoorsy.',
      'Spicy anything. The spicier the better. I like a challenge.', 'Whatever I can find at the 24-hour market. It\'s a nightly quest.'] } },
  { id: 'proud', text: 'What are you proudest of lately?', answers: {
    sweet: ['I finally told a friend how much they mean to me. Felt scary. Felt good.', 'Keeping a plant alive for a whole year. Her name is Doris.',
      'Saying no to things that drain me. Growth!', 'Volunteering at the animal shelter every weekend. The dogs know my name now.'],
    witty: ['I parallel parked on the first try with people watching. I bowed.', 'Assembled a bookshelf with zero leftover screws. A miracle.',
      'A whole week without typing "per my last email." Restraint.', 'Beating my own high score at a game nobody else plays.'],
    adventurous: ['Finished my first half marathon. Slowly. But finished!', 'Traveled somewhere completely alone. Scary for a day, amazing for a week.',
      'Finally climbed the route I\'ve been failing for months.', 'Learning to ride a motorcycle. Haven\'t fallen off yet. Mostly.'] } },
  { id: 'dance', text: 'What song always gets you dancing?', answers: {
    sweet: ['Anything old and slow, the kind you sway to in the kitchen.', 'September by Earth, Wind & Fire. I can\'t help it.',
      'Anything with a ukulele. Instant happiness.', 'There\'s one song I won\'t name until we dance to it together.'],
    witty: ['The Macarena. Ironically. Then unironically. Then I need to sit down.', 'Any song at a wedding after 10pm. I become a different person.',
      'Elevator music. I\'m an innovator.', 'The ice cream truck jingle. Pavlov wins again.'],
    adventurous: ['Anything with a big drum beat. I\'m on the table by the second chorus.', 'Salsa. Give me one song and I\'ll teach you the basics.',
      'Whatever the DJ plays at 2am in a city I don\'t know.', 'Dancing Queen. Every time. Full commitment.'] } },
  { id: 'weekend', text: 'Any big plans this weekend?', answers: {
    sweet: ['Farmers market, then a long nap. Peak happiness.', 'Movie night with my friends. We have matching pajamas. Don\'t laugh.',
      'Repotting all my plants. They\'ve been asking.', 'Not yet. Maybe I\'m saving room for you. 😊'],
    witty: ['Avoiding everyone and calling it self-care. Very sophisticated.', 'Trying one new recipe, then ordering pizza when it fails.',
      'Finishing a jigsaw puzzle that\'s been on my table since spring.', 'Big plans. Huge. Mostly lying down, but huge.'],
    adventurous: ['Camping, if the weather holds. And if it doesn\'t, camping anyway.', 'Day trip to the coast. Want to come? I\'m serious.',
      'A bouldering competition. I\'ll probably lose. Still going.', 'Nothing planned, which means anything could happen.'] } },
  { id: 'peeve', text: 'What\'s your biggest pet peeve?', answers: {
    sweet: ['When people are rude to waiters. Instant ick.', 'Someone not saying thank you. It costs nothing!',
      'Plans getting canceled at the last minute. I get my hopes up.', 'People who don\'t let others finish their sentences.'],
    witty: ['People who say "no offense" and then commit a crime of offense.', 'Slow walkers in groups of four. Shoulder to shoulder. Like a wall.',
      'Whoever puts the empty milk carton back in the fridge. Why. Why.', 'Reply-all emails. Every single one.'],
    adventurous: ['People who say "let\'s do it sometime" and never do.', 'Standing still on a moving walkway. It\'s a walkway, not a ride!',
      'Overpacking. You need one bag. One!', 'Anyone who says "that\'s too far to walk." Nothing is too far.'] } },
];
// what they say to get back to whatever they'd asked you before
const ASK_BACK_RESUME = ['Anyway! You never answered me 😄', 'Okay, okay, back to you:', 'But wait, you dodged my question!',
  'Enough about me. Where were we?', 'Wait, I still want to know:', 'Nice try changing the subject 😏 Question still stands:'];

/* Shared chat beats (everyone gets these) */
const CHAT = {
  openerReplies: [
    { tone: 'sweet', text: 'Hi {name}! Your profile made me smile 😊' },
    { tone: 'witty', text: 'Finally, a notification worth un-muting my phone for.' },
    { tone: 'bold',  text: 'Hey. Honestly? I swiped right before I finished reading your bio.' },
  ],
  // the first hobby question; each character always asks the same one, so chats don't all open alike
  hobbyShared: [
    'Okay wait, you\'re into {hobby} too?? Be honest: how into it are you?',
    'Hold on. {Hobby}? Same! Casual fan or full-blown obsession?',
    'We both picked {hobby}! Okay, what does it actually mean to you?',
    'Wait, a fellow {hobby} person?! What do you love most about it?',
    'Finally, someone else who gets {hobby}. How big a part of your life is it?',
    '{Hobby} too? Okay, I need details. Is it a hobby or a whole personality?',
    'Ooh, {hobby}! Same here. What\'s it like for you?',
  ],
  hobbyOther: [
    'I saw {hobby} on your profile. Be honest: how into it are you?',
    'Okay, tell me about the {hobby} thing. How deep does it go?',
    '{Hobby}, huh? I want to hear about it. What do you love about it?',
    'Your profile says {hobby}. Hobby, or whole personality? 😄',
    'So, {hobby}. What does it do for you?',
    'Question about your profile: how big a deal is {hobby} for you?',
  ],
  // your answers to the hobby question, per hobby. Characters' own hobbyReplies are written for
  // their first hobby, so they're used only when that's the hobby being asked about.
  hobbyByType: {
    coffee: [
      { tone: 'sweet', text: 'It\'s my little morning ritual. A warm cup and a quiet minute before the day starts.' },
      { tone: 'witty', text: 'Into it? I\'m 60% coffee. The other 40% is waiting for coffee.' },
      { tone: 'bold',  text: 'Enough to know the best café in town. I\'ll take you. You\'re buying the pastries.' },
    ],
    movies: [
      { tone: 'sweet', text: 'Nothing beats a cozy movie night. Blanket, snacks, someone to share them with.' },
      { tone: 'witty', text: 'I have a ranked list. It has a spreadsheet. The spreadsheet has a sequel.' },
      { tone: 'bold',  text: 'Enough to take you to a late showing. Back row. You pick the movie.' },
    ],
    books: [
      { tone: 'sweet', text: 'Books are my safe place. I still get butterflies starting a new one.' },
      { tone: 'witty', text: 'My to-read pile is now load-bearing. I can\'t remove a single one.' },
      { tone: 'bold',  text: 'Enough to read you my favorite page out loud. In person.' },
    ],
    gaming: [
      { tone: 'sweet', text: 'It\'s how I unwind. A cozy game and a cup of something warm.' },
      { tone: 'witty', text: 'Don\'t look at my playtime. Nobody look at my playtime.' },
      { tone: 'bold',  text: 'Enough to beat you at anything. Pick the game. Loser buys snacks.' },
    ],
    hiking: [
      { tone: 'sweet', text: 'It\'s how I clear my head. Fresh air, a good view, nowhere to be.' },
      { tone: 'witty', text: 'My boots have more stamps than my passport. They\'re very well traveled.' },
      { tone: 'bold',  text: 'Enough to drag you up a mountain this weekend. Bring snacks.' },
    ],
    music: [
      { tone: 'sweet', text: 'There\'s a song for every mood. Music gets me through everything.' },
      { tone: 'witty', text: 'My playlists have playlists. It\'s become an organizational problem.' },
      { tone: 'bold',  text: 'Enough to make you a playlist. Fair warning: every song is a hint.' },
    ],
    cooking: [
      { tone: 'sweet', text: 'Cooking for people I like is my love language, honestly.' },
      { tone: 'witty', text: 'I own four kinds of salt. I have opinions about all four.' },
      { tone: 'bold',  text: 'Enough to cook you dinner. You just have to stay for dessert.' },
    ],
    art: [
      { tone: 'sweet', text: 'Making things helps me slow down and notice the little stuff.' },
      { tone: 'witty', text: 'Every receipt I own has a doodle on the back. Accounting hates me.' },
      { tone: 'bold',  text: 'Enough to want to draw you. Sit still. Or don\'t.' },
    ],
    fitness: [
      { tone: 'sweet', text: 'It\'s my reset button. I always feel better after.' },
      { tone: 'witty', text: 'I talk about my rest days the way other people talk about vacations.' },
      { tone: 'bold',  text: 'Enough to challenge you to a race. Winner picks the date.' },
    ],
    travel: [
      { tone: 'sweet', text: 'I love finding little corners of the world that feel like home.' },
      { tone: 'witty', text: 'I have a bag permanently half-packed. Just in case. Of anything.' },
      { tone: 'bold',  text: 'Enough to plan a trip right now. You\'re coming, obviously.' },
    ],
    dancing: [
      { tone: 'sweet', text: 'It\'s when I feel most like myself. Even dancing badly in the kitchen counts.' },
      { tone: 'witty', text: 'I have exactly one move. I\'ve perfected it. It goes with every song.' },
      { tone: 'bold',  text: 'Enough to pull you onto the dance floor. No sitting this one out.' },
    ],
    animals: [
      { tone: 'sweet', text: 'Animals just make everything better. I say hi to every dog I meet.' },
      { tone: 'witty', text: 'I\'ve stopped mid-sentence to look at a dog more times than I can count.' },
      { tone: 'bold',  text: 'Enough to say any date with a dog in it is an automatic yes.' },
    ],
  },
  hobbyReplies: [
    { tone: 'sweet', text: 'It\'s my comfort thing. I could talk about it for hours.' },
    { tone: 'witty', text: 'On a scale of 1 to 10? Unhealthy.' },
    { tone: 'bold',  text: 'Enough that I\'d show you sometime. 😉' },
  ],
  askOut: [
    'Okay, I\'m having way too much fun texting you. Want to meet up? You pick the spot 👀',
    'I feel like this would be even better in person. Date? You choose where.',
    'So... are we going to keep texting, or are you going to let me take you out? Pick a place!',
    'Real talk: I\'d love to see you outside this little chat window. Pick somewhere?',
    'I have a proposal. You, me, somewhere that isn\'t a phone screen. Where to?',
    'Texting you is great, but I bet hanging out is better. Where should we go? 😊',
  ],
};

/* Date spots. Each has three "beats", each beat three choices. */
const VENUES = {
  coffee: {
    name: 'Bean There Café', emoji: '☕', blurb: 'Cozy corner tables and too many pastries', colors: ['#c79081', '#dfa579'],
    beats: [
      { text: '{name} is already at a corner table, waving you over. One tiny table, two menus, very cozy.',
        line: 'I didn\'t know your order, so I waited. What are you getting?',
        choices: [
          { tone: 'sweet', text: 'Whatever you\'re having. Let\'s match.', result: 'You order two of the same. {name} grins like you just passed a secret test.' },
          { tone: 'witty', text: 'A large black coffee. To match my soul.', result: '{name} snorts so hard {cthey} nearly knocks over the sugar.' },
          { tone: 'bold',  text: 'Surprise me. You order for me.', result: '{name} raises an eyebrow, then confidently orders you something with way too much whipped cream.' },
        ] },
      { text: 'The barista calls out a name that is almost-but-not-quite yours. {name} looks at you, trying very hard not to laugh.',
        line: 'Is that... you?',
        choices: [
          { tone: 'sweet', text: 'Close enough! I answer to anything when there\'s coffee.', result: 'You collect your drink with a gracious wave. The barista looks relieved.' },
          { tone: 'witty', text: 'That\'s my alias. I\'m undercover.', result: 'You put on sunglasses that you did not know you had. {name} is crying laughing.' },
          { tone: 'bold',  text: 'Let\'s go claim it together. Dramatically.', result: 'You both march to the counter like it\'s a red carpet. Someone applauds.' },
        ] },
      { text: 'The cups are empty, but neither of you has made a move to leave.',
        line: 'So... I\'m not really ready for this to be over. Are you?',
        choices: [
          { tone: 'sweet', text: 'Not even a little. Walk with me?', result: 'You step out into the cool evening air side by side.' },
          { tone: 'witty', text: 'I could order another coffee, but I\'d vibrate into another dimension.', result: '{name} laughs and pushes the menu away. "Okay, okay, no more caffeine for you."' },
          { tone: 'bold',  text: 'Then let\'s not end it. I know a place nearby.', result: '{name} is already grabbing {ctheir} jacket.' },
        ] },
    ],
  },
  movies: {
    name: 'Starlight Cinema', emoji: '🎬', blurb: 'Big screen, dim lights, shared popcorn', colors: ['#434343', '#6a3093'],
    beats: [
      { text: 'The lobby smells like butter and nostalgia. {name} is staring down the snack counter like it owes {cthem} money.',
        line: 'Okay, critical decision. Popcorn: butter or no butter?',
        choices: [
          { tone: 'sweet', text: 'Let\'s share a big one. Half and half.', result: 'One giant bucket, two hands, lots of accidental fingertip bumping.' },
          { tone: 'witty', text: 'Extra butter. I\'m here for the popcorn, the movie is a bonus.', result: '"Finally, someone with priorities," {name} says.' },
          { tone: 'bold',  text: 'Both. Two buckets. We are not cowards.', result: 'You walk into the theater carrying an alarming amount of popcorn.' },
        ] },
      { text: 'Halfway through, a jump scare makes the whole theater shriek, including {name}. Loudly.',
        line: '...You did not see that.',
        choices: [
          { tone: 'sweet', text: 'Here, you can hold my hand. For safety.', result: '{name} takes your hand. And doesn\'t let go when the scary part ends.' },
          { tone: 'witty', text: 'See what? I was too busy screaming louder.', result: 'You both get shushed. Worth it.' },
          { tone: 'bold',  text: 'Oh, I saw it. I\'m telling everyone.', result: '{name} throws a single piece of popcorn at you in protest.' },
        ] },
      { text: 'The credits roll. The lights come up. {name} turns to you expectantly.',
        line: 'So? Your official review?',
        choices: [
          { tone: 'sweet', text: 'Ten out of ten. Mostly because of the company.', result: '{name} goes a little pink and looks at {ctheir} shoes.' },
          { tone: 'witty', text: 'Plot holes everywhere. Loved every second.', result: 'You argue about the ending all the way to the parking lot.' },
          { tone: 'bold',  text: 'Movie was fine. The date was great. Let\'s do another.', result: '{name} blinks, then smiles slowly.' },
        ] },
    ],
  },
  park: {
    name: 'Riverside Park', emoji: '🌳', blurb: 'Sunshine, ducks, and long walks', colors: ['#a8e063', '#56ab2f'],
    beats: [
      { text: 'Sunshine, a slow breeze, ducks plotting something by the pond. {name} holds up a paper bag.',
        line: 'I brought snacks. For us AND the ducks. Priorities.',
        choices: [
          { tone: 'sweet', text: 'That\'s adorable. Let\'s feed them together.', result: 'A very confident duck adopts you both.' },
          { tone: 'witty', text: 'I\'ve been warned about these ducks. They\'re organized.', result: 'One duck stares at you. You stare back. {name} films the whole standoff.' },
          { tone: 'bold',  text: 'Race you to the pond!', result: 'You both arrive breathless and laughing. The ducks are unimpressed.' },
        ] },
      { text: 'You find a bench under a big oak tree. {name} pulls a frisbee out of {ctheir} bag.',
        line: 'Fair warning: I am extremely bad at this.',
        choices: [
          { tone: 'sweet', text: 'Then I\'ll throw gently. We\'re a team.', result: 'Your throws are soft and perfect. {name} catches one and cheers like {cthey} won a medal.' },
          { tone: 'witty', text: 'Great. Low expectations make me look amazing.', result: 'You both miss every single throw. It\'s the best time you\'ve had in months.' },
          { tone: 'bold',  text: 'Perfect. Loser buys ice cream.', result: 'You win. Barely. {name} pays with a dramatic sigh.' },
        ] },
      { text: 'The sun starts to set and the sky goes pink and gold. {name} sits close enough that your shoulders touch.',
        line: 'This is nice. Like... really nice.',
        choices: [
          { tone: 'sweet', text: 'It\'s nicer because you\'re here.', result: '{name} leans {ctheir} head on your shoulder.' },
          { tone: 'witty', text: 'The sky is showing off. Probably jealous of you.', result: '{name} groans at the line, but is very clearly smiling.' },
          { tone: 'bold',  text: 'Same time next week? Don\'t overthink it. Just say yes.', result: '"Yes," {name} says, without overthinking it.' },
        ] },
    ],
  },
  arcade: {
    name: 'Pixel Palace Arcade', emoji: '🕹️', blurb: 'Neon lights, air hockey, prize tickets', colors: ['#fc466b', '#3f5efb'],
    beats: [
      { text: 'Neon lights, bleeping machines, the smell of pizza. {name} is already cracking {ctheir} knuckles at the air hockey table.',
        line: 'Air hockey. Right now. I need to know who I\'m dealing with.',
        choices: [
          { tone: 'sweet', text: 'Go easy on me?', result: '{name} absolutely does not go easy on you, but high-fives you after every goal you score.' },
          { tone: 'witty', text: 'Prepare to be humbled.', result: 'You are, in fact, the one who gets humbled. 7–2.' },
          { tone: 'bold',  text: 'Loser buys pizza.', result: 'A fierce battle. You win by one point. Pizza is on {name}.' },
        ] },
      { text: '{name} has spent eight dollars trying to win a lumpy plush frog from the claw machine.',
        line: 'It\'s rigged. It is absolutely rigged.',
        choices: [
          { tone: 'sweet', text: 'Let me try. I\'ll win it for you.', result: 'On your second try the claw actually holds. You hand {name} the frog. {Cthey} names it after you.' },
          { tone: 'witty', text: 'Let me sacrifice one dollar to the claw gods.', result: 'The claw gods reject your offering. You both bow to the machine respectfully anyway.' },
          { tone: 'bold',  text: 'Step aside. Watch a professional.', result: 'Somehow, impossibly, you get it on the first try. {name} screams.' },
        ] },
      { text: 'On the way out, you pass a photo booth with a flickering heart sign.',
        line: 'Photo booth? We need evidence this happened.',
        choices: [
          { tone: 'sweet', text: 'Yes! Something to remember tonight.', result: 'Four photos. The last one is just you two laughing too hard to look at the camera.' },
          { tone: 'witty', text: 'Silly faces only. Serious faces are banned.', result: 'The strip is pure chaos. {name} keeps it in {ctheir} wallet.' },
          { tone: 'bold',  text: 'Only if the last one\'s a kiss on the cheek.', result: 'Flash. The last photo is a very surprised, very happy {name}.' },
        ] },
    ],
  },
  dinner: {
    name: 'Luna Trattoria', emoji: '🍝', blurb: 'Candlelight, pasta, a little fancy', colors: ['#cb2d3e', '#ef473a'],
    beats: [
      { text: 'Candlelight, soft music, a tiny table by the window. {name} looks really, really good tonight.',
        line: 'Everything on this menu looks incredible. Help me choose?',
        choices: [
          { tone: 'sweet', text: 'Let\'s get two dishes and share both.', result: 'You trade bites all night. It feels easy.' },
          { tone: 'witty', text: 'Close your eyes and point. Live dangerously.', result: '{name} points at... the wine list. You order the gnocchi instead.' },
          { tone: 'bold',  text: 'Let me order for us. Trust me.', result: 'You order with confidence. It\'s delicious. {name} looks impressed.' },
        ] },
      { text: 'The waiter brings a basket of warm bread. You both reach for the last piece at exactly the same time.',
        line: 'Ah. A standoff.',
        choices: [
          { tone: 'sweet', text: 'It\'s yours. I insist.', result: '{name} tears it in half and gives you the bigger piece anyway.' },
          { tone: 'witty', text: 'We could split it. Or duel for it. Your call.', result: 'You duel with breadsticks. The waiter pretends not to see.' },
          { tone: 'bold',  text: 'Rock, paper, scissors. Winner takes all.', result: 'Scissors beats paper. You win. Victory has never tasted so buttery.' },
        ] },
      { text: 'Dessert arrives: one tiramisu, two spoons.',
        line: 'Tonight was... really good. Better than I expected. Is that weird to say?',
        choices: [
          { tone: 'sweet', text: 'Not weird. I was thinking the same thing.', result: '{name} reaches across the table and squeezes your hand.' },
          { tone: 'witty', text: 'Bold of you to have expectations. I\'m flattered.', result: '{name} laughs and steals the last bite of tiramisu as revenge.' },
          { tone: 'bold',  text: 'Then let\'s make sure there\'s a next time.', result: '{name} holds your gaze a beat longer than necessary. "Deal."' },
        ] },
    ],
  },
  bookstore: {
    name: 'Dog-Eared Books', emoji: '📚', blurb: 'Creaky shelves, reading nooks, a shop cat', colors: ['#b79891', '#94716b'],
    beats: [
      { text: 'Creaky wooden floors, towering shelves, and a sleepy orange cat named Professor. {name} has a mischievous look.',
        line: 'Game: we each pick a book for the other. No peeking.',
        choices: [
          { tone: 'sweet', text: 'I\'ll find you something that feels like you.', result: 'You pick a book of love poems. {name} reads the first one and goes quiet in a good way.' },
          { tone: 'witty', text: 'I\'m finding the weirdest book in this store.', result: 'You return with "The Secret Life of Garden Gnomes." {name} is delighted.' },
          { tone: 'bold',  text: 'Deal. Loser reads theirs out loud.', result: 'Nobody can decide who lost, so you both read out loud. Badly. With voices.' },
        ] },
      { text: 'Professor the cat hops into {name}\'s lap and immediately goes to sleep.',
        line: 'Don\'t move. I\'ve been chosen.',
        choices: [
          { tone: 'sweet', text: 'That\'s the cutest thing I\'ve ever seen.', result: '{name} looks up at you. "You\'re talking about the cat, right?"' },
          { tone: 'witty', text: 'The Professor has excellent taste.', result: 'The cat slow-blinks at you in approval.' },
          { tone: 'bold',  text: 'Scoot over. I\'m joining the cat pile.', result: 'You squeeze onto the armchair. It\'s very small. Nobody minds.' },
        ] },
      { text: 'The shop is closing. The owner flicks the lights as a gentle hint.',
        line: 'I really like how easy this feels with you.',
        choices: [
          { tone: 'sweet', text: 'Me too. Like we\'ve known each other for ages.', result: '{name} buys the book you picked and asks you to sign it. "For the memories."' },
          { tone: 'witty', text: 'It\'s the books. They make everyone 40% more charming.', result: '"Then I\'m buying ten," {name} laughs.' },
          { tone: 'bold',  text: 'Then let\'s keep it going. Late dinner?', result: '{name} is already holding the door open.' },
        ] },
    ],
  },
};

/* ---------- Gifts ----------
   Bought with ✨ sparkles. boost = affection gained (doubled for their favorite). */
const GIFTS = [
  { id: 'rose',      name: 'Single rose',       emoji: '🌹', cost: 10,  boost: 1 },
  { id: 'latte',     name: 'Fancy latte',       emoji: '☕', cost: 15,  boost: 1 },
  { id: 'cookies',   name: 'Homemade cookies',  emoji: '🍪', cost: 20,  boost: 2 },
  { id: 'book',      name: 'Poetry book',       emoji: '📖', cost: 25,  boost: 2 },
  { id: 'plant',     name: 'Tiny cactus',       emoji: '🌵', cost: 25,  boost: 2 },
  { id: 'chocolate', name: 'Box of chocolates', emoji: '🍫', cost: 30,  boost: 2 },
  { id: 'game',      name: 'Retro video game',  emoji: '🎮', cost: 40,  boost: 3 },
  { id: 'teddy',     name: 'Teddy bear',        emoji: '🧸', cost: 45,  boost: 3 },
  { id: 'vinyl',     name: 'Vinyl record',      emoji: '💿', cost: 50,  boost: 3 },
  { id: 'bouquet',   name: 'Huge bouquet',      emoji: '💐', cost: 70,  boost: 4 },
  { id: 'tickets',   name: 'Concert tickets',   emoji: '🎟️', cost: 90,  boost: 5 },
  { id: 'getaway',   name: 'Weekend getaway',   emoji: '🏝️', cost: 150, boost: 8 },
];

/* Each character's favorite gift (worth double) */
const FAV_GIFTS = {
  leo: 'chocolate', mateo: 'getaway', theo: 'book', malik: 'vinyl',
  ava: 'teddy', priya: 'game', jade: 'tickets', sofia: 'bouquet',
  river: 'plant', sage: 'book', kai: 'game', ash: 'cookies', rosa: 'tickets', eli: 'bouquet',
};

const GIFT_REACTIONS = {
  fav: [
    'Wait. WAIT. A {gift}?? How did you know that\'s my favorite thing ever? 😭💕',
    'Okay, you actually pay attention. I\'m obsessed with this {gift}.',
    'STOP. This is perfect. You\'re perfect. Okay, I said too much.',
    'No way. A {gift}? You just get me. I\'m actually tearing up.',
    'Who told you?! A {gift} is my absolute weakness. 🥹',
    'I\'m holding this {gift} like a trophy. You win. You win everything.',
  ],
  normal: [
    'Aww, a {gift}! You didn\'t have to. Thank you 🥰',
    'A {gift}? This made my whole day, honestly.',
    'You\'re sweet. I\'m keeping this {gift} forever.',
    'For me? A {gift}? You\'re going to make me blush.',
    'This {gift} is adorable. Like you.',
    'I just did a little happy dance over this {gift}. 💕',
  ],
};

/* ---------- Spice level ----------
   The player's spice setting is a ceiling. Each match's actual heat starts
   low and rises as the player flirts back boldly (see HEAT_STEPS).
   age = minimum age for the level (asked once). Everything stays non-graphic
   and fades to black. Level 5 is the Heat Pack: a future add-on. */
const SPICE_LEVELS = [
  { label: 'Wholesome', age: 0,  desc: 'Friendship, compliments, hand holding. Dates end in hugs.' },
  { label: 'Sweet',     age: 0,  desc: 'Kissing, cuddling and butterflies.' },
  { label: 'Flirty',    age: 16, desc: 'Teasing and innuendo. Lingering kisses.' },
  { label: 'Steamy',    age: 18, desc: 'Making out and wandering hands. Fades to black.' },
  { label: 'Bold',      age: 18, desc: 'Playful kink talk: handcuffs, blindfolds, who\'s in charge. Fades to black.' },
  { label: 'Heat Pack', age: 18, desc: 'Coming soon: longer, more intimate scenes and morning-afters.', pack: true },
];
const AGE_OPTIONS = [
  { age: 13, label: 'Under 16' },
  { age: 16, label: '16 or 17' },
  { age: 18, label: '18 or older' },
];
/* How each kind of answer to a chat question moves that match's heat.
   Bold flirting turns it up; sweet answers cool it a little. */
const HEAT_STEPS = { bold: 1, witty: 0.5, sweet: -0.25, greatDate: 0.5 };

/* Things the player can ask not to talk about. Chat questions and story
   chapters tagged with these are skipped. */
const SKIP_TOPICS = [
  { id: 'body',     label: 'Bodies & appearance', emoji: '🪞' },
  { id: 'drinking', label: 'Drinking',            emoji: '🍷' },
  { id: 'family',   label: 'Family',              emoji: '🏠' },
  { id: 'exes',     label: 'Exes',                emoji: '💔' },
  { id: 'work',     label: 'Work stress',         emoji: '💼' },
  { id: 'health',   label: 'Health',              emoji: '🩺' },
  { id: 'kink',     label: 'Kink',                emoji: '⛓️' },
  { id: 'danger',   label: 'Danger & crime',      emoji: '🔪' },
];
// which chat questions touch which topics (by question id)
const TALK_TOPICS = {
  attractive: ['body'], wearing: ['body'], touch: ['body'], lights: ['body'], turnon: ['body'],
  bestkiss: ['exes'], food: ['family'],
  handcuffs: ['kink'], charge: ['kink'], blindfold: ['kink'], safeword: ['kink'], rope: ['kink'], dare: ['kink'],
  workweird: ['work'], outfit: ['body'], wanderhands: ['body'], distract: ['body'],
  yesno: ['kink'], orders: ['kink'], beg: ['kink'], silktie: ['kink'], roleplay: ['kink'], praise: ['kink'], rules: ['kink'], aftercare: ['kink'],
};

/* Consent: before things get spicier with someone, they check in first. */
const CONSENT = {
  ask: [
    null,
    'Can I ask you something a little flirty? 😳 Totally okay to say no.',
    'You\'re fun to tease. Can I keep flirting with you like this? No pressure at all.',
    'I\'ve been wanting to turn up the heat a little… is that okay with you? 🔥',
    'Okay, honest check-in: can I get a bit… adventurous with you? 😏 You can always say no, and you can always change your mind.',
    'Before I say what I\'m thinking… you\'re sure you want to go there? 🔥 Either answer is perfect.',
  ],
  yes:     { tone: 'consent-yes', text: 'Yes, I\'d like that 💗' },
  no:      { tone: 'consent-no',  text: 'I\'d rather keep it where it is for now' },
  yesReply: ['😊 Okay. Here goes…', 'Good. Because I\'ve been dying to ask…', 'Thank you for telling me. Okay…',
    'You just made me very happy. 😳', 'Perfect. And you can change your mind anytime, okay?', 'Yay. Deep breath. Here I go…'],
  noReply:  ['Of course. Thanks for telling me 💛', 'Totally. I like where we are, too.', 'No worries at all. I\'m just glad you\'re here. 😊',
    'Got it, and I mean it: no pressure, ever.', 'That\'s completely fine. This is already my favorite part of the day.', 'Heard. I\'m happy right here with you.'],
};

/* Storylines: chapters live in stories.js. Each chapter unlocks once
   they like you enough and you've been on enough dates. */
const STORY_GATES = [
  { affection: 6,  dates: 0 },
  { affection: 12, dates: 1 },
  { affection: 18, dates: 2 },
  { affection: 26, dates: 3 },
];
const STORY_REWARD = { affection: 3, sparkles: 10 };

/* They text you first. {hobby} = a shared hobby, {venue} = their favorite spot,
   {other} = someone else in your polycule. */
const PINGS = {
  perMatchMinutes: 20,   // at most one unprompted text per person this often
  globalMinutes: 3,      // and at most one from anyone this often
  thinking: [
    'Random, but I was just thinking about you 😊',
    'Okay, I saw a dog wearing a tiny raincoat and immediately wanted to tell you.',
    'How\'s your day going? Mine just got better because I\'m texting you.',
    'You popped into my head for no reason. Hi. 👋',
    'Saw something about {hobby} today and thought of you.',
    'Walked past the {venue} earlier. Miss hanging out with you there.',
    'Quick question: what are you doing right now? Asking for me.',
    'Got lost in {hobby} stuff for an hour and somehow ended up thinking about you. Funny how that keeps happening.',
    'Hi. That\'s it. Just hi. 😊',
    'Is it weird that I want to tell you about my day before anyone else? Because I do.',
    'Important poll: soup or sandwich for dinner? You decide.',
    'Tiny update: I\'m smiling at my phone again. Prime suspect: you.',
    'Someone on the bus laughed exactly like you. Made my whole afternoon.',
    'Daydreaming about the {venue}. Mostly about who I\'d bring.',
  ],
  ignored: [
    'Hellooo? 👀 Did I say something weird?',
    'No pressure! Just checking you\'re okay 💛',
    'Okay, I\'ll stop double texting. (I won\'t.)',
    'Not to be dramatic, but I\'ve checked my phone eleven times. 👀',
    'Did your phone fall into a lake? Blink twice if you need rescuing.',
    'Going to go water my plants and pretend I\'m not waiting for a reply. 🌱',
  ],
  welcomeBack: [
    'There you are! I was starting to think you\'d forgotten me 🥺',
    'Hey stranger. Missed you. 💕',
    'Long time no talk! What have you been up to?',
    'You\'re back! Quick, tell me everything I missed.',
    'Oh good, you\'re alive. I was about to send a search party. 💛',
    'Hi again! I saved up about four stories for you.',
  ],
  poly: [
    'Tell {other} I said hi 💞',
    'I was just talking to {other} about you. All good things, promise.',
    '{other} and I are arguing about the best pizza topping. You\'re the tiebreaker.',
    'We should all hang out again soon. You, me and {other}. 💞',
    'Caught {other} smiling at a phone earlier. Pretty sure that was you.',
    'Group date idea: you, me, {other}, and an unreasonable amount of snacks.',
    'Just so you know, {other} talks about you constantly. Same, honestly.',
    'Settle something: {other} says you\'re the better cook. I need a second opinion.',
  ],
};

/* Break-ups. Ending things moves them to "Past connections" for good. */
const BREAKUPS = {
  gentle: { emoji: '🕊️', label: 'Let them down gently', blurb: 'Kind and honest. They\'ll be sad, but okay.',
    say: [
      'Hey {name}, I\'ve really liked getting to know you, but I don\'t think we\'re right for each other. I wanted to tell you honestly.',
      'I need to be real with you: I don\'t feel the spark I was hoping for. You deserve someone who does.',
    ],
    reply: [
      'Oh. 😔 Okay. Thank you for telling me instead of disappearing. That means a lot. Take care of yourself, {pname}.',
      'That stings a little, not gonna lie. But I really appreciate the honesty. I hope you find what you\'re looking for 💛',
      'I kind of felt it too, honestly. Thanks for being kind about it. Good luck out there, {pname}.',
      'Oh. I was hoping this was going somewhere, but I get it. Thank you for being honest, {pname}. 💛',
      'That\'s a little sad, but you were really kind about it. I\'ll be rooting for you.',
      'Thank you for not just vanishing. That\'s rarer than it should be. Take care, okay?',
    ],
    status: 'Ended gently' },
  rude: { emoji: '🔥', label: 'Be blunt about it', blurb: 'Burn the bridge. They will not take it well.',
    say: [
      'Honestly? This isn\'t working and I\'m bored. Bye.',
      'I\'ve been talking to people way more interesting than you. We\'re done.',
    ],
    reply: [
      'Wow. Okay. You could\'ve just said it nicely, but sure. Bye, {pname}.',
      '...Noted. Glad I found out who you are now instead of later.',
      'Cool. Blocking you now. 🙃',
      'Rude, but at least now I know. Bye.',
      'Huh. Didn\'t see that coming. Good luck with all those "interesting" people, {pname}.',
      'Deleting your number now. Have a nice life, I guess.',
    ],
    status: 'Burned the bridge' },
  ghost: { emoji: '👻', label: 'Ghost them', blurb: 'Just stop answering. They\'ll text a couple of times, then give up.',
    followups: [
      'Hey, everything okay? 👀',
      'Guess you\'re busy. I\'ll leave you alone.',
      'Okay. I get it. Wish you\'d just told me, though.',
    ],
    status: 'Ghosted' },
};

/* Daily streak: come back every day for growing sparkle rewards. */
const STREAK = { base: 5, perDay: 5, max: 50 };

/* Polycule: you can date more than one person, and they know about each other.
   These relationships count as "already partnered" for unlocking a polycule. */
const POLY_OK = ['dating', 'partnered', 'polycule', 'qpr'];

/* Group hangouts with two people from your polycule. {name} = the person
   whose profile you started from, {other} = the second person. */
const HANGOUTS = [
  { id: 'game', name: 'Board game night', emoji: '🎲', colors: ['#fbc2eb', '#a6c1ee'], beats: [
    { text: '{name} and {other} are setting up a board game on the living room floor, already bickering about the rules.', choices: [
      { tone: 'sweet', text: 'I\'ll be the referee. Snacks for whoever plays fair.', result: 'They both immediately start playing suspiciously fair.' },
      { tone: 'witty', text: 'Rules are a suggestion. I\'m making up my own.', result: '{other} gasps. {name} is laughing too hard to object.' },
      { tone: 'bold',  text: 'Teams. Me and {other} against you, {name}.', result: '{name} accepts the challenge with a dramatic glare.' }] },
    { text: 'Halfway through, {other} rests {otheir} head on your shoulder and {name} catches your eye across the board.', choices: [
      { tone: 'sweet', text: 'Reach over and squeeze {name}\'s hand too.', result: 'Nobody says anything. Nobody needs to.' },
      { tone: 'witty', text: '"Is this a strategy? Because it\'s working."', result: 'They both crack up, and the game is officially forgotten.' },
      { tone: 'bold',  text: '"I\'m the luckiest person at this table."', result: '{name} throws a cushion at you. {other} agrees out loud.' }] },
    { text: 'It\'s late. The game is a mess of cards and crumbs and nobody wants to clean up.', choices: [
      { tone: 'sweet', text: 'Pull a blanket over all three of you.', result: 'You fall asleep in a warm, tangled pile.' },
      { tone: 'witty', text: '"Same time next week? I demand a rematch."', result: '"Obviously," they say at the same time, then laugh.' },
      { tone: 'bold',  text: '"Stay. Both of you."', result: 'They look at each other, then at you. They stay.' }] },
  ] },
  { id: 'picnic', name: 'Picnic in the park', emoji: '🧺', colors: ['#d4fc79', '#96e6a1'], beats: [
    { text: 'You spread out a blanket. {name} brought fruit. {other} brought eleven kinds of cheese.', choices: [
      { tone: 'sweet', text: 'Thank them both for planning this.', result: '{other} goes pink. {name} pretends not to be pleased.' },
      { tone: 'witty', text: '"Eleven cheeses. I\'ve never felt so loved."', result: '{other} bows. {name} rolls {ctheir} eyes fondly.' },
      { tone: 'bold',  text: 'Feed {name} a strawberry, then {other} one too.', result: 'Fair is fair. Both of them are grinning.' }] },
    { text: 'A frisbee lands on your blanket. Some kids want it back.', choices: [
      { tone: 'sweet', text: 'Toss it back gently and wave.', result: 'The kids wave back. {name} calls you a softie.' },
      { tone: 'witty', text: 'Challenge the kids to a match. Polycule vs. the children.', result: 'You lose badly. It\'s the best part of the day.' },
      { tone: 'bold',  text: 'Throw it impressively far. Show off a little.', result: '{other} whistles. {name} applauds.' }] },
    { text: 'The sun\'s going down. {other} is dozing, {name} is drawing shapes on your palm.', choices: [
      { tone: 'sweet', text: '"I love this. I love you two."', result: 'Neither of them can stop smiling.' },
      { tone: 'witty', text: '"Okay, who\'s carrying the cheese home?"', result: '{other} wakes up just to say "not me."' },
      { tone: 'bold',  text: '"Let\'s make this a tradition."', result: 'They both agree before you finish the sentence.' }] },
  ] },
  { id: 'karaoke', name: 'Karaoke night', emoji: '🎤', colors: ['#a18cd1', '#fbc2eb'], beats: [
    { text: 'The karaoke bar is loud and glittery. {name} is already flipping through the song book.', choices: [
      { tone: 'sweet', text: 'Pick a duet for {name} and {other}.', result: 'They sing it terribly and with total commitment.' },
      { tone: 'witty', text: 'Sign all three of you up for a power ballad.', result: 'The crowd is not ready. Neither are you.' },
      { tone: 'bold',  text: 'Go first. Solo. Own the stage.', result: '{other} screams your name like you\'re a rock star.' }] },
    { text: 'Between songs, {other} leans in: "I\'ve never seen {name} this happy. That\'s you, you know."', choices: [
      { tone: 'sweet', text: '"It\'s you too. It\'s all three of us."', result: '{other} grins and doesn\'t argue.' },
      { tone: 'witty', text: '"That\'s just the stage lights."', result: '"Sure," {other} says. "The stage lights."' },
      { tone: 'bold',  text: 'Pull them both onto the dance floor.', result: 'Somebody is definitely filming. Nobody cares.' }] },
    { text: 'Last song of the night. The DJ asks if anyone has a request.', choices: [
      { tone: 'sweet', text: 'Request something slow and dance with both of them.', result: 'You sway together, a little off-beat, perfectly happy.' },
      { tone: 'witty', text: 'Request the most chaotic song you know.', result: 'You leave with sore throats and zero regrets.' },
      { tone: 'bold',  text: 'Dedicate a song to "my two favorite people."', result: 'The whole bar goes "awww." Your people blush.' }] },
  ] },
];

/* ---------- Relationships ----------
   You set this on a match's profile. Each option unlocks once they like you
   enough (affection) and you've been on enough dates.
   heat = the most peppers this relationship goes up to. The chat uses
   whichever is lower: this, or the player's own spice level.
   adult: only offered when the player's spice level is 2+. */
const RELATIONSHIPS = [
  { id: 'strangers', label: 'Strangers',             emoji: '👋', min: 0,  dates: 0, heat: 0,
    reply: 'Oh... okay. Back to strangers, I guess. 😔' },
  { id: 'friends',   label: 'Friends',               emoji: '🤝', min: 4,  dates: 0, heat: 0,
    reply: 'Friends it is! Honestly, I like that. 🤝' },
  { id: 'situationship', label: 'Situationship',     emoji: '🌀', min: 6,  dates: 0, heat: 2,
    reply: 'A situationship 😅 Undefined, chaotic, honestly kind of perfect.' },
  { id: 'qpr',       label: 'Queerplatonic partners', emoji: '🫶', min: 12, dates: 1, heat: 1,
    reply: 'Queerplatonic partners?? 🥹 Yes. You\'re my person.' },
  { id: 'dating',    label: 'Dating',                emoji: '💕', min: 10, dates: 1, heat: 3,
    reply: 'So we\'re... dating? 🥹 Yes. Obviously yes.' },
  { id: 'fwb',       label: 'Friends with benefits', emoji: '😏', min: 16, dates: 1, heat: 4, adult: true,
    reply: 'Oh? 😏 I\'m in. No complicated feelings. (Probably.)' },
  { id: 'busy',      label: 'Ducking',               emoji: '🦆', min: 24, dates: 2, heat: 5, adult: true,
    reply: '🔥 Well. I am NOT complaining.' },
  { id: 'polycule',  label: 'Polycule',              emoji: '💞', min: 14, dates: 1, heat: 3, poly: true,
    reply: 'Part of the polycule? 💞 I love that. The group chat is going to be chaos.' },
  { id: 'partnered', label: 'Partnered',             emoji: '💍', min: 30, dates: 3, heat: 5,
    reply: 'Partners. 💍 I really, really like the sound of that.' },
];

/* Favorite things you can type in. {fav} is your answer.
   They react right away, then bring it up again in later chats and texts. */
const FAVES = {
  book:  { emoji: '📚', placeholder: 'Type a book…' },
  game:  { emoji: '🎮', placeholder: 'Type a game…' },
  movie: { emoji: '🎬', placeholder: 'Type a movie…' },
  song:  { emoji: '🎵', placeholder: 'Type a song or artist…' },
  show:  { emoji: '📺', placeholder: 'Type a show…' },
};
const FAV_REPLIES = {
  // to answers you typed: they might know it, or not
  know: [
    '{Fav}?! Great pick. I love that one. 💕',
    'Okay, {fav} is an excellent answer. Taste: confirmed.',
    'Wait, I LOVE {fav}. We need to talk about this properly. Like, for hours.',
    '{Fav}! You just went up about ten points in my book. Literally.',
    'Oh, {fav} is SUCH a good one. You have taste. Dangerous taste.',
    'No way, {fav}?! I was literally just thinking about it this week.',
    'Stop. {Fav} is one of my all-timers. We\'re officially compatible.',
    'You said {fav} and my heart did a little skip. 💕',
  ],
  unknown: [
    'I\'ve never heard of {fav}. Tell me more! Actually, I\'m looking it up tonight.',
    '{Fav}? Never heard of it, which means you\'re about to put me on.',
    'Okay, I don\'t know {fav}, but the way you said it makes me want to. Adding it to my list.',
    'Embarrassing confession: I\'ve never heard of {fav}. Educate me? 🥺',
    '{Fav}? New to me, but I trust you. Sell it in one sentence.',
    'Hold on, writing down {fav} so I don\'t forget. Done. Now tell me why you love it.',
    'I have somehow missed {fav} my whole life. Fixing that this week.',
    'Huh, {fav}. Mysterious. I like a person with obscure taste. 😏',
  ],
  // to the ready-made answers (they always know those)
  preset: [
    '{Fav}! Great pick. I approve.',
    'Ha! {Fav}. Of course you\'d say that. I like it.',
    '{Fav}, huh? Okay. I\'m learning a lot about you. All good things.',
    'Oh, {fav}? Strong choice. Very you.',
    'Honestly? {Fav} is a classic for a reason. Respect.',
    'I knew you\'d have good taste, and {fav} proves it.',
  ],
};
// they bring your answer up again later, in chat or as a text
const FAV_CALLBACKS = {
  book:  ['I started {fav} because of you. I\'m three chapters in and I have opinions. 📚',
          'Saw {fav} at the bookshop today and thought of you. Is that weird? It felt nice.',
          'Okay, I finished {fav}. I\'m not okay. Can we talk about the ending? 📚',
          'Someone on the train was reading {fav} and I almost told them my crush loves that book. Almost.'],
  game:  ['I tried {fav} last night. I\'m terrible. Teach me? 🎮',
          'Rematch at {fav} soon? I\'ve been practicing. (I have not been practicing.)',
          'Lost at {fav} three times in a row and could hear you saying "told you so."',
          'Found {fav} on sale today. That\'s a sign. Game night?'],
  movie: ['Watched {fav} because you said so. Okay. I get it now. 🎬',
          'Movie night idea: {fav}, way too many snacks, you. Thoughts?',
          '{Fav} was on TV tonight. I watched the whole thing and texted you in my head the entire time.',
          'Still thinking about that one scene in {fav}. You know the one.'],
  song:  ['{Fav} came on in the café and I smiled like an idiot. Your fault. 🎵',
          'I\'ve had {fav} stuck in my head for two days. Thanks a lot. (Thank you.)',
          'Danced around my kitchen to {fav} this morning. No witnesses. Thankfully.',
          'Added {fav} to a playlist called "people I like." It\'s a short playlist. 🎵'],
  show:  ['I\'m three episodes into {fav}. Why didn\'t you warn me?! 📺',
          'No spoilers, but I just finished a {fav} episode and I need to talk to someone. You. I need you.',
          'Watch party tonight? A {fav} episode, separate couches, live texting.',
          'I quoted {fav} at someone today and they didn\'t get it. You would have.'],
};

/* Chat questions by spice tier. Which tier comes up depends on the spice
   setting, the relationship, and how boldly you've been flirting back.
   Everything stays non-graphic and fades to black. */
const TALK = [
  [ // 🌱 0 · Wholesome (everyone)
    { id: 'food', text: 'What\'s your ultimate comfort food?', choices: [
      { tone: 'sweet', text: 'My grandma\'s soup. Nothing beats it.' },
      { tone: 'witty', text: 'Cereal at midnight. I\'m a sophisticated adult.' },
      { tone: 'bold',  text: 'Tell me yours and I\'ll cook it for you.' }] },
    { id: 'owl', text: 'Morning person or night owl?', choices: [
      { tone: 'sweet', text: 'Morning! Sunrise and coffee are my thing.' },
      { tone: 'witty', text: 'Night owl. Mornings are a scam.' },
      { tone: 'bold',  text: 'Depends who I\'m staying up with.' }] },
    { id: 'talent', text: 'What\'s something you\'re secretly really good at?', choices: [
      { tone: 'sweet', text: 'Remembering the little details about people.' },
      { tone: 'witty', text: 'Parallel parking. First try. Every time.' },
      { tone: 'bold',  text: 'I\'ll show you sometime. Guessing is half the fun.' }] },
    { id: 'pets', text: 'Cats, dogs, or chaos gremlins like ferrets?', choices: [
      { tone: 'sweet', text: 'Dogs. I want a big fluffy one someday.' },
      { tone: 'witty', text: 'Ferrets. I respect the chaos.' },
      { tone: 'bold',  text: 'All of them. We\'re starting a farm.' }] },
    { id: 'hill', text: 'What\'s a hill you\'re willing to die on?', choices: [
      { tone: 'sweet', text: 'Everyone deserves a second chance.' },
      { tone: 'witty', text: 'A hot dog is a sandwich. Fight me.' },
      { tone: 'bold',  text: 'Dessert first. Always. Life is short.' }] },
    { id: 'show', text: 'Best concert or show you\'ve ever been to?', choices: [
      { tone: 'sweet', text: 'A tiny acoustic set where everyone sang along.' },
      { tone: 'witty', text: 'My cousin\'s school play. Riveting. Two hours.' },
      { tone: 'bold',  text: 'Haven\'t been yet. Want to fix that together?' }] },
    { id: 'superpower', text: 'If you could have one useless superpower, what would it be?', choices: [
      { tone: 'sweet', text: 'Always knowing when a friend needs a hug.' },
      { tone: 'witty', text: 'Toasting bread perfectly just by staring at it.' },
      { tone: 'bold',  text: 'Teleporting. First stop: wherever you are.' }] },
    { id: 'roadtrip', text: 'Road trip. Who controls the music?', choices: [
      { tone: 'sweet', text: 'You do. I want to hear what you love.' },
      { tone: 'witty', text: 'The driver. Passengers get snack duty and zero opinions.' },
      { tone: 'bold',  text: 'Me. And you\'re singing along whether you like it or not.' }] },
    { id: 'lastweekend', text: 'What did you get up to last weekend?', choices: [
      { tone: 'sweet', text: 'Baked something lopsided and gave half to my neighbor.' },
      { tone: 'witty', text: 'Alphabetized my spice rack. Living on the edge.' },
      { tone: 'bold',  text: 'Not enough. Help me fix that this weekend?' }] },
    { id: 'grownup', text: 'What did you want to be when you grew up?', choices: [
      { tone: 'sweet', text: 'A librarian. Honestly, I still kind of do.' },
      { tone: 'witty', text: 'A dinosaur. Career pivot still pending.' },
      { tone: 'bold',  text: 'An astronaut. I haven\'t ruled it out yet.' }] },
    { id: 'season', text: 'Favorite season? Defend your answer.', choices: [
      { tone: 'sweet', text: 'Autumn. Big sweaters, warm drinks, crunchy leaves.' },
      { tone: 'witty', text: 'Soup season. It runs from September to whenever I say so.' },
      { tone: 'bold',  text: 'Summer. Long nights, no plans, out until sunrise.' }] },
    { id: 'signature', text: 'What\'s the one dish you can actually cook well?', choices: [
      { tone: 'sweet', text: 'Pancakes. Heart-shaped ones, if I like you.' },
      { tone: 'witty', text: 'Toast. I\'m extremely consistent.' },
      { tone: 'bold',  text: 'Come over hungry and judge for yourself.' }] },
    { id: 'island', text: 'Desert island, three things. Go.', choices: [
      { tone: 'sweet', text: 'A good book, a warm blanket, and someone to talk to.' },
      { tone: 'witty', text: 'Sunscreen, a boat, and very clear directions home.' },
      { tone: 'bold',  text: 'Snorkel, hammock, you. Done.' }] },
    { id: 'rainyday', text: 'Perfect rainy day plan?', choices: [
      { tone: 'sweet', text: 'Tea, a window seat, and the sound of the rain.' },
      { tone: 'witty', text: 'Staring out the window like I\'m in a sad music video.' },
      { tone: 'bold',  text: 'Puddle jumping. No umbrella. We won\'t melt.' }] },
    { id: 'guilty', text: 'What\'s your most embarrassing guilty pleasure?', choices: [
      { tone: 'sweet', text: 'Crying at every single pet food commercial.' },
      { tone: 'witty', text: 'Reality dating shows. Purely for research.' },
      { tone: 'bold',  text: 'I\'ll tell you in person, where you can\'t screenshot it.' }] },
    { id: 'learn', text: 'What\'s something you\'ve always wanted to learn?', choices: [
      { tone: 'sweet', text: 'Sign language. I\'d love to be able to talk with more people.' },
      { tone: 'witty', text: 'How to fold a fitted sheet. The final frontier.' },
      { tone: 'bold',  text: 'Salsa. You\'re learning with me, by the way.' }] },
    { id: 'workweird', text: 'What\'s the weirdest thing that\'s ever happened at work or school?', choices: [
      { tone: 'sweet', text: 'Someone brought me soup when I was sick. I nearly cried.' },
      { tone: 'witty', text: 'A coworker microwaved fish. We don\'t talk about it.' },
      { tone: 'bold',  text: 'Buy me a coffee and I\'ll tell you the whole saga.' }] },
    // "fav" questions: pick an answer or type your own. They remember it and bring it up later.
    { id: 'favbook', fav: 'book', text: 'Okay, important question: favorite book? 📚', choices: [
      { tone: 'sweet', text: 'The Little Prince. It gets me every single time.', fav: 'The Little Prince' },
      { tone: 'witty', text: 'The IKEA catalog. Gripping plot. Great pictures.', fav: 'the IKEA catalog' },
      { tone: 'bold',  text: 'Pride and Prejudice. I\'m a sucker for a slow burn.', fav: 'Pride and Prejudice' }] },
    { id: 'favgame', fav: 'game', text: 'What\'s your all-time favorite game? Video, board, card, I don\'t judge. 🎮', choices: [
      { tone: 'sweet', text: 'Stardew Valley. Farming and feelings.', fav: 'Stardew Valley' },
      { tone: 'witty', text: 'Mario Kart. I\'ve ended friendships over it.', fav: 'Mario Kart' },
      { tone: 'bold',  text: 'Monopoly. I play to win. And I always win.', fav: 'Monopoly' }] },
    { id: 'favmovie', fav: 'movie', text: 'What movie could you watch a hundred times? 🎬', choices: [
      { tone: 'sweet', text: 'Spirited Away. Pure comfort.', fav: 'Spirited Away' },
      { tone: 'witty', text: 'Shrek 2. A masterpiece. I will not be taking questions.', fav: 'Shrek 2' },
      { tone: 'bold',  text: 'Titanic. There was room on that door, and I\'m still mad.', fav: 'Titanic' }] },
    { id: 'favsong', fav: 'song', text: 'What song are you obsessed with right now? 🎵', choices: [
      { tone: 'sweet', text: 'Dancing in the Moonlight. It\'s on repeat.', fav: 'Dancing in the Moonlight' },
      { tone: 'witty', text: 'The Jeopardy theme. I hum it during meetings.', fav: 'the Jeopardy theme' },
      { tone: 'bold',  text: 'Something slow. Ask me to dance and find out.' }] },
    { id: 'favshow', fav: 'show', text: 'What show have you rewatched way too many times? 📺', choices: [
      { tone: 'sweet', text: 'The Great British Bake Off. Gentle people, nice cakes.', fav: 'The Great British Bake Off' },
      { tone: 'witty', text: 'The Office. I quote it at work. Nobody laughs.', fav: 'The Office' },
      { tone: 'bold',  text: 'Bridgerton. For the plot. Obviously.', fav: 'Bridgerton' }] },
  ],
  [ // 🌶️ 1 · Sweet: kissing, cuddling, butterflies (everyone)
    { id: 'notice', text: 'What was the first thing you noticed about me?', choices: [
      { tone: 'sweet', text: 'Your smile. It\'s genuinely lovely.' },
      { tone: 'witty', text: 'Your profile pics. Very curated. Very museum.' },
      { tone: 'bold',  text: 'Honestly? Everything. All at once.' }] },
    { id: 'chem', text: 'Rate our chemistry out of ten. Be honest.', choices: [
      { tone: 'sweet', text: 'A solid ten. I\'m not even rounding up.' },
      { tone: 'witty', text: 'Seven. Leaving room for growth.' },
      { tone: 'bold',  text: 'Ask me again after the next time I see you.' }] },
    { id: 'cuddle', text: 'Are you a cuddler? Asking for science.', choices: [
      { tone: 'sweet', text: 'Professional-level cuddler. References available.' },
      { tone: 'witty', text: 'Only during scary movies. For safety reasons.' },
      { tone: 'bold',  text: 'Come find out.' }] },
    { id: 'secret', text: 'Tell me a secret nobody else knows.', choices: [
      { tone: 'sweet', text: 'I reread your messages before bed sometimes.' },
      { tone: 'witty', text: 'I\'ve never finished a crossword. I just fill in random letters.' },
      { tone: 'bold',  text: 'I\'ve been thinking about kissing you. A lot.' }] },
    { id: 'dream', text: 'If you could plan our dream date, money no object, what is it?', choices: [
      { tone: 'sweet', text: 'A picnic under the stars. Just us.' },
      { tone: 'witty', text: 'Private chef, private cinema, private ferret petting zoo.' },
      { tone: 'bold',  text: 'A last-minute flight somewhere neither of us has been.' }] },
    { id: 'butterflies', text: 'Be honest... do you get butterflies when I text you?', choices: [
      { tone: 'sweet', text: 'Every single time. It\'s embarrassing.' },
      { tone: 'witty', text: 'Butterflies, moths, a whole ecosystem.' },
      { tone: 'bold',  text: 'Butterflies? Try fireworks.' }] },
    { id: 'firstkiss', text: 'Hypothetically: should a first kiss be planned or totally spontaneous?', choices: [
      { tone: 'sweet', text: 'Spontaneous. The kind where you both just know.' },
      { tone: 'witty', text: 'Planned. With a spreadsheet. And a backup date.' },
      { tone: 'bold',  text: 'Whichever one happens sooner.' }] },
    { id: 'holdhands', text: 'Holding hands in public: cute or too much?', choices: [
      { tone: 'sweet', text: 'Cute! I\'d hold your hand anywhere.' },
      { tone: 'witty', text: 'Cute, but my palms get sweaty, so we\'d need a rotation system.' },
      { tone: 'bold',  text: 'Not enough. I\'d kiss you at the crosswalk.' }] },
    { id: 'nickname', text: 'If I gave you a nickname, what would you want it to be?', choices: [
      { tone: 'sweet', text: 'Something soft that only you get to use.' },
      { tone: 'witty', text: '"Your Majesty." Non-negotiable.' },
      { tone: 'bold',  text: 'Surprise me. I\'ll tell you if it makes me blush.' }] },
    { id: 'lastthought', text: 'When was the last time you thought about me? Be specific 👀', choices: [
      { tone: 'sweet', text: 'This morning. I smiled at my coffee like a weirdo.' },
      { tone: 'witty', text: 'Four minutes ago. Then three. It\'s becoming a problem.' },
      { tone: 'bold',  text: 'Right now. And I\'m not planning to stop.' }] },
    { id: 'slowdance', text: 'Would you slow dance with me in the kitchen, no music?', choices: [
      { tone: 'sweet', text: 'Yes. I\'d hum something just for us.' },
      { tone: 'witty', text: 'Only if I get to lead. And step on your feet.' },
      { tone: 'bold',  text: 'Why wait for the kitchen? Anywhere, anytime.' }] },
    { id: 'caredfor', text: 'What makes you feel the most cared for?', choices: [
      { tone: 'sweet', text: 'Little notes. Someone remembering how I take my tea.' },
      { tone: 'witty', text: 'Someone sharing their fries without being asked. That\'s love.' },
      { tone: 'bold',  text: 'Being pulled in for a kiss when I least expect it.' }] },
  ],
  [ // 🌶️🌶️ 2 · Flirty: teasing and innuendo (16+)
    { id: 'kiss', text: 'Okay, honest question... have you thought about kissing me? 😳', choices: [
      { tone: 'sweet', text: 'Maybe once. Or twenty times.' },
      { tone: 'witty', text: 'Define "thought about." Define "kissing."' },
      { tone: 'bold',  text: 'Constantly. Next time I won\'t just think about it.' }] },
    { id: 'attractive', text: 'What\'s the most attractive thing someone can do?', choices: [
      { tone: 'sweet', text: 'Look at me like I\'m the only one in the room.' },
      { tone: 'witty', text: 'Sing every word of a song, badly, with total confidence.' },
      { tone: 'bold',  text: 'Lean in close. Whisper something. Walk away.' }] },
    { id: 'goodnight', text: 'What were you thinking about when we said goodnight last time?', choices: [
      { tone: 'sweet', text: 'How much I didn\'t want you to leave.' },
      { tone: 'witty', text: 'Whether I should\'ve gone for the kiss. Still thinking about it.' },
      { tone: 'bold',  text: 'That next time I\'m not letting you leave so easily.' }] },
    { id: 'bestkiss', text: 'Tell me about the best kiss you\'ve ever had. Then tell me how you\'d beat it with me.', choices: [
      { tone: 'sweet', text: 'Slow, in the rain. With you I\'d make it last a lot longer.' },
      { tone: 'witty', text: 'It was a 7 out of 10. You look like an easy 10.' },
      { tone: 'bold',  text: 'Why tell you? Come over and I\'ll show you.' }] },
    { id: 'whereKiss', text: 'Where\'s the most unexpected place you\'d want to kiss me?', choices: [
      { tone: 'sweet', text: 'Under an umbrella in the middle of a storm.' },
      { tone: 'witty', text: 'The back row of a movie theater. Classic for a reason.' },
      { tone: 'bold',  text: 'Between the bookshelves. The shop cat can look away.' }] },
    { id: 'blush', text: 'Bet I could make you blush in five words or less. Want to test it?', choices: [
      { tone: 'sweet', text: 'You already do. Every time.' },
      { tone: 'witty', text: 'Go on. I have a very serious face ready.' },
      { tone: 'bold',  text: 'Bet I can do it in three.' }] },
    { id: 'tease', text: 'Are you more of a tease, or the one getting teased? 😏', choices: [
      { tone: 'sweet', text: 'Getting teased. I fluster easily. As you\'ve noticed.' },
      { tone: 'witty', text: 'I tease. Professionally. Ask anyone.' },
      { tone: 'bold',  text: 'Tease. And I\'m pretty sure you love it.' }] },
    { id: 'lingering', text: 'If I kissed you goodbye and just... didn\'t pull away, what would you do?', choices: [
      { tone: 'sweet', text: 'Forget I was supposed to be leaving.' },
      { tone: 'witty', text: 'Miss my bus. Blame you. Worth it.' },
      { tone: 'bold',  text: 'Kiss you back until you forgot too.' }] },
    { id: 'flirtfail', text: 'What\'s the worst flirting move anyone has ever tried on you?', choices: [
      { tone: 'sweet', text: 'A poem that rhymed "heart" with "smart." It was sweet, honestly.' },
      { tone: 'witty', text: 'A single finger gun. Then they walked away.' },
      { tone: 'bold',  text: 'Hesitating. Lucky for you, I don\'t.' }] },
    { id: 'outfit', text: 'What should I wear next time we go out? You decide. 😳', choices: [
      { tone: 'sweet', text: 'Whatever makes you feel most like yourself. That\'s the best look.' },
      { tone: 'witty', text: 'A tuxedo T-shirt. Formal, but fun.' },
      { tone: 'bold',  text: 'Whatever you know will make it hard for me to focus.' }] },
    { id: 'dreamt', text: 'Confession time: have you ever had a dream about me? 👀', choices: [
      { tone: 'sweet', text: 'Once. We were holding hands at a fair. I woke up smiling.' },
      { tone: 'witty', text: 'Yes. You were a lobster. I don\'t want to talk about it.' },
      { tone: 'bold',  text: 'Yes. And I\'m not telling you how it ended. Yet.' }] },
    { id: 'couch', text: 'Next time we\'re on a couch together, how close are you sitting?', choices: [
      { tone: 'sweet', text: 'Close enough to lean my head on your shoulder.' },
      { tone: 'witty', text: 'Respectable distance. Then slowly scooting. Like a glacier.' },
      { tone: 'bold',  text: 'Close? I\'m pulling you into my lap.' }] },
  ],
  [ // 🌶️🌶️🌶️ 3 · Steamy: making out, wandering hands (18+)
    { id: 'rightnow', text: 'If I were with you right now, what would we be doing?', choices: [
      { tone: 'sweet', text: 'Wrapped up in one blanket, way too close.' },
      { tone: 'witty', text: 'Arguing over which movie to watch for an hour. Then making out.' },
      { tone: 'bold',  text: 'Something that would make you blush to read here. 😏' }] },
    { id: 'morning', text: 'Describe your perfect lazy morning... with me in it.', choices: [
      { tone: 'sweet', text: 'Sunlight, your head on my chest, nowhere to be.' },
      { tone: 'witty', text: 'You make pancakes, I steal the blanket. Balance.' },
      { tone: 'bold',  text: 'We don\'t get out of bed until noon. I\'ll let you guess why.' }] },
    { id: 'turnon', text: 'Truth or dare? I pick truth for you. What\'s your biggest turn-on?', choices: [
      { tone: 'sweet', text: 'Kindness. And forehead kisses. I\'m weak for those.' },
      { tone: 'witty', text: 'Someone who laughs at my terrible jokes. So... you.' },
      { tone: 'bold',  text: 'Confidence. Also you, right now, asking me that.' }] },
    { id: 'wearing', text: 'What are you wearing right now? 😏 Asking for... reasons.', choices: [
      { tone: 'sweet', text: 'Your hoodie. I\'m never giving it back.' },
      { tone: 'witty', text: 'Pajama pants with tiny dinosaurs. Irresistible, I know.' },
      { tone: 'bold',  text: 'Not enough for a video call. Put it that way.' }] },
    { id: 'shyWant', text: 'What\'s something you\'ve been too shy to tell me you want?', choices: [
      { tone: 'sweet', text: 'To fall asleep on the phone with you.' },
      { tone: 'witty', text: 'For you to admit I\'m the better kisser.' },
      { tone: 'bold',  text: 'To kiss you against a wall until we lose track of time.' }] },
    { id: 'lights', text: 'Lights on or lights off?', choices: [
      { tone: 'sweet', text: 'Off, but with candles. I\'m a romantic.' },
      { tone: 'witty', text: 'Whatever hides the laundry pile.' },
      { tone: 'bold',  text: 'On. I want to see you.' }] },
    { id: 'touch', text: 'Where do you like to be touched? Hands, neck, back... I\'m taking notes 📝', choices: [
      { tone: 'sweet', text: 'My neck. Gently. That\'s my weak spot.' },
      { tone: 'witty', text: 'The itchy spot on my back I can\'t reach. Romance!' },
      { tone: 'bold',  text: 'Come find out. I\'ll tell you when you\'re getting warm.' }] },
    { id: 'makeout', text: 'Pick a place: where should we make out next? 😏', choices: [
      { tone: 'sweet', text: 'Somewhere cozy, with a blanket and zero interruptions.' },
      { tone: 'witty', text: 'An elevator. Fourteen floors. Let\'s see how far we get.' },
      { tone: 'bold',  text: 'Against my front door. We won\'t make it inside.' }] },
    { id: 'wanderhands', text: 'Be honest: where would your hands end up if we were making out right now?', choices: [
      { tone: 'sweet', text: 'In your hair. Then cupping your face like you\'re precious.' },
      { tone: 'witty', text: 'Fumbling for the remote I just sat on.' },
      { tone: 'bold',  text: 'Somewhere that would make you stop talking. 😏' }] },
    { id: 'bedside', text: 'If you stayed over tonight, which side of the bed are you taking?', choices: [
      { tone: 'sweet', text: 'Whichever side is closest to you.' },
      { tone: 'witty', text: 'The middle. I\'m a menace. Fair warning.' },
      { tone: 'bold',  text: 'Who said anything about sleeping?' }] },
    { id: 'distract', text: 'You\'re working, I\'m bored. How do I get your attention? 😏', choices: [
      { tone: 'sweet', text: 'Wrap your arms around me from behind. I\'m done for.' },
      { tone: 'witty', text: 'Sit on my keyboard like a cat. Works every time.' },
      { tone: 'bold',  text: 'Kiss my neck. I\'ll close the laptop myself.' }] },
    { id: 'movieskip', text: 'Pick one for tonight: a movie we don\'t watch, or a game we don\'t finish?', choices: [
      { tone: 'sweet', text: 'The movie. Something slow, so we can get distracted.' },
      { tone: 'witty', text: 'The game. Loser admits the other one is the better kisser.' },
      { tone: 'bold',  text: 'Neither. We\'re not making it to the couch.' }] },
    { id: 'soaked', text: 'We get caught in the rain and run back to my place, soaked. What happens next?', choices: [
      { tone: 'sweet', text: 'You hand me a towel and your softest hoodie, and we don\'t let go.' },
      { tone: 'witty', text: 'I drip on your floor and apologize to every single tile.' },
      { tone: 'bold',  text: 'The towels can wait. 😏' }] },
    { id: 'whisper', text: 'What would you whisper in my ear if nobody else could hear? 🤫', choices: [
      { tone: 'sweet', text: 'That I\'ve wanted to kiss you all night.' },
      { tone: 'witty', text: 'There\'s spinach in your teeth. Then something romantic.' },
      { tone: 'bold',  text: 'Something that gets us out of here early.' }] },
  ],
  [ // 🌶️🌶️🌶️🌶️ 4 · Bold: kinky innuendo, playful and consensual (18+)
    { id: 'handcuffs', text: 'So I saw fuzzy handcuffs at a party store today and thought of you. Thoughts? 😏', choices: [
      { tone: 'sweet', text: 'Only if they\'re pink. And only if you hold the key.' },
      { tone: 'witty', text: 'Fuzzy? So you\'re a romantic. Noted.' },
      { tone: 'bold',  text: 'Buy them. We\'ll decide who wears them later.' }] },
    { id: 'charge', text: 'Be honest: do you like to be in charge, or do you like someone else taking the lead?', choices: [
      { tone: 'sweet', text: 'I like when we take turns. Feels fair. And fun.' },
      { tone: 'witty', text: 'I lead everything else in my life. Someone else can drive for once.' },
      { tone: 'bold',  text: 'I\'m in charge. Unless you can convince me otherwise.' }] },
    { id: 'blindfold', text: 'Hypothetically. A silk blindfold. You, trusting me completely. Yes or no?', choices: [
      { tone: 'sweet', text: 'Yes, if you tell me everything you\'re doing first.' },
      { tone: 'witty', text: 'Yes, but I will absolutely walk into a wall.' },
      { tone: 'bold',  text: 'Yes. And next time, it\'s your turn.' }] },
    { id: 'safeword', text: 'Okay, important question before anything else: what\'s our safe word? 💛', choices: [
      { tone: 'sweet', text: '"Pineapple." And I love that you asked first.' },
      { tone: 'witty', text: '"Spreadsheet." Nothing kills the mood faster.' },
      { tone: 'bold',  text: '"Red." Simple. Now tell me why you\'re asking. 😏' }] },
    { id: 'rope', text: 'Saw a video about fancy rope knots and now I have... ideas. Too much?', choices: [
      { tone: 'sweet', text: 'Not too much. Just go slow and check in with me.' },
      { tone: 'witty', text: 'I can\'t even tie my shoes properly. You\'ll need to teach me.' },
      { tone: 'bold',  text: 'Practice on me.' }] },
    { id: 'dare', text: 'Dare: tell me one thing you\'ve always wanted to try but never said out loud.', choices: [
      { tone: 'sweet', text: 'Being completely spoiled for a whole night. Slow and sweet.' },
      { tone: 'witty', text: 'Role play. I\'d be a pirate. You\'d be... also a pirate.' },
      { tone: 'bold',  text: 'You, me, and nobody telling us to stop.' }] },
    { id: 'wholeNight', text: 'If we had the whole night and nowhere to be... how would it start?', choices: [
      { tone: 'sweet', text: 'Candles, slow music, and a lot of kissing.' },
      { tone: 'witty', text: 'Me trying to be smooth and knocking over a lamp.' },
      { tone: 'bold',  text: 'With us not making it past the front door.' }] },
    { id: 'nextTime', text: 'Tell me one thing you want to do to me next time. Just one.', choices: [
      { tone: 'sweet', text: 'Kiss you everywhere you\'ll let me.' },
      { tone: 'witty', text: 'Steal all the covers. After.' },
      { tone: 'bold',  text: 'Something that makes you forget your own name. *fade to black* 😈' }] },
    { id: 'yesno', text: 'Let\'s make a list: hard yes, maybe, and hard no. You first. 💛', choices: [
      { tone: 'sweet', text: 'Yes to slow, maybe to blindfolds, no to anything without a check-in.' },
      { tone: 'witty', text: 'Hard yes: snacks after. Maybe: everything else. Hard no: tickling. I will kick.' },
      { tone: 'bold',  text: 'Hard yes: you taking notes. I\'ll fill in the rest in person.' }] },
    { id: 'orders', text: 'Could you follow orders for one whole night? Just mine. 😏', choices: [
      { tone: 'sweet', text: 'If you ask nicely. And kiss me in between.' },
      { tone: 'witty', text: 'I can\'t even follow a recipe. But for you, I\'ll try.' },
      { tone: 'bold',  text: 'Try me. Then we switch.' }] },
    { id: 'beg', text: 'Would you rather beg, or be begged? 😈', choices: [
      { tone: 'sweet', text: 'Be begged. Sweetly. With lots of compliments.' },
      { tone: 'witty', text: 'I\'ve begged for a brunch table on a Sunday. I\'m overqualified.' },
      { tone: 'bold',  text: 'You\'ll be the one begging. Politely.' }] },
    { id: 'silktie', text: 'Silk tie: around your wrists or over your eyes? You choose. 😏', choices: [
      { tone: 'sweet', text: 'Over my eyes. As long as you keep talking to me.' },
      { tone: 'witty', text: 'In a neat Windsor knot. I have a meeting at nine.' },
      { tone: 'bold',  text: 'Both. Then it\'s my turn with the tie.' }] },
    { id: 'roleplay', text: 'Pick a role play for us: strangers in a hotel lobby, or something stranger? 😏', choices: [
      { tone: 'sweet', text: 'Strangers. I\'d still fall for you in five minutes flat.' },
      { tone: 'witty', text: 'A heist. You\'re the thief, I\'m the very bad security guard.' },
      { tone: 'bold',  text: 'Strangers. You say one line, I take you upstairs. *fade to black*' }] },
    { id: 'praise', text: 'Are you into praise? Like, being told how good you\'re doing? 😳', choices: [
      { tone: 'sweet', text: 'Yes. Embarrassingly yes. Tell me again.' },
      { tone: 'witty', text: 'I collect gold stars. This is just an extension of that.' },
      { tone: 'bold',  text: 'I\'d rather give it. Watch how fast you melt.' }] },
    { id: 'rules', text: 'New rule for next time: no touching until I say so. Deal?', choices: [
      { tone: 'sweet', text: 'Deal. But I get to look at you the whole time.' },
      { tone: 'witty', text: 'I lasted four seconds at musical statues once. This won\'t go well.' },
      { tone: 'bold',  text: 'Deal. And I\'ll make you want to say it fast.' }] },
    { id: 'aftercare', text: 'What do you want after a wild night? Aftercare matters. 💛', choices: [
      { tone: 'sweet', text: 'Cuddles, water, and you telling me I did great.' },
      { tone: 'witty', text: 'Pizza in bed and a full debrief. Ratings out of ten.' },
      { tone: 'bold',  text: 'A rematch. After the cuddles. Obviously.' }] },
  ],
  [ // 🔥 5 · Heat Pack (coming soon)
  ],
];

const SPICY_REACTIONS = {
  love: ['😳 Okay. You can\'t just SAY things like that.', 'Well. Now I can\'t stop thinking about it. 🔥', 'Is it hot in here or is it just this conversation?',
    'I need a glass of water. And a minute. 🥵', 'You\'re trouble. The best kind. 😏', 'I just read that three times. No regrets.',
    'I had to put my phone down for a second. Okay. I\'m back. Hi. 😳', 'You did NOT just say that. Say it again.',
    'My face is so red right now. Thanks for that. 🔥', 'Oh, you\'re dangerous. Noted. Delighted, but noted.',
    'Someone just asked why I\'m grinning at my phone. I panicked and said "memes."', 'Okay, that one\'s getting a screenshot. For research.'],
  ok:   ['Ha! I like where your head\'s at 😏', 'Noted. Very, very noted.', 'Mm. Interesting answer...',
    'Oh? Tell me more. Slowly.', 'I\'ll be thinking about that later. 😌', 'Not what I expected, and now I\'m intrigued.',
    'Hm. I see you. I\'m not complaining.', 'Filing that under "things to bring up in person." 😏',
    'Okay, cute. A little spicy. I approve.', 'You\'re full of surprises, aren\'t you?',
    'Bold of you. I respect it.', 'Mm, that\'s a good answer. Dangerous, but good.'],
  meh:  ['Ha, okay, maybe save that one for in person 😅', 'Whoa there. Slow down, tiger.', 'Smooth. Ish. 😂',
    'Easy there. Buy me dinner first 😂', 'That was a lot. I\'m laughing, but it was a lot.', 'Maybe dial it back a notch? Just one notch. 😅',
    'Wow. Okay. Warm up the engine first, maybe? 😂', 'Points for confidence. Minus points for subtlety.',
    'I choked on my drink. Not in a good way. Mostly not.', 'That\'s a third-date sentence and we\'re barely on date one.',
    'Hold that thought. Hold it for a while, actually. 😅', 'Ha! Bold. Too bold. Let\'s rewind like ten seconds.'],
};

/* ---------- Time gate ----------
   Each person has a little energy per visit. Chat answers, games and dates
   use it up; when it hits zero they sign off and rest for a while, so
   players move on to someone else instead of racing one match to the end.
   Gifts and relationship changes are always allowed. */
const TIME_GATE = {
  energy: 6,                 // per visit
  costs: { chat: 1, game: 2, date: 3, story: 2, hangout: 3 },
  restMinutes: 8,
  skipCost: 15,              // ✨ to skip the wait
  signoff: [
    'Okay, I have to run! Text you in a bit 😘',
    'Ugh, work is calling. Back soon, I promise!',
    'Brb, my friend just showed up. Don\'t go anywhere 💕',
    'I need to recharge my social battery. Talk soon? 🔋',
    'Phone\'s at 3%. Saving my last bar for you later. 🪫',
    'Dinner\'s burning. Literally. Back in a bit!',
    'Gotta go be a responsible adult for a while. Don\'t miss me too much 😌',
    'Heading out for a bit. Hold that thought, I want to hear the rest!',
  ],
};

/* ---------- Game dates ----------
   Play a board game against a match. Everyone earns sparkles and affection,
   winners earn the most. (Dates love losing to you a little, too.) */
const GAMES = [
  { id: 'c4', name: 'Four in a Row', emoji: '🔴', blurb: 'Drop discs, connect four.' },
  { id: 'checkers', name: 'Checkers', emoji: '⚫', blurb: 'Jump their pieces, crown your kings.' },
];
const GAME_REWARDS = {
  win:  { sparkles: 20, affection: 1 },
  draw: { sparkles: 12, affection: 2 },
  lose: { sparkles: 8,  affection: 2 },
};
const GAME_LINES = {
  start:   ['Prepare to lose, {pname} 😏', 'Loser buys the next coffee. Deal?', 'Fair warning: I\'m very competitive. Very.', 'Okay, no going easy on me. I mean it.'],
  theirs:  ['Your move, cutie.', 'Mm, let\'s see you get out of this one.', 'I\'m not trash-talking. I\'m... strategy-talking.', 'Don\'t look at me like that, I\'m concentrating.'],
  good:    ['Ooh. Okay, that was a good move.', 'Rude. Smart, but rude.', 'Hey! I was going to do that.', 'Wait, since when are you good at this?'],
  youWon:  ['Okay, you win. But only because you distracted me with your face.', 'Rematch. I demand a rematch. ...Over dinner, maybe?', 'Fine, you\'re good. Annoyingly good. I kind of like it.'],
  theyWon: ['I WIN! 🎉 Don\'t worry, I\'ll still let you buy me a coffee.', 'Victory! You were close though. Kind of. 😘', 'Good game! Losing looks cute on you, by the way.'],
  draw:    ['A tie?! I guess we\'re just perfectly matched. 😳', 'A draw. Fine. We\'ll settle this another night.'],
};

/* ---------- Mini puzzles (earn ✨ sparkles) ---------- */
const MEMORY_EMOJIS = ['💘', '🌹', '🍫', '💌', '🧸', '🍓'];
const SCRAMBLE_WORDS = ['KISS', 'DATE', 'CRUSH', 'FLIRT', 'HEART', 'SWOON', 'CUPID', 'ROSES', 'BLUSH', 'CANDLE',
  'ROMANCE', 'DIMPLES', 'CUDDLE', 'SPARKS', 'PICNIC', 'SERENADE', 'DARLING', 'SWEETIE', 'LOVER', 'CHARM'];
const SPARKLE_REWARDS = { scramble: 8, dateGreat: 15, dateGood: 10, dateFriends: 5, start: 25 };

/* How the night ends, based on how the date went */
const ENDINGS = {
  great: {
    emoji: '💞', title: 'Sparks flew!',
    // one scene per heat level (0–4); 'kinkFree' replaces level 4 if the player skips kink
    scenes: [
      'As the night winds down, {name} walks you home. At the door you share a long, warm hug that neither of you wants to end.',
      'As the night winds down, {name} walks you home. There\'s a pause at the door, a shy smile, and then a soft kiss goodnight.',
      'At your door, {name} kisses you goodnight, then doesn\'t quite let go. "I\'d come in," {name} murmurs against your lips, "but I want you thinking about me all week." And you do.',
      'You barely make it to your door before {name} is kissing you, slow and then not slow at all. Hands in your hair, your back against the wall, keys forgotten. The door closes behind you both. The rest of the night is yours.',
      'At the door, {name} leans in and whispers, "Remember our safe word?" You do. You both grin. Inside, a pair of fuzzy handcuffs sits on the nightstand, and the lights go out. The rest is just for the two of you. 😈',
    ],
    kinkFree: 'At the door, {name} leans in and whispers, "Tonight, you\'re in charge." You pull {cthem} inside by the collar, the door clicks shut, and the lights go out. The rest is just for the two of you. 🔥',
    text: 'Get home safe? Oh wait, you are home. I already miss you, which is ridiculous. 💕',
    gossip: 'Later, {name}\'s best friend asks how the date went. "{Pname}? {Theyre} wonderful. I think I\'m in trouble."',
    status: 'dating', badge: 'Sparks 💞 (make it official on their profile)',
  },
  good: {
    emoji: '😊', title: 'A really nice night',
    scene: '{name} hugs you goodbye, lingering just a second longer than a normal hug would.',
    text: 'That was really fun. Can I see you again? 😊',
    gossip: 'On the way home, {name} texts a friend: "Just met {pname}. I like {them}. Like, a lot."',
    status: 'dated', badge: 'Went on a date',
  },
  friends: {
    emoji: '🤝', title: 'Friendly vibes',
    scene: '{name} gives you a big friendly high five at the end of the night.',
    text: 'I had fun tonight! Honestly, I think we\'d make great friends.',
    gossip: '{name} tells a friend: "{Pname} is great! Not sure there\'s a spark, but {theyre} great."',
    status: 'friends', badge: 'Friends',
  },
};
