# Ruedoku

A cat logic puzzle for iPhone, hosted by Rue.

Place one cat in every row, every column and every colored region. No two cats may touch, not even at the corners. Every puzzle has exactly one answer and can be solved with logic.

**Version:** v95, built on [doku-engine](https://github.com/andyshearsphd/doku-engine) 1.38.1. Ruedoku keeps its own version numbers (`build` in `config.js`) and records the engine version it was built on in `engine/VERSION`.

## Run it

It is plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser, or host the folder (GitHub Pages works). On an iPhone, open it in Safari, tap Share, then Add to Home Screen.

## Customize it

Everything personal lives in `config.js`, `critters.js` and the `assets` folder. See `CUSTOMIZE.md`.

## Special screens

Put one of these after the web address to look at it early. Nothing is given or saved, apart from a rescue or hints that a round would give anyway.

- `#update`: the note about v76, once. `#christmas`: every December 25, with snow.
- `#anniversary`: the 2026 one with Andy's letter and photo, from December 31, 2026. `#anniversary2`: every December 31 after that.
- `#birthday`: July 28. `#mothersday`: the second Sunday of May.
- `#streak`: every 7 days in a row. `#parade`: ten rounds in a row with three stars. `#takeover`: Pip or Ollie, in a level. `#outsiderue`: Rue gets outside.
- `#finale` (every 100 levels), `#outside` (250, 750 and so on), `#shelly` (every 1000). A rescue follows every 50 levels.

## Treat Time

A 45 second mini game (`minis.js`, settings under `minis` in `config.js`), offered the first time level 133, 266, 399 and so on is won. A wrong food costs a point. Two stars (40 points) gives one hint, once. Replay it from the album page, or look at it with `#treats` at the end of the link. `dinner-test.html` is the old test page.

## Keep Out!, Shnundo Soccer and Who Did It?

Shnundo Soccer (`minis-soccer.js`, ten flicks past Neil) is offered at level 166, 299, 432 and so on. Who Did It? (`minis-who.js`, five cases) is offered at 199, 332, 465 and so on. Keep Out! (`minis-sneak.js`, 45 seconds guarding the bedroom door) is offered at 99, 232, 365 and so on. Settings are under `minis` in `config.js` (`from` is the first level). Two stars gives one hint, once each. Replay from the album page, or add `#keepout`, `#soccer` or `#whodidit` to the address for a look that saves nothing.

## Mini game test pages

Not in the game yet; `test-kit.js` stands in for the engine.

- `soccer-test.html`: Shnundo Soccer (`minis-soccer.js`).
- `sneak-test.html`: Keep Out! (`minis-sneak.js`).
- `who-test.html`: Who Did It? (`minis-who.js`; clue spots from `tools/make-clues.js`).

## Files

- `index.html` page shell and link preview tags
- `config.js` settings, cats, Rue's lines, cameos, milestone screens, level messages
- `critters.js` the cartoon drawings: Rue, Pip, Basil, Neil, Shelly, Cunty, Tiddies, Ollie
- `assets/` photos, icon, link preview image
- `ollie-test.html` the Ollie fetch game on its own, for trying out. Not linked from the game and changes no progress. The game has its own copy: once every 100 levels Ollie asks to play after a round, for 2 hints and a rescue
- `engine/` a pinned copy of doku-engine (puzzle generator, game, styles, page markup). Do not edit it here. To change engine behavior, change doku-engine, release a new version there, and update this copy on purpose with doku-engine's `tools/sync.sh`.

## Version history

The change log for v1 to v40 lives in the git history. From v41 on, the game is built on doku-engine.
