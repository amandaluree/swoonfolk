# 💞 Swoonfolk

A queer-friendly choose-your-own-adventure romance sim that looks and feels like a dating app. Made by **Corvid Hill Press**.

**Play it:** <https://amandaluree.github.io/swoonfolk/>

## How it plays

1. **Make a profile**: name, gender (or describe your own), pronouns (including custom), who you're interested in, hobbies (change them any time under **Things I'm into** in your profile), the vibe you're after, and your own avatar.
   The first time you reach the home screen, a short **📘 How to play** walkthrough explains the basics (`TUTORIAL` in `app.js`; replay it from your profile).
2. **Get matches**: people who fit your interests trickle in as phone-style notifications. The 18–99 age slider in your profile sets how old everyone is: characters keep their age if it's in your range, otherwise they're shifted into it (same order, older stays older). Shared hobbies rank higher, and every optional profile detail brings one more match. To keep it calm, at most **10 undecided** matches show at once. Tap **💖 Keep** or **🙅 Pass** at the top of a chat to make room (a date, a relationship or a ⭐ favorite also counts as keeping them). Tap **☆** in a chat to make someone a favorite; favorites sit in the carousel at the top of the home screen. **🔮 Meet 5 more people now** (✨50) skips the wait and the limit.
3. **Chat**: pick your replies (tap their picture or name at the top to see their profile). Every match has a personality (sweet, witty, or adventurous) and reacts differently to 💗 sweet, 😏 witty, and 🔥 bold answers. About 4 in 10 questions have a different favorite than their personality (`toneTaste` in `app.js`, fixed per character and question), so no one only likes one style. Each character always opens with the same one of several hobby questions (`CHAT.hobbyShared` / `hobbyOther` in `data.js`). Pack characters wear their add-on piece and have a frame in their pack's color. They text you first sometimes, too, and notice if you leave them on read. When they ask about your favorite book, game, movie, song or show, you can type your own answer. They react to it ("never heard of it, tell me more!") and bring it up again later. You can ask them things too (❓ Ask … something). After you send a gift it's your turn to ask, and then they pick up where you left off. You can always ✏️ type your own reply instead of picking one; they'll answer, a little vaguely. Every character has their own first replies, first question and reaction lines (`cast-chat-a.js`, `cast-chat-b.js` for the main cast; inline `chat` blocks in the pack files). Not feeling it? **🙅 I'm not interested** (with an "Are you sure?") removes a new match and brings someone else in (for a pack character, that type stops showing up).
4. **Go on dates**: coffee shop, movies, park, arcade, dinner, or bookstore. Everyone has a favorite spot.
5. **Follow their story**: each of the 14 characters has a 4-chapter storyline that unlocks as you get closer, with a real ending. Every chapter leaves a keepsake in your **📒 memory scrapbook**. Your first finished story (once per device) also gives a one-time gift of 200 sparkles toward a dating pack.
   **🎁 Welcome guest** (once per device): pick one person from a locked dating pack to meet for free (each pack's headline character, in the gender you choose) or a 🎲 mystery guest from any pack. **🔥 Streak guests** (once per device, on top of the sparkles): a mystery Monster Pack guest on day 2, Dark Romance on day 5, Fantasy Court on day 7 (`STREAK_GUESTS` in `app.js`). Guests count as kept, so they don't use one of your 10 spots, and their pack card reminds you who else is waiting. Finish a story and 🌟 **bonus chapters** open up for ✨40 each (two per main character, one per pack character).
   **✨ Special dates**: after a first date, book one of six bigger nights (masquerade, sunrise balloon ride, lantern festival, after-hours museum, snowed-in cabin, night market) for ✨30–60. Each has four scenes and leaves its own keepsake.
6. **Decide what you are** on each match's profile: Strangers, Friends, Situationship, Queerplatonic partners, Dating, Friends with benefits, Ducking 🦆, Polycule, Partnered.
7. **Date more than one person.** Your partners know about each other. Unlock **Polycule 💞** and bring two of them on a 👥 group hangout.
8. **End things** if it's not working: let them down gently, be blunt about it, or ghost them (they'll notice).
9. **Earn ✨ sparkles** with game dates (Four in a Row, Checkers), mini puzzles, dates, story chapters and a **🔥 daily streak**, then spend them on gifts. Earn-page games pay out a few times an hour per device (`EARN_LIMITS` in `app.js`: Memory Match and each solo puzzle once, Love Letters 5 words, game dates 3); you can keep playing, extra rounds just don't pay. Your balance shows in every chat, and the home screen shows how close you are to the next pack. Everyone has a favorite gift worth double. Sparkles also buy a 💡 **Read the room** hint (✨5, shows which reply they'd love) and ↩️ **Take that back** (✨10, un-sends a reply that fell flat). In the phone apps there's a sparkle shop: a one-time 99¢ starter bundle (300 sparkles + a 💫 Wish in a Jar gift) and three sparkle packs.

## Spice, consent and boundaries

- **You pick the spice ceiling:**

  | Level | Age | What it covers |
  | --- | --- | --- |
  | 🌱 0 Wholesome | everyone | Friendship, compliments, hand holding |
  | 🌶️ 1 Sweet | everyone | Kissing, cuddling, butterflies |
  | 🌶️🌶️ 2 Flirty | 16+ | Teasing, innuendo, lingering kisses |
  | 🌶️🌶️🌶️ 3 Steamy | 18+ | Making out, wandering hands |
  | 🌶️🌶️🌶️🌶️ 4 Bold | 18+ | Playful kink talk: handcuffs, blindfolds, safe words |

  Your age is asked once, the first time you pick a level that needs it. Everything stays non-graphic and fades to black.
- **Your answers drive the heat.** Each match starts low. Bold answers turn it up one level at a time, sweet answers cool it, and the relationship type sets its own cap. The chat header shows how far you've gone (bright peppers) and how far you could go (faded). Date endings match the heat you've reached.
- **They ask first.** Before things get spicier with someone, they check in. Say no and they respect it, and won't ask again until after your next date.
- **Things I'm not into**: pick topics (bodies, drinking, family, exes, work stress, health, kink) in your profile. Matches won't bring them up, and story chapters about them are skipped.

## Add-on packs

Unlock them with sparkles earned by playing (`PACK_COST` in `app.js`: Games Pack 500, Date Pack 750, character packs 1000; a second tap confirms). Once the store is live, the phone apps also sell them as one-time in-app purchases (with Restore purchases). They all live on the **🛍️ Dating packs** page: tap "See more dating packs" on the home screen, or "Dating packs" in your profile. Unlocked character packs fold into a compact card; tap it to open the panel where you pick who you meet.

- **🎡 Date Pack** (`date-pack.js`): 8 more dates: mini golf, amusement park, aquarium, cooking class, stargazing, roller rink, pottery class, escape room.
- **🐺 Monster Pack** (`monster-pack.js`): werewolf, merfolk, vampire, fae, ghost, gargoyle, siren and centaur. Each comes as a guy, a girl, or nonbinary (you pick per profile), with their own 4-chapter story.
- **🌹 Dark Romance Pack** (`dark-pack.js`, 16+): mafia boss, MC member, outlaw, bodyguard, retired assassin, shadow prince, sworn rival and masked vigilante. Same guy / girl / nonbinary pick. Danger stays offscreen, and chapters tagged 🔪 Danger & crime are skipped if you turn that topic off.
- **👑 Fantasy Court Pack** (`court-pack-a.js`, `court-pack-b.js`): runaway royal, royal knight, court mage, dragon rider, elven ambassador, court bard, royal spymaster and hedge witch from the Court of Aurelle, who found the app through a magic mirror. Guy / girl / nonbinary pick, a 4-chapter story each, plus a bonus chapter (inline as `bonus`).
- **🕹️ Games Pack** (`games-pack.js`, `games-pack.css`): three more game dates (Rock Paper Scissors, How Well Do You Know Me?, Sea Battle) and two solo sparkle puzzles on the Earn screen (Sweet Swap, Heart Drop).

## Pacing

Each person has ⚡6 energy per visit: chat answers cost 1, games and story chapters 2, dates and hangouts 3. When it runs out they sign off for 8 minutes, so you move on to someone else. Gifts still work while they're away, and you can skip the wait for ✨15. Tune it in `TIME_GATE` in `data.js`.

## Accessibility

All text meets WCAG 2.1 AA contrast (4.5:1, or 3:1 for large text) in light and dark mode. Use the `--accent-a/b` colors behind white text and `--pink-ink` for pink text. Text size (small to extra large), a reduce-animations switch (and the device's reduced-motion setting is respected), screen-reader labels on game boards and controls, and a live message log. Light, dark, or auto appearance. All in your profile.

Up to 3 profiles, each its own persona with its own matches. Progress is saved in the browser (localStorage).

## Files

| File | What's in it |
| --- | --- |
| `index.html` | The page shell |
| `style.css` | All the styling |
| `data.js` | Characters, chat lines, dates, relationships, consent lines, hangouts, break-ups and other content |
| `stories.js` | The 4-chapter storyline for every character |
| `monster-pack.js`, `date-pack.js`, `dark-pack.js`, `court-pack-a.js` + `court-pack-b.js`, `games-pack.js` + `games-pack.css` | The add-on packs |
| `addons.js` | Avatar add-on pieces drawn onto the cartoon faces, one per pack character type (`TYPE_ADDONS`): wolf ears, fangs, crowns, hats, masks, armour and so on. Ready to reuse as player add-ons later |
| `special-dates.js` | The six sparkle-booked special dates |
| `bonus-a.js`, `bonus-b.js`, `bonus-packs.js` | Bonus chapters (main cast, and pack characters by type) |
| `heat-pack.js` | Shelved draft of an 18+ level-5 pack (not loaded, not shown anywhere in the game) |
| `app.js` | The game logic and screens |
| `native.js` | Phone-app features (notifications, haptics, purchases); does nothing on the web |
| `banners/` | Date and hangout banner art (1200 × 600 WebP, named after the venue id; list them in `BANNERS` in `app.js`). Prompts for new ones are in `marketing/banner-prompts.md` |
| `vendor/`, `fonts/` | Bundled avatar generator and Nunito font, so it works offline |
| `privacy.html` | Privacy policy (linked from the stores) |

The website needs no build step: serve the folder with any static server, or use GitHub Pages.

## Phone apps

`ios/` and `android/` are Capacitor projects built in the cloud by Codemagic (`codemagic.yaml`). `npm run sync` copies the game into them. The full store checklist is in [APP_STORE.md](APP_STORE.md): accounts, signing, in-app purchases, listing text, age rating and privacy answers.

### About the Heat Pack

`heat-pack.js` is a shelved draft of a level-5 pack. It isn't loaded and nothing in the game mentions it. Level 5 stays hidden from the spice picker unless it's loaded and unlocked. When it ships, add its `<script>` tag back. Keep it non-graphic with a fade to black, since Apple and Google reject explicit sexual content. Rules are at the top of the file.

## Adding a character

Add an entry to `CHARACTERS` in `data.js`, a look to `LOOKS`, a favorite gift to `FAV_GIFTS`, and 4 chapters to `STORIES` in `stories.js`:

```js
{ id: 'nova', name: 'Nova', age: 27, gender: 'female', pronouns: 'she/her', archetype: 'witty',
  hobbies: ['art', 'music', 'travel'], venue: 'bookstore', emoji: '🌟', colors: ['#f6d365', '#fda085'],
  job: 'Tattoo artist', bio: 'Will draw on you (with permission).',
  opener: 'Hi! Rate my opening line out of ten. This is it. This is the line.' },
```

- `gender`: `male`, `female`, or `nonbinary` (decides who sees them)
- `archetype`: `sweet`, `witty`, or `adventurous` (decides which replies they like)
- `venue`: `coffee`, `movies`, `park`, `arcade`, `dinner`, or `bookstore` (their favorite)

Character art: [DiceBear](https://www.dicebear.com/) "Avataaars" style by Pablo Stanley, free for personal and commercial use.
