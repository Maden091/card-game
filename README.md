[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Maden091/card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Maden091/card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# Ember Duel

A single-screen offline elemental card duel set on a candlelit tavern table against **Vesper, Keeper of the Hearth**. Chain matching suits across the felt, ride rotating **Hearth Shifts**, and reduce Vesper's 20 HP to zero before she extinguishes your lantern.

Built with zero external dependencies using vanilla HTML, CSS, ES modules, procedural SVG artwork, and WebAudio synthesis.

## Core Loop

1. **Seed the felt:** Spend Embers (3 on Turn 1, growing by +1 per turn up to 6) to summon creatures or cast spells.
2. **Build a Kindle Chain:** Play any card sharing a suit with an ally already on your side—or a golden **Hearth Wild** card—to climb the chain:
   - **×1:** Refund **+1 Ember**.
   - **×2:** Refund **+1 Ember** and bolster a matching ally **+1/+1**.
   - **×3:** Refund **+1 Ember**, bolster **+1/+1**, and blast **2 direct Burn** to your opponent.
3. **Adapt to Hearth Shifts & Hearth Fury:** Every two rounds from Turn 3 onward, a symmetric tavern event shifts tempo for both duelists (**Ember Surge**, **Cinder Gust**, or **Hearth Glow**). The first time either duelist drops to **≤ 9 HP**, **Hearth Fury** triggers an immediate draw and **+2 bonus Embers** on their next turn.

## Deck Roster (26 Cards)

| Suit | Cards |
| --- | --- |
| **Flame (6)** | *Pyre Moth* (1, 1/2 Swift, ping 1), *Cinder Fox* (1, 2/2 Swift), *Hearth Spark* (1, deal 2), *Amber Hound* (2, 3/2), *Coal Lance* (2, deal 3), *Ember Drake* (3, 4/3 Swift) |
| **Leaf (6)** | *Bramble Snap* (1, +1/+1 & ping 1), *Moss Beetle* (1, 1/3 Ward), *Spore Fawn* (1, 2/2 heal 2), *Thorn Warden* (2, 2/4 Ward), *Briar Bloom* (2, +2/+2), *Grove Stag* (3, 4/4) |
| **Wave (6)** | *Reef Hermit* (1, 1/3 Ward), *Mist Heron* (2, 2/2 Swift draw 1), *Tide Skimmer* (2, 2/3 draw 1), *River Mend* (2, heal 4 & draw 1), *Kelp Weaver* (3, 3/4 heal 2), *Undertow* (3, deal 2 to all enemy units) |
| **Stone (6)** | *Flint Imp* (1, 2/1 ally +0/+2), *Pebble Golem* (2, 2/4), *Quarry Slam* (2, deal 2 & ally +0/+2), *Crag Sentinel* (3, 3/5 Ward), *Kiln Titan* (4, 5/5 Ward), *Monolith Ram* (5, 6/5 Swift) |
| **Hearth Wild (2)** | *Hearth Lantern* (1, draw 1; matches any suit), *Cinder Owl* (2, 2/2 Swift; matches any suit) |

## Controls & Packaging

- **Mouse / Keyboard:** Click cards or press `1`–`5` to play, click a ready creature then a target to attack (clear **Ward** blockers first), `Enter` to end turn or rematch, `Esc` to cancel, `M` to toggle audio.
- **Package offline bundle from any working directory (Node 22+):**

```bash
MAKEFUN_OUTPUT_DIR=/tmp/ember-duel-out node /path/to/main.ts
```
