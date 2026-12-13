"""v1141 THE FORGE REMASTERED, part one (owner: "make this more remastered and elegant crafting system ... incredibly fun and addictive",
"build it all").
* Forge in two taps: the Forge tab opens on one card, "Your best next piece": the craft that adds the most to your fleet right now (from
  what you hold, combining lower tiers where needed, in the set your Paths point to), what it adds, and one big Forge button. "Forge xN"
  queues several at once when you can afford them. Picking slot, rarity and set yourself is under "Choose my own piece".
* Tempering: when a forged piece comes out, it glows on the anvil and a heat marker sweeps slowly across a bar. Tap Quench as it crosses
  the bright centre: a perfect temper adds 4 points of quality, a good one 2 (up to 110%). Missing, or skipping, never makes a piece worse.
* Forge Heat: every finished piece heats the forge (more for rarer pieces). When the meter is full, the next piece comes out at 105% or
  better, and a Mythic one is four times as likely to be Prismatic. Then the forge cools and starts again.
* The forge moment: the piece is poured, tempered and quenched in a burst of steam before the reveal, which now shows its quality and
  traits. Several pieces finishing together are tempered once and revealed together.
(With the server inventory switched on, the server makes the piece and these extras stay off.)
GAME_V 1141."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1141;", s); assert k == 1
rep('return slots + hero + tiers + sets + fgSetCard(set, f.inv.find(x => x.id === f.eq[s])) + `<div class="fgcost">${costHTML(rc.res)}</div>` + fgRecipeHTML(rc, f) + (okM ? "" : `<button class="btn ghost sm fgcomb" data-act="fsTab" data-v="mats">Combine or convert materials ›</button>`) + btn + sug + queue + `<div class="fgpad"></div>`; }',
    'const rec1 = fgRecHTML(f, fac), adv = !rec1 || sheet.fgAdv; return rec1 + fgHeatHTML() + (rec1 ? `<button class="fgadvt${adv ? " on" : ""}" data-act="fgAdvT">${adv ? "▾" : "▸"} Choose my own piece</button>` : "") + (adv ? slots + hero + tiers + sets + fgSetCard(set, f.inv.find(x => x.id === f.eq[s])) + `<div class="fgcost">${costHTML(rc.res)}</div>` + fgRecipeHTML(rc, f) + (okM ? "" : `<button class="btn ghost sm fgcomb" data-act="fsTab" data-v="mats">Combine or convert materials ›</button>`) + btn + fgMultiBtn(f, s, t, set) : "") + (rec1 ? "" : sug) + queue + `<div class="fgpad"></div>`; }')
rep('fgLoad: d => { sheet.fs = d.s; sheet.ft = +d.t;', 'fgLoad: d => { sheet.fgAdv = 1; sheet.fs = d.s; sheet.ft = +d.t;')
JS = r'''
/* ---------- v1141 the forge remastered ---------- */
const fgSrv = () => { try { return invOn() && INV.ready; } catch (e) { return false; } };
function fgGainOf(f, it) { try { const cur = fsEquipped(f), A = fsTotals(f).cap, B = fsTotals(f, cur.filter(x => x.s !== it.s).concat([Object.assign({ id: "_r", q: 100 }, it)])).cap;
    return Object.keys(FS_STAT).map(k => [k, +((B[k] || 0) - (A[k] || 0)).toFixed(1)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]); } catch (e) { return []; } }
function fgRec(f, fac) { const all = fsSuggest(); if (!all.length) return null; let bs = null; try { bs = fsBestSet(); } catch (e) {}
  let best = null; for (const g of all) { const set = bs && FS_SETS[bs] && !BSET[bs] && !SBG[bs] && !(g.cur && g.cur.set === g.set && FS_SETS[g.set]) ? bs : g.set, it = { s: g.s, t: g.t, set, f: fac, lv: 0 }, gn = fgGainOf(f, it), sc = gn.reduce((a, x) => a + x[1], 0) + g.t * .01;
    if (!best || sc > best.sc) best = { g, it, gn, sc }; } return best; }
function fgAfford(f, rc, nMax) { let n = 0; const m = Object.assign({}, f.mats); while (n < nMax) { if (!Object.entries(rc.mats).every(([k, q]) => (m[k] || 0) >= q)) break; if (!can({ m: rc.res.m * (n + 1), c: rc.res.c * (n + 1), g: rc.res.g * (n + 1) })) break; for (const [k, q] of Object.entries(rc.mats)) m[k] -= q; n++; } return n; }
function fgMultiBtn(f, s, t, set) { try { if (fgSrv()) return ""; const free = fsQMax() - f.q.length, rc = fsRecipe(s, t), n = Math.min(5, free, fgAfford(f, rc, 5)); return n >= 2 ? `<button class="btn ghost wide fgmulti" data-act="fgMulti" data-s="${s}" data-t="${t}" data-set="${set}" data-n="${n}">⚒ Forge ×${n} · ${ftime(rc.ms * n)}</button>` : ""; } catch (e) { return ""; } }
function fgRecHTML(f, fac) { try { if (!fsDockL()) return ""; const R = fgRec(f, fac); if (!R) return ""; const { g, it, gn } = R, T = FS_TIER[g.t], nC = g.comb.reduce((a, [, n]) => a + n, 0), full = f.q.length >= fsQMax(), cnt = (fsSetCounts(fsEquipped(f).filter(x => x.s !== it.s).concat([it]))[it.set] || 0);
    return `<div class="fgrec1" style="--c:${T[1]}"><small class="fgr1h">Your best next piece</small><div class="fgr1"><span class="fsimg ${fsGearCls(it)}"></span><div><b style="color:${T[1]}">${esc(fsItemName(it))}</b><em>${esc(FS_SLOT[it.s][1])} · ${esc(FS_SETS[it.set][0])} ${Math.min(cnt, fsSetMax(it.set))}/${fsSetMax(it.set)}${g.cur ? ` · replaces your ${esc(FS_TIER[g.cur.t][0])}` : " · fills an empty slot"}</em>
      <span class="fgr1g">${gn.length ? gn.slice(0, 3).map(([k, v]) => `<i>▲ +${v}% ${esc(FS_STAT[k])}</i>`).join("") : "<i>Completes your set</i>"}</span></div></div>
      <div class="fgr1b"><button class="btn amber fgr1go" data-act="fsAuto" data-s="${g.s}" data-t="${g.t}" data-set="${it.set}" ${full ? "disabled" : ""}>${full ? "Forge queue full" : `⚒ ${nC ? "Combine and forge" : "Forge it"} · ${ftime(g.rc.ms)}`}</button>${nC ? "" : fgMultiBtn(f, g.s, g.t, it.set)}</div><div class="fgr1c">${costHTML(g.res)}</div></div>`; } catch (e) { return ""; } }
function fgHeatHTML() { if (fgSrv()) return ""; const h = clamp(+(S.fgHeat || 0), 0, 100), hot = h >= 100;
  return `<div class="fgheat${hot ? " hot" : ""}"><span>🔥 Forge Heat</span><i class="fghb"><b style="width:${h}%"></b></i><small>${hot ? "White-hot: your next piece comes out at 105% or better" : `${Math.round(h)}/100 · when full, the next piece comes out at 105%+`}</small></div>`; }
/* finished pieces: quality at once, the forge heats up, a white-hot forge makes a fine piece */
{ const t0 = fsTick; fsTick = function () { if (!S || !S.fs || fgSrv()) return t0.apply(this, arguments); const f = fsOf(), before = new Set(f.inv.map(x => x.id)); const r = t0.apply(this, arguments);
    try { const nw = f.inv.filter(x => !before.has(x.id) && x.job); for (const it of nw) { const hot = (S.fgHeat || 0) >= 100; if (it.q == null) fsQRoll(it);
        if (hot) { it.q = Math.max(lootQn(it), 105); if (it.t >= 6 && !it.pr && Math.random() < 3 / 80) it.pr = 1; S.fgHeat = 0; (G.fgHot = G.fgHot || {})[it.id] = 1; }
        else S.fgHeat = Math.min(100, (S.fgHeat || 0) + 8 + it.t * 3); }
      if (nw.length) { dirty(); fsBump(); } } catch (e) {} return r; }; }
/* tempering: a slow sweep, tap Quench in the bright centre */
function fgTemper(items, done) { const it = items[0], T0 = FS_TIER[it.t], el = document.createElement("div"); el.id = "fgtemp"; el.style.setProperty("--c", T0[1]);
  el.innerHTML = `<div class="fgtc"><small>${items.length > 1 ? `${items.length} pieces on the anvil` : "Fresh from the forge"}</small><b>Temper it</b><div class="fgtp"><span class="fsimg ${fsGearCls(it)}"></span><i class="fgtglow"></i></div>
    <div class="fgtbar"><i class="fgtz"></i><i class="fgtzp"></i><i class="fgtm"></i></div><p>Tap Quench as the marker crosses the bright centre.</p><div class="fgtb"><button class="btn amber" data-t="q">Quench</button><button class="btn ghost" data-t="s">Skip</button></div><div class="fgsteam"></div></div>`;
  document.body.appendChild(el); try { fgSnd("fg_whoosh"); } catch (e) {} const m = el.querySelector(".fgtm"), P = 2600, t0 = performance.now(); let raf, over = 0, pos = 0;
  const step = tn => { if (over) return; const u = ((tn - t0) % P) / P; pos = .5 - .5 * Math.cos(u * TAU); m.style.left = (pos * 100).toFixed(2) + "%"; raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step);
  const end = (skip) => { if (over) return; over = 1; cancelAnimationFrame(raf); const d = Math.abs(pos - .5), b = skip ? 0 : d <= .035 ? 4 : d <= .1 ? 2 : 0, txt = skip ? "Quenched" : b === 4 ? "Perfect temper! +4% quality" : b === 2 ? "Well tempered · +2% quality" : "Quenched · no change";
    el.classList.add("q", b === 4 ? "perfect" : b ? "good" : "miss"); el.querySelector("p").textContent = txt; try { fgSnd(b ? "fg_hammer" : "fg_whoosh"); if (navigator.vibrate) navigator.vibrate(b === 4 ? [30, 30, 90] : 40); } catch (e) {}
    setTimeout(() => { el.classList.add("out"); setTimeout(() => { el.remove(); done(b); }, 420); }, b === 4 ? 1500 : 1100); };
  el.addEventListener("click", e => { const t = e.target.closest("[data-t]"); if (t) { e.stopPropagation(); end(t.dataset.t === "s"); } }); setTimeout(() => end(true), 20000); }
const fgTempApply = (items, b) => { if (!b) return; for (const it of items) { it.q = Math.min(110, lootQn(it) + b); it.tp = b; } fsBump(); dirty(); };
function fgBatchReveal(items, b) { const el = document.createElement("div"); el.id = "fgrev"; el.className = "fgrev big fgbat"; const top = items.reduce((a, x) => x.t > a ? x.t : a, 1); el.style.setProperty("--c", FS_TIER[top][1]);
  el.innerHTML = `<div class="fgrc"><i class="fgrays"></i><small>FORGED · ${items.length} PIECES</small>${b ? `<em class="fgtb2">${b === 4 ? "Perfect temper" : "Well tempered"} · +${b}% each</em>` : ""}<div class="fgbx1">${items.map(it => `<div class="fgbx2" style="--c:${FS_TIER[it.t][1]}"><span class="fsimg ${fsGearCls(it)}"></span><b>${esc(fsItemName(it))}</b>${lootBadge(it)}${(G.fgHot || {})[it.id] ? '<i class="fghot">🔥 White-hot</i>' : ""}<button class="btn ghost sm" data-fge="${it.id}">Equip</button></div>`).join("")}</div><div class="fgra"><button class="btn amber" data-fg="x">Done</button></div></div>`;
  document.body.appendChild(el); try { fgSnd("fg_reveal"); } catch (e) {}
  el.addEventListener("click", e => { const q = e.target.closest("[data-fge]"); if (q) { try { ACT.fsEquip({ id: q.dataset.fge }); } catch (er) {} q.textContent = "Equipped"; q.disabled = true; return; } if (e.target.closest("[data-fg]")) { el.remove(); try { if (sheet && sheet.type === "flagship") renderSheet(); } catch (er) {} } }); }
{ const r0 = fgReveal; fgReveal = function () { const q = G.fsRevQ || []; if (!q.length || document.getElementById("fgrev") || document.getElementById("fgtemp")) return; if (fgSrv()) return r0.apply(this, arguments);
    const f = fsOf(), items = q.map(id => f.inv.find(x => x.id === id)).filter(Boolean); if (!items.length) { G.fsRevQ = []; return; }
    for (const it of items) if (it.q == null) fsQRoll(it);
    if (items.length >= 2) { G.fsRevQ = []; fgTemper(items, b => { fgTempApply(items, b); fgBatchReveal(items, b); }); return; }
    fgTemper(items, b => { fgTempApply(items, b); r0.apply(this, []); try { const rc = document.querySelector("#fgrev .fgrc em"), it = items[0]; if (rc) rc.insertAdjacentHTML("afterend", `<div class="fgrq">${lootBadge(it)}${b ? `<i class="fgtb2">${b === 4 ? "Perfect temper" : "Well tempered"} +${b}%</i>` : ""}${(G.fgHot || {})[it.id] ? '<i class="fghot">🔥 White-hot forge</i>' : ""}</div>`); } catch (e) {} }); }; }
setTimeout(() => { try { Object.assign(ACT, {
  fgAdvT: () => { sheet.fgAdv = !sheet.fgAdv; renderSheet(); },
  fgMulti: d => { const n = clamp(+d.n | 0, 1, 5); sheet.fs = d.s; sheet.ft = +d.t; if (FS_SETS[d.set]) sheet.fset = d.set; const f = fsOf(), q0 = f.q.length, tz = toast, fx = fgForgeFx; let k = 0;
    try { toast = () => {}; for (let i = 0; i < n; i++) { const before = f.q.length; ACT.fsCraft(); if (f.q.length === before) break; k++; if (i === 0) fgForgeFx = () => {}; } } finally { toast = tz; fgForgeFx = fx; }
    if (k) { fgForgeFx(); toast(`Forging ${k} × ${FS_TIER[+d.t][0]} ${FS_SLOT[d.s][1]}.`, "win"); } renderSheet(); } }); } catch (e) {} }, 80);
document.head.insertAdjacentHTML("beforeend", `<style>
.fgrec1{flex-shrink:0;position:relative;margin:4px 0 10px;padding:14px;border-radius:18px;overflow:hidden;background:radial-gradient(90% 120% at 15% 0%,color-mix(in srgb,var(--c) 22%,transparent),transparent 60%),linear-gradient(160deg,rgba(14,20,32,.96),rgba(8,10,18,.96));border:1px solid color-mix(in srgb,var(--c) 55%,transparent);box-shadow:0 0 26px color-mix(in srgb,var(--c) 16%,transparent)}
.fgr1h{display:block;font:700 10.5px system-ui;letter-spacing:.2em;text-transform:uppercase;color:var(--c);margin-bottom:8px}
.fgr1{display:flex;gap:12px;align-items:center}.fgr1>.fsimg{flex:0 0 92px;height:92px;border-radius:14px;background-color:rgba(255,255,255,.04);filter:drop-shadow(0 0 12px color-mix(in srgb,var(--c) 45%,transparent))}
.fgr1>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.fgr1 b{font:700 17px var(--f-display,system-ui);line-height:1.2}.fgr1 em{font-style:normal;font-size:12.5px;opacity:.8}
.fgr1g{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:3px}.fgr1g i{font-style:normal;font-size:12.5px;color:#5dff9a;font-weight:600}
.fgr1b{display:flex;flex-direction:column;gap:6px;margin-top:12px}.fgr1go{width:100%;font-size:16px;padding:14px}.fgr1c{margin-top:6px;display:flex;justify-content:center}
.fgmulti{margin-top:6px}.fgadvt{flex-shrink:0;display:block;width:100%;text-align:left;margin:6px 0 8px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);color:#cfe6ff;font:600 13.5px system-ui}
.fgheat{flex-shrink:0;display:grid;grid-template-columns:auto 1fr;gap:4px 10px;align-items:center;margin:0 0 8px;padding:9px 12px;border-radius:12px;background:rgba(255,120,40,.06);border:1px solid rgba(255,140,60,.22)}
.fgheat>span{font:700 12.5px system-ui;color:#ffb070}.fghb{height:8px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}.fghb b{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#ff6a2a,#ffb347,#fff2c8)}
.fgheat small{grid-column:1/-1;opacity:.75;font-size:11.5px}.fgheat.hot{border-color:rgba(255,230,160,.6);box-shadow:0 0 18px rgba(255,170,80,.25)}
#fgtemp{position:fixed;inset:0;z-index:99991;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(60% 50% at 50% 45%,rgba(60,24,6,.85),rgba(3,4,8,.94));animation:fgtin .35s ease}
@keyframes fgtin{from{opacity:0}}#fgtemp.out{opacity:0;transition:opacity .4s}
.fgtc{position:relative;width:min(92vw,420px);display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}.fgtc>small{font:700 11px system-ui;letter-spacing:.18em;text-transform:uppercase;opacity:.7}.fgtc>b{font:700 24px var(--f-display,system-ui)}
.fgtp{position:relative;width:180px;height:140px;display:flex;align-items:center;justify-content:center}.fgtp .fsimg{position:relative;z-index:1;width:160px;height:120px;filter:drop-shadow(0 0 18px #ff8a2a) brightness(1.25) sepia(.5) saturate(2.2) hue-rotate(-12deg);transition:filter .8s}
.fgtglow{position:absolute;inset:-20px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,150,60,.55),rgba(255,80,20,.18) 60%,transparent);animation:fgtg 3.2s ease-in-out infinite}
@keyframes fgtg{50%{opacity:.7}}#fgtemp.q .fgtp .fsimg{filter:drop-shadow(0 0 14px color-mix(in srgb,var(--c) 70%,transparent))}#fgtemp.q .fgtglow{opacity:0;transition:opacity .6s}
.fgtbar{position:relative;width:100%;height:22px;border-radius:99px;background:linear-gradient(90deg,#2a0e04,#7a2a08 30%,#ff8a2a 46%,#fff4d0 50%,#ff8a2a 54%,#7a2a08 70%,#2a0e04);box-shadow:inset 0 0 8px rgba(0,0,0,.7)}
.fgtz{position:absolute;left:40%;width:20%;top:-3px;bottom:-3px;border-radius:8px;border:1.5px solid rgba(255,230,170,.6)}.fgtzp{position:absolute;left:46.5%;width:7%;top:-5px;bottom:-5px;border-radius:6px;border:2px solid #fff6dc;box-shadow:0 0 10px #ffd27a}
.fgtm{position:absolute;top:-8px;bottom:-8px;width:4px;margin-left:-2px;border-radius:3px;background:#fff;box-shadow:0 0 10px #fff,0 0 20px #8fd8ff}
.fgtc p{margin:0;min-height:1.4em;font-weight:600}#fgtemp.perfect .fgtc p{color:#fff2b0;text-shadow:0 0 12px #ffcf6a}#fgtemp.good .fgtc p{color:#5dff9a}#fgtemp.miss .fgtc p{opacity:.75}
.fgtb{display:flex;gap:10px}.fgtb .btn.amber{min-width:150px;font-size:17px;padding:14px 18px}#fgtemp.q .fgtb{visibility:hidden}
.fgsteam{position:absolute;left:50%;top:28%;width:10px;height:10px;pointer-events:none}#fgtemp.q .fgsteam::before,#fgtemp.q .fgsteam::after{content:"";position:absolute;left:-90px;top:-60px;width:180px;height:120px;border-radius:50%;background:radial-gradient(closest-side,rgba(230,240,255,.55),transparent);animation:fgst 1.4s ease-out forwards}
#fgtemp.q .fgsteam::after{left:-40px;top:-90px;animation-delay:.15s}@keyframes fgst{from{transform:scale(.3);opacity:.9}to{transform:translateY(-60px) scale(1.6);opacity:0}}
.fgrq{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px 0}.fgtb2,.fghot{font-style:normal;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(255,210,120,.14);color:#ffd27a;border:1px solid rgba(255,210,120,.4)}.fghot{background:rgba(255,120,60,.14);color:#ffab70;border-color:rgba(255,140,80,.45)}
.fgbat .fgrc{width:min(94vw,520px);max-height:86vh;overflow-y:auto;overflow-x:hidden}.fgbat .fgrc>*{flex-shrink:0}.fgbat .fgrays{position:fixed}.fgbx1{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;width:100%;margin:8px 0}.fgbx2{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px;border-radius:12px;border:1px solid color-mix(in srgb,var(--c) 50%,transparent);background:rgba(255,255,255,.04);min-width:0}
.fgbx2 .fsimg{width:100%;height:64px}.fgbx2 b{font-size:12px;line-height:1.2;text-align:center;color:var(--c)}
@media (prefers-reduced-motion:reduce){.fgtglow{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1141 ok")
