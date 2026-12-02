/* Swoonfolk: character-specific chat for the main cast (part B). */
const CAST_CHAT_B = {
  sofia: {
    openerReplies: [
      { tone: 'sweet', text: "Hi Sofia! A good song made you think of someone nice and it was me? That's the loveliest hello ever. 🎶" },
      { tone: 'witty', text: "Okay but I need the song title. This is crucial evidence for my case file." },
      { tone: 'bold',  text: "Hi. Play me that song sometime and I'll tell you if I'm as nice as you think." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my quiet happy place. Like a favorite song I can put on whenever I need it." },
      { tone: 'witty', text: "Into it on a scale from 'casual fan' to 'owns the deluxe edition'? Deluxe. Signed." },
      { tone: 'bold',  text: "Very. Come see me do it, and I'll come watch you sing. Fair trade?" },
    ],
    question: {
      text: "Okay, little question 🎶 What song would be playing in the background of your perfect day?",
      choices: [
        { tone: 'sweet', text: "Something soft and acoustic. Bonus if it's one of yours." },
        { tone: 'witty', text: "A dramatic movie soundtrack. My errands deserve an orchestra." },
        { tone: 'bold',  text: "Whatever you write after we meet. I'll wait for the premiere." },
      ],
    },
    reactions: {
      love: [
        "Oh. Okay. That just went straight into my songwriting notebook. 🥹",
        "Stop, my heart just did a little key change.",
        "That's so lovely I might hum about it all day. 🎶",
        "Lina would say I'm blushing. Lina would be right.",
        "Okay, that's a chorus. That's a whole chorus right there. 💗",
        "I'm smiling like I just nailed the last note of a set.",
      ],
      ok: [
        "Ha, I like that! Very good tempo. 😊",
        "Mm, that's a nice little melody of an answer.",
        "Cute! I'm filing that under 'song ideas, maybe.'",
        "Okay, okay, I see you. I like it.",
        "That made me smile into my coffee. Not a bad thing!",
        "Fair! Paz would approve of that one.",
      ],
      meh: [
        "Oh! That's a bit loud for my little acoustic heart. 😳",
        "Whoa, okay. Let me find the beat again.",
        "Ha... that's a big chord. I'm still tuning up.",
        "That's very confident! I'm more of a slow-build song, I think.",
        "Eek, okay. Give me a second to breathe between verses.",
        "Bold! A little fast for me, but I still like you.",
      ],
    },
  },

  river: {
    openerReplies: [
      { tone: 'sweet', text: "Hi River! I'm really glad the hike made you brave enough to say hi. 🌲" },
      { tone: 'witty', text: "So the trail gives you courage. What do I need to climb to get a second message?" },
      { tone: 'bold',  text: "Hi. Next time you're feeling brave, take me on that hike with you." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's what makes me feel most like myself. A bit like a long walk outside, I bet." },
      { tone: 'witty', text: "If it were a bird, it'd be the one that never shuts up at dawn. So, very." },
      { tone: 'bold',  text: "Into it enough to drag you along next time. Wear boots." },
    ],
    question: {
      text: "Ranger question 🌲 Sunrise on a mountain or stars over a campfire? Pick one, no hedging.",
      choices: [
        { tone: 'sweet', text: "Stars and a campfire. Somewhere quiet, sharing a blanket." },
        { tone: 'witty', text: "Whichever one has the least mosquitoes and the most snacks." },
        { tone: 'bold',  text: "Both. We stay up for the stars and catch the sunrise together." },
      ],
    },
    reactions: {
      love: [
        "Yes! That's trailhead energy. I'm lacing up my boots. 🥾",
        "Okay, you just made the whole forest feel brighter.",
        "Ranger's official verdict: you're a keeper. 🌲",
        "That's the kind of answer that makes a steep climb feel short.",
        "I'd follow that energy up any mountain. Let's go.",
        "See, THIS is why I was feeling brave today.",
      ],
      ok: [
        "Ha, nice. That's a solid, well-marked trail.",
        "I like it. Steady pace, good views.",
        "Okay, I'm into that. Adding it to the field notes.",
        "Not bad! Little safe, but the best trails start easy.",
        "Sure, I can hike with that. 🌿",
        "Good call. The barred owl would nod at that.",
      ],
      meh: [
        "Ha, cute. Now give me the real-trail answer. 😏",
        "Funny. Still waiting for you to step off the path, though.",
        "Mm, you're dodging like a deer. I see you.",
        "Okay, comedian. Where's your sense of adventure?",
        "That's a joke, not a trail. But I'll walk it with you.",
        "Ha. Teddy would laugh. I'm waiting for the brave part.",
      ],
    },
  },

  sage: {
    openerReplies: [
      { tone: 'sweet', text: "Hello Sage 🌙 Honestly? A quiet little book that made me want to be kinder. Your turn after." },
      { tone: 'witty', text: "A cooking show where someone cried over a soufflé. I cried too. We all cried." },
      { tone: 'bold',  text: "Your profile, a minute ago. I'll tell you the rest over tea." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my gentle thing. Like a cup of tea at the end of a long day." },
      { tone: 'witty', text: "If it were a book, I'd have three copies and dog-eared every page. Sorry." },
      { tone: 'bold',  text: "Enough to show you sometime. In exchange for a tiny watercolor." },
    ],
    question: {
      text: "Here's a soft question 🌙 If your life were a book, what kind of chapter are you in right now?",
      choices: [
        { tone: 'sweet', text: "A cozy, hopeful one. The kind where something good is about to begin." },
        { tone: 'witty', text: "A filler chapter. Lots of snacks, very little plot development." },
        { tone: 'bold',  text: "The one where the main character meets someone and everything changes." },
      ],
    },
    reactions: {
      love: [
        "Oh. That's going on the third shelf of my heart, poetry section. 🌙",
        "I want to press that between two pages and keep it forever.",
        "That made my whole day feel gentle. Thank you. 💗",
        "Mrs. Abernathy would call that a romance. She'd be right.",
        "I think I'm going to paint that feeling. Very small. Very carefully.",
        "Okay, I'm all warm now. Like tea in my favorite chipped mug.",
      ],
      ok: [
        "Mm, I like that. Quietly. 😊",
        "That's nice. A good, comfortable read.",
        "Ha, okay. I'm making a tiny note in the margin.",
        "Fair! The shop cat would approve, I think.",
        "That's sweet in an understated way. My favorite kind.",
        "I like how your mind wanders. It's a nice place.",
      ],
      meh: [
        "Oh! That's a lot of plot all at once. 😳",
        "Whoa. Let me turn the page a little slower.",
        "Ha... that's very bold font. I'm more of a footnote person.",
        "That's... a big chapter. Can we take a breath first?",
        "Okay, you skipped ahead a bit. I'm still on the prologue.",
        "Mm, a little fast for me. But I'm still reading.",
      ],
    },
  },

  kai: {
    openerReplies: [
      { tone: 'sweet', text: "Hi Kai! Version five is perfect. You didn't need to rewrite a thing." },
      { tone: 'witty', text: "Only five drafts? Amateur. This reply is version eleven." },
      { tone: 'bold',  text: "Send me version one next time. I want the unedited Kai." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my reset button. Like a favorite song on loop when everything's loud." },
      { tone: 'witty', text: "Level of into it? Final boss. No save points. Send help." },
      { tone: 'bold',  text: "Enough to beat you at it. Player two, step up." },
    ],
    question: {
      text: "Critical question 👾 If your life had a boss-fight theme song, what would it sound like?",
      choices: [
        { tone: 'sweet', text: "Something hopeful that builds slowly. The kind that makes you want to keep going." },
        { tone: 'witty', text: "Kazoo. Just one kazoo. The boss is confused and so am I." },
        { tone: 'bold',  text: "Whatever you'd play from the booth. I'll fight anything with you on decks." },
      ],
    },
    reactions: {
      love: [
        "HA. Okay, that's going straight into my next set as a sample. 🎧",
        "Achievement unlocked. Seriously, I just laughed out loud.",
        "Stop, you're funnier than me and I'm furious about it.",
        "That's a high score. I'm putting your initials on the leaderboard.",
        "Okay, I'm not even rewriting my reaction. That was perfect. 👾",
        "Noa would cackle at that. That's the highest honor I can give.",
      ],
      ok: [
        "Ha, nice. Solid combo.",
        "Respect. Clean run, no deaths.",
        "Okay, I see you 👀 Decent save point.",
        "Not my favorite level, but a good level.",
        "Reasonable. Suspiciously reasonable. Are you a speedrunner?",
        "I'll allow it. My cables approve.",
      ],
      meh: [
        "Aww. That's very earnest. My circuits are overheating. 😅",
        "Okay, softie. Big marshmallow energy.",
        "That's sweet. Like, cheat-code-for-infinite-hearts sweet.",
        "So sincere. I need a joke to balance that out. Hold on.",
        "Okay. Earnest. Adorable. Confusing to my sarcasm firmware.",
        "That's lovely. Painfully lovely. My teeth hurt a little.",
      ],
    },
  },

  ash: {
    openerReplies: [
      { tone: 'sweet', text: "Hi Ash! Save me just one dumpling? Fun fact: I'm a very grateful eater. 🥟" },
      { tone: 'witty', text: "Fun fact about me: I'm extremely good at helping people finish dumplings." },
      { tone: 'bold',  text: "Here's something fun: I'm coming over to help you eat those. Name the time." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my comfort food, basically. Feeds my soul every time." },
      { tone: 'witty', text: "Spice level of my obsession? Extra hot. The menu has a warning label." },
      { tone: 'bold',  text: "Enough to show you sometime. Then you cook for me. Deal?" },
    ],
    question: {
      text: "Chef's question 🥟 What's the best thing you've ever eaten and where did you eat it?",
      choices: [
        { tone: 'sweet', text: "My grandma's soup at her kitchen table. Nothing's ever topped it." },
        { tone: 'witty', text: "A gas station sandwich at 3am. I've never been so happy or so confused." },
        { tone: 'bold',  text: "Hasn't happened yet. I'm guessing it's coming out of your truck." },
      ],
    },
    reactions: {
      love: [
        "YES. That's the fire I like. Grab an apron. 🔥",
        "Oh, I like you. That's chef's-kiss energy.",
        "Okay, NOW we're cooking. Turn up the heat.",
        "That's the best thing I've heard since the truck park opened. 🥟",
        "Say less. I'm already firing up the wok.",
        "Lola would have liked you. That's the biggest compliment I've got.",
      ],
      ok: [
        "Ha, I can work with that. Good base flavor.",
        "Nice, nice. Simple, but it holds up.",
        "Okay, I'm into it. Needs a little chili oil, though.",
        "Solid. A good everyday dish.",
        "Not bad! A little mild, but not bad.",
        "I can get behind that. Bao would too.",
      ],
      meh: [
        "Ha. Cute. Now give me the full-spice answer. 😏",
        "Funny. But I want the real flavor, not the garnish.",
        "Mm, deflecting with jokes. I've seen it at the order window.",
        "That's a fun appetizer. Where's the main course?",
        "Ha, okay, comedian. Where's your appetite for adventure?",
        "Very cute. I'm still waiting for the hot sauce.",
      ],
    },
  },

  rosa: {
    openerReplies: [
      { tone: 'sweet', text: "Hi Rosa! That's the sweetest whole message. You're pretty cute yourself. 💕" },
      { tone: 'witty', text: "Short, direct, fearless. Is this how you jam? Because I'm getting juked." },
      { tone: 'bold',  text: "Cute right back. Next bout, I'm in the front row. That's my whole reply." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my happy place. I could talk about it for hours, honestly." },
      { tone: 'witty', text: "Into it like you're into juking blockers. So, aggressively." },
      { tone: 'bold',  text: "Enough to show off for you. Then you show me the rink." },
    ],
    question: {
      text: "Okay, derby question 🛼 What's the boldest thing you've ever done? Don't be shy!",
      choices: [
        { tone: 'sweet', text: "Told someone I loved them first. Scariest, best thing I've done." },
        { tone: 'witty', text: "Sent back a restaurant dish. I still think about it at night." },
        { tone: 'bold',  text: "Nothing yet that beats asking you out. Which I'm doing. Now." },
      ],
    },
    reactions: {
      love: [
        "YES! That's lead jammer energy! I'm screaming. 🛼",
        "Okay, that just knocked me flat. Best hit of the night.",
        "See, THIS is why I said you're cute. 💕",
        "Mo would lose her mind. I'm losing mine a little too.",
        "Ahh! That's a thirty-two-point answer. Personal record.",
        "Front row energy! I'm waving at you right now.",
      ],
      ok: [
        "Ha, okay, I like that! Clean pass.",
        "Nice! Not a power jam, but nice.",
        "Okay, I'm into it. Pepper would wag at that.",
        "Sure! Solid skating. A little careful, but solid.",
        "I can roll with that. 🛼",
        "Fair! Mo says that's a respectable answer.",
      ],
      meh: [
        "Ha... okay, funny. Now hit me with the real stuff!",
        "Cute joke! But I need more hype than that. Come on!",
        "Mm, juking the question, huh? I know that move. 😏",
        "Okay, comedian. Where's the front-row energy?",
        "That's sweet and silly. My soft heart likes it. My jammer side wants more.",
        "Very cute. Still waiting for the big hit, though.",
      ],
    },
  },

  eli: {
    openerReplies: [
      { tone: 'sweet', text: "Hi Eli 🌷 I'd be so honored to be a bouquet. Even just a first-message one." },
      { tone: 'witty', text: "What's in the 'first message' bouquet? Please say at least one nervous daisy." },
      { tone: 'bold',  text: "Design it. Then deliver it in person, and we'll call the next one 'first date.'" },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my little garden, if that makes sense. It helps me grow." },
      { tone: 'witty', text: "Into it like you're into naming things. So, every single day." },
      { tone: 'bold',  text: "Enough to show you sometime. I'll trade you for a bouquet lesson." },
    ],
    question: {
      text: "Florist question 🌷 If you were a flower, which one would you be? I have theories already.",
      choices: [
        { tone: 'sweet', text: "A sunflower. Always turning toward the warm things." },
        { tone: 'witty', text: "A cactus flower. Prickly outside, surprisingly pretty if you wait." },
        { tone: 'bold',  text: "Whatever you'd pick for me. Then you can keep me in the window." },
      ],
    },
    reactions: {
      love: [
        "Oh. That's going in my pressed-flower journal tonight. 🌷",
        "I'm blushing. Like, pink-peony blushing.",
        "Okay, I'm naming a bouquet after that. Immediately.",
        "That's a sunflower-day kind of feeling. Thank you. 🌻",
        "Hannah would clasp her hands at that. So am I, a little.",
        "You just made my whole shop smell sweeter. 💗",
      ],
      ok: [
        "Ha, I like that! Nice arrangement. 😊",
        "Mm, that's lovely. Like a little posy.",
        "Okay, noted! Filed next to the daisies.",
        "That's sweet. Simple, but sweet. Simple is good.",
        "Cute! Hannah would approve, I think.",
        "I like that. It's got good stems.",
      ],
      meh: [
        "Oh! That's a big bouquet all at once. 😳",
        "Whoa. Let me catch my breath, I'm a slow bloomer.",
        "Ha... that's a lot of orange marigold energy. I'm adjusting.",
        "That's very bold! I need a little more time to open up.",
        "Eek. Okay. My petals are a bit flustered.",
        "That's a little fast for me. But I'm still smiling.",
      ],
    },
  },
};
