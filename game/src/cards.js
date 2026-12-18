/**
 * Ember Duel — Suit palette, 26-card roster, procedural woodcut-inspired SVG artwork,
 * animated Vesper portraits, and reactive duel medallions.
 */

export const SUIT_THEME = Object.freeze({
  flame: {
    id: 'flame',
    name: 'Flame',
    ink: '#c63b1e',
    deep: '#731d0e',
    vivid: '#f07138',
    wash: '#fbe5da',
    stock: '#fff7f1',
    border: '#d66040',
    grad: ['#3b1411', '#a6351c', '#d55425'],
    glow: '#ffb658',
  },
  leaf: {
    id: 'leaf',
    name: 'Leaf',
    ink: '#1f693e',
    deep: '#113a21',
    vivid: '#42a365',
    wash: '#e0f2e6',
    stock: '#f4fbf6',
    border: '#4c9967',
    grad: ['#133325', '#34744e', '#5e9d68'],
    glow: '#b9ea87',
  },
  wave: {
    id: 'wave',
    name: 'Wave',
    ink: '#1a577d',
    deep: '#0f2f46',
    vivid: '#3e94c6',
    wash: '#ddecf7',
    stock: '#f2f9fe',
    border: '#4788b2',
    grad: ['#0d2438', '#25648b', '#4d9bc2'],
    glow: '#94ddf8',
  },
  stone: {
    id: 'stone',
    name: 'Stone',
    ink: '#84561e',
    deep: '#4a2f0f',
    vivid: '#c78f3c',
    wash: '#f3e8d5',
    stock: '#fcf7ed',
    border: '#b08344',
    grad: ['#2b1e15', '#78532c', '#b58447'],
    glow: '#f4cc7e',
  },
  wild: {
    id: 'wild',
    name: 'Hearth',
    ink: '#9c4d0c',
    deep: '#532607',
    vivid: '#e9a230',
    wash: '#fdf0ce',
    stock: '#fffaf0',
    border: '#da9b2f',
    grad: ['#301a10', '#8d4d1a', '#d58c2c'],
    glow: '#ffe285',
  },
});

const RARITY_PALETTE = Object.freeze({
  common: { fill: '#8a8277', rim: '#575049' },
  uncommon: { fill: '#2a9971', rim: '#15543e' },
  rare: { fill: '#e4a029', rim: '#8b580c' },
});

const UNIT_ROWS = [
  // [id, name, suit, rarity, cost, atk, hp, traits, onPlay, text, flavor, art]
  ['pyre-moth', 'Pyre Moth', 'flame', 'common', 1, 1, 2, ['swift'], { type: 'ping', n: 1 }, 'Swift. On play: Deal 1 damage to rival.', 'Straight for the nearest eyebrow.', 'moth'],
  ['cinder-fox', 'Cinder Fox', 'flame', 'common', 1, 2, 2, ['swift'], null, 'Swift. Attacks the turn it lands.', 'Leaves warm pawprints on felt.', 'fox'],
  ['amber-hound', 'Amber Hound', 'flame', 'common', 2, 3, 2, [], null, 'Fierce frontline striker.', 'Fetches coals, rarely drops gently.', 'hound'],
  ['ember-drake', 'Ember Drake', 'flame', 'rare', 3, 4, 3, ['swift'], null, 'Swift. Dives straight from the kiln.', 'Nests in the chimney; bills rent.', 'drake'],
  ['moss-beetle', 'Moss Beetle', 'leaf', 'common', 1, 1, 3, ['ward'], null, 'Ward. Blocks attacks to your life.', 'Walks like stone, naps like moss.', 'beetle'],
  ['spore-fawn', 'Spore Fawn', 'leaf', 'common', 1, 2, 2, [], { type: 'heal', n: 2 }, 'On play: Restore 2 life.', 'Smells of rain and fresh thyme.', 'fawn'],
  ['thorn-warden', 'Thorn Warden', 'leaf', 'uncommon', 2, 2, 4, ['ward'], null, 'Ward. Anchors the center line.', 'Never once stepped aside.', 'warden'],
  ['grove-stag', 'Grove Stag', 'leaf', 'rare', 3, 4, 4, [], null, 'Crowned heavy hitter of the glade.', 'Carries a canopy in its antlers.', 'stag'],
  ['reef-hermit', 'Reef Hermit', 'wave', 'common', 1, 1, 3, ['ward'], null, 'Ward. Tucked inside tidestone.', 'Homeowner, landlord, and fortress.', 'hermit'],
  ['mist-heron', 'Mist Heron', 'wave', 'uncommon', 2, 2, 2, ['swift'], { type: 'draw', n: 1 }, 'Swift. On play: Draw 1 card.', 'Strikes before the ripple finishes.', 'heron'],
  ['tide-skimmer', 'Tide Skimmer', 'wave', 'common', 2, 2, 3, [], { type: 'draw', n: 1 }, 'On play: Draw 1 card.', 'Reads surf better than any map.', 'skimmer'],
  ['kelp-weaver', 'Kelp Weaver', 'wave', 'uncommon', 3, 3, 4, [], { type: 'heal', n: 2 }, 'On play: Restore 2 life.', 'Braids drift-silk while you argue.', 'weaver'],
  ['flint-imp', 'Flint Imp', 'stone', 'common', 1, 2, 1, [], { type: 'guardBuff', n: 2 }, 'On play: Bolster an ally +0/+2.', 'Strikes sparks just to hear them pop.', 'imp'],
  ['pebble-golem', 'Pebble Golem', 'stone', 'common', 2, 2, 4, [], null, 'Sturdy quarry brawler.', 'Built from stubborn creek stones.', 'golem'],
  ['crag-sentinel', 'Crag Sentinel', 'stone', 'uncommon', 3, 3, 5, ['ward'], null, 'Ward. Unyielding basalt guard.', 'Outlasted three tavern roofs.', 'sentinel'],
  ['kiln-titan', 'Kiln Titan', 'stone', 'rare', 4, 5, 5, ['ward'], null, 'Ward. Forged in river clay.', 'Still warm from the kiln.', 'titan'],
  ['monolith-ram', 'Monolith Ram', 'stone', 'rare', 5, 6, 5, ['swift'], null, 'Swift. Smashes stalled boards.', 'Never knocks when a wall will do.', 'ram'],
  ['cinder-owl', 'Cinder Owl', 'wild', 'rare', 2, 2, 2, ['swift'], null, 'Swift. Wild suit: matches any ally.', 'Watches every suit from above.', 'owl'],
];

const SPELL_ROWS = [
  // [id, name, suit, rarity, cost, cast, text, flavor, art]
  ['hearth-spark', 'Hearth Spark', 'flame', 'common', 1, { type: 'blast', n: 2 }, 'Deal 2 damage to any enemy.', 'Pocket-sized and surprisingly rude.', 'spark'],
  ['coal-lance', 'Coal Lance', 'flame', 'uncommon', 2, { type: 'blast', n: 3 }, 'Deal 3 damage to any enemy.', 'Forged in one breath, thrown next.', 'lance'],
  ['bramble-snap', 'Bramble Snap', 'leaf', 'common', 1, { type: 'buffPing', atk: 1, hp: 1, ping: 1 }, 'Give an ally +1/+1 and deal 1 to rival.', 'Polite thorns are still thorns.', 'bramble'],
  ['briar-bloom', 'Briar Bloom', 'leaf', 'uncommon', 2, { type: 'buff', atk: 2, hp: 2 }, 'Give an ally +2/+2.', 'Spring arrives in half a heartbeat.', 'bloom'],
  ['river-mend', 'River Mend', 'wave', 'common', 2, { type: 'healDraw', n: 4, draw: 1 }, 'Restore 4 life and draw 1 card.', 'Cool water fixes bad choices.', 'mend'],
  ['undertow', 'Undertow', 'wave', 'rare', 3, { type: 'sweep', n: 2 }, 'Deal 2 damage to all enemy units.', 'What tide takes, it rarely returns.', 'undertow'],
  ['quarry-slam', 'Quarry Slam', 'stone', 'uncommon', 2, { type: 'blast', n: 2, guard: 2 }, 'Deal 2 to any enemy; ally +0/+2.', 'Subtlety stayed at the quarry.', 'slam'],
  ['hearth-lantern', 'Hearth Lantern', 'wild', 'uncommon', 1, { type: 'draw', n: 1 }, 'Wild suit. Draw 1 card; matches any suit.', 'Turns any spark into a bonfire.', 'lantern'],
];

export const CARD_ROSTER = Object.freeze([
  ...UNIT_ROWS.map(([id, name, suit, rarity, cost, atk, hp, traits, onPlay, text, flavor, art]) =>
    Object.freeze({
      id,
      name,
      suit,
      rarity,
      kind: 'creature',
      cost,
      atk,
      hp,
      traits: Object.freeze(traits),
      onPlay,
      cast: null,
      text,
      flavor,
      art,
    })
  ),
  ...SPELL_ROWS.map(([id, name, suit, rarity, cost, cast, text, flavor, art]) =>
    Object.freeze({
      id,
      name,
      suit,
      rarity,
      kind: 'spell',
      cost,
      atk: 0,
      hp: 0,
      traits: Object.freeze([]),
      onPlay: null,
      cast,
      text,
      flavor,
      art,
    })
  ),
]);

export const CARD_INDEX = Object.freeze(
  Object.fromEntries(CARD_ROSTER.map((spec) => [spec.id, spec]))
);

function svgNode(tag, props, body = '') {
  const attrs = Object.entries(props || {})
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => `${k}="${v}"`)
    .join(' ');
  const head = attrs ? `<${tag} ${attrs}` : `<${tag}`;
  return body === null ? `${head}/>` : `${head}>${body}</${tag}>`;
}

export function suitIconSvg(suitKey, size = 14) {
  const palette = SUIT_THEME[suitKey] || SUIT_THEME.flame;
  const shapes = {
    flame:
      svgNode('path', { d: 'M8 1.2C11 4 13.1 6.7 13.1 9.7A5.1 5.1 0 1 1 2.9 9.7C2.9 7.1 4.5 5 6 3.5C6.1 5.2 7 6.1 7.7 6.1C7.3 4.3 7.4 2.5 8 1.2Z', fill: 'currentColor' }, null) +
      svgNode('path', { d: 'M8 7.5C9.4 8.8 10 10.2 9.4 11.4A1.8 1.8 0 0 1 6.6 11.4C6 10.2 6.6 8.8 8 7.5Z', fill: '#fff5dc', opacity: 0.85 }, null),
    leaf:
      svgNode('path', { d: 'M13.6 2.3C8.1 2.3 2.9 5.4 2.7 12.6C9.9 12.6 13.6 8.1 13.6 2.3Z', fill: 'currentColor' }, null) +
      svgNode('path', { d: 'M3.1 12.4L9.7 6.1M6.4 9.2L6.2 6.8M8.1 7.7L10.3 7.8', stroke: '#f8f2e4', 'stroke-width': 1.25, 'stroke-linecap': 'round' }, null),
    wave:
      svgNode('path', { d: 'M1.8 10.6C3.5 8 5.5 8 7.1 10.1C8.7 12.1 10.9 12 14.2 9C13 5.6 10.5 3.5 7.5 3.5C4.4 3.5 2.4 6 1.8 10.6Z', fill: 'currentColor' }, null) +
      svgNode('path', { d: 'M4.2 7.5C5.6 5.9 7.8 5.5 10.1 6.6', fill: 'none', stroke: '#eef9ff', 'stroke-width': 1.2, 'stroke-linecap': 'round' }, null),
    stone:
      svgNode('polygon', { points: '8,1.5 13.7,5.2 12.1,13.5 3.9,13.5 2.3,5.2', fill: 'currentColor' }, null) +
      svgNode('polygon', { points: '8,1.5 13.7,5.2 8,7.6 2.3,5.2', fill: '#fff2d6', opacity: 0.34 }, null) +
      svgNode('polygon', { points: '8,7.6 13.7,5.2 12.1,13.5 8,13.5', fill: '#1e140a', opacity: 0.22 }, null),
    wild:
      svgNode('polygon', { points: '8,1.2 10.1,5.7 14.8,8 10.1,10.3 8,14.8 5.9,10.3 1.2,8 5.9,5.7', fill: 'currentColor' }, null) +
      svgNode('circle', { cx: 8, cy: 8, r: 2.2, fill: '#fff8de' }, null),
  };
  return svgNode(
    'svg',
    { class: 'suit-svg', width: size, height: size, viewBox: '0 0 16 16', 'aria-hidden': 'true', style: `color:${palette.ink}` },
    shapes[suitKey] || shapes.flame
  );
}

export function rarityIconSvg(rarity) {
  const c = RARITY_PALETTE[rarity] || RARITY_PALETTE.common;
  if (rarity === 'rare') {
    return svgNode(
      'svg',
      { class: 'rarity-svg', width: 14, height: 14, viewBox: '0 0 16 16', 'aria-hidden': 'true' },
      svgNode('polygon', { points: '8,1 14,6 11.5,14.5 4.5,14.5 2,6', fill: c.fill, stroke: c.rim, 'stroke-width': 1.2 }, null) +
        svgNode('polygon', { points: '8,1 14,6 8,8 2,6', fill: '#fff3c6', opacity: 0.65 }, null)
    );
  }
  if (rarity === 'uncommon') {
    return svgNode(
      'svg',
      { class: 'rarity-svg', width: 13, height: 13, viewBox: '0 0 16 16', 'aria-hidden': 'true' },
      svgNode('polygon', { points: '8,1.5 14,8 8,14.5 2,8', fill: c.fill, stroke: c.rim, 'stroke-width': 1.2 }, null) +
        svgNode('polygon', { points: '8,1.5 14,8 8,8', fill: '#c7fae7', opacity: 0.5 }, null)
    );
  }
  return svgNode(
    'svg',
    { class: 'rarity-svg', width: 11, height: 11, viewBox: '0 0 16 16', 'aria-hidden': 'true' },
    svgNode('circle', { cx: 8, cy: 8, r: 5, fill: c.fill, stroke: c.rim, 'stroke-width': 1.2 }, null) +
      svgNode('circle', { cx: 6.5, cy: 6.5, r: 1.5, fill: '#f2eee8', opacity: 0.65 }, null)
  );
}

export function uiGlyphSvg(kind, size = 16) {
  const map = {
    ember: svgNode('path', { d: 'M8 1.5C10.9 4.5 12.7 7 12.7 9.8A4.7 4.7 0 1 1 3.3 9.8C3.3 7 5.1 4.5 8 1.5Z', fill: 'currentColor' }, null),
    sword: svgNode('path', { d: 'M13 2.2L6.3 8.9M4.4 7L9 11.6M3 13L6.1 9.9M10.4 2.2H13.8V5.6', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, null),
    shield: svgNode('path', { d: 'M8 1.8L13.2 4.1V8.3C13.2 11.3 10.9 13.5 8 14.5C5.1 13.5 2.8 11.3 2.8 8.3V4.1L8 1.8Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linejoin': 'round' }, null),
    heart: svgNode('path', { d: 'M8 13.8C8 13.8 2.2 10.1 2.2 6.1A3.2 3.2 0 0 1 8 4.2A3.2 3.2 0 0 1 13.8 6.1C13.8 10.1 8 13.8 8 13.8Z', fill: 'currentColor' }, null),
    bolt: svgNode('path', { d: 'M9.3 1.6L3.4 8.8H7.8L6.7 14.4L12.6 7.2H8.2L9.3 1.6Z', fill: 'currentColor' }, null),
    wind: svgNode('path', { d: 'M2 6.2H10.6C12 6.2 13 5.2 13 4C13 2.9 12.1 2 11 2C10 2 9.2 2.7 9 3.6M2 9.4H12.4C13.6 9.4 14.5 10.3 14.5 11.4C14.5 12.6 13.5 13.5 12.3 13.5C11.2 13.5 10.4 12.8 10.2 11.9M2 12.4H7.2', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, null),
    star: svgNode('path', { d: 'M8 1.5L9.7 6.3L14.5 8L9.7 9.7L8 14.5L6.3 9.7L1.5 8L6.3 6.3Z', fill: 'currentColor' }, null),
    soundOn:
      svgNode('path', { d: 'M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, null) +
      svgNode('path', { d: 'M11.8 5.6C12.8 6.8 12.8 9.2 11.8 10.4', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, null),
    soundOff:
      svgNode('path', { d: 'M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, null) +
      svgNode('path', { d: 'M11.6 6L14.4 10M14.4 6L11.6 10', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, null),
  };
  return svgNode('svg', { class: 'icon-svg', width: size, height: size, viewBox: '0 0 16 16', 'aria-hidden': 'true' }, map[kind] || '');
}

/**
 * Animated Vesper portrait for Title and Victory/Defeat screens.
 * state: 'title' | 'singed' | 'smug'
 */
export function vesperPortraitSvg(state = 'title') {
  const singed = state === 'singed';
  const smug = state === 'smug';
  const prefix = `vsp-${state}`;

  const eyebrowPath = singed
    ? 'M124 117L145 109M188 117L167 109'
    : smug
      ? 'M125 111L146 115M187 108L166 115'
      : 'M125 109L147 116M187 109L165 116';

  const mouthPath = singed
    ? 'M145 145C152 139 160 139 167 145'
    : smug
      ? 'M141 139C152 151 165 149 173 137'
      : 'M143 140C153 149 164 147 172 138';

  const defs = svgNode(
    'defs',
    {},
    svgNode(
      'radialGradient',
      { id: `${prefix}-bg`, cx: '50%', cy: '44%', r: '62%' },
      svgNode('stop', { offset: '0%', 'stop-color': singed ? '#995026' : '#e26a28', 'stop-opacity': 0.84 }, null) +
        svgNode('stop', { offset: '56%', 'stop-color': '#561f16', 'stop-opacity': 0.94 }, null) +
        svgNode('stop', { offset: '100%', 'stop-color': '#180d10' }, null)
    ) +
      svgNode(
        'radialGradient',
        { id: `${prefix}-aura`, cx: '50%', cy: '52%', r: '50%' },
        svgNode('stop', { offset: '0%', 'stop-color': '#ffd372', 'stop-opacity': 0.56 }, null) +
          svgNode('stop', { offset: '55%', 'stop-color': '#ea6826', 'stop-opacity': 0.22 }, null) +
          svgNode('stop', { offset: '100%', 'stop-color': '#ea6826', 'stop-opacity': 0 }, null)
      ) +
      svgNode(
        'linearGradient',
        { id: `${prefix}-cloak`, x1: 0, y1: 0, x2: 0, y2: 1 },
        svgNode('stop', { offset: '0%', 'stop-color': '#ce4324' }, null) +
          svgNode('stop', { offset: '100%', 'stop-color': '#681b14' }, null)
      ) +
      svgNode(
        'linearGradient',
        { id: `${prefix}-flame`, x1: 0, y1: 0, x2: 0, y2: 1 },
        svgNode('stop', { offset: '0%', 'stop-color': '#fff9d8' }, null) +
          svgNode('stop', { offset: '52%', 'stop-color': '#f7ae38' }, null) +
          svgNode('stop', { offset: '100%', 'stop-color': '#d84e1c' }, null)
      )
  );

  const archBg =
    svgNode('rect', { width: 320, height: 340, rx: 14, fill: `url(#${prefix}-bg)` }, null) +
    svgNode('circle', { class: 'v-halo', cx: 160, cy: 170, r: 122, fill: `url(#${prefix}-aura)` }, null) +
    svgNode('path', { d: 'M24 340V144C24 64 84 18 160 18C236 18 296 64 296 144V340Z', fill: '#221113', opacity: 0.42 }, null) +
    svgNode('path', { d: 'M36 340V148C36 78 90 32 160 32C230 32 284 78 284 148V340', fill: 'none', stroke: '#eab554', 'stroke-width': 2.2, opacity: 0.68 }, null) +
    svgNode('path', { d: 'M46 340V152C46 90 96 44 160 44C224 44 274 90 274 152V340', fill: 'none', stroke: '#f6ce76', 'stroke-width': 1, 'stroke-dasharray': '5 7', opacity: 0.36 }, null);

  const emberStars = [
    [54, 86, 3.6, '#ffd87c', 0.92, '1'],
    [82, 54, 2.5, '#fff0c4', 0.85, '2'],
    [108, 42, 2.1, '#ffa542', 0.84, '3'],
    [260, 80, 3.8, '#ffc55c', 0.94, '2'],
    [232, 52, 2.6, '#fff0c4', 0.85, '1'],
    [274, 144, 3.0, '#ff983b', 0.88, '3'],
    [48, 148, 2.8, '#ffb84d', 0.86, '2'],
    [206, 38, 2.2, '#ffe69c', 0.8, '1'],
  ]
    .map(([x, y, r, fill, op, k]) =>
      svgNode(
        'g',
        { class: `v-spark v-spark-${k}` },
        svgNode('circle', { cx: x, cy: y, r: r * 2.1, fill, opacity: op * 0.25 }, null) +
          svgNode('circle', { cx: x, cy: y, r, fill, opacity: op }, null)
      )
    )
    .join('');

  const leftFloatingCard = svgNode(
    'g',
    { class: 'v-card-float v-card-left' },
    svgNode(
      'g',
      { transform: 'translate(28, 166) rotate(-17)' },
      svgNode('rect', { width: 50, height: 66, rx: 7, fill: '#fff6f0', stroke: '#e06642', 'stroke-width': 2.2 }, null) +
        svgNode('rect', { x: 5, y: 12, width: 40, height: 26, rx: 3.5, fill: '#8f2918' }, null) +
        svgNode('path', { d: 'M25 16C31 22 32 28 25 34C18 28 19 22 25 16Z', fill: '#ffd166' }, null) +
        svgNode('rect', { x: 6, y: 44, width: 15, height: 13, rx: 3, fill: '#e8b86b' }, null) +
        svgNode('rect', { x: 29, y: 44, width: 15, height: 13, rx: 3, fill: '#9bd6b0' }, null)
    )
  );

  const rightFloatingCard = svgNode(
    'g',
    { class: 'v-card-float v-card-right' },
    svgNode(
      'g',
      { transform: 'translate(240, 148) rotate(15)' },
      svgNode('rect', { width: 50, height: 66, rx: 7, fill: '#f2f9fd', stroke: '#4c92bd', 'stroke-width': 2.2 }, null) +
        svgNode('rect', { x: 5, y: 12, width: 40, height: 26, rx: 3.5, fill: '#1b4d70' }, null) +
        svgNode('path', { d: 'M10 28Q19 19 28 27T42 24', fill: 'none', stroke: '#9be3ff', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, null) +
        svgNode('rect', { x: 6, y: 44, width: 15, height: 13, rx: 3, fill: '#e8b86b' }, null) +
        svgNode('rect', { x: 29, y: 44, width: 15, height: 13, rx: 3, fill: '#9bd6b0' }, null)
    )
  );

  const eyesGroup = svgNode(
    'g',
    { class: 'v-eyes' },
    svgNode('ellipse', { cx: 138, cy: 126, rx: 6.8, ry: singed ? 7.4 : 5.8, fill: '#241210' }, null) +
      svgNode('ellipse', { cx: 176, cy: 126, rx: 6.8, ry: singed ? 7.4 : 5.8, fill: '#241210' }, null) +
      svgNode('circle', { cx: 139.6, cy: 124.5, r: 2.7, fill: '#ffd460' }, null) +
      svgNode('circle', { cx: 177.6, cy: 124.5, r: 2.7, fill: '#ffd460' }, null) +
      svgNode('circle', { cx: 136.4, cy: 123, r: 1.2, fill: '#ffffff' }, null) +
      svgNode('circle', { cx: 174.4, cy: 123, r: 1.2, fill: '#ffffff' }, null)
  );

  const bodyGroup = svgNode(
    'g',
    { class: 'v-breathe' },
    svgNode('path', { d: 'M42 340C52 244 92 204 160 204C228 204 268 244 278 340Z', fill: `url(#${prefix}-cloak)` }, null) +
      svgNode('path', { d: 'M84 340C94 264 118 228 160 228C202 228 226 264 236 340Z', fill: '#4a1614' }, null) +
      svgNode('path', { d: 'M98 214L134 252L116 340H84Z', fill: '#e09d3c', opacity: 0.9 }, null) +
      svgNode('path', { d: 'M222 214L186 252L204 340H236Z', fill: '#e09d3c', opacity: 0.9 }, null) +
      svgNode('path', { d: 'M114 218Q160 246 206 218', fill: 'none', stroke: '#f6cb6a', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, null) +
      svgNode('polygon', { points: '160,234 176,256 160,278 144,256', fill: '#ecb648', stroke: '#471d0f', 'stroke-width': 2.5 }, null) +
      svgNode('polygon', { points: '160,242 169,256 160,270 151,256', fill: '#f35d24' }, null) +
      svgNode('circle', { cx: 160, cy: 256, r: 4.2, fill: '#fff4c0' }, null) +
      svgNode('path', { d: 'M86 178L102 82L158 44L214 82L230 178L198 214H122Z', fill: '#cb4124', stroke: '#591811', 'stroke-width': 2.5 }, null) +
      svgNode('path', { d: 'M104 172L118 96L158 64L198 96L212 172L190 202H126Z', fill: '#3a1414' }, null) +
      svgNode('path', { d: 'M106 170L120 96L158 66L196 96L210 170', fill: 'none', stroke: '#f1b94e', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, null) +
      svgNode('path', { d: 'M119 108H195L188 164C181 182 133 182 126 164Z', fill: '#f6e7ce' }, null) +
      svgNode('ellipse', { cx: 132, cy: 138, rx: 7.5, ry: 4.2, fill: '#e5876b', opacity: 0.36 }, null) +
      svgNode('ellipse', { cx: 182, cy: 138, rx: 7.5, ry: 4.2, fill: '#e5876b', opacity: 0.36 }, null) +
      svgNode('path', { d: 'M119 108C124 84 190 84 195 108C178 96 136 96 119 108Z', fill: '#321618' }, null) +
      svgNode('path', { d: 'M122 100Q157 86 192 100', fill: 'none', stroke: '#f3bf52', 'stroke-width': 3, 'stroke-linecap': 'round' }, null) +
      svgNode('polygon', { points: '157,74 166,90 157,102 148,90', fill: '#f8c855', stroke: '#5c2810', 'stroke-width': 1.6 }, null) +
      svgNode('circle', { cx: 157, cy: 89, r: 3.4, fill: '#ff5d28' }, null) +
      svgNode('path', { d: eyebrowPath, stroke: '#2c1512', 'stroke-width': 3.3, 'stroke-linecap': 'round' }, null) +
      eyesGroup +
      svgNode('path', { d: mouthPath, fill: 'none', stroke: '#6e2c21', 'stroke-width': 2.7, 'stroke-linecap': 'round' }, null)
  );

  const singeSmoke = singed
    ? svgNode('ellipse', { cx: 174, cy: 150, rx: 9.5, ry: 5.2, fill: '#3a2c29', opacity: 0.48 }, null) +
      svgNode('path', { class: 'v-smoke', d: 'M196 76C204 62 192 52 204 38', fill: 'none', stroke: '#e6dcd0', 'stroke-width': 3.2, 'stroke-linecap': 'round', opacity: 0.72 }, null) +
      svgNode('path', { class: 'v-smoke', d: 'M210 88C218 76 208 66 218 54', fill: 'none', stroke: '#e6dcd0', 'stroke-width': 2.3, 'stroke-linecap': 'round', opacity: 0.56 }, null)
    : '';

  const lanternGroup = svgNode(
    'g',
    { class: 'v-lantern', transform: 'translate(224, 212)' },
    svgNode('circle', { class: 'v-halo', cx: 26, cy: 48, r: 38, fill: '#ffc55a', opacity: 0.32 }, null) +
      svgNode('path', { d: 'M16 14C16 4 36 4 36 14', fill: 'none', stroke: '#ebb650', 'stroke-width': 3, 'stroke-linecap': 'round' }, null) +
      svgNode('rect', { x: 10, y: 14, width: 32, height: 7, rx: 3, fill: '#be7e28', stroke: '#3b1d0c', 'stroke-width': 1.6 }, null) +
      svgNode('path', { d: 'M12 21H40L36 66H16Z', fill: `url(#${prefix}-flame)`, stroke: '#47210d', 'stroke-width': 2 }, null) +
      svgNode('path', { class: 'v-flame', d: 'M26 27C33 36 33 47 26 57C19 47 19 36 26 27Z', fill: '#fffbe6' }, null) +
      svgNode('rect', { x: 11, y: 66, width: 30, height: 8, rx: 3, fill: '#be7e28', stroke: '#3b1d0c', 'stroke-width': 1.6 }, null)
  );

  const tableTrim =
    svgNode('rect', { x: 0, y: 314, width: 320, height: 26, fill: '#173834' }, null) +
    svgNode('line', { x1: 0, y1: 314, x2: 320, y2: 314, stroke: '#e6b65e', 'stroke-width': 2 }, null);

  return svgNode(
    'svg',
    { class: 'vesper-art-svg', viewBox: '0 0 320 340', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
    defs + archBg + emberStars + leftFloatingCard + rightFloatingCard + bodyGroup + singeSmoke + lanternGroup + tableTrim
  );
}

export function duelistMedallionSvg(who = 'rival', mood = 'calm') {
  if (who === 'rival') {
    const shocked = mood === 'shocked';
    const fury = mood === 'fury';
    const brow = shocked
      ? 'M24.8 29.2L30 27.6M39.2 29.2L34 27.6'
      : fury
        ? 'M24.6 27.2L30.4 30.8M39.4 27.2L33.6 30.8'
        : 'M25.5 28.5L30 30M38.5 28.5L34 30';
    const mouth = shocked
      ? 'M29.4 37.8C31.2 36.2 32.8 36.2 34.6 37.8'
      : mood === 'smug'
        ? 'M28.2 36.6C31 38.6 34 38.2 36.2 35.8'
        : 'M29 36.8C31 38 33.5 37.8 35.2 36.4';
    const glint = fury ? '#ff6a2e' : '#ffb84d';

    return svgNode(
      'svg',
      { width: 64, height: 64, viewBox: '0 0 64 64', 'aria-hidden': 'true' },
      svgNode(
        'defs',
        {},
        svgNode(
          'radialGradient',
          { id: 'med-v', cx: '50%', cy: '35%', r: '65%' },
          svgNode('stop', { offset: '0%', 'stop-color': fury ? '#b43518' : '#7c281c' }, null) +
            svgNode('stop', { offset: '65%', 'stop-color': '#38161a' }, null) +
            svgNode('stop', { offset: '100%', 'stop-color': '#1b0c10' }, null)
        )
      ) +
        svgNode('circle', { cx: 32, cy: 32, r: 31, fill: 'url(#med-v)' }, null) +
        svgNode('circle', { cx: 32, cy: 24, r: 18, fill: fury ? '#ff8b3d' : '#f07b3f', opacity: fury ? 0.34 : 0.2 }, null) +
        svgNode('path', { d: 'M8 62C12 45 20 39 32 39C44 39 52 45 56 62Z', fill: '#70231c' }, null) +
        svgNode('path', { d: 'M15 36L20 15L32 7L44 15L49 36L43 44H21Z', fill: '#c23d23' }, null) +
        svgNode('path', { d: 'M20 35L24 19L32 13L40 19L44 35L40 42H24Z', fill: '#3f1717' }, null) +
        svgNode('path', { d: 'M23 26H41L38.5 39C36.5 41.5 27.5 41.5 25.5 39Z', fill: '#f5e6cf' }, null) +
        svgNode('path', { d: brow, stroke: '#2c1714', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, null) +
        svgNode(
          'g',
          { class: 'med-blink' },
          svgNode('circle', { cx: 28, cy: 32, r: shocked ? 2.6 : 2.2, fill: '#2c1714' }, null) +
            svgNode('circle', { cx: 36, cy: 32, r: shocked ? 2.6 : 2.2, fill: '#2c1714' }, null) +
            svgNode('circle', { cx: 28.6, cy: 31.3, r: 0.9, fill: glint }, null) +
            svgNode('circle', { cx: 36.6, cy: 31.3, r: 0.9, fill: glint }, null)
        ) +
        svgNode('path', { d: mouth, fill: 'none', stroke: '#6b2e24', 'stroke-width': 1.35, 'stroke-linecap': 'round' }, null) +
        svgNode('polygon', { points: '32,12 36,18 32,22 28,18', fill: '#f2b844' }, null) +
        svgNode('polygon', { points: '32,44 36,50 32,56 28,50', fill: '#f2b844', stroke: '#4f2213', 'stroke-width': 1.2 }, null)
    );
  }
  return svgNode(
    'svg',
    { width: 56, height: 56, viewBox: '0 0 64 64', 'aria-hidden': 'true' },
    svgNode(
      'defs',
      {},
      svgNode(
        'radialGradient',
        { id: 'med-p', cx: '50%', cy: '35%', r: '65%' },
        svgNode('stop', { offset: '0%', 'stop-color': '#256d6e' }, null) +
          svgNode('stop', { offset: '65%', 'stop-color': '#133d40' }, null) +
          svgNode('stop', { offset: '100%', 'stop-color': '#0b2426' }, null)
      )
    ) +
      svgNode('circle', { cx: 32, cy: 32, r: 31, fill: 'url(#med-p)' }, null) +
      svgNode('path', { d: 'M8 62C12 45 20 39 32 39C44 39 52 45 56 62Z', fill: '#1d5657' }, null) +
      svgNode('path', { d: 'M21 41Q32 48 43 41L41 48Q32 53 23 48Z', fill: '#c95628' }, null) +
      svgNode('path', { d: 'M19 28C19 14 45 14 45 28L43 34H21Z', fill: '#4f331c' }, null) +
      svgNode('ellipse', { cx: 32, cy: 29, rx: 10.5, ry: 11.5, fill: '#f7e9d3' }, null) +
      svgNode('path', { d: 'M21 26C23 16 41 16 43 26C38 21 26 21 21 26Z', fill: '#5e3c20' }, null) +
      svgNode('path', { d: 'M22 23Q32 19 42 23', fill: 'none', stroke: '#e8b44c', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, null) +
      svgNode('circle', { cx: 32, cy: 21, r: 2.1, fill: '#ffcf5c' }, null) +
      svgNode('circle', { cx: 28, cy: 29.5, r: 1.9, fill: '#1e1b18' }, null) +
      svgNode('circle', { cx: 36, cy: 29.5, r: 1.9, fill: '#1e1b18' }, null) +
      svgNode('path', { d: 'M28.5 34.8C30.8 36.4 33.2 36.4 35.5 34.8', fill: 'none', stroke: '#5c3d28', 'stroke-width': 1.4, 'stroke-linecap': 'round' }, null)
  );
}

function sceneBackdrop(suitKey, gid) {
  const s = SUIT_THEME[suitKey] || SUIT_THEME.flame;
  const grad = svgNode(
    'defs',
    {},
    svgNode(
      'linearGradient',
      { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 },
      svgNode('stop', { offset: '0%', 'stop-color': s.grad[0] }, null) +
        svgNode('stop', { offset: '62%', 'stop-color': s.grad[1] }, null) +
        svgNode('stop', { offset: '100%', 'stop-color': s.grad[2] }, null)
    )
  );

  const horizon = {
    flame:
      svgNode('circle', { cx: 92, cy: 22, r: 23, fill: s.glow, opacity: 0.24 }, null) +
      svgNode('path', { d: 'M0 64L25 45L49 58L78 37L105 54L120 46V82H0Z', fill: '#4e1b13', opacity: 0.72 }, null) +
      svgNode('path', { d: 'M0 70Q34 62 64 70T120 66V82H0Z', fill: '#2d0f0c' }, null),
    leaf:
      svgNode('circle', { cx: 28, cy: 20, r: 22, fill: s.glow, opacity: 0.22 }, null) +
      svgNode('path', { d: 'M0 54Q28 34 58 48T120 42V82H0Z', fill: '#1c4c30', opacity: 0.78 }, null) +
      svgNode('path', { d: 'M-4 66Q30 56 64 66T124 62V82H-4Z', fill: '#11311e' }, null),
    wave:
      svgNode('circle', { cx: 94, cy: 18, r: 14, fill: '#dff6ff', opacity: 0.28 }, null) +
      svgNode('path', { d: 'M0 58Q20 48 40 58T80 58T120 56V82H0Z', fill: '#18496a', opacity: 0.85 }, null) +
      svgNode('path', { d: 'M0 68Q24 60 48 68T96 68T120 66V82H0Z', fill: '#0e3049' }, null),
    wild:
      svgNode('circle', { cx: 60, cy: 36, r: 30, fill: '#ffe699', opacity: 0.26 }, null) +
      svgNode('path', { d: 'M0 68Q35 58 60 66T120 64V82H0Z', fill: '#391b0c' }, null),
    stone:
      svgNode('polygon', { points: '0,66 19,40 39,56 62,34 86,52 108,38 120,56 120,82 0,82', fill: '#4e351d', opacity: 0.8 }, null) +
      svgNode('path', { d: 'M0 70L34 65L74 71L120 66V82H0Z', fill: '#2d1e10' }, null),
  };

  return grad + svgNode('rect', { width: 120, height: 82, fill: `url(#${gid})` }, null) + (horizon[suitKey] || horizon.stone);
}

const ART_LAYERS = {
  moth: () =>
    svgNode('circle', { cx: 60, cy: 40, r: 24, fill: '#ffb84d', opacity: 0.22 }, null) +
    svgNode('path', { d: 'M60 40C44 16 18 16 18 34C18 46 36 50 56 46Z', fill: '#e85826', stroke: '#ffd87a', 'stroke-width': 1.4 }, null) +
    svgNode('path', { d: 'M60 40C76 16 102 16 102 34C102 46 84 50 64 46Z', fill: '#e85826', stroke: '#ffd87a', 'stroke-width': 1.4 }, null) +
    svgNode('path', { d: 'M56 44C40 48 30 62 42 66C50 68 56 58 60 48Z', fill: '#f59a38' }, null) +
    svgNode('path', { d: 'M64 44C80 48 90 62 78 66C70 68 64 58 60 48Z', fill: '#f59a38' }, null) +
    svgNode('circle', { cx: 36, cy: 33, r: 5, fill: '#ffe694' }, null) +
    svgNode('circle', { cx: 84, cy: 33, r: 5, fill: '#ffe694' }, null) +
    svgNode('ellipse', { cx: 60, cy: 43, rx: 5.5, ry: 15, fill: '#451912' }, null) +
    svgNode('path', { d: 'M57 28C52 18 46 16 44 18M63 28C68 18 74 16 76 18', fill: 'none', stroke: '#ffd27a', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, null),
  fox: () =>
    svgNode('ellipse', { cx: 60, cy: 69, rx: 30, ry: 6, fill: '#240b08', opacity: 0.55 }, null) +
    svgNode('path', { d: 'M74 62C96 58 106 38 98 24C92 34 84 36 78 44C86 30 84 18 76 16C78 28 70 38 64 52Z', fill: '#f58b36' }, null) +
    svgNode('path', { d: 'M78 58C92 52 98 38 94 28C88 38 82 44 74 52Z', fill: '#ffe18c' }, null) +
    svgNode('path', { d: 'M36 66L42 46L66 44L78 66H68L63 54L50 56L46 66Z', fill: '#d94e26' }, null) +
    svgNode('polygon', { points: '32,36 37,16 48,30 58,18 62,38 46,48', fill: '#e65729' }, null) +
    svgNode('polygon', { points: '46,48 38,39 54,40', fill: '#fff4e0' }, null) +
    svgNode('circle', { cx: 41, cy: 36, r: 2.2, fill: '#1e1410' }, null) +
    svgNode('circle', { cx: 51, cy: 36, r: 2.2, fill: '#1e1410' }, null) +
    svgNode('circle', { cx: 46, cy: 44, r: 2, fill: '#1e1410' }, null),
  spark: () =>
    svgNode('circle', { cx: 60, cy: 40, r: 26, fill: '#ff9e42', opacity: 0.24 }, null) +
    svgNode('path', { d: 'M60 8L67 28L90 22L74 39L94 52L70 50L60 74L50 50L26 52L46 39L30 22L53 28Z', fill: '#e85325' }, null) +
    svgNode('path', { d: 'M60 18L65 33L80 33L68 42L73 56L60 47L47 56L52 42L40 33L55 33Z', fill: '#ffb84d' }, null) +
    svgNode('circle', { cx: 60, cy: 40, r: 7.5, fill: '#fff8de' }, null),
  hound: () =>
    svgNode('ellipse', { cx: 62, cy: 70, rx: 34, ry: 6, fill: '#210906', opacity: 0.55 }, null) +
    svgNode('path', { d: 'M36 42C28 28 38 18 48 24C52 14 66 16 68 28C78 24 84 36 74 44Z', fill: '#ff9f3b' }, null) +
    svgNode('path', { d: 'M26 68L36 44L46 28L56 36L78 34L94 42L88 49L76 48L82 68H72L66 53L48 54L40 68Z', fill: '#bd381c' }, null) +
    svgNode('circle', { cx: 74, cy: 39, r: 2.3, fill: '#fff4c4' }, null),
  lance: () =>
    svgNode('path', { d: 'M22 66C44 58 60 44 76 28C58 34 42 46 22 66Z', fill: '#ff8f33', opacity: 0.85 }, null) +
    svgNode('path', { d: 'M18 68L86 24', stroke: '#2d1914', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, null) +
    svgNode('polygon', { points: '104,12 76,22 86,34', fill: '#f05323' }, null) +
    svgNode('polygon', { points: '104,12 81,24 85,29', fill: '#fff2cc' }, null) +
    svgNode('circle', { cx: 24, cy: 64, r: 4.5, fill: '#c94326', stroke: '#ffd27a', 'stroke-width': 1.4 }, null),
  drake: () =>
    svgNode('path', { d: 'M60 42C44 16 20 12 10 28C22 30 28 38 30 48C40 42 50 44 60 48Z', fill: '#b83218' }, null) +
    svgNode('path', { d: 'M60 42C76 16 100 12 110 28C98 30 92 38 90 48C80 42 70 44 60 48Z', fill: '#b83218' }, null) +
    svgNode('path', { d: 'M60 16L68 36L60 68L52 36Z', fill: '#e65322' }, null) +
    svgNode('path', { d: 'M60 22L64 38L60 58L56 38Z', fill: '#ffc454' }, null) +
    svgNode('circle', { cx: 56.5, cy: 28, r: 2, fill: '#fff9db' }, null) +
    svgNode('circle', { cx: 63.5, cy: 28, r: 2, fill: '#fff9db' }, null),
  bramble: () =>
    svgNode('path', { d: 'M16 64C34 40 52 54 70 30C82 14 96 22 106 16', fill: 'none', stroke: '#3c8f58', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, null) +
    svgNode('path', { d: 'M16 64C34 40 52 54 70 30C82 14 96 22 106 16', fill: 'none', stroke: '#a8e890', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, null) +
    svgNode('polygon', { points: '36,42 30,28 44,37', fill: '#f0c85b' }, null) +
    svgNode('polygon', { points: '64,34 74,18 76,34', fill: '#f0c85b' }, null) +
    svgNode('polygon', { points: '56,48 68,58 52,58', fill: '#d45c2a' }, null) +
    svgNode('circle', { cx: 72, cy: 30, r: 4.5, fill: '#e8622c' }, null),
  beetle: () =>
    svgNode('path', { d: 'M40 40L24 32M40 50L22 52M42 60L28 66M80 40L96 32M80 50L98 52M78 60L92 66', stroke: '#183823', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, null) +
    svgNode('path', { d: 'M52 22L44 10L56 18M68 22L76 10L64 18', stroke: '#d4a648', 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none' }, null) +
    svgNode('ellipse', { cx: 60, cy: 46, rx: 22, ry: 23, fill: '#21663c', stroke: '#10361f', 'stroke-width': 2 }, null) +
    svgNode('path', { d: 'M60 24V68M41 34C50 40 70 40 79 34', fill: 'none', stroke: '#c8f0be', 'stroke-width': 2 }, null) +
    svgNode('circle', { cx: 50, cy: 49, r: 4, fill: '#f0d46c' }, null) +
    svgNode('circle', { cx: 70, cy: 49, r: 4, fill: '#f0d46c' }, null),
  fawn: () =>
    svgNode('path', { d: 'M42 68L46 46L74 44L82 68H75L70 54L54 55L49 68Z', fill: '#59995a' }, null) +
    svgNode('path', { d: 'M48 48L54 28L66 28L62 46Z', fill: '#6ab067' }, null) +
    svgNode('ellipse', { cx: 59, cy: 27, rx: 9, ry: 7, fill: '#7ec478' }, null) +
    svgNode('path', { d: 'M56 20L53 11M62 20L65 11', stroke: '#ffe58c', 'stroke-width': 2, 'stroke-linecap': 'round' }, null) +
    svgNode('circle', { cx: 53, cy: 10, r: 2.5, fill: '#ffe58c' }, null) +
    svgNode('circle', { cx: 65, cy: 10, r: 2.5, fill: '#ffe58c' }, null) +
    svgNode('circle', { cx: 56, cy: 27, r: 1.8, fill: '#172e1c' }, null),
  warden: () =>
    svgNode('path', { d: 'M60 11L86 23V43C86 58 74 66 60 72C46 66 34 58 34 43V23Z', fill: '#1e5e39', stroke: '#d8b86a', 'stroke-width': 2.5 }, null) +
    svgNode('path', { d: 'M60 17L80 26V42C80 54 70 60 60 65C50 60 40 54 40 42V26Z', fill: '#2d7d4d' }, null) +
    svgNode('path', { d: 'M60 22V61M47 36L60 28L73 36M46 48L60 40L74 48', fill: 'none', stroke: '#e8f7d4', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, null) +
    svgNode('circle', { cx: 60, cy: 22, r: 3.4, fill: '#f0c85b' }, null),
  bloom: () =>
    svgNode('path', { d: 'M24 62C36 48 48 48 60 40C72 32 84 32 96 18', fill: 'none', stroke: '#2d7d4d', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, null) +
    svgNode('ellipse', { cx: 60, cy: 20, rx: 8, ry: 14, fill: '#46a368', stroke: '#d7f7c6', 'stroke-width': 1.2 }, null) +
    svgNode('ellipse', { cx: 60, cy: 60, rx: 8, ry: 14, fill: '#46a368', stroke: '#d7f7c6', 'stroke-width': 1.2 }, null) +
    svgNode('ellipse', { cx: 40, cy: 40, rx: 14, ry: 8, fill: '#3a915a', stroke: '#d7f7c6', 'stroke-width': 1.2 }, null) +
    svgNode('ellipse', { cx: 80, cy: 40, rx: 14, ry: 8, fill: '#3a915a', stroke: '#d7f7c6', 'stroke-width': 1.2 }, null) +
    svgNode('circle', { cx: 60, cy: 40, r: 10.5, fill: '#f0bf4c', stroke: '#fff5cc', 'stroke-width': 1.5 }, null),
  stag: () =>
    svgNode('path', { d: 'M50 32L36 16M42 23L30 22M46 27L42 12M70 32L84 16M78 23L90 22M74 27L78 12', stroke: '#f2cf6d', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, null) +
    svgNode('path', { d: 'M38 72L44 46L60 36L76 46L82 72Z', fill: '#1f5e39' }, null) +
    svgNode('path', { d: 'M48 44L60 30L72 44L60 58Z', fill: '#2e7d4f' }, null) +
    svgNode('circle', { cx: 55, cy: 42, r: 2.1, fill: '#fff7d1' }, null) +
    svgNode('circle', { cx: 65, cy: 42, r: 2.1, fill: '#fff7d1' }, null) +
    svgNode('polygon', { points: '60,24 64,31 60,35 56,31', fill: '#ffe68c' }, null),
  hermit: () =>
    svgNode('path', { d: 'M34 62C30 38 44 20 66 20C84 20 94 34 90 52C88 60 80 64 70 64Z', fill: '#2b6e94', stroke: '#b3e2f7', 'stroke-width': 1.8 }, null) +
    svgNode('path', { d: 'M52 54C48 40 56 30 68 30C77 30 82 38 79 47C77 52 71 54 66 52', fill: 'none', stroke: '#9ad9f5', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, null) +
    svgNode('path', { d: 'M36 62C24 60 18 52 24 44C28 48 32 50 38 52Z', fill: '#e07b42' }, null) +
    svgNode('circle', { cx: 44, cy: 54, r: 2.4, fill: '#fff6c7' }, null) +
    svgNode('circle', { cx: 52, cy: 54, r: 2.4, fill: '#fff6c7' }, null),
  heron: () =>
    svgNode('path', { d: 'M54 44C34 20 14 20 10 34C24 38 36 46 52 50Z', fill: '#daf5ff' }, null) +
    svgNode('path', { d: 'M58 42C74 16 96 14 106 28C92 34 78 42 62 48Z', fill: '#a8e2fa' }, null) +
    svgNode('path', { d: 'M54 56C48 44 58 34 62 24C64 18 72 18 74 23', fill: 'none', stroke: '#eefaff', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, null) +
    svgNode('polygon', { points: '73,21 94,24 73,27', fill: '#f2bc49' }, null) +
    svgNode('circle', { cx: 71, cy: 22, r: 1.6, fill: '#10293d' }, null),
  skimmer: () =>
    svgNode('path', { d: 'M12 60Q32 48 52 58T92 56T112 52', fill: 'none', stroke: '#a6e3ff', 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: 0.7 }, null) +
    svgNode('path', { d: 'M24 42L60 28L96 42L62 50Z', fill: '#46a3d4', stroke: '#d9f5ff', 'stroke-width': 1.4 }, null) +
    svgNode('path', { d: 'M48 34L66 13L64 36Z', fill: '#f2bf4c' }, null) +
    svgNode('circle', { cx: 78, cy: 40, r: 2.4, fill: '#fff9e0' }, null),
  mend: () =>
    svgNode('ellipse', { cx: 60, cy: 65, rx: 32, ry: 6, fill: 'none', stroke: '#9be4ff', 'stroke-width': 1.6, opacity: 0.72 }, null) +
    svgNode('path', { d: 'M60 12C60 12 82 33 82 47A22 22 0 0 1 38 47C38 33 60 12 60 12Z', fill: '#3a92c4', stroke: '#d4f4ff', 'stroke-width': 2 }, null) +
    svgNode('path', { d: 'M60 28V56M46 42H74', stroke: '#fff9eb', 'stroke-width': 5.2, 'stroke-linecap': 'round' }, null),
  weaver: () =>
    svgNode('circle', { cx: 60, cy: 41, r: 24, fill: 'none', stroke: '#85d7fa', 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, null) +
    svgNode('path', { d: 'M22 46C34 26 48 56 60 38C72 20 86 52 98 34', fill: 'none', stroke: '#4cc2b8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, null) +
    svgNode('circle', { cx: 60, cy: 24, r: 6.5, fill: '#f7cf63', stroke: '#fff8db', 'stroke-width': 1.5 }, null) +
    svgNode('circle', { cx: 60, cy: 58, r: 5.5, fill: '#2c7ca8', stroke: '#bfeaff', 'stroke-width': 1.4 }, null),
  undertow: () =>
    svgNode('path', { d: 'M10 34C28 14 48 16 64 34C80 52 96 50 110 30', fill: 'none', stroke: '#66c3ed', 'stroke-width': 6.5, 'stroke-linecap': 'round' }, null) +
    svgNode('path', { d: 'M10 50C28 30 48 32 64 50C80 68 96 66 110 46', fill: 'none', stroke: '#307ca8', 'stroke-width': 6, 'stroke-linecap': 'round' }, null) +
    svgNode('circle', { cx: 78, cy: 24, r: 4.5, fill: '#f5c95d' }, null),
  imp: () =>
    svgNode('polygon', { points: '44,68 48,42 72,42 76,68', fill: '#7d562d', stroke: '#29190b', 'stroke-width': 1.8 }, null) +
    svgNode('polygon', { points: '42,32 50,14 60,26 70,14 78,32 68,44 52,44', fill: '#a67740', stroke: '#29190b', 'stroke-width': 1.8 }, null) +
    svgNode('circle', { cx: 53, cy: 33, r: 2.6, fill: '#ffdf6e' }, null) +
    svgNode('circle', { cx: 67, cy: 33, r: 2.6, fill: '#ffdf6e' }, null) +
    svgNode('path', { d: 'M60 46L63 54L71 53L64 58L66 66L60 60L54 66L56 58L49 53L57 54Z', fill: '#ffd966' }, null),
  golem: () =>
    svgNode('polygon', { points: '34,68 40,42 80,42 86,68', fill: '#7d582e', stroke: '#2e1e0f', 'stroke-width': 1.8 }, null) +
    svgNode('polygon', { points: '40,42 46,18 74,18 80,42', fill: '#9c703c', stroke: '#2e1e0f', 'stroke-width': 1.8 }, null) +
    svgNode('rect', { x: 49, y: 28, width: 7, height: 5, rx: 1.5, fill: '#ffcf5c' }, null) +
    svgNode('rect', { x: 64, y: 28, width: 7, height: 5, rx: 1.5, fill: '#ffcf5c' }, null) +
    svgNode('polygon', { points: '60,46 67,55 60,64 53,55', fill: '#f2b249' }, null),
  slam: () =>
    svgNode('ellipse', { cx: 60, cy: 64, rx: 44, ry: 10, fill: 'none', stroke: '#f2c46d', 'stroke-width': 2.2, opacity: 0.8 }, null) +
    svgNode('polygon', { points: '42,12 78,12 88,36 74,58 46,58 32,36', fill: '#966936', stroke: '#2e1d0d', 'stroke-width': 2 }, null) +
    svgNode('path', { d: 'M46 38L58 44L72 34', fill: 'none', stroke: '#ffd87a', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, null),
  sentinel: () =>
    svgNode('polygon', { points: '60,10 86,26 80,68 40,68 34,26', fill: '#825a2c', stroke: '#2b1b0c', 'stroke-width': 2 }, null) +
    svgNode('rect', { x: 46, y: 29, width: 28, height: 6, rx: 3, fill: '#2b1b0c' }, null) +
    svgNode('rect', { x: 50, y: 30.5, width: 20, height: 3, rx: 1.5, fill: '#ffd25e' }, null) +
    svgNode('polygon', { points: '60,44 70,52 60,60 50,52', fill: 'none', stroke: '#f2c466', 'stroke-width': 2.2 }, null),
  titan: () =>
    svgNode('path', { d: 'M22 68L28 28L46 16H74L92 28L98 68Z', fill: '#784f23', stroke: '#2b1a0a', 'stroke-width': 2 }, null) +
    svgNode('polygon', { points: '60,26 74,44 60,62 46,44', fill: '#e65825', stroke: '#ffd478', 'stroke-width': 2 }, null) +
    svgNode('polygon', { points: '60,33 67,44 60,55 53,44', fill: '#ffe180' }, null) +
    svgNode('rect', { x: 48, y: 18, width: 8, height: 4, rx: 1, fill: '#ffd25e' }, null) +
    svgNode('rect', { x: 64, y: 18, width: 8, height: 4, rx: 1, fill: '#ffd25e' }, null),
  ram: () =>
    svgNode('polygon', { points: '34,56 44,22 76,22 86,56 68,66 52,66', fill: '#8f6230', stroke: '#2b1b0c', 'stroke-width': 2 }, null) +
    svgNode('path', { d: 'M44 25C22 18 16 38 28 48C35 52 40 46 37 40', fill: 'none', stroke: '#f0be54', 'stroke-width': 6, 'stroke-linecap': 'round' }, null) +
    svgNode('path', { d: 'M76 25C98 18 104 38 92 48C85 52 80 46 83 40', fill: 'none', stroke: '#f0be54', 'stroke-width': 6, 'stroke-linecap': 'round' }, null) +
    svgNode('circle', { cx: 52, cy: 42, r: 2.8, fill: '#fff5cc' }, null) +
    svgNode('circle', { cx: 68, cy: 42, r: 2.8, fill: '#fff5cc' }, null),
  lantern: () =>
    svgNode('circle', { cx: 24, cy: 28, r: 4.5, fill: '#e85826' }, null) +
    svgNode('circle', { cx: 96, cy: 28, r: 4.5, fill: '#46a368' }, null) +
    svgNode('circle', { cx: 26, cy: 58, r: 4.5, fill: '#4394c4' }, null) +
    svgNode('circle', { cx: 94, cy: 58, r: 4.5, fill: '#c99242' }, null) +
    svgNode('path', { d: 'M50 18C50 10 70 10 70 18', fill: 'none', stroke: '#f2c464', 'stroke-width': 2.6 }, null) +
    svgNode('rect', { x: 44, y: 18, width: 32, height: 6, rx: 2.5, fill: '#b87826', stroke: '#3b1d0c', 'stroke-width': 1.5 }, null) +
    svgNode('path', { d: 'M46 24H74L70 60H50Z', fill: '#f7b334', stroke: '#47210d', 'stroke-width': 1.8 }, null) +
    svgNode('path', { d: 'M60 30C66 37 66 46 60 54C54 46 54 37 60 30Z', fill: '#fffbe6' }, null) +
    svgNode('rect', { x: 44, y: 60, width: 32, height: 7, rx: 2.5, fill: '#b87826', stroke: '#3b1d0c', 'stroke-width': 1.5 }, null),
  owl: () =>
    svgNode('path', { d: 'M44 40C26 24 14 28 16 44C24 46 34 50 46 54Z', fill: '#c76220', stroke: '#ffd87a', 'stroke-width': 1.3 }, null) +
    svgNode('path', { d: 'M76 40C94 24 106 28 104 44C96 46 86 50 74 54Z', fill: '#c76220', stroke: '#ffd87a', 'stroke-width': 1.3 }, null) +
    svgNode('ellipse', { cx: 60, cy: 46, rx: 18, ry: 22, fill: '#8f3b16', stroke: '#3b1809', 'stroke-width': 1.8 }, null) +
    svgNode('ellipse', { cx: 60, cy: 52, rx: 11, ry: 13, fill: '#f7e3bd' }, null) +
    svgNode('polygon', { points: '44,24 38,12 52,20', fill: '#e89a31' }, null) +
    svgNode('polygon', { points: '76,24 82,12 68,20', fill: '#e89a31' }, null) +
    svgNode('circle', { cx: 52, cy: 34, r: 6, fill: '#fff6d6', stroke: '#3b1809', 'stroke-width': 1.5 }, null) +
    svgNode('circle', { cx: 68, cy: 34, r: 6, fill: '#fff6d6', stroke: '#3b1809', 'stroke-width': 1.5 }, null) +
    svgNode('circle', { cx: 52, cy: 34, r: 2.7, fill: '#1e130c' }, null) +
    svgNode('circle', { cx: 68, cy: 34, r: 2.7, fill: '#1e130c' }, null) +
    svgNode('polygon', { points: '60,37 64,43 60,46 56,43', fill: '#f5b83d' }, null),
};

export function cardPictureSvg(card) {
  const gradKey = `bg-${card.art}-${card.uid || 'show'}`;
  const draw = ART_LAYERS[card.art] || ART_LAYERS.spark;
  const innerRim = svgNode('rect', { x: 1, y: 1, width: 118, height: 80, rx: 5, fill: 'none', stroke: 'rgba(255,244,218,0.28)', 'stroke-width': 1.2 }, null);
  return svgNode(
    'svg',
    { class: 'art-svg', viewBox: '0 0 120 82', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
    sceneBackdrop(card.suit, gradKey) + draw() + innerRim
  );
}
