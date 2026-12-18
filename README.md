[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Maden091/card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Maden091/card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# Ember Duel

A handcrafted tabletop card battler played against the hearth-keeper AI **Vesper**, built with vanilla HTML, CSS, ES modules, inline multi-layered SVG art, and WebAudio synthesis with zero external dependencies or network requests.

## Core Mechanics

- **20-Life Duel**: Both duelists start at **20 Life**. Reduce Vesper to 0 Life to claim the hearth.
- **Growing Embers**: Start Turn 1 with **3 Embers** and gain +1 max Ember each turn up to **6 Embers**.
- **20-Card Elemental Deck (5 per Suit)**: Four distinct suits — **Flame**, **Leaf**, **Wave**, and **Stone** — each with custom multi-layered SVG miniature scenes, suit-tinted frames, rarity gemstones, and high-contrast Attack/Health medallions.
- **Kindle Chain (`×1 → ×2 → ×3`)**: Playing a card whose suit matches an ally already on your board ignites a **Kindle Chain** for that turn:
  - **×1 (Kindle)**: Refund **+1 Ember**.
  - **×2 (Blaze Chain)**: Refund **+1 Ember** and bolster a matching-suit ally **+1/+1**.
  - **×3 (Inferno Chain)**: Refund **+1 Ember**, bolster **+1/+1**, and deal **2 Hearth Burn** directly to your rival.
- **Combat Traits**: **Swift** creatures attack on the turn they land; **Ward** guardians must be struck before targeting a duelist directly.

## Controls

- **Mouse**: Click a glowing hand card to summon or cast; click a ready ally on the felt then click an enemy creature or Vesper's portrait medallion to attack; click **End turn** to pass.
- **Keyboard**:
  - `1`–`5`: Play or target a card from hand
  - `Enter`: End turn (or start / rematch on overlays)
  - `Escape`: Cancel targeting or close rules modal
  - `M`: Toggle synthesized WebAudio sound effects

## Project Structure

- `game/index.html` — Playable static entry page with zero external requests
- `game/styles.css` — Woven emerald felt table, brass rails, hearth spotlight, Kindle Chain gauge, framed cards, and combat juice animations
- `game/src/cards.js` — 20-card balanced catalog (5 per suit), rarity gems, suit glyphs, and layered scenic SVG art
- `game/src/engine.js` — Pure game state, Kindle Chain rules, fatigue protection, combat resolution, and tactical AI
- `game/src/audio.js` — Pure WebAudio synthesizer with ascending Kindle Chain chimes and impact SFX
- `game/src/main.js` — Interactive tabletop renderer, VFX particle bursts, event banners, and step-by-step rival turns
- `main.ts` — Validates assets, copies `game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (default `/output`), and generates `dossier.json` via `vendor/makefun-game.ts`

## Packaging & Local Verification

Run with Node 22+ from any working directory:

```bash
MAKEFUN_OUTPUT_DIR=/tmp/ember-duel-out node /path/to/main.ts
```

Serve `game/` over any static HTTP server (ES modules require HTTP rather than `file://`). Real 1280×800 headless browser captures live in `screenshots/`.
