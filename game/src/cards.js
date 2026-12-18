/**
 * Ember Duel v3 — Card catalog (26 cards across 4 elemental suits + Hearth Wild),
 * bespoke multi-layered SVG card scenes, Vesper hero character art, and crisp UI icons.
 */

export const SUITS = {
  flame: {
    id: 'flame',
    label: 'Flame',
    ink: '#c63d20',
    deep: '#741e0f',
    bright: '#f0713b',
    tint: '#fbe5db',
    frameBg: '#fff6f0',
    border: '#d66242',
    skyTop: '#3c1512',
    skyBot: '#a9371e',
    glow: '#ffb65c',
  },
  leaf: {
    id: 'leaf',
    label: 'Leaf',
    ink: '#21683e',
    deep: '#123a22',
    bright: '#43a065',
    tint: '#e1f2e6',
    frameBg: '#f3fbf5',
    border: '#4e9969',
    skyTop: '#143326',
    skyBot: '#35744e',
    glow: '#b8e887',
  },
  wave: {
    id: 'wave',
    label: 'Wave',
    ink: '#1c587e',
    deep: '#0f3047',
    bright: '#3f93c4',
    tint: '#deedf7',
    frameBg: '#f2f9fd',
    border: '#4989b2',
    skyTop: '#0e263b',
    skyBot: '#27668d',
    glow: '#94ddf7',
  },
  stone: {
    id: 'stone',
    label: 'Stone',
    ink: '#855720',
    deep: '#4b3010',
    bright: '#c68f3d',
    tint: '#f3e8d6',
    frameBg: '#fbf6ec',
    border: '#b08446',
    skyTop: '#2c2016',
    skyBot: '#7a552e',
    glow: '#f4cc7f',
  },
  wild: {
    id: 'wild',
    label: 'Hearth',
    ink: '#9c4e0e',
    deep: '#542707',
    bright: '#e8a231',
    tint: '#fdf0cf',
    frameBg: '#fffaf0',
    border: '#d99b30',
    skyTop: '#311a10',
    skyBot: '#8f4f1c',
    glow: '#ffe285',
  },
};

export const RARITIES = {
  common: { id: 'common', label: 'Common', color: '#8a8377', rim: '#58524a' },
  uncommon: { id: 'uncommon', label: 'Uncommon', color: '#2b9972', rim: '#16553f' },
  rare: { id: 'rare', label: 'Rare', color: '#e3a02a', rim: '#8b590d' },
};

/**
 * 26 distinct cards: 6 per elemental suit (Flame, Leaf, Wave, Stone) + 2 Hearth Wild chain bridges.
 * Every card carries crisp mechanics text and a wry tabletop flavor line.
 */
export const CARD_CATALOG = [
  // --- FLAME (6) ---
  {
    id: 'pyre-moth',
    name: 'Pyre Moth',
    suit: 'flame',
    rarity: 'common',
    type: 'creature',
    cost: 1,
    atk: 1,
    hp: 2,
    traits: ['swift'],
    onPlay: { kind: 'ping-rival', amount: 1 },
    text: 'Swift. On play: Deal 1 damage to rival.',
    flavor: 'Straight for the nearest eyebrow.',
    art: 'moth',
  },
  {
    id: 'cinder-fox',
    name: 'Cinder Fox',
    suit: 'flame',
    rarity: 'common',
    type: 'creature',
    cost: 1,
    atk: 2,
    hp: 2,
    traits: ['swift'],
    text: 'Swift. Attacks the turn it lands.',
    flavor: 'Leaves warm pawprints on felt.',
    art: 'fox',
  },
  {
    id: 'hearth-spark',
    name: 'Hearth Spark',
    suit: 'flame',
    rarity: 'common',
    type: 'spell',
    cost: 1,
    effect: { kind: 'damage-any', amount: 2 },
    text: 'Deal 2 damage to any enemy.',
    flavor: 'Pocket-sized and surprisingly rude.',
    art: 'spark',
  },
  {
    id: 'amber-hound',
    name: 'Amber Hound',
    suit: 'flame',
    rarity: 'common',
    type: 'creature',
    cost: 2,
    atk: 3,
    hp: 2,
    traits: [],
    text: 'Fierce frontline striker.',
    flavor: 'Fetches coals, rarely drops gently.',
    art: 'hound',
  },
  {
    id: 'coal-lance',
    name: 'Coal Lance',
    suit: 'flame',
    rarity: 'uncommon',
    type: 'spell',
    cost: 2,
    effect: { kind: 'damage-any', amount: 3 },
    text: 'Deal 3 damage to any enemy.',
    flavor: 'Forged in one breath, thrown next.',
    art: 'lance',
  },
  {
    id: 'ember-drake',
    name: 'Ember Drake',
    suit: 'flame',
    rarity: 'rare',
    type: 'creature',
    cost: 3,
    atk: 4,
    hp: 3,
    traits: ['swift'],
    text: 'Swift. Dives straight from the kiln.',
    flavor: 'Nests in the chimney; bills rent.',
    art: 'drake',
  },

  // --- LEAF (6) ---
  {
    id: 'bramble-snap',
    name: 'Bramble Snap',
    suit: 'leaf',
    rarity: 'common',
    type: 'spell',
    cost: 1,
    effect: { kind: 'buff-and-ping', atk: 1, hp: 1, ping: 1 },
    text: 'Give an ally +1/+1 and deal 1 to rival.',
    flavor: 'Polite thorns are still thorns.',
    art: 'bramble',
  },
  {
    id: 'moss-beetle',
    name: 'Moss Beetle',
    suit: 'leaf',
    rarity: 'common',
    type: 'creature',
    cost: 1,
    atk: 1,
    hp: 3,
    traits: ['ward'],
    text: 'Ward. Blocks attacks to your life.',
    flavor: 'Walks like stone, naps like moss.',
    art: 'beetle',
  },
  {
    id: 'spore-fawn',
    name: 'Spore Fawn',
    suit: 'leaf',
    rarity: 'common',
    type: 'creature',
    cost: 1,
    atk: 2,
    hp: 2,
    traits: [],
    onPlay: { kind: 'heal-self', amount: 2 },
    text: 'On play: Restore 2 life.',
    flavor: 'Smells of rain and fresh thyme.',
    art: 'fawn',
  },
  {
    id: 'thorn-warden',
    name: 'Thorn Warden',
    suit: 'leaf',
    rarity: 'uncommon',
    type: 'creature',
    cost: 2,
    atk: 2,
    hp: 4,
    traits: ['ward'],
    text: 'Ward. Anchors the center line.',
    flavor: 'Never once stepped aside.',
    art: 'warden',
  },
  {
    id: 'briar-bloom',
    name: 'Briar Bloom',
    suit: 'leaf',
    rarity: 'uncommon',
    type: 'spell',
    cost: 2,
    effect: { kind: 'buff-ally', atk: 2, hp: 2 },
    text: 'Give an ally +2/+2.',
    flavor: 'Spring arrives in half a heartbeat.',
    art: 'bloom',
  },
  {
    id: 'grove-stag',
    name: 'Grove Stag',
    suit: 'leaf',
    rarity: 'rare',
    type: 'creature',
    cost: 3,
    atk: 4,
    hp: 4,
    traits: [],
    text: 'Crowned heavy hitter of the glade.',
    flavor: 'Carries a canopy in its antlers.',
    art: 'stag',
  },

  // --- WAVE (6) ---
  {
    id: 'reef-hermit',
    name: 'Reef Hermit',
    suit: 'wave',
    rarity: 'common',
    type: 'creature',
    cost: 1,
    atk: 1,
    hp: 3,
    traits: ['ward'],
    text: 'Ward. Tucked inside tidestone.',
    flavor: 'Homeowner, landlord, and fortress.',
    art: 'hermit',
  },
  {
    id: 'mist-heron',
    name: 'Mist Heron',
    suit: 'wave',
    rarity: 'uncommon',
    type: 'creature',
    cost: 2,
    atk: 2,
    hp: 2,
    traits: ['swift'],
    onPlay: { kind: 'draw', amount: 1 },
    text: 'Swift. On play: Draw 1 card.',
    flavor: 'Strikes before the ripple finishes.',
    art: 'heron',
  },
  {
    id: 'tide-skimmer',
    name: 'Tide Skimmer',
    suit: 'wave',
    rarity: 'common',
    type: 'creature',
    cost: 2,
    atk: 2,
    hp: 3,
    traits: [],
    onPlay: { kind: 'draw', amount: 1 },
    text: 'On play: Draw 1 card.',
    flavor: 'Reads surf better than any map.',
    art: 'skimmer',
  },
  {
    id: 'river-mend',
    name: 'River Mend',
    suit: 'wave',
    rarity: 'common',
    type: 'spell',
    cost: 2,
    effect: { kind: 'heal-self', amount: 4, draw: 1 },
    text: 'Restore 4 life and draw 1 card.',
    flavor: 'Cool water fixes bad choices.',
    art: 'mend',
  },
  {
    id: 'kelp-weaver',
    name: 'Kelp Weaver',
    suit: 'wave',
    rarity: 'uncommon',
    type: 'creature',
    cost: 3,
    atk: 3,
    hp: 4,
    traits: [],
    onPlay: { kind: 'heal-self', amount: 2 },
    text: 'On play: Restore 2 life.',
    flavor: 'Braids drift-silk while you argue.',
    art: 'weaver',
  },
  {
    id: 'undertow',
    name: 'Undertow',
    suit: 'wave',
    rarity: 'rare',
    type: 'spell',
    cost: 3,
    effect: { kind: 'damage-all-creatures', amount: 2 },
    text: 'Deal 2 damage to all enemy units.',
    flavor: 'What tide takes, it rarely returns.',
    art: 'undertow',
  },

  // --- STONE (6) ---
  {
    id: 'flint-imp',
    name: 'Flint Imp',
    suit: 'stone',
    rarity: 'common',
    type: 'creature',
    cost: 1,
    atk: 2,
    hp: 1,
    traits: [],
    onPlay: { kind: 'armor-ally', amount: 2 },
    text: 'On play: Bolster an ally +0/+2.',
    flavor: 'Strikes sparks just to hear them pop.',
    art: 'imp',
  },
  {
    id: 'pebble-golem',
    name: 'Pebble Golem',
    suit: 'stone',
    rarity: 'common',
    type: 'creature',
    cost: 2,
    atk: 2,
    hp: 4,
    traits: [],
    text: 'Sturdy quarry brawler.',
    flavor: 'Built from stubborn creek stones.',
    art: 'golem',
  },
  {
    id: 'quarry-slam',
    name: 'Quarry Slam',
    suit: 'stone',
    rarity: 'uncommon',
    type: 'spell',
    cost: 2,
    effect: { kind: 'damage-any', amount: 2, armorAlly: 2 },
    text: 'Deal 2 to any enemy; ally +0/+2.',
    flavor: 'Subtlety stayed at the quarry.',
    art: 'slam',
  },
  {
    id: 'crag-sentinel',
    name: 'Crag Sentinel',
    suit: 'stone',
    rarity: 'uncommon',
    type: 'creature',
    cost: 3,
    atk: 3,
    hp: 5,
    traits: ['ward'],
    text: 'Ward. Unyielding basalt guard.',
    flavor: 'Outlasted three tavern roofs.',
    art: 'sentinel',
  },
  {
    id: 'kiln-titan',
    name: 'Kiln Titan',
    suit: 'stone',
    rarity: 'rare',
    type: 'creature',
    cost: 4,
    atk: 5,
    hp: 5,
    traits: ['ward'],
    text: 'Ward. Forged in river clay.',
    flavor: 'Still warm from the kiln.',
    art: 'titan',
  },
  {
    id: 'monolith-ram',
    name: 'Monolith Ram',
    suit: 'stone',
    rarity: 'rare',
    type: 'creature',
    cost: 5,
    atk: 6,
    hp: 5,
    traits: ['swift'],
    text: 'Swift. Smashes stalled boards.',
    flavor: 'Never knocks when a wall will do.',
    art: 'ram',
  },

  // --- HEARTH / WILD (2) ---
  {
    id: 'hearth-lantern',
    name: 'Hearth Lantern',
    suit: 'wild',
    rarity: 'uncommon',
    type: 'spell',
    cost: 1,
    effect: { kind: 'draw-and-spark', draw: 1 },
    text: 'Wild suit. Draw 1 card; matches any suit.',
    flavor: 'Turns any spark into a bonfire.',
    art: 'lantern',
  },
  {
    id: 'cinder-owl',
    name: 'Cinder Owl',
    suit: 'wild',
    rarity: 'rare',
    type: 'creature',
    cost: 2,
    atk: 2,
    hp: 2,
    traits: ['swift'],
    text: 'Swift. Wild suit: matches any ally.',
    flavor: 'Watches every suit from above.',
    art: 'owl',
  },
];

export const CARD_BY_ID = Object.fromEntries(CARD_CATALOG.map((c) => [c.id, c]));

/**
 * Crisp 16x16 inline SVG suit glyph.
 */
export function suitGlyphSvg(suitId, size = 14) {
  const s = SUITS[suitId] || SUITS.flame;
  const shapes = {
    flame:
      '<path d="M8 1.4C8 1.4 13 5.2 13 9.5A5 5 0 0 1 3 9.5C3 7.1 4.4 5 5.9 3.6C5.9 5.3 6.8 6.1 7.5 6.1C7.2 4.3 7.4 2.6 8 1.4Z" fill="currentColor"/><path d="M8 7.5C9.4 8.8 10 10.1 9.5 11.4A1.8 1.8 0 0 1 6.5 11.4C6 10.1 6.6 8.8 8 7.5Z" fill="#fff4d9" opacity="0.8"/>',
    leaf:
      '<path d="M13.5 2.5C8.3 2.5 3.1 5.4 2.9 12.5C9.8 12.5 13.5 8.2 13.5 2.5Z" fill="currentColor"/><path d="M3.1 12.4L9.7 6.1M6.4 9.2L6.2 6.8M8.1 7.7L10.3 7.8" stroke="#f7f2e4" stroke-width="1.25" stroke-linecap="round"/>',
    wave:
      '<path d="M1.8 10.6C3.5 8.1 5.5 8.1 7.1 10.1C8.7 12.1 10.9 12 14.2 9C13 5.7 10.5 3.6 7.5 3.6C4.4 3.6 2.4 6.1 1.8 10.6Z" fill="currentColor"/><path d="M4.2 7.5C5.6 5.9 7.8 5.5 10.1 6.6" fill="none" stroke="#eef9ff" stroke-width="1.2" stroke-linecap="round"/>',
    stone:
      '<polygon points="8,1.6 13.6,5.2 12,13.4 4,13.4 2.4,5.2" fill="currentColor"/><polygon points="8,1.6 13.6,5.2 8,7.6 2.4,5.2" fill="#fff2d6" opacity="0.35"/><polygon points="8,7.6 13.6,5.2 12,13.4 8,13.4" fill="#1e140a" opacity="0.22"/>',
    wild:
      '<polygon points="8,1.2 10.1,5.7 14.8,8 10.1,10.3 8,14.8 5.9,10.3 1.2,8 5.9,5.7" fill="currentColor"/><circle cx="8" cy="8" r="2.2" fill="#fff8de"/>',
  };
  return `<svg class="suit-svg" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true" style="color:${s.ink}">${shapes[suitId] || shapes.flame}</svg>`;
}

/**
 * Faceted rarity gemstone SVG seated beneath each card illustration.
 */
export function rarityGemSvg(rarityId) {
  const r = RARITIES[rarityId] || RARITIES.common;
  if (rarityId === 'rare') {
    return `<svg class="rarity-gem" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <polygon points="8,1 14,6 11.5,14.5 4.5,14.5 2,6" fill="${r.color}" stroke="${r.rim}" stroke-width="1.2"/>
      <polygon points="8,1 14,6 8,8 2,6" fill="#fff2c4" opacity="0.65"/>
      <polygon points="8,8 14,6 11.5,14.5 8,14.5" fill="#9c5d0b" opacity="0.35"/>
    </svg>`;
  }
  if (rarityId === 'uncommon') {
    return `<svg class="rarity-gem" width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
      <polygon points="8,1.5 14,8 8,14.5 2,8" fill="${r.color}" stroke="${r.rim}" stroke-width="1.2"/>
      <polygon points="8,1.5 14,8 8,8" fill="#c7fae7" opacity="0.5"/>
    </svg>`;
  }
  return `<svg class="rarity-gem" width="11" height="11" viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="8" cy="8" r="5" fill="${r.color}" stroke="${r.rim}" stroke-width="1.2"/>
    <circle cx="6.5" cy="6.5" r="1.6" fill="#f2eee8" opacity="0.65"/>
  </svg>`;
}

/**
 * Unified 16x16 stroke/fill icon set (zero emoji anywhere in UI).
 */
export function uiIconSvg(name, size = 16) {
  const paths = {
    ember:
      '<path d="M8 1.5C10.9 4.5 12.7 7 12.7 9.8A4.7 4.7 0 1 1 3.3 9.8C3.3 7 5.1 4.5 8 1.5Z" fill="currentColor"/>',
    sword:
      '<path d="M13 2.2L6.3 8.9M4.4 7L9 11.6M3 13L6.1 9.9M10.4 2.2H13.8V5.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    shield:
      '<path d="M8 1.8L13.2 4.1V8.3C13.2 11.3 10.9 13.5 8 14.5C5.1 13.5 2.8 11.3 2.8 8.3V4.1L8 1.8Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    heart:
      '<path d="M8 13.8C8 13.8 2.2 10.1 2.2 6.1A3.2 3.2 0 0 1 8 4.2A3.2 3.2 0 0 1 13.8 6.1C13.8 10.1 8 13.8 8 13.8Z" fill="currentColor"/>',
    bolt:
      '<path d="M9.3 1.6L3.4 8.8H7.8L6.7 14.4L12.6 7.2H8.2L9.3 1.6Z" fill="currentColor"/>',
    fury:
      '<path d="M8 1.2L10.3 5.5L14.5 6.8L11.2 10L12 14.6L8 12.3L4 14.6L4.8 10L1.5 6.8L5.7 5.5Z" fill="currentColor"/>',
    soundOn:
      '<path d="M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.8 5.6C12.8 6.8 12.8 9.2 11.8 10.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    soundOff:
      '<path d="M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.6 6L14.4 10M14.4 6L11.6 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    play:
      '<polygon points="4.5,2.6 13.2,8 4.5,13.4" fill="currentColor"/>',
  };
  return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true">${paths[name] || ''}</svg>`;
}

/**
 * Large storybook illustration of Vesper, Keeper of the Hearth (for Title & End overlays).
 * Supports expressive moods: 'title' | 'victory' (singed/impressed) | 'defeat' (smug).
 */
export function vesperHeroSvg(mood = 'title') {
  const isSinged = mood === 'victory';
  const isSmug = mood === 'defeat';
  const browPath = isSinged
    ? 'M126 116L144 109M186 116L168 109'
    : isSmug
      ? 'M126 111L146 114M186 109L166 114'
      : 'M126 110L147 116M186 110L165 116';
  const mouthPath = isSinged
    ? 'M146 144C152 139 160 139 166 144'
    : isSmug
      ? 'M142 140C152 150 164 148 172 138'
      : 'M144 141C153 148 164 146 171 139';
  const eyeHighlight = isSinged ? '#ffd485' : '#ffcf5c';

  return `<svg class="vesper-hero-svg" viewBox="0 0 320 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="vh-hearth-${mood}" cx="50%" cy="46%" r="58%">
        <stop offset="0%" stop-color="${isSinged ? '#8a4a24' : '#c95c26'}" stop-opacity="0.72"/>
        <stop offset="56%" stop-color="#4d1e17" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="#171012"/>
      </radialGradient>
      <linearGradient id="vh-cloak-${mood}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bf3c22"/>
        <stop offset="100%" stop-color="#691c15"/>
      </linearGradient>
      <linearGradient id="vh-lantern-${mood}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff4c4"/>
        <stop offset="55%" stop-color="#f5a536"/>
        <stop offset="100%" stop-color="#d64d1d"/>
      </linearGradient>
    </defs>

    <!-- Warm arched hearth alcove -->
    <rect width="320" height="340" rx="14" fill="url(#vh-hearth-${mood})"/>
    <path d="M24 340V144C24 64 84 18 160 18C236 18 296 64 296 144V340Z" fill="#231214" opacity="0.45"/>
    <path d="M36 340V148C36 78 90 32 160 32C230 32 284 78 284 148V340" fill="none" stroke="#e3a949" stroke-width="2" opacity="0.5"/>

    <!-- Orbiting floating sparks -->
    <circle cx="62" cy="76" r="3" fill="#ffcf6b" opacity="0.85"/>
    <circle cx="88" cy="52" r="2" fill="#ffe7a6" opacity="0.7"/>
    <circle cx="256" cy="84" r="3.4" fill="#ffb84d" opacity="0.85"/>
    <circle cx="234" cy="56" r="2.2" fill="#ffe7a6" opacity="0.75"/>
    <circle cx="272" cy="146" r="2.4" fill="#ff9e42" opacity="0.8"/>

    <!-- Floating elemental mini-cards behind shoulders -->
    <g transform="translate(36, 174) rotate(-14)">
      <rect width="46" height="62" rx="6" fill="#fff6f0" stroke="#d66242" stroke-width="2"/>
      <rect x="5" y="12" width="36" height="24" rx="3" fill="#8f2918"/>
      <path d="M23 16C28 21 29 27 23 32C17 27 18 21 23 16Z" fill="#ffb84d"/>
      <rect x="6" y="42" width="14" height="12" rx="3" fill="#e8b86b"/>
      <rect x="26" y="42" width="14" height="12" rx="3" fill="#9bd6b0"/>
    </g>
    <g transform="translate(238, 162) rotate(13)">
      <rect width="46" height="62" rx="6" fill="#f2f9fd" stroke="#4989b2" stroke-width="2"/>
      <rect x="5" y="12" width="36" height="24" rx="3" fill="#1b4d70"/>
      <path d="M10 27Q18 19 26 26T38 24" fill="none" stroke="#9be3ff" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="6" y="42" width="14" height="12" rx="3" fill="#e8b86b"/>
      <rect x="26" y="42" width="14" height="12" rx="3" fill="#9bd6b0"/>
    </g>

    <!-- Vesper cloak & brass-trimmed mantle -->
    <path d="M44 340C54 246 92 206 160 206C228 206 266 246 276 340Z" fill="url(#vh-cloak-${mood})"/>
    <path d="M84 340C94 264 118 228 160 228C202 228 226 264 236 340Z" fill="#4a1614"/>
    <!-- Brass shoulder clasps & alchemist stole -->
    <path d="M98 214L134 252L116 340H84Z" fill="#d99638" opacity="0.88"/>
    <path d="M222 214L186 252L204 340H236Z" fill="#d99638" opacity="0.88"/>
    <path d="M114 218Q160 246 206 218" fill="none" stroke="#f2c464" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Hearth diamond brooch -->
    <polygon points="160,234 176,256 160,278 144,256" fill="#e8b044" stroke="#471d0f" stroke-width="2.5"/>
    <polygon points="160,242 169,256 160,270 151,256" fill="#f05a24"/>
    <circle cx="160" cy="256" r="4" fill="#fff0b8"/>

    <!-- Hood & pointed collar -->
    <path d="M86 178L102 82L158 44L214 82L230 178L198 214H122Z" fill="#c43e23" stroke="#591811" stroke-width="2.5"/>
    <path d="M104 172L118 96L158 64L198 96L212 172L190 202H126Z" fill="#3a1414"/>
    <!-- Gold hood trim -->
    <path d="M106 170L120 96L158 66L196 96L210 170" fill="none" stroke="#ebb249" stroke-width="2.4" stroke-linecap="round"/>

    <!-- Expressive face -->
    <path d="M119 108H195L188 164C181 182 133 182 126 164Z" fill="#f6e6cd"/>
    <!-- Cheek warmth -->
    <ellipse cx="132" cy="138" rx="7" ry="4" fill="#e5876b" opacity="0.34"/>
    <ellipse cx="182" cy="138" rx="7" ry="4" fill="#e5876b" opacity="0.34"/>
    <!-- Dark bangs & brass hearth circlet -->
    <path d="M119 108C124 84 190 84 195 108C178 96 136 96 119 108Z" fill="#321618"/>
    <path d="M122 100Q157 86 192 100" fill="none" stroke="#f0ba4c" stroke-width="3" stroke-linecap="round"/>
    <polygon points="157,74 166,90 157,102 148,90" fill="#f5c252" stroke="#5c2810" stroke-width="1.6"/>
    <circle cx="157" cy="89" r="3.2" fill="#ff5d28"/>

    <!-- Eyes, brows, smile -->
    <path d="${browPath}" stroke="#2c1512" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="138" cy="126" rx="6.5" ry="${isSinged ? '7.2' : '5.5'}" fill="#241210"/>
    <ellipse cx="176" cy="126" rx="6.5" ry="${isSinged ? '7.2' : '5.5'}" fill="#241210"/>
    <circle cx="139.5" cy="124.5" r="2.6" fill="${eyeHighlight}"/>
    <circle cx="177.5" cy="124.5" r="2.6" fill="${eyeHighlight}"/>
    <circle cx="136.5" cy="123" r="1.1" fill="#ffffff"/>
    <circle cx="174.5" cy="123" r="1.1" fill="#ffffff"/>
    <path d="${mouthPath}" fill="none" stroke="#6e2c21" stroke-width="2.6" stroke-linecap="round"/>

    ${isSinged ? `
      <!-- Comedic soot puff on cheek & curl of smoke -->
      <ellipse cx="174" cy="150" rx="9" ry="5" fill="#3a2c29" opacity="0.45"/>
      <path d="M196 76C204 62 192 52 204 38" fill="none" stroke="#d8cfc4" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      <path d="M210 88C218 76 208 66 218 54" fill="none" stroke="#d8cfc4" stroke-width="2.2" stroke-linecap="round" opacity="0.5"/>
    ` : ''}

    <!-- Raised Hearth Lantern in foreground right -->
    <g transform="translate(226, 214)">
      <circle cx="26" cy="48" r="34" fill="#ffb84d" opacity="0.24"/>
      <path d="M16 14C16 4 36 4 36 14" fill="none" stroke="#e8b24c" stroke-width="3" stroke-linecap="round"/>
      <rect x="10" y="14" width="32" height="7" rx="3" fill="#b87826" stroke="#3b1d0c" stroke-width="1.6"/>
      <path d="M12 21H40L36 66H16Z" fill="url(#vh-lantern-${mood})" stroke="#47210d" stroke-width="2"/>
      <path d="M26 28C32 36 33 46 26 56C19 46 20 36 26 28Z" fill="#fff8de"/>
      <rect x="11" y="66" width="30" height="8" rx="3" fill="#b87826" stroke="#3b1d0c" stroke-width="1.6"/>
    </g>

    <!-- Foreground cedar table rail -->
    <rect x="0" y="314" width="320" height="26" fill="#173834"/>
    <line x1="0" y1="314" x2="320" y2="314" stroke="#e0b05a" stroke-width="2"/>
  </svg>`;
}

/**
 * Scenic background layer per suit (sky, horizon, terrain, atmospheric glow).
 */
function suitBackdropSvg(suitId, gradId) {
  const s = SUITS[suitId] || SUITS.flame;
  if (suitId === 'flame') {
    return `
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${s.skyTop}"/>
          <stop offset="68%" stop-color="${s.skyBot}"/>
          <stop offset="100%" stop-color="#d45526"/>
        </linearGradient>
      </defs>
      <rect width="120" height="82" fill="url(#${gradId})"/>
      <circle cx="92" cy="22" r="24" fill="${s.glow}" opacity="0.24"/>
      <circle cx="92" cy="22" r="12" fill="#ffe29c" opacity="0.34"/>
      <path d="M0 64L24 44L48 58L78 36L106 54L120 46V82H0Z" fill="#4f1c14" opacity="0.72"/>
      <path d="M0 70Q34 62 64 70T120 66V82H0Z" fill="#2e100d"/>
      <circle cx="20" cy="24" r="1.4" fill="#ffd98a" opacity="0.8"/>
      <circle cx="44" cy="14" r="1.1" fill="#ffd98a" opacity="0.7"/>
      <circle cx="104" cy="34" r="1.5" fill="#ffb85c" opacity="0.85"/>
    `;
  }
  if (suitId === 'leaf') {
    return `
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${s.skyTop}"/>
          <stop offset="65%" stop-color="${s.skyBot}"/>
          <stop offset="100%" stop-color="#619c6b"/>
        </linearGradient>
      </defs>
      <rect width="120" height="82" fill="url(#${gradId})"/>
      <circle cx="28" cy="20" r="22" fill="${s.glow}" opacity="0.22"/>
      <path d="M0 54Q28 34 58 48T120 42V82H0Z" fill="#1d4d31" opacity="0.78"/>
      <path d="M-4 66Q30 56 64 66T124 62V82H-4Z" fill="#12321f"/>
      <path d="M10 82L14 66M18 82L16 69M102 82L106 65M110 82L108 68" stroke="#5eb06e" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
      <circle cx="32" cy="18" r="1.6" fill="#e9ffbd" opacity="0.85"/>
      <circle cx="88" cy="22" r="1.2" fill="#e9ffbd" opacity="0.65"/>
    `;
  }
  if (suitId === 'wave') {
    return `
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${s.skyTop}"/>
          <stop offset="62%" stop-color="${s.skyBot}"/>
          <stop offset="100%" stop-color="#4e9bc2"/>
        </linearGradient>
      </defs>
      <rect width="120" height="82" fill="url(#${gradId})"/>
      <circle cx="94" cy="18" r="15" fill="#dff6ff" opacity="0.26"/>
      <circle cx="94" cy="18" r="7.5" fill="#f0fbff" opacity="0.55"/>
      <path d="M0 58Q20 48 40 58T80 58T120 56V82H0Z" fill="#194a6b" opacity="0.85"/>
      <path d="M0 68Q24 60 48 68T96 68T120 66V82H0Z" fill="#0f314a"/>
      <path d="M12 62Q24 58 36 62M76 64Q90 60 106 64" fill="none" stroke="#bfeaff" stroke-width="1.3" stroke-linecap="round" opacity="0.55"/>
    `;
  }
  if (suitId === 'wild') {
    return `
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${s.skyTop}"/>
          <stop offset="60%" stop-color="${s.skyBot}"/>
          <stop offset="100%" stop-color="#d48c2d"/>
        </linearGradient>
      </defs>
      <rect width="120" height="82" fill="url(#${gradId})"/>
      <circle cx="60" cy="36" r="32" fill="#ffe699" opacity="0.22"/>
      <path d="M0 68Q35 58 60 66T120 64V82H0Z" fill="#3a1c0d"/>
      <circle cx="22" cy="18" r="1.5" fill="#fff0b3" opacity="0.85"/>
      <circle cx="96" cy="20" r="1.8" fill="#fff0b3" opacity="0.85"/>
      <circle cx="82" cy="12" r="1.2" fill="#ffd466" opacity="0.7"/>
    `;
  }
  return `
    <defs>
      <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${s.skyTop}"/>
        <stop offset="64%" stop-color="${s.skyBot}"/>
        <stop offset="100%" stop-color="#b58448"/>
      </linearGradient>
    </defs>
    <rect width="120" height="82" fill="url(#${gradId})"/>
    <polygon points="10,0 44,0 24,82 0,82" fill="#f5d79c" opacity="0.09"/>
    <polygon points="74,0 104,0 88,82 64,82" fill="#f5d79c" opacity="0.08"/>
    <polygon points="0,66 18,40 38,56 62,34 86,52 108,38 120,56 120,82 0,82" fill="#4f361e" opacity="0.8"/>
    <path d="M0 70L34 65L74 71L120 66V82H0Z" fill="#2e1f11"/>
  `;
}

/**
 * Handcrafted miniature scene illustrations for all 26 cards (viewBox 0 0 120 82).
 */
export function cardArtSvg(card) {
  const uid = `bg-${card.art}-${card.uid || 's'}`;
  const backdrop = suitBackdropSvg(card.suit, uid);

  const scenes = {
    moth: `
      <circle cx="60" cy="40" r="24" fill="#ffb84d" opacity="0.22"/>
      <!-- Glowing ember wings -->
      <path d="M60 40C44 16 18 16 18 34C18 46 36 50 56 46Z" fill="#e85826" stroke="#ffd87a" stroke-width="1.4"/>
      <path d="M60 40C76 16 102 16 102 34C102 46 84 50 64 46Z" fill="#e85826" stroke="#ffd87a" stroke-width="1.4"/>
      <path d="M56 44C40 48 30 62 42 66C50 68 56 58 60 48Z" fill="#f59a38"/>
      <path d="M64 44C80 48 90 62 78 66C70 68 64 58 60 48Z" fill="#f59a38"/>
      <circle cx="36" cy="33" r="5" fill="#ffe694"/>
      <circle cx="84" cy="33" r="5" fill="#ffe694"/>
      <ellipse cx="60" cy="43" rx="5.5" ry="15" fill="#451912"/>
      <path d="M57 28C52 18 46 16 44 18M63 28C68 18 74 16 76 18" fill="none" stroke="#ffd27a" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="60" cy="32" r="2.2" fill="#fff5cc"/>
    `,
    fox: `
      <ellipse cx="60" cy="69" rx="30" ry="6" fill="#240b08" opacity="0.55"/>
      <path d="M74 62C96 58 106 38 98 24C92 34 84 36 78 44C86 30 84 18 76 16C78 28 70 38 64 52Z" fill="#f58b36"/>
      <path d="M78 58C92 52 98 38 94 28C88 38 82 44 74 52Z" fill="#ffe18c"/>
      <path d="M36 66L42 46L66 44L78 66H68L63 54L50 56L46 66Z" fill="#d94e26"/>
      <path d="M44 50L56 49L54 61L45 59Z" fill="#fff2dc"/>
      <polygon points="32,36 37,16 48,30 58,18 62,38 46,48" fill="#e65729"/>
      <polygon points="37,20 42,29 35,31" fill="#ffd27d"/>
      <polygon points="57,22 52,30 59,32" fill="#ffd27d"/>
      <polygon points="46,48 38,39 54,40" fill="#fff4e0"/>
      <circle cx="41" cy="36" r="2.2" fill="#1e1410"/>
      <circle cx="51" cy="36" r="2.2" fill="#1e1410"/>
      <circle cx="41.6" cy="35.4" r="0.8" fill="#ffe89c"/>
      <circle cx="51.6" cy="35.4" r="0.8" fill="#ffe89c"/>
      <circle cx="46" cy="44" r="2.1" fill="#1e1410"/>
    `,
    spark: `
      <circle cx="60" cy="40" r="28" fill="#ff9e42" opacity="0.22"/>
      <circle cx="60" cy="40" r="18" fill="#ffd873" opacity="0.28"/>
      <path d="M60 8L67 28L90 22L74 39L94 52L70 50L60 74L50 50L26 52L46 39L30 22L53 28Z" fill="#e85325"/>
      <path d="M60 18L65 33L80 33L68 42L73 56L60 47L47 56L52 42L40 33L55 33Z" fill="#ffb84d"/>
      <circle cx="60" cy="40" r="7.5" fill="#fff8de"/>
      <circle cx="28" cy="20" r="2.4" fill="#ffe18a"/>
      <circle cx="94" cy="24" r="2.8" fill="#ffd36b"/>
      <circle cx="88" cy="64" r="2" fill="#ff9d47"/>
      <circle cx="32" cy="62" r="2.2" fill="#ffe18a"/>
    `,
    hound: `
      <ellipse cx="62" cy="70" rx="34" ry="6" fill="#210906" opacity="0.55"/>
      <path d="M36 42C28 28 38 18 48 24C52 14 66 16 68 28C78 24 84 36 74 44Z" fill="#ff9f3b"/>
      <path d="M26 68L36 44L46 28L56 36L78 34L94 42L88 49L76 48L82 68H72L66 53L48 54L40 68Z" fill="#bd381c"/>
      <path d="M46 28L54 20L57 31Z" fill="#bd381c"/>
      <path d="M74 39L89 42L85 46L75 45Z" fill="#ffe29e"/>
      <circle cx="74" cy="39" r="2.3" fill="#fff4c4"/>
      <path d="M22 50L34 45L28 56Z" fill="#ffae42"/>
      <path d="M48 44L66 43" stroke="#ff9f3b" stroke-width="2" stroke-linecap="round"/>
    `,
    lance: `
      <path d="M16 68L98 16" stroke="#ff9c40" stroke-width="10" stroke-linecap="round" opacity="0.22"/>
      <path d="M22 66C44 58 60 44 76 28C58 34 42 46 22 66Z" fill="#ff8f33" opacity="0.85"/>
      <path d="M36 58C54 50 68 38 82 26C66 34 52 44 36 58Z" fill="#ffe48f"/>
      <path d="M18 68L86 24" stroke="#2d1914" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M18 68L86 24" stroke="#d49e6a" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
      <polygon points="104,12 76,22 86,34" fill="#f05323"/>
      <polygon points="104,12 81,24 85,29" fill="#fff2cc"/>
      <circle cx="24" cy="64" r="4.5" fill="#c94326" stroke="#ffd27a" stroke-width="1.4"/>
    `,
    drake: `
      <path d="M60 42C44 16 20 12 10 28C22 30 28 38 30 48C40 42 50 44 60 48Z" fill="#b83218"/>
      <path d="M60 42C76 16 100 12 110 28C98 30 92 38 90 48C80 42 70 44 60 48Z" fill="#b83218"/>
      <path d="M20 26C32 24 44 30 52 40" fill="none" stroke="#ff9e47" stroke-width="2" stroke-linecap="round"/>
      <path d="M100 26C88 24 76 30 68 40" fill="none" stroke="#ff9e47" stroke-width="2" stroke-linecap="round"/>
      <path d="M60 16L68 36L60 68L52 36Z" fill="#e65322"/>
      <path d="M60 22L64 38L60 58L56 38Z" fill="#ffc454"/>
      <polygon points="52,24 46,12 56,20" fill="#ffd97d"/>
      <polygon points="68,24 74,12 64,20" fill="#ffd97d"/>
      <circle cx="56.5" cy="28" r="2" fill="#fff9db"/>
      <circle cx="63.5" cy="28" r="2" fill="#fff9db"/>
      <path d="M55 66L60 76L65 66Z" fill="#ffe182"/>
    `,
    bramble: `
      <path d="M16 64C34 40 52 54 70 30C82 14 96 22 106 16" fill="none" stroke="#3c8f58" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M16 64C34 40 52 54 70 30C82 14 96 22 106 16" fill="none" stroke="#a8e890" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Snapping thorn spikes -->
      <polygon points="36,42 30,28 44,37" fill="#f0c85b"/>
      <polygon points="64,34 74,18 76,34" fill="#f0c85b"/>
      <polygon points="56,48 68,58 52,58" fill="#d45c2a"/>
      <polygon points="88,24 98,36 82,34" fill="#d45c2a"/>
      <circle cx="72" cy="30" r="7" fill="#fff3c4" opacity="0.75"/>
      <circle cx="72" cy="30" r="3.5" fill="#e8622c"/>
    `,
    beetle: `
      <ellipse cx="60" cy="69" rx="28" ry="6" fill="#0d2617" opacity="0.6"/>
      <path d="M40 40L24 32M40 50L22 52M42 60L28 66M80 40L96 32M80 50L98 52M78 60L92 66" stroke="#183823" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M52 22L44 10L56 18M68 22L76 10L64 18" stroke="#d4a648" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <ellipse cx="60" cy="46" rx="22" ry="23" fill="#21663c" stroke="#10361f" stroke-width="2"/>
      <path d="M60 24V68" stroke="#c8f0be" stroke-width="2"/>
      <path d="M41 34C50 40 70 40 79 34" fill="none" stroke="#c8f0be" stroke-width="2"/>
      <circle cx="50" cy="49" r="4.5" fill="#77c774"/>
      <circle cx="70" cy="49" r="4.5" fill="#77c774"/>
      <circle cx="50" cy="49" r="2.2" fill="#f0d46c"/>
      <circle cx="70" cy="49" r="2.2" fill="#f0d46c"/>
    `,
    fawn: `
      <ellipse cx="62" cy="70" rx="26" ry="5" fill="#0e2918" opacity="0.55"/>
      <circle cx="28" cy="26" r="3" fill="#d9ff99" opacity="0.8"/>
      <circle cx="90" cy="20" r="2.6" fill="#d9ff99" opacity="0.75"/>
      <path d="M42 68L46 46L74 44L82 68H75L70 54L54 55L49 68Z" fill="#59995a"/>
      <path d="M48 48L54 28L66 28L62 46Z" fill="#6ab067"/>
      <ellipse cx="59" cy="27" rx="9" ry="7" fill="#7ec478"/>
      <path d="M52 22L44 15L54 20Z" fill="#c7f29b"/>
      <path d="M65 22L74 15L64 20Z" fill="#c7f29b"/>
      <path d="M56 20L53 11M62 20L65 11" stroke="#ffe58c" stroke-width="2" stroke-linecap="round"/>
      <circle cx="53" cy="10" r="2.5" fill="#ffe58c"/>
      <circle cx="65" cy="10" r="2.5" fill="#ffe58c"/>
      <circle cx="56" cy="27" r="1.8" fill="#172e1c"/>
      <circle cx="66" cy="48" r="2.2" fill="#e5ffc2"/>
      <circle cx="72" cy="46" r="1.8" fill="#e5ffc2"/>
    `,
    warden: `
      <ellipse cx="60" cy="71" rx="26" ry="5" fill="#0c2616" opacity="0.55"/>
      <path d="M60 11L86 23V43C86 58 74 66 60 72C46 66 34 58 34 43V23Z" fill="#1e5e39" stroke="#d8b86a" stroke-width="2.5"/>
      <path d="M60 17L80 26V42C80 54 70 60 60 65C50 60 40 54 40 42V26Z" fill="#2d7d4d"/>
      <path d="M60 22V61M47 36L60 28L73 36M46 48L60 40L74 48" fill="none" stroke="#e8f7d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="60" cy="22" r="3.4" fill="#f0c85b"/>
      <path d="M24 44L34 40M96 44L86 40M26 56L36 52M94 56L84 52" stroke="#85cf7c" stroke-width="2.2" stroke-linecap="round"/>
    `,
    bloom: `
      <circle cx="60" cy="40" r="28" fill="#9de88b" opacity="0.18"/>
      <path d="M24 62C36 48 48 48 60 40C72 32 84 32 96 18" fill="none" stroke="#2d7d4d" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="60" cy="20" rx="8" ry="14" fill="#46a368" stroke="#d7f7c6" stroke-width="1.2"/>
      <ellipse cx="60" cy="60" rx="8" ry="14" fill="#46a368" stroke="#d7f7c6" stroke-width="1.2"/>
      <ellipse cx="40" cy="40" rx="14" ry="8" fill="#3a915a" stroke="#d7f7c6" stroke-width="1.2"/>
      <ellipse cx="80" cy="40" rx="14" ry="8" fill="#3a915a" stroke="#d7f7c6" stroke-width="1.2"/>
      <circle cx="60" cy="40" r="11" fill="#f0bf4c" stroke="#fff5cc" stroke-width="1.5"/>
      <circle cx="60" cy="40" r="5" fill="#fff8de"/>
      <circle cx="34" cy="22" r="2.2" fill="#e5ffad"/>
      <circle cx="88" cy="58" r="2.4" fill="#e5ffad"/>
    `,
    stag: `
      <ellipse cx="60" cy="71" rx="28" ry="5" fill="#0c2616" opacity="0.55"/>
      <circle cx="60" cy="30" r="20" fill="#d9ff9c" opacity="0.2"/>
      <path d="M50 32L36 16M42 23L30 22M46 27L42 12M70 32L84 16M78 23L90 22M74 27L78 12" stroke="#f2cf6d" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M38 72L44 46L60 36L76 46L82 72Z" fill="#1f5e39"/>
      <path d="M48 44L60 30L72 44L60 58Z" fill="#2e7d4f"/>
      <polygon points="60,57 54,48 66,48" fill="#e8f5d6"/>
      <circle cx="55" cy="42" r="2.1" fill="#fff7d1"/>
      <circle cx="65" cy="42" r="2.1" fill="#fff7d1"/>
      <polygon points="60,24 64,31 60,35 56,31" fill="#ffe68c"/>
    `,
    hermit: `
      <ellipse cx="60" cy="70" rx="30" ry="5" fill="#0b2336" opacity="0.6"/>
      <path d="M34 62C30 38 44 20 66 20C84 20 94 34 90 52C88 60 80 64 70 64Z" fill="#2b6e94" stroke="#b3e2f7" stroke-width="1.8"/>
      <path d="M52 54C48 40 56 30 68 30C77 30 82 38 79 47C77 52 71 54 66 52C62 50 61 45 64 42" fill="none" stroke="#9ad9f5" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M36 62C24 60 18 52 24 44C28 48 32 50 38 52Z" fill="#e07b42"/>
      <path d="M44 64C34 68 28 66 24 62" stroke="#e07b42" stroke-width="3" stroke-linecap="round"/>
      <circle cx="44" cy="54" r="2.4" fill="#fff6c7"/>
      <circle cx="52" cy="54" r="2.4" fill="#fff6c7"/>
      <circle cx="44" cy="54" r="1" fill="#102536"/>
      <circle cx="52" cy="54" r="1" fill="#102536"/>
    `,
    heron: `
      <path d="M18 66Q48 56 80 64T112 60" fill="none" stroke="#b3ecff" stroke-width="2.2" opacity="0.65"/>
      <!-- Graceful sweeping mist wings -->
      <path d="M54 44C34 20 14 20 10 34C24 38 36 46 52 50Z" fill="#daf5ff"/>
      <path d="M58 42C74 16 96 14 106 28C92 34 78 42 62 48Z" fill="#a8e2fa"/>
      <!-- Slender neck, head & golden beak -->
      <path d="M54 56C48 44 58 34 62 24C64 18 72 18 74 23" fill="none" stroke="#eefaff" stroke-width="5.5" stroke-linecap="round"/>
      <polygon points="73,21 94,24 73,27" fill="#f2bc49"/>
      <circle cx="71" cy="22" r="1.6" fill="#10293d"/>
      <path d="M52 56L46 72M58 56L62 72" stroke="#f0be54" stroke-width="2" stroke-linecap="round"/>
    `,
    skimmer: `
      <path d="M12 60Q32 48 52 58T92 56T112 52" fill="none" stroke="#a6e3ff" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>
      <path d="M24 42L60 28L96 42L62 50Z" fill="#46a3d4" stroke="#d9f5ff" stroke-width="1.4"/>
      <path d="M48 34L66 13L64 36Z" fill="#f2bf4c"/>
      <path d="M52 46L64 60L62 46Z" fill="#245e82"/>
      <path d="M30 42L14 52L26 49L18 35Z" fill="#205273"/>
      <circle cx="78" cy="40" r="2.4" fill="#fff9e0"/>
      <circle cx="78.8" cy="40" r="1.1" fill="#0f2536"/>
      <circle cx="96" cy="30" r="2" fill="#d4f4ff"/>
    `,
    mend: `
      <circle cx="60" cy="42" r="26" fill="#82dcff" opacity="0.2"/>
      <ellipse cx="60" cy="65" rx="34" ry="7" fill="none" stroke="#9be4ff" stroke-width="1.6" opacity="0.7"/>
      <ellipse cx="60" cy="65" rx="20" ry="4" fill="none" stroke="#d9f6ff" stroke-width="1.4" opacity="0.85"/>
      <path d="M60 12C60 12 82 33 82 47A22 22 0 0 1 38 47C38 33 60 12 60 12Z" fill="#3a92c4" stroke="#d4f4ff" stroke-width="2"/>
      <path d="M60 28V56M46 42H74" stroke="#fff9eb" stroke-width="5.2" stroke-linecap="round"/>
      <circle cx="34" cy="24" r="2.2" fill="#d9f6ff"/>
      <circle cx="88" cy="28" r="2.6" fill="#ffe699"/>
    `,
    weaver: `
      <circle cx="60" cy="41" r="24" fill="none" stroke="#85d7fa" stroke-width="2.4" stroke-dasharray="6 4"/>
      <path d="M22 46C34 26 48 56 60 38C72 20 86 52 98 34" fill="none" stroke="#4cc2b8" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M26 54C40 38 52 60 64 44C76 30 88 54 96 42" fill="none" stroke="#a6f2e8" stroke-width="2" stroke-linecap="round"/>
      <circle cx="60" cy="24" r="6.5" fill="#f7cf63" stroke="#fff8db" stroke-width="1.5"/>
      <circle cx="60" cy="58" r="5.5" fill="#2c7ca8" stroke="#bfeaff" stroke-width="1.4"/>
      <circle cx="60" cy="41" r="4" fill="#fff9e8"/>
    `,
    undertow: `
      <path d="M10 34C28 14 48 16 64 34C80 52 96 50 110 30" fill="none" stroke="#66c3ed" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M10 50C28 30 48 32 64 50C80 68 96 66 110 46" fill="none" stroke="#307ca8" stroke-width="6" stroke-linecap="round"/>
      <path d="M16 32C32 16 48 18 62 32" fill="none" stroke="#e3f8ff" stroke-width="2" stroke-linecap="round"/>
      <path d="M68 48C82 62 96 60 106 46" fill="none" stroke="#e3f8ff" stroke-width="2" stroke-linecap="round"/>
      <circle cx="78" cy="24" r="4.5" fill="#f5c95d"/>
      <circle cx="38" cy="58" r="3.5" fill="#d6f4ff"/>
    `,
    imp: `
      <ellipse cx="60" cy="70" rx="22" ry="4.5" fill="#1a1007" opacity="0.6"/>
      <!-- Mischievous flint imp clacking two stones -->
      <polygon points="44,68 48,42 72,42 76,68" fill="#7d562d" stroke="#29190b" stroke-width="1.8"/>
      <polygon points="42,32 50,14 60,26 70,14 78,32 68,44 52,44" fill="#a67740" stroke="#29190b" stroke-width="1.8"/>
      <circle cx="53" cy="33" r="2.6" fill="#ffdf6e"/>
      <circle cx="67" cy="33" r="2.6" fill="#ffdf6e"/>
      <path d="M54 40Q60 44 66 40" fill="none" stroke="#29190b" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Sparks between clapped flint hands -->
      <polygon points="36,50 44,44 46,56" fill="#594025"/>
      <polygon points="84,50 76,44 74,56" fill="#594025"/>
      <path d="M60 46L63 54L71 53L64 58L66 66L60 60L54 66L56 58L49 53L57 54Z" fill="#ffd966"/>
    `,
    golem: `
      <ellipse cx="60" cy="71" rx="28" ry="5" fill="#1c1209" opacity="0.6"/>
      <polygon points="34,68 40,42 80,42 86,68" fill="#7d582e" stroke="#2e1e0f" stroke-width="1.8"/>
      <polygon points="40,42 46,18 74,18 80,42" fill="#9c703c" stroke="#2e1e0f" stroke-width="1.8"/>
      <polygon points="46,18 74,18 68,28 52,28" fill="#e6c48a" opacity="0.35"/>
      <rect x="49" y="28" width="7" height="5" rx="1.5" fill="#ffcf5c"/>
      <rect x="64" y="28" width="7" height="5" rx="1.5" fill="#ffcf5c"/>
      <polygon points="60,46 67,55 60,64 53,55" fill="#f2b249"/>
      <path d="M26 56L36 46M94 56L84 46" stroke="#8a6133" stroke-width="6" stroke-linecap="round"/>
    `,
    slam: `
      <ellipse cx="60" cy="64" rx="44" ry="10" fill="none" stroke="#f2c46d" stroke-width="2.2" opacity="0.8"/>
      <ellipse cx="60" cy="64" rx="28" ry="6" fill="#ffcf70" opacity="0.35"/>
      <polygon points="42,12 78,12 88,36 74,58 46,58 32,36" fill="#966936" stroke="#2e1d0d" stroke-width="2"/>
      <polygon points="42,12 78,12 68,28 52,28" fill="#f0d29c" opacity="0.4"/>
      <path d="M46 38L58 44L72 34" fill="none" stroke="#ffd87a" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="20,48 28,44 25,54" fill="#c99552"/>
      <polygon points="96,46 104,50 94,55" fill="#c99552"/>
    `,
    sentinel: `
      <ellipse cx="60" cy="72" rx="30" ry="5" fill="#1c1209" opacity="0.6"/>
      <polygon points="60,10 86,26 80,68 40,68 34,26" fill="#825a2c" stroke="#2b1b0c" stroke-width="2"/>
      <polygon points="60,10 86,26 60,34 34,26" fill="#e6c387" opacity="0.35"/>
      <path d="M60 34V68" stroke="#f5d9a4" stroke-width="2" opacity="0.45"/>
      <rect x="46" y="29" width="28" height="6" rx="3" fill="#2b1b0c"/>
      <rect x="50" y="30.5" width="20" height="3" rx="1.5" fill="#ffd25e"/>
      <polygon points="60,44 70,52 60,60 50,52" fill="none" stroke="#f2c466" stroke-width="2.2"/>
    `,
    titan: `
      <ellipse cx="60" cy="72" rx="34" ry="5" fill="#1a1007" opacity="0.65"/>
      <path d="M22 68L28 28L46 16H74L92 28L98 68Z" fill="#784f23" stroke="#2b1a0a" stroke-width="2"/>
      <path d="M36 22H84L78 68H42Z" fill="#9c6a33"/>
      <polygon points="60,26 74,44 60,62 46,44" fill="#e65825" stroke="#ffd478" stroke-width="2"/>
      <polygon points="60,33 67,44 60,55 53,44" fill="#ffe180"/>
      <rect x="48" y="18" width="8" height="4" rx="1" fill="#ffd25e"/>
      <rect x="64" y="18" width="8" height="4" rx="1" fill="#ffd25e"/>
    `,
    ram: `
      <ellipse cx="60" cy="71" rx="34" ry="5" fill="#1a1007" opacity="0.6"/>
      <circle cx="24" cy="60" r="9" fill="#e6c48c" opacity="0.3"/>
      <circle cx="96" cy="60" r="9" fill="#e6c48c" opacity="0.3"/>
      <polygon points="34,56 44,22 76,22 86,56 68,66 52,66" fill="#8f6230" stroke="#2b1b0c" stroke-width="2"/>
      <polygon points="44,22 76,22 68,36 52,36" fill="#e8c88e" opacity="0.3"/>
      <path d="M44 25C22 18 16 38 28 48C35 52 40 46 37 40" fill="none" stroke="#f0be54" stroke-width="6" stroke-linecap="round"/>
      <path d="M76 25C98 18 104 38 92 48C85 52 80 46 83 40" fill="none" stroke="#f0be54" stroke-width="6" stroke-linecap="round"/>
      <circle cx="52" cy="42" r="2.8" fill="#fff5cc"/>
      <circle cx="68" cy="42" r="2.8" fill="#fff5cc"/>
      <path d="M54 56H66" stroke="#2b1b0c" stroke-width="2.6" stroke-linecap="round"/>
    `,
    lantern: `
      <circle cx="60" cy="42" r="28" fill="#ffe180" opacity="0.28"/>
      <!-- Four elemental orbiting motes -->
      <circle cx="24" cy="28" r="4.5" fill="#e85826"/>
      <circle cx="96" cy="28" r="4.5" fill="#46a368"/>
      <circle cx="26" cy="58" r="4.5" fill="#4394c4"/>
      <circle cx="94" cy="58" r="4.5" fill="#c99242"/>
      <!-- Brass alchemist lantern -->
      <path d="M50 18C50 10 70 10 70 18" fill="none" stroke="#f2c464" stroke-width="2.6"/>
      <rect x="44" y="18" width="32" height="6" rx="2.5" fill="#b87826" stroke="#3b1d0c" stroke-width="1.5"/>
      <path d="M46 24H74L70 60H50Z" fill="#f7b334" stroke="#47210d" stroke-width="1.8"/>
      <path d="M60 30C66 37 66 46 60 54C54 46 54 37 60 30Z" fill="#fffbe6"/>
      <rect x="44" y="60" width="32" height="7" rx="2.5" fill="#b87826" stroke="#3b1d0c" stroke-width="1.5"/>
    `,
    owl: `
      <ellipse cx="60" cy="71" rx="24" ry="4.5" fill="#210e05" opacity="0.6"/>
      <!-- Spread golden-ember wings -->
      <path d="M44 40C26 24 14 28 16 44C24 46 34 50 46 54Z" fill="#c76220" stroke="#ffd87a" stroke-width="1.3"/>
      <path d="M76 40C94 24 106 28 104 44C96 46 86 50 74 54Z" fill="#c76220" stroke="#ffd87a" stroke-width="1.3"/>
      <!-- Owl body & ear tufts -->
      <ellipse cx="60" cy="46" rx="18" ry="22" fill="#8f3b16" stroke="#3b1809" stroke-width="1.8"/>
      <ellipse cx="60" cy="52" rx="11" ry="13" fill="#f7e3bd"/>
      <polygon points="44,24 38,12 52,20" fill="#e89a31"/>
      <polygon points="76,24 82,12 68,20" fill="#e89a31"/>
      <!-- Luminous owl eyes & beak -->
      <circle cx="52" cy="34" r="6" fill="#fff6d6" stroke="#3b1809" stroke-width="1.5"/>
      <circle cx="68" cy="34" r="6" fill="#fff6d6" stroke="#3b1809" stroke-width="1.5"/>
      <circle cx="52" cy="34" r="2.7" fill="#1e130c"/>
      <circle cx="68" cy="34" r="2.7" fill="#1e130c"/>
      <polygon points="60,37 64,43 60,46 56,43" fill="#f5b83d"/>
    `,
  };

  return `<svg class="card-art-svg" viewBox="0 0 120 82" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${backdrop}
    ${scenes[card.art] || scenes.spark}
    <rect x="1" y="1" width="118" height="80" rx="5" fill="none" stroke="rgba(255,244,218,0.28)" stroke-width="1.2"/>
  </svg>`;
}
