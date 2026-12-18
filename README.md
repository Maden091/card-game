[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Maden091/card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Maden091/card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# Ember Duel

An original tabletop card battler played against an AI rival in the browser, built with vanilla HTML, CSS, JavaScript, and inline SVG with zero network requests.

## How to play

- Both duelists start with **20 Life**. Reduce your rival **Vesper** to 0 Life to win.
- You start Turn 1 with **3 Embers** and gain +1 max Ember each turn up to **6 Embers**.
- Click a glowing card in your hand (or press `1`–`5`) to play a creature onto the arena or cast a spell.
- **Kindle resonance**: Once per turn, playing a card whose suit (**Flame**, **Leaf**, **Wave**, or **Stone**) matches an ally already on your side of the board refunds **+1 Ember**.
- Ready creatures can attack an enemy creature or the rival's portrait medallion (click attacker, then click target). Creatures with **Ward** must be attacked before targeting the rival directly; **Swift** creatures can attack the turn they enter.
- Click **End turn** (or press `Enter`) to pass the turn and watch Vesper play.

## Controls

- **Mouse**: Click cards to play, click a ready ally then a target to attack, click **End turn** to pass.
- **Keyboard**:
  - `1`–`5`: Play or select card in hand
  - `Enter`: End turn (or start/rematch on overlay screens)
  - `Escape`: Cancel current selection or close rules drawer
  - `M`: Toggle WebAudio sound effects

## Project structure

- `game/index.html` — Playable static entry page (zero external dependencies)
- `game/styles.css` — Table, linen cards, arena layout, and tactile transitions
- `game/src/cards.js` — 18-card deck catalog, suit metadata, and procedural SVG emblems
- `game/src/engine.js` — Pure game state, combat, Kindle resonance, and AI decision logic
- `game/src/audio.js` — WebAudio oscillator sound synthesizer
- `game/src/main.js` — DOM rendering, input handling, and turn animations
- `main.ts` — Copies `game/` and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via `vendor/makefun-game.ts`

## Packaging

Run with Node 22+:

```bash
MAKEFUN_OUTPUT_DIR=/tmp/ember-duel-out node main.ts
```

`screenshots/` is populated with real browser captures before packaging.
