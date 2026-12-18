/**
 * Ember Duel — Card catalog, suits, and hand-crafted inline SVG art.
 * Four elemental suits: flame, leaf, wave, stone.
 */

export const SUITS = {
  flame: {
    id: 'flame',
    label: 'Flame',
    ink: '#c94326',
    tint: '#fae5de',
    border: '#df9987',
  },
  leaf: {
    id: 'leaf',
    label: 'Leaf',
    ink: '#297246',
    tint: '#e1f0e6',
    border: '#93c3a4',
  },
  wave: {
    id: 'wave',
    label: 'Wave',
    ink: '#245e82',
    tint: '#dfedf5',
    border: '#8db4cc',
  },
  stone: {
    id: 'stone',
    label: 'Stone',
    ink: '#8c6026',
    tint: '#f2e8d7',
    border: '#ccb289',
  },
};

export const RARITIES = {
  common: { id: 'common', label: 'Common' },
  uncommon: { id: 'uncommon', label: 'Uncommon' },
  rare: { id: 'rare', label: 'Rare' },
};

/**
 * 18 distinct cards forming a balanced duel deck.
 * Spells use `effect` objects; creatures have `atk`, `hp`, and optional `traits` ('swift' | 'ward').
 */
export const CARD_CATALOG = [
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
    text: 'Swift. Attacks the turn it enters.',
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
    id: 'moss-beetle',
    name: 'Moss Beetle',
    suit: 'leaf',
    rarity: 'common',
    type: 'creature',
    cost: 1,
    atk: 1,
    hp: 3,
    traits: ['ward'],
    text: 'Ward. Protects your life total.',
    art: 'beetle',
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
    id: 'ember-drake',
    name: 'Ember Drake',
    suit: 'flame',
    rarity: 'rare',
    type: 'creature',
    cost: 3,
    atk: 4,
    hp: 3,
    traits: ['swift'],
    text: 'Swift. Strikes immediately.',
    art: 'drake',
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
    id: 'grove-stag',
    name: 'Grove Stag',
    suit: 'leaf',
    rarity: 'rare',
    type: 'creature',
    cost: 3,
    atk: 4,
    hp: 4,
    traits: [],
    text: 'Swift hooves, steady antlers.',
    art: 'stag',
  },
  {
    id: 'undertow',
    name: 'Undertow',
    suit: 'wave',
    rarity: 'uncommon',
    type: 'spell',
    cost: 3,
    effect: { kind: 'damage-all-creatures', amount: 2 },
    text: 'Deal 2 damage to all enemy creatures.',
    art: 'undertow',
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
    id: 'sunfire-crest',
    name: 'Sunfire Crest',
    suit: 'flame',
    rarity: 'rare',
    type: 'spell',
    cost: 4,
    effect: { kind: 'damage-any', amount: 5 },
    text: 'Deal 5 damage to any enemy.',
    art: 'sunfire',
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
 * Small crisp 16x16 inline SVG suit glyph.
 */
export function suitGlyphSvg(suitId, size = 14) {
  const s = SUITS[suitId] || SUITS.flame;
  const shapes = {
    flame: '<path d="M8 1.5C8 1.5 12.8 5.4 12.8 9.6A4.8 4.8 0 0 1 3.2 9.6C3.2 7.2 4.6 5.2 6 3.8C6 5.4 6.9 6.2 7.5 6.2C7.2 4.4 7.5 2.7 8 1.5Z" fill="currentColor"/>',
    leaf: '<path d="M13.2 2.8C8.4 2.8 3.4 5.5 3.2 12.2C9.8 12.2 13.2 8.2 13.2 2.8Z" fill="currentColor"/><path d="M3.2 12.2L9.5 6.3" stroke="#f6efe0" stroke-width="1.4" stroke-linecap="round"/>',
    wave: '<path d="M2 10.6C3.6 8.4 5.4 8.4 7 10.2C8.6 12 10.6 12 14 9.2C12.8 6 10.4 4 7.6 4C4.6 4 2.6 6.4 2 10.6Z" fill="currentColor"/>',
    stone: '<polygon points="8,1.8 13.4,5.4 11.8,13 4.2,13 2.6,5.4" fill="currentColor"/><polygon points="8,1.8 13.4,5.4 8,7.4 2.6,5.4" fill="rgba(255,255,255,0.22)"/>',
  };
  return `<svg class="suit-svg" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true" style="color:${s.ink}">${shapes[suitId] || shapes.flame}</svg>`;
}

/**
 * Clean 16x16 UI line icons (no emoji anywhere).
 */
export function uiIconSvg(name, size = 16) {
  const paths = {
    ember: '<path d="M8 1.6C10.8 4.5 12.6 7 12.6 9.8A4.6 4.6 0 1 1 3.4 9.8C3.4 7 5.2 4.5 8 1.6Z" fill="currentColor"/>',
    sword: '<path d="M12.8 2.4L6.4 8.8M4.6 7L9 11.4M3.2 12.8L6.2 9.8M10.4 2.4H13.6V5.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    shield: '<path d="M8 2L13 4.2V8.2C13 11.2 10.8 13.4 8 14.4C5.2 13.4 3 11.2 3 8.2V4.2L8 2Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    heart: '<path d="M8 13.6C8 13.6 2.4 10 2.4 6.1A3.1 3.1 0 0 1 8 4.3A3.1 3.1 0 0 1 13.6 6.1C13.6 10 8 13.6 8 13.6Z" fill="currentColor"/>',
    bolt: '<path d="M9.2 1.8L3.6 8.8H7.8L6.8 14.2L12.4 7.2H8.2L9.2 1.8Z" fill="currentColor"/>',
    soundOn: '<path d="M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.8 5.6C12.8 6.8 12.8 9.2 11.8 10.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    soundOff: '<path d="M3 6.2H5.8L9.6 3.2V12.8L5.8 9.8H3V6.2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.6 6L14.4 10M14.4 6L11.6 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    help: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6.4 6.2A1.7 1.7 0 1 1 8.8 7.8C8.2 8.2 8 8.6 8 9.3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="11.6" r="0.8" fill="currentColor"/>',
    deck: '<rect x="3.2" y="2.4" width="8" height="10.4" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.6 14H12.2A1.2 1.2 0 0 0 13.4 12.8V5.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  };
  return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true">${paths[name] || ''}</svg>`;
}

/**
 * Hand-crafted botanical/alchemical print-style SVG illustrations for each card.
 */
export function cardArtSvg(card) {
  const s = SUITS[card.suit] || SUITS.flame;
  const fg = s.ink;
  const bg = s.tint;
  const accent = '#1e1b18';
  const warm = '#e5a632';

  const motifs = {
    fox: `
      <circle cx="48" cy="34" r="22" fill="${fg}" opacity="0.14"/>
      <path d="M28 48L36 22L48 31L60 22L68 48L48 56Z" fill="${fg}"/>
      <path d="M36 22L42 35L31 38Z" fill="${warm}" opacity="0.7"/>
      <path d="M60 22L54 35L65 38Z" fill="${warm}" opacity="0.7"/>
      <polygon points="48,56 41,45 55,45" fill="#f6efe0"/>
      <circle cx="42" cy="40" r="2.2" fill="#f6efe0"/>
      <circle cx="54" cy="40" r="2.2" fill="#f6efe0"/>
      <circle cx="48" cy="48" r="2.5" fill="${accent}"/>
    `,
    spark: `
      <circle cx="48" cy="34" r="20" fill="${warm}" opacity="0.22"/>
      <path d="M48 10L54 27L72 34L54 41L48 58L42 41L24 34L42 27Z" fill="${fg}"/>
      <circle cx="48" cy="34" r="6" fill="#f6efe0"/>
      <circle cx="66" cy="18" r="3" fill="${warm}"/>
      <circle cx="30" cy="49" r="2.5" fill="${warm}"/>
    `,
    beetle: `
      <ellipse cx="48" cy="36" rx="18" ry="20" fill="${fg}"/>
      <path d="M48 16V56" stroke="#f6efe0" stroke-width="2"/>
      <path d="M36 24C42 28 54 28 60 24" fill="none" stroke="#f6efe0" stroke-width="2"/>
      <path d="M40 16L34 10M56 16L62 10M30 30L22 26M66 30L74 26M30 42L22 46M66 42L74 46" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="41" cy="38" r="3" fill="${warm}" opacity="0.8"/>
      <circle cx="55" cy="38" r="3" fill="${warm}" opacity="0.8"/>
    `,
    skimmer: `
      <path d="M18 46C30 39 42 52 54 44C64 38 72 44 78 40" fill="none" stroke="${fg}" stroke-width="2.5" stroke-linecap="round" opacity="0.45"/>
      <path d="M26 32L52 22L72 32L50 38Z" fill="${fg}"/>
      <path d="M44 26L56 13L54 28Z" fill="${warm}"/>
      <path d="M30 33L18 39L28 38Z" fill="${accent}" opacity="0.7"/>
      <circle cx="60" cy="30" r="2" fill="#f6efe0"/>
    `,
    hound: `
      <path d="M24 52L34 26L44 16L50 28L66 26L72 34L62 42L58 52Z" fill="${fg}"/>
      <path d="M34 26L24 18L30 34Z" fill="${warm}"/>
      <circle cx="54" cy="32" r="2.4" fill="#f6efe0"/>
      <path d="M62 36L68 35" stroke="#f6efe0" stroke-width="2" stroke-linecap="round"/>
      <path d="M26 52H68" stroke="${accent}" stroke-width="2" opacity="0.25"/>
    `,
    warden: `
      <path d="M48 11L68 22V39C68 50 58 57 48 61C38 57 28 50 28 39V22Z" fill="${fg}"/>
      <path d="M48 17L62 25V38C62 46 55 51 48 54C41 51 34 46 34 38V25Z" fill="#f6efe0" opacity="0.22"/>
      <path d="M48 21V51M38 33L48 27L58 33M39 43L48 37L57 43" fill="none" stroke="#f6efe0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    golem: `
      <polygon points="34,18 62,18 70,34 62,54 34,54 26,34" fill="${fg}"/>
      <polygon points="34,18 62,18 56,30 40,30" fill="#f6efe0" opacity="0.22"/>
      <rect x="38" y="31" width="6" height="5" rx="1" fill="${warm}"/>
      <rect x="52" y="31" width="6" height="5" rx="1" fill="${warm}"/>
      <path d="M38 44H58" stroke="#f6efe0" stroke-width="2.4" stroke-linecap="round"/>
    `,
    mend: `
      <path d="M48 12C48 12 66 29 66 41A18 18 0 0 1 30 41C30 29 48 12 48 12Z" fill="${fg}"/>
      <path d="M48 27V47M38 37H58" stroke="#f6efe0" stroke-width="4" stroke-linecap="round"/>
    `,
    lance: `
      <path d="M22 52L70 14" stroke="${accent}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M74 11L58 17L66 27Z" fill="${fg}"/>
      <path d="M54 20C44 22 39 29 36 39C46 37 54 31 54 20Z" fill="${warm}"/>
      <circle cx="28" cy="47" r="4" fill="${fg}"/>
    `,
    bloom: `
      <circle cx="48" cy="34" r="8" fill="${warm}"/>
      <ellipse cx="48" cy="18" rx="6" ry="10" fill="${fg}"/>
      <ellipse cx="48" cy="50" rx="6" ry="10" fill="${fg}"/>
      <ellipse cx="32" cy="34" rx="10" ry="6" fill="${fg}"/>
      <ellipse cx="64" cy="34" rx="10" ry="6" fill="${fg}"/>
      <circle cx="48" cy="34" r="5" fill="#f6efe0"/>
    `,
    sentinel: `
      <polygon points="48,10 68,24 64,56 32,56 28,24" fill="${fg}"/>
      <polygon points="48,10 68,24 48,30 28,24" fill="#f6efe0" opacity="0.25"/>
      <path d="M48 30V56" stroke="#f6efe0" stroke-width="2" opacity="0.45"/>
      <rect x="41" y="25" width="14" height="4" rx="1.5" fill="${warm}"/>
    `,
    drake: `
      <path d="M18 32C28 18 42 18 48 28C54 18 68 18 78 32C66 34 58 40 48 54C38 40 30 34 18 32Z" fill="${fg}"/>
      <path d="M48 16L54 32L48 44L42 32Z" fill="${warm}"/>
      <circle cx="45" cy="27" r="1.8" fill="#f6efe0"/>
      <circle cx="51" cy="27" r="1.8" fill="#f6efe0"/>
    `,
    weaver: `
      <circle cx="48" cy="34" r="19" fill="none" stroke="${fg}" stroke-width="3"/>
      <path d="M29 36C36 26 44 44 51 34C57 25 63 36 67 32" fill="none" stroke="${fg}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="48" cy="22" r="4.5" fill="${warm}"/>
      <circle cx="48" cy="46" r="4.5" fill="${fg}"/>
    `,
    stag: `
      <path d="M48 54L36 32L48 26L60 32Z" fill="${fg}"/>
      <path d="M42 28L34 16M38 22L28 20M54 28L62 16M58 22L68 20" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="44" cy="36" r="2" fill="#f6efe0"/>
      <circle cx="52" cy="36" r="2" fill="#f6efe0"/>
      <polygon points="48,52 44,44 52,44" fill="${warm}"/>
    `,
    undertow: `
      <path d="M18 28C28 18 40 18 50 28C60 38 70 38 78 28" fill="none" stroke="${fg}" stroke-width="4" stroke-linecap="round"/>
      <path d="M18 42C28 32 40 32 50 42C60 52 70 52 78 42" fill="none" stroke="${fg}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
      <circle cx="62" cy="22" r="4" fill="${warm}"/>
      <circle cx="34" cy="48" r="3" fill="${warm}"/>
    `,
    titan: `
      <rect x="28" y="16" width="40" height="38" rx="6" fill="${fg}"/>
      <path d="M28 28H68M48 16V54" stroke="#f6efe0" stroke-width="2" opacity="0.35"/>
      <polygon points="48,20 58,34 48,48 38,34" fill="${warm}"/>
      <circle cx="48" cy="34" r="4" fill="${accent}"/>
    `,
    sunfire: `
      <circle cx="48" cy="34" r="14" fill="${fg}"/>
      <circle cx="48" cy="34" r="7" fill="${warm}"/>
      <path d="M48 8V16M48 52V60M22 34H30M66 34H74M30 16L36 22M60 46L66 52M66 16L60 22M36 46L30 52" stroke="${fg}" stroke-width="3" stroke-linecap="round"/>
    `,
    ram: `
      <polygon points="24,44 38,20 58,20 72,44 58,54 38,54" fill="${fg}"/>
      <path d="M36 22C24 18 20 30 28 35M60 22C72 18 76 30 68 35" fill="none" stroke="${warm}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="42" cy="36" r="2.4" fill="#f6efe0"/>
      <circle cx="54" cy="36" r="2.4" fill="#f6efe0"/>
    `,
  };

  return `<svg class="card-art-svg" viewBox="0 0 96 68" aria-hidden="true">
    <rect x="0" y="0" width="96" height="68" rx="6" fill="${bg}"/>
    <rect x="3" y="3" width="90" height="62" rx="4" fill="none" stroke="${s.border}" stroke-width="1" stroke-dasharray="2 2" opacity="0.7"/>
    ${motifs[card.art] || motifs.spark}
  </svg>`;
}
