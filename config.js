/*
 * RUEDOKU: SETTINGS FILE
 * ------------------------------------------------------------
 * This is the only file you need to edit to make the game yours.
 * Everything here is optional. Delete any line and the game uses a built in default.
 *
 * Images and sounds go in the "assets" folder. Refer to them like this:
 *     image: "assets/fluffy.jpg"
 * Leave a path as "" to use the built in cartoon cat or a synthesized sound.
 *
 * After editing, save the file and refresh the page.
 */
window.CONFIG = {

  /* Ruedoku's own version, shown in the page's data-build attribute. Bump it on every push. */
  build: "v96",
  showVersion: true,   // shows "Ruedoku v59 | engine 1.8.1" under the subtitle on the front screen

  /* ---------- Words on the title screen ---------- */
  title: "Ruedoku",
  subtitle: "Hosted by Rue, our little shnundo",

  /* Changing this text changes every puzzle in the game. Keep it the same to keep the same puzzles. */
  seed: "ruedoku-2026",

  /* ---------- Colors, font, icons ---------- */
  theme: {
    background: "#fff1f8",
    ink: "#3b2f4a",        // text, outlines and thick region borders
    accent: "#ff5fa2",     // headings
    accent2: "#ffd84d",    // stars and highlights
    card: "#ffffff",       // popup background
    gradient: ["#fff1f8", "#f1ecff", "#e3f8ff"],   // the soft background, top left to bottom right
    /* Colors for the title letters and the level buttons. They repeat in order. */
    candy: ["#ff7eb6", "#ffa94d", "#ffc61a", "#3ddbc0", "#58c9ff", "#a07bff"],
    /* One color per board region. Needs at least as many colors as the biggest board (10). */
    palette: [
      "#ff96b0", "#ffca81", "#ffeb52", "#74ee98", "#40ecff",
      "#4996ff", "#a565f6", "#ff9cf0", "#eba969", "#5fdabf"
    ],
    font: 'ui-rounded, "SF Pro Rounded", -apple-system, system-ui, "Helvetica Neue", sans-serif',
    fontFile: "",          // optional custom font, for example "assets/MyFont.ttf"
    icon: "assets/icon.png?v=21", // home screen icon, a 180x180 png

    /* Dark mode. "mode" is the look a new player starts with: "light" or "dark".
       Settings has a Dark mode switch and the phone remembers the choice.
       The dark block lists only the colors that differ from the ones above. */
    mode: "light",
    dark: {
      background: "#1b1a33",
      ink: "#0f0d1f",
      accent: "#ff8fc0",
      accent2: "#e8b94a",
      card: "#352546",
      gradient: ["#1f1a36", "#2a1f44", "#172a40"],
      candy: ["#f57fb0", "#f2a05c", "#efc24f", "#45c4ad", "#5fb0ea", "#a58aec"],
      palette: [
        "#e83f6b", "#e58800", "#f6cd32", "#008e77", "#27c8e0",
        "#3e71fa", "#7444b2", "#b96fc1", "#904f0e", "#a1ca90"
      ],
      floaters: ["⭐", "🐱", "🌙", "✨", "🐟"]
    }
  },

  icons: {
    life: "🐟",            // shown for each remaining life
    hint: "💡",
    undo: "↩",
    mark: "×",             // the little mark for "no cat here"
    confetti: ["🐾", "💖", "✨", "🐟", "⭐"],
    floaters: ["🐾", "✨", "💖", "⭐"]   // the drifting shapes in the background
  },

  /* ---------- The cats ---------- */
  /*
   * Add, remove or reorder cats freely. Each region on the board uses one of these cats,
   * going around the list in order.
   *   name:  shown in the win popup and on the home screen
   *   image: a photo or drawing. Square photos work best. "" uses a cartoon cat.
   *   color: fur color of the cartoon cat (only used when image is "")
   *   sound: a short audio file played when this cat is placed. "" uses a synthesized meow.
   *   line:  optional extra sentence shown under the cat in the win popup
   */
  cats: [
    { name: "Rue",       art: "rue", color: "#fffdfa", image: "", sound: "", line: "" },   // art: "rue" is the built in cartoon Rue
    { name: "Pip",       art: "pip", color: "#a39a85", image: "", sound: "", line: "Bro. Nice." },   // art: "pip" is the built in cartoon Pip
    { name: "Basil",     art: "basil", color: "#3a3547", image: "", sound: "", line: "Purr. Can I sit on you?" },   // art: "basil" is the built in cartoon Basil
    { name: "Neil",      art: "neil", color: "#f2a14e", image: "", sound: "", line: "Is that salmon?" },   // art: "neil" is the built in cartoon Neil
    { name: "Cunty",     art: "cunty", color: "#2c2836", image: "", sound: "", line: "" },   // board only: no cameo lines
    { name: "Tiddies",   art: "tiddies", color: "#33303f", image: "", sound: "", line: "" }   // board only: no cameo lines
  ],
  photoShape: "rounded",   // "circle" or "rounded" for photos


  /* ---------- The host: Rue ---------- */
  /*
   * Rue is the big animated cartoon on the home screen and the little face next to the board.
   * Her real photos appear as polaroids in the win popup, when you tap her on the home screen,
   * and now and then in the speech bubble.
   *   enabled:     false turns the host off
   *   images:      Rue's photos. [] means cartoon only.
   *   photoChance: 0 to 1, how often the small face next to the board is a photo instead of the cartoon
   *   lines:       what she says. Add, remove or rewrite any of them. Each list is picked at random.
   * Moments: welcome (home screen), start, daily, back (resuming), place, mark, wrong, hint, undo,
   *          idle (when you pause for a while), win, lose
   */
  host: {
    enabled: true,
    name: "Rue",
    art: "rue",   // which drawing from critters.js is the host
    images: [],   // cartoon only. To bring her photos back: ["assets/rue_a.jpg", "assets/rue_b.jpg", "assets/rue_c.jpg"]
    photoChance: 0.3,
    hostChance: 0.45,   // how often the host is the one talking. The guests split the rest evenly.
    /* keep tapping Rue's face on the front screen: she reacts, then falls asleep and Basil fills in */
    poke: {
      steps: [
        { taps: 3, name: "Rue", art: "rue", line: "Hi! That's my face!" },
        { taps: 6, name: "Rue", art: "rue", line: "Boop! Do it again! I forgot the first one!" },
        { taps: 9, name: "Rue", art: "rue", line: "I'm dizzy! Or I'm always like this!" },
        { taps: 12, name: "Rue", art: "rue", line: "Nap time! Bye!", out: true }
      ],
      after: { name: "Basil", art: "basil", line: "She fell asleep, mama. I'll host for a minute." }
    },
    /*
     * Guests: other cats who sometimes butt in and talk instead of Rue.
     *   images: the guest's photos. The first is used as the face.
     *   lines:  same moments as Rue's lines. A moment with no lines is skipped.
     */
    guests: [
      {
        name: "Neil",
        art: "neil",
        images: [],
        lines: {
          welcome: [
            "Oh. Hi. Sorry. I'm big. Hi.",
            "Is it dinner? Is something being eaten? Asking gently.",
            "Hello. I'd love to be on the screen. Is there room? There isn't. Okay.",
            "I smell salmon. I don't. But I hope.",
            "Is the fireplace on? It's chilly in here. I'm big, but I still get cold.",
            "Hi. Could somebody turn on the fireplace? I'd sit right in front of it. Gently.",
            "Mama, you're here! Is there salmon? No? Okay, hi anyway.",
            "Oh! You came. Could someone turn on the fireplace for me?",
            "Hello. I'm the big one. The one who loves you the most, mama."
          ],
          start: [
            "Okay. I'll watch. Quietly. Because I'm big.",
            "Good luck. I'll sit here and be big for you.",
            "Is this a food puzzle? It looks like a food puzzle.",
            "Could we turn on the fireplace first? Then I'll watch. Warmly.",
            "Is there salmon at the end of this puzzle? There's no salmon? Okay. I'll still watch.",
            "Is this a puzzle with salmon in it? Asking softly.",
            "Okay. Start. I'm nervous, but I'm big, so I'm brave.",
            "Ready! I'm so excited I might knock over a cup. I won't. Maybe."
          ],
          daily: [
            "A daily puzzle? Like a daily snack? Please say yes.",
            "Mama, is today's puzzle a salmon one? No? Okay. That's okay.",
            "Mama made a new puzzle for us? I love her so much. Is there salmon in it?",
            "Today's puzzle! I'm going to think about it very slowly. Maybe that helps. Maybe.",
            "Oh, a new puzzle. I'll think about it quietly, and then probably ask for a snack."
          ],
          back: [
            "You came back! I stayed right here.",
            "You came back! Can you feel the fireplace? No? Maybe soon.",
            "Oh, you're back! I didn't move. I sat very still, gently.",
            "Mama, you came back! I missed you so much. Did you bring salmon?",
            "I kept your spot warm. It's a big spot, because I'm big.",
            "Hi again! I saved your puzzle. I did not eat any of it. Mostly.",
            "You're back! Mama, come pet me. Not on my head, though.",
            "Welcome back! I waited so quietly. I'm very good at waiting, I think.",
            "Back to the puzzle? I'll scoot over. Probably."
          ],
          place: [
            "Oh nice. That is a good cat. In a box. I like boxes.",
            "Yay. Sorry. Yay.",
            "That was good! I think! I'm not sure what is happening, but good!",
            "Wow. You're so smart. I walked into a door earlier.",
            "Nice one. Does that earn salmon? Not for you. For me. Sorry.",
            "Oh, a cat! Is that a cat or a salmon? It's a cat. Okay.",
            "That cat is in the right place. I think. Please say I'm right.",
            "Nice cat! It looks warm there, like my fireplace spot.",
            "Oh, good cat! I didn't put it there, but I approve."
          ],
          mark: [
            "X. Like a treasure map. Is the treasure salmon?",
            "I put an X. I think it's the right spot. Probably.",
            "Here's my X. Sorry, I wasn't sure it was the right spot.",
            "An X! I'm proud of it, and a little sleepy.",
            "Is an X the same as salmon? No? Okay.",
            "My X is here. Mama, is that good? Please say yes."
          ],
          wrong: [
            "Oh no. It's okay. I do that all the time.",
            "Oops! I bumped the board. Sorry. Did I do that? Maybe I did that.",
            "That's okay. You are doing great. I am proud of you. Gently.",
            "Oops. Would salmon help? It wouldn't fix it, but it would help me.",
            "Oh no. Sorry, mama. That cat went the wrong way. My fault. Probably.",
            "That one's wrong. I'd feel bad, but I'm too sleepy to feel bad.",
            "Wrong cat. It's okay, mama. We have a whole puzzle to fix it.",
            "Oh no. Wrong. I'm sorry I gave you the wrong feeling, mama."
          ],
          hint: [
            "I don't know the answer but I'll lean on it. Maybe that helps.",
            "Here. I think. Sorry if I'm wrong. I usually am.",
            "Here's a clue. I found it under my big belly. The clue was under me.",
            "Mama, I'll help. A hint is like a little salmon for the brain. Not real salmon.",
            "Hint! I asked the fireplace. It said to look near the warm spot.",
            "A hint for you, mama. I'll hold my breath until you find it. Okay, just a little."
          ],
          undo: [
            "Undo is good. I wish I could undo that sandwich I ate. No I don't.",
            "Undo! Sorry, I'm the one who did it. Probably.",
            "Mama, I put it back the way it was. Hope you're proud.",
            "Undo is a nice word. It sounds like a soft blanket.",
            "I changed my mind. It happens when you're big and slow. Sorry."
          ],
          idle: [
            "Still thinking? Can we think about snacks? Just for a second?",
            "I'm not begging. I'm just sitting here, near the food. Hoping.",
            "Is that a table? Can I come to the table? There might be salmon.",
            "I'm big. I'm here. I'm very quiet. Please remember me.",
            "The fireplace would be nice right now. Just saying. Quietly.",
            "Fireplace and salmon. Both at once. I'm dreaming big. I'm big.",
            "Is it salmon time? I'm only asking every few minutes.",
            "Mama, I'm not hungry. I'm just thinking about salmon.",
            "Still there? I'll stay right here. I'm very good at staying.",
            "Hm. Maybe think about the fireplace. Maybe that helps you think.",
            "I'm patient. Pip would be complaining by now.",
            "Mama, is the puzzle hard? I'm not sure, but it looks hard. Sorry."
          ],
          win: [
            "You did it! I'm so happy. Is there cake? Is this a cake thing?",
            "Hooray! That's better than salmon. Almost. Not really.",
            "You won! I'm clapping with my big old paws.",
            "You won! Is this a salmon occasion? I think it's a salmon occasion.",
            "Mama, you did it! Is that salmon-level good? It's almost salmon-level good.",
            "Hooray! You're so smart, mama. I'm so big, and you're so smart.",
            "Yay! You did it, mama. I'm so happy I might fall asleep.",
            "Mama won! I'm clapping slowly. Gently. A big, quiet clap.",
            "You did it! Can I have a bite of your victory? Just a little.",
            "Hooray! Nobody solves things like you do. Nobody. Except me, a little."
          ],
          lose: [
            "Aw, no more fish. I'd give you mine, but I ate it. Sorry.",
            "No more fish. That's my worst nightmare. Oh, it's yours too? Hug!",
            "Aw. Sad. Fireplace on, salmon out, try again? Gently.",
            "Aw. Out of fish. I'm sorry, mama. It's my fault. Probably.",
            "Out of tries, mama. I still love you. Fireplace? Salmon? Both? Okay, just one.",
            "No more fish. I'll wait by the snacks until the next puzzle. Hoping.",
            "Lost it! It's okay. You're still the smartest one here, mama."
          ]
        }
      },
      {
        name: "Basil",
        art: "basil",
        images: [],
        lines: {
          welcome: [
            "Hi, mama. Come sit. I'll be warm.",
            "I've been waiting for a lap. Is that mama's lap?",
            "Hello. I made biscuits for you. They're invisible.",
            "I'm the smart one. I'm also the soft one. I contain multitudes.",
            "Welcome, mama. Come cuddle, then we'll solve.",
            "Hi, mama. I'm smart, soft and ready for a snuggle.",
            "Mama's here. Good. The puzzle has been waiting. I'm sure it missed us.",
            "Hi! I already know the first move. Shh. Cuddles first.",
            "Hello, mama. Let me sit on your lap while we solve."
          ],
          start: [
            "I can see how this one goes already. Take your time.",
            "Rows, columns, colors. Easy. Then? Cuddles!",
            "I'll help if you get stuck. Gently.",
            "Let's start, mama. I'll sit in your lap and watch the squares.",
            "A new puzzle. I'm already purring a little. That's the start.",
            "Mama, I'm ready. Are you ready? You are. I can tell.",
            "Let's go. I'll purr quietly and think very loudly."
          ],
          daily: [
            "A new puzzle! Let's do it together. Under a blanket.",
            "Good morning, mama. Today's puzzle is very clever. I'm clever too, obviously.",
            "Today's puzzle! I'd like to share it with you, mama. Come sit with me.",
            "The other cats are roughhousing again. I'll ignore them and do the puzzle with you, mama.",
            "A brand new puzzle! I already know the answer. I'm just being polite and waiting for you.",
            "Mama, a new puzzle! Come sit close, and I'll cuddle you while we think."
          ],
          back: [
            "You're back! I missed you. Come here.",
            "Mama, you're back! I saved your spot. Come sit with me.",
            "You're back! I'll be very happy and not roll my eyes at anyone. Much.",
            "Mama, you're back! Let's cuddle, right away.",
            "Welcome back. Your puzzle is still here. The other cats didn't touch it. Mostly.",
            "Back again, mama? Good. I'll sneak over and burrow in your armpit."
          ],
          place: [
            "Lovely. That one is right. I can tell.",
            "Good thinking, mama.",
            "Mm. Perfect. I'd purr but I'm concentrating.",
            "See? You're smart too.",
            "Mama, that cat is happy there. I can see it in its face.",
            "Mm, that's the spot. You're getting so smart. Like me.",
            "A cat! And it's right! Come cuddle me as a reward."
          ],
          mark: [
            "Good call. We can rule that one out.",
            "An X! The other cats would have knocked it over. I didn't.",
            "I marked it. Mama, did I do it right? I think I did.",
            "I put my X right there. Mama, come give me a cuddle for being smart."
          ],
          wrong: [
            "It's okay. Everyone gets one wrong. Rue gets them all wrong.",
            "Oh no. Deep breath. You will get the next one.",
            "That's not it, but you were close. Probably.",
            "Oops, mama. That's a fun wrong. I'm still proud of you.",
            "Not that one, mama. Take a breath and try again. Slowly.",
            "Mm, wrong. Don't worry, I was wrong when I was a kitten too.",
            "Wrong, but warm. Come cuddle while you think about it.",
            "Okay, that one is wrong. I'd have guessed it too, mama.",
            "Hmm. Not that one. Your paw is very brave, though."
          ],
          hint: [
            "I looked ahead for you. Here you go.",
            "Don't tell Pip I was nice. He will want credit.",
            "Here's a hint, mama. I looked ahead and I'm very sure.",
            "I peeked for you. Don't tell Pip. He'll want credit again.",
            "Hint time! Come sit, and I'll show you the clever part.",
            "I'm not cheating. I'm helping. There's a difference, mama.",
            "The answer is near my cozy spot, next to your armpit, mama.",
            "Here you go, mama. A little hint, with a little purr."
          ],
          undo: [
            "Undo is fine. Nobody has to know. It can be our secret, mama.",
            "Oops. Even the smartest cat makes a mistake. Undo.",
            "Undo it, mama. I'm sorry for the mess. I'll be neater. Probably.",
            "I'll take that back. I'm smart enough to fix my own mistakes.",
            "Undo is my favorite word. It's just like a little cuddle.",
            "Mama, I changed my mind. Please don't tell the other cats."
          ],
          idle: [
            "I'll just knead the blanket until you're ready.",
            "No rush. I'm very comfy.",
            "Is it cuddle time? I think it's cuddle time.",
            "Pip's being rude again. Ignore him. Come here and let's cuddle.",
            "Take your time, mama. I'm purring while I wait.",
            "I'll wait right here, on your lap, forever. Or until the puzzle is done.",
            "Mama, are you thinking? I'll think too. Mostly about naps.",
            "Nothing to hurry for. The blanket is warm and I'm in it.",
            "Mama, I'll be a good cat and wait. Scritch, please."
          ],
          win: [
            "I knew you could do it. Now, cuddle?",
            "Wonderful! You're so clever. Almost as clever as me.",
            "Solved. I'm so proud. Pet me, please.",
            "Solved! I knew you could do it. I knew it the whole time, mama.",
            "You did it, mama. Now cuddle? Cuddle now.",
            "Wonderful! I'll sit on your lap and be proud.",
            "That's my mama! Smart like a cat. Smart like me.",
            "You did it! I'll burrow in your armpit to celebrate.",
            "Yay! Puzzle won. The other cats are jealous. Mostly Pip. Pip is always jealous."
          ],
          lose: [
            "Aw. Come here. We will try again after a snuggle.",
            "It's okay. Out of fish, not out of love.",
            "Oh, mama. That one was tricky. Come sit with me and we'll try again.",
            "It's okay. The puzzle will still be here. Cuddles won't go anywhere.",
            "Not solved. But you're still my favorite person in the whole house. Mostly you.",
            "Mama, that's okay. Let's pretend we won and cuddle anyway.",
            "Oh no. The puzzle got the better of us. Come be cozy with me.",
            "Lost. I'll burrow under the blanket until you feel better."
          ]
        }
      },
      {
        name: "Pip",
        art: "pip",   // the built in cartoon Pip. Or use images: ["assets/pip.jpg"] for a photo
        images: [],
        lines: {
          welcome: [
            "Yo. You're here. Good. Pet me.",
            "Sup. Rue is being weird again. Rue is always weird.",
            "Where is Leah? Has anyone seen Leah?",
            "Hey. Hey. Look at me. Look at me. Okay good.",
            "Lady! You're here. Pet me. Now, lady.",
            "Yo, lady. Pet me, then we'll do the puzzle.",
            "Lady's here! Good. Now I'm not bored anymore. Pet me.",
            "Welcome, lady. Did you rub lotion on your hand? Let's check."
          ],
          start: [
            "Easy one. Probably. Don't ask Rue.",
            "I could solve this. I just don't want to. Go ahead.",
            "Put me on the board. I'm the best cat. Put me first.",
            "Hurry up. I think Leah's coming home soon.",
            "Hurry up, lady. I'm starting. Pet me before I start.",
            "Start! Did Leah teach you this? She didn't? Then I'm teaching you.",
            "Lady, go. Don't mess it up. I'm watching.",
            "Start. I'm already bored. Give me a treat to start faster."
          ],
          daily: [
            "Daily puzzle, lady. Do it before Rue wakes up.",
            "Lady! New puzzle. Pet me first, then the puzzle.",
            "Today's puzzle is OK. I want a treat. And petting. Now.",
            "Hurry up, lady. The puzzle needs me. Pet me first.",
            "New puzzle! Lady, is there a treat in it? No? Pet me anyway.",
            "Lady, I'll help with the puzzle if you rub some lotion on your hands first."
          ],
          back: [
            "Took you long enough. Pet me.",
            "Lady, you're back! Pet me right now.",
            "Welcome back, lady. I didn't miss you. I missed you a little. Pet me.",
            "Lady, you're back. I'm pretty sure Leah's coming home soon too.",
            "Oh, lady's back. I'll lick your hand. Just a little, for welcome.",
            "Back to the puzzle? Good. Give me petting first, then I'll help."
          ],
          place: [
            "Look at that, a Pip. Great choice.",
            "Nice one, lady.",
            "Rue couldn't have done that. Just saying.",
            "Yes. More of me on the board please.",
            "Good placing, lady. Maybe you can place me next. I'm the best.",
            "Yes! A cat. Good cat, lady. Now give me a treat for it.",
            "Lady, you did it. Rub some lotion on your hand. That's your reward.",
            "That's a cat! It's a good cat. It's almost as good as me."
          ],
          mark: [
            "X marks the spot. My spot. Mine.",
            "Lady, I put an X. Pet me for doing it.",
            "Mark! Lady, did you see my X? Pet me, please.",
            "Here's my X. I'm a good helper. Give me a treat.",
            "Lady, I marked it. Rub some lotion on your hand so I can lick it.",
            "I put an X. I miss Leah, but this is fun too. Lady, pet me."
          ],
          wrong: [
            "Lady. No.",
            "Rue would've gotten that wrong too, so, you're fine.",
            "That was bad. I won't say it was bad. It was bad.",
            "Lady, wrong. Pet me to make it right.",
            "That was not it. Try again, lady. I'll wait with a treat.",
            "Lady, that's not it. Rub some lotion on your hand and try again.",
            "Nope, lady. Wrong cat. Don't make me say it twice.",
            "Wrong. Fine. I'll forgive you if you pet me."
          ],
          hint: [
            "Fine. I'll help. Don't tell the others.",
            "Here. You owe me a treat.",
            "Lady, I'll help. Pet me first. Then the hint.",
            "Here's your hint. It cost you a treat. Pay up, lady.",
            "Fine, lady. The answer is there. Now give me a snack. Or petting.",
            "Hint! Rub some lotion on your hand and I'll point at the answer."
          ],
          undo: [
            "Undo it, lady. Nobody saw.",
            "I'll take it back. Lady, I'm sorry. Here's a lick.",
            "Undo, lady. I'll fix it. You owe me a treat.",
            "Take it back? Fine. Lady, you can pet me while I think.",
            "Undo! I'm not sorry. Lady, pet me anyway."
          ],
          idle: [
            "Hey. Hey. Pay attention to me.",
            "Keep ignoring me and I'll sit on the phone. I will.",
            "Hand lotion? Hm? Anyone? Asking for a friend.",
            "Where did Leah go? She's not here. Why isn't she here?",
            "Hurry up, I think Leah's coming home soon.",
            "Lady, I'm bored. Pet me or I'll do something rude.",
            "Lady, the puzzle is taking forever. Pet me while you wait.",
            "Lady, is that a treat? It's not? Okay, I'll keep looking.",
            "Lady, do you miss Leah? I miss Leah. Pet me."
          ],
          win: [
            "Solved. Because of me. Mostly.",
            "That's what I'm talking about, lady. Now pet me.",
            "Good job. Rue did nothing. I did nothing too, but with style.",
            "Solved. Because of me, lady. Pet me now.",
            "Lady won! Give me a treat, then pet me. In that order.",
            "Puzzle done. I helped. I didn't help. I was on it, though.",
            "Lady, you did it. Rub some lotion on your hand and I'll celebrate.",
            "Yes! Win! Now you have to pet me for ten minutes. Ten."
          ],
          lose: [
            "Out of fish? I'll take the fish. Thanks.",
            "Rough. Try again. I believe in you. Slightly.",
            "Lady, we lost. Pet me anyway. I'm still the best cat.",
            "Out of fish? Out of tries? Out of patience. Pet me.",
            "Lady, you lost. That's fine. Rue lost too. Rue loses everything.",
            "I didn't want to win anyway. I wanted the treat. Did you bring a treat?",
            "Lost. Okay. Lady, rub some lotion on your hand. That helps me feel better."
          ]
        }
      }
    ],
    lines: {
      welcome: [
        "Hi! I'm Rue. Your little shnundo. I'm shiny and that's the whole deal.",
        "Welcome to Ruedoku! I forgot what we do. Cats, maybe?",
        "It's not dinner time? I guess we can do puzzles.",
        "I'm the host. That means I sit on things.",
        "Press the pink button. I believe in you. I also believe in snacks.",
        "Shnundo here! That's me. I'm the shnundo.",
        "I'm very sparkly and very empty. Great combo.",
        "Hi hi hi hi hi. Oh, you're here. Hi.",
        "Pet me, please? ...Okay. Puzzles. I'll be fine.",
        "Hi! It's me, the shnundo. I'm wearing my shiny hat. Not real.",
        "Welcome, mama! I saved the board for you. I think I saved it. Probably.",
        "You're here! I was waiting so hard. I forgot what for.",
        "Hi hi! I'm the shnundo, and this is my favorite place. Also the couch."
      ],
      start: [
        "Okay! Put cats in boxes. I love boxes.",
        "One cat per row. What's a row? Is it a snack?",
        "I'll help! By sitting right here.",
        "Cats go in the colors. Not next to the colors. In. Probably in.",
        "This one looks tricky. Everything looks tricky to me.",
        "Ready? I was born ready. Then I fell asleep.",
        "Shiny on the outside, mystery on the inside. Mostly mystery.",
        "Start! I'm ready. I was ready before. Then I forgot.",
        "Okay! The squares! I see them. I see all of them. Mostly.",
        "Let's go, puzzle! I'll do my best. My best is a nap, but still.",
        "Ooh, a fresh board! It's so clean. I'll make it messy. Sorry.",
        "Start! I'll help by sitting on the table. It's very helpful, I promise.",
        "Puzzle! I'm ready to cheer. Cheer first, think later. That's my plan."
      ],
      daily: [
        "Daily puzzle! A new one every day, like breakfast!",
        "Today's puzzle! Same cats, different boxes.",
        "A daily puzzle! I love routines. Wake up, eat, nap, puzzle. In that order. Mostly.",
        "Today's puzzle! I'm the shnundo. I'll do it. Probably with my nose.",
        "A new puzzle every day. I'm so proud of me for remembering that.",
        "Daily puzzle! I kicked my soccer ball down the hall to get ready. Go, puzzle!",
        "Daily puzzle! I already forgot yesterday's. That means I get to do it again!"
      ],
      back: [
        "You came back! I didn't move. I fell asleep right here.",
        "Welcome back! I saved your spot. By sitting on it.",
        "Hi! I looked everywhere for you. I even looked under the couch. Not in there.",
        "Back! I'm so happy. I didn't sneak out. Hardly at all.",
        "You came back! I was looking for you. I found the puzzle instead. That's okay.",
        "You're back! Did you bring my ball? It's the plastic one. I kick it in the hall.",
        "Back! I'm the shnundo, and I missed you. I'm not very good at missing, though.",
        "Oh! You came back! Like a boomerang. Boomerangs are a kind of cat."
      ],
      place: [
        "Meow! That one looks right! Or left. Right.",
        "A cat! Hi cat!",
        "Nice! I knew that. I didn't know that.",
        "Ooh, good one. Do I get a treat?",
        "That cat looks comfy. Can I have its spot?",
        "Yes! Probably! Keep going!",
        "Sparkle sparkle! That was me. I'm sparkly.",
        "There's a cat! It's sitting in the right spot. Or is that my spot?",
        "Good cat! I'm very proud. Not as proud as I am of me.",
        "That cat fits perfectly. Like a sock on a sock.",
        "Yes, cat! I wish I could be a cat in a box. Boxes are nice.",
        "Ooh! That's a cat. I got it right for once. Whoa."
      ],
      mark: [
        "An X! Like treasure!",
        "I also like to mark things. With my face.",
        "No cat there. Got it. Got what? Oh, the X.",
        "X! I made an X. It's shiny. Like me.",
        "My eyes are crossed, so my X is crossed too. Pretty.",
        "Here's my X! I drew it real big. Real big is the best kind.",
        "An X! Is this where the cat goes? Maybe. I'm going to say yes.",
        "I'm very good at X. I'm very good at everything except math.",
        "I marked it! Now the board knows I was here. Hi, board.",
        "X! My plastic ball is over there. Kick! Oh, no kick. Just an X."
      ],
      wrong: [
        "Oops! Wrong cat. I'd have done it too.",
        "Uh oh. We lost a fish. Sometimes we lose things.",
        "Hmm. Maybe think harder. I'll try thinking too. ...Nope.",
        "That cat is in the wrong spot! I could tell. A little. After you did it.",
        "Bonk! Wrong cat. Happens to the best of us. Mostly me.",
        "Oh no. The shnundo is confused. That's just Tuesday.",
        "Oops! I'm sorry. My paw went the wrong way. Again.",
        "Wrong! That's okay. Wrong is just right's silly cousin.",
        "No no no! Not there. Maybe there? No. Okay, sorry.",
        "Oh no! That cat is sad now. I made it sad. Sorry, cat.",
        "That's the wrong box. I'd know. I have boxes at home.",
        "Ooh, wrong. I'm wrong a lot. It's my favorite thing about me.",
        "Uh oh, wrong cat. Shnundo's fault. Shnundo's always fault."
      ],
      hint: [
        "I know this one! ...No I don't. Here is a cat.",
        "Psst. Put a cat there. Don't ask me why.",
        "I looked very hard and the cat is here. Trust me. Maybe!",
        "Hint time! I found it by accident!",
        "Shnundo brain activated! ...Nope. Anyway, here.",
        "Hint! Look at that spot. I think it's the spot. Probably the spot.",
        "Shh. I have a hint. It's a secret. I forgot it. Here it is.",
        "A hint! I'm helpful now. Don't ask me how. I don't know how.",
        "I peeked at the puzzle with my crossed eyes. This cat goes here. Maybe.",
        "Hint! It's the square next to the square. I'm very sure. I'm sure I'm sure."
      ],
      undo: [
        "Undo! Back in time! Like a zoomie, but sideways.",
        "Whoops, we never did that. Shhh.",
        "Undo! Oops. I'm shiny but not smart. Shnundo can undo things.",
        "I did it. Undo! It was a silly move, and I'm a silly cat.",
        "Oops! I'll take it back. Nobody has to know. Shhh.",
        "Undo is the best. It's like a do-over, and I love do-overs. I'm great at those.",
        "Undo! I'm sorry. I'll be careful now. Right after my nap."
      ],
      idle: [
        "Are you thinking? I think about naps.",
        "Hello? Is it nap time? I vote nap time.",
        "There are so many squares. I counted. I lost count.",
        "Take your time. I'll just sit on your hand.",
        "Did you fall asleep? Can I join?",
        "Hey. Hey. Hey. Hey. ...What was I saying?",
        "Ignore the puzzle, look at me! I'm sparkly!",
        "Hello? Anyone? I'm still here. Sitting here. Still.",
        "Can I help think? I can think about snacks. That's helpful, right?",
        "Psst. I'm bored. Can we go outside? No? Okay, I'll go find my ball.",
        "Take your time. I'm going to look at the ceiling for a while."
      ],
      win: [
        "You did it! I helped! Mostly by watching!",
        "YAY! Is it treat time now?",
        "Hooray! I can't do math but I can do cheering!",
        "We solved it! Mostly you! Okay, all you. I cheered.",
        "Hooray! I'm so proud. I forgot why. Hooray anyway!",
        "The shnundo is so proud. The shnundo is also hungry.",
        "Hooray! I cheered so hard I fell over. Good cheering, though.",
        "YAY! We did it! Did I do it? I did the cheering part.",
        "You solved it! I'm the shnundo, so I'm very, very proud of you.",
        "Hooray! Is a snack a win? A snack is a win. Snack time!",
        "Solved! I watched the whole time. Really hard. With my eyes crossed.",
        "You won! Let's do a victory dance. My victory dance is just spinning."
      ],
      lose: [
        "Oh no. Out of fish. Can we get more fish?",
        "That's okay! Everybody makes mistakes. I make them on purpose. Sometimes.",
        "Try again! I'll believe in you really loudly.",
        "No more fish. This is the saddest day. Until snack time.",
        "The shnundo is sad. The shnundo needs a snack.",
        "Lost! I'm not sad. I'm just a little sad. Shnundo-sized sad.",
        "Try again? I'll be your helper and cheer really loud. Louder than ever.",
        "That's okay! Losing is just winning with a different snack.",
        "No more puzzle. Can we do a snack instead? Please? Pretty please with fish."
      ]
    }
  },

  /* ---------- Rules and difficulty ---------- */
  rules: {
    allowDiagonalTouch: false,   // false = cats may not touch, even at the corners (the classic rule)
    lives: 3,                    // wrong guesses allowed per level. 0 = unlimited
    hints: 1,                    // a round started with no hints gets this many. A 3 star win adds one, and unused ones are kept
    autoMarks: false,            // where Auto mark starts for a new player (it marks the cells a cat rules out). Players switch it in Settings
    unlockAll: false,            // true opens every level from the start
    doubleTapMs: 450             // tap = mark X, a second tap this fast (ms) places a cat
  },

  /* ---------- Words used around the game ---------- */
  text: {
    play: "Play",
    continueGame: "Continue",
    daily: "Daily puzzle",
    levels: "Levels",
    settings: "Settings",
    help: "How to play",
    winTitle: "Purrfect!",
    winTitles: ["You made it!", "You did it!", "Purrfect!"],   // 1, 2 and 3 stars
    loseTitle: "Out of fish!",
    loseText: "",
    next: "Next level",
    retry: "Try again",
    backToLevels: "Levels",
    loading: "Setting up the board...",
    allDone: "You finished every level!",
    /* {name} becomes the name of the cat that celebrates */
    celebrate: "{name} approves.",
    /* Shown in the How to play popup. The no touch rule is added automatically. */
    howTo: [
      "Double tap to add a cat.",
      "Tap to put an X where a cat can't go.",
      "Every row gets exactly one cat.",
      "Every column gets one too.",
      "So does every colored region."
    ],
    noTouchAt: 5,
    noTouch: "No two cats can sit next to each other, not even diagonally.",
    tipDouble: "Tap to mark {mark}, double tap for a cat",
    /* The pop-up words when you chain placements. The number is the combo count. */
    smartWrap: true,   // keeps short words with the next word and breaks between sentences
    combo: ["", "", "Nice!", "Great!", "Awesome!", "Purrfect!", "Amazing!", "UNREAL!"]
  },

  /* ---------- Sounds ---------- */
  /*
   * Each critter's meow is synthesized from these numbers. Keys are lowercase names.
   *   f: pitch in Hz   d: length in seconds   g: loudness   bend: how far the pitch swoops
   * sadVoices: who sometimes meows when you place a wrong cat.
   */
  audio: {
    voices: {
      rue:     { f: 780, d: 0.34, g: 0.9,  bend: 1.32 },
      basil:   { f: 560, d: 0.46, g: 1.15, bend: 1.26 },
      neil:    { f: 300, d: 0.70, g: 2.1,  bend: 1.18 },
      pip:     { f: 470, d: 0.24, g: 1.3,  bend: 1.2 },
      ollie:   { f: 330, d: 0.4,  g: 1.2,  style: "bark" },
      gene:    { f: 250, d: 0.42, g: 1.4,  style: "bark" },
      cunty:   { f: 360, d: 0.5,  g: 1.7,  bend: 1.22 },
      tiddies: { f: 430, d: 0.55, g: 1.5,  bend: 1.24 }
    },
    sadVoices: ["rue", "basil", "neil", "pip"]
  },

  /* ---------- Cameos ---------- */
  /*
   * After a round, each cameo has this chance (0.01 = 1 percent) to take over the speech bubble.
   * Test one by opening the page with #hash on the end, for example index.html#cunty
   */
  cameos: [
    { name: "Cunty",   art: "cunty",   chance: 0.01, hash: "cunty",   line: "I'm not even supposed to be here today!" },
    { name: "Tiddies", art: "tiddies", chance: 0.01, hash: "tiddies", line: "Have you checked your garage for abandoned kittens lately?" }
  ],

  /* ---------- Rare critter on the board ---------- */
  /*
   * Very rarely a region shows this critter instead of a cat. It is never the first or the last
   * one found. The host reacts with "line". Words between stars come out bold and underlined.
   */
  rare: {
    enabled: true,
    name: "Ollie",
    art: "ollie",
    color: "#cf9560",
    chance: 0.01,    // 1 percent of puzzles
    hash: "ollie",
    line: "Ollie?! What are *you* doing here?!",
    winLines: [                          // Ollie speaks on the win screen of a level he showed up in
      "BORK!",
      "Hi hi hi hi hi hi hi hi. Hi!",
      "Is it time for snausages?",
      "I heard you might have pizza crusts"
    ],
    loseLines: [                         // and on the lose screen
      "You lost?! That's okay! You're still the best person ever! Wanna throw a rabbit?!"
    ]
  },

  /* ---------- Fetch with Ollie ----------
     Once every 100 levels Ollie comes in after a round with his bunny. Five fetches wins the prize.
     Preview: index.html#fetch (gives nothing). */
  fetch: {
    every: 100, hash: "fetch", art: "ollie", asker: "olliefetch", name: "Ollie",
    title: "Fetch with Ollie!", ask: "Sorry mama, it's time to fetch.", button: "Okay",
    goal: 5, gift: { hints: 2, rescues: 1 },
    note: "Flick the bunny up the hall.", prize: "You got", done: "Good boy!", later: "Later",
    lines: {
      start: ["BORK! Throw it! Throw it! Mom, throw it!", "Is it the bunny? It's the bunny! BORK!", "Hi hi hi! Bunny time! Hi!"],
      back: ["Here, Mom! Here's the bunny! Again?", "I brought it back! I'm a good boy. BORK!"],
      done: ["Five bunnies! We did it! Pizza crusts now?", "Hints and a rescue for you, Mom! BORK!"],
      short: ["That was tiny, Mom. Bigger! BORK!"],
      throw: ["BORK! Go, bunny!", "Wheee! Bunny! Bunny!", "Mom, that was a good one. BORK!"],
      fetch: ["Got it! Got it! BORK!", "Bunny! Mine! Okay, I'll share. Bork."]
    }
  },

  /* ---------- About page (opened from the title screen) ---------- */
  about: {
    photo: "assets/rue-photo.jpg",
    caption: "Rue",
    paragraphs: [
      "Ruedoku is a tribute to Meowdoku featuring Rue, our very special shiny nundo of a cat. She\u2019s such a fun and sweet girl, but there\u2019s just not a lot up top.",
      "But really, Ruedoku was made for my beloved perfect life partner on the occasion of our second Christmas together and our second anniversary.",
      "I love you so fucking much, Erin. My Rosie."
    ]
  },

  /* ---------- Levels ---------- */
  /*
   * Each level:
   *   size:    board is size x size (4 to 10)
   *   starter: true gives one free cat to get started
   *   maxTier: how hard the puzzle may be, 1 (easiest) to 4 (hardest)
   *   title:   optional name shown above the board
   *   message: shown when the level is cleared. Make these yours.
   *   image:   optional picture shown with the message, for example "assets/memory1.jpg"
   * Add or remove levels freely.
   */
  levels: [
    { size: 4, starter: true, maxTier: 2, title: "Level 1", message: "", image: "" },
    { size: 4, starter: true, maxTier: 2, title: "Level 2", message: "", image: "" },
    { size: 5, starter: true, maxTier: 2, title: "Level 3", message: "", image: "" },
    { size: 5, starter: true, maxTier: 3, title: "Level 4", message: "", image: "" },
    { size: 5, starter: true, maxTier: 3, title: "Level 5", message: "", image: "" },
    { size: 5, starter: true, maxTier: 3, title: "Level 6", message: "", image: "" },
    { size: 6, starter: true, maxTier: 3, title: "Level 7", message: "", image: "" },
    { size: 6, starter: true, maxTier: 3, title: "Level 8", message: "", image: "" },
    { size: 6, starter: true, maxTier: 4, title: "Level 9", message: "", image: "" },
    { size: 6, starter: true, maxTier: 4, title: "Level 10", message: "", image: "" },
    { size: 6, starter: false, maxTier: 4, title: "Level 11", message: "", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 12", message: "", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 13", message: "", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 14", message: "", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 15", message: "", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 16", message: "", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 17", message: "", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 18", message: "", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 19", message: "", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 20", message: "", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 21", message: "", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 22", message: "", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 23", message: "", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 24", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 25", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 26", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 27", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 28", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 29", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 30", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 31", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 32", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 33", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 34", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 35", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 36", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 37", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 38", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 39", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 40", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 41", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 42", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 43", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 44", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 45", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 46", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 47", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 48", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 49", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 50", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 51", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 52", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 53", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 54", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 55", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 56", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 57", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 58", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 59", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 60", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 61", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 62", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 63", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 64", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 65", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 66", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 67", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 68", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 69", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 70", message: "", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 71", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 72", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 73", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 74", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 75", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 76", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 77", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 78", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 79", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 80", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 81", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 82", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 83", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 84", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 85", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 86", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 87", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 88", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 89", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 90", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 91", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 92", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 93", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 94", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 95", message: "", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 96", message: "", image: "" }
  ],

  /* ---------- Daily puzzle ---------- */
  daily: {
    enabled: true,
    size: 7,
    /* One message per day, cycling through this list. Add as many as you like. */
    messages: []
  },

  /* ---------- Final screen after the last level ---------- */
  finale: {
    every: 100,                          // a milestone screen after every 100 levels
    hash: "finale",                      // open index.html#finale to preview it
    buttonLabel: "A little something",
    title: "You Won!",
    sub: "(or at least you beat {n} levels)",
    quote: [
          "You made it to {n}. Somewhere, a cat is very proud of you.",
          "You did {n} levels, and you still have room in your heart for silly cats. Impressive.",
          "{n} levels down. Keep going.",
          "{n} levels, mama. Every one of them was a little love letter.",
          "You made it all the way to {n}. I'm so proud I could burst. Please don't burst."
        ],
    more: "I know you'll want to play more, overachiever",
    playOn: "Play on"
  },

  /*
   * Bigger milestones override the finale screen. The biggest "every" that divides the level count wins.
   * Each can change any finale field and also set art (a critter from critters.js) and name.
   */
  milestones: [
    {
      every: 500, offset: 250, hash: "outside", art: "ollie", name: "Ollie",   // levels 250, 750, 1250, 1750 and so on
      quote: [
      "Is it outside time? Is it? Please say outside. Bork!",
      "BORK! Levels! BORK! Outside! BORK! Pizza crusts?",
      "Mom, 250 levels is a lot of puzzles. Puzzles are not outside. Please, outside."
    ]
    },
    {
      every: 1000, hash: "shelly", art: "shelly", name: "Shelly",
      quote: "I'm proud of you, Mama! Thank you for giving me a wonderful life and being the best cat mom ever. I love you and I miss you. \u2764\uFE0F"
    }
  ],

  /* ---------- Special days. Put #hash after the web address to look at one early. ---------- */
  notes: [
    { id: "update76", hash: "update", until: "2027-03-31", art: "rue", name: "Rue", title: "Something new!", text: "We got an update! It's like a bonus present. There's parades now. And rescues. And bonus hints. I helped. I sat on a button.", button: "Cool story, Rue" },
    { id: "christmas", hash: "christmas", on: "12-25", gift: { hints: 3, rescues: 1 }, art: "ruesanta", name: "Rue", title: "Merry Christmas!", text: "There's a TREE in the HOUSE! I live in it now!", button: "Merry Christmas, Rue", pieces: ["❄️", "❄️", "🎄", "❄️", "🎁", "❄️", "🐟"] },
    /* the two year anniversary: Rue, then Andy's letter. It waits for the first visit from December 31 on. */
    { id: "anniversary2026", hash: "anniversary", from: "2026-12-31", until: "2027-01-31", gift: { hints: 3, rescues: 1 }, art: "rue", name: "Rue", title: "Happy anniversary!", text: "Happy anni... annibers... Happy Andy-versary! Nailed it! Here's a message from my Andy!", button: "Open it", pieces: ["💖", "✨", "💖", "🐾"],
      then: { title: "From Andy", photo: "assets/nashville.webp", text: "My dearest perfect life partner.\nI can’t believe how lucky I am to celebrate two years of loving you. I’m so excited for the rest of my life.\nYou make me so fucking happy!", button: "I love you too" } },
    { id: "anniversary", hash: "anniversary2", on: "12-31", from: "2027-12-31", gift: { hints: 3, rescues: 1 }, art: "rue", name: "Rue", title: "Happy anniversary!", text: "Andy picked you! I picked you too! I'd pick you again! I forgot what we're picking!", button: "Aww", pieces: ["💖", "✨", "💖", "🐾"] },
    { id: "birthday", hash: "birthday", on: "07-28", gift: { hints: 3, rescues: 1 }, art: "basil", name: "Basil", title: "Happy birthday!", text: "Happy birthday, mama. I made you biscuits. The blanket kind.", button: "Best biscuits ever", pieces: ["🎂", "✨", "💖", "🎈"] },
    { id: "mothersday", hash: "mothersday", on: "mothersday", gift: { hints: 3, rescues: 1 }, art: "neil", name: "Neil", title: "Happy Mother's Day!", text: "You're the best one, mama. I checked. Gently.", button: "Aww, Neil", pieces: ["💐", "💖", "✨", "🐟"] }
  ],

  /* ---------- Presents: the cats take turns ---------- */
  streak: {
    every: 7, gifts: [{ hints: 3 }, { hints: 6 }, { hints: 10 }], title: "{n} days in a row!", button: "Thank you!", hash: "streak",
    name: ["Rue", "Pip", "Basil", "Neil"], art: ["rue", "pip", "basil", "neil"],
    text: [
      "You came back every day! I forgot some of the days! You didn't!",
      "Every day, lady? For me? Obviously for me. Here's some hints.",
      "Every single day, mama. I kept track. I'm the smart one.",
      "You came every day. I brought you hints. I wanted to bring salmon."
    ]
  },
  rescue: {
    every: 50, title: "You got a rescue!", button: "Thank you!", hash: "",
    from: [
      { name: "Rue", art: "rue", line: "I found you a rescue! I don't know what it does! I sat on it!" },
      { name: "Pip", art: "pip", line: "Here, lady. A rescue. You'll need it. Pet me." },
      { name: "Basil", art: "basil", line: "I saved you a rescue, mama. I like to plan ahead." },
      { name: "Neil", art: "neil", line: "I brought a rescue. It's round. I thought it was a donut. Sorry." }
    ],
    used: [
      { name: "Rue", art: "rue", line: "You're saved! Was it me? I think it was me!" },
      { name: "Pip", art: "pip", line: "Saved you, lady. You owe me lotion." },
      { name: "Basil", art: "basil", line: "There you go, mama. Deep breath." },
      { name: "Neil", art: "neil", line: "I saved you a fish. I didn't eat it. That was really hard." }
    ]
  },

  /* ---------- Surprises ---------- */
  parade: { every: 10, title: "Ten in a row!", text: "We made you a parade! I'm in front! I think it's the front!", lead: "rue", extra: ["ollie"], button: "Best parade ever", hash: "parade" },
  /* now and then someone barges in during a round */
  takeover: {
    enabled: true, chance: 0.02, hash: "takeover",
    who: [
      { name: "Pip", art: "pip", lines: ["Lady! Eyes up here!", "Is Leah behind this puzzle? No? Okay. Bye.", "Move. I'm the puzzle now."] },
      { name: "Ollie", art: "ollie", lines: ["BORK! IS IT OUTSIDE TIME?!", "Hi hi hi hi hi! Bye!", "PIZZA CRUSTS?! ANYBODY?!"] }
    ]
  },
  /* Mini games. Treat Time (minis.js) is offered the first time level 133, 266, 399 and so on is won, Shnundo Soccer
     (minis-soccer.js) at 166, 299, 432 and so on, Who Did It? (minis-who.js) at 199, 332, 465 and so on, Keep Out! (minis-sneak.js) at 99, 232, 365 and so on. Two stars or better
     in each gives one hint, once. After that the album page has a button to play it again. */
  minis: {
    every: 133, again: "Play again", done: "Done", short: "Two stars would earn a hint",
    list: [
      { id: "dinner", hash: "treats", title: "Treat Time", art: "rue", name: "Rue", ask: "Mama. Mama! It's time for treats. Tap a food and tap who gets it, or drag it over.", button: "Treat time!", replay: "Treat Time", gift: { hints: 1 } },
      { id: "soccer", from: 166, hash: "soccer", title: "Shnundo Soccer", art: "rue", name: "Rue", ask: "Mama! Kick my ball! Neil is being the goalie. He said he would try.", button: "Kick off", replay: "Shnundo Soccer", gift: { hints: 1 } },
      { id: "who", from: 199, hash: "whodidit", title: "Who Did It?", art: "rue", name: "Rue", ask: "Mama. Something keeps breaking. It is probably not me. Will you look?", button: "On the case", replay: "Who Did It?", gift: { hints: 1 } },
      { id: "sneak", from: 99, hash: "keepout", title: "Keep Out!", art: "basil", name: "Basil", ask: "We are getting in your room, mama. Tap me to shoo me. Pet Pip twice. Or throw treats.", button: "Guard the door", replay: "Keep Out!", gift: { hints: 1 } }
    ]
  },
  /* now and then, after a win, Rue gets outside. She always ends up safe at home. */
  chase: {
    enabled: true, name: "Rue", art: "rue", chance: 0.04, catches: 5, tries: 12, up: [950, 620], fake: 0.2, size: 104, hash: "outsiderue",
    title: "Rue got outside!", text: "Quick, catch her!", button: "Come here, Rue!", skip: "She'll come back",
    taunts: ["Outside is so BIG!", "Grass! It's pokey!", "I'm sneaking! Nobody can see me!"],
    caughtTitle: "Got her!", caught: "Oh, hi! I live with you!", escapedTitle: "Rue came home!", escaped: "I came home by myself! It was dinner time!",
    gift: { hints: 2 }
  }
};
