// GREED — cosmetics.js (owner: Agent 2). Plain ES module, no dependencies.
//
// Shop catalog for round 2. Look only: nothing here changes the game rules.
//
// Every item in ITEMS has these keys:
//   id       stable string key. Use this in saves, never the name.
//   category 'dot' | 'sweeper' | 'coin' | 'theme' | 'trail'
//   name     display name
//   desc     one-line shop text
//   price    gummies. 0 means owned from the start, or unlocked by achievement.
//   shape    render key for sweeper, coin and trail items (see the lists below).
//            Dot and theme items use colours only, so their shape is null.
//   colors   { main, light, dark, glow } as '#rrggbb'
//   flavor   real flavour of the item, e.g. 'blue raspberry'
//   texture  { finish, gloss, chew, grain }
//              finish  one word for the surface, e.g. 'glossy', 'sugared', 'metallic'
//              gloss   0..1 specular highlight strength
//              chew    0..1 gummy wobble / squash-stretch amount (0 = rigid)
//              grain   0..1 sugar, speckle or background dot density
//   unlockAchievement  optional. Achievement id from src/boards.js. When set the
//            item cannot be bought; it unlocks when that achievement is earned.
//
// Shape keys:
//   sweeper: 'rope' | 'cane' | 'worm' | 'mint' | 'swirl' | 'taffy' | 'gold'
//   coin:    'drop' | 'lemon' | 'wrapped' | 'sprinkles' | 'cherry'
//   trail:   'none' | 'sparkle' | 'goo' | 'bubbles' | 'fizz'
//
// Colour roles for a dot:  main = body, light = highlight, dark = shade, glow = halo.
// Colour roles for a theme: main = background base, light = rim highlight,
//   dark = background edge, glow = HUD accent and particle colour.
//
// API:
//   CATEGORIES                ['dot','sweeper','coin','theme','trail']
//   ITEMS                     all items, grouped by category, free default first
//   DEFAULTS                  default equipped item id per category (all free)
//   getItem(id)               item object, or null when the id is unknown
//   byCategory(category)      new array of items in that category ([] when unknown)

export const CATEGORIES = ['dot', 'sweeper', 'coin', 'theme', 'trail'];

export const DEFAULTS = {
  dot: 'dot-lime',
  sweeper: 'sweeper-licorice',
  coin: 'coin-drop',
  theme: 'theme-candy',
  trail: 'trail-none',
};

export const ITEMS = [
  // ------------------------------------------------------------------ dots
  { id: 'dot-lime', category: 'dot', name: 'Lime Goo', desc: 'Zesty lime goo with a glossy, bouncy wobble.', price: 0, shape: null,
    colors: { main: '#8dff3a', light: '#e6ffc2', dark: '#3c9a12', glow: '#c4ff6b' }, flavor: 'lime zest',
    texture: { finish: 'glossy', gloss: 0.95, chew: 1, grain: 0.08 } },
  { id: 'dot-strawberry', category: 'dot', name: 'Strawberry', desc: 'Jammy strawberry gummy with tiny seed specks.', price: 20, shape: null,
    colors: { main: '#ff3b5c', light: '#ffc2c9', dark: '#a10f2c', glow: '#ff7f95' }, flavor: 'strawberry',
    texture: { finish: 'glossy', gloss: 0.9, chew: 0.9, grain: 0.3 } },
  { id: 'dot-blue-raspberry', category: 'dot', name: 'Blue Raspberry', desc: 'Electric blue raspberry. Cool, sour and shiny.', price: 20, shape: null,
    colors: { main: '#2f8bff', light: '#bfe0ff', dark: '#0b3ea8', glow: '#6fb6ff' }, flavor: 'blue raspberry',
    texture: { finish: 'glossy', gloss: 0.92, chew: 0.9, grain: 0.12 } },
  { id: 'dot-cola', category: 'dot', name: 'Cola', desc: 'Fizzy cola brown with a warm caramel sheen.', price: 40, shape: null,
    colors: { main: '#8a4b1f', light: '#e8b07a', dark: '#3d1c08', glow: '#ffb057' }, flavor: 'cola',
    texture: { finish: 'glossy', gloss: 0.85, chew: 0.88, grain: 0.22 } },
  { id: 'dot-bubblegum', category: 'dot', name: 'Bubblegum', desc: 'Pink bubblegum goo with a sugary dusting.', price: 40, shape: null,
    colors: { main: '#ff6fb5', light: '#ffd6ea', dark: '#b0226f', glow: '#ffa3d1' }, flavor: 'bubblegum',
    texture: { finish: 'sugared', gloss: 0.6, chew: 0.95, grain: 0.38 } },
  { id: 'dot-rainbow', category: 'dot', name: 'Rainbow', desc: 'Rainbow sherbet goo that shimmers through every colour.', price: 300, shape: null,
    colors: { main: '#ff5fa2', light: '#fff27a', dark: '#7b3ff2', glow: '#7ff5ff' }, flavor: 'rainbow sherbet',
    texture: { finish: 'shimmer', gloss: 1, chew: 0.88, grain: 0.18 } },
  { id: 'dot-ghost', category: 'dot', name: 'Ghost Goo', desc: 'Translucent phantom goo. Unlocks with the Marathon achievement.', price: 0, shape: null,
    colors: { main: '#e9f1ff', light: '#ffffff', dark: '#8f9bc4', glow: '#cfe0ff' }, flavor: 'sour white grape',
    texture: { finish: 'translucent', gloss: 0.75, chew: 0.65, grain: 0.1 }, unlockAchievement: 'marathon' },

  // -------------------------------------------------------------- sweepers
  { id: 'sweeper-licorice', category: 'sweeper', name: 'Licorice Rope', desc: 'Twisted black licorice rope. Smooth, dark and chewy.', price: 0, shape: 'rope',
    colors: { main: '#3a2244', light: '#8c6aa0', dark: '#150a1c', glow: '#ff5c8a' }, flavor: 'black licorice',
    texture: { finish: 'satin', gloss: 0.55, chew: 0.7, grain: 0.05 } },
  { id: 'sweeper-cane', category: 'sweeper', name: 'Candy Cane', desc: 'Peppermint red and white stripes. Hard, glossy and sharp.', price: 30, shape: 'cane',
    colors: { main: '#ff2f55', light: '#fff6f0', dark: '#a80f2b', glow: '#ff9aad' }, flavor: 'peppermint',
    texture: { finish: 'polished', gloss: 0.92, chew: 0.2, grain: 0 } },
  { id: 'sweeper-worm', category: 'sweeper', name: 'Gummy Worm', desc: 'Sour apple and cherry gummy worm with sugary segments.', price: 30, shape: 'worm',
    colors: { main: '#5fe06a', light: '#fff27a', dark: '#b3243f', glow: '#b6ff6b' }, flavor: 'sour apple and cherry',
    texture: { finish: 'sugared', gloss: 0.5, chew: 0.95, grain: 0.75 } },
  { id: 'sweeper-mint', category: 'sweeper', name: 'Mint Twist', desc: 'Cool teal and white twisted mint with a fresh snap.', price: 60, shape: 'mint',
    colors: { main: '#2fd6b3', light: '#eafff8', dark: '#0f7a68', glow: '#7bffe0' }, flavor: 'cool mint',
    texture: { finish: 'polished', gloss: 0.85, chew: 0.25, grain: 0 } },
  { id: 'sweeper-swirl', category: 'sweeper', name: 'Lollipop Swirl', desc: 'Cherry lollipop disc with a bright candy spiral.', price: 90, shape: 'swirl',
    colors: { main: '#ff4f8b', light: '#fff1f5', dark: '#b0174a', glow: '#ffa3c4' }, flavor: 'cherry lollipop',
    texture: { finish: 'glossy', gloss: 0.95, chew: 0.15, grain: 0 } },
  { id: 'sweeper-taffy', category: 'sweeper', name: 'Taffy Stripe', desc: 'Stretchy blue raspberry taffy with a vanilla stripe.', price: 60, shape: 'taffy',
    colors: { main: '#4aa8ff', light: '#ffd1e8', dark: '#2350b8', glow: '#8fd4ff' }, flavor: 'blue raspberry taffy',
    texture: { finish: 'satin', gloss: 0.5, chew: 0.9, grain: 0.06 } },
  { id: 'sweeper-gold', category: 'sweeper', name: 'Gold Bar', desc: 'Solid gold candy bar. Unlocks with the Tier Five achievement.', price: 0, shape: 'gold',
    colors: { main: '#ffc93c', light: '#fff6c9', dark: '#a86a00', glow: '#ffe680' }, flavor: 'salted caramel',
    texture: { finish: 'metallic', gloss: 1, chew: 0.05, grain: 0 }, unlockAchievement: 'tier-five' },

  // ----------------------------------------------------------------- coins
  { id: 'coin-drop', category: 'coin', name: 'Gummy Drop', desc: 'Orange sherbet gummy drop. Soft, glossy and chewy.', price: 0, shape: 'drop',
    colors: { main: '#ff9f1c', light: '#fff0a8', dark: '#c25e00', glow: '#ffd166' }, flavor: 'orange sherbet',
    texture: { finish: 'glossy', gloss: 0.95, chew: 0.82, grain: 0.04 } },
  { id: 'coin-lemon', category: 'coin', name: 'Lemon Slice', desc: 'Tangy candied lemon slice with a sugar rim.', price: 25, shape: 'lemon',
    colors: { main: '#ffe14a', light: '#fffbd1', dark: '#c79a00', glow: '#fff17a' }, flavor: 'lemon',
    texture: { finish: 'sugared', gloss: 0.6, chew: 0.5, grain: 0.78 } },
  { id: 'coin-wrapped', category: 'coin', name: 'Wrapped Candy', desc: 'Grape sweet in a shiny twisted wrapper.', price: 25, shape: 'wrapped',
    colors: { main: '#b06bff', light: '#f1dcff', dark: '#5f2bb8', glow: '#d9a6ff' }, flavor: 'grape',
    texture: { finish: 'shiny', gloss: 0.8, chew: 0.12, grain: 0.08 } },
  { id: 'coin-sprinkles', category: 'coin', name: 'Star Sprinkles', desc: 'Vanilla frosting star with rainbow sprinkles.', price: 50, shape: 'sprinkles',
    colors: { main: '#ff6fb5', light: '#fff6fb', dark: '#a82a6b', glow: '#ffe066' }, flavor: 'vanilla birthday cake',
    texture: { finish: 'frosted', gloss: 0.42, chew: 0.4, grain: 0.92 } },
  { id: 'coin-cherry', category: 'coin', name: 'Cherry', desc: 'Glossy black cherry with a bright red shine.', price: 50, shape: 'cherry',
    colors: { main: '#e01b3f', light: '#ff9bb0', dark: '#7d0a24', glow: '#ff5c7a' }, flavor: 'black cherry',
    texture: { finish: 'glossy', gloss: 1, chew: 0.66, grain: 0 } },

  // ---------------------------------------------------------------- themes
  { id: 'theme-candy', category: 'theme', name: 'Candy Shop', desc: 'Warm berry plum with pink lights and a candy glow.', price: 0, shape: null,
    colors: { main: '#3a123f', light: '#ff7ab8', dark: '#150620', glow: '#ffd166' }, flavor: 'wild berry',
    texture: { finish: 'glossy', gloss: 0.5, chew: 0, grain: 0.25 } },
  { id: 'theme-bubblegum', category: 'theme', name: 'Bubblegum Sky', desc: 'Soft pink clouds with sunny yellow accents.', price: 60, shape: null,
    colors: { main: '#f06aa8', light: '#ffe0ef', dark: '#6d1f5c', glow: '#fff27a' }, flavor: 'bubblegum',
    texture: { finish: 'cloudy', gloss: 0.35, chew: 0, grain: 0.15 } },
  { id: 'theme-mint', category: 'theme', name: 'Mint Cream', desc: 'Cool mint green and cream with a fresh frosted rim.', price: 60, shape: null,
    colors: { main: '#36b39c', light: '#e8fff7', dark: '#11443f', glow: '#b8ffe9' }, flavor: 'mint cream',
    texture: { finish: 'frosted', gloss: 0.4, chew: 0, grain: 0.2 } },
  { id: 'theme-sunset', category: 'theme', name: 'Sunset Soda', desc: 'Orange soda sky that fades into grape dusk.', price: 80, shape: null,
    colors: { main: '#ff6a4d', light: '#ffd36b', dark: '#5a1246', glow: '#ffb347' }, flavor: 'orange cream soda',
    texture: { finish: 'warm', gloss: 0.3, chew: 0, grain: 0.1 } },
  { id: 'theme-midnight', category: 'theme', name: 'Midnight Berry', desc: 'Deep blackcurrant night with sparkling cyan stars.', price: 80, shape: null,
    colors: { main: '#1b2452', light: '#8f7bff', dark: '#070a1c', glow: '#7df9ff' }, flavor: 'blackcurrant',
    texture: { finish: 'starry', gloss: 0.45, chew: 0, grain: 0.8 } },
  { id: 'gold-theme-royal', category: 'theme', name: 'Royal Gold', desc: 'Gilded wood, polished gold rim and a warm honey candle.', price: 260, shape: null,
    colors: { main: '#7d5018', light: '#ffd45c', dark: '#2a1806', glow: '#ffe3a0' }, flavor: 'honeyed gold',
    texture: { finish: 'gilded', gloss: 0.85, chew: 0, grain: 0.3 } },
  { id: 'gold-theme-ruby', category: 'theme', name: 'Ruby Velvet', desc: 'Deep ruby velvet wood, rose brass rim and a rose candle.', price: 180, shape: null,
    colors: { main: '#6e1422', light: '#ff8f9c', dark: '#1e0509', glow: '#ff8f9c' }, flavor: 'red currant',
    texture: { finish: 'velvet', gloss: 0.55, chew: 0, grain: 0.35 } },
  { id: 'gold-theme-emerald', category: 'theme', name: 'Emerald Jade', desc: 'Jade lacquer wood, dark bronze rim and a mint candle.', price: 180, shape: null,
    colors: { main: '#156048', light: '#92f6cc', dark: '#051e17', glow: '#92f6cc' }, flavor: 'jade mint',
    texture: { finish: 'lacquered', gloss: 0.9, chew: 0, grain: 0.15 } },

  // ---------------------------------------------------------------- trails
  { id: 'trail-none', category: 'trail', name: 'No Trail', desc: 'No trail. Just the gummy.', price: 0, shape: 'none',
    colors: { main: '#e8d9b0', light: '#ffffff', dark: '#7a6a4a', glow: '#ffd166' }, flavor: 'plain',
    texture: { finish: 'none', gloss: 0, chew: 0, grain: 0 } },
  { id: 'trail-sparkle', category: 'trail', name: 'Sparkle', desc: 'Sugar crystal sparkles that twinkle and fade.', price: 40, shape: 'sparkle',
    colors: { main: '#ffe066', light: '#ffffff', dark: '#ff9f1c', glow: '#fff6b0' }, flavor: 'sugar candy',
    texture: { finish: 'glitter', gloss: 1, chew: 0, grain: 0.92 } },
  { id: 'trail-goo', category: 'trail', name: 'Goo Drip', desc: 'Sour lime goo drops that stretch and cling.', price: 40, shape: 'goo',
    colors: { main: '#9cff4f', light: '#e9ffc4', dark: '#3d8a1e', glow: '#c6ff7a' }, flavor: 'sour lime',
    texture: { finish: 'wet', gloss: 0.95, chew: 0.8, grain: 0.04 } },
  { id: 'trail-bubbles', category: 'trail', name: 'Bubbles', desc: 'Blue raspberry soda bubbles that float and pop.', price: 60, shape: 'bubbles',
    colors: { main: '#7fe9ff', light: '#e8fbff', dark: '#2a8fc0', glow: '#b6f3ff' }, flavor: 'blue raspberry soda',
    texture: { finish: 'soapy', gloss: 0.9, chew: 0.2, grain: 0.08 } },
  { id: 'trail-fizz', category: 'trail', name: 'Fizz', desc: 'Pink lemonade fizz with tiny popping bubbles.', price: 60, shape: 'fizz',
    colors: { main: '#ff7ad9', light: '#fff0fa', dark: '#a02b8a', glow: '#ffd1f2' }, flavor: 'pink lemonade',
    texture: { finish: 'frothy', gloss: 0.5, chew: 0, grain: 0.82 } },
];

const BY_ID = new Map(ITEMS.map((item) => [item.id, item]));

// Item object for an id, or null when the id is unknown.
export function getItem(id) {
  return typeof id === 'string' && BY_ID.has(id) ? BY_ID.get(id) : null;
}

// New array of the items in one category, in ITEMS order. [] for an unknown category.
export function byCategory(category) {
  return ITEMS.filter((item) => item.category === category);
}
