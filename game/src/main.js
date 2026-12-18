/**
 * Ember Duel — Class-based tabletop UI controller, particle & floater VFX,
 * pointer parallax, 5-second animated title hook, Hearth Shift HUD, and input router.
 */

import {
  CARD_INDEX,
  SUIT_THEME,
  cardPictureSvg,
  duelistMedallionSvg,
  rarityIconSvg,
  suitIconSvg,
  uiGlyphSvg,
  vesperPortraitSvg,
} from './cards.js';
import { CONFIG, startDuelSession } from './engine.js';
import { AudioRig } from './audio.js';

const $ = (id) => document.getElementById(id);

function suitVars(suitKey) {
  const t = SUIT_THEME[suitKey] || SUIT_THEME.flame;
  return `--c-ink:${t.ink};--c-deep:${t.deep};--c-wash:${t.wash};--c-stock:${t.stock};--c-border:${t.border}`;
}

class EmberDuelController {
  constructor() {
    this.audio = new AudioRig();
    this.session = startDuelSession();
    this.view = 'title'; // 'title' | 'play' | 'end'
    this.rulesOpen = false;
    this.aiBusy = false;

    this.pickedHandUid = null;
    this.pickedUnitUid = null;
    this.enteringUids = new Set();
    this.hurtUids = new Set();
    this.buffUids = new Set();
    this.lungingUid = null;

    this.prevQuip = '';
    this.prevMood = '';
    this.confettiReady = false;
    this.bannerClock = null;
    this.clocks = [];

    this.dom = this._bindDom();
    this._setupStageParticles();
    this._setupParallax();
    this._renderTitleStage();
    this._attachListeners();
    this.dom.playerAvatar.innerHTML = duelistMedallionSvg('player');
    this.dom.rivalAvatar.innerHTML = duelistMedallionSvg('rival', 'calm');
    this.paint();
  }

  _bindDom() {
    return {
      stage: $('duel-stage'),
      stageEmbers: $('stage-embers'),
      titleScreen: $('screen-title'),
      titleSparks: $('title-sparks'),
      alcoveSparks: $('alcove-sparks'),
      titlePortrait: $('title-portrait'),
      heroCardStage: $('hero-card-stage'),
      endScreen: $('screen-end'),
      confettiBin: $('confetti-bin'),
      endPortrait: $('end-portrait'),
      endQuote: $('end-quote'),
      endKicker: $('end-kicker'),
      endHeading: $('end-heading'),
      endLead: $('end-lead'),
      endMetrics: $('end-metrics'),
      rulesScreen: $('screen-rules'),

      rivalPlate: $('rival-plate'),
      rivalAvatar: $('rival-avatar'),
      rivalHp: $('rival-hp'),
      rivalHpBar: $('rival-hp-bar'),
      rivalEmbers: $('rival-embers'),
      rivalDeck: $('rival-deck'),
      rivalFury: $('rival-fury'),
      rivalChain: $('rival-chain'),
      speechBox: $('speech-box'),
      speechCopy: $('speech-copy'),
      rivalHand: $('rival-hand'),
      rivalHandLabel: $('rival-hand-label'),
      rivalLane: $('rival-lane'),

      playerPlate: $('player-plate'),
      playerAvatar: $('player-avatar'),
      playerHp: $('player-hp'),
      playerHpBar: $('player-hp-bar'),
      playerDeck: $('player-deck'),
      playerFury: $('player-fury'),
      playerSuits: $('player-suits'),
      playerEmbers: $('player-embers'),
      playerEmberNum: $('player-ember-num'),
      chainMeter: $('chain-meter'),
      chainHint: $('chain-hint'),
      tiers: [$('tier-1'), $('tier-2'), $('tier-3')],
      playerLane: $('player-lane'),
      playerHand: $('player-hand'),

      turnPill: $('turn-pill'),
      guideStrip: $('guide-strip'),
      steps: [$('step-1'), $('step-2'), $('step-3')],
      aimBanner: $('aim-banner'),
      weatherPill: $('weather-pill'),
      weatherIcon: $('weather-icon'),
      weatherLabel: $('weather-label'),
      feedLine: $('feed-line'),
      activeChain: $('active-chain'),
      activeChainLabel: $('active-chain-label'),

      btnEndTurn: $('btn-end-turn'),
      btnMute: $('btn-mute'),
      btnRules: $('btn-rules'),
      btnReset: $('btn-reset'),
      btnPlay: $('btn-play'),
      btnRematch: $('btn-rematch'),
      btnCloseRules: $('btn-close-rules'),

      clashBanner: $('clash-banner'),
      clashKicker: $('clash-kicker'),
      clashTitle: $('clash-title'),
      fxLayer: $('fx-layer'),
      popLayer: $('pop-layer'),
    };
  }

  _later(fn, ms) {
    const id = window.setTimeout(() => {
      this.clocks = this.clocks.filter((c) => c !== id);
      fn();
    }, ms);
    this.clocks.push(id);
    return id;
  }

  _clearClocks() {
    for (const id of this.clocks) window.clearTimeout(id);
    this.clocks = [];
    if (this.bannerClock) {
      window.clearTimeout(this.bannerClock);
      this.bannerClock = null;
    }
  }

  _dropSelection() {
    this.pickedHandUid = null;
    this.pickedUnitUid = null;
  }

  _setupStageParticles() {
    const feltDots = [];
    for (let i = 0; i < 20; i += 1) {
      const left = ((i * 5.2 + 3) % 96).toFixed(1);
      const sz = (3 + (i % 4) * 1.35).toFixed(1);
      const dur = (5.6 + (i % 5) * 1.25).toFixed(1);
      const del = (-(i * 0.72)).toFixed(1);
      const dx = (i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 10);
      feltDots.push(`<span class="ember-dot" style="left:${left}%;--sz:${sz}px;--dur:${dur}s;--del:${del}s;--dx:${dx}px"></span>`);
    }
    this.dom.stageEmbers.innerHTML = feltDots.join('');

    const titleDots = [];
    for (let i = 0; i < 34; i += 1) {
      const left = ((i * 2.95 + 1.5) % 97).toFixed(1);
      const sz = (5 + (i % 4) * 2.2).toFixed(1);
      const dur = (4.0 + (i % 5) * 0.85).toFixed(1);
      const del = (-(i * 0.34)).toFixed(2);
      const dx = (i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14);
      titleDots.push(`<span class="bg-ember" style="left:${left}%;--sz:${sz}px;--dur:${dur}s;--del:${del}s;--dx:${dx}px"></span>`);
    }
    this.dom.titleSparks.innerHTML = titleDots.join('');

    const alcoveDots = [];
    for (let i = 0; i < 12; i += 1) {
      const left = (8 + ((i * 7.8) % 84)).toFixed(1);
      const sz = (3.5 + (i % 3) * 1.4).toFixed(1);
      const dur = (3.4 + (i % 4) * 0.7).toFixed(1);
      const del = (-(i * 0.35)).toFixed(2);
      const dx = (i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 7);
      alcoveDots.push(`<span class="alcove-dot" style="left:${left}%;--sz:${sz}px;--dur:${dur}s;--del:${del}s;--dx:${dx}px"></span>`);
    }
    this.dom.alcoveSparks.innerHTML = alcoveDots.join('');
  }

  _setupParallax() {
    window.addEventListener(
      'pointermove',
      (ev) => {
        const nx = ev.clientX / Math.max(1, window.innerWidth) - 0.5;
        const ny = ev.clientY / Math.max(1, window.innerHeight) - 0.5;
        this.dom.stage.style.setProperty('--shift-x', `${(-nx * 14).toFixed(1)}px`);
        this.dom.stage.style.setProperty('--shift-y', `${(-ny * 10).toFixed(1)}px`);
      },
      { passive: true }
    );
  }

  _renderTitleStage() {
    this.dom.titlePortrait.innerHTML = vesperPortraitSvg('title');
    const showcase = [
      { card: CARD_INDEX['ember-drake'], rot: -5.5, dy: 4, del: 0, sway: -1.6, mid: false },
      { card: CARD_INDEX['cinder-owl'], rot: 0, dy: -6, del: 0.45, sway: 1.8, mid: true },
      { card: CARD_INDEX['thorn-warden'], rot: 5.5, dy: 4, del: 0.9, sway: 1.6, mid: false },
    ].filter((row) => row.card);

    const glints = [
      [10, 18, 0],
      [28, 82, 0.7],
      [72, 14, 1.2],
      [90, 78, 0.4],
      [50, 90, 1.5],
    ]
      .map(([x, y, d]) => `<span class="stage-glint" style="left:${x}%;top:${y}%;animation-delay:${d}s"></span>`)
      .join('');

    this.dom.heroCardStage.innerHTML =
      glints +
      showcase
        .map(
          ({ card, rot, dy, del, sway, mid }) => `
        <div class="demo-card ${mid ? 'is-mid' : ''}" style="${suitVars(card.suit)};--rot:${rot}deg;--dy:${dy}px;--del:${del}s;--sway:${sway}deg">
          <div class="c-header">
            <span class="c-name">${card.name}</span>
            <span class="c-suit">${suitIconSvg(card.suit, 12)}</span>
          </div>
          <div class="c-art">${cardPictureSvg(card)}</div>
          <div class="c-gem-row"><span class="c-gem">${rarityIconSvg(card.rarity)}</span></div>
          <div class="c-stats">
            <span class="stat-box stat-atk">${uiGlyphSvg('sword', 11)}<span>${card.atk}</span></span>
            <span class="stat-box stat-hp">${uiGlyphSvg('heart', 11)}<span>${card.hp}</span></span>
          </div>
        </div>
      `
        )
        .join('');
  }

  _setConfetti(enabled) {
    if (!enabled) {
      this.dom.confettiBin.innerHTML = '';
      this.confettiReady = false;
      return;
    }
    if (this.confettiReady) return;
    this.confettiReady = true;
    const colors = ['#ffd666', '#f26d2b', '#ff9b3d', '#58c98a', '#fff0b3', '#e04826'];
    const parts = [];
    for (let i = 0; i < 38; i += 1) {
      const left = ((i * 2.65 + (i % 3) * 0.9) % 98).toFixed(1);
      const w = 6 + (i % 4) * 2;
      const h = 10 + (i % 3) * 4;
      const dur = (3.2 + (i % 5) * 0.65).toFixed(2);
      const del = (-(i * 0.14)).toFixed(2);
      const dx = (i % 2 === 0 ? 1 : -1) * (34 + (i % 4) * 24);
      const spin = (i % 2 === 0 ? 1 : -1) * (240 + (i % 4) * 90);
      parts.push(
        `<span class="confetti-piece" style="left:${left}%;--w:${w}px;--h:${h}px;--dur:${dur}s;--del:${del}s;--dx:${dx}px;--spin:${spin}deg;--col:${colors[i % colors.length]}"></span>`
      );
    }
    this.dom.confettiBin.innerHTML = parts.join('');
  }

  startMatch(customSeed) {
    this._clearClocks();
    const paramSeed = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('seed') : null;
    const chosen = customSeed !== undefined ? customSeed : paramSeed ? Number(paramSeed) : undefined;
    this.session = startDuelSession(chosen !== undefined && Number.isFinite(chosen) ? { seed: chosen } : {});
    this.view = 'play';
    this.aiBusy = false;
    this.rulesOpen = false;
    this.enteringUids.clear();
    this.hurtUids.clear();
    this.buffUids.clear();
    this.lungingUid = null;
    this.prevQuip = '';
    this.prevMood = '';
    this._setConfetti(false);
    this._dropSelection();
    this.dom.clashBanner.hidden = true;
    this.dom.stage.classList.remove('banner-up');
    this.audio.playCardSlam();
    this.paint();
  }

  _shakeStage(heavy = false) {
    const cls = heavy ? 'fx-quake' : 'fx-shake';
    this.dom.stage.classList.remove('fx-shake', 'fx-quake');
    void this.dom.stage.offsetWidth;
    this.dom.stage.classList.add(cls);
    this._later(() => this.dom.stage.classList.remove(cls), heavy ? 440 : 350);
  }

  _bumpPlate(side) {
    const node = side === 'player' ? this.dom.playerPlate : this.dom.rivalPlate;
    node.classList.remove('fx-bump');
    void node.offsetWidth;
    node.classList.add('fx-bump');
    this._later(() => node.classList.remove('fx-bump'), 360);
  }

  _flashBanner(kicker, title, { ai = false, fury = false, shift = false, ms = 1500 } = {}) {
    if (this.bannerClock) window.clearTimeout(this.bannerClock);
    this.dom.clashKicker.textContent = kicker;
    this.dom.clashTitle.textContent = title;
    this.dom.clashBanner.classList.toggle('is-ai', ai);
    this.dom.clashBanner.classList.toggle('is-fury', fury);
    this.dom.clashBanner.classList.toggle('is-shift', shift);
    this.dom.clashBanner.hidden = false;
    this.dom.stage.classList.add('banner-up');
    this.dom.clashBanner.style.animation = 'none';
    void this.dom.clashBanner.offsetWidth;
    this.dom.clashBanner.style.animation = '';
    this.bannerClock = window.setTimeout(() => {
      this.dom.clashBanner.hidden = true;
      this.dom.stage.classList.remove('banner-up');
      this.bannerClock = null;
    }, ms);
  }

  _pointOf(node, yRatio = 0.45) {
    if (!node) return null;
    const r = node.getBoundingClientRect();
    const base = this.dom.stage.getBoundingClientRect();
    return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height * yRatio };
  }

  _burstSparks(x, y, count = 12) {
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('div');
      dot.className = 'fx-spark';
      const theta = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.175);
      const dist = 36 + Math.random() * 48;
      const sz = 6 + Math.random() * 5;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.setProperty('--sz', `${sz.toFixed(1)}px`);
      dot.style.setProperty('--dx', `${(Math.cos(theta) * dist).toFixed(1)}px`);
      dot.style.setProperty('--dy', `${(Math.sin(theta) * dist).toFixed(1)}px`);
      this.dom.fxLayer.appendChild(dot);
      this._later(() => dot.remove(), 700);
    }
  }

  _expandRing(x, y, color = '#ffb84d') {
    const ring = document.createElement('div');
    ring.className = 'fx-ring';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    ring.style.setProperty('--ring', color);
    this.dom.fxLayer.appendChild(ring);
    this._later(() => ring.remove(), 540);
  }

  _popAt(x, y, text, style = 'dmg') {
    const tag = document.createElement('div');
    tag.className = `pop-tag pop-${style}`;
    tag.textContent = text;
    const rot = style === 'heavy' ? -4 : style === 'dmg' ? 3 : 0;
    tag.style.left = `${x}px`;
    tag.style.top = `${y}px`;
    tag.style.setProperty('--rot', `${rot}deg`);
    this.dom.popLayer.appendChild(tag);
    this._later(() => tag.remove(), 1060);
  }

  _snapshotUnits() {
    const coords = new Map();
    const base = this.dom.stage.getBoundingClientRect();
    document.querySelectorAll('[data-unit-uid]').forEach((node) => {
      const r = node.getBoundingClientRect();
      coords.set(node.dataset.unitUid, {
        x: r.left - base.left + r.width / 2,
        y: r.top - base.top + r.height * 0.22,
      });
    });
    return coords;
  }

  _unitNode(uid) {
    return document.querySelector(`[data-unit-uid="${uid}"]`);
  }

  _applyEvents(events, savedPos = null) {
    for (const ev of events) {
      if (ev.type === 'shift') {
        this.audio.playShift();
        this._flashBanner(ev.shift.kicker, ev.shift.headline, { shift: true, ms: 1650 });
        const mid = this._pointOf(this.dom.stage, 0.45);
        if (mid) {
          this._burstSparks(mid.x, mid.y, 14);
          this._expandRing(mid.x, mid.y, '#f5c75d');
        }
      } else if (ev.type === 'summon') {
        this.enteringUids.add(ev.card.uid);
        this.audio.playCardSlam();
        this._later(() => this.enteringUids.delete(ev.card.uid), 440);
        this._later(() => {
          const p = this._pointOf(this._unitNode(ev.card.uid), 0.5);
          if (p) {
            this._expandRing(p.x, p.y, (SUIT_THEME[ev.card.suit] || SUIT_THEME.flame).vivid);
            this._burstSparks(p.x, p.y, 8);
          }
        }, 20);
      } else if (ev.type === 'gust-boost') {
        this._later(() => {
          const p = this._pointOf(this._unitNode(ev.uid), 0.08);
          if (p) this._popAt(p.x, p.y, 'SWIFT!', 'note');
        }, 60);
      } else if (ev.type === 'spell') {
        this.audio.playSpellCast();
        const col = (SUIT_THEME[ev.card.suit] || SUIT_THEME.flame).vivid;
        if (ev.card.cast?.type === 'sweep') {
          const lane = ev.side === 'player' ? this.dom.rivalLane : this.dom.playerLane;
          lane.classList.remove('fx-sweep');
          void lane.offsetWidth;
          lane.classList.add('fx-sweep');
          this._later(() => lane.classList.remove('fx-sweep'), 440);
          const p = this._pointOf(lane, 0.5);
          if (p) this._expandRing(p.x, p.y, col);
        } else if (ev.target) {
          const p =
            ev.target.kind === 'face'
              ? this._pointOf(ev.target.side === 'ai' ? this.dom.rivalPlate : this.dom.playerPlate, 0.5)
              : savedPos?.get(ev.target.uid) || this._pointOf(this._unitNode(ev.target.uid), 0.5);
          if (p) {
            this._expandRing(p.x, p.y, col);
            this._burstSparks(p.x, p.y, 10);
          }
        }
      } else if (ev.type === 'chain') {
        this.audio.playChain(ev.tier);
        const suitName = (SUIT_THEME[ev.suit] || SUIT_THEME.flame).name;
        const lanePos = this._pointOf(ev.side === 'player' ? this.dom.playerLane : this.dom.rivalLane, 0.5);
        if (lanePos) {
          this._burstSparks(lanePos.x, lanePos.y, 12 + ev.tier * 6);
          this._expandRing(lanePos.x, lanePos.y, '#ffb84d');
        }
        const kicker = ev.side === 'player' ? `${suitName} Resonance` : `Vesper · ${suitName}`;
        const headline =
          ev.tier === 1
            ? 'KINDLE ×1 · +1 EMBER'
            : ev.tier === 2
              ? 'KINDLE CHAIN ×2 · +1/+1'
              : 'KINDLE CHAIN ×3 · 2 BURN!';
        this._flashBanner(kicker, headline, { ai: ev.side === 'ai', ms: 1550 });
        if (ev.tier >= 3) this._shakeStage(true);
      } else if (ev.type === 'fury') {
        this.audio.playFury();
        const p = this._pointOf(ev.side === 'player' ? this.dom.playerPlate : this.dom.rivalPlate, 0.5);
        if (p) {
          this._burstSparks(p.x, p.y, 18);
          this._expandRing(p.x, p.y, '#ffcf5c');
        }
        this._flashBanner(
          ev.side === 'player' ? 'Comeback Spark' : 'Rival Comeback',
          ev.side === 'player' ? 'HEARTH FURY · +2 EMBERS & DRAW' : 'VESPER FURY · +2 EMBERS & DRAW',
          { ai: ev.side === 'ai', fury: true, ms: 1600 }
        );
        this._shakeStage(true);
      } else if (ev.type === 'attack') {
        this.audio.playSwing();
      } else if (ev.type === 'face-damage') {
        const heavy = ev.amount >= 4;
        this.audio.playHit(heavy);
        this._bumpPlate(ev.side);
        const p = this._pointOf(ev.side === 'player' ? this.dom.playerPlate : this.dom.rivalPlate, ev.side === 'ai' ? 0.5 : 0.15);
        if (p) {
          this._popAt(p.x + (ev.side === 'ai' ? 110 : 120), p.y + (ev.side === 'ai' ? 28 : -22), heavy ? `-${ev.amount}!` : `-${ev.amount}`, heavy ? 'heavy' : 'dmg');
          if (heavy) this._burstSparks(p.x, p.y, 14);
        }
        if (heavy) this._shakeStage(ev.amount >= 5);
      } else if (ev.type === 'unit-damage') {
        const heavy = ev.amount >= 4;
        this.audio.playHit(heavy);
        this.hurtUids.add(ev.uid);
        this._later(() => this.hurtUids.delete(ev.uid), 340);
        const p = savedPos?.get(ev.uid) || this._pointOf(this._unitNode(ev.uid), 0.18);
        if (p) {
          this._popAt(p.x, p.y, heavy ? `-${ev.amount}!` : `-${ev.amount}`, heavy ? 'heavy' : 'dmg');
          if (heavy) this._burstSparks(p.x, p.y, 10);
        }
        if (heavy) this._shakeStage(false);
      } else if (ev.type === 'face-heal') {
        this.audio.playHeal();
        this._bumpPlate(ev.side);
        const p = this._pointOf(ev.side === 'player' ? this.dom.playerPlate : this.dom.rivalPlate, ev.side === 'ai' ? 0.5 : 0.15);
        if (p) this._popAt(p.x + 110, p.y + (ev.side === 'ai' ? 24 : -20), `+${ev.amount} HP`, 'heal');
      } else if (ev.type === 'unit-buff') {
        this.audio.playHeal();
        this.buffUids.add(ev.uid);
        this._later(() => this.buffUids.delete(ev.uid), 440);
        const text = ev.atk > 0 && ev.hp > 0 ? `+${ev.atk}/+${ev.hp}` : ev.atk > 0 ? `+${ev.atk} ATK` : `+0/+${ev.hp}`;
        const saved = savedPos?.get(ev.uid);
        const p = saved ? { x: saved.x, y: saved.y - 42 } : this._pointOf(this._unitNode(ev.uid), -0.06);
        if (p) this._popAt(p.x, p.y, text, 'buff');
      } else if (ev.type === 'game-over') {
        this.aiBusy = false;
        this._dropSelection();
        this._later(() => {
          this.view = 'end';
          if (ev.winner === 'player') {
            this.audio.playVictory();
            this._setConfetti(true);
          } else {
            this.audio.playDefeat();
            this._setConfetti(false);
          }
          this.paint();
        }, 540);
      }
    }
  }

  _aimContext() {
    if (this.session.winner || this.session.active !== 'player' || this.aiBusy) return null;
    if (this.pickedHandUid) {
      const card = this.session.side('player').hand.find((c) => c.uid === this.pickedHandUid);
      if (!card) return null;
      const targets = this.session.spellTargets('player', card);
      return targets ? { mode: 'spell', card, targets } : null;
    }
    if (this.pickedUnitUid) {
      const unit = this.session.side('player').board.find((u) => u.uid === this.pickedUnitUid);
      if (!unit || !this.session.canStrike('player', unit)) return null;
      return { mode: 'attack', unit, targets: this.session.attackTargets('player') };
    }
    return null;
  }

  _isTargetAllowed(aim, desc) {
    if (!aim) return false;
    return aim.targets.some(
      (t) => t.kind === desc.kind && t.side === desc.side && (t.kind === 'face' || t.uid === desc.uid)
    );
  }

  _clickHandCard(uid) {
    if (this.view !== 'play' || this.aiBusy || this.session.active !== 'player' || this.session.winner) return;
    const card = this.session.side('player').hand.find((c) => c.uid === uid);
    if (!card) return;

    if (!this.session.canPlay('player', card)) {
      if (card.kind === 'creature' && this.session.side('player').board.length >= CONFIG.boardCap) {
        this.session.statusText = 'Arena row full (4 creatures max).';
      } else if (card.cost > this.session.side('player').embers) {
        this.session.statusText = `Need ${card.cost} Embers for ${card.name}.`;
      } else {
        this.session.statusText = `${card.name} has no valid target right now.`;
      }
      this.paint();
      return;
    }

    if (this.pickedHandUid === uid) {
      this._dropSelection();
      this.paint();
      return;
    }

    this.pickedUnitUid = null;
    if (this.session.spellTargets('player', card)) {
      this.pickedHandUid = uid;
      this.audio.playSelect();
      this.paint();
      return;
    }

    const pos = this._snapshotUnits();
    const res = this.session.play('player', uid, null);
    if (res.ok) {
      this._dropSelection();
      this.paint();
      this._applyEvents(res.events, pos);
      this.paint();
    }
  }

  _clickUnit(side, uid) {
    if (this.view !== 'play' || this.aiBusy || this.session.active !== 'player' || this.session.winner) return;
    const aim = this._aimContext();
    const desc = { kind: 'unit', side, uid };

    if (aim && this._isTargetAllowed(aim, desc)) {
      if (aim.mode === 'spell') {
        const pos = this._snapshotUnits();
        const res = this.session.play('player', aim.card.uid, desc);
        if (res.ok) {
          this._dropSelection();
          this.paint();
          this._applyEvents(res.events, pos);
          this.paint();
        }
        return;
      }
      if (aim.mode === 'attack') {
        this._runAttack('player', aim.unit.uid, desc);
        return;
      }
    }

    if (side === 'player') {
      const unit = this.session.side('player').board.find((u) => u.uid === uid);
      if (!unit || !this.session.canStrike('player', unit)) return;
      if (this.pickedUnitUid === uid) {
        this._dropSelection();
      } else {
        this.pickedHandUid = null;
        this.pickedUnitUid = uid;
        this.audio.playSelect();
      }
      this.paint();
    }
  }

  _clickFace(side) {
    if (this.view !== 'play' || this.aiBusy || this.session.active !== 'player' || this.session.winner) return;
    const aim = this._aimContext();
    const desc = { kind: 'face', side };
    if (!aim || !this._isTargetAllowed(aim, desc)) return;

    if (aim.mode === 'spell') {
      const res = this.session.play('player', aim.card.uid, desc);
      if (res.ok) {
        this._dropSelection();
        this.paint();
        this._applyEvents(res.events);
        this.paint();
      }
    } else if (aim.mode === 'attack') {
      this._runAttack('player', aim.unit.uid, desc);
    }
  }

  _runAttack(side, attackerUid, target) {
    this.lungingUid = attackerUid;
    this.paint();
    this._later(() => {
      const pos = this._snapshotUnits();
      this.lungingUid = null;
      const res = this.session.strike(side, attackerUid, target);
      if (res.ok) {
        this._dropSelection();
        this._applyEvents(res.events, pos);
      }
      this.paint();
    }, 150);
  }

  _endPlayerTurn() {
    if (this.view !== 'play' || this.aiBusy || this.session.active !== 'player' || this.session.winner) return;
    this._dropSelection();
    this.audio.playTurnBell();
    const evs = this.session.nextTurn('ai');
    this._applyEvents(evs);
    this.aiBusy = true;
    this.paint();
    this._later(() => this._stepAi(), 580);
  }

  _stepAi() {
    if (this.view !== 'play' || this.session.winner || this.session.active !== 'ai') {
      this.aiBusy = false;
      this.paint();
      return;
    }

    const action = this.session.chooseAiAction('ai', 0.78);
    if (action.kind === 'end') {
      const evs = this.session.nextTurn('player');
      this.aiBusy = false;
      this._applyEvents(evs);
      this.paint();
      return;
    }

    if (action.kind === 'play') {
      const pos = this._snapshotUnits();
      const res = this.session.play('ai', action.cardUid, action.target);
      if (res.ok) {
        this.paint();
        this._applyEvents(res.events, pos);
        this.paint();
      }
      if (!this.session.winner) this._later(() => this._stepAi(), 700);
      return;
    }

    if (action.kind === 'attack') {
      this.lungingUid = action.attackerUid;
      this.paint();
      this._later(() => {
        const pos = this._snapshotUnits();
        this.lungingUid = null;
        const res = this.session.strike('ai', action.attackerUid, action.target);
        if (res.ok) this._applyEvents(res.events, pos);
        this.paint();
        if (!this.session.winner) this._later(() => this._stepAi(), 620);
      }, 170);
    }
  }

  _renderPips(node, cur, max, mini = false) {
    const count = Math.max(cur, max);
    const sz = mini ? 10 : 12;
    let html = '';
    for (let i = 0; i < count; i += 1) {
      html += `<span class="mana-pip ${i < cur ? 'is-lit' : ''} ${i >= max ? 'is-extra' : ''}" aria-hidden="true">${uiGlyphSvg('ember', sz)}</span>`;
    }
    node.innerHTML = html;
  }

  _traitHtml(traits, suit) {
    const out = [];
    if (suit === 'wild') out.push(`<span class="t-chip t-wild">${suitIconSvg('wild', 10)}<span>Wild</span></span>`);
    for (const tr of traits || []) {
      if (tr === 'ward') out.push(`<span class="t-chip t-ward">${uiGlyphSvg('shield', 10)}<span>Ward</span></span>`);
      else if (tr === 'swift') out.push(`<span class="t-chip t-swift">${uiGlyphSvg('bolt', 10)}<span>Swift</span></span>`);
    }
    return out.join('');
  }

  _paintLane(node, side, aim) {
    const units = this.session.side(side).board;
    if (units.length === 0) {
      node.innerHTML = `<div class="empty-note">${
        side === 'ai' ? "Vesper's side of the felt is open" : 'Play a creature onto the felt to seed a suit'
      }</div>`;
      return;
    }

    node.innerHTML = units
      .map((u, idx) => {
        const theme = SUIT_THEME[u.suit] || SUIT_THEME.flame;
        const ready = side === 'player' && !this.aiBusy && this.session.canStrike('player', u);
        const picked = side === 'player' && this.pickedUnitUid === u.uid;
        const aimable = this._isTargetAllowed(aim, { kind: 'unit', side, uid: u.uid });
        const cls = [
          'unit-btn',
          u.rarity === 'rare' ? 'is-rare' : '',
          ready ? 'is-ready' : '',
          picked ? 'is-picked' : '',
          aimable ? 'is-aimable' : '',
          this.enteringUids.has(u.uid) ? 'fx-enter' : '',
          this.hurtUids.has(u.uid) ? 'fx-hit' : '',
          this.buffUids.has(u.uid) ? 'fx-buff' : '',
          this.lungingUid === u.uid ? (side === 'player' ? 'fx-lunge-up' : 'fx-lunge-down') : '',
        ]
          .filter(Boolean)
          .join(' ');
        const bob = (idx * 0.45 + (side === 'ai' ? 0.25 : 0)).toFixed(2);

        return `
          <button type="button" class="${cls}" data-unit-uid="${u.uid}" data-unit-side="${side}" style="--bob:${bob}s;${suitVars(u.suit)}" title="${u.flavor || u.text}">
            <span class="unit-face">
              ${ready ? '<span class="ready-flag">Ready</span>' : ''}
              <span class="c-header">
                <span class="c-name">${u.name}</span>
                <span class="c-suit" title="${theme.name}">${suitIconSvg(u.suit, 12)}</span>
              </span>
              <span class="c-art">${cardPictureSvg(u)}</span>
              <span class="c-gem-row"><span class="c-gem">${rarityIconSvg(u.rarity)}</span></span>
              <span class="c-traits">${this._traitHtml(u.traits, u.suit)}</span>
              <span class="c-stats">
                <span class="stat-box stat-atk" title="Attack">${uiGlyphSvg('sword', 12)}<span>${u.atk}</span></span>
                <span class="stat-box stat-hp ${u.hp < u.maxHp ? 'is-hurt' : ''}" title="Health">${uiGlyphSvg('heart', 12)}<span>${u.hp}</span></span>
              </span>
            </span>
          </button>
        `;
      })
      .join('');

    node.querySelectorAll('.unit-btn').forEach((btn) => {
      btn.addEventListener('click', () => this._clickUnit(btn.dataset.unitSide, btn.dataset.unitUid));
    });
  }

  _paintHand() {
    const hand = this.session.side('player').hand;
    const mid = (hand.length - 1) / 2;

    this.dom.playerHand.innerHTML = hand
      .map((card, i) => {
        const theme = SUIT_THEME[card.suit] || SUIT_THEME.flame;
        const ok = !this.aiBusy && this.session.canPlay('player', card);
        const picked = this.pickedHandUid === card.uid;
        const chainTier = ok ? this.session.chainPreview('player', card) : 0;
        const off = i - mid;
        const ang = (off * 2.5).toFixed(1);
        const drop = (off * off * 1.6).toFixed(1);
        const bob = (i * 0.42).toFixed(2);
        const keyTip = i < 5 ? `<kbd class="key-tip">${i + 1}</kbd>` : '';
        const kindleTag = chainTier > 0 ? `<span class="kindle-tag">${uiGlyphSvg('ember', 10)}<span>Kindle ×${chainTier}</span></span>` : '';

        const cls = [
          'hand-btn',
          card.rarity === 'rare' ? 'is-rare' : '',
          ok ? 'is-playable' : 'is-locked',
          picked ? 'is-picked' : '',
          chainTier > 0 ? 'is-kindle' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const foot =
          card.kind === 'creature'
            ? `<div class="c-stats">
                 <span class="stat-box stat-atk">${uiGlyphSvg('sword', 12)}<span>${card.atk}</span></span>
                 <span class="stat-box stat-hp">${uiGlyphSvg('heart', 12)}<span>${card.hp}</span></span>
               </div>`
            : `<div class="spell-foot"><span>${theme.name} Spell</span>${kindleTag}</div>`;

        return `
          <button type="button" class="${cls}" data-hand-uid="${card.uid}" style="--ang:${ang}deg;--drop:${drop}px;--bob:${bob}s;${suitVars(card.suit)}">
            <span class="hand-face">
              <span class="cost-orb" title="Ember cost">${card.cost}</span>
              ${keyTip}
              <div class="c-header">
                <span class="c-name">${card.name}</span>
                <span class="c-suit" title="${theme.name}">${suitIconSvg(card.suit, 12)}</span>
              </div>
              <div class="c-art">${cardPictureSvg(card)}</div>
              <div class="c-gem-row"><span class="c-gem">${rarityIconSvg(card.rarity)}</span></div>
              <div class="c-copy">
                ${card.kind === 'creature' && kindleTag ? kindleTag : ''}
                <p class="c-rules">${card.text}</p>
                ${!kindleTag && card.flavor ? `<p class="c-flavor">${card.flavor}</p>` : ''}
              </div>
              ${foot}
            </span>
          </button>
        `;
      })
      .join('');

    this.dom.playerHand.querySelectorAll('.hand-btn').forEach((btn) => {
      btn.addEventListener('click', () => this._clickHandCard(btn.dataset.handUid));
      btn.addEventListener('mouseenter', () => {
        if (btn.classList.contains('is-playable')) this.audio.playHover();
      });
    });
  }

  _paintRivalHand() {
    const n = this.session.side('ai').hand.length;
    this.dom.rivalHandLabel.textContent = `${n} in hand`;
    const mid = (n - 1) / 2;
    let html = '';
    for (let i = 0; i < n; i += 1) {
      const off = i - mid;
      html += `<div class="back-slip" style="--ang:${(off * -4).toFixed(1)}deg;--lift:${(Math.abs(off) * 1.8).toFixed(1)}px" aria-hidden="true"><div class="back-frame"></div></div>`;
    }
    this.dom.rivalHand.innerHTML = html;
  }

  _paintShift() {
    const shift = this.session.shift;
    this.dom.stage.dataset.shift = shift ? shift.moodClass : 'calm';
    this.dom.weatherPill.classList.remove('is-live', 'is-gust', 'is-glow');

    if (shift) {
      this.dom.weatherPill.classList.add('is-live');
      if (shift.key === 'gust') this.dom.weatherPill.classList.add('is-gust');
      if (shift.key === 'glow') this.dom.weatherPill.classList.add('is-glow');
      this.dom.weatherIcon.innerHTML = uiGlyphSvg(shift.icon, 13);
      this.dom.weatherLabel.textContent = `${shift.label}: ${shift.summary}`;
    } else {
      const next = this.session.turn < 3 ? 3 : this.session.turn % 2 === 0 ? this.session.turn + 1 : this.session.turn + 2;
      this.dom.weatherIcon.innerHTML = uiGlyphSvg('ember', 12);
      this.dom.weatherLabel.textContent = `Next Hearth Shift: Turn ${next}`;
    }
  }

  _paintChainAndGuide(aim) {
    const p = this.session.side('player');
    const ai = this.session.side('ai');
    const chain = p.chain;
    const suits = this.session.boardSuits('player');
    const canKindle =
      !this.aiBusy &&
      this.session.active === 'player' &&
      p.hand.some((c) => this.session.canPlay('player', c) && this.session.chainPreview('player', c) > 0);

    this.dom.playerSuits.innerHTML = suits
      .map((s) => `<span class="suit-dot" title="${SUIT_THEME[s].name} on board" style="--c-border:${SUIT_THEME[s].border}">${suitIconSvg(s, 11)}</span>`)
      .join('');

    this.dom.chainMeter.classList.toggle('is-hot', chain > 0);
    if (chain >= CONFIG.chainCap) {
      this.dom.chainHint.textContent = 'Chain ×3 maxed (2 Burn)';
      this.dom.chainHint.className = 'chain-hint is-ready';
    } else if (chain > 0) {
      this.dom.chainHint.textContent = canKindle ? `Chain ×${chain} · match for ×${chain + 1}` : `Chain ×${chain} active`;
      this.dom.chainHint.className = 'chain-hint is-ready';
    } else if (canKindle) {
      this.dom.chainHint.textContent = 'Kindle ×1 ready in hand';
      this.dom.chainHint.className = 'chain-hint is-ready';
    } else if (suits.length > 0) {
      this.dom.chainHint.textContent = `Match ${suits.map((s) => SUIT_THEME[s].name).join(' / ')}`;
      this.dom.chainHint.className = 'chain-hint';
    } else {
      this.dom.chainHint.textContent = 'Play a unit to seed suit';
      this.dom.chainHint.className = 'chain-hint';
    }

    this.dom.tiers.forEach((cell, idx) => {
      const t = idx + 1;
      cell.classList.toggle('is-on', chain >= t);
      cell.classList.toggle('is-next', canKindle && chain + 1 === t);
    });

    if (aim) {
      this.dom.guideStrip.hidden = true;
      this.dom.aimBanner.hidden = false;
      this.dom.aimBanner.textContent =
        aim.mode === 'spell'
          ? `Casting ${aim.card.name} — click a highlighted target (Esc cancels)`
          : `Attacking with ${aim.unit.name} — click an enemy unit or Vesper (Esc cancels)`;
    } else {
      this.dom.aimBanner.hidden = true;
      this.dom.guideStrip.hidden = false;
      const s1 = p.board.length > 0;
      const s2 = chain >= 1;
      const s3 = chain >= 3;
      const statuses = [s1 ? 'ok' : 'now', s2 ? 'ok' : s1 ? 'now' : 'wait', s3 ? 'ok' : s2 ? 'now' : 'wait'];
      this.dom.steps.forEach((node, idx) => {
        node.classList.toggle('is-now', statuses[idx] === 'now');
        node.classList.toggle('is-ok', statuses[idx] === 'ok');
      });
    }

    const activeChain = this.session.active === 'player' ? chain : ai.chain;
    this.dom.activeChain.hidden = activeChain <= 0;
    if (activeChain > 0) {
      this.dom.activeChainLabel.textContent =
        this.session.active === 'player' ? `Kindle Chain ×${activeChain}` : `Vesper Chain ×${activeChain}`;
    }

    this.dom.rivalChain.hidden = ai.chain <= 0;
    if (ai.chain > 0) this.dom.rivalChain.textContent = `Chain ×${ai.chain}`;
  }

  _paintFury(node, sideData) {
    node.classList.remove('is-hot', 'is-used');
    if (sideData.furyPending) {
      node.textContent = 'Fury +2';
      node.classList.add('is-hot');
    } else if (sideData.furyTriggered) {
      node.textContent = 'Fury used';
      node.classList.add('is-used');
    } else {
      node.textContent = 'Fury ≤9';
    }
  }

  _paintEndModal() {
    const won = this.session.winner === 'player';
    this.dom.endPortrait.innerHTML = vesperPortraitSvg(won ? 'singed' : 'smug');
    this.dom.endQuote.textContent = `"${this.session.quip}"`;
    this.dom.endKicker.textContent = won
      ? this.session.stats.playerFury
        ? 'Comeback Victory · Hearth Claimed'
        : 'Victory · Hearth Claimed'
      : 'Defeat · Hearth Held';
    this.dom.endHeading.textContent = won ? 'You extinguished Vesper' : 'Vesper kept the hearth';
    this.dom.endLead.textContent = won
      ? `Won on Turn ${this.session.turn} with ${this.session.side('player').hp} HP remaining.`
      : `Vesper prevailed on Turn ${this.session.turn} with ${this.session.side('ai').hp} HP left.`;

    this.dom.endMetrics.innerHTML = `
      <div class="metric-tile"><span class="metric-k">Turns played</span><span class="metric-v">${this.session.turn}</span></div>
      <div class="metric-tile"><span class="metric-k">Best Kindle Chain</span><span class="metric-v">${this.session.stats.bestChain > 0 ? `×${this.session.stats.bestChain}` : '—'}</span></div>
      <div class="metric-tile"><span class="metric-k">Damage dealt</span><span class="metric-v">${this.session.stats.damageDealt}</span></div>
      <div class="metric-tile"><span class="metric-k">Hearth Shifts</span><span class="metric-v">${this.session.stats.shiftsSeen}</span></div>
    `;
  }

  paint() {
    const p = this.session.side('player');
    const ai = this.session.side('ai');
    const aim = this._aimContext();

    this.dom.titleScreen.hidden = this.view !== 'title';
    this.dom.endScreen.hidden = this.view !== 'end';
    this.dom.rulesScreen.hidden = !this.rulesOpen;
    if (this.view === 'end') this._paintEndModal();

    this.dom.rivalHp.textContent = String(ai.hp);
    this.dom.playerHp.textContent = String(p.hp);
    this.dom.rivalHpBar.style.width = `${Math.max(0, Math.min(100, (ai.hp / CONFIG.startHp) * 100))}%`;
    this.dom.playerHpBar.style.width = `${Math.max(0, Math.min(100, (p.hp / CONFIG.startHp) * 100))}%`;
    this.dom.rivalDeck.textContent = String(ai.deck.length);
    this.dom.playerDeck.textContent = String(p.deck.length);

    this._paintFury(this.dom.rivalFury, ai);
    this._paintFury(this.dom.playerFury, p);

    if (this.session.quip !== this.prevQuip) {
      const initial = this.prevQuip === '';
      this.prevQuip = this.session.quip;
      this.dom.speechCopy.textContent = this.session.quip;
      this.dom.speechBox.classList.remove('fx-pop');
      void this.dom.speechBox.offsetWidth;
      this.dom.speechBox.classList.add('fx-pop');
      if (!initial && this.view === 'play') this.audio.playTaunt();
    }

    if (this.session.mood !== this.prevMood) {
      this.prevMood = this.session.mood;
      this.dom.rivalAvatar.innerHTML = duelistMedallionSvg('rival', this.session.mood);
    }

    this._paintShift();
    this._renderPips(this.dom.rivalEmbers, ai.embers, ai.maxEmbers, true);
    this._renderPips(this.dom.playerEmbers, p.embers, p.maxEmbers, false);
    this.dom.playerEmberNum.textContent = `${p.embers} / ${p.maxEmbers}`;

    this._paintChainAndGuide(aim);

    const canHitFace = this._isTargetAllowed(aim, { kind: 'face', side: 'ai' });
    this.dom.rivalPlate.classList.toggle('is-aimable', canHitFace);
    this.dom.rivalPlate.disabled = !canHitFace;

    const myTurn = this.session.active === 'player' && !this.aiBusy && !this.session.winner;
    this.dom.turnPill.textContent = `Turn ${this.session.turn} · ${myTurn ? 'Your turn' : "Vesper's turn"}`;
    this.dom.turnPill.classList.toggle('is-ai', !myTurn);
    this.dom.btnEndTurn.disabled = !myTurn;

    this.dom.btnMute.innerHTML = `${uiGlyphSvg(this.audio.muted ? 'soundOff' : 'soundOn', 15)}<span>${this.audio.muted ? 'Muted' : 'Sound'}</span><kbd>M</kbd>`;
    this.dom.feedLine.textContent = this.session.statusText;

    this._paintRivalHand();
    this._paintLane(this.dom.rivalLane, 'ai', aim);
    this._paintLane(this.dom.playerLane, 'player', aim);
    this._paintHand();
  }

  _onKeyDown(ev) {
    if (ev.repeat) return;
    const k = ev.key;
    if (k === 'm' || k === 'M') {
      this.audio.toggle();
      this.paint();
      return;
    }
    if (k === 'Escape') {
      if (this.rulesOpen) {
        this.rulesOpen = false;
        this.paint();
      } else if (this.pickedHandUid || this.pickedUnitUid) {
        this._dropSelection();
        this.paint();
      }
      return;
    }
    if ((this.view === 'title' || this.view === 'end') && (k === 'Enter' || k === ' ')) {
      ev.preventDefault();
      this.startMatch();
      return;
    }
    if (this.view !== 'play' || this.rulesOpen) return;
    if (k === 'Enter') {
      ev.preventDefault();
      this._endPlayerTurn();
      return;
    }
    if (/^[1-5]$/.test(k)) {
      const card = this.session.side('player').hand[Number(k) - 1];
      if (card) this._clickHandCard(card.uid);
    }
  }

  _attachListeners() {
    this.dom.btnPlay.addEventListener('click', () => this.startMatch());
    this.dom.btnRematch.addEventListener('click', () => this.startMatch());
    this.dom.btnReset.addEventListener('click', () => this.startMatch());
    this.dom.btnEndTurn.addEventListener('click', () => this._endPlayerTurn());
    this.dom.rivalPlate.addEventListener('click', () => this._clickFace('ai'));
    this.dom.btnMute.addEventListener('click', () => {
      this.audio.toggle();
      this.paint();
    });
    this.dom.btnRules.addEventListener('click', () => {
      this.rulesOpen = !this.rulesOpen;
      this.paint();
    });
    this.dom.btnCloseRules.addEventListener('click', () => {
      this.rulesOpen = false;
      this.paint();
    });
    this.dom.rulesScreen.addEventListener('click', (ev) => {
      if (ev.target === this.dom.rulesScreen) {
        this.rulesOpen = false;
        this.paint();
      }
    });
    this.dom.stage.addEventListener('click', (ev) => {
      if (!this.pickedHandUid && !this.pickedUnitUid) return;
      if (ev.target.closest('button')) return;
      this._dropSelection();
      this.paint();
    });
    window.addEventListener('keydown', (ev) => this._onKeyDown(ev));
  }
}

new EmberDuelController();
