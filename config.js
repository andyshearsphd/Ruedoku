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
      "#ff9ab5", "#ffc27a", "#ffe66d", "#8ee4a4", "#6ee7f0",
      "#7fb2ff", "#b79cff", "#ff9de6", "#f2b88a", "#7edcc1"
    ],
    font: 'ui-rounded, "SF Pro Rounded", -apple-system, system-ui, "Helvetica Neue", sans-serif',
    fontFile: "",          // optional custom font, for example "assets/MyFont.ttf"
    icon: "assets/icon.png?v=21" // home screen icon, a 180x180 png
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
    images: [],   // cartoon only. To bring her photos back: ["assets/rue_a.jpg", "assets/rue_b.jpg", "assets/rue_c.jpg"]
    photoChance: 0.3,
    rueChance: 0.45,   // how often Rue is the one talking. The guests split the rest evenly.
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
            "Oh. Hi. Sorry. I am big. Hi.",
            "Is it dinner? Is something being eaten? Asking gently.",
            "Hello. I would love to be on the screen. Is there room? There is not. Okay.",
            "I smell salmon. I do not. But I hope."
          ],
          start: [
            "Okay. I will watch. Quietly. Because I am big.",
            "Good luck. I will sit here and be big for you.",
            "Is this a food puzzle? It looks like a food puzzle."
          ],
          daily: ["A daily puzzle? Like a daily snack? Please say yes."],
          back: ["You came back! I stayed right here. I am too big to move."],
          place: [
            "Oh nice. That is a good cat. Is it a fat cat? I like those.",
            "Yay. Sorry. Yay.",
            "That was good! I think! I am not sure what is happening, but good!",
            "Wow. You are so smart. I walked into a door earlier."
          ],
          mark: ["X. Like a treasure map. Is the treasure salmon?"],
          wrong: [
            "Oh no. It is okay. I do that all the time.",
            "Oops! I bumped the board. Sorry. Did I do that? Maybe I did that.",
            "That is okay. You are doing great. I am proud of you. Gently."
          ],
          hint: [
            "I do not know the answer but I will lean on it. Maybe that helps.",
            "Here. I think. Sorry if I am wrong. I usually am."
          ],
          undo: ["Undo is good. I wish I could undo that sandwich I ate. Kidding. I do not."],
          idle: [
            "Still thinking? Can we think about snacks? Just for a second?",
            "I am not begging. I am just sitting here, near the food. Hoping.",
            "Is that a table? Can I come to the table?",
            "I am big. I am here. I am very quiet. Please remember me."
          ],
          win: [
            "You did it! I am so happy. Is there cake? Is this a cake thing?",
            "Hooray! That is better than salmon. Almost. Not really. Okay, maybe.",
            "You won! Nobody tell me how. I will just clap with my big paws."
          ],
          lose: [
            "Aw. It is okay. Want to share my snack? I ate it already. Sorry.",
            "No more fish. That is my worst nightmare. Oh, it is yours too. Hug?"
          ]
        }
      },
      {
        name: "Basil",
        art: "basil",
        images: [],
        lines: {
          welcome: [
            "Hi, sweetheart. Come sit. I will be warm.",
            "I have been waiting for a lap. Is that a lap?",
            "Hello. I made biscuits for you. They are invisible.",
            "I am the smart one. I am also the soft one. I contain multitudes."
          ],
          start: [
            "I can see how this one goes already. Take your time.",
            "Rows, columns, colors. Easy. Cuddle after?",
            "I will help if you get stuck. Gently."
          ],
          daily: ["A new puzzle! Let us do it together. Under a blanket."],
          back: ["You are back! I missed you. Come here."],
          place: [
            "Lovely. That one is right. I can tell.",
            "Good thinking, sweetheart.",
            "Mm. Perfect. I would purr but I am concentrating.",
            "See? You are smart too."
          ],
          mark: ["Good call. We can rule that one out."],
          wrong: [
            "It is okay. Everyone gets one wrong. Rue gets most of them wrong.",
            "Oh no. Deep breath. You will get the next one.",
            "That is not it, but you were close. Probably."
          ],
          hint: [
            "I looked ahead for you. Here you go.",
            "Do not tell Pip I was nice. He will want credit."
          ],
          undo: ["Undo is fine. Nobody has to know."],
          idle: [
            "I will just knead the blanket until you are ready.",
            "No rush. I am very comfy.",
            "Is it cuddle time? I think it is cuddle time.",
            "Pip is being rude again. Ignore him. Come here."
          ],
          win: [
            "I knew you could do it. Now, cuddle?",
            "Wonderful! You are so clever. Almost as clever as me.",
            "Solved. I am so proud. Pet me, please."
          ],
          lose: [
            "Aw. Come here. We will try again after a snuggle.",
            "It is okay. Out of fish, not out of love."
          ]
        }
      },
      {
        name: "Pip",
        art: "pip",   // the built in cartoon Pip. Or use images: ["assets/pip.jpg"] for a photo
        images: [],
        lines: {
          welcome: [
            "Bro. You are here. Pet me.",
            "Sup. Rue is being weird again. Rue is always weird.",
            "Where is Leah? Has anyone seen Leah?",
            "Hey. Hey. Look at me. Look at me. Okay good."
          ],
          start: [
            "Easy one. Probably. Do not ask Rue.",
            "I could do this. I am choosing not to. Go on.",
            "Put me on the board. I am the best cat. Put me first."
          ],
          daily: ["Daily puzzle, bro. Do it before Rue wakes up."],
          back: ["Took you long enough. Pet me."],
          place: [
            "Look at that, a Pip. Great choice.",
            "Nice one, bro.",
            "Rue could not have done that. Just saying.",
            "Yes. More of me on the board please."
          ],
          mark: ["X marks the spot. The spot is my spot."],
          wrong: [
            "Bro. No.",
            "Rue would have gotten that wrong too, so, you are fine.",
            "That was bad. I will not say it was bad. It was bad."
          ],
          hint: [
            "Fine. I will help. Do not tell the others.",
            "Here. You owe me a treat."
          ],
          undo: ["Undo it, bro. Nobody saw."],
          idle: [
            "Hey. Hey. Pay attention to me.",
            "I will sit on the phone if you stop. I will do it.",
            "Hand lotion? Hm? Anyone? Asking for a friend.",
            "Where did Leah go? She is not here. Why is she not here?"
          ],
          win: [
            "Solved. Because of me. Mostly.",
            "That is what I am talking about, bro. Now pet me.",
            "Good job. Rue did nothing. I did nothing too, but with style."
          ],
          lose: [
            "Out of fish? I will take the fish. Thanks.",
            "Rough. Try again. I believe in you. Slightly."
          ]
        }
      }
    ],
    lines: {
      welcome: [
        "Hi! I'm Rue. Your little shnundo. I am shiny and that is the whole deal.",
        "Welcome to Ruedoku! I forgot what we do. Cats, maybe?",
        "Hello! Is it dinner time? No? Okay, puzzles.",
        "I am the host. That means I sit on things.",
        "Press the pink button. I believe in you. I also believe in snacks.",
        "Shnundo here! That is me. I am the shnundo.",
        "I am very sparkly and very empty. Great combo.",
        "Hi hi hi hi hi. Oh, you are here. Hi.",
        "Pet me? No? Okay, puzzles then."
      ],
      start: [
        "Okay! Put cats in boxes. I love boxes.",
        "One cat per row. What is a row? Is it a snack?",
        "I will help! By sitting right here.",
        "Cats go in the colors. Not on the colors. In. I think.",
        "This one looks tricky. Everything looks tricky to me.",
        "Ready? I was born ready. Then I fell asleep.",
        "Shiny on the outside, mystery on the inside. Mostly mystery."
      ],
      daily: [
        "Daily puzzle! A new one every day, like breakfast!",
        "Today's puzzle! Same cats, different boxes.",
        "Oh good, a daily. I love routines. Eating, napping, puzzles."
      ],
      back: [
        "You came back! I did not move. I fell asleep right here.",
        "Welcome back! I saved your spot. By sitting on it."
      ],
      place: [
        "Meow! That one looks right! Or left. Right.",
        "A cat! Hi cat!",
        "Nice! I knew that. I did not know that.",
        "Ooh, good one. Do I get a treat?",
        "That cat looks comfy. Can I have its spot?",
        "Yes! Probably! Keep going!",
        "Sparkle sparkle! That was me. I am sparkly."
      ],
      mark: [
        "An X! Like treasure!",
        "I also like to mark things. With my face.",
        "No cat there. Got it. Got what? Oh, the X."
      ],
      wrong: [
        "Oops! Wrong cat. I would have done it too.",
        "Uh oh. We lost a fish. Not on purpose.",
        "Hmm. Maybe think harder. I will try thinking too. ...Nope.",
        "That cat is in the wrong spot! Even I could tell. Barely.",
        "Bonk! Wrong cat. Happens to the best of us. Mostly me.",
        "Oh no. The shnundo is confused. That is just Tuesday."
      ],
      hint: [
        "I know this one! ...No I do not. Here is a cat.",
        "Psst. Put a cat there. Do not ask me why.",
        "I looked very hard and the cat is here. Trust me. Kind of.",
        "Hint time! I found it by accident!",
        "Shnundo brain activated! ...It went out. Anyway, here."
      ],
      undo: [
        "Undo! Back in time! Like a zoomie, but sideways.",
        "Whoops, we never did that. Shhh."
      ],
      idle: [
        "Are you thinking? I think about naps.",
        "Hello? Is it nap time? I vote nap time.",
        "I see two boards. Which one is real?",
        "Take your time. I will just sit on your hand.",
        "Did you fall asleep? Can I join?",
        "Hey. Hey. Hey. Hey. ...What was I saying?",
        "Look at me instead. I am sparkly. The puzzle is just sitting there."
      ],
      win: [
        "You did it! I helped! Mostly by watching!",
        "YAY! Is it treat time now?",
        "Purrfect! I cannot do math but I can do cheering!",
        "We solved it! Mostly you! Okay, all you. I cheered.",
        "Hooray! I am so proud. I forgot why. Hooray anyway!",
        "The shnundo is so proud. The shnundo is also hungry."
      ],
      lose: [
        "Oh no. Out of fish. Can we get more fish?",
        "That is okay! Everybody makes mistakes. I make them on purpose. Sometimes.",
        "Try again! I will believe in you really loudly.",
        "No more fish. This is the saddest day. Until snack time.",
        "The shnundo is sad. The shnundo needs a snack."
      ]
    }
  },

  /* ---------- Rules and difficulty ---------- */
  rules: {
    allowDiagonalTouch: false,   // false = cats may not touch, even at the corners (the classic rule)
    lives: 3,                    // wrong guesses allowed per level. 0 = unlimited
    hints: 1,                    // free hints each level
    hintCap: 3,                  // most hints you can hold (unused ones carry over; a 3 star clear earns one more)
    autoMarks: true,             // when a cat is placed, mark the cells it rules out. Can be toggled in Settings
    controls: "cycle",           // "cycle": tap = mark, tap again = cat, again = clear
                                 // "double": tap = mark, double tap = cat
    unlockAll: true              // TEMPORARY for testing, set back to false before gifting. true opens every level from the start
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
    loseTitle: "Out of fish!",
    loseText: "That was a tough one. Give it another try.",
    next: "Next level",
    retry: "Try again",
    backToLevels: "Levels",
    loading: "Setting up the board...",
    allDone: "You finished every level!",
    /* {name} becomes the name of the cat that celebrates */
    celebrate: "{name} approves.",
    /* Shown in the How to play popup. The no touch rule is added automatically. */
    howTo: [
      "Place exactly one cat in every row.",
      "Place exactly one cat in every column.",
      "Place exactly one cat in every colored region.",
      "Tap a square to mark where a cat can not be. Tap again to place a cat."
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
    { size: 4, starter: true, maxTier: 2, title: "Level 1", message: "Rue says you are very smart. Rue says a lot of things. Edit this message in config.js.", image: "" },
    { size: 4, starter: true, maxTier: 2, title: "Level 2", message: "Level 2 cleared.", image: "" },
    { size: 5, starter: true, maxTier: 2, title: "Level 3", message: "Level 3 cleared.", image: "" },
    { size: 5, starter: true, maxTier: 3, title: "Level 4", message: "Level 4 cleared.", image: "" },
    { size: 5, starter: true, maxTier: 3, title: "Level 5", message: "Level 5 cleared.", image: "" },
    { size: 5, starter: true, maxTier: 3, title: "Level 6", message: "Level 6 cleared.", image: "" },
    { size: 6, starter: true, maxTier: 3, title: "Level 7", message: "Level 7 cleared.", image: "" },
    { size: 6, starter: true, maxTier: 3, title: "Level 8", message: "Level 8 cleared.", image: "" },
    { size: 6, starter: true, maxTier: 4, title: "Level 9", message: "Level 9 cleared.", image: "" },
    { size: 6, starter: true, maxTier: 4, title: "Level 10", message: "Level 10 cleared.", image: "" },
    { size: 6, starter: false, maxTier: 4, title: "Level 11", message: "Level 11 cleared.", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 12", message: "Level 12 cleared.", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 13", message: "Level 13 cleared.", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 14", message: "Level 14 cleared.", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 15", message: "Level 15 cleared.", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 16", message: "Level 16 cleared.", image: "" },
    { size: 7, starter: false, maxTier: 4, title: "Level 17", message: "Level 17 cleared.", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 18", message: "Level 18 cleared.", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 19", message: "Level 19 cleared.", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 20", message: "Level 20 cleared.", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 21", message: "Level 21 cleared.", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 22", message: "Level 22 cleared.", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 23", message: "Level 23 cleared.", image: "" },
    { size: 8, starter: false, maxTier: 4, title: "Level 24", message: "Level 24 cleared.", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 25", message: "Level 25 cleared.", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 26", message: "Level 26 cleared.", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 27", message: "Level 27 cleared.", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 28", message: "Level 28 cleared.", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 29", message: "Level 29 cleared.", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 30", message: "Level 30 cleared.", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 31", message: "Level 31 cleared.", image: "" },
    { size: 9, starter: false, maxTier: 4, title: "Level 32", message: "Level 32 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 33", message: "Level 33 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 34", message: "Level 34 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 35", message: "Level 35 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 36", message: "Level 36 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 37", message: "Level 37 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 38", message: "Level 38 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 39", message: "Level 39 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 40", message: "Level 40 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 41", message: "Level 41 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 42", message: "Level 42 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 43", message: "Level 43 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 44", message: "Level 44 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 45", message: "Level 45 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 46", message: "Level 46 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 47", message: "Level 47 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 48", message: "The last level cleared.", image: "" }
  ],

  /* ---------- Daily puzzle ---------- */
  daily: {
    enabled: true,
    size: 7,
    /* One message per day, cycling through this list. Add as many as you like. */
    messages: [
      "Today's puzzle is solved. Rue is napping to celebrate.",
      "Another one down. Rue did nothing, as usual."
    ]
  },

  /* ---------- Final screen after the last level ---------- */
  finale: {
    buttonLabel: "A little something",
    title: "The end of the trail",
    text: "Put your final message here, in config.js.",
    image: ""
  }
};
