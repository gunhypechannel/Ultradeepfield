"""v1128 LORE LOOT (the approved Armory plan's last part; owner: "build it all, continue"):
* Star-marked gear: a piece found or forged during the week a great star wakes carries that star's mark ("✧ Marked by Aurelis") in the
  star's colour. Each star wakes once, so its mark can only be had that week.
* Boss-bound relics: a boss-set piece you wear remembers its boss. Every time you bring that boss down while wearing it, its kill count
  climbs; at 25 kills the relic Awakens (+5% to its stats, a gold "Awakened" badge, its socket burns brighter).
* The Rift Vault: once a week (from Monday, server time) three sealed capsules wait on the Flagship page. Pick one: it opens to
  materials, Echoes for your most-worn boss set, or a boss-set piece; the other two then show what they held.
* The Prism: choose which of your sets your flagship shows in battle (any set you own at least two pieces of, at the tier those pieces
  would give if worn), or leave it on Automatic. It changes the glow, aura and signature move only, never the hull's colours.
GAME_V 1128."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1128;", s); assert k == 1

rep('* lootQ(it) * (it.an ? 1.1 : 1), o = {};', '* lootQ(it) * (it.an ? 1.1 : 1) * (it.aw ? 1.05 : 1), o = {}; /* v1128 Awakened relics */')
rep('${armSetsHTML(f)}<details class="armdet"><summary>Every bonus in detail</summary>', '${armSetsHTML(f)}${rvCardHTML()}${prismHTML(f)}<details class="armdet"><summary>Every bonus in detail</summary>')

JS = r'''
/* ---------- v1128 lore loot ---------- */
function lsStar() { try { const w = omenWk(now()); return w >= 0 && w < GS_DEF.length && w < 12 ? w : -1; } catch (e) { return -1; } }
/* the mark and the relic count go on with the roll */
{ const r0 = fsQRoll; fsQRoll = function (it) { const fresh = it && it.q == null; const r = r0.apply(this, arguments); try { if (fresh) { const w = lsStar(); if (w >= 0) it.sm = w; } } catch (e) {} return r; }; }
{ const b0 = lootBadge; lootBadge = function (it) { let h = b0(it); try { const add = []; if (it && it.sm != null && GS_DEF[it.sm]) add.push(`<i class="lb-sm" style="--ac:${GS_DEF[it.sm].c[1]}">✧ Marked by ${esc(GS_DEF[it.sm].n)}</i>`);
      if (it && BSET[it.set]) { if (it.aw) add.push(`<i class="lb-aw">✦ Awakened</i>`); else if (it.kc) add.push(`<i class="lb-kc">${it.kc}/25 kills</i>`); }
      if (add.length) h = h ? h.replace(/<\/span>$/, add.join("") + "</span>") : `<span class="lootb">${add.join("")}</span>`; } catch (e) {} return h; }; }
{ const k0 = lootKeep; lootKeep = function (dst, src) { const r = k0(dst, src); try { if (src && src.sm != null && GS_DEF[+src.sm]) dst.sm = +src.sm; if (src && src.kc) dst.kc = clamp(src.kc | 0, 0, 25); if (src && src.aw) dst.aw = 1; } catch (e) {} return r; }; }
/* boss-bound: a win against the boss counts on the set's worn pieces */
{ const d0 = bsDrop; bsDrop = function (rep) { try { if (rep && !rep.test && S && fsBuilt()) { let key = null, kill = false; if (rep.wb && rep.wbSeg) { key = rep.wb; kill = rep.wbSeg[1] === 0 && rep.wbSeg[0] > 0; } else if (rep.omega && rep.omSeg) { key = "omega"; kill = rep.omSeg[1] === 0 && rep.omSeg[0] > 0; }
      const set = key && BSRC[key]; if (set && kill) { let ch = 0; for (const it of fsEquipped(fsOf())) if (it.set === set && !it.aw) { it.kc = (it.kc || 0) + 1; ch = 1; if (it.kc >= 25) { it.aw = 1; it.kc = 25; toast(`${fsItemName(it)} has Awakened. It remembers every ${BSET[set].n} kill: +5% to its stats.`, "win"); } } if (ch) { fsBump(); dirty(); } } } } catch (e) {} return d0.apply(this, arguments); }; }
/* the Rift Vault */
const rvWeek = () => Math.floor((now() - ROT_SEA0) / WEEK);
function rvRoll() { const wk = rvWeek(); if (S.rv && S.rv.w === wk && S.rv.c) return S.rv; const f = fsOf(), cnt = fsSetCounts(fsEquipped(f)), bs = Object.keys(cnt).filter(k => BSET[k]).sort((a, b) => cnt[b] - cnt[a])[0] || Object.keys(BSET)[hash("rv" + wk) % Object.keys(BSET).length];
  const mt = ["alloy", "circuit", "crystal", "void", "cube", "bio"].filter(k => FS_MATS[k]), m = mt[hash("rvm" + wk + G.me) % mt.length], t = 3 + (hash("rvt" + wk + G.me) % 3);
  const C = [{ k: "mat", m: fsMatKey(m, Math.min(6, t + 1)), n: 6 + (hash("rvn" + wk) % 6) }, { k: "echo", set: bs, n: 12 + (hash("rve" + wk) % 10) }, { k: "piece", set: bs, s: FS_SLOTS[hash("rvs" + wk + G.me) % FS_SLOTS.length][0], t }];
  for (let i = C.length - 1; i > 0; i--) { const j = hash("rvsh" + wk + G.me + i) % (i + 1); [C[i], C[j]] = [C[j], C[i]]; } S.rv = { w: wk, c: C, pick: null }; dirty(); return S.rv; }
function rvName(c) { return c.k === "mat" ? xcMatName(c.m, c.n) : c.k === "echo" ? `${c.n} ${BSET[c.set].n} Echoes` : `${FS_TIER[c.t][0]} ${BSET[c.set].n} ${FS_SLOT[c.s][1]}`; }
function rvCardHTML() { if (!S || !fsBuilt()) return ""; const R = rvRoll(), open = R.pick != null, left = WEEK - ((now() - ROT_SEA0) % WEEK);
  return `<div class="rfvcard"><div><small>The Rift Vault</small><b>${open ? `You took: ${esc(rvName(R.c[R.pick]))}` : "Three sealed capsules wait"}</b><span>${open ? `New capsules in ${ftime(left)}` : "Pick one. The other two will show what they held."}</span></div>
    <div class="rfvcaps">${R.c.map((c, i) => `<button class="rfvcap${open ? (i === R.pick ? " won" : " miss") : ""}" ${open ? "disabled" : `data-act="rvPick" data-i="${i}"`} aria-label="${open ? esc(rvName(c)) : "Sealed capsule " + (i + 1)}"><i></i>${open ? `<small>${esc(rvName(c))}</small>` : ""}</button>`).join("")}</div></div>`; }
/* the Prism */
function prismOpts(f) { const own = {}; for (const it of f.inv.concat((() => { try { return xcVault().items || []; } catch (e) { return []; } })())) if (it.set && FS_LOOK[it.set]) own[it.set] = (own[it.set] || 0) + 1; return Object.keys(own).filter(k => own[k] >= 2).map(k => [k, own[k]]); }
function prismHTML(f) { const O = prismOpts(f); if (!O.length) return ""; const cur = S.prism || "";
  return `<div class="prism"><small>The Prism · your flagship's look in battle</small><div><button class="${!cur ? "on" : ""}" data-act="prismSet" data-k="">Automatic</button>${O.map(([k]) => `<button class="${cur === k ? "on" : ""}" style="--c:${FS_LOOK[k][0]}" data-act="prismSet" data-k="${k}"><i></i>${esc(FS_SETS[k][0])}</button>`).join("")}</div></div>`; }
{ const l0 = fsLookOf; fsLookOf = function (f) { const r = l0.apply(this, arguments); try { if (f && f.inv && S && S.prism && FS_LOOK[S.prism] && FS_SETS[S.prism]) { const o = prismOpts(f).find(x => x[0] === S.prism); if (o) { const n = Math.min(o[1], fsSetMax(S.prism)), t = n >= fsSetMax(S.prism) ? 3 : n >= 4 ? 2 : n >= 2 ? 1 : 0; if (t) { const p = { s: S.prism, n, t }; if (BSET[p.s]) try { p.fl = bsLookFl(f, p); } catch (e) {} return p; } } } } catch (e) {} return r; }; }
setTimeout(() => Object.assign(ACT, {
  rvPick: d => { const R = rvRoll(), i = +d.i; if (R.pick != null || !R.c[i]) return; const c = R.c[i], f = fsOf(); R.pick = i;
    if (c.k === "mat") { f.mats[c.m] = (f.mats[c.m] || 0) + c.n; fsBump(); }
    else if (c.k === "echo") { S.bse = S.bse || {}; S.bse[c.set] = (S.bse[c.set] || 0) + c.n; }
    else { const it = { id: "fq" + (f.seq++), s: c.s, t: c.t, set: c.set, f: FS_FAC[S.faction] ? S.faction : "terran", lv: 0, pv: [{ k: "find", at: now(), by: G.myName || S.cname || "A commander", src: "the Rift Vault" }] }; f.inv.push(it); fsBump(); (G.bsq = G.bsq || []).push({ it, src: "the Rift Vault" }); setTimeout(bsNext, 500); }
    try { if (invOn() && INV.ready) { if (c.k === "mat") invGain({ [c.m]: c.n }, "reward"); } } catch (e) {}
    dirty(); toast(`The Rift Vault opens: ${rvName(c)}.`, "win"); renderSheet(); },
  prismSet: d => { S.prism = d.k || null; dirty(); try { fsBump(); } catch (e) {} renderSheet(); toast(d.k ? `Your flagship now shows the ${FS_SETS[d.k][0]} look in battle.` : "The Prism is on Automatic: the set you wear most.", "info"); }
}), 60);
document.head.insertAdjacentHTML("beforeend", `<style>
.lootb .lb-sm{color:var(--ac);border-color:color-mix(in srgb,var(--ac) 55%,transparent);text-shadow:0 0 6px color-mix(in srgb,var(--ac) 60%,transparent)}
.lootb .lb-aw{color:#1a1204;background:linear-gradient(100deg,#ffe08a,#fff);border-color:#ffe08a}.lootb .lb-kc{color:#ffd36a;border-color:rgba(255,211,106,.4)}
.rfvcard{flex-shrink:0;display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:12px 0 4px;padding:12px 14px;border-radius:16px;background:radial-gradient(120% 140% at 100% 0%,rgba(180,92,255,.18),transparent 60%),linear-gradient(110deg,rgba(10,14,28,.95),rgba(22,10,38,.95));border:1px solid rgba(180,120,255,.4)}
.rfvcard>div:first-child{flex:1;min-width:180px;display:flex;flex-direction:column;gap:2px}.rfvcard small{font:700 10px system-ui;letter-spacing:.2em;text-transform:uppercase;color:#c9a6ff}.rfvcard b{font-size:15px;color:#f0eaff}.rfvcard span{font-size:12px;color:#a99cc4}
.rfvcaps{display:flex;gap:10px}.rfvcap{position:relative;width:62px;height:84px;border-radius:14px;border:1.5px solid rgba(190,150,255,.6);background:linear-gradient(160deg,#1c1638,#0b0a1a);box-shadow:0 0 14px rgba(180,120,255,.3);cursor:pointer;display:flex;align-items:flex-end;justify-content:center;padding:4px;color:#e8e0ff;animation:rfvb 5s ease-in-out infinite}
.rfvcap:nth-child(2){animation-delay:-1.6s}.rfvcap:nth-child(3){animation-delay:-3.2s}@keyframes rfvb{0%,100%{box-shadow:0 0 10px rgba(180,120,255,.25)}50%{box-shadow:0 0 22px rgba(180,120,255,.55)}}
.rfvcap i{position:absolute;left:50%;top:22%;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:radial-gradient(#fff,#b88cff 45%,transparent 70%);opacity:.85}
.rfvcap small{position:relative;font-size:9px;line-height:1.15;text-align:center;letter-spacing:0;text-transform:none;color:#e8e0ff}
.rfvcap.won{border-color:#ffd36a;box-shadow:0 0 18px rgba(255,211,106,.5);animation:none}.rfvcap.won i{background:radial-gradient(#fff,#ffd36a 45%,transparent 70%)}.rfvcap.miss{opacity:.55;animation:none;cursor:default}
.prism{flex-shrink:0;margin:10px 0 4px}.prism small{display:block;font:700 10px system-ui;letter-spacing:.2em;text-transform:uppercase;color:#8fa0b0;margin-bottom:6px}
.prism>div{display:flex;flex-wrap:wrap;gap:6px}.prism button{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid rgba(140,180,220,.3);background:rgba(8,14,26,.8);color:#dfe9f2;font-size:12.5px;cursor:pointer}.prism button i{width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 6px var(--c)}.prism button.on{border-color:#7fe0ff;box-shadow:0 0 10px rgba(127,224,255,.35)}
@media (prefers-reduced-motion:reduce){.rfvcap{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1128")
