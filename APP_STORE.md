# Getting Swoonfolk into the App Store and Google Play

The web game is wrapped as a native app with **Capacitor**. The `ios/` and `android/` folders hold the native projects. **Codemagic** builds them in the cloud, so you don't need a Mac.

```
npm run vendor   # (already done) bundles avatars + fonts so the app works offline
npm run icons    # regenerate icons + splash from resources/icon-source.webp (the S ticket)
npm run sync     # copy the game into www/ and into both native projects
```

After changing any game file, the next Codemagic build picks it up on its own (it runs `npm run sync`).

---

## 1. Accounts you need to create

Do these yourself. They need your legal name, payment and ID checks.

| | Cost | Notes |
|---|---|---|
| **Apple Developer Program**: developer.apple.com/programs | $99 / year | Approval takes 1 to 2 days. Enroll as an individual unless you have a company with a D-U-N-S number. |
| **Google Play Console**: play.google.com/console | $25 once | New personal accounts must run a **closed test with 12 testers for 14 days** before going to production. Start recruiting testers early. |
| **Codemagic**: codemagic.io | Free tier (500 build min/month) | Sign in with GitHub and add the `swoonfolk` repo. |
| **RevenueCat**: revenuecat.com | Free until $2.5k/month revenue | Handles the pack purchases on both stores. |

Both stores also need the **paid apps agreement, tax forms and a bank account** filled in before in-app purchases work. In App Store Connect that's Business → Agreements; in Play Console it's Settings → Payments profile.

## 2. Bundle ID

The app ID is **`com.swoonfolk.app`**, set in `capacitor.config.json`, the iOS project and `android/app/build.gradle`. If you want a different one, change it **before** the first upload. It can never change after that.

## 3. Apple setup (App Store Connect)

1. **Certificates, IDs & Profiles → Identifiers → +**: register App ID `com.swoonfolk.app` and enable **In-App Purchase**.
2. **App Store Connect → Apps → +**: new iOS app named "Swoonfolk", bundle ID `com.swoonfolk.app`, SKU `swoonfolk`.
   - Copy its **Apple ID** (a number, under App Information) into `APP_STORE_APPLE_ID` in `codemagic.yaml`.
3. **Users and Access → Integrations → App Store Connect API → +**: create a key with the **App Manager** role and download the `.p8` file.
   - In Codemagic, go to Team settings → Integrations → Developer Portal.
   - Add the key and name it **`Codemagic`**, the name `codemagic.yaml` expects.
4. Codemagic → Code signing identities → iOS: **generate** a distribution certificate and an App Store profile for `com.swoonfolk.app`. Codemagic can do both with the API key.
5. **In-app purchases** (your app → Monetization → In-App Purchases), five **Non-Consumable** products:
   - `swoonfolk.datepack`: "Date Pack", for example $2.99
   - `swoonfolk.monsterpack`: "Monster Pack", for example $3.99
   - `swoonfolk.darkpack`: "Dark Romance Pack", for example $3.99
   - `swoonfolk.gamespack`: "Games Pack", for example $1.99
   - `swoonfolk.courtpack`: "Fantasy Court Pack", for example $3.99
   - Each needs a display name, a description, a review screenshot of the pack card, and a price.
6. Four **Consumable** products for the sparkle shop (Earn sparkles screen):
   - `swoonfolk.starter`: "Starter Bundle", $0.99 (300 sparkles + a Wish in a Jar gift; the game only offers it once)
   - `swoonfolk.sparkles120`: "Handful of Sparkles", $0.99
   - `swoonfolk.sparkles400`: "Jar of Sparkles", $2.99
   - `swoonfolk.sparkles900`: "Sparkle Shower", $4.99
   - Consumables can't be restored, so the shop says so under the list. The review screenshot is the Sparkle shop section.

## 4. Google setup (Play Console)

1. **Create app**: "Swoonfolk", game, free (with in-app purchases).
2. **Upload key**: create one, either in Codemagic (Code signing → Android → generate) or with `keytool`.
   - Name it **`swoonfolk_upload_key`** in Codemagic.
   - **Back up the keystore and passwords somewhere safe.**
3. **Service account** for uploads, which Codemagic's docs walk through ("Google Play publishing"):
   - Create it in Google Cloud and grant it access in Play Console → Users & permissions.
   - Put its JSON into a Codemagic environment variable group named **`google_play`** as `GCLOUD_SERVICE_ACCOUNT_CREDENTIALS`, and mark it secure.
4. **The very first `.aab` must be uploaded by hand.** Run the `android-release` workflow, download the `.aab` from the build's artifacts, and upload it to Testing → Internal testing. Codemagic can upload every build after that.
5. **In-app products** (Monetize → Products → In-app products): `swoonfolk.datepack`, `swoonfolk.monsterpack`, `swoonfolk.darkpack`, `swoonfolk.gamespack`, `swoonfolk.courtpack`, plus the sparkle products `swoonfolk.starter`, `swoonfolk.sparkles120`, `swoonfolk.sparkles400` and `swoonfolk.sparkles900`, using the same names and prices as Apple. You can only create these after the first upload. (Play has no consumable flag; RevenueCat consumes the sparkle purchases so they can be bought again.)

## 5. RevenueCat

1. Create a project named "Swoonfolk". Add an **App Store** app with the bundle ID, plus the App Store Connect in-app purchase key that RevenueCat asks for. Add a **Play Store** app with the package name and service-account JSON.
2. **Products**: import all nine products above from both stores.
3. **Entitlements** (packs only; the sparkle products get no entitlement):
   - `date_pack`: attach both `swoonfolk.datepack` products.
   - `monster_pack`: attach both `swoonfolk.monsterpack` products.
   - `dark_pack`: attach both `swoonfolk.darkpack` products.
   - `games_pack`: attach both `swoonfolk.gamespack` products.
   - `court_pack`: attach both `swoonfolk.courtpack` products.
4. **API keys**: copy the *public* Apple key (`appl_…`) and the *public* Google key (`goog_…`) into `RC_KEYS` at the top of `native.js`.
   - These public keys are meant to ship inside apps, so committing them is fine. Never paste a *secret* key (`sk_…`) anywhere in the app.

Until the keys are in, the app runs normally: packs can only be unlocked with sparkles and the sparkle shop is hidden. Afterwards each pack also gets a Buy button with its store price.

## 6. Build

Codemagic → Swoonfolk → **Start new build**:
- `ios-release` builds, signs and sends the app to **TestFlight** for internal testing (no Apple review). In App Store Connect → TestFlight → Internal Testing, add yourself to a group once; then install the TestFlight app on your iPhone. For outside testers, fill in TestFlight → Test Information (feedback email, contact name, phone, email) and set `submit_to_testflight: true` in `codemagic.yaml`.
- `android-release` builds a signed `.aab` and drafts it to the **Internal testing** track.

To test purchases without paying:
- iPhone: use a Sandbox account (App Store Connect → Users and Access → Sandbox).
- Android: add license testers (Play Console → Settings → License testing).

---

## 7. Store listing (copy and paste)

**Name:** Swoonfolk
**Subtitle (iOS, 30 chars max):** Queer dating sim & love story
**Short description (Google, 80 max):** A queer-friendly romance story game. Match, flirt, date, and fall for someone.
**Category:** Games → Simulation (secondary: Games → Role Playing / Adventure)
**Keywords (iOS, 100 chars max):** `romance,dating sim,lgbtq,queer,otome,visual novel,story,choices,love,interactive,monster`

**Description:** paste from [store-description.txt](store-description.txt). It has no emoji, because App Store Connect rejects some of them ("invalid characters"). The version below is the same text with emoji, fine for Google Play.

> Swipe, flirt, and fall in love, on your terms.
>
> Swoonfolk is a queer-friendly choose-your-own-adventure romance game styled like a dating app. Build your profile with your name, your pronouns and who you're into. Then match with a cast of charming characters, each with their own personality, hobbies and four-chapter love story.
>
> 💬 THEY TEXT YOU FIRST: your matches message you, remember your dates and miss you when you're gone.
> 🎳 GO ON DATES: coffee, the movies, an arcade, a bookshop and more. Your choices shape how the night goes.
> 💞 YOUR KIND OF RELATIONSHIP: casual, exclusive, friends with benefits, or a polycule with group hangouts.
> 🌶️ YOU SET THE SPICE: from wholesome to bold. Every match checks in before things heat up, and you can turn off any topic you'd rather skip.
> 📖 A SCRAPBOOK OF FIRSTS: keep the moments that mattered.
> 💔 BREAK-UPS TOO: gently, bluntly, or by ghosting (they'll notice).
> 🔥 Daily streaks, three profiles, dark mode and adjustable text size.
>
> ADD-ON PACKS
> Unlock them with sparkles you earn by playing.
> 🎡 Date Pack: 8 new dates, from mini golf to an observatory to an escape room.
> 🐺 Monster Pack: date werewolves, vampires, merfolk, sirens, centaurs and more. Pick each one as a guy, a girl or nonbinary.
> 🌹 Dark Romance Pack: a mafia boss, an MC member, an outlaw, a shadow prince and more. Loyal, protective, and trouble in the best way.
> 🕹️ Games Pack: Rock Paper Scissors, a "How well do you know me?" quiz and Sea Battle with your matches, plus two sparkle puzzles.
> 👑 Fantasy Court Pack: a runaway royal, a knight, a court mage, a dragon rider, an elven ambassador and more, all stepping through a magic mirror to find love.
>
> ✨ Bonus chapters and special dates (a masquerade, a sunrise balloon ride, a snowed-in cabin…) unlock with sparkles you earn by playing.
>
> Everyone in Swoonfolk is fictional. No real people, no accounts, no ads, no tracking. Your save stays on your phone.
>
> Made with love by Corvid Hill Press, a small independent studio.

**Studio name: Corvid Hill Press.** Use it everywhere a store lets you pick:
- **App Store Connect → your app → the version page → Copyright:** `2026 Corvid Hill Press` (shown on the App Store page; Apple adds the ©).
- **App Store Connect → TestFlight → Test Information:** you can put Corvid Hill Press in the description.
- **Google Play Console → Settings → Developer account → Developer name:** `Corvid Hill Press` (personal accounts can pick this freely; check what contact details Google shows publicly before you save).
- The App Store's "Developer" line under the app name can't be changed on an individual account. It shows your legal name until the account is an Organization (needs an LLC; see Before launch).

**Privacy policy URL:** https://amandaluree.github.io/swoonfolk/privacy.html
**Support URL:** https://github.com/amandaluree/swoonfolk/issues (or a support email if you prefer)

**Screenshots needed:**
- iPhone 6.9" (1320 × 2868), 3 to 10 of them. The app is iPhone-only, so no iPad shots are needed.
- Android phone, 2 to 8. Google also needs a 1024 × 500 feature graphic.
- Good picks: the match screen, a chat, the date picker, a date ending, the scrapbook and the spice picker.
- Easy way to capture them: open the web version in Chrome, press F12, turn on device mode (Ctrl+Shift+M), pick a 430 × 932 size at DPR 3 and take screenshots from the ⋮ menu. Or take them in TestFlight on a real iPhone.

## 8. Age rating answers

Answer honestly for what's in the build. Expect **Apple 18+** and **Google / IARC Mature 17+**.

- **Romantic or sexual content / suggestive themes: frequent / intense.** Spice levels 3 and 4 include steamy talk and kink topics like handcuffs and rope. Scenes fade to black with no nudity or explicit sex.
- **Sexual content or nudity (graphic): none.**
- **Profanity or crude humour: mild / infrequent.** The "rude" break-up, the Ducking 🦆 joke.
- **Alcohol, tobacco or drug use or references: infrequent / mild**, if any date mentions drinks.
- **Violence: infrequent / mild, implied only.** The Dark Romance Pack has crime and danger themes (a mafia family, a retired assassin, an outlaw), always offscreen and non-graphic. It's 16+ in the game and can be skipped with the 🔪 Danger & crime topic.
- **Horror, gambling, contests: none.** The monsters are romantic, not scary.
- **User-generated content / chat with real people: no.** All characters are fictional and scripted.
- **Google Play target audience: 18 and over only.**

## 9. Privacy answers

**Apple App Privacy:**
- "Data used to track you": none.
- Data collected: **Purchases → Purchase History**, used for **App Functionality**, **not linked** to identity, **not used for tracking**. This comes from RevenueCat.
- Everything else: not collected.

**Google Data safety:**
- Collects: **Purchase history**, for app functionality, not shared, encrypted in transit. This comes from RevenueCat.
- Deletion: users can't ask for this to be deleted. It's anonymous, and the game's own data is local.
- No account creation.

## 10. App Review notes (paste into "Notes for reviewer")

### Version 1.0 (no purchases: everything unlocks with sparkles)

Use this while `RC_KEYS` in `native.js` is empty. Don't attach any in-app purchases to the version. App Privacy: **Data not collected**. Google Data safety: **no data collected or shared**.

> Swoonfolk is a single-player interactive romance story game. It is not a real dating service. Every profile is a fictional, scripted character, and there is no contact with real people. There are no accounts and no sign-in.
>
> To play, tap through the short profile setup. Matches appear within a few seconds. Content intensity is set by the player under Me → Spice level, and steamier levels require confirming you're 18+. Intimate scenes fade to black.
>
> This version has no in-app purchases. Add-on packs (tap "See more dating packs" on the home screen) unlock with sparkles, an in-game currency earned by playing: dates, mini games, story chapters and a daily streak. The Dark Romance Pack also asks for the player's age (16+).
>
> Local notifications are optional. They tell the player when a character is back from a break.

### Later versions, once purchases are set up

> Swoonfolk is a single-player interactive romance story game. It is not a real dating service. Every profile is a fictional, scripted character, and there is no contact with real people. There are no accounts and no sign-in.
>
> To play, tap through the short profile setup. Matches appear within a few seconds. Content intensity is set by the player under Me → Spice level, and steamier levels require confirming you're 18+. Intimate scenes fade to black.
>
> In-app purchases:
> - Date Pack, Games Pack, Monster Pack, Dark Romance Pack and Fantasy Court Pack (non-consumable): tap "See more dating packs" on the home screen, or Me → "Dating packs". Each pack can also be unlocked with in-game sparkles earned by playing, so a purchase is never required. "Restore purchases" is at the bottom of that page. The Dark Romance Pack also asks for the player's age (16+).
> - The Games Pack card also appears at the bottom of "🎲 Challenge … to a game" in any chat.
> - Sparkles (consumable, in-game currency only): tap the ✨ counter at the top → "Sparkle shop" at the bottom of the Earn screen. The Starter Bundle is offered once. Sparkles buy gifts, hints, bonus chapters and special dates; everything can also be earned for free by playing.
>
> Local notifications are optional. They tell the player when a character is back from a break.

## Before launch

- [x] **Turn off the test sparkles:** set `TEST_SPARKLES = 0` near the bottom of `app.js`. While it's on, every device is topped up to ✨5000 once so testers can open everything. Testers keep what they already have, but new players will start with ✨25 again.

## Later, if you form an LLC (not needed to launch)

- [ ] Change "Corvid Hill Press" to the LLC's exact legal name (e.g. "Corvid Hill Press LLC") in `privacy.html`, the in-app footer in `app.js`, and the store Copyright fields.
- [ ] Get a free D-U-N-S number (developer.apple.com/enroll/duns-lookup), then ask Apple Developer Support (Membership and Account) to convert the account to an Organization, so the App Store "Developer" line shows the studio instead of your legal name. Ask whether apps already published switch to the new name.

## Known caveats

- `@revenuecat/purchases-capacitor` 15 says it's built for Capacitor 8, and the app uses Capacitor 9. It synced fine, and the first Codemagic build will confirm it compiles. If it doesn't, check for a newer RevenueCat release.
- The Heat Pack draft is not in the app and nothing in the app mentions it. Explicit content isn't allowed on either store.
