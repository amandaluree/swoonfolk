/* Swoonfolk Date Pack: more interesting dates. Add-on content.
   ------------------------------------------------------------------
   Eight extra date venues, same shape as VENUES in data.js:
   name, emoji, blurb, colors, and three beats with three choices each
   (tones in order: sweet, witty, bold).

   Placeholders: {pname} player's name, {name} the match, {cthey} {cthem}
   {ctheir} {ctheyre} the match's pronouns. Capitalize the first letter to
   capitalize. Never put a verb right after {cthey}: use {name} instead.
*/
const DATE_PACK = {
  venues: {
    minigolf: {
      name: 'Putt-Putt Paradise', emoji: '⛳', blurb: 'Windmills, neon putters, questionable physics', colors: ['#a1ffce', '#11998e'],
      beats: [
        { text: 'A bucket of putters and a rainbow of golf balls. {name} is holding up two balls like it\'s a very serious decision.',
          line: 'Pink or glitter green? Choose carefully. This defines you.',
          choices: [
            { tone: 'sweet', text: 'You pick mine. I trust you.', result: '{name} hands you the pink one with great ceremony. "It suits you."' },
            { tone: 'witty', text: 'Glitter green. I need the ball to have more confidence than me.', result: '{name} laughs so hard the attendant asks if everything is okay.' },
            { tone: 'bold',  text: 'Whoever loses picks the next date. Now choose.', result: '{name} grabs the glitter one instantly. "Oh, it\'s on."' },
          ] },
        { text: 'Hole seven: the windmill. The blades swing past the tiny doorway with terrible timing. {name} has missed it four times.',
          line: 'This windmill has a personal problem with me.',
          choices: [
            { tone: 'sweet', text: 'Here, let me help you line it up.', result: 'You stand behind {name} and guide the putter. The ball rolls straight through. Neither of you moves away right away.' },
            { tone: 'witty', text: 'Maybe try apologizing to it first?', result: '{name} bows to the windmill and whispers "sorry." The next putt goes straight in. You are both shaken.' },
            { tone: 'bold',  text: 'Watch. One shot. Through the blades.', result: 'You time it perfectly. Hole in one. {name} lifts your arm in the air like a champion.' },
          ] },
        { text: 'The last hole is a giant clown mouth that swallows your ball forever. The scorecard is mostly crossed out and doodles.',
          line: 'Okay, last shot. Who even won? I stopped counting at the volcano.',
          choices: [
            { tone: 'sweet', text: 'Honestly? Feels like I did. I got to spend the night with you.', result: '{name} goes pink and pretends to be very interested in the clown.' },
            { tone: 'witty', text: 'The windmill won. We were just guests in its world.', result: '{name} folds the scorecard into a tiny paper windmill and gives it to you.' },
            { tone: 'bold',  text: 'Get it in, and I\'ll buy you ice cream. Miss, and you owe me a second date.', result: '{name} looks at you, then deliberately putts the ball into a bush. "Oops."' },
          ] },
      ],
    },
    amusement: {
      name: 'Starfall Fairgrounds', emoji: '🎡', blurb: 'Rollercoasters, cotton candy, a giant Ferris wheel', colors: ['#f857a6', '#ff5858'],
      beats: [
        { text: 'The rollercoaster clicks slowly up the first hill. Very slowly. {name} is gripping the safety bar with both hands.',
          line: 'Why did I say yes to the front row? Why did you LET me?',
          choices: [
            { tone: 'sweet', text: 'Hold my hand. We\'ll scream together.', result: '{name} grabs your hand right before the drop. You both scream the entire way down, fingers locked.' },
            { tone: 'witty', text: 'Too late now. Smile for the ride photo!', result: 'The photo shows you doing a perfect pose and {name} mid-shriek. {name} buys two copies anyway.' },
            { tone: 'bold',  text: 'Hands up. Trust me. It\'s better this way.', result: '{name} throws both arms up at the last second and laughs the whole way down. "AGAIN. Right now."' },
          ] },
        { text: 'At the ring toss, a huge plush unicorn hangs over the booth. {name} has gone very quiet looking at it.',
          line: 'I don\'t want it. I am a grown adult. I definitely don\'t want it.',
          choices: [
            { tone: 'sweet', text: 'I\'m winning it for you. No arguments.', result: 'It takes six tries and all your coins, but the unicorn is yours. Well, {name}\'s. {name} hugs it for the rest of the night.' },
            { tone: 'witty', text: 'Of course not. I\'ll win it for myself. Totally unrelated.', result: 'You win a tiny keychain unicorn instead. {name} clips it to {ctheir} bag immediately.' },
            { tone: 'bold',  text: 'Let\'s both throw. Winner carries the unicorn.', result: '{name} lands a ring on the first throw and wins. You carry the unicorn anyway.' },
          ] },
        { text: 'The Ferris wheel stops with your car right at the very top. The whole fair glitters below you.',
          line: 'Okay, this is... really pretty. You can see everything from up here.',
          choices: [
            { tone: 'sweet', text: 'I\'m not really looking at the view.', result: '{name} turns to look at you, and slowly smiles. The car rocks gently as {name} scoots a little closer.' },
            { tone: 'witty', text: 'If we get stuck up here, I\'m eating the cotton candy first.', result: '{name} tears off a big piece and feeds it to you. "Survival rations."' },
            { tone: 'bold',  text: 'Top of the Ferris wheel. Seems like a good place for a kiss.', result: '{name} leans in. The kiss is quick and sweet, and the wheel starts moving again as if on cue.' },
          ] },
      ],
    },
    aquarium: {
      name: 'Deep Blue Aquarium', emoji: '🐠', blurb: 'Glowing tanks, jellyfish, one judgy octopus', colors: ['#2193b0', '#6dd5ed'],
      beats: [
        { text: 'An enormous octopus floats right up to the glass and stares at you both. Unblinking. {name} leans in to read the sign.',
          line: 'Her name is Doris and apparently she can open jars. She\'s judging us.',
          choices: [
            { tone: 'sweet', text: 'Hi Doris. We\'ll be good, I promise.', result: 'Doris presses one tentacle to the glass right where your hand is. {name} gasps. "She likes you!"' },
            { tone: 'witty', text: 'Doris has seen a thousand first dates. Rate us, Doris.', result: 'Doris turns bright red and swims away. "Is that good?" {name} whispers. Nobody knows.' },
            { tone: 'bold',  text: 'Selfie with Doris. Right now.', result: 'Doris photobombs perfectly, eight arms everywhere. {name} makes it {ctheir} lock screen.' },
          ] },
        { text: 'At the touch pool, a small stingray glides past. {name} has {ctheir} sleeve rolled up but hasn\'t touched anything yet.',
          line: 'The sign says they feel like wet velvet. I don\'t know if I\'m brave enough.',
          choices: [
            { tone: 'sweet', text: 'We\'ll do it together. Two fingers, very gently.', result: 'The stingray glides under both your hands at once. {name} squeals so quietly it\'s barely a sound.' },
            { tone: 'witty', text: 'It\'s fine. It\'s basically a pancake with feelings.', result: '{name} touches it, laughing, and agrees it is exactly a pancake with feelings.' },
            { tone: 'bold',  text: 'Watch me. Then it\'s your turn, no excuses.', result: 'You go first, and {name} follows right after. "Wet velvet," {name} confirms, eyes huge.' },
          ] },
        { text: 'The jellyfish tunnel. Blue and violet light drifts all around you, and the room goes hushed. {name} stops in the middle.',
          line: 'It feels like we\'re floating. Like nobody else exists right now.',
          choices: [
            { tone: 'sweet', text: 'I\'d be happy if nobody else did. Just for a minute.', result: '{name} takes your hand, and you stand there in the soft glow until the next group comes through.' },
            { tone: 'witty', text: 'The jellyfish don\'t even have brains and they\'re still this romantic. No pressure.', result: '{name} snorts, then bumps your shoulder. "You\'re doing fine for someone with a brain."' },
            { tone: 'bold',  text: 'Then nobody will notice if I kiss you.', result: 'The jellyfish drift on, very politely not watching. {name} is smiling when you pull apart.' },
          ] },
      ],
    },
    cooking: {
      name: 'The Saucy Spoon', emoji: '🍳', blurb: 'Matching aprons, flour everywhere, dinner you made', colors: ['#f6d365', '#fd7043'],
      beats: [
        { text: 'The chef pairs everyone up and hands out aprons. Yours says "Kiss the Cook." {name}\'s says "Sous Chef." {name} notices immediately.',
          line: 'Wait, why do YOU get the good apron? I want a trade.',
          choices: [
            { tone: 'sweet', text: 'Let\'s trade. You deserve the good one.', result: '{name} ties it on and does a little twirl. The chef gives you both a thumbs-up.' },
            { tone: 'witty', text: 'It\'s not a suggestion. It\'s a job description.', result: '{name} chokes on a laugh and drops a whole onion. It rolls under the next station.' },
            { tone: 'bold',  text: 'Earn it. Best dumplings wins the apron.', result: '{name} rolls up {ctheir} sleeves. "I hope you like losing."' },
          ] },
        { text: 'You\'re kneading dough side by side when {name} cranks the mixer to full speed. The dough launches. There is flour on the ceiling.',
          line: '...Nobody saw that. Please tell me nobody saw that.',
          choices: [
            { tone: 'sweet', text: 'Hey, it\'s fine. Come here, you\'ve got flour on your nose.', result: 'You brush it off gently. {name} holds very still while you do. It takes slightly longer than it needs to.' },
            { tone: 'witty', text: 'Everyone saw that. The dough is in orbit now. It\'s free.', result: 'The whole class starts laughing, {name} loudest of all. The chef awards you "most memorable team."' },
            { tone: 'bold',  text: 'Good, I wanted a flour fight anyway.', result: 'You dust {name} with a handful of flour. {name} retaliates. The chef sighs and hands you a broom.' },
          ] },
        { text: 'Somehow, your dish turns out great. It\'s steaming on a plate between you. {name} holds out a fork.',
          line: 'Moment of truth. You try it first. If it\'s bad, act natural.',
          choices: [
            { tone: 'sweet', text: 'Only if you feed me the first bite.', result: '{name} feeds you very carefully, one hand under the fork. It\'s delicious. Mostly because of who made it with you.' },
            { tone: 'witty', text: 'Mm. Notes of panic and a hint of ceiling flour.', result: '{name} laughs and steals the fork. "Five stars. Would cause chaos again."' },
            { tone: 'bold',  text: 'It\'s perfect. Next time we cook at my place.', result: '{name} pauses mid-bite, then grins. "I\'m bringing the mixer."' },
          ] },
      ],
    },
    stargazing: {
      name: 'Hilltop Observatory', emoji: '🔭', blurb: 'A blanket, a telescope, a sky full of stars', colors: ['#0f2027', '#2c5364'],
      beats: [
        { text: 'The hill is dark and quiet. {name} spreads out a big blanket and is fighting the old telescope, which keeps tilting down.',
          line: 'I promised you Saturn. Right now I\'m showing you a very close-up tree.',
          choices: [
            { tone: 'sweet', text: 'Take your time. I like the tree.', result: '{name} laughs softly, then finally finds it. "Look!" Saturn, rings and all. You both gasp at the same time.' },
            { tone: 'witty', text: 'That\'s a gorgeous tree. Ten out of ten. Very planet-shaped.', result: '{name} gives up on Saturn and you both rate trees for a while. It\'s weirdly the best part.' },
            { tone: 'bold',  text: 'Move over. Let\'s find it together.', result: 'Cheek to cheek at the eyepiece, you find Saturn on the first try. Neither of you moves away.' },
          ] },
        { text: 'You lie back on the blanket. The sky is full of stars. {name} is pointing at a cluster that is definitely not a real constellation.',
          line: 'That one\'s called The Big Sandwich. I just decided. Your turn.',
          choices: [
            { tone: 'sweet', text: 'Then those two little ones next to it are us.', result: '{name} goes quiet, then finds your hand on the blanket. "Yeah. I like that."' },
            { tone: 'witty', text: 'That\'s The Disappointed Raccoon. Ancient legend. Very tragic.', result: '{name} demands the full legend. You make it up on the spot. It has a twist ending.' },
            { tone: 'bold',  text: 'I\'m naming one after you. That bright one. Officially.', result: '{name} turns to look at you instead of the sky. "You can\'t just say things like that." But {ctheyre} smiling.' },
          ] },
        { text: 'A shooting star streaks across the whole sky. You both sit up at the same time.',
          line: 'Did you see that?! Quick, make a wish!',
          choices: [
            { tone: 'sweet', text: 'I don\'t need to. It already came true.', result: '{name} leans against your shoulder, and you watch the sky together until the cold makes you both laugh.' },
            { tone: 'witty', text: 'I wished for a second shooting star so I can make a better wish.', result: 'Somehow, a second one appears. You both scream. Someone in the distance shushes you.' },
            { tone: 'bold',  text: 'I\'ll tell you mine. I wished I could kiss you.', result: '"Wish granted," {name} says, and leans in. The stars stay very quiet about it.' },
          ] },
      ],
    },
    rollerrink: {
      name: 'Groove Wheels Rink', emoji: '🛼', blurb: 'Disco ball, rental skates, a couples\' skate', colors: ['#ff6fd8', '#3813c2'],
      beats: [
        { text: 'Disco lights, loud retro music, and a pair of rental skates that are almost your size. {name} is already wobbling by the wall.',
          line: 'I said I could skate. That may have been a lie.',
          choices: [
            { tone: 'sweet', text: 'Hold onto me. We\'ll go slow.', result: '{name} grabs your arm and you do one slow, wobbly lap together. It\'s the best slow lap in history.' },
            { tone: 'witty', text: 'Great. I also lied. We\'re a disaster team.', result: 'You both cling to the wall like two baby deer. A seven-year-old skates by and gives you pity.' },
            { tone: 'bold',  text: 'Only one way to learn. Let\'s go, middle of the rink.', result: '{name} yelps, laughs, and somehow keeps up. By lap three, {ctheyre} actually doing it.' },
          ] },
        { text: 'You turn a corner too fast, and suddenly you\'re both on the floor in a tangle of skates and laughter.',
          line: 'Are you okay? I think I took you down with me. Sorry. Mostly.',
          choices: [
            { tone: 'sweet', text: 'I\'m fine. I didn\'t mind landing next to you.', result: '{name} helps you up, but keeps holding your hand long after you\'re steady.' },
            { tone: 'witty', text: 'I meant to do that. It\'s a move. Very advanced.', result: '{name} tries to do "the move" too and falls again on purpose. You\'re both crying laughing.' },
            { tone: 'bold',  text: 'Okay, but now you owe me. Couples\' skate. No escape.', result: '{name} pulls you up in one go. "Deal. But you\'re steering."' },
          ] },
        { text: 'The lights drop low and the DJ calls a couples\' skate. A slow song starts. {name} holds out a hand.',
          line: 'So... wanna be my couple? For the song, I mean. Or. You know.',
          choices: [
            { tone: 'sweet', text: 'For the song. And maybe after it too.', result: 'You glide hand in hand under the disco ball. {name} doesn\'t wobble once.' },
            { tone: 'witty', text: 'If we fall again, it\'s romantic. That\'s the rule.', result: 'You don\'t fall. You almost do, twice. Both times, it\'s very romantic.' },
            { tone: 'bold',  text: 'Yes. And not just for the song.', result: 'Halfway through, {name} spins to face you and skates backwards, holding both your hands. The disco ball sparkles like it knows.' },
          ] },
      ],
    },
    pottery: {
      name: 'Muddy Hands Studio', emoji: '🏺', blurb: 'Spinning wheels, wet clay, zero dignity', colors: ['#d1913c', '#ffd194'],
      beats: [
        { text: 'Two pottery wheels side by side, a lump of wet clay each. The teacher says "Center your clay" like it\'s easy. {name} is already splattered.',
          line: 'My clay is not centered. My clay is running away from me.',
          choices: [
            { tone: 'sweet', text: 'Here, let me help. Hands like this.', result: 'You put your hands over {name}\'s on the spinning clay. It slowly settles. So does the room.' },
            { tone: 'witty', text: 'Your clay is free-spirited. Respect its journey.', result: '{name} laughs and the clay flies off the wheel completely. You both watch it land.' },
            { tone: 'bold',  text: 'Race you. First real bowl wins.', result: 'It\'s a messy, splattery race. Nobody makes a real bowl. Everybody wins, technically.' },
          ] },
        { text: '{name}\'s tall vase is looking amazing, until it wobbles, sighs, and folds over into a sad clay pancake.',
          line: 'It was going to be a vase. It had dreams.',
          choices: [
            { tone: 'sweet', text: 'It was beautiful. Let\'s make the next one together.', result: 'Four hands on one wheel. Lopsided, but standing. {name} looks at it like it\'s a masterpiece.' },
            { tone: 'witty', text: 'It\'s not a failure. It\'s a modern art ashtray. Very expensive.', result: '{name} solemnly signs the pancake and names it "Ambition." The teacher wants to keep it.' },
            { tone: 'bold',  text: 'Clay war. Loser cleans up.', result: 'A tiny flick of clay. Then another. The teacher pretends not to see. You both lose. You both clean up.' },
          ] },
        { text: 'At the end, you paint the pieces you\'ll pick up next week. {name} has a brush hovering over your little bowl.',
          line: 'Can I paint something on yours? You can do mine. Trust exercise.',
          choices: [
            { tone: 'sweet', text: 'Only if it\'s a tiny heart.', result: '{name} paints a tiny heart on the bottom, where only you will see it. You paint one on {ctheir} pot too.' },
            { tone: 'witty', text: 'Sure. I\'m painting a very majestic duck on yours. Don\'t ask.', result: '{name} paints a terrible cartoon of you. You both agree they\'re the best things you\'ve ever made.' },
            { tone: 'bold',  text: 'Paint our initials. We\'re picking them up together.', result: '{name} paints both your initials, side by side. "Next week, then. It\'s a date."' },
          ] },
      ],
    },
    escaperoom: {
      name: 'Clue Crew Escape Rooms', emoji: '🔐', blurb: 'One locked room, sixty minutes, so many clues', colors: ['#614385', '#516395'],
      beats: [
        { text: 'The door locks behind you. A pirate captain\'s cabin, a ticking clock, sixty minutes. {name} is already shaking a treasure chest.',
          line: 'Okay, strategy. Are we splitting up, or doing everything together?',
          choices: [
            { tone: 'sweet', text: 'Together. I don\'t want to miss anything you find.', result: 'You search side by side. {name} finds the first key and hands it to you like a gift.' },
            { tone: 'witty', text: 'I\'ll look for clues. You look for snacks. Pirates hide snacks.', result: 'There are no snacks. But {name} does find a clue inside a fake sandwich. You\'re both stunned.' },
            { tone: 'bold',  text: 'Split up. Last one to find a clue picks dinner.', result: '{name} finds the first clue in ten seconds and points at you. "Dinner is on me. Pick wisely."' },
          ] },
        { text: 'The lights go out. Only a blacklight flicks on, and glowing numbers appear on the wall. {name} is very close to you in the dark.',
          line: 'Okay. I can\'t see anything. I\'m holding on to your sleeve for science.',
          choices: [
            { tone: 'sweet', text: 'Take my hand instead. I won\'t let go.', result: '{name} laces fingers with yours. You read the numbers together, one by one.' },
            { tone: 'witty', text: 'For science, I\'m pretending to be very brave right now.', result: '{name} laughs in the dark, and the laugh is so close it makes your ears warm.' },
            { tone: 'bold',  text: 'Don\'t move. I\'ve got the code.', result: 'You read it off the wall and punch it in. A drawer pops open. {name} whispers, "Okay, that was attractive."' },
          ] },
        { text: 'Last lock. Thirty seconds left. The clock is ticking out loud. {name} is staring at the final clue, frozen.',
          line: 'It\'s a riddle! Why is it a RIDDLE? Quick, quick, quick!',
          choices: [
            { tone: 'sweet', text: 'You\'ve got this. Breathe. Read it to me.', result: '{name} reads it out loud, then gasps and solves it. The door clicks open with three seconds left. You both scream.' },
            { tone: 'witty', text: 'Answer: "a map." It\'s always a map. Pirates love maps.', result: 'It is, in fact, a map. The door swings open. {name} stares at you like you\'re a genius.' },
            { tone: 'bold',  text: 'Trust me. I\'m typing "treasure."', result: 'Wrong. Time runs out. The game master comes in, and {name} is laughing too hard to care. "Rematch. Next weekend."' },
          ] },
      ],
    },
  },
};
