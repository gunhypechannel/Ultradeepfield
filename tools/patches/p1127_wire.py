"""v1127 THE LOOT SPECTACLE (owner-approved "Armory Reforged" plan, "build it all, continue"):
* Quality: every new flagship piece rolls a quality from 90% to 110% that scales its stats; a 110% roll is PERFECT (about 1 in 25) and
  wears a gold stamp. Pieces you already had keep 100% (nothing you own gets weaker).
* Anomalies: about 1 piece in 4,000 (Rare and up) comes out an Anomaly: a living nebula material that shifts through colours, +10% to
  its stats, announced to the galaxy when you're online.
* Traits (Legendary and up, about 1 in 4.5): Stormcaller (lightning arcs on your flagship's guns), Gravebound (a ghost trail behind
  it), Sunforged (a golden engine flare), drawn on your flagship in battle (FX hi).
* Quality, Anomaly and traits travel with the piece through the Exchange, trades and the Vault, and show on every card, socket and
  reveal (badges: PERFECT, the quality %, ANOMALY, the trait).
* Rift drops: a boss-set find opens with a rift tearing in the sky and a column of light in the piece's rarity colour pouring down
  before the reveal (slow, no white flash, tap to skip).
* Pity: after ten fights against a set's boss without its piece, the next fight's piece is guaranteed (resonance already raised the
  chance by 3% a miss).
GAME_V 1127."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1127;", s); assert k == 1

rep('const k = FS_TMUL[it.t] * (1 + FS_ENH_K * (it.lv || 0)), o = {};', 'const k = FS_TMUL[it.t] * (1 + FS_ENH_K * (it.lv || 0)) * lootQ(it) * (it.an ? 1.1 : 1), o = {}; /* v1127 quality, Anomaly */')
rep('if (Math.random() > ch) { S.bsp[set] = Math.min(10, (S.bsp[set] || 0) + 1); dirty(); return; } S.bsp[set] = 0;', 'if (Math.random() > ch && (S.bsp[set] || 0) < 10 /* v1127 the tenth miss guarantees the next */) { S.bsp[set] = Math.min(10, (S.bsp[set] || 0) + 1); dirty(); return; } S.bsp[set] = 0;')
rep('if (e.look && (e.look.m || e.look.x) && !lo) try { bsLookBat(ctx, e.look, x, y, L0, d, t, fade); } catch (er) {} /* v1115 */', 'if (e.look && (e.look.m || e.look.x) && !lo) try { bsLookBat(ctx, e.look, x, y, L0, d, t, fade); } catch (er) {} /* v1115 */ if (!lo && e.u === G.me) try { lootBat(ctx, x, y, L0, d, t, fade, face); } catch (er) {} /* v1127 traits */')
rep('name: fsItemName(it), uid: G.me + ":" + it.id,', 'name: fsItemName(it), uid: G.me + ":" + it.id, q: lootQn(it), an: it.an ? 1 : 0, ax: LOOT_AX[it.ax] ? it.ax : "",')
rep('f.inv.push({ id: "x" + (f.seq++), s: it.s, t: clamp(it.t | 0, 1, 8), set: it.set || undefined, f: it.f, lv: it.lv || 0, pv: Array.isArray(it.pv) ? it.pv.slice(-12) : [] });', 'f.inv.push(lootKeep({ id: "x" + (f.seq++), s: it.s, t: clamp(it.t | 0, 1, 8), set: it.set || undefined, f: it.f, lv: it.lv || 0, pv: Array.isArray(it.pv) ? it.pv.slice(-12) : [] }, it));')
rep('f.inv.push({ id: "x" + (f.seq++), s: item.s, t: item.t, set: item.set || undefined, f: item.f, lv: item.lv || 0, pv: item.pv || [] }); }', 'f.inv.push(lootKeep({ id: "x" + (f.seq++), s: item.s, t: item.t, set: item.set || undefined, f: item.f, lv: item.lv || 0, pv: item.pv || [] }, item)); }')
rep('toL = x => ({ id: "v" + x.id, sid: x.id,', 'toL = x => ({ q: lootQn(x), an: x.an ? 1 : 0, ax: LOOT_AX[x.ax] ? x.ax : undefined, id: "v" + x.id, sid: x.id,')
rep('<small>${sl[1]} · ${FS_SETS[it.set][0]}${on ? " · equipped" : ""}</small>', '<small>${sl[1]} · ${FS_SETS[it.set][0]}${on ? " · equipped" : ""}</small>${lootBadge(it)}')
rep('<small>${esc(B.n)} set · ${own} of 8 found · from ${esc(src)}', '${lootBadge(it)}<small>${esc(B.n)} set · ${own} of 8 found · from ${esc(src)}')
# the Exchange card and the showcase carry the badges
rep('<small>${esc(T[0])}${gear ? ` · ${esc(FS_SLOT[item.s] ? FS_SLOT[item.s][1] : "")}', '${gear ? lootBadge(item) : ""}<small>${esc(T[0])}${gear ? ` · ${esc(FS_SLOT[item.s] ? FS_SLOT[item.s][1] : "")}')
rep('${setN ? `<em>${esc(setN)} set</em>` : ""}<button class="btn ghost" data-xsx="1">Close</button>', '${setN ? `<em>${esc(setN)} set</em>` : ""}${lootBadge(o)}<button class="btn ghost" data-xsx="1">Close</button>')
rep('<span class="fsimg ${fsGearCls({ s: o.s, f: o.f })}"></span><i class="xsfoil"></i>', '<span class="fsimg ${fsGearCls({ s: o.s, f: o.f })}${o.an ? " anom" : ""}"></span><i class="xsfoil"></i>')
# sockets: perfect / anomaly marks
rep('<span class="armr"><span class="fsimg ${fsGearCls(it)}"></span>${it.lv ? `<em>+${it.lv}</em>` : ""}</span>', '<span class="armr${it.an ? " anom" : ""}${lootQn(it) >= 110 ? " perf" : ""}"><span class="fsimg ${fsGearCls(it)}${it.an ? " anom" : ""}"></span>${it.lv ? `<em>+${it.lv}</em>` : ""}${lootQn(it) >= 110 ? "<u>★</u>" : ""}</span>')

JS = r'''
/* ---------- v1127 the loot spectacle ---------- */
const LOOT_AX = { storm: ["Stormcaller", "⚡", "#8fd8ff", "Lightning arcs leap from your flagship's guns"], grave: ["Gravebound", "☾", "#b9a6ff", "A ghost of your flagship trails behind it"], sun: ["Sunforged", "☀", "#ffc84a", "A golden flare burns in your flagship's engines"] };
const lootQn = it => it && it.q != null ? clamp(Math.round(+it.q) || 100, 90, 110) : 100;
const lootQ = it => lootQn(it) / 100;
function lootKeep(dst, src) { dst.q = lootQn(src); if (src && src.an) dst.an = 1; if (src && LOOT_AX[src.ax]) dst.ax = src.ax; return dst; }
function fsQRoll(it) { if (!it || it.q != null) return it; const R = Math.random; it.q = R() < .04 ? 110 : clamp(Math.round(90 + 19.99 * (R() + R()) / 2), 90, 109);
  if (it.t >= 3 && R() < 1 / 4000) it.an = 1; if (it.t >= 5 && R() < .22) it.ax = ["storm", "grave", "sun"][Math.floor(R() * 3)];
  if (it.an) { try { if (xcOn()) window.udfXc.announce("Anomaly " + fsItemName(it), "an anomaly in the forge", Math.max(7, it.t)).catch(() => {}); } catch (e) {} }
  return it; }
function lootSweep() { try { if (!S || !S.fs) return; const f = fsOf(), V = (() => { try { return xcVault().items || []; } catch (e) { return []; } })();
    if (S.lootV !== 1) { for (const it of f.inv.concat(V)) if (it.q == null) it.q = 100; S.lootV = 1; dirty(); return; } /* what you already had stays at 100% */
    let n = 0; for (const it of f.inv) if (it.q == null) { fsQRoll(it); n++; } if (n) { fsBump(); } } catch (e) {} }
setInterval(lootSweep, 1500); setTimeout(lootSweep, 3000);
function lootBadge(it) { if (!it) return ""; const q = lootQn(it), A = LOOT_AX[it.ax]; if (q === 100 && !it.an && !A) return "";
  return `<span class="lootb">${q >= 110 ? `<i class="lb-perf">PERFECT</i>` : q !== 100 ? `<i class="lb-q${q > 100 ? " up" : ""}">${q}%</i>` : ""}${it.an ? `<i class="lb-an">ANOMALY</i>` : ""}${A ? `<i class="lb-ax" style="--ac:${A[2]}" title="${esc(A[3])}">${A[1]} ${esc(A[0])}</i>` : ""}</span>`; }
/* the rift: before a boss-set reveal, the sky tears and a column of light in the piece's rarity colour pours down */
{ const n0 = bsNext; bsNext = function () { if (G.bsOn || !(G.bsq || []).length || document.getElementById("battle") || reduced || G.rift27) return n0.apply(this, arguments); const q = G.bsq[0]; try { fsQRoll(q.it); } catch (e) {} const T = FS_TIER[q.it.t] || FS_TIER[1];
    G.rift27 = 1; const el = document.createElement("div"); el.id = "riftfx"; el.style.setProperty("--rc", T[1]); el.innerHTML = `<i class="rf-tear"></i><i class="rf-col"></i><i class="rf-cap"></i><b>${q.it.an ? "An anomaly…" : q.it.t >= 7 ? "Something rare answers…" : "A rift opens…"}</b>`; document.body.appendChild(el);
    let gone = 0; const go = () => { if (gone) return; gone = 1; el.classList.add("out"); setTimeout(() => { el.remove(); G.rift27 = 0; n0(); }, 450); }; el.addEventListener("click", go); setTimeout(go, q.it.t >= 7 ? 2600 : 1900);
    try { lvxTone("rise"); } catch (e) {} }; }
/* traits on your flagship in battle */
function lootBat(ctx, x, y, L0, d, t, fade, face) { face = -face; /* the flagship art faces the other way before its flip */ const ax = {}; for (const it of fsEquipped(fsOf())) if (LOOT_AX[it.ax]) ax[it.ax] = 1; if (!Object.keys(ax).length) return; ctx.save(); ctx.globalCompositeOperation = "lighter";
  if (ax.sun) { const fl = .75 + .25 * Math.sin(t * .006); ctx.globalAlpha = .55 * fl * fade; ctx.drawImage(glowSprite("rgba(255,200,74,1)"), x - face * L0 * 1.15 - L0 * .45, y - L0 * .3, L0 * .9, L0 * .6); ctx.globalAlpha = .35 * fade; ctx.drawImage(glowSprite("rgba(255,240,180,1)"), x - face * L0 * 1.05 - L0 * .18, y - L0 * .12, L0 * .36, L0 * .24); }
  if (ax.grave) { for (let j = 1; j <= 3; j++) { ctx.globalAlpha = (.28 - j * .06) * fade; ctx.drawImage(glowSprite("rgba(185,166,255,1)"), x - face * L0 * (.45 + j * .5) - L0 * .8, y - L0 * .32 + Math.sin(t * .001 + j) * L0 * .03, L0 * 1.6, L0 * .64); } }
  if (ax.storm) { const ph = Math.floor(t / 140); ctx.strokeStyle = "rgba(160,225,255,.85)"; ctx.lineWidth = 1.4 * d; for (let j = 0; j < 2; j++) { if ((ph + j * 3) % 5 > 1) continue; const sx = x + face * L0 * (.55 + j * .25), sy = y - L0 * .12 + j * L0 * .1; let px = sx, py = sy; ctx.globalAlpha = .8 * fade; ctx.beginPath(); ctx.moveTo(px, py); for (let k = 0; k < 5; k++) { px += face * L0 * .12; py += (Math.sin(ph * 7.1 + k * 3.3 + j) * .5) * L0 * .12; ctx.lineTo(px, py); } ctx.stroke(); } }
  ctx.restore(); }
document.head.insertAdjacentHTML("beforeend", `<style>
.lootb{display:inline-flex;flex-wrap:wrap;gap:4px;margin:2px 0}.lootb i{font:700 9.5px system-ui;font-style:normal;letter-spacing:.1em;padding:2px 6px;border-radius:999px;border:1px solid rgba(255,255,255,.18);color:#cfd9e3;background:rgba(0,0,0,.35)}
.lootb .lb-perf{color:#1a1204;background:linear-gradient(100deg,#ffd36a,#fff2b8 50%,#ffc23a);border-color:#ffe08a;box-shadow:0 0 10px rgba(255,210,100,.45)}
.lootb .lb-q.up{color:#9dffb8;border-color:rgba(120,255,160,.4)}.lootb .lb-q:not(.up){color:#ffb0a0;border-color:rgba(255,150,130,.35)}
.lootb .lb-an{color:#fff;border-color:transparent;background:linear-gradient(100deg,#ff5ad8,#7a5cff,#3ff2d6,#ff5ad8);background-size:300% 100%;animation:lban 8s linear infinite}
@keyframes lban{to{background-position:300% 0}}
.lootb .lb-ax{color:var(--ac);border-color:color-mix(in srgb,var(--ac) 50%,transparent);text-shadow:0 0 6px color-mix(in srgb,var(--ac) 60%,transparent)}
.fsimg.anom{animation:anomh 10s linear infinite}@keyframes anomh{to{filter:hue-rotate(360deg) saturate(1.4)}}
.armr.anom{box-shadow:0 0 16px #ff5ad8,0 0 26px rgba(63,242,214,.45)!important}.armr u{position:absolute;left:-3px;top:-3px;width:16px;height:16px;border-radius:50%;background:radial-gradient(#fff2b8,#ffc23a);color:#3a2600;font:900 10px/16px system-ui;text-align:center;text-decoration:none;box-shadow:0 0 8px rgba(255,210,100,.7)}
#riftfx{position:fixed;inset:0;z-index:99989;background:radial-gradient(70% 60% at 50% 40%,rgba(10,6,24,.86),rgba(2,3,8,.96));overflow:hidden;cursor:pointer;transition:opacity .45s}#riftfx.out{opacity:0}
#riftfx .rf-tear{position:absolute;left:50%;top:6%;width:8px;height:0;transform:translateX(-50%);border-radius:50%;background:linear-gradient(180deg,transparent,var(--rc),#fff 50%,var(--rc),transparent);box-shadow:0 0 22px var(--rc),0 0 60px color-mix(in srgb,var(--rc) 50%,transparent);animation:rftear .9s cubic-bezier(.3,.7,.2,1) forwards}
@keyframes rftear{to{height:34%;width:14px}}
#riftfx .rf-col{position:absolute;left:50%;top:22%;bottom:0;width:min(30vw,160px);transform:translateX(-50%) scaleY(0);transform-origin:top;background:linear-gradient(180deg,color-mix(in srgb,var(--rc) 70%,transparent),color-mix(in srgb,var(--rc) 22%,transparent) 70%,transparent);filter:blur(10px);opacity:.8;animation:rfcol 1.1s ease .55s forwards}
@keyframes rfcol{to{transform:translateX(-50%) scaleY(1)}}
#riftfx .rf-cap{position:absolute;left:50%;top:18%;width:44px;height:64px;margin-left:-22px;border-radius:14px;background:linear-gradient(160deg,#1a2436,#0b1220);border:2px solid var(--rc);box-shadow:0 0 18px var(--rc);opacity:0;animation:rfcap 1.3s cubic-bezier(.25,.7,.25,1) .8s forwards}
@keyframes rfcap{0%{opacity:0;transform:translateY(-40px)}30%{opacity:1}100%{opacity:1;transform:translateY(32vh)}}
#riftfx b{position:absolute;left:0;right:0;bottom:16%;text-align:center;font:600 clamp(16px,4vw,22px) Georgia,serif;color:#e9eef5;letter-spacing:.06em;text-shadow:0 0 14px var(--rc);opacity:0;animation:f91f .8s ease .4s forwards}
@media (prefers-reduced-motion:reduce){.lootb .lb-an,.fsimg.anom{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1127")
