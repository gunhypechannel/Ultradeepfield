/* ---------- v1206 the Locker remastered: deed pieces in every tab, rarity looks, mastery, set looks ---------- */
/* Owner: "every single tab should have a unique variety of highly diverse loot ... what else can we improve to make each piece
   worth grinding for". The nine wardrobe tabs (banner, frame, trail, world aura, laser, Advisor, wheel, clip frame, living skin)
   only ever showed the live season's one or two pieces. Each now also holds eight deed pieces, earned only by playing (wins,
   monsters, super bosses, Titans, the Depths, duels, companion bonds, level, style); the eighth is the collector's piece for
   owning the other seven. Each has its own look: banner patterns, new frame styles, new trail shapes, aura styles, glows for
   living skins, Advisor holograms. The Chamber's aura and backdrop tabs and the Title tab gain deed pieces too. Every piece
   counts the battles you win wearing it (mastery I/II/III at 10/50/150 wins); a mastered frame gets a gilded edge. Cards carry
   their rarity: a slow sheen for epic, a turning edge for legendary, a drifting light for mythic (no flashes, nothing swells).
   Nothing here is sold: no Void Tokens, no ◆, no caches. */
const CX_ST = { w: ["Win {n} battles", "⚔"], mo: ["Defeat {n} space monsters", "🦈"], bo: ["Help bring down {n} super bosses", "☠"], pv: ["Beat {n} real players", "🛡"],
  dp: ["Reach Depths floor {n}", "⛩"], sc: ["Reach {n} style", "◈"], bd: ["Reach companion bond level {n}", "❋"], lv: ["Reach commander level {n}", "★"], ti: ["Defeat {n} different Titans", "♛"], own: ["Own the other seven deed pieces in this tab", "❖"] };
function cxStat(s) { try { const st = S.stats || {};
    if (s === "w") return (S.rec && S.rec.w) | 0; if (s === "mo") return st.monKills | 0; if (s === "bo") return st.bosses | 0; if (s === "pv") return st.pvpWins | 0;
    if (s === "dp") return (PYD.d && PYD.d.best) | 0; if (s === "sc") return lkStyle() | 0; if (s === "lv") return myCmdLv() | 0;
    if (s === "bd") return Math.max(0, ...Object.keys(S.cpBond || {}).map(id => cpBond(id).lv));
    if (s === "ti") return Object.keys(S.relic || {}).filter(k => /^pn:/.test(k)).length;
  } catch (e) {} return 0; }
const cxTxt = (s, n) => (CX_ST[s] || ["{n}"])[0].replace("{n}", fmt(n));
/* [name, colour, colour 2, style, rarity, stat, target] */
const CX_DEF = {
  banner: [["Iron Ensign banner", "#8fb4c8", "#2a3a48", "beams", "rare", "w", 10], ["Hunter's Pennant", "#ff9a3a", "#3a1406", "rays", "rare", "mo", 10], ["Delver's Standard", "#3fe8f0", "#0a4a5a", "rings", "epic", "dp", 25],
    ["Duelist's Colours", "#ff4a6a", "#2a0612", "split", "epic", "pv", 5], ["Centurion's Field", "#7dffb0", "#0a3a22", "grid", "epic", "w", 100], ["Titanfall Banner", "#ffd47a", "#5a2a06", "check", "legendary", "ti", 3],
    ["Starweaver banner", "#c9a6ff", "#2a0a5a", "nebula", "legendary", "sc", 520], ["Collector's Banner", "#fff2c0", "#b884ff", "waves", "mythic", "own", 7]],
  frame: [["Gunmetal Hex frame", "#9fb8c8", "#3a4a58", "hex", "rare", "w", 25], ["Ember Gear frame", "#ff8a3a", "#ffd47a", "gear", "rare", "lv", 20], ["Tidebound Laurel", "#5fffe0", "#0a6a7a", "laurel", "epic", "bd", 5],
    ["Bloodmoon Thorn frame", "#ff3346", "#5a0a18", "thorn", "epic", "bo", 3], ["Victor's Halo", "#ffd36b", "#fff6d0", "halo", "legendary", "w", 500], ["Abyssal Prism frame", "#6ad8ff", "#ff6ad5", "prism", "legendary", "dp", 50],
    ["Titan-Breaker frame", "#ffb84a", "#8a1a06", "flame", "legendary", "ti", 5], ["Collector's Prism frame", "#f4f0ff", "#c9a6ff", "prism", "mythic", "own", 7]],
  trail: [["Feather Wake", "#bfefff", "#7af4ff", "feather", "rare", "w", 10], ["Lattice Drift", "#7dffb0", "#1fbf6a", "lattice", "rare", "mo", 25], ["Spiral Current", "#6ad8ff", "#b884ff", "spiral", "epic", "dp", 10],
    ["Comet Tail", "#ffd47a", "#ff7a3a", "comet", "epic", "bo", 1], ["Duelist's Embers", "#ff5a3a", "#ffd47a", "ember", "epic", "pv", 3], ["Glyph Procession", "#c9a6ff", "#ffd36b", "glyph", "legendary", "ti", 1],
    ["Void Wake", "#b06aff", "#3a0a6a", "void", "legendary", "w", 250], ["Collector's Plume", "#fff6d0", "#ff6ad5", "feather", "mythic", "own", 7]],
  aura: [["Ironward Veil", "#9fb8c8", "#e8f4ff", "veil", "rare", "lv", 15], ["Twin Suns", "#ffd47a", "#ff7a3a", "twin", "rare", "w", 50], ["Runebound aura", "#7af4ff", "#b884ff", "rune", "epic", "dp", 25],
    ["Stormcrown aura", "#6ad8ff", "#ffffff", "storm", "epic", "bo", 5], ["Beastlord's Crown", "#7dffb0", "#ffd36b", "crown", "epic", "bd", 10], ["Titan's Orbit", "#ff9a3a", "#ff3346", "orbit", "legendary", "ti", 3],
    ["Midnight Veil", "#8a4aff", "#e8d8ff", "veil", "legendary", "sc", 800], ["Collector's Crown", "#fff2c0", "#3fe8f0", "crown", "mythic", "own", 7]],
  laser: [["Signal Green laser", "#5dff8a", "#d8ffe0", "", "rare", "w", 5], ["Solar Gold laser", "#ffd23a", "#fff6c0", "", "rare", "lv", 10], ["Arc White laser", "#e8f4ff", "#6ad8ff", "", "epic", "w", 100],
    ["Hunter Amber laser", "#ff9a2a", "#ff4a1a", "", "epic", "mo", 50], ["Abyss Teal laser", "#2af0e0", "#0a8a9a", "", "epic", "dp", 50], ["Dueling Crimson laser", "#ff2a4a", "#ff9ab0", "", "legendary", "pv", 10],
    ["Titan Violet laser", "#b84aff", "#ffd0ff", "", "legendary", "ti", 5], ["Collector's Prism laser", "#ff6ad5", "#6ad8ff", "", "mythic", "own", 7]],
  adv: [["Field Grey uniform", "#9fb8c8", "#e8f4ff", "grayscale(.65) brightness(1.08) drop-shadow(0 0 10px #9fb8c8)", "rare", "lv", 5], ["Deepwater hologram", "#3fe8f0", "#0a4a6a", "", "rare", "w", 25],
    ["Verdant hologram", "#7dffb0", "#0a5a2a", "", "epic", "mo", 10], ["Sunforged gown", "#ffc24a", "#fff2c0", "sepia(.85) saturate(2.2) hue-rotate(-12deg) drop-shadow(0 0 12px #ffc24a)", "epic", "bd", 3],
    ["Ember hologram", "#ff6a3a", "#ffd47a", "", "epic", "dp", 10], ["Spectral hologram", "#cfe8ff", "#ffffff", "grayscale(1) brightness(1.45) contrast(.85) drop-shadow(0 0 16px #bfefff)", "legendary", "sc", 300],
    ["Titan regalia", "#ffb84a", "#ff3346", "sepia(.6) saturate(2.6) hue-rotate(-30deg) contrast(1.1) drop-shadow(0 0 14px #ff7a3a)", "legendary", "ti", 2], ["Collector's prism hologram", "#ff6ad5", "#6ad8ff", "saturate(1.9) hue-rotate(110deg) drop-shadow(0 0 10px #ff6ad5) drop-shadow(0 0 18px #6ad8ff)", "mythic", "own", 7]],
  wheel: [["Gunmetal wheel", "#9fb8c8", "#2a3440", "", "rare", "w", 15], ["Emerald wheel", "#3dff8a", "#0b5a32", "", "rare", "mo", 5], ["Ruby wheel", "#ff3a5a", "#5a0a1a", "", "epic", "pv", 1],
    ["Sapphire wheel", "#4da3ff", "#0a2a6a", "", "epic", "dp", 10], ["Amethyst wheel", "#b884ff", "#2a0a5a", "", "epic", "bd", 5], ["Sunstone wheel", "#ffc24a", "#ff6a1a", "", "legendary", "lv", 30],
    ["Obsidian wheel", "#e8e4ff", "#0a0612", "", "legendary", "ti", 4], ["Collector's Opal wheel", "#ffd0f4", "#a0f0ff", "", "mythic", "own", 7]],
  clip: [["Newsreel clip frame", "#e8e4d8", "#8a8270", "", "rare", "w", 3], ["Neon Arcade clip frame", "#ff4ad8", "#4af0ff", "", "rare", "sc", 300], ["Frontline clip frame", "#ff9a3a", "#5a2006", "", "epic", "w", 200],
    ["Deep Survey clip frame", "#3fe8f0", "#06303a", "", "epic", "dp", 25], ["Champion's Reel", "#ffd36b", "#ffffff", "", "legendary", "pv", 10], ["Titan Footage clip frame", "#ff3346", "#ffd47a", "", "legendary", "ti", 1],
    ["Midnight Cut clip frame", "#b06aff", "#14081f", "", "legendary", "bo", 10], ["Collector's Reel", "#f4f0ff", "#ff6ad5", "", "mythic", "own", 7]],
  skinx: [["Ember Corona", "#ff8a3a", "#ffd47a", "orb", "rare", "lv", 20], ["Halo Ring corona", "#bfefff", "#7af4ff", "ring", "rare", "w", 50], ["Starburst corona", "#ffd36b", "#fff6d0", "star", "epic", "dp", 25],
    ["Rune Circle corona", "#c9a6ff", "#7af4ff", "glyph", "epic", "bo", 3], ["Spiral Galaxy corona", "#6ad8ff", "#ff6ad5", "spiral", "epic", "bd", 10], ["Crystal Lattice corona", "#7dffb0", "#e8fff0", "lattice", "legendary", "sc", 520],
    ["Shardstorm corona", "#ff3346", "#ffd47a", "shard", "legendary", "ti", 5], ["Collector's Corona", "#fff2c0", "#b884ff", "star", "mythic", "own", 7]] };
const CX_RAR = { rare: "free", epic: "prem", legendary: "set", mythic: "myth" }, CX_RN = { rare: "Rare", epic: "Epic", legendary: "Legendary", mythic: "Mythic" };
const cxIds = k => (CX_DEF[k] || []).map((_, i) => k + "X" + i);
function cxDef(id) { const m = /^([a-z]+)X(\d)$/.exec(id || ""); if (!m || !CX_DEF[m[1]] || !CX_DEF[m[1]][+m[2]]) return null; const k = m[1], i = +m[2], E = CX_DEF[k][i];
  const d = { id, k, si: 0, x: 1, xi: i, free: false, set: false, n: E[0], col: E[1], col2: E[2], tier: null, art: null, xr: E[4], st: E[5], need: E[6] };
  if (k === "banner") d.bp = E[3]; else if (k === "frame") d.fr = E[3]; else if (k === "trail") d.tr = E[3]; else if (k === "aura") d.au = E[3]; else if (k === "adv") d.af = E[3]; else if (k === "skinx") { d.skt = E[3]; d.au = ["veil", "twin", "rune", "storm", "crown", "orbit"][i % 6]; }
  return d; }
const cxHave = (k, skip) => cxIds(k).filter(id => id !== skip && cosOf().own[id]).length;
const cxProg = d => d.st === "own" ? cxHave(d.k, d.id) : cxStat(d.st);
const cxSrc = d => `Deed · ${cxTxt(d.st, d.need)} · ${fmt(Math.min(cxProg(d), d.need))}/${fmt(d.need)}`;
{ const cd0 = cosDef; cosDef = function (id) { if (typeof id === "string" && /X\d$/.test(id)) { const C = cosDef.cx || (cosDef.cx = {}); return id in C ? C[id] : (C[id] = cxDef(id)); } return cd0.apply(this, arguments); }; }
/* deed titles */
const CX_TT = [["Rising Star", "lv", 10], ["Centurion", "w", 100], ["Veteran", "w", 500], ["Legend of the Field", "w", 1000], ["Monster Hunter", "mo", 10], ["Beast Tamer", "bd", 5],
  ["Soulkeeper", "bd", 10], ["Titan-Breaker", "ti", 1], ["Titan Bane", "ti", 5], ["Depth Walker", "dp", 25], ["Abyss Diver", "dp", 50], ["Duelist", "pv", 5], ["Champion", "pv", 25],
  ["Boss Breaker", "bo", 3], ["Trendsetter", "sc", 300], ["Icon", "sc", 520]];
/* mastery: battles won while wearing a piece */
const CX_MT = [10, 50, 150];
const cxM = id => ((S.cosM || {})[id]) | 0, cxMT = id => CX_MT.filter(t => cxM(id) >= t).length;
const cxStars = id => { const t = cxMT(id); return "★".repeat(t) + "☆".repeat(3 - t); };
/* earn what's been earned; count wins for what's worn */
function cxSync(quiet) { if (!S) return; const C = cosOf(); let ch = 0; const got = [];
  try { const w = (S.rec && S.rec.w) | 0; S.cosM = S.cosM || {}; if (S.cosMw == null || w < S.cosMw) { S.cosMw = w; ch = 1; }
    const dw = w - S.cosMw; if (dw > 0) { for (const k of COS_ORDER) { const id = C.eq[k]; if (id) S.cosM[id] = (S.cosM[id] | 0) + dw; } S.cosMw = w; ch = 1; } } catch (e) {}
  for (let pass = 0; pass < 2; pass++) for (const k of COS_ORDER) for (const id of cxIds(k)) { if (C.own[id]) continue; const d = cosDef(id); if (cxProg(d) >= d.need) { C.own[id] = 1; got.push(d.n); ch = 1; } }
  try { const L = S.vpTitles = S.vpTitles || []; for (const [t, s, n] of CX_TT) if (!L.includes(t) && cxStat(s) >= n) { L.push(t); got.push(`the title ${t}`); ch = 1; } } catch (e) {}
  if (ch) dirty(); if (got.length && !quiet) toast(`✦ Earned: ${got.slice(0, 3).join(", ")}${got.length > 3 ? ` and ${got.length - 3} more` : ""}. It's in your Locker.`, "info"); return got; }
setInterval(() => { try { if (S && G && G.me) cxSync(); } catch (e) {} }, 20000);
/* set look: four or more wardrobe pieces of one season worn together */
function cxSetWorn() { const C = cosOf(), n = {}; for (const k of COS_ORDER) { const d = cosDef(C.eq[k]); if (d && !d.x && !d.free) n[d.si] = (n[d.si] || 0) + 1; } const b = Object.keys(n).sort((a, b2) => n[b2] - n[a])[0]; return b != null && n[b] >= 4 ? [+b, n[b]] : null; }
/* looks */
const CX_BP = { beams: c => `repeating-linear-gradient(115deg,color-mix(in srgb,${c[0]} 42%,transparent) 0 3px,transparent 3px 20px)`,
  rays: c => `repeating-conic-gradient(from 0deg at 12% 50%,color-mix(in srgb,${c[0]} 34%,transparent) 0 5deg,transparent 5deg 13deg)`,
  rings: c => `repeating-radial-gradient(circle at 88% 50%,color-mix(in srgb,${c[0]} 45%,transparent) 0 2px,transparent 2px 13px)`,
  split: c => `linear-gradient(100deg,color-mix(in srgb,${c[0]} 50%,transparent) 0 36%,${c[1]} 36.5% 39%,transparent 39.5%)`,
  grid: c => `repeating-linear-gradient(0deg,color-mix(in srgb,${c[0]} 28%,transparent) 0 1px,transparent 1px 14px),repeating-linear-gradient(90deg,color-mix(in srgb,${c[0]} 28%,transparent) 0 1px,transparent 1px 14px)`,
  check: c => `repeating-conic-gradient(from 45deg,color-mix(in srgb,${c[0]} 26%,transparent) 0 25%,transparent 0 50%)`,
  nebula: c => `radial-gradient(40% 70% at 22% 40%,color-mix(in srgb,${c[0]} 55%,transparent),transparent 70%),radial-gradient(35% 60% at 70% 65%,color-mix(in srgb,${c[1]} 70%,transparent),transparent 70%),radial-gradient(2px 2px at 40% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 80% 25%,#fff,transparent),radial-gradient(1.5px 1.5px at 60% 80%,#fff,transparent)`,
  waves: c => `repeating-radial-gradient(ellipse 140% 90% at 50% 150%,color-mix(in srgb,${c[0]} 40%,transparent) 0 2px,transparent 2px 12px),linear-gradient(90deg,color-mix(in srgb,${c[1]} 35%,transparent),transparent)` };
{ const bs0 = cosBannerStyle; cosBannerStyle = id => { const d = cosDef(id); if (d && d.x && d.bp && CX_BP[d.bp]) { const c = [d.col, d.col2];
    return `--c1:${d.col};--c2:${d.col2};background-image:${CX_BP[d.bp](c)},linear-gradient(90deg,color-mix(in srgb,${d.col2} 55%,#060a14),#060a14 75%);background-size:${d.bp === "check" ? "22px 22px," : ""}cover`; } return bs0(id); }; }
{ const af0 = advFxOf; advFxOf = d => d && d.af ? `filter:${d.af}` : af0(d); }
{ const f0 = cosFrame; cosFrame = (uid, inner) => { let h = f0(uid, inner); try { if (uid === G.me && cxMT(cosOf().eq.frame) >= 3) h = h.replace('<span class="cfr', '<span class="cfr mst'); } catch (e) {} return h; }; }
/* four more trail shapes */
Object.assign(COSV_TRS, { feather: { n: 12, sp: 1.3, sz: [2.4, .6], sh: "feather", orient: 1, sway: .5 }, lattice: { n: 12, sp: 1.3, sz: [1.9, .5], sh: "lattice", spin: .00035 },
  spiral: { n: 22, sp: .75, sz: [1.4, .35], sh: "orb", hel: 1.3, om: .8 }, comet: { n: 16, sp: .9, sz: [2.6, .3], sh: "comet", orient: 1 } });
Object.assign(COSV_NM, { feather: "drifting feathers", lattice: "crystal lattice", spiral: "spiral current", comet: "comet tail" });
{ const sh0 = cosvShape; cosvShape = function (sh, c1, c2, N = 96) { if (sh !== "feather" && sh !== "lattice" && sh !== "comet" && sh !== "spiral") return sh0(sh, c1, c2, N);
    const C = cosvShape.c2 || (cosvShape.c2 = {}), key = sh + c1 + c2 + N; if (C[key]) return C[key]; const c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"), R = N / 2; x.translate(R, R); x.lineCap = x.lineJoin = "round";
    x.shadowColor = c1; x.shadowBlur = R * .3;
    if (sh === "feather") { const g = x.createLinearGradient(-R * .8, 0, R * .8, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.5, c1); g.addColorStop(1, c2); x.fillStyle = g; x.beginPath(); x.moveTo(-R * .85, 0); x.quadraticCurveTo(-R * .1, -R * .42, R * .8, -R * .06); x.quadraticCurveTo(-R * .1, R * .3, -R * .85, 0); x.fill();
      x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = R * .035; x.beginPath(); x.moveTo(-R * .85, 0); x.quadraticCurveTo(0, -R * .08, R * .8, -R * .06); x.stroke(); x.strokeStyle = c2; x.lineWidth = R * .02; for (let i = 1; i < 7; i++) { const u = -R * .7 + i * R * .2; x.beginPath(); x.moveTo(u, -R * .03); x.lineTo(u - R * .14, -R * .22); x.moveTo(u, R * .0); x.lineTo(u - R * .14, R * .16); x.stroke(); } }
    else if (sh === "lattice") { x.strokeStyle = c1; x.lineWidth = R * .07; x.beginPath(); x.moveTo(0, -R * .72); x.lineTo(R * .62, 0); x.lineTo(0, R * .72); x.lineTo(-R * .62, 0); x.closePath(); x.stroke(); x.strokeStyle = c2; x.lineWidth = R * .04;
      x.beginPath(); x.moveTo(0, -R * .72); x.lineTo(0, R * .72); x.moveTo(-R * .62, 0); x.lineTo(R * .62, 0); x.moveTo(-R * .31, -R * .36); x.lineTo(R * .31, R * .36); x.moveTo(R * .31, -R * .36); x.lineTo(-R * .31, R * .36); x.stroke(); x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, R * .08, 0, TAU); x.fill(); }
    else if (sh === "spiral") { x.strokeStyle = c1; x.lineWidth = R * .06; x.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU * 2.2, r = R * .08 + i / 60 * R * .66; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.stroke(); x.fillStyle = c2; x.beginPath(); x.arc(0, 0, R * .14, 0, TAU); x.fill(); }
    else { const g = x.createLinearGradient(-R, 0, R, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.55, c1); g.addColorStop(.85, c2); g.addColorStop(1, "#fff"); x.fillStyle = g; x.beginPath(); x.moveTo(-R, 0); x.quadraticCurveTo(R * .2, -R * .3, R * .72, -R * .16); x.arc(R * .66, 0, R * .17, -Math.PI / 2, Math.PI / 2); x.quadraticCurveTo(R * .2, R * .3, -R, 0); x.fill(); }
    return (C[key] = c); }; }
/* living skins: deed coronas work with any painted skin; a shape that turns slowly round the world */
function cxSkxTex(W, d) { const key = "cxk" + d.id; return W.glow[key] || (W.glow[key] = (() => { const tx = new TH.CanvasTexture(cosvShape(d.skt || "orb", d.col, d.col2, 256)); tx.encoding = TH.sRGBEncoding; return tx; })()); }
/* the Chamber: deed auras, deed backdrops */
CM_AU.push(...[["x_iron", "Ironclad Halo", ["#cfe0ec", "#6a8aa0"], "halo", "rare", { dd: ["w", 25] }], ["x_jade", "Jade Lattice", ["#7dffb0", "#0b6a3a"], "grid", "rare", { dd: ["mo", 10] }],
  ["x_dawn", "Dawnbreak", ["#ffe0a0", "#ff7a3a"], "rays", "epic", { dd: ["lv", 30] }], ["x_tide", "Deepcurrent", ["#5fd8ff", "#0a2a6a"], "wave", "epic", { dd: ["dp", 25] }],
  ["x_cinder", "Cinderfall", ["#ff6a3a", "#5a1a06"], "ember", "epic", { dd: ["bo", 3] }], ["x_opal", "Opaline", ["#ffb0f0", "#a0f0ff"], "iris", "legendary", { dd: ["sc", 520] }],
  ["x_titan", "Titan's Wake", ["#ffd47a", "#ff3346"], "ring", "legendary", { dd: ["ti", 3] }], ["x_void", "Starless", ["#f4f0ff", "#140820"], "ring", "mythic", { dd: ["w", 1000] }]].map(([id, n, cc, st, r, get]) => ({ id, n, c1: cc[0], c2: cc[1], st, r, get })));
CM_BG.push(...[["x_ice", "Glacier Deck", "frostfire", ["#08141c", "#1a3a4a", "#bfefff"], "rare", { dd: ["w", 50] }], ["x_ember", "Ember Hangar", "forge", ["#140806", "#3a160a", "#ff9a3a"], "rare", { dd: ["mo", 25] }],
  ["x_jade", "Jade Sanctum", "eden", ["#04140a", "#0a3a1e", "#7dffb0"], "epic", { dd: ["bd", 5] }], ["x_rose", "Rose Nebula", "bloom", ["#14060e", "#3a0a24", "#ff8ad8"], "epic", { dd: ["pv", 5] }],
  ["x_gold", "Gilded Vault", "aurum", ["#141006", "#3a2a0a", "#ffd36b"], "legendary", { dd: ["ti", 2] }], ["x_abyss", "Abyss Throne", "amethyst", ["#020208", "#0a0a2a", "#6a8aff"], "legendary", { dd: ["dp", 50] }]].map(([id, n, pl, cc, r, get]) => ({ id, n, pl, c0: cc[0], c1: cc[1], c2: cc[2], r, get })));
{ const g0 = cmGetOk; cmGetOk = get => !!get && (get.dd ? cxStat(get.dd[0]) >= get.dd[1] : g0(get)); }
{ const h0 = cmHow; cmHow = (kind, it) => { const g = it && it.get; if (g && g.dd) return `Deed: ${cxTxt(g.dd[0], g.dd[1])} (${fmt(Math.min(cxStat(g.dd[0]), g.dd[1]))}/${fmt(g.dd[1])})`; return h0(kind, it); }; }
/* the Title tab: every deed title, earned or not */
{ const t0 = lkTitleHTML; lkTitleHTML = function () { try { cxSync(1); } catch (e) {} const have = new Set(S.vpTitles || []);
    return t0() + `<h3 class="lkh3 cxth">Deed titles <small>${CX_TT.filter(t => have.has(t[0])).length} of ${CX_TT.length}</small></h3><div class="lktl cxtl">${CX_TT.map(([t, s, n]) => { const on = have.has(t), p = Math.min(1, cxStat(s) / n);
      return on ? `<button class="lktc cxt on2${S.vpTitle === t ? " on" : ""}" data-act="vpTitle" data-v="${esc(t)}"><span>${CX_ST[s][1]}</span><b>${esc(t)}</b><small>${S.vpTitle === t ? "✓ Wearing" : "Wear"}</small></button>`
        : `<div class="lktc cxt lock"><span>${CX_ST[s][1]}</span><b>${esc(t)}</b><small>${esc(cxTxt(s, n))}</small><i><u style="width:${(p * 100).toFixed(0)}%"></u></i></div>`; }).join("")}</div>`; }; }
/* the Collection Book: one page per tab of deed pieces */
{ const b0 = lkBookData; lkBookData = function () { const out = b0(), C = cosOf(); try { for (const k of COS_ORDER) { const ids = cxIds(k); out.push({ g: "Deed pieces", k: "x" + k, n: COS_K[k][0] + " deeds", have: ids.filter(id => C.own[id]).length, tot: ids.length, rw: 6,
      cells: ids.map(id => { const d = cosDef(id); return { on: !!C.own[id], t: d.n, h: `<i style="--c1:${d.col};--c2:${d.col2}">${COS_K[k][1]}</i>` }; }) }); } } catch (e) {} return out; }; }
/* wardrobe helpers */
const cxStageM = d => { const C = cosOf(); if (!C.own[d.id]) return d.x ? `<small class="cxrn">${CX_RN[d.xr]} deed piece · earned only by playing</small>` : "";
  const m = cxM(d.id), t = cxMT(d.id), nx = CX_MT[t]; return `<small class="cxms">${cxStars(d.id)} Mastery ${["0", "I", "II", "III"][t]} · ${fmt(m)} win${m === 1 ? "" : "s"} wearing it${nx ? ` · ${fmt(nx - m)} to ${["I", "II", "III"][t]}` : " · mastered"}</small>`; };
const cxSetChip = () => { const s = cxSetWorn(); return s ? `<span class="cxset">✦ ${esc(COS_SEA[s[0]])} set worn · ${s[1]} pieces</span>` : ""; };
{ const p0 = cosPreview; cosPreview = function (d, big) { if (d && d.x && d.k === "skinx") { const K = cxSkxURL(d); return `<div class="cpv pau as-${d.au} skx cxsk" style="--c1:${d.col};--c2:${d.col2};--sk:url(skins/${VP_SEASONS[0][2]}.webp)"><i class="ring r1"></i><i class="ring r2"></i><i class="pl"></i><img class="cxk" src="${K}" alt=""></div>`; } return p0.apply(this, arguments); }; }
function cxSkxURL(d) { const C = cxSkxURL.c || (cxSkxURL.c = {}); return C[d.id] || (C[d.id] = cosvShape(d.skt || "orb", d.col, d.col2, 128).toDataURL()); }
document.head.insertAdjacentHTML("beforeend", `<style>
.cfr.fs-hex{background:repeating-conic-gradient(from 30deg,#fff 0 3deg,var(--c1) 3deg 30deg,var(--c2) 30deg 57deg,#fff 57deg 60deg);padding:6px;box-shadow:0 0 0 2px color-mix(in srgb,var(--c2) 70%,#000),inset 0 0 0 2px color-mix(in srgb,var(--c2) 70%,#000),0 0 10px color-mix(in srgb,var(--c1) 40%,transparent)}
.cfr.fs-gear{background:repeating-conic-gradient(from var(--fa,0deg),var(--c1) 0 9deg,color-mix(in srgb,var(--c1) 25%,#000) 9deg 15deg);padding:6px;box-shadow:inset 0 0 0 2px var(--c2),0 0 0 2px color-mix(in srgb,var(--c1) 40%,#000),0 0 12px color-mix(in srgb,var(--c2) 45%,transparent)}
.cfr.fs-laurel{background:repeating-conic-gradient(from 200deg,var(--c1) 0 7deg,var(--c2) 7deg 9deg,transparent 9deg 12deg);-webkit-mask:conic-gradient(from 160deg,#000 0 320deg,transparent 320deg);mask:conic-gradient(from 160deg,#000 0 320deg,transparent 320deg);padding:6px}
.cfr.fs-laurel>*{-webkit-mask:none;mask:none}
.cfr.fs-prism{background:conic-gradient(from var(--fa,0deg),var(--c1),#fff8,var(--c2),#7af4ff,var(--c1),#ffd36b,var(--c2),var(--c1));padding:5px;box-shadow:0 0 0 1px #fff6,0 0 16px color-mix(in srgb,var(--c2) 55%,transparent)}
.cfr.mst{box-shadow:0 0 0 2px #ffd36b,0 0 0 4px #5a3a06,0 0 18px rgba(255,211,107,.45)!important}
.cxk{position:absolute;left:50%;top:50%;width:92%;height:92%;transform:translate(-50%,-50%);opacity:.8;pointer-events:none;animation:cxTurn 60s linear infinite;mix-blend-mode:screen}
@keyframes cxTurn{to{transform:translate(-50%,-50%) rotate(360deg)}}
.cwm,.cxms,.cxrn{font-style:normal;font-size:10px;letter-spacing:.06em;color:#ffd36b}.cxrn{color:var(--muted)}
.cxset{display:inline-block;margin-top:4px;padding:2px 8px;border-radius:99px;font-size:11px;color:#ffe9a8;border:1px solid rgba(255,211,107,.5);background:rgba(255,211,107,.1)}
.cxth{margin:14px 0 6px}.cxtl .cxt.lock{opacity:.7;position:relative}.cxt.lock i{display:block;height:3px;border-radius:2px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:4px}.cxt.lock u{display:block;height:100%;background:#c9a6ff}
.cxt.on2 b{background:linear-gradient(90deg,#ffe9a8,#c9a6ff);-webkit-background-clip:text;background-clip:text;color:transparent}
/* rarity looks: rare a quiet glow, epic a slow sheen, legendary a turning edge, mythic a drifting light. Slow, no flashes, nothing grows */
.cwc.r-free,.cmcard.rr-rare,.iacard.rr-rare{box-shadow:inset 0 0 14px color-mix(in srgb,var(--c1,var(--rc)) 18%,transparent)}
.cwc.r-prem::after,.cwc.r-set::after,.cwc.r-myth::after,.cmcard:is(.rr-epic,.rr-legendary,.rr-mythic,.rr-celestial,.rr-transcendent)::after,.iacard:is(.rr-epic,.rr-legendary,.rr-mythic,.rr-exotic,.rr-celestial)::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.13) 47%,rgba(255,255,255,.04) 53%,transparent 62%) no-repeat;background-size:250% 100%;animation:cxSheen 9s ease-in-out infinite}
.cwc.r-set::after,.cwc.r-myth::after,.cmcard:is(.rr-legendary,.rr-mythic,.rr-celestial,.rr-transcendent)::after,.iacard:is(.rr-legendary,.rr-mythic,.rr-exotic,.rr-celestial)::after{background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.13) 47%,rgba(255,255,255,.04) 53%,transparent 62%) no-repeat,conic-gradient(from var(--cxa),transparent 0 70%,color-mix(in srgb,var(--c1,var(--rc)) 80%,#fff) 85%,transparent 100%);background-size:250% 100%,100% 100%;-webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);padding:1.5px;animation:cxSheen 9s ease-in-out infinite,cxEdge 14s linear infinite}
.cwc.r-myth,.cmcard:is(.rr-mythic,.rr-celestial,.rr-transcendent),.iacard:is(.rr-mythic,.rr-exotic,.rr-celestial){background-image:radial-gradient(60% 50% at var(--cxx,30%) 20%,color-mix(in srgb,var(--c2,var(--rc)) 22%,transparent),transparent 70%),radial-gradient(50% 50% at 80% 90%,color-mix(in srgb,var(--c1,var(--rc)) 18%,transparent),transparent 70%),linear-gradient(160deg,color-mix(in srgb,var(--c1,var(--rc)) 14%,transparent),rgba(6,10,20,.6))!important;animation:cxDrift 22s ease-in-out infinite alternate}

.cmcard,.iacard{position:relative}
@property --cxa{syntax:"<angle>";inherits:false;initial-value:0deg}
@property --cxx{syntax:"<percentage>";inherits:false;initial-value:30%}
@keyframes cxSheen{0%,55%{background-position:150% 0,0 0}100%{background-position:-50% 0,0 0}}
@keyframes cxEdge{to{--cxa:360deg}}
@keyframes cxDrift{to{--cxx:70%}}
@media (prefers-reduced-motion:reduce){.cwc::after,.cmcard::after,.iacard::after,.cwc,.cmcard,.iacard,.cxk{animation:none!important}}
</style>`);
