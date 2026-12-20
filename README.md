# Ruedoku

A cat logic puzzle for iPhone, hosted by Rue.

Place one cat in every row, every column and every colored region. No two cats may touch, not even at the corners. Every puzzle has exactly one answer and can be solved with logic.

**Version:** v43, built on [doku-engine](https://github.com/andyshearsphd/doku-engine) v1.2.0. Ruedoku keeps its own version numbers (`build` in `config.js`) and records the engine version it was built on in `engine/version.js`.

## Run it

It is plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser, or host the folder (GitHub Pages works). On an iPhone, open it in Safari, tap Share, then Add to Home Screen.

## Customize it

Everything personal lives in `config.js`, `critters.js` and the `assets` folder. See `CUSTOMIZE.md`.

## Files

- `index.html` page shell and link preview tags
- `config.js` settings, cats, Rue's lines, cameos, milestone screens, level messages
- `critters.js` the cartoon drawings: Rue, Pip, Basil, Neil, Shelly, Cunty, Tiddies, Ollie
- `assets/` photos, icon, link preview image
- `engine/` a pinned copy of doku-engine (puzzle generator, game, styles, page markup). Do not edit it here. To change engine behavior, change doku-engine, release a new tag, and update this copy on purpose with doku-engine's `tools/update-engine.sh`.

## Version history

The change log for v1 to v40 lives in the git history. From v41 on, the game is built on doku-engine.
