/* Swoonfolk Dark Romance Pack: add-on content (16+ in the game).
   Mafia bosses, bikers, outlaws and other trouble, each in male, female and
   nonbinary versions the player picks. Danger stays offscreen and implied; the
   love interest never threatens or controls the player. Chapters tagged 'danger'
   are skipped for players who turn off the Danger & crime topic.
   Shared text uses {name} and {cthey} {cthem} {ctheir} {ctheyre} for the character. */
const DARK_PACK = {
  creatures: [
  /* ---------------- Mafia Boss ---------------- */
  { type: 'mafia', creature: 'Mafia Boss', emoji: '🌹', age: 33, archetype: 'sweet',
    hobbies: ['cooking', 'music', 'dancing'], venue: 'dinner', colors: ['#5c0a14', '#b8860b'], favGift: 'rose',
    job: 'Restaurateur (family business)', bio: 'Heir to a chain of perfectly normal Italian restaurants. Old-fashioned. Loyal to a fault. Ask me anything except the sauce.',
    opener: "Good evening. Forgive the formality, my nonna raised me. I'd love to buy you dinner. The restaurant is mine. Well. The family's. 🌹",
    chat: {
      openerReplies: [
        { tone: 'sweet', text: "Your nonna raised you well. Dinner sounds lovely, thank you. 🌹" },
        { tone: 'witty', text: "The family's restaurant, huh? I'll be on my best behavior. Is there a dress code?" },
        { tone: 'bold',  text: "Dinner at your place? I hope you save me the best table." },
      ],
      hobbyReplies: [
        { tone: 'sweet', text: "It's what makes a place feel like home for me." },
        { tone: 'witty', text: "Devoted. Not secret-sauce devoted, but close." },
        { tone: 'bold',  text: "Enough to teach you my way. Fair trade for your recipe." },
      ],
      question: {
        text: "My nonna will ask, so I must: what's the dish that tastes like home to you?",
        choices: [
          { tone: 'sweet', text: "My grandma's soup. I'd make it for you sometime." },
          { tone: 'witty', text: "Instant noodles. Please don't tell your nonna." },
          { tone: 'bold',  text: "Whatever you're cooking. I'm hard to impress. Try me." },
        ],
      },
    },
    variants: {
      male:      { name: 'Lorenzo', pronouns: 'he/him',
        look: { top: 'theCaesarAndSidePart', hairColor: '2c1b18', skinColor: 'd08b5b', facialHair: 'beardLight', facialHairProbability: '100', clothing: 'blazerAndShirt', clothesColor: '262e33' } },
      female:    { name: 'Serafina', pronouns: 'she/her',
        look: { top: 'straightAndStrand', hairColor: '2c1b18', skinColor: 'edb98a', clothing: 'blazerAndSweater', clothesColor: '5c0a14' } },
      nonbinary: { name: 'Andrea', pronouns: 'they/them',
        look: { top: 'shortWaved', hairColor: '4a312c', skinColor: 'fd9841', clothing: 'blazerAndShirt', clothesColor: '3d0c11' } },
    },
    stories: [
      {
        title: 'Table Nine',
        emoji: '🍝',
        topics: [],
        beats: [
          { them: "I hope this isn't forward. I reserved Table Nine for us on Friday. Back corner, best light, clear view of the door. Old habit. Don't read into it." },
          { them: "Ask me anything you like. Except about the sauce. The recipe is the most closely guarded secret in this family. And this family has secrets." },
          { choices: [
            { tone: 'sweet', text: "Table Nine sounds perfect. I'll bring my appetite and zero sauce questions.", reply: "Zero sauce questions. You understand respect. My nonna would light a candle for you." },
            { tone: 'witty', text: "So the 'family business' is... marinara?", reply: "Officially, yes. Unofficially, also marinara. Mostly. We also do a very respectable tiramisu." },
            { tone: 'bold',  text: "Friday, then. And I'm getting that recipe out of you eventually.", reply: "Many have tried. Grown men have wept. But you can try. I'd enjoy watching." },
          ] },
          { them: "Small update: my cousin Gianni asked who I'm 'dressing up for.' I've worn a suit every day since I was nineteen. He's very annoying and very correct." },
          { choices: [
            { tone: 'sweet', text: "Tell Gianni you're dressing up for me. I'm flattered.", reply: "I told him. He made a noise like a kettle. I'm choosing to take that as support." },
            { tone: 'witty', text: "Since nineteen? Did you skip the hoodie phase entirely?", reply: "There was one hoodie. 2009. Nonna threw it in the fireplace. Ceremonially. We don't speak of it." },
            { tone: 'bold',  text: "Wear the dark red one. I want to see what all the fuss is about.", reply: "Bold of you to assume I own a dark red one. ...I own three. Friday." },
          ] },
          { them: "People hear my last name and expect trouble. You just asked about dinner. I like that more than I can say gracefully. 🌹" },
        ],
        keepsake: { title: 'Table Nine', text: '{name} reserved the corner table, facing the door, and asked you not to read into it.' },
      },
      {
        title: 'Sunday Gravy',
        emoji: '🍅',
        topics: ['family'],
        beats: [
          { them: "I need to warn you about something serious. Sunday dinner. My nonna has heard about you and has requested your presence. It is not a request." },
          { them: "Uncle Sal will ask what you do. Nonna will ask if you eat enough. My sister will ask embarrassing questions. Nobody, under any circumstances, will mention the sauce." },
          { choices: [
            { tone: 'sweet', text: "I'd be honored. What does your nonna like? I'll bring something.", reply: "Flowers for the table and an empty stomach. She judges character by second helpings." },
            { tone: 'witty', text: "So it's dinner, but also a job interview, but also an interrogation.", reply: "Exactly. You catch on fast. Uncle Sal will love you. He loves anyone who's scared of Nonna." },
            { tone: 'bold',  text: "Tell Nonna I'm coming, and I'm going back for thirds.", reply: "Thirds. She just crossed herself and said 'finally.' You're already in the will. Not the sauce part." },
          ] },
          { them: "Report from the kitchen: Nonna asked if {theyre} 'serious about {name}.' She asked it holding a wooden spoon. The spoon is a family heirloom and a warning." },
          { choices: [
            { tone: 'sweet', text: "Tell her yes. Very serious. And I'll be gentle with you.", reply: "She put the spoon down. That has never happened. She's humming now. I think I'm emotional." },
            { tone: 'witty', text: "Tell her I respect the spoon and fear the spoon.", reply: "Correct answer. Uncle Sal has feared the spoon since 1974. You're in good company." },
            { tone: 'bold',  text: "Tell her I'm serious enough to steal you away before dessert.", reply: "Steal me away. In front of Nonna. She laughed so hard she had to sit down. You're dangerous." },
          ] },
          { them: "We're loud, we're nosy, and we'd go to war over a parking space for each other. I want you at that table. Every Sunday, if you'll come." },
        ],
        keepsake: { title: 'The Wooden Spoon', text: "{name}'s nonna put down the wooden spoon for you. In {ctheir} whole life, that had never happened." },
      },
      {
        title: 'Rival Families',
        emoji: '🥀',
        topics: ['danger', 'family'],
        beats: [
          { them: "I have to cancel tonight, and I hate it. The Morettis are making noise about our restaurant on the east side. The kind of noise I have to answer in person." },
          { them: "I'll be fine. I'm always fine. But I'd feel better if you weren't alone tonight. Gianni can drive you to my sister's. Or I can have someone wait outside your building. Or nothing at all." },
          { them: "I won't decide this for you. I just wanted you to know you have options, and that I'm thinking about you." },
          { choices: [
            { tone: 'sweet', text: "Thank you for asking instead of deciding. I'll go to your sister's. Come find me after.", reply: "I will. The minute it's done. She'll feed you. Aggressively. Let her." },
            { tone: 'witty', text: "I'll stay home, lock the door and watch a terrible movie. Text me when you're done being mysterious.", reply: "Deal. Terrible movie, locked door, and I text the second I'm back. I'll be quick. Mysteriously." },
            { tone: 'bold',  text: "I'm staying home. But you come straight to me after. I want to see you're okay.", reply: "Straight to you. I promise. You're the first place I'll go." },
          ] },
          { them: "It's handled. Nobody got hurt. Words were exchanged. Two very old men shouted about a lease for an hour. I'm on my way to you. With cannoli. As promised." },
          { them: "I need to say something. I didn't choose this. My father did, and then he was gone, and it was mine. I've spent five years making it quieter. Making it just restaurants." },
          { choices: [
            { tone: 'sweet', text: "You're not your father's choices. You're the person who asked me what I wanted tonight.", reply: "...That's the kindest thing anyone's said about me. I had to pull the car over." },
            { tone: 'witty', text: "So your five-year plan is 'become a slightly boring restaurant chain'? I support it.", reply: "Very boring. Breadsticks. Loyalty cards. A website with a nice font. It's my dream." },
            { tone: 'bold',  text: "Then finish it. I'll be at Table Nine while you do.", reply: "Table Nine. Every Friday. Facing the door, but looking at you. Deal." },
          ] },
          { them: "People say I'm dangerous. With you, I just want to be someone who comes home on time. 🌹" },
        ],
        keepsake: { title: 'Cannoli at Midnight', text: '{name} asked what you wanted on a dangerous night, then came straight to you with cannoli.' },
      },
      {
        title: 'The Sauce',
        emoji: '🌹',
        topics: ['family'],
        beats: [
          { them: "The Morettis signed a truce this morning. Over espresso. Very civilized. Nonna brokered it. She's terrifying. Anyway, I have the night off. Meet me in the kitchen after close?" },
          { them: "Just us. Aprons on. Nonna gave me permission to do something nobody outside the family has ever done. I'm teaching you the sauce." },
          { choices: [
            { tone: 'sweet', text: "{name}. The sauce? Are you sure?", reply: "I've never been more sure of anything. Nonna said 'that one is family.' She meant you." },
            { tone: 'witty', text: "Do I need to sign an NDA? Swear on the wooden spoon?", reply: "Swear on the spoon. Hand on the handle. Repeat after me: 'I will never tell Uncle Sal.' He doesn't know it either." },
            { tone: 'bold',  text: "Teach me. And don't leave anything out.", reply: "Nothing left out. Garlic first. Then the secret. Then I kiss you while it simmers. That's step three." },
          ] },
          { them: "It's simmering. You know the secret now. Never text it. Phones can be read. Spoons can't." },
          { choices: [
            { tone: 'sweet', text: "I'll guard it with my life. And you, too.", reply: "Then we guard each other. That's the whole family business, really. The rest is just marinara." },
            { tone: 'witty', text: "So all this time, the most dangerous secret in your family was... that?", reply: "Yes. Ninety years of rumors, and it's that. Don't tell the Morettis. They'd be so disappointed." },
            { tone: 'bold',  text: "Turn the heat down. Come here.", reply: "Heat down. Coming. Nonna says a watched pot never boils. Lucky I'm not watching it." },
          ] },
          { them: "I've spent my whole life guarding things. Recipes, restaurants, people. You're the first thing I wanted to guard by letting you in." },
        ],
        keepsake: { title: 'The Sauce', text: "{name} taught you the family's most guarded secret. It was the sauce all along." },
        ending: {
          close: "So. Sundays at Nonna's, Fridays at Table Nine, and the sauce, forever, between us. I'd burn the whole city down for you. Lucky for the city, I'd rather cook for you. 🌹",
          apart: "Whatever you decide, you know the sauce. That makes you family, whether you're at the table or not. Nonna's orders. And mine.",
        },
      },
    ],
  },

  /* ---------------- MC Member ---------------- */
  { type: 'biker', creature: 'MC Member', emoji: '🏍️', age: 35, archetype: 'adventurous',
    hobbies: ['travel', 'cooking', 'music'], venue: 'coffee', colors: ['#1f1a17', '#a4472b'], favGift: 'vinyl',
    job: 'VP, Gravel Saints MC', bio: 'VP of a motorcycle club. Leather jacket, long roads, loyal for life. Someone keeps leaving lemon bars at the clubhouse. No idea who.',
    opener: "Hey. I don't do small talk, but I do long rides and good coffee. The truck stop on Route 9 has the best pie in the state. Thoughts? 🏍️",
    chat: {
      openerReplies: [
        { tone: 'sweet', text: "Long rides and good coffee sound perfect. I'd love to try that pie. 🏍️" },
        { tone: 'witty', text: "Bold claim about the pie. I'll need to verify it personally." },
        { tone: 'bold',  text: "Thoughts? Pick me up and I'll tell you over a slice." },
      ],
      hobbyReplies: [
        { tone: 'sweet', text: "It's my open road. Where I go to feel free for a while." },
        { tone: 'witty', text: "I'm into it the way you're into that pie. Seriously." },
        { tone: 'bold',  text: "Enough to keep up with you. Try me." },
      ],
      question: {
        text: "Open road, no plan, full tank. Which way are we heading?",
        choices: [
          { tone: 'sweet', text: "Toward the coast. I want to watch the waves with you." },
          { tone: 'witty', text: "Wherever the next pie is. I have priorities." },
          { tone: 'bold',  text: "Doesn't matter. I'm riding with you." },
        ],
      },
    },
    variants: {
      male:      { name: 'Deacon', pronouns: 'he/him',
        look: { top: 'sides', hairColor: '2c1b18', skinColor: '614335', facialHair: 'beardMajestic', facialHairProbability: '100', clothing: 'shirtVNeck', clothesColor: '262e33' } },
      female:    { name: 'Zora', pronouns: 'she/her',
        look: { top: 'fro', hairColor: '2c1b18', skinColor: 'ae5d29', clothing: 'graphicShirt', clothingGraphic: 'skullOutline', clothesColor: '262e33' } },
      nonbinary: { name: 'Jules', pronouns: 'they/them',
        look: { top: 'shavedSides', hairColor: 'c93305', skinColor: 'ffdbb4', accessories: 'kurt', accessoriesProbability: '100', clothing: 'shirtVNeck', clothesColor: '4a3728' } },
    },
    stories: [
      {
        title: 'The Lemon Bar Mystery',
        emoji: '🍋',
        topics: [],
        beats: [
          { them: "Weird week at the clubhouse. Somebody keeps leaving lemon bars in the kitchen. Every Friday. Nobody knows who. The guys are losing their minds." },
          { them: "Moose thinks it's a ghost. Patch thinks it's a loyalty test. Augie, our president, ate eleven and called an emergency meeting about it." },
          { choices: [
            { tone: 'sweet', text: "That's kind of adorable. Whoever it is clearly loves those guys.", reply: "Yeah. Whoever it is. Probably does. Probably wouldn't want it getting out, though. Hypothetically." },
            { tone: 'witty', text: "Eleven lemon bars and an emergency meeting. Your club has priorities.", reply: "Brotherhood, loyalty and dessert. In that order. Some weeks the order changes." },
            { tone: 'bold',  text: "It's you. You're the lemon bar bandit. Admit it.", reply: "...I'll neither confirm nor deny. But if you tell Moose, I'm denying it in front of the whole club." },
          ] },
          { them: "Okay. Between us. It's me. My grandma's recipe. I bake at 5am before anyone's up. A VP has a reputation. The reputation does not include powdered sugar." },
          { choices: [
            { tone: 'sweet', text: "Your secret's safe. And honestly, it makes me like you more.", reply: "Yeah? I wasn't sure. Most people want the leather and the attitude. Not the oven mitts." },
            { tone: 'witty', text: "A tough biker in oven mitts. I need a photo. For leverage.", reply: "Absolutely not. The mitts have little cherries on them. That photo would end me." },
            { tone: 'bold',  text: "Save me one on Friday. I'll ride out to get it.", reply: "You'd ride out for a lemon bar? Okay. Friday. I'll hide one in the freezer behind the ice. Nobody looks there." },
          ] },
          { them: "Three years and nobody figured it out. You did it in a day. I'm keeping an eye on you. In a good way. 🍋" },
        ],
        keepsake: { title: 'The Lemon Bar Bandit', text: '{name} confessed to the clubhouse lemon bar mystery. Your lips are sealed. Powdered sugar too.' },
      },
      {
        title: 'Church',
        emoji: '🔥',
        topics: ['family'],
        beats: [
          { them: "Club barbecue Saturday. Every Saint, every partner, a few kids, and Augie's terrible playlist. I want you there. If you want to be." },
          { them: "Heads up: we call the weekly meeting 'church.' It's not religious. It's mostly arguing about the bar tab and who borrowed whose wrench." },
          { choices: [
            { tone: 'sweet', text: "I'd love to meet your family. They sound like a lot of heart.", reply: "They are. Loud heart. Smoky heart. Augie already asked if you like ribs. That's how he says hello." },
            { tone: 'witty', text: "So church is an hour of arguing about wrenches. Is there a sermon?", reply: "The sermon is Patch yelling 'put it BACK where you FOUND it.' Very moving. Some people cry." },
            { tone: 'bold',  text: "I'm in. Put me on the grill. I'll out-cook every Saint there.", reply: "On the grill at your first barbecue? Augie's going to love you or fight you for the tongs. Both, probably." },
          ] },
          { them: "Augie just pulled me aside. Asked if {theyre} 'good people.' That's the only question he's ever asked about anyone. It matters more than anything on the road." },
          { choices: [
            { tone: 'sweet', text: "Tell him I'll try to deserve the question.", reply: "I told him. He nodded slow. That's Augie for 'yeah.' Moose fist-bumped me. Don't tell anyone I'm smiling." },
            { tone: 'witty', text: "Tell him I'm good people, mediocre at darts, excellent at ribs.", reply: "He laughed. Out loud. Augie doesn't laugh. Patch dropped his ribs. Historic day for the Saints." },
            { tone: 'bold',  text: "Tell him I'll prove it. I'm riding in with you.", reply: "On my bike? With me? In front of everyone? ...Yeah. Yeah, okay. The spare helmet's yours." },
          ] },
          { them: "I was seventeen when they found me sleeping behind a gas station. They gave me a jacket and a bunk and never asked for anything back. That's family. I'd like you to meet it properly." },
        ],
        keepsake: { title: 'Good People', text: "Augie asked if you were 'good people,' and the whole Gravel Saints decided you were." },
      },
      {
        title: 'Bad Blood',
        emoji: '⚡',
        topics: ['danger'],
        beats: [
          { them: "Heads up. The Hollow Kings rolled into town. Old beef between our clubs, older than me. Augie's calling everybody in tonight. I'm VP. I have to be there." },
          { them: "I don't want you worrying, but I won't lie to you either. It'll probably be a lot of standing in a parking lot looking tough. Probably." },
          { them: "The clubhouse is the safest place in town tonight. The door's open if you want it, and Moose's mom is making chili. Or stay home and I text you every hour. You choose. Either one is right." },
          { choices: [
            { tone: 'sweet', text: "I'll stay home. Text me every hour. I mean it. Even if it's just a thumbs up.", reply: "Every hour. Thumbs up at minimum. Full sentences if I'm feeling brave." },
            { tone: 'witty', text: "Clubhouse. Moose's mom and I will judge the chili and the parking lot.", reply: "She's going to love you. Her chili is legendary. Stay away from the green jar." },
            { tone: 'bold',  text: "I'll be at the clubhouse. And when you're done, you come straight back to me.", reply: "Straight back. No detours. I promise." },
          ] },
          { them: "Done. Nobody's in the hospital. A few egos are. Turns out the whole thing was about a bike that went missing in 1998. Augie gave it back. Everybody shook hands. Mostly." },
          { them: "Can I tell you something? Standing in that lot, all I could think about was getting back to you. I've never had something to get back to that wasn't the club." },
          { choices: [
            { tone: 'sweet', text: "You do now. I'll always be glad when you make it back.", reply: "That's... yeah. Okay. I had to take my helmet off for that one." },
            { tone: 'witty', text: "A whole biker standoff over a bike from 1998. Your world is ridiculous and I love it.", reply: "It was a really nice bike. Chrome. Candy red. Still. Ridiculous. You're right. Come here." },
            { tone: 'bold',  text: "Then stop at my place next time. Every time.", reply: "Every time? You'd be the first light I see coming home. I'd ride faster. Legally. Mostly." },
          ] },
          { them: "The brotherhood's always been everything. It still is a lot. But there's a space on the back of my bike that's had your name on it for a while. No pressure." },
        ],
        keepsake: { title: 'Every Hour', text: '{name} spent a tense night in a parking lot thinking about getting back to you, and told you so.' },
      },
      {
        title: 'Open Road',
        emoji: '🏍️',
        topics: [],
        beats: [
          { them: "Augie gave me a week off. First one in six years. I want to ride the coast road with you. Three days, two motels, one diner with a giant fiberglass shrimp." },
          { them: "And before we go: I told the club. About the lemon bars. All of it. Moose cried. Augie asked for the recipe. My reputation is in ruins and I've never felt lighter." },
          { choices: [
            { tone: 'sweet', text: "{name}! I'm so proud of you. Now they get to know the real you.", reply: "They do. Augie hugged me. Hard. Said he always wondered why I smelled like lemons on Fridays." },
            { tone: 'witty', text: "So the Lemon Bar Bandit has been unmasked. How's the street cred?", reply: "Gone. Completely. Patch calls me 'Sugar' now. I've accepted it. I've made my peace." },
            { tone: 'bold',  text: "Pack light. I'm taking the window seat. I mean the back of the bike.", reply: "The back of the bike, then. The spare helmet's got something painted on it now. You'll see." },
          ] },
          { them: "Saturday morning. My bike, your helmet. It's got a little lemon painted on the side, next to your name. Only if you want it. You can always say no to the lemon." },
          { choices: [
            { tone: 'sweet', text: "A lemon and my name. That's the best gift I've ever gotten.", reply: "Painted it myself at 5am. Same time I bake. Turns out that's when I do all my soft stuff." },
            { tone: 'witty', text: "A lemon? So I'm officially an accomplice to the bandit?", reply: "Partner in crime. The only crime is powdered sugar. Hop on." },
            { tone: 'bold',  text: "Kiss me, then hand me the helmet. Let's ride.", reply: "Kiss first. Then helmet. Then the coast. Safety's very important to me. So are you." },
          ] },
          { them: "Coast road, sunset, you holding on. I've ridden a hundred thousand miles. This is the first time I didn't want to get anywhere. I just wanted to keep going. 🏍️" },
        ],
        keepsake: { title: 'The Lemon Helmet', text: '{name} painted a lemon and your name on the spare helmet, then took you down the coast road.' },
        ending: {
          close: "So. Friday lemon bars, Saturday church, Sunday rides, and you on the back, any road you want. The Saints already saved you a seat. I saved you the rest of it. 🍋",
          apart: "Wherever you ride next, that helmet's still yours. Lemon and all. You got the toughest Saint in the club to bake in public. I won't forget it.",
        },
      },
    ],
  },

  /* ---------------- Outlaw ---------------- */
  { type: 'outlaw', creature: 'Outlaw', emoji: '🤠', age: 30, archetype: 'witty',
    hobbies: ['travel', 'movies', 'hiking'], venue: 'movies', colors: ['#3d2314', '#c8913a'], favGift: 'getaway',
    job: 'Freelance redistributor', bio: 'Wanted in three states for returning things to their rightful owners. Always one town ahead. Great at goodbyes. Working on hellos.',
    opener: "Howdy. Before you look me up: the poster's a terrible likeness and the bounty's mostly flattering. Coffee? I'm in town till Thursday. 🤠",
    chat: {
      openerReplies: [
        { tone: 'sweet', text: "Coffee sounds nice. I'll go by what you tell me, not the poster. 🤠" },
        { tone: 'witty', text: "Mostly flattering? Now I really need to see this poster." },
        { tone: 'bold',  text: "Thursday, huh? Then let's not waste a single day." },
      ],
      hobbyReplies: [
        { tone: 'sweet', text: "It's my way of slowing down. Even you'd need that sometimes." },
        { tone: 'witty', text: "Fully committed. You could put my face on a poster for it." },
        { tone: 'bold',  text: "Enough to drag you along next time you're in town." },
      ],
      question: {
        text: "If you had to skip town tonight, what's the one thing you'd pack?",
        choices: [
          { tone: 'sweet', text: "Photos of the people I love. Maybe one of you, soon." },
          { tone: 'witty', text: "Snacks. Running away is easier on a full stomach." },
          { tone: 'bold',  text: "Nothing. I'd just ask you to save me a seat." },
        ],
      },
    },
    variants: {
      male:      { name: 'Hollis', pronouns: 'he/him',
        look: { top: 'hat', hairColor: 'b58143', skinColor: 'edb98a', facialHair: 'moustacheFancy', facialHairProbability: '100', clothing: 'shirtVNeck', clothesColor: '7a3e1d' } },
      female:    { name: 'Lupe', pronouns: 'she/her',
        look: { top: 'longButNotTooLong', hairColor: '2c1b18', skinColor: 'd08b5b', accessories: 'sunglasses', accessoriesProbability: '100', clothing: 'shirtScoopNeck', clothesColor: '8b2e16' } },
      nonbinary: { name: 'Rio', pronouns: 'they/them',
        look: { top: 'shaggyMullet', hairColor: 'd6b370', skinColor: '614335', clothing: 'collarAndSweater', clothesColor: 'a0522d' } },
    },
    stories: [
      {
        title: 'Wanted',
        emoji: '📜',
        topics: ['danger'],
        beats: [
          { them: "Funny story. My new wanted poster just went up at the post office. $50,000, which is flattering. The sketch, though. They gave me eyebrows like two caterpillars in an argument." },
          { them: "For the record, I don't hurt people. I take things back from billionaires who took them first. Pension funds. Paintings. One very sad orphanage's piano." },
          { choices: [
            { tone: 'sweet', text: "That's honestly kind of heroic. Is the piano okay?", reply: "Tuned and back in the rec room. The kids play 'Chopsticks' on it daily. Worst song. Best song." },
            { tone: 'witty', text: "Fifty grand and they couldn't afford a better sketch artist?", reply: "I know! The billionaire funding it spent the rest on a yacht named after himself. Twice." },
            { tone: 'bold',  text: "Send me the poster. I'm framing it.", reply: "You'd hang a wanted poster of me on your wall? That's either romantic or evidence. I love it." },
          ] },
          { them: "I don't stay anywhere long. One town ahead of the law, that's the rule. But I'm in yours till Thursday. Seems a waste not to spend it on somebody worth it." },
          { choices: [
            { tone: 'sweet', text: "Then let's not waste it. Coffee tomorrow?", reply: "Coffee tomorrow. I'll be the one in the back booth, trying not to look like a poster." },
            { tone: 'witty', text: "Till Thursday. So you're my summer fling, but on a deadline.", reply: "A very tight deadline. Thursday at noon, I ride. But a lot can happen by Thursday." },
            { tone: 'bold',  text: "Thursday's a long way off. Let's start tonight.", reply: "Tonight. The drive-in's showing an old western. I'll bring popcorn. I won't steal it. Probably." },
          ] },
          { them: "Most people hear 'outlaw' and either run or ask for a cut. You asked about the piano. I'm noticing. 🤠" },
        ],
        keepsake: { title: 'Caterpillar Eyebrows', text: "{name}'s wanted poster gives {cthem} caterpillar eyebrows, and you wanted to frame it anyway." },
      },
      {
        title: 'Mile Marker 88',
        emoji: '🥧',
        topics: [],
        beats: [
          { them: "Day off. No jobs, no aliases, no looking over my shoulder. Just a diner at mile marker 88 with peach pie worth getting caught for. Come with me?" },
          { them: "And talk to me about you for a change. Everybody asks about the legend. Nobody asks if the legend's had breakfast. Tell me something nobody knows about you." },
          { choices: [
            { tone: 'sweet', text: "I'll tell you anything. But first: have you had breakfast?", reply: "Not since Tuesday, technically. Pie counts. Order two slices. One's for asking." },
            { tone: 'witty', text: "Something nobody knows? I once returned a library book eleven years late. We're basically colleagues.", reply: "Eleven years? You're worse than me. I return things within the week. Respect, though." },
            { tone: 'bold',  text: "I'll tell you everything. On the drive back. Windows down.", reply: "Windows down, then. You talk, I'll drive. I'm a very good listener at sixty miles an hour." },
          ] },
          { them: "The waitress here, Dot, has known me ten years. Never once asked. Just refills my coffee and slips me the corner slice. Every town I pass through, I find one person like that." },
          { choices: [
            { tone: 'sweet', text: "I'd like to be that for you. In this town.", reply: "...You already are. I just didn't want to say it first. Dot is giving me a very knowing look." },
            { tone: 'witty', text: "And here I thought I was special. You've got a Dot in every town.", reply: "One Dot per town. But you're the only one I've told about the Dots. That's gotta count." },
            { tone: 'bold',  text: "Then stop running for a day. Just one. Stay here with me.", reply: "One day. No running. Hardest thing anybody's ever asked me. ...Okay. Order more pie." },
          ] },
          { them: "I've had a hundred breakfasts in a hundred towns. This is the one I'll remember. 🥧" },
        ],
        keepsake: { title: 'Mile Marker 88', text: '{name} spent a day off with you over peach pie, and for once nobody looked over a shoulder.' },
      },
      {
        title: 'The Job',
        emoji: '🗝️',
        topics: ['danger'],
        beats: [
          { them: "I've got a job tonight. Thaddeus Crane, the billionaire who drained the cannery workers' pension. He keeps the receipts framed in his office, like trophies. I'm taking them back. To a newspaper." },
          { them: "I'm telling you because I'm done keeping things from you. You don't have to be part of it. You can say 'be careful' and go to bed. That's a real option. I'd understand." },
          { choices: [
            { tone: 'sweet', text: "Be careful. And text me when you're out. I'll be up anyway.", reply: "I'll text the second I'm out. Promise. Leave the porch light on. Figure of speech. Unless you have one." },
            { tone: 'witty', text: "Just tell me it involves a very dramatic rope at some point.", reply: "No rope. Mostly a borrowed clipboard and a very boring tie. Heists are ninety percent clipboards." },
            { tone: 'bold',  text: "I'll be waiting at Dot's with two coffees. Come straight to me.", reply: "Two coffees at Dot's. Best getaway plan I've ever had. I'll be there by two." },
          ] },
          { them: "It's done. The receipts are on an editor's desk. Crane's lawyers are panicking in four time zones. And there's a sheriff's car parked outside my motel. So. Change of plans." },
          { them: "I have to leave town tonight. The rule. One town ahead. But for the first time in my life, I don't want to go. Tell me what you want. I'll listen." },
          { choices: [
            { tone: 'sweet', text: "Go somewhere safe. Then come back to me. I'll wait.", reply: "Then I'll come back. I've never said that to anybody. Feels like the bravest thing I've ever done." },
            { tone: 'witty', text: "Send me a postcard from every town. With a worse sketch of you each time.", reply: "Deal. One postcard per town. I'll draw my own eyebrows. They'll be even worse. Collect them all." },
            { tone: 'bold',  text: "Pick a town. Tell me which one. I'll meet you there Sunday.", reply: "Sunday. Little place called Marrow Creek. There's a drive-in and no sheriff. I'll save you a spot." },
          ] },
          { them: "My whole life I've been one town ahead. Now I'm going to spend the whole drive thinking about the one behind me. 🌙" },
        ],
        keepsake: { title: 'One Town Ahead', text: '{name} took back the cannery pension, then asked what you wanted before leaving town.' },
      },
      {
        title: 'Last Town',
        emoji: '🤠',
        topics: [],
        beats: [
          { them: "News. Crane's been indicted. Front page. And guess who withdrew the bounty? He did. Turns out it's hard to fund a manhunt from a courtroom." },
          { them: "So I'm not wanted anymore. Legally. Personally, I'm hoping I'm still very wanted. I'm at the drive-in in Marrow Creek. Old western on the screen. Two seats on the hood of my truck." },
          { choices: [
            { tone: 'sweet', text: "{name}! You're free. How does it feel?", reply: "Strange. Light. Like taking off boots after a long ride. Mostly it feels like I can finally stay." },
            { tone: 'witty', text: "Not wanted anymore? Tragic. Your poster was my favorite piece of art.", reply: "Good news: I took one on the way out. Very last heist. It's in the truck. For you." },
            { tone: 'bold',  text: "I'm coming. Save me the hood of the truck.", reply: "Already saved. Blanket's down. Popcorn's legally purchased. Receipt and everything." },
          ] },
          { them: "Here. The last wanted poster of me in existence. I fixed it. Drew new eyebrows. And I wrote across the bottom: 'WANTED: Here. For as long as you'll have me.'" },
          { choices: [
            { tone: 'sweet', text: "That's the most romantic piece of evidence I've ever seen.", reply: "Frame it. Hang it. Tell people it's original art. It's my best work, and I once returned a Vermeer." },
            { tone: 'witty', text: "The eyebrows are still arguing. They're just arguing more lovingly now.", reply: "That's growth. That's character development. Only took me thirty years and a pension fund." },
            { tone: 'bold',  text: "Stay, then. Right here. And kiss me before the credits.", reply: "Staying. Kissing you. The cowboy on screen is riding off into the sunset. Couldn't be me. Not anymore." },
          ] },
          { them: "Thirty years of one town ahead. Turns out the whole time I was just looking for one worth stopping in. 🤠" },
        ],
        keepsake: { title: 'WANTED: Here', text: '{name} gave you the last wanted poster, with fixed eyebrows and a brand-new reward line.' },
        ending: {
          close: "So. No more running. A little place near the drive-in, Dot's pie on Sundays, and a poster on the wall that finally tells the truth. I'm wanted here. That's the only legend I care about now. 🤠",
          apart: "Wherever I end up, I'll send a postcard. Terrible sketch, worse eyebrows. You were the town I didn't want to leave. That's legend enough for me.",
        },
      },
    ],
  },

  /* ---------------- Bodyguard ---------------- */
  { type: 'guard', creature: 'Bodyguard', emoji: '🕶️', age: 32, archetype: 'witty',
    hobbies: ['fitness', 'books', 'animals'], venue: 'park', colors: ['#0e1a33', '#3c5a8a'], favGift: 'latte',
    job: 'Executive protection specialist', bio: 'Private protection. Sees every exit, says very little. Currently on assignment. Strictly professional. Strictly.',
    opener: "Hello. I'm the agent assigned to you. Before anything else: you're safe, and you can ask me anything. I'll be standing slightly to your left. 🕶️",
    chat: {
      openerReplies: [
        { tone: 'sweet', text: "Thank you. I feel safer already. Can I ask how you take your coffee? 🕶️" },
        { tone: 'witty', text: "Slightly to my left. Noted. I'll try not to walk into you." },
        { tone: 'bold',  text: "Slightly to my left? You're welcome to stand a little closer." },
      ],
      hobbyReplies: [
        { tone: 'sweet', text: "It's how I unwind. You should try it, you look like you need a break." },
        { tone: 'witty', text: "It's on my threat assessment. Very dangerous to my free time." },
        { tone: 'bold',  text: "Enough that I'd show you. Strictly professional, of course. 😉" },
      ],
      question: {
        text: "Professional question. Off the clock, what's your idea of a perfect quiet evening?",
        choices: [
          { tone: 'sweet', text: "Takeout, a movie, and someone I trust nearby." },
          { tone: 'witty', text: "Doing absolutely nothing. Please file it as a security measure." },
          { tone: 'bold',  text: "One spent with you, off duty. I want to meet you without the earpiece." },
        ],
      },
    },
    variants: {
      male:      { name: 'Idris', pronouns: 'he/him',
        look: { top: 'shortRound', hairColor: '2c1b18', skinColor: '614335', facialHair: 'beardLight', facialHairProbability: '100', accessories: 'sunglasses', accessoriesProbability: '100', clothing: 'blazerAndShirt', clothesColor: '262e33' } },
      female:    { name: 'Ingrid', pronouns: 'she/her',
        look: { top: 'bun', hairColor: 'ecdcbf', skinColor: 'ffdbb4', accessories: 'wayfarers', accessoriesProbability: '100', clothing: 'blazerAndShirt', clothesColor: '1b2a4a' } },
      nonbinary: { name: 'Quinn', pronouns: 'they/them',
        look: { top: 'theCaesar', hairColor: '2c1b18', skinColor: 'fd9841', accessories: 'sunglasses', accessoriesProbability: '100', clothing: 'blazerAndSweater', clothesColor: '262e33' } },
    },
    stories: [
      {
        title: 'Rule One',
        emoji: '🕶️',
        topics: ['danger'],
        beats: [
          { them: "Status update: building's clear, car's checked, and the coffee shop downstairs uses an irresponsible amount of foam. Your codename is Bluebird. The agency picks them. Don't ask." },
          { them: "Your file says 'credible threat, low detail.' My job is to keep it low detail. You live your life. I make sure it stays boring. Boring is the goal." },
          { choices: [
            { tone: 'sweet', text: "Thank you. Honestly, having you around makes me feel a lot calmer.", reply: "Good. That's the job. ...It's also nice to hear. Off the record." },
            { tone: 'witty', text: "Bluebird? I was hoping for something cooler. Like 'Thunder.' Or 'The Asset.'", reply: "Thunder was taken by a senator's poodle. Bluebird is a very respectable codename. Tweet responsibly." },
            { tone: 'bold',  text: "If boring's the goal, you're failing. You're the least boring thing in my life.", reply: "Noted. Logging that under 'things I shouldn't find charming.' The list is getting long." },
          ] },
          { them: "For transparency: I have a rulebook. Rule one is 'don't fall for the client.' It's laminated. I've never needed to look at it twice." },
          { choices: [
            { tone: 'sweet', text: "I'd never want to get you in trouble. I'll be a very respectful client.", reply: "You're already more considerate than most. Which, unfortunately, is not helping with rule one." },
            { tone: 'witty', text: "What's rule two? 'Don't let the client steal your sunglasses'?", reply: "Rule two is 'always know the exits.' Rule fourteen, as of today, is 'guard the sunglasses.' Thanks." },
            { tone: 'bold',  text: "You said 'never needed to.' Past tense. Interesting.", reply: "...I'm not answering that. I'm checking a perimeter. Very professionally. Goodnight, Bluebird." },
          ] },
          { them: "Door's locked. Like we agreed, I'm in the car outside until relief arrives at six. You don't need to do anything. Sleep. I've got this. 🕶️" },
        ],
        keepsake: { title: 'Bluebird', text: '{name} gave you a codename, a laminated rulebook, and one very professional goodnight.' },
      },
      {
        title: 'Off Duty',
        emoji: '🐕',
        topics: [],
        beats: [
          { them: "The agency gave me a mandatory day off. Agent Okonkwo is covering you. She's excellent. You won't even notice her. That's how you know." },
          { them: "I don't really know what to do with a day off. So I'm at the park with Pretzel. She's a retired racing greyhound. She's afraid of pigeons. And leaves. And some breezes." },
          { choices: [
            { tone: 'sweet', text: "Pretzel sounds perfect. Can I meet her? Only if you want company.", reply: "She'd like that. So would I. Bench by the fountain. She's the one hiding behind me from a leaf." },
            { tone: 'witty', text: "A bodyguard with a dog who's scared of leaves. Who's guarding whom?", reply: "Mutual protection. I handle threats. She handles naps. It's a very balanced partnership." },
            { tone: 'bold',  text: "I'm coming to the park. You're off duty, so rule one doesn't apply.", reply: "That's... not how rules work. But it's a very good argument. Bench by the fountain." },
          ] },
          { them: "Pretzel put her head in your lap and fell asleep. She doesn't do that. I've had her a year. She sleeps facing the door. Like me." },
          { choices: [
            { tone: 'sweet', text: "Maybe she knows she's safe. Maybe you can feel that too, sometimes.", reply: "...Sometimes. Right now, actually. Strange feeling. Not bad." },
            { tone: 'witty', text: "So I'm officially dog-approved. Does that override the laminated rulebook?", reply: "Dog approval isn't in the rulebook. I checked. It's a loophole. I'm concerned by how much I like it." },
            { tone: 'bold',  text: "You should take more days off. With me.", reply: "I should. I'm going to request one. For a non-work reason. First time in eight years." },
          ] },
          { them: "I spend every day watching for what could go wrong. Today I just watched you laugh at a greyhound. Better view. 🐕" },
        ],
        keepsake: { title: 'Pretzel', text: "On {name}'s day off, {ctheir} greyhound, who's scared of leaves, fell asleep in your lap." },
      },
      {
        title: 'Credible Threat',
        emoji: '🚨',
        topics: ['danger'],
        beats: [
          { them: "Bluebird, I need you to listen. The same car has passed your building three times. I've called it in. Police are on the way. You're not in danger right now. I'm making sure of that." },
          { them: "I'd like to move you to the safe apartment across town until this is resolved. Your choice. If you'd rather stay, I stay with you and we lock down here. I won't move you without a yes." },
          { choices: [
            { tone: 'sweet', text: "I trust you. Let's go to the safe apartment.", reply: "Thank you. Grab your charger and one comfort thing. I'll be right beside you the whole way." },
            { tone: 'witty', text: "Okay, but I'm bringing my pillow and you can't judge it.", reply: "No judgment. Rule nine: never judge the client's pillow. I just made that one up. It's real now." },
            { tone: 'bold',  text: "I'm staying. My home. But you stay with me.", reply: "Then we stay. I'll take the chair by the door. You take the couch. Nobody gets past me." },
          ] },
          { them: "It's over. Police stopped the car two streets away. He's in custody. The threat's closed. You were very brave. You also fell asleep mid-sentence. Both count." },
          { them: "I need to report something. Tonight, when that car came back, I didn't think like a professional. I just thought: not {them}. Not {them}. I've broken rule one. Badly. I'm sorry." },
          { choices: [
            { tone: 'sweet', text: "Don't be sorry. I broke it too. A while ago.", reply: "...Okay. I need a second. I'm going to stand very still and look at the exits. Emotionally." },
            { tone: 'witty', text: "To be fair, rule one was never going to survive Pretzel.", reply: "Pretzel was a co-conspirator. Clearly. I'll be filing a report. Against the dog." },
            { tone: 'bold',  text: "Good. That rule was ridiculous.", reply: "It's an excellent rule. For other people. Apparently not for me. Not with you." },
          ] },
          { them: "Agency policy says I have to report it, and they may reassign me. I'll do whatever keeps you safest. But I'd like to know what you want. It matters to me." },
        ],
        keepsake: { title: 'Rule One, Broken', text: 'The night the threat came close, {name} asked before moving you, then confessed to breaking rule one.' },
      },
      {
        title: 'Off the Clock',
        emoji: '🌃',
        topics: [],
        beats: [
          { them: "Update: I reported it. The threat's in custody, so the agency closed your case. I'm officially off your detail. Which means, officially, you're not my client anymore." },
          { them: "Which means rule one no longer applies. So, as a private citizen with no professional obligations: would you like to have dinner with me? You can say no. I'll still make sure you get home safe. Out of habit." },
          { choices: [
            { tone: 'sweet', text: "Yes. A hundred times yes.", reply: "One yes was plenty. A hundred is overwhelming. I'm writing all of them down anyway." },
            { tone: 'witty', text: "Are you asking as an agent or as a person? Show me your badge.", reply: "No badge. Just me. In jeans. I don't know what to do with my hands without an earpiece." },
            { tone: 'bold',  text: "Dinner. Then you walk me home. Then you kiss me at the door.", reply: "That's a full itinerary. I've reviewed it. I approve every stop. Especially the last one." },
          ] },
          { them: "Dinner was perfect. We're at your door. I checked the street out of habit. Sorry. Old rules. I've got one new one, though, if you'll let me." },
          { choices: [
            { tone: 'sweet', text: "Tell me the new rule.", reply: "Rule one, revised: fall for Bluebird. Already in full compliance. It's laminated." },
            { tone: 'witty', text: "Is it 'always stand slightly to Bluebird's left'?", reply: "That's rule two now. Rule one is 'fall for Bluebird.' Already in compliance. Fully." },
            { tone: 'bold',  text: "Forget the rules. Kiss me.", reply: "Rules forgotten. Perimeter ignored. Just this once. Come here, Bluebird." },
          ] },
          { them: "Eight years of watching every exit. Tonight's the first night I didn't want to find one. 🕶️" },
        ],
        keepsake: { title: 'Rule One, Revised', text: 'Off duty and off the clock, {name} rewrote rule one, just for you.' },
        ending: {
          close: "So, Bluebird. Park days with Pretzel, days off on purpose, and me, slightly to your left, for as long as you'll have me. Rule one, revised, permanently. 🕶️",
          apart: "Whatever you decide, you're the safest I've ever felt while completely off guard. I'll keep the rulebook. And if you ever need someone watching the exits, just ask.",
        },
      },
    ],
  },

    /* ---------------- Retired Assassin ---------------- */
    { type: 'assassin', creature: 'Retired Assassin', emoji: '🗡️', age: 33, archetype: 'sweet',
      hobbies: ['art', 'animals', 'cooking'], venue: 'coffee', colors: ['#1f1c2c', '#928dab'], favGift: 'plant',
      job: 'Florist', bio: 'Florist. Retired from a previous career. Very calm. Always sits facing the door. Ask me what your bouquet means.',
      opener: "Hello. I own a flower shop. People say I'm intense over text. I'm working on it. This is me working on it. 🌷",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "You're doing great. Intense is fine. I like a florist who means it. 🌷" },
          { tone: 'witty', text: "Intense how? Too many exclamation points, or too few?" },
          { tone: 'bold',  text: "Intense works for me. Tell me which flowers you'd pick for me." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's my calm place. A bit like your flower shop, I bet." },
          { tone: 'witty', text: "Into it with laser focus. You'd respect it." },
          { tone: 'bold',  text: "Enough to show you sometime. You can take the seat facing the door." },
        ],
        question: {
          text: "Every flower means something. If I made you a bouquet, what should it say?",
          choices: [
            { tone: 'sweet', text: "That someone thought about me today." },
            { tone: 'witty', text: "'Sorry I'm late.' It's my most useful message." },
            { tone: 'bold',  text: "'Let's do this again.' And then we should." },
          ],
        },
      },
      variants: {
        male:      { name: 'Silas', pronouns: 'he/him',
          look: { top: 'shortFlat', hairColor: '2c1b18', skinColor: 'edb98a', facialHair: 'beardLight', facialHairProbability: '100', clothing: 'collarAndSweater', clothesColor: '262e33' } },
        female:    { name: 'Sloane', pronouns: 'she/her',
          look: { top: 'straightAndStrand', hairColor: '2c1b18', skinColor: 'ffdbb4', clothing: 'blazerAndSweater', clothesColor: '3c4f5c' } },
        nonbinary: { name: 'Kit', pronouns: 'they/them',
          look: { top: 'shortRound', hairColor: '4a312c', skinColor: 'ae5d29', clothing: 'overall', clothesColor: '262e33' } },
      },
      stories: [
        {
          title: 'Wrong Order',
          emoji: '🌷',
          topics: [],
          beats: [
            { them: "Slow day at the shop. A man came in for 'whatever says sorry the fastest.' I sold him hyacinths and a pen to write a better card." },
            { them: "Small thing about me: I always sit facing the door. Old habit, from an old job. I'm out of that life. Now I'm in the tulip life." },
            { choices: [
              { tone: 'sweet', text: "The tulip life suits you. Can I bring you lunch at the shop?", reply: "Lunch. At the shop. I'll clear the counter. I don't usually let people behind the counter. I'll make an exception." },
              { tone: 'witty', text: "What was the old job? Professional door-watcher?", reply: "Something like that. Long hours. Terrible dental plan. The tulips pay worse, but they never call at 3am." },
              { tone: 'bold',  text: "Then I'll sit facing you. Someone should watch your back.", reply: "...That was a very efficient sentence. I read it four times. Fine. Thursday. You get the chair by the window." },
            ] },
            { them: "I notice things. You type 'haha' when you're being polite and 'HA' when you mean it. So far you've meant it twice. I'm keeping score." },
            { choices: [
              { tone: 'sweet', text: "That's kind of lovely, actually. What else have you noticed?", reply: "You ask questions back. Most people don't. It's my favorite thing about you so far. Don't tell the tulips." },
              { tone: 'witty', text: "Okay, that's unnerving. HA. There. Three.", reply: "Three. I'm writing it on the receipt pad. I'm smiling, by the way. You can't tell. It's very subtle." },
              { tone: 'bold',  text: "Notice this, then: I like you. Write that on a receipt.", reply: "Noted. Filed. Laminated. I need a minute in the walk-in fridge." },
            ] },
            { them: "I'm learning to be soft. Flowers help. So, apparently, do you. 🌷" },
          ],
          keepsake: { title: 'Facing the Door', text: "{name} told you {cthey} always sit facing the door, and you offered to watch {ctheir} back." },
        },
        {
          title: 'One Last Job',
          emoji: '🕴️',
          topics: ['danger', 'work'],
          beats: [
            { them: "A man in a very good coat came into the shop today. He didn't look at the flowers. People who don't look at the flowers aren't here for flowers." },
            { them: "Old colleague. He goes by Mr. Larkspur. He wants me for 'one last job.' There's always one last job. That's how they get you." },
            { them: "I said no. I wanted you to know. Not to worry you. Just because I don't want to keep things from you anymore." },
            { choices: [
              { tone: 'sweet', text: "Thank you for telling me. Are you okay?", reply: "Nobody's ever asked me that after a Larkspur visit. I'm okay. Better now. I made a very aggressive bouquet afterward. It helped." },
              { tone: 'witty', text: "Did you at least sell him something? Make him carry a fern out?", reply: "A peace lily. Full price. He had to hold it all the way to his car. Very undignified. My finest work this year." },
              { tone: 'bold',  text: "Want me to come by the shop tonight? Only if you want company.", reply: "I'd like that. I'll keep the lights on. Knock twice so I know it's you. ...That's a habit, not a code. Mostly." },
            ] },
            { them: "He'll try again. They always do. If you'd rather keep some distance from all this for a while, I'd understand. You get to choose how close you stand to my mess." },
            { choices: [
              { tone: 'sweet', text: "I choose close. Mess included.", reply: "...Okay. Close. I'll make room. I've never had to make room for anyone before. I'm good at learning." },
              { tone: 'witty', text: "Your mess comes with free flowers. I've had worse deals.", reply: "You have terrible standards and I'm very grateful for them." },
              { tone: 'bold',  text: "I'm not going anywhere. If he comes back, we face him together.", reply: "Together. Both of us facing the door. I'd like that more than I can say in a text." },
            ] },
            { them: "I spent years being whatever the job needed. Tonight I'm just a florist with someone to call. It's a very good night. 🌷" },
          ],
          keepsake: { title: 'The Peace Lily', text: "{name} turned down one last job and told you right away, because {cthey} didn't want secrets." },
        },
        {
          title: 'Forget-Me-Nots',
          emoji: '🎂',
          topics: ['family'],
          beats: [
            { them: "Odd question. When's your birthday? I'm asking because I realized nobody knows mine. I'm not sure I do either." },
            { them: "I grew up somewhere that picked one for me. A Tuesday in March. I don't think it was the real one. Nobody made a cake." },
            { them: "So I've never celebrated one. I just sell other people's birthday bouquets and pretend I'm not taking notes." },
            { choices: [
              { tone: 'sweet', text: "Then we pick one together. Any day you like. I'll make the cake.", reply: "Any day? That's a lot of power. The first day of spring. The shop smells best then. ...You'd make me a cake?" },
              { tone: 'witty', text: "Pick a day with good flower sales. A strategic birthday.", reply: "Valentine's Day, then. I'll be too busy to have feelings. ...No. That's a terrible plan. Help me pick." },
              { tone: 'bold',  text: "Today. Your birthday is today. I'm coming over with candles.", reply: "Today? It's a Wednesday. ...Fine. Wednesday birthdays exist. I'll put the kettle on. I'm not crying. The shop is humid." },
            ] },
            { them: "Mrs. Okafor from the bakery next door saw me smiling at my phone and asked if I'd 'finally met someone.' I said I was reading an invoice. She didn't believe me." },
            { choices: [
              { tone: 'sweet', text: "Tell her the truth. I'm worth more than an invoice.", reply: "I told her. She hugged me over the counter and knocked over a bucket of ranunculus. Worth it." },
              { tone: 'witty', text: "Tell her I'm a very romantic invoice.", reply: "She laughed so hard she had to sit down. She says you're 'a keeper, for an invoice.'" },
              { tone: 'bold',  text: "Tell her yes. And that I'm bringing cake for the whole street.", reply: "She's already baking a backup cake in case yours is bad. That's how she shows love. Apparently I have a family now. It's a street." },
            ] },
            { them: "Forget-me-nots mean 'remember me.' I always thought that was sad. With you it doesn't feel sad. It feels like a plan." },
          ],
          keepsake: { title: 'A Birthday, Finally', text: "{name} had never had a real birthday, so you picked one together." },
        },
        {
          title: 'Back to the Door',
          emoji: '🌹',
          topics: [],
          beats: [
            { them: "Dinner tonight. My treat. I booked a little place with candles and very slow service. I asked for the corner." },
            { them: "I'm here first. I'm sitting with my back to the door. On purpose. First time in eleven years. It feels like jumping off something." },
            { choices: [
              { tone: 'sweet', text: "{name}. That's huge. I'm on my way. Save me the seat facing you.", reply: "It's the only seat I care about. Hurry. The bread's here and I'm defending it badly." },
              { tone: 'witty', text: "Who's watching the door, then? The breadsticks?", reply: "The waiter. I've assessed him. He's very attentive. Mostly to the breadsticks." },
              { tone: 'bold',  text: "Good. Keep your eyes on me. I'll watch the door for both of us.", reply: "Deal. You watch the door, I'll watch you. I've been doing that for weeks. I'm just admitting it now." },
            ] },
            { them: "Phone just buzzed. The old number. I turned it face down. Whatever it is, it can find someone else. I'm busy. I'm on a date." },
            { choices: [
              { tone: 'sweet', text: "I'm proud of you. You chose this.", reply: "I chose this. I chose you. I'd like to keep choosing it, every time it rings." },
              { tone: 'witty', text: "Mr. Larkspur can leave a voicemail. With the peace lily.", reply: "He can tell it to the lily. Now. You have bread on your face. Hold still. ...There." },
              { tone: 'bold',  text: "Turn it off. Then lean across the table.", reply: "Off. Leaning. The candle's in the way. Moving the candle. Okay. Hi." },
            ] },
            { them: "I made you something. Tulips for new starts, forget-me-nots for the birthday, and one sprig of something you won't recognize. That one just means 'stay.' 🌷" },
          ],
          keepsake: { title: 'Back to the Door', text: "{name} sat with {ctheir} back to the door for the first time in years, so {cthey} could face you." },
          ending: {
            close: "Stay, then. Thursdays at the shop, Wednesday birthdays, and every dinner with my back to the door. You watch the door. I'll watch you. 🌹",
            apart: "Whatever you decide, you're the reason I learned to sit with my back to the door. That's yours forever. So is the chair by the window.",
          },
        },
      ],
    },

    /* ---------------- Shadow Prince ---------------- */
    { type: 'prince', creature: 'Shadow Prince', emoji: '👑', age: 27, archetype: 'adventurous',
      hobbies: ['books', 'music', 'hiking'], venue: 'bookstore', colors: ['#141e30', '#6a4c93'], favGift: 'book',
      job: 'Night-shift baker', bio: "Night-shift baker. Exiled heir of a kingdom you won't find on any map. Sworn never to lie, so don't ask unless you want the truth.",
      opener: "Good evening. I'm told one says 'hey.' Hey. I am bound by oath never to lie, so: your profile is the best thing I've seen all year. 👑",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "Hey. Honesty is the sweetest thing you could have opened with. 👑" },
          { tone: 'witty', text: "An oath never to lie? Quick: does this outfit make me look regal?" },
          { tone: 'bold',  text: "Best of the year? Then I'd better make it worth your while." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's where I feel at home. Maybe like your kingdom did for you." },
          { tone: 'witty', text: "I'd swear an oath to it. Unbreakable, like yours." },
          { tone: 'bold',  text: "Enough to share it with you. Truthfully." },
        ],
        question: {
          text: "You may ask me one question and I must answer truthfully. What do you ask?",
          choices: [
            { tone: 'sweet', text: "What's one thing you miss about home?" },
            { tone: 'witty', text: "What's actually in your bakery's most popular pastry?" },
            { tone: 'bold',  text: "What did you think when you first saw my picture?" },
          ],
        },
      },
      variants: {
        male:      { name: 'Corvin', pronouns: 'he/him', creature: 'Shadow Prince',
          look: { top: 'shaggy', hairColor: '2c1b18', skinColor: 'd08b5b', clothing: 'blazerAndShirt', clothesColor: '25557c' } },
        female:    { name: 'Saskia', pronouns: 'she/her', creature: 'Shadow Princess',
          look: { top: 'miaWallace', hairColor: '2c1b18', skinColor: '614335', clothing: 'blazerAndSweater', clothesColor: '262e33' } },
        nonbinary: { name: 'Lux', pronouns: 'they/them', creature: 'Shadow Heir',
          look: { top: 'curly', hairColor: 'e8e1e1', skinColor: 'edb98a', clothing: 'shirtScoopNeck', clothesColor: '3c4f5c' } },
      },
      stories: [
        {
          title: 'Just Weather',
          emoji: '🌑',
          topics: [],
          beats: [
            { them: "Forgive the hour. I bake bread through the night. Where I come from, dawn was more of a rumor. I still prefer the dark." },
            { them: "A warning, since honesty is required of me: my shadows sometimes move on their own. If you see them curl, it's merely weather." },
            { choices: [
              { tone: 'sweet', text: "Your shadows sound beautiful. Can I see them sometime?", reply: "No one has asked to see them. They're usually asked to leave. ...They're curling. It's weather." },
              { tone: 'witty', text: "Is it weather, or are you just shy?", reply: "I'm sworn not to lie, so I'll simply change the subject. Have you tried a croissant? A remarkable invention." },
              { tone: 'bold',  text: "Then I'll make the forecast stormy. Hi. You're very attractive.", reply: "That was not fair. The bakery lights just flickered. My shadows are halfway up the wall. Weather. Severe weather." },
            ] },
            { them: "Also. Your world has a machine that dispenses chocolate in exchange for coins. I have named it the Oracle. I consult it nightly." },
            { choices: [
              { tone: 'sweet', text: "That's adorable. What does the Oracle say about me?", reply: "It gave me a caramel bar on the first try. A clear omen. Favorable." },
              { tone: 'witty', text: "Wait till you meet the claw machine. An oracle with trust issues.", reply: "A machine that offers treasure and then betrays you? That's just court politics. I'll feel right at home." },
              { tone: 'bold',  text: "Meet me after your shift. I'll show you a whole wall of oracles.", reply: "A wall. Of oracles. You speak of wonders so casually. Yes. I'll bring warm bread." },
            ] },
            { them: "Where I'm from, people didn't speak to me without kneeling first. This is better. You are much better than kneeling. 🌑" },
          ],
          keepsake: { title: 'Just Weather', text: "{name}'s shadows curled up the wall when you flirted. {Cthey} insisted it was weather." },
        },
        {
          title: 'The Last Knight',
          emoji: '🛡️',
          topics: ['family'],
          beats: [
            { them: "Something unusual. A knight of Morrowhal found me today. Dame Orla. She's seventy, very tired, and she came by bus. She hated the bus." },
            { them: "She brought word from my sister, Maelis. Maelis stayed behind to hold what's left of the castle against the Long Dusk. I was sent away to survive. I didn't get a vote." },
            { them: "Orla wants to meet the person who makes me 'stare at the little glowing slab and smile like a fool.' Her words." },
            { choices: [
              { tone: 'sweet', text: "I'd be honored to meet her. What does she like?", reply: "Strong tea, sharp cheese, and people who stand up straight. She'll adore you within the hour." },
              { tone: 'witty', text: "Do I bow? Curtsy? Offer her a bus pass?", reply: "Offer the bus pass. She'll pretend to be insulted and keep it forever." },
              { tone: 'bold',  text: "Tell her I'll come tonight. I want to hear about your sister.", reply: "...Tonight, then. Orla says 'at last, someone with a spine.' She's been saying that about me for years. Not kindly." },
            ] },
            { them: "Orla asked if {theyre} 'of noble blood.' I said you're of excellent blood. She asked how I'd know. My shadows answered for me. Loudly." },
            { choices: [
              { tone: 'sweet', text: "Tell her I'm just someone who cares about you. That's enough.", reply: "She said 'that is the only nobility that ever mattered,' then blew her nose very loudly. Knights cry. Who knew." },
              { tone: 'witty', text: "Tell her my blood type is 'snack.'", reply: "I did. She doesn't know the word. She now believes you're a minor duke of snacks. I'm not correcting her." },
              { tone: 'bold',  text: "Tell her I'd stand by you against any curse.", reply: "She stood up and saluted. In the bakery. A customer applauded. I've never been prouder of anyone, and you weren't even here." },
            ] },
            { them: "I miss my sister. I miss the castle, even in ruins. But tonight I feel less like an exile and more like someone with somewhere to be." },
          ],
          keepsake: { title: 'Dame Orla', text: "An old knight of Morrowhal came all the way by bus to inspect you. She approved." },
        },
        {
          title: 'The Oath',
          emoji: '🗝️',
          topics: ['danger', 'family'],
          beats: [
            { them: "I need to tell you about the oath. At twelve, I swore on the Hollow Crown to end the Long Dusk or never rest. It's why I can't lie. And why I never stay anywhere long." },
            { them: "Word from Maelis. The dusk is spreading past the castle walls. Someone of the royal blood has to walk into the Hollow and face the Warden of Thorns. I have to go back." },
            { them: "The world I came from is ending, and I'm sitting here thinking about you. That seems very unprincely. But I can't lie, so: it's true." },
            { choices: [
              { tone: 'sweet', text: "Then go. And come back. I'll be here.", reply: "You'd wait for a prince who keeps vanishing into the dark? ...I'll come back. I don't say that lightly. I can't." },
              { tone: 'witty', text: "You can't lie, so promise me you'll come back. Loophole.", reply: "Clever. Cruel. Correct. I promise to try with everything I have. That's the truest thing I own." },
              { tone: 'bold',  text: "Take me with you. If you want me there.", reply: "I want you there more than almost anything. So I'll ask twice: are you sure? ...Then you walk beside me. Never behind." },
            ] },
            { them: "Be honest with me back. If this is too much, a cursed kingdom and an old oath, you can say so. I won't hold you to anything. The oath is mine to carry, not yours." },
            { choices: [
              { tone: 'sweet', text: "It's not too much. You're not too much.", reply: "...My shadows just wrapped around the lamp like a cat. They don't know how to be calm around you. Neither do I." },
              { tone: 'witty', text: "I've dated worse. One person had a podcast.", reply: "A podcast. Truly a darker curse. I bow to your endurance." },
              { tone: 'bold',  text: "I'm choosing this. Choosing you. No oath needed.", reply: "No oath needed. That's the most powerful thing anyone's ever said to me, and I've heard actual spells." },
            ] },
            { them: "I leave at moonset. If the sky looks strange tonight, think of me. 🗝️" },
          ],
          keepsake: { title: 'The Hollow Crown', text: "{name} told you about the oath and the Long Dusk, and that the world was ending while {cthey} thought of you." },
        },
        {
          title: 'First Dawn',
          emoji: '🌅',
          topics: [],
          beats: [
            { them: "I'm back. A little scorched at the edges. The Warden is gone, and so is the Long Dusk. Maelis is fine. She's furious I didn't call. Everyone is fine." },
            { them: "This morning, for the first time in fifteen years, the sun rose over Morrowhal. I watched it on Orla's phone. She held it upside down the whole time." },
            { choices: [
              { tone: 'sweet', text: "You did it. I'm so proud of you. Come here.", reply: "Coming. I think I've been coming back toward you this whole time. Even in the Hollow." },
              { tone: 'witty', text: "An upside-down sunrise still counts. Very avant-garde.", reply: "Maelis said the same. She also says the kingdom thanks the Duke of Snacks. Orla told everyone." },
              { tone: 'bold',  text: "Meet me on the bakery roof. I want our own sunrise.", reply: "Our own. Yes. I'll bring bread. And the Oracle's finest caramel. It gave me two. An omen." },
            ] },
            { them: "The oath is fulfilled. I'm free. I could go home and rule. Or I could stay here, bake bread and consult vending machines. I keep thinking about the second one." },
            { choices: [
              { tone: 'sweet', text: "Whatever you choose, I'm with you. Here or there.", reply: "Here or there. Both, maybe. Maelis wants the crown, and she's better at it. I'd rather be someone's than something's." },
              { tone: 'witty', text: "Stay. The Oracle needs you. Morrowhal has your sister.", reply: "The Oracle does need me. It gave a stranger pretzels last night. It's lost without me." },
              { tone: 'bold',  text: "Stay with me. Then kiss me like the curse is broken.", reply: "It is broken. I can tell, because I'm about to say something true with no oath making me. I'm staying. Come here." },
            ] },
            { them: "Look at my shadows. All the way up the wall. I can only tell the truth, so here it is: it was never weather. It was me, falling for you. 🌅" },
          ],
          keepsake: { title: 'First Dawn', text: "The sun rose over Morrowhal again, and {name} chose to stay with you." },
          ending: {
            close: "Bread by night, you by day, and Morrowhal for the holidays. Maelis wants to meet you. Orla has already knighted you. Unofficially. Over tea. 👑",
            apart: "Whatever comes next, you were the first light I saw after a very long dusk. I can't lie, so believe me: I'll never forget it.",
          },
        },
      ],
    },

    /* ---------------- Sworn Rival ---------------- */
    { type: 'rival', creature: 'Sworn Rival', emoji: '🖤', age: 29, archetype: 'witty',
      hobbies: ['art', 'travel', 'dancing'], venue: 'dinner', colors: ['#1a0a10', '#a4161a'], favGift: 'rose',
      job: "Art 'consultant'", bio: "Art consultant (the air quotes are mine). Fluent in four languages and most alarm systems. You know what you did in Lisbon.",
      opener: "Well, well. Of all the dating apps in all the world. Don't pretend you swiped by accident. 🖤",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "I didn't swipe by accident. I just wanted to say hello properly. 🖤" },
          { tone: 'witty', text: "Accident? Please. I swiped to keep an eye on you." },
          { tone: 'bold',  text: "I swiped on purpose. Your move, rival." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's my calm in all the chaos. You might like it, oddly." },
          { tone: 'witty', text: "Enough to beat you at it. Obviously." },
          { tone: 'bold',  text: "Enough to show you up at it. Name the time." },
        ],
        question: {
          text: "Admit it. What did you really think of me after Lisbon? 🖤",
          choices: [
            { tone: 'sweet', text: "That I wanted to see you again. Without the drama." },
            { tone: 'witty', text: "That you owe me a new pair of shoes." },
            { tone: 'bold',  text: "That you were trouble. And that I liked it." },
          ],
        },
      },
      variants: {
        male:      { name: 'Dante', pronouns: 'he/him',
          look: { top: 'theCaesarAndSidePart', hairColor: '2c1b18', skinColor: 'd08b5b', facialHair: 'beardLight', facialHairProbability: '100', clothing: 'blazerAndShirt', clothesColor: '262e33' } },
        female:    { name: 'Raven', pronouns: 'she/they', prUse: 'she/her',
          look: { top: 'straight01', hairColor: '2c1b18', skinColor: 'ffdbb4', accessories: 'sunglasses', accessoriesProbability: '100', clothing: 'blazerAndShirt', clothesColor: 'ff5c5c' } },
        nonbinary: { name: 'Vex', pronouns: 'they/them',
          look: { top: 'shavedSides', hairColor: 'c93305', skinColor: 'fd9841', clothing: 'graphicShirt', clothesColor: '262e33' } },
      },
      stories: [
        {
          title: 'The Duchess',
          emoji: '🖼️',
          topics: ['danger'],
          beats: [
            { them: "Funny story. I went to the Vandermeer auction last night. You'll never guess what was missing from Lot 42 by the time I got there." },
            { them: "The Duchess. Hideous oil portrait, 1740, one deeply judgmental pug. Empty frame. And a sticky note inside it that said 'too slow ♡'. I know that heart." },
            { choices: [
              { tone: 'sweet', text: "Okay, it was me. Are you mad?", reply: "Furious. Impressed. Mostly furious. The heart was a nice touch. I hate it." },
              { tone: 'witty', text: "Prove it. Lots of people draw hearts.", reply: "Lots of people don't draw them lopsided, darling. Yours always lean left. Like your morals." },
              { tone: 'bold',  text: "It was me. Come and take her back, if you can.", reply: "Oh, that's an invitation. The Brightwater auction, next month. May the better thief win. It'll be me." },
            ] },
            { them: "For the record, the Duchess belongs in the Ostrava museum, not in Vandermeer's yacht bathroom. We agree on that. We just disagree on who gets to send her home." },
            { choices: [
              { tone: 'sweet', text: "Let's not fight over her. She deserves better than both of us.", reply: "...Did you just appeal to my better nature? I don't have one. I'm checking. Okay. A small one. Very small." },
              { tone: 'witty', text: "The pug is staring at me. I think he's on your side.", reply: "He's on nobody's side. That pug has watched three centuries of thieves. He's unimpressed by all of us." },
              { tone: 'bold',  text: "Dinner. Saturday. Winner keeps bragging rights.", reply: "Dinner as a battlefield. My favorite kind. I'll book somewhere with excellent exits. Kidding. Mostly." },
            ] },
            { them: "You're the most annoying person in the business. I mean that as the highest compliment I'm capable of. 🖤" },
          ],
          keepsake: { title: "Too Slow ♡", text: "You lifted the Duchess from under {name}'s nose and left a sticky note. {Cthey} have not recovered." },
        },
        {
          title: 'The Gala Truce',
          emoji: '💎',
          topics: ['danger'],
          beats: [
            { them: "Business proposal. Hear me out before you block me. Vandermeer is hosting a gala Friday. Four stolen paintings in his private gallery and terrible security instincts." },
            { them: "Neither of us can work that room alone. You charm the guests, I charm the alarm. A truce. One night. The paintings go home to their museums. We split the bragging." },
            { choices: [
              { tone: 'sweet', text: "One night. I'm trusting you, so don't make me regret it.", reply: "...You said 'trusting.' In writing. I'm going to be insufferable about this. And I won't make you regret it." },
              { tone: 'witty', text: "A truce with you? Do I need a lawyer or a priest?", reply: "Both. Bring them as your plus-ones. The more distractions, the better." },
              { tone: 'bold',  text: "Deal. But I'm picking our cover story. We're engaged.", reply: "Engaged. Bold. I'll need a ring. I'll get one from a gumball machine. Very convincing. Very us." },
            ] },
            { them: "Gala update: Vandermeer has been telling you about his yacht for twenty minutes. You're doing beautifully. I'm in the private gallery. It smells like money and regret." },
            { them: "Small problem. A guard is heading your way. I can make a distraction, but it means dancing with me. In public. Your call." },
            { choices: [
              { tone: 'sweet', text: "Then dance with me. I'll lead if you're nervous.", reply: "Nervous? Me? ...Slightly. You lead. Don't step on my foot. These shoes are borrowed. Legally." },
              { tone: 'witty', text: "Is this a distraction, or are you looking for an excuse?", reply: "Can it be both? Let it be both. Take my hand. He's watching." },
              { tone: 'bold',  text: "Come here. Let's give them something to look at.", reply: "You're a menace. Spinning you now. The guard just walked straight past us. So did my composure." },
            ] },
            { them: "Four paintings, back in four museums by Monday. Anonymous tip, pristine condition. Vandermeer will be explaining himself for months. Best night I've had in years. Don't tell anyone I said that." },
          ],
          keepsake: { title: 'The Gala Truce', text: "{name} called a one-night truce, and you danced right past a guard together." },
        },
        {
          title: 'Off the Clock',
          emoji: '🌧️',
          topics: ['exes'],
          beats: [
            { them: "No job tonight. No angle. I'm in a laundromat watching my one good suit spin, and I wanted to talk to you. Weird, right?" },
            { them: "Can I tell you why I'm like this? Sharp. Always three moves ahead. I used to have a partner. Business and otherwise. Lucien." },
            { them: "Lucien took the credit, the money and the client list, and left me holding an empty frame. Since then I don't do partners. I do rivals. Rivals are honest about wanting to beat you." },
            { choices: [
              { tone: 'sweet', text: "I'm not Lucien. I'd never leave you holding the frame.", reply: "I know. That's what scares me. You keep being trustworthy and I keep running out of excuses." },
              { tone: 'witty', text: "So rivalry is just your love language with extra steps.", reply: "...Ouch. Accurate. Do you have to be clever at me while my suit's in the spin cycle?" },
              { tone: 'bold',  text: "Then stop calling me your rival. Call me what I am.", reply: "And what's that? ...No. Don't answer. I want to hear you say it in person. Somewhere with better lighting than this." },
            ] },
            { them: "Honest question. No angle. Do you ever wish we'd met normally? At a café. No Duchess." },
            { choices: [
              { tone: 'sweet', text: "No. I like our story. Even the sticky notes.", reply: "The sticky notes. I kept every one, you know. They're in a shoebox. That's not a confession. It's an inventory." },
              { tone: 'witty', text: "At a café you'd have stolen the sugar and I'd have stolen it back.", reply: "Obviously. And we'd have ended up right here anyway. All roads lead to you. Annoyingly." },
              { tone: 'bold',  text: "We're meeting normally right now. Laundromat. You and me. No job.", reply: "Then this is our first real date. Spin cycle and all. I'm sharing my last dryer sheet with you. That's commitment." },
            ] },
            { them: "This is the most honest I've been in five years. It's terrifying. I don't hate it." },
          ],
          keepsake: { title: 'The Shoebox', text: "{name} told you about Lucien, and admitted to keeping every sticky note you ever left." },
        },
        {
          title: 'Partners',
          emoji: '🖤',
          topics: ['danger'],
          beats: [
            { them: "One last job. Vandermeer bought the Duchess back on the black market. Of course he did. She's in his penthouse, behind a laser grid and a very bad abstract sculpture." },
            { them: "I'm not asking my rival this time. I'm asking you. Partners. Fifty-fifty. Entirely your choice. If you say no, I'll still bring you dinner." },
            { choices: [
              { tone: 'sweet', text: "Partners. I'd want it to be you.", reply: "Me too. It's always been you. I just kept calling it something else." },
              { tone: 'witty', text: "Fifty-fifty? I get the pug.", reply: "The pug is half the painting. That's not fifty-fifty. ...Fine. You get the pug. I get to watch you gloat." },
              { tone: 'bold',  text: "Partners. Let's go steal back a Duchess.", reply: "There it is. The face you make before a job. I've wanted to see it from this side for years." },
            ] },
            { them: "We're in. You handled the grid, I handled the sculpture. And here she is. The Duchess. Pug and all. No sticky note this time. She's yours. I wanted, once, to let you win." },
            { choices: [
              { tone: 'sweet', text: "We send her home together. Both our names on the tip.", reply: "Both our names. Anonymous, but both. That's the most romantic thing a thief has ever said to me." },
              { tone: 'witty', text: "You're letting me win? Who are you and what did you do with my rival?", reply: "Retired your rival. Promoted to something else. Pending your approval." },
              { tone: 'bold',  text: "Forget the Duchess for a second. Kiss me before the grid resets.", reply: "Forty seconds on the clock. Plenty of time. Come here, partner." },
            ] },
            { them: "I spent years trying to beat you. Turns out I was just trying to keep up with you. 🖤" },
          ],
          keepsake: { title: 'The Duchess, Returned', text: "{name} lifted the Duchess one last time and handed her to you, no note attached." },
          ending: {
            close: "So. Partners. On the job, in the laundromat, at every gala. The Duchess is home in Ostrava, and I left her one last sticky note: 'we did it ♡'. 🖤",
            apart: "Whatever happens, you were the only rival who ever made me better. Every sticky note is still in the shoebox. I'm keeping them.",
          },
        },
      ],
    },

    /* ---------------- Masked Vigilante ---------------- */
    { type: 'vigilante', creature: 'Masked Vigilante', emoji: '🎭', age: 31, archetype: 'adventurous',
      hobbies: ['fitness', 'gaming', 'coffee'], venue: 'arcade', colors: ['#0f2027', '#2c5364'], favGift: 'latte',
      job: 'Accountant', bio: "Accountant. Very normal. Extremely normal hours. Ask me about tax brackets. Please don't ask about my evenings.",
      opener: "Hi! I'm an accountant. I know. Try to contain your excitement. I have other qualities! Most of them are classified. Kidding. 📎",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "Accountants are underrated. Tell me one of the other qualities? 📎" },
          { tone: 'witty', text: "Classified? That's the most exciting thing an accountant has ever said." },
          { tone: 'bold',  text: "Contain my excitement? Too late. Tell me what's classified." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's how I recharge. Everyone needs a secret identity, right?" },
          { tone: 'witty', text: "I'd file it under essential expenses. You'd understand." },
          { tone: 'bold',  text: "Enough that I'd show you. Late nights welcome. 😉" },
        ],
        question: {
          text: "Totally hypothetical question: if you could have one superpower, what would it be?",
          choices: [
            { tone: 'sweet', text: "Healing. I'd patch up whoever needed it." },
            { tone: 'witty', text: "Doing taxes instantly. Oh wait, you already have that one." },
            { tone: 'bold',  text: "Seeing through masks. I'm curious about yours." },
          ],
        },
      },
      variants: {
        male:      { name: 'Nico', pronouns: 'he/him',
          look: { top: 'shortWaved', hairColor: '724133', skinColor: 'ae5d29', accessories: 'prescription02', accessoriesProbability: '100', clothing: 'collarAndSweater', clothesColor: '929598' } },
        female:    { name: 'Margo', pronouns: 'she/her',
          look: { top: 'bun', hairColor: 'a55728', skinColor: 'edb98a', accessories: 'prescription01', accessoriesProbability: '100', clothing: 'shirtVNeck', clothesColor: '5199e4' } },
        nonbinary: { name: 'Jax', pronouns: 'they/them',
          look: { top: 'shortCurly', hairColor: '2c1b18', skinColor: '614335', accessories: 'round', accessoriesProbability: '100', clothing: 'hoodie', clothesColor: '3c4f5c' } },
      },
      stories: [
        {
          title: 'Per My Last Email',
          emoji: '📎',
          topics: ['work'],
          beats: [
            { them: "Hi! Sorry for the delay. I was reconciling a spreadsheet. That's not a metaphor. That's my whole job. Please stay." },
            { them: "Today's excitement: someone microwaved fish in the office kitchen. HR got involved. I drank coffee from my mug, which says WORLD'S OKAYEST ACCOUNTANT. A gift from my mom. She's honest." },
            { choices: [
              { tone: 'sweet', text: "Okayest is underrated. I bet you're great at it.", reply: "I'm very great at it. Nobody's ever said so. I'm framing this text next to the mug." },
              { tone: 'witty', text: "Did HR send a 'per my last email' about the fish?", reply: "Three of them. Escalating. The last one just said 'FISH.' in bold. I've never respected HR more." },
              { tone: 'bold',  text: "Boring job, huh? I don't buy it. You've got a secret.", reply: "A secret? Me? Ha. Ha ha. No. I just have very flexible evenings. For... pilates." },
            ] },
            { them: "Unrelated: if I ever cancel last minute, it's not you. I have a very demanding night class. Also I bruise easily. Filing cabinets are dangerous." },
            { choices: [
              { tone: 'sweet', text: "Just take care of yourself, okay? Text me when you're home.", reply: "Text you when I'm home. Okay. Nobody's asked me that before. I will. Every night." },
              { tone: 'witty', text: "Night class in what? Advanced filing?", reply: "Extreme filing. Very physical. Lots of climbing. Of the... org chart." },
              { tone: 'bold',  text: "Pilates, night class, filing cabinets. Pick one story, {name}.", reply: "...Pilates. Final answer. I'm sweating. Due to pilates. Ask me anything about tax law instead." },
            ] },
            { them: "Thanks for laughing at my spreadsheets. Most people's eyes glaze over at 'reconciliation.' Yours didn't. 📎" },
          ],
          keepsake: { title: "World's Okayest Accountant", text: "{name} told you all about {ctheir} very boring day job, and the mug that says it all." },
        },
        {
          title: 'The Fire Escape',
          emoji: '🌃',
          topics: ['danger'],
          beats: [
            { them: "Weird hypothetical. If someone in a mask and a slightly too-long cape knocked on your window tonight, would you a) scream b) call someone c) offer them a snack? No reason. Goodnight!" },
            { them: "...Good evening, citizen. This is the Nightjar. I've borrowed {name}'s phone. We are different people. I'm on your fire escape. I knocked. I'll stay out here unless you say otherwise." },
            { them: "There's been a string of break-ins on this block. Nothing will happen tonight. I'm keeping watch, and your fire escape has the best view of the alley. Purely tactical. You can say no, and I'll move to the next roof." },
            { choices: [
              { tone: 'sweet', text: "Stay. I'll make you tea. Both of you. Whoever you are.", reply: "Tea. Accepted. The Nightjar thanks you. Gravely. ...Is that oat milk? Excellent." },
              { tone: 'witty', text: "Is the Nightjar also an accountant, by any chance?", reply: "The Nightjar knows nothing of accounting. The Nightjar has never heard of a pivot table. Strange words. Ominous." },
              { tone: 'bold',  text: "I'm coming out there. Scoot over, masked stranger.", reply: "You'd sit on a fire escape with a vigilante at 1am? ...Mind the third step. It wobbles. I've emailed your landlord." },
            ] },
            { them: "The Nightjar's cape is caught on your railing. This happens a lot. Please don't look." },
            { choices: [
              { tone: 'sweet', text: "Hold still. I'll unhook it. Gently.", reply: "Thank you. You have very careful hands. The Nightjar will remember this kindness. So will the cape." },
              { tone: 'witty', text: "Truly the stuff of criminals' nightmares.", reply: "The criminals don't know about the cape issues. Nobody can know. Please keep my secret." },
              { tone: 'bold',  text: "Leave it. Stay a little longer while it's stuck.", reply: "The cape and I are in no hurry. ...The block is quiet. Nothing to stop. Just you and the alley. I like the view." },
            ] },
            { them: "Dawn soon. The Nightjar must vanish. I left my mug on your windowsill. It's a standard vigilante mug. It doesn't say anything about accounting. Goodnight, citizen! 🌃" },
          ],
          keepsake: { title: 'The Fire Escape', text: "A masked vigilante asked to keep watch from your fire escape, then left behind a very familiar mug." },
        },
        {
          title: 'Both Halves',
          emoji: '🌗',
          topics: ['family'],
          beats: [
            { them: "Okay. It's {name}. Just {name}. You've definitely figured it out. The mug was a rookie mistake. Three years of rooftops, and I'm undone by ceramics." },
            { them: "Can I tell you the hard part? It isn't the rooftops. It's that nobody knows both halves of me. At work I'm the quiet one. At night I'm a cape. I'm never just me." },
            { them: "I missed my sister's birthday dinner last month. I said I had a deadline. I did. It was on a roof. I hate lying to people I love." },
            { choices: [
              { tone: 'sweet', text: "You don't have to lie to me. I'll know both halves.", reply: "Both halves. Nobody's ever wanted both. The cape AND the spreadsheets. I'm a little overwhelmed." },
              { tone: 'witty', text: "Honestly? The spreadsheet half is my favorite.", reply: "Nobody has ever said that. The cape is going to be so jealous. I'm telling it." },
              { tone: 'bold',  text: "Then don't hide from me. Show me your face, when you're ready.", reply: "When I'm ready. You'd wait for that? ...Soon. I think soon. I want the first person who sees it to be you." },
            ] },
            { them: "Full honesty: my vigilante name is the Nightjar because I panicked. A reporter asked. I said the first bird I could think of. I wanted 'the Falcon.'" },
            { choices: [
              { tone: 'sweet', text: "Nightjar's perfect. Small, quiet, out at night. Like you.", reply: "...Okay. That's going in the ledger. The good column. It's a very short column." },
              { tone: 'witty', text: "Could've been worse. Could've been the Pigeon.", reply: "The Pigeon was my second choice. I'm so glad you weren't there to watch me almost say it." },
              { tone: 'bold',  text: "I'd have called you the Auditor. Terrifying. Nobody escapes an audit.", reply: "THE AUDITOR. Oh no. That's so much better. I can't change it now. The paper has printed it eleven times." },
            ] },
            { them: "Thanks for being someone I don't have to split in two for. It's quieter in my head tonight. 🌗" },
          ],
          keepsake: { title: 'Both Halves', text: "{name} admitted to being the Nightjar, and you said you'd know both halves." },
        },
        {
          title: 'Mask Off',
          emoji: '🎭',
          topics: [],
          beats: [
            { them: "Rooftop of my office. 11pm. Long week, but everyone's home safe. I brought two hot chocolates and one mug, so we're sharing. You know which mug." },
            { them: "I want to do this properly. No borrowed phone, no 'citizen.' I'm going to take off the mask. You can tell me to stop at any point. I mean that." },
            { choices: [
              { tone: 'sweet', text: "I'm here. Whenever you're ready. No rush.", reply: "Okay. Okay. ...Hi. It's me. Just me. My hair is a disaster under there. Please be kind about the hair." },
              { tone: 'witty', text: "Drumroll. Please be the accountant. I've grown attached.", reply: "...Ta-da. It's the accountant. Mask hair and all. Sorry it's not a twist. Is it still nice?" },
              { tone: 'bold',  text: "Take it off. I want to see all of you.", reply: "...There. Nothing left to hide. You're looking at me like I'm a sunrise. I'm just an accountant with mask hair." },
            ] },
            { them: "You know all of it now. The spreadsheets, the cape, the fire escape, the mug. Nobody's ever seen the whole ledger before." },
            { choices: [
              { tone: 'sweet', text: "And it all adds up to someone I really like.", reply: "An accounting pun. Straight to the heart. I need a minute. Possibly a calculator." },
              { tone: 'witty', text: "Per my last email: I'm into you. Both halves.", reply: "Per your last email. Oh no. That's the most romantic thing anyone's ever said in corporate. I'm framing it next to the mug." },
              { tone: 'bold',  text: "Kiss me. No mask this time.", reply: "No mask. No cape. Just me. Come here. ...The cape is caught on the railing again. Ignore the cape." },
            ] },
            { them: "Three years of watching the city from up here. Tonight I'd like to just sit with you and let the city look after itself for an hour. 🎭" },
          ],
          keepsake: { title: 'Mask Off', text: "On the roof of {ctheir} office, {name} took off the mask and shared the mug with you." },
          ending: {
            close: "So. Spreadsheets by day, rooftops by night, and you in both. The mug's yours now. It says WORLD'S OKAYEST ACCOUNTANT, but I'm the world's luckiest one. 🎭",
            apart: "Whatever happens next, you're the first person who saw both halves of me. I'll think of you every time my cape gets stuck. Which is constantly. Thank you for keeping my secret.",
          },
        },
      ],
    }
  ],
};
