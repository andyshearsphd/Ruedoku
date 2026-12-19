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
    icon: "assets/icon.png" // home screen icon, a 180x180 png
  },

  icons: {
    life: "🐟",            // shown for each remaining life
    hint: "💡",
    undo: "↩",
    mark: "×",             // the little mark for "no cat here"
    confetti: ["🐾", "💖", "✨", "🐟", "⭐"],
    floaters: ["🐾", "✨", "💖", "⭐", "🐟"]   // the drifting shapes in the background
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
    { name: "Cat Two",   color: "#a9b6c4", image: "", sound: "", line: "" },
    { name: "Cat Three", color: "#ffe3b3", image: "", sound: "", line: "" },
    { name: "Cat Four",  color: "#5a5a6e", image: "", sound: "", line: "" }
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
    images: ["assets/rue_a.jpg", "assets/rue_b.jpg", "assets/rue_c.jpg"],
    photoChance: 0.3,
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
    hints: 3,                    // hints per level
    autoMarks: true,             // when a cat is placed, mark the cells it rules out. Can be toggled in Settings
    controls: "cycle",           // "cycle": tap = mark, tap again = cat, again = clear
                                 // "double": tap = mark, double tap = cat
    unlockAll: false             // true opens every level from the start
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
    { size: 4,  starter: true,  maxTier: 2, title: "Level 1",  message: "Rue says you are very smart. Rue says a lot of things. Edit this message in config.js.", image: "" },
    { size: 5,  starter: true,  maxTier: 2, title: "Level 2",  message: "Level 2 cleared.", image: "" },
    { size: 5,  starter: true,  maxTier: 3, title: "Level 3",  message: "Level 3 cleared.", image: "" },
    { size: 6,  starter: true,  maxTier: 3, title: "Level 4",  message: "Level 4 cleared.", image: "" },
    { size: 6,  starter: false, maxTier: 3, title: "Level 5",  message: "Level 5 cleared.", image: "" },
    { size: 7,  starter: false, maxTier: 4, title: "Level 6",  message: "Level 6 cleared.", image: "" },
    { size: 7,  starter: false, maxTier: 4, title: "Level 7",  message: "Level 7 cleared.", image: "" },
    { size: 8,  starter: false, maxTier: 4, title: "Level 8",  message: "Level 8 cleared.", image: "" },
    { size: 8,  starter: false, maxTier: 4, title: "Level 9",  message: "Level 9 cleared.", image: "" },
    { size: 9,  starter: false, maxTier: 4, title: "Level 10", message: "Level 10 cleared.", image: "" },
    { size: 9,  starter: false, maxTier: 4, title: "Level 11", message: "Level 11 cleared.", image: "" },
    { size: 10, starter: false, maxTier: 4, title: "Level 12", message: "The last level cleared.", image: "" }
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
