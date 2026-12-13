"""v1143 THE FORGE REMASTERED, part two (owner: "build it all").
* Forge Essence (✦): dismantling a piece now also gives Essence, more for rarer and finer pieces and for any with a trait.
* Refine: spend Essence on a piece you love to raise its quality one point at a time (up to 110%); each point costs more than the last.
* Attune: spend 80 Essence to give a piece a trait (Stormcaller, Gravebound or Sunforged), or to change the one it has.
* Catalysts: before forging, add any of three: Quality (30 ✦, the piece comes out at 100% or better), Trait (60 ✦, 1 in 4 chance of a
  trait) and Prism (150 ✦, Mythic pieces and rarer: 1 in 10 chance of Prismatic). They apply to the next piece you forge.
* Forge Mastery: every piece you forge earns mastery in its set (more for rarer pieces). Ten ranks per set, from Apprentice to
  Grandmaster; every two ranks your pieces of that set come out one point finer.
* The Set Codex: a page per set with a place for each of the eight slots, filled by the best piece of that set you have ever held. A page
  with all eight at Epic or better is complete and adds a permanent half point to the set's first bonus, for good.
(With the server inventory switched on these stay off, as with tempering.)
GAME_V 1143."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1143;", s); assert k == 1
rep('return rec1 + fgHeatHTML() + (rec1 ?', 'return rec1 + fgHeatHTML() + fgCatHTML() + (rec1 ?')
rep('(rec1 ? "" : sug) + queue + `<div class="fgpad"></div>`; }', '(rec1 ? "" : sug) + queue + fgWorkHTML() + `<div class="fgpad"></div>`; }')
rep('${rtPickHTML(sel)}', '${rtPickHTML(sel)}${fgItemWork(sel)}')
JS = r'''
/* ---------- v1143 the forge, part two: Essence, Refine, Attune, Catalysts, Mastery, the Codex ---------- */
const FG_CAT = { q: ["Quality", 30, "comes out at 100% or better"], tr: ["Trait", 60, "1 in 4 chance of a trait"], pr: ["Prism", 150, "Mythic and rarer: 1 in 10 chance of Prismatic"] };
const FG_RANK = ["", "Apprentice", "Apprentice", "Apprentice", "Journeyman", "Journeyman", "Journeyman", "Master", "Master", "Master", "Grandmaster"];
const fgEss = () => Math.max(0, Math.floor(+(S && S.fgE) || 0));
const fgEssOf = it => Math.round((it.t * it.t + 2) * lootQ(it) + (it.an || it.ax || it.pr ? 10 : 0));
const fgRefCost = q => Math.max(3, Math.round(3 * Math.pow(1.28, q - 90)));
const fgMxRank = set => Math.min(10, Math.floor(Math.sqrt(((S.fgMx || {})[set] || 0) / 100)));
function fgCodexNote(it) { if (!it || !it.set || !FS_SLOT[it.s]) return; const C = S.codex || (S.codex = {}), P = C[it.set] || (C[it.set] = {}); if ((P[it.s] || 0) < it.t) { P[it.s] = it.t; fgCodexBonus.k = null; } }
function fgCodexDone(set) { const P = (S.codex || {})[set] || {}; return FS_SLOTS.every(([s]) => (P[s] || 0) >= 4); }
function fgCodexBonus() { if (fgCodexBonus.k === (S && S.codex ? JSON.stringify(S.codex).length : 0)) return fgCodexBonus.v; const o = {};
  try { for (const set in (S.codex || {})) if (FS_SETS[set] && fgCodexDone(set)) { const b = (FS_SETS[set][1][0] || [])[1] || {}; for (const k in b) o[k] = (o[k] || 0) + .5; } } catch (e) {}
  fgCodexBonus.k = S && S.codex ? JSON.stringify(S.codex).length : 0; fgCodexBonus.v = o; return o; }
{ const t0 = fsTotals; fsTotals = function (f, eq) { const r = t0.apply(this, arguments); try { if (!S || (f && f !== fsOf())) return r; const o = fgCodexBonus(); let ch = 0; for (const k in o) { r.raw[k] = (r.raw[k] || 0) + o[k]; ch = 1; } if (ch) for (const k in FS_CAP) r.cap[k] = Math.min(FS_CAP[k], +(r.raw[k] || 0).toFixed(2)); } catch (e) {} return r; }; }
/* finished pieces: catalysts, mastery, the Codex */
{ const t0 = fsTick; fsTick = function () { if (!S || !S.fs || fgSrv()) return t0.apply(this, arguments); const f = fsOf(), cats = {}; for (const j of f.q) if (j.cat) cats[j.id] = j.cat; const before = new Set(f.inv.map(x => x.id)); const r = t0.apply(this, arguments);
    try { for (const it of f.inv.filter(x => !before.has(x.id) && x.job)) { const c = cats[it.job] || {}; if (it.q == null) fsQRoll(it);
        if (c.q) it.q = Math.max(lootQn(it), 100); if (c.tr && !it.ax && Math.random() < .25) { const K = Object.keys(LOOT_AX); it.ax = K[Math.floor(Math.random() * K.length)]; } if (c.pr && it.t >= 6 && !it.pr && Math.random() < .1) it.pr = 1;
        const rk = fgMxRank(it.set); if (rk >= 2) it.q = Math.min(110, lootQn(it) + Math.floor(rk / 2));
        const M = S.fgMx || (S.fgMx = {}), r0 = fgMxRank(it.set); M[it.set] = (M[it.set] || 0) + it.t * it.t * 10; const r1 = fgMxRank(it.set); if (r1 > r0) setTimeout(() => { try { toast(`Forge Mastery: ${FS_SETS[it.set][0]} rank ${r1}${FG_RANK[r1] !== FG_RANK[r0] ? ` · ${FG_RANK[r1]}` : ""}.`, "win"); } catch (e) {} }, 2500);
        fgCodexNote(it); dirty(); } } catch (e) {} return r; }; }
setInterval(() => { try { if (S && S.fs && !fgSrv()) { const f = fsOf(); let V = []; try { V = xcVault().items || []; } catch (e) {} for (const it of f.inv.concat(V)) fgCodexNote(it); } } catch (e) {} }, 5000);
function fgCatHTML() { if (fgSrv() || !S || !fsDockL()) return ""; const C = S.fgCat || {}, e = fgEss();
  return `<div class="fgcat"><span class="fgcath">✦ Catalysts <small>${fmt(e)} Essence</small></span><div>${Object.entries(FG_CAT).map(([k, [n, c, d]]) => `<button class="${C[k] ? "on" : ""}" data-act="fgCatT" data-k="${k}" ${!C[k] && e < c ? "disabled" : ""} title="${esc(d)}"><b>${n}</b><small>${c} ✦</small></button>`).join("")}</div>${Object.keys(C).some(k => C[k]) ? `<small class="fgcatn">Added to your next forge: ${Object.keys(C).filter(k => C[k]).map(k => `${FG_CAT[k][0]} (${FG_CAT[k][2]})`).join(", ")}.</small>` : `<small class="fgcatn">Optional extras for your next forge. Get Essence by dismantling pieces you don't need.</small>`}</div>`; }
function fgWorkHTML() { if (fgSrv() || !S || !fsDockL()) return ""; const M = S.fgMx || {}, top = Object.keys(FS_SETS).filter(k => M[k]).sort((a, b) => M[b] - M[a]).slice(0, 4), cx = sheet && sheet.fgCx;
  const mast = top.length ? top.map(k => { const r = fgMxRank(k), xp = M[k] || 0, lo = r * r * 100, hi = (r + 1) * (r + 1) * 100; return `<div class="fgmx"><i class="fsseti fsset-${k}"></i><div><b>${esc(FS_SETS[k][0])} · ${r ? `${FG_RANK[r]} (rank ${r})` : "Novice"}</b><i class="fghb"><b style="width:${r >= 10 ? 100 : Math.round((xp - lo) / (hi - lo) * 100)}%"></b></i><small>${r >= 10 ? "Grandmaster" : `${Math.floor(r / 2) ? `Pieces come out +${Math.floor(r / 2)} finer · ` : ""}next rank at ${fmt(hi)} mastery`}</small></div></div>`; }).join("") : `<p class="note">Forge a piece to start your mastery in its set.</p>`;
  const sets = Object.keys(FS_SETS).filter(k => !SBG[k]), done = sets.filter(fgCodexDone).length;
  const codex = cx ? `<div class="fgcx">${sets.map(k => { const P = (S.codex || {})[k] || {}, d = fgCodexDone(k), b = (FS_SETS[k][1][0] || [])[1] || {}; return `<div class="fgcxp${d ? " done" : ""}"><div class="fgcxh"><i class="fsseti fsset-${k}"></i><b>${esc(FS_SETS[k][0])}</b>${d ? `<em>Complete · ${Object.keys(b).map(s => `${FS_STAT[s]} +0.5%`).join(", ")}</em>` : `<small>${FS_SLOTS.filter(([s]) => (P[s] || 0) >= 4).length}/8 at Epic+</small>`}</div><div class="fgcxs">${FS_SLOTS.map(([s, n]) => `<span class="${(P[s] || 0) >= 4 ? "ok" : P[s] ? "part" : ""}" style="--c:${P[s] ? FS_TIER[P[s]][1] : "#3a4656"}" title="${esc(n)}"><i class="fsimg s-${s}"></i></span>`).join("")}</div></div>`; }).join("")}</div>` : "";
  return `<h2 class="sec">Forge Mastery</h2>${mast}<h2 class="sec">Set Codex · ${done} complete</h2><p class="note">Every set has a page with a place for each slot, filled by the best piece of that set you have held. All eight at Epic or better completes the page: a permanent bonus.</p><button class="btn ghost wide" data-act="fgCxT">${cx ? "Hide the Codex" : "Open the Codex"}</button>${codex}`; }
function fgItemWork(it) { try { if (fgSrv() || !it || !S) return ""; const q = lootQn(it), e = fgEss(), c = q < 110 ? fgRefCost(q) : 0, A = LOOT_AX[it.ax];
    return `<div class="fgiw"><div class="fgiwh"><b>✦ Workshop</b><small>${fmt(e)} Essence</small></div><div class="fgiwb"><button class="btn ghost sm" data-act="fgRefine" data-id="${it.id}" ${q >= 110 || e < c ? "disabled" : ""}>${q >= 110 ? "Quality at its peak (110%)" : `Refine to ${q + 1}% · ${c} ✦`}</button><button class="btn ghost sm" data-act="fgAttune" data-id="${it.id}" ${e < 80 ? "disabled" : ""}>${A ? `Re-attune (now ${esc(A[0])})` : "Attune a trait"} · 80 ✦</button></div><small class="note">Dismantling this piece would give ${fgEssOf(it)} ✦.</small></div>`; } catch (e) { return ""; } }
setTimeout(() => { try {
  const d0 = ACT.fsDis; ACT.fsDis = function (d) { const f = fsOf(), it = f.inv.find(x => x.id === d.id), armed = sheet && sheet.disc === d.id; const r = d0.apply(this, arguments); try { if (it && armed && !fsOf().inv.includes(it) && !fgSrv()) { const g = fgEssOf(it); S.fgE = fgEss() + g; dirty(); setTimeout(() => toast(`+${g} ✦ Forge Essence`, "win"), 400); } } catch (e) {} return r; };
  const c0 = ACT.fsCraft; ACT.fsCraft = function () { const f = fsOf(), n0 = f.q.length; const r = c0.apply(this, arguments); try { const C = S.fgCat || {}, ks = Object.keys(C).filter(k => C[k]); if (f.q.length > n0 && ks.length && !fgSrv()) { const cost = ks.reduce((a, k) => a + FG_CAT[k][1], 0); if (fgEss() >= cost) { S.fgE = fgEss() - cost; const j = f.q[f.q.length - 1]; j.cat = Object.fromEntries(ks.map(k => [k, 1])); S.fgCat = {}; dirty(); renderSheet(); } } } catch (e) {} return r; };
  Object.assign(ACT, {
    fgCatT: d => { const C = S.fgCat || (S.fgCat = {}); C[d.k] = C[d.k] ? 0 : 1; const cost = Object.keys(C).filter(k => C[k]).reduce((a, k) => a + FG_CAT[k][1], 0); if (cost > fgEss()) { C[d.k] = 0; toast("Not enough Essence for that.", "warn"); } dirty(); renderSheet(); },
    fgCxT: () => { sheet.fgCx = !sheet.fgCx; renderSheet(); },
    fgRefine: d => { const it = fsOf().inv.find(x => x.id === d.id); if (!it || fgSrv()) return; const q = lootQn(it); if (q >= 110) return; const c = fgRefCost(q); if (fgEss() < c) return toast("Not enough Essence.", "warn"); S.fgE = fgEss() - c; it.q = q + 1; fsBump(); dirty(); try { fgSnd("fg_hammer"); } catch (e) {} toast(`Refined to ${q + 1}%.`, "win"); renderSheet(); },
    fgAttune: d => { const it = fsOf().inv.find(x => x.id === d.id); if (!it || fgSrv()) return; if (fgEss() < 80) return toast("Not enough Essence.", "warn"); S.fgE = fgEss() - 80; const K = Object.keys(LOOT_AX).filter(k => k !== it.ax); it.ax = K[Math.floor(Math.random() * K.length)]; fsBump(); dirty(); try { fgSnd("fg_reveal"); } catch (e) {} toast(`Attuned: ${LOOT_AX[it.ax][1]} ${LOOT_AX[it.ax][0]}. ${LOOT_AX[it.ax][3]}.`, "win"); renderSheet(); } });
} catch (e) {} }, 90);
document.head.insertAdjacentHTML("beforeend", `<style>
.fgcat{flex-shrink:0;margin:0 0 8px;padding:10px 12px;border-radius:12px;background:rgba(150,110,255,.06);border:1px solid rgba(170,130,255,.25)}.fgcath{display:flex;justify-content:space-between;font:700 12.5px system-ui;color:#c8b0ff}.fgcath small{color:#e8dcff;font-weight:600}
.fgcat>div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0 6px}.fgcat button{display:flex;flex-direction:column;align-items:center;gap:1px;padding:8px 4px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:inherit;font:inherit}
.fgcat button b{font-size:13px}.fgcat button small{opacity:.7;font-size:11px}.fgcat button.on{border-color:#b48cff;background:rgba(180,140,255,.18);box-shadow:0 0 12px rgba(180,140,255,.3)}.fgcat button:disabled{opacity:.4}.fgcatn{display:block;opacity:.75;font-size:11.5px;line-height:1.35}
.fgmx{flex-shrink:0;display:flex;gap:10px;align-items:center;margin:6px 0}.fgmx>i{flex:0 0 34px;height:34px}.fgmx>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.fgmx b{font-size:13px}.fgmx small{opacity:.7;font-size:11.5px}
.fgcx{display:flex;flex-direction:column;gap:8px;margin-top:8px}.fgcxp{padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03)}.fgcxp.done{border-color:rgba(255,211,106,.55);box-shadow:0 0 14px rgba(255,211,106,.15)}
.fgcxh{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.fgcxh>i{width:26px;height:26px}.fgcxh b{font-size:13.5px}.fgcxh small{opacity:.7}.fgcxh em{font-style:normal;font-size:11.5px;color:#ffd36a}
.fgcxs{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin-top:8px}.fgcxs span{aspect-ratio:1;border-radius:8px;border:1px solid color-mix(in srgb,var(--c) 70%,transparent);background:rgba(0,0,0,.25);display:flex;opacity:.35}.fgcxs span.part{opacity:.7}.fgcxs span.ok{opacity:1;box-shadow:inset 0 0 10px color-mix(in srgb,var(--c) 30%,transparent)}.fgcxs .fsimg{width:100%;height:100%}
.fgiw{margin-top:10px;padding:10px;border-radius:12px;border:1px solid rgba(170,130,255,.28);background:rgba(150,110,255,.05)}.fgiwh{display:flex;justify-content:space-between;align-items:center}.fgiwh b{color:#c8b0ff}.fgiwh small{opacity:.8}.fgiwb{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1143 ok")
