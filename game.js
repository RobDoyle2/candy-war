/* Candy War: first playable version.
 * One small island made of cake, candy cliffs, cotton candy trees,
 * Pip the Candy Shepherdess (4,320 health) and the Giant Hammer Lollipop.
 * Kid-friendly: no blood. Rivals "pop" into sprinkles when their health runs out.
 */
(() => {
'use strict';
const T = THREE;
const V3 = T.Vector3;

// ---------------------------------------------------------------- config
const WEAPONS = {
  crook:  { name: 'Candy Cane Crook',      dmg: 260, range: 3.4, cd: 0.55, dur: 0.42, wind: 0.38, strike: 0.6, knock: 7,  multi: false },
  hammer: { name: 'Giant Hammer Lollipop', dmg: 820, range: 4.4, cd: 1.10, dur: 0.78, wind: 0.46, strike: 0.6, knock: 17, multi: true },
  sticky: { name: 'Pink Sticky Lollipop',  dmg: 0,   range: 3.6, cd: 0.90, dur: 0.85, wind: 0.52, strike: 0.68, knock: 0, multi: false },
  rainbow: { name: 'Rainbow Swirl Lollipop', dmg: 200, range: 3.6, cd: 1.00, dur: 0.50, wind: 0.40, strike: 0.6, knock: 4, multi: false },
  apple:   { name: 'Sour Apple Lollipop',    dmg: 250, range: 3.6, cd: 1.00, dur: 0.50, wind: 0.40, strike: 0.6, knock: 4, multi: false },
  blueraz: { name: 'Blue Raspberry Lollipop', dmg: 250, range: 3.6, cd: 1.10, dur: 0.50, wind: 0.40, strike: 0.6, knock: 0, multi: false },
  honey:   { name: 'Golden Honey Lollipop',  dmg: 300, range: 3.8, cd: 1.20, dur: 0.55, wind: 0.42, strike: 0.6, knock: 3, multi: false },
  bubble:  { name: 'Bubblegum Lollipop',     dmg: 200, range: 3.6, cd: 1.10, dur: 0.50, wind: 0.40, strike: 0.6, knock: 0, multi: false },
  fizz:    { name: 'Fizzy Cola Lollipop',    dmg: 300, range: 5.0, cd: 1.30, dur: 0.55, wind: 0.42, strike: 0.6, knock: 22, multi: true },
  mint:    { name: 'Peppermint Swirl Lollipop', dmg: 250, range: 4.2, cd: 1.30, dur: 0.60, wind: 0.30, strike: 0.55, knock: 12, multi: true, spin: true },
  pop:     { name: 'Popping Candy Lollipop', dmg: 280, range: 26, cd: 1.00, dur: 0.45, wind: 0.30, strike: 0.5, knock: 8, multi: false, shoot: true },
  ghost:   { name: 'Ghost Mint Lollipop',    dmg: 0,   range: 0,  cd: 0.60, dur: 0.70, wind: 0.50, strike: 0.7, knock: 0, multi: false },
  choco:   { name: 'Chocolate Shield Lollipop', dmg: 0, range: 0, cd: 0.60, dur: 0.60, wind: 0.45, strike: 0.6, knock: 0, multi: false },
  jelly:   { name: 'Grape Jelly Lollipop',   dmg: 350, range: 5.0, cd: 1.60, dur: 0.35, wind: 0.20, strike: 0.3, knock: 12, multi: true },
  magnet:  { name: 'Candy Magnet Lollipop',  dmg: 150, range: 12, cd: 1.40, dur: 0.50, wind: 0.35, strike: 0.55, knock: 0, multi: true },
  mega:   { name: 'Mega Lollipop',         dmg: 0,   range: 4.0, cd: 1.50, dur: 1.20, wind: 0.55, strike: 0.68, knock: 0, multi: true },
  bot:    { name: 'Lollipop',              dmg: 120, range: 3.0, cd: 1.80, dur: 0.55, wind: 0.45, strike: 0.62, knock: 6, multi: false },
};

// ---------------------------------------------------------------- characters
// All 100 characters from the design document's Character Health List, in order.
const CHAR_HEALTH = [
  4320, 3850, 5100, 2970, 4690, 3660, 2770, 4040, 5380, 2240, 2370, 4780, 2480, 3890, 5020, 2290, 4620, 3100, 2190, 2440,
  4240, 4160, 2350, 3240, 2460, 4860, 4190, 2300, 4930, 2630, 3150, 5270, 5260, 5910, 2310, 4990, 5030, 4050, 2250, 3140,
  2230, 4890, 2680, 3490, 5840, 2730, 4800, 2600, 4960, 3580, 4900, 5540, 2920, 2520, 5010, 5570, 5320, 2960, 3920, 2490,
  4840, 2320, 4920, 5780, 5210, 3060, 4570, 4760, 4200, 3610, 4410, 5690, 4350, 3870, 3540, 3280, 5530, 3250, 2410, 4980,
  5310, 4720, 4560, 3760, 4310, 3480, 5160, 5950, 5580, 4650, 5610, 2840, 5220, 5990, 4530, 4170, 2200, 2390, 5640, 4970,
];
// Names: #1 and #2 are from the design document. #3 to #8 are placeholders. Robert can change any of these,
// and add names for the rest (they show as "Character N" until they have one).
const CHARACTER_NAMES = {
  1: 'Pip the Candy Shepherdess', 2: 'Candy Cane Girl', 3: 'Gumdrop Gus', 4: 'Taffy Tess',
  5: 'Licorice Lou', 6: 'Marshmallow Max', 7: 'Jellybean June', 8: 'Toffee Tom',
};
const CANDY_COLORS = ['#ff6fb5', '#ff4f7a', '#ffd23f', '#5fe08a', '#5fb8ff', '#b77cff', '#ff9a2e', '#3fcfc0', '#c77a2a', '#ff8fd0',
  '#9fe6ff', '#e2c4ff', '#8ff04f', '#ffb21f', '#f7f1ea', '#3a1328', '#d8203c', '#7a4a2c'];
const SKIN_TONES = ['#ffd9c4', '#f6c7a8', '#e0a98a', '#c68a66', '#9a6646', '#6e4630'];
const HAIR_COLORS = ['#f7d27a', '#5a2e1c', '#2a1a14', '#c0602a', '#ff8fd0', '#7fc8ff', '#f4eee4', '#b77cff'];
const STARTER_NAMES = { crook: 'Candy Cane Crook', cane: 'Candy Cane', lollipop: 'Lollipop' };
function charPrice(n) { return n === 1 ? 0 : Math.round((150 + (n - 2) * 25) / 50) * 50; }
function makeCharDef(n, hp) {
  const r = mulberry32(n * 9973 + 17);
  const pick = a => a[Math.floor(r() * a.length)];
  const d = { n, hp, name: CHARACTER_NAMES[n] || `Character ${n}`, price: charPrice(n), scale: 0.88 + (hp - 2190) / (5990 - 2190) * 0.3 };
  if (n === 1) Object.assign(d, { kind: 'girl', color: '#ff9cc6', weapon: 'crook', look: { dress: '#ff9cc6', skin: '#ffd9c4', hair: '#f7d27a', accent: '#ff5fa2', bonnet: '#ffe0ee' } });
  else if (n === 2) Object.assign(d, { kind: 'girl', color: '#d8203c', weapon: 'cane', look: { dress: '#d8203c', stripe: true, skin: '#f6c7a8', hair: '#5a2e1c', accent: '#d8203c', bonnet: null } });
  else if (n <= 8) {
    const g = { 3: ['#3fcf5a'], 4: ['#ff6fb5'], 5: ['#3a1328'], 6: ['#f7f1ea', true], 7: ['#ff9a2e'], 8: ['#c77a2a'] }[n];
    Object.assign(d, { kind: 'gummy', color: g[0], soft: !!g[1], weapon: 'lollipop' });
  } else if (r() < 0.45) {
    const dress = pick(CANDY_COLORS);
    Object.assign(d, { kind: 'girl', color: dress, weapon: r() < 0.5 ? 'cane' : 'lollipop',
      look: { dress, stripe: r() < 0.3, skin: pick(SKIN_TONES), hair: pick(HAIR_COLORS), accent: pick(CANDY_COLORS), bonnet: r() < 0.5 ? pick(CANDY_COLORS) : null } });
  } else {
    Object.assign(d, { kind: 'gummy', color: pick(CANDY_COLORS), soft: r() < 0.15, weapon: r() < 0.2 ? 'cane' : 'lollipop' });
  }
  d.weaponName = STARTER_NAMES[d.weapon];
  return d;
}
const CHARACTERS = CHAR_HEALTH.map((hp, i) => makeCharDef(i + 1, hp));
const RIVAL_COUNT = 7;

// Saved in this browser: which characters are unlocked, and which one is chosen.
let unlocked = new Set([1]);
try { for (const n of JSON.parse(localStorage.getItem('candywar.unlocked') || '[]')) unlocked.add(n); } catch (e) { /* storage blocked */ }
let chosenN = 1;
try { const c = parseInt(localStorage.getItem('candywar.char') || '1', 10); if (unlocked.has(c)) chosenN = c; } catch (e) { /* ignore */ }
function saveRoster() { try { localStorage.setItem('candywar.unlocked', JSON.stringify([...unlocked])); localStorage.setItem('candywar.char', String(chosenN)); } catch (e) { /* ignore */ } }

const SEA = -18;            // height of the strawberry-milk sea
const CLIFF_BOTTOM = -26;
const GRAVITY = 30;
const STORM_DPS = 50;
const STICKY_PER_PICKUP = 3;   // sticky lollipops you get from the cake stand
const STICKY_STUCK_TIME = 2.6; // seconds before a rival pulls it off
const STICKY_RIP_DMG = 600;    // the hair-yank
const STICKY_BALD_DMG = 350;   // already bald: just a sticky bonk
const STICKY_RESPAWN = 25;     // seconds before the stand refills
const RIVAL_STICKY = 1;        // sticky lollipops each rival starts with
const RIVAL_STICKY_CHANCE = 0.3; // chance a rival uses one instead of a normal swing
const RIVAL_FLAVOUR_USES = 2;   // each rival carries one random flavour lollipop with this many uses
const RIVAL_FLAVOUR_CHANCE = 0.25; // chance a rival uses it instead of a normal swing
// Rivals carry the newer lollipops (Bubblegum, Fizzy Cola, Peppermint Swirl, Popping Candy) more often, with more uses, and use them more.
const RIVAL_FLAVOUR_WEIGHT = { rainbow: 1, apple: 1, blueraz: 1, honey: 1, bubble: 3, fizz: 3, mint: 4, pop: 4, ghost: 0, choco: 1, jelly: 1, magnet: 1 };  // 0 = rivals never carry it
const RIVAL_NEW_FLAVOURS = ['bubble', 'fizz', 'mint', 'pop'];
const RIVAL_NEW_USES = 4;
const RIVAL_NEW_CHANCE = 0.4;
const BREAK_FREE = 0.3;        // seconds of freeze knocked off each time you press to break the ice
const WIGGLE_FREE = 0.3;       // seconds knocked off the stuck timer each time you press to pull
const QUAKE_TREE_RADIUS = 48;  // trees this close to the slam fall over
const QUAKE_HIT_RADIUS = 14;   // rivals this close get knocked off their feet
const QUAKE_HIT_DMG = 400;
const TREE_WOBBLE_TIME = 1.0;  // warning time before a tree falls
const TREE_CRUSH_DMG = 800;    // getting squished by a cotton candy tree
// Flavour lollipop powers (ideas for Robert to change)
const DIZZY_TIME = 3;          // Rainbow Swirl: rival wanders about and can't attack
const SOUR_TIME = 6;           // Sour Apple: rival shrinks, moves slower, hits half as hard
const SOUR_SCALE = 0.55;
const FREEZE_TIME = 2.5;       // Blue Raspberry: rival frozen in ice candy
const HONEY_TIME = 8;          // Golden Honey: sticky puddle on the ground
const HONEY_RADIUS = 3.6;
const HONEY_SLOW = 0.3;
const BUBBLE_TIME = 3;         // Bubblegum: rival floats up in a bubble, then POP
const BUBBLE_HEIGHT = 4;
const POP_SPEED = 26;          // Popping Candy: how fast the candy ball flies
const POP_RADIUS = 2.4;        // how big the crackly explosion is
const RIVAL_POP_RANGE = 16;    // rivals shoot popping candy from up to this far away
const GHOST_TIME = 6;          // Ghost Mint: seconds of being see-through
const GHOST_RECHARGE = 14;     // seconds before Ghost Mint can be used again (counted from when you use it)
const SHIELD_HITS = 3;         // Chocolate Shield: blocks this many hits...
const SHIELD_TIME = 10;        // ...or lasts this long, whichever comes first
const SHIELD_RECHARGE = 18;    // seconds before it can be used again (counted from when you use it)
const JELLY_JUMP = 19;         // Grape Jelly: how high the bounce goes
const JELLY_RADIUS = 5;        // how far the landing slam reaches
const MAGNET_RANGE = 12;       // Candy Magnet: pulls rivals in front of you from this far away
const MAGNET_PULL = 15;
const MAGNET_CANDY_RANGE = 16; // and pulls candy (coins) from this far away
const RIVAL_MAGNET_RANGE = 10; // rivals use their magnet from up to this far away

// Every kind of lollipop in this version. Collect them all to get the Mega Lollipop.
// The flavour lollipops are weapons with special powers (placeholders for Robert to change).
const FLAVOURS = [
  { id: 'rainbow', name: 'Rainbow Swirl Lollipop',  colors: ['#ff5f5f', '#ffd23f', '#5fe08a', '#5fb8ff', '#b77cff'], dot: '#ffd23f', angle: 0.45, power: 'Hit a rival to make them DIZZY.' },
  { id: 'apple',   name: 'Sour Apple Lollipop',     colors: ['#8ff04f', '#efffd8', '#43b52a', '#efffd8'], dot: '#8ff04f', angle: 1.75, power: 'So sour that rivals SHRINK!' },
  { id: 'blueraz', name: 'Blue Raspberry Lollipop', colors: ['#3fa8ff', '#e2f3ff', '#1f5fff', '#e2f3ff'], dot: '#3fa8ff', angle: 3.6, power: 'Hit a rival to FREEZE them in ice candy.' },
  { id: 'honey',   name: 'Golden Honey Lollipop',   colors: ['#ffb21f', '#fff1c2', '#e08a00', '#fff1c2'], dot: '#ffb21f', angle: 5.1, power: 'Leaves a sticky HONEY puddle that slows rivals down.' },
  { id: 'bubble',  name: 'Bubblegum Lollipop',      colors: ['#f06bff', '#ffe0fb', '#c43fe0', '#ffe0fb'], dot: '#f06bff', angle: 2.75, power: 'Traps a rival in a BUBBLE that floats them away. POP!' },
  { id: 'fizz',    name: 'Fizzy Cola Lollipop',     colors: ['#7a3b1c', '#fff2e0', '#c8743a', '#fff2e0'], dot: '#c8743a', angle: 6.0, power: 'A FIZZY blast that throws every rival in front of you backwards!' },
  { id: 'mint',    name: 'Peppermint Swirl Lollipop', colors: ['#ffffff', '#2ee6b0', '#ffffff', '#ff4f6a'], dot: '#2ee6b0', angle: 1.1, rf: 0.42, power: 'SPIN to knock back everyone around you!' },
  { id: 'pop',     name: 'Popping Candy Lollipop',  colors: ['#ff5a36', '#ffe066', '#4fc3ff', '#ffffff'], dot: '#ff5a36', angle: 4.35, rf: 0.75, power: 'Shoots a crackling candy ball a long way. POP POP POP!' },
  { id: 'choco',   name: 'Chocolate Shield Lollipop', colors: ['#5a2e16', '#c98a5a', '#3a1a0c', '#f0d2b0'], dot: '#5a2e16', angle: 3.15, rf: 0.5, power: 'Lick it for a chocolate SHIELD that blocks the next 3 hits.' },
  { id: 'jelly',   name: 'Grape Jelly Lollipop',    colors: ['#9b5cff', '#e2d0ff', '#6a2fe0', '#e2d0ff'], dot: '#9b5cff', angle: 2.2, rf: 0.72, power: 'BOUNCE high into the air and SLAM down on everyone nearby!' },
  { id: 'magnet',  name: 'Candy Magnet Lollipop',   colors: ['#ff2b2b', '#e8eef5', '#7a8a9a', '#e8eef5'], dot: '#7a8a9a', angle: 0.8, rf: 0.8, power: 'PULLS rivals in front of you towards you, and pulls candy coins to you too!' },
  { id: 'ghost',   name: 'Ghost Mint Lollipop',     colors: ['#eef6ff', '#bcd0ff', '#ffffff', '#a6c0f0'], dot: '#bcd0ff', angle: 5.6, rf: 0.45, power: 'Lick it to turn SEE-THROUGH so rivals can\'t find you. Attacking makes you visible again.' },
];
const LOLLY_KINDS = [
  { id: 'hammer', name: 'Giant Hammer Lollipop', dot: '#ff4f9a' },
  { id: 'sticky', name: 'Pink Sticky Lollipop', dot: '#ff7ec0' },
  ...FLAVOURS,
];

// ---------------------------------------------------------------- helpers
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const seeded = mulberry32(20261128);
const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);
const srnd = (a = 0, b = 1) => a + seeded() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const fmt = n => Math.max(0, Math.round(n)).toLocaleString('en-US');
function angLerp(a, b, t) { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * t; }
const $ = id => document.getElementById(id);

let savedCoins = 0;
try { savedCoins = parseInt(localStorage.getItem('candywar.coins') || '0', 10) || 0; } catch (e) { /* storage blocked */ }
function saveCoins() { try { localStorage.setItem('candywar.coins', String(savedCoins)); } catch (e) { /* ignore */ } }

// ---------------------------------------------------------------- island shape
function islandRadius(theta) {
  return 70 + 8 * Math.sin(3 * theta + 1) + 5 * Math.sin(5 * theta + 2) + 2.5 * Math.sin(9 * theta + 0.5);
}
function cakeHeight(x, z) {
  return 4
    + 2.2 * Math.sin(x * 0.05 + 0.5) * Math.cos(z * 0.045)
    + 1.2 * Math.sin(x * 0.11 - z * 0.07)
    + 0.5 * Math.sin(z * 0.21 + x * 0.03)
    + 5.5 * Math.exp(-((x - 28) ** 2 + (z + 22) ** 2) / 260)
    + 4.5 * Math.exp(-((x + 32) ** 2 + (z - 26) ** 2) / 220);
}
function insideIsland(x, z, margin = 0) {
  return Math.hypot(x, z) < islandRadius(Math.atan2(z, x)) - margin;
}
// Returns the floor height at (x, z): cake if on the island, the milk sea otherwise.
function floorAt(x, z) { return insideIsland(x, z, 0.2) ? cakeHeight(x, z) : SEA - 0.7; }

// ---------------------------------------------------------------- canvas textures
function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  if (!opts.data) t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
const SPRINKLE_COLORS = ['#ff5f9a', '#5fcfff', '#ffe066', '#8ff08f', '#c690ff', '#ffffff', '#ff9a4d'];

const frostingTex = canvasTexture(512, 512, (g, w, h) => {
  g.fillStyle = '#f1d9c4'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {           // soft swirls of frosting
    const x = srnd(0, w), y = srnd(0, h), r = srnd(10, 50);
    g.fillStyle = seeded() < 0.5 ? 'rgba(255,240,230,0.10)' : 'rgba(225,180,170,0.10)';
    for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { g.beginPath(); g.arc(x + ox, y + oy, r, 0, 7); g.fill(); }
  }
  for (let i = 0; i < 700; i++) {           // sprinkles
    const x = srnd(0, w), y = srnd(0, h), a = srnd(0, Math.PI);
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = SPRINKLE_COLORS[Math.floor(srnd(0, SPRINKLE_COLORS.length))];
    g.globalAlpha = 0.85; g.fillRect(-5, -1.3, 10, 2.6); g.restore();
  }
});
const noiseBump = canvasTexture(256, 256, (g, w, h) => {
  const img = g.createImageData(w, h);
  for (let i = 0; i < w * h; i++) { const v = 110 + seeded() * 90; img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; }
  g.putImageData(img, 0, 0);
  g.filter = 'blur(1px)'; g.drawImage(g.canvas, 0, 0);
}, { data: true });

// Cake layers seen in the cliffs: frosting, sponge, cream, jam, sponge, chocolate, ...
const layerTex = canvasTexture(256, 1024, (g, w, h) => {
  const bands = [ // [fraction height, color, kind]
    [0.07, '#fff7f0', 'frost'], [0.17, '#e9b86a', 'sponge'], [0.04, '#fff3df', 'cream'], [0.04, '#a8102f', 'jam'],
    [0.16, '#e5b062', 'sponge'], [0.035, '#5a2c1b', 'cream'], [0.17, '#7b4a2c', 'sponge'], [0.035, '#ffeedd', 'cream'],
    [0.035, '#c2183f', 'jam'], [0.27, '#e2ab5c', 'sponge'],
  ];
  let y = 0;
  const wave = (x, k, a, ph) => Math.sin((x / w) * Math.PI * 2 * k + ph) * a;
  bands.forEach(([frac, col, kind], bi) => {
    const top = y, bot = y + frac * h;
    g.fillStyle = col; g.beginPath(); g.moveTo(0, top + wave(0, 3, 3, bi));
    for (let x = 0; x <= w; x += 4) g.lineTo(x, top + wave(x, 3, 3, bi) + wave(x, 7, 1.5, bi * 2));
    g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fill();
    if (kind === 'sponge') {
      for (let i = 0; i < frac * 2600; i++) {
        const px = srnd(0, w), py = srnd(top + 4, bot), r = srnd(0.8, 3.2);
        g.fillStyle = `rgba(80,40,10,${srnd(0.12, 0.35)})`; g.beginPath(); g.ellipse(px, py, r * 1.3, r, 0, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,240,200,0.12)'; g.beginPath(); g.arc(px + 1, py - 1, r * 0.6, 0, 7); g.fill();
      }
    }
    if (kind === 'jam') {
      g.fillStyle = 'rgba(255,140,160,0.35)'; g.fillRect(0, top + frac * h * 0.3, w, 2);
    }
    if (kind === 'frost') { // drips running down into the sponge
      g.fillStyle = col;
      for (let i = 0; i < 9; i++) {
        const dx = (i + 0.3 + srnd(0, 0.4)) * (w / 9), len = srnd(10, 50);
        g.beginPath(); g.moveTo(dx - 7, bot - 2); g.lineTo(dx - 5, bot + len - 6);
        g.arc(dx, bot + len - 6, 5, Math.PI, 0, true); g.lineTo(dx + 7, bot - 2); g.fill();
      }
    }
    y = bot;
  });
});
layerTex.wrapT = T.ClampToEdgeWrapping;

function stripeTexture(c1, c2, n = 4) {
  return canvasTexture(128, 128, (g, w, h) => {
    g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = c2;
    const s = w / n;
    for (let i = -n; i < n * 2; i++) {
      g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s + s / 2, 0); g.lineTo(i * s + s / 2 + h, h); g.lineTo(i * s + h, h); g.closePath(); g.fill();
    }
  });
}
function swirlTexture(colors, size = 256, k = 9) {
  return canvasTexture(size, size, (g, w, h) => {
    const img = g.createImageData(w, h);
    const rgb = colors.map(c => new T.Color(c));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (x - w / 2) / (w / 2), dy = (y - h / 2) / (h / 2), r = Math.hypot(dx, dy);
      const a = Math.atan2(dy, dx);
      const v = ((a / (Math.PI * 2)) * colors.length + r * k) % colors.length;
      const c = rgb[(Math.floor(v) + colors.length) % colors.length];
      const shade = 1 - r * 0.18;
      const i = (y * w + x) * 4;
      img.data[i] = c.r * 255 * shade; img.data[i + 1] = c.g * 255 * shade; img.data[i + 2] = c.b * 255 * shade; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  });
}
const caneTex = stripeTexture('#ffffff', '#e0213f');
const pinkStripeTex = stripeTexture('#fff2f7', '#ff7eb6', 3);
const hammerSwirl = swirlTexture(['#ff4f9a', '#ffffff', '#ffb02e', '#ffffff', '#4fc3ff', '#ffffff'], 512, 7);
const umbrellaTex = canvasTexture(256, 32, (g, w, h) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#ff6fae'; g.fillRect(i * w / 8, 0, w / 8 + 1, h); }
});

// ---------------------------------------------------------------- renderer & scene
const canvas = $('game');
const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
// Phones and tablets get a lighter graphics setting so the game stays smooth.
const COARSE = (() => { try { return window.matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } })();
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, COARSE ? 1.25 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new T.Scene();
const FOG_COLOR = new T.Color('#cdb3cf');
scene.fog = new T.Fog(FOG_COLOR, 70, 290);
scene.background = FOG_COLOR;

const camera = new T.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 1500);
camera.position.set(0, 60, 120);

// Sky dome: a dusky, slightly strange lilac-to-peach gradient.
{
  const skyMat = new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new T.Color('#6f5f9e') }, mid: { value: new T.Color('#c9a7c9') }, bottom: { value: new T.Color('#f4c9b8') } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; varying vec3 vP;' +
      'void main(){ float h = vP.y; vec3 c = h > 0.08 ? mix(mid, top, smoothstep(0.08, 0.7, h)) : mix(bottom, mid, smoothstep(-0.1, 0.08, h));' +
      'gl_FragColor = vec4(c, 1.0); }',
  });
  scene.add(new T.Mesh(new T.SphereGeometry(900, 32, 16), skyMat));
  // A huge, hazy lollipop "moon" hanging in the sky. Weird on purpose.
  const moon = new T.Mesh(new T.CircleGeometry(90, 64), new T.MeshBasicMaterial({ map: swirlTexture(['#ffd1e6', '#fff4fa', '#d6c4ff', '#fff4fa'], 256, 5), transparent: true, opacity: 0.55, fog: false, depthWrite: false }));
  moon.position.set(-420, 260, -560); moon.lookAt(0, 0, 0); scene.add(moon);
  const stick = new T.Mesh(new T.PlaneGeometry(8, 300), new T.MeshBasicMaterial({ color: '#fff6f0', transparent: true, opacity: 0.35, fog: false, depthWrite: false }));
  stick.position.set(-400, 90, -540); stick.lookAt(0, 90, 0); scene.add(stick);
}

const hemi = new T.HemisphereLight('#e7d4ff', '#a36c5c', 0.95);
scene.add(hemi);
const sun = new T.DirectionalLight('#fff0dc', 2.3);
sun.castShadow = true;
sun.shadow.mapSize.set(COARSE ? 1024 : 2048, COARSE ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 200 });
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const SUN_OFFSET = new V3(45, 70, 30);

// ---------------------------------------------------------------- island
const obstacles = []; // {x, z, r}

function buildIsland() {
  const N = 70, S = 200;
  // cake top
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= S; j++) {
    const th = (j / S) * Math.PI * 2, r = islandRadius(th) * (i / N);
    const x = Math.cos(th) * r, z = Math.sin(th) * r;
    pos.push(x, cakeHeight(x, z), z); uv.push(x / 9, z / 9);
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < S; j++) {
    const a = i * (S + 1) + j, b = a + S + 1, c = a + 1, d = b + 1;
    idx.push(a, c, b, c, d, b);
  }
  const top = new T.BufferGeometry();
  top.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  top.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  top.setIndex(idx); top.computeVertexNormals();
  const topMesh = new T.Mesh(top, new T.MeshStandardMaterial({ map: frostingTex, bumpMap: noiseBump, bumpScale: 1.2, roughness: 0.82, metalness: 0 }));
  topMesh.receiveShadow = true;
  scene.add(topMesh);

  // cliffs: cut cake with visible layers
  const K = 14; const wp = [], wuv = [], widx = [];
  for (let k = 0; k <= K; k++) for (let j = 0; j <= S; j++) {
    const th = (j / S) * Math.PI * 2, R = islandRadius(th);
    const ex = Math.cos(th) * R, ez = Math.sin(th) * R;
    const yTop = cakeHeight(ex, ez);
    const t = k / K, y = lerp(yTop, CLIFF_BOTTOM, t);
    const bulge = 1 + 0.035 * t + 0.006 * Math.sin(j * 1.7 + k * 2.3);
    wp.push(Math.cos(th) * R * bulge, y, Math.sin(th) * R * bulge);
    wuv.push((j / S) * 44, (y - CLIFF_BOTTOM) / 37);
  }
  for (let k = 0; k < K; k++) for (let j = 0; j < S; j++) {
    const a = k * (S + 1) + j, b = a + S + 1, c = a + 1, d = b + 1;
    widx.push(a, c, b, c, d, b);
  }
  const wall = new T.BufferGeometry();
  wall.setAttribute('position', new T.Float32BufferAttribute(wp, 3));
  wall.setAttribute('uv', new T.Float32BufferAttribute(wuv, 2));
  wall.setIndex(widx); wall.computeVertexNormals();
  const wallMesh = new T.Mesh(wall, new T.MeshStandardMaterial({ map: layerTex, bumpMap: noiseBump, bumpScale: 2, roughness: 0.75 }));
  wallMesh.receiveShadow = true; wallMesh.castShadow = true;
  scene.add(wallMesh);

  // piped icing blobs along the rim
  const rimCount = 340;
  const blob = new T.InstancedMesh(new T.SphereGeometry(0.75, 14, 10), new T.MeshPhysicalMaterial({ color: '#fff3f6', roughness: 0.45, clearcoat: 0.5 }), rimCount);
  const m = new T.Matrix4(), q = new T.Quaternion(), sc = new V3(), p = new V3();
  for (let i = 0; i < rimCount; i++) {
    const th = (i / rimCount) * Math.PI * 2, R = islandRadius(th) - 0.4;
    const x = Math.cos(th) * R, z = Math.sin(th) * R;
    p.set(x, cakeHeight(x, z) + 0.05, z); const s = 0.8 + 0.3 * Math.sin(i * 2.1);
    sc.set(s, s * 0.7, s); m.compose(p, q, sc); blob.setMatrixAt(i, m);
    if (i % 2) blob.setColorAt(i, new T.Color('#ffc4dc')); else blob.setColorAt(i, new T.Color('#fff6f2'));
  }
  blob.castShadow = true; blob.receiveShadow = true;
  scene.add(blob);

  // strawberry-milk sea
  const sea = new T.Mesh(new T.CircleGeometry(1000, 64), new T.MeshStandardMaterial({ color: '#eeb3c4', roughness: 0.28, metalness: 0.05, bumpMap: noiseBump, bumpScale: 0.6 }));
  sea.rotation.x = -Math.PI / 2; sea.position.y = SEA; sea.receiveShadow = true;
  sea.material.bumpMap = noiseBump.clone(); sea.material.bumpMap.repeat.set(60, 60);
  scene.add(sea);
  return sea;
}
const seaMesh = buildIsland();

// Cotton candy trees
const fluffMats = ['#ffb8d9', '#b9d8ff', '#e2c4ff', '#ffd0e8'].map(c =>
  new T.MeshStandardMaterial({ color: c, roughness: 1, bumpMap: noiseBump, bumpScale: 3, emissive: c, emissiveIntensity: 0.12 }));
const stickMat = new T.MeshStandardMaterial({ color: '#f4eee4', roughness: 0.6 });
const fluffGeo = new T.IcosahedronGeometry(1, 3);
const trees = [];
function makeTree(x, z, s) {
  const g = new T.Group();
  const trunkH = 4.2 * s;
  const trunk = new T.Mesh(new T.CylinderGeometry(0.16 * s, 0.24 * s, trunkH, 10), stickMat);
  trunk.position.y = trunkH / 2; g.add(trunk);
  const mat = fluffMats[Math.floor(srnd(0, fluffMats.length))];
  const crown = new T.Group(); crown.position.y = trunkH + 0.6 * s; g.add(crown);
  const puffs = 6 + Math.floor(srnd(0, 4));
  for (let i = 0; i < puffs; i++) {
    const p = new T.Mesh(fluffGeo, mat); const r = srnd(1.1, 2.0) * s;
    p.scale.setScalar(r);
    p.position.set(srnd(-1.4, 1.4) * s, srnd(-0.3, 1.6) * s, srnd(-1.4, 1.4) * s);
    crown.add(p);
  }
  g.position.set(x, cakeHeight(x, z) - 0.2, z);
  g.rotation.set(srnd(-0.08, 0.08), srnd(0, 6), srnd(-0.08, 0.08));
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  scene.add(g); trees.push(g);
  const ob = { x, z, r: 0.55 * s + 0.2 };
  obstacles.push(ob);
  g.userData = { ob, r0: ob.r, q0: g.quaternion.clone(), len: trunkH + 2.6 * s, width: 1.5 * s, fallen: false };
}
const SPAWN = { x: 0, z: -6 };
const HAMMER_SPOT = { x: 5, z: 6 };
const STICKY_SPOT = { x: -31, z: 25 }; // on top of the hill
const nearStand = (x, z, d) => Math.hypot(x - HAMMER_SPOT.x, z - HAMMER_SPOT.z) < d || Math.hypot(x - STICKY_SPOT.x, z - STICKY_SPOT.z) < d;
for (let i = 0, tries = 0; i < 46 && tries < 2000; tries++) {
  const th = srnd(0, Math.PI * 2), r = Math.sqrt(srnd(0.02, 1)) * (islandRadius(th) - 7);
  const x = Math.cos(th) * r, z = Math.sin(th) * r;
  if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 9 || nearStand(x, z, 6)) continue;
  if (obstacles.some(o => Math.hypot(o.x - x, o.z - z) < 6)) continue;
  makeTree(x, z, srnd(0.85, 1.35)); i++;
}

// Rock candy crystals and gumdrops
const crystalMats = ['#c9a6ff', '#9fe6ff', '#ffc27a', '#ff9fd0'].map(c =>
  new T.MeshPhysicalMaterial({ color: c, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.86, emissive: c, emissiveIntensity: 0.18 }));
for (let i = 0, tries = 0; i < 12 && tries < 800; tries++) {
  const th = srnd(0, Math.PI * 2), r = Math.sqrt(srnd(0.05, 1)) * (islandRadius(th) - 8);
  const x = Math.cos(th) * r, z = Math.sin(th) * r;
  if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 10 || nearStand(x, z, 6) || obstacles.some(o => Math.hypot(o.x - x, o.z - z) < 7)) continue;
  const g = new T.Group(); const mat = crystalMats[i % crystalMats.length];
  for (let k = 0; k < 5; k++) {
    const c = new T.Mesh(new T.OctahedronGeometry(1, 0), mat);
    c.scale.set(srnd(0.5, 0.9), srnd(1.8, 4), srnd(0.5, 0.9));
    c.position.set(srnd(-0.9, 0.9), 0.8, srnd(-0.9, 0.9));
    c.rotation.set(srnd(-0.4, 0.4), srnd(0, 3), srnd(-0.4, 0.4));
    c.castShadow = true; g.add(c);
  }
  g.position.set(x, cakeHeight(x, z) - 0.3, z); scene.add(g);
  obstacles.push({ x, z, r: 1.6 }); i++;
}
const gumdropGeo = new T.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2);
['#ff4f7a', '#ffd23f', '#5fe08a', '#5fb8ff', '#b77cff', '#ff8a3d'].forEach((c, i) => {
  for (let n = 0; n < 2; n++) {
    let x, z, ok = false;
    for (let t = 0; t < 200 && !ok; t++) {
      const th = srnd(0, Math.PI * 2), r = Math.sqrt(srnd(0.05, 1)) * (islandRadius(th) - 6);
      x = Math.cos(th) * r; z = Math.sin(th) * r;
      ok = Math.hypot(x - SPAWN.x, z - SPAWN.z) > 10 && !nearStand(x, z, 5) && !obstacles.some(o => Math.hypot(o.x - x, o.z - z) < 6);
    }
    if (!ok) continue;
    const s = srnd(1.4, 2.4);
    const g = new T.Mesh(gumdropGeo, new T.MeshPhysicalMaterial({ color: c, roughness: 0.55, bumpMap: noiseBump, bumpScale: 4, clearcoat: 0.3, transparent: true, opacity: 0.93 }));
    g.scale.set(s, s * 1.2, s); g.position.set(x, cakeHeight(x, z) - 0.2, z);
    g.castShadow = true; g.receiveShadow = true; scene.add(g);
    obstacles.push({ x, z, r: s * 0.95 });
  }
});

// Floating sugar dust for atmosphere
const dustCount = COARSE ? 350 : 900;
const dustGeo = new T.BufferGeometry();
const dustPos = new Float32Array(dustCount * 3);
for (let i = 0; i < dustCount; i++) { dustPos[i * 3] = rnd(-90, 90); dustPos[i * 3 + 1] = rnd(-10, 40); dustPos[i * 3 + 2] = rnd(-90, 90); }
dustGeo.setAttribute('position', new T.BufferAttribute(dustPos, 3));
const dust = new T.Points(dustGeo, new T.PointsMaterial({ color: '#fff6fb', size: 0.18, transparent: true, opacity: 0.7, depthWrite: false }));
scene.add(dust);

// ---------------------------------------------------------------- weapons (meshes)
function candyMat(opts) { return new T.MeshPhysicalMaterial(Object.assign({ roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.15 }, opts)); }

function makeCaneMesh(length = 2.3, hook = 0.32, thick = 0.065) {
  const pts = [];
  for (let i = 0; i <= 10; i++) pts.push(new V3(0, -0.25 + (length + 0.25) * (i / 10), 0));
  for (let i = 1; i <= 14; i++) { const a = Math.PI - (i / 14) * (Math.PI + 0.5); pts.push(new V3(hook + Math.cos(a) * hook, length + Math.sin(a) * hook, 0)); }
  const geo = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 90, thick, 10, false);
  const tex = caneTex.clone(); tex.repeat.set(16 * length / 2.3, 1);
  const m = new T.Mesh(geo, candyMat({ map: tex }));
  m.castShadow = true;
  return m;
}
function makeHammerMesh() {
  const g = new T.Group();
  const stick = new T.Mesh(new T.CylinderGeometry(0.07, 0.08, 2.5, 12), candyMat({ color: '#fbf7f0', roughness: 0.5, clearcoat: 0.3 }));
  stick.position.y = 1.0; g.add(stick);
  const capMat = candyMat({ map: hammerSwirl });
  const sideMat = candyMat({ map: pinkStripeTex });
  const head = new T.Mesh(new T.CylinderGeometry(0.88, 0.88, 0.52, 48), [sideMat, capMat, capMat]);
  head.rotation.x = Math.PI / 2; head.position.y = 2.75; g.add(head);
  const bowMat = candyMat({ color: '#ff5fa2', roughness: 0.4 });
  for (const s of [-1, 1]) {
    const bow = new T.Mesh(new T.ConeGeometry(0.16, 0.38, 10), bowMat);
    bow.rotation.z = s * Math.PI / 2; bow.position.set(s * 0.2, 1.85, 0); g.add(bow);
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
const stickySwirl = swirlTexture(['#ff4fa3', '#ffc6e2', '#ff2a8a', '#ffe0f0'], 256, 5);
function makeStickyMesh(scale = 1) {
  const g = new T.Group();
  const stick = new T.Mesh(new T.CylinderGeometry(0.045, 0.05, 1.3, 10), candyMat({ color: '#fbf7f0', roughness: 0.5, clearcoat: 0.3 }));
  stick.position.y = 0.55; g.add(stick);
  const wet = candyMat({ map: stickySwirl, roughness: 0.04, clearcoatRoughness: 0.02, emissive: '#ff4fa0', emissiveIntensity: 0.14 });
  const ball = new T.Mesh(new T.SphereGeometry(0.42, 32, 24), wet); ball.position.y = 1.35; g.add(ball);
  const dripMat = candyMat({ color: '#ff6fb5', roughness: 0.03, transparent: true, opacity: 0.9, emissive: '#ff4fa0', emissiveIntensity: 0.15 });
  for (const [x, z, l] of [[0.18, 0.2, 1.9], [-0.22, 0.12, 2.4], [0.05, -0.3, 1.6]]) {
    const d = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), dripMat); d.scale.set(1, l, 1); d.position.set(x, 1.02, z); g.add(d);
  }
  g.scale.setScalar(scale);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
const megaSwirl = swirlTexture(['#ff4f7a', '#ffd23f', '#5fe08a', '#4fc3ff', '#b77cff', '#ffffff'], 512, 6);
function makeMegaMesh(scale = 1) {
  const g = new T.Group();
  const stick = new T.Mesh(new T.CylinderGeometry(0.09, 0.1, 3.0, 12), candyMat({ map: caneTex }));
  stick.material.map = caneTex.clone(); stick.material.map.repeat.set(2, 6);
  stick.position.y = 1.2; g.add(stick);
  const cap = candyMat({ map: megaSwirl, emissive: '#ffffff', emissiveMap: megaSwirl, emissiveIntensity: 0.35 });
  const head = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 0.6, 56), [candyMat({ color: '#fff4fa', emissive: '#ff9fd0', emissiveIntensity: 0.3 }), cap, cap]);
  head.rotation.x = Math.PI / 2; head.position.y = 3.6; g.add(head);
  const ring = new T.Mesh(new T.TorusGeometry(1.45, 0.07, 10, 64), new T.MeshBasicMaterial({ color: '#fff3a8', transparent: true, opacity: 0.8 }));
  ring.position.y = 3.6; ring.name = 'ring'; g.add(ring);
  g.scale.setScalar(scale);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function makeLollipopMesh(colors) {
  const g = new T.Group();
  const stick = new T.Mesh(new T.CylinderGeometry(0.04, 0.045, 1.4, 8), candyMat({ color: '#fbf7f0', roughness: 0.5 }));
  stick.position.y = 0.5; g.add(stick);
  const cap = candyMat({ map: swirlTexture(colors, 128, 6) });
  const head = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.22, 32), [candyMat({ color: colors[0] }), cap, cap]);
  head.rotation.x = Math.PI / 2; head.position.y = 1.3; g.add(head);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// ---------------------------------------------------------------- characters
function addArmRig(body, shoulder, armMat, handMat, armLen = 0.55) {
  const pivot = new T.Group(); pivot.position.copy(shoulder); body.add(pivot);
  const arm = new T.Mesh(new T.CylinderGeometry(0.065, 0.075, armLen, 8), armMat); arm.position.y = -armLen / 2; pivot.add(arm);
  const hand = new T.Mesh(new T.SphereGeometry(0.09, 10, 8), handMat); hand.position.y = -armLen - 0.02; pivot.add(hand);
  const holder = new T.Group(); holder.position.y = -armLen - 0.02; holder.rotation.x = Math.PI / 2; pivot.add(holder);
  return { pivot, holder };
}

// A shepherdess-style girl. Used for Pip (pink) and the Candy Cane Girl (red and white).
function makeGirl(p) {
  const root = new T.Group(), body = new T.Group(); root.add(body);
  const mats = [];
  const M = (o) => { const m = new T.MeshStandardMaterial(Object.assign({ roughness: 0.65 }, o)); mats.push(m); return m; };
  const dressMat = M(p.dressMap ? { map: p.dressMap } : { color: p.dress });
  const skin = M({ color: p.skin, roughness: 0.55 });
  const hairM = M({ color: p.hair, roughness: 0.5 });
  const accent = M({ color: p.accent });
  const white = M({ color: '#fffaf6' });
  const dark = new T.MeshStandardMaterial({ color: '#2a1630', roughness: 0.3 });

  const prof = [[0.01, 0.06], [0.64, 0.06], [0.67, 0.16], [0.6, 0.45], [0.46, 0.76], [0.31, 1.04], [0.24, 1.2], [0.01, 1.2]].map(([x, y]) => new T.Vector2(x, y));
  const dress = new T.Mesh(new T.LatheGeometry(prof, 32), dressMat); body.add(dress);
  const hem = new T.Mesh(new T.TorusGeometry(0.64, 0.06, 8, 40), white); hem.rotation.x = Math.PI / 2; hem.position.y = 0.1; body.add(hem);
  const torso = new T.Mesh(new T.CylinderGeometry(0.2, 0.25, 0.42, 16), dressMat); torso.position.y = 1.38; body.add(torso);
  const collar = new T.Mesh(new T.TorusGeometry(0.17, 0.05, 8, 20), white); collar.rotation.x = Math.PI / 2; collar.position.y = 1.58; body.add(collar);
  for (const s of [-1, 1]) {
    const sleeve = new T.Mesh(new T.SphereGeometry(0.14, 12, 10), dressMat); sleeve.position.set(s * 0.27, 1.52, 0); body.add(sleeve);
    const foot = new T.Mesh(new T.SphereGeometry(0.11, 10, 8), accent); foot.scale.set(1, 0.6, 1.5); foot.position.set(s * 0.16, 0.05, 0.12); root.add(foot);
  }
  const head = new T.Mesh(new T.SphereGeometry(0.3, 24, 18), skin); head.position.y = 1.86; head.scale.set(1, 1.04, 1); body.add(head);
  const hair = new T.Mesh(new T.SphereGeometry(0.325, 24, 18), hairM); hair.position.set(0, 1.92, -0.07); body.add(hair);
  const hairList = [hair];
  for (const s of [-1, 1]) {
    for (let k = 0; k < 3; k++) { const c = new T.Mesh(new T.SphereGeometry(0.095, 10, 8), hairM); c.position.set(s * (0.3 - k * 0.02), 1.78 - k * 0.13, -0.06 - k * 0.02); body.add(c); hairList.push(c); }
    const eye = new T.Mesh(new T.SphereGeometry(0.048, 10, 8), dark); eye.position.set(s * 0.1, 1.88, 0.27); eye.scale.set(1, 1.3, 0.6); body.add(eye);
    const shine = new T.Mesh(new T.SphereGeometry(0.014, 6, 4), new T.MeshBasicMaterial({ color: '#ffffff' })); shine.position.set(s * 0.1 + 0.015, 1.9, 0.3); body.add(shine);
    const cheek = new T.Mesh(new T.SphereGeometry(0.05, 10, 8), M({ color: '#ff9ab8', roughness: 0.8 })); cheek.position.set(s * 0.17, 1.79, 0.23); cheek.scale.set(1, 0.6, 0.4); body.add(cheek);
  }
  const smile = new T.Mesh(new T.TorusGeometry(0.05, 0.012, 6, 12, Math.PI), dark); smile.rotation.z = Math.PI; smile.position.set(0, 1.77, 0.29); body.add(smile);
  if (p.bonnet) {
    const brim = new T.Mesh(new T.CylinderGeometry(0.5, 0.52, 0.03, 32), M({ color: p.bonnet })); brim.position.set(0, 2.08, -0.03); brim.rotation.x = -0.35; body.add(brim);
    const crown = new T.Mesh(new T.SphereGeometry(0.3, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), M({ color: p.bonnet })); crown.position.set(0, 2.06, -0.06); crown.rotation.x = -0.35; body.add(crown);
    const band = new T.Mesh(new T.TorusGeometry(0.29, 0.035, 8, 24), accent); band.position.set(0, 2.1, -0.06); band.rotation.x = Math.PI / 2 - 0.35; body.add(band);
    for (const s of [-1, 1]) { const bow = new T.Mesh(new T.ConeGeometry(0.08, 0.2, 8), accent); bow.rotation.z = s * Math.PI / 2; bow.position.set(s * 0.12, 2.2, -0.33); body.add(bow); }
  } else {
    const bowMat = M({ color: p.accent });
    for (const s of [-1, 1]) { const bow = new T.Mesh(new T.ConeGeometry(0.1, 0.24, 8), bowMat); bow.rotation.z = s * Math.PI / 2; bow.position.set(s * 0.14, 2.22, -0.05); body.add(bow); hairList.push(bow); }
  }
  const leftArm = new T.Group(); leftArm.position.set(-0.28, 1.5, 0); leftArm.rotation.z = -0.25; body.add(leftArm);
  const la = new T.Mesh(new T.CylinderGeometry(0.065, 0.075, 0.55, 8), skin); la.position.y = -0.27; leftArm.add(la);
  const rig = addArmRig(body, new V3(0.28, 1.5, 0), skin, skin);
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  return { root, body, arm: rig.pivot, holder: rig.holder, mats, headY: 2.3, headTop: p.bonnet ? 2.12 : 2.18, hair: hairList, hairColor: p.hair };
}

function makeGummy(def) {
  const root = new T.Group(), body = new T.Group(); root.add(body);
  const mat = new T.MeshPhysicalMaterial(def.soft
    ? { color: def.color, roughness: 0.95, bumpMap: noiseBump, bumpScale: 2 }
    : { color: def.color, roughness: 0.18, clearcoat: 1, transparent: true, opacity: 0.88, emissive: def.color, emissiveIntensity: 0.06 });
  const mats = [mat];
  const torso = new T.Mesh(new T.CapsuleGeometry(0.44, 0.55, 8, 18), mat); torso.position.y = 0.78; torso.scale.set(1, 1, 0.9); body.add(torso);
  const head = new T.Mesh(new T.SphereGeometry(0.38, 22, 16), mat); head.position.y = 1.72; body.add(head);
  const white = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 });
  const dark = new T.MeshStandardMaterial({ color: '#1d0f20', roughness: 0.3 });
  for (const s of [-1, 1]) {
    const ear = new T.Mesh(new T.SphereGeometry(0.13, 12, 10), mat); ear.position.set(s * 0.26, 2.02, -0.02); body.add(ear);
    const eye = new T.Mesh(new T.SphereGeometry(0.08, 12, 10), white); eye.position.set(s * 0.13, 1.78, 0.32); body.add(eye);
    const pupil = new T.Mesh(new T.SphereGeometry(0.04, 8, 6), dark); pupil.position.set(s * 0.13, 1.78, 0.39); body.add(pupil);
    const foot = new T.Mesh(new T.SphereGeometry(0.17, 12, 10), mat); foot.scale.set(1, 0.6, 1.3); foot.position.set(s * 0.2, 0.08, 0.06); root.add(foot);
  }
  const smile = new T.Mesh(new T.TorusGeometry(0.09, 0.016, 6, 12, Math.PI), dark); smile.rotation.z = Math.PI; smile.position.set(0, 1.62, 0.35); body.add(smile);
  // a little tuft of cotton-candy hair on top
  const tuftMat = fluffMats[Math.floor(rnd(0, fluffMats.length))];
  const hairList = [];
  for (const [x, y, z, r] of [[0, 2.08, 0.02, 0.15], [-0.11, 2.04, -0.04, 0.11], [0.11, 2.04, -0.05, 0.11], [0.02, 2.17, -0.06, 0.1]]) {
    const t = new T.Mesh(fluffGeo, tuftMat); t.scale.setScalar(r); t.position.set(x, y, z); body.add(t); hairList.push(t);
  }
  const leftArm = new T.Mesh(new T.CapsuleGeometry(0.1, 0.35, 4, 8), mat); leftArm.position.set(-0.5, 1.05, 0); leftArm.rotation.z = -0.4; body.add(leftArm);
  const rig = addArmRig(body, new V3(0.46, 1.3, 0), mat, mat, 0.45);
  root.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return { root, body, arm: rig.pivot, holder: rig.holder, mats, headY: 2.35, headTop: 2.08, hair: hairList, hairColor: '#' + tuftMat.color.getHexString() };
}

function makeUmbrella(colorTex) {
  const g = new T.Group();
  const canopyTex = (colorTex || umbrellaTex).clone(); canopyTex.repeat.set(1, 1);
  const canopy = new T.Mesh(new T.ConeGeometry(1.6, 0.8, 8, 1, true), new T.MeshStandardMaterial({ map: canopyTex, side: T.DoubleSide, roughness: 0.6 }));
  canopy.position.y = 3.6; g.add(canopy);
  const pole = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 1.8, 6), stickMat); pole.position.y = 2.8; g.add(pole);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

function makeNameTag(name) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 80;
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
  const sprite = new T.Sprite(new T.SpriteMaterial({ map: tex, depthWrite: false, transparent: true }));
  sprite.scale.set(2.6, 0.8, 1);
  const draw = (frac, hp) => {
    const g = c.getContext('2d'); g.clearRect(0, 0, 256, 80);
    g.font = 'bold 24px Trebuchet MS, sans-serif'; g.textAlign = 'center';
    g.lineWidth = 5; g.strokeStyle = 'rgba(50,10,50,0.85)'; g.strokeText(name, 128, 26);
    g.fillStyle = '#fff'; g.fillText(name, 128, 26);
    g.fillStyle = 'rgba(40,10,40,0.75)'; roundRect(g, 18, 38, 220, 22, 11); g.fill();
    const grad = g.createLinearGradient(20, 0, 236, 0); grad.addColorStop(0, '#ff6aa8'); grad.addColorStop(1, '#8fe3ff');
    g.fillStyle = grad; roundRect(g, 20, 40, Math.max(0, 216 * frac), 18, 9); g.fill();
    g.font = 'bold 15px Trebuchet MS, sans-serif'; g.fillStyle = '#fff'; g.fillText(fmt(hp), 128, 55);
    tex.needsUpdate = true;
  };
  return { sprite, draw };
}
function roundRect(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

// ---------------------------------------------------------------- particles & effects
const sprinkleGeo = new T.BoxGeometry(0.07, 0.07, 0.24);
const sprinkleMats = SPRINKLE_COLORS.map(c => new T.MeshStandardMaterial({ color: c, roughness: 0.4, emissive: c, emissiveIntensity: 0.25 }));
const particles = [];
for (let i = 0; i < 420; i++) {
  const m = new T.Mesh(sprinkleGeo, sprinkleMats[i % sprinkleMats.length]); m.visible = false; scene.add(m);
  particles.push({ m, v: new V3(), life: 0, spin: new V3() });
}
let pIdx = 0;
function sprinkleBurst(pos, n = 30, power = 7) {
  for (let i = 0; i < n; i++) {
    const p = particles[pIdx++ % particles.length];
    p.m.position.copy(pos); p.m.visible = true; p.m.scale.setScalar(1);
    p.v.set(rnd(-1, 1), rnd(0.4, 1.4), rnd(-1, 1)).normalize().multiplyScalar(rnd(0.4, 1) * power);
    p.spin.set(rnd(-12, 12), rnd(-12, 12), rnd(-12, 12));
    p.life = rnd(0.8, 1.5);
  }
}
const puffs = [];
for (let i = 0; i < 24; i++) {
  const m = new T.Mesh(fluffGeo, new T.MeshStandardMaterial({ color: '#fff', roughness: 1, transparent: true, opacity: 0, depthWrite: false }));
  m.visible = false; scene.add(m); puffs.push({ m, life: 0, max: 1, v: new V3() });
}
let puffIdx = 0;
function puffCloud(pos, color = '#ffe3f0', n = 8, size = 0.8) {
  for (let i = 0; i < n; i++) {
    const p = puffs[puffIdx++ % puffs.length];
    p.m.material.color.set(color); p.m.position.copy(pos).add(new V3(rnd(-0.6, 0.6), rnd(0, 1.2), rnd(-0.6, 0.6)));
    p.v.set(rnd(-1, 1), rnd(0.5, 2), rnd(-1, 1)); p.m.visible = true; p.life = p.max = rnd(0.6, 1.1); p.size = size * rnd(0.6, 1.2);
  }
}
const rings = [];
for (let i = 0; i < 6; i++) {
  const m = new T.Mesh(new T.RingGeometry(0.7, 1, 48), new T.MeshBasicMaterial({ color: '#ffd1ea', transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); rings.push({ m, life: 0 });
}
let ringIdx = 0;
function shockwave(pos, size = 1) { const r = rings[ringIdx++ % rings.length]; r.m.position.copy(pos); r.m.position.y += 0.15; r.life = 0.5 * Math.max(1, size * 0.6); r.max = r.life; r.size = size; r.m.visible = true; }

function updateEffects(dt) {
  updateHairBits(dt);
  for (const p of particles) {
    if (p.life <= 0) continue;
    p.life -= dt; p.v.y -= 18 * dt; p.m.position.addScaledVector(p.v, dt);
    const f = floorAt(p.m.position.x, p.m.position.z);
    if (p.m.position.y < f + 0.05) { p.m.position.y = f + 0.05; p.v.multiplyScalar(0.3); p.spin.multiplyScalar(0.5); }
    p.m.rotation.x += p.spin.x * dt; p.m.rotation.y += p.spin.y * dt; p.m.rotation.z += p.spin.z * dt;
    if (p.life < 0.3) p.m.scale.setScalar(Math.max(0.01, p.life / 0.3));
    if (p.life <= 0) p.m.visible = false;
  }
  for (const p of puffs) {
    if (p.life <= 0) continue;
    p.life -= dt; const t = 1 - p.life / p.max;
    p.m.position.addScaledVector(p.v, dt); p.m.scale.setScalar(p.size * (0.5 + t * 1.3));
    p.m.material.opacity = 0.85 * (1 - t);
    if (p.life <= 0) p.m.visible = false;
  }
  for (const r of rings) {
    if (r.life <= 0) continue;
    r.life -= dt; const t = 1 - r.life / (r.max || 0.5);
    r.m.scale.setScalar(1 + t * 6 * (r.size || 1)); r.m.material.opacity = 0.8 * (1 - t);
    if (r.life <= 0) r.m.visible = false;
  }
  // drifting sugar dust
  const arr = dust.geometry.attributes.position.array;
  for (let i = 0; i < dustCount; i++) {
    arr[i * 3] += Math.sin(clock.elapsedTime * 0.3 + i) * dt * 0.4;
    arr[i * 3 + 1] += dt * 0.25;
    if (arr[i * 3 + 1] > 40) arr[i * 3 + 1] = -10;
  }
  dust.geometry.attributes.position.needsUpdate = true;
}

// Floating damage numbers
const dmgLayer = document.body;
const floaters = [];
function floatText(text, worldPos, cls = '') {
  const el = document.createElement('div'); el.className = 'dmg ' + cls; el.textContent = text; dmgLayer.appendChild(el);
  floaters.push({ el, pos: worldPos.clone(), life: 0.9, vx: rnd(-0.6, 0.6) });
}
const tmpV = new V3();
function updateFloaters(dt) {
  for (let i = floaters.length - 1; i >= 0; i--) {
    const f = floaters[i]; f.life -= dt; f.pos.y += dt * 1.6; f.pos.x += f.vx * dt;
    tmpV.copy(f.pos).project(camera);
    if (f.life <= 0 || tmpV.z > 1) { f.el.remove(); floaters.splice(i, 1); continue; }
    f.el.style.left = ((tmpV.x + 1) / 2 * window.innerWidth) + 'px';
    f.el.style.top = ((1 - tmpV.y) / 2 * window.innerHeight) + 'px';
    f.el.style.opacity = Math.min(1, f.life * 2.5);
  }
}

// ---------------------------------------------------------------- sound (tiny synth)
let actx = null, muted = false;
function initAudio() {
  if (actx) { if (actx.state === 'suspended') actx.resume(); return; }
  try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; }
}
function tone(f0, f1, dur, type = 'sine', vol = 0.2, delay = 0) {
  if (!actx || muted) return;
  const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
}
const sfx = {
  swing: () => tone(500, 160, 0.16, 'triangle', 0.05),
  bonk: () => { tone(330, 110, 0.14, 'sine', 0.25); tone(900, 500, 0.06, 'square', 0.04); },
  thud: () => { tone(140, 40, 0.35, 'sine', 0.4); tone(600, 200, 0.12, 'triangle', 0.1); },
  hurt: () => tone(420, 260, 0.15, 'triangle', 0.12),
  pop: () => { tone(500, 1500, 0.12, 'sine', 0.25); tone(1500, 2400, 0.08, 'sine', 0.1, 0.08); },
  slurp: () => { tone(260, 620, 0.18, 'sine', 0.16); tone(640, 300, 0.16, 'sine', 0.1, 0.17); },
  squelch: () => { tone(190, 60, 0.22, 'sawtooth', 0.07); tone(900, 320, 0.12, 'sine', 0.12); },
  rip: () => { tone(1400, 200, 0.28, 'sawtooth', 0.09); tone(220, 1600, 0.14, 'square', 0.04, 0.06); tone(500, 1500, 0.12, 'sine', 0.15, 0.3); },
  quake: () => { tone(70, 28, 2.6, 'sawtooth', 0.12); tone(95, 35, 2.2, 'sine', 0.4); tone(50, 25, 3.0, 'triangle', 0.3, 0.25); tone(900, 200, 0.4, 'square', 0.05); },
  treeThud: () => { tone(400, 120, 0.25, 'triangle', 0.06); tone(110, 40, 0.45, 'sine', 0.35, 0.05); },
  dizzy: () => [880, 1175, 1480, 1175, 880].forEach((f, i) => tone(f, f * 1.02, 0.09, 'triangle', 0.07, i * 0.07)),
  sour: () => { tone(700, 1400, 0.12, 'square', 0.05); tone(300, 180, 0.3, 'triangle', 0.12, 0.1); },
  bubble: () => { tone(300, 900, 0.3, 'sine', 0.12); tone(600, 1200, 0.2, 'sine', 0.06, 0.12); },
  fizz: () => { for (let i = 0; i < 8; i++) tone(rnd(1500, 3500), rnd(800, 2000), 0.05, 'square', 0.025, i * 0.03); tone(200, 80, 0.35, 'sawtooth', 0.08); },
  shield: () => { tone(220, 440, 0.25, 'triangle', 0.12); tone(330, 660, 0.25, 'sine', 0.08, 0.08); },
  block: () => { tone(260, 140, 0.12, 'square', 0.06); tone(900, 700, 0.06, 'triangle', 0.08); },
  boing: () => { tone(180, 900, 0.3, 'sine', 0.18); },
  magnet: () => { tone(120, 240, 0.4, 'sawtooth', 0.06); tone(480, 240, 0.4, 'sine', 0.08); },
  whirl: () => { tone(300, 1200, 0.35, 'sawtooth', 0.05); tone(900, 500, 0.3, 'sine', 0.08, 0.1); },
  shoot: () => { tone(900, 300, 0.15, 'square', 0.05); tone(1600, 800, 0.08, 'sine', 0.05); },
  crackle: () => { for (let i = 0; i < 10; i++) tone(rnd(1200, 4000), rnd(600, 2000), 0.04, 'square', 0.035, i * 0.025); tone(160, 60, 0.3, 'sine', 0.2); },
  ghost: () => { tone(500, 900, 0.5, 'sine', 0.08); tone(750, 1300, 0.5, 'sine', 0.05, 0.1); },
  freeze: () => { tone(2400, 1200, 0.25, 'sine', 0.08); tone(1800, 2600, 0.2, 'triangle', 0.05, 0.08); },
  candy: () => { tone(1046, 1046, 0.07, 'triangle', 0.08); tone(1568, 1568, 0.1, 'triangle', 0.08, 0.06); },
  splash: () => { tone(300, 80, 0.4, 'sawtooth', 0.05); tone(200, 60, 0.4, 'sine', 0.2); },
  pickup: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.14, 'triangle', 0.12, i * 0.08)),
  win: () => [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, f, 0.2, 'triangle', 0.14, i * 0.12)),
  lose: () => [523, 440, 349, 262].forEach((f, i) => tone(f, f * 0.98, 0.25, 'triangle', 0.12, i * 0.16)),
};

// ---------------------------------------------------------------- entities
let entities = [], player = null;
let state = 'title';
let matchTime = 0, kills = 0, coinsThisMatch = 0, placeShown = 0;
let camYaw = Math.PI, camPitch = 0.25, shake = 0;
let zone = { r: 100, from: 100, to: 100, t0: 0, t1: 0, phase: 0 };

function makeEntity(opts) {
  const e = Object.assign({
    pos: new V3(), vel: new V3(), yaw: 0, alive: true, radius: 0.55, onGround: false,
    dropping: true, weapon: 'crook', aimYaw: 0, swingT: -1, hitDone: true, cd: 0, inMilk: 0, flash: 0, squash: 0,
    stormTick: 0, think: 0, target: null, wander: null, kills: 0,
  }, opts);
  e.hp = e.maxHp;
  scene.add(e.rig.root);
  e.umbrella = makeUmbrella(e.umbrellaTex); e.rig.root.add(e.umbrella);
  return e;
}

function makeRigFor(def) {
  let rig;
  if (def.kind === 'girl') {
    const L = def.look;
    rig = makeGirl({ dress: L.dress, dressMap: L.stripe ? stripeTexture('#ffffff', L.dress, 3) : null, skin: L.skin, hair: L.hair, accent: L.accent, bonnet: L.bonnet });
  } else rig = makeGummy({ color: def.color, soft: def.soft });
  rig.sc = def.scale;
  rig.root.scale.setScalar(def.scale);
  let starter;
  if (def.weapon === 'crook') starter = makeCaneMesh(2.3, 0.32, 0.065);
  else if (def.weapon === 'cane') starter = makeCaneMesh(1.5, 0.25, 0.07);
  else starter = makeLollipopMesh([def.color, '#ffffff', ['#ffe066', '#5fcfff', '#ff5f9a'][def.n % 3], '#ffffff']);
  rig.holder.add(starter);
  return { rig, starter };
}

function createPlayer() {
  const def = playingChar;
  const { rig, starter: crook } = makeRigFor(def);
  const hammer = makeHammerMesh(); hammer.visible = false; rig.holder.add(hammer);
  const sticky = makeStickyMesh(0.85); sticky.visible = false; rig.holder.add(sticky);
  const mega = makeMegaMesh(0.85); mega.visible = false; rig.holder.add(mega);
  const flavourMeshes = {};
  for (const fl of FLAVOURS) { const m = makeLollipopMesh(fl.colors); m.scale.setScalar(1.15); m.visible = false; rig.holder.add(m); flavourMeshes[fl.id] = m; }
  const p = makeEntity({ name: def.name, maxHp: def.hp, radius: 0.55 * def.scale, isPlayer: true, rig, weapons: { crook, hammer, sticky, mega, ...flavourMeshes }, hasHammer: false, sticky: 0, lollies: new Set(), hasMega: false, megaUsed: false });
  p.pos.set(SPAWN.x, 58, SPAWN.z);
  return p;
}

function createBot(def, i) {
  const { rig, starter: weaponMesh } = makeRigFor(def);
  const stickyMesh = makeStickyMesh(0.7); stickyMesh.visible = false; rig.holder.add(stickyMesh);
  const flavour = pickRivalFlavour();
  const isNew = RIVAL_NEW_FLAVOURS.includes(flavour.id);
  const flavourMesh = makeLollipopMesh(flavour.colors); flavourMesh.visible = false; rig.holder.add(flavourMesh);
  const tag = makeNameTag(def.name);
  tag.sprite.position.y = rig.headY + 0.35; rig.root.add(tag.sprite);
  const b = makeEntity({
    name: def.name, maxHp: def.hp, radius: 0.55 * def.scale, isPlayer: false, rig, tag,
    weaponMesh, stickyMesh, sticky: RIVAL_STICKY, usingSticky: false,
    flavour: flavour.id, flavourMesh, flavourUses: isNew ? RIVAL_NEW_USES : RIVAL_FLAVOUR_USES, flavourChance: isNew ? RIVAL_NEW_CHANCE : RIVAL_FLAVOUR_CHANCE, usingFlavour: null,
    botDmg: Math.round(rnd(90, 140) / 10) * 10, botCd: rnd(1.6, 2.2), speed: rnd(5.2, 6.2),
    umbrellaTex: stripeTexture('#ffffff', '#' + new T.Color(def.color).getHexString(), 2),
  });
  tag.draw(1, b.hp);
  const th = (i / RIVAL_COUNT) * Math.PI * 2 + rnd(-0.3, 0.3);
  const lr = rnd(0.35, 0.75) * islandRadius(th);
  b.landing = new V3(Math.cos(th) * lr, 0, Math.sin(th) * lr);
  b.pos.set(b.landing.x * 0.6 + rnd(-8, 8), rnd(52, 66), b.landing.z * 0.6 + rnd(-8, 8));
  return b;
}

function pickRivalFlavour() {
  const total = FLAVOURS.reduce((t, f) => t + (RIVAL_FLAVOUR_WEIGHT[f.id] ?? 1), 0);
  let r = Math.random() * total;
  for (const f of FLAVOURS) { const wgt = RIVAL_FLAVOUR_WEIGHT[f.id] ?? 1; if (wgt <= 0) continue; r -= wgt; if (r <= 0) return f; }
  return FLAVOURS.find(f => (RIVAL_FLAVOUR_WEIGHT[f.id] ?? 1) > 0);
}
function weaponDef(e) { return e.isPlayer ? WEAPONS[e.weapon] : (e.usingSticky ? WEAPONS.sticky : e.usingFlavour ? WEAPONS[e.usingFlavour] : WEAPONS.bot); }
// Which flavour power this swing has (player or rival), or null.
function swingFlavour(e) { return e.isPlayer ? (FLAVOUR_IDS.includes(e.weapon) ? e.weapon : null) : e.usingFlavour; }
function isStickySwing(e) { return e.isPlayer ? e.weapon === 'sticky' : e.usingSticky; }

function startSwing(e) {
  const w = weaponDef(e);
  if (e.swingT >= 0 || e.cd > 0 || e.dropping || !e.alive) return;
  const sf = swingFlavour(e);
  if (sf === 'ghost') {
    if (e.ghost > 0) return;
    if (e.ghostCd > 0) { if (e.isPlayer) { floatText(`Ghost Mint recharging: ${Math.ceil(e.ghostCd)}s`, e.pos.clone().add(new V3(0, 2.6, 0)), 'me'); e.cd = 0.8; } return; }
  } else if (e.ghost > 0) endGhost(e);
  if (sf === 'choco') {
    if (e.shield) { if (e.isPlayer) { floatText('Shield already on!', e.pos.clone().add(new V3(0, 2.6, 0)), 'me'); e.cd = 0.8; } return; }
    if (e.shieldCd > 0) { if (e.isPlayer) { floatText(`Chocolate Shield recharging: ${Math.ceil(e.shieldCd)}s`, e.pos.clone().add(new V3(0, 2.6, 0)), 'me'); e.cd = 0.8; } return; }
  }
  if (sf === 'jelly' && !e.onGround) return;
  e.swingT = 0; e.hitDone = false; e.cd = e.isPlayer ? w.cd : e.botCd;
  if (isStickySwing(e)) {
    // the "Slurp!" is also your warning that a rival is about to stick one on you
    const near = e.isPlayer || (player && Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z) < 25);
    if (near) {
      sfx.slurp();
      setTimeout(() => { if (e.alive) floatText('Slurp!', e.pos.clone().add(new V3(0, 2.5, 0)), 'pink'); }, 200);
    }
  } else if (e.isPlayer) sfx.swing();
}
// Lick pose: bring the lollipop up to the face, wiggle, then push it forward onto a rival's head.
function stickyPose(t, w) {
  if (t < w.wind) { const k = ease(t / w.wind); return { x: lerp(-0.5, -1.25, k), z: lerp(0, 0.75, k) + (k > 0.6 ? Math.sin(t * 70) * 0.08 : 0) }; }
  if (t < w.strike) { const k = (t - w.wind) / (w.strike - w.wind); return { x: lerp(-1.25, -1.75, k), z: lerp(0.75, 0, k) }; }
  const k = ease((t - w.strike) / (1 - w.strike)); return { x: lerp(-1.75, -0.5, k), z: 0 };
}

function armAngle(t, w) {
  const idle = -0.5, up = -2.8, down = 0.25;
  if (t < w.wind) return lerp(idle, up, ease(t / w.wind));
  if (t < w.strike) return lerp(up, down, (t - w.wind) / (w.strike - w.wind));
  return lerp(down, idle, ease((t - w.strike) / (1 - w.strike)));
}

function forwardOf(yaw) { return new V3(Math.sin(yaw), 0, Math.cos(yaw)); }

function doHit(e) {
  const w = weaponDef(e);
  const fwd = forwardOf(e.yaw);
  const hits = [];
  for (const o of entities) {
    if (o === e || !o.alive || o.dropping) continue;
    const d = new V3(o.pos.x - e.pos.x, 0, o.pos.z - e.pos.z);
    const dist = d.length();
    if (dist > w.range + o.radius || Math.abs(o.pos.y - e.pos.y) > 2.5) continue;
    if (!w.spin && dist > 0.6 && d.normalize().dot(fwd) < 0.35) continue;
    hits.push({ o, dist });
  }
  hits.sort((a, b) => a.dist - b.dist);
  if (e.isPlayer && e.weapon === 'mega') { earthquake(e); return; }
  const flv = swingFlavour(e);
  if (flv === 'pop') { shootPop(e); return; }
  if (flv === 'ghost') { goGhost(e); return; }
  if (flv === 'choco') { giveShield(e); return; }
  if (flv === 'jelly') { jellyJump(e); return; }
  if (flv === 'magnet') { magnetPull(e); return; }
  if (flv === 'mint') {
    const at = e.pos.clone(); at.y = floorAt(at.x, at.z) + 0.3;
    shockwave(at, 1.2); puffCloud(at.clone().add(new V3(0, 0.8, 0)), '#d8fff0', 8, 0.8); sprinkleBurst(at.clone().add(new V3(0, 1, 0)), 24, 7);
    if (e.isPlayer || (player && Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z) < 25)) { sfx.whirl(); floatText('SWIRL!', at.clone().add(new V3(0, 2.6, 0)), 'pink'); }
  }
  if (isStickySwing(e)) { stickyHit(e, hits); return; }
  const list = w.multi ? hits : hits.slice(0, 1);
  const impact = e.pos.clone().addScaledVector(fwd, e.weapon === 'hammer' && e.isPlayer ? 3.0 : 1.8);
  impact.y = floorAt(impact.x, impact.z) + 0.3;
  for (const { o } of list) {
    if (o.shield) { blockHit(o); continue; }
    const dmg = e.isPlayer ? Math.round(w.dmg * rnd(0.9, 1.1) * (e.sour > 0 ? 0.5 : 1) / 10) * 10 : Math.round(e.botDmg * (e.sour > 0 ? 0.5 : 1));
    const dir = new V3(o.pos.x - e.pos.x, 0, o.pos.z - e.pos.z).normalize();
    o.vel.addScaledVector(dir, w.knock); o.vel.y += w.knock * 0.35; o.onGround = false;
    const fl = swingFlavour(e);
    if (o.bubble && fl !== 'bubble') popBubble(o);
    damage(o, dmg, e);
    if (fl && o.alive) applyFlavour(fl, o, e);
  }
  if (swingFlavour(e) === 'fizz') {
    const near = e.isPlayer || (player && Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z) < 25);
    const fizzAt = e.pos.clone().addScaledVector(fwd, 2.2); fizzAt.y += 1.2;
    puffCloud(fizzAt, '#fff2e0', 7, 0.7); sprinkleBurst(fizzAt, 30, 9); shockwave(impact, 0.8);
    if (near) { sfx.fizz(); floatText('FIZZ!', fizzAt.clone().add(new V3(0, 1, 0)), 'gold'); }
    if (e.isPlayer) shake = Math.max(shake, 0.3);
  }
  if (swingFlavour(e) === 'honey') { spawnHoney(impact, e); if (e.isPlayer || (player && Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z) < 25)) sfx.squelch(); }
  if (e.isPlayer && e.weapon === 'hammer') {
    shake = 0.6; sfx.thud(); shockwave(impact); sprinkleBurst(impact, 24, 8); puffCloud(impact, '#f6dcc6', 5, 0.7);
  } else if (list.length) {
    sprinkleBurst(list[0].o.pos.clone().add(new V3(0, 1.3, 0)), 12, 5);
    if (e.isPlayer || list[0].o.isPlayer) sfx.bonk();
  }
}

// ---------- Flavour lollipop powers
const FLAVOUR_IDS = ['rainbow', 'apple', 'blueraz', 'honey', 'bubble', 'fizz', 'mint', 'pop', 'ghost', 'choco', 'jelly', 'magnet'];
const starGeo = new T.OctahedronGeometry(0.11, 0);
const starMat = new T.MeshStandardMaterial({ color: '#ffe35a', emissive: '#ffd21f', emissiveIntensity: 0.8, roughness: 0.3 });
const bubbleGeo = new T.SphereGeometry(1.35, 28, 20);
const bubbleMat = new T.MeshPhysicalMaterial({ color: '#ff9cf0', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.38, emissive: '#f06bff', emissiveIntensity: 0.15, depthWrite: false });
const shots = [];
const popGeo = new T.IcosahedronGeometry(0.28, 1);
const popMat = new T.MeshStandardMaterial({ color: '#ff5a36', emissive: '#ff9a4d', emissiveIntensity: 0.9, roughness: 0.3, flatShading: true });
function shootPop(e) {
  const fwd = forwardOf(e.yaw);
  const m = new T.Mesh(popGeo, popMat);
  const start = e.pos.clone().addScaledVector(fwd, 0.9); start.y += 1.3;
  m.position.copy(start); scene.add(m);
  shots.push({ m, owner: e, dir: fwd, dist: 0, max: e.isPlayer ? WEAPONS.pop.range : RIVAL_POP_RANGE + 4, sparkT: 0 });
  if (e.isPlayer || (player && Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z) < 30)) sfx.shoot();
}
function updateShots(dt) {
  for (let i = shots.length - 1; i >= 0; i--) {
    const s = shots[i], step = POP_SPEED * dt;
    s.m.position.addScaledVector(s.dir, step); s.dist += step;
    const p = s.m.position;
    if (insideIsland(p.x, p.z, 0)) p.y = Math.max(p.y - dt * 0.5, cakeHeight(p.x, p.z) + 1.0);  // skims over the cake
    s.m.rotation.x += dt * 12; s.m.rotation.y += dt * 9;
    s.sparkT -= dt; if (s.sparkT <= 0) { s.sparkT = 0.06; sprinkleBurst(p.clone(), 1, 1.5); }
    let hit = s.dist >= s.max || p.y < SEA;
    if (!hit) for (const o of entities) {
      if (o === s.owner || !o.alive || o.dropping) continue;
      if (Math.hypot(o.pos.x - p.x, o.pos.z - p.z) < o.radius + 0.6 && Math.abs(o.pos.y + 1 - p.y) < 1.8) { hit = true; break; }
    }
    if (!hit) for (const ob of obstacles) if (ob.r > 0 && Math.hypot(ob.x - p.x, ob.z - p.z) < ob.r) { hit = true; break; }
    if (hit) { popExplode(s); scene.remove(s.m); shots.splice(i, 1); }
  }
}
function popExplode(s) {
  const at = s.m.position.clone(), by = s.owner;
  sprinkleBurst(at, 36, 8); puffCloud(at, '#ffe0c8', 5, 0.6); shockwave(at.clone().setY(floorAt(at.x, at.z) + 0.1), 0.6);
  const heard = player && Math.hypot(at.x - player.pos.x, at.z - player.pos.z) < 30;
  if (heard) { sfx.crackle(); floatText('POP POP!', at.clone().add(new V3(0, 0.8, 0)), 'gold'); }
  for (const o of entities) {
    if (o === by || !o.alive || o.dropping) continue;
    const dx = o.pos.x - at.x, dz = o.pos.z - at.z, d = Math.hypot(dx, dz);
    if (d > POP_RADIUS + o.radius || Math.abs(o.pos.y + 1 - at.y) > 2.5) continue;
    if (d > 0.01) { o.vel.x += dx / d * WEAPONS.pop.knock; o.vel.z += dz / d * WEAPONS.pop.knock; }
    o.vel.y += 4; o.onGround = false;
    if (o.bubble) popBubble(o);
    const dmg = by && by.isPlayer ? Math.round(WEAPONS.pop.dmg * rnd(0.9, 1.1) * (by.sour > 0 ? 0.5 : 1) / 10) * 10 : (by ? Math.round(by.botDmg * 1.5) : 200);
    if (o.isPlayer) showMsg('POP POP POP!', 'A popping candy ball exploded next to you!', 2);
    damage(o, dmg, by && by.alive ? by : null);
  }
}
function clearShots() { for (const s of shots) scene.remove(s.m); shots.length = 0; }

// ---------- Chocolate Shield
const shieldGeo = new T.SphereGeometry(1, 26, 18);
const shieldMat = new T.MeshPhysicalMaterial({ color: '#7a4320', roughness: 0.25, clearcoat: 1, transparent: true, opacity: 0.42, emissive: '#3a1a0c', emissiveIntensity: 0.2, depthWrite: false });
function dmgOf(e, base) { return e.isPlayer ? Math.round(base * rnd(0.9, 1.1) * (e.sour > 0 ? 0.5 : 1) / 10) * 10 : Math.round(e.botDmg * 1.2 * (e.sour > 0 ? 0.5 : 1)); }
function heardBy(e) { return e.isPlayer || (player && Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z) < 25); }
function giveShield(e) {
  if (e.shield) return;
  const m = new T.Mesh(shieldGeo, shieldMat); m.scale.set(0.95, 1.35, 0.95); m.position.y = 1.15; e.rig.root.add(m);
  e.shield = { hits: SHIELD_HITS, t: SHIELD_TIME, mesh: m }; e.shieldCd = SHIELD_RECHARGE;
  sprinkleBurst(e.pos.clone().add(new V3(0, 1.4, 0)), 14, 3);
  if (heardBy(e)) { sfx.shield(); floatText('SHIELD!', e.pos.clone().add(new V3(0, 2.8, 0)), 'gold'); }
  if (e.isPlayer) showMsg('Chocolate Shield!', `It blocks the next ${SHIELD_HITS} hits (or lasts ${SHIELD_TIME} seconds).`, 2.5);
}
function blockHit(o) {
  if (!o.shield) return;
  o.shield.hits--;
  const at = o.pos.clone().add(new V3(0, 1.6, 0));
  sprinkleBurst(at, 10, 4);
  if (heardBy(o)) { sfx.block(); floatText('BLOCKED!', at.clone().add(new V3(0, 0.8, 0)), 'gold'); }
  if (o.shield.hits <= 0) removeShield(o, true);
}
function removeShield(o, broke) {
  if (!o.shield) return;
  o.rig.root.remove(o.shield.mesh); o.shield = null;
  puffCloud(o.pos.clone().add(new V3(0, 1.2, 0)), '#c98a5a', 5, 0.6);
  if (o.isPlayer) floatText(broke ? 'Shield broke!' : 'Shield melted', o.pos.clone().add(new V3(0, 2.6, 0)), 'me');
}
// ---------- Grape Jelly bounce and slam
function jellyJump(e) {
  e.vel.y = JELLY_JUMP; e.onGround = false; e.jelly = { t: 0 }; e.squash = 1;
  puffCloud(e.pos.clone().add(new V3(0, 0.3, 0)), '#d8c4ff', 5, 0.6);
  if (heardBy(e)) { sfx.boing(); floatText('BOING!', e.pos.clone().add(new V3(0, 2.6, 0)), 'pink'); }
}
function jellySlam(e) {
  e.jelly = null; e.squash = 1;
  const at = e.pos.clone(); at.y = floorAt(at.x, at.z) + 0.2;
  shockwave(at, 1.6); shockwave(at, 1); sprinkleBurst(at.clone().add(new V3(0, 0.5, 0)), 30, 9); puffCloud(at.clone().add(new V3(0, 0.4, 0)), '#c9a8ff', 8, 0.9);
  if (heardBy(e)) { sfx.thud(); floatText('SLAM!', at.clone().add(new V3(0, 2.4, 0)), 'pink'); }
  if (e.isPlayer) shake = Math.max(shake, 0.6);
  for (const o of entities) {
    if (o === e || !o.alive || o.dropping) continue;
    const dx = o.pos.x - e.pos.x, dz = o.pos.z - e.pos.z, d = Math.hypot(dx, dz);
    if (d > JELLY_RADIUS + o.radius || Math.abs(o.pos.y - e.pos.y) > 3) continue;
    if (o.shield) { blockHit(o); continue; }
    if (d > 0.01) { o.vel.x += dx / d * WEAPONS.jelly.knock; o.vel.z += dz / d * WEAPONS.jelly.knock; }
    o.vel.y += 7; o.onGround = false; o.squash = 1;
    if (o.bubble) popBubble(o);
    if (o.isPlayer) showMsg('BOING!', 'A jelly slam bounced you away!', 2);
    damage(o, dmgOf(e, WEAPONS.jelly.dmg), e);
  }
}
// ---------- Candy Magnet
function magnetPull(e) {
  const fwd = forwardOf(e.yaw), reach = e.isPlayer ? MAGNET_RANGE : RIVAL_MAGNET_RANGE + 1;
  let pulled = 0;
  for (const o of entities) {
    if (o === e || !o.alive || o.dropping || o.ghost > 0) continue;
    const dx = o.pos.x - e.pos.x, dz = o.pos.z - e.pos.z, d = Math.hypot(dx, dz);
    if (d > reach || d < 1.4 || (dx * fwd.x + dz * fwd.z) / d < 0.3) continue;
    if (o.shield) { blockHit(o); continue; }
    const k = Math.min(MAGNET_PULL, d * 2.2);
    o.vel.x = -dx / d * k; o.vel.z = -dz / d * k; o.vel.y = 5; o.onGround = false;
    if (o.bubble) popBubble(o);
    sprinkleBurst(o.pos.clone().add(new V3(0, 1.2, 0)), 8, 3);
    if (o.isPlayer) showMsg('PULLED IN!', 'A candy magnet dragged you towards a rival!', 2);
    damage(o, dmgOf(e, WEAPONS.magnet.dmg), e);
    pulled++;
  }
  if (e.isPlayer) for (const c of candies) {
    const dx = e.pos.x - c.x, dz = e.pos.z - c.z;
    if (Math.hypot(dx, dz) > MAGNET_CANDY_RANGE) continue;
    c.magnet = e; c.magnetT = 0;
  }
  shockwave(e.pos.clone().setY(floorAt(e.pos.x, e.pos.z) + 0.2), 1.4);
  if (heardBy(e)) { sfx.magnet(); floatText('PULL!', e.pos.clone().add(new V3(0, 2.7, 0)), 'gold'); }
}

const ghostMat = new T.MeshPhysicalMaterial({ color: '#dfeaff', roughness: 0.1, transparent: true, opacity: 0.16, emissive: '#bcd0ff', emissiveIntensity: 0.25, depthWrite: false });
function goGhost(e) {
  if (e.ghost > 0) return;
  e.ghost = GHOST_TIME; e.ghostCd = GHOST_RECHARGE;
  e.rig.root.traverse(o => { if (o.isMesh) { o.userData.realMat = o.material; o.material = ghostMat; o.castShadow = false; } });
  if (e.tag) e.tag.sprite.visible = false;
  puffCloud(e.pos.clone().add(new V3(0, 1, 0)), '#eef4ff', 8, 0.8); sfx.ghost();
  if (e.isPlayer) showMsg('You are SEE-THROUGH!', `Rivals can't find you for ${GHOST_TIME} seconds. Attacking makes you visible again.`, 3);
  for (const o of entities) if (o.target === e) o.target = null;
}
function endGhost(e) {
  if (!(e.ghost > 0)) return;
  e.ghost = 0;
  e.rig.root.traverse(o => { if (o.isMesh && o.userData.realMat) { o.material = o.userData.realMat; delete o.userData.realMat; o.castShadow = true; } });
  if (e.tag) e.tag.sprite.visible = true;
  puffCloud(e.pos.clone().add(new V3(0, 1, 0)), '#eef4ff', 5, 0.6);
  if (e.isPlayer) floatText('Visible!', e.pos.clone().add(new V3(0, 2.6, 0)), 'me');
}

function popBubble(o) {
  if (!o.bubble) return;
  o.rig.root.remove(o.bubble.mesh); o.bubble = null; o.onGround = false;
  const at = o.pos.clone(); at.y += 1.1;
  puffCloud(at, '#ffc4f4', 7, 0.8); sprinkleBurst(at, 16, 5);
  if (o.isPlayer || (player && Math.hypot(o.pos.x - player.pos.x, o.pos.z - player.pos.z) < 25)) { sfx.pop(); floatText('POP!', at.clone().add(new V3(0, 1, 0)), 'pink'); }
}
const iceGeo = new T.IcosahedronGeometry(1, 1);
const iceMat = new T.MeshPhysicalMaterial({ color: '#a8e2ff', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.55, emissive: '#4fb8ff', emissiveIntensity: 0.18, flatShading: true, depthWrite: false });
const FLAVOUR_HIT_MSG = {
  rainbow: ['You are DIZZY!', "It's hard to walk straight, and you can't swing for a few seconds."],
  apple: ['SOUR!', 'You shrank! You are slower and your hits are weaker for a few seconds.'],
  blueraz: ['You are FROZEN!', null],
  bubble: ['You are in a BUBBLE!', null],
  // (Chocolate Shield, Grape Jelly and Candy Magnet show their own messages)
  mint: ['SWIRL!', 'A peppermint whirlwind knocked you back.'],
  fizz: ['FIZZ!', 'Whoosh! A fizzy cola blast threw you backwards.'],
};
function applyFlavour(kind, o, by) {
  const head = o.pos.clone(); head.y += o.rig.headTop * o.rig.sc + 0.7;
  if (o.isPlayer && FLAVOUR_HIT_MSG[kind]) {
    const [t, sub] = FLAVOUR_HIT_MSG[kind];
    const what = kind === 'bubble' ? 'pop the bubble' : 'break the ice';
    showMsg(t, sub || (touch.on ? `Tap SWING fast to ${what}!` : `Click or press E fast to ${what}!`), 2.5);
    if (by) feed(`${by.name} hit you with a ${FLAVOURS.find(f => f.id === kind).name}!`);
  }
  if (kind === 'rainbow') {
    if (!o.starRing) {
      const ring = new T.Group(); ring.position.y = o.rig.headTop + 0.3;
      for (let i = 0; i < 3; i++) { const st = new T.Mesh(starGeo, starMat); const a = i / 3 * Math.PI * 2; st.position.set(Math.cos(a) * 0.38, 0, Math.sin(a) * 0.38); ring.add(st); }
      o.rig.body.add(ring); o.starRing = ring;
    }
    o.dizzy = DIZZY_TIME; floatText('DIZZY!', head, 'pink'); sfx.dizzy();
  } else if (kind === 'apple') {
    o.sour = SOUR_TIME; floatText('SOUR!', head, 'pink'); sfx.sour();
    puffCloud(head, '#c4ff8a', 5, 0.5);
  } else if (kind === 'bubble') {
    if (o.bubble || o.dropping) return;
    const m = new T.Mesh(bubbleGeo, bubbleMat); m.position.y = 1.1; o.rig.root.add(m);
    o.bubble = { t: BUBBLE_TIME, mesh: m, baseY: o.pos.y };
    floatText('BUBBLED!', head, 'pink'); sfx.bubble();
  } else if (kind === 'blueraz') {
    if (!o.ice) { const ice = new T.Mesh(iceGeo, iceMat); ice.scale.set(0.9, 1.4, 0.9); ice.position.y = 1.15; o.rig.root.add(ice); o.ice = ice; }
    o.frozen = FREEZE_TIME; o.vel.x = 0; o.vel.z = 0;
    floatText('FROZEN!', head, 'pink'); sfx.freeze();
    sprinkleBurst(head, 10, 3);
  }
}
const honeys = [];
const honeyMat = new T.MeshPhysicalMaterial({ color: '#ffb21f', roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.85, emissive: '#c77a00', emissiveIntensity: 0.15, depthWrite: false });
function spawnHoney(at, owner) {
  // A disc that follows the bumps of the cake, so the honey sits on the ground instead of cutting into it.
  const geo = new T.CircleGeometry(HONEY_RADIUS, 40, 0, Math.PI * 2); geo.rotateX(-Math.PI / 2);
  const baseY = Math.max(floorAt(at.x, at.z), SEA);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, Math.max(floorAt(at.x + pos.getX(i), at.z + pos.getZ(i)), SEA - 0.7) - baseY + 0.1);
  geo.computeVertexNormals();
  const m = new T.Mesh(geo, honeyMat.clone());
  m.position.set(at.x, baseY, at.z); m.receiveShadow = true; m.scale.set(0.2, 1, 0.2);
  scene.add(m);
  honeys.push({ m, x: at.x, z: at.z, t: HONEY_TIME, owner });
  floatText('HONEY!', at.clone().add(new V3(0, 1.2, 0)), 'gold');
}
function hasPower(o, kind) {
  return kind === 'rainbow' ? o.dizzy > 0 : kind === 'apple' ? o.sour > 0 : kind === 'blueraz' ? o.frozen > 0 : kind === 'honey' ? inHoney(o) : kind === 'bubble' ? !!o.bubble : false;
}
function inHoney(e) {
  for (const h of honeys) if (h.owner !== e && Math.hypot(e.pos.x - h.x, e.pos.z - h.z) < HONEY_RADIUS && e.onGround) return true;
  return false;
}
function updateHoney(dt) {
  for (let i = honeys.length - 1; i >= 0; i--) {
    const h = honeys[i]; h.t -= dt;
    const k = Math.min(1, h.m.scale.x + dt * 5); h.m.scale.set(k, 1, k);
    if (h.t < 1) h.m.material.opacity = 0.85 * Math.max(0, h.t);
    if (h.t <= 0) { scene.remove(h.m); h.m.geometry.dispose(); honeys.splice(i, 1); }
  }
}
function clearHoney() { for (const h of honeys) { scene.remove(h.m); h.m.geometry.dispose(); } honeys.length = 0; }
// Count down powers and tidy up their effects.
function updateStatus(e, dt) {
  if (e.dizzy > 0) {
    e.dizzy -= dt;
    if (e.starRing) e.starRing.rotation.y += dt * 6;
    if (e.dizzy <= 0 && e.starRing) { e.rig.body.remove(e.starRing); e.starRing = null; }
  }
  if (e.frozen > 0) {
    e.frozen -= dt;
    if (e.frozen <= 0 && e.ice) { e.rig.root.remove(e.ice); e.ice = null; sprinkleBurst(e.pos.clone().add(new V3(0, 1.2, 0)), 16, 4); }
  }
  if (e.sour > 0) e.sour -= dt;
  if (e.ghostCd > 0) e.ghostCd -= dt;
  if (e.shieldCd > 0) e.shieldCd -= dt;
  if (e.shield) { e.shield.t -= dt; e.shield.mesh.rotation.y += dt; if (e.shield.t <= 0) removeShield(e, false); }
  if (e.ghost > 0) { e.ghost -= dt; if (e.ghost <= 0) { e.ghost = 0.001; endGhost(e); } }
  if (e.bubble) { e.bubble.t -= dt; e.bubble.mesh.scale.setScalar(1 + Math.sin(clock.elapsedTime * 6) * 0.04); if (e.bubble.t <= 0) popBubble(e); }
  const want = e.rig.sc * (e.sour > 0 ? SOUR_SCALE : 1);
  const cur = e.rig.root.scale.x;
  if (Math.abs(cur - want) > 0.001) e.rig.root.scale.setScalar(lerp(cur, want, Math.min(1, dt * 8)));
}

function stickyHit(e, hits) {
  const head = e.pos.clone().add(new V3(0, 2.4, 0));
  let target = hits.length ? hits[0].o : null;
  if (!e.isPlayer && e.target && hits.some(h => h.o === e.target)) target = e.target;
  if (!target) { if (e.isPlayer) floatText('Missed! Get closer', head, 'me'); return; }
  if (target.stuck) { if (e.isPlayer) floatText('Already sticky!', head, 'me'); return; }
  if (target.shield) { blockHit(target); return; }
  e.sticky--;
  const m = makeStickyMesh(0.55);
  m.rotation.set(Math.PI, 0, rnd(-0.35, 0.35));       // upside down: the sticky ball sits in their hair
  m.position.set(rnd(-0.06, 0.06), target.rig.headTop + 0.05 + 1.35 * 0.55, -0.04);
  target.rig.body.add(m);
  target.stuck = { t: STICKY_STUCK_TIME, from: e, mesh: m };
  const th = target.pos.clone(); th.y += target.rig.headTop * target.rig.sc + 0.3;
  floatText('STUCK!', th, 'pink'); sfx.squelch();
  sprinkleBurst(th, 10, 3);
  if (e.isPlayer) {
    feed(`You stuck a lollipop in ${target.name}'s hair!`);
    if (e.sticky <= 0) e.switchTo = player.hasHammer ? 'hammer' : 'crook';
    updateWeaponUi();
  } else if (target.isPlayer) {
    feed(`${e.name} stuck a lollipop in your hair!`);
    showMsg('A sticky lollipop is stuck in your hair!', touch.on ? 'Tap SWING fast to pull it off!' : 'Click or press E fast to pull it off!', 2.5);
  } else feed(`${e.name} stuck a lollipop in ${target.name}'s hair`);
}
// Pressing fast helps you pull a sticky lollipop out of your hair sooner. It still takes your hair, though!
function needsWiggle() { return player && player.alive && (player.stuck || player.frozen > 0 || !!player.bubble); }
function wiggleFree() {
  if (!needsWiggle() || state !== 'play') return;
  if (player.bubble) {
    player.bubble.t -= BREAK_FREE;
    floatText('Wobble!', player.pos.clone().add(new V3(rnd(-0.4, 0.4), 2.6, 0)), 'me');
    tone(600 + rnd(0, 300), 400, 0.07, 'sine', 0.06);
    return;
  }
  if (player.frozen > 0) {
    player.frozen -= BREAK_FREE; player.squash = 0.4;
    floatText('Crack!', player.pos.clone().add(new V3(rnd(-0.4, 0.4), 2.6, 0)), 'me');
    tone(1800 + rnd(0, 600), 900, 0.06, 'square', 0.04);
    return;
  }
  player.stuck.t -= WIGGLE_FREE; player.squash = 0.6;
  floatText('Pull!', player.pos.clone().add(new V3(rnd(-0.4, 0.4), 2.6, 0)), 'me');
  tone(500 + rnd(0, 200), 300, 0.08, 'triangle', 0.06);
}
// ---------- The Mega Lollipop earthquake
const falling = [];
let quakeT = 0;
const dangerMat = new T.MeshBasicMaterial({ color: '#ff3f86', transparent: true, opacity: 0.3, depthWrite: false, side: T.DoubleSide });
function earthquake(e) {
  const c = e.pos.clone(); c.y = floorAt(c.x, c.z) + 0.2;
  e.hasMega = false; e.megaUsed = true;
  e.switchTo = e.hasHammer ? 'hammer' : (e.sticky > 0 ? 'sticky' : 'crook');
  shake = 1.6; quakeT = 3.2; sfx.quake();
  for (let i = 0; i < 4; i++) setTimeout(() => shockwave(c, 2 + i * 1.2), i * 160);
  sprinkleBurst(c, 90, 12); puffCloud(c, '#f6dcc6', 12, 1.4);
  showMsg('EARTHQUAKE!', 'Watch out for falling cotton candy trees! Run away from the pink zones!', 3.5);
  feed('You slammed the Mega Lollipop! EARTHQUAKE!');
  for (const o of entities) {
    if (o === e || !o.alive || o.dropping) continue;
    const dx = o.pos.x - c.x, dz = o.pos.z - c.z, d = Math.hypot(dx, dz);
    if (d < QUAKE_HIT_RADIUS) {
      if (d > 0.01) { o.vel.x += dx / d * 9; o.vel.z += dz / d * 9; }
      o.vel.y += 9; o.onGround = false;
      damage(o, QUAKE_HIT_DMG, e, 'quake');
    }
  }
  for (const t of trees) {
    const d = Math.hypot(t.position.x - c.x, t.position.z - c.z);
    if (d < QUAKE_TREE_RADIUS && !t.userData.fallen) toppleTree(t, c, d / 22, e);
  }
  updateWeaponUi();
}
function toppleTree(tree, center, delay, by) {
  const u = tree.userData; u.fallen = true;
  const dir = new V3(tree.position.x - center.x, 0, tree.position.z - center.z);
  if (dir.lengthSq() < 0.01) dir.set(1, 0, 0);
  dir.normalize().applyAxisAngle(new V3(0, 1, 0), rnd(-0.4, 0.4));
  const geo = new T.PlaneGeometry(u.width * 1.7, u.len); geo.rotateX(-Math.PI / 2);
  const zone = new T.Mesh(geo, dangerMat.clone());
  const mid = tree.position.clone().addScaledVector(dir, u.len / 2);
  zone.position.set(mid.x, Math.max(cakeHeight(mid.x, mid.z), tree.position.y) + 0.25, mid.z);
  zone.rotation.y = Math.atan2(dir.x, dir.z); zone.visible = false;
  scene.add(zone);
  falling.push({ tree, dir, axis: new V3(dir.z, 0, -dir.x), t: 0, delay, zone, by, landed: false });
}
const tmpQ = new T.Quaternion();
function updateFalling(dt) {
  if (quakeT > 0) { quakeT -= dt; shake = Math.max(shake, 0.4 * Math.min(1, quakeT)); }
  for (let i = falling.length - 1; i >= 0; i--) {
    const f = falling[i], u = f.tree.userData;
    f.t += dt;
    const t = f.t - f.delay;
    if (t < 0) continue;
    f.zone.visible = !f.landed;
    let angle;
    if (t < TREE_WOBBLE_TIME) {
      angle = Math.sin(t * 28) * 0.07 * (t / TREE_WOBBLE_TIME);
      f.zone.material.opacity = 0.18 + 0.22 * Math.abs(Math.sin(t * 10));
    } else {
      const k = Math.min(1, (t - TREE_WOBBLE_TIME) / 0.9);
      angle = 1.47 * k * k;
      if (k >= 1 && !f.landed) treeLands(f);
    }
    tmpQ.setFromAxisAngle(f.axis, angle);
    f.tree.quaternion.copy(tmpQ).multiply(u.q0);
    if (f.landed) falling.splice(i, 1);
  }
}
function treeLands(f) {
  const u = f.tree.userData;
  f.landed = true; u.ob.r = 0;
  scene.remove(f.zone); f.zone.geometry.dispose();
  const B = f.tree.position, end = B.clone().addScaledVector(f.dir, u.len * 0.75);
  end.y = floorAt(end.x, end.z) + 0.5;
  puffCloud(end, '#ffd0e8', 6, 1.0); sprinkleBurst(end, 14, 5);
  if (player && Math.hypot(player.pos.x - end.x, player.pos.z - end.z) < 30) { shake = Math.max(shake, 0.5); sfx.treeThud(); }
  for (const o of entities) {
    if (!o.alive || o.dropping) continue;
    const rx = o.pos.x - B.x, rz = o.pos.z - B.z;
    const along = rx * f.dir.x + rz * f.dir.z;
    const side = Math.abs(rx * f.dir.z - rz * f.dir.x);
    if (along > u.len * 0.2 && along < u.len + 0.4 && side < u.width * 0.9 + o.radius) {
      o.squash = 1; o.flat = 0.9;
      floatText('SQUISH!', o.pos.clone().add(new V3(0, 1.6, 0)), 'pink'); sfx.squelch();
      damage(o, TREE_CRUSH_DMG, f.by && f.by !== o ? f.by : null, 'tree');
    }
  }
}
// Rivals try to get out of the way of a wobbling tree.
function dodgeTrees(b, move) {
  for (const f of falling) {
    if (f.landed || f.t < f.delay) continue;
    const u = f.tree.userData, B = f.tree.position;
    const rx = b.pos.x - B.x, rz = b.pos.z - B.z;
    const along = rx * f.dir.x + rz * f.dir.z;
    const cross = rx * f.dir.z - rz * f.dir.x;
    if (along > 0 && along < u.len + 1 && Math.abs(cross) < u.width + 1.4) {
      const sgn = cross >= 0 ? 1 : -1;
      move.set(f.dir.z * sgn, 0, -f.dir.x * sgn).multiplyScalar(b.speed + 1);
      return true;
    }
  }
  return false;
}
function resetTrees() {
  for (const f of falling) { scene.remove(f.zone); f.zone.geometry.dispose(); }
  falling.length = 0; quakeT = 0;
  for (const t of trees) { const u = t.userData; t.quaternion.copy(u.q0); u.ob.r = u.r0; u.fallen = false; }
}

// ---------- Flavour lollipops to collect
const flavourPickups = FLAVOURS.map(fl => {
  let r = fl.rf || 0.62, x = 0, z = 0;
  for (let k = 0; k < 40; k++) {
    const R = islandRadius(fl.angle) * r;
    x = Math.cos(fl.angle) * R; z = Math.sin(fl.angle) * R;
    if (!obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.r + 2.5) && !nearStand(x, z, 6)) break;
    r *= 0.95;
  }
  const g = new T.Group();
  const lolly = makeLollipopMesh(fl.colors); lolly.scale.setScalar(1.5); g.add(lolly);
  const beam = new T.Mesh(new T.CylinderGeometry(0.7, 0.9, 10, 24, 1, true), new T.MeshBasicMaterial({ color: fl.dot, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending }));
  beam.position.y = 5; g.add(beam);
  g.position.set(x, cakeHeight(x, z) + 0.3, z);
  scene.add(g);
  return { fl, g, lolly, x, z, sparkleT: rnd(0, 0.6) };
});
function updateFlavours(dt) {
  for (const f of flavourPickups) {
    if (!f.g.visible) continue;
    f.lolly.rotation.y += dt * 1.6; f.lolly.position.y = 0.4 + Math.sin(clock.elapsedTime * 2.2 + f.x) * 0.2;
    f.sparkleT -= dt;
    if (f.sparkleT <= 0 && state !== 'title') { f.sparkleT = 0.6; sprinkleBurst(f.g.position.clone().add(new V3(0, 2, 0)), 2, 2); }
    if (player && player.alive && !player.dropping && state === 'play' && Math.hypot(player.pos.x - f.x, player.pos.z - f.z) < 2.0) {
      f.g.visible = false; sfx.pickup();
      sprinkleBurst(f.g.position.clone().add(new V3(0, 1.5, 0)), 40, 6);
      collectLolly(f.fl.id);
    }
  }
}
function collectLolly(id) {
  if (!player || player.lollies.has(id)) return;
  player.lollies.add(id);
  const kind = LOLLY_KINDS.find(k => k.id === id);
  const n = player.lollies.size, total = LOLLY_KINDS.length;
  if (kind.power) {
    showMsg(`You found the ${kind.name}!`, `${kind.power} (${n} of ${total} kinds of lollipop. Collect them all for the MEGA LOLLIPOP!)`, 3.5);
    if (player.swingT >= 0) player.switchTo = id; else setWeapon(id);
  }
  updateLollyBar();
  if (n === total && !player.hasMega && !player.megaUsed) {
    player.hasMega = true;
    setTimeout(() => {
      if (!player || !player.alive || state === 'over') return;
      if (player.swingT >= 0) player.switchTo = 'mega'; else setWeapon('mega');
      sfx.win();
      sprinkleBurst(player.pos.clone().add(new V3(0, 3, 0)), 80, 9);
      showMsg('MEGA LOLLIPOP!', `You collected every kind of lollipop! ${touch.on ? 'Tap SWING' : 'Click'} to slam the ground and make an EARTHQUAKE!`, 4.5);
      updateWeaponUi();
    }, 1200);
  }
}
function updateLollyBar() {
  const bar = $('lollyBar'); if (!bar) return;
  const have = player ? player.lollies : new Set();
  bar.innerHTML = LOLLY_KINDS.map(k => `<span class="ldot${have.has(k.id) ? ' got' : ''}" style="--c:${k.dot}" title="${k.name}"></span>`).join('') +
    `<span class="ltext">${have.size}/${LOLLY_KINDS.length}${player && player.megaUsed ? ' MEGA used' : player && player.hasMega ? ' MEGA!' : ''}</span>`;
}

// Tufts of hair fly off with a puff. Silly, not gory.
const hairBits = [];
const hairBitGeo = new T.SphereGeometry(0.1, 10, 8);
function hairFly(o) {
  const mat = o.rig.hair[0].material;
  const base = o.pos.clone(); base.y += o.rig.headTop * o.rig.sc;
  const back = forwardOf(o.yaw).multiplyScalar(-1);
  for (let i = 0; i < 6; i++) {
    const m = new T.Mesh(hairBitGeo, mat); m.position.copy(base).add(new V3(rnd(-0.15, 0.15), rnd(0, 0.15), rnd(-0.15, 0.15)));
    m.scale.set(rnd(0.9, 1.6), rnd(0.7, 1.2), rnd(0.9, 1.6)); m.castShadow = true; scene.add(m);
    hairBits.push({ m, v: back.clone().multiplyScalar(rnd(1, 3)).add(new V3(rnd(-1.5, 1.5), rnd(5, 8), rnd(-1.5, 1.5))), spin: rnd(-8, 8), life: rnd(1.4, 2), s: m.scale.clone() });
  }
  puffCloud(base, o.rig.hairColor, 6, 0.55);
}
function updateHairBits(dt) {
  for (let i = hairBits.length - 1; i >= 0; i--) {
    const h = hairBits[i]; h.life -= dt;
    h.v.y -= 14 * dt; h.m.position.addScaledVector(h.v, dt);
    const f = floorAt(h.m.position.x, h.m.position.z) + 0.08;
    if (h.m.position.y < f) { h.m.position.y = f; h.v.multiplyScalar(0.25); }
    h.m.rotation.x += h.spin * dt; h.m.rotation.z += h.spin * 0.7 * dt;
    if (h.life < 0.4) h.m.scale.copy(h.s).multiplyScalar(Math.max(0.01, h.life / 0.4));
    if (h.life <= 0) { scene.remove(h.m); hairBits.splice(i, 1); }
  }
}
function pullOffSticky(o) {
  const st = o.stuck; o.stuck = null;
  o.rig.body.remove(st.mesh);
  if (!o.alive) return;
  const head = o.pos.clone(); head.y += o.rig.headTop * o.rig.sc + 0.4;
  if (!o.bald) {
    o.bald = true;
    for (const h of o.rig.hair) h.visible = false;
    hairFly(o); sfx.rip();
    floatText('YANK!', head.clone().add(new V3(0, 0.5, 0)), 'pink');
    if (o.isPlayer) showMsg('YANK!', 'Your hair came off with the lollipop! Pip is bald for the rest of the match.', 3);
    else if (st.from && st.from.isPlayer) feed(`Yank! ${o.name} pulled it off and their hair came too!`);
    damage(o, STICKY_RIP_DMG, st.from);
  } else {
    floatText('Boing!', head.clone().add(new V3(0, 0.5, 0)), 'pink'); sfx.bonk();
    damage(o, STICKY_BALD_DMG, st.from);
  }
}

function damage(o, amount, from, cause) {
  if (!o.alive) return;
  if (o.shield && from && from !== o) { blockHit(o); return; }
  o.lastCause = cause || (from ? 'hit' : 'storm');
  o.hp = Math.max(0, o.hp - amount);
  o.flash = 0.15; o.squash = 1;
  const head = o.pos.clone(); head.y += o.rig.headY * o.rig.sc;
  if (o.isPlayer) { floatText('-' + fmt(amount), head, 'me'); sfx.hurt(); $('hurt').style.opacity = 1; setTimeout(() => { $('hurt').style.opacity = 0; }, 140); }
  else if (from && from.isPlayer) floatText(fmt(amount), head, amount >= 600 ? 'big' : '');
  if (o.tag) o.tag.draw(o.hp / o.maxHp, o.hp);
  if (o.hp <= 0) popEntity(o, from);
}

function popEntity(o, from) {
  o.alive = false;
  if (o.stuck) { o.rig.body.remove(o.stuck.mesh); o.stuck = null; }
  const center = o.pos.clone(); center.y += 1.2;
  sprinkleBurst(center, 70, 9); puffCloud(center, o.isPlayer ? '#ffd0e6' : '#fff0f7', 10, 1.0); sfx.pop();
  o.rig.root.visible = false;
  if (from) from.kills++;
  const n = 3 + Math.floor(rnd(0, 3));
  for (let i = 0; i < n; i++) spawnCandy(o.pos.x, o.pos.z, 10, true);
  const left = entities.filter(e => e.alive).length;
  if (o.isPlayer) {
    feed(from ? `${from.name} popped you!` : o.lastCause === 'tree' ? 'A cotton candy tree squished you!' : 'You got popped!');
    placeShown = left + 1;
    endMatch(false);
  } else {
    if (from && from.isPlayer) { kills++; addCoins(50, center); feed(`You popped ${o.name}! +50 coins`); }
    else if (from) feed(`${from.name} popped ${o.name}`);
    else feed(o.lastCause === 'tree' ? `${o.name} got squished by a cotton candy tree` : o.lastCause === 'milk' ? `${o.name} splashed out in the milk` : `${o.name} got lost in the Sugar Storm`);
    if (player.alive && left === 1) endMatch(true);
  }
}

// ---------------------------------------------------------------- physics
function physics(e, desired, dt) {
  if (e.jelly) e.jelly.t += dt;
  if (e.bubble) {   // floating in a bubblegum bubble: drift up and bob, no walking
    e.vel.set(0, 0, 0); e.onGround = false;
    const targetY = e.bubble.baseY + BUBBLE_HEIGHT + Math.sin(clock.elapsedTime * 2 + e.maxHp) * 0.3;
    e.pos.y = lerp(e.pos.y, targetY, Math.min(1, dt * 2));
    return;
  }
  const accel = e.onGround ? 12 : (e.dropping ? 2.5 : 3);
  const k = Math.min(1, dt * accel);
  e.vel.x += (desired.x - e.vel.x) * k;
  e.vel.z += (desired.z - e.vel.z) * k;

  // horizontal movement with cliff blocking
  const nx = e.pos.x + e.vel.x * dt, nz = e.pos.z + e.vel.z * dt;
  const blocked = (x, z) => floorAt(x, z) > e.pos.y + 1.1;
  if (!blocked(nx, nz)) { e.pos.x = nx; e.pos.z = nz; }
  else if (!blocked(nx, e.pos.z)) { e.pos.x = nx; e.vel.z = 0; }
  else if (!blocked(e.pos.x, nz)) { e.pos.z = nz; e.vel.x = 0; }
  else { e.vel.x = 0; e.vel.z = 0; }

  // obstacles (trees, crystals, gumdrops) and other characters
  for (const o of obstacles) {
    const dx = e.pos.x - o.x, dz = e.pos.z - o.z, d = Math.hypot(dx, dz), min = o.r + e.radius;
    if (d < min && d > 0.0001) { e.pos.x = o.x + dx / d * min; e.pos.z = o.z + dz / d * min; }
  }
  for (const o of entities) {
    if (o === e || !o.alive) continue;
    const dx = e.pos.x - o.pos.x, dz = e.pos.z - o.pos.z, d = Math.hypot(dx, dz), min = e.radius + o.radius;
    if (d < min && d > 0.0001 && Math.abs(e.pos.y - o.pos.y) < 2) { const push = (min - d) / 2; e.pos.x += dx / d * push; e.pos.z += dz / d * push; }
  }

  // vertical
  e.vel.y -= GRAVITY * dt;
  if (e.dropping) e.vel.y = Math.max(e.vel.y, -12);
  e.pos.y += e.vel.y * dt;
  const floor = floorAt(e.pos.x, e.pos.z);
  e.onGround = false;
  if (e.pos.y <= floor) {
    e.pos.y = floor; if (e.vel.y < 0) e.vel.y = 0; e.onGround = true;
    if (e.jelly && e.jelly.t > 0.25) { if (insideIsland(e.pos.x, e.pos.z, 0.2)) jellySlam(e); else e.jelly = null; }
    if (e.dropping) { e.dropping = false; e.umbrella.visible = false; puffCloud(e.pos, '#f6dcc6', 4, 0.6); if (e.isPlayer) showMsg('You landed on Sweet Island!', 'Find the Giant Hammer Lollipop. Look for the glowing sparkles.', 3); }
  }

  // fell into the strawberry-milk sea
  const inSea = !insideIsland(e.pos.x, e.pos.z, 0.2);
  if (inSea && e.pos.y <= SEA) {
    if (e.inMilk === 0) { puffCloud(e.pos.clone().setY(SEA), '#ffd6e2', 6, 0.9); if (e.isPlayer) sfx.splash(); }
    e.inMilk += dt;
    e.vel.x *= 0.9; e.vel.z *= 0.9;
    if (e.inMilk > 1.4) washAshore(e);
  } else e.inMilk = 0;
}

function washAshore(e) {
  const th = Math.atan2(e.pos.z, e.pos.x), r = islandRadius(th) * 0.8;
  e.pos.set(Math.cos(th) * r, 0, Math.sin(th) * r);
  for (const o of obstacles) if (Math.hypot(e.pos.x - o.x, e.pos.z - o.z) < o.r + 1) { e.pos.x *= 0.9; e.pos.z *= 0.9; }
  e.pos.y = cakeHeight(e.pos.x, e.pos.z) + 3; e.vel.set(0, 0, 0); e.inMilk = 0;
  if (e.isPlayer) showMsg('Splash!', 'The strawberry milk washed you back to shore.', 2.5);
  damage(e, 150, null, 'milk');
}

// ---------------------------------------------------------------- candy pickups (coins)
const candies = [];
const candyGeo = new T.SphereGeometry(0.26, 16, 12);
const wrapGeo = new T.ConeGeometry(0.16, 0.26, 10);
const candyColors = ['#ff5f9a', '#5fcfff', '#ffd23f', '#7ee08a', '#b77cff', '#ff8a3d'];
const candyMats = candyColors.map(c => candyMat({ color: c, emissive: c, emissiveIntensity: 0.2 }));
function spawnCandy(x, z, value = 5, burst = false) {
  const g = new T.Group(); const mat = candyMats[Math.floor(rnd(0, candyMats.length))];
  g.add(new T.Mesh(candyGeo, mat));
  for (const s of [-1, 1]) { const w = new T.Mesh(wrapGeo, mat); w.rotation.z = s * Math.PI / 2; w.position.x = s * 0.34; g.add(w); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const c = { g, value, x, z, y: floorAt(x, z) + (burst ? 1.5 : 0.7), vy: burst ? rnd(4, 8) : 0, vx: burst ? rnd(-3, 3) : 0, vz: burst ? rnd(-3, 3) : 0, phase: rnd(0, 6) };
  g.position.set(x, c.y, z); scene.add(g); candies.push(c);
}
function updateCandies(dt) {
  for (let i = candies.length - 1; i >= 0; i--) {
    const c = candies[i];
    if (c.magnet) {   // pulled by a Candy Magnet: hop up, then fly straight to whoever pulled it
      const m = c.magnet;
      c.magnetT += dt;
      if (!m.alive || c.magnetT > 4) { c.magnet = null; c.vy = -1; }
      else {
        const dx = m.pos.x - c.x, dz = m.pos.z - c.z, d = Math.hypot(dx, dz) || 1;
        const step = Math.min(d, (8 + c.magnetT * 30) * dt);
        c.x += dx / d * step; c.z += dz / d * step;
        c.y = lerp(c.y, m.pos.y + 1 + Math.min(1.5, d * 0.15), Math.min(1, dt * 8));
        c.vx = c.vz = c.vy = 0;
      }
    } else if (c.vy !== 0 || c.vx !== 0) {
      c.vy -= 20 * dt; c.x += c.vx * dt; c.z += c.vz * dt; c.y += c.vy * dt;
      if (!insideIsland(c.x, c.z, 1)) { c.x *= 0.97; c.z *= 0.97; }
      const f = floorAt(c.x, c.z) + 0.7;
      if (c.y <= f) { c.y = f; c.vy = 0; c.vx = 0; c.vz = 0; }
    }
    c.phase += dt;
    c.g.position.set(c.x, c.y + (c.vy === 0 ? Math.sin(c.phase * 2.5) * 0.15 : 0), c.z);
    c.g.rotation.y += dt * 2;
    if (player && player.alive && state === 'play' && Math.hypot(player.pos.x - c.x, player.pos.z - c.z) < 1.6 && Math.abs(player.pos.y + 0.8 - c.y) < 2) {
      scene.remove(c.g); candies.splice(i, 1); addCoins(c.value, new V3(c.x, c.y + 0.6, c.z)); sfx.candy();
    }
  }
}
function addCoins(n, at) {
  if (trialMode) return;
  savedCoins += n; coinsThisMatch += n; saveCoins();
  $('coins').textContent = fmt(savedCoins);
  const box = $('coinBox'); box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump');
  if (at) floatText('+' + n, at, 'gold');
}

// ---------------------------------------------------------------- weapon stands (Giant Hammer Lollipop, Pink Sticky Lollipop)
function makeStand(spot, item, glowColor, lightColor) {
  const g = new T.Group();
  const base = new T.Mesh(new T.CylinderGeometry(1.3, 1.5, 1.0, 32), new T.MeshStandardMaterial({ map: layerTex, roughness: 0.7 }));
  base.position.y = 0.4; base.castShadow = true; base.receiveShadow = true; g.add(base);
  const icing = new T.Mesh(new T.CylinderGeometry(1.35, 1.35, 0.15, 32), new T.MeshPhysicalMaterial({ color: '#ffd6ea', roughness: 0.4, clearcoat: 0.6 }));
  icing.position.y = 0.95; g.add(icing);
  const glow = new T.Mesh(new T.CylinderGeometry(1.1, 1.3, 12, 32, 1, true), new T.MeshBasicMaterial({ color: glowColor, transparent: true, opacity: 0.18, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending }));
  glow.position.y = 6.5; g.add(glow);
  item.position.y = 1.4; g.add(item);
  const light = new T.PointLight(lightColor, 25, 14, 2); light.position.y = 3.5; g.add(light);
  g.position.set(spot.x, cakeHeight(spot.x, spot.z) - 0.1, spot.z);
  scene.add(g);
  obstacles.push({ x: spot.x, z: spot.z, r: 0.2 });
  return { g, spot, item, sparkleT: 0, respawn: 0 };
}
const hammerStand = makeStand(HAMMER_SPOT, makeHammerMesh(), '#ffe9a8', '#ffd27a');
const stickyStand = makeStand(STICKY_SPOT, makeStickyMesh(1.3), '#ffb3da', '#ff7ec0');
const pedestal = hammerStand.g;
function updatePedestal(dt) {
  for (const st of [hammerStand, stickyStand]) {
    st.item.rotation.y += dt * 1.4; st.item.position.y = 1.4 + Math.sin(clock.elapsedTime * 2) * 0.2;
    if (!st.g.visible) {
      if (st.respawn > 0 && state === 'play') { st.respawn -= dt; if (st.respawn <= 0) { st.g.visible = true; sprinkleBurst(st.g.position.clone().add(new V3(0, 2, 0)), 30, 5); } }
      continue;
    }
    st.sparkleT -= dt;
    if (st.sparkleT <= 0 && state !== 'title') { st.sparkleT = 0.5; sprinkleBurst(st.g.position.clone().add(new V3(0, 2.5, 0)), 3, 2); }
  }
  if (!player || !player.alive || player.dropping || state !== 'play') return;
  const near = st => st.g.visible && Math.hypot(player.pos.x - st.spot.x, player.pos.z - st.spot.z) < 2.4;
  if (!player.hasHammer && near(hammerStand)) {
    player.hasHammer = true; hammerStand.g.visible = false; player.switchTo = null; setWeapon('hammer'); sfx.pickup(); collectLolly('hammer');
    sprinkleBurst(hammerStand.g.position.clone().add(new V3(0, 2, 0)), 50, 7);
    showMsg('You found the Giant Hammer Lollipop!', touch.on ? 'Tap SWING to smash. Tap the swap button to change weapons.' : 'Click to SMASH. Press 1 to 4 to swap weapons.', 3.5);
    updateWeaponUi();
  }
  if (player.sticky < STICKY_PER_PICKUP && near(stickyStand)) {
    player.sticky = STICKY_PER_PICKUP; stickyStand.g.visible = false; stickyStand.respawn = STICKY_RESPAWN; collectLolly('sticky');
    player.switchTo = null; setWeapon('sticky'); sfx.pickup();
    sprinkleBurst(stickyStand.g.position.clone().add(new V3(0, 2, 0)), 50, 7);
    showMsg(`You found ${STICKY_PER_PICKUP} Pink Sticky Lollipops!`, 'Lick one and stick it in a rival\'s hair. When they pull it off... YANK!', 4);
    updateWeaponUi();
  }
}
const WEAPON_ORDER = ['crook', 'hammer', 'sticky', 'rainbow', 'apple', 'blueraz', 'honey', 'bubble', 'fizz', 'mint', 'pop', 'ghost', 'choco', 'jelly', 'magnet', 'mega'];
const SHORT_NAME = { crook: 'Crook', hammer: 'Hammer', sticky: 'Sticky', rainbow: 'Rainbow', apple: 'Sour', blueraz: 'Ice', honey: 'Honey', bubble: 'Bubble', fizz: 'Fizz', mint: 'Mint', pop: 'Popping', ghost: 'Ghost', choco: 'Choco', jelly: 'Jelly', magnet: 'Magnet', mega: 'MEGA' };
const SLOT_COLOR = { crook: '#ffffff', hammer: '#ff4f9a', sticky: '#ff7ec0', rainbow: '#ffd23f', apple: '#8ff04f', blueraz: '#3fa8ff', honey: '#ffb21f', bubble: '#f06bff', fizz: '#c8743a', mint: '#2ee6b0', pop: '#ff5a36', ghost: '#bcd0ff', choco: '#7a4320', jelly: '#9b5cff', magnet: '#7a8a9a', mega: '#fff3a8' };
const STARTER_SHORT = { crook: 'Crook', cane: 'Cane', lollipop: 'Lollipop' };
function slotLabel(w) { return w === 'crook' ? STARTER_SHORT[playingChar.weapon] : SHORT_NAME[w]; }
function buildSlots() {
  // The weapon bar shows only the weapons you have, numbered in order (number keys pick them).
  $('slots').innerHTML = WEAPON_ORDER.map(w => `<div class="slot panel${w === 'mega' ? ' mega' : ''}" id="slot_${w}" data-w="${w}" style="--c:${SLOT_COLOR[w]}" hidden>` +
    `<b></b><span class="sl"></span></div>`).join('');
  $('slots').addEventListener('click', e => { const t = e.target.closest('.slot'); if (t && state === 'play') setWeapon(t.dataset.w); });
}
function hasWeapon(w) { return w === 'crook' || (w === 'hammer' && player.hasHammer) || (w === 'sticky' && player.sticky > 0) || (w === 'mega' && player.hasMega) || (FLAVOUR_IDS.includes(w) && player.lollies.has(w)); }
function setWeapon(w) {
  if (!player || !hasWeapon(w) || player.swingT >= 0) return;
  player.weapon = w;
  for (const k of WEAPON_ORDER) player.weapons[k].visible = k === w;
  updateWeaponUi();
}
function cycleWeapon() {
  if (!player) return;
  const i = WEAPON_ORDER.indexOf(player.weapon);
  for (let k = 1; k < WEAPON_ORDER.length; k++) { const w = WEAPON_ORDER[(i + k) % WEAPON_ORDER.length]; if (hasWeapon(w)) { setWeapon(w); return; } }
}
function updateWeaponUi() {
  if (!player) return;
  let n = 0;
  for (const w of WEAPON_ORDER) {
    const el = $('slot_' + w);
    const have = hasWeapon(w);
    el.hidden = !have;
    if (have) { n++; el.querySelector('b').textContent = n <= 10 ? n % 10 : ''; }
    el.classList.toggle('active', player.weapon === w);
    let label = slotLabel(w);
    if (w === 'sticky' && player.sticky > 0) label += ` x${player.sticky}`;
    if (w === 'mega' && player.megaUsed) label += ' (used)';
    if (w === 'ghost' && player.ghostCd > 0) label = `${Math.ceil(player.ghostCd)}s`;
    if (w === 'choco' && player.shieldCd > 0 && !player.shield) label = `${Math.ceil(player.shieldCd)}s`;
    if (w === 'choco' && player.shield) label = `Shield ${player.shield.hits}`;
    el.querySelector('.sl').textContent = label;
  }
  updateLollyBar();
  $('btnSwap').classList.toggle('locked', WEAPON_ORDER.filter(hasWeapon).length < 2);
  $('btnSwapLabel').textContent = slotLabel(player.weapon) + (player.weapon === 'sticky' ? ` x${player.sticky}` : '');
}

// ---------------------------------------------------------------- the Sugar Storm (shrinking zone)
const stormTex = canvasTexture(256, 64, (g, w, h) => {
  const grad = g.createLinearGradient(0, 0, 0, h); grad.addColorStop(0, 'rgba(200,120,255,0)'); grad.addColorStop(1, 'rgba(230,140,255,0.9)');
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,0.25)';
  for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 10, h);
});
stormTex.repeat.set(40, 1);
const stormWall = new T.Mesh(new T.CylinderGeometry(1, 1, 90, 96, 1, true), new T.MeshBasicMaterial({ map: stormTex, transparent: true, opacity: 0.55, side: T.DoubleSide, depthWrite: false, fog: false }));
stormWall.position.y = 20; stormWall.visible = false; scene.add(stormWall);
const ZONE_PLAN = [ // [start time, end time, end radius]
  [45, 125, 34], [150, 210, 12], [230, 270, 3],
];
function updateZone(dt) {
  const t = matchTime;
  let r = 100, info = '';
  let prevR = 100;
  for (let i = 0; i < ZONE_PLAN.length; i++) {
    const [a, b, end] = ZONE_PLAN[i];
    if (t < a) { r = prevR; info = `Sugar Storm closes in ${Math.ceil(a - t)}s`; break; }
    if (t < b) { r = lerp(prevR, end, (t - a) / (b - a)); info = 'The Sugar Storm is closing in!'; break; }
    prevR = end; r = end; info = i === ZONE_PLAN.length - 1 ? 'Final circle!' : '';
  }
  zone.r = r;
  stormWall.visible = r < 99;
  stormWall.scale.set(r, 1, r);
  stormTex.offset.x += dt * 0.05;
  $('zoneInfo').textContent = info;
  for (const e of entities) {
    if (!e.alive || e.dropping) continue;
    if (Math.hypot(e.pos.x, e.pos.z) > r) {
      e.stormTick += dt;
      if (e.stormTick >= 0.5) { e.stormTick -= 0.5; damage(e, STORM_DPS / 2, null); }
    } else e.stormTick = 0;
  }
  if (player) $('storm').classList.toggle('on', player.alive && !player.dropping && Math.hypot(player.pos.x, player.pos.z) > r);
}

// ---------------------------------------------------------------- input
const keys = {};
let mouseDown = false, rightDown = false, locked = false, hadLock = false;
window.addEventListener('keydown', e => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;  // typing a save code
  keys[e.code] = true;
  if (state === 'play') {
    const num = /^Digit([0-9])$/.exec(e.code);
    if (num) { const owned = WEAPON_ORDER.filter(hasWeapon); const w = owned[num[1] === '0' ? 9 : +num[1] - 1]; if (w) setWeapon(w); }
    if (e.code === 'KeyQ') cycleWeapon();
    if (e.code === 'KeyP') pause();
    if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
  }
  if (e.code === 'KeyE' && !e.repeat) wiggleFree();
  if (e.code === 'KeyM') muted = !muted;
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouseDown = false; });
canvas.addEventListener('mousedown', e => {
  if (state !== 'play') return;
  if (e.button === 0) { if (needsWiggle()) wiggleFree(); else mouseDown = true; }
  if (e.button === 2) rightDown = true;
  if (!locked) requestLock();
});
window.addEventListener('mouseup', e => { if (e.button === 0) mouseDown = false; if (e.button === 2) rightDown = false; });
canvas.addEventListener('contextmenu', e => e.preventDefault());
window.addEventListener('mousemove', e => {
  if (state !== 'play') return;
  // Ignore impossible jumps some browsers report right after capturing the mouse.
  if (Math.abs(e.movementX) > 250 || Math.abs(e.movementY) > 250) return;
  if (locked || rightDown) {
    camYaw -= e.movementX * 0.0028;
    camPitch = clamp(camPitch + e.movementY * 0.0022, -0.35, 1.15);
  }
});
window.addEventListener('wheel', e => { if (state === 'play' && player) cycleWeapon(); }, { passive: true });
function requestLock() {
  if (touch.on) return;
  try { const r = canvas.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (err) { /* not supported: right-drag to look */ }
}
document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === canvas;
  if (locked) hadLock = true;
  else if (state === 'play' && hadLock) pause();
});

// ---------------------------------------------------------------- touch controls (phones and tablets)
const touch = { on: false, stickId: null, mx: 0, my: 0, lookId: null, lx: 0, ly: 0, attack: false, jump: false };
function enableTouch() {
  if (touch.on) return;
  touch.on = true;
  document.body.classList.add('touch');
}
if (COARSE) enableTouch();
window.addEventListener('touchstart', enableTouch, { passive: true, capture: true });

const STICK_R = 52;
function stickCenter() { const r = $('stickBase').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
function setStick(t) {
  const c = stickCenter();
  let dx = t.clientX - c.x, dy = t.clientY - c.y;
  const d = Math.hypot(dx, dy);
  if (d > STICK_R) { dx *= STICK_R / d; dy *= STICK_R / d; }
  touch.mx = dx / STICK_R; touch.my = dy / STICK_R;
  $('stickKnob').style.transform = `translate(${dx}px, ${dy}px)`;
}
function findTouch(list, id) { for (const t of list) if (t.identifier === id) return t; return null; }
$('stickZone').addEventListener('touchstart', e => {
  e.preventDefault();
  if (touch.stickId === null) { const t = e.changedTouches[0]; touch.stickId = t.identifier; setStick(t); }
}, { passive: false });
canvas.addEventListener('touchstart', e => {
  e.preventDefault();
  if (touch.lookId === null) { const t = e.changedTouches[0]; touch.lookId = t.identifier; touch.lx = t.clientX; touch.ly = t.clientY; }
}, { passive: false });
window.addEventListener('touchmove', e => {
  const s = touch.stickId !== null && findTouch(e.changedTouches, touch.stickId);
  if (s) setStick(s);
  const l = touch.lookId !== null && findTouch(e.changedTouches, touch.lookId);
  if (l && state === 'play') {
    camYaw -= (l.clientX - touch.lx) * 0.0065;
    camPitch = clamp(camPitch + (l.clientY - touch.ly) * 0.0045, -0.35, 1.15);
    touch.lx = l.clientX; touch.ly = l.clientY;
  }
  if (s || l) e.preventDefault();
}, { passive: false });
function touchEnd(e) {
  if (touch.stickId !== null && findTouch(e.changedTouches, touch.stickId)) {
    touch.stickId = null; touch.mx = 0; touch.my = 0; $('stickKnob').style.transform = '';
  }
  if (touch.lookId !== null && findTouch(e.changedTouches, touch.lookId)) touch.lookId = null;
}
window.addEventListener('touchend', touchEnd);
window.addEventListener('touchcancel', touchEnd);
function holdButton(id, onDown, onUp) {
  const el = $(id);
  el.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); el.classList.add('down'); onDown(); }, { passive: false });
  const up = e => { e.preventDefault(); el.classList.remove('down'); if (onUp) onUp(); };
  el.addEventListener('touchend', up, { passive: false });
  el.addEventListener('touchcancel', up, { passive: false });
}
holdButton('btnSwing', () => { if (needsWiggle()) wiggleFree(); else touch.attack = true; }, () => { touch.attack = false; });
holdButton('btnJump', () => { touch.jump = true; }, () => { touch.jump = false; });
holdButton('btnSwap', () => { if (state === 'play' && player) cycleWeapon(); });
holdButton('btnPause', () => pause());

function pause() { if (state !== 'play') return; state = 'paused'; $('pauseScreen').classList.add('on'); if (document.pointerLockElement) document.exitPointerLock(); }
function resume() { state = 'play'; $('pauseScreen').classList.remove('on'); requestLock(); clock.getDelta(); }

// ---------------------------------------------------------------- match flow
function clearMatch() {
  for (const e of entities) scene.remove(e.rig.root);
  entities = []; player = null;
  for (const c of candies) scene.remove(c.g);
  candies.length = 0;
  for (const f of floaters) f.el.remove();
  floaters.length = 0;
  $('feed').innerHTML = '';
}
let playingChar = CHARACTERS[0], trialMode = false, trialLeft = 0;
const TRIAL_TIME = 60;
function pickRivals(exceptN) {
  const pool = CHARACTERS.filter(c => c.n !== exceptN);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, RIVAL_COUNT);
}
function startMatch(trialDef) {
  clearMatch();
  hideCharScreen();
  trialMode = !!trialDef; trialLeft = TRIAL_TIME;
  playingChar = trialDef || CHARACTERS[chosenN - 1];
  matchTime = 0; kills = 0; coinsThisMatch = 0;
  player = createPlayer();
  entities = [player, ...pickRivals(playingChar.n).map(createBot)];
  $('hpName').textContent = playingChar.name;
  $('trialBanner').classList.toggle('on', trialMode);
  hammerStand.g.visible = true; stickyStand.g.visible = true; stickyStand.respawn = 0;
  resetTrees();
  clearHoney();
  clearShots();
  for (const f of flavourPickups) f.g.visible = true;
  for (const h of hairBits) scene.remove(h.m);
  hairBits.length = 0;
  setWeapon('crook');
  // scatter candy around the island
  for (let i = 0; i < 70; i++) {
    const th = rnd(0, Math.PI * 2), r = Math.sqrt(rnd(0.01, 1)) * (islandRadius(th) - 4);
    const x = Math.cos(th) * r, z = Math.sin(th) * r;
    if (obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.r + 0.8)) continue;
    spawnCandy(x, z, 5);
  }
  camYaw = 0; camPitch = 0.55;
  state = 'play'; hadLock = false;
  $('titleScreen').classList.remove('on'); $('endScreen').classList.remove('on'); $('pauseScreen').classList.remove('on');
  $('hud').classList.add('on'); $('touch').classList.add('on');
  $('coins').textContent = fmt(savedCoins);
  showMsg('Drop in!', touch.on ? 'Steer your candy umbrella with the joystick.' : 'Steer your candy umbrella with W A S D.', 3);
  requestLock();
}
function endMatch(won, timeUp) {
  if (state === 'over') return;
  state = 'over';
  $('trialBanner').classList.remove('on');
  if (timeUp) sfx.pickup();
  else if (won) { addCoins(200, player.pos.clone().add(new V3(0, 2.5, 0))); sfx.win(); for (let i = 0; i < 6; i++) setTimeout(() => sprinkleBurst(player.pos.clone().add(new V3(rnd(-2, 2), 3, rnd(-2, 2))), 40, 9), i * 200); }
  else sfx.lose();
  if (document.pointerLockElement) document.exitPointerLock();
  setTimeout(() => {
    $('msg').classList.remove('show'); msgTimer = 0;
    for (const f of floaters) f.el.remove(); floaters.length = 0;
    $('endTitle').textContent = timeUp ? 'TRY-OUT OVER' : won ? 'SWEET VICTORY!' : 'YOU GOT POPPED!';
    const place = won ? 1 : placeShown;
    if (trialMode) {
      const c = playingChar, need = Math.max(0, c.price - savedCoins);
      $('endStats').innerHTML = `You tried out <b>${c.name}</b> (${fmt(c.hp)} health).<br>Rivals popped: <b>${kills}</b><br>` +
        `Try-outs don't earn coins. Unlocking ${c.name} costs <b>${fmt(c.price)}</b> coins` + (need ? ` (you need ${fmt(need)} more).` : '. You have enough!');
      $('againBtn').textContent = 'Try again';
    } else {
      $('endStats').innerHTML =
        (won ? 'You are the last one standing on Sweet Island!<br>' : `You came <b>#${place}</b> out of ${RIVAL_COUNT + 1}.<br>`) +
        `Rivals popped: <b>${kills}</b><br>Coins this match: <b>+${fmt(coinsThisMatch)}</b> &middot; Total coins: <b>${fmt(savedCoins)}</b>`;
      $('againBtn').textContent = 'Play again';
    }
    $('endScreen').classList.add('on'); $('touch').classList.remove('on');
  }, won ? 1800 : timeUp ? 600 : 1500);
}

// ---------------------------------------------------------------- character screen
const showcase = { rig: null, n: 0, pos: new V3(SPAWN.x, cakeHeight(SPAWN.x, SPAWN.z), SPAWN.z) };
let viewN = 1, confirming = false;
function charHex(c) { return '#' + new T.Color(c.color).getHexString(); }
function buildCharGrid() {
  $('charGrid').innerHTML = CHARACTERS.map(c => `<button class="ccard" id="cc${c.n}" data-n="${c.n}">` +
    `<span class="cbadge" style="--c:${charHex(c)}">${c.n}</span><span class="cname">${c.name}</span>` +
    `<span class="chp">${fmt(c.hp)} health</span><span class="cstate"></span></button>`).join('');
  $('charGrid').addEventListener('click', e => { const b = e.target.closest('.ccard'); if (b) viewChar(+b.dataset.n); });
}
function refreshCharGrid() {
  for (const c of CHARACTERS) {
    const el = $('cc' + c.n); const open = unlocked.has(c.n);
    el.classList.toggle('locked', !open); el.classList.toggle('chosen', c.n === chosenN); el.classList.toggle('viewing', c.n === viewN);
    el.querySelector('.cstate').textContent = c.n === chosenN ? 'Chosen' : open ? 'Unlocked' : `${fmt(c.price)} coins`;
  }
  $('charCoins').textContent = fmt(savedCoins);
}
function viewChar(n) {
  viewN = n; confirming = false;
  const c = CHARACTERS[n - 1];
  if (showcase.rig) scene.remove(showcase.rig.root);
  showcase.rig = makeRigFor(c).rig;
  showcase.rig.root.position.copy(showcase.pos);
  showcase.rig.arm.rotation.x = -0.5;
  scene.add(showcase.rig.root);
  renderCharInfo(); refreshCharGrid();
}
function renderCharInfo() {
  const c = CHARACTERS[viewN - 1], open = unlocked.has(c.n);
  $('ciNum').textContent = `Character #${c.n}` + (CHARACTER_NAMES[c.n] ? '' : ' (no name yet)');
  $('ciName').textContent = c.name;
  $('ciHp').innerHTML = `<b>${fmt(c.hp)}</b> health &middot; ${c.weaponName}`;
  const btns = $('ciButtons');
  if (confirming) {
    $('ciStatus').innerHTML = `Unlock <b>${c.name}</b> for <b>${fmt(c.price)}</b> coins? You will have ${fmt(savedCoins - c.price)} coins left.`;
    btns.innerHTML = '<button id="ciYes">Yes, unlock</button><button id="ciNo" class="ghost">Cancel</button>';
    $('ciYes').onclick = () => unlockChar(c); $('ciNo').onclick = () => { confirming = false; renderCharInfo(); };
  } else if (open) {
    $('ciStatus').textContent = c.n === chosenN ? 'This is your character.' : 'Unlocked.';
    btns.innerHTML = (c.n === chosenN ? '' : `<button id="ciChoose">Choose ${c.name}</button>`) + '<button id="ciPlay"' + (c.n === chosenN ? '' : ' class="ghost"') + '>Drop in!</button>';
    if ($('ciChoose')) $('ciChoose').onclick = () => { chosenN = c.n; saveRoster(); sfx.candy(); renderCharInfo(); refreshCharGrid(); updateHero(); };
    $('ciPlay').onclick = () => { initAudio(); if (c.n !== chosenN) { chosenN = c.n; saveRoster(); updateHero(); } startMatch(); };
  } else {
    const need = c.price - savedCoins;
    $('ciStatus').innerHTML = need > 0 ? `Locked. Costs <b>${fmt(c.price)}</b> coins. You need ${fmt(need)} more.` : `Locked. Costs <b>${fmt(c.price)}</b> coins.`;
    btns.innerHTML = `<button id="ciTry" class="ghost">Try it out (60s)</button><button id="ciUnlock"${need > 0 ? ' disabled' : ''}>Unlock for ${fmt(c.price)} coins</button>`;
    $('ciTry').onclick = () => { initAudio(); startMatch(c); };
    $('ciUnlock').onclick = () => { if (savedCoins >= c.price) { confirming = true; renderCharInfo(); } };
  }
}
function unlockChar(c) {
  if (savedCoins < c.price || unlocked.has(c.n)) return;
  savedCoins -= c.price; saveCoins();
  unlocked.add(c.n); chosenN = c.n; saveRoster();
  confirming = false; sfx.win();
  sprinkleBurst(showcase.pos.clone().add(new V3(0, 2.5, 0)), 60, 7);
  renderCharInfo(); refreshCharGrid(); updateHero();
}
function showCharScreen(n) {
  clearMatch();
  for (const id of ['titleScreen', 'endScreen', 'pauseScreen']) $(id).classList.remove('on');
  $('hud').classList.remove('on'); $('touch').classList.remove('on'); $('trialBanner').classList.remove('on');
  $('storm').classList.remove('on');
  if (document.pointerLockElement) document.exitPointerLock();
  state = 'chars';
  $('charScreen').classList.add('on');
  viewChar(n || chosenN);
  const el = $('cc' + viewN); if (el) el.scrollIntoView({ block: 'nearest' });
}
function hideCharScreen() {
  $('charScreen').classList.remove('on');
  if (showcase.rig) { scene.remove(showcase.rig.root); showcase.rig = null; }
}
function updateShowcase(dt) { if (showcase.rig) showcase.rig.root.rotation.y += dt * 0.6; }
// ---------------------------------------------------------------- save codes
// A short code holding coins, unlocked characters and the chosen character, so you can carry on
// in another browser, on another device, or in another copy of the game. Uses letters that are hard to
// mix up when written down (no I, L, O or U) and ends with a check so typos are caught.
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function b32enc(n) { n = BigInt(n); if (n === 0n) return '0'; let out = ''; while (n > 0n) { out = B32[Number(n % 32n)] + out; n /= 32n; } return out; }
function b32dec(str) {
  let n = 0n;
  for (let ch of str) {
    ch = ch === 'O' ? '0' : (ch === 'I' || ch === 'L') ? '1' : ch === 'U' ? 'V' : ch;
    const v = B32.indexOf(ch); if (v < 0) return null;
    n = n * 32n + BigInt(v);
  }
  return n;
}
function codeCheck(body) { let h = 7; for (let i = 0; i < body.length; i++) h = (h * 31 + body.charCodeAt(i) * (i + 3)) % 1021; return b32enc(h).padStart(2, '0'); }
function makeSaveCode() {
  let mask = 0n; for (const n of unlocked) mask |= 1n << BigInt(n - 1);
  const body = [b32enc(savedCoins), b32enc(chosenN), b32enc(mask)].join('-');
  return `CW-${body}-${codeCheck(body)}`;
}
function parseSaveCode(raw) {
  const parts = String(raw || '').toUpperCase().replace(/[^0-9A-Z-]/g, '').split('-').filter(Boolean);
  if (parts.length !== 5 || parts[0] !== 'CW') return null;
  const norm = parts.slice(1, 4).map(p => { const v = b32dec(p); return v === null ? null : b32enc(v); });
  if (norm.includes(null)) return null;
  const body = norm.join('-');
  if (codeCheck(body) !== b32enc(b32dec(parts[4]) ?? -1n).padStart(2, '0')) return null;
  const coins = Number(b32dec(norm[0])), chosen = Number(b32dec(norm[1])), mask = b32dec(norm[2]);
  const list = [];
  for (let n = 1; n <= CHARACTERS.length; n++) if ((mask >> BigInt(n - 1)) & 1n) list.push(n);
  if (mask >> BigInt(CHARACTERS.length)) return null;
  if (!list.includes(1)) list.unshift(1);
  if (!Number.isFinite(coins) || coins < 0 || coins > 1e8 || !list.includes(chosen)) return null;
  return { coins, chosen, unlocked: list };
}
let pendingLoad = null;
function showSaveScreen() {
  $('titleScreen').classList.remove('on');
  $('saveScreen').classList.add('on');
  $('saveCode').textContent = makeSaveCode();
  $('saveSummary').textContent = `${fmt(savedCoins)} coins · ${unlocked.size} character${unlocked.size === 1 ? '' : 's'} unlocked · playing as ${CHARACTERS[chosenN - 1].name}`;
  $('copyMsg').textContent = ''; $('loadMsg').textContent = ''; $('loadConfirm').hidden = true; pendingLoad = null;
}
function hideSaveScreen() { $('saveScreen').classList.remove('on'); $('titleScreen').classList.add('on'); updateHero(); }
function copySaveCode() {
  const code = $('saveCode').textContent;
  const fallback = () => {
    const r = document.createRange(); r.selectNodeContents($('saveCode'));
    const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    $('copyMsg').textContent = "Couldn't copy automatically. The code is selected: press Ctrl+C (or Cmd+C), or write it down.";
  };
  try {
    navigator.clipboard.writeText(code).then(() => { $('copyMsg').textContent = 'Copied! Keep it somewhere safe.'; }, fallback);
  } catch (e) { fallback(); }
}
function checkLoadCode() {
  const data = parseSaveCode($('loadCodeInput').value);
  $('loadConfirm').hidden = true; pendingLoad = null;
  if (!data) { $('loadMsg').textContent = "That code doesn't look right. Check each letter and number and try again."; return; }
  pendingLoad = data;
  $('loadMsg').innerHTML = `This code has <b>${fmt(data.coins)} coins</b> and <b>${data.unlocked.length}</b> character${data.unlocked.length === 1 ? '' : 's'} unlocked.<br>` +
    `Loading it replaces the progress in this browser (${fmt(savedCoins)} coins, ${unlocked.size} character${unlocked.size === 1 ? '' : 's'}). Load it?`;
  $('loadConfirm').hidden = false;
}
function confirmLoadCode() {
  if (!pendingLoad) return;
  savedCoins = pendingLoad.coins; unlocked = new Set(pendingLoad.unlocked); chosenN = pendingLoad.chosen;
  saveCoins(); saveRoster(); pendingLoad = null;
  $('loadCodeInput').value = ''; $('loadConfirm').hidden = true;
  sfx.win();
  showSaveScreen();
  $('loadMsg').textContent = 'Loaded! Your progress is back.';
}

function updateHero() {
  const c = CHARACTERS[chosenN - 1];
  $('heroBadge').textContent = c.n; $('heroBadge').style.setProperty('--c', charHex(c));
  $('heroName').textContent = c.name; $('heroHp').textContent = `${fmt(c.hp)} health`;
  $('heroText').textContent = c.n === 1 ? "Starting character. Her shepherd's crook is a candy cane." : `Character #${c.n}. Starts with a ${c.weaponName.toLowerCase()}.`;
  $('titleCoins').textContent = fmt(savedCoins);
}

// ---------------------------------------------------------------- HUD
let msgTimer = 0;
function showMsg(title, sub, secs = 2.5) {
  $('msg').innerHTML = title + (sub ? `<small>${sub}</small>` : '');
  $('msg').classList.add('show'); msgTimer = secs;
}
function feed(text) {
  const el = document.createElement('div'); el.className = 'feedItem panel'; el.textContent = text;
  $('feed').prepend(el);
  while ($('feed').children.length > 5) $('feed').lastChild.remove();
  setTimeout(() => el.remove(), 6000);
}
let lastHp = -1, lastAlive = -1;
const mm = $('minimap').getContext('2d');
let lastGhostSecs = -1;
function updateHud(dt) {
  if (player && state === 'play') { const g = (player.ghostCd > 0 ? Math.ceil(player.ghostCd) : 0) + 1000 * (player.shieldCd > 0 ? Math.ceil(player.shieldCd) : 0) + 100000 * (player.shield ? player.shield.hits : 0); if (g !== lastGhostSecs) { lastGhostSecs = g; updateWeaponUi(); } }
  if (msgTimer > 0) { msgTimer -= dt; if (msgTimer <= 0) $('msg').classList.remove('show'); }
  if (!player) return;
  if (player.hp !== lastHp) {
    lastHp = player.hp;
    $('hpBar').style.width = (100 * player.hp / player.maxHp) + '%';
    $('hpNum').innerHTML = `${fmt(player.hp)} <small>/ ${fmt(player.maxHp)}</small>`;
  }
  const alive = entities.filter(e => e.alive).length;
  if (alive !== lastAlive) { lastAlive = alive; $('alive').textContent = `${alive} player${alive === 1 ? '' : 's'} left`; }
  // minimap
  const W = 300, s = W / 200;
  mm.clearRect(0, 0, W, W);
  mm.save(); mm.translate(W / 2, W / 2);
  mm.fillStyle = 'rgba(238,179,196,0.35)'; mm.fillRect(-W / 2, -W / 2, W, W);
  mm.beginPath();
  for (let i = 0; i <= 90; i++) { const th = i / 90 * Math.PI * 2, r = islandRadius(th) * s; mm.lineTo(Math.cos(th) * r, Math.sin(th) * r); }
  mm.fillStyle = '#f1d9c4'; mm.fill(); mm.strokeStyle = '#c98a5a'; mm.lineWidth = 3; mm.stroke();
  mm.fillStyle = 'rgba(255,170,215,0.9)';
  for (const t of trees) { mm.beginPath(); mm.arc(t.position.x * s, t.position.z * s, 3, 0, 7); mm.fill(); }
  if (zone.r < 99) { mm.beginPath(); mm.arc(0, 0, zone.r * s, 0, 7); mm.strokeStyle = '#a24ad8'; mm.lineWidth = 4; mm.stroke(); }
  for (const f of flavourPickups) if (f.g.visible) { mm.fillStyle = f.fl.dot; mm.beginPath(); mm.arc(f.x * s, f.z * s, 5, 0, 7); mm.fill(); mm.strokeStyle = '#fff'; mm.lineWidth = 1.5; mm.stroke(); }
  if (stickyStand.g.visible) { mm.fillStyle = '#ff5fae'; mm.beginPath(); mm.arc(STICKY_SPOT.x * s, STICKY_SPOT.z * s, 7, 0, 7); mm.fill(); mm.strokeStyle = '#fff'; mm.lineWidth = 2; mm.stroke(); }
  if (pedestal.visible) { mm.fillStyle = '#ffcf3f'; mm.beginPath(); mm.arc(HAMMER_SPOT.x * s, HAMMER_SPOT.z * s, 7, 0, 7); mm.fill(); mm.strokeStyle = '#fff'; mm.lineWidth = 2; mm.stroke(); }
  mm.translate(player.pos.x * s, player.pos.z * s); mm.rotate(-camYaw);
  mm.beginPath(); mm.moveTo(0, 12); mm.lineTo(7, -7); mm.lineTo(0, -3); mm.lineTo(-7, -7); mm.closePath();
  mm.fillStyle = '#ff3f8f'; mm.fill(); mm.strokeStyle = '#fff'; mm.lineWidth = 2; mm.stroke();
  mm.restore();
}

// ---------------------------------------------------------------- per-frame updates
function animateRig(e, dt, moving) {
  const w = weaponDef(e);
  e.cd -= dt;
  if (e.swingT >= 0) {
    e.swingT += dt / w.dur;
    if (!e.hitDone && e.swingT >= w.strike) { e.hitDone = true; doHit(e); }
    if (e.swingT >= 1) {
      e.swingT = -1;
      if (e.switchTo) { const sw = e.switchTo; e.switchTo = null; setWeapon(sw); }
      if (e.usingSticky) { e.usingSticky = false; e.weaponMesh.visible = true; e.stickyMesh.visible = false; }
      if (e.usingFlavour) { e.usingFlavour = null; e.weaponMesh.visible = true; e.flavourMesh.visible = false; }
    }
  }
  const t = e.swingT;
  if (t >= 0 && isStickySwing(e)) { const a = stickyPose(t, w); e.rig.arm.rotation.x = a.x; e.rig.arm.rotation.z = a.z; }
  else { e.rig.arm.rotation.x = t >= 0 ? armAngle(t, w) : -0.5 + Math.sin(clock.elapsedTime * 2 + e.maxHp) * 0.05; e.rig.arm.rotation.z = 0; }
  e.rig.body.rotation.x = t >= 0 && t > w.wind ? 0.12 : 0;
  e.rig.body.rotation.y = t >= 0 && swingFlavour(e) === 'mint' ? Math.max(0, (t - 0.1) / 0.6) * Math.PI * 2 : 0;
  e.rig.body.rotation.z = e.stuck ? Math.sin(clock.elapsedTime * 22) * 0.14 : e.dizzy > 0 ? Math.sin(clock.elapsedTime * 5) * 0.18 : 0;
  // bounce while walking, squash when hit
  e.squash = Math.max(0, e.squash - dt * 4);
  const walk = moving && e.onGround ? Math.abs(Math.sin(clock.elapsedTime * 11)) * 0.08 : 0;
  const sq = Math.sin(e.squash * Math.PI) * 0.2;
  e.rig.body.position.y = walk;
  e.flat = Math.max(0, (e.flat || 0) - dt);
  const fy = e.flat > 0 ? lerp(1, 0.35, Math.min(1, e.flat / 0.3)) : 1;
  e.rig.body.scale.set((1 + sq) * (2 - fy * 0.8 - 0.2), (1 - sq) * fy, (1 + sq) * (2 - fy * 0.8 - 0.2));
  // flash when hit
  e.flash = Math.max(0, e.flash - dt);
  const glow = e.flash > 0 ? 0.6 : 0;
  for (const m of e.rig.mats) { if (m.emissive) { if (m.userData.baseE === undefined) { m.userData.baseE = m.emissiveIntensity; m.userData.baseC = m.emissive.clone(); } if (glow) { m.emissive.set('#ffffff'); m.emissiveIntensity = glow; } else { m.emissive.copy(m.userData.baseC); m.emissiveIntensity = m.userData.baseE; } } }
  e.rig.root.position.copy(e.pos);
  e.rig.root.rotation.y = e.yaw;
  if (e.dropping) { e.umbrella.rotation.y += dt * 1.5; e.rig.root.rotation.z = Math.sin(clock.elapsedTime * 2 + e.maxHp) * 0.06; }
  else e.rig.root.rotation.z = 0;
}

function updatePlayer(dt) {
  const p = player;
  if (!p.alive) return;
  if (p.weapons.mega.visible) p.weapons.mega.getObjectByName('ring').rotation.z += dt * 2;
  if (keys.ArrowLeft) camYaw += 2.2 * dt;
  if (keys.ArrowRight) camYaw -= 2.2 * dt;
  if (keys.ArrowUp) camPitch = clamp(camPitch - 1.2 * dt, -0.35, 1.15);
  if (keys.ArrowDown) camPitch = clamp(camPitch + 1.2 * dt, -0.35, 1.15);
  const f = forwardOf(camYaw), r = new V3(-Math.cos(camYaw), 0, Math.sin(camYaw));
  const move = new V3();
  if (keys.KeyW) move.add(f); if (keys.KeyS) move.sub(f);
  if (keys.KeyD) move.add(r); if (keys.KeyA) move.sub(r);
  if (move.lengthSq() > 0) move.normalize();
  if (touch.mx || touch.my) { move.addScaledVector(f, -touch.my).addScaledVector(r, touch.mx); if (move.length() > 1) move.normalize(); }
  const amount = move.length();
  const moving = amount > 0.05;
  const running = keys.ShiftLeft || keys.ShiftRight || (touch.stickId !== null && amount > 0.92);
  const speed = p.dropping ? 10 : (running ? 11 : 7.5);
  move.multiplyScalar(speed);
  if (p.stuck) {
    move.multiplyScalar(0.45);
    p.stuck.t -= dt;
    if (p.stuck.t <= 0) pullOffSticky(p);
  }
  // Powers from rivals' flavour lollipops
  if (p.dizzy > 0) move.applyAxisAngle(new V3(0, 1, 0), Math.sin(clock.elapsedTime * 2.6) * 1.6);  // can't walk straight
  if (p.sour > 0) move.multiplyScalar(0.7);
  if (inHoney(p)) move.multiplyScalar(HONEY_SLOW);
  const frozen = p.frozen > 0;
  if (frozen) move.set(0, 0, 0);
  if ((mouseDown || touch.attack) && !p.stuck && !frozen && !p.bubble && !(p.dizzy > 0) && !p.dropping && p.swingT < 0 && p.cd <= 0) { p.aimYaw = aimHelp(p); p.yaw = p.aimYaw; startSwing(p); }
  if (p.swingT >= 0) p.yaw = angLerp(p.yaw, p.aimYaw, Math.min(1, dt * 15));
  else if (moving && !frozen) p.yaw = angLerp(p.yaw, Math.atan2(move.x, move.z), Math.min(1, dt * 12));
  if ((keys.Space || touch.jump) && p.onGround && !p.dropping && !frozen && !inHoney(p)) { p.vel.y = 11; p.onGround = false; touch.jump = false; }
  physics(p, move, dt);
  animateRig(p, dt, moving);
}

function aimHelp(p) {
  const w = weaponDef(p), f = forwardOf(camYaw);
  let best = null, bd = 1e9;
  for (const o of entities) {
    if (o === p || !o.alive || o.dropping) continue;
    const dx = o.pos.x - p.pos.x, dz = o.pos.z - p.pos.z, d = Math.hypot(dx, dz);
    if (o.ghost > 0) continue;
    if (d > w.range + 1.2 || d < 0.01 || Math.abs(o.pos.y - p.pos.y) > (w.shoot ? 6 : 2.5)) continue;
    if ((dx * f.x + dz * f.z) / d < (w.shoot ? 0.9 : 0.45)) continue;
    if (d < bd) { bd = d; best = o; }
  }
  return best ? Math.atan2(best.pos.x - p.pos.x, best.pos.z - p.pos.z) : camYaw;
}

function randomZonePoint() {
  for (let i = 0; i < 30; i++) {
    const a = rnd(0, Math.PI * 2), r = Math.sqrt(rnd(0, 1)) * Math.max(3, zone.r - 4);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (insideIsland(x, z, 5)) return new V3(x, 0, z);
  }
  return new V3(0, 0, 0);
}

function updateBot(b, dt) {
  if (!b.alive) return;
  b.think -= dt;
  if (b.think <= 0 && !b.dropping) {
    b.think = rnd(0.4, 0.8);
    let best = null, bd = 1e9;
    for (const o of entities) {
      if (o === b || !o.alive || o.dropping || o.ghost > 0) continue;
      const d = Math.hypot(o.pos.x - b.pos.x, o.pos.z - b.pos.z);
      if (d < bd) { bd = d; best = o; }
    }
    b.target = bd < 26 ? best : null;
    if (!b.target && (!b.wander || Math.hypot(b.wander.x - b.pos.x, b.wander.z - b.pos.z) < 3 || Math.hypot(b.wander.x, b.wander.z) > zone.r)) b.wander = randomZonePoint();
  }
  let goal, stop = 0.5;
  const distFromCenter = Math.hypot(b.pos.x, b.pos.z);
  if (b.dropping) goal = b.landing;
  else if (distFromCenter > zone.r - 2) goal = new V3(0, 0, 0);
  else if (b.target) { goal = b.target.pos; stop = WEAPONS.bot.range * 0.7; }
  else goal = b.wander || b.pos;
  const dir = new V3(goal.x - b.pos.x, 0, goal.z - b.pos.z);
  const d = dir.length();
  const move = new V3();
  if (d > stop) move.copy(dir).divideScalar(d).multiplyScalar(b.dropping ? 9 : (b.target ? b.speed + 0.5 : b.speed));
  if (!b.dropping) dodgeTrees(b, move);
  if (b.frozen > 0) move.set(0, 0, 0);
  else if (b.dizzy > 0) { const a = clock.elapsedTime * 2.2 + b.maxHp; move.set(Math.sin(a), 0, Math.cos(a * 0.8)).multiplyScalar(2.5); }
  if (b.sour > 0) move.multiplyScalar(0.7);
  if (inHoney(b)) move.multiplyScalar(HONEY_SLOW);
  if (b.stuck) {
    move.multiplyScalar(0.45);
    b.stuck.t -= dt;
    if (b.stuck.t <= 0) pullOffSticky(b);
  }
  // keep away from the cliff edge
  const ahead = b.pos.clone().addScaledVector(move, 0.6);
  if (!b.dropping && !insideIsland(ahead.x, ahead.z, 2.5)) move.set(-b.pos.x, 0, -b.pos.z).normalize().multiplyScalar(b.speed);
  const moving = move.lengthSq() > 0.01;
  if (b.target && !b.dropping && d < 6) b.yaw = angLerp(b.yaw, Math.atan2(dir.x, dir.z), Math.min(1, dt * 8));
  else if (moving) b.yaw = angLerp(b.yaw, Math.atan2(move.x, move.z), Math.min(1, dt * 8));
  // Fizzy Cola is a blast, so a rival holding one can use it from further away.
  const nearReach = WEAPONS.bot.range + (b.target ? b.target.radius : 0) - 0.2;
  if (b.target && b.target.ghost > 0) b.target = null;
  const longReach = b.flavourUses > 0 ? ({ fizz: WEAPONS.fizz.range - 0.6, pop: RIVAL_POP_RANGE, magnet: RIVAL_MAGNET_RANGE })[b.flavour] || 0 : 0;
  const reach = Math.max(nearReach, longReach);
  if (b.target && !b.dropping && !b.stuck && !(b.frozen > 0) && !(b.dizzy > 0) && !b.bubble && d < reach && b.cd <= 0) {
    const facing = forwardOf(b.yaw).dot(dir.clone().normalize());
    if (facing > 0.6) {
      const useFlavour = () => { b.flavourUses--; b.usingFlavour = b.flavour; b.weaponMesh.visible = false; b.flavourMesh.visible = true; };
      if (d >= nearReach) {
        // too far for a normal swing: only a fizzy blast or a popping candy shot reaches
        if (Math.random() < b.flavourChance) { useFlavour(); startSwing(b); }
        else b.cd = rnd(0.4, 0.8);
      } else {
        if (b.sticky > 0 && !b.target.stuck && Math.random() < RIVAL_STICKY_CHANCE) { b.usingSticky = true; b.weaponMesh.visible = false; b.stickyMesh.visible = true; }
        else if (b.flavourUses > 0 && !(b.flavour === 'choco' ? (b.shield || b.shieldCd > 0) : hasPower(b.target, b.flavour)) && Math.random() < b.flavourChance) useFlavour();
        startSwing(b);
      }
    }
  }
  // hop over small bumps if stuck
  if (moving && !(b.frozen > 0) && !inHoney(b) && b.onGround && b.vel.lengthSq() < 0.5 && Math.random() < dt * 2) b.vel.y = 10;
  physics(b, move, dt);
  animateRig(b, dt, moving);
}

const camTarget = new V3();
function updateCamera(dt) {
  if (state === 'chars' && showcase.rig) {
    const M = showcase.pos, d = 6.2, tanH = Math.tan(T.MathUtils.degToRad(camera.fov / 2));
    const portrait = window.innerWidth < window.innerHeight || window.innerWidth < 700;
    const nx = portrait ? 0 : 0.5, ny = portrait ? 0.3 : 0.38;
    camera.position.set(M.x, M.y + 1.4, M.z + d);
    camera.lookAt(M.x - nx * tanH * camera.aspect * d, M.y + 1.1 - ny * tanH * d, M.z);
    sun.position.copy(M).add(SUN_OFFSET); sun.target.position.copy(M);
    return;
  }
  if (state === 'title') {
    const t = clock.elapsedTime * 0.06;
    camera.position.set(Math.cos(t) * 125, 48, Math.sin(t) * 125);
    camera.lookAt(0, 0, 0);
    return;
  }
  if (!player) return;
  let yaw = camYaw, pitch = camPitch, dist = player.dropping ? 11 : 7.2;
  if (!player.alive) { yaw = camYaw += dt * 0.25; dist = 10; pitch = 0.5; }
  const f = forwardOf(yaw), right = new V3(-Math.cos(yaw), 0, Math.sin(yaw));
  camTarget.copy(player.pos).add(new V3(0, 1.9, 0)).addScaledVector(right, player.alive ? 0.7 : 0);
  const desired = camTarget.clone().addScaledVector(f, -dist * Math.cos(pitch));
  desired.y += dist * Math.sin(pitch);
  const fl = Math.max(floorAt(desired.x, desired.z), SEA) + 0.6;
  if (desired.y < fl) desired.y = fl;
  camera.position.lerp(desired, Math.min(1, dt * 14));
  if (shake > 0) { camera.position.add(new V3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).multiplyScalar(shake * 0.35)); shake = Math.max(0, shake - dt * 2); }
  camera.lookAt(camTarget.clone().addScaledVector(f, 2));
  sun.position.copy(player.pos).add(SUN_OFFSET); sun.target.position.copy(player.pos);
}

// ---------------------------------------------------------------- main loop
const clock = new T.Clock();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (state === 'play') {
    matchTime += dt;
    updatePlayer(dt);
    for (const e of entities) if (!e.isPlayer) updateBot(e, dt);
    if (trialMode) {
      trialLeft -= dt;
      $('trialBanner').textContent = `Trying out ${playingChar.name}: ${Math.max(0, Math.ceil(trialLeft))}s left (no coins in try-outs)`;
      if (trialLeft <= 0 && player.alive) endMatch(false, true);
    }
    updateZone(dt);
  } else if (state === 'chars') {
    updateShowcase(dt);
  } else if (state === 'over') {
    for (const e of entities) if (!e.isPlayer && e.alive) { physics(e, new V3(), dt); animateRig(e, dt, false); }
  }
  if (state !== 'paused') {
    updateCandies(dt); updatePedestal(dt); updateFlavours(dt); updateFalling(dt); updateHoney(dt); updateShots(dt); updateEffects(dt);
    for (const e of entities) if (e.alive) updateStatus(e, dt);
    seaMesh.material.bumpMap.offset.x += dt * 0.01;
  }
  updateCamera(dt);
  updateFloaters(dt);
  updateHud(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
buildCharGrid(); buildSlots(); updateHero();
$('startBtn').addEventListener('click', () => { initAudio(); startMatch(); });
$('againBtn').addEventListener('click', () => { initAudio(); startMatch(trialMode ? playingChar : undefined); });
$('charsBtn').addEventListener('click', () => showCharScreen());
$('saveBtn').addEventListener('click', () => { initAudio(); showSaveScreen(); });
$('saveBack').addEventListener('click', hideSaveScreen);
$('copyCodeBtn').addEventListener('click', copySaveCode);
$('loadCodeBtn').addEventListener('click', checkLoadCode);
$('loadCodeInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkLoadCode(); });
$('loadYes').addEventListener('click', confirmLoadCode);
$('loadNo').addEventListener('click', () => { pendingLoad = null; $('loadConfirm').hidden = true; $('loadMsg').textContent = 'Nothing was changed.'; });
$('endCharsBtn').addEventListener('click', () => showCharScreen(trialMode ? playingChar.n : chosenN));
$('charBack').addEventListener('click', () => { hideCharScreen(); state = 'title'; updateHero(); $('titleScreen').classList.add('on'); });
$('resumeBtn').addEventListener('click', resume);
sun.position.copy(SUN_OFFSET);
requestAnimationFrame(frame);

// Small hook for automated testing.
window.__candyWar = { makeSaveCode, parseSaveCode, candiesNear(r) { return candies.filter(c => player && Math.hypot(c.x - player.pos.x, c.z - player.pos.z) < r).length; }, get shots() { return shots; }, startMatch, get honeys() { return honeys; }, CHARACTERS, showCharScreen, get unlocked() { return unlocked; }, get chosenN() { return chosenN; }, collectLolly, get trees() { return trees; }, get falling() { return falling; }, get camYaw() { return camYaw; }, get player() { return player; }, get entities() { return entities; }, get state() { return state; }, damage, setWeapon };
})();
