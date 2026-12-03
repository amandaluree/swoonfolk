/* Swoonfolk: character-specific chat for the main cast (part A). */
const CAST_CHAT_A = {
  leo: {
    openerReplies: [
      { tone: 'sweet', text: "Warm popcorn with way too much butter. Please be gentle with me, {name}. 🍿" },
      { tone: 'witty', text: "Sour gummy worms. I'm ready for cross-examination. I have a lawyer. The lawyer is also a gummy worm." },
      { tone: 'bold',  text: "Judge away. My favorite snack is whatever you're cooking me on our first date." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my reset button after a long day. Like a good movie with a happy ending." },
      { tone: 'witty', text: "Into it the way you're into movie snacks. Professionally. Unpaid. Unqualified." },
      { tone: 'bold',  text: "Very. Show me yours, I'll show you mine. Dinner and a demo?" },
    ],
    question: {
      text: "Okay, tribunal question. What's a movie everyone loves that you secretly think is overrated? 🎬",
      choices: [
        { tone: 'sweet', text: "I can't hate on any movie. Even the bad ones tried their best." },
        { tone: 'witty', text: "Any film where the dog doesn't make it. I will not be emotionally ambushed." },
        { tone: 'bold',  text: "I'll tell you in person. In a dark theater. Sitting very close." },
      ],
    },
    reactions: {
      love: [
        "HA. Okay, I laughed loud enough that Chef looked over. Worth it.",
        "Five stars. Two thumbs. One very impressed line cook. 🍿",
        "That's going in the notebook. Not the recipe one. The good one.",
        "Stop, I just snorted next to the fryer. That's a safety hazard.",
        "Unpaid, unqualified critic here, and I'm calling it a masterpiece.",
        "Dani would say I'm grinning like an idiot. Dani would be right.",
      ],
      ok: [
        "Solid. Three and a half stars. Strong second act.",
        "Ha, noted. Filed under 'things I like about you.'",
        "Okay, I see you. Respectable. Like a well-salted fry.",
        "Fair. The tribunal accepts it without objection.",
        "Not bad at all. I'd watch the sequel.",
        "Mm, good seasoning on that one. 👨‍🍳",
      ],
      meh: [
        "Ha, okay. Sweet, but it needs a little more salt. 🧂",
        "That's very earnest. I'm a cynic, give me a minute to adjust.",
        "Cute. A little slow in the second act, but cute.",
        "I'll give that a solid 'interesting.' Critics are allowed to be confused.",
        "Hm. Not my genre, but I respect the performance.",
        "Okay, softie. Don't worry, I'll still save you a bowl.",
      ],
    },
  },

  mateo: {
    openerReplies: [
      { tone: 'sweet', text: "Mountains, as long as I get a cozy cabin at the bottom. What's the correct answer? 🏔️" },
      { tone: 'witty', text: "Beaches. Mountains are just beaches that went to the gym. Prove me wrong." },
      { tone: 'bold',  text: "Mountains. And I'm guessing that's your answer too. So when are you taking me up one?" },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's how I clear my head. A little fresh air does wonders for me." },
      { tone: 'witty', text: "Into it like you're into maps. Possibly with pins on a wall." },
      { tone: 'bold',  text: "All in. Pick a Saturday and I'll prove it to you." },
    ],
    question: {
      text: "Okay, real question. Sunrise summit at 5am, or sleeping in and chasing the sunset? 🌄",
      choices: [
        { tone: 'sweet', text: "Sunset, with a thermos of something warm and good company." },
        { tone: 'witty', text: "5am is a rumor. I've never seen proof it exists." },
        { tone: 'bold',  text: "Sunrise. I'll be at the trailhead before you. Bring the bananas." },
      ],
    },
    reactions: {
      love: [
        "YES. Okay, that's the kind of energy that gets you on the Dawn Patrol.",
        "Oh, I like you. Lacing up my boots right now. 🥾",
        "See, that's why I'd hand you the map. You'd actually use it.",
        "Summit feeling. Right there. That's what that was.",
        "You're speaking trail now. Noor would approve, and she hates everyone.",
        "Say less. I'm packing snacks for two.",
      ],
      ok: [
        "Ha, I can work with that. Steady pace. I like it.",
        "Nice. Solid footing. 🏔️",
        "Okay, I'm into it. Not a summit, but a really good switchback.",
        "Sure, that sounds good to me.",
        "Not bad! A little flat trail, but the view's nice.",
        "Fair. I'd hike that route.",
      ],
      meh: [
        "Ha... okay, funny. Now tell me what you actually think.",
        "Cute. Very cute. I'm still waiting at the trailhead though. 😄",
        "Mm, that's taking the long way around the mountain.",
        "Haha, okay. I'll let that one pass like a slow hiker.",
        "Fun detour. I'll still get you to the top eventually.",
        "Ha. Okay, I'll allow it. Big Tom would laugh, at least.",
      ],
    },
  },

  theo: {
    openerReplies: [
      { tone: 'sweet', text: "That might be the kindest first message I've ever gotten. I'm glad you made an exception. 🍵" },
      { tone: 'witty', text: "A warm cup of tea? I was going for 'mysterious espresso,' but honestly, I'll take it." },
      { tone: 'bold',  text: "Then you'd better come keep the tea company. Two cups, one table, you pick the café." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my quiet happy place. The kind of thing I'd love to share with someone gentle." },
      { tone: 'witty', text: "On a scale of one to 'sketching strangers' dogs in cafés'? Pretty close, honestly." },
      { tone: 'bold',  text: "Enough to show you sometime. I'll sit still while you draw me after." },
    ],
    question: {
      text: "If I drew you as a dog, what kind of dog would you be? Be honest. 🐕 It matters for the gallery.",
      choices: [
        { tone: 'sweet', text: "A golden retriever who brings you a sock every time you look sad." },
        { tone: 'witty', text: "A corgi. Short legs, big opinions, enjoys crusts." },
        { tone: 'bold',  text: "Draw me as myself. In person. I'll hold the pose for you." },
      ],
    },
    reactions: {
      love: [
        "Oh. Okay. I'm smiling into my sleeve so the café doesn't see. 😊",
        "That's going in my small sketchbook. The one only good things go in.",
        "You're kind of making my pencil shake a little. In a good way.",
        "I wish I could draw how that made me feel. I'm going to try anyway.",
        "Bev from Sketch Club would put her hand on her heart. So am I.",
        "That was lovely. Truly. I'm keeping it. ✏️",
      ],
      ok: [
        "Ha, I like that. 😊",
        "Mm, that's nice. I'll sketch it into the margins.",
        "Okay, noted! With a little doodle next to it.",
        "That made me smile. A small one, but a real one.",
        "Fair! I can picture that very clearly.",
        "That's sweet of you. Pickle the corgi would agree.",
      ],
      meh: [
        "Oh! Um. Okay. Give me a second, I'm a slow sketcher. 😳",
        "That's... a lot of confidence. My pencil needs a minute.",
        "Ha, wow. I'm a bit shy, but I'm still smiling, I promise.",
        "Okay, that made me go a little pink. I'll recover.",
        "Bold strokes! I usually start with lighter ones, but okay.",
        "Gosh. You're very sure of yourself, huh? That's okay. Slowly, though.",
      ],
    },
  },

  malik: {
    openerReplies: [
      { tone: 'sweet', text: "Something old and sappy that makes the whole room sing along. What's yours, Malik? 🎤" },
      { tone: 'witty', text: "A power ballad with a key change I absolutely cannot hit. I hit it anyway. Spiritually." },
      { tone: 'bold',  text: "I'll tell you after you hear me sing it. Front row, Malik. No escape." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my favorite way to switch off. Like a good playlist after a long day." },
      { tone: 'witty', text: "Into it the way you're into pasta. Very serious. Has opinions." },
      { tone: 'bold',  text: "Very. Come over and I'll prove it. You bring the beat, I'll bring the rest." },
    ],
    question: {
      text: "Studio question. If our first date had a soundtrack, what's track one? Choose carefully, I'll judge the mix. 🎧",
      choices: [
        { tone: 'sweet', text: "Something slow, so I can hear you talk over it." },
        { tone: 'witty', text: "Your smoke alarm going off while you make 'very serious pasta.'" },
        { tone: 'bold',  text: "Track one is whatever we're dancing to in your kitchen." },
      ],
    },
    reactions: {
      love: [
        "HA. Okay, that's going in a track. You'll get a credit. Small font.",
        "That hit harder than a bass drop. I'm replaying it in my head.",
        "Stop. I laughed so loud Jaylen took his headphones off.",
        "Certified banger. No notes. 🎧",
        "You're funnier than my whole Sunday table and I'm furious about it.",
        "Okay, that's dangerous. I'm putting it on loop.",
      ],
      ok: [
        "Nice. Clean mix. 🎚️",
        "Respect. That's got a groove to it.",
        "I'll allow it. Desmond would nod at that.",
        "Solid. Not a single, but definitely on the album.",
        "Okay, I see you 👀",
        "Smooth. Like a properly finished sauce.",
      ],
      meh: [
        "Aww. Very sincere. Bold strategy, but okay. 😅",
        "That's sweet. I need a beat under it, but it's sweet.",
        "Okay, softie. I'll add some reverb and it'll work.",
        "Mm. Rough demo. I'll find the hook in there somewhere.",
        "Ha, earnest. Jo would call you 'a cardigan in human form.' Affectionately.",
        "Cute. A little quiet in the mix, but cute.",
      ],
    },
  },

  ava: {
    openerReplies: [
      { tone: 'sweet', text: "Please tell your dog hello back and give them a scratch behind the ears from me. 🥺" },
      { tone: 'witty', text: "Your dog has excellent taste. Does the dog also handle your dating calendar?" },
      { tone: 'bold',  text: "Tell your dog thank you. Now I need to meet you both. Coffee and a walk?" },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my cozy thing. Like a warm cupcake right out of the oven." },
      { tone: 'witty', text: "About as into it as a puppy is into frosting. So, completely." },
      { tone: 'bold',  text: "Enough to bring you along next time. Your dog is invited too." },
    ],
    question: {
      text: "Very important question from me and Biscuit. Are you a puppy-kisses person or a polite-handshake person? 🐶",
      choices: [
        { tone: 'sweet', text: "Puppy kisses, always. I'll sit on the floor so he can reach." },
        { tone: 'witty', text: "Handshake first. I like to keep things professional with dogs." },
        { tone: 'bold',  text: "Puppy kisses for Biscuit. You'll have to ask me nicely." },
      ],
    },
    reactions: {
      love: [
        "Aww. Okay, my heart just did a little tail wag. 🥹",
        "That's so sweet I might need to go cry in the supply closet. Happy tears!",
        "Biscuit and I both approve. He's wagging. I'm wagging. Metaphorically.",
        "That's warmer than a tray of fresh cupcakes. I love it. 💗",
        "Stop, I'm smiling so much the clinic dogs are staring.",
        "Saving that one. In the same place I keep puppy photos. Forever.",
      ],
      ok: [
        "Ha, I like that 😊",
        "Okay, noted! Biscuit gives it a polite sniff of approval.",
        "Cute! I can see that.",
        "Aw, fair enough. I'll take it.",
        "That's nice. Very golden retriever energy.",
        "Mm, I like how you think. 🐾",
      ],
      meh: [
        "Oh! Um, wow. That's a lot all at once. 😳",
        "Ha, okay! That's a big-dog-energy kind of answer.",
        "Whoa. Give me a second, I'm still a little shy.",
        "That was very confident! Biscuit hid behind my legs. Kidding. Mostly.",
        "Okay, that made me blush. I just need to warm up first.",
        "Ha. Slow down a little? I'm still smiling, though.",
      ],
    },
  },

  priya: {
    openerReplies: [
      { tone: 'sweet', text: "The first game I ever played with my family. It's not the best one, but it's my favorite." },
      { tone: 'witty', text: "Kart racing, obviously. I'm aware this is a threat. I'm making it anyway." },
      { tone: 'bold',  text: "Whatever game you designed. I want to play it with the designer next to me." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my cozy save point. I go there when I need a breather." },
      { tone: 'witty', text: "Level 99 into it. Possibly a speedrunner. Don't check my playtime." },
      { tone: 'bold',  text: "Enough to challenge you. Loser buys dumplings." },
    ],
    question: {
      text: "Game designer question. If you were a video game character, what's your special ability? 🕹️",
      choices: [
        { tone: 'sweet', text: "Healer. I keep everyone's hearts full and pass out snacks." },
        { tone: 'witty', text: "Infinite banana peels. I am the hazard. I am the chaos." },
        { tone: 'bold',  text: "Charm stat maxed. Mostly I'd use it on you." },
      ],
    },
    reactions: {
      love: [
        "HA. Okay, that's going on a sticky note on my monitor.",
        "Critical hit. I'm taking damage. From laughing. 😂",
        "Achievement unlocked: made the game designer cackle at her desk.",
        "Stop, I snorted. QA definitely heard that.",
        "You're dangerously funny. I'm adding you to the patch notes.",
        "Okay, we're going to get along. Team Blue Shell energy.",
      ],
      ok: [
        "Ha, nice. Solid play.",
        "Respect. Clean run. 🎮",
        "Okay, I see you 👀",
        "Not a high score, but definitely on the leaderboard.",
        "I'll allow it. No bugs detected.",
        "Reasonable. Suspiciously reasonable. Are you a speedrunner?",
      ],
      meh: [
        "Aww. That's adorably earnest. 😅",
        "Okay, softie. I'll pretend I didn't see that cutscene.",
        "That's sweet. Painfully sweet. Like a cozy farming game.",
        "Ha, sincere build. Interesting choice. I respect the strategy.",
        "Cute. Not meta, but cute.",
        "Mm. I'll file that under 'not a bug, just a feature.'",
      ],
    },
  },

  jade: {
    openerReplies: [
      { tone: 'sweet', text: "I love them, as long as there's someone fun to share them with. 💃" },
      { tone: 'witty', text: "Love them. I've already spontaneously planned to be spontaneous at 6pm Friday." },
      { tone: 'bold',  text: "Big fan. Name a place and a time. I'm already grabbing my jacket." },
    ],
    hobbyReplies: [
      { tone: 'sweet', text: "It's my happy place. Kind of like how you must feel on a dance floor." },
      { tone: 'witty', text: "Into it like you're into passport stamps. Collecting enthusiastically." },
      { tone: 'bold',  text: "All the way. Next weekend, you, me. I'll show you, then you show me." },
    ],
    question: {
      text: "Okay, quick one. A stranger asks you to dance in the middle of a street festival. What do you do? 🎶",
      choices: [
        { tone: 'sweet', text: "Say yes and hope they're patient with my two left feet." },
        { tone: 'witty', text: "Politely decline. Then do the dance anyway, alone, for the crowd." },
        { tone: 'bold',  text: "Say yes, then dance like nobody's watching. Fair warning: you're next." },
      ],
    },
    reactions: {
      love: [
        "Oh, NOW we're talking! 💃",
        "Yes! That's the energy. Wear shoes you can spin in.",
        "See, that's why I swiped right. You've got moves.",
        "Okay, I like you. Like, dip-at-the-end-of-the-song like you.",
        "Say less. I'm putting on music right now.",
        "That's brave. I love brave. Ana would say book the flight.",
      ],
      ok: [
        "Ha, I can work with that.",
        "Nice, nice. Good rhythm.",
        "Okay, I'm into it. Not a full spin, but a nice step.",
        "Sure! That sounds good to me.",
        "Not bad. A little safe, but we'll loosen you up. 😏",
        "Fair. I like a steady partner.",
      ],
      meh: [
        "Ha, okay, cute. Now be serious for one second.",
        "Funny! But I want the real answer, not the joke.",
        "Mm, sidestepping. I see that move. I teach that move. 😏",
        "Haha... okay. You get half a point.",
        "Cute. Very cute. Still waiting for you to take a step, though.",
        "Ha. Okay. Less wit, more footwork next time, please.",
      ],
    },
  },
};
