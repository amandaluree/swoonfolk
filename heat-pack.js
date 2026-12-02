/* Swoonfolk Heat Pack: 18+ add-on content for 🌶️×5.
   ------------------------------------------------------------------
   Only used when the player has confirmed they're 18+, unlocked the Heat
   Pack, set spice to 5, and the relationship allows 5 peppers (Ducking
   or Partnered). Anything left empty falls back to the regular, fade-to-black
   content, so the game works fine while this file is empty.

   NOTE: Apple's App Store and Google Play don't allow explicit sexual
   content. Ship this file on the web version only, and leave it out of the
   app-store builds (the game hides the Heat Pack when HEAT_PACK is missing).

   Placeholders work the same as everywhere else:
     {pname} player's name, {they} {them} {their} {theyre} player's pronouns,
     {name} the character, {cthey} {cthem} {ctheir} {ctheyre} their pronouns.
     Capitalize the first letter ({Cthey}) to capitalize the word.
*/
const HEAT_PACK = {
  // Extra chat questions for the top tier. Same shape as TALK in data.js:
  // { id: 'unique_id', text: 'What they ask', choices: [
  //     { tone: 'sweet', text: 'Your sweet answer' },
  //     { tone: 'witty', text: 'Your funny answer' },
  //     { tone: 'bold',  text: 'Your forward answer' }] },
  talk: [
  ],

  // Their reply after you answer a Heat Pack question, by how much they liked it.
  reactions: {
    love: [],
    ok: [],
    meh: [],
  },

  // End-of-date scenes that replace the fade-to-black. Keys match ENDINGS
  // in data.js; usually only 'great' needs one.
  endings: {
    // great: 'Your scene here.',
  },
};
