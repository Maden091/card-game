/**
 * Ember Duel — Interactive browser tabletop UI, keyboard + mouse input, and animations.
 */

import { SUITS, cardArtSvg, suitGlyphSvg, uiIconSvg } from './cards.js';
import {
  MAX_BOARD_SIZE,
  attackTarget,
  canCreatureAttack,
  canPlayCard,
  chooseNextAiAction,
  createGame,
  getAttackTargets,
  getSpellTargets,
  playCard,
  startTurn,
  willTriggerKindle,
} from './engine.js';
import { SoundEngine } from './audio.js';

const sound = new SoundEngine();

const ui = {
  screen: 'title', // 'title' | 'playing' | 'ended'
  state: createGame(),
  selectedHandUid: null, // spell waiting for target
  selectedAttackerUid: null, // ready creature waiting for target
  aiRunning: false,
  rulesOpen: false,
  justEnteredUids: new Set(),
  lungingUid: null,
  pulsingLife: { player: false, ai: false },
  timers: [],
};

const els = {};

function cacheElements() {
  els.table = document.getElementById('table-root');
  els.titleOverlay = document.getElementById('title-overlay');
  els.endOverlay = document.getElementById('end-overlay');
  els.rulesModal = document.getElementById('rules-modal');
  els.aiLife = document.getElementById('ai-life');
  els.aiPortrait = document.getElementById('ai-portrait');
  els.aiEmbers = document.getElementById('ai-embers');
  els.aiDeckCount = document.getElementById('ai-deck-count');
  els.aiHand = document.getElementById('ai-hand');
  els.aiHandCount = document.getElementById('ai-hand-count');
  els.aiBoard = document.getElementById('ai-board');

  els.playerLife = document.getElementById('player-life');
  els.playerPortrait = document.getElementById('player-portrait');
  els.playerEmbers = document.getElementById('player-embers');
  els.playerEmberText = document.getElementById('player-ember-text');
  els.playerKindle = document.getElementById('player-kindle');
  els.playerDeckCount = document.getElementById('player-deck-count');
  els.playerHand = document.getElementById('player-hand');
  els.playerBoard = document.getElementById('player-board');

  els.turnBadge = document.getElementById('turn-badge');
  els.statusLine = document.getElementById('status-line');
  els.coachPill = document.getElementById('coach-pill');
  els.endTurnBtn = document.getElementById('end-turn-btn');
  els.muteBtn = document.getElementById('mute-btn');
  els.rulesBtn = document.getElementById('rules-btn');
  els.newGameBtn = document.getElementById('new-game-btn');
  els.playBtn = document.getElementById('play-btn');
  els.rematchBtn = document.getElementById('rematch-btn');
  els.closeRulesBtn = document.getElementById('close-rules-btn');

  els.endKicker = document.getElementById('end-kicker');
  els.endTitle = document.getElementById('end-title');
  els.endSubtitle = document.getElementById('end-subtitle');
  els.endStats = document.getElementById('end-stats');
  els.floaterLayer = document.getElementById('floater-layer');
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
}

function clearSelection() {
  ui.selectedHandUid = null;
  ui.selectedAttackerUid = null;
}

function startNewMatch() {
  clearScheduled();
  ui.state = createGame();
  ui.screen = 'playing';
  ui.aiRunning = false;
  ui.rulesOpen = false;
  ui.justEnteredUids.clear();
  ui.lungingUid = null;
  clearSelection();
  sound.playCard();
  render();
}

function triggerBoardShake() {
  els.table.classList.remove('is-shaking');
  void els.table.offsetWidth;
  els.table.classList.add('is-shaking');
  schedule(() => els.table.classList.remove('is-shaking'), 280);
}

function pulseLife(side) {
  const targetEl = side === 'player' ? els.playerPortrait : els.aiPortrait;
  if (!targetEl) return;
  targetEl.classList.remove('life-pulse');
  void targetEl.offsetWidth;
  targetEl.classList.add('life-pulse');
  schedule(() => targetEl.classList.remove('life-pulse'), 360);
}

function spawnFloaterAt(x, y, text, variant = 'damage') {
  if (!els.floaterLayer) return;
  const node = document.createElement('div');
  node.className = `floater floater-${variant}`;
  node.textContent = text;
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  els.floaterLayer.appendChild(node);
  schedule(() => node.remove(), 900);
}

function spawnFloater(anchorEl, text, variant = 'damage') {
  if (!anchorEl || !els.floaterLayer) return;
  const rect = anchorEl.getBoundingClientRect();
  const rootRect = els.table.getBoundingClientRect();
  spawnFloaterAt(rect.left - rootRect.left + rect.width / 2, rect.top - rootRect.top + rect.height * 0.35, text, variant);
}

function captureUnitPositions() {
  const map = new Map();
  if (!els.table) return map;
  const rootRect = els.table.getBoundingClientRect();
  document.querySelectorAll('[data-board-uid]').forEach((el) => {
    const rect = el.getBoundingClientRect();
    map.set(el.dataset.boardUid, {
      x: rect.left - rootRect.left + rect.width / 2,
      y: rect.top - rootRect.top + rect.height * 0.35,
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
      schedule(() => ui.justEnteredUids.delete(ev.card.uid), 450);
    } else if (ev.type === 'play-spell') {
      sound.playCard();
    } else if (ev.type === 'kindle') {
      sound.kindle();
      const anchor = ev.side === 'player' ? els.playerEmbers : els.aiEmbers;
      spawnFloater(anchor, 'Kindle +1 Ember', 'kindle');
    } else if (ev.type === 'attack') {
      sound.attack();
    } else if (ev.type === 'damage-face') {
      const heavy = ev.amount >= 4;
      sound.hit(heavy);
      pulseLife(ev.side);
      const anchor = ev.side === 'player' ? els.playerPortrait : els.aiPortrait;
      spawnFloater(anchor, `-${ev.amount}`, heavy ? 'heavy' : 'damage');
      if (heavy) triggerBoardShake();
    } else if (ev.type === 'damage-creature') {
      const heavy = ev.amount >= 4;
      sound.hit(heavy);
      const saved = cachedPositions && cachedPositions.get(ev.uid);
      if (saved) {
        spawnFloaterAt(saved.x, saved.y, `-${ev.amount}`, heavy ? 'heavy' : 'damage');
      } else {
        const unitEl = findUnitElement(ev.uid);
        spawnFloater(unitEl || (ev.side === 'player' ? els.playerBoard : els.aiBoard), `-${ev.amount}`, heavy ? 'heavy' : 'damage');
      }
      if (heavy) triggerBoardShake();
    } else if (ev.type === 'heal-face') {
      sound.heal();
      pulseLife(ev.side);
      const anchor = ev.side === 'player' ? els.playerPortrait : els.aiPortrait;
      spawnFloater(anchor, `+${ev.amount}`, 'heal');
    } else if (ev.type === 'buff-creature') {
      sound.heal();
      const saved = cachedPositions && cachedPositions.get(ev.uid);
      if (saved) {
        spawnFloaterAt(saved.x, saved.y, `+${ev.atk}/+${ev.hp}`, 'buff');
      } else {
        const unitEl = findUnitElement(ev.uid);
        spawnFloater(unitEl || els.playerBoard, `+${ev.atk}/+${ev.hp}`, 'buff');
      }
    } else if (ev.type === 'game-over') {
      ui.aiRunning = false;
      clearSelection();
      schedule(() => {
        ui.screen = 'ended';
        if (ev.winner === 'player') sound.win();
        else sound.lose();
        render();
      }, 520);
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
      state.lastLog = 'Your arena row is full (4 creatures max).';
    } else if (card.cost > state.sides.player.embers) {
      state.lastLog = `Need ${card.cost} Embers to play ${card.name}.`;
    } else {
      state.lastLog = `${card.name} has no valid target right now.`;
    }
    render();
    return;
  }

  // Toggle off if already selected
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
    state.lastLog =
      card.effect.kind === 'buff-ally'
        ? `Choose an ally to bless with ${card.name}.`
        : `Choose Vesper or an enemy creature for ${card.name}.`;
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

  // Otherwise select a ready player creature as attacker
  if (side === 'player') {
    const unit = state.sides.player.board.find((c) => c.uid === uid);
    if (!unit) return;
    if (!canCreatureAttack(state, 'player', unit)) {
      state.lastLog = unit.justPlayed
        ? `${unit.name} needs a turn to ready (unless Swift).`
        : `${unit.name} has already attacked this turn.`;
      render();
      return;
    }
    if (ui.selectedAttackerUid === uid) {
      clearSelection();
    } else {
      ui.selectedHandUid = null;
      ui.selectedAttackerUid = uid;
      sound.select();
      const hasWard = state.sides.ai.board.some((c) => c.traits.includes('ward'));
      state.lastLog = hasWard
        ? `${unit.name} ready — must strike a Ward guardian first.`
        : `${unit.name} ready — click an enemy creature or Vesper's medallion.`;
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
  }, 150);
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
      schedule(runAiStep, 720);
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
    }, 180);
  }
}

function renderEmberPips(container, current, max) {
  const pips = [];
  const total = Math.max(max, current);
  for (let i = 0; i < total; i++) {
    const filled = i < current;
    const bonus = i >= max;
    pips.push(
      `<span class="ember-pip ${filled ? 'is-filled' : ''} ${bonus ? 'is-bonus' : ''}" aria-hidden="true">${uiIconSvg('ember', 13)}</span>`
    );
  }
  container.innerHTML = pips.join('');
}

function renderTraitBadges(traits) {
  if (!traits || traits.length === 0) return '';
  return traits
    .map((t) => {
      if (t === 'ward') {
        return `<span class="trait-tag trait-ward">${uiIconSvg('shield', 11)}<span>Ward</span></span>`;
      }
      if (t === 'swift') {
        return `<span class="trait-tag trait-swift">${uiIconSvg('bolt', 11)}<span>Swift</span></span>`;
      }
      return '';
    })
    .join('');
}

function renderBoardLane(container, side, mode) {
  const units = ui.state.sides[side].board;
  if (units.length === 0) {
    container.innerHTML = `<div class="lane-empty">${
      side === 'ai' ? "Vesper's vanguard is clear" : 'Play a creature onto the felt'
    }</div>`;
    return;
  }

  container.innerHTML = units
    .map((unit) => {
      const suit = SUITS[unit.suit];
      const ready = side === 'player' && !ui.aiRunning && canCreatureAttack(ui.state, 'player', unit);
      const selected = side === 'player' && ui.selectedAttackerUid === unit.uid;
      const validTarget = isTargetValid(mode, { kind: 'creature', side, uid: unit.uid });
      const entering = ui.justEnteredUids.has(unit.uid);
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
        lunging ? (side === 'player' ? 'is-lunging-up' : 'is-lunging-down') : '',
      ]
        .filter(Boolean)
        .join(' ');

      return `
        <button type="button" class="${classes}" data-board-uid="${unit.uid}" data-board-side="${side}" style="--suit-ink:${suit.ink};--suit-tint:${suit.tint}">
          ${ready ? '<span class="ready-chip">Ready</span>' : ''}
          <div class="card-top-bar">
            <span class="card-title">${unit.name}</span>
            <span class="card-suit-badge" title="${suit.label}">${suitGlyphSvg(unit.suit, 13)}</span>
          </div>
          <div class="board-art-wrap">${cardArtSvg(unit)}</div>
          <div class="board-traits">${renderTraitBadges(unit.traits)}</div>
          <div class="card-stats">
            <span class="stat-pill stat-atk" title="Attack">${uiIconSvg('sword', 12)}<span>${unit.atk}</span></span>
            <span class="stat-pill stat-hp ${damaged ? 'is-damaged' : ''}" title="Health">${uiIconSvg('heart', 12)}<span>${unit.hp}</span></span>
          </div>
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
      const kindle = playable && willTriggerKindle(ui.state, 'player', card);
      const offset = index - mid;
      const angle = offset * 3.4;
      const drop = Math.abs(offset) * Math.abs(offset) * 2.4;
      const keyNum = index < 5 ? index + 1 : null;

      const classes = [
        'hand-card',
        `suit-${card.suit}`,
        `rarity-${card.rarity}`,
        card.type === 'spell' ? 'is-spell' : 'is-creature',
        playable ? 'is-playable' : 'is-dimmed',
        selected ? 'is-selected' : '',
        kindle ? 'is-kindle-ready' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const footerHtml =
        card.type === 'creature'
          ? `<div class="card-stats">
               <span class="stat-pill stat-atk">${uiIconSvg('sword', 12)}<span>${card.atk}</span></span>
               <span class="stat-pill stat-hp">${uiIconSvg('heart', 12)}<span>${card.hp}</span></span>
             </div>`
          : `<div class="spell-type-row"><span>Spell</span>${kindle ? '<span class="kindle-chip">+1 Ember</span>' : ''}</div>`;

      return `
        <button
          type="button"
          class="${classes}"
          data-hand-uid="${card.uid}"
          style="--fan-angle:${angle.toFixed(1)}deg;--fan-drop:${drop.toFixed(1)}px;--suit-ink:${suit.ink};--suit-tint:${suit.tint}"
        >
          <span class="cost-badge" title="Ember cost">${card.cost}</span>
          ${keyNum ? `<kbd class="card-keycap">${keyNum}</kbd>` : ''}
          <div class="card-top-bar">
            <span class="card-title">${card.name}</span>
            <span class="card-suit-badge" title="${suit.label}">${suitGlyphSvg(card.suit, 13)}</span>
          </div>
          <div class="hand-art-wrap">${cardArtSvg(card)}</div>
          <div class="card-body">
            ${card.type === 'creature' && kindle ? '<div class="kindle-inline">Kindle: +1 Ember</div>' : ''}
            <p class="card-text">${card.text}</p>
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
    const angle = offset * -4.2;
    const lift = Math.abs(offset) * 2.2;
    cards.push(
      `<div class="ai-card-back" style="--back-angle:${angle.toFixed(1)}deg;--back-lift:${lift.toFixed(1)}px" aria-hidden="true">
         <div class="ai-card-inner"></div>
       </div>`
    );
  }
  els.aiHand.innerHTML = cards.join('');
}

function renderCoachAndStatus() {
  const { state } = ui;
  els.statusLine.textContent = state.lastLog;

  let hint = '';
  const mode = getActiveTargetMode();
  if (mode) {
    hint =
      mode.kind === 'spell'
        ? `Targeting ${mode.card.name} — click a highlighted target (Esc to cancel)`
        : `Attacking with ${mode.unit.name} — click a highlighted target (Esc to cancel)`;
  } else if (ui.screen === 'playing' && !state.winner && state.activeSide === 'player' && !ui.aiRunning) {
    if (state.coachStep === 0) {
      hint = 'Click a glowing card or press 1–5 to play';
    } else if (state.coachStep === 1) {
      const hasReady = state.sides.player.board.some((c) => canCreatureAttack(state, 'player', c));
      hint = hasReady
        ? 'Click your ready creature, then a target to attack'
        : 'Play another card, or click End turn (Enter)';
    }
  }

  if (hint) {
    els.coachPill.textContent = hint;
    els.coachPill.hidden = false;
  } else {
    els.coachPill.hidden = true;
  }
}

function renderEndScreen() {
  const { state } = ui;
  const won = state.winner === 'player';
  els.endKicker.textContent = won ? 'Victory' : 'Defeat';
  els.endTitle.textContent = won ? 'You extinguished Vesper' : 'Vesper claimed the hearth';
  els.endSubtitle.textContent = won
    ? `You won in ${state.turn} turns with ${state.sides.player.life} life remaining.`
    : `Vesper prevailed on turn ${state.turn} with ${state.sides.ai.life} life left.`;

  els.endStats.innerHTML = `
    <div class="end-stat"><span class="end-stat-label">Turns played</span><span class="end-stat-value">${state.turn}</span></div>
    <div class="end-stat"><span class="end-stat-label">Cards played</span><span class="end-stat-value">${state.stats.cardsPlayed}</span></div>
    <div class="end-stat"><span class="end-stat-label">Damage dealt</span><span class="end-stat-value">${state.stats.damageDealt}</span></div>
    <div class="end-stat"><span class="end-stat-label">Kindle triggers</span><span class="end-stat-value">${state.stats.kindleTriggers}</span></div>
  `;
}

function render() {
  const { state } = ui;
  const mode = getActiveTargetMode();

  // Overlays
  els.titleOverlay.hidden = ui.screen !== 'title';
  els.endOverlay.hidden = ui.screen !== 'ended';
  els.rulesModal.hidden = !ui.rulesOpen;
  if (ui.screen === 'ended') renderEndScreen();

  // Duelist totals
  els.aiLife.textContent = String(state.sides.ai.life);
  els.playerLife.textContent = String(state.sides.player.life);
  els.aiDeckCount.textContent = String(state.sides.ai.deck.length);
  els.playerDeckCount.textContent = String(state.sides.player.deck.length);

  renderEmberPips(els.aiEmbers, state.sides.ai.embers, state.sides.ai.maxEmbers);
  renderEmberPips(els.playerEmbers, state.sides.player.embers, state.sides.player.maxEmbers);
  els.playerEmberText.textContent = `${state.sides.player.embers} / ${state.sides.player.maxEmbers}`;

  const kindleReady = !state.sides.player.kindleUsed && state.sides.player.board.length > 0;
  els.playerKindle.textContent = state.sides.player.kindleUsed
    ? 'Kindle used'
    : kindleReady
      ? 'Kindle ready'
      : 'Kindle: match a board suit';
  els.playerKindle.classList.toggle('is-active', kindleReady);

  // Targetable rival medallion
  const aiFaceTargetable = isTargetValid(mode, { kind: 'face', side: 'ai' });
  els.aiPortrait.classList.toggle('is-targetable', aiFaceTargetable);
  els.aiPortrait.disabled = !aiFaceTargetable;

  // Turn badge and End Turn button
  const playerTurn = state.activeSide === 'player' && !ui.aiRunning && !state.winner;
  els.turnBadge.textContent = `Turn ${state.turn} · ${playerTurn ? 'Your turn' : "Vesper's turn"}`;
  els.turnBadge.classList.toggle('is-rival', !playerTurn);
  els.endTurnBtn.disabled = !playerTurn;

  // Mute button icon
  els.muteBtn.innerHTML = `${uiIconSvg(sound.muted ? 'soundOff' : 'soundOn', 15)}<span>${sound.muted ? 'Muted' : 'Sound'}</span><kbd>M</kbd>`;

  // Hands and arena lanes
  renderAiHand();
  renderBoardLane(els.aiBoard, 'ai', mode);
  renderBoardLane(els.playerBoard, 'player', mode);
  renderPlayerHand();
  renderCoachAndStatus();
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

  els.playBtn.addEventListener('click', startNewMatch);
  els.rematchBtn.addEventListener('click', startNewMatch);
  els.newGameBtn.addEventListener('click', startNewMatch);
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

document.addEventListener('DOMContentLoaded', init);
