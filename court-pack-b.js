/* Swoonfolk Fantasy Court Pack (part B): add-on content.
   Courtiers of Aurelle, a kingdom reached through an old gilt mirror at the back of a
   bookstore ("the Mirror"). They found the app through an enchanted hand-mirror that gets
   one bar of signal. Elven ambassador, court bard, royal spymaster and hedge witch, each in
   male, female and nonbinary versions the player picks. Small-stakes intrigue only; the love
   interest never controls, threatens or surveils the player. Each type has 4 story chapters
   plus one bonus epilogue chapter.
   Shared text uses {name} and {cthey} {cthem} {ctheir} {ctheyre} for the character. */
const COURT_B = [
  /* ---------------- Elven Ambassador ---------------- */
  { type: 'elf', creature: 'Elven Ambassador', emoji: '🍃', age: 31, archetype: 'witty',
    hobbies: ['books', 'coffee', 'travel'], venue: 'bookstore', colors: ['#1f4a3a', '#7a6a2e'], favGift: 'book',
    job: 'Ambassador of the Silverwood to the Court of Aurelle', bio: "Diplomat. Four hundred and twelve years of impeccable manners. Recently discovered coffee and escalators. I have filed formal reports on both. Thirty-one in elf years, I'm told.",
    opener: "Greetings, and may your roots run deep. Forgive the formality. I am told one must 'slide into the messages.' I have slid. Would you join me at the bookstore with the mirror? I know it well. I remember when it was a meadow. 🍃",
    chat: {
      openerReplies: [
        { tone: 'sweet', text: "May your roots run deep too. I'd love to. You slid beautifully. 🍃" },
        { tone: 'witty', text: "You remember when the bookstore was a meadow? Okay, I have about four hundred questions." },
        { tone: 'bold',  text: "Consider me slid into. Bookstore, Saturday. I'm picking your first novel." },
      ],
      hobbyReplies: [
        { tone: 'sweet', text: "It's how I unwind. Quietly, with tea. You'd approve, I think." },
        { tone: 'witty', text: "Moderately obsessed. By elf standards, I've only just started." },
        { tone: 'bold',  text: "Very into it. Come do it with me and file a report afterward." },
      ],
      question: {
        text: "A diplomatic inquiry, if I may. In your realm, what is the single most baffling invention? I must rank them for the Queen.",
        choices: [
          { tone: 'sweet', text: "Honestly? Fairy lights. We made little stars just to feel cozy." },
          { tone: 'witty', text: "The self-checkout. It accuses you of crimes while you buy bananas." },
          { tone: 'bold',  text: "Dating apps. And look, it worked. You found me." },
        ],
      },
      reactions: {
        love: [
          "Delightful. I am adding that to my dispatch. Under 'Exceptional.'",
          "Ha! I laughed. Aloud. In the embassy. A page dropped a scroll.",
          "In four centuries, few have charmed me so efficiently. Well played.",
          "Tobiah, write that down. No, the whole thing. Word for word.",
          "Splendid. I feel as I did the first time I tasted a croissant. 🍃",
          "That was perfectly phrased. Are you certain you are not a diplomat?",
        ],
        ok: [
          "A sound reply. The Silverwood approves.",
          "Noted, and filed. Favorably.",
          "Reasonable. Diplomatic, even. I respect it.",
          "Ah. Agreeable. Like a mild afternoon in spring.",
          "Mm, yes. Acceptable terms.",
          "Very well. I shall consider it carefully. For about a decade. Joking.",
        ],
        meh: [
          "Ah. Hm. I shall interpret that generously. It is my profession.",
          "A curious position. I will need to consult the treaty.",
          "I see. Rather like decaf. Technically present.",
          "Interesting. My attaché is frowning, but he frowns at everything.",
          "I will pretend I did not read that, as one does at court.",
          "Hm. Let us table that motion and return to it in a century or so.",
        ],
      },
    },
    variants: {
      male:      { name: 'Aelorin', pronouns: 'he/him',
        look: { top: 'longButNotTooLong', hairColor: 'e8e1e1', skinColor: 'f4ece8', clothing: 'collarAndSweater', clothesColor: '1b2a4a' } },
      female:    { name: 'Sylvaine', pronouns: 'she/her',
        look: { top: 'straight01', hairColor: 'ecdcbf', skinColor: '614335', clothing: 'blazerAndSweater', clothesColor: '25557c' } },
      nonbinary: { name: 'Ithrel', pronouns: 'they/them',
        look: { top: 'bun', hairColor: 'c9d6e3', skinColor: 'd08b5b', accessories: 'round', accessoriesProbability: '100', clothing: 'blazerAndShirt', clothesColor: '3c4f5c' } },
    },
    stories: [
      {
        title: 'The Bitter Elixir',
        emoji: '☕',
        topics: [],
        beats: [
          { them: "I arrived early. Through the Mirror, past the poetry section. A clerk asked if I was 'here for the cosplay meetup.' I said yes. It seemed the gracious answer." },
          { them: "I have ordered what the menu calls a 'flat white.' It is neither flat nor white. I have questions for the barista, but she seems busy, so I have saved them for you." },
          { choices: [
            { tone: 'sweet', text: "Ask me anything. I'll be your official coffee translator.", reply: "An official translator. My attaché Tobiah will be thrilled. He has been translating for me since 1709 and he is very tired." },
            { tone: 'witty', text: "It's called a flat white because 'medium beige' didn't test well.", reply: "Ah. Marketing. We have that in the Silverwood too. We call the bog 'the Reflecting Gardens.'" },
            { tone: 'bold',  text: "Save the questions. Drink it and tell me how it makes you feel.", reply: "How it makes me feel. Alarmed. Then wonderful. Then alarmed that it is wonderful. Is this what you all feel every morning?" },
          ] },
          { them: "Tobiah has asked me to clarify that I am not permitted to 'drink four of them.' He is a very cautious young elf. He is ninety." },
          { them: "May I tell you something undiplomatic? Most of my days are spent smiling at people who are lying to me. You simply told me the coffee was too hot. I found it very refreshing." },
          { choices: [
            { tone: 'sweet', text: "I'll always tell you when the coffee's too hot. That's a promise.", reply: "Then I shall treasure that promise more than several treaties I have signed. Several of them were about goats." },
            { tone: 'witty', text: "Stick with me. I'm extremely honest about beverages.", reply: "A rare and noble quality. I shall nominate you for the Order of the Silver Leaf. Beverage division." },
            { tone: 'bold',  text: "Then let's do this again. No diplomacy. Just us.", reply: "No diplomacy. Just us. I have not been 'just' anything in four hundred years. I would very much like to try." },
          ] },
          { them: "I am writing tonight's dispatch to Queen Ysolde. Item one: coffee, a bitter elixir, highly recommended. Item two: the company. Classified. 🍃" },
        ],
        keepsake: { title: 'The Bitter Elixir', text: "{name} tried a flat white for the first time and filed a formal report on it. You were listed as classified." },
      },
      {
        title: 'A Staircase That Gave Up',
        emoji: '🛗',
        topics: [],
        beats: [
          { them: "I must report a crisis. Tobiah has seen an escalator. He refuses to step onto it. He says it is 'a staircase that has given up and decided to carry everyone instead.'" },
          { them: "I would like to ride it again. Perhaps seven times. Would you accompany me to the shopping center? I will be dignified. Mostly." },
          { choices: [
            { tone: 'sweet', text: "I'll hold your hand on the first step. It's the scary one.", reply: "You held my hand on the first step and I did not notice the step at all. That is a very effective technique." },
            { tone: 'witty', text: "Seven times? Amateur. The record is set by bored ten-year-olds.", reply: "Then I shall challenge them. Diplomatically. The ambassador of the Silverwood does not lose to a child in sneakers." },
            { tone: 'bold',  text: "Let's ride it, and then I'm showing you the vending machine.", reply: "The vending machine. I have heard rumors. A glass cabinet that dispenses snacks for coins. Surely it is guarded by something." },
          ] },
          { them: "Update: I fed the vending machine a coin and it gave me a packet of crisps and then kept a second coin for itself. Is it a toll? Is it a tithe? I bowed to it, to be safe." },
          { them: "Tobiah finally rode the escalator. He went up, came straight back down, and said 'once was sufficient.' He is now writing a sternly worded letter to it." },
          { choices: [
            { tone: 'sweet', text: "Tell Tobiah I'm proud of him. That's a big step. Several, actually.", reply: "He blushed to the tips of his ears. Elven ears are long. It was a great deal of blushing." },
            { tone: 'witty', text: "The vending machine keeps one coin. That's just a tax on optimism.", reply: "A tax on optimism. I am using that at court. The Treasurer will hate it. I adore annoying the Treasurer." },
            { tone: 'bold',  text: "You bowed to a vending machine. I'm never letting that go.", reply: "Good. Hold onto it for a few centuries. I intend to give you many more things to hold onto." },
          ] },
          { them: "Four hundred years, and I thought I had seen every wonder. Then you showed me a moving staircase and laughed when I gasped. That was the wonder, I think." },
        ],
        keepsake: { title: 'The Kept Coin', text: "{name} bowed to a vending machine to be safe. It kept a coin anyway. You laughed for a full minute." },
      },
      {
        title: 'Lord Caelwyn Returns',
        emoji: '🥀',
        topics: ['exes'],
        beats: [
          { them: "I have awkward news, delivered formally so I do not flinch. Lord Caelwyn has arrived at court as the new envoy from the Mistvale. We were courting. In 1786." },
          { them: "It ended over a treaty about river rights and a sonnet I did not reply to quickly enough. Eleven years quickly enough. Elves are not good at texting, even by letter." },
          { choices: [
            { tone: 'sweet', text: "Thank you for telling me. You don't have to be formal with me about it.", reply: "You are right. Plainly, then: I was nervous you would mind. You did not. I can breathe again." },
            { tone: 'witty', text: "Eleven years to reply to a sonnet? You left them on read for a decade.", reply: "A decade and one. In my defense, it was a very long sonnet. Two hundred stanzas. Mostly about rivers." },
            { tone: 'bold',  text: "Good for 1786. I'm the one you're replying to now.", reply: "You are. Within seconds. Tobiah says he has never seen me answer anything so fast. Not even the Queen." },
          ] },
          { them: "Caelwyn cornered me in the rose gallery. Very gracious. Said I looked 'unusually happy for a diplomat' and asked who the mortal was. Court gossip moves faster than the Mirror." },
          { them: "I said you were the person who taught me to ride a staircase. They laughed, and then they said 'good. You always needed someone to make you less careful.' It was kind. Elves can be kind after two hundred years." },
          { choices: [
            { tone: 'sweet', text: "That's lovely. I'm glad you two made peace.", reply: "We did. Over tea. They even apologized for the river treaty. Two centuries late, but very sincerely." },
            { tone: 'witty', text: "'Less careful.' I'll take that as my official job title.", reply: "Official Disruptor of Ambassadorial Caution. I will have Tobiah engrave it on a little brass plaque." },
            { tone: 'bold',  text: "Then come over to my side of the Mirror, and let me make you less careful.", reply: "I am already halfway through the Mirror. Metaphorically. Literally I am in the rose gallery, but my heart is at the bookstore." },
          ] },
          { them: "I spent centuries thinking I was simply slow to love. Perhaps I was waiting for someone who would answer in seconds. 🍃" },
        ],
        keepsake: { title: 'Two Hundred Stanzas', text: "{name} told you plainly about an old sonnet left unanswered for eleven years, and answered you in seconds." },
      },
      {
        title: 'The Last Dispatch',
        emoji: '📜',
        topics: [],
        beats: [
          { them: "Queen Ysolde has summoned me. My posting to Aurelle ends after the Midsummer Ball. The Silverwood expects me home. Home is very beautiful and very quiet and has no coffee." },
          { them: "I have written my final dispatch. It has nine hundred words on escalators and one sentence I cannot finish. I would rather finish it with you. Will you come through the Mirror to the Ball?" },
          { choices: [
            { tone: 'sweet', text: "Of course I'll come. I'll be right beside you.", reply: "Right beside me. I have stood beside kings and queens and I have never once wanted it as much as this." },
            { tone: 'witty', text: "Do I need to bow? Curtsy? Do I bow to the Queen like the vending machine?", reply: "Less deeply than to the vending machine. The Queen does not keep your coin. Well. Taxes. But not directly." },
            { tone: 'bold',  text: "I'll come. And I'll dance with you in front of the whole court.", reply: "The whole court. Caelwyn will cheer. Tobiah will faint. The Treasurer will be furious. It will be perfect." },
          ] },
          { them: "We danced. You stepped on my foot twice and I did not care at all. Then Queen Ysolde called me over, very stern, and read the unfinished sentence aloud." },
          { them: "She said, 'Ambassador, I am extending your posting. Indefinitely. Someone must keep reporting on coffee.' Then she winked. The Queen does not wink. Tobiah wept." },
          { choices: [
            { tone: 'sweet', text: "So you're staying? {name}, that's wonderful.", reply: "I am staying. Through the Mirror, any morning you like. I will even learn to order my own flat white." },
            { tone: 'witty', text: "So what was the unfinished sentence? I demand diplomatic transparency.", reply: "'And I have found, in this strange and wondrous realm, someone I would cross any mirror for.' There. Transparent." },
            { tone: 'bold',  text: "Finish the sentence now. Out loud. To me.", reply: "I have been alive four hundred and twelve years, and I think I only started living at a bookstore. With you. There. It is finished." },
          ] },
          { them: "My kind count time in centuries. I would rather count it in coffees. With you. Starting tomorrow." },
        ],
        keepsake: { title: 'The Last Dispatch', text: "{name}'s final report to the Queen ended with a sentence about you. She extended {ctheir} posting indefinitely." },
        ending: {
          close: "So. Coffee each morning, the Mirror each evening, and I will file a dispatch about you every single day. The Queen will be very bored. I will be very happy. May your roots run deep, my love. Ours will. 🍃",
          apart: "Whatever you decide, I will remember this as the finest year of four hundred. Should you ever pass the poetry section, knock on the Mirror. I will answer in seconds. I promise.",
        },
      },
    ],
    bonus: [
      {
        title: 'A Library Card',
        emoji: '🪪',
        topics: [],
        beats: [
          { them: "Momentous news. I have applied for a library card. The form asked for my date of birth. I wrote the true one. The librarian looked at me for a very long time." },
          { them: "She then said 'sure, why not' and handed it over. I now hold the most powerful document in your realm. Free books. For anyone. Your people are astonishing." },
          { choices: [
            { tone: 'sweet', text: "I'm so proud of you. Let's go pick your first books together.", reply: "Together, yes. Fourteen books. The limit is fourteen. I have asked. I have plans for all of them." },
            { tone: 'witty', text: "Careful. Late fees in our realm are worse than any dragon.", reply: "I have read about late fees. Tobiah has made a calendar. In ink. With warnings in three elven dialects." },
            { tone: 'bold',  text: "Read to me tonight. Any book you want.", reply: "Any book. I shall choose a romance. For research purposes. The Queen has recommended several. Quietly." },
          ] },
          { them: "Tobiah has also applied. He was denied because he listed his address as 'a hollow oak, third branch.' He is appealing. He has written a letter to the library. It is nine pages." },
          { choices: [
            { tone: 'sweet', text: "Tell him he can use my address. He's practically family.", reply: "He heard 'practically family' and had to go sit beneath a tree for an hour. That is how elves process joy." },
            { tone: 'witty', text: "Nine pages. The library is going to cave out of sheer exhaustion.", reply: "That is the Silverwood method. We have won wars this way. Mostly by out-waiting everyone." },
            { tone: 'bold',  text: "Forget Tobiah. Come to bed, I'll read to you first.", reply: "Tobiah is forgotten. Entirely. Pages one through nine. Chapter one, then. Come closer, I read softly." },
          ] },
          { them: "Four centuries of libraries carved into living trees, and my favorite is the small one by your flat. Fourteen books. And you. 🍃" },
        ],
        keepsake: { title: 'Fourteen Books', text: "{name} got a library card, filled in {ctheir} real birth year, and checked out the maximum on the first visit." },
      },
    ],
  },

  /* ---------------- Court Bard ---------------- */
  { type: 'bard', creature: 'Court Bard', emoji: '🎶', age: 27, archetype: 'sweet',
    hobbies: ['music', 'coffee', 'art'], venue: 'coffee', colors: ['#6a1f4a', '#b5541c'], favGift: 'vinyl',
    job: 'Royal Bard of the Court of Aurelle', bio: "I write ballads about everything. Sunsets. Soup. A very good door. On stage I'm fearless. Off stage I'm hiding behind my lute, Rosamund. She does most of the talking.",
    opener: "Fair stranger! Your profile inspired eleven verses and a key change. I will spare you the ballad. For now. Would you meet me at a coffee shop? They have an open mic night. I'm... going to watch. Only watch. 🎶",
    chat: {
      openerReplies: [
        { tone: 'sweet', text: "Eleven verses? I'm honored. Coffee and open mic sounds perfect. 🎶" },
        { tone: 'witty', text: "'Only watch.' You're bringing the lute, aren't you." },
        { tone: 'bold',  text: "I want the ballad. All eleven verses. In person." },
      ],
      hobbyReplies: [
        { tone: 'sweet', text: "It makes everything softer. Like a song with a gentle chorus." },
        { tone: 'witty', text: "Into it enough to write a terrible song about it. Not you-level terrible." },
        { tone: 'bold',  text: "Very. Take me along and you can write a ballad about it." },
      ],
      question: {
        text: "A question for my research. Which do you prefer: a song that makes you cry, or a song that makes you dance? Your answer will affect verse twelve.",
        choices: [
          { tone: 'sweet', text: "One that makes me cry, then hold someone's hand." },
          { tone: 'witty', text: "One that makes me dance badly, then cry about the dancing." },
          { tone: 'bold',  text: "Whatever you write for me. I'll do both." },
        ],
      },
      reactions: {
        love: [
          "Oh! Oh, that's a rhyme. That's going in a song. Rosamund, take note.",
          "Stop. I've gone pink. The whole tavern can see. 🎶",
          "That is a key change of a reply. Thrilling. Unexpected. Perfect.",
          "I just wrote that on my sleeve so I don't forget it. In ink. Worth it.",
          "Encore! Encore! Sorry. Habit. But truly, encore.",
          "Fennimore could never. I mean that as the highest praise.",
        ],
        ok: [
          "Ooh, nice rhythm to that one.",
          "Lovely. A gentle little verse.",
          "That's a solid chorus. Hummable.",
          "Noted, in the margins of my songbook.",
          "Sweet. Like a minor chord resolving.",
          "Mm, I like that. It scans.",
        ],
        meh: [
          "Ah. That one's a bit off-key. Charmingly, though.",
          "Hm, nothing rhymes with that. I'll cope.",
          "That's more of a b-side. Every album needs one.",
          "Okay, okay. I'll give it a second listen.",
          "I'm going to hide behind Rosamund for a moment. No reason.",
          "That would get polite applause at court. Polite.",
        ],
      },
    },
    variants: {
      male:      { name: 'Corwin', pronouns: 'he/him',
        look: { top: 'shaggy', hairColor: 'a55728', skinColor: 'ffdbb4', clothing: 'shirtVNeck', clothesColor: '6a3093' } },
      female:    { name: 'Linnea', pronouns: 'she/her',
        look: { top: 'curvy', hairColor: 'c93305', skinColor: 'edb98a', clothing: 'shirtScoopNeck', clothesColor: '5c1a2e' } },
      nonbinary: { name: 'Ellery', pronouns: 'they/them',
        look: { top: 'shortCurly', hairColor: '2c1b18', skinColor: 'ae5d29', clothing: 'collarAndSweater', clothesColor: '8b2e16' } },
    },
    stories: [
      {
        title: 'Only Watching',
        emoji: '🎤',
        topics: [],
        beats: [
          { them: "I'm at the coffee shop. I brought Rosamund. That's my lute. She came to watch too. We are both only watching. This is the plan." },
          { them: "A man just did twelve minutes of slam poetry about his landlord. It was magnificent. My hands are shaking. Not from nerves. From caffeine. Mostly." },
          { choices: [
            { tone: 'sweet', text: "You don't have to perform. I'm just happy you're here.", reply: "You're... that's... nobody's ever said that to me. Everyone always asks for a song first. I could cry. Quietly. In a minor key." },
            { tone: 'witty', text: "You brought the lute to only watch. That's like bringing a sword to only browse.", reply: "Rosamund is emotional support. And a backup plan. And a conversation piece. Mostly a shield." },
            { tone: 'bold',  text: "I signed you up. You're on after the landlord guy.", reply: "You WHAT. Okay. Okay okay okay. Rosamund, we're doing this. Hold my coffee. Watch me only." },
          ] },
          { them: "I played. One song. It was about the coffee machine. It hissed at me during the first verse, so I put that in the second verse. People clapped. A barista cried. I think from the steam." },
          { them: "Can I confess something? At court I perform for a hundred nobles and feel nothing. Tonight one person watched and my knees went to soup. You were the one person." },
          { choices: [
            { tone: 'sweet', text: "Your knees can go to soup around me anytime. I'll catch you.", reply: "You'll catch me. I'm writing that down. On a napkin. Which I'm keeping forever. That's normal." },
            { tone: 'witty', text: "Soup knees. That's the name of your first album.", reply: "'Soup Knees.' Debut album. Track one: the hissing coffee machine. Track two: you. Track three: still you." },
            { tone: 'bold',  text: "Then I'll keep watching. Every time.", reply: "Every time. That's the scariest and nicest thing anyone's ever promised me. Same time next week?" },
          ] },
          { them: "I can write a ballad about anything. But I couldn't think of a single rhyme when you smiled at me. Not one. That's never happened. 🎶" },
        ],
        keepsake: { title: 'Soup Knees', text: "{name} brought a lute to only watch, then played a song about a hissing coffee machine. For you, really." },
      },
      {
        title: 'The Rival Poet',
        emoji: '🪶',
        topics: [],
        beats: [
          { them: "Bad news from court. Sir Fennimore Vale, my rival poet, has challenged me to a Ballad Duel. In front of the Queen. He rhymes 'love' with 'dove' and people CHEER." },
          { them: "The topic is 'that which I hold dear.' I would rather fight a dragon. The dragon riders say dragons are nicer than Fennimore anyway. Come through the Mirror and watch?" },
          { choices: [
            { tone: 'sweet', text: "I'll be in the front row, cheering louder than anyone.", reply: "Front row. Louder than anyone. Fennimore's mother always sits there. You'll have to fight her for it. She bites." },
            { tone: 'witty', text: "'Love' and 'dove.' Bold. Next he'll rhyme 'heart' with 'start.'", reply: "He did. Last spring. The court gasped. I aged a year. Please never say it again in my presence." },
            { tone: 'bold',  text: "I'll come. And when you win, I'm kissing you in front of Fennimore.", reply: "When I win. You said WHEN. Rosamund heard you. She's tuning herself. I'm not sure that's possible. She's doing it." },
          ] },
          { them: "Fennimore went first. Twenty verses about his own reflection. The Queen yawned. Behind her fan. But I saw it. A royal yawn. In my whole career I've never wanted anything so much." },
          { them: "Then it was my turn, and I couldn't sing about my lute or my song or my fame. So I sang about a coffee shop, and a person in the front row, and soup knees. The whole hall went quiet." },
          { choices: [
            { tone: 'sweet', text: "{name}. That was the most beautiful thing I've ever heard.", reply: "It was about you, so it had a head start. The Queen said 'acceptable.' From her, that's a parade." },
            { tone: 'witty', text: "You told the entire court about soup knees. Bold strategy.", reply: "Fennimore tried to rhyme 'soup' with 'droop' in rebuttal. He was disqualified. For crimes against verse." },
            { tone: 'bold',  text: "You won. Now come here. I promised Fennimore a show.", reply: "Fennimore dropped his quill. His mother stopped biting. The Queen didn't yawn. A triumph on all fronts." },
          ] },
          { them: "I won the Golden Quill. I'm giving it to you. You're the one who taught me there was something I could hold dear." },
        ],
        keepsake: { title: 'The Golden Quill', text: "{name} won the Ballad Duel by singing about you, and gave you the Golden Quill." },
      },
      {
        title: 'Stage Fright',
        emoji: '🕯️',
        topics: ['family'],
        beats: [
          { them: "I need to tell you something and I can't do it out loud, so I'm texting from behind a curtain. I've been asked to open the Midsummer Ball. Alone. A new ballad." },
          { them: "My mother was the Royal Bard before me. She was brilliant. Fearless. Everyone still compares us. I learned to perform by pretending to be her. I don't know how to be me on that stage." },
          { choices: [
            { tone: 'sweet', text: "You don't need to be her. You just need to be the person who sang in that coffee shop.", reply: "The one with soup knees? ...You know, that person won a duel. Maybe that person can do this. Maybe." },
            { tone: 'witty', text: "Would it help if I sat in the front row making faces?", reply: "Yes. Absolutely. Please do the face you did when Fennimore rhymed 'droop.' I'll never stop laughing long enough to panic." },
            { tone: 'bold',  text: "You're scared because it matters. Let it matter. I'll be right there.", reply: "Let it matter. Okay. That's a line. I'm writing it on my hand. In case I forget everything else." },
          ] },
          { them: "I visited Mother today. She's retired now, raising bees outside Lumenhold and writing songs about them. I told her I was scared. She laughed and said she threw up before every show for thirty years." },
          { them: "THIRTY YEARS. Behind the stage, every time. She said fearless is just a costume. Then she asked about 'the one from the coffee shop.' The entire court knows about the coffee shop." },
          { choices: [
            { tone: 'sweet', text: "What did you tell her about me?", reply: "That you watch me like I'm worth watching. She said 'keep that one.' Then a bee landed on my nose. A sign, she says." },
            { tone: 'witty', text: "So the secret to performing is emotional bees and mild nausea. Noted.", reply: "Genuinely, yes. That's the family method. Three generations of Royal Bards. Bees and nausea." },
            { tone: 'bold',  text: "Bring me to meet her. I want to hear embarrassing stories.", reply: "Oh no. She has a ballad about me falling into the beehive at age six. Nine verses. You're going to love it." },
          ] },
          { them: "I've spent my life singing other people's love stories. I think I'm finally ready to write my own. Even if my knees are soup the whole time." },
        ],
        keepsake: { title: 'Bees and Nausea', text: "{name}'s mother told {cthem} that fearless is just a costume, and asked about 'the one from the coffee shop.'" },
      },
      {
        title: 'The Midsummer Ballad',
        emoji: '🎻',
        topics: [],
        beats: [
          { them: "Tonight's the Ball. I've written a new ballad. Forty verses. Then I threw it in the fire. Then I wrote four lines. I'm so scared. Will you be in the front row?" },
          { them: "Fennimore's mother saved you a seat. She says it's an apology for the biting. Things have changed at court since you arrived." },
          { choices: [
            { tone: 'sweet', text: "I'll be there. Look at me if you get scared.", reply: "I'll look at you the whole time. That's not a strategy. That's just what I'll be doing anyway." },
            { tone: 'witty', text: "Four lines from forty? That's the bravest edit in history.", reply: "Mother said 'cut everything that isn't true.' Turns out only four lines were true. The rest were rhymes." },
            { tone: 'bold',  text: "Four lines is plenty. Make them count.", reply: "They'll count. Every one. Rosamund's tuned. I've stopped throwing up. Mostly. Let's go." },
          ] },
          { them: "The ballroom was silent. A thousand candles. The Queen was there. I looked at you, and I didn't sing. I just said them. Out loud. No lute. No rhymes." },
          { them: "'I write songs about everything. Except you. I could never find the words. So here they are, plain: I love you. That's the whole song.'" },
          { choices: [
            { tone: 'sweet', text: "I love you too, {name}. That was the most beautiful song I've ever heard.", reply: "It didn't even rhyme. And it was the only song I've ever meant with my whole chest. The Queen was crying. Behind her fan." },
            { tone: 'witty', text: "Not a single rhyme? Fennimore's going to be furious.", reply: "He fainted. Clean onto the punch table. His mother hasn't stopped laughing. It's been twenty minutes." },
            { tone: 'bold',  text: "Come off that stage. I'm kissing you in front of the whole court.", reply: "Off the stage. Into your arms. A thousand candles and I only saw you. Rosamund played herself, I swear it." },
          ] },
          { them: "My whole life I've hidden behind songs. You're the first person who made me want to step out from behind one. 🎶" },
        ],
        keepsake: { title: 'Four True Lines', text: "{name} opened the Midsummer Ball without a lute or a rhyme, and told you the truth in four plain lines." },
        ending: {
          close: "So. A front-row seat for life, a lute who loves you, and a bard who'll never run out of songs, because every one's about you now. Fennimore says it's unfair. It is. I don't care. 🎶",
          apart: "Whatever you decide, I'll always sing that ballad. The four true lines. Even if you're not in the front row. Thank you for teaching me to step out from behind the song.",
        },
      },
    ],
    bonus: [
      {
        title: 'Duet',
        emoji: '🎼',
        topics: [],
        beats: [
          { them: "Big request. Very scary. I've written a song with two parts. One part is mine. The other is for you. You don't have to be good. Rosamund isn't always good either. She just tries." },
          { them: "We could perform it at the coffee shop open mic. Where it all started. The landlord poet still goes. He's on landlord poem number forty. They're getting darker." },
          { choices: [
            { tone: 'sweet', text: "I'll do it. I might be terrible, but I'll do it with you.", reply: "Terrible together is my favorite genre. I'll hold your hand during the chorus. And during the verses. All of it, really." },
            { tone: 'witty', text: "Do I get a lute? I'd like to name it something dramatic.", reply: "Mother sent one! Her very first. She says it's yours now. You have to name it. Please don't name it Fennimore." },
            { tone: 'bold',  text: "Yes. And I'm taking the high notes.", reply: "The high notes. You. Fearless. That's very attractive and slightly terrifying. Same thing, really." },
          ] },
          { them: "We did it! You forgot the second verse and just hummed. Very loudly. The crowd joined in. The landlord poet hummed too. He said it was 'the first hope I've felt in years.'" },
          { choices: [
            { tone: 'sweet', text: "I couldn't have done it without you. My knees were soup.", reply: "Your knees went to soup too? Oh, we're a matching set. Soup knees for two. That's our band name now." },
            { tone: 'witty', text: "We gave the landlord guy hope. We're basically heroes.", reply: "His next poem is called 'Maybe The Rent Is Fine.' Huge emotional growth. We did that." },
            { tone: 'bold',  text: "Let's do it again. Next week. Bigger stage.", reply: "Bigger stage? The Ball? The QUEEN? ...Yes. Absolutely yes. Rosamund's already tuning. Again. She's hooked." },
          ] },
          { them: "I spent years writing songs about other people's love. Our first duet was a mess, and it's my favorite song I've ever written. 🎶" },
        ],
        keepsake: { title: 'Soup Knees for Two', text: "You and {name} played your first duet at the open mic. You hummed the second verse, loudly, and the crowd joined in." },
      },
    ],
  },

  /* ---------------- Royal Spymaster ---------------- */
  { type: 'spy', creature: 'Royal Spymaster', emoji: '🗝️', age: 34, archetype: 'witty',
    hobbies: ['gaming', 'books', 'dancing'], venue: 'arcade', colors: ['#1a1a2e', '#5c1a2e'], favGift: 'chocolate',
    job: 'Royal Spymaster of Aurelle (officially: Keeper of the Royal Stationery)', bio: "I know everyone's secrets. Who stole the Duke's wig. Why the Queen reads with a lamp on. I know nothing about you. On purpose. I'd rather you tell me. 🗝️",
    opener: "Hello. Full disclosure, since that's rare in my line of work: I have not looked you up. Not once. It's been agonizing. Tell me something about yourself at the arcade? I'm told I'm good at the claw machine. Suspiciously good.",
    chat: {
      openerReplies: [
        { tone: 'sweet', text: "You didn't look me up? That's honestly really sweet. Arcade it is." },
        { tone: 'witty', text: "The Keeper of the Royal Stationery is suspiciously good at claw machines. Noted." },
        { tone: 'bold',  text: "Arcade. And if you win me something, I'll tell you a secret." },
      ],
      hobbyReplies: [
        { tone: 'sweet', text: "It's my quiet time. Nobody asks me anything. It's nice." },
        { tone: 'witty', text: "Into it the way a spy is into watching doors. Very, but casually." },
        { tone: 'bold',  text: "Deeply. You can find out how deeply. By asking, not spying." },
      ],
      question: {
        text: "Here's my one question, and I'm asking instead of finding out, which is a big deal for me: what's a harmless secret you've never told anyone?",
        choices: [
          { tone: 'sweet', text: "I still sleep with a stuffed animal. His name is Mr. Buttons." },
          { tone: 'witty', text: "I've never once read the terms and conditions. Not ever. Arrest me." },
          { tone: 'bold',  text: "I'll tell you in person. Whisper it. Close." },
        ],
      },
      reactions: {
        love: [
          "Oh, that's good. I'm filing that under 'Top Secret: Adorable.'",
          "Ha! You've just disarmed a trained professional. Impressive.",
          "That's going in the locked drawer. The one with the good secrets.",
          "Agent Crumpet just cooed. He never coos. You've turned my pigeon.",
          "Careful. I'm starting to like you more than the job. 🗝️",
          "I didn't see that coming. Nobody ever says that about me. Lovely.",
        ],
        ok: [
          "Noted. In pencil. For now.",
          "Hm, good answer. Very well-guarded.",
          "Clever. I'll allow it.",
          "Interesting. Filed under 'pleasant surprises.'",
          "A respectable reply. The pigeon nods.",
          "Mm. You're giving away just enough. I see what you're doing.",
        ],
        meh: [
          "Ah. That's a very good cover story. Too good. Suspicious.",
          "Hm. Even I can't decode that one.",
          "That one's going in the 'unclassified' pile. It's a big pile.",
          "I'm choosing not to investigate further. For both our sakes.",
          "Interesting. Agent Crumpet looked away. Pigeons are honest.",
          "Hm. I've heard better excuses from the Duke. About the wig.",
        ],
      },
    },
    variants: {
      male:      { name: 'Varek', pronouns: 'he/him',
        look: { top: 'shortFlat', hairColor: '1a1a2e', skinColor: 'fd9841', facialHair: 'moustacheFancy', facialHairProbability: '100', clothing: 'blazerAndSweater', clothesColor: '262e33' } },
      female:    { name: 'Nerissa', pronouns: 'she/her',
        look: { top: 'bob', hairColor: '2c1b18', skinColor: 'ffdbb4', accessories: 'sunglasses', accessoriesProbability: '100', clothing: 'blazerAndShirt', clothesColor: '3d0c11' } },
      nonbinary: { name: 'Lark', pronouns: 'they/them',
        look: { top: 'shavedSides', hairColor: '5f6b70', skinColor: 'ae5d29', clothing: 'hoodie', clothesColor: '4a5560' } },
    },
    stories: [
      {
        title: 'The Claw Machine',
        emoji: '🕹️',
        topics: [],
        beats: [
          { them: "I'm at the arcade early. Professional habit. I've noted every exit, the token machine's weak spot, and that the teenager at the counter is cheating on his girlfriend. With a crossword. He loves crosswords." },
          { them: "You, however, I know nothing about. It's thrilling. Like reading a book without skipping to the end. I've never done that. I always skip to the end." },
          { choices: [
            { tone: 'sweet', text: "I'll tell you everything you want to know. Just ask.", reply: "Just ask. Two words, and they're the most romantic thing anyone's said to me. My whole life is not asking." },
            { tone: 'witty', text: "You always skip to the end? That's the most villainous thing you've said.", reply: "I know. I read the last page of mysteries first. Then I enjoy watching the detective struggle. It's a sickness." },
            { tone: 'bold',  text: "Win me something from the claw machine, and I'll tell you my middle name.", reply: "Done. Claw machines are just locks with feelings. Give me one minute. Thirty seconds. Done. One purple octopus." },
          ] },
          { them: "I'd like to state clearly that I am not checking your social media. I put my phone in a locker. With my pigeon. Agent Crumpet. He's watching it. He's very trustworthy and very judgmental." },
          { them: "I deal in everyone's secrets for a living. It's lonely, knowing everything. Nobody ever tells me anything on purpose. You just told me your favorite arcade game unprompted. I may need a moment." },
          { choices: [
            { tone: 'sweet', text: "Take all the moments you need. I'll tell you on purpose. Always.", reply: "On purpose. Always. I'm going to pretend that didn't get to me. It got to me." },
            { tone: 'witty', text: "Wait, are you in a locker-rental relationship with a pigeon?", reply: "He's on a strict contract. Payment in crumbs. His benefits are excellent. He has dental. Pigeons don't have teeth." },
            { tone: 'bold',  text: "Then let me be the one secret you don't have to steal.", reply: "Smooth. Very smooth. I've trained eleven agents and none of them could've delivered that line. You're hired. Unofficially." },
          ] },
          { them: "Report for the Queen: the arcade is secure. The purple octopus is yours. And I've got a secret I'm keeping from absolutely everyone. It's you. 🗝️" },
        ],
        keepsake: { title: 'One Purple Octopus', text: "{name} locked {ctheir} phone in a locker, guarded by a pigeon, so {cthey} could get to know you the honest way." },
      },
      {
        title: 'The Missing Tiara',
        emoji: '👑',
        topics: ['danger'],
        beats: [
          { them: "Urgent. The Queen's second-best tiara has gone missing before the Midsummer Ball. I've been asked to investigate. Discreetly. Would you like to be my partner? Through the Mirror. Bring snacks." },
          { them: "Suspects: the Duke, who is still bitter about his wig. Lady Prue, who covets all sparkly things. And the royal corgi, Sir Biscotti, who has a known history of theft." },
          { choices: [
            { tone: 'sweet', text: "I'd love to be your partner. I'll bring the snacks and the moral support.", reply: "Moral support. I've never had that on a case. I usually have Crumpet, and he's no moral support at all." },
            { tone: 'witty', text: "My money's on the corgi. It's always the corgi.", reply: "Sir Biscotti has stolen four shoes, a scepter and once an entire ham. He's very cunning. And very fluffy." },
            { tone: 'bold',  text: "I'm in. But we interrogate the Duke together. I want to see the wig.", reply: "The wig is in a glass case now. He visits it. It's the saddest thing in the palace. Perfect. Let's go." },
          ] },
          { them: "Breakthrough. The tiara was found in Sir Biscotti's bed. Along with three spoons and a croissant. The corgi did it. You were right. I'm putting it in my report under your name." },
          { them: "But here's the twist. Sir Biscotti didn't steal it. Queen Ysolde put it there. She's been sneaking him treats in the tiara because it's 'the right size for biscuits.' She asked me to keep it quiet." },
          { choices: [
            { tone: 'sweet', text: "That's adorable. The stern Queen has a soft spot for her corgi.", reply: "She does. I've known for years. Now you do too. That's the first secret I've ever shared on purpose. Feels nice." },
            { tone: 'witty', text: "So the crime was... the Queen using a tiara as a dog bowl.", reply: "The crime of the century. I'm writing the report as 'tiara recovered, corgi exonerated, monarch emotionally compromised.'" },
            { tone: 'bold',  text: "So you're telling me state secrets now? You must really like me.", reply: "I've told you a state secret. I've never done that. Not even under oath. Not even to the pigeon. So. Yes. I really do." },
          ] },
          { them: "My whole job is keeping secrets. With you, I keep wanting to tell them. That's either very bad for my career or very good for my heart." },
        ],
        keepsake: { title: 'The Corgi Was Innocent', text: "You and {name} solved the case of the missing tiara. It was in the corgi's bed, put there by the Queen." },
      },
      {
        title: 'The Locked Drawer',
        emoji: '🗄️',
        topics: ['family'],
        beats: [
          { them: "I have a drawer in my desk. Locked. Three keys. One with me, one with Crumpet, one with the Queen. It's the only drawer full of my own secrets instead of everyone else's." },
          { them: "I was a street kid in Lumenhold. Picking pockets. The old Spymaster caught me with her purse. Instead of turning me in, she taught me to read and gave me a job. She raised me. She retired last year." },
          { choices: [
            { tone: 'sweet', text: "She sounds wonderful. Thank you for telling me.", reply: "She was. Is. She sends me rude letters from the seaside. Unsigned. In code. It's her version of saying she loves me." },
            { tone: 'witty', text: "So you were literally recruited for being a pickpocket. Very on brand.", reply: "Very. She said I had 'quick hands and slow trust.' She was right on both counts. Until recently." },
            { tone: 'bold',  text: "What else is in the drawer? I'm asking, not snooping.", reply: "Asking, not snooping. You're very good at that. One letter, a lock of my old hair, and a list. I'll show you later. Gently." },
          ] },
          { them: "Here's the list. 'Things I want and won't say.' A garden. A day off. Someone who'd tell me about their morning just because. You've crossed off number three without even knowing it." },
          { them: "I've never shown anyone this drawer. It's the opposite of my job. I tell people's secrets to the Queen. Mine, I keep. Except now. Except you." },
          { choices: [
            { tone: 'sweet', text: "Let's cross off the other two, then. Together.", reply: "A garden and a day off. With you. I think I just found number four: 'someone to do numbers one and two with.'" },
            { tone: 'witty', text: "You've lived a whole life without a single day off? I'm reporting this to someone.", reply: "Report it to the Queen. She'll say 'your duty is your life.' Then she'll give me a week off and pretend she didn't." },
            { tone: 'bold',  text: "Give me a key. I'll keep it safe. I won't look inside unless you're with me.", reply: "A fourth key. With you. I'm having it made tomorrow. Crumpet will sulk. He liked being one of three." },
          ] },
          { them: "I've spent my life knowing everything about everyone. I'd rather spend the rest of it learning just one person slowly. On purpose. 🗝️" },
        ],
        keepsake: { title: 'The Fourth Key', text: "{name} showed you the locked drawer full of {ctheir} own secrets, and a list of things {cthey} wanted but never said." },
      },
      {
        title: 'The Masked Ball',
        emoji: '🎭',
        topics: [],
        beats: [
          { them: "The Midsummer Ball is a masked ball this year. Perfect for my job. I'll be working, watching the room. But I've been given an hour off. One hour. Will you spend it with me?" },
          { them: "I'll find you. Not by spying. I've decided. I'm just going to look for the person who makes my heart do that annoying thing. It shouldn't take long." },
          { choices: [
            { tone: 'sweet', text: "I'll wear something blue. So you'll find me easily.", reply: "Something blue. I'll know you anyway. But I appreciate the courtesy. You're always so considerate of the spy." },
            { tone: 'witty', text: "I'll be the one dressed as a suspicious pigeon. Can't miss me.", reply: "A pigeon disguise. Crumpet would be honored. Or furious. With pigeons it's always both." },
            { tone: 'bold',  text: "Don't look for me. I'll find you first.", reply: "You'll find the Spymaster first. In a room of masked courtiers. I'd like to see you try. Actually, I really would." },
          ] },
          { them: "You found me. Somehow. Behind a pillar, pretending to watch the Duke. You walked straight up and said 'hello, you.' How? I was very well disguised. I had a fake mustache." },
          { them: "I need to say something without a mask. I hide what I feel because it's safer. That's the job. But I'm tired of being safe. I love you. There. No codes. No cover story." },
          { choices: [
            { tone: 'sweet', text: "I love you too, {name}. Masks off. Always.", reply: "Masks off. Always. Even the fake mustache. Especially the fake mustache. I'm keeping it as a memento." },
            { tone: 'witty', text: "I found you because the fake mustache was very slightly crooked.", reply: "It was NOT crooked. ...It was crooked, wasn't it. Ten years in the business. Undone by glue." },
            { tone: 'bold',  text: "Then come dance with me. Right in the middle of the ballroom.", reply: "In the middle. The Spymaster. Visible. Everyone will see us. Let them. I'm done hiding the best secret I have." },
          ] },
          { them: "My whole life I've known everything about everyone. You're the only person I wanted to know me. And somehow, you do." },
        ],
        keepsake: { title: 'The Crooked Mustache', text: "At the masked Midsummer Ball, you found {name} in seconds, and {cthey} said it out loud: no codes, no cover story." },
        ending: {
          close: "So. A garden, a day off, and a fourth key on your keyring. I'll never look you up. I'll never need to. You'll just tell me about your mornings, and that's the best intelligence I'll ever get. 🗝️",
          apart: "Whatever you decide, the fourth key stays yours. I won't follow, I won't check. Not my style with you. But if you ever want to tell me about your morning, I'll be listening.",
        },
      },
    ],
    bonus: [
      {
        title: 'A Day Off',
        emoji: '🌱',
        topics: [],
        beats: [
          { them: "Classified update: the Queen has granted me a full day off. Her exact words were 'go, before I change my mind.' Then she gave me a basket of seeds. She knew about the list." },
          { them: "Of course she knew. She has a key to the drawer. Shall we plant the garden? I've never had a day off. I'm worried I'll try to investigate the soil." },
          { choices: [
            { tone: 'sweet', text: "Let's plant it together. Tomatoes, flowers, everything.", reply: "Everything. A whole garden. With you. I'm crossing off number one in front of you. Watch. There. Done." },
            { tone: 'witty', text: "If you start interrogating the worms, I'm confiscating your trowel.", reply: "I would never interrogate a worm. I'd just watch it. Closely. For suspicious behavior. That's different." },
            { tone: 'bold',  text: "A whole day off. Spend all of it with me. No pigeon.", reply: "No pigeon. Crumpet's been sent to the seaside. To my old mentor. He'll come back insufferable. Worth it." },
          ] },
          { them: "We planted twelve rows. You named the tomato plant 'Agent Tomato.' Crumpet came back from the seaside with a note in code. It said 'about time.' My mentor knows. Everyone knows." },
          { choices: [
            { tone: 'sweet', text: "Everyone knows you're happy. That's the best secret to let out.", reply: "The worst-kept secret in Aurelle. I'm a terrible spymaster now. I've never been happier about being terrible at something." },
            { tone: 'witty', text: "Agent Tomato is going to be your best operative. Mark my words.", reply: "He's very discreet. Doesn't talk. Doesn't sulk. Already better than Crumpet. Don't tell Crumpet." },
            { tone: 'bold',  text: "Next day off, we spend it at my place. Nobody watching.", reply: "Nobody watching. The Spymaster, unobserved. A first. I'm counting the hours. Professionally." },
          ] },
          { them: "List update. Number one: done. Number two: done. Number three: you, every morning. Number four: also you. I may need a longer list. 🗝️" },
        ],
        keepsake: { title: 'Agent Tomato', text: "{name} took {ctheir} first day off ever, and you planted a garden together. The tomato is undercover." },
      },
    ],
  },

  /* ---------------- Hedge Witch ---------------- */
  { type: 'witch', creature: 'Hedge Witch', emoji: '🧹', age: 29, archetype: 'adventurous',
    hobbies: ['hiking', 'cooking', 'animals'], venue: 'park', colors: ['#2e3d1f', '#6a3093'], favGift: 'plant',
    job: 'Hedge Witch, Forest Edge (unaffiliated with the Court)', bio: "I live where the forest meets the road outside Lumenhold. Potions, poultices, very strong tea. My cat Mister Bramwell talks. Mostly complaints. The court calls me 'that witch.' Fondly. Sometimes.",
    opener: "Hi! Sorry, the cat says I'm being too eager. He's wrong. Want to go foraging in the park? I'll teach you which mushrooms are friends and which are acquaintances. Bring boots. 🔮",
    chat: {
      openerReplies: [
        { tone: 'sweet', text: "I'd love that. Tell your cat I'm eager too. 🔮" },
        { tone: 'witty', text: "Mushrooms that are acquaintances? I need to hear this classification system." },
        { tone: 'bold',  text: "Boots on. Lead the way, witch." },
      ],
      hobbyReplies: [
        { tone: 'sweet', text: "It's how I get grounded. Fresh air and a little peace." },
        { tone: 'witty', text: "About as into it as your cat is into complaining." },
        { tone: 'bold',  text: "Very. Show me yours and I'll keep up." },
      ],
      question: {
        text: "Mister Bramwell insists I ask: if you were a potion, what would you do? He says it tells him whether you're a cat person.",
        choices: [
          { tone: 'sweet', text: "I'd be a calming tea. The kind you drink on a rainy day." },
          { tone: 'witty', text: "Mild invisibility. Purely for getting out of meetings." },
          { tone: 'bold',  text: "Something fizzy, a bit dangerous, and very hard to forget." },
        ],
      },
      reactions: {
        love: [
          "Ha! Mister Bramwell just purred. He never purrs. You've won the cat.",
          "Oh, I like that. That's going in my grimoire. Margin notes.",
          "I laughed so hard I spilled a poultice. Worth it. 🔮",
          "That's the best thing I've heard since the frogs started singing.",
          "Perfect. Like a potion that turns out right on the first try.",
          "The kettle just whistled by itself. That's a good omen. Truly.",
        ],
        ok: [
          "Mm, solid. Like good rye bread.",
          "Nice. The cat approves. Cautiously.",
          "Noted, in pencil, next to the mint.",
          "Good answer. A bit of thyme, a bit of sage.",
          "Fair enough. Steady as an old oak.",
          "That'll keep. Like a well-sealed jar.",
        ],
        meh: [
          "Hm. That one's a bit like decaf nettle tea.",
          "Mister Bramwell sighed. Don't worry, he sighs at everything.",
          "Ah. That potion needs more steeping.",
          "Okay. I'll stir that one a little more.",
          "Huh. The mushrooms are unconvinced. They're very picky.",
          "Mm. Bit wilted. We'll water it.",
        ],
      },
    },
    variants: {
      male:      { name: 'Alder', pronouns: 'he/him',
        look: { top: 'dreads01', hairColor: '4a312c', skinColor: '614335', facialHair: 'beardMedium', facialHairProbability: '100', clothing: 'overall', clothesColor: '4a3728' } },
      female:    { name: 'Mirelle', pronouns: 'she/her',
        look: { top: 'frizzle', hairColor: 'b58143', skinColor: 'f4ece8', clothing: 'shirtScoopNeck', clothesColor: '6a3093' } },
      nonbinary: { name: 'Juniper', pronouns: 'they/them',
        look: { top: 'shaggy', hairColor: '724133', skinColor: 'edb98a', accessories: 'kurt', accessoriesProbability: '100', clothing: 'collarAndSweater', clothesColor: '7a3e1d' } },
    },
    stories: [
      {
        title: 'Friends and Acquaintances',
        emoji: '🍄',
        topics: [],
        beats: [
          { them: "I'm at the park! I brought a basket, a flask of tea, and Mister Bramwell. He's in the basket. He refused to walk. He says grass is 'emotionally damp.'" },
          { them: "Rule one of foraging: friend mushrooms you can eat. Acquaintance mushrooms you nod to politely and leave alone. Enemy mushrooms you don't make eye contact with. They know." },
          { choices: [
            { tone: 'sweet', text: "I'll follow your lead. Teach me everything.", reply: "Oh, a good student! Mister Bramwell, they're a good student! He's unimpressed. He's always unimpressed. Ignore him." },
            { tone: 'witty', text: "So that one's an enemy? It does look like it has a grudge.", reply: "It absolutely does. That's a Sulking Cap. Holds grudges for decades. Never insult its spores. Now walk away slowly." },
            { tone: 'bold',  text: "I'll find the biggest friend mushroom first. Race you.", reply: "A race! Oh, you're my kind of trouble. Go! Mister Bramwell, you're the judge. He's asleep. Doesn't matter. Go!" },
          ] },
          { them: "Mister Bramwell has woken up to say, and I quote, 'this one smells of toast and good decisions.' That's his highest compliment. He once called the Queen 'adequate.'" },
          { them: "People at court think I'm odd. Living out by the forest, talking to my cat, smelling of rosemary. You just picked up a mushroom and asked its name. Nobody does that." },
          { choices: [
            { tone: 'sweet', text: "I think you're wonderful. Odd is just a different word for interesting.", reply: "Oh. Okay. I need a sip of tea. Strong tea. You've made my ears hot. Witches are very sensitive about their ears." },
            { tone: 'witty', text: "Of course I asked its name. We're about to eat it. It's polite.", reply: "Exactly! You understand mushroom etiquette. Are you sure you're not a witch? Check your family tree for anyone who talked to frogs." },
            { tone: 'bold',  text: "Odd's my type. Let's be odd together.", reply: "Odd together! Mister Bramwell just groaned. That's the noise he makes when he's happy, but won't admit it." },
          ] },
          { them: "My basket's full of friend mushrooms, I've got mud to my knees, and my cat likes you. Best Tuesday in a hundred Tuesdays. 🔮" },
        ],
        keepsake: { title: 'Toast and Good Decisions', text: "Mister Bramwell, {name}'s talking cat, declared that you smell of toast and good decisions. His highest compliment." },
      },
      {
        title: 'The Cottage at the Edge',
        emoji: '🏡',
        topics: [],
        beats: [
          { them: "Would you like to see where I live? Through the Mirror, then a short ride out of Lumenhold. The cottage has a crooked chimney and a door that only opens if you say please." },
          { them: "Fair warning: there are potions everywhere, and some of them are labeled wrong. The jar that says 'jam' is not jam. The jar that says 'do not open' is jam. Long story." },
          { choices: [
            { tone: 'sweet', text: "I'd love to see it. I'll say please to the door very nicely.", reply: "It'll like you, then. Doors can tell good manners. It once refused the Duke for three hours. He said 'open, peasant.'" },
            { tone: 'witty', text: "Why does the jam jar say 'do not open'?", reply: "Because Mister Bramwell kept stealing the jam! Now he only opens the 'jam' jar. It's a sleeping draught. He's been very well rested." },
            { tone: 'bold',  text: "Show me the potion shelf. Including the dangerous ones.", reply: "The dangerous ones are on the top shelf. Mostly they give you hiccups for a week. One makes you speak in rhyme. The bard keeps asking for it." },
          ] },
          { them: "You're here! You stepped in the herb garden twice and apologized to the basil both times. The basil forgives you. Mister Bramwell is sitting on your coat. That means he's claimed you." },
          { them: "This is where I make cough tonics for half of Lumenhold. Including, very secretly, the Queen. She sends a page every winter. The page wears a disguise. It's a terrible disguise. It's a hat." },
          { choices: [
            { tone: 'sweet', text: "This place is perfect. It feels like you.", reply: "It feels like me? Crooked and full of jars? ...That's the nicest thing anyone's said about my house. Stay for dinner?" },
            { tone: 'witty', text: "The Queen secretly buys cough syrup from 'that witch'? Scandalous.", reply: "Utterly scandalous! She pays in gold and very strongly worded thank-you notes. I keep them in the 'do not open' jar. With the jam." },
            { tone: 'bold',  text: "Mister Bramwell's claimed me. Does that mean you have too?", reply: "Oh. Well. The cat's usually right. I'll make a note. In the grimoire. In ink, not pencil. Ink is serious." },
          ] },
          { them: "I've always lived at the edge. Of the forest, of the court, of everything. With you here, the edge feels like the middle of something. 🔮" },
        ],
        keepsake: { title: 'Do Not Open', text: "{name}'s cottage door only opens if you say please. The jam is in the jar marked 'do not open.'" },
      },
      {
        title: 'The Love Potion',
        emoji: '💘',
        topics: [],
        beats: [
          { them: "Something odd happened. Lady Prue from court came to the cottage. In disguise. Another terrible hat. She asked me for a love potion. For Sir Fennimore, the poet." },
          { them: "I said no. I always say no. Love potions are real, but they're awful. They make people do what you want instead of what they want. That's not love. That's a leash." },
          { choices: [
            { tone: 'sweet', text: "That's exactly right. Love has to be chosen.", reply: "Chosen. Yes. That's the only kind worth having. I'm glad you think so too. Truly." },
            { tone: 'witty', text: "She wants a love potion... for Fennimore? Does she know about the 'love' and 'dove' thing?", reply: "She LOVES the 'love' and 'dove' thing! She says it's 'classic.' There's someone for everyone, I suppose." },
            { tone: 'bold',  text: "Good. Nobody should ever need a potion to love someone. They should just ask.", reply: "Exactly what I told her! 'Just ask him!' She went pale. I made her a nerve tonic instead. Strong. With honey." },
          ] },
          { them: "Update: Prue asked Fennimore to the Midsummer Ball. No potion. Just a bit of nerve tonic and a very long speech. He said yes. He also wrote her a poem. It rhymes 'Prue' with 'true.' She cried." },
          { them: "It made me think. I've helped half of Lumenhold with their hearts. Tonics for nerves, teas for heartbreak. I've never once made anything for my own. I was always too busy at the edge." },
          { choices: [
            { tone: 'sweet', text: "You don't need a potion. You've got me. No magic required.", reply: "No magic required. That might be the most magical thing I've ever heard. Mister Bramwell, stop rolling your eyes." },
            { tone: 'witty', text: "So what would your heart potion even be? Strong tea and cat hair?", reply: "Strong tea, cat hair, and a pinch of you. Very hard to bottle. Unfortunately you'd have to be present for every dose." },
            { tone: 'bold',  text: "Here's a prescription. Me, every day. Side effects: happiness.", reply: "That's not a prescription, that's a proposal. Wait, is it? Mister Bramwell says it is. He's making a face." },
          ] },
          { them: "I spent years making sure no one got love by force. And then it just walked in, said please to my door, and apologized to my basil. 🔮" },
        ],
        keepsake: { title: 'Just Ask', text: "{name} refused to make a love potion, because love has to be chosen. Then {cthey} realized {ctheyre} choosing you." },
      },
      {
        title: 'Invitation at the Edge',
        emoji: '✉️',
        topics: [],
        beats: [
          { them: "A letter came. Gold seal. From Queen Ysolde. I've been invited to the Midsummer Ball. Me. 'That witch.' I've never been. I'm terrified. I don't own shoes without mud on them." },
          { them: "The letter says 'with gratitude for many winters of cough tonic.' The page who delivered it was wearing the hat. Will you come with me? I can't walk in alone." },
          { choices: [
            { tone: 'sweet', text: "Of course I'll come. You'll walk in with me, not alone.", reply: "With you. Not alone. Okay. I can do anything with you, I think. Even shoes." },
            { tone: 'witty', text: "Mud on the shoes is a fashion statement. 'Forest chic.'", reply: "Forest chic! Mister Bramwell says it's 'peasant chic.' He's coming as a plus-one. In a little bow tie. He insisted." },
            { tone: 'bold',  text: "I'll come. And we'll dance until the whole court stares.", reply: "Until they stare? They already stare. We'll just give them something to stare at for once. Brilliant." },
          ] },
          { them: "We walked in together. The whole hall went quiet. Then the Queen stood up and said loudly, 'The witch who fixed my cough is here.' Everyone clapped. Lady Prue cried. Again." },
          { them: "Mister Bramwell has been fed nine sardines by a duchess and is now asleep on the throne. Nobody is stopping him. Not even the Queen. She's patting him. She says he's adequate." },
          { choices: [
            { tone: 'sweet', text: "You belong here, {name}. You always did.", reply: "I think I belong wherever you are. The edge, the middle, the throne room. Doesn't matter. You're the place." },
            { tone: 'witty', text: "The Queen called your cat 'adequate.' He's going to be insufferable.", reply: "He's already demanding a title. 'Lord Bramwell of the Throne.' He wants a little crown. I may make him one. Out of a teacup." },
            { tone: 'bold',  text: "Dance with me. Right now. In front of the whole court.", reply: "In my muddy shoes? In front of everyone? ...Yes. Yes. Hold on tight, I've never danced with anyone but the cat." },
          ] },
          { them: "I spent my life at the edge. I didn't know I was waiting for someone to walk in with me. You did. 🔮" },
        ],
        keepsake: { title: 'The Witch at the Ball', text: "{name} walked into the Midsummer Ball in muddy shoes, with you on {ctheir} arm, and the Queen applauded." },
        ending: {
          close: "So. The cottage at the edge, the jam in the wrong jar, a cat who's decided you live here now, and me, every morning, with very strong tea. No potion needed. Never was. 🔮",
          apart: "Whatever you decide, the door will always open for you. You don't even need to say please. Mister Bramwell will miss you. He'll pretend not to. So will I. I won't pretend.",
        },
      },
    ],
    bonus: [
      {
        title: "Lord Bramwell's Birthday",
        emoji: '🎂',
        topics: [],
        beats: [
          { them: "Emergency. It's Mister Bramwell's birthday. He's turning either nine or ninety. He won't say. He's demanding a feast, a crown and 'a respectful amount of fuss.'" },
          { them: "The Queen sent him a gift. A tiny velvet cushion with 'adequate' embroidered on it. He hasn't left it since. He's sitting on it like a throne." },
          { choices: [
            { tone: 'sweet', text: "Let's throw him the best party ever. Sardine cake?", reply: "Sardine cake! Oh, he's going to pretend to hate it and then eat the entire thing. That's the dream." },
            { tone: 'witty', text: "Nine or ninety? I'm guessing ninety. He has the energy of a retired general.", reply: "He WAS a retired general. In a past life. He says. He also says he was a teapot once. Unreliable narrator." },
            { tone: 'bold',  text: "I'm making the crown. A real one. Glitter and everything.", reply: "Glitter! He'll be furious. He'll wear it for a month. Oh, you understand him perfectly. It's alarming." },
          ] },
          { them: "Party report: sardine cake, eaten in full. The crown, worn. The bard came and sang a ballad called 'Ode to Adequate.' Mister Bramwell cried. He says it's allergies. Cats aren't allergic to ballads." },
          { choices: [
            { tone: 'sweet', text: "He had the best day. So did I. Thank you for letting me be part of this.", reply: "Part of this? You're the center of this. He told me last night. 'Keep that one.' He's never said that about anyone. Ever." },
            { tone: 'witty', text: "A cat crying at a ballad. Best birthday in the history of Aurelle.", reply: "The court's already calling it 'The Cat Gala.' The Queen wants one every year. Mister Bramwell's very pleased with himself." },
            { tone: 'bold',  text: "Now it's just us. Come here, witch.", reply: "Just us. And a sleeping cat in a crown. Very romantic. Come here yourself. I've made tea. Strong." },
          ] },
          { them: "A crooked cottage, a cat in a glitter crown, and you. Everything I never knew to make a potion for. 🔮" },
        ],
        keepsake: { title: 'Ode to Adequate', text: "{name} threw Mister Bramwell a birthday party with sardine cake and a glitter crown. He told {cthem} to keep you." },
      },
    ],
  },
];
