/* Swoonfolk Monster Pack: creature characters. Add-on content.
   Each creature type comes in male, female and nonbinary variants (the player picks).
   Shared text uses {name} and {cthey} {cthem} {ctheir} {ctheyre} for the creature. */
const MONSTER_PACK = {
  creatures: [
    /* ---------------- Werewolf ---------------- */
    { type: 'wolf', creature: 'Werewolf', emoji: '🐺', age: 30, archetype: 'adventurous',
      hobbies: ['hiking', 'fitness', 'animals'], venue: 'park', colors: ['#8e6e53', '#3b5249'], favGift: 'cookies',
      job: 'Wildlife vet', bio: 'Wildlife vet. Great with dogs. Is, occasionally, a dog. Full moons booked.',
      opener: "Hi! Quick heads up: I'm free any night except full moons. Other than that, I'm very normal. Mostly. 🐺",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "Full moons off, noted. I'll keep those nights free to bring you snacks instead. 🐺" },
          { tone: 'witty', text: "Mostly normal is my type. Fully normal people never have good stories." },
          { tone: 'bold',  text: "A little wild once a month? Honestly, the most attractive thing I've read today." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's what I do to unwind. Fresh air, muddy boots, happy heart." },
          { tone: 'witty', text: "Into it like a dog is into a tennis ball. So, very." },
          { tone: 'bold',  text: "Enough to keep up with you on a trail. Want to test that?" },
        ],
        question: {
          text: "Be honest: are you a dog person? Asking for... personal reasons. 🐾",
          choices: [
            { tone: 'sweet', text: "Dog person through and through. Belly rubs available on request." },
            { tone: 'witty', text: "Depends. Does this dog shed on the couch once a month?" },
            { tone: 'bold',  text: "I'm a you person. The dog part is a bonus." },
          ],
        },
      },
      variants: {
        male:      { name: 'Rowan', pronouns: 'he/him',
          look: { top: 'shaggy', hairColor: '724133', skinColor: 'd08b5b', facialHair: 'beardMedium', facialHairProbability: '100', clothing: 'shirtCrewNeck', clothesColor: '25557c' } },
        female:    { name: 'Tamsin', pronouns: 'she/her',
          look: { top: 'shaggyMullet', hairColor: 'a55728', skinColor: 'edb98a', clothing: 'shirtCrewNeck', clothesColor: '25557c' } },
        nonbinary: { name: 'Sorrel', pronouns: 'they/them',
          look: { top: 'frizzle', hairColor: '4a312c', skinColor: '614335', clothing: 'hoodie', clothesColor: '929598' } },
      },
      stories: [
        {
          title: 'Book Club Night',
          emoji: '🌕',
          topics: ['work'],
          beats: [
            { them: "Small confession: I just asked the clinic for Thursday off. Again. They think I'm in a very dramatic book club." },
            { them: "It's a full moon. I'm a werewolf. The book club is me in the woods chasing a frisbee nobody threw." },
            { choices: [
              { tone: 'sweet', text: "Honestly, that sounds kind of adorable. Do you need anything for Thursday?", reply: "Nobody's ever asked that. A big breakfast on Friday, maybe? I wake up starving and very muddy." },
              { tone: 'witty', text: "Does the book club have a reading list, or is it mostly sticks?", reply: "Mostly sticks. Last month we did a deep analysis of one very good log. Five stars." },
              { tone: 'bold',  text: "Take me with you. I'll bring the frisbee and actually throw it.", reply: "You'd come out to the woods on a full moon? Okay. That's the bravest thing anyone's offered me." },
            ] },
            { them: "To be clear, I'm a very polite wolf. I've never once chased a jogger. A squirrel, yes. Several. I regret nothing." },
            { choices: [
              { tone: 'sweet', text: "A polite wolf who heals animals for a living. You're a lot of good things.", reply: "Stop. My ears are doing a thing, and they're not even the pointy ones yet." },
              { tone: 'witty', text: "The squirrels have filed a complaint. I'm their lawyer.", reply: "Tell your clients they're fast and I respect them. Also tell them I'm coming back." },
              { tone: 'bold',  text: "Breakfast Friday, then. My place. I'm making a mountain of bacon.", reply: "A mountain? Say less. I'll be there at 7, slightly feral and very grateful." },
            ] },
            { them: "Thanks for not being weird about it. Most people hear 'werewolf' and ask if I'm housetrained. 🐺" },
          ],
          keepsake: { title: 'Book Club Night', text: "{name} told you about {ctheir} full-moon 'book club,' and you didn't even flinch." },
        },
        {
          title: 'The Pack',
          emoji: '🌭',
          topics: ['family'],
          beats: [
            { them: "My pack is having a barbecue Sunday. It's my mom, two sisters, Uncle Dez, and roughly forty pounds of sausages." },
            { them: "Uncle Dez saw your picture and said I should 'bring {them} by before the next moon.' He thinks he's subtle. He is not." },
            { choices: [
              { tone: 'sweet', text: "I'd love to meet them. Should I bring something for your mom?", reply: "She likes anything with rosemary. And people who ask that question. You're already her favorite." },
              { tone: 'witty', text: "Is there a dress code? Like, a minimum amount of fur?", reply: "Fur optional. My sister Tess wears a hoodie with ears on it. Ironically. Mostly." },
              { tone: 'bold',  text: "I'm in. Tell Dez I'm winning the tug-of-war.", reply: "He just said 'oh, I like {them}.' The tug-of-war is serious. There's a trophy. It's a chewed shoe." },
            ] },
            { them: "Okay, Tess wants to know if {theyre} a cat person. This is a trap question. Answer carefully." },
            { choices: [
              { tone: 'sweet', text: "I love all animals. Cats, dogs, and especially wolves.", reply: "Tess said 'correct answer' and then 'gross, they're flirting.' Both true." },
              { tone: 'witty', text: "I plead the fifth. And the sixth, just in case.", reply: "She laughed so hard she dropped a sausage. Uncle Dez caught it midair. Pack reflexes." },
              { tone: 'bold',  text: "Cat person. And I'm not scared of a whole family of wolves.", reply: "Mom heard that and howled. Happily. That's a yes. You're coming Sunday." },
            ] },
            { them: "They're loud and nosy and they'd fight a bear for me. I really want them to like you. I think they already do." },
          ],
          keepsake: { title: 'The Chewed Shoe', text: "{name}'s pack invited you to the Sunday barbecue, tug-of-war trophy and all." },
        },
        {
          title: 'Silver Lining',
          emoji: '🌙',
          topics: [],
          beats: [
            { them: "Can I be honest about something? I've never let anyone see me on a full moon. Not since I was a teenager." },
            { them: "Back in school, a friend saw me mid-shift and ran. Didn't talk to me for a year. Ha. I'm fine. Mostly." },
            { them: "I guess I worry you'll see the wolf and stop seeing me." },
            { choices: [
              { tone: 'sweet', text: "{name}, the wolf is you. I'm not going anywhere.", reply: "...Okay. I had to put my phone down for a second. Thank you." },
              { tone: 'witty', text: "You're a wildlife vet. I bet even your wolf is gentle with ducks.", reply: "Ha. I once carried a hurt goose to the clinic. Very gently. She bit me anyway. Fair." },
              { tone: 'bold',  text: "Next full moon, I'm there. You can be as furry as you want.", reply: "You say brave things like they're easy. Okay. Next moon. Bring a blanket. I shed." },
            ] },
            { them: "Weird question. If I'm a wolf all night, would you still be there in the morning?" },
            { choices: [
              { tone: 'sweet', text: "With coffee, a towel, and a hug. In that order.", reply: "Coffee, towel, hug. I'm writing that down as the best plan ever made." },
              { tone: 'witty', text: "Only if you promise not to eat my shoes.", reply: "I can't promise that. But I'll buy you new ones. Matching. Very cute." },
              { tone: 'bold',  text: "I'll be there all night. Morning too.", reply: "Okay. Okay. My heart's doing the zoomies. Give me a minute." },
            ] },
            { them: "Thank you. I've spent a lot of moons alone. I don't think I want to anymore." },
          ],
          keepsake: { title: 'Coffee, Towel, Hug', text: '{name} asked if you would still be there in the morning, and you made a plan.' },
        },
        {
          title: 'Under the Full Moon',
          emoji: '🐺',
          topics: [],
          beats: [
            { them: "It's tonight. Full moon, clear sky. I've got blankets on the hill in the park and I'm very nervous." },
            { them: "If I go quiet, it's the shift. If I lick your face, I'm sorry in advance. That's the wolf. Mostly." },
            { choices: [
              { tone: 'sweet', text: "I'm right here. Take your time. I'm not scared.", reply: "I can tell. You smell calm. That's a wolf thing. It's also really nice." },
              { tone: 'witty', text: "Face licking is a third-date thing, {name}. Pace yourself.", reply: "Noted. I'll stick to dramatic howling and leaning on you. Very respectful wolf." },
              { tone: 'bold',  text: "Go ahead and shift. I'll race you to the trees.", reply: "You can't outrun me. But I'll let you think you can. That's love. I mean. Wolf etiquette." },
            ] },
            { them: "It's morning. I'm human again, very muddy, and you fell asleep on my jacket. I could get used to this." },
            { choices: [
              { tone: 'sweet', text: "Every moon. Coffee, towel, hug. I remember the plan.", reply: "You remembered. Of course you remembered. Come here." },
              { tone: 'witty', text: "You howled at a plane, {name}. A plane. I have it on video.", reply: "It was flying very suspiciously. Delete that. Actually, send it to Tess." },
              { tone: 'bold',  text: "Kiss me before you get any muddier.", reply: "Too late, I'm extremely muddy. Kissing you anyway." },
            ] },
            { them: "I used to dread full moons. Now I think I'll count down to them. 🐺" },
          ],
          keepsake: { title: 'The Hill', text: 'You spent a whole full moon on the hill with {name}, and stayed for the morning.' },
          ending: {
            close: "Next moon, and the one after, and all the ones after that. My pack, my hill, my blanket, you. Clinic's going to need a bigger calendar. 🌕",
            apart: "Whatever happens, you're the first person who stayed for the whole moon. I'll always be grateful for that night on the hill.",
          },
        },
      ],
    },

    /* ---------------- Merfolk ---------------- */
    { type: 'mer', creature: 'Merfolk', emoji: '🧜', age: 27, archetype: 'sweet',
      hobbies: ['music', 'travel', 'art'], venue: 'dinner', colors: ['#4facfe', '#2bc0b4'], favGift: 'getaway',
      job: 'Marine biologist', bio: 'Marine biologist with insider sources. Always slightly damp.',
      opener: "Hi! 🐚 I'm told it's rude to open with fish facts, so I'll wait. ...Okay, I can't. Octopi have three hearts.",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "Please never stop with the fish facts. That one made my whole day. 🐚" },
          { tone: 'witty', text: "Three hearts? Show-off. I can barely manage one." },
          { tone: 'bold',  text: "Three hearts, huh? Let's see if I can win all of them." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's my happy place. Kind of like the ocean is for you, I bet." },
          { tone: 'witty', text: "Deep end. I'm very much in the deep end. You'd approve." },
          { tone: 'bold',  text: "Enough to sweep you off your fins. Let me show you sometime." },
        ],
        question: {
          text: "Okay, serious question: beach person or lake person? This matters to me. 🌊",
          choices: [
            { tone: 'sweet', text: "Beach, if you're there. Sunsets are better with company." },
            { tone: 'witty', text: "Lake. Kidding! Please don't swim away." },
            { tone: 'bold',  text: "Ocean. Teach me to swim like you and I'm yours." },
          ],
        },
      },
      variants: {
        male:      { name: 'Oren', pronouns: 'he/him', creature: 'Merman',
          look: { top: 'shortCurly', hairColor: '2bb3a3', skinColor: 'ae5d29', facialHair: 'beardLight', facialHairProbability: '100', clothing: 'shirtVNeck', clothesColor: '65c9ff' } },
        female:    { name: 'Marina', pronouns: 'she/her', creature: 'Mermaid',
          look: { top: 'longButNotTooLong', hairColor: '2bb3a3', skinColor: 'edb98a', clothing: 'shirtScoopNeck', clothesColor: '65c9ff' } },
        nonbinary: { name: 'Halcy', pronouns: 'they/them', creature: 'Merfolk',
          look: { top: 'bob', hairColor: '6fd6e0', skinColor: 'ffdbb4', clothing: 'overall', clothesColor: '25557c' } },
      },
      stories: [
        {
          title: 'Octopus News',
          emoji: '🐙',
          topics: [],
          beats: [
            { them: "Hi! 🐚 Update from the aquarium lab: an octopus just stole my pen and I think she's writing a novel." },
            { them: "Also, if you see me misting my face with a spray bottle in public, it's a mer thing. Not a skincare thing. Okay, both." },
            { choices: [
              { tone: 'sweet', text: "That's the cutest thing I've learned all week. Want me to carry a backup bottle?", reply: "You'd carry a spray bottle for me? Oh. I'm going to cry, and that's actually helpful. It's salty." },
              { tone: 'witty', text: "So when you say 'stay hydrated,' you mean it very literally.", reply: "Extremely literally. My water bottle has a water bottle. It's bottles all the way down." },
              { tone: 'bold',  text: "Take me to the beach this weekend. You swim, I'll guard the towels.", reply: "Oh! Okay. Yes. I'll show you my favorite rock. It's a very good rock. Wait, is that too forward?" },
            ] },
            { them: "Octopus update: she gave the pen back. Then took my sandwich. We're working on boundaries." },
            { choices: [
              { tone: 'sweet', text: "Sounds like she really likes you. I get it.", reply: "Oh. Okay. Hi. My cheeks are the color of coral right now." },
              { tone: 'witty', text: "She's clearly running a heist. You were just the first job.", reply: "I'm naming her Ocean's Eight. All eight arms are accomplices." },
              { tone: 'bold',  text: "Lunch tomorrow, then. I'll bring a sandwich no octopus can touch.", reply: "That's a big promise. She's very clever. But yes, please, lunch." },
            ] },
            { them: "Thanks for listening to octopus news. Not everyone appreciates octopus news. 💙" },
          ],
          keepsake: { title: 'The Pen Thief', text: "{name}'s lab octopus stole a pen, then a sandwich, and you heard it all first." },
        },
        {
          title: 'The Pod',
          emoji: '🎶',
          topics: ['family'],
          beats: [
            { them: "My sisters are visiting from the coast! Coral, Pearl, and Shelly. Yes, our mom picked the names. Yes, she knows." },
            { them: "They want to meet you at dinner. Fair warning: they sing when they're happy. In harmony. In restaurants." },
            { choices: [
              { tone: 'sweet', text: "I'd love that. And I'd love to hear them sing.", reply: "Oh, you'll hear it. They harmonize when the bread arrives. I'm so happy you said yes." },
              { tone: 'witty', text: "Restaurant harmonies? I'll prepare my best off-key backup vocals.", reply: "Pearl will adopt you immediately. She loves an underdog. Under-fish. You know what I mean." },
              { tone: 'bold',  text: "Book a table for five. I'll start the first song.", reply: "You'd sing first?? Shelly just screamed. In a good way. Mostly." },
            ] },
            { them: "Coral asked if {theyre} 'a land person who's nice about the sea.' That's our highest compliment. I said yes." },
            { choices: [
              { tone: 'sweet', text: "I am. Especially about the people in it.", reply: "Coral read that and put her hand on her heart. You've been approved by the eldest. Very rare." },
              { tone: 'witty', text: "Tell her I recycle and I've seen every whale documentary.", reply: "She's asking which whale is your favorite. This is a test. Do NOT say killer whale. Long story." },
              { tone: 'bold',  text: "Tell her I'll learn the harmonies by Friday.", reply: "She sent you a voice memo. It's eleven minutes long. Good luck. I believe in you." },
            ] },
            { them: "We used to sing on the rocks back home. It's nice to have someone new to sing for. 🎶" },
          ],
          keepsake: { title: 'Four-Part Harmony', text: "{name}'s sisters decided you were a land person who's nice about the sea." },
        },
        {
          title: 'Dry Spell',
          emoji: '💧',
          topics: ['health'],
          beats: [
            { them: "Sorry I went quiet. I was at a conference all day in a very dry hotel and forgot to mist. I got dizzy and had to sit in a bathtub." },
            { them: "I'm okay now! But it scared me a little. Sometimes I feel like I'm always counting the hours until I'm near water." },
            { them: "And I wonder if that's a lot to ask of someone. Planning dates around puddles." },
            { choices: [
              { tone: 'sweet', text: "It's not a lot. I'll learn where every fountain in the city is.", reply: "You'd map the fountains? For me? That's the most romantic thing anyone has ever said about plumbing." },
              { tone: 'witty', text: "Honestly, dating around puddles sounds like a fun city tour.", reply: "The Grand Puddle Tour. We could sell tickets. Okay, I feel a little lighter." },
              { tone: 'bold',  text: "Then we plan dates by the sea. Every single one. Problem solved.", reply: "Every one? You'd pick the ocean every time? Oh. I think I believe you." },
            ] },
            { them: "Can I tell you a secret? On land I feel clumsy. In the water I'm graceful. I wish you could see that version of me." },
            { choices: [
              { tone: 'sweet', text: "I'd love to. And for the record, I think you're graceful everywhere.", reply: "Even when I trip over curbs? Okay, you're being kind, but I'm keeping it." },
              { tone: 'witty', text: "You'd be graceful and I'd be doggy paddling. Very balanced couple.", reply: "I would hold your hand the whole time. Doggy paddling is valid. Honorable, even." },
              { tone: 'bold',  text: "Then show me. Name the beach and the time.", reply: "Sunrise, Saturday, Seal Cove. Bring a towel. Bring two. Bring yourself." },
            ] },
            { them: "Thank you for being so easy to be honest with. It's like breathing underwater. Which, for me, is a very good thing. 💙" },
          ],
          keepsake: { title: 'The Puddle Tour', text: '{name} told you how hard dry days can be, and you started planning around water.' },
        },
        {
          title: 'Seal Cove',
          emoji: '🌊',
          topics: [],
          beats: [
            { them: "Okay. It's early, it's cold, and you came anyway. I'm going in. Don't look away? This is the part I've never shown anyone." },
            { them: "...Hi from the water. 🌊 The tail is real. It's very sparkly. You can stop staring now. Actually, no, keep staring." },
            { choices: [
              { tone: 'sweet', text: "{name}. You're beautiful. I'm so glad you showed me.", reply: "I've been nervous about this for weeks. And you just made it easy. Of course you did." },
              { tone: 'witty', text: "Okay, the tail is incredible. Unfair, honestly. I can barely do sneakers.", reply: "Ha! Land fashion is very hard. I own one pair of shoes and they're sandals." },
              { tone: 'bold',  text: "I'm coming in. Cold water and all.", reply: "You're going to scream when it hits your knees. I'm going to catch you. Ready? Go!" },
            ] },
            { them: "You're shivering and laughing and I don't think I've ever been this happy above the water." },
            { choices: [
              { tone: 'sweet', text: "Me neither. Thank you for trusting me with this.", reply: "Thank you for being someone I could trust. That's the whole thing, really." },
              { tone: 'witty', text: "I've lost all feeling in my toes, but it's worth it.", reply: "Toes are overrated. Come here, I'll warm your hands. Mer hands are surprisingly warm." },
              { tone: 'bold',  text: "Come here. I want to kiss someone with a tail.", reply: "Then come closer. Carefully. The rocks are slippery and I'm very distracting." },
            ] },
            { them: "Same time next Saturday? I'll bring hot chocolate. You bring the towels. Lots of towels." },
          ],
          keepsake: { title: 'Sunrise at Seal Cove', text: '{name} showed you that sparkly tail at sunrise, and you waded in too.' },
          ending: {
            close: "Every Saturday, then. Sunrise, the cove, hot chocolate, you. My sisters are already writing us a song. It's in four-part harmony. Sorry. 🐚",
            apart: "Whatever comes next, you saw the real me and smiled. I'll carry that with me every time I swim. Thank you, truly.",
          },
        },
      ],
    },

    /* ---------------- Vampire ---------------- */
    { type: 'vampire', creature: 'Vampire', emoji: '🦇', age: 29, archetype: 'witty',
      hobbies: ['books', 'movies', 'art'], venue: 'movies', colors: ['#2c0f3a', '#8e2de2'], favGift: 'rose',
      job: 'Film archivist (night shift)', bio: '29 forever. Late showings only. My film opinions predate the film.',
      opener: "Good evening. Yes, evening. I don't do mornings, garlic bread, or bad movie takes. You seem promising.",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "Good evening to you too. I'm free every night, which suddenly feels lucky. 🦇" },
          { tone: 'witty', text: "No garlic bread? Tragic. Tell me your worst movie take so I can judge you back." },
          { tone: 'bold',  text: "Promising, hm? Give me one evening and I'll be unforgettable." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's my cozy thing. Best done late, with a blanket and good company." },
          { tone: 'witty', text: "Let's just say I lose track of time. Like, centuries. Okay, hours." },
          { tone: 'bold',  text: "Enough to stay up all night with you over it. Your hours, my treat." },
        ],
        question: {
          text: "A test of character: what's the most overrated film of all time? Choose carefully.",
          choices: [
            { tone: 'sweet', text: "I'll tell you mine if you promise to watch my favorite with me." },
            { tone: 'witty', text: "Any movie where the vampire sparkles. I said what I said." },
            { tone: 'bold',  text: "Every romance I've seen so far. Prove me wrong." },
          ],
        },
      },
      variants: {
        male:      { name: 'Casimir', pronouns: 'he/him',
          look: { top: 'theCaesar', hairColor: '1a1a2e', skinColor: 'f4ece8', clothing: 'blazerAndSweater', clothesColor: '5c1a2e' } },
        female:    { name: 'Odile', pronouns: 'she/her',
          look: { top: 'straight01', hairColor: '1a1a2e', skinColor: 'f0e6ea', clothing: 'blazerAndShirt', clothesColor: '262e33' } },
        nonbinary: { name: 'Vesper', pronouns: 'they/them',
          look: { top: 'shortWaved', hairColor: '1a1a2e', skinColor: 'f4ece8', clothing: 'blazerAndShirt', clothesColor: '262e33' } },
      },
      stories: [
        {
          title: 'The 11:45 Showing',
          emoji: '🎬',
          topics: [],
          beats: [
            { them: "Fair warning, I only see the 11:45pm showings. The matinee crowd is too sunny. Literally. I'd burst into flames. Figuratively. Mostly." },
            { them: "Tonight's film is a 'vampire romance.' I'm going purely to heckle. Their capes are historically inaccurate." },
            { choices: [
              { tone: 'sweet', text: "I'd stay up for the late showing with you. Save me a seat?", reply: "Saving a seat for someone. How horribly sincere. Fine. Row F, seat 13. It's yours." },
              { tone: 'witty', text: "Were you a cape consultant in, say, 1790?", reply: "1794, and I was robbed of credit. Capes back then had pockets. Respect the pockets." },
              { tone: 'bold',  text: "Heckle with me. Loudly. Front row.", reply: "Front row? Bold. The usher already fears me. Now he'll fear us. I like it." },
            ] },
            { them: "Update from the lobby: the popcorn kid asked for my ID. I showed it to him. It's very old. He said 'nice fake.'" },
            { choices: [
              { tone: 'sweet', text: "Honestly, you look great for your age. Whatever your age is.", reply: "Twenty-nine. Every year. Since a very long time ago. But thank you, that's oddly lovely." },
              { tone: 'witty', text: "You should've shown him your portrait from the 1800s.", reply: "I tried that in 2011. He asked if it was a filter. Kids today." },
              { tone: 'bold',  text: "I'm coming. I'll vouch for you. I'll say we went to school together.", reply: "School. Ha. Which century? Fine. Meet me at the doors at 11:40. Bring snark." },
            ] },
            { them: "The lead just said 'your eyes are like eternity.' I've been told that. It's not a compliment, it's a dry-eye problem. 🦇" },
          ],
          keepsake: { title: 'Row F, Seat 13', text: '{name} saved you a seat at the 11:45 showing so you could heckle the capes together.' },
        },
        {
          title: 'The Velvet',
          emoji: '🍷',
          topics: ['drinking'],
          beats: [
            { them: "My coven meets every Tuesday at a wine bar called The Velvet. We drink red wine. It's just red wine. Please stop raising your eyebrows." },
            { them: "Ottoline has heard about you and demands an audience. She's from 1650 and has opinions about everything. Including you, sight unseen." },
            { choices: [
              { tone: 'sweet', text: "I'd love to meet your friends. What does Ottoline like?", reply: "Opera, gossip, and people who ask what she likes. You'll destroy her. In a nice way." },
              { tone: 'witty', text: "Does the coven have a sign-in sheet? Or do I sign in something red?", reply: "Pen is fine. We modernized in 1953. Augustin still uses a quill to annoy everyone." },
              { tone: 'bold',  text: "Tell Ottoline I'll be there Tuesday. I'll buy the first round.", reply: "Oh, that was a mistake. She orders the oldest bottle on the menu. Every time. Welcome." },
            ] },
            { them: "Augustin wants to know if {theyre} 'a day person.' He says it the way your grandma asks if someone's a good influence." },
            { choices: [
              { tone: 'sweet', text: "Tell him I'll adjust. Nights are nicer with {name} anyway.", reply: "He made a noise like a deflating accordion. That's approval, I'm told. I'm also blushing, which is rare for me." },
              { tone: 'witty', text: "Tell him I'm a brunch-at-3pm person. A twilight compromise.", reply: "He said 'acceptable' and went back to his quill. You've charmed a man who distrusts the sun AND ballpoints." },
              { tone: 'bold',  text: "Tell him I'll stay up till sunrise. Then I'll draw the curtains for you.", reply: "The whole coven went 'oooh.' Ottoline is fanning herself. Thanks a lot. I'll never live this down. Literally." },
            ] },
            { them: "They've been my family for three hundred years. I don't bring people to The Velvet. You'd be the first in a very long time." },
          ],
          keepsake: { title: 'Tuesday at The Velvet', text: "{name}'s centuries-old coven gave you a seat at the table. It's just red wine." },
        },
        {
          title: 'Portraits',
          emoji: '🖼️',
          topics: ['family'],
          beats: [
            { them: "I was tidying up and found a portrait of my sister, Lise. Painted in 1801. She hated sitting still for it." },
            { them: "She lived a long, happy life. Grandkids, a bakery, the works. I watched it all from a distance. That's the part nobody puts on posters." },
            { them: "Sorry. I'm usually the funny one. I'm not sure why I'm telling you this at 3am." },
            { choices: [
              { tone: 'sweet', text: "You don't have to be funny with me. Tell me about Lise.", reply: "She stole my boots and never gave them back. She laughed like a goose. I miss her. Thank you for asking." },
              { tone: 'witty', text: "3am is the official hour of honesty. It's in the bylaws.", reply: "Of course you know the bylaws. Fine. Honesty hour. I liked having a sister. I like having you." },
              { tone: 'bold',  text: "I'm coming over. Nobody should look at old portraits alone.", reply: "It's very late. You'd come anyway? ...Bring snacks. I'll make tea. I still make excellent tea." },
            ] },
            { them: "The thing about living a long time is you get careful. You stop letting people matter. It hurts less. I've been careful for decades." },
            { choices: [
              { tone: 'sweet', text: "You don't have to be careful with me. I'll be gentle.", reply: "That might be the most dangerous thing anyone's said to me. I mean that kindly." },
              { tone: 'witty', text: "Careful is overrated. Look where careful got your capes.", reply: "My capes were perfect. But fine. Point taken. Careful is a bit boring." },
              { tone: 'bold',  text: "I want to matter to you. I'm not asking for less.", reply: "You already do. That's the problem. Or the solution. I'm still deciding." },
            ] },
            { them: "Lise would've liked you. She liked anyone who could make me stop brooding. You're very good at it." },
          ],
          keepsake: { title: 'Lise, 1801', text: 'At 3am, {name} showed you a portrait of Lise, a sister still very much missed.' },
        },
        {
          title: 'Almost Sunrise',
          emoji: '🌅',
          topics: [],
          beats: [
            { them: "Strange request. There's a rooftop by the cinema where you can watch the sky go pink. I can stay until the last minute. Join me?" },
            { them: "I haven't seen a sunrise in two hundred years. I've seen every minute right before it, though. Those are the best ones, honestly." },
            { choices: [
              { tone: 'sweet', text: "I'd love to share that minute with you.", reply: "Good. Bring a blanket. I run cold. Professionally cold." },
              { tone: 'witty', text: "Ideal. All the romance, none of the combustion.", reply: "That's the plan. Spontaneous combustion is a terrible look on a date." },
              { tone: 'bold',  text: "I'll be there. And I'll walk you inside at the last second.", reply: "A dramatic exit. Yes. You understand me disturbingly well." },
            ] },
            { them: "The sky's going violet. Gold soon. I've got maybe four minutes. I wanted to spend them saying something true." },
            { choices: [
              { tone: 'sweet', text: "Then say it. I'm right here.", reply: "I've lived a very long time, and you're my favorite part of it. There. Four minutes was plenty." },
              { tone: 'witty', text: "Quick, say it before you're a very romantic pile of ash.", reply: "Rude. Accurate. Fine: I like you a ridiculous amount. Centuries' worth. Now I'm going inside." },
              { tone: 'bold',  text: "Say it, then kiss me before the sun does.", reply: "Demanding. Correct. I'm falling for you. There. Come here, we've got ninety seconds." },
            ] },
            { them: "That's the closest I've been to a sunrise in two centuries. Worth it. Every second. 🦇" },
          ],
          keepsake: { title: 'Four Minutes', text: 'You spent the last minutes before sunrise on a rooftop with {name}.' },
          ending: {
            close: "So. Late showings, Tuesdays at The Velvet, and every pink sky from the safe side of the door. I'd like a few decades of that. With you. 🦇",
            apart: "Whatever comes next, I'll remember four minutes on a rooftop before sunrise, and you in them. I have a very long time to remember something nice.",
          },
        },
      ],
    },

    /* ---------------- Fae ---------------- */
    { type: 'fae', creature: 'Fae', emoji: '🧚', age: 26, archetype: 'witty',
      hobbies: ['art', 'dancing', 'music'], venue: 'arcade', colors: ['#f9a8d4', '#c4b5fd'], favGift: 'vinyl',
      job: 'Jewelry maker', bio: "Jewelry maker, collector of shiny things. I don't say thanks. It's a whole thing.",
      opener: "Hi! I like your profile. That's not a compliment, it's an observation. Fae rules. (It's a compliment.) ✨",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "I observe that your profile is lovely too. Purely factual, of course. ✨" },
          { tone: 'witty', text: "Noted. I won't say thanks. I'll just make gratitude-adjacent noises." },
          { tone: 'bold',  text: "Observe this, then: I'd very much like to see you in person." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's where I feel the most like me. A little magic of my own." },
          { tone: 'witty', text: "Enough that I'd trade my true name for more of it. Kidding. Mostly." },
          { tone: 'bold',  text: "Enough to show you sometime. No bargains required." },
        ],
        question: {
          text: "A riddle, then: what would you trade for one perfect evening? Careful, I take deals seriously. 🧚",
          choices: [
            { tone: 'sweet', text: "An afternoon of my time, and I'd throw in a picnic." },
            { tone: 'witty', text: "One slightly used umbrella and a coupon. Final offer." },
            { tone: 'bold',  text: "Nothing. I'd just want the evening with you, no fine print." },
          ],
        },
      },
      variants: {
        male:      { name: 'Linden', pronouns: 'he/him',
          look: { top: 'shortWaved', hairColor: 'b5e8c3', skinColor: 'd08b5b', clothing: 'graphicShirt', clothesColor: 'ffafb9' } },
        female:    { name: 'Briar', pronouns: 'she/they', prUse: 'she/her',
          look: { top: 'curly', hairColor: 'f5b8e8', skinColor: 'ae5d29', accessories: 'round', accessoriesProbability: '100', clothing: 'overall', clothesColor: 'a7ffc4' } },
        nonbinary: { name: 'Pell', pronouns: 'they/them',
          look: { top: 'shaggy', hairColor: 'c4b5fd', skinColor: 'ffdbb4', accessories: 'round', accessoriesProbability: '100', clothing: 'shirtScoopNeck', clothesColor: 'ffffb1' } },
      },
      stories: [
        {
          title: 'Finders Keepers',
          emoji: '✨',
          topics: [],
          beats: [
            { them: "Emergency. I found a bottle cap so shiny it should be illegal. I'm making it into earrings. Possibly a crown." },
            { them: "Also, if I never say thank you, it's not rude. It's fae rules. Saying it means I owe you. Very messy. Long story. Contracts." },
            { choices: [
              { tone: 'sweet', text: "You never have to thank me. I just like making you smile.", reply: "Careful, that sounded like a gift with no strings. Fae find that suspicious. And very cute." },
              { tone: 'witty', text: "So if I hold the door, you're legally obligated to... what? Nod?", reply: "I nod with deep gratitude-adjacent energy. Then I say 'what a door.' It's a loophole." },
              { tone: 'bold',  text: "Then I'm going to spoil you rotten and you can't do anything about it.", reply: "That's a terrifying threat. I accept. I mean, I acknowledge. Carefully." },
            ] },
            { them: "Earring update: they're done. One bottle cap, one blue glass bead, and a tiny feather I fought a pigeon for." },
            { choices: [
              { tone: 'sweet', text: "They sound beautiful. I'd love to see them.", reply: "Photo incoming. They catch the light. I spent an hour just holding them up to the window." },
              { tone: 'witty', text: "Who won the pigeon fight, though? Be honest.", reply: "Technically the pigeon. Spiritually, me. He'll tell it differently. Pigeons are liars." },
              { tone: 'bold',  text: "Meet me at the arcade. Wear them. I'll win you something shiny.", reply: "Shiny? You know my weakness. You're dangerous. Arcade, 8pm. Bring tokens." },
            ] },
            { them: "You're good at this. Talking to me without getting tangled in the rules. Most people trip over them. ✨" },
          ],
          keepsake: { title: 'Bottle Cap Earrings', text: '{name} made earrings from a bottle cap and a feather won from a pigeon, mostly fairly.' },
        },
        {
          title: 'The Laundromat Court',
          emoji: '🪩',
          topics: ['drinking'],
          beats: [
            { them: "My court is having a midsummer revel. It's in a laundromat after hours. Fae are adaptable. There's honey wine and a disco ball." },
            { them: "Thistle saw your photo and asked if you're 'trustworthy or just pretty.' I said both. She said 'impossible.'" },
            { choices: [
              { tone: 'sweet', text: "Tell Thistle I'll bring her something shiny.", reply: "She just gasped. You bribed a fae in one text. That's a very old-fashioned courtship move. Respect." },
              { tone: 'witty', text: "Tell her I'm 70% trustworthy, 30% pretty, 100% coming.", reply: "She respects math. She said 'acceptable.' From Thistle that's basically a hug." },
              { tone: 'bold',  text: "Tell her to judge me in person. I'll out-dance anyone there.", reply: "Oh, now you've done it. The court takes dance-offs very seriously. There's a crown. It's tinfoil. It's sacred." },
            ] },
            { them: "Revel rules: don't eat anything that glows, don't give your full name, and don't promise to dance till dawn. Unless it's with me." },
            { choices: [
              { tone: 'sweet', text: "I'll stay by your side all night. Tell me if I'm doing it wrong.", reply: "You won't. But I'll stay close anyway. For tactical reasons. Very tactical. Purely." },
              { tone: 'witty', text: "No glowing snacks. Got it. Is glow-in-the-dark candy a loophole?", reply: "Excellent question. Yes. That's how my cousin ended up engaged to a moth. Don't ask." },
              { tone: 'bold',  text: "Then I promise to dance with you till dawn.", reply: "You promised a fae. Out loud. That's binding. Good. I'm keeping it." },
            ] },
            { them: "Thistle says {they} can come back next year. That's the nicest thing she's said since 1987. I'm very smug about it." },
          ],
          keepsake: { title: 'Midsummer Revel', text: "{name}'s court let you into the laundromat revel, disco ball and all." },
        },
        {
          title: 'Little Thorn',
          emoji: '🌹',
          topics: [],
          beats: [
            { them: "Can I tell you something real? {name} isn't my true name. Fae don't give those out. Names have power, and people can use it." },
            { them: "People have tried. Someone once tricked half of mine out of me at a party, just to see what they could make me do." },
            { them: "So I'm careful. All the loopholes, all the 'what a door.' It's armor. It gets heavy sometimes." },
            { choices: [
              { tone: 'sweet', text: "You don't have to tell me anything. I like {name}. I like you.", reply: "That's... a really good answer. The best one, maybe. My wings are doing a nervous flutter." },
              { tone: 'witty', text: "For the record, I'd only use your name to order you pizza.", reply: "Pizza under my true name. Imagine the power. Endless garlic knots. Okay, I'm smiling." },
              { tone: 'bold',  text: "Take the armor off around me. I'll keep you safe.", reply: "Big promise. Fae notice promises. I'm writing this one down in very small, very permanent letters." },
            ] },
            { them: "Here's what I can give you. My nickname at court is 'Little Thorn.' Only friends use it. You can, if you want." },
            { choices: [
              { tone: 'sweet', text: "I'll use it carefully. Little Thorn.", reply: "Oh. Seeing it from you, even typed, is a lot. In a good way. A very good way." },
              { tone: 'witty', text: "Little Thorn. Very metal. I need a nickname now too.", reply: "Easy. You're 'Loophole.' Because you keep finding the gap in my walls. That's a compliment." },
              { tone: 'bold',  text: "Little Thorn. I'm going to say it a lot.", reply: "You'd better. Otherwise what's the point of letting you have it? 🧚" },
            ] },
            { them: "I don't do this. Hand out pieces of me. But with you it doesn't feel like losing something. It feels like a fair trade." },
          ],
          keepsake: { title: 'Little Thorn', text: '{name} trusted you with the nickname only {ctheir} friends get to use.' },
        },
        {
          title: 'Four Thousand Tickets',
          emoji: '💍',
          topics: [],
          beats: [
            { them: "Meet me at the arcade. I've been saving prize tickets for two months. 4,200 tickets. I'm finally getting the big shiny thing." },
            { them: "Okay, I'm at the counter. The big shiny thing is a light-up crystal unicorn. And there's a second thing. Ring pops. Two of them." },
            { choices: [
              { tone: 'sweet', text: "{name}, you saved all that for us? That's so lovely.", reply: "Don't say lovely, I'll short-circuit. Yes. For us. Hold out your hand." },
              { tone: 'witty', text: "A crystal unicorn AND ring pops? You're a menace with a ticket budget.", reply: "I'm a strategist. The unicorn is for the shelf. The ring pops are for something more important." },
              { tone: 'bold',  text: "Get the ring pops. I want one on my finger right now.", reply: "Demanding. I love it. Here. Strawberry. It's the best flavor and that's not up for debate." },
            ] },
            { them: "Fae don't do 'thank you.' But we do trades. Fair ones. So here's mine: I want to give you something I can't take back." },
            { choices: [
              { tone: 'sweet', text: "Whatever you give me, I'll take care of it.", reply: "It's this: you're the first person I've ever wanted to owe. Isn't that funny? I'm not scared of it." },
              { tone: 'witty', text: "Is this a contract? Do I need to read the fine print?", reply: "The fine print says '{name} likes you very much, indefinitely.' No loopholes. I checked twice." },
              { tone: 'bold',  text: "Then kiss me. Fair trade.", reply: "A kiss for a kiss. Perfectly balanced. Fae lawyers would weep. Come here." },
            ] },
            { them: "You gave me so many things without asking for anything back. I never once said it. So, just this once, rules be damned: thank you. ✨" },
          ],
          keepsake: { title: 'Strawberry Ring Pop', text: '{name} broke the oldest fae rule for you and said thank you.' },
          ending: {
            close: "There. Said it. Now I owe you, forever, and I've never been happier to be in debt. Same arcade next week? Bring tokens. And your ring pop. 💍",
            apart: "Whatever comes next, I meant it. Thank you. I don't say it to anyone. Keep that one safe for me. ✨",
          },
        },
      ],
    },

    /* ---------------- Ghost ---------------- */
    { type: 'ghost', creature: 'Ghost', emoji: '👻', age: 28, archetype: 'sweet',
      hobbies: ['books', 'music', 'coffee'], venue: 'bookstore', colors: ['#cfd9df', '#a3b8cc'], favGift: 'latte',
      job: 'Bookshop ghost (unpaid)', bio: '28 since 1923. Lives in a bookshop, rent-free. Loves the smell of coffee.',
      opener: "Hello! Forgive my typing, I'm still new to keyboards. And phones. And most things after 1923. 👻",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "Your typing is perfect. Take all the time you need, I'm not going anywhere. 👻" },
          { tone: 'witty', text: "Welcome to the future. We have memes now. Brace yourself." },
          { tone: 'bold',  text: "A whole century and you picked me to message? I'm honored." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's my calm place. A bit like a quiet bookshop, I'd guess." },
          { tone: 'witty', text: "So into it that I might end up haunting the store someday." },
          { tone: 'bold',  text: "Enough to teach you the modern version. Private lessons. 😉" },
        ],
        question: {
          text: "I've missed a century of music. What's one song I simply must hear? 🎶",
          choices: [
            { tone: 'sweet', text: "Something soft and slow. I'll play it for you in the bookshop." },
            { tone: 'witty', text: "Start with the Macarena. It'll explain a lot about us, sadly." },
            { tone: 'bold',  text: "I'll make you a whole playlist. Fair warning: they're all love songs." },
          ],
        },
      },
      variants: {
        male:      { name: 'Ezra', pronouns: 'he/him',
          look: { top: 'theCaesarAndSidePart', hairColor: 'c9d6e3', skinColor: 'dce8f0', clothing: 'collarAndSweater', clothesColor: 'b8c9d9' } },
        female:    { name: 'Clementine', pronouns: 'she/her',
          look: { top: 'bob', hairColor: 'c9d6e3', skinColor: 'dce8f0', clothing: 'shirtScoopNeck', clothesColor: 'b8c9d9' } },
        nonbinary: { name: 'Arden', pronouns: 'they/them',
          look: { top: 'shortRound', hairColor: 'c9d6e3', skinColor: 'dce8f0', accessories: 'prescription01', accessoriesProbability: '100', clothing: 'collarAndSweater', clothesColor: 'cfd9df' } },
      },
      stories: [
        {
          title: 'Hazelnut',
          emoji: '☕',
          topics: [],
          beats: [
            { them: "Hello! It's {name}. I'm typing on the shop's old laptop. It took me three weeks to learn to press keys. Ghost fingers are very floaty." },
            { them: "Could I ask a favor? Would you bring a coffee when you visit? I can't drink it, but I love the smell. It's the best part of mornings." },
            { choices: [
              { tone: 'sweet', text: "Of course. I'll bring one every time. What's your favorite smell?", reply: "Hazelnut! It smells like 1923 and a bakery on Fenn Street. Oh, you've made my week already." },
              { tone: 'witty', text: "So you want a coffee purely as an air freshener? Very fancy.", reply: "Ha! Yes. I'm a ghost of refined tastes and zero taste buds. A tragic combination." },
              { tone: 'bold',  text: "I'll bring two. One for me, one for you to haunt.", reply: "Haunt a coffee! I've never thought of it. I'll float right over it. Very dignified." },
            ] },
            { them: "The shop cat, Professor, can see me. He sits in my lap. Well, through my lap. He doesn't mind. Neither do I." },
            { choices: [
              { tone: 'sweet', text: "That's the sweetest thing I've ever heard. He has good taste.", reply: "He does! He also knocks books off the shelves when I want to read. He's an excellent assistant." },
              { tone: 'witty', text: "So the cat knows the shop is haunted and just... works there.", reply: "He's very professional. Hence the name. On payroll since 2015. Paid in sardines." },
              { tone: 'bold',  text: "Tomorrow. Coffee. You, me, and Professor. It's a date.", reply: "A date? Oh my. Yes. I'll straighten my collar. It's been straight since 1923, but still." },
            ] },
            { them: "I've been in this shop a long time, and today was one of the nicer days. 👻" },
          ],
          keepsake: { title: 'Hazelnut', text: 'You promised to bring {name} a coffee every visit, just for the smell.' },
        },
        {
          title: 'Midnight Book Club',
          emoji: '🕯️',
          topics: [],
          beats: [
            { them: "Some news. Every Friday at midnight, the ghosts from the block gather here for book club. They've asked to meet you." },
            { them: "There's Mrs. Halloway from the bakery, a very polite Victorian gentleman named Barnaby, and Dana, from 1998, who only talks about grunge." },
            { choices: [
              { tone: 'sweet', text: "I'd love to meet them. What should I bring?", reply: "Something with a smell! Mrs. Halloway misses cinnamon rolls terribly. You'll be the guest of the century." },
              { tone: 'witty', text: "A ghost book club. Do you only read ghost-written books?", reply: "Ha! Barnaby laughed so hard the lamps flickered. He's going to quote you for decades." },
              { tone: 'bold',  text: "Tell them I'm coming Friday. And I'm picking the book.", reply: "Oh, bold! Dana says 'whatever, cool,' which Barnaby says is high praise in her dialect." },
            ] },
            { them: "Mrs. Halloway asked if {theyre} 'the one {name} keeps sighing about.' I told her I don't sigh. The curtains moved. Everyone saw." },
            { choices: [
              { tone: 'sweet', text: "Tell her I sigh about you too.", reply: "She clapped. When ghosts clap, the windows rattle. A man walking his dog outside is very confused." },
              { tone: 'witty', text: "Tell her the curtains are a reliable witness.", reply: "The curtains have been here since 1910. They've seen everything. They're very discreet, usually." },
              { tone: 'bold',  text: "Tell her yes. I'm the one. Get used to me.", reply: "Dana said 'oh, {theyre} intense, I like it.' Barnaby fainted. Ghosts can't faint. He found a way." },
            ] },
            { them: "For a hundred years, these were the only people who talked to me. It's wonderful to have someone from the living side, too." },
          ],
          keepsake: { title: 'Midnight Book Club', text: "The ghosts of the block met you at {name}'s Friday book club. The curtains approved." },
        },
        {
          title: 'Fenn Street, 1923',
          emoji: '📜',
          topics: ['family'],
          beats: [
            { them: "May I tell you something? I don't remember everything from before. But I remember my mother humming while she made coffee." },
            { them: "I was 28. I worked at a printing press. There was a girl I liked, and then a boy I liked more, which was very confusing in 1923." },
            { them: "Then I was here. And everyone I knew went on without me. I don't blame them. I just wish I'd said goodbye." },
            { choices: [
              { tone: 'sweet', text: "I'm so sorry, {name}. I'm here now, and I'm not going anywhere.", reply: "That means more than I can type. I've been a ghost a long time. I've never felt less like one." },
              { tone: 'witty', text: "For the record, 1923 sounds like a very confusing year to like boys.", reply: "Ha! It was. Nobody had the words. Now there are so many words. I'm reading all of them." },
              { tone: 'bold',  text: "Then say it now. Say goodbye to them. I'll be here while you do.", reply: "...All right. I'll go to the window. Give me a minute. Thank you for staying." },
            ] },
            { them: "I said it. Out loud, to the street. The streetlight flickered. I like to think someone heard." },
            { choices: [
              { tone: 'sweet', text: "I'm sure they did. And I'm proud of you.", reply: "Proud of a ghost. Nobody's been proud of me since a typesetting contest in 1921. I came second." },
              { tone: 'witty', text: "A flickering streetlight is basically a reply in ghost.", reply: "It is! It's ghost texting. You've learned our language faster than Barnaby did." },
              { tone: 'bold',  text: "Come here. I want to hug you, even if I go right through.", reply: "You'll go right through. It'll feel like a cool breeze. Let's do it anyway. Please." },
            ] },
            { them: "Thank you for letting me be sad. Ghosts are supposed to be spooky, not sad. You let me be both." },
          ],
          keepsake: { title: 'The Streetlight', text: '{name} finally said goodbye to 1923, and you stayed through all of it.' },
        },
        {
          title: 'First Frost',
          emoji: '❄️',
          topics: [],
          beats: [
            { them: "Something rare is happening. Once every few years, on the first frost, I'm solid for one hour. Just one. It's tonight." },
            { them: "I've spent every one of those hours alone, in the shop, holding books. This time I'd like to hold a coffee cup. And maybe your hand." },
            { choices: [
              { tone: 'sweet', text: "I'll be there. With hazelnut coffee, hot.", reply: "Hazelnut! You remembered. I'll be the one by the window, trying not to cry before it starts." },
              { tone: 'witty', text: "One hour of being solid. What's the plan? Stub a toe? Eat a sandwich?", reply: "All of it! A sandwich, a hand, a stubbed toe for authenticity. The full living-person experience." },
              { tone: 'bold',  text: "Tell me exactly when. I'm not missing a single minute.", reply: "The frost comes at eleven. Come at 10:55. Please don't be late. I'll be watching the clock." },
            ] },
            { them: "It's working. I'm holding the cup. It's so warm. I forgot warm. You're laughing at me, and I don't mind at all." },
            { choices: [
              { tone: 'sweet', text: "I'm laughing because you're so happy. It's beautiful.", reply: "I am happy. A hundred years, and this is the happiest I've been. Hold my hand. Just in case." },
              { tone: 'witty', text: "You're holding that latte like it's a newborn.", reply: "It IS precious. Look at it. Foam! I could write a poem about this foam. I might." },
              { tone: 'bold',  text: "Put down the cup. We've got forty minutes. Kiss me.", reply: "Oh. Oh my. Yes. Setting the coffee down very carefully. 1923 me would faint." },
            ] },
            { them: "The hour's nearly up. I'm going a little see-through. I wanted to say, before I fade: this was worth waiting a century for. 👻" },
          ],
          keepsake: { title: 'One Warm Hour', text: 'On the first frost, {name} was solid for one hour, and spent every minute of it with you.' },
          ending: {
            close: "Next frost, and every one after, I'll be solid for you. And every day between, I'll be here among the books, smelling your coffee. Happily. 👻",
            apart: "Whatever happens, I held a warm cup and a warm hand after a hundred years. That's yours. I'll haunt that memory gladly, forever.",
          },
        },
      ],
    },

    /* ---------------- Gargoyle ---------------- */
    { type: 'gargoyle', creature: 'Gargoyle', emoji: '🗿', age: 34, archetype: 'adventurous',
      hobbies: ['travel', 'art', 'fitness'], venue: 'dinner', colors: ['#757f9a', '#d7dde8'], favGift: 'plant',
      job: 'Rooftop night guardian', bio: "34-ish, give or take 300 years. Stone by day. Soft by night. Don't tell.",
      opener: "Greetings. I watched over the city all night and decided you were worth a message. That's high praise. 🗿",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "That's really sweet. Thank you for keeping the city safe last night. 🗿" },
          { tone: 'witty', text: "High praise from someone who's seen 300 years of profiles. I'll take it." },
          { tone: 'bold',  text: "Worth a message? I was hoping for worth a dinner." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's my way of slowing down. You'd like it, it's very peaceful." },
          { tone: 'witty', text: "I'm devoted. Stand-on-a-ledge-for-centuries devoted. Nearly." },
          { tone: 'bold',  text: "Enough to take you along. You bring the night, I'll bring the plans." },
        ],
        question: {
          text: "From up on my roof I see the whole city. Which spot would you want to share with me?",
          choices: [
            { tone: 'sweet', text: "The little park by the river. It feels like a secret." },
            { tone: 'witty', text: "Your roof, obviously. I hear the view's great and the company is stone-cold." },
            { tone: 'bold',  text: "Anywhere, as long as you're the one showing me around." },
          ],
        },
      },
      variants: {
        male:      { name: 'Corbel', pronouns: 'he/him',
          look: { top: 'shortFlat', hairColor: '5f6b70', skinColor: 'a3a8ab', facialHair: 'beardMajestic', facialHairProbability: '100', clothing: 'shirtCrewNeck', clothesColor: '4a5560' } },
        female:    { name: 'Agate', pronouns: 'she/her',
          look: { top: 'bun', hairColor: '5f6b70', skinColor: 'a3a8ab', clothing: 'overall', clothesColor: '929598' } },
        nonbinary: { name: 'Flint', pronouns: 'they/them',
          look: { top: 'shavedSides', hairColor: '5f6b70', skinColor: 'a3a8ab', clothing: 'hoodie', clothesColor: '4a5560' } },
      },
      stories: [
        {
          title: 'Raccoon Watch',
          emoji: '🦝',
          topics: [],
          beats: [
            { them: "Status report from the roof: all quiet. One raccoon attempted a break-in. I glared at it. It left. I am very effective." },
            { them: "I guard this block from dusk to dawn. At sunrise I turn to stone. So if I stop texting at 6:42, I'm not ignoring you. I'm a statue." },
            { choices: [
              { tone: 'sweet', text: "Then I'll say goodnight at 6:41. Every time.", reply: "Every time? That's... noted. I'm logging it in the guard book. Under 'important.'" },
              { tone: 'witty', text: "So you're the original 'stone cold' texter.", reply: "Funny. My comrades would laugh. I will not. I am very serious. (I'm smiling. Don't tell.)" },
              { tone: 'bold',  text: "I'm coming up to the roof tonight. Show me your patrol.", reply: "Good. Fire escape, east side. Wear sneakers. I'll keep you from falling. That's my whole job." },
            ] },
            { them: "Update: the raccoon came back with a friend. They're trying to look casual. I respect the effort, frankly." },
            { choices: [
              { tone: 'sweet', text: "Maybe they just want to be near you. You seem cozy, in a granite way.", reply: "Cozy. Nobody's ever called me cozy. I have wings and horns. ...I'll allow it." },
              { tone: 'witty', text: "A two-raccoon heist. You need backup. Should I bring a broom?", reply: "Bring the broom. And snacks. Raccoons negotiate better when fed. So do gargoyles." },
              { tone: 'bold',  text: "Hold the line. I'm bringing reinforcements: pizza.", reply: "Pizza. On my roof. Tonight. You understand strategy. I'm impressed. And hungry." },
            ] },
            { them: "Three hundred years on rooftops and nobody's ever offered to come up. Stay as long as you like. Till 6:41, anyway. 🗿" },
          ],
          keepsake: { title: 'Goodnight at 6:41', text: '{name} explained why sunrise means silence, and you started saying goodnight first.' },
        },
        {
          title: 'The Grotesques',
          emoji: '⛪',
          topics: ['family'],
          beats: [
            { them: "My siblings from the cathedral are visiting. Basalt, Moss, and Little Gutter. We're not related. Same quarry, though. Same thing." },
            { them: "They want to inspect you. Gargoyle tradition. They sit very still and stare. Don't take it personally. It means they like you." },
            { choices: [
              { tone: 'sweet', text: "I'll sit still and stare right back. Respectfully.", reply: "Moss just said 'good one.' About you. Moss has spoken four times this decade. That's a big deal." },
              { tone: 'witty', text: "Is there a staring contest? Because I'll lose immediately.", reply: "You'd lose to all three. And to the pigeons. Little Gutter laughed, which shook a shingle loose." },
              { tone: 'bold',  text: "Bring them up. I'll stare down every single gargoyle.", reply: "Basalt says you're 'a sturdy one.' That's our highest compliment. It's what we say about good bridges." },
            ] },
            { them: "Basalt wants to know if {theyre} 'afraid of heights.' We live on roofs. It's basically our 'do you want kids' question." },
            { choices: [
              { tone: 'sweet', text: "A little. But I'm not afraid when you're there.", reply: "Little Gutter made a squeaking noise. Basalt shushed him. I'm fine. Statues don't blush. Visibly." },
              { tone: 'witty', text: "Not heights. Just the sudden stop at the bottom.", reply: "Basalt actually laughed. It sounded like a small landslide. You've done the impossible." },
              { tone: 'bold',  text: "Not at all. Next time I'm sitting on the edge with you.", reply: "The edge. With me. ...Moss is nodding. Moss never nods. You're on a roll." },
            ] },
            { them: "They're loud and stony and they'd jump off a building for me. Easily. We have wings. I'd like them to be yours too, someday." },
          ],
          keepsake: { title: 'A Sturdy One', text: "{name}'s quarry-siblings stared at you, very still, which means they like you." },
        },
        {
          title: 'Stone at Sunrise',
          emoji: '🌄',
          topics: ['body'],
          beats: [
            { them: "Something I don't talk about. When I turn to stone, I'm awake. I can't move, but I feel the sun. I hear the city. All day." },
            { them: "People used to climb up and carve their names into me. Kids, mostly. I couldn't stop them. I still have a 'J.T. 1887' on my left wing." },
            { them: "So I guard everyone. Hard to explain why it matters so much. I just don't want anyone else to feel like that." },
            { choices: [
              { tone: 'sweet', text: "That makes so much sense. You protect people because you know how it feels.", reply: "...Yes. That's it exactly. Nobody's ever put it that simply. I'm a little rattled." },
              { tone: 'witty', text: "J.T. 1887 better hope I never invent time travel.", reply: "You'd fight a Victorian child for me? Absolutely terrifying. I'm charmed." },
              { tone: 'bold',  text: "Tomorrow at sunrise, I'm sitting next to you. All day. Nobody touches you.", reply: "All day? It's twelve hours of me being a rock. ...You mean it. You actually mean it." },
            ] },
            { them: "You don't have to, you know. Sit with a statue. It's boring. The pigeons will judge you." },
            { choices: [
              { tone: 'sweet', text: "I'll bring a book and read it to you. You'll hear it.", reply: "I'll hear every word. I'll remember all of it. Please pick something with a dragon in it." },
              { tone: 'witty', text: "The pigeons can judge. I'll judge them back.", reply: "Good. Pigeons have never been judged in their lives. It'll be a cultural shock." },
              { tone: 'bold',  text: "Not boring. It's you. I'll be there at 6:40 sharp.", reply: "Two minutes of me, then twelve hours of stone. And you're still coming. I don't understand you. I like you." },
            ] },
            { them: "For three hundred years, I've been the one keeping watch. Nobody's ever watched over me. I don't know what to do with that." },
          ],
          keepsake: { title: 'J.T. 1887', text: '{name} told you what it feels like to be stone, and you offered to keep watch for once.' },
        },
        {
          title: 'Dusk Watch',
          emoji: '🗿',
          topics: [],
          beats: [
            { them: "You sat with me all day. I heard you reading. Laughing at pigeons. Humming. And now the sun's going down and I can move again." },
            { them: "First thing I wanted to do was find you. You're still here. On my roof. Asleep with the book on your face." },
            { choices: [
              { tone: 'sweet', text: "Good evening, {name}. I told you I'd stay.", reply: "You did. The whole day. I don't think anyone's ever kept a promise to me before." },
              { tone: 'witty', text: "Your roof is extremely uncomfortable. Five stars anyway.", reply: "Granite is not known for lumbar support. I'll get a cushion. I'll get ten cushions." },
              { tone: 'bold',  text: "You're moving. Good. Come here.", reply: "Coming. Carefully. I'm heavy and you're very breakable. Okay. Okay. This is nice." },
            ] },
            { them: "I want to show you something. Hold on to me. Tight. We're going to the cathedral spire. Best view in the city." },
            { choices: [
              { tone: 'sweet', text: "I trust you. Let's go.", reply: "Hold on. Wings out. ...There. The whole city's lit up. And it's quiet. And you're here." },
              { tone: 'witty', text: "Is this flying, or falling with confidence?", reply: "Falling with excellent confidence and wings. There. We landed. See? Graceful. Mostly." },
              { tone: 'bold',  text: "Fly me up there, then. And kiss me at the top.", reply: "Demands. From a human. On my spire. ...Yes. Absolutely yes. Hold on." },
            ] },
            { them: "I've guarded this city for three hundred years. I think I'd like to guard you too. If you'll let me. You don't have to answer yet." },
          ],
          keepsake: { title: 'The Spire', text: 'After a whole day as stone, {name} flew you to the top of the cathedral at dusk.' },
          ending: {
            close: "Then I'll guard you, every night, and you'll sit with me, every sunrise. Basalt already carved our initials. Properly. With permission. 🗿",
            apart: "Whatever you decide, you sat with a statue for twelve hours and made it feel like home. I'll remember that through every sunrise.",
          },
        },
      ],
    },

    /* ---------------- Siren ---------------- */
    { type: 'siren', creature: 'Siren', emoji: '🎶', age: 31, archetype: 'witty',
      hobbies: ['music', 'dancing', 'cooking'], venue: 'dinner', colors: ['#6a3093', '#a044ff'], favGift: 'tickets',
      job: 'Jingle singer', bio: 'Jingle singer. My voice is a little too persuasive. I hum responsibly.',
      opener: "Hi! I'm a siren, so I'll type instead of sending a voice memo. The last one made a guy sell me his boat. 🎶",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "Typing is lovely too. I'd still love to hear you sing someday. 🎶" },
          { tone: 'witty', text: "Good call. I don't own a boat, but I'd hate to lose my bike." },
          { tone: 'bold',  text: "Send the voice memo. I'll take my chances." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's my comfort thing. It always puts a song in my head." },
          { tone: 'witty', text: "Enough to sell a boat for it. If I had a boat." },
          { tone: 'bold',  text: "Enough to serenade you over it. Badly. You'd love it." },
        ],
        question: {
          text: "Rate your karaoke confidence from 1 to 10. Be honest, I can tell. 🎤",
          choices: [
            { tone: 'sweet', text: "A solid 4. But I'd sing anything if you were duetting." },
            { tone: 'witty', text: "Zero. My shower has filed a noise complaint." },
            { tone: 'bold',  text: "10. Pick the song and I'll prove it to you." },
          ],
        },
      },
      variants: {
        male:      { name: 'Anselm', pronouns: 'he/him',
          look: { top: 'dreads02', hairColor: '2c1b18', skinColor: '614335', clothing: 'blazerAndShirt', clothesColor: '6a3093' } },
        female:    { name: 'Nerys', pronouns: 'she/her',
          look: { top: 'bigHair', hairColor: 'c93305', skinColor: 'd08b5b', clothing: 'shirtVNeck', clothesColor: 'ff488e' } },
        nonbinary: { name: 'Sable', pronouns: 'they/them',
          look: { top: 'curvy', hairColor: '5199e4', skinColor: 'edb98a', clothing: 'graphicShirt', clothesColor: '262e33' } },
      },
      stories: [
        {
          title: 'The Yogurt Incident',
          emoji: '🎙️',
          topics: ['work'],
          beats: [
            { them: "Rough day at the studio. I sang a yogurt jingle and the sound engineer bought forty-two yogurts. On the spot. Without blinking." },
            { them: "Siren thing. If I sing at full voice, people get... enthusiastic. I'm supposed to hum at 30%. I got carried away. It was a great jingle." },
            { choices: [
              { tone: 'sweet', text: "Honestly? That just means you're really good at what you do.", reply: "That's generous. The engineer says so too, between yogurts. He's very full." },
              { tone: 'witty', text: "Forty-two yogurts. Is that a record, or are you holding back?", reply: "The record is a cruise ship that followed me to a karaoke bar in 2019. We don't talk about it." },
              { tone: 'bold',  text: "Sing it for me. Full voice. I'll risk the yogurt.", reply: "Absolutely not. You'd buy a dairy farm. But I'm flattered you'd volunteer." },
            ] },
            { them: "My manager says I need a 'quieter brand.' I suggested interpretive dance. She didn't laugh. She's immune to me. That's why I hired her." },
            { choices: [
              { tone: 'sweet', text: "Your voice is part of you. A quieter brand would be a shame.", reply: "Okay, that's sweet enough that I'm humming at 40% right now. Stand back." },
              { tone: 'witty', text: "Interpretive yogurt dance. Make it happen. I'll buy a ticket.", reply: "Finally, a visionary. You're my new manager. Pay is in yogurt. We have a surplus." },
              { tone: 'bold',  text: "Fire the manager. Start a band. I'll be your first fan.", reply: "A band where nobody can hear the singer properly? Ha. Actually... tell me more. Over dinner." },
            ] },
            { them: "Thanks for this. Most people want to know what I'd sound like singing their name. You asked how my day was. 🎶" },
          ],
          keepsake: { title: 'Forty-Two Yogurts', text: '{name} sang one jingle too well, and you asked about the day instead of the voice.' },
        },
        {
          title: 'Supper Club',
          emoji: '🍽️',
          topics: [],
          beats: [
            { them: "My friends and I have a supper club. Five sirens, one long table, absolutely no music allowed. It's the only safe way for us to eat out." },
            { them: "Delphine wants you to come Saturday. It's a test. If you can sit through dinner with five of us and still pick your own dessert, you pass." },
            { choices: [
              { tone: 'sweet', text: "I'd love to. I'll just look at you the whole time and be fine.", reply: "Oh, that's dangerous. Delphine read it and said '{they} will be fine.' She's never said that about anyone." },
              { tone: 'witty', text: "What if I order dessert first? Does that count as free will?", reply: "Rafe laughed so hard he hummed a little. Two waiters walked into each other. You're a hit." },
              { tone: 'bold',  text: "Tell Delphine I'll pick dessert for the whole table.", reply: "Oh, she loves a power move. She's already pre-approving your tiramisu." },
            ] },
            { them: "Rafe wants to know if {theyre} musical. Careful. If you say yes, he'll start a harmony and the restaurant will close for the night." },
            { choices: [
              { tone: 'sweet', text: "A little. But I'd rather listen to you.", reply: "Rafe put his hand over his heart. Delphine rolled her eyes. That means she agrees with him." },
              { tone: 'witty', text: "I play the kazoo. Professionally. At birthday parties.", reply: "Rafe wants your number. For kazoo reasons. I said no. He can find his own kazoo player." },
              { tone: 'bold',  text: "Tell Rafe I'll duet with him. Let's close the restaurant.", reply: "He's thrilled. The owner, Gus, is not. Gus keeps earplugs behind the bar for this exact reason." },
            ] },
            { them: "We found each other one by one. It's lonely, having a voice you can't really use. They get it. And I think you're starting to." },
          ],
          keepsake: { title: 'Dessert by Free Will', text: "{name}'s siren supper club let you pick your own dessert. You passed." },
        },
        {
          title: 'Quiet',
          emoji: '🤫',
          topics: [],
          beats: [
            { them: "Can I ask something weird? How do you know you actually like me? And not just... the voice?" },
            { them: "I had a whole year once where everyone I met adored me. Then I got a cold, lost my voice for a week, and the whole year evaporated." },
            { them: "So I type. I hum quietly. I keep people where I can be sure. It's a lot of rules for one throat." },
            { choices: [
              { tone: 'sweet', text: "I've never heard you sing. I like you anyway. All of you.", reply: "...Oh. That's true, isn't it. You've never heard me. And you're still here. I need a minute." },
              { tone: 'witty', text: "Your texts have typos. Nobody falls for typos by magic.", reply: "That's the most romantic thing anyone's said about my spelling. And you're right. Ha." },
              { tone: 'bold',  text: "Then sing for me sometime. If I like you less, I'll say so. I won't.", reply: "That's a big bet. You'd risk the yogurt situation? ...Okay. Someday. Not yet. But someday." },
            ] },
            { them: "When I was little, I sang in the bathtub with my head underwater so it wouldn't affect anyone. I still do. It's the only time I'm loud." },
            { choices: [
              { tone: 'sweet', text: "That breaks my heart a little. You deserve to be loud.", reply: "Maybe. With you, I almost believe it. Almost. Give me time." },
              { tone: 'witty', text: "Underwater concerts. Very exclusive venue. Rubber ducks only.", reply: "The ducks are a tough crowd. No applause. Just squeaks. I respect them." },
              { tone: 'bold',  text: "Then sing to me underwater. I'll bring a snorkel.", reply: "You'd snorkel in my bathtub? That's absurd. I'm laughing. I'm also, maybe, falling for you." },
            ] },
            { them: "Thank you for liking the quiet version of me. It's the one I'm least sure anyone wants." },
          ],
          keepsake: { title: 'The Quiet Version', text: '{name} asked if you liked the person or the voice. You had an answer.' },
        },
        {
          title: 'Full Voice',
          emoji: '🎹',
          topics: [],
          beats: [
            { them: "Gus lent me the restaurant after closing. Empty tables, candles, one piano. I'm going to sing for you. Full voice. I'm terrified." },
            { them: "Rule: if you feel the urge to buy a boat, tell me. If you feel the urge to buy yogurt, definitely tell me." },
            { choices: [
              { tone: 'sweet', text: "I'm right here. Whatever happens, I'm still me, and I still like you.", reply: "Okay. Deep breath. Here goes. 🎶" },
              { tone: 'witty', text: "I promise to buy no more than three boats.", reply: "Three is reasonable. Okay. Laughing helped. Here goes. 🎶" },
              { tone: 'bold',  text: "Sing. I'm not scared of you. I'm into you.", reply: "You say that like it's simple. Okay. Eyes on me. Here goes. 🎶" },
            ] },
            { them: "...That was it. Full voice. And you're just sitting there. Smiling. No boat purchases. How do you feel?" },
            { choices: [
              { tone: 'sweet', text: "Exactly like before. Which is: completely gone for you.", reply: "They say the voice can't change someone who already cares. I read that once. I didn't believe it. Until now." },
              { tone: 'witty', text: "Mild urge to buy yogurt. Otherwise, same as before. Very into you.", reply: "Ha! The yogurt thing is involuntary. The rest, though... that's real. That's all you." },
              { tone: 'bold',  text: "Same as before. Now come here and kiss me.", reply: "No song for this part. Just me. Coming over. 💜" },
            ] },
            { them: "I've spent my whole life whispering. Tonight I sang as loud as I wanted, and you stayed you. Best review I've ever had." },
          ],
          keepsake: { title: 'Full Voice', text: '{name} sang at full voice for the first time in years, just for you, and you stayed yourself.' },
          ending: {
            close: "Supper club Saturdays, quiet mornings, and one loud song for you whenever you ask. Gus says we can have the piano on Tuesdays. 🎶",
            apart: "Whatever happens next, you're the first person who heard me sing and stayed yourself. I'll hum about that for years.",
          },
        },
      ],
    },

    /* ---------------- Centaur ---------------- */
    { type: 'centaur', creature: 'Centaur', emoji: '🐴', age: 32, archetype: 'adventurous',
      hobbies: ['hiking', 'travel', 'fitness'], venue: 'park', colors: ['#c79081', '#56ab2f'], favGift: 'bouquet',
      job: 'Trail courier', bio: 'Trail courier. Great at hills. Terrible at doorways. Do not offer me a car ride.',
      opener: "Hey! I'm a centaur. Before you ask: no, I can't come up to your apartment. Your stairs and I have beef. Park, though? 🐴",
      chat: {
        openerReplies: [
          { tone: 'sweet', text: "The park sounds perfect. I'll bring snacks for both halves of you. 🐴" },
          { tone: 'witty', text: "My stairs have beef with everyone, honestly. You're in good company." },
          { tone: 'bold',  text: "Park it is. I'll even let you set the pace." },
        ],
        hobbyReplies: [
          { tone: 'sweet', text: "It's how I clear my head. Fresh air and good company." },
          { tone: 'witty', text: "I'm in it at a full gallop. No brakes." },
          { tone: 'bold',  text: "Enough to race you sometime. Loser buys lunch." },
        ],
        question: {
          text: "Trail question: sunrise hike or sunset hike? Pick wisely, I'm packing snacks. 🌄",
          choices: [
            { tone: 'sweet', text: "Sunset. Golden light, and we can walk back slow." },
            { tone: 'witty', text: "Sunrise. Kidding, I'm only awake for the snacks." },
            { tone: 'bold',  text: "Both. Start at sunrise, end at sunset. I'm not letting you go early." },
          ],
        },
      },
      variants: {
        male:      { name: 'Fenwick', pronouns: 'he/him',
          look: { top: 'shortCurly', hairColor: 'b58143', skinColor: 'fd9841', facialHair: 'beardLight', facialHairProbability: '100', clothing: 'shirtCrewNeck', clothesColor: 'a7ffc4' } },
        female:    { name: 'Marisol', pronouns: 'she/her',
          look: { top: 'longButNotTooLong', hairColor: '2c1b18', skinColor: 'ae5d29', clothing: 'hoodie', clothesColor: 'ff5c5c' } },
        nonbinary: { name: 'Rook', pronouns: 'they/them',
          look: { top: 'dreads01', hairColor: '4a312c', skinColor: '614335', clothing: 'shirtVNeck', clothesColor: 'ffffb1' } },
      },
      stories: [
        {
          title: 'The Revolving Door',
          emoji: '🚪',
          topics: [],
          beats: [
            { them: "Delivery update: I ran a 4,000-foot trail before lunch. Then I got stuck in a revolving door at the post office. For forty minutes." },
            { them: "A security guard tried pushing. A child tried pulling. Eventually they called the fire department. Firefighters love me now." },
            { choices: [
              { tone: 'sweet', text: "Oh no! Are you okay? Did anyone get you a snack after?", reply: "A firefighter gave me an apple. I almost proposed. I'm fine. My pride lives in that door forever." },
              { tone: 'witty', text: "Revolving doors: the centaur's natural predator.", reply: "Ha. Fair. Stairs are second. Car seats are third. I am undefeated on mountains, though." },
              { tone: 'bold',  text: "Next delivery, I'm coming with you. I'll hold every door.", reply: "Every door? That's a lot of doors. But okay. You're hired. Pay is in apples." },
            ] },
            { them: "Real question: would you date someone who can't fit in most restaurants? I mostly eat on patios. Or in fields. Fields are nice." },
            { choices: [
              { tone: 'sweet', text: "Picnics are my favorite kind of date anyway.", reply: "Really? Okay. I'll bring the big blanket. The really big one. It's technically a tarp." },
              { tone: 'witty', text: "Patios are just restaurants with commitment issues. I respect it.", reply: "Commitment issues. I'm stealing that. I'll tell the waiters. They'll love it." },
              { tone: 'bold',  text: "Fields. Sunset. You choose the field, I'll bring the food.", reply: "Deal. I know a field with a view that'll ruin all other fields for you. Saturday?" },
            ] },
            { them: "Most people want rides. You want picnics. I'm noticing. 🐴" },
          ],
          keepsake: { title: 'Forty Minutes in a Door', text: '{name} got stuck in a revolving door, and you asked about snacks, not rides.' },
        },
        {
          title: 'The Herd',
          emoji: '🥕',
          topics: ['family'],
          beats: [
            { them: "My herd is in town. Aunt Bettina, my cousins Pip and Rufus, and Grandpa Oak, who's 97 and still wins every race. They want to meet you." },
            { them: "Warning: centaur family gatherings involve a lot of running. And yelling. Happy yelling. And a picnic that's mostly carrots." },
            { choices: [
              { tone: 'sweet', text: "I'd love to meet them. I'll bring something that isn't carrots.", reply: "Aunt Bettina just said 'oh, {theyre} thoughtful.' She's the hardest to impress. You're already in." },
              { tone: 'witty', text: "So it's a family reunion and a 10K. Should I stretch?", reply: "Pip says yes. Rufus says it won't help. Grandpa Oak says 'nothing helps.' He's not wrong." },
              { tone: 'bold',  text: "I'll race Grandpa Oak. Give me a head start and I might win.", reply: "He's offering you a two-minute head start. He's 97. He'll still win. I love this." },
            ] },
            { them: "Pip asked if you'd want a ride. I explained you don't ask a centaur for a ride. It's rude. Pip is twelve and still learning." },
            { choices: [
              { tone: 'sweet', text: "Tell Pip I'd never ask. I'd rather walk next to you.", reply: "Bettina got misty. Rufus made a gagging noise. Pip said 'cool.' That's three yeses, in herd." },
              { tone: 'witty', text: "Tell Pip I can't even ride a bike. I'm a walker.", reply: "Pip laughed so hard they fell into the carrots. You're officially the funny one. Rufus is jealous." },
              { tone: 'bold',  text: "Tell Pip I'll race them instead. Loser cleans up.", reply: "Pip has never been so excited. You're going to lose. Pip is very fast. Bring good shoes." },
            ] },
            { them: "They're loud and they eat too many carrots. But wherever they are, I'm home. I'd like you to feel that too." },
          ],
          keepsake: { title: 'Three Yeses in Herd', text: "{name}'s herd ran, yelled, ate carrots, and decided you belong." },
        },
        {
          title: 'Doorways',
          emoji: '🏠',
          topics: ['body'],
          beats: [
            { them: "Can I tell you something? I've never been inside a friend's home. Not once. Doorways, stairs, elevators. The world isn't built for me." },
            { them: "I tell it like a joke. The revolving door, the car seats. But sometimes I sit outside a party and listen to everyone laughing through the window." },
            { them: "I guess I worry that dating me means always being on the outside of things, with me." },
            { choices: [
              { tone: 'sweet', text: "Then I'll be outside with you. That's where the good company is.", reply: "...Okay. That landed. I had to stop walking for a second. Thank you." },
              { tone: 'witty', text: "Honestly? Outside has better snacks and fewer coats on the bed.", reply: "Ha. Fewer coats. You're right. Inside is mostly coats. I feel better." },
              { tone: 'bold',  text: "Then we build our own place. Big doors. No stairs. Starting now.", reply: "You just designed a house in one text. With big doors. I'm going to think about that all night." },
            ] },
            { them: "Okay, a secret: I've been sketching a cabin for years. Wide doors, no stairs, a porch big enough for everyone. Never shown anyone." },
            { choices: [
              { tone: 'sweet', text: "I'd love to see it. Every sketch.", reply: "Photo incoming. The porch has a swing. It's a very big swing. You'd fit on it. With me." },
              { tone: 'witty', text: "Does it have a revolving door? For nostalgia?", reply: "Absolutely not. There's a sign on the front: 'NO REVOLVING DOORS.' Laminated." },
              { tone: 'bold',  text: "Let's build it. I mean it. I'll swing a hammer.", reply: "You'd help build it? Okay. I'm drawing a second seat on the porch. Right now." },
            ] },
            { them: "Thanks for not making me feel too big for the world. Most days I am. Today I'm not." },
          ],
          keepsake: { title: 'The Cabin Sketch', text: '{name} showed you a cabin drawn for years, with doors wide enough for everyone.' },
        },
        {
          title: 'The Porch',
          emoji: '🌄',
          topics: [],
          beats: [
            { them: "Meet me at the park at sunset. Bring a jacket. I have something to show you, and it's a two-hour hike, so wear good shoes." },
            { them: "Okay. We're here. The clearing past the ridge. I bought the land. There's nothing on it yet except a porch. I built the porch first." },
            { choices: [
              { tone: 'sweet', text: "{name}. It's beautiful. You built this?", reply: "Every board. The swing's for two. I hoped you'd want the other half." },
              { tone: 'witty', text: "You built a porch with no house. Bold architectural choice.", reply: "Porch first. House later. Priorities. Also, I got carried away. It's a very nice porch." },
              { tone: 'bold',  text: "Sit with me on the swing. Right now.", reply: "Coming. Carefully. Okay. It holds. Of course it holds. I tested it with Grandpa Oak." },
            ] },
            { them: "The doorways will be huge. No stairs anywhere. And a porch big enough for the herd, and for you. Mostly for you." },
            { choices: [
              { tone: 'sweet', text: "It already feels like home.", reply: "That's all I wanted to hear. Since the revolving door. Maybe since forever." },
              { tone: 'witty', text: "Is there a spot for my snacks? I'll need a snack porch.", reply: "There's a snack shelf. I planned it. I know you. Come see." },
              { tone: 'bold',  text: "Kiss me on your porch. Make it official.", reply: "Official. Sunset. On my porch. Okay. Come here. 🐴" },
            ] },
            { them: "For the first time, I'm not outside looking in. I'm the one with a door wide enough for everyone. You're the first one through." },
          ],
          keepsake: { title: 'The Porch', text: '{name} built a porch before the house, with a swing for two.' },
          ending: {
            close: "Porch now, house by spring, and you on the swing whenever you want. Big doors. No stairs. And absolutely no revolving doors. 🐴",
            apart: "Whatever happens, you're the first person who sat outside with me and didn't wish we were inside. The porch is always open to you.",
          },
        },
      ],
    },
  ],
};
