[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Maden091/card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Maden091/card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# Ember Duel

Outwit **Vesper, Keeper of the Hearth**, by chaining matching elemental suits across a candlelit tavern table, riding **Hearth Shifts**, and dropping her 20 HP to zero. Built 100% offline with vanilla HTML, CSS, ES modules, animated SVG illustrations, and WebAudio synthesis.

## How to Play (3 Lines)

1. **Play a card:** Spend growing Embers (3 up to 6) to summon creatures or cast spells onto the felt.
2. **Match suit to Kindle:** Play a card sharing a suit with any ally on your board (or a golden **Hearth Wild** card) to climb the Kindle Chain.
3. **Chain ×3 & ride Shifts:** Strike enemy units or Vesper's portrait with ready allies—clear **Ward** blockers first, use **Swift** units right away, adapt to **Hearth Shifts** every 2 turns from Turn 3, and watch for **Hearth Fury** at ≤ 9 HP.

## Kindle Chain, Hearth Shifts & Comeback Rules

- **Kindle ×1:** Refund **+1 Ember**.
- **Kindle Chain ×2:** Refund **+1 Ember** and bolster a matching-suit ally **+1/+1**.
- **Kindle Chain ×3:** Refund **+1 Ember**, bolster **+1/+1**, and blast **2 direct Hearth Burn** to your rival.
- **Hearth Shifts (Turns 3, 5, 7…):** Symmetric tavern round twists keep momentum fresh—**Ember Surge** (+1 Ember each turn), **Cinder Gust** (first creature played gains Swift, or +1 ATK if already Swift), and **Hearth Glow** (+2 HP and +1 ATK on first Kindle).
- **Hearth Fury (Comeback):** The first time either duelist drops to **≤ 9 HP**, they immediately draw 1 card and gain **+2 bonus Embers** on their next turn.

## Card Catalog (26 Cards)

- **Flame (6):** *Pyre Moth* (1, 1/2 Swift, ping 1), *Cinder Fox* (1, 2/2 Swift), *Hearth Spark* (1, deal 2), *Amber Hound* (2, 3/2), *Coal Lance* (2, deal 3), *Ember Drake* (3, 4/3 Swift).
- **Leaf (6):** *Bramble Snap* (1, +1/+1 & ping 1), *Moss Beetle* (1, 1/3 Ward), *Spore Fawn* (1, 2/2 heal 2), *Thorn Warden* (2, 2/4 Ward), *Briar Bloom* (2, +2/+2), *Grove Stag* (3, 4/4).
- **Wave (6):** *Reef Hermit* (1, 1/3 Ward), *Mist Heron* (2, 2/2 Swift draw 1), *Tide Skimmer* (2, 2/3 draw 1), *River Mend* (2, heal 4 & draw 1), *Kelp Weaver* (3, 3/4 heal 2), *Undertow* (3, deal 2 to all enemy units).
- **Stone (6):** *Flint Imp* (1, 2/1 ally +0/+2), *Pebble Golem* (2, 2/4), *Quarry Slam* (2, deal 2 & ally +0/+2), *Crag Sentinel* (3, 3/5 Ward), *Kiln Titan* (4, 5/5 Ward), *Monolith Ram* (5, 6/5 Swift).
- **Hearth Wild (2):** *Hearth Lantern* (1, draw 1; matches any suit), *Cinder Owl* (2, 2/2 Swift; matches any suit).

## Controls & Packaging

- **Mouse / Keyboard:** Click cards or press `1`–`5` to play, click ready units then a target to attack, `Enter` to end turn / rematch, `Esc` to cancel, `M` to mute.
- **Package from any cwd (Node 22+):**

```bash
MAKEFUN_OUTPUT_DIR=/tmp/cardv4-out node /path/to/main.ts
```
