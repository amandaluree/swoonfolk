# 💞 Swoonfolk

A queer-friendly choose-your-own-adventure romance sim that looks and feels like a dating app.

**Play it:** <https://amandaluree.github.io/swoonfolk/>

## How it plays

1. **Make a profile**: name, gender (or describe your own), pronouns (including custom), who you're interested in, hobbies, the vibe you're after, and your own avatar.
2. **Get matches**: people who fit your interests trickle in as phone-style notifications. Shared hobbies rank higher, and every optional profile detail brings one more match.
3. **Chat**: pick your replies. Every match has a personality (sweet, witty, or adventurous) and reacts differently to 💗 sweet, 😏 witty, and 🔥 bold answers. They text you first sometimes, too, and notice if you leave them on read.
4. **Go on dates**: coffee shop, movies, park, arcade, dinner, or bookstore. Everyone has a favorite spot.
5. **Follow their story**: each of the 14 characters has a 4-chapter storyline that unlocks as you get closer, with a real ending. Every chapter leaves a keepsake in your **📒 memory scrapbook**.
6. **Decide what you are** on each match's profile: Strangers, Friends, Situationship, Queerplatonic partners, Dating, Friends with benefits, Ducking 🦆, Polycule, Partnered.
7. **Date more than one person.** Your partners know about each other. Unlock **Polycule 💞** and bring two of them on a 👥 group hangout.
8. **End things** if it's not working: let them down gently, be blunt about it, or ghost them (they'll notice).
9. **Earn ✨ sparkles** with game dates (Four in a Row, Checkers), mini puzzles, dates, story chapters and a **🔥 daily streak**, then spend them on gifts. Everyone has a favorite gift worth double.

## Spice, consent and boundaries

- **You pick the spice level**, from 🌱 0 to 🌶️×5. Chats use whichever is lower: your level or the relationship's maximum. 1 pepper is hand holding, hugs and kisses. Above 1 requires confirming you're 18+. Every level stays non-graphic and fades to black.
- **5 peppers needs the Heat Pack**, an 18+ add-on loaded from `heat-pack.js`: late-night conversations and steamier date endings (see below).
- **They ask first.** Before things get spicier with someone, they check in. Say no and they respect it, and won't ask again until after your next date.
- **Topics I'd rather skip**: pick topics (bodies, drinking, family, exes, work stress, health) in your profile. Matches won't bring them up, and story chapters about them are skipped.

## Add-on packs

Free on the web for now; planned as paid add-ons in the app stores. Unlock them from your profile.

- **🎡 Date Pack** (`date-pack.js`): 8 more dates: mini golf, amusement park, aquarium, cooking class, stargazing, roller rink, pottery class, escape room.
- **🐺 Monster Pack** (`monster-pack.js`): werewolf, merfolk, vampire, fae, ghost, gargoyle, siren and centaur. Each comes as a guy, a girl, or nonbinary (you pick per profile), with their own 4-chapter story.
- **🔥 Heat Pack** (`heat-pack.js`, 18+): unlocks 5 peppers.

## Pacing

Each person has ⚡6 energy per visit: chat answers cost 1, games and story chapters 2, dates and hangouts 3. When it runs out they sign off for 8 minutes, so you move on to someone else. Gifts still work while they're away, and you can skip the wait for ✨15. Tune it in `TIME_GATE` in `data.js`.

## Accessibility

Text size (small to extra large), a reduce-animations switch (and the device's reduced-motion setting is respected), screen-reader labels on game boards and controls, and a live message log. Light, dark, or auto appearance. All in your profile.

Up to 3 profiles, each its own persona with its own matches. Progress is saved in the browser (localStorage).

## Files

| File | What's in it |
| --- | --- |
| `index.html` | The page shell |
| `style.css` | All the styling |
| `data.js` | Characters, chat lines, dates, relationships, consent lines, hangouts, break-ups and other content |
| `stories.js` | The 4-chapter storyline for every character |
| `heat-pack.js` | The 18+ Heat Pack content (starts empty; see the notes inside) |
| `app.js` | The game logic and screens |

No build step and no dependencies. Serve the folder with any static server, or use GitHub Pages.

### About the Heat Pack

`heat-pack.js` holds the 5-pepper content: extra chat questions, reactions, and a longer, steamier end-of-date scene. It stays non-graphic and fades to black at the key moment, so it fits App Store and Google Play rules for a 17+ / Mature app, and it's planned as a paid add-on there. The rules for adding more are at the top of the file. Apple and Google reject explicit sexual content, so keep anything you add on the same side of that line. If the file isn't loaded, the game hides the 5th pepper automatically.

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
