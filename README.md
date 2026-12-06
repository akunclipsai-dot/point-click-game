# The Lighthouse Keeper's Last Night

A point-and-click adventure game in TypeScript-free JavaScript (Node built-ins only on the hand-in side; the game itself is plain ES modules, no library, no network), built for make.fun's
"Make the best point and click game" bounty ($100 in USDC).

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/akunclipsai-dot/point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/akunclipsai-dot/point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

## The story

Mara, keeper of the Grey Sea lighthouse, has one night left: the great lamp is dark, and dawn is three hours away. If no ship sees the light, the sea keeps another crew. Relight the lamp before dawn breaks.

## How it plays

- **Click** the brass lamp, the locked sea-chest, Pip the gull on the windowsill, or the keeper's logbook. Mara walks over and answers at once.
- **Click an item in her belt** (brass key, box of matches) to pick it up, then click where it belongs. Keys open locks; fire needs oil first.
- **Pip remembers.** The gull's greeting changes with what you have already done — talk to him early and he points you at the chest.
- **The logbook** keeps the rule in Mara's own hand: "A dry wick takes no flame. Oil first, then the match."
- **Press L** to re-read everything that has been said. **Press R** after the lamp is lit to keep the light.

The puzzle is solved from the story, never by trying everything on everything: the gull points at the chest, the key opens it, the oil feeds the lamp, the match lights it.

## Run

```bash
node serve.ts
# open http://localhost:8080
```

Screenshots are staged with `?shot=start|play|end&seed=1` — each one plays the real rules forward from a fresh world, so every frame is a frame a player can reach.

## Layout

- `game/index.html` — the page, one canvas.
- `game/src/config.js` — constants: layout, hotspots, the fixed night sky.
- `game/src/world.js` — state and the puzzle chain.
- `game/src/dialogue.js` — every line, and the log.
- `game/src/render.js` — all the painting, drawn by hand on canvas.
- `game/src/input.js` — mouse and keyboard, and the cursor that says what answers.
- `game/src/audio.js` — tiny WebAudio blips, optional.
- `game/src/shots.js` — the three screenshot scenes.
- `game/src/main.js` — boot and the one loop.
- `main.ts` — hands the game in: copies `game/` and `screenshots/`, writes `dossier.json`.
