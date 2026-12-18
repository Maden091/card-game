/**
 * Ember Duel v3 — Pure rules engine, Kindle Chain resolver, Hearth Fury comeback trigger,
 * Vesper taunt system, and chain-aware tactical AI.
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
export const HEARTH_FURY_THRESHOLD = 9;

export const VESPER_TAUNTS = {
  opening: [
    'Pull up a stool. Let us see if your sparks survive the hearth.',
    'Fresh challenger? Good. The kettle was getting bored.',
    'Match your suits or lose your boots. Your move.',
  ],
  playerChain1: [
    'Cute spark. You will need hotter coals than that.',
    'A match on the felt? Finally paying attention.',
  ],
  playerChain2: [
    'Hmph. Double kindle — mind my tablecloth.',
    'Two in a row? Careful, you might singe your sleeves.',
  ],
  playerChain3: [
    'By the kiln! Who taught you to stack a triple chain?!',
    'Ouch — alright, alright, that actually scorched my hood!',
  ],
  aiChain: [
    'Watch closely, apprentice — THAT is a Kindle Chain!',
    'Suit to suit, spark to flame. Take notes.',
    'The hearth always answers its keeper.',
  ],
  playerFury: [
    'Oh, you found the last coal... clever comeback.',
    'Hearth Fury already? Now this duel has teeth!',
  ],
  aiFury: [
    'You pushed too hard — feel the Hearth Fury!',
    'Cornered embers burn twice as bright!',
  ],
  wardBlock: [
    'Knock on the shield first, challenger.',
    'My Ward stands in the doorway.',
  ],
  bigHit: [
    'Steady now — that rattled the brass!',
    'A heavy swing! Let me return the favor.',
  ],
  aiLow: [
    'Seven coals left and I am still smiling... mostly.',
    'Do not celebrate until the hearth goes cold!',
  ],
  playerLow: [
    'Your lantern is flickering. One more push!',
    'Careful — the smoke is winning on your side.',
  ],
  victory: [
    'Alright, alright — you earned the kettle tonight. Rematch before the coals cool?',
    'Singed my best hood AND beat my chain. Pull up a chair, new Hearth-Keeper.',
  ],
  defeat: [
    'Warm tea for the loser? Try matching suits on turn two next round.',
    'The hearth stays mine! Shuffle up and prove that was a warm-up.',
  ],
};

function pickTaunt(state, key) {
  const list = VESPER_TAUNTS[key];
  if (!list || list.length === 0) return state.vesperTaunt;
  const idx = Math.floor(state.rng() * list.length);
  return list[idx];
}

/** Deterministic-capable PRNG (Mulberry32) so tests and simulations are reproducible. */
export function createRng(seed = Date.now()) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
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
    flavor: template.flavor || '',
    art: template.art,
    canAttack: false,
    justPlayed: false,
  };
}

function buildDeck(rng, nextUid) {
  const templates = shuffle(CARD_CATALOG, rng);
  const deck = templates.map((tpl) => createCardInstance(tpl, nextUid()));
  // Guarantee every opening hand holds at least two low-cost creatures (<=2)
  // plus one suit-matching follow-up so Turn 1–2 boards and Kindle Chains stay lively.
  const cheapCreatures = [];
  const rest = [];
  for (const card of deck) {
    if (card.type === 'creature' && card.cost <= 2 && cheapCreatures.length < 2) {
      cheapCreatures.push(card);
    } else {
      rest.push(card);
    }
  }
  const starterSuit = cheapCreatures[0]?.suit;
  if (starterSuit) {
    const matchIdx = rest.findIndex((c) => c.cost <= 2 && (c.suit === starterSuit || c.suit === 'wild'));
    if (matchIdx > 0) {
      const [match] = rest.splice(matchIdx, 1);
      rest.unshift(match);
    }
  }
  return [...cheapCreatures, ...rest];
}

export function createGame({ seed = Date.now() } = {}) {
  const rng = createRng(seed);
  let uidSeq = 1;
  const nextUid = () => `c${uidSeq++}`;

  const playerDeck = buildDeck(rng, nextUid);
  const aiDeck = buildDeck(rng, nextUid);

  const state = {
    seed,
    rng,
    turn: 1,
    activeSide: 'player',
    winner: null,
    lastLog: 'Play a glowing card to seed a suit on the felt.',
    vesperTaunt: '',
    vesperMood: 'smirk',
    stats: {
      cardsPlayed: 0,
      damageDealt: 0,
      creaturesDefeated: 0,
      kindleTriggers: 0,
      maxKindleChain: 0,
      aiKindleTriggers: 0,
      aiMaxKindleChain: 0,
      playerFuryUsed: false,
      aiFuryUsed: false,
    },
    sides: {
      player: {
        name: 'You',
        life: STARTING_LIFE,
        maxLife: STARTING_LIFE,
        embers: STARTING_EMBERS,
        maxEmbers: STARTING_EMBERS,
        kindleChain: 0,
        hearthFuryUsed: false,
        pendingFury: false,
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
        hearthFuryUsed: false,
        pendingFury: false,
        fatigue: 0,
        deck: aiDeck,
        hand: [],
        board: [],
      },
    },
  };

  state.vesperTaunt = pickTaunt(state, 'opening');

  for (let i = 0; i < STARTING_HAND_SIZE; i++) {
    drawCard(state, 'player');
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
 * A card matches an ally if either card is Hearth ('wild') or shares the same elemental suit.
 */
export function suitsMatch(suitA, suitB) {
  return suitA === suitB || suitA === 'wild' || suitB === 'wild';
}

/**
 * Returns next Kindle Chain tier (1..3) if playing `card` triggers Kindle right now, else 0.
 */
export function getKindleChainPreview(state, side, card) {
  const s = state.sides[side];
  if (s.kindleChain >= MAX_KINDLE_CHAIN) return 0;
  if (s.board.length === 0) return 0;
  const matchesBoard = s.board.some((ally) => suitsMatch(ally.suit, card.suit));
  return matchesBoard ? s.kindleChain + 1 : 0;
}

export function getBoardSuits(state, side) {
  return [...new Set(state.sides[side].board.map((u) => u.suit))];
}

export function canPlayCard(state, side, card) {
  if (state.winner || state.activeSide !== side) return false;
  const s = state.sides[side];
  if (card.cost > s.embers) return false;
  if (card.type === 'creature') {
    return s.board.length < MAX_BOARD_SIZE;
  }
  if (card.type === 'spell' && card.effect) {
    if (card.effect.kind === 'buff-ally' || card.effect.kind === 'buff-and-ping') {
      return s.board.length > 0;
    }
    if (card.effect.kind === 'damage-all-creatures') {
      return state.sides[opponentOf(side)].board.length > 0;
    }
  }
  return true;
}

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
  if (card.effect.kind === 'buff-ally' || card.effect.kind === 'buff-and-ping') {
    return state.sides[side].board.map((c) => ({ kind: 'creature', side, uid: c.uid }));
  }
  return null;
}

export function getAttackTargets(state, attackerSide) {
  const opp = opponentOf(attackerSide);
  const oppBoard = state.sides[opp].board;
  const wardUnits = oppBoard.filter((c) => c.traits.includes('ward'));
  if (wardUnits.length > 0) {
    return wardUnits.map((c) => ({ kind: 'creature', side: opp, uid: c.uid }));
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
    state.vesperMood = 'victory';
    state.vesperTaunt = pickTaunt(state, 'victory');
    events.push({ type: 'game-over', winner: 'player' });
  } else if (state.sides.player.life <= 0) {
    state.sides.player.life = 0;
    state.winner = 'ai';
    state.vesperMood = 'defeat';
    state.vesperTaunt = pickTaunt(state, 'defeat');
    events.push({ type: 'game-over', winner: 'ai' });
  }
}

/**
 * Comeback mechanic: Hearth Fury.
 * The first time a duelist drops to <= 9 life (and is still alive), their Hearth Spark ignites:
 * immediately draws 1 card and grants +2 bonus Embers (now if active turn, or on their next turn).
 */
function checkHearthFury(state, side, events) {
  if (state.winner) return;
  const s = state.sides[side];
  if (s.hearthFuryUsed || s.life <= 0 || s.life > HEARTH_FURY_THRESHOLD) return;

  s.hearthFuryUsed = true;
  if (side === 'player') state.stats.playerFuryUsed = true;
  else state.stats.aiFuryUsed = true;

  const drawn = drawCard(state, side);
  if (drawn) events.push({ type: 'draw', side, card: drawn });

  if (state.activeSide === side) {
    s.embers = Math.min(MAX_EMBERS + 3, s.embers + 2);
  } else {
    s.pendingFury = true;
  }

  state.vesperTaunt = pickTaunt(state, side === 'player' ? 'playerFury' : 'aiFury');
  state.vesperMood = side === 'player' ? 'shocked' : 'boast';
  events.push({ type: 'hearth-fury', side, immediate: state.activeSide === side });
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
  if (!state.winner) {
    checkHearthFury(state, targetSide, events);
    if (!state.sides[targetSide].pendingFury) {
      if (targetSide === 'ai' && target.life <= 8) {
        state.vesperTaunt = pickTaunt(state, 'aiLow');
      } else if (targetSide === 'player' && target.life <= 8) {
        state.vesperTaunt = pickTaunt(state, 'playerLow');
      } else if (amount >= 4) {
        state.vesperTaunt = pickTaunt(state, 'bigHit');
      }
    }
  }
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

  // Kindle Chain resolution:
  // x1: +1 Ember
  // x2: +1 Ember & matching ally +1/+1
  // x3: +1 Ember, matching ally +1/+1, & 2 Hearth Burn to rival
  let kindleBonusText = '';
  if (nextChain > 0) {
    s.kindleChain = nextChain;
    s.embers = Math.min(s.maxEmbers + 3, s.embers + 1);
    if (side === 'player') {
      state.stats.kindleTriggers += 1;
      state.stats.maxKindleChain = Math.max(state.stats.maxKindleChain, nextChain);
      state.vesperTaunt = pickTaunt(
        state,
        nextChain === 1 ? 'playerChain1' : nextChain === 2 ? 'playerChain2' : 'playerChain3'
      );
      state.vesperMood = nextChain >= 3 ? 'shocked' : 'smirk';
    } else {
      state.stats.aiKindleTriggers += 1;
      state.stats.aiMaxKindleChain = Math.max(state.stats.aiMaxKindleChain, nextChain);
      state.vesperTaunt = pickTaunt(state, 'aiChain');
      state.vesperMood = 'boast';
    }

    let bolsteredUid = null;
    if (nextChain >= 2) {
      const matchingAllies = s.board.filter((u) => suitsMatch(u.suit, card.suit));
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
    else if (nextChain === 2) kindleBonusText = 'Kindle Chain ×2: +1 Ember & +1/+1';
    else kindleBonusText = 'Kindle Chain ×3: +1 Ember, +1/+1 & 2 Burn';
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
      } else if (card.onPlay.kind === 'ping-rival') {
        applyDamageToFace(state, opponentOf(side), card.onPlay.amount, events);
      } else if (card.onPlay.kind === 'armor-ally') {
        const others = s.board.filter((u) => u.uid !== card.uid);
        const ally = (others.length > 0 ? others : s.board).slice().sort((a, b) => a.hp - b.hp)[0];
        if (ally) {
          ally.hp += card.onPlay.amount;
          ally.maxHp += card.onPlay.amount;
          events.push({ type: 'buff-creature', side, uid: ally.uid, atk: 0, hp: card.onPlay.amount });
        }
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
    } else if (eff.kind === 'buff-and-ping') {
      const unit = s.board.find((c) => c.uid === target.uid);
      if (unit) {
        unit.atk += eff.atk;
        unit.hp += eff.hp;
        unit.maxHp += eff.hp;
        events.push({ type: 'buff-creature', side, uid: unit.uid, atk: eff.atk, hp: eff.hp });
      }
      applyDamageToFace(state, opponentOf(side), eff.ping, events);
      state.lastLog = `${actorLabel} ${card.name} (+${eff.atk}/+${eff.hp} & ${eff.ping} ping).`;
    } else if (eff.kind === 'draw-and-spark') {
      const drawn = drawCard(state, side);
      if (drawn) events.push({ type: 'draw', side, card: drawn });
      state.lastLog = `${actorLabel} ${card.name}, drawing a card.`;
    } else if (eff.kind === 'damage-all-creatures') {
      const opp = opponentOf(side);
      const targets = state.sides[opp].board;
      for (const unit of targets) {
        unit.hp -= eff.amount;
        if (opp === 'ai') state.stats.damageDealt += eff.amount;
        events.push({ type: 'damage-creature', side: opp, uid: unit.uid, amount: eff.amount });
      }
      state.lastLog = `${actorLabel} ${card.name}, sweeping enemy units for ${eff.amount}.`;
      cleanupDeadCreatures(state, events);
    }
    if (kindleBonusText) {
      state.lastLog += ` ${kindleBonusText}.`;
    }
  }

  return { ok: true, events };
}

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

  return { ok: true, events };
}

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

  // Deliver deferred Hearth Fury embers on start of comeback turn
  if (s.pendingFury) {
    s.pendingFury = false;
    s.embers = Math.min(MAX_EMBERS + 3, s.embers + 2);
    events.push({ type: 'hearth-fury-embers', side: nextSide, amount: 2 });
  }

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
    state.lastLog = `Turn ${state.turn} · ${s.embers} Embers ready.`;
  } else {
    state.lastLog = `Vesper's turn (${s.embers} Embers).`;
  }

  return events;
}

/**
 * Chain-aware tactical AI used for Vesper (default skill 0.80) and symmetric balance simulations.
 * Actively prioritizes seeding suits and extending Kindle Chains x1 -> x2 -> x3.
 */
export function chooseTacticalAction(state, side = 'ai', skill = 0.80) {
  if (state.winner || state.activeSide !== side) return { kind: 'end' };

  const opp = opponentOf(side);
  const me = state.sides[side];
  const foe = state.sides[opp];

  const readyAttackers = me.board.filter((c) => canCreatureAttack(state, side, c));
  const foeWards = foe.board.filter((c) => c.traits.includes('ward'));

  // 1. Immediate board lethal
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

  // 2. Immediate spell lethal to face
  const playable = me.hand.filter((c) => canPlayCard(state, side, c));
  const lethalSpell = playable.find(
    (c) =>
      c.type === 'spell' &&
      ((c.effect?.kind === 'damage-any' && c.effect.amount >= foe.life) ||
        (c.effect?.kind === 'buff-and-ping' && c.effect.ping >= foe.life))
  );
  if (lethalSpell) {
    const target =
      lethalSpell.effect.kind === 'buff-and-ping'
        ? { kind: 'creature', side, uid: me.board[0].uid }
        : { kind: 'face', side: opp };
    return { kind: 'play', cardUid: lethalSpell.uid, target };
  }

  // 3. Play cards (strongly seeking Kindle Chains x1 -> x2 -> x3!)
  if (playable.length > 0) {
    const noiseAmp = Math.max(0.2, (1 - skill) * 4.2);
    const scored = playable.map((card) => {
      let score = card.cost * 1.65;
      const chainTier = getKindleChainPreview(state, side, card);
      if (chainTier > 0) {
        // Huge incentive for visible chains, especially chaining cheap cards into x2/x3
        score += 3.6 + chainTier * 1.9;
        if (card.cost <= 1) score += 1.4;
      }

      if (card.type === 'creature') {
        score += card.atk * 1.2 + card.hp * 0.75;
        if (card.traits.includes('swift')) score += 1.4;
        if (card.traits.includes('ward') && me.life <= 13) score += 2.2;
        if (card.onPlay?.kind === 'draw') score += 2.0;
        if (card.onPlay?.kind === 'ping-rival') score += 1.3;
        if (card.onPlay?.kind === 'armor-ally' && me.board.length > 0) score += 1.5;
        if (card.onPlay?.kind === 'heal-self' && me.life <= 15) score += 1.6;

        // Seed a suit first if we hold another card of that suit (or wild) we can chain right after
        if (chainTier === 0) {
          const followUps = me.hand.filter(
            (other) =>
              other.uid !== card.uid &&
              suitsMatch(card.suit, other.suit) &&
              other.cost <= me.embers - card.cost + 1
          ).length;
          if (followUps > 0) score += 3.2 + followUps * 1.1;
        }
      } else if (card.effect.kind === 'heal-self') {
        score += me.life <= 13 ? 5.6 : 1.7;
      } else if (card.effect.kind === 'draw-and-spark') {
        score += 2.8 + (chainTier > 0 ? 1.8 : 0);
      } else if (card.effect.kind === 'damage-all-creatures') {
        const kills = foe.board.filter((u) => u.hp <= card.effect.amount).length;
        score += foe.board.length * 2.4 + kills * 2.9;
      } else if (card.effect.kind === 'damage-any') {
        const killable = foe.board.filter((u) => u.hp <= card.effect.amount);
        score += killable.length > 0 ? 5.1 : 3.0;
        if (card.effect.armorAlly && me.board.length > 0) score += 1.2;
      } else if (card.effect.kind === 'buff-ally' || card.effect.kind === 'buff-and-ping') {
        score += me.board.length > 0 ? 4.5 : -10;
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
        } else if (pick.effect.kind === 'buff-ally' || pick.effect.kind === 'buff-and-ping') {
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
      const bestWard = creatureTargets
        .map((t) => ({ t, u: foe.board.find((c) => c.uid === t.uid) }))
        .sort((a, b) => {
          const killA = attacker.atk >= a.u.hp ? 10 : 0;
          const killB = attacker.atk >= b.u.hp ? 10 : 0;
          return killB + b.u.atk - (killA + a.u.atk);
        })[0];
      return { kind: 'attack', attackerUid: attacker.uid, target: bestWard.t };
    }

    const favorable = creatureTargets
      .map((t) => ({ t, u: foe.board.find((c) => c.uid === t.uid) }))
      .filter(({ u }) => u && attacker.atk >= u.hp && u.atk < attacker.hp)
      .sort((a, b) => b.u.atk - a.u.atk)[0];

    if (favorable && state.rng() < skill) {
      return { kind: 'attack', attackerUid: attacker.uid, target: favorable.t };
    }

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
  return chooseTacticalAction(state, 'ai', 0.80);
}
