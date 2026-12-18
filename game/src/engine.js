/**
 * Ember Duel v4 — Match state machine, Kindle Chain rules, Hearth Fury comeback,
 * Hearth Shift rhythm events, rich Vesper banter & moods, and chain-aware rival AI.
 */

import { DECK_SPECS, ELEMENTS } from './cards.js';

export const RULES = Object.freeze({
  baseHp: 20,
  startMana: 3,
  manaCeiling: 6,
  fieldLimit: 4,
  handLimit: 7,
  openingDraw: 5,
  chainLimit: 3,
  furyThreshold: 9,
});

export const HEARTH_SHIFTS = Object.freeze({
  surge: {
    id: 'surge',
    title: 'Ember Surge',
    short: '+1 Ember this round',
    kicker: 'Hearth Shift · Draft',
    banner: 'EMBER SURGE · +1 EMBER EACH TURN',
    glyph: 'ember',
    weather: 'surge',
  },
  gust: {
    id: 'gust',
    title: 'Cinder Gust',
    short: '1st unit gets Swift (+1 ATK if Swift)',
    kicker: 'Hearth Shift · Wind',
    banner: 'CINDER GUST · FIRST UNIT GAINS SWIFT',
    glyph: 'gust',
    weather: 'gust',
  },
  blessing: {
    id: 'blessing',
    title: 'Hearth Glow',
    short: 'Heal +2 HP & 1st Kindle +1 ATK',
    kicker: 'Hearth Shift · Warmth',
    banner: 'HEARTH GLOW · +2 HP & KINDLE SPARK',
    glyph: 'sparkle',
    weather: 'blessing',
  },
});

const SHIFT_CYCLE = ['surge', 'gust', 'blessing'];

const BANTER = Object.freeze({
  intro: [
    'Pull up a stool. Let us see if your sparks survive the hearth.',
    'Fresh challenger? Good. The kettle was getting bored.',
    'Match your suits or lose your boots. Your move, apprentice.',
  ],
  heroChain1: [
    'Cute spark. You will need hotter coals than that.',
    'A match on the felt? Someone actually read the coasters.',
    'One refund does not make you a Hearth-Keeper, friend.',
  ],
  heroChain2: [
    'Hmph. Double kindle — mind my embroidered felt.',
    'Two in a row? Careful, you might singe your sleeves.',
    'Alright, steady hands. Do not expect a third without a fight.',
  ],
  heroChain3: [
    'By the kiln! Who taught you to stack a triple chain?!',
    'Ouch — alright, alright, that actually scorched my favorite hood!',
    'Triple Kindle?! My eyebrows just filed a formal complaint!',
  ],
  rivalChain: [
    'Watch closely, apprentice — THAT is a Kindle Chain!',
    'Suit to suit, spark to flame. Take notes.',
    'The hearth always answers its keeper.',
  ],
  rivalChain3: [
    'Triple chain! Smell that? Pure kiln-grade mastery.',
    'Boom! Three matched suits — feel the chimney roar!',
  ],
  heroFury: [
    'Oh, you found the last coal... clever comeback.',
    'Hearth Fury already? Now this duel finally has teeth!',
    'Down to single digits and glowing brighter? Respect.',
  ],
  rivalFury: [
    'You pushed too hard — feel the Hearth Fury!',
    'Cornered embers burn twice as bright!',
    'Fine, gloves off. Let us stoke the whole stove!',
  ],
  heavyBlow: [
    'Steady now — that rattled the brass!',
    'A heavy swing! My teacup just jumped two inches.',
    'Oof! Who invited a battering ram to a card table?',
  ],
  rivalDanger: [
    'Seven coals left and I am still smiling... mostly.',
    'Do not celebrate until the hearth goes cold!',
    'Low HP just means better dramatic lighting for my comeback.',
  ],
  heroDanger: [
    'Your lantern is flickering. One more push!',
    'Careful — the smoke is winning on your side of the felt.',
    'Holding on by a matchstick, are we?',
  ],
  wardWall: [
    'Hiding behind a Ward? Sensible... and mildly annoying.',
    'A proper shield on the felt. Let us see how long it holds.',
  ],
  crowdedFelt: [
    'Four creatures already? You are crowding my coasters!',
    'Full house on your side — mind the elbows!',
  ],
  hearthSurge: [
    'Chimney draft! Extra Ember for both of us — spend it fast!',
    'Ember Surge! The stove just threw free coals onto the felt.',
  ],
  cinderGust: [
    'Cinder Gust! First creature out rides the hot wind straight in!',
    'Feel that breeze? Even a sleepy golem gets Swift in a gust.',
  ],
  hearthBlessing: [
    'Warm kettle break — +2 HP each, and first Kindle packs extra punch.',
    'Hearth Glow! Catch your breath before I light the next chain.',
  ],
  heroComeback: [
    'From Hearth Fury straight to my crown?! Alright, take the kettle — you earned it!',
    'You crawled back from the brink and extinguished me! Best duel all winter.',
  ],
  heroWon: [
    'Alright, alright — you earned the kettle tonight. Rematch before the coals cool?',
    'Singed my best hood AND beat my chain. Pull up a chair, new Hearth-Keeper.',
  ],
  rivalWon: [
    'Warm tea for the loser? Try matching suits on turn two next round.',
    'The hearth stays mine! Shuffle up and prove that was a warm-up.',
  ],
});

function makePrng(seedValue) {
  let cursor = (seedValue >>> 0) || 1;
  return () => {
    cursor = (cursor + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(cursor ^ (cursor >>> 15), 1 | cursor);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function fisherYates(list, rand) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const pick = Math.floor(rand() * (i + 1));
    [copy[i], copy[pick]] = [copy[pick], copy[i]];
  }
  return copy;
}

export function elementsResonate(a, b) {
  return a === b || a === 'wild' || b === 'wild';
}

export function rivalOf(seat) {
  return seat === 'hero' ? 'rival' : 'hero';
}

function hydrateCard(spec, instanceId) {
  return {
    instanceId,
    id: spec.id,
    name: spec.name,
    element: spec.element,
    tier: spec.tier,
    category: spec.category,
    cost: spec.cost,
    power: spec.power,
    health: spec.health,
    maxHealth: spec.health,
    flags: spec.flags.slice(),
    trigger: spec.trigger ? { ...spec.trigger } : null,
    spell: spec.spell ? { ...spec.spell } : null,
    rules: spec.rules,
    quip: spec.quip,
    motif: spec.motif,
    ready: false,
    fresh: false,
  };
}

function assembleDrawPile(rand, allocId) {
  const raw = fisherYates(DECK_SPECS, rand).map((spec) => hydrateCard(spec, allocId()));
  const openers = [];
  const remainder = [];

  for (const card of raw) {
    if (card.category === 'unit' && card.cost <= 2 && openers.length < 2) {
      openers.push(card);
    } else {
      remainder.push(card);
    }
  }

  const anchorElement = openers[0]?.element;
  if (anchorElement) {
    const matchPos = remainder.findIndex((c) => c.cost <= 2 && elementsResonate(c.element, anchorElement));
    if (matchPos > 0) {
      const [paired] = remainder.splice(matchPos, 1);
      remainder.unshift(paired);
    }
  }

  return [...openers, ...remainder];
}

function createDuelist(label, pile) {
  return {
    label,
    hp: RULES.baseHp,
    hpCap: RULES.baseHp,
    mana: RULES.startMana,
    manaCap: RULES.startMana,
    chainLevel: 0,
    furyUsed: false,
    furyQueued: false,
    exhaustion: 0,
    shiftUnitUsed: false,
    shiftKindleUsed: false,
    drawPile: pile,
    hand: [],
    field: [],
  };
}

export class HearthMatch {
  constructor({ seed = Date.now() } = {}) {
    this.seed = seed;
    this.rand = makePrng(seed);
    let seq = 1;
    const allocId = () => `u${seq++}`;

    this.round = 1;
    this.turnOwner = 'hero';
    this.victor = null;
    this.activeShift = null;
    this.vesperMood = 'calm'; // 'calm' | 'smug' | 'shocked' | 'fury'
    this.feedLine = 'Play a glowing card to seed a suit on the felt.';
    this.tauntLine = this.#pickLine('intro');

    this.metrics = {
      heroPlayed: 0,
      heroDamage: 0,
      foesDefeated: 0,
      heroChains: 0,
      heroPeakChain: 0,
      rivalChains: 0,
      rivalPeakChain: 0,
      heroFuryFired: false,
      rivalFuryFired: false,
      shiftsTriggered: 0,
    };

    this.roster = {
      hero: createDuelist('You', assembleDrawPile(this.rand, allocId)),
      rival: createDuelist('Vesper', assembleDrawPile(this.rand, allocId)),
    };

    for (let i = 0; i < RULES.openingDraw; i += 1) {
      this.pullCard('hero');
      this.pullCard('rival');
    }
  }

  #pickLine(bucket) {
    const pool = BANTER[bucket];
    if (!pool || pool.length === 0) return this.tauntLine;
    return pool[Math.floor(this.rand() * pool.length)];
  }

  #setVesperReaction(bucket, mood = null) {
    this.tauntLine = this.#pickLine(bucket);
    if (mood) {
      this.vesperMood = mood;
    } else if (this.roster.rival.furyUsed && this.roster.rival.hp <= RULES.furyThreshold) {
      this.vesperMood = 'fury';
    }
  }

  seat(who) {
    return this.roster[who];
  }

  activeElements(who) {
    return [...new Set(this.roster[who].field.map((unit) => unit.element))];
  }

  previewChainLevel(who, card) {
    const side = this.roster[who];
    if (side.chainLevel >= RULES.chainLimit || side.field.length === 0) return 0;
    const resonated = side.field.some((ally) => elementsResonate(ally.element, card.element));
    return resonated ? side.chainLevel + 1 : 0;
  }

  legalPlayCheck(who, card) {
    if (this.victor || this.turnOwner !== who) return false;
    const side = this.roster[who];
    if (card.cost > side.mana) return false;
    if (card.category === 'unit') return side.field.length < RULES.fieldLimit;
    if (card.spell) {
      if (card.spell.op === 'bolsterUnit' || card.spell.op === 'bolsterAndPing') {
        return side.field.length > 0;
      }
      if (card.spell.op === 'sweepBoard') {
        return this.roster[rivalOf(who)].field.length > 0;
      }
    }
    return true;
  }

  enumerateSpellTargets(who, card) {
    if (card.category !== 'spell' || !card.spell) return null;
    const foe = rivalOf(who);
    if (card.spell.op === 'blastAny') {
      return [
        { kind: 'hero', seat: foe },
        ...this.roster[foe].field.map((u) => ({ kind: 'unit', seat: foe, instanceId: u.instanceId })),
      ];
    }
    if (card.spell.op === 'bolsterUnit' || card.spell.op === 'bolsterAndPing') {
      return this.roster[who].field.map((u) => ({ kind: 'unit', seat: who, instanceId: u.instanceId }));
    }
    return null;
  }

  enumerateStrikeTargets(who) {
    const foe = rivalOf(who);
    const defenders = this.roster[foe].field;
    const wardens = defenders.filter((u) => u.flags.includes('ward'));
    if (wardens.length > 0) {
      return wardens.map((u) => ({ kind: 'unit', seat: foe, instanceId: u.instanceId }));
    }
    return [
      { kind: 'hero', seat: foe },
      ...defenders.map((u) => ({ kind: 'unit', seat: foe, instanceId: u.instanceId })),
    ];
  }

  unitCanStrike(who, unit) {
    return !this.victor && this.turnOwner === who && unit.ready && unit.power > 0;
  }

  pullCard(who, log = null) {
    const side = this.roster[who];
    if (side.drawPile.length === 0) {
      if (log) {
        side.exhaustion += 1;
        this.#damageHero(who, side.exhaustion, log);
        log.push({ kind: 'exhaustion', seat: who, amount: side.exhaustion });
      }
      return null;
    }
    if (side.hand.length >= RULES.handLimit) return null;
    const card = side.drawPile.shift();
    side.hand.push(card);
    return card;
  }

  #checkOutcome(log) {
    if (this.victor) return;
    if (this.roster.rival.hp <= 0) {
      this.roster.rival.hp = 0;
      this.victor = 'hero';
      const comeback = this.metrics.heroFuryFired;
      this.#setVesperReaction(comeback ? 'heroComeback' : 'heroWon', 'shocked');
      log.push({ kind: 'match-end', victor: 'hero', comeback });
    } else if (this.roster.hero.hp <= 0) {
      this.roster.hero.hp = 0;
      this.victor = 'rival';
      this.#setVesperReaction('rivalWon', 'smug');
      log.push({ kind: 'match-end', victor: 'rival', comeback: false });
    }
  }

  #checkHearthFury(who, log) {
    if (this.victor) return;
    const side = this.roster[who];
    if (side.furyUsed || side.hp <= 0 || side.hp > RULES.furyThreshold) return;

    side.furyUsed = true;
    if (who === 'hero') this.metrics.heroFuryFired = true;
    else this.metrics.rivalFuryFired = true;

    const card = this.pullCard(who);
    if (card) log.push({ kind: 'card-drawn', seat: who, card });

    if (this.turnOwner === who) {
      side.mana = Math.min(RULES.manaCeiling + 3, side.mana + 2);
    } else {
      side.furyQueued = true;
    }

    this.#setVesperReaction(who === 'hero' ? 'heroFury' : 'rivalFury', who === 'rival' ? 'fury' : 'shocked');
    log.push({ kind: 'fury-ignited', seat: who });
  }

  #damageHero(targetSeat, amount, log) {
    const victim = this.roster[targetSeat];
    victim.hp = Math.max(0, victim.hp - amount);
    if (targetSeat === 'rival') this.metrics.heroDamage += amount;
    log.push({ kind: 'hero-hit', seat: targetSeat, amount });
    this.#checkOutcome(log);
    if (!this.victor) {
      this.#checkHearthFury(targetSeat, log);
      if (!victim.furyQueued) {
        if (targetSeat === 'rival' && victim.hp <= 7) {
          this.#setVesperReaction('rivalDanger', 'shocked');
        } else if (targetSeat === 'hero' && victim.hp <= 7) {
          this.#setVesperReaction('heroDanger', 'smug');
        } else if (amount >= 4) {
          this.#setVesperReaction('heavyBlow', targetSeat === 'rival' ? 'shocked' : 'smug');
        }
      }
    }
  }

  #mendHero(who, amount, log) {
    const side = this.roster[who];
    const prior = side.hp;
    side.hp = Math.min(side.hpCap, side.hp + amount);
    const healed = side.hp - prior;
    if (healed > 0) log.push({ kind: 'hero-mend', seat: who, amount: healed });
  }

  #sweepFallen(log) {
    for (const who of ['hero', 'rival']) {
      const lane = this.roster[who].field;
      for (let i = lane.length - 1; i >= 0; i -= 1) {
        if (lane[i].health <= 0) {
          const [gone] = lane.splice(i, 1);
          if (who === 'rival') this.metrics.foesDefeated += 1;
          log.push({ kind: 'unit-fell', seat: who, instanceId: gone.instanceId, name: gone.name });
        }
      }
    }
  }

  commitCard(who, cardId, targetSpec = null) {
    const side = this.roster[who];
    const slot = side.hand.findIndex((c) => c.instanceId === cardId);
    if (slot < 0) return { ok: false, log: [] };

    const card = side.hand[slot];
    if (!this.legalPlayCheck(who, card)) return { ok: false, log: [] };

    const needed = this.enumerateSpellTargets(who, card);
    if (needed && !targetSpec) return { ok: false, log: [] };

    const log = [];
    const nextChain = this.previewChainLevel(who, card);

    side.hand.splice(slot, 1);
    side.mana -= card.cost;
    if (who === 'hero') this.metrics.heroPlayed += 1;

    let chainNote = '';
    if (nextChain > 0) {
      side.chainLevel = nextChain;
      side.mana = Math.min(RULES.manaCeiling + 3, side.mana + 1);
      if (who === 'hero') {
        this.metrics.heroChains += 1;
        this.metrics.heroPeakChain = Math.max(this.metrics.heroPeakChain, nextChain);
        this.#setVesperReaction(
          nextChain === 1 ? 'heroChain1' : nextChain === 2 ? 'heroChain2' : 'heroChain3',
          nextChain >= 3 ? 'shocked' : nextChain === 2 ? 'calm' : null
        );
      } else {
        this.metrics.rivalChains += 1;
        this.metrics.rivalPeakChain = Math.max(this.metrics.rivalPeakChain, nextChain);
        this.#setVesperReaction(nextChain >= 3 ? 'rivalChain3' : 'rivalChain', 'smug');
      }

      if (nextChain >= 2) {
        const resonant = side.field.filter((u) => elementsResonate(u.element, card.element));
        const boosted = resonant[resonant.length - 1] || side.field[0];
        if (boosted) {
          boosted.power += 1;
          boosted.health += 1;
          boosted.maxHealth += 1;
          log.push({ kind: 'unit-boost', seat: who, instanceId: boosted.instanceId, power: 1, health: 1 });
        }
      }

      if (this.activeShift?.id === 'blessing' && !side.shiftKindleUsed && side.field.length > 0) {
        side.shiftKindleUsed = true;
        const sparkTarget = side.field[side.field.length - 1];
        sparkTarget.power += 1;
        log.push({ kind: 'unit-boost', seat: who, instanceId: sparkTarget.instanceId, power: 1, health: 0 });
      }

      if (nextChain >= 3) {
        this.#damageHero(rivalOf(who), 2, log);
      }

      log.push({
        kind: 'chain-fired',
        seat: who,
        element: card.element,
        level: nextChain,
      });

      chainNote =
        nextChain === 1
          ? `Kindle ×1 (${ELEMENTS[card.element].title}): +1 Ember`
          : nextChain === 2
            ? 'Kindle Chain ×2: +1 Ember & +1/+1'
            : 'Kindle Chain ×3: +1 Ember, +1/+1 & 2 Burn';
    }

    const prefix = who === 'hero' ? 'You played' : 'Vesper played';

    if (card.category === 'unit') {
      card.fresh = true;
      let gustNote = '';
      if (this.activeShift?.id === 'gust' && !side.shiftUnitUsed) {
        side.shiftUnitUsed = true;
        if (card.flags.includes('swift')) {
          card.power += 1;
          gustNote = ' · Cinder Gust +1 ATK';
        } else {
          card.flags.push('swift');
          gustNote = ' · Cinder Gust Swift';
        }
      }
      card.ready = card.flags.includes('swift');
      side.field.push(card);
      log.push({ kind: 'unit-summoned', seat: who, card });
      if (gustNote && card.power > 0 && card.flags.includes('swift')) {
        log.push({ kind: 'gust-empowered', seat: who, instanceId: card.instanceId, name: card.name });
      }

      if (who === 'hero' && nextChain === 0) {
        if (side.field.length >= RULES.fieldLimit) {
          this.#setVesperReaction('crowdedFelt', 'shocked');
        } else if (card.flags.includes('ward') && this.rand() < 0.45) {
          this.#setVesperReaction('wardWall', 'calm');
        }
      }

      if (card.trigger) {
        const trig = card.trigger;
        if (trig.op === 'drawCards') {
          const pulled = this.pullCard(who);
          if (pulled) log.push({ kind: 'card-drawn', seat: who, card: pulled });
        } else if (trig.op === 'mendHero') {
          this.#mendHero(who, trig.value, log);
        } else if (trig.op === 'pingRival') {
          this.#damageHero(rivalOf(who), trig.value, log);
        } else if (trig.op === 'fortifyAlly') {
          const peers = side.field.filter((u) => u.instanceId !== card.instanceId);
          const recipient = (peers.length > 0 ? peers : side.field).slice().sort((a, b) => a.health - b.health)[0];
          if (recipient) {
            recipient.health += trig.value;
            recipient.maxHealth += trig.value;
            log.push({ kind: 'unit-boost', seat: who, instanceId: recipient.instanceId, power: 0, health: trig.value });
          }
        }
      }

      this.feedLine = `${prefix} ${card.name} (${card.power}/${card.health})${gustNote}${chainNote ? ` · ${chainNote}` : ''}.`;
    } else {
      log.push({ kind: 'spell-cast', seat: who, card, target: targetSpec });
      const sp = card.spell;

      if (sp.op === 'blastAny') {
        if (targetSpec.kind === 'hero') {
          this.#damageHero(targetSpec.seat, sp.value, log);
          this.feedLine = `${prefix} ${card.name} for ${sp.value} damage.`;
        } else {
          const foeLane = this.roster[targetSpec.seat].field;
          const unit = foeLane.find((u) => u.instanceId === targetSpec.instanceId);
          if (unit) {
            unit.health -= sp.value;
            if (targetSpec.seat === 'rival') this.metrics.heroDamage += sp.value;
            log.push({ kind: 'unit-hit', seat: targetSpec.seat, instanceId: unit.instanceId, amount: sp.value });
            this.feedLine = `${prefix} ${card.name}, striking ${unit.name} for ${sp.value}.`;
            this.#sweepFallen(log);
          }
        }
        if (sp.fortify && side.field.length > 0) {
          const lowest = side.field.slice().sort((a, b) => a.health - b.health)[0];
          lowest.health += sp.fortify;
          lowest.maxHealth += sp.fortify;
          log.push({ kind: 'unit-boost', seat: who, instanceId: lowest.instanceId, power: 0, health: sp.fortify });
        }
      } else if (sp.op === 'mendHero') {
        this.#mendHero(who, sp.value, log);
        if (sp.draw) {
          const pulled = this.pullCard(who);
          if (pulled) log.push({ kind: 'card-drawn', seat: who, card: pulled });
        }
        this.feedLine = `${prefix} ${card.name}, restoring ${sp.value} life.`;
      } else if (sp.op === 'bolsterUnit') {
        const ally = side.field.find((u) => u.instanceId === targetSpec.instanceId);
        if (ally) {
          ally.power += sp.power;
          ally.health += sp.health;
          ally.maxHealth += sp.health;
          log.push({ kind: 'unit-boost', seat: who, instanceId: ally.instanceId, power: sp.power, health: sp.health });
          this.feedLine = `${prefix} ${card.name} on ${ally.name} (+${sp.power}/+${sp.health}).`;
        }
      } else if (sp.op === 'bolsterAndPing') {
        const ally = side.field.find((u) => u.instanceId === targetSpec.instanceId);
        if (ally) {
          ally.power += sp.power;
          ally.health += sp.health;
          ally.maxHealth += sp.health;
          log.push({ kind: 'unit-boost', seat: who, instanceId: ally.instanceId, power: sp.power, health: sp.health });
        }
        this.#damageHero(rivalOf(who), sp.ping, log);
        this.feedLine = `${prefix} ${card.name} (+${sp.power}/+${sp.health} & ${sp.ping} ping).`;
      } else if (sp.op === 'cantrip') {
        const pulled = this.pullCard(who);
        if (pulled) log.push({ kind: 'card-drawn', seat: who, card: pulled });
        this.feedLine = `${prefix} ${card.name}, drawing 1 card.`;
      } else if (sp.op === 'sweepBoard') {
        const foe = rivalOf(who);
        for (const unit of this.roster[foe].field) {
          unit.health -= sp.value;
          if (foe === 'rival') this.metrics.heroDamage += sp.value;
          log.push({ kind: 'unit-hit', seat: foe, instanceId: unit.instanceId, amount: sp.value });
        }
        this.feedLine = `${prefix} ${card.name}, sweeping enemy units for ${sp.value}.`;
        this.#sweepFallen(log);
      }

      if (chainNote) this.feedLine += ` ${chainNote}.`;
    }

    return { ok: true, log };
  }

  resolveStrike(who, attackerId, targetSpec) {
    if (this.victor || this.turnOwner !== who) return { ok: false, log: [] };
    const attacker = this.roster[who].field.find((u) => u.instanceId === attackerId);
    if (!attacker || !this.unitCanStrike(who, attacker)) return { ok: false, log: [] };

    const allowed = this.enumerateStrikeTargets(who);
    const legal = allowed.some(
      (t) =>
        t.kind === targetSpec.kind &&
        t.seat === targetSpec.seat &&
        (t.kind === 'hero' || t.instanceId === targetSpec.instanceId)
    );
    if (!legal) return { ok: false, log: [] };

    const log = [];
    attacker.ready = false;
    log.push({ kind: 'strike', seat: who, attackerId, target: targetSpec });

    if (targetSpec.kind === 'hero') {
      this.#damageHero(targetSpec.seat, attacker.power, log);
      this.feedLine = `${attacker.name} struck ${targetSpec.seat === 'rival' ? 'Vesper' : 'you'} for ${attacker.power}.`;
    } else {
      const defender = this.roster[targetSpec.seat].field.find((u) => u.instanceId === targetSpec.instanceId);
      if (defender) {
        defender.health -= attacker.power;
        attacker.health -= defender.power;
        if (targetSpec.seat === 'rival') this.metrics.heroDamage += attacker.power;
        log.push({ kind: 'unit-hit', seat: targetSpec.seat, instanceId: defender.instanceId, amount: attacker.power });
        if (defender.power > 0) {
          log.push({ kind: 'unit-hit', seat: who, instanceId: attacker.instanceId, amount: defender.power });
        }
        this.feedLine = `${attacker.name} clashed with ${defender.name} (${attacker.power} vs ${defender.power}).`;
        this.#sweepFallen(log);
      }
    }

    return { ok: true, log };
  }

  #resolveRoundShift(log) {
    // Symmetric Hearth Shift triggers on odd rounds starting at Turn 3 (3, 5, 7, 9...)
    if (this.round >= 3 && this.round % 2 === 1) {
      const idx = Math.floor((this.round - 3) / 2) % SHIFT_CYCLE.length;
      const shiftId = SHIFT_CYCLE[idx];
      this.activeShift = HEARTH_SHIFTS[shiftId];
      this.roster.hero.shiftUnitUsed = false;
      this.roster.rival.shiftUnitUsed = false;
      this.roster.hero.shiftKindleUsed = false;
      this.roster.rival.shiftKindleUsed = false;
      this.metrics.shiftsTriggered += 1;

      const banterKey =
        shiftId === 'surge' ? 'hearthSurge' : shiftId === 'gust' ? 'cinderGust' : 'hearthBlessing';
      this.#setVesperReaction(banterKey, 'smug');
      log.push({ kind: 'hearth-shift', shift: this.activeShift, round: this.round });
    } else {
      this.activeShift = null;
    }
  }

  advanceTurn(nextSeat) {
    if (this.victor) return [];
    const log = [];
    this.turnOwner = nextSeat;
    if (nextSeat === 'hero') {
      this.round += 1;
      this.#resolveRoundShift(log);
    }

    const side = this.roster[nextSeat];
    if (this.round > 1) {
      side.manaCap = Math.min(RULES.manaCeiling, side.manaCap + 1);
    }
    side.mana = side.manaCap;

    if (this.activeShift?.id === 'surge') {
      side.mana = Math.min(RULES.manaCeiling + 3, side.mana + 1);
    } else if (this.activeShift?.id === 'blessing') {
      this.#mendHero(nextSeat, 2, log);
    }

    if (side.furyQueued) {
      side.furyQueued = false;
      side.mana = Math.min(RULES.manaCeiling + 3, side.mana + 2);
      log.push({ kind: 'fury-mana', seat: nextSeat, amount: 2 });
    }

    this.roster.hero.chainLevel = 0;
    this.roster.rival.chainLevel = 0;

    for (const unit of side.field) {
      unit.ready = true;
      unit.fresh = false;
    }

    const pulled = this.pullCard(nextSeat, log);
    if (pulled) log.push({ kind: 'card-drawn', seat: nextSeat, card: pulled });

    log.push({ kind: 'turn-began', seat: nextSeat, round: this.round, mana: side.mana });
    const shiftSuffix = this.activeShift ? ` · ${this.activeShift.title}` : '';
    this.feedLine =
      nextSeat === 'hero'
        ? `Turn ${this.round} · ${side.mana} Embers ready${shiftSuffix}.`
        : `Vesper's turn (${side.mana} Embers${shiftSuffix}).`;

    return log;
  }

  /**
   * Tactical decision policy prioritizing lethal, suit-seeding, Kindle Chains x1->x3,
   * Hearth Shift opportunities, efficient spell removal, and favorable board trades.
   */
  computeRivalMove(who = 'rival', acuity = 0.80) {
    if (this.victor || this.turnOwner !== who) return { action: 'pass' };

    const foeSeat = rivalOf(who);
    const mine = this.roster[who];
    const theirs = this.roster[foeSeat];

    const readyUnits = mine.field.filter((u) => this.unitCanStrike(who, u));
    const foeWards = theirs.field.filter((u) => u.flags.includes('ward'));

    // Check lethal on board
    if (readyUnits.length > 0 && foeWards.length === 0) {
      const boardDamage = readyUnits.reduce((acc, u) => acc + u.power, 0);
      if (boardDamage >= theirs.hp) {
        return {
          action: 'strike',
          unitId: readyUnits[0].instanceId,
          target: { kind: 'hero', seat: foeSeat },
        };
      }
    }

    // Check direct spell lethal
    const candidates = mine.hand.filter((c) => this.legalPlayCheck(who, c));
    const finisher = candidates.find(
      (c) =>
        c.spell &&
        ((c.spell.op === 'blastAny' && c.spell.value >= theirs.hp) ||
          (c.spell.op === 'bolsterAndPing' && c.spell.ping >= theirs.hp))
    );
    if (finisher) {
      const target =
        finisher.spell.op === 'bolsterAndPing'
          ? { kind: 'unit', seat: who, instanceId: mine.field[0].instanceId }
          : { kind: 'hero', seat: foeSeat };
      return { action: 'play', cardId: finisher.instanceId, target };
    }

    // Score playable cards (heavily favoring Kindle Chain builders & chain extenders)
    if (candidates.length > 0) {
      const jitter = Math.max(0.2, (1 - acuity) * 4.2);
      const ranked = candidates
        .map((card) => {
          let weight = card.cost * 1.65;
          const chainTier = this.previewChainLevel(who, card);
          if (chainTier > 0) {
            weight += 3.6 + chainTier * 1.9 + (card.cost <= 1 ? 1.4 : 0);
          }

          if (card.category === 'unit') {
            weight += card.power * 1.2 + card.health * 0.75;
            if (card.flags.includes('swift')) weight += 1.4;
            if (this.activeShift?.id === 'gust' && !mine.shiftUnitUsed) weight += 1.5;
            if (card.flags.includes('ward') && mine.hp <= 13) weight += 2.2;
            if (card.trigger?.op === 'drawCards') weight += 2.0;
            if (card.trigger?.op === 'pingRival') weight += 1.3;
            if (card.trigger?.op === 'fortifyAlly' && mine.field.length > 0) weight += 1.5;
            if (card.trigger?.op === 'mendHero' && mine.hp <= 15) weight += 1.6;

            if (chainTier === 0) {
              const chainPeers = mine.hand.filter(
                (other) =>
                  other.instanceId !== card.instanceId &&
                  elementsResonate(card.element, other.element) &&
                  other.cost <= mine.mana - card.cost + 1
              ).length;
              if (chainPeers > 0) weight += 3.2 + chainPeers * 1.1;
            }
          } else if (card.spell.op === 'mendHero') {
            weight += mine.hp <= 13 ? 5.6 : 1.7;
          } else if (card.spell.op === 'cantrip') {
            weight += 2.8 + (chainTier > 0 ? 1.8 : 0);
          } else if (card.spell.op === 'sweepBoard') {
            const kills = theirs.field.filter((u) => u.health <= card.spell.value).length;
            weight += theirs.field.length * 2.4 + kills * 2.9;
          } else if (card.spell.op === 'blastAny') {
            const lethalUnit = theirs.field.some((u) => u.health <= card.spell.value);
            weight += (lethalUnit ? 5.1 : 3.0) + (card.spell.fortify && mine.field.length > 0 ? 1.2 : 0);
          } else if (card.spell.op === 'bolsterUnit' || card.spell.op === 'bolsterAndPing') {
            weight += mine.field.length > 0 ? 4.5 : -10;
          }

          return { card, weight: weight + this.rand() * jitter };
        })
        .sort((a, b) => b.weight - a.weight);

      const best = ranked[0].card;
      const wasteHeal =
        best.spell?.op === 'mendHero' && mine.hp >= 18 && mine.hand.length >= 6 && ranked.length === 1;

      if (!wasteHeal) {
        let target = null;
        if (best.spell) {
          if (best.spell.op === 'blastAny') {
            const kills = theirs.field
              .filter((u) => u.health <= best.spell.value)
              .sort((a, b) => b.power * 2 + b.health - (a.power * 2 + a.health));
            target =
              kills.length > 0 && this.rand() < 0.85
                ? { kind: 'unit', seat: foeSeat, instanceId: kills[0].instanceId }
                : { kind: 'hero', seat: foeSeat };
          } else if (best.spell.op === 'bolsterUnit' || best.spell.op === 'bolsterAndPing') {
            const topAlly = mine.field
              .slice()
              .sort(
                (a, b) =>
                  (b.ready ? 4 : 0) +
                  (b.flags.includes('ward') ? 2 : 0) +
                  b.health -
                  ((a.ready ? 4 : 0) + (a.flags.includes('ward') ? 2 : 0) + a.health)
              )[0];
            target = { kind: 'unit', seat: who, instanceId: topAlly.instanceId };
          }
        }
        return { action: 'play', cardId: best.instanceId, target };
      }
    }

    // Combat strikes
    if (readyUnits.length > 0) {
      const striker = readyUnits[0];
      const options = this.enumerateStrikeTargets(who);
      const unitOptions = options.filter((t) => t.kind === 'unit');

      if (foeWards.length > 0) {
        const chosenWard = unitOptions
          .map((t) => ({ t, u: theirs.field.find((c) => c.instanceId === t.instanceId) }))
          .sort(
            (a, b) =>
              (striker.power >= b.u.health ? 10 : 0) +
              b.u.power -
              ((striker.power >= a.u.health ? 10 : 0) + a.u.power)
          )[0];
        return { action: 'strike', unitId: striker.instanceId, target: chosenWard.t };
      }

      const cleanTrade = unitOptions
        .map((t) => ({ t, u: theirs.field.find((c) => c.instanceId === t.instanceId) }))
        .filter(({ u }) => u && striker.power >= u.health && u.power < striker.health)
        .sort((a, b) => b.u.power - a.u.power)[0];
      if (cleanTrade && this.rand() < acuity) {
        return { action: 'strike', unitId: striker.instanceId, target: cleanTrade.t };
      }

      const urgentTrade = unitOptions
        .map((t) => ({ t, u: theirs.field.find((c) => c.instanceId === t.instanceId) }))
        .filter(({ u }) => u && u.power >= 4 && striker.power >= u.health && (mine.hp <= 12 || u.power > striker.power))
        .sort((a, b) => b.u.power - a.u.power)[0];
      if (urgentTrade && this.rand() < acuity) {
        return { action: 'strike', unitId: striker.instanceId, target: urgentTrade.t };
      }

      return {
        action: 'strike',
        unitId: striker.instanceId,
        target: { kind: 'hero', seat: foeSeat },
      };
    }

    return { action: 'pass' };
  }
}

export function beginDuel(opts = {}) {
  return new HearthMatch(opts);
}
