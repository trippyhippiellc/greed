/*R14F00*/

    woodTop: '#6b3f1d', woodMid: '#55301a', woodBot: '#2f180b', grainDark: '#1f0d05', grainLight: '#b98046',
    lamp: '#ffd28a', lampA: 0.42, innerTop: '#4e2c15', innerBot: '#28140a', accent: '#ffd166', accentStrong: '#a86200',
    glow: '#ffd08c', rim: 'brass', wax: ['#fff0e2', '#f0b8b4', '#a85e6a'],
    flame: ['#ffe2a6', '#d97c2e', '#ffb660', '#c45c1e', '#f08a3a', '#a84014', '#fff5d2', '#ffc274']
  },
  'theme-bubblegum': {
    woodTop: '#66321f', woodMid: '#512619', woodBot: '#2c130c', grainDark: '#1d0a07', grainLight: '#c28070',
    lamp: '#ffb3c2', lampA: 0.36, innerTop: '#4a2418', innerBot: '#27100c', accent: '#ff8fbf', accentStrong: '#b51f68',
    glow: '#ffa6c2', rim: 'roseBrass', wax: ['#ffe6f2', '#ee9cc8', '#a04078'],
    flame: ['#ffd6e2', '#d8607e', '#ffa2be', '#c44668', '#f07c9e', '#a62e52', '#fff0f6', '#ffb8cc']
  },
  'theme-mint': {
    woodTop: '#5c4326', woodMid: '#49341d', woodBot: '#281a0c', grainDark: '#1a1107', grainLight: '#c2a878',
    lamp: '#b8f0dc', lampA: 0.34, innerTop: '#3d3320', innerBot: '#1f170c', accent: '#52d6b4', accentStrong: '#0b7a63',
    glow: '#a8f2d6', rim: 'gold', wax: ['#e6fff4', '#98dcc4', '#3f8672'],
    flame: ['#dcfff2', '#4fcaa8', '#a8f2d8', '#2fa888', '#6ee0be', '#187a62', '#f2fff8', '#c2ffe8']
  },
  'theme-sunset': {
    woodTop: '#70401c', woodMid: '#5c2f14', woodBot: '#331608', grainDark: '#200c04', grainLight: '#d99a58',
    lamp: '#ffa860', lampA: 0.44, innerTop: '#52301a', innerBot: '#2a1408', accent: '#ff9d5c', accentStrong: '#b8430c',
    glow: '#ffb26c', rim: 'copper', wax: ['#fff0d6', '#f2b47e', '#a85e30'],
    flame: ['#ffd896', '#d97a30', '#ffac64', '#c45a20', '#f48c42', '#a84416', '#fff4d4', '#ffc27c']
  },
  'theme-midnight': {
    woodTop: '#3a2a2a', woodMid: '#2c1e20', woodBot: '#150e10', grainDark: '#0c0708', grainLight: '#8c7c8c',
    lamp: '#a8b2ff', lampA: 0.34, innerTop: '#2c2026', innerBot: '#150e13', accent: '#a58bff', accentStrong: '#5536c9',
    glow: '#b4b8ff', rim: 'darkBronze', wax: ['#eae8ff', '#a29adc', '#514c8c'],
    flame: ['#dde2ff', '#7076da', '#aeb6ff', '#545abf', '#868eee', '#3c4094', '#f1f3ff', '#c4caff']
  },
  'gold-theme-royal': {
    woodTop: '#7d5018', woodMid: '#5c3810', woodBot: '#2a1806', grainDark: '#190c03', grainLight: '#ffd98a',
    lamp: '#ffe08a', lampA: 0.44, innerTop: '#6e4514', innerBot: '#2c1806', accent: '#ffd45c', accentStrong: '#a86a00',
    glow: '#ffe3a0', surface: 'gilded', rim: 'royalGold', wax: ['#ffeeb0', '#e7b64a', '#9a6516'],
    flame: ['#ffd066', '#d6802a', '#ffaa3c', '#c45a1c', '#f67a22', '#a63a12', '#fff4b6', '#ffba5a']
  },
  'gold-theme-ruby': {
    woodTop: '#6e1422', woodMid: '#490c17', woodBot: '#1e0509', grainDark: '#100204', grainLight: '#e0707e',
    lamp: '#ff7a86', lampA: 0.4, innerTop: '#5c1424', innerBot: '#22060b', accent: '#ff4d6a', accentStrong: '#a31030',
    glow: '#ff8f9c', surface: 'ruby', rim: 'roseBrass', wax: ['#ffdde4', '#e87a8c', '#972a3e'],
    flame: ['#ff9a92', '#d23a48', '#ff6676', '#b62438', '#e83c58', '#96102a', '#ffe6de', '#ff9a9a']
  },
  'gold-theme-emerald': {
    woodTop: '#156048', woodMid: '#0d4233', woodBot: '#051e17', grainDark: '#020f0b', grainLight: '#84e6c0',
    lamp: '#92f2c8', lampA: 0.4, innerTop: '#13523f', innerBot: '#06201a', accent: '#52e0aa', accentStrong: '#0b7a55',
    glow: '#92f6cc', surface: 'jade', rim: 'darkBronze', wax: ['#e2ffec', '#8ee2b4', '#2f7d5c'],
    flame: ['#a8ffd0', '#26b882', '#66f0b4', '#149468', '#3cd69a', '#0a7052', '#e6fff0', '#9cffc4']
  }
};

const METALS = {
  brass: { hi: '#fff4c4', l: '#f0c862', m: '#bb8434', d: '#6b4316', e: '#382006' },
  copper: { hi: '#ffe0c2', l: '#ee9a5e', m: '#bc6129', d: '#74300f', e: '#371606' },
  iron: { hi: '#c8cdd2', l: '#8b949c', m: '#565e66', d: '#2a3036', e: '#111417' },
  steel: { hi: '#ffffff', l: '#cfdbe2', m: '#8a9da9', d: '#46545f', e: '#1f2930' },
  gold: { hi: '#fff8cf', l: '#ffdc6a', m: '#e8a622', d: '#8f530b', e: '#4c2a04' },
  licorice: { hi: '#9674aa', l: '#5c3c6c', m: '#33203c', d: '#1b0f22', e: '#0c0611' },
  royalGold: { hi: '#fffbe2', l: '#ffe27a', m: '#eeb32a', d: '#9a5d0a', e: '#4f2c03' },
  roseBrass: { hi: '#ffe6d8', l: '#f2ab90', m: '#c06f58', d: '#74382a', e: '#3a1912' },
  darkBronze: { hi: '#f8d69c', l: '#c08b4c', m: '#7a5128', d: '#3d2610', e: '#1a0e05' }
};

const METALS_RGB = {};
(function () {
  for (const name in METALS) {
    const m = METALS[name], out = {};
    for (const k in m) out[k] = hex(m[k]) || [128, 128, 128];
    METALS_RGB[name] = out;
  }
})();

const DEFAULTS = { dot: 'dot-lime', sweeper: 'sweeper-licorice', coin: 'coin-drop', theme: 'theme-candy', trail: 'trail-none' };
const SWEEPER_KIND = { rope: 0, cane: 1, worm: 2, mint: 3, swirl: 4, taffy: 5, gold: 6 };
const COIN_KIND = { drop: 0, lemon: 1, wrapped: 2, sprinkles: 3, cherry: 4 };
const TRAIL_MODE = { none: 0, sparkle: 1, goo: 2, bubbles: 3, fizz: 4 };
const DOT_DEFAULT = { m: [141, 255, 58], l: [230, 255, 194], d: [60, 154, 18], g: [196, 255, 107], chew: 1, gloss: 0.95, grain: 0.08 };
const COIN_DEFAULT = { m: [255, 224, 102], l: [255, 255, 255], d: [255, 159, 28], g: [255, 246, 176] };
const TRAIL_DEFAULT = { m: [255, 224, 102], l: [255, 255, 255], d: [255, 159, 28], g: [255, 246, 176] };
const COIN_FALLBACK = [
  ['#ff9f1c', '#fff0a8', '#c25e00'], ['#ffe14a', '#fffbd1', '#c79a00'], ['#b06bff', '#f1dcff', '#5f2bb8'],
  ['#ff6fb5', '#fff6fb', '#a82a6b'], ['#e01b3f', '#ff9bb0', '#7d0a24']
];
const TRAIL_FALLBACK = [
  ['#e8d9b0', '#ffffff', '#7a6a4a'], ['#ffe066', '#ffffff', '#ff9f1c'], ['#9cff4f', '#e9ffc4', '#3d8a1e'],
  ['#7fe9ff', '#e8fbff', '#2a8fc0'], ['#ff7ad9', '#fff0fa', '#a02b8a']
];

function themeKnown(id) { return typeof id === 'string' && !!THEMES[id]; }

function themePalette(id) {
  const e = THEMES[id] || THEMES['theme-candy'];
  const col = (v, fb) => hex(v) || fb;
  const fl = Array.isArray(e.flame) ? e.flame.map((c) => hex(c) || [255, 255, 255]) : null;
  const wx = Array.isArray(e.wax) ? e.wax.map((c) => hex(c) || [255, 255, 255]) : null;
  return {
    key: THEMES[id] ? id : 'theme-candy',
    woodTop: col(e.woodTop, [107, 63, 29]), woodMid: col(e.woodMid, [85, 48, 26]), woodBot: col(e.woodBot, [47, 24, 11]),
    grainDark: col(e.grainDark, [31, 13, 5]), grainLight: col(e.grainLight, [185, 128, 70]),
    lamp: col(e.lamp, [255, 210, 138]), lampA: Number(e.lampA) || 0.4,

/*R14F02*/

/*R14F03*/

/*R14F04*/

/*R14F05*/

/*R14F06*/

/*R14F07*/

/*R14F08*/

/*R14F09*/

/*R14F10*/

/*R14F11*/

/*R14F12*/

/*R14F13*/

/*R14F14*/

/*R14F15*/

/*R14F16*/

/*R14F17*/

/*R14F18*/

/*R14F19*/

/*R14F20*/

/*R14F21*/

/*R14F22*/

/*R14F23*/

/*R14F24*/

