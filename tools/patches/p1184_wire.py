"""v1184 THE XENO SANCTUARY: EVERY RARITY, VARIANTS, SHINIES AND THE DEX (owner: "each species should come in all rarities and
rarity rates, also different variant skins or shiny special variants", then "build it all").
* Quality: every creature hatched from now on rolls a quality from Common to Celestial (odds on the egg panel: 55 / 25 / 12 / 5.5 / 2 /
  0.4 / 0.1 %). A species' own rarity starts its rolls higher (a Rare species never hatches below Uncommon, a Legendary one never below Epic). Quality multiplies the
  creature's element bonus (x0.85 to x2.6 against its species' usual) and shows as a coloured border and nameplate.
  Creatures you already have keep exactly their bonus (they count as their species' usual quality).
* Breeding: an egg bred from two parents can inherit: if the better parent's quality beats the roll, the egg hatches one tier above it
  25% of the time.
* Variants: 70% Normal, then Ember, Frost, Void or Verdant (7.5% each): cosmetic colourings. Hatching the featured species of the week
  also has a 10% chance of a Season-touched variant in the current season's colour, only while it is featured.
* Shiny: 1 in 200 hatches is Shiny, a gold-and-pearl coat with a slow sparkle (x1.2 bonus). Shiny Charm: after 100 hatches of one
  species its shiny odds double. Prismatic is now the rarest of all: 1 in 2,000 from the wild, 1 in 250 bred from a Prismatic parent
  (it was 5% and 12-35%); Prismatic creatures you have stay.
* The Dex: every species with its seven qualities, five variants and its shiny, missing ones as silhouettes; a species with all seven
  qualities pays 10 Void Tokens once. In the Sanctuary page and in the Locker's Collection Book (Sanctuary group).
* Hall of Deeds: First Shiny, First Celestial, Dex Keeper (one species complete).
GAME_V 1184."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1184;", s); assert k == 1
rep("v += XR[D[1]][3] * (c.pr ? 1.5 : 1) * xsTrMul(c)", "v += XR[D[1]][3] * (c.pr ? 1.5 : 1) * xsQMul(c) * xsTrMul(c)")
rep("return D ? Math.round(XR[D[1]][3] * (c.pr ? 1.5 : 1) * xsTrMul(c) * 10) / 10 : 0; };", "return D ? Math.round(XR[D[1]][3] * (c.pr ? 1.5 : 1) * xsQMul(c) * xsTrMul(c) * 10) / 10 : 0; };")
rep("const pr = Math.random() < .05; X.eggs.push({ sp, pr: pr ? 1 : 0 });", "const pr = Math.random() < (typeof XQ_PRW !== \"undefined\" ? XQ_PRW : .05); X.eggs.push({ sp, pr: pr ? 1 : 0 }); /* v1184 Prismatic, the rarest */")
rep("pr = !leg && Math.random() < ((a.pr || b.pr) ? .35 : .12) ? 1 : 0;", "pr = !leg && Math.random() < ((a.pr || b.pr) ? .004 : .0005) ? 1 : 0; /* v1184 */")
rep('return `<div class="xscr${on ? " on" : ""}${c.pr ? " pr" : ""} g${c.g || 0}${X.comp === c.id ? " cmp" : ""}" style="--c:${xsCol(c.sp)};--r:${r[1]}">',
    'const Qx = xsQx(c); return `<div class="xscr${on ? " on" : ""}${c.pr ? " pr" : ""} g${c.g || 0}${X.comp === c.id ? " cmp" : ""}${Qx.cls}" style="--c:${xsCol(c.sp)};--r:${Qx.col};${Qx.sty}">')
rep('<b>${c.pr ? "✦ " : ""}${esc(xsName(c.sp))}</b><small style="color:${r[1]}">${r[0]}${c.pr ? " · Prismatic" : ""}</small>',
    '<b>${c.pr ? "✦ " : c.sh ? "✨ " : ""}${esc(xsName(c.sp))}</b>${Qx.lbl}')
JS = r'''
/* ---------- v1184 Sanctuary quality, variants, shinies and the Dex ---------- */
const XQ = [["Common", "#9fb6c4", 55], ["Uncommon", "#7ee08a", 25], ["Rare", "#5ab8ff", 12], ["Epic", "#c07aff", 5.5], ["Legendary", "#ffc94a", 2], ["Mythic", "#ff5a7a", .4], ["Celestial", "#fff2c8", .1]];
const XQ_MUL = [1, 1.15, 1.3, 1.5, 1.75, 2.1, 2.6], XQ_BASE = [0, 1, 2, 3], XQ_T0 = 1797263506181, XQ_PRW = .0005;
const XQ_V = [["Normal", ""], ["Ember", "hue-rotate(-28deg) saturate(1.5)"], ["Frost", "hue-rotate(165deg) saturate(.9) brightness(1.12)"], ["Void", "hue-rotate(235deg) saturate(.85) contrast(1.15)"], ["Verdant", "hue-rotate(78deg) saturate(1.3)"], ["Season-touched", ""]];
function xsQBase(sp) { const D = XS[sp]; return D ? XQ_BASE[D[1]] || 0 : 0; }
function xsQMul(c) { if (!c || !XS[c.sp]) return 1; xsQEnsure(c); return Math.max(.85, XQ_MUL[c.rq] / XQ_MUL[xsQBase(c.sp)]) * (c.sh ? 1.2 : 1); }
function xsQDex(c) { try { const X = S.xs = S.xs || {}, D = X.dex = X.dex || {}, e = D[c.sp] = D[c.sp] || { q: 0, v: 0, sh: 0 }; e.q |= 1 << c.rq; e.v |= 1 << (c.vr || 0); if (c.sh) e.sh = 1; } catch (e) {} }
function xsQRoll(c) { const X = xsOf(), base = xsQBase(c.sp); let r = Math.random() * 100, q = 0; for (let i = XQ.length - 1; i >= 0; i--) { const lo = XQ.slice(i + 1).reduce((a, x) => a + x[2], 0); if (r < lo + XQ[i][2] && r >= lo) { q = i; break; } }
  q = Math.min(6, q + base);
  const pq = X.pq && X.pq[c.sp]; if (pq != null) { if (pq > q && Math.random() < .25) q = Math.min(6, pq + 1); delete X.pq[c.sp]; }
  const hc = X.hc = X.hc || {}; hc[c.sp] = (hc[c.sp] || 0) + 1; const shOdds = hc[c.sp] > 100 ? 1 / 100 : 1 / 200;
  let vr = 0; const v = Math.random(); if (v >= .7) vr = 1 + Math.min(3, Math.floor((v - .7) / .075));
  try { if (typeof xs90Feat === "function" && xs90Feat() === c.sp && Math.random() < .1) { vr = 5; c.vs = vpSeason(); } } catch (e) {}
  c.rq = q; c.vr = vr; c.sh = Math.random() < shOdds ? 1 : 0; xsQDex(c); dirty();
  setTimeout(() => { try { const big = c.sh || q >= 4 || vr === 5; toast(`${xsName(c.sp)} hatched ${XQ[q][0]}${vr ? ` · ${XQ_V[vr][0]}` : ""}${c.sh ? " · ✨ Shiny!" : ""}${hc[c.sp] === 100 ? " · Shiny Charm unlocked for this species" : ""}`, big ? "win" : "info");
      if (c.sh) advHolo("A shiny, Commander. One in two hundred, and it's ours.", true); else if (q === 6) advHolo("Celestial quality, Commander. I didn't think the shell could hold it.", true); } catch (e) {} }, 3200); }
function xsQEnsure(c) { if (!c || c.rq != null) return; if ((c.at || 0) >= XQ_T0 && !G.xsVisit) { xsQRoll(c); return; } c.rq = xsQBase(c.sp); c.vr = c.vr || 0; c.sh = c.sh || 0; if (!G.xsVisit) xsQDex(c); }
function xsQx(c) { xsQEnsure(c); const q = XQ[c.rq] || XQ[0], v = XQ_V[c.vr || 0] || XQ_V[0], sc = c.vr === 5 ? (COS_C2[c.vs] || "#fff") : null;
  return { cls: ` q${c.rq} v${c.vr || 0}${c.sh ? " sh" : ""}`, col: q[1], sty: v[1] ? `--vf:${v[1]}` : sc ? `--vf:drop-shadow(0 0 10px ${sc}) saturate(1.2);--sc:${sc}` : "",
    lbl: `<small class="xsql" style="color:${q[1]}">${q[0]}${c.vr ? ` · ${v[0]}` : ""}${c.sh ? " · Shiny" : ""}${c.pr ? " · Prismatic" : ""}</small>` }; }
setTimeout(() => { const b0 = ACT.xsBreed; if (b0) ACT.xsBreed = d => { const X = xsOf(), [ia, ib] = G.xsSel || [], a = X.hab.find(c => c.id === ia), b = X.hab.find(c => c.id === ib), n0 = X.eggs.length; const r = b0(d);
    try { if (a && b && X.eggs.length > n0) { xsQEnsure(a); xsQEnsure(b); const e = X.eggs[X.eggs.length - 1]; X.pq = X.pq || {}; X.pq[e.sp] = Math.max(X.pq[e.sp] || 0, a.rq, b.rq); dirty(); } } catch (e) {} return r; }; }, 160);
/* ---------- the Dex ---------- */
function xsDexHTML() { const X = xsOf(), D = X.dex || {}, C = X.dexC = X.dexC || {}, sps = Object.keys(XS).filter(k => !XS[k][3]);
  const done = sps.filter(k => D[k] && D[k].q === 127).length;
  return `<div class="xsdex"><h3>The Dex <small>${done} of ${sps.length} species complete · every quality of a species pays ${VT}10 once</small></h3>
    <div class="xsodds">${XQ.map(q => `<span style="--qc:${q[1]}"><b>${q[0]}</b>${q[2]}%</span>`).join("")}<span style="--qc:#ffe9a0"><b>Shiny</b>1 in 200</span><span style="--qc:#e0b0ff"><b>Prismatic</b>1 in 2,000</span></div>
    ${sps.map(k => { const e = D[k] || { q: 0, v: 0, sh: 0 }, seen = !!(X.seen || {})[k] || e.q, full = e.q === 127;
      return `<div class="xsdr${seen ? "" : " un"}"><img src="${xsImg(k)}" alt="" loading="lazy"><div><b>${seen ? esc(xsName(k)) : "???"}</b><span class="xsqp">${XQ.map((q, i) => `<i class="${e.q & (1 << i) ? "on" : ""}" style="--qc:${q[1]}" title="${q[0]}"></i>`).join("")}</span><span class="xsvp">${XQ_V.slice(1).map((v, i) => `<em class="${e.v & (1 << (i + 1)) ? "on" : ""}">${v[0]}</em>`).join("")}<em class="${e.sh ? "on shy" : ""}">✨ Shiny</em></span>${(X.hc || {})[k] ? `<small>${X.hc[k]} hatched${X.hc[k] > 100 ? " · Shiny Charm" : ""}</small>` : ""}</div>${full && !C[k] ? `<button class="btn amber sm" data-act="xsDexClaim" data-sp="${k}">Claim ${VT}10</button>` : full ? `<small class="lkdc">✓</small>` : ""}</div>`; }).join("")}</div>`; }
{ const s0 = sanctCard; sanctCard = function () { const h = s0.apply(this, arguments); try { if (!G.xsVisit && xsLvl()) return h + xsDexHTML(); } catch (e) {} return h; }; }
setTimeout(() => Object.assign(ACT, { xsDexClaim: d => { const X = xsOf(), e = (X.dex || {})[d.sp], C = X.dexC = X.dexC || {}; if (!e || e.q !== 127 || C[d.sp]) return; C[d.sp] = 1; S.vtok = (S.vtok || 0) + 10; dirty(); toast(`The Dex: every quality of the ${xsName(d.sp)}. ${VT}10 Void Tokens.`, "win"); renderSheet(); } }), 150);
/* the Locker's Collection Book and the Hall of Deeds */
{ const b0 = lkBookData; lkBookData = function () { const out = b0.apply(this, arguments); try { if (!xsLvl()) return out; const X = xsOf(), D = X.dex || {};
    for (const k of Object.keys(XS).filter(k => !XS[k][3])) { const e = D[k] || { q: 0 }; out.push({ g: "Sanctuary", k: "x" + k, n: xsName(k), have: XQ.filter((q, i) => e.q & (1 << i)).length, tot: 7, rw: 6, cells: XQ.map((q, i) => ({ on: !!(e.q & (1 << i)), t: q[0], h: `<i style="--c1:${q[1]};--c2:#120c22">◆</i>` })) }); } } catch (e) {} return out; }; }
{ const d0 = lkDeeds; lkDeeds = function () { const L = d0.apply(this, arguments); try { const X = xsOf(), D = X.dex || {}, v = Object.values(D); L.push(["xsh", "✨", "First Shiny", "Hatch a Shiny creature", v.some(e => e.sh) ? 1 : 0, 1, "r"], ["xcel", "✶", "Celestial", "Hatch a Celestial-quality creature", v.some(e => e.q & 64) ? 1 : 0, 1, "v"], ["xdex", "❋", "Dex Keeper", "Every quality of one species", v.some(e => e.q === 127) ? 1 : 0, 1, "r"]); } catch (e) {} return L; }; }
document.head.insertAdjacentHTML("beforeend", `<style>
.xscr .xsart img{filter:var(--vf,none)}
.xscr.q1{box-shadow:inset 0 0 0 1px #7ee08a55}.xscr.q2{box-shadow:inset 0 0 0 1px #5ab8ff66}.xscr.q3{box-shadow:inset 0 0 0 1px #c07aff77,0 0 12px #c07aff22}.xscr.q4{box-shadow:inset 0 0 0 1px #ffc94a88,0 0 14px #ffc94a2a}.xscr.q5{box-shadow:inset 0 0 0 1.5px #ff5a7a99,0 0 16px #ff5a7a33}.xscr.q6{box-shadow:inset 0 0 0 1.5px #fff2c8cc,0 0 20px #fff2c844}
.xscr.sh .xsart{position:relative}.xscr.sh .xsart img{filter:sepia(.45) saturate(1.8) brightness(1.15) var(--vf,)}
.xscr.sh .xsart::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(2px 2px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 70% 20%,#fff6d0,transparent),radial-gradient(2px 2px at 60% 75%,#fff,transparent),radial-gradient(1.5px 1.5px at 35% 80%,#ffe9a0,transparent);animation:xsshy 6s ease-in-out infinite}
@keyframes xsshy{0%,100%{opacity:.25}50%{opacity:.9}}
.xsql{font-weight:700}
.xsdex{margin-top:14px;padding:12px;border-radius:16px;border:1px solid rgba(160,220,255,.22);background:linear-gradient(170deg,#0d1624,#070a12)}.xsdex h3{margin:0 0 8px;font:700 1rem Georgia,serif;color:#e8f6ff}.xsdex h3 small{font:500 .72rem system-ui,sans-serif;color:#8fb0c4;margin-left:6px}
.xsodds{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}.xsodds span{display:flex;gap:5px;align-items:center;padding:3px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--qc) 50%,transparent);color:#cfe3ee;font-size:.68rem}.xsodds b{color:var(--qc)}
.xsdr{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 6px;border-top:1px solid rgba(255,255,255,.06)}.xsdr img{width:44px;height:44px;object-fit:contain}.xsdr.un img{filter:brightness(0) opacity(.5)}.xsdr b{display:block;color:#fff;font-size:.86rem}.xsdr small{color:#8fb0c4;font-size:.66rem}
.xsqp{display:flex;gap:4px;margin:4px 0}.xsqp i{width:16px;height:6px;border-radius:3px;background:rgba(255,255,255,.08)}.xsqp i.on{background:var(--qc);box-shadow:0 0 6px var(--qc)}
.xsvp{display:flex;flex-wrap:wrap;gap:4px}.xsvp em{font-style:normal;font-size:.6rem;padding:1px 6px;border-radius:999px;border:1px solid rgba(255,255,255,.1);color:#5d6f7c}.xsvp em.on{color:#e8f6ff;border-color:rgba(160,220,255,.45)}.xsvp em.shy.on{color:#ffe9a0;border-color:#ffe9a0}
@media (prefers-reduced-motion:reduce){.xscr.sh .xsart::after{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1184 ok")
