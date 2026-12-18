/**
 * Ember Duel v4 — Element themes, 26-card deck specification, animated Vesper portraits,
 * reactive medallions, and procedural SVG card illustrations.
 * Zero external assets or network dependencies.
 */

export const ELEMENTS = Object.freeze({
  flame: {
    key: 'flame',
    title: 'Flame',
    ink: '#c53c1e',
    dark: '#731d0e',
    accent: '#ef7039',
    wash: '#fbe5db',
    paper: '#fff6f0',
    rim: '#d56141',
    sky: ['#3b1512', '#a8361d', '#d35325'],
    halo: '#ffb559',
  },
  leaf: {
    key: 'leaf',
    title: 'Leaf',
    ink: '#20683e',
    dark: '#113a21',
    accent: '#42a064',
    wash: '#e1f2e6',
    paper: '#f3fbf5',
    rim: '#4d9868',
    sky: ['#143326', '#35744e', '#5f9b69'],
    halo: '#b7e886',
  },
  wave: {
    key: 'wave',
    title: 'Wave',
    ink: '#1b577d',
    dark: '#0f2f46',
    accent: '#3e92c3',
    wash: '#deedf7',
    paper: '#f2f9fd',
    rim: '#4888b1',
    sky: ['#0e253a', '#26658c', '#4d9ac1'],
    halo: '#93dcf7',
  },
  stone: {
    key: 'stone',
    title: 'Stone',
    ink: '#84561f',
    dark: '#4a2f0f',
    accent: '#c58e3c',
    wash: '#f3e8d6',
    paper: '#fbf6ec',
    rim: '#af8345',
    sky: ['#2c1f16', '#79542d', '#b48347'],
    halo: '#f3cb7e',
  },
  wild: {
    key: 'wild',
    title: 'Hearth',
    ink: '#9b4d0d',
    dark: '#532607',
    accent: '#e7a130',
    wash: '#fdf0cf',
    paper: '#fffaf0',
    rim: '#d89a2f',
    sky: ['#301a10', '#8e4e1b', '#d38b2c'],
    halo: '#ffe184',
  },
});

export const TIER_GEMS = Object.freeze({
  common: { fill: '#8a8277', stroke: '#575149' },
  uncommon: { fill: '#2a9871', stroke: '#15543e' },
  rare: { fill: '#e29f29', stroke: '#8a580c' },
});

function unitCard(id, name, element, tier, cost, power, health, flags, trigger, rules, quip, motif) {
  return Object.freeze({
    id,
    name,
    element,
    tier,
    category: 'unit',
    cost,
    power,
    health,
    flags,
    trigger,
    spell: null,
    rules,
    quip,
    motif,
  });
}

function spellCard(id, name, element, tier, cost, spell, rules, quip, motif) {
  return Object.freeze({
    id,
    name,
    element,
    tier,
    category: 'spell',
    cost,
    power: 0,
    health: 0,
    flags: [],
    trigger: null,
    spell,
    rules,
    quip,
    motif,
  });
}

export const DECK_SPECS = Object.freeze([
  // Flame (6)
  unitCard('pyre-moth', 'Pyre Moth', 'flame', 'common', 1, 1, 2, ['swift'], { op: 'pingRival', value: 1 }, 'Swift. On play: Deal 1 damage to rival.', 'Straight for the nearest eyebrow.', 'moth'),
  unitCard('cinder-fox', 'Cinder Fox', 'flame', 'common', 1, 2, 2, ['swift'], null, 'Swift. Attacks the turn it lands.', 'Leaves warm pawprints on felt.', 'fox'),
  spellCard('hearth-spark', 'Hearth Spark', 'flame', 'common', 1, { op: 'blastAny', value: 2 }, 'Deal 2 damage to any enemy.', 'Pocket-sized and surprisingly rude.', 'spark'),
  unitCard('amber-hound', 'Amber Hound', 'flame', 'common', 2, 3, 2, [], null, 'Fierce frontline striker.', 'Fetches coals, rarely drops gently.', 'hound'),
  spellCard('coal-lance', 'Coal Lance', 'flame', 'uncommon', 2, { op: 'blastAny', value: 3 }, 'Deal 3 damage to any enemy.', 'Forged in one breath, thrown next.', 'lance'),
  unitCard('ember-drake', 'Ember Drake', 'flame', 'rare', 3, 4, 3, ['swift'], null, 'Swift. Dives straight from the kiln.', 'Nests in the chimney; bills rent.', 'drake'),

  // Leaf (6)
  spellCard('bramble-snap', 'Bramble Snap', 'leaf', 'common', 1, { op: 'bolsterAndPing', power: 1, health: 1, ping: 1 }, 'Give an ally +1/+1 and deal 1 to rival.', 'Polite thorns are still thorns.', 'bramble'),
  unitCard('moss-beetle', 'Moss Beetle', 'leaf', 'common', 1, 1, 3, ['ward'], null, 'Ward. Blocks attacks to your life.', 'Walks like stone, naps like moss.', 'beetle'),
  unitCard('spore-fawn', 'Spore Fawn', 'leaf', 'common', 1, 2, 2, [], { op: 'mendHero', value: 2 }, 'On play: Restore 2 life.', 'Smells of rain and fresh thyme.', 'fawn'),
  unitCard('thorn-warden', 'Thorn Warden', 'leaf', 'uncommon', 2, 2, 4, ['ward'], null, 'Ward. Anchors the center line.', 'Never once stepped aside.', 'warden'),
  spellCard('briar-bloom', 'Briar Bloom', 'leaf', 'uncommon', 2, { op: 'bolsterUnit', power: 2, health: 2 }, 'Give an ally +2/+2.', 'Spring arrives in half a heartbeat.', 'bloom'),
  unitCard('grove-stag', 'Grove Stag', 'leaf', 'rare', 3, 4, 4, [], null, 'Crowned heavy hitter of the glade.', 'Carries a canopy in its antlers.', 'stag'),

  // Wave (6)
  unitCard('reef-hermit', 'Reef Hermit', 'wave', 'common', 1, 1, 3, ['ward'], null, 'Ward. Tucked inside tidestone.', 'Homeowner, landlord, and fortress.', 'hermit'),
  unitCard('mist-heron', 'Mist Heron', 'wave', 'uncommon', 2, 2, 2, ['swift'], { op: 'drawCards', value: 1 }, 'Swift. On play: Draw 1 card.', 'Strikes before the ripple finishes.', 'heron'),
  unitCard('tide-skimmer', 'Tide Skimmer', 'wave', 'common', 2, 2, 3, [], { op: 'drawCards', value: 1 }, 'On play: Draw 1 card.', 'Reads surf better than any map.', 'skimmer'),
  spellCard('river-mend', 'River Mend', 'wave', 'common', 2, { op: 'mendHero', value: 4, draw: 1 }, 'Restore 4 life and draw 1 card.', 'Cool water fixes bad choices.', 'mend'),
  unitCard('kelp-weaver', 'Kelp Weaver', 'wave', 'uncommon', 3, 3, 4, [], { op: 'mendHero', value: 2 }, 'On play: Restore 2 life.', 'Braids drift-silk while you argue.', 'weaver'),
  spellCard('undertow', 'Undertow', 'wave', 'rare', 3, { op: 'sweepBoard', value: 2 }, 'Deal 2 damage to all enemy units.', 'What tide takes, it rarely returns.', 'undertow'),

  // Stone (6)
  unitCard('flint-imp', 'Flint Imp', 'stone', 'common', 1, 2, 1, [], { op: 'fortifyAlly', value: 2 }, 'On play: Bolster an ally +0/+2.', 'Strikes sparks just to hear them pop.', 'imp'),
  unitCard('pebble-golem', 'Pebble Golem', 'stone', 'common', 2, 2, 4, [], null, 'Sturdy quarry brawler.', 'Built from stubborn creek stones.', 'golem'),
  spellCard('quarry-slam', 'Quarry Slam', 'stone', 'uncommon', 2, { op: 'blastAny', value: 2, fortify: 2 }, 'Deal 2 to any enemy; ally +0/+2.', 'Subtlety stayed at the quarry.', 'slam'),
  unitCard('crag-sentinel', 'Crag Sentinel', 'stone', 'uncommon', 3, 3, 5, ['ward'], null, 'Ward. Unyielding basalt guard.', 'Outlasted three tavern roofs.', 'sentinel'),
  unitCard('kiln-titan', 'Kiln Titan', 'stone', 'rare', 4, 5, 5, ['ward'], null, 'Ward. Forged in river clay.', 'Still warm from the kiln.', 'titan'),
  unitCard('monolith-ram', 'Monolith Ram', 'stone', 'rare', 5, 6, 5, ['swift'], null, 'Swift. Smashes stalled boards.', 'Never knocks when a wall will do.', 'ram'),

  // Hearth Wild (2)
  spellCard('hearth-lantern', 'Hearth Lantern', 'wild', 'uncommon', 1, { op: 'cantrip', draw: 1 }, 'Wild suit. Draw 1 card; matches any suit.', 'Turns any spark into a bonfire.', 'lantern'),
  unitCard('cinder-owl', 'Cinder Owl', 'wild', 'rare', 2, 2, 2, ['swift'], null, 'Swift. Wild suit: matches any ally.', 'Watches every suit from above.', 'owl'),
]);

export const CARD_LOOKUP = Object.freeze(
  DECK_SPECS.reduce((acc, spec) => {
    acc[spec.id] = spec;
    return acc;
  }, {})
);

function el(tag, attrs = {}, inner = '') {
  const pairText = Object.entries(attrs)
    .filter(([, val]) => val !== undefined && val !== null)
    .map(([k, v]) => `${k}="${v}"`)
    .join(' ');
  const open = pairText ? `<${tag} ${pairText}>` : `<${tag}>`;
  return inner === null ? open.replace(/>$/, '/>') : `${open}${inner}</${tag}>`;
}

export function renderElementCrest(elementKey, px = 14) {
  const theme = ELEMENTS[elementKey] || ELEMENTS.flame;
  const glyphs = {
    flame:
      el('path', { d: 'M8 1.3C10.8 3.9 13.1 6.5 13.1 9.6A5.1 5.1 0 1 1 2.9 9.6C2.9 7.1 4.4 5 5.9 3.6C6 5.3 6.9 6.1 7.6 6.1C7.3 4.3 7.4 2.5 8 1.3Z', fill: 'currentColor' }, null) +
      el('path', { d: 'M8 7.5C9.4 8.8 10 10.2 9.4 11.4A1.8 1.8 0 0 1 6.6 11.4C6 10.2 6.6 8.8 8 7.5Z', fill: '#fff5da', opacity: 0.82 }, null),
    leaf:
      el('path', { d: 'M13.6 2.4C8.2 2.4 3 5.4 2.8 12.6C9.9 12.6 13.6 8.2 13.6 2.4Z', fill: 'currentColor' }, null) +
      el('path', { d: 'M3.1 12.4L9.7 6.1M6.4 9.2L6.2 6.8M8.1 7.7L10.3 7.8', stroke: '#f7f2e4', 'stroke-width': 1.25, 'stroke-linecap': 'round' }, null),
    wave:
      el('path', { d: 'M1.8 10.6C3.5 8.1 5.5 8.1 7.1 10.1C8.7 12.1 10.9 12 14.2 9C13 5.7 10.5 3.6 7.5 3.6C4.4 3.6 2.4 6.1 1.8 10.6Z', fill: 'currentColor' }, null) +
      el('path', { d: 'M4.2 7.5C5.6 5.9 7.8 5.5 10.1 6.6', fill: 'none', stroke: '#eef9ff', 'stroke-width': 1.2, 'stroke-linecap': 'round' }, null),
    stone:
      el('polygon', { points: '8,1.5 13.7,5.2 12.1,13.5 3.9,13.5 2.3,5.2', fill: 'currentColor' }, null) +
      el('polygon', { points: '8,1.5 13.7,5.2 8,7.6 2.3,5.2', fill: '#fff2d6', opacity: 0.34 }, null) +
      el('polygon', { points: '8,7.6 13.7,5.2 12.1,13.5 8,13.5', fill: '#1e140a', opacity: 0.22 }, null),
    wild:
      el('polygon', { points: '8,1.2 10.1,5.7 14.8,8 10.1,10.3 8,14.8 5.9,10.3 1.2,8 5.9,5.7', fill: 'currentColor' }, null) +
      el('circle', { cx: 8, cy: 8, r: 2.2, fill: '#fff8de' }, null),
  };
  return el(
    'svg',
    { class: 'crest-svg', width: px, height: px, viewBox: '0 0 16 16', 'aria-hidden': 'true', style: `color:${theme.ink}` },
    glyphs[elementKey] || glyphs.flame
  );
}

export function renderGem(tier) {
  const g = TIER_GEMS[tier] || TIER_GEMS.common;
  if (tier === 'rare') {
    return el(
      'svg',
      { class: 'gem-svg', width: 14, height: 14, viewBox: '0 0 16 16', 'aria-hidden': 'true' },
      el('polygon', { points: '8,1 14,6 11.5,14.5 4.5,14.5 2,6', fill: g.fill, stroke: g.stroke, 'stroke-width': 1.2 }, null) +
        el('polygon', { points: '8,1 14,6 8,8 2,6', fill: '#fff2c4', opacity: 0.65 }, null)
    );
  }
  if (tier === 'uncommon') {
    return el(
      'svg',
      { class: 'gem-svg', width: 13, height: 13, viewBox: '0 0 16 16', 'aria-hidden': 'true' },
      el('polygon', { points: '8,1.5 14,8 8,14.5 2,8', fill: g.fill, stroke: g.stroke, 'stroke-width': 1.2 }, null) +
        el('polygon', { points: '8,1.5 14,8 8,8', fill: '#c7fae7', opacity: 0.5 }, null)
    );
  }
  return el(
    'svg',
    { class: 'gem-svg', width: 11, height: 11, viewBox: '0 0 16 16', 'aria-hidden': 'true' },
    el('circle', { cx: 8, cy: 8, r: 5, fill: g.fill, stroke: g.stroke, 'stroke-width': 1.2 }, null) +
      el('circle', { cx: 6.5, cy: 6.5, r: 1.5, fill: '#f2eee8', opacity: 0.65 }, null)
  );
}

export function renderGlyph(name, px = 16) {
  const vectors = {
    ember: el('path', { d: 'M8 1.5C10.9 4.5 12.7 7 12.7 9.8A4.7 4.7 0 1 1 3.3 9.8C3.3 7 5.1 4.5 8 1.5Z', fill: 'currentColor' }, null),
    blade: el('path', { d: 'M13 2.2L6.3 8.9M4.4 7L9 11.6M3 13L6.1 9.9M10.4 2.2H13.8V5.6', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, null),
    ward: el('path', { d: 'M8 1.8L13.2 4.1V8.3C13.2 11.3 10.9 13.5 8 14.5C5.1 13.5 2.8 11.3 2.8 8.3V4.1L8 1.8Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linejoin': 'round' }, null),
    vital: el('path', { d: 'M8 13.8C8 13.8 2.2 10.1 2.2 6.1A3.2 3.2 0 0 1 8 4.2A3.2 3.2 0 0 1 13.8 6.1C13.8 10.1 8 13.8 8 13.8Z', fill: 'currentColor' }, null),
    swift: el('path', { d: 'M9.3 1.6L3.4 8.8H7.8L6.7 14.4L12.6 7.2H8.2L9.3 1.6Z', fill: 'currentColor' }, null),
    gust: el('path', { d: 'M2 6.2H10.6C12 6.2 13 5.2 13 4C13 2.9 12.1 2 11 2C10 2 9.2 2.7 9 3.6M2 9.4H12.4C13.6 9.4 14.5 10.3 14.5 11.4C14.5 12.6 13.5 13.5 12.3 13.5C11.2 13.5 10.4 12.8 10.2 11.9M2 12.4H7.2', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, null),
    sparkle: el('path', { d: 'M8 1.5L9.7 6.3L14.5 8L9.7 9.7L8 14.5L6.3 9.7L1.5 8L6.3 6.3Z', fill: 'currentColor' }, null),
    audioOn:
      el('path', { d: 'M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, null) +
      el('path', { d: 'M11.8 5.6C12.8 6.8 12.8 9.2 11.8 10.4', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, null),
    audioOff:
      el('path', { d: 'M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, null) +
      el('path', { d: 'M11.6 6L14.4 10M14.4 6L11.6 10', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, null),
  };
  return el('svg', { class: 'glyph-svg', width: px, height: px, viewBox: '0 0 16 16', 'aria-hidden': 'true' }, vectors[name] || '');
}

/**
 * Animated hero portrait of Vesper, Keeper of the Hearth (Title & End overlays).
 * Layered SVG groups enable breathing torso, blinking eyes, floating cards, lantern flicker,
 * and glowing kiln sparks so even a static frame looks dynamic and alive.
 * Moods: 'cover' | 'singed' (player win) | 'smug' (rival win).
 */
export function buildVesperPortrait(mood = 'cover') {
  const singed = mood === 'singed';
  const smug = mood === 'smug';
  const gid = `vp-${mood}`;
  const brows = singed
    ? 'M124 117L145 109M188 117L167 109'
    : smug
      ? 'M125 111L146 115M187 108L166 115'
      : 'M125 109L147 116M187 109L165 116';
  const smile = singed
    ? 'M145 145C152 139 160 139 167 145'
    : smug
      ? 'M141 139C152 151 165 149 173 137'
      : 'M143 140C153 149 164 147 172 138';

  const defs = el(
    'defs',
    {},
    el(
      'radialGradient',
      { id: `${gid}-bg`, cx: '50%', cy: '44%', r: '62%' },
      el('stop', { offset: '0%', 'stop-color': singed ? '#995026' : '#e06728', 'stop-opacity': 0.82 }, null) +
        el('stop', { offset: '55%', 'stop-color': '#561f16', 'stop-opacity': 0.94 }, null) +
        el('stop', { offset: '100%', 'stop-color': '#180d10' }, null)
    ) +
      el(
        'radialGradient',
        { id: `${gid}-hearth-halo`, cx: '50%', cy: '52%', r: '50%' },
        el('stop', { offset: '0%', 'stop-color': '#ffcf6e', 'stop-opacity': 0.55 }, null) +
          el('stop', { offset: '55%', 'stop-color': '#e86826', 'stop-opacity': 0.22 }, null) +
          el('stop', { offset: '100%', 'stop-color': '#e86826', 'stop-opacity': 0 }, null)
      ) +
      el(
        'linearGradient',
        { id: `${gid}-robe`, x1: 0, y1: 0, x2: 0, y2: 1 },
        el('stop', { offset: '0%', 'stop-color': '#cc4224' }, null) +
          el('stop', { offset: '100%', 'stop-color': '#671b14' }, null)
      ) +
      el(
        'linearGradient',
        { id: `${gid}-glow`, x1: 0, y1: 0, x2: 0, y2: 1 },
        el('stop', { offset: '0%', 'stop-color': '#fff8d4' }, null) +
          el('stop', { offset: '52%', 'stop-color': '#f7ac38' }, null) +
          el('stop', { offset: '100%', 'stop-color': '#d84e1c' }, null)
      )
  );

  const alcove =
    el('rect', { width: 320, height: 340, rx: 14, fill: `url(#${gid}-bg)` }, null) +
    el('circle', { class: 'vesper-halo-pulse', cx: 160, cy: 170, r: 122, fill: `url(#${gid}-hearth-halo)` }, null) +
    el('path', { d: 'M24 340V144C24 64 84 18 160 18C236 18 296 64 296 144V340Z', fill: '#221113', opacity: 0.42 }, null) +
    el('path', { d: 'M36 340V148C36 78 90 32 160 32C230 32 284 78 284 148V340', fill: 'none', stroke: '#e8b352', 'stroke-width': 2.2, opacity: 0.65 }, null) +
    el('path', { d: 'M46 340V152C46 90 96 44 160 44C224 44 274 90 274 152V340', fill: 'none', stroke: '#f5cc74', 'stroke-width': 1, 'stroke-dasharray': '5 7', opacity: 0.35 }, null);

  // Dynamic glowing ember trails & sparks visible even in still screenshots
  const sparks = [
    [56, 86, 3.6, '#ffd67a', 0.92, 'a'],
    [82, 54, 2.5, '#ffefc0', 0.85, 'b'],
    [108, 42, 2.1, '#ffa542', 0.82, 'c'],
    [258, 82, 3.8, '#ffc35a', 0.94, 'b'],
    [232, 52, 2.6, '#ffefc0', 0.85, 'a'],
    [274, 144, 3.0, '#ff983b', 0.88, 'c'],
    [48, 148, 2.8, '#ffb84d', 0.86, 'b'],
    [206, 38, 2.2, '#ffe599', 0.78, 'a'],
  ]
    .map(([cx, cy, r, fill, opacity, band]) =>
      el(
        'g',
        { class: `vesper-spark vesper-spark-${band}` },
        el('circle', { cx, cy, r: r * 2.1, fill, opacity: opacity * 0.25 }, null) +
          el('circle', { cx, cy, r, fill, opacity }, null)
      )
    )
    .join('');

  const leftCard = el(
    'g',
    { class: 'vesper-float-card vesper-float-card-l' },
    el(
      'g',
      { transform: 'translate(28, 166) rotate(-17)' },
      el('rect', { width: 50, height: 66, rx: 7, fill: '#fff6f0', stroke: '#e06642', 'stroke-width': 2.2 }, null) +
        el('rect', { x: 5, y: 12, width: 40, height: 26, rx: 3.5, fill: '#8f2918' }, null) +
        el('path', { d: 'M25 16C31 22 32 28 25 34C18 28 19 22 25 16Z', fill: '#ffcf63' }, null) +
        el('rect', { x: 6, y: 44, width: 15, height: 13, rx: 3, fill: '#e8b86b' }, null) +
        el('rect', { x: 29, y: 44, width: 15, height: 13, rx: 3, fill: '#9bd6b0' }, null)
    )
  );

  const rightCard = el(
    'g',
    { class: 'vesper-float-card vesper-float-card-r' },
    el(
      'g',
      { transform: 'translate(240, 148) rotate(15)' },
      el('rect', { width: 50, height: 66, rx: 7, fill: '#f2f9fd', stroke: '#4c92bd', 'stroke-width': 2.2 }, null) +
        el('rect', { x: 5, y: 12, width: 40, height: 26, rx: 3.5, fill: '#1b4d70' }, null) +
        el('path', { d: 'M10 28Q19 19 28 27T42 24', fill: 'none', stroke: '#9be3ff', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, null) +
        el('rect', { x: 6, y: 44, width: 15, height: 13, rx: 3, fill: '#e8b86b' }, null) +
        el('rect', { x: 29, y: 44, width: 15, height: 13, rx: 3, fill: '#9bd6b0' }, null)
    )
  );

  const eyes = el(
    'g',
    { class: 'vesper-eyes' },
    el('ellipse', { cx: 138, cy: 126, rx: 6.8, ry: singed ? 7.4 : 5.8, fill: '#241210' }, null) +
      el('ellipse', { cx: 176, cy: 126, rx: 6.8, ry: singed ? 7.4 : 5.8, fill: '#241210' }, null) +
      el('circle', { cx: 139.6, cy: 124.5, r: 2.7, fill: singed ? '#ffd485' : '#ffd25e' }, null) +
      el('circle', { cx: 177.6, cy: 124.5, r: 2.7, fill: singed ? '#ffd485' : '#ffd25e' }, null) +
      el('circle', { cx: 136.4, cy: 123, r: 1.2, fill: '#ffffff' }, null) +
      el('circle', { cx: 174.4, cy: 123, r: 1.2, fill: '#ffffff' }, null)
  );

  const figure = el(
    'g',
    { class: 'vesper-breathe' },
    el('path', { d: 'M42 340C52 244 92 204 160 204C228 204 268 244 278 340Z', fill: `url(#${gid}-robe)` }, null) +
      el('path', { d: 'M84 340C94 264 118 228 160 228C202 228 226 264 236 340Z', fill: '#4a1614' }, null) +
      el('path', { d: 'M98 214L134 252L116 340H84Z', fill: '#df9c3c', opacity: 0.9 }, null) +
      el('path', { d: 'M222 214L186 252L204 340H236Z', fill: '#df9c3c', opacity: 0.9 }, null) +
      el('path', { d: 'M114 218Q160 246 206 218', fill: 'none', stroke: '#f5c969', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, null) +
      el('polygon', { points: '160,234 176,256 160,278 144,256', fill: '#ebb446', stroke: '#471d0f', 'stroke-width': 2.5 }, null) +
      el('polygon', { points: '160,242 169,256 160,270 151,256', fill: '#f25d24' }, null) +
      el('circle', { class: 'vesper-brooch-glow', cx: 160, cy: 256, r: 4.2, fill: '#fff3be' }, null) +
      el('path', { d: 'M86 178L102 82L158 44L214 82L230 178L198 214H122Z', fill: '#c94024', stroke: '#591811', 'stroke-width': 2.5 }, null) +
      el('path', { d: 'M104 172L118 96L158 64L198 96L212 172L190 202H126Z', fill: '#3a1414' }, null) +
      el('path', { d: 'M106 170L120 96L158 66L196 96L210 170', fill: 'none', stroke: '#f0b84d', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, null) +
      el('path', { d: 'M119 108H195L188 164C181 182 133 182 126 164Z', fill: '#f6e6cd' }, null) +
      el('ellipse', { cx: 132, cy: 138, rx: 7.5, ry: 4.2, fill: '#e5876b', opacity: 0.36 }, null) +
      el('ellipse', { cx: 182, cy: 138, rx: 7.5, ry: 4.2, fill: '#e5876b', opacity: 0.36 }, null) +
      el('path', { d: 'M119 108C124 84 190 84 195 108C178 96 136 96 119 108Z', fill: '#321618' }, null) +
      el('path', { d: 'M122 100Q157 86 192 100', fill: 'none', stroke: '#f2be50', 'stroke-width': 3, 'stroke-linecap': 'round' }, null) +
      el('polygon', { points: '157,74 166,90 157,102 148,90', fill: '#f7c654', stroke: '#5c2810', 'stroke-width': 1.6 }, null) +
      el('circle', { cx: 157, cy: 89, r: 3.4, fill: '#ff5d28' }, null) +
      el('path', { d: brows, stroke: '#2c1512', 'stroke-width': 3.3, 'stroke-linecap': 'round' }, null) +
      eyes +
      el('path', { d: smile, fill: 'none', stroke: '#6e2c21', 'stroke-width': 2.7, 'stroke-linecap': 'round' }, null)
  );

  const soot = singed
    ? el('ellipse', { cx: 174, cy: 150, rx: 9.5, ry: 5.2, fill: '#3a2c29', opacity: 0.48 }, null) +
      el('path', { class: 'vesper-smoke', d: 'M196 76C204 62 192 52 204 38', fill: 'none', stroke: '#e5dbd0', 'stroke-width': 3.2, 'stroke-linecap': 'round', opacity: 0.7 }, null) +
      el('path', { class: 'vesper-smoke', d: 'M210 88C218 76 208 66 218 54', fill: 'none', stroke: '#e5dbd0', 'stroke-width': 2.3, 'stroke-linecap': 'round', opacity: 0.55 }, null)
    : '';

  const lantern = el(
    'g',
    { class: 'vesper-lantern', transform: 'translate(224, 212)' },
    el('circle', { class: 'vesper-lantern-halo', cx: 26, cy: 48, r: 38, fill: '#ffc359', opacity: 0.3 }, null) +
      el('path', { d: 'M16 14C16 4 36 4 36 14', fill: 'none', stroke: '#ebb650', 'stroke-width': 3, 'stroke-linecap': 'round' }, null) +
      el('rect', { x: 10, y: 14, width: 32, height: 7, rx: 3, fill: '#be7e28', stroke: '#3b1d0c', 'stroke-width': 1.6 }, null) +
      el('path', { d: 'M12 21H40L36 66H16Z', fill: `url(#${gid}-glow)`, stroke: '#47210d', 'stroke-width': 2 }, null) +
      el('path', { class: 'vesper-lantern-flame', d: 'M26 27C33 36 33 47 26 57C19 47 19 36 26 27Z', fill: '#fffbe6' }, null) +
      el('rect', { x: 11, y: 66, width: 30, height: 8, rx: 3, fill: '#be7e28', stroke: '#3b1d0c', 'stroke-width': 1.6 }, null)
  );

  const rail =
    el('rect', { x: 0, y: 314, width: 320, height: 26, fill: '#173834' }, null) +
    el('line', { x1: 0, y1: 314, x2: 320, y2: 314, stroke: '#e6b65e', 'stroke-width': 2 }, null);

  return el(
    'svg',
    { class: 'vesper-hero-svg', viewBox: '0 0 320 340', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
    defs + alcove + sparks + leftCard + rightCard + figure + soot + lantern + rail
  );
}

/**
 * Compact 64x64 rival & challenger medallion emblems with reactive Vesper mood.
 * Rival mood: 'calm' | 'smug' | 'shocked' | 'fury'
 */
export function buildMedallionSvg(role = 'rival', mood = 'calm') {
  if (role === 'rival') {
    const shocked = mood === 'shocked';
    const fury = mood === 'fury';
    const browPath = shocked
      ? 'M24.8 29.2L30 27.6M39.2 29.2L34 27.6'
      : fury
        ? 'M24.6 27.2L30.4 30.8M39.4 27.2L33.6 30.8'
        : 'M25.5 28.5L30 30M38.5 28.5L34 30';
    const mouthPath = shocked
      ? 'M29.4 37.8C31.2 36.2 32.8 36.2 34.6 37.8'
      : mood === 'smug'
        ? 'M28.2 36.6C31 38.6 34 38.2 36.2 35.8'
        : 'M29 36.8C31 38 33.5 37.8 35.2 36.4';
    const eyeFill = fury ? '#ff6a2e' : '#ffb84d';

    return el(
      'svg',
      { width: 64, height: 64, viewBox: '0 0 64 64', 'aria-hidden': 'true', class: 'medallion-svg' },
      el(
        'defs',
        {},
        el(
          'radialGradient',
          { id: 'med-rival', cx: '50%', cy: '35%', r: '65%' },
          el('stop', { offset: '0%', 'stop-color': fury ? '#b33418' : '#7c281c' }, null) +
            el('stop', { offset: '65%', 'stop-color': '#38161a' }, null) +
            el('stop', { offset: '100%', 'stop-color': '#1b0c10' }, null)
        )
      ) +
        el('circle', { cx: 32, cy: 32, r: 31, fill: 'url(#med-rival)' }, null) +
        el('circle', { cx: 32, cy: 24, r: 18, fill: fury ? '#ff8b3d' : '#f07b3f', opacity: fury ? 0.34 : 0.2 }, null) +
        el('path', { d: 'M8 62C12 45 20 39 32 39C44 39 52 45 56 62Z', fill: '#70231c' }, null) +
        el('path', { d: 'M15 36L20 15L32 7L44 15L49 36L43 44H21Z', fill: '#c23d23' }, null) +
        el('path', { d: 'M20 35L24 19L32 13L40 19L44 35L40 42H24Z', fill: '#3f1717' }, null) +
        el('path', { d: 'M23 26H41L38.5 39C36.5 41.5 27.5 41.5 25.5 39Z', fill: '#f5e6cf' }, null) +
        el('path', { d: browPath, stroke: '#2c1714', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, null) +
        el(
          'g',
          { class: 'medallion-eyes' },
          el('circle', { cx: 28, cy: 32, r: shocked ? 2.6 : 2.2, fill: '#2c1714' }, null) +
            el('circle', { cx: 36, cy: 32, r: shocked ? 2.6 : 2.2, fill: '#2c1714' }, null) +
            el('circle', { cx: 28.6, cy: 31.3, r: 0.9, fill: eyeFill }, null) +
            el('circle', { cx: 36.6, cy: 31.3, r: 0.9, fill: eyeFill }, null)
        ) +
        el('path', { d: mouthPath, fill: 'none', stroke: '#6b2e24', 'stroke-width': 1.35, 'stroke-linecap': 'round' }, null) +
        el('polygon', { points: '32,12 36,18 32,22 28,18', fill: '#f2b844' }, null) +
        el('polygon', { points: '32,44 36,50 32,56 28,50', fill: '#f2b844', stroke: '#4f2213', 'stroke-width': 1.2 }, null)
    );
  }
  return el(
    'svg',
    { width: 56, height: 56, viewBox: '0 0 64 64', 'aria-hidden': 'true', class: 'medallion-svg' },
    el(
      'defs',
      {},
      el(
        'radialGradient',
        { id: 'med-hero', cx: '50%', cy: '35%', r: '65%' },
        el('stop', { offset: '0%', 'stop-color': '#256d6e' }, null) +
          el('stop', { offset: '65%', 'stop-color': '#133d40' }, null) +
          el('stop', { offset: '100%', 'stop-color': '#0b2426' }, null)
      )
    ) +
      el('circle', { cx: 32, cy: 32, r: 31, fill: 'url(#med-hero)' }, null) +
      el('path', { d: 'M8 62C12 45 20 39 32 39C44 39 52 45 56 62Z', fill: '#1d5657' }, null) +
      el('path', { d: 'M21 41Q32 48 43 41L41 48Q32 53 23 48Z', fill: '#c95628' }, null) +
      el('path', { d: 'M19 28C19 14 45 14 45 28L43 34H21Z', fill: '#4f331c' }, null) +
      el('ellipse', { cx: 32, cy: 29, rx: 10.5, ry: 11.5, fill: '#f7e9d3' }, null) +
      el('path', { d: 'M21 26C23 16 41 16 43 26C38 21 26 21 21 26Z', fill: '#5e3c20' }, null) +
      el('path', { d: 'M22 23Q32 19 42 23', fill: 'none', stroke: '#e8b44c', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, null) +
      el('circle', { cx: 32, cy: 21, r: 2.1, fill: '#ffcf5c' }, null) +
      el('circle', { cx: 28, cy: 29.5, r: 1.9, fill: '#1e1b18' }, null) +
      el('circle', { cx: 36, cy: 29.5, r: 1.9, fill: '#1e1b18' }, null) +
      el('path', { d: 'M28.5 34.8C30.8 36.4 33.2 36.4 35.5 34.8', fill: 'none', stroke: '#5c3d28', 'stroke-width': 1.4, 'stroke-linecap': 'round' }, null)
  );
}

function renderBackdropLayer(elementKey, gradId) {
  const theme = ELEMENTS[elementKey] || ELEMENTS.flame;
  const grad = el(
    'defs',
    {},
    el(
      'linearGradient',
      { id: gradId, x1: 0, y1: 0, x2: 0, y2: 1 },
      el('stop', { offset: '0%', 'stop-color': theme.sky[0] }, null) +
        el('stop', { offset: '64%', 'stop-color': theme.sky[1] }, null) +
        el('stop', { offset: '100%', 'stop-color': theme.sky[2] }, null)
    )
  );

  const terrain = {
    flame:
      el('circle', { cx: 92, cy: 22, r: 23, fill: theme.halo, opacity: 0.24 }, null) +
      el('path', { d: 'M0 64L25 45L49 58L78 37L105 54L120 46V82H0Z', fill: '#4e1b13', opacity: 0.72 }, null) +
      el('path', { d: 'M0 70Q34 62 64 70T120 66V82H0Z', fill: '#2d0f0c' }, null),
    leaf:
      el('circle', { cx: 28, cy: 20, r: 22, fill: theme.halo, opacity: 0.22 }, null) +
      el('path', { d: 'M0 54Q28 34 58 48T120 42V82H0Z', fill: '#1c4c30', opacity: 0.78 }, null) +
      el('path', { d: 'M-4 66Q30 56 64 66T124 62V82H-4Z', fill: '#11311e' }, null),
    wave:
      el('circle', { cx: 94, cy: 18, r: 14, fill: '#dff6ff', opacity: 0.28 }, null) +
      el('path', { d: 'M0 58Q20 48 40 58T80 58T120 56V82H0Z', fill: '#18496a', opacity: 0.85 }, null) +
      el('path', { d: 'M0 68Q24 60 48 68T96 68T120 66V82H0Z', fill: '#0e3049' }, null),
    wild:
      el('circle', { cx: 60, cy: 36, r: 30, fill: '#ffe699', opacity: 0.24 }, null) +
      el('path', { d: 'M0 68Q35 58 60 66T120 64V82H0Z', fill: '#391b0c' }, null),
    stone:
      el('polygon', { points: '0,66 19,40 39,56 62,34 86,52 108,38 120,56 120,82 0,82', fill: '#4e351d', opacity: 0.8 }, null) +
      el('path', { d: 'M0 70L34 65L74 71L120 66V82H0Z', fill: '#2d1e10' }, null),
  };

  return grad + el('rect', { width: 120, height: 82, fill: `url(#${gradId})` }, null) + (terrain[elementKey] || terrain.stone);
}

const MOTIF_PAINTERS = {
  moth: () =>
    el('circle', { cx: 60, cy: 40, r: 23, fill: '#ffb84d', opacity: 0.22 }, null) +
    el('path', { d: 'M60 40C44 16 18 16 18 34C18 46 36 50 56 46Z', fill: '#e85826', stroke: '#ffd87a', 'stroke-width': 1.4 }, null) +
    el('path', { d: 'M60 40C76 16 102 16 102 34C102 46 84 50 64 46Z', fill: '#e85826', stroke: '#ffd87a', 'stroke-width': 1.4 }, null) +
    el('path', { d: 'M56 44C40 48 30 62 42 66C50 68 56 58 60 48Z', fill: '#f59a38' }, null) +
    el('path', { d: 'M64 44C80 48 90 62 78 66C70 68 64 58 60 48Z', fill: '#f59a38' }, null) +
    el('circle', { cx: 36, cy: 33, r: 5, fill: '#ffe694' }, null) +
    el('circle', { cx: 84, cy: 33, r: 5, fill: '#ffe694' }, null) +
    el('ellipse', { cx: 60, cy: 43, rx: 5.5, ry: 15, fill: '#451912' }, null) +
    el('path', { d: 'M57 28C52 18 46 16 44 18M63 28C68 18 74 16 76 18', fill: 'none', stroke: '#ffd27a', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, null),
  fox: () =>
    el('ellipse', { cx: 60, cy: 69, rx: 30, ry: 6, fill: '#240b08', opacity: 0.55 }, null) +
    el('path', { d: 'M74 62C96 58 106 38 98 24C92 34 84 36 78 44C86 30 84 18 76 16C78 28 70 38 64 52Z', fill: '#f58b36' }, null) +
    el('path', { d: 'M78 58C92 52 98 38 94 28C88 38 82 44 74 52Z', fill: '#ffe18c' }, null) +
    el('path', { d: 'M36 66L42 46L66 44L78 66H68L63 54L50 56L46 66Z', fill: '#d94e26' }, null) +
    el('polygon', { points: '32,36 37,16 48,30 58,18 62,38 46,48', fill: '#e65729' }, null) +
    el('polygon', { points: '46,48 38,39 54,40', fill: '#fff4e0' }, null) +
    el('circle', { cx: 41, cy: 36, r: 2.2, fill: '#1e1410' }, null) +
    el('circle', { cx: 51, cy: 36, r: 2.2, fill: '#1e1410' }, null) +
    el('circle', { cx: 46, cy: 44, r: 2, fill: '#1e1410' }, null),
  spark: () =>
    el('circle', { cx: 60, cy: 40, r: 26, fill: '#ff9e42', opacity: 0.24 }, null) +
    el('path', { d: 'M60 8L67 28L90 22L74 39L94 52L70 50L60 74L50 50L26 52L46 39L30 22L53 28Z', fill: '#e85325' }, null) +
    el('path', { d: 'M60 18L65 33L80 33L68 42L73 56L60 47L47 56L52 42L40 33L55 33Z', fill: '#ffb84d' }, null) +
    el('circle', { cx: 60, cy: 40, r: 7.5, fill: '#fff8de' }, null),
  hound: () =>
    el('ellipse', { cx: 62, cy: 70, rx: 34, ry: 6, fill: '#210906', opacity: 0.55 }, null) +
    el('path', { d: 'M36 42C28 28 38 18 48 24C52 14 66 16 68 28C78 24 84 36 74 44Z', fill: '#ff9f3b' }, null) +
    el('path', { d: 'M26 68L36 44L46 28L56 36L78 34L94 42L88 49L76 48L82 68H72L66 53L48 54L40 68Z', fill: '#bd381c' }, null) +
    el('circle', { cx: 74, cy: 39, r: 2.3, fill: '#fff4c4' }, null),
  lance: () =>
    el('path', { d: 'M22 66C44 58 60 44 76 28C58 34 42 46 22 66Z', fill: '#ff8f33', opacity: 0.85 }, null) +
    el('path', { d: 'M18 68L86 24', stroke: '#2d1914', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, null) +
    el('polygon', { points: '104,12 76,22 86,34', fill: '#f05323' }, null) +
    el('polygon', { points: '104,12 81,24 85,29', fill: '#fff2cc' }, null) +
    el('circle', { cx: 24, cy: 64, r: 4.5, fill: '#c94326', stroke: '#ffd27a', 'stroke-width': 1.4 }, null),
  drake: () =>
    el('path', { d: 'M60 42C44 16 20 12 10 28C22 30 28 38 30 48C40 42 50 44 60 48Z', fill: '#b83218' }, null) +
    el('path', { d: 'M60 42C76 16 100 12 110 28C98 30 92 38 90 48C80 42 70 44 60 48Z', fill: '#b83218' }, null) +
    el('path', { d: 'M60 16L68 36L60 68L52 36Z', fill: '#e65322' }, null) +
    el('path', { d: 'M60 22L64 38L60 58L56 38Z', fill: '#ffc454' }, null) +
    el('circle', { cx: 56.5, cy: 28, r: 2, fill: '#fff9db' }, null) +
    el('circle', { cx: 63.5, cy: 28, r: 2, fill: '#fff9db' }, null),
  bramble: () =>
    el('path', { d: 'M16 64C34 40 52 54 70 30C82 14 96 22 106 16', fill: 'none', stroke: '#3c8f58', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, null) +
    el('path', { d: 'M16 64C34 40 52 54 70 30C82 14 96 22 106 16', fill: 'none', stroke: '#a8e890', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, null) +
    el('polygon', { points: '36,42 30,28 44,37', fill: '#f0c85b' }, null) +
    el('polygon', { points: '64,34 74,18 76,34', fill: '#f0c85b' }, null) +
    el('polygon', { points: '56,48 68,58 52,58', fill: '#d45c2a' }, null) +
    el('circle', { cx: 72, cy: 30, r: 4.5, fill: '#e8622c' }, null),
  beetle: () =>
    el('path', { d: 'M40 40L24 32M40 50L22 52M42 60L28 66M80 40L96 32M80 50L98 52M78 60L92 66', stroke: '#183823', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, null) +
    el('path', { d: 'M52 22L44 10L56 18M68 22L76 10L64 18', stroke: '#d4a648', 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none' }, null) +
    el('ellipse', { cx: 60, cy: 46, rx: 22, ry: 23, fill: '#21663c', stroke: '#10361f', 'stroke-width': 2 }, null) +
    el('path', { d: 'M60 24V68M41 34C50 40 70 40 79 34', fill: 'none', stroke: '#c8f0be', 'stroke-width': 2 }, null) +
    el('circle', { cx: 50, cy: 49, r: 4, fill: '#f0d46c' }, null) +
    el('circle', { cx: 70, cy: 49, r: 4, fill: '#f0d46c' }, null),
  fawn: () =>
    el('path', { d: 'M42 68L46 46L74 44L82 68H75L70 54L54 55L49 68Z', fill: '#59995a' }, null) +
    el('path', { d: 'M48 48L54 28L66 28L62 46Z', fill: '#6ab067' }, null) +
    el('ellipse', { cx: 59, cy: 27, rx: 9, ry: 7, fill: '#7ec478' }, null) +
    el('path', { d: 'M56 20L53 11M62 20L65 11', stroke: '#ffe58c', 'stroke-width': 2, 'stroke-linecap': 'round' }, null) +
    el('circle', { cx: 53, cy: 10, r: 2.5, fill: '#ffe58c' }, null) +
    el('circle', { cx: 65, cy: 10, r: 2.5, fill: '#ffe58c' }, null) +
    el('circle', { cx: 56, cy: 27, r: 1.8, fill: '#172e1c' }, null),
  warden: () =>
    el('path', { d: 'M60 11L86 23V43C86 58 74 66 60 72C46 66 34 58 34 43V23Z', fill: '#1e5e39', stroke: '#d8b86a', 'stroke-width': 2.5 }, null) +
    el('path', { d: 'M60 17L80 26V42C80 54 70 60 60 65C50 60 40 54 40 42V26Z', fill: '#2d7d4d' }, null) +
    el('path', { d: 'M60 22V61M47 36L60 28L73 36M46 48L60 40L74 48', fill: 'none', stroke: '#e8f7d4', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, null) +
    el('circle', { cx: 60, cy: 22, r: 3.4, fill: '#f0c85b' }, null),
  bloom: () =>
    el('path', { d: 'M24 62C36 48 48 48 60 40C72 32 84 32 96 18', fill: 'none', stroke: '#2d7d4d', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, null) +
    el('ellipse', { cx: 60, cy: 20, rx: 8, ry: 14, fill: '#46a368', stroke: '#d7f7c6', 'stroke-width': 1.2 }, null) +
    el('ellipse', { cx: 60, cy: 60, rx: 8, ry: 14, fill: '#46a368', stroke: '#d7f7c6', 'stroke-width': 1.2 }, null) +
    el('ellipse', { cx: 40, cy: 40, rx: 14, ry: 8, fill: '#3a915a', stroke: '#d7f7c6', 'stroke-width': 1.2 }, null) +
    el('ellipse', { cx: 80, cy: 40, rx: 14, ry: 8, fill: '#3a915a', stroke: '#d7f7c6', 'stroke-width': 1.2 }, null) +
    el('circle', { cx: 60, cy: 40, r: 10.5, fill: '#f0bf4c', stroke: '#fff5cc', 'stroke-width': 1.5 }, null),
  stag: () =>
    el('path', { d: 'M50 32L36 16M42 23L30 22M46 27L42 12M70 32L84 16M78 23L90 22M74 27L78 12', stroke: '#f2cf6d', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, null) +
    el('path', { d: 'M38 72L44 46L60 36L76 46L82 72Z', fill: '#1f5e39' }, null) +
    el('path', { d: 'M48 44L60 30L72 44L60 58Z', fill: '#2e7d4f' }, null) +
    el('circle', { cx: 55, cy: 42, r: 2.1, fill: '#fff7d1' }, null) +
    el('circle', { cx: 65, cy: 42, r: 2.1, fill: '#fff7d1' }, null) +
    el('polygon', { points: '60,24 64,31 60,35 56,31', fill: '#ffe68c' }, null),
  hermit: () =>
    el('path', { d: 'M34 62C30 38 44 20 66 20C84 20 94 34 90 52C88 60 80 64 70 64Z', fill: '#2b6e94', stroke: '#b3e2f7', 'stroke-width': 1.8 }, null) +
    el('path', { d: 'M52 54C48 40 56 30 68 30C77 30 82 38 79 47C77 52 71 54 66 52', fill: 'none', stroke: '#9ad9f5', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, null) +
    el('path', { d: 'M36 62C24 60 18 52 24 44C28 48 32 50 38 52Z', fill: '#e07b42' }, null) +
    el('circle', { cx: 44, cy: 54, r: 2.4, fill: '#fff6c7' }, null) +
    el('circle', { cx: 52, cy: 54, r: 2.4, fill: '#fff6c7' }, null),
  heron: () =>
    el('path', { d: 'M54 44C34 20 14 20 10 34C24 38 36 46 52 50Z', fill: '#daf5ff' }, null) +
    el('path', { d: 'M58 42C74 16 96 14 106 28C92 34 78 42 62 48Z', fill: '#a8e2fa' }, null) +
    el('path', { d: 'M54 56C48 44 58 34 62 24C64 18 72 18 74 23', fill: 'none', stroke: '#eefaff', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, null) +
    el('polygon', { points: '73,21 94,24 73,27', fill: '#f2bc49' }, null) +
    el('circle', { cx: 71, cy: 22, r: 1.6, fill: '#10293d' }, null),
  skimmer: () =>
    el('path', { d: 'M12 60Q32 48 52 58T92 56T112 52', fill: 'none', stroke: '#a6e3ff', 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: 0.7 }, null) +
    el('path', { d: 'M24 42L60 28L96 42L62 50Z', fill: '#46a3d4', stroke: '#d9f5ff', 'stroke-width': 1.4 }, null) +
    el('path', { d: 'M48 34L66 13L64 36Z', fill: '#f2bf4c' }, null) +
    el('circle', { cx: 78, cy: 40, r: 2.4, fill: '#fff9e0' }, null),
  mend: () =>
    el('ellipse', { cx: 60, cy: 65, rx: 32, ry: 6, fill: 'none', stroke: '#9be4ff', 'stroke-width': 1.6, opacity: 0.72 }, null) +
    el('path', { d: 'M60 12C60 12 82 33 82 47A22 22 0 0 1 38 47C38 33 60 12 60 12Z', fill: '#3a92c4', stroke: '#d4f4ff', 'stroke-width': 2 }, null) +
    el('path', { d: 'M60 28V56M46 42H74', stroke: '#fff9eb', 'stroke-width': 5.2, 'stroke-linecap': 'round' }, null),
  weaver: () =>
    el('circle', { cx: 60, cy: 41, r: 24, fill: 'none', stroke: '#85d7fa', 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, null) +
    el('path', { d: 'M22 46C34 26 48 56 60 38C72 20 86 52 98 34', fill: 'none', stroke: '#4cc2b8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, null) +
    el('circle', { cx: 60, cy: 24, r: 6.5, fill: '#f7cf63', stroke: '#fff8db', 'stroke-width': 1.5 }, null) +
    el('circle', { cx: 60, cy: 58, r: 5.5, fill: '#2c7ca8', stroke: '#bfeaff', 'stroke-width': 1.4 }, null),
  undertow: () =>
    el('path', { d: 'M10 34C28 14 48 16 64 34C80 52 96 50 110 30', fill: 'none', stroke: '#66c3ed', 'stroke-width': 6.5, 'stroke-linecap': 'round' }, null) +
    el('path', { d: 'M10 50C28 30 48 32 64 50C80 68 96 66 110 46', fill: 'none', stroke: '#307ca8', 'stroke-width': 6, 'stroke-linecap': 'round' }, null) +
    el('circle', { cx: 78, cy: 24, r: 4.5, fill: '#f5c95d' }, null),
  imp: () =>
    el('polygon', { points: '44,68 48,42 72,42 76,68', fill: '#7d562d', stroke: '#29190b', 'stroke-width': 1.8 }, null) +
    el('polygon', { points: '42,32 50,14 60,26 70,14 78,32 68,44 52,44', fill: '#a67740', stroke: '#29190b', 'stroke-width': 1.8 }, null) +
    el('circle', { cx: 53, cy: 33, r: 2.6, fill: '#ffdf6e' }, null) +
    el('circle', { cx: 67, cy: 33, r: 2.6, fill: '#ffdf6e' }, null) +
    el('path', { d: 'M60 46L63 54L71 53L64 58L66 66L60 60L54 66L56 58L49 53L57 54Z', fill: '#ffd966' }, null),
  golem: () =>
    el('polygon', { points: '34,68 40,42 80,42 86,68', fill: '#7d582e', stroke: '#2e1e0f', 'stroke-width': 1.8 }, null) +
    el('polygon', { points: '40,42 46,18 74,18 80,42', fill: '#9c703c', stroke: '#2e1e0f', 'stroke-width': 1.8 }, null) +
    el('rect', { x: 49, y: 28, width: 7, height: 5, rx: 1.5, fill: '#ffcf5c' }, null) +
    el('rect', { x: 64, y: 28, width: 7, height: 5, rx: 1.5, fill: '#ffcf5c' }, null) +
    el('polygon', { points: '60,46 67,55 60,64 53,55', fill: '#f2b249' }, null),
  slam: () =>
    el('ellipse', { cx: 60, cy: 64, rx: 44, ry: 10, fill: 'none', stroke: '#f2c46d', 'stroke-width': 2.2, opacity: 0.8 }, null) +
    el('polygon', { points: '42,12 78,12 88,36 74,58 46,58 32,36', fill: '#966936', stroke: '#2e1d0d', 'stroke-width': 2 }, null) +
    el('path', { d: 'M46 38L58 44L72 34', fill: 'none', stroke: '#ffd87a', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, null),
  sentinel: () =>
    el('polygon', { points: '60,10 86,26 80,68 40,68 34,26', fill: '#825a2c', stroke: '#2b1b0c', 'stroke-width': 2 }, null) +
    el('rect', { x: 46, y: 29, width: 28, height: 6, rx: 3, fill: '#2b1b0c' }, null) +
    el('rect', { x: 50, y: 30.5, width: 20, height: 3, rx: 1.5, fill: '#ffd25e' }, null) +
    el('polygon', { points: '60,44 70,52 60,60 50,52', fill: 'none', stroke: '#f2c466', 'stroke-width': 2.2 }, null),
  titan: () =>
    el('path', { d: 'M22 68L28 28L46 16H74L92 28L98 68Z', fill: '#784f23', stroke: '#2b1a0a', 'stroke-width': 2 }, null) +
    el('polygon', { points: '60,26 74,44 60,62 46,44', fill: '#e65825', stroke: '#ffd478', 'stroke-width': 2 }, null) +
    el('polygon', { points: '60,33 67,44 60,55 53,44', fill: '#ffe180' }, null) +
    el('rect', { x: 48, y: 18, width: 8, height: 4, rx: 1, fill: '#ffd25e' }, null) +
    el('rect', { x: 64, y: 18, width: 8, height: 4, rx: 1, fill: '#ffd25e' }, null),
  ram: () =>
    el('polygon', { points: '34,56 44,22 76,22 86,56 68,66 52,66', fill: '#8f6230', stroke: '#2b1b0c', 'stroke-width': 2 }, null) +
    el('path', { d: 'M44 25C22 18 16 38 28 48C35 52 40 46 37 40', fill: 'none', stroke: '#f0be54', 'stroke-width': 6, 'stroke-linecap': 'round' }, null) +
    el('path', { d: 'M76 25C98 18 104 38 92 48C85 52 80 46 83 40', fill: 'none', stroke: '#f0be54', 'stroke-width': 6, 'stroke-linecap': 'round' }, null) +
    el('circle', { cx: 52, cy: 42, r: 2.8, fill: '#fff5cc' }, null) +
    el('circle', { cx: 68, cy: 42, r: 2.8, fill: '#fff5cc' }, null),
  lantern: () =>
    el('circle', { cx: 24, cy: 28, r: 4.5, fill: '#e85826' }, null) +
    el('circle', { cx: 96, cy: 28, r: 4.5, fill: '#46a368' }, null) +
    el('circle', { cx: 26, cy: 58, r: 4.5, fill: '#4394c4' }, null) +
    el('circle', { cx: 94, cy: 58, r: 4.5, fill: '#c99242' }, null) +
    el('path', { d: 'M50 18C50 10 70 10 70 18', fill: 'none', stroke: '#f2c464', 'stroke-width': 2.6 }, null) +
    el('rect', { x: 44, y: 18, width: 32, height: 6, rx: 2.5, fill: '#b87826', stroke: '#3b1d0c', 'stroke-width': 1.5 }, null) +
    el('path', { d: 'M46 24H74L70 60H50Z', fill: '#f7b334', stroke: '#47210d', 'stroke-width': 1.8 }, null) +
    el('path', { d: 'M60 30C66 37 66 46 60 54C54 46 54 37 60 30Z', fill: '#fffbe6' }, null) +
    el('rect', { x: 44, y: 60, width: 32, height: 7, rx: 2.5, fill: '#b87826', stroke: '#3b1d0c', 'stroke-width': 1.5 }, null),
  owl: () =>
    el('path', { d: 'M44 40C26 24 14 28 16 44C24 46 34 50 46 54Z', fill: '#c76220', stroke: '#ffd87a', 'stroke-width': 1.3 }, null) +
    el('path', { d: 'M76 40C94 24 106 28 104 44C96 46 86 50 74 54Z', fill: '#c76220', stroke: '#ffd87a', 'stroke-width': 1.3 }, null) +
    el('ellipse', { cx: 60, cy: 46, rx: 18, ry: 22, fill: '#8f3b16', stroke: '#3b1809', 'stroke-width': 1.8 }, null) +
    el('ellipse', { cx: 60, cy: 52, rx: 11, ry: 13, fill: '#f7e3bd' }, null) +
    el('polygon', { points: '44,24 38,12 52,20', fill: '#e89a31' }, null) +
    el('polygon', { points: '76,24 82,12 68,20', fill: '#e89a31' }, null) +
    el('circle', { cx: 52, cy: 34, r: 6, fill: '#fff6d6', stroke: '#3b1809', 'stroke-width': 1.5 }, null) +
    el('circle', { cx: 68, cy: 34, r: 6, fill: '#fff6d6', stroke: '#3b1809', 'stroke-width': 1.5 }, null) +
    el('circle', { cx: 52, cy: 34, r: 2.7, fill: '#1e130c' }, null) +
    el('circle', { cx: 68, cy: 34, r: 2.7, fill: '#1e130c' }, null) +
    el('polygon', { points: '60,37 64,43 60,46 56,43', fill: '#f5b83d' }, null),
};

export function renderCardIllustration(card) {
  const gradId = `sky-${card.motif}-${card.instanceId || 'preview'}`;
  const painter = MOTIF_PAINTERS[card.motif] || MOTIF_PAINTERS.spark;
  const frameStroke = el('rect', { x: 1, y: 1, width: 118, height: 80, rx: 5, fill: 'none', stroke: 'rgba(255,244,218,0.28)', 'stroke-width': 1.2 }, null);
  return el(
    'svg',
    { class: 'card-art-svg', viewBox: '0 0 120 82', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
    renderBackdropLayer(card.element, gradId) + painter() + frameStroke
  );
}
