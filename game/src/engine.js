/**
 * Ember Duel v2 — Pure game state, combat rules, Kindle Chain engine, and tactical AI.
 * Runs identically in browser ES modules and headless Node balance simulations.
 */

import { CARD_CATALOG, SUITS } from './cards.js';

export const STARTING_LIFE = 20;
export const STARTING_EMBERS = 3;
export const MAX_EMBERS = 6;
export const MAX_BOARD_SIZE = 4;
export const MAX_HAND_SIZE = 7;
export const STARTING_HAND_SIZE = 5;
export const MAX_KINDLE_CHAIN = 3;

/** Deterministic-capable PRNG (Mulberry32) so tests can seed matches. */
export function createRng(seed = Date.now()) {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, rng) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createCardInstance(template, uid) {
  return {
    uid,
    id: template.id,
    name: template.name,
    suit: template.suit,
    rarity: template.rarity,
    type: template.type,
    cost: template.cost,
    atk: template.atk ?? 0,
    hp: template.hp ?? 0,
    maxHp: template.hp ?? 0,
    traits: template.traits ? template.traits.slice() : [],
    effect: template.effect ? { ...template.effect } : null,
    onPlay: template.onPlay ? { ...template.onPlay } : null,
    text: template.text,
    art: template.art,
    canAttack: false,
    justPlayed: false,
  };
}

function buildDeck(side, rng, nextUid) {
  const templates = shuffle(CARD_CATALOG, rng);
  const deck = templates.map((tpl) => createCardInstance(tpl, nextUid()));
  // Guarantee both duelists open with at least two affordable creatures (cost <= 2)
  // so early turns reliably establish lively multi-creature boards.
  const cheapCreatures = [];
  const rest = [];
  for (const card of deck) {
    if (card.type === 'creature' && card.cost <= 2 && cheapCreatures.length < 2) {
      cheapCreatures.push(card);
    } else {
      rest.push(card);
    }
  }
  return [...cheapCreatures, ...rest];
}

export function createGame({ seed = Date.now() } = {}) {
  const rng = createRng(seed);
  let uidSeq = 1;
  const nextUid = () => `c${uidSeq++}`;

  const playerDeck = buildDeck('player', rng, nextUid);
  const aiDeck = buildDeck('ai', rng, nextUid);

  const state = {
    seed,
    rng,
    turn: 1,
    activeSide: 'player',
    winner: null,
    lastLog: 'Click a glowing card in your hand (or press 1–5) to begin the duel.',
    coachStep: 0, // 0: play first card, 1: attack or chain/end turn, 2: complete
    stats: {
      cardsPlayed: 0,
      damageDealt: 0,
      creaturesDefeated: 0,
      kindleTriggers: 0,
      maxKindleChain: 0,
    },
    sides: {
      player: {
        name: 'You',
        life: STARTING_LIFE,
        maxLife: STARTING_LIFE,
        embers: STARTING_EMBERS,
        maxEmbers: STARTING_EMBERS,
        kindleChain: 0,
        fatigue: 0,
        deck: playerDeck,
        hand: [],
        board: [],
      },
      ai: {
        name: 'Vesper',
        life: STARTING_LIFE,
        maxLife: STARTING_LIFE,
        embers: STARTING_EMBERS,
        maxEmbers: STARTING_EMBERS,
        kindleChain: 0,
        fatigue: 0,
        deck: aiDeck,
        hand: [],
        board: [],
      },
    },
  };

  for (let i = 0; i < STARTING_HAND_SIZE; i++) {
    drawCard(state, 'player');
  }
  // Going second equalizer: Vesper starts with 5 cards and draws her 6th on Turn 1
  // so going second has card advantage to balance first-player tempo.
  for (let i = 0; i < STARTING_HAND_SIZE; i++) {
    drawCard(state, 'ai');
  }

  return state;
}

export function opponentOf(side) {
  return side === 'player' ? 'ai' : 'player';
}

export function drawCard(state, side, events = null) {
  const s = state.sides[side];
  if (s.deck.length === 0) {
    // Escalating hearth fatigue if deck runs dry so matches never stall indefinitely
    if (events) {
      s.fatigue += 1;
      applyDamageToFace(state, side, s.fatigue, events);
      events.push({ type: 'fatigue', side, amount: s.fatigue });
    }
    return null;
  }
  if (s.hand.length >= MAX_HAND_SIZE) return null;
  const card = s.deck.shift();
  s.hand.push(card);
  return card;
}

export function hasWardOnBoard(state, side) {
  return state.sides[side].board.some((c) => c.traits.includes('ward'));
}

/**
 * Returns the next Kindle Chain tier (1..MAX_KINDLE_CHAIN) if playing `card` triggers Kindle, else 0.
 * Matching any ally's suit already on your board ignites Kindle and climbs the chain (x1 -> x2 -> x3).
 */
export function getKindleChainPreview(state, side, card) {
  const s = state.sides[side];
  if (s.kindleChain >= MAX_KINDLE_CHAIN) return 0;
  const matchesBoard = s.board.some((ally) => ally.suit === card.suit);
  return matchesBoard ? s.kindleChain + 1 : 0;
}

export function willTriggerKindle(state, side, card) {
  return getKindleChainPreview(state, side, card) > 0;
}

export function getBoardSuits(state, side) {
  return [...new Set(state.sides[side].board.map((u) => u.suit))];
}

/**
 * Returns whether `card` in `side`'s hand can legally be played right now.
 */
export function canPlayCard(state, side, card) {
  if (state.winner || state.activeSide !== side) return false;
  const s = state.sides[side];
  if (card.cost > s.embers) return false;
  if (card.type === 'creature') {
    return s.board.length < MAX_BOARD_SIZE;
  }
  if (card.type === 'spell' && card.effect) {
    if (card.effect.kind === 'buff-ally') {
      return s.board.length > 0;
    }
    if (card.effect.kind === 'damage-all-creatures') {
      return state.sides[opponentOf(side)].board.length > 0;
    }
  }
  return true;
}

/**
 * Returns valid target descriptors for a spell that needs a target, or null if auto-resolved.
 * Target descriptor: { kind: 'face', side } | { kind: 'creature', side, uid }
 */
export function getSpellTargets(state, side, card) {
  if (card.type !== 'spell' || !card.effect) return null;
  const opp = opponentOf(side);
  if (card.effect.kind === 'damage-any') {
    const targets = [{ kind: 'face', side: opp }];
    for (const c of state.sides[opp].board) {
      targets.push({ kind: 'creature', side: opp, uid: c.uid });
    }
    return targets;
  }
  if (card.effect.kind === 'buff-ally') {
    return state.sides[side].board.map((c) => ({ kind: 'creature', side, uid: c.uid }));
  }
  return null;
}

export function getAttackTargets(state, attackerSide) {
  const opp = opponentOf(attackerSide);
  const oppBoard = state.sides[opp].board;
  const wardCreatures = oppBoard.filter((c) => c.traits.includes('ward'));
  if (wardCreatures.length > 0) {
    return wardCreatures.map((c) => ({ kind: 'creature', side: opp, uid: c.uid }));
  }
  const targets = [{ kind: 'face', side: opp }];
  for (const c of oppBoard) {
    targets.push({ kind: 'creature', side: opp, uid: c.uid });
  }
  return targets;
}

export function canCreatureAttack(state, side, creature) {
  if (state.winner || state.activeSide !== side) return false;
  return creature.canAttack && creature.atk > 0;
}

function checkWinner(state, events) {
  if (state.winner) return;
  if (state.sides.ai.life <= 0) {
    state.sides.ai.life = 0;
    state.winner = 'player';
    events.push({ type: 'game-over', winner: 'player' });
  } else if (state.sides.player.life <= 0) {
    state.sides.player.life = 0;
    state.winner = 'ai';
    events.push({ type: 'game-over', winner: 'ai' });
  }
}

function cleanupDeadCreatures(state, events) {
  for (const side of ['player', 'ai']) {
    const board = state.sides[side].board;
    for (let i = board.length - 1; i >= 0; i--) {
      if (board[i].hp <= 0) {
        const [dead] = board.splice(i, 1);
        if (side === 'ai') state.stats.creaturesDefeated += 1;
        events.push({ type: 'creature-died', side, uid: dead.uid, name: dead.name });
      }
    }
  }
}

function applyDamageToFace(state, targetSide, amount, events) {
  const target = state.sides[targetSide];
  target.life = Math.max(0, target.life - amount);
  if (targetSide === 'ai') state.stats.damageDealt += amount;
  events.push({ type: 'damage-face', side: targetSide, amount });
  checkWinner(state, events);
}

function applyHealToFace(state, side, amount, events) {
  const s = state.sides[side];
  const before = s.life;
  s.life = Math.min(s.maxLife, s.life + amount);
  const actual = s.life - before;
  if (actual > 0) {
    events.push({ type: 'heal-face', side, amount: actual });
  }
}

/**
 * Play a card from `side`'s hand. Returns `{ ok, events, error }`.
 */
export function playCard(state, side, cardUid, target = null) {
  const s = state.sides[side];
  const idx = s.hand.findIndex((c) => c.uid === cardUid);
  if (idx === -1) return { ok: false, events: [], error: 'Card not in hand' };

  const card = s.hand[idx];
  if (!canPlayCard(state, side, card)) {
    return { ok: false, events: [], error: 'Card cannot be played right now' };
  }

  const requiredTargets = getSpellTargets(state, side, card);
  if (requiredTargets && !target) {
    return { ok: false, events: [], error: 'Spell requires a target' };
  }

  const events = [];
  const nextChain = getKindleChainPreview(state, side, card);

  s.hand.splice(idx, 1);
  s.embers -= card.cost;
  if (side === 'player') state.stats.cardsPlayed += 1;

  // Resolve Kindle Chain rewards:
  // x1: +1 Ember
  // x2: +1 Ember and bolster a matching-suit ally +1/+1
  // x3: +1 Ember, bolster a matching-suit ally +1/+1, and deal 2 burn to rival
  let kindleBonusText = '';
  if (nextChain > 0) {
    s.kindleChain = nextChain;
    s.embers = Math.min(s.maxEmbers + 2, s.embers + 1);
    if (side === 'player') {
      state.stats.kindleTriggers += 1;
      state.stats.maxKindleChain = Math.max(state.stats.maxKindleChain, nextChain);
    }

    let bolsteredUid = null;
    if (nextChain >= 2) {
      const matchingAllies = s.board.filter((u) => u.suit === card.suit);
      const bolsterTarget = matchingAllies[matchingAllies.length - 1] || s.board[0];
      if (bolsterTarget) {
        bolsterTarget.atk += 1;
        bolsterTarget.hp += 1;
        bolsterTarget.maxHp += 1;
        bolsteredUid = bolsterTarget.uid;
        events.push({ type: 'buff-creature', side, uid: bolsterTarget.uid, atk: 1, hp: 1, source: 'kindle' });
      }
    }

    let burnDamage = 0;
    if (nextChain >= 3) {
      burnDamage = 2;
      applyDamageToFace(state, opponentOf(side), burnDamage, events);
    }

    events.push({
      type: 'kindle',
      side,
      suit: card.suit,
      cardName: card.name,
      chain: nextChain,
      bolsteredUid,
      burnDamage,
    });

    if (nextChain === 1) kindleBonusText = `Kindle ×1 (${SUITS[card.suit].label}): +1 Ember`;
    else if (nextChain === 2) kindleBonusText = `Kindle Chain ×2: +1 Ember & +1/+1`;
    else kindleBonusText = `Kindle Chain ×3: +1 Ember, +1/+1 & 2 Burn`;
  }

  const actorLabel = side === 'player' ? 'You played' : 'Vesper played';

  if (card.type === 'creature') {
    card.justPlayed = true;
    card.canAttack = card.traits.includes('swift');
    s.board.push(card);
    events.push({ type: 'play-creature', side, card });

    if (card.onPlay) {
      if (card.onPlay.kind === 'draw') {
        const drawn = drawCard(state, side);
        if (drawn) events.push({ type: 'draw', side, card: drawn });
      } else if (card.onPlay.kind === 'heal-self') {
        applyHealToFace(state, side, card.onPlay.amount, events);
      }
    }

    const suffix = kindleBonusText ? ` · ${kindleBonusText}` : '';
    state.lastLog = `${actorLabel} ${card.name} (${card.atk}/${card.hp})${suffix}.`;
  } else {
    events.push({ type: 'play-spell', side, card, target });
    const eff = card.effect;
    if (eff.kind === 'damage-any') {
      if (target.kind === 'face') {
        applyDamageToFace(state, target.side, eff.amount, events);
        const who = target.side === 'ai' ? 'Vesper' : 'you';
        state.lastLog = `${actorLabel} ${card.name} for ${eff.amount} damage to ${who}.`;
      } else {
        const oppBoard = state.sides[target.side].board;
        const unit = oppBoard.find((c) => c.uid === target.uid);
        if (unit) {
          unit.hp -= eff.amount;
          if (target.side === 'ai') state.stats.damageDealt += eff.amount;
          events.push({ type: 'damage-creature', side: target.side, uid: unit.uid, amount: eff.amount });
          state.lastLog = `${actorLabel} ${card.name}, dealing ${eff.amount} to ${unit.name}.`;
          cleanupDeadCreatures(state, events);
        }
      }
      if (eff.armorAlly && s.board.length > 0) {
        const injured = s.board.slice().sort((a, b) => a.hp - b.hp)[0];
        injured.hp += eff.armorAlly;
        injured.maxHp += eff.armorAlly;
        events.push({ type: 'buff-creature', side, uid: injured.uid, atk: 0, hp: eff.armorAlly });
      }
    } else if (eff.kind === 'heal-self') {
      applyHealToFace(state, side, eff.amount, events);
      if (eff.draw) {
        const drawn = drawCard(state, side);
        if (drawn) events.push({ type: 'draw', side, card: drawn });
      }
      state.lastLog = `${actorLabel} ${card.name}, restoring ${eff.amount} life.`;
    } else if (eff.kind === 'buff-ally') {
      const unit = s.board.find((c) => c.uid === target.uid);
      if (unit) {
        unit.atk += eff.atk;
        unit.hp += eff.hp;
        unit.maxHp += eff.hp;
        events.push({ type: 'buff-creature', side, uid: unit.uid, atk: eff.atk, hp: eff.hp });
        state.lastLog = `${actorLabel} ${card.name} on ${unit.name} (+${eff.atk}/+${eff.hp}).`;
      }
    } else if (eff.kind === 'damage-all-creatures') {
      const opp = opponentOf(side);
      const targets = state.sides[opp].board;
      for (const unit of targets) {
        unit.hp -= eff.amount;
        if (opp === 'ai') state.stats.damageDealt += eff.amount;
        events.push({ type: 'damage-creature', side: opp, uid: unit.uid, amount: eff.amount });
      }
      state.lastLog = `${actorLabel} ${card.name}, sweeping enemy creatures for ${eff.amount}.`;
      cleanupDeadCreatures(state, events);
    }
    if (kindleBonusText) {
      state.lastLog += ` ${kindleBonusText}.`;
    }
  }

  if (side === 'player' && state.coachStep === 0) {
    state.coachStep = 1;
  }

  return { ok: true, events };
}

/**
 * Attack with a creature on `side`'s board into a target descriptor.
 */
export function attackTarget(state, side, attackerUid, target) {
  if (state.winner || state.activeSide !== side) {
    return { ok: false, events: [], error: 'Not active side' };
  }
  const s = state.sides[side];
  const attacker = s.board.find((c) => c.uid === attackerUid);
  if (!attacker || !canCreatureAttack(state, side, attacker)) {
    return { ok: false, events: [], error: 'Creature cannot attack' };
  }

  const legalTargets = getAttackTargets(state, side);
  const valid = legalTargets.some(
    (t) => t.kind === target.kind && t.side === target.side && (t.kind === 'face' || t.uid === target.uid)
  );
  if (!valid) {
    return { ok: false, events: [], error: 'Target blocked by Ward or invalid' };
  }

  const events = [];
  attacker.canAttack = false;
  events.push({ type: 'attack', side, attackerUid, target });

  if (target.kind === 'face') {
    applyDamageToFace(state, target.side, attacker.atk, events);
    const who = target.side === 'ai' ? 'Vesper' : 'you';
    state.lastLog = `${attacker.name} struck ${who} for ${attacker.atk} damage.`;
  } else {
    const defender = state.sides[target.side].board.find((c) => c.uid === target.uid);
    if (defender) {
      defender.hp -= attacker.atk;
      attacker.hp -= defender.atk;
      if (target.side === 'ai') state.stats.damageDealt += attacker.atk;
      events.push({ type: 'damage-creature', side: target.side, uid: defender.uid, amount: attacker.atk });
      if (defender.atk > 0) {
        events.push({ type: 'damage-creature', side, uid: attacker.uid, amount: defender.atk });
      }
      state.lastLog = `${attacker.name} clashed with ${defender.name} (${attacker.atk} vs ${defender.atk}).`;
      cleanupDeadCreatures(state, events);
    }
  }

  if (side === 'player') state.coachStep = 2;
  return { ok: true, events };
}

/**
 * Begin the next side's turn: refill embers (+1 up to MAX_EMBERS), reset Kindle Chain, draw 1, wake creatures.
 */
export function startTurn(state, nextSide) {
  if (state.winner) return [];
  const events = [];
  state.activeSide = nextSide;
  if (nextSide === 'player') {
    state.turn += 1;
  }

  const s = state.sides[nextSide];
  if (state.turn > 1) {
    s.maxEmbers = Math.min(MAX_EMBERS, s.maxEmbers + 1);
  }
  s.embers = s.maxEmbers;
  state.sides.player.kindleChain = 0;
  state.sides.ai.kindleChain = 0;

  for (const unit of s.board) {
    unit.canAttack = true;
    unit.justPlayed = false;
  }

  const drawn = drawCard(state, nextSide, events);
  if (drawn) {
    events.push({ type: 'draw', side: nextSide, card: drawn });
  }

  events.push({ type: 'turn-start', side: nextSide, turn: state.turn, embers: s.embers });

  if (nextSide === 'player') {
    state.lastLog = `Turn ${state.turn} — ${s.embers} Embers ready.`;
    if (state.coachStep < 2) state.coachStep = 2;
  } else {
    state.lastLog = `Vesper's turn (${s.embers} Embers).`;
  }

  return events;
}

/**
 * Choose ONE tactical action for `side` (used both by Vesper AI and symmetric simulations).
 * `skill`: 0.0 (casual) to 1.0 (sharp). Default for Vesper is 0.86 so matches feel sharp, dramatic, and fair.
 */
export function chooseTacticalAction(state, side = 'ai', skill = 0.86) {
  if (state.winner || state.activeSide !== side) return { kind: 'end' };

  const opp = opponentOf(side);
  const me = state.sides[side];
  const foe = state.sides[opp];

  const readyAttackers = me.board.filter((c) => canCreatureAttack(state, side, c));
  const foeWards = foe.board.filter((c) => c.traits.includes('ward'));

  // 1. Check for immediate lethal on board
  if (readyAttackers.length > 0 && foeWards.length === 0) {
    const totalPower = readyAttackers.reduce((sum, c) => sum + c.atk, 0);
    if (totalPower >= foe.life) {
      return {
        kind: 'attack',
        attackerUid: readyAttackers[0].uid,
        target: { kind: 'face', side: opp },
      };
    }
  }

  // 2. Check for spell lethal to face
  const playable = me.hand.filter((c) => canPlayCard(state, side, c));
  const lethalSpell = playable.find(
    (c) => c.type === 'spell' && c.effect?.kind === 'damage-any' && c.effect.amount >= foe.life
  );
  if (lethalSpell) {
    return { kind: 'play', cardUid: lethalSpell.uid, target: { kind: 'face', side: opp } };
  }

  // 3. Play cards (favoring Kindle Chains, strong board tempo, and high-value spells)
  if (playable.length > 0) {
    const noiseAmp = Math.max(0.25, (1 - skill) * 4.5);
    const scored = playable.map((card) => {
      let score = card.cost * 1.9;
      const chainTier = getKindleChainPreview(state, side, card);
      if (chainTier > 0) {
        score += 2.6 + chainTier * 1.25;
      }
      if (card.type === 'creature') {
        score += card.atk * 1.25 + card.hp * 0.75;
        if (card.traits.includes('swift')) score += 1.4;
        if (card.traits.includes('ward') && me.life <= 12) score += 2.1;
        if (card.onPlay?.kind === 'draw') score += 1.8;
        if (card.onPlay?.kind === 'heal-self' && me.life <= 15) score += 1.5;
        // Prefer deploying a creature first if another card in hand shares its suit for a same-turn Kindle!
        if (chainTier === 0 && me.hand.some((other) => other.uid !== card.uid && other.suit === card.suit && other.cost <= me.embers - card.cost + 1)) {
          score += 2.4;
        }
      } else if (card.effect.kind === 'heal-self') {
        score += me.life <= 13 ? 5.6 : 1.8;
      } else if (card.effect.kind === 'damage-all-creatures') {
        const kills = foe.board.filter((u) => u.hp <= card.effect.amount).length;
        score += foe.board.length * 2.4 + kills * 2.8;
      } else if (card.effect.kind === 'damage-any') {
        const killable = foe.board.filter((u) => u.hp <= card.effect.amount);
        score += killable.length > 0 ? 5.2 : 3.2;
        if (card.effect.armorAlly && me.board.length > 0) score += 1.2;
      } else if (card.effect.kind === 'buff-ally') {
        score += me.board.length > 0 ? 4.6 : -10;
      }

      score += state.rng() * noiseAmp;
      return { card, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const pick = scored[0].card;

    const skipUnneededHeal =
      pick.effect?.kind === 'heal-self' && me.life >= 18 && me.hand.length >= 6 && scored.length === 1;

    if (!skipUnneededHeal) {
      let target = null;
      if (pick.type === 'spell' && pick.effect) {
        if (pick.effect.kind === 'damage-any') {
          const killable = foe.board
            .filter((c) => c.hp <= pick.effect.amount)
            .sort((a, b) => b.atk * 2 + b.hp - (a.atk * 2 + a.hp));
          if (killable.length > 0 && state.rng() < 0.85) {
            target = { kind: 'creature', side: opp, uid: killable[0].uid };
          } else {
            target = { kind: 'face', side: opp };
          }
        } else if (pick.effect.kind === 'buff-ally') {
          // Prefer buffing a ready attacker or Ward defender
          const sortedAllies = me.board.slice().sort((a, b) => {
            const scoreA = (a.canAttack ? 4 : 0) + (a.traits.includes('ward') ? 2 : 0) + a.hp;
            const scoreB = (b.canAttack ? 4 : 0) + (b.traits.includes('ward') ? 2 : 0) + b.hp;
            return scoreB - scoreA;
          });
          target = { kind: 'creature', side, uid: sortedAllies[0].uid };
        }
      }
      return { kind: 'play', cardUid: pick.uid, target };
    }
  }

  // 4. Attack with ready creatures
  if (readyAttackers.length > 0) {
    const attacker = readyAttackers[0];
    const legal = getAttackTargets(state, side);
    const creatureTargets = legal.filter((t) => t.kind === 'creature');

    if (foeWards.length > 0) {
      // Pick the Ward creature we can kill cleanly, or highest-attack Ward
      const bestWard = creatureTargets
        .map((t) => ({ t, u: foe.board.find((c) => c.uid === t.uid) }))
        .sort((a, b) => {
          const killA = attacker.atk >= a.u.hp ? 10 : 0;
          const killB = attacker.atk >= b.u.hp ? 10 : 0;
          return killB + b.u.atk - (killA + a.u.atk);
        })[0];
      return { kind: 'attack', attackerUid: attacker.uid, target: bestWard.t };
    }

    // Favorable trade: kills defender and attacker survives
    const favorable = creatureTargets
      .map((t) => ({ t, u: foe.board.find((c) => c.uid === t.uid) }))
      .filter(({ u }) => u && attacker.atk >= u.hp && u.atk < attacker.hp)
      .sort((a, b) => b.u.atk - a.u.atk)[0];

    if (favorable && state.rng() < skill) {
      return { kind: 'attack', attackerUid: attacker.uid, target: favorable.t };
    }

    // Trade into a major threat if opponent threatens lethal or high attack
    const threat = creatureTargets
      .map((t) => ({ t, u: foe.board.find((c) => c.uid === t.uid) }))
      .filter(({ u }) => u && u.atk >= 4 && attacker.atk >= u.hp && (me.life <= 12 || u.atk > attacker.atk))
      .sort((a, b) => b.u.atk - a.u.atk)[0];

    if (threat && state.rng() < skill) {
      return { kind: 'attack', attackerUid: attacker.uid, target: threat.t };
    }

    return {
      kind: 'attack',
      attackerUid: attacker.uid,
      target: { kind: 'face', side: opp },
    };
  }

  return { kind: 'end' };
}

export function chooseNextAiAction(state) {
  return chooseTacticalAction(state, 'ai', 0.86);
}
