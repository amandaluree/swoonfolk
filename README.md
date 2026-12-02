# 💘 Meet Cute

A little choose-your-own-adventure romance simulator that looks and feels like a dating app.

1. **Make a profile**: name, gender (male / female / non-binary), pronouns (including custom), who you're interested in, hobbies, and the vibe you're after.
2. **Get matches**: people who fit your interests trickle in as phone-style notifications. Shared hobbies rank higher.
3. **Chat**: pick your replies. Every match has a personality (sweet, witty, or adventurous) and reacts differently to 💗 sweet, 😏 witty, and 🔥 bold answers.
4. **Go on a date**: choose the coffee shop, movies, park, arcade, dinner, or bookstore. Each date has three moments to get right, and everyone has a favorite spot.
5. **See how the night ends**: sparks 💞, a really nice night 😊, or friendly vibes 🤝. Then plan the next date.

6. **Earn ✨ sparkles** with game dates (Four in a Row or Checkers against a match, with trash talk), mini puzzles (Memory Match, Love Letters word scramble) and dates, then **send gifts**. Everyone has a favorite gift worth double.
7. **Decide what you are** on each match's profile: Strangers, Friends, Situationship, Queerplatonic partners, Dating, Friends with benefits, Gettin' busy, Partnered. Each unlocks with enough affection and dates, and each has a maximum heat.
8. **Pick your spice level**, from 🌱 0 to 🌶️×5. Chats use whichever is lower: your spice level or the relationship's maximum. 1 pepper means hand holding, hugs and kisses. Going above 1 requires confirming you're 18+. Every level stays non-graphic, with steamy innuendo that fades to black.
9. **Make your own avatar**: skin tone, hair, hair color, facial hair, glasses, outfit, eyes and smile.
10. **Fill out your profile for more matches.** You start with 3 potential matches, and each optional detail (about me, job, anthem, love language, dream first date) adds 1 more.
11. **Pace yourself.** Each person has ⚡6 energy per visit: chat answers cost 1, games 2, dates 3. When it runs out they sign off and are away for 8 minutes, so you move on to someone else. Gifts still work while they're away, and you can skip the wait for ✨15. Tune it in `TIME_GATE` in `data.js`.
12. **Up to 3 profiles**, each its own persona with its own matches. Each new profile is steered toward people your other profiles haven't met. Sparkles and settings are shared.

Queer-friendly by design: self-describe your gender, use any pronouns, and date anyone. Nobody is locked by gender, and you can date several people at once.

Light, dark, or auto (follows your device) appearance, set in your profile.

Progress is saved in the browser (localStorage). Reset from your profile screen.

Character art: [DiceBear](https://www.dicebear.com/) "Avataaars" style by Pablo Stanley, free for personal and commercial use. Each character's look is set in `LOOKS` in `data.js`.

## Files

| File | What's in it |
| --- | --- |
| `index.html` | The page shell |
| `style.css` | All the styling |
| `data.js` | **All the story content**: characters, chat lines, date scenes, endings. Edit this to add people or dates. |
| `app.js` | The game logic and screens |

No build step and no dependencies. Open `index.html` in a browser to play.

## Put it on GitHub Pages

1. Create a new repository at <https://github.com/new>, for example `meet-cute`.
2. Upload these four files (`index.html`, `style.css`, `data.js`, `app.js`) plus this README. The "uploading an existing file" link on the empty repo page works fine.
3. In the repo go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, and click **Save**.
4. After a minute it'll be live at `https://<your-username>.github.io/meet-cute/`.

Or from a terminal:

```powershell
git init
git add .
git commit -m "Meet Cute: first version"
git branch -M main
git remote add origin https://github.com/<your-username>/meet-cute.git
git push -u origin main
```

## Adding a new character

Add an entry to `CHARACTERS` in `data.js`:

```js
{ id: 'nova', name: 'Nova', age: 27, gender: 'female', pronouns: 'she/her', archetype: 'witty',
  hobbies: ['art', 'music', 'travel'], venue: 'bookstore', emoji: '🌟', colors: ['#f6d365', '#fda085'],
  job: 'Tattoo artist', bio: 'Will draw on you (with permission).',
  opener: 'Hi! Rate my opening line out of ten. This is it. This is the line.' },
```

- `gender`: `male`, `female`, or `nonbinary` (decides who sees them)
- `archetype`: `sweet`, `witty`, or `adventurous` (decides which replies they like)
- `venue`: `coffee`, `movies`, `park`, `arcade`, `dinner`, or `bookstore` (their favorite, worth bonus points)
