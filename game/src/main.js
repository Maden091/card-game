/**
 * Ember Duel v3 — Interactive browser tabletop renderer, Kindle Chain juice,
 * ambient hearth embers, 3-step hint ribbon, live Vesper speech bubble, and input controller.
 */

import { CARD_BY_ID, SUITS, cardArtSvg, rarityGemSvg, suitGlyphSvg, uiIconSvg, vesperHeroSvg } from './cards.js';
import {
  MAX_BOARD_SIZE,
  MAX_KINDLE_CHAIN,
  STARTING_LIFE,
  attackTarget,
  canCreatureAttack,
  canPlayCard,
  chooseNextAiAction,
  createGame,
  getAttackTargets,
  getBoardSuits,
  getKindleChainPreview,
  getSpellTargets,
  playCard,
  startTurn,
} from './engine.js';
import { SoundEngine } from './audio.js';

const sound = new SoundEngine();

const ui = {
  screen: 'title', // 'title' | 'playing' | 'ended'
  state: createGame(),
  selectedHandUid: null,
  selectedAttackerUid: null,
  aiRunning: false,
  rulesOpen: false,
  justEnteredUids: new Set(),
  hitUids: new Set(),
  buffedUids: new Set(),
  lungingUid: null,
  lastTaunt: '',
  bannerTimer: null,
  timers: [],
};

const els = {};

function cacheElements() {
  els.table = document.getElementById('table-root');
  els.ambientEmbers = document.getElementById('ambient-embers');
  els.titleOverlay = document.getElementById('title-overlay');
  els.titleVesperArt = document.getElementById('title-vesper-art');
  els.titleCardFan = document.getElementById('title-card-fan');
  els.endOverlay = document.getElementById('end-overlay');
  els.endVesperArt = document.getElementById('end-vesper-art');
  els.endVesperQuote = document.getElementById('end-vesper-quote');
  els.rulesModal = document.getElementById('rules-modal');

  els.aiLife = document.getElementById('ai-life');
  els.aiLifeBar = document.getElementById('ai-life-bar');
  els.aiPortrait = document.getElementById('ai-portrait');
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
  ui.selectedHandUid = null;
  ui.selectedAttackerUid = null;
}

function suitStyleVars(suitId) {
  const s = SUITS[suitId] || SUITS.flame;
  return `--suit-ink:${s.ink};--suit-deep:${s.deep};--suit-tint:${s.tint};--suit-frame-bg:${s.frameBg};--suit-border:${s.border}`;
}

function initAmbientEmbers() {
  if (!els.ambientEmbers) return;
  const motes = [];
  for (let i = 0; i < 14; i++) {
    const left = (i * 7.3 + 4) % 96;
    const size = 3 + (i % 3) * 1.4;
    const dur = 6.5 + (i % 5) * 1.4;
    const delay = -(i * 0.9);
    const drift = ((i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 9));
    motes.push(
      `<span class="ambient-mote" style="left:${left.toFixed(1)}%;--mote-size:${size}px;--mote-dur:${dur.toFixed(1)}s;--mote-delay:${delay.toFixed(1)}s;--mote-drift:${drift}px"></span>`
    );
  }
  els.ambientEmbers.innerHTML = motes.join('');
}

function renderTitleShowcase() {
  if (els.titleVesperArt) {
    els.titleVesperArt.innerHTML = vesperHeroSvg('title');
  }
  if (!els.titleCardFan) return;
  const picks = [
    CARD_BY_ID['ember-drake'],
    CARD_BY_ID['cinder-owl'],
    CARD_BY_ID['thorn-warden'],
  ].filter(Boolean);

  els.titleCardFan.innerHTML = picks
    .map(
      (card) => `
      <div class="board-card showcase-card rarity-${card.rarity}" style="${suitStyleVars(card.suit)}">
        <div class="card-top-bar">
          <span class="card-title">${card.name}</span>
          <span class="card-suit-badge">${suitGlyphSvg(card.suit, 12)}</span>
        </div>
        <div class="art-frame board-art-wrap">${cardArtSvg(card)}</div>
        <div class="rarity-divider"><span class="rarity-gem-holder">${rarityGemSvg(card.rarity)}</span></div>
        <div class="card-stats">
          <span class="stat-pill stat-atk">${uiIconSvg('sword', 11)}<span>${card.atk}</span></span>
          <span class="stat-pill stat-hp">${uiIconSvg('heart', 11)}<span>${card.hp}</span></span>
        </div>
      </div>
    `
    )
    .join('');
}

function startNewMatch(seed) {
  clearScheduled();
  const urlSeed = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('seed') : null;
  const resolvedSeed = seed !== undefined ? seed : urlSeed ? Number(urlSeed) : undefined;
  ui.state = createGame(resolvedSeed !== undefined && Number.isFinite(resolvedSeed) ? { seed: resolvedSeed } : {});
  ui.screen = 'playing';
  ui.aiRunning = false;
  ui.rulesOpen = false;
  ui.justEnteredUids.clear();
  ui.hitUids.clear();
  ui.buffedUids.clear();
  ui.lungingUid = null;
  ui.lastTaunt = '';
  clearSelection();
  if (els.eventBanner) els.eventBanner.hidden = true;
  els.table.classList.remove('has-banner');
  sound.playCard();
  render();
}

function triggerBoardShake() {
  els.table.classList.remove('is-shaking');
  void els.table.offsetWidth;
  els.table.classList.add('is-shaking');
  schedule(() => els.table.classList.remove('is-shaking'), 340);
}

function pulseLife(side) {
  const targetEl = side === 'player' ? els.playerPortrait : els.aiPortrait;
  if (!targetEl) return;
  targetEl.classList.remove('life-pulse');
  void targetEl.offsetWidth;
  targetEl.classList.add('life-pulse');
  schedule(() => targetEl.classList.remove('life-pulse'), 360);
}

function showEventBanner(kicker, title, { rival = false, fury = false, duration = 1400 } = {}) {
  if (!els.eventBanner) return;
  if (ui.bannerTimer) window.clearTimeout(ui.bannerTimer);
  els.eventBannerKicker.textContent = kicker;
  els.eventBannerTitle.textContent = title;
  els.eventBanner.classList.toggle('is-rival', rival);
  els.eventBanner.classList.toggle('is-fury', fury);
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
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'spark-particle';
    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.175);
    const dist = 34 + Math.random() * 44;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    els.vfxLayer.appendChild(p);
    schedule(() => p.remove(), 680);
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
  schedule(() => ring.remove(), 520);
}

function spawnFloaterAt(x, y, text, variant = 'damage') {
  if (!els.floaterLayer) return;
  const node = document.createElement('div');
  node.className = `floater floater-${variant}`;
  node.textContent = text;
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  els.floaterLayer.appendChild(node);
  schedule(() => node.remove(), 980);
}

function spawnFloater(anchorEl, text, variant = 'damage', yRatio = 0.42) {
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
      y: rect.top - rootRect.top + rect.height * 0.4,
    });
  });
  return map;
}

function findUnitElement(uid) {
  return document.querySelector(`[data-board-uid="${uid}"]`);
}

function processEvents(events, cachedPositions = null) {
  for (const ev of events) {
    if (ev.type === 'play-creature') {
      ui.justEnteredUids.add(ev.card.uid);
      sound.playCard();
      schedule(() => ui.justEnteredUids.delete(ev.card.uid), 420);
    } else if (ev.type === 'play-spell') {
      sound.spellCast();
      const suitColor = (SUITS[ev.card.suit] || SUITS.flame).bright;
      if (ev.card.effect?.kind === 'damage-all-creatures') {
        const lane = ev.side === 'player' ? els.aiBoard : els.playerBoard;
        if (lane) {
          lane.classList.remove('is-spell-sweeping');
          void lane.offsetWidth;
          lane.classList.add('is-spell-sweeping');
          schedule(() => lane.classList.remove('is-spell-sweeping'), 440);
          const pos = getAnchorCenter(lane);
          if (pos) spawnSpellRing(pos.x, pos.y, suitColor);
        }
      } else if (ev.target) {
        let pos = null;
        if (ev.target.kind === 'face') {
          pos = getAnchorCenter(ev.target.side === 'ai' ? els.aiPortrait : els.playerPortrait);
        } else {
          pos = (cachedPositions && cachedPositions.get(ev.target.uid)) || getAnchorCenter(findUnitElement(ev.target.uid));
        }
        if (pos) {
          spawnSpellRing(pos.x, pos.y, suitColor);
          spawnSparkBurst(pos.x, pos.y, 8);
        }
      }
    } else if (ev.type === 'kindle') {
      sound.kindle(ev.chain);
      const suit = SUITS[ev.suit] || SUITS.flame;
      const laneEl = ev.side === 'player' ? els.playerBoard : els.aiBoard;
      const lanePos = getAnchorCenter(laneEl);
      if (lanePos) {
        spawnSparkBurst(lanePos.x, lanePos.y, 10 + ev.chain * 5);
        spawnSpellRing(lanePos.x, lanePos.y, '#ffb84d');
      }

      const kicker = ev.side === 'player' ? `${suit.label} Resonance` : `Vesper · ${suit.label}`;
      const bannerTitle =
        ev.chain === 1
          ? 'KINDLE ×1 · +1 EMBER'
          : ev.chain === 2
            ? 'KINDLE CHAIN ×2 · +1/+1'
            : 'KINDLE CHAIN ×3 · 2 BURN';
      showEventBanner(kicker, bannerTitle, { rival: ev.side === 'ai', duration: 1450 });
      if (ev.chain >= 3) triggerBoardShake();
    } else if (ev.type === 'hearth-fury') {
      sound.hearthFury();
      const portrait = ev.side === 'player' ? els.playerPortrait : els.aiPortrait;
      const pos = getAnchorCenter(portrait);
      if (pos) {
        spawnSparkBurst(pos.x, pos.y, 16);
        spawnSpellRing(pos.x, pos.y, '#ffcf5c');
      }
      showEventBanner(
        ev.side === 'player' ? 'Comeback Spark' : 'Rival Comeback',
        ev.side === 'player' ? 'HEARTH FURY · +2 EMBERS & DRAW' : 'VESPER FURY · +2 EMBERS & DRAW',
        { rival: ev.side === 'ai', fury: true, duration: 1550 }
      );
      triggerBoardShake();
    } else if (ev.type === 'attack') {
      sound.attack();
    } else if (ev.type === 'damage-face') {
      const heavy = ev.amount >= 4;
      sound.hit(heavy);
      pulseLife(ev.side);
      const anchor = ev.side === 'player' ? els.playerPortrait : els.aiPortrait;
      const pos = getAnchorCenter(anchor, ev.side === 'ai' ? 1.15 : -0.18);
      if (pos) {
        spawnFloaterAt(pos.x + 80, pos.y, `-${ev.amount}`, heavy ? 'heavy' : 'damage');
        if (heavy) spawnSparkBurst(pos.x, pos.y, 10);
      }
      if (heavy) triggerBoardShake();
    } else if (ev.type === 'damage-creature') {
      const heavy = ev.amount >= 4;
      sound.hit(heavy);
      ui.hitUids.add(ev.uid);
      schedule(() => ui.hitUids.delete(ev.uid), 320);
      const saved = cachedPositions && cachedPositions.get(ev.uid);
      if (saved) {
        spawnFloaterAt(saved.x, saved.y, `-${ev.amount}`, heavy ? 'heavy' : 'damage');
        if (heavy) spawnSparkBurst(saved.x, saved.y, 8);
      } else {
        const unitEl = findUnitElement(ev.uid);
        spawnFloater(unitEl || (ev.side === 'player' ? els.playerBoard : els.aiBoard), `-${ev.amount}`, heavy ? 'heavy' : 'damage');
      }
      if (heavy) triggerBoardShake();
    } else if (ev.type === 'heal-face') {
      sound.heal();
      pulseLife(ev.side);
      const anchor = ev.side === 'player' ? els.playerPortrait : els.aiPortrait;
      const pos = getAnchorCenter(anchor, ev.side === 'ai' ? 1.15 : -0.18);
      if (pos) spawnFloaterAt(pos.x + 80, pos.y, `+${ev.amount}`, 'heal');
    } else if (ev.type === 'buff-creature') {
      sound.heal();
      ui.buffedUids.add(ev.uid);
      schedule(() => ui.buffedUids.delete(ev.uid), 420);
      const label = ev.atk > 0 ? `+${ev.atk}/+${ev.hp}` : `+0/+${ev.hp}`;
      const saved = cachedPositions && cachedPositions.get(ev.uid);
      if (saved) {
        spawnFloaterAt(saved.x, saved.y - 6, label, 'buff');
      } else {
        const unitEl = findUnitElement(ev.uid);
        spawnFloater(unitEl || els.playerBoard, label, 'buff');
      }
    } else if (ev.type === 'game-over') {
      ui.aiRunning = false;
      clearSelection();
      schedule(() => {
        ui.screen = 'ended';
        if (ev.winner === 'player') sound.win();
        else sound.lose();
        render();
      }, 560);
    }
  }
}

function getActiveTargetMode() {
  const { state } = ui;
  if (state.winner || state.activeSide !== 'player' || ui.aiRunning) return null;

  if (ui.selectedHandUid) {
    const card = state.sides.player.hand.find((c) => c.uid === ui.selectedHandUid);
    if (!card) return null;
    const targets = getSpellTargets(state, 'player', card);
    if (!targets) return null;
    return { kind: 'spell', card, targets };
  }

  if (ui.selectedAttackerUid) {
    const unit = state.sides.player.board.find((c) => c.uid === ui.selectedAttackerUid);
    if (!unit || !canCreatureAttack(state, 'player', unit)) return null;
    return { kind: 'attack', unit, targets: getAttackTargets(state, 'player') };
  }

  return null;
}

function isTargetValid(mode, descriptor) {
  if (!mode) return false;
  return mode.targets.some(
    (t) =>
      t.kind === descriptor.kind &&
      t.side === descriptor.side &&
      (t.kind === 'face' || t.uid === descriptor.uid)
  );
}

function handleHandCardClick(uid) {
  const { state } = ui;
  if (ui.screen !== 'playing' || ui.aiRunning || state.activeSide !== 'player' || state.winner) return;

  const card = state.sides.player.hand.find((c) => c.uid === uid);
  if (!card) return;

  if (!canPlayCard(state, 'player', card)) {
    if (card.type === 'creature' && state.sides.player.board.length >= MAX_BOARD_SIZE) {
      state.lastLog = 'Arena row full (4 creatures max).';
    } else if (card.cost > state.sides.player.embers) {
      state.lastLog = `Need ${card.cost} Embers for ${card.name}.`;
    } else {
      state.lastLog = `${card.name} has no valid target right now.`;
    }
    render();
    return;
  }

  if (ui.selectedHandUid === uid) {
    clearSelection();
    render();
    return;
  }

  ui.selectedAttackerUid = null;
  const targets = getSpellTargets(state, 'player', card);
  if (targets) {
    ui.selectedHandUid = uid;
    sound.select();
    render();
    return;
  }

  const positions = captureUnitPositions();
  const res = playCard(state, 'player', uid, null);
  if (res.ok) {
    clearSelection();
    render();
    processEvents(res.events, positions);
    render();
  }
}

function handleBoardUnitClick(side, uid) {
  const { state } = ui;
  if (ui.screen !== 'playing' || ui.aiRunning || state.activeSide !== 'player' || state.winner) return;

  const mode = getActiveTargetMode();
  const desc = { kind: 'creature', side, uid };

  if (mode && isTargetValid(mode, desc)) {
    if (mode.kind === 'spell') {
      const positions = captureUnitPositions();
      const res = playCard(state, 'player', mode.card.uid, desc);
      if (res.ok) {
        clearSelection();
        render();
        processEvents(res.events, positions);
        render();
      }
      return;
    }
    if (mode.kind === 'attack') {
      executeAttack('player', mode.unit.uid, desc);
      return;
    }
  }

  if (side === 'player') {
    const unit = state.sides.player.board.find((c) => c.uid === uid);
    if (!unit) return;
    if (!canCreatureAttack(state, 'player', unit)) return;
    if (ui.selectedAttackerUid === uid) {
      clearSelection();
    } else {
      ui.selectedHandUid = null;
      ui.selectedAttackerUid = uid;
      sound.select();
    }
    render();
  }
}

function handleFaceClick(side) {
  const { state } = ui;
  if (ui.screen !== 'playing' || ui.aiRunning || state.activeSide !== 'player' || state.winner) return;

  const mode = getActiveTargetMode();
  const desc = { kind: 'face', side };
  if (!mode || !isTargetValid(mode, desc)) return;

  if (mode.kind === 'spell') {
    const res = playCard(state, 'player', mode.card.uid, desc);
    if (res.ok) {
      clearSelection();
      render();
      processEvents(res.events);
      render();
    }
  } else if (mode.kind === 'attack') {
    executeAttack('player', mode.unit.uid, desc);
  }
}

function executeAttack(side, attackerUid, target) {
  ui.lungingUid = attackerUid;
  render();
  schedule(() => {
    const positions = captureUnitPositions();
    ui.lungingUid = null;
    const res = attackTarget(ui.state, side, attackerUid, target);
    if (res.ok) {
      clearSelection();
      processEvents(res.events, positions);
    }
    render();
  }, 155);
}

function handleEndTurn() {
  const { state } = ui;
  if (ui.screen !== 'playing' || ui.aiRunning || state.activeSide !== 'player' || state.winner) return;

  clearSelection();
  sound.endTurn();
  const events = startTurn(state, 'ai');
  processEvents(events);
  ui.aiRunning = true;
  render();
  schedule(runAiStep, 620);
}

function runAiStep() {
  const { state } = ui;
  if (ui.screen !== 'playing' || state.winner || state.activeSide !== 'ai') {
    ui.aiRunning = false;
    render();
    return;
  }

  const action = chooseNextAiAction(state);
  if (action.kind === 'end') {
    const events = startTurn(state, 'player');
    ui.aiRunning = false;
    processEvents(events);
    render();
    return;
  }

  if (action.kind === 'play') {
    const positions = captureUnitPositions();
    const res = playCard(state, 'ai', action.cardUid, action.target);
    if (res.ok) {
      render();
      processEvents(res.events, positions);
      render();
    }
    if (!state.winner) {
      schedule(runAiStep, 740);
    }
    return;
  }

  if (action.kind === 'attack') {
    ui.lungingUid = action.attackerUid;
    render();
    schedule(() => {
      const positions = captureUnitPositions();
      ui.lungingUid = null;
      const res = attackTarget(state, 'ai', action.attackerUid, action.target);
      if (res.ok) {
        processEvents(res.events, positions);
      }
      render();
      if (!state.winner) {
        schedule(runAiStep, 660);
      }
    }, 185);
  }
}

function renderEmberPips(container, current, max, compact = false) {
  const pips = [];
  const total = Math.max(max, current);
  const iconSize = compact ? 10 : 12;
  for (let i = 0; i < total; i++) {
    const filled = i < current;
    const bonus = i >= max;
    pips.push(
      `<span class="ember-pip ${filled ? 'is-filled' : ''} ${bonus ? 'is-bonus' : ''}" aria-hidden="true">${uiIconSvg('ember', iconSize)}</span>`
    );
  }
  container.innerHTML = pips.join('');
}

function renderTraitBadges(traits, suit) {
  const out = [];
  if (suit === 'wild') {
    out.push(`<span class="trait-tag trait-wild">${suitGlyphSvg('wild', 10)}<span>Wild</span></span>`);
  }
  if (traits && traits.length > 0) {
    for (const t of traits) {
      if (t === 'ward') {
        out.push(`<span class="trait-tag trait-ward">${uiIconSvg('shield', 10)}<span>Ward</span></span>`);
      } else if (t === 'swift') {
        out.push(`<span class="trait-tag trait-swift">${uiIconSvg('bolt', 10)}<span>Swift</span></span>`);
      }
    }
  }
  return out.join('');
}

function renderBoardLane(container, side, mode) {
  const units = ui.state.sides[side].board;
  if (units.length === 0) {
    container.innerHTML = `<div class="lane-empty">${
      side === 'ai' ? "Vesper's side of the felt is open" : 'Play a creature onto the felt to seed a suit'
    }</div>`;
    return;
  }

  container.innerHTML = units
    .map((unit, idx) => {
      const suit = SUITS[unit.suit];
      const ready = side === 'player' && !ui.aiRunning && canCreatureAttack(ui.state, 'player', unit);
      const selected = side === 'player' && ui.selectedAttackerUid === unit.uid;
      const validTarget = isTargetValid(mode, { kind: 'creature', side, uid: unit.uid });
      const entering = ui.justEnteredUids.has(unit.uid);
      const hit = ui.hitUids.has(unit.uid);
      const buffed = ui.buffedUids.has(unit.uid);
      const lunging = ui.lungingUid === unit.uid;
      const damaged = unit.hp < unit.maxHp;

      const classes = [
        'board-card',
        `suit-${unit.suit}`,
        `rarity-${unit.rarity}`,
        ready ? 'is-ready' : '',
        selected ? 'is-selected' : '',
        validTarget ? 'is-targetable' : '',
        entering ? 'is-entering' : '',
        hit ? 'is-hit' : '',
        buffed ? 'is-buffed' : '',
        lunging ? (side === 'player' ? 'is-lunging-up' : 'is-lunging-down') : '',
      ]
        .filter(Boolean)
        .join(' ');

      const bobDelay = ((idx * 0.45) + (side === 'ai' ? 0.25 : 0)).toFixed(2);

      return `
        <button type="button" class="${classes}" data-board-uid="${unit.uid}" data-board-side="${side}" style="--bob-delay:${bobDelay}s;${suitStyleVars(unit.suit)}" title="${unit.flavor || unit.text}">
          <span class="board-card-inner">
            ${ready ? '<span class="ready-chip">Ready</span>' : ''}
            <span class="card-top-bar">
              <span class="card-title">${unit.name}</span>
              <span class="card-suit-badge" title="${suit.label}">${suitGlyphSvg(unit.suit, 12)}</span>
            </span>
            <span class="art-frame board-art-wrap">${cardArtSvg(unit)}</span>
            <span class="rarity-divider"><span class="rarity-gem-holder">${rarityGemSvg(unit.rarity)}</span></span>
            <span class="board-traits">${renderTraitBadges(unit.traits, unit.suit)}</span>
            <span class="card-stats">
              <span class="stat-pill stat-atk" title="Attack">${uiIconSvg('sword', 12)}<span>${unit.atk}</span></span>
              <span class="stat-pill stat-hp ${damaged ? 'is-damaged' : ''}" title="Health">${uiIconSvg('heart', 12)}<span>${unit.hp}</span></span>
            </span>
          </span>
        </button>
      `;
    })
    .join('');

  container.querySelectorAll('.board-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleBoardUnitClick(btn.dataset.boardSide, btn.dataset.boardUid);
    });
  });
}

function renderPlayerHand() {
  const hand = ui.state.sides.player.hand;
  const count = hand.length;
  const mid = (count - 1) / 2;

  els.playerHand.innerHTML = hand
    .map((card, index) => {
      const suit = SUITS[card.suit];
      const playable = !ui.aiRunning && canPlayCard(ui.state, 'player', card);
      const selected = ui.selectedHandUid === card.uid;
      const chainTier = playable ? getKindleChainPreview(ui.state, 'player', card) : 0;
      const offset = index - mid;
      const angle = offset * 2.4;
      const drop = Math.abs(offset) * Math.abs(offset) * 1.6;
      const keyNum = index < 5 ? index + 1 : null;

      const classes = [
        'hand-card',
        `suit-${card.suit}`,
        `rarity-${card.rarity}`,
        card.type === 'spell' ? 'is-spell' : 'is-creature',
        playable ? 'is-playable' : 'is-dimmed',
        selected ? 'is-selected' : '',
        chainTier > 0 ? 'is-kindle-ready' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const kindleBadge =
        chainTier > 0
          ? `<span class="kindle-badge-pill">${uiIconSvg('ember', 10)}<span>Kindle ×${chainTier}</span></span>`
          : '';

      const footerHtml =
        card.type === 'creature'
          ? `<div class="card-stats">
               <span class="stat-pill stat-atk">${uiIconSvg('sword', 12)}<span>${card.atk}</span></span>
               <span class="stat-pill stat-hp">${uiIconSvg('heart', 12)}<span>${card.hp}</span></span>
             </div>`
          : `<div class="spell-type-row"><span>${suit.label} Spell</span>${kindleBadge}</div>`;

      return `
        <button
          type="button"
          class="${classes}"
          data-hand-uid="${card.uid}"
          style="--fan-angle:${angle.toFixed(1)}deg;--fan-drop:${drop.toFixed(1)}px;${suitStyleVars(card.suit)}"
        >
          <span class="cost-badge" title="Ember cost">${card.cost}</span>
          ${keyNum ? `<kbd class="card-keycap">${keyNum}</kbd>` : ''}
          <div class="card-top-bar">
            <span class="card-title">${card.name}</span>
            <span class="card-suit-badge" title="${suit.label}">${suitGlyphSvg(card.suit, 12)}</span>
          </div>
          <div class="art-frame hand-art-wrap">${cardArtSvg(card)}</div>
          <div class="rarity-divider"><span class="rarity-gem-holder">${rarityGemSvg(card.rarity)}</span></div>
          <div class="card-body">
            ${card.type === 'creature' && kindleBadge ? kindleBadge : ''}
            <p class="card-text">${card.text}</p>
            ${!kindleBadge && card.flavor ? `<p class="card-flavor">${card.flavor}</p>` : ''}
          </div>
          ${footerHtml}
        </button>
      `;
    })
    .join('');

  els.playerHand.querySelectorAll('.hand-card').forEach((btn) => {
    btn.addEventListener('click', () => handleHandCardClick(btn.dataset.handUid));
  });
}

function renderAiHand() {
  const count = ui.state.sides.ai.hand.length;
  els.aiHandCount.textContent = `${count} in hand`;
  const mid = (count - 1) / 2;
  const cards = [];
  for (let i = 0; i < count; i++) {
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

function renderKindleGaugeAndRibbon(mode) {
  const player = ui.state.sides.player;
  const ai = ui.state.sides.ai;
  const chain = player.kindleChain;
  const boardSuits = getBoardSuits(ui.state, 'player');
  const hasPlayableKindle =
    !ui.aiRunning &&
    ui.state.activeSide === 'player' &&
    player.hand.some((c) => canPlayCard(ui.state, 'player', c) && getKindleChainPreview(ui.state, 'player', c) > 0);

  if (els.boardSuitsRow) {
    els.boardSuitsRow.innerHTML = boardSuits
      .map((suitId) => {
        const s = SUITS[suitId];
        return `<span class="board-suit-pill" title="${s.label} on board" style="--suit-border:${s.border}">${suitGlyphSvg(suitId, 11)}</span>`;
      })
      .join('');
  }

  els.kindleGauge.classList.toggle('is-ignited', chain > 0);
  if (chain >= MAX_KINDLE_CHAIN) {
    els.playerKindle.textContent = 'Chain ×3 maxed (2 Burn)';
    els.playerKindle.className = 'kindle-status-text is-ready';
  } else if (chain > 0) {
    els.playerKindle.textContent = hasPlayableKindle ? `Chain ×${chain} · match for ×${chain + 1}` : `Chain ×${chain} active`;
    els.playerKindle.className = 'kindle-status-text is-ready';
  } else if (hasPlayableKindle) {
    els.playerKindle.textContent = 'Kindle ×1 ready in hand';
    els.playerKindle.className = 'kindle-status-text is-ready';
  } else if (boardSuits.length > 0) {
    els.playerKindle.textContent = `Match ${boardSuits.map((id) => SUITS[id].label).join(' / ')}`;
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

  // 3-Step Teaching Hint Ribbon vs active targeting prompt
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
    const step1Done = player.board.length > 0;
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

  const activeChain = ui.state.activeSide === 'player' ? chain : ai.kindleChain;
  if (activeChain > 0) {
    els.arenaChainPill.hidden = false;
    els.arenaChainText.textContent =
      ui.state.activeSide === 'player' ? `Kindle Chain ×${activeChain}` : `Vesper Chain ×${activeChain}`;
  } else {
    els.arenaChainPill.hidden = true;
  }

  if (ai.kindleChain > 0) {
    els.aiChainChip.hidden = false;
    els.aiChainChip.textContent = `Chain ×${ai.kindleChain}`;
  } else {
    els.aiChainChip.hidden = true;
  }
}

function renderFuryBadge(el, sideState) {
  if (!el) return;
  el.classList.remove('is-ignited', 'is-spent');
  if (sideState.pendingFury) {
    el.textContent = 'Fury +2';
    el.classList.add('is-ignited');
  } else if (sideState.hearthFuryUsed) {
    el.textContent = 'Fury used';
    el.classList.add('is-spent');
  } else {
    el.textContent = 'Fury ≤9';
  }
}

function renderVesperBubble() {
  const text = ui.state.vesperTaunt;
  if (!els.vesperTauntText || !text) return;
  if (text !== ui.lastTaunt) {
    ui.lastTaunt = text;
    els.vesperTauntText.textContent = text;
    els.vesperBubble.classList.remove('is-pop');
    void els.vesperBubble.offsetWidth;
    els.vesperBubble.classList.add('is-pop');
  }
}

function renderEndScreen() {
  const { state } = ui;
  const won = state.winner === 'player';
  if (els.endVesperArt) {
    els.endVesperArt.innerHTML = vesperHeroSvg(won ? 'victory' : 'defeat');
  }
  if (els.endVesperQuote) {
    els.endVesperQuote.textContent = `"${state.vesperTaunt}"`;
  }
  els.endKicker.textContent = won ? 'Victory · Hearth Claimed' : 'Defeat · Hearth Held';
  els.endTitle.textContent = won ? 'You extinguished Vesper' : 'Vesper kept the hearth';
  els.endSubtitle.textContent = won
    ? `Won on Turn ${state.turn} with ${state.sides.player.life} HP remaining.`
    : `Vesper prevailed on Turn ${state.turn} with ${state.sides.ai.life} HP left.`;

  els.endStats.innerHTML = `
    <div class="end-stat"><span class="end-stat-label">Turns played</span><span class="end-stat-value">${state.turn}</span></div>
    <div class="end-stat"><span class="end-stat-label">Best Kindle Chain</span><span class="end-stat-value">${state.stats.maxKindleChain > 0 ? `×${state.stats.maxKindleChain}` : '—'}</span></div>
    <div class="end-stat"><span class="end-stat-label">Damage dealt</span><span class="end-stat-value">${state.stats.damageDealt}</span></div>
    <div class="end-stat"><span class="end-stat-label">Hearth Fury</span><span class="end-stat-value">${state.stats.playerFuryUsed ? 'Ignited' : 'Unneeded'}</span></div>
  `;
}

function render() {
  const { state } = ui;
  const mode = getActiveTargetMode();

  els.titleOverlay.hidden = ui.screen !== 'title';
  els.endOverlay.hidden = ui.screen !== 'ended';
  els.rulesModal.hidden = !ui.rulesOpen;
  if (ui.screen === 'ended') renderEndScreen();

  els.aiLife.textContent = String(state.sides.ai.life);
  els.playerLife.textContent = String(state.sides.player.life);
  els.aiLifeBar.style.width = `${Math.max(0, Math.min(100, (state.sides.ai.life / STARTING_LIFE) * 100))}%`;
  els.playerLifeBar.style.width = `${Math.max(0, Math.min(100, (state.sides.player.life / STARTING_LIFE) * 100))}%`;
  els.aiDeckCount.textContent = String(state.sides.ai.deck.length);
  els.playerDeckCount.textContent = String(state.sides.player.deck.length);

  renderFuryBadge(els.aiFuryBadge, state.sides.ai);
  renderFuryBadge(els.playerFuryBadge, state.sides.player);
  renderVesperBubble();

  renderEmberPips(els.aiEmbers, state.sides.ai.embers, state.sides.ai.maxEmbers, true);
  renderEmberPips(els.playerEmbers, state.sides.player.embers, state.sides.player.maxEmbers, false);
  els.playerEmberText.textContent = `${state.sides.player.embers} / ${state.sides.player.maxEmbers}`;

  renderKindleGaugeAndRibbon(mode);

  const aiFaceTargetable = isTargetValid(mode, { kind: 'face', side: 'ai' });
  els.aiPortrait.classList.toggle('is-targetable', aiFaceTargetable);
  els.aiPortrait.disabled = !aiFaceTargetable;

  const playerTurn = state.activeSide === 'player' && !ui.aiRunning && !state.winner;
  els.turnBadge.textContent = `Turn ${state.turn} · ${playerTurn ? 'Your turn' : "Vesper's turn"}`;
  els.turnBadge.classList.toggle('is-rival', !playerTurn);
  els.endTurnBtn.disabled = !playerTurn;

  els.muteBtn.innerHTML = `${uiIconSvg(sound.muted ? 'soundOff' : 'soundOn', 15)}<span>${sound.muted ? 'Muted' : 'Sound'}</span><kbd>M</kbd>`;

  if (els.statusLine) els.statusLine.textContent = state.lastLog;
  renderAiHand();
  renderBoardLane(els.aiBoard, 'ai', mode);
  renderBoardLane(els.playerBoard, 'player', mode);
  renderPlayerHand();
}

function handleKeyDown(event) {
  if (event.repeat) return;
  const key = event.key;

  if (key === 'm' || key === 'M') {
    sound.toggleMute();
    render();
    return;
  }

  if (key === 'Escape') {
    if (ui.rulesOpen) {
      ui.rulesOpen = false;
      render();
      return;
    }
    if (ui.selectedHandUid || ui.selectedAttackerUid) {
      clearSelection();
      render();
    }
    return;
  }

  if (ui.screen === 'title' && (key === 'Enter' || key === ' ')) {
    event.preventDefault();
    startNewMatch();
    return;
  }

  if (ui.screen === 'ended' && (key === 'Enter' || key === ' ')) {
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
    const card = ui.state.sides.player.hand[idx];
    if (card) handleHandCardClick(card.uid);
  }
}

function init() {
  cacheElements();
  initAmbientEmbers();
  renderTitleShowcase();

  els.playBtn.addEventListener('click', () => startNewMatch());
  els.rematchBtn.addEventListener('click', () => startNewMatch());
  els.newGameBtn.addEventListener('click', () => startNewMatch());
  els.endTurnBtn.addEventListener('click', handleEndTurn);
  els.aiPortrait.addEventListener('click', () => handleFaceClick('ai'));
  els.muteBtn.addEventListener('click', () => {
    sound.toggleMute();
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
    if (!ui.selectedHandUid && !ui.selectedAttackerUid) return;
    if (e.target.closest('button')) return;
    clearSelection();
    render();
  });

  window.addEventListener('keydown', handleKeyDown);
  render();
}

init();
