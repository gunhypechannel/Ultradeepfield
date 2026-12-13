"""v1146 SETS, REMASTERED (owner, on the Paths / Set Planner / Sets screen: "i still would not call this simple elegant nor visually
entertaining ... remaster this to be amazing", then "build it all").
* Paths are four energy cores under your flagship (Assault red, Bulwark blue, Hunter violet, Industry green): a ring of light fills as
  you wear pieces of that Path, the core glows once a bonus is on, and one line says what is active or what the next piece unlocks.
* Sets are emblems, each in a ring of pips that light as you collect (six, or eight for boss sets). Tap one to open it: what it gives,
  each bonus lit as it turns on, and two buttons, "Show me on my flagship" and "Preview the look".
* "Show me on my flagship" replaces the Set Planner: the slots that set still needs pulse softly on the ship itself, in the set's
  colour, with one line naming them and a button for each (Equip if it's in your hold, Forge if it can be forged).
Motion is a slow glow only: nothing grows or shrinks.
GAME_V 1146."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1146;", s); assert k == 1
rep('${armSockets(f, 1)}</div>${armPowerHTML(f)}', '${armSockets(f, 1)}</div>${stShowBar(f)}${armPowerHTML(f)}')
JS = r'''
/* ---------- v1146 Sets, remastered: Path cores, set emblems, Show me on the ship ---------- */
const stCol = k => (FS_LOOK[k] && FS_LOOK[k][0]) || (BSET[k] && BSET[k].col) || "#7fd8ff";
function stPips(n, mx, col) { let h = ""; for (let i = 0; i < mx; i++) { const a = (i / mx) * 360 - 90; h += `<i class="stpip${i < n ? " on" : ""}" style="--a:${a}deg"></i>`; } return h; }
armSetsHTML = function (f) { try { const eq = fsEquipped(f), c = fsSetCounts(eq), pc = fsPathCounts(eq), own = new Set(f.inv.concat(xcVault().items || []).map(x => x.set).filter(k => k && FS_SETS[k]));
  const cores = `<h2 class="sec">Paths</h2><div class="stcores">${Object.entries(FS_PATH).map(([k, P]) => { const n = Math.min(6, pc[k] || 0), on = P[3].filter(([j]) => n >= j), nx = P[3].find(([j]) => n < j);
      return `<div class="stcore${on.length ? " lit" : ""}" style="--pc:${P[2]};--p:${(n / 6).toFixed(3)}"><div class="stcr"><span>${P[1]}</span><b>${n}</b></div><b class="stcn">${esc(P[0])}</b><small>${on.length ? esc(fsLine(Object.assign({}, ...on.map(x => x[1])))) : nx ? `${nx[0]} pieces: ${esc(fsLine(nx[1]))}` : ""}</small>${nx && on.length ? `<em>Next at ${nx[0]}: ${esc(fsLine(nx[1]))}</em>` : ""}</div>`; }).join("")}</div>`;
  const L = [...new Set([...own, ...Object.keys(c).filter(k => FS_SETS[k])])].sort((a, b) => (c[b] || 0) - (c[a] || 0)); if (!L.length) return cores;
  const sel = sheet.stSel && FS_SETS[sheet.stSel] ? sheet.stSel : null;
  const emb = `<h2 class="sec">Sets</h2><div class="stembs">${L.map(k => { const n = c[k] || 0, mx = fsSetMax(k), col = stCol(k); return `<button class="stemb${sel === k ? " on" : ""}${n >= 2 ? " act" : ""}" style="--sc:${col}" data-act="stSel" data-k="${k}"><span class="string">${stPips(Math.min(n, mx), mx, col)}<i class="fsseti fsset-${k}"></i></span><b>${esc(FS_SETS[k][0])}</b><small>${Math.min(n, mx)}/${mx}</small></button>`; }).join("")}</div>`;
  let det = ""; if (sel) { const k = sel, n = c[k] || 0, mx = fsSetMax(k), col = stCol(k), tiers = FS_SETS[k][1], src = BSET[k] ? (() => { const w = Object.keys(BSRC).find(x => BSRC[x] === k); return w ? `Drops from ${bsSrcName(w)}` : "Boss drop"; })() : SBG[k] ? "Super Boss Forge" : FS_FORGE_SETS.includes(k) ? "Forged in your Flagship's forge" : "";
    det = `<div class="stdet" style="--sc:${col}"><div class="stdh"><i class="fsseti fsset-${k}"></i><div><b>${esc(FS_SETS[k][0])}</b><small>${Math.min(n, mx)} of ${mx} worn${src ? ` · ${esc(src)}` : ""}${FS_PATH_OF[k] ? ` · ${FS_PATH[FS_PATH_OF[k]][1]} ${esc(FS_PATH[FS_PATH_OF[k]][0])} Path` : ""}</small></div></div>
      <div class="stbon">${tiers.map(([j, o]) => `<div class="${n >= j ? "on" : ""}"><span>${n >= j ? "✓" : j}</span><p>${esc(fsLine(o))}</p></div>`).join("")}</div>
      <div class="stdb"><button class="btn ${sheet.stShow === k ? "amber" : "ghost"}" data-act="stShow" data-k="${k}">${sheet.stShow === k ? "Showing on your flagship" : "Show me on my flagship"}</button>${FS_LOOK[k] ? `<button class="btn ghost" data-act="fsLkPrev" data-k="${k}3">Preview the look</button>` : ""}</div></div>`; }
  return cores + emb + det; } catch (e) { return ""; } };
/* the slots a set still needs, on the ship */
{ const a0 = armSockets; armSockets = function (f, side) { let h = a0.apply(this, arguments); try { const k = sheet && sheet.stShow; if (!k || !FS_SETS[k]) return h; const col = stCol(k);
    h = h.replace(/^<div class="arms (l|r)">/, `<div class="arms $1 stsh" style="--nc:${col}">`);
    for (const [sl] of FS_SLOTS) { const it = f.inv.find(x => x.id === f.eq[sl]), has = it && (it.set === k || it.pr); h = h.replace(`data-s="${sl}" aria-label`, `data-s="${sl}" data-st="${has ? "has" : "need"}" aria-label`); } } catch (e) {} return h; }; }
function stShowBar(f) { try { const k = sheet && sheet.stShow; if (!k || !FS_SETS[k]) return ""; const col = stCol(k), need = FS_SLOTS.filter(([sl]) => { const it = f.inv.find(x => x.id === f.eq[sl]); return !(it && (it.set === k || it.pr)); });
    if (!need.length) return `<div class="stbar" style="--sc:${col}"><b>${esc(FS_SETS[k][0])}: every slot is filled</b><button class="btn ghost sm" data-act="stShow" data-k="${k}">Done</button></div>`;
    const dt = Math.max(1, Math.min(6, fsDockTier(fsDockL() || 1)));
    return `<div class="stbar" style="--sc:${col}"><b>${esc(FS_SETS[k][0])} still needs ${need.length}</b><div>${need.map(([sl, nm]) => { const h = f.inv.find(x => x.s === sl && x.set === k && !Object.values(f.eq).includes(x.id)); return h ? `<button class="btn ghost sm" data-act="fsEquip" data-id="${h.id}">Equip ${esc(nm.split(" ")[0])}</button>` : FS_FORGE_SETS.includes(k) ? `<button class="btn ghost sm" data-act="stForge" data-s="${sl}" data-t="${dt}" data-set="${k}">Forge ${esc(nm.split(" ")[0])}</button>` : `<span class="stneed">${esc(nm.split(" ")[0])}</span>`; }).join("")}</div><button class="btn ghost sm stx" data-act="stShow" data-k="${k}">✕</button></div>`; } catch (e) { return ""; } }
setTimeout(() => { try { Object.assign(ACT, {
  stSel: d => { sheet.stSel = sheet.stSel === d.k ? null : d.k; renderSheet(); if (sheet.stSel) setTimeout(() => { const e = document.querySelector(".stdet"); if (e) e.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 60); },
  stShow: d => { sheet.stShow = sheet.stShow === d.k ? null : d.k; renderSheet(); if (sheet.stShow) setTimeout(() => { const e = document.querySelector(".armg"); if (e) e.scrollIntoView({ block: "start", behavior: "smooth" }); }, 60); },
  stForge: d => { sheet.tab = "forge"; sheet.fgAdv = 1; renderSheet(); setTimeout(() => { try { ACT.fgLoad({ s: d.s, t: d.t, set: d.set }); } catch (e) {} }, 60); } }); } catch (e) {} }, 100);
document.head.insertAdjacentHTML("beforeend", `<style>
.stcores{flex-shrink:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:4px 0 6px}
.stcore{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;padding:10px 6px 12px;border-radius:16px;background:radial-gradient(90% 70% at 50% 30%,color-mix(in srgb,var(--pc) 12%,transparent),transparent 70%),rgba(255,255,255,.02);border:1px solid color-mix(in srgb,var(--pc) 25%,transparent);min-width:0}
.stcr{position:relative;width:64px;height:64px;border-radius:50%;background:conic-gradient(var(--pc) calc(var(--p) * 1turn),rgba(255,255,255,.07) 0);display:grid;place-items:center}
.stcr::before{content:"";position:absolute;inset:6px;border-radius:50%;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--pc) 22%,#0b1220),#070b14 70%)}
.stcr>*{position:relative}.stcr span{position:absolute;top:13px;font-size:13px;opacity:.85}.stcr b{margin-top:12px;font:700 20px var(--f-display,system-ui);color:#fff}
.stcore.lit .stcr{box-shadow:0 0 18px color-mix(in srgb,var(--pc) 45%,transparent);animation:stglow 4s ease-in-out infinite}
@keyframes stglow{50%{box-shadow:0 0 26px color-mix(in srgb,var(--pc) 70%,transparent)}}
.stcn{font:700 12.5px system-ui;color:var(--pc);letter-spacing:.04em}.stcore small{font-size:11px;line-height:1.3;opacity:.8}.stcore em{font-style:normal;font-size:10.5px;opacity:.6;line-height:1.25}
.stembs{flex-shrink:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;margin:4px 0}
.stemb{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 4px;border-radius:16px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.02);color:inherit;font:inherit;min-width:0}
.stemb.on{border-color:var(--sc);background:color-mix(in srgb,var(--sc) 10%,transparent)}.stemb b{font-size:12px;line-height:1.2}.stemb small{opacity:.7;font-size:11px}
.string{position:relative;width:62px;height:62px;display:grid;place-items:center}.string .fsseti{width:38px;height:38px;filter:grayscale(.6) brightness(.8)}.stemb.act .fsseti{filter:drop-shadow(0 0 8px color-mix(in srgb,var(--sc) 70%,transparent))}
.stpip{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:rgba(255,255,255,.12);transform:rotate(var(--a)) translateX(28px)}.stpip.on{background:var(--sc);box-shadow:0 0 6px var(--sc)}
.stdet{flex-shrink:0;margin:8px 0;padding:14px;border-radius:16px;border:1px solid color-mix(in srgb,var(--sc) 50%,transparent);background:radial-gradient(100% 120% at 0% 0%,color-mix(in srgb,var(--sc) 14%,transparent),transparent 60%),rgba(8,12,20,.9)}
.stdh{display:flex;gap:10px;align-items:center}.stdh .fsseti{width:44px;height:44px}.stdh b{font:700 17px var(--f-display,system-ui);color:var(--sc)}.stdh small{display:block;opacity:.75;font-size:12px}
.stbon{display:flex;flex-direction:column;gap:6px;margin:12px 0}.stbon>div{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.03);opacity:.65}.stbon>div.on{opacity:1;background:color-mix(in srgb,var(--sc) 12%,transparent)}
.stbon span{flex:0 0 26px;height:26px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:12px;border:1px solid color-mix(in srgb,var(--sc) 60%,transparent)}.stbon .on span{background:var(--sc);color:#071018}.stbon p{margin:0;font-size:13px}
.stdb{display:flex;flex-wrap:wrap;gap:8px}
.arms.stsh [data-st="need"] .armr{outline:3px solid var(--nc);outline-offset:4px;animation:stneed 3.2s ease-in-out infinite!important}.arms.stsh [data-st="has"] .armr{outline:2px solid var(--nc);outline-offset:4px;opacity:.85}
@keyframes stneed{50%{outline-color:color-mix(in srgb,var(--nc) 25%,transparent)}}
.stbar{flex-shrink:0;position:relative;display:flex;flex-direction:column;gap:6px;margin:6px 0;padding:10px 40px 10px 12px;border-radius:14px;border:1px solid var(--sc);background:color-mix(in srgb,var(--sc) 10%,rgba(8,12,20,.9))}.stbar b{color:var(--sc);font-size:13.5px}.stbar>div{display:flex;flex-wrap:wrap;gap:6px}.stneed{font-size:12px;opacity:.7;padding:4px 8px;border:1px dashed rgba(255,255,255,.2);border-radius:8px}.stx{position:absolute;top:8px;right:8px}
@media (max-width:420px){.stcores{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.stcore.lit .stcr,.arms.stsh [data-st="need"] .armr{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1146 ok")
