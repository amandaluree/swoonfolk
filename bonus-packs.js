/* Swoonfolk bonus chapters for the Monster and Dark Romance packs. Unlocked with sparkles after the main story. Keyed by creature type. */
const BONUS_PACKS = {
  /* ---------------- Werewolf ---------------- */
  wolf: [
    {
      title: 'The Moon Calendar',
      emoji: '🗓️',
      topics: ['family'],
      beats: [
        { them: "Big news from the clinic. My boss saw your name next to my full moons on the staff calendar and asked if the 'book club' finally got a second member." },
        { them: "I said yes. She said 'about time' and gave me the Friday after every moon off too. For breakfast. Turns out she's known for years. Vets notice muddy paws." },
        { choices: [
          { tone: 'sweet', text: "Breakfast Fridays, then. Bacon mountain, standing order.", reply: "Standing order. I'm taping it to the fridge, right under the moon calendar. Yes, I have a moon calendar now. It has stickers." },
          { tone: 'witty', text: "Your boss knew the whole time? The book club cover never stood a chance.", reply: "Doomed from day one. She says nobody in a book club comes back with burrs in their eyebrows. Fair point, honestly." },
          { tone: 'bold',  text: "Good. I'm claiming every moon on that calendar. In pen.", reply: "In pen. Bold. I'm getting you your own sticker. A little heart with a paw on it. Tess will mock us forever." },
        ] },
        { them: "Speaking of Tess. She's watched the plane video eleven times, and now the whole pack wants to know when you're coming back to the hill. Uncle Dez has a 'surprise.'" },
        { them: "The surprise is a second chewed shoe. He made you your own trophy. He says you won tug-of-war by 'sheer stubbornness,' which from Dez is basically a love letter." },
        { choices: [
          { tone: 'sweet', text: "Tell Dez it's going on my shelf. Right in the middle.", reply: "He heard. He's pretending he has something in his eye. Wolves have excellent eyes. He's lying." },
          { tone: 'witty', text: "A used shoe as a trophy. Your family's awards ceremony is unmatched.", reply: "Next year there's a category for best sausage catch. Dez has won it nine years running. He has a speech ready." },
          { tone: 'bold',  text: "Tell Dez I'm defending my title at the next barbecue. Bring it.", reply: "Oh, you've done it now. Mom just howled. Tess is stretching. It's going to be a whole thing and I can't wait." },
        ] },
        { them: "I used to count moons like bills. Now I count them like weekends. Hill, blanket, you, breakfast. Next one's in nineteen days. Not that I'm counting. 🐺" },
      ],
      keepsake: { title: 'The Paw Sticker', text: "{name} put you on {ctheir} moon calendar in pen, and Uncle Dez made you a chewed-shoe trophy of your own." },
    },
  ],

  /* ---------------- Merfolk ---------------- */
  mer: [
    {
      title: 'Nine Minutes Long',
      emoji: '🎶',
      topics: ['family'],
      beats: [
        { them: "Emergency, but a happy one! My sisters finished the song. The one about us. Shelly sent it at 3am. It's nine minutes long and has a key change in the middle." },
        { them: "The title is 'Land Person Who's Nice About the Sea.' Coral insisted. There's a whole verse about you wading in at Seal Cove and screaming at knee height." },
        { choices: [
          { tone: 'sweet', text: "I'm honored. Truly. Can we listen to it together?", reply: "Yes! Saturday at the cove, with hot chocolate. I'll bring the speaker in a waterproof bag. And tissues. I cry at the key change every time." },
          { tone: 'witty', text: "Nine minutes? Did they sample my scream?", reply: "Pearl does an impression of it. In harmony. It's somehow beautiful? You've become art against your will." },
          { tone: 'bold',  text: "Send it. And tell them I want a duet verse in the sequel.", reply: "Shelly screamed. A real one. Pearl is already writing your part. You may regret this. I won't." },
        ] },
        { them: "Also, lab news. Ocean's Eight escaped her tank last night and was found in the break room holding my Seal Cove photo. The one of us. She took it right off my desk." },
        { them: "My boss says she's 'unusually invested in my love life.' I think she just has taste. She gave it back after I traded her a shrimp." },
        { choices: [
          { tone: 'sweet', text: "Tell her I said hi. And thanks for keeping an eye on you.", reply: "I read it to her. She turned pink. Octopi do that. I'm counting it as a blush." },
          { tone: 'witty', text: "Your octopus is running a gossip column now. Pay her in shrimp.", reply: "She's negotiating for two shrimp per scoop. Honestly, very fair rates for a columnist." },
          { tone: 'bold',  text: "Smart octopus. Next time she can deliver my love letters.", reply: "Don't give her ideas. She would. She'd also keep the stamps. 🐙" },
        ] },
        { them: "I used to count the hours until I was near water. Now I count the hours until Saturday. It's a much nicer kind of counting. 💙" },
      ],
      keepsake: { title: 'One Key Change', text: "{name}'s sisters wrote a nine-minute song about you, and the lab octopus stole a photo of you both." },
    },
  ],

  /* ---------------- Vampire ---------------- */
  vampire: [
    {
      title: 'The Day Person',
      emoji: '🎞️',
      topics: [],
      beats: [
        { them: "A confession and a plan. The confession: I've reserved Row F, seat 13 permanently. I bribed the usher with a vintage poster. He thinks I'm a collector." },
        { them: "The plan: private screening at the archive on Friday. A silent film from 1912. I was at the premiere. The capes are, for once, accurate. I'd like you there." },
        { choices: [
          { tone: 'sweet', text: "You were at the premiere? I'd love to see it with you.", reply: "I wore a dreadful hat. I'll point myself out in the crowd scene. You'll laugh. I'll allow it, just this once." },
          { tone: 'witty', text: "Accurate capes. Should I bring tissues for you?", reply: "Bring several. Pockets in every single cape. It's the most romantic thing ever filmed and nobody even kisses." },
          { tone: 'bold',  text: "Friday. Save the seat next to you. And put your arm around me.", reply: "The arm was already in the plan. Underlined. Twice. With Augustin's quill, which I borrowed without asking." },
        ] },
        { them: "Also. Ottoline has decreed you get a chair at The Velvet. Your own. Velvet, naturally. She had a brass plate engraved. It says 'The Day Person.' Lovingly." },
        { choices: [
          { tone: 'sweet', text: "Tell her I'll sit in it every Tuesday I can.", reply: "She dabbed her eyes with a handkerchief from 1650. I've never seen her cry. It's like watching a statue blink." },
          { tone: 'witty', text: "The Day Person. So I'm the coven's sunshine mascot now.", reply: "Augustin suggested 'The Mortal.' Ottoline overruled him. She said it sounded too much like a warning label." },
          { tone: 'bold',  text: "Good. Tell Augustin he can stop calling me a bad influence.", reply: "He's upgraded you to 'questionable influence.' From Augustin, that's practically a sonnet." },
        ] },
        { them: "I found something while tidying. Lise's boots. The ones she stole from me. Her granddaughter mailed them back decades ago and I'd packed them away. They're by the door tonight." },
        { them: "For a long time I kept everything boxed up so it couldn't hurt. Now there are boots by the door and a chair with your name on it. Turns out I'm terrible at being careful. 🦇" },
      ],
      keepsake: { title: 'The Day Person', text: "{name} saved Row F, seat 13 for good, and the coven engraved you a chair at The Velvet." },
    },
  ],

  /* ---------------- Fae ---------------- */
  fae: [
    {
      title: 'Debt-Neutral',
      emoji: '🪬',
      topics: [],
      beats: [
        { them: "Loophole. Hi. Status report: the crystal unicorn is on my shelf, the ring pop wrapper is pressed in a book, and I've been thinking about something dangerous." },
        { them: "Now that I owe you, fae law says I get to repay it. With a gift. I've been making it for three weeks. It's very shiny. You may need sunglasses." },
        { choices: [
          { tone: 'sweet', text: "You don't owe me anything, Little Thorn. But I'd love to see it.", reply: "You said the name. My wings went sideways. Okay: it's a bracelet. One charm for every time you made me laugh. I ran out of charms. I've started a second one." },
          { tone: 'witty', text: "Wait, do I owe you for the gift now? Is this an infinite debt loop?", reply: "I checked with three fae lawyers. A gift that repays a thank-you is debt-neutral. One lawyer cried. It's a very romantic clause." },
          { tone: 'bold',  text: "Bring it to the arcade. Put it on me yourself.", reply: "Bossy. Correct. Arcade, 8pm. I'll fasten it, then beat you at skee-ball. Fair is fair." },
        ] },
        { them: "Also, Thistle sent a formal message. On a leaf. It says you are 'welcome at court without escort.' Do you know how big that is? I had to sit down on a dryer." },
        { them: "It means you could walk into the laundromat revel on your own. Fae never give that to humans. Ever. She's gone soft. I blame you." },
        { choices: [
          { tone: 'sweet', text: "I'd still rather walk in with you.", reply: "Obviously. But now it's a choice and not a rule. That's my favorite kind of yes." },
          { tone: 'witty', text: "Without escort? So I can finally try the glowing snacks?", reply: "Absolutely not. The leaf has fine print: 'No glowing snacks, especially for that one.' She knows you." },
          { tone: 'bold',  text: "Tell Thistle I accept. And I'm coming for the tinfoil crown this year.", reply: "Oh, it's on. The court is already placing bets. I bet on you. Don't tell. Fae aren't supposed to bet on outsiders." },
        ] },
        { them: "I kept my walls up so long I forgot what the other side looked like. It looks like you, holding a ring pop, laughing at a pigeon. Not bad at all. ✨" },
      ],
      keepsake: { title: 'Without Escort', text: "{name} made you a charm for every laugh, and Thistle let you into court without escort." },
    },
  ],

  /* ---------------- Ghost ---------------- */
  ghost: [
    {
      title: 'Second Place, 1921',
      emoji: '📰',
      topics: [],
      beats: [
        { them: "Good news! I have learned the little pictures. 🌷☕📚👻 Dana taught me. She says I use them 'like a grandparent.' I've decided that's a compliment." },
        { them: "Other news. The owner was clearing the attic and found a box from the old printing press. There's a certificate inside. Second place, typesetting, 1921. With my name on it." },
        { choices: [
          { tone: 'sweet', text: "{name}! That's wonderful. Can I frame it for you?", reply: "Would you? Behind the counter, where the light hits. Professor already sat on it, which is how he approves documents." },
          { tone: 'witty', text: "Second place. Who beat you? I'd like a word with their ghost.", reply: "A man named Horace Pim. Very smug. If he's haunting anywhere, I hope it's somewhere with no coffee." },
          { tone: 'bold',  text: "Bring it to book club Friday. Everyone should see it.", reply: "Everyone? Oh, all right. Barnaby will make a speech. He's been waiting a century for an excuse." },
        ] },
        { them: "Book club update. The Midnight Book Club voted you an honorary member. Mrs. Halloway knitted you a scarf. It's slightly see-through. Nobody knows how she did it." },
        { choices: [
          { tone: 'sweet', text: "I'll wear it every Friday. Tell her thank you.", reply: "She heard. The windows rattled. The man with the dog is back outside. He's started bringing a chair." },
          { tone: 'witty', text: "A see-through scarf. Very warm, in a philosophical sense.", reply: "Dana says it's 'very 1998.' Barnaby says it's 'very 1898.' Everyone agrees it's very you." },
          { tone: 'bold',  text: "Tell them I'm picking next month's book. It's a romance.", reply: "Barnaby gasped so hard he went through the floor. He'll be back. Dana says 'finally, kissing.'" },
        ] },
        { them: "Professor has claimed your scarf as a bed. I told him it's yours. He looked at me like I'd said something very silly. Cats." },
        { them: "I used to think a ghost was someone stuck in one moment. I don't feel stuck anymore. I feel like I'm in the middle of a very good chapter. Hazelnut tomorrow? 👻" },
      ],
      keepsake: { title: 'Honorary Member', text: "{name} found {ctheir} old typesetting certificate, and the Midnight Book Club knitted you a see-through scarf." },
    },
  ],

  /* ---------------- Gargoyle ---------------- */
  gargoyle: [
    {
      title: 'Ten Cushions',
      emoji: '🛋️',
      topics: [],
      beats: [
        { them: "Status report from the roof: all quiet. The raccoons are back. There are four now. They sit in a row and watch the sunset with me. I may have started a club." },
        { them: "Also, I kept my promise. Ten cushions. They're on the roof under a tarp. Moss helped carry them up. Moss said 'soft' and nothing else. It was very moving." },
        { choices: [
          { tone: 'sweet', text: "Ten cushions. You really did it. I'm coming up tonight.", reply: "East fire escape. I'll be at the top. The cushions are arranged by softness. I tested every one. For you." },
          { tone: 'witty', text: "Ten cushions on a gargoyle roof. Your reputation is in pieces.", reply: "Basalt called me 'a pillow fort with wings.' I've accepted it. Statues can't blush, so I stood very still." },
          { tone: 'bold',  text: "Save me the softest one. And the spot right next to you.", reply: "The softest is already yours. The spot next to me has been yours since the spire. I just never said so." },
        ] },
        { them: "Something else. You know the J.T. 1887 on my wing? Little Gutter offered to smooth it out. I said no. I'm keeping it." },
        { them: "It used to remind me of being helpless. Now it reminds me of the night you said you'd fight a Victorian child for me. Same scratch. Different story." },
        { choices: [
          { tone: 'sweet', text: "That's beautiful. You get to decide what it means now.", reply: "Yes. That's exactly it. You keep doing that. Saying in one line what I've been chiseling at for centuries." },
          { tone: 'witty', text: "J.T. would be stunned. His graffiti turned into a love story.", reply: "If he'd known, he'd have used neater handwriting. The 7 is very wobbly. I've had a long time to judge it." },
          { tone: 'bold',  text: "Then add something next to it. Something good. Your choice this time.", reply: "My choice. I like that. Something small, I think. A star, maybe. Or the shape of the dragon book you read me." },
        ] },
        { them: "It's 6:40. Two minutes left. I wanted to say: I don't mind turning to stone anymore. I know someone will say goodnight first. 🗿" },
      ],
      keepsake: { title: 'Same Scratch', text: "{name} hauled ten cushions up to the roof and kept J.T. 1887, because now it reminds {cthem} of you." },
    },
  ],

  /* ---------------- Siren ---------------- */
  siren: [
    {
      title: 'Thirty Percent',
      emoji: '🎤',
      topics: ['work'],
      beats: [
        { them: "News! My manager heard about the night at Gus's. She wants me to sing a lullaby ad for a mattress company. Full voice. Bedtime slots only." },
        { them: "Her logic: if people get 'enthusiastic' at 11pm, they'll just get enthusiastic about sleeping. It's genius. It's also the first time anyone's asked me to be louder." },
        { choices: [
          { tone: 'sweet', text: "{name}, that's huge. Your voice finally gets to do something gentle.", reply: "That's what I keep thinking. A whole city sleeping better because of me. The opposite of the yogurt incident." },
          { tone: 'witty', text: "So the whole city will dream about mattresses. Truly a superpower.", reply: "The Sandman of memory foam. I'm putting it on my business cards. My manager is not laughing. Good sign." },
          { tone: 'bold',  text: "Practice on me first. Sing me to sleep.", reply: "A valid business test. Tuesday at Gus's, then. Bring a pillow. I'll bring the mattress-grade vocals." },
        ] },
        { them: "Supper club update. Delphine heard about the ad and finally confessed. She's been taking piano lessons in secret. She wants to start a band. With you. On kazoo." },
        { choices: [
          { tone: 'sweet', text: "I'd be honored to join. Even on kazoo.", reply: "She smiled. With teeth. Rafe says he's never seen that. We're calling ourselves Thirty Percent. Because of the hum rule." },
          { tone: 'witty', text: "My kazoo career finally takes off. My parents will be thrilled.", reply: "Rafe already drafted the poster. You're billed as 'Kazoo, Free Will.' He's extremely proud of it." },
          { tone: 'bold',  text: "Tell her yes. But I want a solo.", reply: "A kazoo solo. Delphine said 'obviously.' Gus said 'please, no.' The vote is three to one. Gus is buying more earplugs." },
        ] },
        { them: "First rehearsal went fine. Nobody bought a boat. Gus bought one yogurt, but he says that was unrelated." },
        { them: "Remember the bathtub? I sang in it last night. Head above water, for once. The neighbor knocked. Not to complain. She wanted an encore. 🎶" },
      ],
      keepsake: { title: 'Kazoo, Free Will', text: "{name} landed a lullaby ad at full voice, and the supper club started a band with you on kazoo." },
    },
  ],

  /* ---------------- Centaur ---------------- */
  centaur: [
    {
      title: 'WELCOM',
      emoji: '🏡',
      topics: ['family'],
      beats: [
        { them: "Construction report: the walls are up. The doors are huge. I walked through the front one at a full trot just because I could. Grandpa Oak timed me. New record." },
        { them: "The herd's coming Saturday to help with the roof. Pip has asked if you'll be there. Pip has asked eleven times. Pip has made you a sign." },
        { choices: [
          { tone: 'sweet', text: "Tell Pip I wouldn't miss it. What does the sign say?", reply: "'WELCOM' with a carrot drawn on it. The E fell off. Pip says it's artistic. It's going over the snack shelf." },
          { tone: 'witty', text: "I'm great on roofs. By great I mean I'll hold the lemonade.", reply: "Lemonade holder is a vital role. Aunt Bettina did it for thirty years. She'll train you. She's very strict about ice." },
          { tone: 'bold',  text: "I'm bringing a hammer, and I'm racing Pip up the ladder.", reply: "Pip just ran three laps of the field from excitement. Rufus is betting against you. Grandpa Oak will somehow beat you both." },
        ] },
        { them: "Something I didn't expect. Aunt Bettina walked inside today. Through the door. She's never been in a house that fit her. She stood in the kitchen and cried into a dish towel." },
        { them: "Then she asked if she could come for dinner. Inside. At a table. She's seventy-one. I said yes before she finished the sentence." },
        { choices: [
          { tone: 'sweet', text: "Oh, {name}. You built more than a cabin. You built a place for all of them.", reply: "I keep thinking about that. I sketched it for me. Turns out I was drawing for everyone who ever sat outside a window." },
          { tone: 'witty', text: "First dinner guest: Bettina. I'll bring the not-carrots.", reply: "She's requested 'whatever {they} brought to the herd picnic.' You've been promoted to official not-carrot chef." },
          { tone: 'bold',  text: "Then let's throw a housewarming. Big doors, everyone inside.", reply: "Everyone inside. I like how that sounds. The whole herd at a table. Then you and me on the porch swing after." },
        ] },
        { them: "There's a sign by the door now. Laminated. 'NO REVOLVING DOORS.' Under it, in crayon, Pip added: 'and {pname} is always allowed.' I didn't make them change it. 🐴" },
      ],
      keepsake: { title: 'WELCOM', text: "{name}'s cabin got walls and huge doors, and Aunt Bettina finally walked into a house that fit." },
    },
  ],

  /* ---------------- Mafia Boss ---------------- */
  mafia: [
    {
      title: 'Loyalty Card No. 1',
      emoji: '🍰',
      topics: ['family'],
      beats: [
        { them: "I have news, and I need you to stay calm. We launched the website. It has a nice font. And a loyalty card. Nine plates of rigatoni, the tenth is free." },
        { them: "Five years of making things quieter, and now the most heated argument in the family is Uncle Sal's opinion on fonts. He wanted Comic Sans. There was a meeting." },
        { choices: [
          { tone: 'sweet', text: "{name}, I'm so proud of you. Boring looks great on you.", reply: "Boring. Finally. I've never been happier to hear it. Nonna stuck the loyalty card on the fridge like a diploma." },
          { tone: 'witty', text: "Who won the font war? Tell me it wasn't Sal.", reply: "Nonna ended it. Walked in, said 'serif,' walked out. Nobody argued. The spoon was in her apron pocket." },
          { tone: 'bold',  text: "I want the first loyalty card. Stamp it at Table Nine.", reply: "Card number one, stamped and signed. I'm laminating it. Gianni says I'm unwell. Gianni can buy his own rigatoni." },
        ] },
        { them: "Also. Nonna wants to teach you her second recipe. Not the sauce. The tiramisu. She says it's 'for people who've already proven themselves at the stove.' That's you." },
        { choices: [
          { tone: 'sweet', text: "I'd love to. Tell her I'll be her most careful student.", reply: "She said 'I know.' Then she went looking for the good mixing bowl. That bowl hasn't left the cupboard since my christening." },
          { tone: 'witty', text: "What's the secret? No, don't tell me. Phones can be read.", reply: "You learn fast. All I'll say is there's a step with a very specific spoon. And Uncle Sal is not allowed in the room." },
          { tone: 'bold',  text: "Sunday. I'll be there early. Save me an apron.", reply: "Your apron's waiting. My sister embroidered your initials on it. Badly. She says that's tradition. It isn't. She just can't sew." },
        ] },
        { them: "Tiramisu report: Nonna made you redo the layers twice, then ate a whole corner of your tray standing up. That's the highest review she's ever given anything." },
        { them: "My father used to say this family runs on fear. He was wrong. It runs on Sunday dinners and people who stay for dessert. I'm glad you stay. 🌹" },
      ],
      keepsake: { title: 'Loyalty Card No. 1', text: "{name}'s restaurants got a website and a very boring font, and Nonna taught you the tiramisu." },
    },
  ],

  /* ---------------- MC Member ---------------- */
  biker: [
    {
      title: 'Lemon Division',
      emoji: '🍋',
      topics: [],
      beats: [
        { them: "So. The Gravel Saints are doing a charity ride to fix the roof on the kids' library. Augie's idea. Moose suggested a bake sale at the finish line. Everybody looked at me." },
        { them: "I've been assigned 400 lemon bars. Augie called it 'an order from your president.' Patch made me an apron that says SUGAR. In rhinestones." },
        { choices: [
          { tone: 'sweet', text: "That's a lovely cause. Can I help you bake?", reply: "5am Friday? It's a lot of lemons. I'll make coffee. You zest, I'll do the crust. Grandma's rules." },
          { tone: 'witty', text: "Rhinestones. Patch knew exactly what he was doing.", reply: "Spent an hour with a glue gun. Says it's revenge for three years of secret lemon bars. Fair, honestly." },
          { tone: 'bold',  text: "I'm in. And I'm wearing the lemon helmet the whole ride.", reply: "On the charity ride? In front of every Saint? ...Yeah. Do it. You ride with me, up front of the pack." },
        ] },
        { them: "Baking update. It's 6am. We're on lemon bar 212. You have powdered sugar on your nose and I'm choosing not to tell you." },
        { them: "Also, you hummed the whole time. I didn't know I needed somebody humming in my kitchen at dawn. Turns out I did." },
        { choices: [
          { tone: 'sweet', text: "I'll come hum any morning you're baking.", reply: "Careful. I bake every Friday. That's a lot of mornings. ...I'd like that. A lot." },
          { tone: 'witty', text: "You noticed the humming but not the sugar on my nose? Suspicious.", reply: "I noticed. I just wanted to look at it a little longer. Good look on you. Powdered." },
          { tone: 'bold',  text: "Come here and get the sugar off my nose yourself.", reply: "Coming. Okay. Most of it. Some of it. The oven timer can wait a minute." },
        ] },
        { them: "We sold every single one. The library's getting its roof. Augie gave a speech and named you 'honorary Saint, lemon division.' There's a patch for it now. 🍋" },
      ],
      keepsake: { title: 'Honorary Saint', text: "You helped {name} bake 400 lemon bars at dawn, and the Saints made you an honorary member, lemon division." },
    },
  ],

  /* ---------------- Outlaw ---------------- */
  outlaw: [
    {
      title: 'Library Card',
      emoji: '📚',
      topics: [],
      beats: [
        { them: "Big day. I got my first ever library card. Real name. The librarian asked for ID and I handed it over without checking for exits. Felt like flying." },
        { them: "Also my first real job. Projectionist at the Marrow Creek drive-in. Turns out I'm good at it. Fifteen years of reading a room translates nicely to reading a reel." },
        { choices: [
          { tone: 'sweet', text: "{name}, I'm so happy for you. A library card and a job. Look at you.", reply: "Look at me. Paying fines like a citizen. I already owe forty cents. Returned a book a day late. You'd be proud. Barely." },
          { tone: 'witty', text: "A library card. So you borrow things and give them back. Old habits.", reply: "Same skill set. Now with a due date and no sheriff. I miss nothing about the sheriff." },
          { tone: 'bold',  text: "Projectionist? Then I want the best spot on opening night.", reply: "Hood of the truck, front row, center. I'll run the reel and come down at intermission. Popcorn's on me. Paid for." },
        ] },
        { them: "Field trip Sunday. I want to drive back to mile marker 88. I finally told Dot everything. The poster, Crane, the legend. She said 'I know, honey. Corner slice?' Ten years. She knew." },
        { choices: [
          { tone: 'sweet', text: "Of course she knew. She was looking after you the whole time.", reply: "That's what got me. All those towns, and somebody was quietly keeping a slice warm. Now there's two of you." },
          { tone: 'witty', text: "Dot's the real mastermind. She'd make a great outlaw.", reply: "She'd be terrifying. Perfect coffee, no fingerprints, total discretion. Lucky for everyone, she chose pie." },
          { tone: 'bold',  text: "Then let's go Sunday. Windows down. I'll do the talking this time.", reply: "Windows down, you talking, me listening at sixty. Same as the first time. Except nobody's chasing anybody." },
        ] },
        { them: "Dot slipped you the corner slice today. Not me. You. I've been coming to that diner ten years and I've been demoted. Never been happier about it." },
        { them: "Postcard came from the orphanage. The kids learned a second song on the piano. It's still mostly 'Chopsticks.' I pinned it next to the poster. Best concert I never attended. 🤠" },
      ],
      keepsake: { title: 'The Corner Slice', text: "{name} got a library card and a real job at the drive-in, and Dot gave you the corner slice." },
    },
  ],

  /* ---------------- Bodyguard ---------------- */
  guard: [
    {
      title: 'Pumpkin Cake',
      emoji: '🎂',
      topics: [],
      beats: [
        { them: "Bluebird. Civilian briefing. Saturday is Pretzel's adoption anniversary. One year. I've planned a party. There's a cake. It's for dogs. It's mostly pumpkin." },
        { them: "Guest list: you, me, Pretzel, and Agent Okonkwo, who claims she's coming 'for surveillance purposes.' She bought Pretzel a sweater. It has pockets." },
        { choices: [
          { tone: 'sweet', text: "I wouldn't miss it. What can I bring the guest of honor?", reply: "A tennis ball. She won't chase it. She'll just keep it near her like a pet. She has eleven. They each have names." },
          { tone: 'witty', text: "Is there a dress code? Earpieces? Sunglasses?", reply: "Sunglasses optional. Party hats mandatory. I've tested mine for structural integrity. The elastic is very tight." },
          { tone: 'bold',  text: "I'm bringing the biggest bow you've ever seen. For you, not the dog.", reply: "For me. Noted. I'll wear it. Slightly to the left. Okonkwo will take a photo. I'm accepting that." },
        ] },
        { them: "Party report: Pretzel ate her cake, ignored all eleven balls, and fell asleep on your feet again. Okonkwo pulled me aside and said I 'look less like a locked door these days.'" },
        { choices: [
          { tone: 'sweet', text: "You do. You laugh more. I've noticed.", reply: "...I didn't notice I was doing it. That's new too. Usually I notice everything." },
          { tone: 'witty', text: "Okonkwo's very observant. Is that in the rulebook?", reply: "Rule twenty-two: colleagues will comment on your love life. Unavoidable. Laminated retroactively." },
          { tone: 'bold',  text: "Less like a locked door. More like an open one. I like it.", reply: "Open door. Rule one, revised, subsection B. I'm adding it tonight." },
        ] },
        { them: "Pretzel is asleep on her back with all four legs in the air. That's a first. She used to sleep facing the door. Guess she's off duty too now." },
        { them: "I booked another day off. No anniversary, no case. Just a Tuesday. I thought we could do nothing at all, together. I hear that's what people do. 🐕" },
      ],
      keepsake: { title: 'Subsection B', text: "Pretzel turned one year adopted, and {name} took a whole Tuesday off for no reason at all." },
    },
  ],

  /* ---------------- Retired Assassin ---------------- */
  assassin: [
    {
      title: 'One Candle',
      emoji: '🎂',
      topics: [],
      beats: [
        { them: "It's the first day of spring. The shop smells unreasonable. Hyacinths everywhere. And, according to a calendar I wrote on myself, it's my birthday." },
        { them: "Mrs. Okafor strung a banner across the bakery window. HAPPY BIRTHDAY, in letters cut out of flour bags. I've walked past it nine times just to look at it." },
        { choices: [
          { tone: 'sweet', text: "Happy birthday, {name}. I'm bringing the cake I promised.", reply: "You remembered. Of course you remembered. I'll put the kettle on. I'm not crying. The hyacinths are very strong." },
          { tone: 'witty', text: "Nine times. Very subtle. I'm sure the street didn't notice.", reply: "The whole street noticed. The butcher waved. I waved back. I have never waved at a butcher in my life." },
          { tone: 'bold',  text: "Close the shop early. Today's about you.", reply: "Close early? I've never... Fine. Sign's turned. 'Closed for a birthday.' I rewrote it three times to get the handwriting right." },
        ] },
        { them: "Cake report: you put one candle on it. One. For the first one. I didn't know what to do, so I just looked at it for a long time. Then I made a wish. I'm not telling." },
        { choices: [
          { tone: 'sweet', text: "You don't have to. I hope it comes true.", reply: "It already has, partly. That's the strange thing. I've never wished for something I was already holding." },
          { tone: 'witty', text: "Is there a flower that means 'secret wish'? Asking for a florist.", reply: "Not quite. Sweet peas mean 'thank you for a lovely time.' That's what's going in your bouquet. The wish stays secret." },
          { tone: 'bold',  text: "Tell me anyway. Whisper it.", reply: "Absolutely not. ...Fine. It had your name in it. That's all you're getting. Eat your cake." },
        ] },
        { them: "Mrs. Okafor's backup cake arrived anyway. She says it's 'in case the first one was bad.' It wasn't. She ate two slices of yours to make sure." },
        { them: "Nobody from before called today. My phone only has messages from you, Mrs. Okafor, and a butcher. Best birthday I've ever had. Also the only one. Still counts. 🌷" },
      ],
      keepsake: { title: 'One Candle', text: "On the first day of spring, {name} celebrated {ctheir} very first birthday, with one candle and a secret wish." },
    },
  ],

  /* ---------------- Shadow Prince ---------------- */
  prince: [
    {
      title: 'The Duke of Snacks',
      emoji: '🌤️',
      topics: ['family'],
      beats: [
        { them: "Urgent news, truthfully delivered. My sister is here. Maelis. In the bakery. She came by bus with Orla. They both hated the bus. They've already argued with the Oracle." },
        { them: "Maelis wants to meet the Duke of Snacks. Orla has told her everything. Some of it is accurate. She believes you once fought a Warden. I can't lie, so I've simply stopped talking." },
        { choices: [
          { tone: 'sweet', text: "I'd love to meet her. What should I bring a queen?", reply: "Bread she didn't have to bake. And honesty. She's had plenty of courtiers. She'll like someone who just says things." },
          { tone: 'witty', text: "The Duke of Snacks will arrive with appropriate snacks.", reply: "Orla has already stood up to announce you. Twice. You're not even here yet. She's rehearsing." },
          { tone: 'bold',  text: "Tell her I'm coming tonight. And I'm not kneeling.", reply: "She laughed. She said 'Good. {name} stopped kneeling to anyone years ago.' I think that was a compliment to us both." },
        ] },
        { them: "Maelis has news. Morrowhal is holding its first spring festival in fifteen years. Sunlight, music, the whole kingdom. She's asked me to come for it. And she's asked for you too." },
        { them: "Truthfully: I want you there, and I'm nervous. Very old castle, very new sun. You can say no and I'll bring you a souvenir. A shiny one." },
        { choices: [
          { tone: 'sweet', text: "I'd love to see where you're from. In the sunlight.", reply: "In the sunlight. I haven't seen it there since I was twelve. So we'll both be seeing it for the first time." },
          { tone: 'witty', text: "Please tell me there's no bus involved.", reply: "There's a portal. It smells like burnt toast. Orla says it's worse than the bus. Orla is wrong." },
          { tone: 'bold',  text: "Yes. Show me your kingdom. Then dance with me at the festival.", reply: "A dance in the great hall, under real sunlight. My shadows will absolutely embarrass me. I don't care." },
        ] },
        { them: "Maelis just leaned over and whispered: 'You never smiled like that at the crown.' I can't lie, so I told her the truth. I like this better. 👑" },
      ],
      keepsake: { title: 'Duke of Snacks', text: "Queen Maelis came to the bakery by bus, met the Duke of Snacks, and invited you to Morrowhal's first spring festival." },
    },
  ],

  /* ---------------- Sworn Rival ---------------- */
  rival: [
    {
      title: 'Through the Front Door',
      emoji: '🖼️',
      topics: [],
      beats: [
        { them: "A proposal. A legal one, try not to faint. The Ostrava museum is unveiling the Duchess on Saturday. Public event. We'd walk in through the front door. Like citizens." },
        { them: "I've never used a museum's front door. It feels deeply wrong. I bought tickets. Paid for them. I have receipts. The receipts are going in the shoebox." },
        { choices: [
          { tone: 'sweet', text: "I'd love to. It'll be nice to see her home, with you.", reply: "Home. Yes. That's the word. I've sent things home for years and never once stayed to see them arrive." },
          { tone: 'witty', text: "The front door? Who even are you anymore?", reply: "A reformed consultant. The air quotes are now optional. I'm still fluent in alarm systems. I'll just admire them quietly." },
          { tone: 'bold',  text: "Saturday. Dress up. I want us to be the best-dressed pair in the gallery.", reply: "We'll outshine the Duchess. The pug will be furious. I've picked a suit. Not the laundromat one. The good one." },
        ] },
        { them: "Gallery report: the pug looks smug. The plaque says 'Recovered through anonymous efforts.' A guide just told a school group the thieves were 'probably very romantic.' I had to leave the room." },
        { choices: [
          { tone: 'sweet', text: "She's not wrong, you know.", reply: "She's not wrong. That's the problem. I'm standing by the gift shop trying to look like someone who isn't moved by a plaque." },
          { tone: 'witty', text: "Probably? Should we correct her? Definitely very romantic.", reply: "Don't you dare. If you walk over there I'll cry in front of thirty children and my reputation will never recover." },
          { tone: 'bold',  text: "Come back in here. Kiss me in front of the Duchess.", reply: "In front of a security camera? In a museum? ...It's legal. That's somehow the most thrilling part. Coming." },
        ] },
        { them: "I bought a pad of sticky notes at the gift shop. Museum logo and everything. Paid full price. Do you know how strange that felt?" },
        { them: "I left one in your coat pocket while you were looking at the pug. Lopsided heart and all. It says 'still too slow ♡'. Check your pocket. 🖤" },
      ],
      keepsake: { title: 'Still Too Slow ♡', text: "{name} bought real tickets to see the Duchess home in Ostrava, and slipped a sticky note into your pocket." },
    },
  ],

  /* ---------------- Masked Vigilante ---------------- */
  vigilante: [
    {
      title: 'The Pilates Alibi',
      emoji: '🎉',
      topics: ['family'],
      beats: [
        { them: "Big news. I took the night off. On purpose. No rooftops. My sister's birthday dinner is Friday and I'm going to be there for the whole thing. Even dessert." },
        { them: "And I'd like you to come. She's been asking about 'the mystery person' for weeks. She says I've been 'suspiciously cheerful' during tax season, which has never happened in recorded history." },
        { choices: [
          { tone: 'sweet', text: "I'd love to meet her. What does she like?", reply: "Bad puns and good cake. You're halfway there already. I'll handle the cake." },
          { tone: 'witty', text: "Does she know about the cape? Should I practice a straight face?", reply: "She doesn't. Yet. I'm working up to it. For now, if she mentions the Nightjar in the paper, just say 'wow, a bird.'" },
          { tone: 'bold',  text: "I'm in. And you're introducing me properly. No cover stories.", reply: "No cover stories. Just 'this is {pname}.' I practiced it in the mirror. It's my favorite sentence." },
        ] },
        { them: "Dinner report: my sister spent ten minutes telling you about the time I fell off a bike at nine. You laughed so hard you snorted. She's decided she likes you more than me." },
        { them: "Then she asked why I always have bruises. I looked at you. You said 'pilates.' Without blinking. I've never been so charmed by an alibi." },
        { choices: [
          { tone: 'sweet', text: "Your secret's safe with me. Both halves.", reply: "Both halves. You keep saying it and it keeps landing. I'll tell her someday. When I do, I'd like you there." },
          { tone: 'witty', text: "Pilates is a very dangerous sport. Everyone knows that.", reply: "So dangerous. Extreme pilates, rooftop division. She bought it completely. My mom would be ashamed of us. And impressed." },
          { tone: 'bold',  text: "Next time I'm saying you do competitive filing. Very physical.", reply: "Please don't. She'd want to come watch. Then I'd have to invent a whole sport. ...Fine. I would. For you." },
        ] },
        { them: "Walking home now. The city's quiet. I didn't check a single alley. For one night, I was just someone's sibling at a birthday, with someone I like across the table. 🎭" },
      ],
      keepsake: { title: 'The Pilates Alibi', text: "{name} made it to {ctheir} sister's birthday dinner this year, and you covered for the bruises without blinking." },
    },
  ],
};
