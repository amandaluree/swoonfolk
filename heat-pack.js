/* Swoonfolk Heat Pack: 18+ add-on for 🌶️×5.
   ------------------------------------------------------------------
   Steamier than 4 peppers: more tension, more longing, longer scenes, but
   never graphic. Everything still fades to black at the key moment, which
   keeps it within App Store / Google Play rules for a 17+ / Mature app.
   Planned as a paid in-app purchase in the stores.

   Only used when the player has confirmed they're 18+, unlocked the Heat
   Pack, set spice to 5, the relationship allows 5 peppers (Ducking or
   Partnered), and the character has checked in and the player said yes.

   Writing rules for anything added here:
   - No explicit sexual acts, no nudity described, no anatomy.
   - Tension, wanting, kissing, touch on hands/face/neck/back, and then
     cut away ("…the rest of the night is just for the two of you").
   - Keep it about both people wanting each other, and keep it kind.

   Placeholders: {pname} player's name, {they} {them} {their} {theyre}
   player's pronouns, {name} the character, {cthey} {cthem} {ctheir}
   {ctheyre} their pronouns. Capitalize the first letter to capitalize.
   topics: tag with 'body' etc. so "topics I'd rather skip" works.
*/
const HEAT_PACK = {
  talk: [
    { id: 'hp_doorway', text: 'I keep replaying that moment in the doorway last time. You know the one. 🔥', choices: [
      { tone: 'sweet', text: 'Me too. I almost didn\'t let you leave.' },
      { tone: 'witty', text: 'The one where I forgot how doors work? Yeah. Smooth.' },
      { tone: 'bold',  text: 'Next time I\'m closing the door. With both of us on the same side.' }] },
    { id: 'hp_slow', text: 'Fast and dizzy, or slow and make-it-last? Asking for tonight. 😏', choices: [
      { tone: 'sweet', text: 'Slow. I want to remember every second.' },
      { tone: 'witty', text: 'Slow, then fast, then a snack break. I\'m a planner.' },
      { tone: 'bold',  text: 'Slow until neither of us can stand it anymore.' }] },
    { id: 'hp_neck', text: 'Confession: I think about kissing your neck way more than is normal.', topics: ['body'], choices: [
      { tone: 'sweet', text: 'Good. Because I\'ve been hoping you would.' },
      { tone: 'witty', text: 'Define normal. Then ignore it.' },
      { tone: 'bold',  text: 'Stop thinking about it and come do it.' }] },
    { id: 'hp_lose', text: 'What\'s the fastest way to make you lose your train of thought?', choices: [
      { tone: 'sweet', text: 'Hold my hand and look at me like you do.' },
      { tone: 'witty', text: 'Say my name in that voice. I forget what words are.' },
      { tone: 'bold',  text: 'Whisper it in my ear and find out.' }] },
    { id: 'hp_shirt', text: 'You left your shirt here. I\'m wearing it. I\'m not sorry. 😇', topics: ['body'], choices: [
      { tone: 'sweet', text: 'Keep it. It looks better on you anyway.' },
      { tone: 'witty', text: 'Thief. Beautiful, beautiful thief.' },
      { tone: 'bold',  text: 'I\'m coming to get it back. In person.' }] },
    { id: 'hp_rain', text: 'It\'s pouring, the power just went out, and I\'ve got candles. Hypothetically… what happens?', choices: [
      { tone: 'sweet', text: 'Blanket, candles, you in my arms. Let it rain all night.' },
      { tone: 'witty', text: 'I trip over the cat, then we make out. In that order.' },
      { tone: 'bold',  text: 'We don\'t notice when the power comes back on.' }] },
    { id: 'hp_tease', text: 'Tell me something you\'ve never said out loud. Something that\'ll make me blush.', choices: [
      { tone: 'sweet', text: 'Sometimes I wake up hoping you\'re next to me.' },
      { tone: 'witty', text: 'I practiced our first kiss on my pillow. It was a great listener.' },
      { tone: 'bold',  text: 'I think about the way you breathe right before we kiss.' }] },
    { id: 'hp_weekend', text: 'Whole weekend. No plans, no phones, nobody else. Where do we even start?', choices: [
      { tone: 'sweet', text: 'Slow mornings. Your coffee, my blanket, nowhere to be.' },
      { tone: 'witty', text: 'Groceries first. Stamina requires snacks.' },
      { tone: 'bold',  text: 'We start at the front door and work our way in.' }] },
  ],

  reactions: {
    love: [
      'Okay. I need a cold glass of water and possibly a long walk. 🔥',
      'You can\'t just SAY that and expect me to function today.',
      'I\'m blushing. In public. Thanks for that. Come over later?',
      'That\'s it. Clear your schedule. I mean it. 😳',
    ],
    ok: [
      'Mm. I\'m going to be thinking about that all day.',
      'Bold of you. I like bold.',
      'Noted, filed, and underlined twice. 😏',
    ],
    meh: [
      'Ha, okay, you\'re cute. Let me show you how it\'s done sometime. 😏',
      'Close, but I think you can do better in person.',
      'You\'re lucky you\'re this charming. 😂',
    ],
  },

  // Replaces the fade-to-black on a great date. Only 'great' gets one.
  endings: {
    great: 'At your door, {name} doesn\'t say goodnight. {Cthey} just pulls you in by the collar and kisses you, slow at first, then not slow at all. Keys fumble. The door swings shut behind you both, and somewhere a jacket hits the floor. Hands find hair, the small of a back, the edge of a smile. "Is this okay?" {name} whispers, and you answer by pulling {cthem} closer. The lights stay off. The rest of the night belongs to the two of you. 🔥',
  },
};
