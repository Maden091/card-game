/**
 * Ember Duel v2 — Card catalog, four elemental suits, and multi-layered scenic SVG art.
 * 20 balanced cards (5 per suit: Flame, Leaf, Wave, Stone) for crisp Kindle Chains.
 */

export const SUITS = {
  flame: {
    id: 'flame',
    label: 'Flame',
    ink: '#c94326',
    deep: '#7c2112',
    bright: '#f27844',
    tint: '#fae6dd',
    frameBg: '#fff5ee',
    border: '#d96b4c',
    skyTop: '#3e1815',
    skyBot: '#a63820',
    ground: '#592017',
    glow: '#ffb357',
  },
  leaf: {
    id: 'leaf',
    label: 'Leaf',
    ink: '#246b42',
    deep: '#143d25',
    bright: '#46a368',
    tint: '#e2f2e7',
    frameBg: '#f3faf4',
    border: '#559c6f',
    skyTop: '#163529',
    skyBot: '#397852',
    ground: '#1d4a30',
    glow: '#b4e386',
  },
  wave: {
    id: 'wave',
    label: 'Wave',
    ink: '#1f5a80',
    deep: '#11324a',
    bright: '#4394c4',
    tint: '#dfeef7',
    frameBg: '#f2f8fc',
    border: '#4f8db5',
    skyTop: '#10283d',
    skyBot: '#29688f',
    ground: '#153d57',
    glow: '#92dbf5',
  },
  stone: {
    id: 'stone',
    label: 'Stone',
    ink: '#8a5d24',
    deep: '#4f3312',
    bright: '#c99242',
    tint: '#f3e9d8',
    frameBg: '#faf5eb',
    border: '#b58a4c',
    skyTop: '#2e2219',
    skyBot: '#7d5932',
    ground: '#4a3520',
    glow: '#f2ca7e',
  },
};

export const RARITIES = {
  common: { id: 'common', label: 'Common', color: '#8f887d', rim: '#5e5850' },
  uncommon: { id: 'uncommon', label: 'Uncommon', color: '#2e9c76', rim: '#175943' },
  rare: { id: 'rare', label: 'Rare', color: '#e5a42e', rim: '#8f5d0f' },
};

/**
 * 20 distinct cards (5 per suit) tuned for dynamic board presence and Kindle Chains.
 */
export const CARD_CATALOG = [
  // --- FLAME (5) ---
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
    text: 'Swift. Strikes the turn it lands.',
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
    text: 'Fierce vanguard of the coals.',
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
    text: 'Swift. Dives from the kiln.',
    art: 'drake',
  },

  // --- LEAF (5) ---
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
    text: 'Ward. Shields your life total.',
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
    onPlay: { kind: 'heal-self', amount: 1 },
    text: 'On play: Restore 1 life.',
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
    text: 'Ward. Holds the center line.',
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
    text: 'Crowned guardian of the glade.',
    art: 'stag',
  },

  // --- WAVE (5) ---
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
    text: 'Ward. Anchored in tidestone.',
    art: 'hermit',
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
    text: 'Deal 2 damage to all enemy creatures.',
    art: 'undertow',
  },

  // --- STONE (5) ---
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
    text: 'Sturdy quarry construct.',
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
    text: 'Deal 2 damage to any enemy; bolster a random ally +0/+2.',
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
    text: 'Ward. Unyielding basalt wall.',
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
    text: 'Swift. Crushes stalled lines.',
    art: 'ram',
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
      '<path d="M8 1.4C8 1.4 13 5.2 13 9.5A5 5 0 0 1 3 9.5C3 7.1 4.4 5 5.9 3.6C5.9 5.3 6.8 6.1 7.5 6.1C7.2 4.3 7.4 2.6 8 1.4Z" fill="currentColor"/><path d="M8 7.5C9.4 8.8 10 10.1 9.5 11.4A1.8 1.8 0 0 1 6.5 11.4C6 10.1 6.6 8.8 8 7.5Z" fill="#fff4d9" opacity="0.75"/>',
    leaf:
      '<path d="M13.5 2.5C8.3 2.5 3.1 5.4 2.9 12.5C9.8 12.5 13.5 8.2 13.5 2.5Z" fill="currentColor"/><path d="M3.1 12.4L9.7 6.1M6.4 9.2L6.2 6.8M8.1 7.7L10.3 7.8" stroke="#f7f2e4" stroke-width="1.25" stroke-linecap="round"/>',
    wave:
      '<path d="M1.8 10.6C3.5 8.1 5.5 8.1 7.1 10.1C8.7 12.1 10.9 12 14.2 9C13 5.7 10.5 3.6 7.5 3.6C4.4 3.6 2.4 6.1 1.8 10.6Z" fill="currentColor"/><path d="M4.2 7.5C5.6 5.9 7.8 5.5 10.1 6.6" fill="none" stroke="#eef9ff" stroke-width="1.2" stroke-linecap="round"/>',
    stone:
      '<polygon points="8,1.6 13.6,5.2 12,13.4 4,13.4 2.4,5.2" fill="currentColor"/><polygon points="8,1.6 13.6,5.2 8,7.6 2.4,5.2" fill="#fff2d6" opacity="0.3"/><polygon points="8,7.6 13.6,5.2 12,13.4 8,13.4" fill="#1e140a" opacity="0.2"/>',
  };
  return `<svg class="suit-svg" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true" style="color:${s.ink}">${shapes[suitId] || shapes.flame}</svg>`;
}

/**
 * Faceted rarity gemstone SVG embedded into the card frame.
 */
export function rarityGemSvg(rarityId) {
  const r = RARITIES[rarityId] || RARITIES.common;
  if (rarityId === 'rare') {
    return `<svg class="rarity-gem" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" title="Rare">
      <polygon points="8,1 14,6 11.5,14.5 4.5,14.5 2,6" fill="${r.color}" stroke="${r.rim}" stroke-width="1.2"/>
      <polygon points="8,1 14,6 8,8 2,6" fill="#fff2c4" opacity="0.65"/>
      <polygon points="8,8 14,6 11.5,14.5 8,14.5" fill="#9c5d0b" opacity="0.35"/>
    </svg>`;
  }
  if (rarityId === 'uncommon') {
    return `<svg class="rarity-gem" width="13" height="13" viewBox="0 0 16 16" aria-hidden="true" title="Uncommon">
      <polygon points="8,1.5 14,8 8,14.5 2,8" fill="${r.color}" stroke="${r.rim}" stroke-width="1.2"/>
      <polygon points="8,1.5 14,8 8,8" fill="#c7fae7" opacity="0.5"/>
    </svg>`;
  }
  return `<svg class="rarity-gem" width="11" height="11" viewBox="0 0 16 16" aria-hidden="true" title="Common">
    <circle cx="8" cy="8" r="5" fill="${r.color}" stroke="${r.rim}" stroke-width="1.2"/>
    <circle cx="6.5" cy="6.5" r="1.6" fill="#f2eee8" opacity="0.65"/>
  </svg>`;
}

/**
 * Clean 16x16 UI icons (no emoji anywhere).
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
    chain:
      '<path d="M6.4 9.6L9.6 6.4M4.8 11.8L3.8 10.8A2.6 2.6 0 0 1 3.8 7.1L5.6 5.3A2.6 2.6 0 0 1 9.3 5.3M11.2 4.2L12.2 5.2A2.6 2.6 0 0 1 12.2 8.9L10.4 10.7A2.6 2.6 0 0 1 6.7 10.7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    soundOn:
      '<path d="M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.8 5.6C12.8 6.8 12.8 9.2 11.8 10.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    soundOff:
      '<path d="M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.6 6L14.4 10M14.4 6L11.6 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    deck:
      '<rect x="3.2" y="2.4" width="8" height="10.4" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.6 14H12.2A1.2 1.2 0 0 0 13.4 12.8V5.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  };
  return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true">${paths[name] || ''}</svg>`;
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
      <circle cx="92" cy="22" r="24" fill="${s.glow}" opacity="0.22"/>
      <circle cx="92" cy="22" r="12" fill="#ffe29c" opacity="0.32"/>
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
      <circle cx="28" cy="20" r="22" fill="${s.glow}" opacity="0.2"/>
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
 * Rich multi-layered miniature scene illustrations for all 20 cards (viewBox 0 0 120 82).
 */
export function cardArtSvg(card) {
  const uid = `bg-${card.art}-${card.uid || 's'}`;
  const backdrop = suitBackdropSvg(card.suit, uid);

  const scenes = {
    fox: `
      <ellipse cx="60" cy="69" rx="30" ry="6" fill="#240b08" opacity="0.55"/>
      <!-- Flaming bushy tail -->
      <path d="M74 62C96 58 106 38 98 24C92 34 84 36 78 44C86 30 84 18 76 16C78 28 70 38 64 52Z" fill="#f58b36"/>
      <path d="M78 58C92 52 98 38 94 28C88 38 82 44 74 52Z" fill="#ffe18c"/>
      <!-- Fox body & legs -->
      <path d="M36 66L42 46L66 44L78 66H68L63 54L50 56L46 66Z" fill="#d94e26"/>
      <path d="M44 50L56 49L54 61L45 59Z" fill="#fff2dc"/>
      <!-- Head & pointed ears -->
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
      <!-- Radiating fireburst -->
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
      <!-- Fiery mane -->
      <path d="M36 42C28 28 38 18 48 24C52 14 66 16 68 28C78 24 84 36 74 44Z" fill="#ff9f3b"/>
      <!-- Muscular hound silhouette -->
      <path d="M26 68L36 44L46 28L56 36L78 34L94 42L88 49L76 48L82 68H72L66 53L48 54L40 68Z" fill="#bd381c"/>
      <path d="M46 28L54 20L57 31Z" fill="#bd381c"/>
      <path d="M74 39L89 42L85 46L75 45Z" fill="#ffe29e"/>
      <circle cx="74" cy="39" r="2.3" fill="#fff4c4"/>
      <path d="M22 50L34 45L28 56Z" fill="#ffae42"/>
      <path d="M48 44L66 43" stroke="#ff9f3b" stroke-width="2" stroke-linecap="round"/>
    `,
    lance: `
      <path d="M16 68L98 16" stroke="#ff9c40" stroke-width="10" stroke-linecap="round" opacity="0.22"/>
      <!-- Sweeping ember trail -->
      <path d="M22 66C44 58 60 44 76 28C58 34 42 46 22 66Z" fill="#ff8f33" opacity="0.85"/>
      <path d="M36 58C54 50 68 38 82 26C66 34 52 44 36 58Z" fill="#ffe48f"/>
      <!-- Iron shaft & spearhead -->
      <path d="M18 68L86 24" stroke="#2d1914" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M18 68L86 24" stroke="#d49e6a" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
      <polygon points="104,12 76,22 86,34" fill="#f05323"/>
      <polygon points="104,12 81,24 85,29" fill="#fff2cc"/>
      <circle cx="24" cy="64" r="4.5" fill="#c94326" stroke="#ffd27a" stroke-width="1.4"/>
    `,
    drake: `
      <!-- Wings spread wide -->
      <path d="M60 42C44 16 20 12 10 28C22 30 28 38 30 48C40 42 50 44 60 48Z" fill="#b83218"/>
      <path d="M60 42C76 16 100 12 110 28C98 30 92 38 90 48C80 42 70 44 60 48Z" fill="#b83218"/>
      <path d="M20 26C32 24 44 30 52 40" fill="none" stroke="#ff9e47" stroke-width="2" stroke-linecap="round"/>
      <path d="M100 26C88 24 76 30 68 40" fill="none" stroke="#ff9e47" stroke-width="2" stroke-linecap="round"/>
      <!-- Serpent body & flame crest -->
      <path d="M60 16L68 36L60 68L52 36Z" fill="#e65322"/>
      <path d="M60 22L64 38L60 58L56 38Z" fill="#ffc454"/>
      <polygon points="52,24 46,12 56,20" fill="#ffd97d"/>
      <polygon points="68,24 74,12 64,20" fill="#ffd97d"/>
      <circle cx="56.5" cy="28" r="2" fill="#fff9db"/>
      <circle cx="63.5" cy="28" r="2" fill="#fff9db"/>
      <path d="M55 66L60 76L65 66Z" fill="#ffe182"/>
    `,
    beetle: `
      <ellipse cx="60" cy="69" rx="28" ry="6" fill="#0d2617" opacity="0.6"/>
      <!-- Armored legs -->
      <path d="M40 40L24 32M40 50L22 52M42 60L28 66M80 40L96 32M80 50L98 52M78 60L92 66" stroke="#183823" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Horn & carapace -->
      <path d="M52 22L44 10L56 18M68 22L76 10L64 18" stroke="#d4a648" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <ellipse cx="60" cy="46" rx="22" ry="23" fill="#21663c" stroke="#10361f" stroke-width="2"/>
      <path d="M60 24V68" stroke="#c8f0be" stroke-width="2"/>
      <path d="M41 34C50 40 70 40 79 34" fill="none" stroke="#c8f0be" stroke-width="2"/>
      <!-- Moss patches & amber spots -->
      <circle cx="50" cy="49" r="4.5" fill="#77c774"/>
      <circle cx="70" cy="49" r="4.5" fill="#77c774"/>
      <circle cx="50" cy="49" r="2.2" fill="#f0d46c"/>
      <circle cx="70" cy="49" r="2.2" fill="#f0d46c"/>
    `,
    fawn: `
      <ellipse cx="62" cy="70" rx="26" ry="5" fill="#0e2918" opacity="0.55"/>
      <!-- Glowing forest spores -->
      <circle cx="28" cy="26" r="3" fill="#d9ff99" opacity="0.8"/>
      <circle cx="90" cy="20" r="2.6" fill="#d9ff99" opacity="0.75"/>
      <circle cx="84" cy="36" r="1.8" fill="#b4f58c" opacity="0.85"/>
      <!-- Fawn silhouette -->
      <path d="M42 68L46 46L74 44L82 68H75L70 54L54 55L49 68Z" fill="#59995a"/>
      <path d="M48 48L54 28L66 28L62 46Z" fill="#6ab067"/>
      <ellipse cx="59" cy="27" rx="9" ry="7" fill="#7ec478"/>
      <!-- Leafy ears & sprout antlers -->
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
      <!-- Radiant forest shield -->
      <path d="M60 11L86 23V43C86 58 74 66 60 72C46 66 34 58 34 43V23Z" fill="#1e5e39" stroke="#d8b86a" stroke-width="2.5"/>
      <path d="M60 17L80 26V42C80 54 70 60 60 65C50 60 40 54 40 42V26Z" fill="#2d7d4d"/>
      <!-- Carved bough & thorns -->
      <path d="M60 22V61M47 36L60 28L73 36M46 48L60 40L74 48" fill="none" stroke="#e8f7d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="60" cy="22" r="3.4" fill="#f0c85b"/>
      <path d="M24 44L34 40M96 44L86 40M26 56L36 52M94 56L84 52" stroke="#85cf7c" stroke-width="2.2" stroke-linecap="round"/>
    `,
    bloom: `
      <circle cx="60" cy="40" r="28" fill="#9de88b" opacity="0.18"/>
      <!-- Vines curling behind -->
      <path d="M24 62C36 48 48 48 60 40C72 32 84 32 96 18" fill="none" stroke="#2d7d4d" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Radiant 6-petal blossom -->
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
      <!-- Sunlit halo -->
      <circle cx="60" cy="30" r="20" fill="#d9ff9c" opacity="0.2"/>
      <!-- Antler crown -->
      <path d="M50 32L36 16M42 23L30 22M46 27L42 12M70 32L84 16M78 23L90 22M74 27L78 12" stroke="#f2cf6d" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Noble stag bust -->
      <path d="M38 72L44 46L60 36L76 46L82 72Z" fill="#1f5e39"/>
      <path d="M48 44L60 30L72 44L60 58Z" fill="#2e7d4f"/>
      <polygon points="60,57 54,48 66,48" fill="#e8f5d6"/>
      <circle cx="55" cy="42" r="2.1" fill="#fff7d1"/>
      <circle cx="65" cy="42" r="2.1" fill="#fff7d1"/>
      <polygon points="60,24 64,31 60,35 56,31" fill="#ffe68c"/>
    `,
    hermit: `
      <ellipse cx="60" cy="70" rx="30" ry="5" fill="#0b2336" opacity="0.6"/>
      <!-- Spiral tidestone shell -->
      <path d="M34 62C30 38 44 20 66 20C84 20 94 34 90 52C88 60 80 64 70 64Z" fill="#2b6e94" stroke="#b3e2f7" stroke-width="1.8"/>
      <path d="M52 54C48 40 56 30 68 30C77 30 82 38 79 47C77 52 71 54 66 52C62 50 61 45 64 42" fill="none" stroke="#9ad9f5" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Armored claws & glowing eyes -->
      <path d="M36 62C24 60 18 52 24 44C28 48 32 50 38 52Z" fill="#e07b42"/>
      <path d="M44 64C34 68 28 66 24 62" stroke="#e07b42" stroke-width="3" stroke-linecap="round"/>
      <circle cx="44" cy="54" r="2.4" fill="#fff6c7"/>
      <circle cx="52" cy="54" r="2.4" fill="#fff6c7"/>
      <circle cx="44" cy="54" r="1" fill="#102536"/>
      <circle cx="52" cy="54" r="1" fill="#102536"/>
    `,
    skimmer: `
      <!-- Cresting wave foam -->
      <path d="M12 60Q32 48 52 58T92 56T112 52" fill="none" stroke="#a6e3ff" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>
      <!-- Winged flying fish / sea skimmer -->
      <path d="M24 42L60 28L96 42L62 50Z" fill="#46a3d4" stroke="#d9f5ff" stroke-width="1.4"/>
      <path d="M48 34L66 13L64 36Z" fill="#f2bf4c"/>
      <path d="M52 46L64 60L62 46Z" fill="#245e82"/>
      <path d="M30 42L14 52L26 49L18 35Z" fill="#205273"/>
      <circle cx="78" cy="40" r="2.4" fill="#fff9e0"/>
      <circle cx="78.8" cy="40" r="1.1" fill="#0f2536"/>
      <circle cx="96" cy="30" r="2" fill="#d4f4ff"/>
      <circle cx="104" cy="36" r="1.4" fill="#d4f4ff"/>
    `,
    mend: `
      <circle cx="60" cy="42" r="26" fill="#82dcff" opacity="0.2"/>
      <!-- Concentric healing ripples -->
      <ellipse cx="60" cy="65" rx="34" ry="7" fill="none" stroke="#9be4ff" stroke-width="1.6" opacity="0.7"/>
      <ellipse cx="60" cy="65" rx="20" ry="4" fill="none" stroke="#d9f6ff" stroke-width="1.4" opacity="0.85"/>
      <!-- Luminous water drop -->
      <path d="M60 12C60 12 82 33 82 47A22 22 0 0 1 38 47C38 33 60 12 60 12Z" fill="#3a92c4" stroke="#d4f4ff" stroke-width="2"/>
      <path d="M60 28V56M46 42H74" stroke="#fff9eb" stroke-width="5.2" stroke-linecap="round"/>
      <circle cx="34" cy="24" r="2.2" fill="#d9f6ff"/>
      <circle cx="88" cy="28" r="2.6" fill="#ffe699"/>
    `,
    weaver: `
      <!-- Sea-rune halo -->
      <circle cx="60" cy="41" r="24" fill="none" stroke="#85d7fa" stroke-width="2.4" stroke-dasharray="6 4"/>
      <!-- Flowing kelp ribbons -->
      <path d="M22 46C34 26 48 56 60 38C72 20 86 52 98 34" fill="none" stroke="#4cc2b8" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M26 54C40 38 52 60 64 44C76 30 88 54 96 42" fill="none" stroke="#a6f2e8" stroke-width="2" stroke-linecap="round"/>
      <!-- Luminous pearl & spirits -->
      <circle cx="60" cy="24" r="6.5" fill="#f7cf63" stroke="#fff8db" stroke-width="1.5"/>
      <circle cx="60" cy="58" r="5.5" fill="#2c7ca8" stroke="#bfeaff" stroke-width="1.4"/>
      <circle cx="60" cy="41" r="4" fill="#fff9e8"/>
    `,
    undertow: `
      <!-- Crashing tidal vortex -->
      <path d="M10 34C28 14 48 16 64 34C80 52 96 50 110 30" fill="none" stroke="#66c3ed" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M10 50C28 30 48 32 64 50C80 68 96 66 110 46" fill="none" stroke="#307ca8" stroke-width="6" stroke-linecap="round"/>
      <path d="M16 32C32 16 48 18 62 32" fill="none" stroke="#e3f8ff" stroke-width="2" stroke-linecap="round"/>
      <path d="M68 48C82 62 96 60 106 46" fill="none" stroke="#e3f8ff" stroke-width="2" stroke-linecap="round"/>
      <circle cx="78" cy="24" r="4.5" fill="#f5c95d"/>
      <circle cx="38" cy="58" r="3.5" fill="#d6f4ff"/>
      <circle cx="96" cy="22" r="2.2" fill="#d6f4ff"/>
    `,
    golem: `
      <ellipse cx="60" cy="71" rx="28" ry="5" fill="#1c1209" opacity="0.6"/>
      <!-- Stacked basalt body -->
      <polygon points="34,68 40,42 80,42 86,68" fill="#7d582e" stroke="#2e1e0f" stroke-width="1.8"/>
      <polygon points="40,42 46,18 74,18 80,42" fill="#9c703c" stroke="#2e1e0f" stroke-width="1.8"/>
      <polygon points="46,18 74,18 68,28 52,28" fill="#e6c48a" opacity="0.35"/>
      <!-- Glowing rune eyes & chest core -->
      <rect x="49" y="28" width="7" height="5" rx="1.5" fill="#ffcf5c"/>
      <rect x="64" y="28" width="7" height="5" rx="1.5" fill="#ffcf5c"/>
      <polygon points="60,46 67,55 60,64 53,55" fill="#f2b249"/>
      <path d="M26 56L36 46M94 56L84 46" stroke="#8a6133" stroke-width="6" stroke-linecap="round"/>
    `,
    slam: `
      <!-- Shockwave rings -->
      <ellipse cx="60" cy="64" rx="44" ry="10" fill="none" stroke="#f2c46d" stroke-width="2.2" opacity="0.8"/>
      <ellipse cx="60" cy="64" rx="28" ry="6" fill="#ffcf70" opacity="0.35"/>
      <!-- Crashing monolith fist / boulder -->
      <polygon points="42,12 78,12 88,36 74,58 46,58 32,36" fill="#966936" stroke="#2e1d0d" stroke-width="2"/>
      <polygon points="42,12 78,12 68,28 52,28" fill="#f0d29c" opacity="0.4"/>
      <path d="M46 38L58 44L72 34" fill="none" stroke="#ffd87a" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Flying shards -->
      <polygon points="20,48 28,44 25,54" fill="#c99552"/>
      <polygon points="96,46 104,50 94,55" fill="#c99552"/>
      <polygon points="28,28 34,24 32,32" fill="#f2ca7e"/>
    `,
    sentinel: `
      <ellipse cx="60" cy="72" rx="30" ry="5" fill="#1c1209" opacity="0.6"/>
      <!-- Towering basalt monolith -->
      <polygon points="60,10 86,26 80,68 40,68 34,26" fill="#825a2c" stroke="#2b1b0c" stroke-width="2"/>
      <polygon points="60,10 86,26 60,34 34,26" fill="#e6c387" opacity="0.35"/>
      <path d="M60 34V68" stroke="#f5d9a4" stroke-width="2" opacity="0.45"/>
      <!-- Glowing visor & ward seal -->
      <rect x="46" y="29" width="28" height="6" rx="3" fill="#2b1b0c"/>
      <rect x="50" y="30.5" width="20" height="3" rx="1.5" fill="#ffd25e"/>
      <polygon points="60,44 70,52 60,60 50,52" fill="none" stroke="#f2c466" stroke-width="2.2"/>
    `,
    titan: `
      <ellipse cx="60" cy="72" rx="34" ry="5" fill="#1a1007" opacity="0.65"/>
      <!-- Massive kiln-forged shoulders -->
      <path d="M22 68L28 28L46 16H74L92 28L98 68Z" fill="#784f23" stroke="#2b1a0a" stroke-width="2"/>
      <path d="M36 22H84L78 68H42Z" fill="#9c6a33"/>
      <!-- Glowing furnace core -->
      <polygon points="60,26 74,44 60,62 46,44" fill="#e65825" stroke="#ffd478" stroke-width="2"/>
      <polygon points="60,33 67,44 60,55 53,44" fill="#ffe180"/>
      <rect x="48" y="18" width="8" height="4" rx="1" fill="#ffd25e"/>
      <rect x="64" y="18" width="8" height="4" rx="1" fill="#ffd25e"/>
    `,
    ram: `
      <ellipse cx="60" cy="71" rx="34" ry="5" fill="#1a1007" opacity="0.6"/>
      <!-- Dust cloud behind charge -->
      <circle cx="24" cy="60" r="9" fill="#e6c48c" opacity="0.3"/>
      <circle cx="96" cy="60" r="9" fill="#e6c48c" opacity="0.3"/>
      <!-- Charging stone ram head -->
      <polygon points="34,56 44,22 76,22 86,56 68,66 52,66" fill="#8f6230" stroke="#2b1b0c" stroke-width="2"/>
      <polygon points="44,22 76,22 68,36 52,36" fill="#e8c88e" opacity="0.3"/>
      <!-- Sweeping golden spiral horns -->
      <path d="M44 25C22 18 16 38 28 48C35 52 40 46 37 40" fill="none" stroke="#f0be54" stroke-width="6" stroke-linecap="round"/>
      <path d="M76 25C98 18 104 38 92 48C85 52 80 46 83 40" fill="none" stroke="#f0be54" stroke-width="6" stroke-linecap="round"/>
      <circle cx="52" cy="42" r="2.8" fill="#fff5cc"/>
      <circle cx="68" cy="42" r="2.8" fill="#fff5cc"/>
      <path d="M54 56H66" stroke="#2b1b0c" stroke-width="2.6" stroke-linecap="round"/>
    `,
  };

  return `<svg class="card-art-svg" viewBox="0 0 120 82" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${backdrop}
    ${scenes[card.art] || scenes.spark}
    <rect x="1" y="1" width="118" height="80" rx="5" fill="none" stroke="rgba(255,244,218,0.28)" stroke-width="1.2"/>
  </svg>`;
}
