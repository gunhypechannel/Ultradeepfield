"""v1125 THE ARMORY REFORGED (owner: "all of this is way too confusing and boring ... simplify it and make it more elegant and
addictive", approved with "build it all, continue"). The Flagship page reads at a glance:
* The flagship in the middle with its eight gear sockets around it (four each side), each a glowing ring in the piece's rarity colour
  with the piece, its Power number and its slot; an empty socket is a dim ring with a +. Tap a socket to change that piece.
* One number: ARMORY POWER (every equipped piece's stats and every active set bonus, as one figure), with the three biggest bonuses in
  plain words under it.
* Sets as three lights each: Glow (2 pieces), Aura (4), and the set's signature move at the full set, lit as you wear more, with one
  plain line: what the set gives now and what the next piece adds. Only sets you own appear; tap a set to preview its look.
* The full stat tables and the look previews are still there, folded under "Every bonus in detail" and "Looks and previews".
GAME_V 1125."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1125;", s); assert k == 1

rep('body = `<div class="fshero${(sheet.lkPrev', 'body = `<div class="armg">${armSockets(f, 0)}<div class="fshero${(sheet.lkPrev')
rep('<span class="fsglow"></span></div>\n      <div class="fsxp">', '<span class="fsglow"></span></div>${armSockets(f, 1)}</div>${armPowerHTML(f)}\n      <div class="fsxp">')
rep('<div class="fsslots">${FS_SLOTS.map(([s, n, ic]) => { const it = f.inv.find(x => x.id === f.eq[s]);', '<div class="fsslots" style="display:none">${FS_SLOTS.map(([s, n, ic]) => { const it = f.inv.find(x => x.id === f.eq[s]);')
rep('<h2 class="sec">Combined bonuses</h2>', '${armSetsHTML(f)}<details class="armdet"><summary>Every bonus in detail</summary><h2 class="sec">Combined bonuses</h2>')
rep('\n      ${fsLookHTML(f)}\n      <h2 class="sec">Loadouts</h2>', '</details><details class="armdet"><summary>Looks and previews</summary>${fsLookHTML(f)}</details>\n      <h2 class="sec">Loadouts</h2>')

JS = r'''
/* ---------- v1125 the Armory Reforged ---------- */
const armPow = it => { if (!it) return 0; let v = 0; const st = fsItemStats(it); for (const k in st) v += Math.abs(st[k]); return Math.round(v * 100 * (it.q ? it.q / 100 : 1)); };
function armSetPow(items) { let v = 0; const sc = fsSetCounts(items); for (const s in sc) { if (!FS_SETS[s]) continue; for (const [n, o] of FS_SETS[s][1]) if (sc[s] >= n) for (const k in o) v += Math.abs(o[k]) * 100; } return Math.round(v); }
function armSockets(f, side) { const L = FS_SLOTS.slice(side ? 4 : 0, side ? 8 : 4);
  return `<div class="arms ${side ? "r" : "l"}">${L.map(([s, n]) => { const it = f.inv.find(x => x.id === f.eq[s]); if (!it) return `<button class="armk off" data-act="fsSlot" data-s="${s}" aria-label="${n}: empty"><span class="armr"><b>+</b></span><small>${esc(n.split(" ")[0])}</small></button>`;
    const T = FS_TIER[it.t] || FS_TIER[1]; return `<button class="armk t${it.t}" style="--tc:${T[1]}" data-act="fsSlot" data-s="${s}" aria-label="${n}: ${esc(fsItemName(it))}"><span class="armr"><span class="fsimg ${fsGearCls(it)}"></span>${it.lv ? `<em>+${it.lv}</em>` : ""}</span><b>${fmt(armPow(it))}</b><small>${esc(n.split(" ")[0])}</small></button>`; }).join("")}</div>`; }
function armPowerHTML(f) { const eq = fsEquipped(f), P = eq.reduce((a, it) => a + armPow(it), 0) + armSetPow(eq), tot = fsTotals(f).cap, top = Object.entries(tot).filter(([k, v]) => v && FS_STAT[k]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 3), best = Math.max(1, ...eq.map(x => x.t));
  return `<div class="armp" style="--tc:${FS_TIER[best][1]}"><small>Armory power</small><b>${fmt(P)}</b><span>${top.map(([k, v]) => `${esc(FS_STAT[k])} ${fsPct(k, v)}`).join(" · ") || "Equip gear to power up your fleet"}</span></div>`; }
function armSetsHTML(f) { const eq = fsEquipped(f), c = fsSetCounts(eq), own = new Set(f.inv.concat(xcVault().items || []).map(x => x.set).filter(k => k && FS_SETS[k]));
  const L = [...own].sort((a, b) => (c[b] || 0) - (c[a] || 0)); if (!L.length) return "";
  const line = o => Object.entries(o).map(([a, v]) => `${FS_STAT[a]} ${fsPct(a, v)}`).join(", ");
  return `<h2 class="sec">Sets</h2><div class="armsets">${L.map(k => { const n = c[k] || 0, mx = fsSetMax(k), tiers = FS_SETS[k][1], LK = FS_LOOK[k], col = LK ? LK[0] : (BSET[k] && BSET[k].col) || "#7fd8ff", now0 = tiers.filter(([j]) => n >= j), nx = tiers.find(([j]) => n < j);
    const lights = [[2, "Glow"], mx > 4 ? [4, "Aura"] : null, [mx, LK ? LK[2] : "Full set"]].filter(Boolean);
    return `<button class="armset" style="--sc:${col}" data-act="fsLkPrev" data-k="${k}3" aria-label="Preview the ${esc(FS_SETS[k][0])} look"><span class="armsn"><i class="fsseti fsset-${k}"></i><b>${esc(FS_SETS[k][0])}</b><small>${n}/${mx} worn</small></span>
      <span class="armlt">${lights.map(([j, nm]) => `<span class="${n >= j ? "on" : ""}"><i></i>${esc(nm)}</span>`).join("")}</span>
      <span class="armln">${now0.length ? `<b>Now:</b> ${esc(line(Object.assign({}, ...now0.map(x => x[1]))))}` : "Wear 2 pieces to start this set"}${nx ? ` · <em>Next at ${nx[0]}: ${esc(line(nx[1]))}</em>` : " · <em>Complete</em>"}</span></button>`; }).join("")}</div>`; }
document.head.insertAdjacentHTML("beforeend", `<style>
.armg{position:relative;flex-shrink:0}.armg .fshero{min-height:372px!important;height:372px!important;aspect-ratio:auto!important}.armg .fshero img{top:16%!important;height:66%!important;left:13%!important;width:74%!important}
.arms{position:absolute;top:10px;bottom:10px;z-index:3;display:flex;flex-direction:column;justify-content:space-between}.arms.l{left:2px}.arms.r{right:2px}
.armk{display:flex;flex-direction:column;align-items:center;gap:1px;background:none;border:0;padding:0;color:#dfe9f2;cursor:pointer}
.armk .armr{position:relative;width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--tc,#2f9fd6) 26%,#0a1220),#060a14 72%);border:2px solid color-mix(in srgb,var(--tc,#2f9fd6) 75%,transparent);box-shadow:0 0 12px color-mix(in srgb,var(--tc,#2f9fd6) 35%,transparent),inset 0 0 10px color-mix(in srgb,var(--tc,#2f9fd6) 25%,transparent)}
.armk .armr .fsimg{width:84%;height:auto;aspect-ratio:184/118;flex:none;filter:drop-shadow(0 0 4px color-mix(in srgb,var(--tc) 60%,transparent))}
.armk .armr em{position:absolute;right:-4px;bottom:-2px;font:700 10px system-ui;font-style:normal;color:#fff;background:#0b1626;border:1px solid var(--tc);border-radius:999px;padding:0 4px}
.armk>b{font:700 12px var(--f-display,system-ui);color:var(--tc);text-shadow:0 0 6px color-mix(in srgb,var(--tc) 45%,transparent)}.armk>small{font-size:9.5px;color:#8fa0b0;letter-spacing:.04em;text-transform:uppercase}
.armk.t5 .armr,.armk.t6 .armr{animation:armpl 5s ease-in-out infinite}.armk.t7 .armr,.armk.t8 .armr{animation:armpl 4s ease-in-out infinite}
.armk.t7 .armr::after,.armk.t8 .armr::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:1px solid transparent;border-top-color:var(--tc);border-right-color:color-mix(in srgb,var(--tc) 40%,transparent);animation:armsp 9s linear infinite}
@keyframes armpl{0%,100%{box-shadow:0 0 10px color-mix(in srgb,var(--tc) 30%,transparent),inset 0 0 8px color-mix(in srgb,var(--tc) 20%,transparent)}50%{box-shadow:0 0 20px color-mix(in srgb,var(--tc) 55%,transparent),inset 0 0 14px color-mix(in srgb,var(--tc) 35%,transparent)}}
@keyframes armsp{to{transform:rotate(360deg)}}
.armk.off .armr{border-style:dashed;border-color:rgba(120,170,210,.35);box-shadow:none;background:rgba(6,12,22,.6)}.armk.off .armr b{font-size:22px;color:rgba(140,190,230,.55)}
.armp{flex-shrink:0;display:flex;flex-direction:column;align-items:center;gap:2px;margin:8px 0 4px;text-align:center}
.armp small{font:700 10.5px system-ui;letter-spacing:.22em;text-transform:uppercase;color:#8fa0b0}.armp b{font:700 clamp(30px,8vw,44px)/1 var(--f-display,system-ui);color:#f3f7fb;text-shadow:0 0 18px color-mix(in srgb,var(--tc) 55%,transparent)}.armp span{font-size:12.5px;color:#b9c7d4}
.armsets{display:flex;flex-direction:column;gap:8px;flex-shrink:0}
.armset{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 10px;align-items:center;text-align:left;padding:10px 12px;border-radius:14px;background:linear-gradient(100deg,color-mix(in srgb,var(--sc) 12%,transparent),rgba(8,12,22,.85));border:1px solid color-mix(in srgb,var(--sc) 40%,transparent);color:#dfe9f2;cursor:pointer}
.armsn{display:flex;align-items:center;gap:8px;min-width:0}.armsn b{font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.armsn small{color:#8fa0b0;white-space:nowrap}
.armlt{display:flex;gap:10px}.armlt span{display:flex;align-items:center;gap:4px;font-size:11px;color:#6d7c8a;white-space:nowrap}.armlt i{width:9px;height:9px;border-radius:50%;border:1px solid color-mix(in srgb,var(--sc) 50%,transparent)}
.armlt span.on{color:#e8f2fa}.armlt span.on i{background:var(--sc);box-shadow:0 0 8px var(--sc),0 0 2px #fff}
.armln{grid-column:1/-1;font-size:12px;color:#aebccb}.armln b{color:#e8f2fa}.armln em{font-style:normal;color:#8fa0b0}
@media (max-width:520px){.armset{grid-template-columns:minmax(0,1fr)}.armlt{flex-wrap:wrap}}
.armdet{flex-shrink:0;margin-top:10px;border:1px solid rgba(95,180,240,.2);border-radius:12px;padding:6px 10px;background:rgba(6,12,22,.5)}.armdet>summary{cursor:pointer;font:600 13px var(--f-display,system-ui);color:#9fc6e4;padding:4px 0;letter-spacing:.04em}
@media (min-width:700px){.armg .fshero{min-height:440px!important;height:440px!important}.armk .armr{width:72px;height:72px}.arms.l{left:14px}.arms.r{right:14px}}
@media (prefers-reduced-motion:reduce){.armk .armr,.armk .armr::after{animation:none!important}}
</style>`);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1125")
