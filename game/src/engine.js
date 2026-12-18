/**
 * Ember Duel — Turn-based card duel engine:
 * Kindle Chains (x1 -> x3), symmetric Hearth Shifts, Hearth Fury comebacks,
 * dynamic Vesper commentary + reactive moods, and chain-aware opponent AI.
 */

import { CARD_ROSTER, SUIT_THEME } from './cards.js';

export const CONFIG = Object.freeze({
  startHp: 20,
  startEmbers: 3,
  maxEmbers: 6,
  boardCap: 4,
  handCap: 7,
  openingCards: 5,
  chainCap: 3,
  furyHp: 9,
});

export const SHIFTS = Object.freeze({
  surge: {
    key: 'surge',
    label: 'Ember Surge',
    summary: '+1 Ember this round',
    kicker: 'Hearth Shift · Draft',
    headline: 'EMBER SURGE · +1 EMBER EACH TURN',
    icon: 'ember',
    moodClass: 'surge',
  },
  gust: {
    key: 'gust',
    label: 'Cinder Gust',
    summary: '1st unit gets Swift (+1 ATK if Swift)',
    kicker: 'Hearth Shift · Wind',
    headline: 'CINDER GUST · FIRST UNIT GAINS SWIFT',
    icon: 'wind',
    moodClass: 'gust',
  },
  glow: {
    key: 'glow',
    label: 'Hearth Glow',
    summary: 'Heal +2 HP & 1st Kindle +1 ATK',
    kicker: 'Hearth Shift · Warmth',
    headline: 'HEARTH GLOW · +2 HP & KINDLE SPARK',
    icon: 'star',
    moodClass: 'glow',
  },
});

const SHIFT_ORDER = ['surge', 'gust', 'glow'];

const VESPER_QUIPS = Object.freeze({
  open: [
    'Pull up a stool. Let us see if your sparks survive the hearth.',
    'Fresh challenger? Good. The kettle was getting bored.',
    'Match your suits or lose your boots. Your move, apprentice.',
  ],
  pChain1: [
    'Cute spark. You will need hotter coals than that.',
    'A match on the felt? Someone actually read the coasters.',
    'One Ember refund does not make you a Hearth-Keeper, friend.',
  ],
  pChain2: [
    'Hmph. Double kindle — mind my embroidered felt.',
    'Two in a row? Careful, you might singe your sleeves.',
    'Steady hands. Do not expect a third without a fight.',
  ],
  pChain3: [
    'By the kiln! Who taught you to stack a triple chain?!',
    'Ouch — alright, alright, that actually scorched my favorite hood!',
    'Triple Kindle?! My eyebrows just filed a formal complaint!',
  ],
  aiChain: [
    'Watch closely, apprentice — THAT is a Kindle Chain!',
    'Suit to suit, spark to flame. Take notes.',
    'The hearth always answers its keeper.',
  ],
  aiChain3: [
    'Triple chain! Smell that? Pure kiln-grade mastery.',
    'Boom! Three matched suits — feel the chimney roar!',
  ],
  pFury: [
    'Oh, you found the last coal... clever comeback.',
    'Hearth Fury already? Now this duel finally has teeth!',
    'Down to single digits and glowing brighter? Respect.',
  ],
  aiFury: [
    'You pushed too hard — feel the Hearth Fury!',
    'Cornered embers burn twice as bright!',
    'Fine, gloves off. Let us stoke the whole stove!',
  ],
  bigHit: [
    'Steady now — that rattled the brass!',
    'A heavy swing! My teacup just jumped two inches.',
    'Oof! Who invited a battering ram to a card table?',
  ],
  aiLow: [
    'Seven coals left and I am still smiling... mostly.',
    'Do not celebrate until the hearth goes cold!',
    'Low HP just means better dramatic lighting for my comeback.',
  ],
  pLow: [
    'Your lantern is flickering. One more push!',
    'Careful — the smoke is winning on your side of the felt.',
    'Holding on by a matchstick, are we?',
  ],
  wardUp: [
    'Hiding behind a Ward? Sensible... and mildly annoying.',
    'A proper shield on the felt. Let us see how long it holds.',
  ],
  fullRow: [
    'Four creatures already? You are crowding my coasters!',
    'Full house on your side — mind the elbows!',
  ],
  shiftSurge: [
    'Chimney draft! Extra Ember for both of us — spend it fast!',
    'Ember Surge! The stove just threw free coals onto the felt.',
  ],
  shiftGust: [
    'Cinder Gust! First creature out rides the hot wind straight in!',
    'Feel that breeze? Even a sleepy golem gets Swift in a gust.',
  ],
  shiftGlow: [
    'Warm kettle break — +2 HP each, and first Kindle packs extra punch.',
    'Hearth Glow! Catch your breath before I light the next chain.',
  ],
  comebackWin: [
    'From Hearth Fury straight to my crown?! Take the kettle — you earned it!',
    'You crawled back from the brink and extinguished me! Best duel all winter.',
  ],
  pWin: [
    'Alright, alright — you earned the kettle tonight. Rematch before the coals cool?',
    'Singed my best hood AND beat my chain. Pull up a chair, new Hearth-Keeper.',
  ],
  aiWin: [
    'Warm tea for the loser? Try matching suits on turn two next round.',
    'The hearth stays mine! Shuffle up and prove that was a warm-up.',
  ],
});

function createRng(seed) {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleCards(arr, rng) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function suitsMatch(a, b) {
  return a === b || a === 'wild' || b === 'wild';
}

export function opponentOf(side) {
  return side === 'player' ? 'ai' : 'player';
}

function makeCardInstance(spec, uid) {
  return {
    uid,
    id: spec.id,
    name: spec.name,
    suit: spec.suit,
    rarity: spec.rarity,
    kind: spec.kind,
    cost: spec.cost,
    atk: spec.atk,
    hp: spec.hp,
    maxHp: spec.hp,
    traits: spec.traits.slice(),
    onPlay: spec.onPlay ? { ...spec.onPlay } : null,
    cast: spec.cast ? { ...spec.cast } : null,
    text: spec.text,
    flavor: spec.flavor,
    art: spec.art,
    canAttack: false,
    justPlayed: false,
  };
}

function buildCurvedDeck(rng, nextUid) {
  const pool = shuffleCards(CARD_ROSTER, rng).map((spec) => makeCardInstance(spec, nextUid()));
  const early = [];
  const rest = [];

  for (const card of pool) {
    if (card.kind === 'creature' && card.cost <= 2 && early.length < 2) {
      early.push(card);
    } else {
      rest.push(card);
    }
  }

  const leadSuit = early[0]?.suit;
  if (leadSuit) {
    const idx = rest.findIndex((c) => c.cost <= 2 && suitsMatch(c.suit, leadSuit));
    if (idx > 0) {
      const [match] = rest.splice(idx, 1);
      rest.unshift(match);
    }
  }

  return [...early, ...rest];
}

function initSide(name, deck) {
  return {
    name,
    hp: CONFIG.startHp,
    maxHp: CONFIG.startHp,
    embers: CONFIG.startEmbers,
    maxEmbers: CONFIG.startEmbers,
    chain: 0,
    furyTriggered: false,
    furyPending: false,
    fatigue: 0,
    gustUsed: false,
    glowKindleUsed: false,
    deck,
    hand: [],
    board: [],
  };
}

export class DuelSession {
  constructor({ seed = Date.now() } = {}) {
    this.seed = seed;
    this.rng = createRng(seed);
    let uidSeq = 1;
    const nextUid = () => `c${uidSeq++}`;

    this.turn = 1;
    this.active = 'player';
    this.winner = null;
    this.shift = null;
    this.mood = 'calm';
    this.statusText = 'Play a glowing card to seed a suit on the felt.';
    this.quip = this._pickQuip('open');

    this.stats = {
      cardsPlayed: 0,
      damageDealt: 0,
      unitsDefeated: 0,
      playerChains: 0,
      bestChain: 0,
      aiChains: 0,
      aiBestChain: 0,
      playerFury: false,
      aiFury: false,
      shiftsSeen: 0,
    };

    this.sides = {
      player: initSide('You', buildCurvedDeck(this.rng, nextUid)),
      ai: initSide('Vesper', buildCurvedDeck(this.rng, nextUid)),
    };

    for (let i = 0; i < CONFIG.openingCards; i += 1) {
      this.draw('player');
      this.draw('ai');
    }
  }

  _pickQuip(bucket) {
    const lines = VESPER_QUIPS[bucket];
    if (!lines || lines.length === 0) return this.quip;
    return lines[Math.floor(this.rng() * lines.length)];
  }

  _react(bucket, nextMood = null) {
    this.quip = this._pickQuip(bucket);
    if (nextMood) {
      this.mood = nextMood;
    } else if (this.sides.ai.furyTriggered && this.sides.ai.hp <= CONFIG.furyHp) {
      this.mood = 'fury';
    }
  }

  side(key) {
    return this.sides[key];
  }

  boardSuits(key) {
    return [...new Set(this.sides[key].board.map((u) => u.suit))];
  }

  chainPreview(key, card) {
    const s = this.sides[key];
    if (s.chain >= CONFIG.chainCap || s.board.length === 0) return 0;
    return s.board.some((ally) => suitsMatch(ally.suit, card.suit)) ? s.chain + 1 : 0;
  }

  canPlay(key, card) {
    if (this.winner || this.active !== key) return false;
    const s = this.sides[key];
    if (card.cost > s.embers) return false;
    if (card.kind === 'creature') return s.board.length < CONFIG.boardCap;
    if (card.cast) {
      if (card.cast.type === 'buff' || card.cast.type === 'buffPing') return s.board.length > 0;
      if (card.cast.type === 'sweep') return this.sides[opponentOf(key)].board.length > 0;
    }
    return true;
  }

  spellTargets(key, card) {
    if (card.kind !== 'spell' || !card.cast) return null;
    const foe = opponentOf(key);
    if (card.cast.type === 'blast') {
      return [
        { kind: 'face', side: foe },
        ...this.sides[foe].board.map((u) => ({ kind: 'unit', side: foe, uid: u.uid })),
      ];
    }
    if (card.cast.type === 'buff' || card.cast.type === 'buffPing') {
      return this.sides[key].board.map((u) => ({ kind: 'unit', side: key, uid: u.uid }));
    }
    return null;
  }

  attackTargets(key) {
    const foe = opponentOf(key);
    const enemyUnits = this.sides[foe].board;
    const wards = enemyUnits.filter((u) => u.traits.includes('ward'));
    if (wards.length > 0) {
      return wards.map((u) => ({ kind: 'unit', side: foe, uid: u.uid }));
    }
    return [
      { kind: 'face', side: foe },
      ...enemyUnits.map((u) => ({ kind: 'unit', side: foe, uid: u.uid })),
    ];
  }

  canStrike(key, unit) {
    return !this.winner && this.active === key && unit.canAttack && unit.atk > 0;
  }

  draw(key, events = null) {
    const s = this.sides[key];
    if (s.deck.length === 0) {
      if (events) {
        s.fatigue += 1;
        this._hitFace(key, s.fatigue, events);
        events.push({ type: 'fatigue', side: key, amount: s.fatigue });
      }
      return null;
    }
    if (s.hand.length >= CONFIG.handCap) return null;
    const card = s.deck.shift();
    s.hand.push(card);
    return card;
  }

  _checkVictory(events) {
    if (this.winner) return;
    if (this.sides.ai.hp <= 0) {
      this.sides.ai.hp = 0;
      this.winner = 'player';
      const comeback = this.stats.playerFury;
      this._react(comeback ? 'comebackWin' : 'pWin', 'shocked');
      events.push({ type: 'game-over', winner: 'player', comeback });
    } else if (this.sides.player.hp <= 0) {
      this.sides.player.hp = 0;
      this.winner = 'ai';
      this._react('aiWin', 'smug');
      events.push({ type: 'game-over', winner: 'ai', comeback: false });
    }
  }

  _checkFury(key, events) {
    if (this.winner) return;
    const s = this.sides[key];
    if (s.furyTriggered || s.hp <= 0 || s.hp > CONFIG.furyHp) return;
    s.furyTriggered = true;
    if (key === 'player') this.stats.playerFury = true;
    else this.stats.aiFury = true;

    const drawn = this.draw(key);
    if (drawn) events.push({ type: 'draw', side: key, card: drawn });

    if (this.active === key) {
      s.embers = Math.min(CONFIG.maxEmbers + 3, s.embers + 2);
    } else {
      s.furyPending = true;
    }

    this._react(key === 'player' ? 'pFury' : 'aiFury', key === 'ai' ? 'fury' : 'shocked');
    events.push({ type: 'fury', side: key });
  }

  _hitFace(targetKey, amount, events) {
    const victim = this.sides[targetKey];
    victim.hp = Math.max(0, victim.hp - amount);
    if (targetKey === 'ai') this.stats.damageDealt += amount;
    events.push({ type: 'face-damage', side: targetKey, amount });
    this._checkVictory(events);
    if (!this.winner) {
      this._checkFury(targetKey, events);
      if (!victim.furyPending) {
        if (targetKey === 'ai' && victim.hp <= 7) this._react('aiLow', 'shocked');
        else if (targetKey === 'player' && victim.hp <= 7) this._react('pLow', 'smug');
        else if (amount >= 4) this._react('bigHit', targetKey === 'ai' ? 'shocked' : 'smug');
      }
    }
  }

  _healFace(key, amount, events) {
    const s = this.sides[key];
    const before = s.hp;
    s.hp = Math.min(s.maxHp, s.hp + amount);
    const delta = s.hp - before;
    if (delta > 0) events.push({ type: 'face-heal', side: key, amount: delta });
  }

  _pruneDead(events) {
    for (const key of ['player', 'ai']) {
      const row = this.sides[key].board;
      for (let i = row.length - 1; i >= 0; i -= 1) {
        if (row[i].hp <= 0) {
          const [dead] = row.splice(i, 1);
          if (key === 'ai') this.stats.unitsDefeated += 1;
          events.push({ type: 'unit-died', side: key, uid: dead.uid, name: dead.name });
        }
      }
    }
  }

  play(key, cardUid, target = null) {
    const s = this.sides[key];
    const idx = s.hand.findIndex((c) => c.uid === cardUid);
    if (idx < 0) return { ok: false, events: [] };

    const card = s.hand[idx];
    if (!this.canPlay(key, card)) return { ok: false, events: [] };
    if (this.spellTargets(key, card) && !target) return { ok: false, events: [] };

    const events = [];
    const nextChain = this.chainPreview(key, card);

    s.hand.splice(idx, 1);
    s.embers -= card.cost;
    if (key === 'player') this.stats.cardsPlayed += 1;

    let chainSummary = '';
    if (nextChain > 0) {
      s.chain = nextChain;
      s.embers = Math.min(CONFIG.maxEmbers + 3, s.embers + 1);
      if (key === 'player') {
        this.stats.playerChains += 1;
        this.stats.bestChain = Math.max(this.stats.bestChain, nextChain);
        this._react(
          nextChain === 1 ? 'pChain1' : nextChain === 2 ? 'pChain2' : 'pChain3',
          nextChain >= 3 ? 'shocked' : nextChain === 2 ? 'calm' : null
        );
      } else {
        this.stats.aiChains += 1;
        this.stats.aiBestChain = Math.max(this.stats.aiBestChain, nextChain);
        this._react(nextChain >= 3 ? 'aiChain3' : 'aiChain', 'smug');
      }

      if (nextChain >= 2) {
        const matched = s.board.filter((u) => suitsMatch(u.suit, card.suit));
        const ally = matched[matched.length - 1] || s.board[0];
        if (ally) {
          ally.atk += 1;
          ally.hp += 1;
          ally.maxHp += 1;
          events.push({ type: 'unit-buff', side: key, uid: ally.uid, atk: 1, hp: 1 });
        }
      }

      if (this.shift?.key === 'glow' && !s.glowKindleUsed && s.board.length > 0) {
        s.glowKindleUsed = true;
        const recipient = s.board[s.board.length - 1];
        recipient.atk += 1;
        events.push({ type: 'unit-buff', side: key, uid: recipient.uid, atk: 1, hp: 0 });
      }

      if (nextChain >= 3) {
        this._hitFace(opponentOf(key), 2, events);
      }

      events.push({ type: 'chain', side: key, suit: card.suit, tier: nextChain });

      chainSummary =
        nextChain === 1
          ? `Kindle ×1 (${SUIT_THEME[card.suit].name}): +1 Ember`
          : nextChain === 2
            ? 'Kindle Chain ×2: +1 Ember & +1/+1'
            : 'Kindle Chain ×3: +1 Ember, +1/+1 & 2 Burn';
    }

    const actor = key === 'player' ? 'You played' : 'Vesper played';

    if (card.kind === 'creature') {
      card.justPlayed = true;
      let gustTag = '';
      if (this.shift?.key === 'gust' && !s.gustUsed) {
        s.gustUsed = true;
        if (card.traits.includes('swift')) {
          card.atk += 1;
          gustTag = ' · Cinder Gust +1 ATK';
        } else {
          card.traits.push('swift');
          gustTag = ' · Cinder Gust Swift';
        }
      }
      card.canAttack = card.traits.includes('swift');
      s.board.push(card);
      events.push({ type: 'summon', side: key, card });
      if (gustTag) events.push({ type: 'gust-boost', side: key, uid: card.uid });

      if (key === 'player' && nextChain === 0) {
        if (s.board.length >= CONFIG.boardCap) this._react('fullRow', 'shocked');
        else if (card.traits.includes('ward') && this.rng() < 0.45) this._react('wardUp', 'calm');
      }

      if (card.onPlay) {
        const eff = card.onPlay;
        if (eff.type === 'draw') {
          const drawn = this.draw(key);
          if (drawn) events.push({ type: 'draw', side: key, card: drawn });
        } else if (eff.type === 'heal') {
          this._healFace(key, eff.n, events);
        } else if (eff.type === 'ping') {
          this._hitFace(opponentOf(key), eff.n, events);
        } else if (eff.type === 'guardBuff') {
          const others = s.board.filter((u) => u.uid !== card.uid);
          const pick = (others.length ? others : s.board).slice().sort((a, b) => a.hp - b.hp)[0];
          if (pick) {
            pick.hp += eff.n;
            pick.maxHp += eff.n;
            events.push({ type: 'unit-buff', side: key, uid: pick.uid, atk: 0, hp: eff.n });
          }
        }
      }

      this.statusText = `${actor} ${card.name} (${card.atk}/${card.hp})${gustTag}${chainSummary ? ` · ${chainSummary}` : ''}.`;
    } else {
      events.push({ type: 'spell', side: key, card, target });
      const sp = card.cast;

      if (sp.type === 'blast') {
        if (target.kind === 'face') {
          this._hitFace(target.side, sp.n, events);
          this.statusText = `${actor} ${card.name} for ${sp.n} damage.`;
        } else {
          const unit = this.sides[target.side].board.find((u) => u.uid === target.uid);
          if (unit) {
            unit.hp -= sp.n;
            if (target.side === 'ai') this.stats.damageDealt += sp.n;
            events.push({ type: 'unit-damage', side: target.side, uid: unit.uid, amount: sp.n });
            this.statusText = `${actor} ${card.name}, striking ${unit.name} for ${sp.n}.`;
            this._pruneDead(events);
          }
        }
        if (sp.guard && s.board.length > 0) {
          const lowest = s.board.slice().sort((a, b) => a.hp - b.hp)[0];
          lowest.hp += sp.guard;
          lowest.maxHp += sp.guard;
          events.push({ type: 'unit-buff', side: key, uid: lowest.uid, atk: 0, hp: sp.guard });
        }
      } else if (sp.type === 'healDraw') {
        this._healFace(key, sp.n, events);
        if (sp.draw) {
          const drawn = this.draw(key);
          if (drawn) events.push({ type: 'draw', side: key, card: drawn });
        }
        this.statusText = `${actor} ${card.name}, restoring ${sp.n} life.`;
      } else if (sp.type === 'buff') {
        const ally = s.board.find((u) => u.uid === target.uid);
        if (ally) {
          ally.atk += sp.atk;
          ally.hp += sp.hp;
          ally.maxHp += sp.hp;
          events.push({ type: 'unit-buff', side: key, uid: ally.uid, atk: sp.atk, hp: sp.hp });
          this.statusText = `${actor} ${card.name} on ${ally.name} (+${sp.atk}/+${sp.hp}).`;
        }
      } else if (sp.type === 'buffPing') {
        const ally = s.board.find((u) => u.uid === target.uid);
        if (ally) {
          ally.atk += sp.atk;
          ally.hp += sp.hp;
          ally.maxHp += sp.hp;
          events.push({ type: 'unit-buff', side: key, uid: ally.uid, atk: sp.atk, hp: sp.hp });
        }
        this._hitFace(opponentOf(key), sp.ping, events);
        this.statusText = `${actor} ${card.name} (+${sp.atk}/+${sp.hp} & ${sp.ping} ping).`;
      } else if (sp.type === 'draw') {
        const drawn = this.draw(key);
        if (drawn) events.push({ type: 'draw', side: key, card: drawn });
        this.statusText = `${actor} ${card.name}, drawing 1 card.`;
      } else if (sp.type === 'sweep') {
        const foe = opponentOf(key);
        for (const unit of this.sides[foe].board) {
          unit.hp -= sp.n;
          if (foe === 'ai') this.stats.damageDealt += sp.n;
          events.push({ type: 'unit-damage', side: foe, uid: unit.uid, amount: sp.n });
        }
        this.statusText = `${actor} ${card.name}, sweeping enemy units for ${sp.n}.`;
        this._pruneDead(events);
      }

      if (chainSummary) this.statusText += ` ${chainSummary}.`;
    }

    return { ok: true, events };
  }

  strike(key, attackerUid, target) {
    if (this.winner || this.active !== key) return { ok: false, events: [] };
    const attacker = this.sides[key].board.find((u) => u.uid === attackerUid);
    if (!attacker || !this.canStrike(key, attacker)) return { ok: false, events: [] };

    const legal = this.attackTargets(key).some(
      (t) => t.kind === target.kind && t.side === target.side && (t.kind === 'face' || t.uid === target.uid)
    );
    if (!legal) return { ok: false, events: [] };

    const events = [];
    attacker.canAttack = false;
    events.push({ type: 'attack', side: key, attackerUid, target });

    if (target.kind === 'face') {
      this._hitFace(target.side, attacker.atk, events);
      this.statusText = `${attacker.name} struck ${target.side === 'ai' ? 'Vesper' : 'you'} for ${attacker.atk}.`;
    } else {
      const defender = this.sides[target.side].board.find((u) => u.uid === target.uid);
      if (defender) {
        defender.hp -= attacker.atk;
        attacker.hp -= defender.atk;
        if (target.side === 'ai') this.stats.damageDealt += attacker.atk;
        events.push({ type: 'unit-damage', side: target.side, uid: defender.uid, amount: attacker.atk });
        if (defender.atk > 0) {
          events.push({ type: 'unit-damage', side: key, uid: attacker.uid, amount: defender.atk });
        }
        this.statusText = `${attacker.name} clashed with ${defender.name} (${attacker.atk} vs ${defender.atk}).`;
        this._pruneDead(events);
      }
    }

    return { ok: true, events };
  }

  _updateShift(events) {
    if (this.turn >= 3 && this.turn % 2 === 1) {
      const key = SHIFT_ORDER[Math.floor((this.turn - 3) / 2) % SHIFT_ORDER.length];
      this.shift = SHIFTS[key];
      this.sides.player.gustUsed = false;
      this.sides.ai.gustUsed = false;
      this.sides.player.glowKindleUsed = false;
      this.sides.ai.glowKindleUsed = false;
      this.stats.shiftsSeen += 1;

      const quipKey = key === 'surge' ? 'shiftSurge' : key === 'gust' ? 'shiftGust' : 'shiftGlow';
      this._react(quipKey, 'smug');
      events.push({ type: 'shift', shift: this.shift, turn: this.turn });
    } else {
      this.shift = null;
    }
  }

  nextTurn(nextKey) {
    if (this.winner) return [];
    const events = [];
    this.active = nextKey;
    if (nextKey === 'player') {
      this.turn += 1;
      this._updateShift(events);
    }

    const s = this.sides[nextKey];
    if (this.turn > 1) s.maxEmbers = Math.min(CONFIG.maxEmbers, s.maxEmbers + 1);
    s.embers = s.maxEmbers;

    if (this.shift?.key === 'surge') {
      s.embers = Math.min(CONFIG.maxEmbers + 3, s.embers + 1);
    } else if (this.shift?.key === 'glow') {
      this._healFace(nextKey, 2, events);
    }

    if (s.furyPending) {
      s.furyPending = false;
      s.embers = Math.min(CONFIG.maxEmbers + 3, s.embers + 2);
      events.push({ type: 'fury-embers', side: nextKey, amount: 2 });
    }

    this.sides.player.chain = 0;
    this.sides.ai.chain = 0;

    for (const unit of s.board) {
      unit.canAttack = true;
      unit.justPlayed = false;
    }

    const drawn = this.draw(nextKey, events);
    if (drawn) events.push({ type: 'draw', side: nextKey, card: drawn });

    events.push({ type: 'turn-start', side: nextKey, turn: this.turn, embers: s.embers });
    const shiftNote = this.shift ? ` · ${this.shift.label}` : '';
    this.statusText =
      nextKey === 'player'
        ? `Turn ${this.turn} · ${s.embers} Embers ready${shiftNote}.`
        : `Vesper's turn (${s.embers} Embers${shiftNote}).`;

    return events;
  }

  chooseAiAction(who = 'ai', skill = 0.78) {
    if (this.winner || this.active !== who) return { kind: 'end' };

    const foeKey = opponentOf(who);
    const mine = this.sides[who];
    const foe = this.sides[foeKey];

    const attackers = mine.board.filter((u) => this.canStrike(who, u));
    const enemyWards = foe.board.filter((u) => u.traits.includes('ward'));

    if (attackers.length > 0 && enemyWards.length === 0) {
      const lethalSum = attackers.reduce((sum, u) => sum + u.atk, 0);
      if (lethalSum >= foe.hp) {
        return { kind: 'attack', attackerUid: attackers[0].uid, target: { kind: 'face', side: foeKey } };
      }
    }

    const playable = mine.hand.filter((c) => this.canPlay(who, c));
    const lethalSpell = playable.find(
      (c) =>
        c.cast &&
        ((c.cast.type === 'blast' && c.cast.n >= foe.hp) ||
          (c.cast.type === 'buffPing' && c.cast.ping >= foe.hp))
    );
    if (lethalSpell) {
      const target =
        lethalSpell.cast.type === 'buffPing'
          ? { kind: 'unit', side: who, uid: mine.board[0].uid }
          : { kind: 'face', side: foeKey };
      return { kind: 'play', cardUid: lethalSpell.uid, target };
    }

    if (playable.length > 0) {
      const noise = Math.max(0.2, (1 - skill) * 4.2);
      const scored = playable
        .map((card) => {
          let score = card.cost * 1.65;
          const chainTier = this.chainPreview(who, card);
          if (chainTier > 0) score += 3.6 + chainTier * 1.9 + (card.cost <= 1 ? 1.4 : 0);

          if (card.kind === 'creature') {
            score += card.atk * 1.2 + card.hp * 0.75;
            if (card.traits.includes('swift')) score += 1.4;
            if (this.shift?.key === 'gust' && !mine.gustUsed) score += 1.5;
            if (card.traits.includes('ward') && mine.hp <= 13) score += 2.2;
            if (card.onPlay?.type === 'draw') score += 2.0;
            if (card.onPlay?.type === 'ping') score += 1.3;
            if (card.onPlay?.type === 'guardBuff' && mine.board.length > 0) score += 1.5;
            if (card.onPlay?.type === 'heal' && mine.hp <= 15) score += 1.6;
            if (chainTier === 0) {
              const partners = mine.hand.filter(
                (o) => o.uid !== card.uid && suitsMatch(card.suit, o.suit) && o.cost <= mine.embers - card.cost + 1
              ).length;
              if (partners > 0) score += 3.2 + partners * 1.1;
            }
          } else if (card.cast.type === 'healDraw') {
            score += mine.hp <= 13 ? 5.6 : 1.7;
          } else if (card.cast.type === 'draw') {
            score += 2.8 + (chainTier > 0 ? 1.8 : 0);
          } else if (card.cast.type === 'sweep') {
            const kills = foe.board.filter((u) => u.hp <= card.cast.n).length;
            score += foe.board.length * 2.4 + kills * 2.9;
          } else if (card.cast.type === 'blast') {
            const killsAny = foe.board.some((u) => u.hp <= card.cast.n);
            score += (killsAny ? 5.1 : 3.0) + (card.cast.guard && mine.board.length > 0 ? 1.2 : 0);
          } else if (card.cast.type === 'buff' || card.cast.type === 'buffPing') {
            score += mine.board.length > 0 ? 4.5 : -10;
          }

          return { card, score: score + this.rng() * noise };
        })
        .sort((a, b) => b.score - a.score);

      const best = scored[0].card;
      const skipOverheal =
        best.cast?.type === 'healDraw' && mine.hp >= 18 && mine.hand.length >= 6 && scored.length === 1;

      if (!skipOverheal) {
        let target = null;
        if (best.cast) {
          if (best.cast.type === 'blast') {
            const kills = foe.board
              .filter((u) => u.hp <= best.cast.n)
              .sort((a, b) => b.atk * 2 + b.hp - (a.atk * 2 + a.hp));
            target =
              kills.length > 0 && this.rng() < 0.85
                ? { kind: 'unit', side: foeKey, uid: kills[0].uid }
                : { kind: 'face', side: foeKey };
          } else if (best.cast.type === 'buff' || best.cast.type === 'buffPing') {
            const topAlly = mine.board
              .slice()
              .sort(
                (a, b) =>
                  (b.canAttack ? 4 : 0) +
                  (b.traits.includes('ward') ? 2 : 0) +
                  b.hp -
                  ((a.canAttack ? 4 : 0) + (a.traits.includes('ward') ? 2 : 0) + a.hp)
              )[0];
            target = { kind: 'unit', side: who, uid: topAlly.uid };
          }
        }
        return { kind: 'play', cardUid: best.uid, target };
      }
    }

    if (attackers.length > 0) {
      const striker = attackers[0];
      const options = this.attackTargets(who);
      const unitTargets = options.filter((t) => t.kind === 'unit');

      if (enemyWards.length > 0) {
        const pick = unitTargets
          .map((t) => ({ t, u: foe.board.find((c) => c.uid === t.uid) }))
          .sort(
            (a, b) =>
              (striker.atk >= b.u.hp ? 10 : 0) +
              b.u.atk -
              ((striker.atk >= a.u.hp ? 10 : 0) + a.u.atk)
          )[0];
        return { kind: 'attack', attackerUid: striker.uid, target: pick.t };
      }

      const cleanKill = unitTargets
        .map((t) => ({ t, u: foe.board.find((c) => c.uid === t.uid) }))
        .filter(({ u }) => u && striker.atk >= u.hp && u.atk < striker.hp)
        .sort((a, b) => b.u.atk - a.u.atk)[0];
      if (cleanKill && this.rng() < skill) {
        return { kind: 'attack', attackerUid: striker.uid, target: cleanKill.t };
      }

      const threatKill = unitTargets
        .map((t) => ({ t, u: foe.board.find((c) => c.uid === t.uid) }))
        .filter(({ u }) => u && u.atk >= 4 && striker.atk >= u.hp && (mine.hp <= 12 || u.atk > striker.atk))
        .sort((a, b) => b.u.atk - a.u.atk)[0];
      if (threatKill && this.rng() < skill) {
        return { kind: 'attack', attackerUid: striker.uid, target: threatKill.t };
      }

      return { kind: 'attack', attackerUid: striker.uid, target: { kind: 'face', side: foeKey } };
    }

    return { kind: 'end' };
  }
}

export function startDuelSession(opts = {}) {
  return new DuelSession(opts);
}
