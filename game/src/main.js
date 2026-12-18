/**
 * Ember Duel v4 — Interactive tabletop renderer, 5-second moving title hook,
 * tactile juice (hand bob, parallax felt, slam pop, directional shake, expressive floaters,
 * victory ember confetti), Hearth Shift weather UI, and live Vesper reactions.
 */

import {
  CARD_LOOKUP,
  ELEMENTS,
  buildMedallionSvg,
  buildVesperPortrait,
  renderCardIllustration,
  renderElementCrest,
  renderGem,
  renderGlyph,
} from './cards.js';
import { RULES, beginDuel } from './engine.js';
import { HearthSynth } from './audio.js';

const sound = new HearthSynth();

const ui = {
  screen: 'title', // 'title' | 'playing' | 'ended'
  match: beginDuel(),
  selectedHandId: null,
  selectedAttackerId: null,
  aiRunning: false,
  rulesOpen: false,
  justEnteredIds: new Set(),
  hitIds: new Set(),
  buffedIds: new Set(),
  lungingId: null,
  lastTaunt: '',
  lastMood: '',
  confettiBuilt: false,
  bannerTimer: null,
  timers: [],
};

const els = {};

function cacheElements() {
  els.table = document.getElementById('table-root');
  els.ambientEmbers = document.getElementById('ambient-embers');
  els.titleOverlay = document.getElementById('title-overlay');
  els.titleEmbers = document.getElementById('title-embers');
  els.titleHeroEmbers = document.getElementById('title-hero-embers');
  els.titleVesperArt = document.getElementById('title-vesper-art');
  els.titleCardFan = document.getElementById('title-card-fan');
  els.endOverlay = document.getElementById('end-overlay');
  els.confettiLayer = document.getElementById('confetti-layer');
  els.endVesperArt = document.getElementById('end-vesper-art');
  els.endVesperQuote = document.getElementById('end-vesper-quote');
  els.rulesModal = document.getElementById('rules-modal');

  els.aiLife = document.getElementById('ai-life');
  els.aiLifeBar = document.getElementById('ai-life-bar');
  els.aiPortrait = document.getElementById('ai-portrait');
  els.aiMedallion = document.getElementById('ai-medallion');
  els.aiEmbers = document.getElementById('ai-embers');
  els.aiDeckCount = document.getElementById('ai-deck-count');
  els.aiFuryBadge = document.getElementById('ai-fury-badge');
  els.aiChainChip = document.getElementById('ai-chain-chip');
  els.vesperBubble = document.getElementById('vesper-bubble');
  els.vesperTauntText = document.getElementById('vesper-taunt-text');
  els.aiHand = document.getElementById('ai-hand');
  els.aiHandCount = document.getElementById('ai-hand-count');
  els.aiBoard = document.getElementById('ai-board');

  els.playerLife = document.getElementById('player-life');
  els.playerLifeBar = document.getElementById('player-life-bar');
  els.playerPortrait = document.getElementById('player-portrait');
  els.playerMedallion = document.getElementById('player-medallion');
  els.playerEmbers = document.getElementById('player-embers');
  els.playerEmberText = document.getElementById('player-ember-text');
  els.playerFuryBadge = document.getElementById('player-fury-badge');
  els.playerKindle = document.getElementById('player-kindle');
  els.kindleGauge = document.getElementById('kindle-gauge');
  els.chainNodes = [
    document.getElementById('chain-node-1'),
    document.getElementById('chain-node-2'),
    document.getElementById('chain-node-3'),
  ];
  els.boardSuitsRow = document.getElementById('board-suits-row');
  els.playerDeckCount = document.getElementById('player-deck-count');
  els.playerHand = document.getElementById('player-hand');
  els.playerBoard = document.getElementById('player-board');

  els.turnBadge = document.getElementById('turn-badge');
  els.statusLine = document.getElementById('status-line');
  els.shiftPill = document.getElementById('shift-pill');
  els.shiftPillIcon = document.getElementById('shift-pill-icon');
  els.shiftPillText = document.getElementById('shift-pill-text');
  els.hintRibbon = document.getElementById('hint-ribbon');
  els.hintSteps = [
    document.getElementById('hint-step-1'),
    document.getElementById('hint-step-2'),
    document.getElementById('hint-step-3'),
  ];
  els.targetPrompt = document.getElementById('target-prompt');
  els.arenaChainPill = document.getElementById('arena-chain-pill');
  els.arenaChainText = document.getElementById('arena-chain-text');
  els.endTurnBtn = document.getElementById('end-turn-btn');
  els.muteBtn = document.getElementById('mute-btn');
  els.rulesBtn = document.getElementById('rules-btn');
  els.newGameBtn = document.getElementById('new-game-btn');
  els.playBtn = document.getElementById('play-btn');
  els.rematchBtn = document.getElementById('rematch-btn');
  els.closeRulesBtn = document.getElementById('close-rules-btn');

  els.eventBanner = document.getElementById('event-banner');
  els.eventBannerKicker = document.getElementById('event-banner-kicker');
  els.eventBannerTitle = document.getElementById('event-banner-title');
  els.vfxLayer = document.getElementById('vfx-layer');
  els.floaterLayer = document.getElementById('floater-layer');

  els.endKicker = document.getElementById('end-kicker');
  els.endTitle = document.getElementById('end-title');
  els.endSubtitle = document.getElementById('end-subtitle');
  els.endStats = document.getElementById('end-stats');
}

function schedule(fn, ms) {
  const id = window.setTimeout(() => {
    ui.timers = ui.timers.filter((t) => t !== id);
    fn();
  }, ms);
  ui.timers.push(id);
  return id;
}

function clearScheduled() {
  for (const id of ui.timers) window.clearTimeout(id);
  ui.timers = [];
  if (ui.bannerTimer) {
    window.clearTimeout(ui.bannerTimer);
    ui.bannerTimer = null;
  }
}

function clearSelection() {
  ui.selectedHandId = null;
  ui.selectedAttackerId = null;
}

function elementStyleVars(elementKey) {
  const s = ELEMENTS[elementKey] || ELEMENTS.flame;
  return `--suit-ink:${s.ink};--suit-deep:${s.dark};--suit-tint:${s.wash};--suit-frame-bg:${s.paper};--suit-border:${s.rim}`;
}

function initAmbientEmbers() {
  if (els.ambientEmbers) {
    const motes = [];
    for (let i = 0; i < 20; i += 1) {
      const left = (i * 5.2 + 3) % 96;
      const size = 3 + (i % 4) * 1.35;
      const dur = 5.6 + (i % 5) * 1.25;
      const delay = -(i * 0.72);
      const drift = (i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 10);
      motes.push(
        `<span class="ambient-mote" style="left:${left.toFixed(1)}%;--mote-size:${size.toFixed(1)}px;--mote-dur:${dur.toFixed(1)}s;--mote-delay:${delay.toFixed(1)}s;--mote-drift:${drift}px"></span>`
      );
    }
    els.ambientEmbers.innerHTML = motes.join('');
  }

  if (els.titleEmbers) {
    const embers = [];
    for (let i = 0; i < 34; i += 1) {
      const left = (i * 2.95 + 1.5) % 97;
      const size = 5 + (i % 4) * 2.2;
      const dur = 4.0 + (i % 5) * 0.85;
      const delay = -(i * 0.34);
      const drift = (i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14);
      embers.push(
        `<span class="title-ember-mote" style="left:${left.toFixed(1)}%;--te-size:${size.toFixed(1)}px;--te-dur:${dur.toFixed(1)}s;--te-delay:${delay.toFixed(1)}s;--te-drift:${drift}px"></span>`
      );
    }
    els.titleEmbers.innerHTML = embers.join('');
  }

  if (els.titleHeroEmbers) {
    const dots = [];
    for (let i = 0; i < 12; i += 1) {
      const left = 8 + ((i * 7.8) % 84);
      const size = 3.5 + (i % 3) * 1.4;
      const dur = 3.4 + (i % 4) * 0.7;
      const delay = -(i * 0.35);
      const drift = (i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 7);
      dots.push(
        `<span class="hero-ember-dot" style="left:${left.toFixed(1)}%;--he-size:${size.toFixed(1)}px;--he-dur:${dur.toFixed(1)}s;--he-delay:${delay.toFixed(1)}s;--he-drift:${drift}px"></span>`
      );
    }
    els.titleHeroEmbers.innerHTML = dots.join('');
  }
}

function initParallax() {
  if (!els.table) return;
  window.addEventListener(
    'pointermove',
    (e) => {
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      els.table.style.setProperty('--px', `${(-nx * 14).toFixed(1)}px`);
      els.table.style.setProperty('--py', `${(-ny * 10).toFixed(1)}px`);
    },
    { passive: true }
  );
}

function renderTitleShowcase() {
  if (els.titleVesperArt) {
    els.titleVesperArt.innerHTML = buildVesperPortrait('cover');
  }
  if (!els.titleCardFan) return;
  const picks = [
    { card: CARD_LOOKUP['ember-drake'], rot: -5.5, y: 4, delay: 0, sway: -1.6, center: false },
    { card: CARD_LOOKUP['cinder-owl'], rot: 0, y: -6, delay: 0.45, sway: 1.8, center: true },
    { card: CARD_LOOKUP['thorn-warden'], rot: 5.5, y: 4, delay: 0.9, sway: 1.6, center: false },
  ].filter((item) => item.card);

  const stageSparks = [
    [10, 18, 0],
    [28, 82, 0.7],
    [72, 14, 1.2],
    [90, 78, 0.4],
    [50, 90, 1.5],
  ]
    .map(
      ([left, top, delay]) =>
        `<span class="showcase-spark" style="left:${left}%;top:${top}%;animation-delay:${delay}s"></span>`
    )
    .join('');

  els.titleCardFan.innerHTML =
    stageSparks +
    picks
      .map(
        ({ card, rot, y, delay, sway, center }) => `
      <div class="showcase-card rarity-${card.tier} ${center ? 'is-center' : ''}" style="${elementStyleVars(card.element)};--sc-rot:${rot}deg;--sc-y:${y}px;--sc-delay:${delay}s;--sc-sway:${sway}deg">
        <div class="card-top-bar">
          <span class="card-title">${card.name}</span>
          <span class="card-suit-badge">${renderElementCrest(card.element, 12)}</span>
        </div>
        <div class="art-frame board-art-wrap">${renderCardIllustration(card)}</div>
        <div class="rarity-divider"><span class="rarity-gem-holder">${renderGem(card.tier)}</span></div>
        <div class="card-stats">
          <span class="stat-pill stat-atk">${renderGlyph('blade', 11)}<span>${card.power}</span></span>
          <span class="stat-pill stat-hp">${renderGlyph('vital', 11)}<span>${card.health}</span></span>
        </div>
      </div>
    `
      )
      .join('');
}

function renderVictoryConfetti(active) {
  if (!els.confettiLayer) return;
  if (!active) {
    els.confettiLayer.innerHTML = '';
    ui.confettiBuilt = false;
    return;
  }
  if (ui.confettiBuilt) return;
  ui.confettiBuilt = true;
  const palette = ['#ffd666', '#f26d2b', '#ff9b3d', '#58c98a', '#fff0b3', '#e04826'];
  const pieces = [];
  for (let i = 0; i < 38; i += 1) {
    const left = (i * 2.65 + (i % 3) * 0.9) % 98;
    const w = 6 + (i % 4) * 2;
    const h = 10 + (i % 3) * 4;
    const dur = 3.2 + (i % 5) * 0.65;
    const delay = -(i * 0.14);
    const drift = (i % 2 === 0 ? 1 : -1) * (34 + (i % 4) * 24);
    const spin = (i % 2 === 0 ? 1 : -1) * (240 + (i % 4) * 90);
    const color = palette[i % palette.length];
    pieces.push(
      `<span class="ember-confetti" style="left:${left.toFixed(1)}%;--cf-w:${w}px;--cf-h:${h}px;--cf-dur:${dur.toFixed(2)}s;--cf-delay:${delay.toFixed(2)}s;--cf-drift:${drift}px;--cf-spin:${spin}deg;--cf-color:${color}"></span>`
    );
  }
  els.confettiLayer.innerHTML = pieces.join('');
}

function startNewMatch(seed) {
  clearScheduled();
  const urlSeed = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('seed') : null;
  const resolvedSeed = seed !== undefined ? seed : urlSeed ? Number(urlSeed) : undefined;
  ui.match = beginDuel(resolvedSeed !== undefined && Number.isFinite(resolvedSeed) ? { seed: resolvedSeed } : {});
  ui.screen = 'playing';
  ui.aiRunning = false;
  ui.rulesOpen = false;
  ui.justEnteredIds.clear();
  ui.hitIds.clear();
  ui.buffedIds.clear();
  ui.lungingId = null;
  ui.lastTaunt = '';
  ui.lastMood = '';
  renderVictoryConfetti(false);
  clearSelection();
  if (els.eventBanner) els.eventBanner.hidden = true;
  els.table.classList.remove('has-banner');
  sound.cardSnap();
  render();
}

function triggerBoardShake(heavy = false) {
  const cls = heavy ? 'is-heavy-shaking' : 'is-shaking';
  els.table.classList.remove('is-shaking', 'is-heavy-shaking');
  void els.table.offsetWidth;
  els.table.classList.add(cls);
  schedule(() => els.table.classList.remove(cls), heavy ? 440 : 350);
}

function pulseLife(seat) {
  const targetEl = seat === 'hero' ? els.playerPortrait : els.aiPortrait;
  if (!targetEl) return;
  targetEl.classList.remove('life-pulse');
  void targetEl.offsetWidth;
  targetEl.classList.add('life-pulse');
  schedule(() => targetEl.classList.remove('life-pulse'), 360);
}

function showEventBanner(kicker, title, { rival = false, fury = false, shift = false, duration = 1480 } = {}) {
  if (!els.eventBanner) return;
  if (ui.bannerTimer) window.clearTimeout(ui.bannerTimer);
  els.eventBannerKicker.textContent = kicker;
  els.eventBannerTitle.textContent = title;
  els.eventBanner.classList.toggle('is-rival', rival);
  els.eventBanner.classList.toggle('is-fury', fury);
  els.eventBanner.classList.toggle('is-shift', shift);
  els.eventBanner.hidden = false;
  els.table.classList.add('has-banner');
  els.eventBanner.style.animation = 'none';
  void els.eventBanner.offsetWidth;
  els.eventBanner.style.animation = '';
  ui.bannerTimer = window.setTimeout(() => {
    els.eventBanner.hidden = true;
    els.table.classList.remove('has-banner');
    ui.bannerTimer = null;
  }, duration);
}

function getAnchorCenter(el, yRatio = 0.42) {
  if (!el || !els.table) return null;
  const rect = el.getBoundingClientRect();
  const rootRect = els.table.getBoundingClientRect();
  return {
    x: rect.left - rootRect.left + rect.width / 2,
    y: rect.top - rootRect.top + rect.height * yRatio,
  };
}

function spawnSparkBurst(x, y, count = 12) {
  if (!els.vfxLayer) return;
  for (let i = 0; i < count; i += 1) {
    const p = document.createElement('div');
    p.className = 'spark-particle';
    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.175);
    const dist = 36 + Math.random() * 48;
    const size = 6 + Math.random() * 5;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.setProperty('--sp-size', `${size.toFixed(1)}px`);
    p.style.setProperty('--dx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
    p.style.setProperty('--dy', `${(Math.sin(angle) * dist).toFixed(1)}px`);
    els.vfxLayer.appendChild(p);
    schedule(() => p.remove(), 700);
  }
}

function spawnSpellRing(x, y, color = '#ffb84d') {
  if (!els.vfxLayer) return;
  const ring = document.createElement('div');
  ring.className = 'spell-ring';
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  ring.style.setProperty('--ring-color', color);
  els.vfxLayer.appendChild(ring);
  schedule(() => ring.remove(), 540);
}

function spawnFloaterAt(x, y, text, variant = 'damage') {
  if (!els.floaterLayer) return;
  const node = document.createElement('div');
  node.className = `floater floater-${variant}`;
  node.textContent = text;
  const tilt = variant === 'heavy' ? -4 : variant === 'damage' ? 3 : 0;
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  node.style.setProperty('--fl-rot', `${tilt}deg`);
  els.floaterLayer.appendChild(node);
  schedule(() => node.remove(), 1060);
}

function spawnFloater(anchorEl, text, variant = 'damage', yRatio = 0.25) {
  const pos = getAnchorCenter(anchorEl, yRatio);
  if (pos) spawnFloaterAt(pos.x, pos.y, text, variant);
}

function captureUnitPositions() {
  const map = new Map();
  if (!els.table) return map;
  const rootRect = els.table.getBoundingClientRect();
  document.querySelectorAll('[data-board-uid]').forEach((el) => {
    const rect = el.getBoundingClientRect();
    map.set(el.dataset.boardUid, {
      x: rect.left - rootRect.left + rect.width / 2,
      y: rect.top - rootRect.top + rect.height * 0.22,
    });
  });
  return map;
}

function findUnitElement(uid) {
  return document.querySelector(`[data-board-uid="${uid}"]`);
}

function processLog(log, cachedPositions = null) {
  for (const ev of log) {
    if (ev.kind === 'hearth-shift') {
      sound.hearthShiftCue();
      showEventBanner(ev.shift.kicker, ev.shift.banner, { shift: true, duration: 1650 });
      const center = getAnchorCenter(els.table, 0.45);
      if (center) {
        spawnSparkBurst(center.x, center.y, 14);
        spawnSpellRing(center.x, center.y, '#f5c75d');
      }
    } else if (ev.kind === 'unit-summoned') {
      ui.justEnteredIds.add(ev.card.instanceId);
      sound.cardSnap();
      schedule(() => ui.justEnteredIds.delete(ev.card.instanceId), 440);
      schedule(() => {
        const node = findUnitElement(ev.card.instanceId);
        const pos = getAnchorCenter(node, 0.5);
        if (pos) {
          const theme = ELEMENTS[ev.card.element] || ELEMENTS.flame;
          spawnSpellRing(pos.x, pos.y, theme.accent);
          spawnSparkBurst(pos.x, pos.y, 8);
        }
      }, 20);
    } else if (ev.kind === 'gust-empowered') {
      schedule(() => {
        const node = findUnitElement(ev.instanceId);
        if (node) spawnFloater(node, 'SWIFT!', 'kindle', 0.12);
      }, 60);
    } else if (ev.kind === 'spell-cast') {
      sound.castWhoosh();
      const suitColor = (ELEMENTS[ev.card.element] || ELEMENTS.flame).accent;
      if (ev.card.spell?.op === 'sweepBoard') {
        const lane = ev.seat === 'hero' ? els.aiBoard : els.playerBoard;
        if (lane) {
          lane.classList.remove('is-spell-sweeping');
          void lane.offsetWidth;
          lane.classList.add('is-spell-sweeping');
          schedule(() => lane.classList.remove('is-spell-sweeping'), 440);
          const pos = getAnchorCenter(lane, 0.5);
          if (pos) spawnSpellRing(pos.x, pos.y, suitColor);
        }
      } else if (ev.target) {
        let pos = null;
        if (ev.target.kind === 'hero') {
          pos = getAnchorCenter(ev.target.seat === 'rival' ? els.aiPortrait : els.playerPortrait, 0.5);
        } else {
          pos =
            (cachedPositions && cachedPositions.get(ev.target.instanceId)) ||
            getAnchorCenter(findUnitElement(ev.target.instanceId), 0.5);
        }
        if (pos) {
          spawnSpellRing(pos.x, pos.y, suitColor);
          spawnSparkBurst(pos.x, pos.y, 10);
        }
      }
    } else if (ev.kind === 'chain-fired') {
      sound.chainChime(ev.level);
      const theme = ELEMENTS[ev.element] || ELEMENTS.flame;
      const laneEl = ev.seat === 'hero' ? els.playerBoard : els.aiBoard;
      const lanePos = getAnchorCenter(laneEl, 0.5);
      if (lanePos) {
        spawnSparkBurst(lanePos.x, lanePos.y, 12 + ev.level * 6);
        spawnSpellRing(lanePos.x, lanePos.y, '#ffb84d');
      }
      const kicker = ev.seat === 'hero' ? `${theme.title} Resonance` : `Vesper · ${theme.title}`;
      const bannerTitle =
        ev.level === 1
          ? 'KINDLE ×1 · +1 EMBER'
          : ev.level === 2
            ? 'KINDLE CHAIN ×2 · +1/+1'
            : 'KINDLE CHAIN ×3 · 2 BURN!';
      showEventBanner(kicker, bannerTitle, { rival: ev.seat === 'rival', duration: 1550 });
      if (ev.level >= 3) triggerBoardShake(true);
    } else if (ev.kind === 'fury-ignited') {
      sound.furyFanfare();
      const portrait = ev.seat === 'hero' ? els.playerPortrait : els.aiPortrait;
      const pos = getAnchorCenter(portrait, 0.5);
      if (pos) {
        spawnSparkBurst(pos.x, pos.y, 18);
        spawnSpellRing(pos.x, pos.y, '#ffcf5c');
      }
      showEventBanner(
        ev.seat === 'hero' ? 'Comeback Spark' : 'Rival Comeback',
        ev.seat === 'hero' ? 'HEARTH FURY · +2 EMBERS & DRAW' : 'VESPER FURY · +2 EMBERS & DRAW',
        { rival: ev.seat === 'rival', fury: true, duration: 1600 }
      );
      triggerBoardShake(true);
    } else if (ev.kind === 'strike') {
      sound.clashSwing();
    } else if (ev.kind === 'hero-hit') {
      const heavy = ev.amount >= 4;
      sound.impactThud(heavy);
      pulseLife(ev.seat);
      const anchor = ev.seat === 'hero' ? els.playerPortrait : els.aiPortrait;
      const pos = getAnchorCenter(anchor, ev.seat === 'rival' ? 0.5 : 0.15);
      if (pos) {
        const xOff = ev.seat === 'rival' ? 110 : 120;
        const yOff = ev.seat === 'rival' ? 28 : -22;
        spawnFloaterAt(pos.x + xOff, pos.y + yOff, heavy ? `-${ev.amount}!` : `-${ev.amount}`, heavy ? 'heavy' : 'damage');
        if (heavy) spawnSparkBurst(pos.x, pos.y, 14);
      }
      if (heavy) triggerBoardShake(ev.amount >= 5);
    } else if (ev.kind === 'unit-hit') {
      const heavy = ev.amount >= 4;
      sound.impactThud(heavy);
      ui.hitIds.add(ev.instanceId);
      schedule(() => ui.hitIds.delete(ev.instanceId), 340);
      const saved = cachedPositions && cachedPositions.get(ev.instanceId);
      const label = heavy ? `-${ev.amount}!` : `-${ev.amount}`;
      if (saved) {
        spawnFloaterAt(saved.x, saved.y, label, heavy ? 'heavy' : 'damage');
        if (heavy) spawnSparkBurst(saved.x, saved.y, 10);
      } else {
        const unitEl = findUnitElement(ev.instanceId);
        spawnFloater(unitEl || (ev.seat === 'hero' ? els.playerBoard : els.aiBoard), label, heavy ? 'heavy' : 'damage', 0.18);
      }
      if (heavy) triggerBoardShake(false);
    } else if (ev.kind === 'hero-mend') {
      sound.mendChord();
      pulseLife(ev.seat);
      const anchor = ev.seat === 'hero' ? els.playerPortrait : els.aiPortrait;
      const pos = getAnchorCenter(anchor, ev.seat === 'rival' ? 0.5 : 0.15);
      if (pos) spawnFloaterAt(pos.x + 110, pos.y + (ev.seat === 'rival' ? 24 : -20), `+${ev.amount} HP`, 'heal');
    } else if (ev.kind === 'unit-boost') {
      sound.mendChord();
      ui.buffedIds.add(ev.instanceId);
      schedule(() => ui.buffedIds.delete(ev.instanceId), 440);
      const label = ev.power > 0 && ev.health > 0 ? `+${ev.power}/+${ev.health}` : ev.power > 0 ? `+${ev.power} ATK` : `+0/+${ev.health}`;
      const saved = cachedPositions && cachedPositions.get(ev.instanceId);
      if (saved) {
        spawnFloaterAt(saved.x, saved.y - 42, label, 'buff');
      } else {
        const unitEl = findUnitElement(ev.instanceId);
        spawnFloater(unitEl || els.playerBoard, label, 'buff', -0.06);
      }
    } else if (ev.kind === 'match-end') {
      ui.aiRunning = false;
      clearSelection();
      schedule(() => {
        ui.screen = 'ended';
        if (ev.victor === 'hero') {
          sound.victoryTheme();
          renderVictoryConfetti(true);
        } else {
          sound.defeatTheme();
          renderVictoryConfetti(false);
        }
        render();
      }, 540);
    }
  }
}

function getActiveTargetMode() {
  const { match } = ui;
  if (match.victor || match.turnOwner !== 'hero' || ui.aiRunning) return null;

  if (ui.selectedHandId) {
    const card = match.seat('hero').hand.find((c) => c.instanceId === ui.selectedHandId);
    if (!card) return null;
    const targets = match.enumerateSpellTargets('hero', card);
    if (!targets) return null;
    return { kind: 'spell', card, targets };
  }

  if (ui.selectedAttackerId) {
    const unit = match.seat('hero').field.find((c) => c.instanceId === ui.selectedAttackerId);
    if (!unit || !match.unitCanStrike('hero', unit)) return null;
    return { kind: 'attack', unit, targets: match.enumerateStrikeTargets('hero') };
  }

  return null;
}

function isTargetValid(mode, descriptor) {
  if (!mode) return false;
  return mode.targets.some(
    (t) =>
      t.kind === descriptor.kind &&
      t.seat === descriptor.seat &&
      (t.kind === 'hero' || t.instanceId === descriptor.instanceId)
  );
}

function handleHandCardClick(instanceId) {
  const { match } = ui;
  if (ui.screen !== 'playing' || ui.aiRunning || match.turnOwner !== 'hero' || match.victor) return;

  const card = match.seat('hero').hand.find((c) => c.instanceId === instanceId);
  if (!card) return;

  if (!match.legalPlayCheck('hero', card)) {
    if (card.category === 'unit' && match.seat('hero').field.length >= RULES.fieldLimit) {
      match.feedLine = 'Arena row full (4 creatures max).';
    } else if (card.cost > match.seat('hero').mana) {
      match.feedLine = `Need ${card.cost} Embers for ${card.name}.`;
    } else {
      match.feedLine = `${card.name} has no valid target right now.`;
    }
    render();
    return;
  }

  if (ui.selectedHandId === instanceId) {
    clearSelection();
    render();
    return;
  }

  ui.selectedAttackerId = null;
  const targets = match.enumerateSpellTargets('hero', card);
  if (targets) {
    ui.selectedHandId = instanceId;
    sound.tapClick();
    render();
    return;
  }

  const positions = captureUnitPositions();
  const res = match.commitCard('hero', instanceId, null);
  if (res.ok) {
    clearSelection();
    render();
    processLog(res.log, positions);
    render();
  }
}

function handleBoardUnitClick(seat, instanceId) {
  const { match } = ui;
  if (ui.screen !== 'playing' || ui.aiRunning || match.turnOwner !== 'hero' || match.victor) return;

  const mode = getActiveTargetMode();
  const desc = { kind: 'unit', seat, instanceId };

  if (mode && isTargetValid(mode, desc)) {
    if (mode.kind === 'spell') {
      const positions = captureUnitPositions();
      const res = match.commitCard('hero', mode.card.instanceId, desc);
      if (res.ok) {
        clearSelection();
        render();
        processLog(res.log, positions);
        render();
      }
      return;
    }
    if (mode.kind === 'attack') {
      executeStrike('hero', mode.unit.instanceId, desc);
      return;
    }
  }

  if (seat === 'hero') {
    const unit = match.seat('hero').field.find((c) => c.instanceId === instanceId);
    if (!unit || !match.unitCanStrike('hero', unit)) return;
    if (ui.selectedAttackerId === instanceId) {
      clearSelection();
    } else {
      ui.selectedHandId = null;
      ui.selectedAttackerId = instanceId;
      sound.tapClick();
    }
    render();
  }
}

function handleHeroFaceClick(seat) {
  const { match } = ui;
  if (ui.screen !== 'playing' || ui.aiRunning || match.turnOwner !== 'hero' || match.victor) return;

  const mode = getActiveTargetMode();
  const desc = { kind: 'hero', seat };
  if (!mode || !isTargetValid(mode, desc)) return;

  if (mode.kind === 'spell') {
    const res = match.commitCard('hero', mode.card.instanceId, desc);
    if (res.ok) {
      clearSelection();
      render();
      processLog(res.log);
      render();
    }
  } else if (mode.kind === 'attack') {
    executeStrike('hero', mode.unit.instanceId, desc);
  }
}

function executeStrike(seat, attackerId, target) {
  ui.lungingId = attackerId;
  render();
  schedule(() => {
    const positions = captureUnitPositions();
    ui.lungingId = null;
    const res = ui.match.resolveStrike(seat, attackerId, target);
    if (res.ok) {
      clearSelection();
      processLog(res.log, positions);
    }
    render();
  }, 150);
}

function handleEndTurn() {
  const { match } = ui;
  if (ui.screen !== 'playing' || ui.aiRunning || match.turnOwner !== 'hero' || match.victor) return;

  clearSelection();
  sound.turnBell();
  const log = match.advanceTurn('rival');
  processLog(log);
  ui.aiRunning = true;
  render();
  schedule(runRivalStep, 600);
}

function runRivalStep() {
  const { match } = ui;
  if (ui.screen !== 'playing' || match.victor || match.turnOwner !== 'rival') {
    ui.aiRunning = false;
    render();
    return;
  }

  const move = match.computeRivalMove('rival', 0.78);
  if (move.action === 'pass') {
    const log = match.advanceTurn('hero');
    ui.aiRunning = false;
    processLog(log);
    render();
    return;
  }

  if (move.action === 'play') {
    const positions = captureUnitPositions();
    const res = match.commitCard('rival', move.cardId, move.target);
    if (res.ok) {
      render();
      processLog(res.log, positions);
      render();
    }
    if (!match.victor) {
      schedule(runRivalStep, 720);
    }
    return;
  }

  if (move.action === 'strike') {
    ui.lungingId = move.unitId;
    render();
    schedule(() => {
      const positions = captureUnitPositions();
      ui.lungingId = null;
      const res = match.resolveStrike('rival', move.unitId, move.target);
      if (res.ok) {
        processLog(res.log, positions);
      }
      render();
      if (!match.victor) {
        schedule(runRivalStep, 640);
      }
    }, 175);
  }
}

function renderEmberPips(container, current, max, compact = false) {
  const pips = [];
  const total = Math.max(max, current);
  const iconSize = compact ? 10 : 12;
  for (let i = 0; i < total; i += 1) {
    const filled = i < current;
    const bonus = i >= max;
    pips.push(
      `<span class="ember-pip ${filled ? 'is-filled' : ''} ${bonus ? 'is-bonus' : ''}" aria-hidden="true">${renderGlyph('ember', iconSize)}</span>`
    );
  }
  container.innerHTML = pips.join('');
}

function renderTraitBadges(flags, elementKey) {
  const out = [];
  if (elementKey === 'wild') {
    out.push(`<span class="trait-tag trait-wild">${renderElementCrest('wild', 10)}<span>Wild</span></span>`);
  }
  if (flags && flags.length > 0) {
    for (const f of flags) {
      if (f === 'ward') {
        out.push(`<span class="trait-tag trait-ward">${renderGlyph('ward', 10)}<span>Ward</span></span>`);
      } else if (f === 'swift') {
        out.push(`<span class="trait-tag trait-swift">${renderGlyph('swift', 10)}<span>Swift</span></span>`);
      }
    }
  }
  return out.join('');
}

function renderBoardLane(container, seat, mode) {
  const units = ui.match.seat(seat).field;
  if (units.length === 0) {
    container.innerHTML = `<div class="lane-empty">${
      seat === 'rival' ? "Vesper's side of the felt is open" : 'Play a creature onto the felt to seed a suit'
    }</div>`;
    return;
  }

  container.innerHTML = units
    .map((unit, idx) => {
      const theme = ELEMENTS[unit.element] || ELEMENTS.flame;
      const ready = seat === 'hero' && !ui.aiRunning && ui.match.unitCanStrike('hero', unit);
      const selected = seat === 'hero' && ui.selectedAttackerId === unit.instanceId;
      const validTarget = isTargetValid(mode, { kind: 'unit', seat, instanceId: unit.instanceId });
      const entering = ui.justEnteredIds.has(unit.instanceId);
      const hit = ui.hitIds.has(unit.instanceId);
      const buffed = ui.buffedIds.has(unit.instanceId);
      const lunging = ui.lungingId === unit.instanceId;
      const damaged = unit.health < unit.maxHealth;

      const classes = [
        'board-card',
        `suit-${unit.element}`,
        `rarity-${unit.tier}`,
        ready ? 'is-ready' : '',
        selected ? 'is-selected' : '',
        validTarget ? 'is-targetable' : '',
        entering ? 'is-entering' : '',
        hit ? 'is-hit' : '',
        buffed ? 'is-buffed' : '',
        lunging ? (seat === 'hero' ? 'is-lunging-up' : 'is-lunging-down') : '',
      ]
        .filter(Boolean)
        .join(' ');

      const bobDelay = (idx * 0.45 + (seat === 'rival' ? 0.25 : 0)).toFixed(2);

      return `
        <button type="button" class="${classes}" data-board-uid="${unit.instanceId}" data-board-seat="${seat}" style="--bob-delay:${bobDelay}s;${elementStyleVars(unit.element)}" title="${unit.quip || unit.rules}">
          <span class="board-card-inner">
            ${ready ? '<span class="ready-chip">Ready</span>' : ''}
            <span class="card-top-bar">
              <span class="card-title">${unit.name}</span>
              <span class="card-suit-badge" title="${theme.title}">${renderElementCrest(unit.element, 12)}</span>
            </span>
            <span class="art-frame board-art-wrap">${renderCardIllustration(unit)}</span>
            <span class="rarity-divider"><span class="rarity-gem-holder">${renderGem(unit.tier)}</span></span>
            <span class="board-traits">${renderTraitBadges(unit.flags, unit.element)}</span>
            <span class="card-stats">
              <span class="stat-pill stat-atk" title="Attack">${renderGlyph('blade', 12)}<span>${unit.power}</span></span>
              <span class="stat-pill stat-hp ${damaged ? 'is-damaged' : ''}" title="Health">${renderGlyph('vital', 12)}<span>${unit.health}</span></span>
            </span>
          </span>
        </button>
      `;
    })
    .join('');

  container.querySelectorAll('.board-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleBoardUnitClick(btn.dataset.boardSeat, btn.dataset.boardUid);
    });
  });
}

function renderPlayerHand() {
  const hand = ui.match.seat('hero').hand;
  const count = hand.length;
  const mid = (count - 1) / 2;

  els.playerHand.innerHTML = hand
    .map((card, index) => {
      const theme = ELEMENTS[card.element] || ELEMENTS.flame;
      const playable = !ui.aiRunning && ui.match.legalPlayCheck('hero', card);
      const selected = ui.selectedHandId === card.instanceId;
      const chainTier = playable ? ui.match.previewChainLevel('hero', card) : 0;
      const offset = index - mid;
      const angle = offset * 2.5;
      const drop = Math.abs(offset) * Math.abs(offset) * 1.6;
      const bobDelay = (index * 0.42).toFixed(2);
      const keyNum = index < 5 ? index + 1 : null;

      const classes = [
        'hand-card',
        `suit-${card.element}`,
        `rarity-${card.tier}`,
        card.category === 'spell' ? 'is-spell' : 'is-creature',
        playable ? 'is-playable' : 'is-dimmed',
        selected ? 'is-selected' : '',
        chainTier > 0 ? 'is-kindle-ready' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const kindleBadge =
        chainTier > 0
          ? `<span class="kindle-badge-pill">${renderGlyph('ember', 10)}<span>Kindle ×${chainTier}</span></span>`
          : '';

      const footerHtml =
        card.category === 'unit'
          ? `<div class="card-stats">
               <span class="stat-pill stat-atk">${renderGlyph('blade', 12)}<span>${card.power}</span></span>
               <span class="stat-pill stat-hp">${renderGlyph('vital', 12)}<span>${card.health}</span></span>
             </div>`
          : `<div class="spell-type-row"><span>${theme.title} Spell</span>${kindleBadge}</div>`;

      return `
        <button
          type="button"
          class="${classes}"
          data-hand-uid="${card.instanceId}"
          style="--fan-angle:${angle.toFixed(1)}deg;--fan-drop:${drop.toFixed(1)}px;--bob-delay:${bobDelay}s;${elementStyleVars(card.element)}"
        >
          <span class="hand-card-inner">
            <span class="cost-badge" title="Ember cost">${card.cost}</span>
            ${keyNum ? `<kbd class="card-keycap">${keyNum}</kbd>` : ''}
            <div class="card-top-bar">
              <span class="card-title">${card.name}</span>
              <span class="card-suit-badge" title="${theme.title}">${renderElementCrest(card.element, 12)}</span>
            </div>
            <div class="art-frame hand-art-wrap">${renderCardIllustration(card)}</div>
            <div class="rarity-divider"><span class="rarity-gem-holder">${renderGem(card.tier)}</span></div>
            <div class="card-body">
              ${card.category === 'unit' && kindleBadge ? kindleBadge : ''}
              <p class="card-text">${card.rules}</p>
              ${!kindleBadge && card.quip ? `<p class="card-flavor">${card.quip}</p>` : ''}
            </div>
            ${footerHtml}
          </span>
        </button>
      `;
    })
    .join('');

  els.playerHand.querySelectorAll('.hand-card').forEach((btn) => {
    btn.addEventListener('click', () => handleHandCardClick(btn.dataset.handUid));
    btn.addEventListener('mouseenter', () => {
      if (btn.classList.contains('is-playable')) sound.hoverTick();
    });
  });
}

function renderAiHand() {
  const count = ui.match.seat('rival').hand.length;
  els.aiHandCount.textContent = `${count} in hand`;
  const mid = (count - 1) / 2;
  const cards = [];
  for (let i = 0; i < count; i += 1) {
    const offset = i - mid;
    const angle = offset * -4.0;
    const lift = Math.abs(offset) * 1.8;
    cards.push(
      `<div class="ai-card-back" style="--back-angle:${angle.toFixed(1)}deg;--back-lift:${lift.toFixed(1)}px" aria-hidden="true">
         <div class="ai-card-inner"></div>
       </div>`
    );
  }
  els.aiHand.innerHTML = cards.join('');
}

function renderShiftPill() {
  const shift = ui.match.activeShift;
  els.table.dataset.weather = shift ? shift.weather : 'calm';
  els.shiftPill.classList.remove('is-active', 'is-gust', 'is-blessing');

  if (shift) {
    els.shiftPill.classList.add('is-active');
    if (shift.id === 'gust') els.shiftPill.classList.add('is-gust');
    if (shift.id === 'blessing') els.shiftPill.classList.add('is-blessing');
    els.shiftPillIcon.innerHTML = renderGlyph(shift.glyph, 13);
    els.shiftPillText.textContent = `${shift.title}: ${shift.short}`;
  } else {
    const nextRound = ui.match.round < 3 ? 3 : ui.match.round % 2 === 0 ? ui.match.round + 1 : ui.match.round + 2;
    els.shiftPillIcon.innerHTML = renderGlyph('ember', 12);
    els.shiftPillText.textContent = `Next Hearth Shift: Turn ${nextRound}`;
  }
}

function renderKindleGaugeAndRibbon(mode) {
  const hero = ui.match.seat('hero');
  const rival = ui.match.seat('rival');
  const chain = hero.chainLevel;
  const boardSuits = ui.match.activeElements('hero');
  const hasPlayableKindle =
    !ui.aiRunning &&
    ui.match.turnOwner === 'hero' &&
    hero.hand.some((c) => ui.match.legalPlayCheck('hero', c) && ui.match.previewChainLevel('hero', c) > 0);

  if (els.boardSuitsRow) {
    els.boardSuitsRow.innerHTML = boardSuits
      .map((elKey) => {
        const theme = ELEMENTS[elKey] || ELEMENTS.flame;
        return `<span class="board-suit-pill" title="${theme.title} on board" style="--suit-border:${theme.rim}">${renderElementCrest(elKey, 11)}</span>`;
      })
      .join('');
  }

  els.kindleGauge.classList.toggle('is-ignited', chain > 0);
  if (chain >= RULES.chainLimit) {
    els.playerKindle.textContent = 'Chain ×3 maxed (2 Burn)';
    els.playerKindle.className = 'kindle-status-text is-ready';
  } else if (chain > 0) {
    els.playerKindle.textContent = hasPlayableKindle ? `Chain ×${chain} · match for ×${chain + 1}` : `Chain ×${chain} active`;
    els.playerKindle.className = 'kindle-status-text is-ready';
  } else if (hasPlayableKindle) {
    els.playerKindle.textContent = 'Kindle ×1 ready in hand';
    els.playerKindle.className = 'kindle-status-text is-ready';
  } else if (boardSuits.length > 0) {
    els.playerKindle.textContent = `Match ${boardSuits.map((id) => ELEMENTS[id].title).join(' / ')}`;
    els.playerKindle.className = 'kindle-status-text';
  } else {
    els.playerKindle.textContent = 'Play a unit to seed suit';
    els.playerKindle.className = 'kindle-status-text';
  }

  els.chainNodes.forEach((node, idx) => {
    const tier = idx + 1;
    node.classList.toggle('is-lit', chain >= tier);
    node.classList.toggle('is-next', hasPlayableKindle && chain + 1 === tier);
  });

  if (mode) {
    els.hintRibbon.hidden = true;
    els.targetPrompt.hidden = false;
    els.targetPrompt.textContent =
      mode.kind === 'spell'
        ? `Casting ${mode.card.name} — click a highlighted target (Esc cancels)`
        : `Attacking with ${mode.unit.name} — click an enemy unit or Vesper (Esc cancels)`;
  } else {
    els.targetPrompt.hidden = true;
    els.hintRibbon.hidden = false;
    const step1Done = hero.field.length > 0;
    const step2Done = chain >= 1;
    const step3Done = chain >= 3;
    const states = [
      step1Done ? 'done' : 'active',
      step2Done ? 'done' : step1Done ? 'active' : 'idle',
      step3Done ? 'done' : step2Done ? 'active' : 'idle',
    ];
    els.hintSteps.forEach((el, idx) => {
      if (!el) return;
      el.classList.toggle('is-active', states[idx] === 'active');
      el.classList.toggle('is-done', states[idx] === 'done');
    });
  }

  const activeChain = ui.match.turnOwner === 'hero' ? chain : rival.chainLevel;
  if (activeChain > 0) {
    els.arenaChainPill.hidden = false;
    els.arenaChainText.textContent =
      ui.match.turnOwner === 'hero' ? `Kindle Chain ×${activeChain}` : `Vesper Chain ×${activeChain}`;
  } else {
    els.arenaChainPill.hidden = true;
  }

  if (rival.chainLevel > 0) {
    els.aiChainChip.hidden = false;
    els.aiChainChip.textContent = `Chain ×${rival.chainLevel}`;
  } else {
    els.aiChainChip.hidden = true;
  }
}

function renderFuryBadge(el, sideState) {
  if (!el) return;
  el.classList.remove('is-ignited', 'is-spent');
  if (sideState.furyQueued) {
    el.textContent = 'Fury +2';
    el.classList.add('is-ignited');
  } else if (sideState.furyUsed) {
    el.textContent = 'Fury used';
    el.classList.add('is-spent');
  } else {
    el.textContent = 'Fury ≤9';
  }
}

function renderVesperBubbleAndMood() {
  const text = ui.match.tauntLine;
  if (els.vesperTauntText && text && text !== ui.lastTaunt) {
    const first = ui.lastTaunt === '';
    ui.lastTaunt = text;
    els.vesperTauntText.textContent = text;
    els.vesperBubble.classList.remove('is-pop');
    void els.vesperBubble.offsetWidth;
    els.vesperBubble.classList.add('is-pop');
    if (!first && ui.screen === 'playing') sound.tauntPip();
  }

  const mood = ui.match.vesperMood || 'calm';
  if (els.aiMedallion && mood !== ui.lastMood) {
    ui.lastMood = mood;
    els.aiMedallion.innerHTML = buildMedallionSvg('rival', mood);
  }
}

function renderEndScreen() {
  const { match } = ui;
  const won = match.victor === 'hero';
  if (els.endVesperArt) {
    els.endVesperArt.innerHTML = buildVesperPortrait(won ? 'singed' : 'smug');
  }
  if (els.endVesperQuote) {
    els.endVesperQuote.textContent = `"${match.tauntLine}"`;
  }
  els.endKicker.textContent = won
    ? match.metrics.heroFuryFired
      ? 'Comeback Victory · Hearth Claimed'
      : 'Victory · Hearth Claimed'
    : 'Defeat · Hearth Held';
  els.endTitle.textContent = won ? 'You extinguished Vesper' : 'Vesper kept the hearth';
  els.endSubtitle.textContent = won
    ? `Won on Turn ${match.round} with ${match.seat('hero').hp} HP remaining.`
    : `Vesper prevailed on Turn ${match.round} with ${match.seat('rival').hp} HP left.`;

  els.endStats.innerHTML = `
    <div class="end-stat"><span class="end-stat-label">Turns played</span><span class="end-stat-value">${match.round}</span></div>
    <div class="end-stat"><span class="end-stat-label">Best Kindle Chain</span><span class="end-stat-value">${match.metrics.heroPeakChain > 0 ? `×${match.metrics.heroPeakChain}` : '—'}</span></div>
    <div class="end-stat"><span class="end-stat-label">Damage dealt</span><span class="end-stat-value">${match.metrics.heroDamage}</span></div>
    <div class="end-stat"><span class="end-stat-label">Hearth Shifts</span><span class="end-stat-value">${match.metrics.shiftsTriggered}</span></div>
  `;
}

function render() {
  const { match } = ui;
  const hero = match.seat('hero');
  const rival = match.seat('rival');
  const mode = getActiveTargetMode();

  els.titleOverlay.hidden = ui.screen !== 'title';
  els.endOverlay.hidden = ui.screen !== 'ended';
  els.rulesModal.hidden = !ui.rulesOpen;
  if (ui.screen === 'ended') renderEndScreen();

  els.aiLife.textContent = String(rival.hp);
  els.playerLife.textContent = String(hero.hp);
  els.aiLifeBar.style.width = `${Math.max(0, Math.min(100, (rival.hp / RULES.baseHp) * 100))}%`;
  els.playerLifeBar.style.width = `${Math.max(0, Math.min(100, (hero.hp / RULES.baseHp) * 100))}%`;
  els.aiDeckCount.textContent = String(rival.drawPile.length);
  els.playerDeckCount.textContent = String(hero.drawPile.length);

  renderFuryBadge(els.aiFuryBadge, rival);
  renderFuryBadge(els.playerFuryBadge, hero);
  renderVesperBubbleAndMood();
  renderShiftPill();

  renderEmberPips(els.aiEmbers, rival.mana, rival.manaCap, true);
  renderEmberPips(els.playerEmbers, hero.mana, hero.manaCap, false);
  els.playerEmberText.textContent = `${hero.mana} / ${hero.manaCap}`;

  renderKindleGaugeAndRibbon(mode);

  const aiFaceTargetable = isTargetValid(mode, { kind: 'hero', seat: 'rival' });
  els.aiPortrait.classList.toggle('is-targetable', aiFaceTargetable);
  els.aiPortrait.disabled = !aiFaceTargetable;

  const playerTurn = match.turnOwner === 'hero' && !ui.aiRunning && !match.victor;
  els.turnBadge.textContent = `Turn ${match.round} · ${playerTurn ? 'Your turn' : "Vesper's turn"}`;
  els.turnBadge.classList.toggle('is-rival', !playerTurn);
  els.endTurnBtn.disabled = !playerTurn;

  els.muteBtn.innerHTML = `${renderGlyph(sound.isMuted ? 'audioOff' : 'audioOn', 15)}<span>${sound.isMuted ? 'Muted' : 'Sound'}</span><kbd>M</kbd>`;

  if (els.statusLine) els.statusLine.textContent = match.feedLine;
  renderAiHand();
  renderBoardLane(els.aiBoard, 'rival', mode);
  renderBoardLane(els.playerBoard, 'hero', mode);
  renderPlayerHand();
}

function handleKeyDown(event) {
  if (event.repeat) return;
  const key = event.key;

  if (key === 'm' || key === 'M') {
    sound.flipMute();
    render();
    return;
  }

  if (key === 'Escape') {
    if (ui.rulesOpen) {
      ui.rulesOpen = false;
      render();
      return;
    }
    if (ui.selectedHandId || ui.selectedAttackerId) {
      clearSelection();
      render();
    }
    return;
  }

  if ((ui.screen === 'title' || ui.screen === 'ended') && (key === 'Enter' || key === ' ')) {
    event.preventDefault();
    startNewMatch();
    return;
  }

  if (ui.screen !== 'playing' || ui.rulesOpen) return;

  if (key === 'Enter') {
    event.preventDefault();
    handleEndTurn();
    return;
  }

  if (/^[1-5]$/.test(key)) {
    const idx = Number(key) - 1;
    const card = ui.match.seat('hero').hand[idx];
    if (card) handleHandCardClick(card.instanceId);
  }
}

function init() {
  cacheElements();
  if (els.playerMedallion) els.playerMedallion.innerHTML = buildMedallionSvg('hero');
  if (els.aiMedallion) els.aiMedallion.innerHTML = buildMedallionSvg('rival', 'calm');
  initAmbientEmbers();
  initParallax();
  renderTitleShowcase();

  els.playBtn.addEventListener('click', () => startNewMatch());
  els.rematchBtn.addEventListener('click', () => startNewMatch());
  els.newGameBtn.addEventListener('click', () => startNewMatch());
  els.endTurnBtn.addEventListener('click', handleEndTurn);
  els.aiPortrait.addEventListener('click', () => handleHeroFaceClick('rival'));
  els.muteBtn.addEventListener('click', () => {
    sound.flipMute();
    render();
  });
  els.rulesBtn.addEventListener('click', () => {
    ui.rulesOpen = !ui.rulesOpen;
    render();
  });
  els.closeRulesBtn.addEventListener('click', () => {
    ui.rulesOpen = false;
    render();
  });
  els.rulesModal.addEventListener('click', (e) => {
    if (e.target === els.rulesModal) {
      ui.rulesOpen = false;
      render();
    }
  });
  els.table.addEventListener('click', (e) => {
    if (!ui.selectedHandId && !ui.selectedAttackerId) return;
    if (e.target.closest('button')) return;
    clearSelection();
    render();
  });

  window.addEventListener('keydown', handleKeyDown);
  render();
}

init();
