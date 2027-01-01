// src/coin_shop.js
import { getItem as We } from "./cosmetics.js";
import { getEquipped as ze } from "./boards.js";
import { payments as x } from "./payments.js";
import { createDevTester as Ye } from "./dev_tester.js";
import { el as s, fmt as N, showToast as v, showScreen as Ce, screenName as xe } from "./ui.js";
import { drawPreview as He } from "./preview.js";
import { applyEquipped as Fe } from "./run.js";
import { renderShop as Ve } from "./shop.js";
var se = "greed.gold", X = "greed.goldOwned", Z = "greed.goldPending", O = "greed.equipped", Ee = 9999999, ee = [{ id: "gold-theme-royal", category: "theme", name: "Royal Gold", desc: "Gilded wood and a warm golden lamp. Coin Shop only.", gold: 240, shape: null, themeKey: "royal", colors: { main: "#8a5312", light: "#fff0b8", dark: "#2a1606", glow: "#ffd76a" }, flavor: "honeyed gold", texture: { finish: "gilded", gloss: 0.85, chew: 0, grain: 0.35 } }, { id: "gold-theme-ruby", category: "theme", name: "Ruby Velvet", desc: "Deep ruby wood and rose lantern light. Coin Shop only.", gold: 240, shape: null, themeKey: "ruby", colors: { main: "#7a1230", light: "#ffb3c4", dark: "#2a0512", glow: "#ff7f9e" }, flavor: "blood orange", texture: { finish: "velvet", gloss: 0.6, chew: 0, grain: 0.25 } }, { id: "gold-theme-emerald", category: "theme", name: "Emerald Crown", desc: "Jade wood and mint lantern light. Coin Shop only.", gold: 240, shape: null, themeKey: "emerald", colors: { main: "#0f5a44", light: "#b6ffe0", dark: "#04241b", glow: "#7bffc8" }, flavor: "apple mint", texture: { finish: "jade", gloss: 0.7, chew: 0, grain: 0.25 } }, { id: "gold-dot-molten", category: "dot", name: "Molten Gold", desc: "Liquid gold goo with a mirror shine. Coin Shop only.", gold: 120, shape: null, colors: { main: "#ffc233", light: "#fff6c9", dark: "#8a4b05", glow: "#ffe680" }, flavor: "caramel gold", texture: { finish: "metallic", gloss: 1, chew: 0.85, grain: 0.12 } }, { id: "gold-dot-rainbow-prism", category: "dot", name: "Prism Rainbow", desc: "A rare rainbow goo that shifts through every colour. Coin Shop only.", gold: 150, shape: null, colors: { main: "#ff5fa2", light: "#fff27a", dark: "#7b3ff2", glow: "#7ff5ff" }, flavor: "rainbow sherbet", texture: { finish: "shimmer", gloss: 1, chew: 0.9, grain: 0.15 } }, { id: "gold-dot-ghost-diamond", category: "dot", name: "Diamond Ghost", desc: "A clear, glittering phantom goo. Coin Shop only.", gold: 150, shape: null, colors: { main: "#dff4ff", light: "#ffffff", dark: "#6f8fb8", glow: "#bfe9ff" }, flavor: "iced white grape", texture: { finish: "translucent", gloss: 0.98, chew: 0.7, grain: 0.05 } }, { id: "gold-sweeper-diamond", category: "sweeper", name: "Diamond Rope", desc: "A frozen rope of sugar ice that glints as it sweeps. Coin Shop only.", gold: 200, shape: "rope", colors: { main: "#bfe4ff", light: "#ffffff", dark: "#4f78a8", glow: "#e8f8ff" }, flavor: "peppermint ice", texture: { finish: "icy", gloss: 0.95, chew: 0.5, grain: 0.2 } }, { id: "gold-coin-crown", category: "coin", name: "Jewel Crown", desc: "A gold crown coin set with sugar jewels. Coin Shop only.", gold: 160, shape: "sprinkles", colors: { main: "#ffd24a", light: "#fffbe0", dark: "#9a5a00", glow: "#ffe680" }, flavor: "salted honey", texture: { finish: "frosted", gloss: 0.85, chew: 0.35, grain: 0.9 } }, { id: "gold-coin-ruby", category: "coin", name: "Ruby Heart", desc: "A deep red ruby cherry with a hard glaze. Coin Shop only.", gold: 160, shape: "cherry", colors: { main: "#e0143c", light: "#ffd0da", dark: "#6e0620", glow: "#ff5c7a" }, flavor: "blood cherry", texture: { finish: "glossy", gloss: 1, chew: 0.55, grain: 0 } }, { id: "gold-trail-stardust", category: "trail", name: "Galaxy Stardust", desc: "Violet and cyan stars that trail behind the dot. Coin Shop only.", gold: 150, shape: "sparkle", colors: { main: "#b78bff", light: "#ffffff", dark: "#4a1fa8", glow: "#7df9ff" }, flavor: "cosmic berry", texture: { finish: "glitter", gloss: 1, chew: 0, grain: 0.92 } }, { id: "gold-trail-aurora", category: "trail", name: "Aurora Bubbles", desc: "Green-blue bubbles that float and glow. Coin Shop only.", gold: 170, shape: "bubbles", colors: { main: "#6fffd2", light: "#f0fffb", dark: "#0f7a68", glow: "#9dffb0" }, flavor: "lime soda", texture: { finish: "soapy", gloss: 0.92, chew: 0.2, grain: 0.1 } }, { id: "gold-jar-gilded", category: "jar", name: "Gilded Tray", desc: "A warm gilded coin tray with a gold rim and a gold-lined floor. Coin Shop only.", gold: 220, shape: null, jarKey: "gilded", colors: { main: "#ffd76a", light: "#fff6d8", dark: "#8f5a16", glow: "#ffe89e" }, flavor: "honey gold", texture: { finish: "gilded", gloss: 0.85, chew: 0, grain: 0.3 } }, { id: "gold-jar-obsidian", category: "jar", name: "Obsidian Tray", desc: "A smoked black coin tray with dark bronze trim and a deep black floor. Coin Shop only.", gold: 220, shape: null, jarKey: "obsidian", colors: { main: "#2a2430", light: "#8c7a9c", dark: "#0c0812", glow: "#ffe89e" }, flavor: "blackcurrant", texture: { finish: "smoked", gloss: 0.9, chew: 0, grain: 0.15 } }], G = new Map(ee.map((e) => [e.id, e])), ie = [{ cat: "theme", label: "Themes" }, { cat: "dot", label: "Dots" }, { cat: "coin", label: "Coins" }, { cat: "sweeper", label: "Sweepers" }, { cat: "trail", label: "Trails" }, { cat: "jar", label: "Trays" }], $e = { theme: "Theme", dot: "Dot", sweeper: "Sweeper", coin: "Coin", trail: "Trail", jar: "Tray" }, ve = ["dot", "sweeper", "coin", "theme", "trail", "jar"];
function M(e) {
  return typeof e === "string" && G.has(e) ? G.get(e) : null;
}
var k = [], D = null;
function Me(e) {
  if (!e)
    return 0;
  return Math.max(0, Math.floor(Number(e.gold) || 0)) + Math.max(0, Math.floor(Number(e.bonus) || 0));
}
function Qe(e) {
  return { id: String(e && e.id || ""), name: String(e && e.name || "Gold Pack"), price: String(e && e.price != null ? e.price : ""), gold: Math.max(0, Math.floor(Number(e && e.gold) || 0)), bonus: Math.max(0, Math.floor(Number(e && e.bonus) || 0)) };
}
async function te() {
  if (D)
    return D;
  let e = (async () => {
    let t = [];
    try {
      t = await x.listProducts();
    } catch (o) {
      t = [];
    }
    if (!Array.isArray(t))
      t = [];
    return k = t.map(Qe).filter((o) => o.id && o.gold > 0), Le(), k;
  })();
  D = e;
  try {
    return await e;
  } finally {
    if (D === e)
      D = null;
  }
}
function Ae() {
  return D = null, te().catch(() => k);
}
async function Xe(e) {
  let t = k.find((o) => o.id === e);
  if (t)
    return t;
  if (!k.length)
    try {
      await te();
    } catch (o) {}
  return k.find((o) => o.id === e) || null;
}
var V = /* @__PURE__ */ new Map;
function U(e) {
  if (V.has(e))
    return V.get(e);
  try {
    let t = localStorage.getItem(e);
    return t == null ? null : String(t);
  } catch (t) {
    return null;
  }
}
function C(e, t) {
  let o = String(t);
  try {
    if (localStorage.setItem(e, o), localStorage.getItem(e) === o) {
      V.delete(e);
      return;
    }
  } catch (a) {}
  V.set(e, o);
}
function T() {
  let e = U(se);
  if (e == null)
    return 0;
  let t = String(e).trim();
  if (!t)
    return 0;
  let o = Number(t);
  if (!Number.isFinite(o))
    return 0;
  return Math.min(Ee, Math.max(0, Math.floor(o)));
}
function Ge(e) {
  let t = Math.min(Ee, Math.max(0, Math.floor(Number(e) || 0)));
  return C(se, String(t)), t;
}
function Ne(e) {
  let t = Math.floor(Number(e));
  if (!Number.isFinite(t) || t <= 0)
    return T();
  return Ge(T() + t);
}
function K() {
  let e = U(X);
  if (!e)
    return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch (n) {
    return [];
  }
  if (!Array.isArray(t))
    return [];
  let o = [], a = /* @__PURE__ */ new Set;
  for (let n of t) {
    if (typeof n !== "string" || !G.has(n) || a.has(n))
      continue;
    if (a.add(n), o.push(n), o.length >= 500)
      break;
  }
  return o;
}
function Ze(e) {
  C(X, JSON.stringify(e.slice(0, 500)));
}
function Te(e) {
  return G.has(e) && K().includes(e);
}
function Pe(e) {
  let t = M(e);
  if (!t)
    return { ok: !1, reason: "unknown" };
  if (Te(e))
    return { ok: !1, reason: "owned" };
  let o = T();
  if (o < t.gold)
    return { ok: !1, reason: "insufficient", need: t.gold - o };
  Ge(o - t.gold);
  let a = K();
  return a.push(e), Ze(a), { ok: !0, item: t, gold: T() };
}
async function oe(e, t, o) {
  let a = String(e == null ? "" : e).trim(), n = await Xe(a), i = !!(o && o.test);
  if (!n)
    return { ok: !1, reason: "unknown-pack", gold: 0 };
  if (i && !fe)
    return { ok: !1, reason: "rejected", gold: 0 };
  if (!i && !x.canBuy())
    return { ok: !1, reason: "not_open", gold: 0 };
  let d = String(t == null ? "" : t).trim();
  if (!d)
    return { ok: !1, reason: "no-receipt", gold: 0 };
  let r = null;
  try {
    r = i ? await x.verifyTestReceipt(n.id) : await x.verifyReceipt(n.id, d);
  } catch (b) {
    r = null;
  }
  if (!r || r.status === "offline")
    return { ok: !1, reason: "offline", gold: 0 };
  if (r.ok !== !0)
    return { ok: !1, reason: "rejected", gold: 0 };
  if (r.duplicate === !0)
    return { ok: !1, reason: "used", gold: 0 };
  let l = Math.max(0, Math.floor(Number(r.gold) || 0)), g = l > 0 ? l : Me(n);
  return Ne(g), { ok: !0, gold: g, balance: T() };
}
var fe = (() => {
  try {
    return new URLSearchParams(location.search).get("dev") === "1";
  } catch (e) {
    return !1;
  }
})(), be = "Payment cancelled. No gold was added.", ye = "Could not check that payment. No gold was added.", _ = null;
function ue(e) {
  let t = "Added " + N(e) + " Gold Gummies.";
  m(t, "ok"), v(t, 3200);
}
function he() {
  m(be, "error"), v(be, 3200);
}
function ae() {
  m(ye, "error"), v(ye, 3200);
}
function $() {
  let e = U(O);
  if (!e)
    return {};
  try {
    let t = JSON.parse(e);
    return t && typeof t === "object" && !Array.isArray(t) ? t : {};
  } catch (t) {
    return {};
  }
}
function le(e) {
  C(O, JSON.stringify(e));
}
function ge() {
  let e = $(), t = new Set(K()), o = {};
  for (let a of ve) {
    let n = typeof e[a] === "string" ? e[a] : "", i = M(n);
    if (i && i.category === a && t.has(n))
      o[a] = n;
  }
  return o;
}
function Re() {
  let e = {};
  try {
    Object.assign(e, ze() || {});
  } catch (t) {}
  return Object.assign(e, ge()), e;
}
function Be(e) {
  let t = M(e);
  if (!t)
    return { ok: !1, reason: "unknown" };
  if (!Te(e))
    return { ok: !1, reason: "not-owned" };
  let o = $();
  return o[t.category] = e, le(o), L(), I(), { ok: !0, equipped: o, item: t };
}
var de = {};
function I() {
  de = ge();
}
function et(e) {
  let t = document.documentElement;
  if (!t)
    return;
  let o = M(e.theme);
  if (o && o.themeKey)
    t.setAttribute("data-gold-theme", o.themeKey);
  else
    t.removeAttribute("data-gold-theme");
  let a = M(e.jar);
  if (a && a.jarKey)
    t.setAttribute("data-gold-jar", a.jarKey);
  else
    t.removeAttribute("data-gold-jar");
  ce();
}
function L() {
  let e = Re();
  return Fe(e), et(e), e;
}
var we = !1;
function tt() {
  if (we)
    return;
  we = !0;
  try {
    if (We(ee[0].id))
      return;
    let e = Map.prototype.has, t = Map.prototype.get;
    Map.prototype.has = function(o) {
      if (typeof o === "string" && o.startsWith("gold-") && e.call(G, o))
        return !0;
      return e.call(this, o);
    }, Map.prototype.get = function(o) {
      if (typeof o === "string" && o.startsWith("gold-") && e.call(G, o))
        return t.call(G, o);
      return t.call(this, o);
    };
  } catch (e) {}
}
var Q = { "theme-candy": ["#6b3f1d", "#55301a", "#2f180b", "#1f0d05", "#b98046", "#ffd28a", 0.42, "#4e2c15", "#28140a", "#ffd08c", "brass", "wood"], "theme-bubblegum": ["#66321f", "#512619", "#2c130c", "#1d0a07", "#c28070", "#ffb3c2", 0.36, "#4a2418", "#27100c", "#ffa6c2", "roseBrass", "wood"], "theme-mint": ["#5c4326", "#49341d", "#281a0c", "#1a1107", "#c2a878", "#b8f0dc", 0.34, "#3d3320", "#1f170c", "#a8f2d6", "gold", "wood"], "theme-sunset": ["#70401c", "#5c2f14", "#331608", "#200c04", "#d99a58", "#ffa860", 0.44, "#52301a", "#2a1408", "#ffb26c", "copper", "wood"], "theme-midnight": ["#3a2a2a", "#2c1e20", "#150e10", "#0c0708", "#8c7c8c", "#a8b2ff", 0.34, "#2c2026", "#150e13", "#b4b8ff", "darkBronze", "wood"], "gold-theme-royal": ["#7d5018", "#5c3810", "#2a1806", "#190c03", "#ffd98a", "#ffe08a", 0.44, "#6e4514", "#2c1806", "#ffe3a0", "royalGold", "gilded"], "gold-theme-ruby": ["#6e1422", "#490c17", "#1e0509", "#100204", "#e0707e", "#ff7a86", 0.4, "#5c1424", "#22060b", "#ff8f9c", "roseBrass", "ruby"], "gold-theme-emerald": ["#156048", "#0d4233", "#051e17", "#020f0b", "#84e6c0", "#92f2c8", 0.4, "#13523f", "#06201a", "#92f6cc", "darkBronze", "jade"] }, ke = { brass: ["#fff4c4", "#f0c862", "#bb8434", "#6b4316", "#382006"], copper: ["#ffe0c2", "#ee9a5e", "#bc6129", "#74300f", "#371606"], gold: ["#fff8cf", "#ffdc6a", "#e8a622", "#8f530b", "#4c2a04"], licorice: ["#9674aa", "#5c3c6c", "#33203c", "#1b0f22", "#0c0611"], royalGold: ["#fffbe2", "#ffe27a", "#eeb32a", "#9a5d0a", "#4f2c03"], roseBrass: ["#ffe6d8", "#f2ab90", "#c06f58", "#74382a", "#3a1912"], darkBronze: ["#f8d69c", "#c08b4c", "#7a5128", "#3d2610", "#1a0e05"] };
function h(e) {
  if (Array.isArray(e))
    return e.slice();
  let t = /^#([0-9a-f]{6})$/i.exec(String(e || "").trim());
  if (!t)
    return [128, 128, 128];
  let o = parseInt(t[1], 16);
  return [o >> 16 & 255, o >> 8 & 255, o & 255];
}
function f(e, t, o) {
  return [0, 1, 2].map((a) => Math.round(e[a] + (t[a] - e[a]) * o));
}
function Se(e, t, o) {
  let a = 0.3 * e[0] + 0.59 * e[1] + 0.11 * e[2];
  return f(e, [a, a, a], t).map((n) => Math.min(255, Math.round(n * o)));
}
function w(e, t) {
  return "rgba(" + e[0] + "," + e[1] + "," + e[2] + "," + Math.max(0, Math.min(1, t)).toFixed(3) + ")";
}
function ot(e, t) {
  let o = Q[e] || Q["theme-candy"], a = { woodTop: h(o[0]), woodMid: h(o[1]), woodBot: h(o[2]), grainDark: h(o[3]), grainLight: h(o[4]), lamp: h(o[5]), lampA: o[6], innerTop: h(o[7]), innerBot: h(o[8]), glow: h(o[9]), surface: o[11] || "wood", metal: null }, n = o[10] || "brass";
  if (t === "gilded")
    a.surface = "gilded", n = "royalGold", a.innerTop = f(a.innerTop, h("#6e4514"), 0.62), a.innerBot = f(a.innerBot, h("#2c1806"), 0.68), a.lamp = f(a.lamp, h("#ffe08a"), 0.55), a.lampA = Math.max(a.lampA, 0.44), a.glow = f(a.glow, h("#ffe3a0"), 0.5);
  else if (t === "obsidian")
    a.surface = "obsidian", n = "licorice", a.innerTop = f(a.innerTop, h("#241c2e"), 0.74), a.innerBot = f(a.innerBot, h("#0a0710"), 0.8), a.woodTop = f(a.woodTop, [0, 0, 0], 0.45), a.woodMid = f(a.woodMid, [0, 0, 0], 0.5), a.woodBot = f(a.woodBot, [0, 0, 0], 0.55), a.grainLight = f(a.grainLight, h("#9d8bb8"), 0.45), a.grainDark = f(a.grainDark, [0, 0, 0], 0.4), a.lamp = f(a.lamp, h("#b9a6e0"), 0.5), a.glow = f(a.glow, h("#cdb8ff"), 0.45);
  let i = ke[n] || ke.brass;
  return a.metal = { hi: h(i[0]), l: h(i[1]), m: h(i[2]), d: h(i[3]) }, a;
}
function je(e, t) {
  let o = t || {}, a = Math.PI * 2, n = Number(o.cx) || 0, i = Number(o.cy) || 0, d = Math.max(8, Number(o.r) || 60), r = d / 109.5, l = ot(o.theme || "theme-candy", o.finish || ""), g = (c, S, ne, z, Y) => {
    e.strokeStyle = ne, e.lineWidth = S, e.beginPath(), e.arc(n, i, c * r, z == null ? 0 : z, Y == null ? a : Y), e.stroke();
  };
  if (o.shadow !== !1) {
    let c = e.createRadialGradient(n + d * 0.085, i + d * 0.105, d * 0.55, n + d * 0.085, i + d * 0.105, d * 1.09);
    c.addColorStop(0, "rgba(10,5,2,0.52)"), c.addColorStop(0.62, "rgba(10,5,2,0.4)"), c.addColorStop(0.84, "rgba(10,5,2,0.2)"), c.addColorStop(1, "rgba(10,5,2,0)"), e.fillStyle = c, e.beginPath(), e.arc(n + d * 0.085, i + d * 0.105, d * 1.07, 0, a), e.fill();
  }
  e.save(), e.beginPath(), e.arc(n, i, 100.2 * r, 0, a), e.clip();
  let b = Se(l.innerTop, 0.56, 0.7), R = Se(l.innerBot, 0.56, 0.62), y = e.createLinearGradient(n - 64 * r, i - 76 * r, n + 60 * r, i + 94 * r);
  y.addColorStop(0, w(f(b, l.lamp, 0.1 + 0.08 * l.lampA / 0.42), 1)), y.addColorStop(0.36, w(b, 1)), y.addColorStop(0.74, w(R, 1)), y.addColorStop(1, w(f(R, [0, 0, 0], 0.3), 1)), e.fillStyle = y, e.fillRect(n - 102 * r, i - 102 * r, 204 * r, 204 * r);
  let u = e.createRadialGradient(n - 10 * r, i - 12 * r, 60 * r, n, i, 100.4 * r);
  u.addColorStop(0, "rgba(6,3,2,0)"), u.addColorStop(0.64, "rgba(6,3,2,0.10)"), u.addColorStop(0.84, "rgba(5,3,1,0.26)"), u.addColorStop(0.95, "rgba(4,2,1,0.44)"), u.addColorStop(1, "rgba(3,2,1,0.62)"), e.fillStyle = u, e.beginPath(), e.arc(n, i, 100.4 * r, 0, a), e.fill(), e.restore();
  let Ct = f(l.woodTop, l.grainLight, 0.55), pe = f(l.woodMid, l.woodTop, 0.62), Ue = f(l.woodMid, l.woodBot, 0.16), me = f(l.woodBot, l.grainDark, 0.25), Ke = f([255, 248, 236], l.lamp, 0.32), p = !!o.menu, B = p && d < 75, j = p ? B ? 104.2 : 104.6 : 103.8, Je = (p ? B ? 15 : 9.6 : 5.6) * r, J = p ? B ? Math.max(2.1, 4 * r) : Math.max(1.5, 2.9 * r) : Math.max(0.85, 1.5 * r), W = p ? B ? 112 : 109.35 : 107.06;
  if (g(99.6, 3.2 * r, w(f(me, [0, 0, 0], 0.22), 1)), g(j, Je, w(f(pe, Ue, p ? 0.28 : 0.5), 1)), p)
    g(W - 0.4, 1.2 * r, w(f(me, pe, 0.3), 0.9));
  if (p)
    g(j, J + 1.6 * r, "rgba(6,3,2,0.6)");
  if (g(j, J, w(l.metal.m, 1)), g(j - J / r / 2 - 0.12, Math.max(0.4, 0.42 * r), "rgba(6,3,2,0.55)"), g(j + J / r / 2 + 0.12, Math.max(0.4, 0.42 * r), "rgba(6,3,2,0.55)"), g(j, p ? 0.8 * r : 0.72 * r, w(l.metal.hi, p ? 0.95 : 0.9), -2.72, -1.38), g(W - 1.05, 1.35 * r, w(Ke, p ? 0.85 : 0.6), -2.95, -1.25), p)
    g(W - 2.2, 1 * r, "rgba(6,3,2,0.34)", 0.35, 1.4);
  if (g(W, 0.85 * r, w(f(l.woodBot, l.grainDark, 0.35), 0.72)), o.coins !== !1) {
    let c = Math.max(4, 12.5 * r) * (p ? B ? 1.42 : 1.28 : 1), S = p ? [[-30, 16, 0.94], [22, 24, 1.02], [27, -13, 0.9], [-6, -33, 0.84], [-42, 44, 0.8], [44, 2, 0.74], [-46, -12, 0.7]] : [[-30, 16, 0.94], [22, 24, 1.02], [27, -13, 0.9], [-6, -33, 0.84]];
    for (let [ne, z, Y] of S) {
      let H = n + ne * r, F = i + z * r, A = c * Y, q = e.createRadialGradient(H - A * 0.36, F - A * 0.4, A * 0.12, H, F, A * 1.02);
      q.addColorStop(0, "#fff8cf"), q.addColorStop(0.42, "#ffd257"), q.addColorStop(0.84, "#e09a1e"), q.addColorStop(1, "#9a6414"), e.fillStyle = q, e.beginPath(), e.arc(H, F, A, 0, a), e.fill(), e.strokeStyle = "rgba(120,72,10,0.82)", e.lineWidth = Math.max(0.8, A * 0.1), e.beginPath(), e.arc(H, F, A * 0.94, 0, a), e.stroke();
    }
  }
  if (o.dot !== !1) {
    let c = Math.max(5, 15 * r) * (p ? B ? 1.38 : 1.32 : 1), S = e.createRadialGradient(n - c * 0.34, i - c * 0.4, c * 0.12, n, i, c * 1.02);
    S.addColorStop(0, "#e8ffc4"), S.addColorStop(0.36, "#a6ff4c"), S.addColorStop(0.78, "#64c822"), S.addColorStop(1, "#2d7a0c"), e.fillStyle = S, e.beginPath(), e.arc(n, i, c, 0, a), e.fill(), e.fillStyle = "rgba(34,16,10,0.96)", e.beginPath(), e.ellipse(n - c * 0.34, i - c * 0.04, c * 0.2, c * 0.28, 0, 0, a), e.fill(), e.beginPath(), e.ellipse(n + c * 0.34, i - c * 0.04, c * 0.2, c * 0.28, 0, 0, a), e.fill(), e.strokeStyle = "rgba(34,16,10,0.9)", e.lineWidth = Math.max(0.7, c * 0.1), e.lineCap = "round", e.beginPath(), e.arc(n, i + c * 0.14, c * 0.28, 0.3, Math.PI - 0.3), e.stroke();
  }
}
function De() {
  let e = U(O);
  if (!e)
    return {};
  try {
    let t = JSON.parse(e);
    return t && typeof t === "object" && !Array.isArray(t) ? t : {};
  } catch (t) {
    return {};
  }
}
function _e() {
  let e = document.documentElement, t = De();
  if (typeof t.theme === "string" && Q[t.theme])
    return t.theme;
  let o = e && e.getAttribute("data-gold-theme") || "";
  if (o) {
    let a = o.indexOf("gold-theme-") === 0 ? o.slice(10) : o;
    if (Q["gold-theme-" + a])
      return "gold-theme-" + a;
  }
  return "theme-candy";
}
function at() {
  let e = document.documentElement, t = De(), o = e && e.getAttribute("data-gold-jar") || (typeof t.jar === "string" ? t.jar : "");
  if (o === "gilded" || o === "gold-jar-gilded")
    return "gilded";
  if (o === "obsidian" || o === "gold-jar-obsidian")
    return "obsidian";
  return "";
}
function ce() {
  if (window.GREED_MENU_ART === "tray-v1" && typeof window.GREED_PAINT_MENU_JAR === "function")
    try {
      window.GREED_PAINT_MENU_JAR();
      return;
    } catch (l) {}
  let e = document.getElementById("menu-jar-canvas");
  if (!e || typeof e.getContext !== "function")
    return;
  let t = e.getContext("2d");
  if (!t)
    return;
  let o = 236, a = 210, n = Math.max(1, Math.min(3, Math.round((window.devicePixelRatio || 1) * 2) / 2)), i = Math.round(o * n), d = Math.round(a * n);
  if (e.width !== i || e.height !== d)
    e.width = i, e.height = d;
  let r = (window.innerHeight || 0) <= 700;
  e.style.width = (r ? 178 : 236) + "px", e.style.height = (r ? 158 : 210) + "px", t.setTransform(n, 0, 0, n, 0, 0), t.clearRect(0, 0, o, a), je(t, { cx: 118, cy: 105, r: 104.5, theme: _e(), finish: at(), shadow: !1, coins: !0, dot: !0, menu: !0 });
}
var P = "theme", qe = "menu";
function nt() {
  try {
    return T();
  } catch (e) {
    return 0;
  }
}
function m(e, t) {
  if (!s.coinShopMsg)
    return;
  s.coinShopMsg.textContent = e, s.coinShopMsg.className = "shop-msg coin-msg" + (t ? " is-" + t : "");
}
function Ie() {
  let e = document.createElement("span");
  return e.className = "gold-icon", e.setAttribute("aria-hidden", "true"), e;
}
function re(e, t, o, a, n) {
  e.fillStyle = n, e.beginPath(), e.moveTo(t, o - a), e.quadraticCurveTo(t + a * 0.24, o - a * 0.24, t + a, o), e.quadraticCurveTo(t + a * 0.24, o + a * 0.24, t, o + a), e.quadraticCurveTo(t - a * 0.24, o + a * 0.24, t - a, o), e.quadraticCurveTo(t - a * 0.24, o - a * 0.24, t, o - a), e.fill();
}
function rt(e, t) {
  let o = e.getContext ? e.getContext("2d") : null;
  if (!o)
    return;
  if (e.width !== 160 || e.height !== 128)
    e.width = 160, e.height = 128;
  e.classList.add("tray-preview-canvas"), o.setTransform(1, 0, 0, 1, 0, 0), o.clearRect(0, 0, 160, 128);
  let a = t.jarKey === "obsidian" ? "obsidian" : "gilded", n = typeof window.GREED_MENU_LOOK === "function" ? window.GREED_MENU_LOOK() : null, i = n && n.theme || _e();
  if (window.GREED_MENU_ART === "tray-v1" && typeof window.GREED_DRAW_TRAY === "function")
    try {
      window.GREED_DRAW_TRAY(o, { cx: 80, cy: 64, r: 60, theme: i, finish: a, shadow: !1, coins: !0, dot: !0, menu: !0 });
      return;
    } catch (d) {}
  je(o, { cx: 80, cy: 64, r: 60, theme: i, finish: a, shadow: !1, coins: !0, dot: !0, menu: !0 });
}
function it(e, t) {
  if (t.category === "jar")
    rt(e, t);
  else
    He(e, t);
  let o = e.getContext ? e.getContext("2d") : null;
  if (!o)
    return;
  o.save();
  let a = t.colors && t.colors.glow || "#ffe680";
  re(o, 128, 26, 8, a), re(o, 145, 43, 4.5, "#fffbe0"), re(o, 113, 17, 4, "#fffbe0"), o.restore();
}
function lt(e) {
  let t = document.createElement("div");
  t.className = "coin-pack" + (e.bonus > 0 ? " coin-pack--bonus" : ""), t.setAttribute("data-pack", e.id);
  let o = document.createElement("div");
  o.className = "coin-pack-info";
  let a = document.createElement("span");
  a.className = "coin-pack-name", a.textContent = e.name;
  let n = document.createElement("span");
  n.className = "coin-pack-amount", n.append(Ie(), document.createTextNode(N(e.gold) + " Gold Gummies"));
  let i = document.createElement("span");
  i.className = "coin-pack-bonus" + (e.bonus > 0 ? " coin-pack-bonus--hot" : ""), i.textContent = e.bonus > 0 ? "+" + N(e.bonus) + " bonus" : "", i.hidden = i.textContent === "", o.append(a, n, i);
  let d = document.createElement("div");
  d.className = "coin-pack-side";
  let r = document.createElement("span");
  r.className = "coin-pack-price", r.textContent = e.price;
  let l = document.createElement("button");
  if (l.type = "button", l.className = "coin-buy-pack", l.setAttribute("data-pack-buy", e.id), x.canBuy())
    l.textContent = "Buy", l.setAttribute("aria-label", "Buy " + e.name + " for " + e.price), l.addEventListener("click", () => {
      dt(e);
    }), l.disabled = !1;
  else
    l.disabled = !0, l.textContent = "Payments open soon", l.setAttribute("aria-label", "Payments open soon");
  if (d.append(r, l), _)
    _.attach(d, e);
  return t.append(o, d), t;
}
async function dt(e) {
  if (!x.canBuy()) {
    m("Payments open soon. No gold can be bought yet.", "error");
    return;
  }
  let t = null;
  try {
    t = await x.buy(e.id);
  } catch (o) {
    t = null;
  }
  if (t && t.ok === !0 && typeof t.url === "string" && t.url) {
    C(Z, e.id), m("Opening checkout...", "ok");
    try {
      window.location.href = t.url;
      return;
    } catch (o) {}
  }
  if (t && t.ok === !0 && t.status === "approved" && t.receipt) {
    let o = await oe(e.id, t.receipt);
    if (o && o.ok)
      ue(o.gold);
    else
      ae();
    return;
  }
  if (t && t.status === "cancelled") {
    he();
    return;
  }
  m("Payments open soon. No gold was bought yet.", "error");
}
function ct() {
  try {
    let e = new URLSearchParams(location.search), t = (e.get("receipt") || e.get("session_id") || e.get("sessionId") || "").trim();
    if (!t.startsWith("cs_"))
      return null;
    let o = (e.get("pack") || e.get("packId") || U(Z) || "").trim(), a = ["gold", "pack", "packId", "receipt", "session_id", "sessionId"], n = new URL(location.href);
    for (let i of a)
      n.searchParams.delete(i);
    return history.replaceState(null, "", n.pathname + (n.search || "") + n.hash), { pack: o, receipt: t };
  } catch (e) {
    return null;
  }
}
function st() {
  try {
    if (new URLSearchParams(location.search).get("gold") !== "cancel")
      return;
    let e = new URL(location.href);
    e.searchParams.delete("gold"), history.replaceState(null, "", e.pathname + (e.search || "") + e.hash), he();
  } catch (e) {}
}
async function ft() {
  let e = ct();
  if (!e)
    return;
  if (!k.length)
    try {
      await te();
    } catch (a) {}
  let t = [];
  for (let a of [e.pack, ...k.map((n) => n.id)])
    if (a && !t.includes(a))
      t.push(a);
  let o = null;
  for (let a of t) {
    if (o = await oe(a, e.receipt), o && (o.ok || o.reason === "used"))
      break;
    if (o && (o.reason === "offline" || o.reason === "not_open"))
      break;
  }
  if (o && o.ok)
    C(Z, ""), ue(o.gold);
  else if (o && o.reason === "used")
    m("That payment was already added.", ""), v("That payment was already added.", 3200);
  else
    ae();
  E();
}
function Le() {
  let e = s.coinShopPacks;
  if (!e)
    return;
  e.textContent = "";
  for (let o of k)
    e.append(lt(o));
  let t = s.coinShopNote;
  if (t)
    t.textContent = x.canBuy() ? x.provider === "web" ? "Gold is added only after the payment worker checks the receipt." : "Gold is added only after the store checks the receipt." : "Payments are not open yet. You can see the packs, but no gold can be bought right now.";
}
function ut() {
  if (_)
    _.mount(s.coinShopDev);
  else if (s.coinShopDev)
    s.coinShopDev.hidden = !0;
}
function ht(e) {
  return oe(e && e.id, "test_receipt", { test: !0 }).then((t) => {
    if (t && t.ok)
      return ue(t.gold), E(), t;
    return ae(), t;
  });
}
function gt() {
  he();
}
function pt() {
  ae();
}
function Oe() {
  if (!fe)
    return;
  C(se, ""), C(X, ""), C(O, ""), C(Z, ""), I(), L(), m("Test data reset.", "ok"), v("Test data reset.", 2400), E();
}
function mt() {
  if (!s.coinShopTabs)
    return;
  s.coinShopTabs.textContent = "";
  for (let e of ie) {
    let t = document.createElement("button");
    t.type = "button", t.className = "shop-tab coin-tab" + (e.cat === P ? " is-active" : ""), t.setAttribute("data-cat", e.cat), t.setAttribute("role", "tab"), t.setAttribute("aria-selected", e.cat === P ? "true" : "false"), t.textContent = e.label, s.coinShopTabs.append(t);
  }
}
function bt(e, t, o) {
  let a = t[e.category] === e.id, n = document.createElement("article");
  n.className = "shop-card coin-card" + (a ? " is-equipped" : o ? " is-owned" : " is-sale"), n.setAttribute("data-id", e.id), n.setAttribute("data-category", e.category);
  let i = document.createElement("div");
  i.className = "shop-preview";
  let d = document.createElement("canvas");
  d.className = "preview-canvas", d.width = 128, d.height = 128, d.setAttribute("aria-hidden", "true");
  let r = document.createElement("span");
  r.className = "shop-cat", r.textContent = $e[e.category] || e.category, i.append(d, r);
  let l = document.createElement("div");
  l.className = "shop-item";
  let g = document.createElement("h3");
  g.className = "shop-name", g.textContent = e.name;
  let b = document.createElement("p");
  b.className = "shop-desc", b.textContent = e.desc || "", l.append(g, b);
  let R = document.createElement("p");
  R.className = "shop-price coin-price" + (o ? " coin-price--owned" : ""), R.append(Ie(), document.createTextNode(N(e.gold) + " gold" + (o ? " · Owned" : ""))), n.append(i, l, R);
  let y = document.createElement("div");
  if (y.className = "shop-actions", a) {
    let u = document.createElement("span");
    u.className = "shop-state shop-equipped-badge", u.textContent = "Equipped", y.append(u);
  } else if (o) {
    let u = document.createElement("button");
    u.type = "button", u.className = "btn shop-equip coin-equip-btn", u.setAttribute("data-action", "equip"), u.textContent = "Equip", y.append(u);
  } else {
    let u = document.createElement("button");
    u.type = "button", u.className = "btn shop-buy coin-buy-btn", u.setAttribute("data-action", "buy"), u.textContent = "Buy", u.setAttribute("aria-label", "Buy " + e.name + " for " + N(e.gold) + " gold"), y.append(u);
  }
  return n.append(y), it(d, e), n;
}
function E() {
  if (s.coinShopGold)
    s.coinShopGold.textContent = N(nt());
  if (Le(), ut(), mt(), !s.coinShopGrid)
    return;
  let e = Re(), t = new Set(K());
  s.coinShopGrid.textContent = "";
  let o = ee.filter((a) => a.category === P);
  for (let a of o)
    s.coinShopGrid.append(bt(a, e, t.has(a.id)));
}
function yt(e) {
  let t = xe();
  if (qe = e || (t === "end" ? "end" : "menu"), !ie.some((o) => o.cat === P))
    P = ie[0].cat;
  m("Gold Gummies buy premium looks only. Earned gummies stay separate.", ""), E(), Ae(), Ce("coinshop");
}
function wt() {
  Ce(qe === "end" ? "end" : "menu");
}
function kt(e) {
  let t = Pe(e.id);
  if (t.ok) {
    m("Bought " + e.name + ". Tap Equip to wear it now.", "ok"), v("Bought " + e.name + "!"), E();
    return;
  }
  if (t.reason === "insufficient") {
    m("Not enough Gold Gummies. You need " + N(t.need) + " more.", "error"), v("Not enough Gold Gummies.");
    return;
  }
  if (t.reason === "owned") {
    m("You already own " + e.name + ".", ""), E();
    return;
  }
  m("Could not buy that.", "error");
}
function St(e) {
  if (Be(e.id).ok) {
    m(e.name + " equipped.", "ok"), v(e.name + " equipped!"), E();
    return;
  }
  m("Could not equip that.", "error");
}
if (s.coinShopBtn)
  s.coinShopBtn.addEventListener("click", () => yt("menu"));
if (s.coinShopBack)
  s.coinShopBack.addEventListener("click", wt);
if (s.coinShopTabs)
  s.coinShopTabs.addEventListener("click", (e) => {
    let t = e.target && e.target.closest ? e.target.closest("[data-cat]") : null;
    if (!t)
      return;
    let o = t.getAttribute("data-cat");
    if (o && o !== P)
      P = o, E();
  });
if (s.coinShopGrid)
  s.coinShopGrid.addEventListener("click", (e) => {
    let t = e.target && e.target.closest ? e.target.closest("[data-action]") : null;
    if (!t || t.disabled)
      return;
    let o = t.closest("[data-id]"), a = o && o.getAttribute("data-id"), n = M(a);
    if (!n)
      return;
    if (t.getAttribute("data-action") === "buy")
      kt(n);
    else if (t.getAttribute("data-action") === "equip")
      St(n);
  });
if (s.shopGrid)
  s.shopGrid.addEventListener("click", (e) => {
    let t = e.target && e.target.closest ? e.target.closest('[data-action="equip"]') : null;
    if (t) {
      let d = t.closest("[data-category]"), r = d ? d.getAttribute("data-category") : "";
      setTimeout(() => {
        let l = $(), g = !1;
        for (let b of ve) {
          if (b === r)
            continue;
          if (de[b] && !M(l[b]))
            l[b] = de[b], g = !0;
        }
        if (g)
          le(l);
        if (L(), I(), xe() === "coinshop")
          E();
      }, 0);
      return;
    }
    let o = e.target && e.target.closest ? e.target.closest("[data-id]") : null;
    if (!o)
      return;
    let a = o.getAttribute("data-id"), n = o.getAttribute("data-category");
    if (!a || !n || !ge()[n])
      return;
    if (!/\bis-(owned|equipped)\b/.test(o.className))
      return;
    let i = $();
    i[n] = a, le(i), L(), I();
    try {
      Ve();
    } catch (d) {}
  });
try {
  window.addEventListener("greed-screen", (e) => {
    if (e && e.detail && e.detail.name === "menu")
      ce();
  }), window.addEventListener("storage", (e) => {
    if (!e || !e.key || e.key === O || e.key === X)
      ce();
  });
} catch (e) {}
if (fe)
  try {
    _ = Ye({ onApprove: ht, onCancel: gt, onDecline: pt, onReset: Oe });
  } catch (e) {
    _ = null;
  }
tt();
I();
L();
te();
st();
ft();
try {
  window.GREED_COIN_SHOP = { redeemGoldPurchase: oe, getGold: T, addGold: Ne, getGoldOwned: K, buyGoldItem: Pe, equipGoldItem: Be, getGoldItem: M, PREMIUM_ITEMS: ee, packTotal: Me, getPacks: () => k.slice(), refreshPacks: Ae, resetTestData: Oe };
} catch (e) {}
export {
  E as renderCoinShop,
  oe as redeemGoldPurchase,
  Me as packTotal,
  Te as ownsGold,
  yt as openCoinShop,
  ge as goldEquipped,
  K as getGoldOwned,
  M as getGoldItem,
  T as getGold,
  Re as equippedLook,
  Be as equipGoldItem,
  wt as closeCoinShop,
  Pe as buyGoldItem,
  L as applyLook,
  Ne as addGold,
  ee as PREMIUM_ITEMS
};
