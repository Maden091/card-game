/**
 * Ember Duel — Pure game state, combat rules, Kindle resonance, and AI engine.
 * Designed to run cleanly in browser ES modules and headless Node verification.
 */

import { CARD_CATALOG, SUITS } from './cards.js';

export const STARTING_LIFE = 20;
export const STARTING_EMBERS = 3;
export const MAX_EMBERS = 6;
export const MAX_BOARD_SIZE = 4;
export const MAX_HAND_SIZE = 7;
export const STARTING_HAND_SIZE = 5;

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
  // Guarantee player's opening hand has at least two affordable creatures (cost <= 2)
  // so Turn 1 always presents an immediate board play.
  if (side === 'player') {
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
  return deck;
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
    lastLog: 'Click a glowing card in your hand to begin the duel.',
    coachStep: 0, // 0: play card, 1: attack or end turn, 2: complete
    stats: {
      cardsPlayed: 0,
      damageDealt: 0,
      creaturesDefeated: 0,
      kindleTriggers: 0,
    },
    sides: {
      player: {
        name: 'You',
        life: STARTING_LIFE,
        maxLife: STARTING_LIFE,
        embers: STARTING_EMBERS,
        maxEmbers: STARTING_EMBERS,
        kindleUsed: false,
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
        kindleUsed: false,
        deck: aiDeck,
        hand: [],
        board: [],
      },
    },
  };

  for (let i = 0; i < STARTING_HAND_SIZE; i++) {
    drawCard(state, 'player');
  }
  // Vesper starts with 4 cards and draws her 5th at the start of her Turn 1.
  for (let i = 0; i < STARTING_HAND_SIZE - 1; i++) {
    drawCard(state, 'ai');
  }

  return state;
}

export function opponentOf(side) {
  return side === 'player' ? 'ai' : 'player';
}

export function drawCard(state, side) {
  const s = state.sides[side];
  if (s.deck.length === 0) return null;
  if (s.hand.length >= MAX_HAND_SIZE) return null;
  const card = s.deck.shift();
  s.hand.push(card);
  return card;
}

export function hasWardOnBoard(state, side) {
  return state.sides[side].board.some((c) => c.traits.includes('ward'));
}

export function willTriggerKindle(state, side, card) {
  const s = state.sides[side];
  if (s.kindleUsed) return false;
  return s.board.some((ally) => ally.suit === card.suit);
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
  const kindle = willTriggerKindle(state, side, card);

  s.hand.splice(idx, 1);
  s.embers -= card.cost;
  if (side === 'player') state.stats.cardsPlayed += 1;

  if (kindle) {
    s.kindleUsed = true;
    s.embers = Math.min(s.maxEmbers + 1, s.embers + 1);
    if (side === 'player') state.stats.kindleTriggers += 1;
    events.push({
      type: 'kindle',
      side,
      suit: card.suit,
      cardName: card.name,
    });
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

    const kindleNote = kindle ? ` (Kindle ${SUITS[card.suit].label}: +1 Ember)` : '';
    state.lastLog = `${actorLabel} ${card.name} (${card.atk}/${card.hp})${kindleNote}.`;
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
    if (kindle) {
      state.lastLog += ` Kindle ${SUITS[card.suit].label}: +1 Ember.`;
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
 * Begin the next side's turn: refill embers (growing +1 up to MAX_EMBERS), draw 1, wake creatures.
 */
export function startTurn(state, nextSide) {
  if (state.winner) return [];
  const events = [];
  state.activeSide = nextSide;
  if (nextSide === 'player') {
    state.turn += 1;
  }

  const s = state.sides[nextSide];
  if (state.turn > 1 || nextSide === 'ai') {
    // Turn 1: both player and AI start at 3 embers; from Turn 2 onward, both grow +1 up to 6.
    if (nextSide === 'player') {
      s.maxEmbers = Math.min(MAX_EMBERS, s.maxEmbers + 1);
    } else if (state.turn > 1) {
      s.maxEmbers = Math.min(MAX_EMBERS, s.maxEmbers + 1);
    }
  }
  s.embers = s.maxEmbers;
  s.kindleUsed = false;

  for (const unit of s.board) {
    unit.canAttack = true;
    unit.justPlayed = false;
  }

  const drawn = drawCard(state, nextSide);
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
 * Choose ONE next AI action so the UI can animate Vesper's plays sequentially.
 * Returns `{ kind: 'play', cardUid, target } | { kind: 'attack', attackerUid, target } | { kind: 'end' }`.
 * Deliberately includes occasional human-like suboptimal plays so a first game feels fair and winnable.
 */
export function chooseNextAiAction(state) {
  if (state.winner || state.activeSide !== 'ai') return { kind: 'end' };

  const ai = state.sides.ai;
  const player = state.sides.player;

  // 1. Check for lethal attacks first
  const readyAttackers = ai.board.filter((c) => canCreatureAttack(state, 'ai', c));
  const playerWards = player.board.filter((c) => c.traits.includes('ward'));

  if (readyAttackers.length > 0 && playerWards.length === 0) {
    const totalPower = readyAttackers.reduce((sum, c) => sum + c.atk, 0);
    if (totalPower >= player.life) {
      return {
        kind: 'attack',
        attackerUid: readyAttackers[0].uid,
        target: { kind: 'face', side: 'player' },
      };
    }
  }

  // 2. Try playing a card from hand
  const playable = ai.hand.filter((c) => canPlayCard(state, 'ai', c));
  if (playable.length > 0) {
    // Score each playable card
    const scored = playable.map((card) => {
      let score = card.cost * 1.75;
      if (willTriggerKindle(state, 'ai', card)) score += 1.6;
      if (card.type === 'creature') {
        score += card.atk + card.hp * 0.6;
        if (card.traits.includes('ward') && ai.life <= 10) score += 2;
      } else if (card.effect.kind === 'heal-self') {
        score += ai.life <= 11 ? 5.5 : 1;
      } else if (card.effect.kind === 'damage-all-creatures') {
        score += player.board.length * 2.8;
      } else if (card.effect.kind === 'damage-any') {
        score += 3.8;
      } else if (card.effect.kind === 'buff-ally') {
        score += ai.board.length > 0 ? 3.2 : -10;
      }
      // Noticeable human-like variance so Vesper occasionally plays suboptimally
      score += state.rng() * 5.2;
      return { card, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const pick = scored[0].card;

    // Occasionally Vesper holds spare embers late or skips a heal at high life
    const skipHeal = pick.effect?.kind === 'heal-self' && ai.life >= 16 && scored.length === 1 && state.rng() < 0.8;
    const holdSpare = ai.board.length >= 2 && pick.cost <= 2 && state.rng() < 0.24;

    if (!skipHeal && !holdSpare) {
      let target = null;
      if (pick.type === 'spell' && pick.effect) {
        if (pick.effect.kind === 'damage-any') {
          const killable = player.board
            .filter((c) => c.hp <= pick.effect.amount)
            .sort((a, b) => b.atk - a.atk);
          if (killable.length > 0 && state.rng() > 0.35) {
            target = { kind: 'creature', side: 'player', uid: killable[0].uid };
          } else {
            target = { kind: 'face', side: 'player' };
          }
        } else if (pick.effect.kind === 'buff-ally') {
          const ally = ai.board.slice().sort((a, b) => b.hp - a.hp)[0];
          target = { kind: 'creature', side: 'ai', uid: ally.uid };
        }
      }
      return { kind: 'play', cardUid: pick.uid, target };
    }
  }

  // 3. Attack with ready creatures
  if (readyAttackers.length > 0) {
    const attacker = readyAttackers[0];
    const legal = getAttackTargets(state, 'ai');
    const creatureTargets = legal.filter((t) => t.kind === 'creature');

    if (playerWards.length > 0) {
      // Must hit a Ward creature
      const wardTarget = creatureTargets[0];
      return { kind: 'attack', attackerUid: attacker.uid, target: wardTarget };
    }

    // Look for favorable trades (kills defender and survives), with 40% chance to swing face or suboptimally
    const favorable = creatureTargets.find((t) => {
      const u = player.board.find((c) => c.uid === t.uid);
      return u && attacker.atk >= u.hp && u.atk < attacker.hp;
    });

    if (favorable && state.rng() > 0.42) {
      return { kind: 'attack', attackerUid: attacker.uid, target: favorable };
    }

    // Check high-attack threat on player's board
    const bigThreat = creatureTargets.find((t) => {
      const u = player.board.find((c) => c.uid === t.uid);
      return u && u.atk >= 4 && attacker.atk >= u.hp;
    });
    if (bigThreat && state.rng() > 0.5) {
      return { kind: 'attack', attackerUid: attacker.uid, target: bigThreat };
    }

    return {
      kind: 'attack',
      attackerUid: attacker.uid,
      target: { kind: 'face', side: 'player' },
    };
  }

  return { kind: 'end' };
}
