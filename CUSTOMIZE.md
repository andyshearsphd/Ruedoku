# Ruedoku: how to make it yours

## The files

- `index.html` is the page shell. You only edit it for the title and link preview tags.
- `engine/` is a pinned copy of doku-engine (the game and the puzzle maker). You never edit it here.
- `config.js` is the settings file. This is the file you edit most.
- `critters.js` holds the cartoon drawings, one function per critter.
- `assets/` holds your photos and sounds.

## Customizing

1. Put photos (jpg or png) and sounds (mp3 or m4a) in the `assets` folder.
2. Open `config.js` in any text editor.
3. Point to your files, for example `image: "assets/fluffy.jpg"`.
4. Save, then refresh the page.

What you can change in `config.js`:

- Title and subtitle on the home screen
- Colors, region palette, font, home screen icon
- Dark mode colors (`theme.dark`) and the starting look (`theme.mode`, light by default). Players switch it in Settings
- Cats: name, photo, fur color for the cartoon version, sound, and a line shown in the win popup. The first cat is Rue, drawn as a cartoon (`art: "rue"`)
- The host, Rue: her photos, her name, and everything she says (see below)
- The icons for lives, hints and confetti
- Lives per level, how many hints a round started with none gets, auto marking
- Whether cats may touch diagonally
- Every level: board size, free starter cat, difficulty, win message, win picture
- The daily puzzle size and its list of daily messages
- The milestone screens: every 100 levels (title, subtitle, quote, buttons) and bigger ones like Shelly at 1000
- Cameos (chance critters that pop up after a round), the rare board critter, and the sound voices
- The About page text and photo
- The combo words and the how to play rules text
- All the button words

Tips:

- Square photos look best. Photos are shown as circles by default. Use `photoShape: "rounded"` for rounded squares.
- Keep photos under about 300 KB each so the page loads fast on a phone. Resize large photos first.
- Messages can have line breaks. Write `\n` where you want a new line.
- Changing `seed` gives a completely different set of puzzles.
- To test the final screen quickly, set `unlockAll: true` while you work, then set it back to `false`.
- Progress is saved on the phone. Reset it from Settings in the game.

## Putting it on her iPhone

1. Upload the whole folder to a web host. GitHub Pages works well.
2. On the iPhone, open the page in Safari.
3. Tap Share, then Add to Home Screen. It then opens full screen like an app and works offline after the first load.

If you change `config.js` after she has added it, ask her to close and reopen the app. If a change still does not show, open the page once in Safari and refresh.

## Rue, the host

Rue is the big animated cartoon on the home screen and the face next to the board, talking in a speech bubble. Her real photos show up as polaroids in the win popup, when you tap her on the home screen, and now and then in the bubble (`photoChance` sets how often). She has a line list for each moment: welcome, start, daily, back, place, mark, wrong, hint, undo, idle, win and lose. Edit, add or delete lines in the `host` section of `config.js`. Each list is picked from at random.

- `images` holds her photos in `assets/`. Set it to `[]` to use the cartoon Rue instead.
- Set `enabled: false` to turn the host off.
- Tap Rue on the home screen and she says something new.

## Difficulty levels (maxTier)

- 1: only needs "this row, column or region has one spot left"
- 2: adds "this region lives in one row or column, so clear the rest of that line"
- 3: adds the same idea across groups of two or three lines
- 4: also needs "if I put a cat here, something breaks, so no cat here"

Every puzzle has exactly one answer and can be solved with logic. No guessing is needed.
