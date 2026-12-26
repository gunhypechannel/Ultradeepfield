/* ---------- v1331 one rarity scale ----------
   Thrusters, weapons, arrivals and flagship gear already used FS_TIER (Common, Uncommon, Rare, Epic, Legendary, Mythic, Exotic, Celestial).
   Commanders, companions, vestiges, creatures, planets and cosmetics had their own names or colours. They now all show FS_TIER's names and
   colours, on a tag on every card, with one row of rarity filters and a sort. Display only: keys, prices, odds and stats are untouched. */
{ const T = FS_TIER, set = (a, i, t) => { if (a && a[i]) a[i] = T[t].slice(0, 2); };
  Object.entries({ common: 1, uncommon: 2, rare: 3, epic: 4, legendary: 5, mythic: 6, celestial: 7, transcendent: 8 }).forEach(([k, t]) => set(CM_CFG.rar, k, t));
  [0, 3, 4, 5, 6, 8].forEach((t, i) => { if (i) { AN_RAR[i] = T[t][0]; AN_RCOL[i] = T[t][1]; } });
  const by = {}; T.forEach(x => { if (x) by[x[0]] = x[1]; });
  for (const L of [XR, XQ]) for (const r of L) if (by[r[0]]) r[1] = by[r[0]];
  for (const r of PX_BANDS) if (by[r[1]]) r[2] = by[r[1]]; }
const RA_CX = { rare: 3, epic: 4, legendary: 5, mythic: 6 }, RA_SEL = ".cwc[data-id],.cmcard,.iacard,.lkfxk[data-id],.fsil > *";
const RA_SORT = [["", "Usual order"], ["rare", "Rarest first"], ["own", "Owned first"], ["name", "Name"]];
{ const r0 = lkRarOf; lkRarOf = function (b) { try { if (b.classList.contains("cwc") && b.dataset.id) { const d = cosDef(b.dataset.id); if (d && d.x && RA_CX[d.xr]) return RA_CX[d.xr]; } if (b.classList.contains("lkfxk")) { const D = LKFX[b.dataset.id]; return D ? Math.max(1, FS_TIER.findIndex(x => x && x[0] === LKR_N[D[3]])) : 0; } } catch (e) {} return r0.apply(this, arguments); }; }
{ const r1 = lkRarOf; lkRarOf = function (b) { if (b.classList.contains("fsi")) { const c = (b.style.getPropertyValue("--tc") || "").trim().toLowerCase(), i = FS_TIER.findIndex(x => x && x[1].toLowerCase() === c); return i > 0 ? i : 1; } return r1.apply(this, arguments); }; }
const raOwned = b => !(b.classList.contains("lock") || b.classList.contains("dim"));
const raName = b => ((b.querySelector("b") || {}).textContent || "").trim();
function raTools() { const sc = $("#sheetwrap .sheet"); if (!sc || !sheet) return; const page = ["wardrobe", "chamber", "armory", "lkfx"].includes(sheet.type) ? sheet.type : sheet.type === "flagship" && sheet.tab === "gear" ? "gear" : ""; if (!page) { const o = sc.querySelector(".ratools:not(.lk)"); if (o) o.remove(); return; }
  const pk = page + "|" + (sheet.tab || "") + "|" + (sheet.iaFam || "") + "|" + (sheet.fk || ""); if (G.raPg !== pk) { G.raPg = pk; G.raF = 0; }
  const cards = [...sc.querySelectorAll(RA_SEL)].filter(b => !b.closest(".lkhd,.lkeq,.lkmd,.mcard")); const old = sc.querySelector(".ratools:not(.lk)"); if (!cards.length) { if (old) old.remove(); return; }
  const cnt = {}, wearing = b => b.classList.contains("on");
  for (const b of cards) { const r = lkRarOf(b); b.dataset.lkr = r; if (!r) continue; cnt[r] = (cnt[r] || 0) + 1; b.style.setProperty("--ra", FS_TIER[r][1]); b.classList.add("rac");
    if (!b.querySelector(".rat,.cmrar") && page !== "gear" && ![...b.querySelectorAll("small")].some(x => x.textContent.trim() === FS_TIER[r][0])) b.insertAdjacentHTML("beforeend", `<i class="rat">${FS_TIER[r][0]}</i>`); }
  const ks = Object.keys(cnt).map(Number).sort((a, b) => a - b); if (G.raF && !cnt[G.raF]) G.raF = 0; G.raS = RA_SORT.some(x => x[0] === G.raS) ? G.raS : "";
  for (const b of cards) b.classList.toggle("raoff", !!G.raF && +b.dataset.lkr !== G.raF);
  if (G.raS) for (const p of new Set(cards.map(b => b.parentElement))) { const L = [...p.children].filter(c => cards.includes(c)); L.forEach((c, i) => { c._ri = i; });
    const f = { rare: (a, b) => b.dataset.lkr - a.dataset.lkr || raOwned(b) - raOwned(a), own: (a, b) => (page === "gear" ? 0 : wearing(b) - wearing(a)) || raOwned(b) - raOwned(a) || b.dataset.lkr - a.dataset.lkr, name: (a, b) => raName(a).localeCompare(raName(b)) }[G.raS]; const S0 = L.slice().sort((a, b) => (+b.dataset.lkr ? 0 : 1) - (+a.dataset.lkr ? 0 : 1) || f(a, b) || a._ri - b._ri), end = L[L.length - 1].nextSibling;
    if (S0.some((c, i) => c !== L[i])) for (const c of S0) p.insertBefore(c, end); }
  const lk = sc.querySelector(".lksort"); if (lk) lk.hidden = true;
  const el = document.createElement("div"); el.className = "ratools"; const nAll = ks.reduce((a, k) => a + cnt[k], 0);
  el.innerHTML = `${ks.length > 1 ? `<div class="rachips" role="group" aria-label="Filter by rarity"><button class="${G.raF ? "" : "on"}" data-ra="0" aria-pressed="${!G.raF}">All <em>${nAll}</em></button>${ks.map(k => `<button class="${G.raF === k ? "on" : ""}" style="--ra:${FS_TIER[k][1]}" data-ra="${k}" aria-pressed="${G.raF === k}"><i></i>${FS_TIER[k][0]} <em>${cnt[k]}</em></button>`).join("")}</div>` : ""}<label class="rasort"><span>Sort</span><select aria-label="Sort">${RA_SORT.filter(x => page !== "gear" || x[0] !== "own").map(([v, n]) => `<option value="${v}"${G.raS === v ? " selected" : ""}>${n}</option>`).join("")}</select></label>`;
  const x0 = old ? (old.querySelector(".rachips") || {}).scrollLeft || 0 : G.raX || 0;
  el.addEventListener("click", e => { const t = e.target.closest("[data-ra]"); if (!t) return; G.raF = +t.dataset.ra; G.raX = (el.querySelector(".rachips") || {}).scrollLeft || 0; raTools(); });
  el.querySelector("select").addEventListener("change", e => { G.raS = e.target.value; renderSheet(); });
  if (old) old.replaceWith(el); else { const T = sc.querySelector(".lktools"); if (T) T.after(el); else { const p = cards[0].parentElement, h = p.previousElementSibling; (h && h.matches("h2.sec") ? h : p).before(el); } }
  const c = el.querySelector(".rachips"); if (c) c.scrollLeft = x0; }
G.lkSort = false;
{ const r0 = renderSheet; renderSheet = function () { const r = r0.apply(this, arguments); try { raTools(); } catch (e) { console.warn("rarity tools", e); } return r; }; }
/* ---------- the Locker's drawers (Style tab): the same names, colours, filters and sort ---------- */
const raIx = x => { if (!x || x.none) return 0; if (x.ra) return x.ra; const n = x.r && x.r.n, i = FS_TIER.findIndex(t => t && t[0] === n); return (x.ra = i > 0 ? i : 1); };
{ const i0 = lk2Items; lk2Items = function (p) { const L = i0.apply(this, arguments); try { for (const x of L) { if (x.none || x.raD) continue; x.raD = 1; let i = 0; if (p.src === "cos" && x.d && x.d.x) i = RA_CX[x.d.xr] || 0; if (!i) i = raIx(x); x.ra = i; x.r = Object.assign({}, x.r, { n: FS_TIER[i][0], c: FS_TIER[i][1] }); } } catch (e) {} return L; };
  lk2Items.c = i0.c || (i0.c = {}); Object.defineProperty(lk2Items, "c", { get: () => i0.c, set: v => { i0.c = v; } }); }
{ const c0 = lk2Cur; lk2Cur = function () { const r = c0.apply(this, arguments), st = lk2St(); if (!r.p || !r.L) return r; let L = r.L; const all = L; if (st.raP !== r.p) { st.raP = r.p; st.ra = 0; } if (st.ra) L = L.filter(x => raIx(x) === st.ra);
    const f = { rare: (a, b) => raIx(b) - raIx(a) || (b.own ? 1 : 0) - (a.own ? 1 : 0), name: (a, b) => String(a.n).localeCompare(String(b.n)) }[G.raS]; if (f) { const none = L.filter(x => x.none); L = none.concat(L.filter(x => !x.none).sort(f)); }
    return Object.assign({}, r, { L, raAll: all }); }; }
{ const t0 = lk2Tile; lk2Tile = function (x) { const h = t0.apply(this, arguments); return x.none ? h : h.replace(/<\/button>$/, `<i class="rat">${esc(x.r.n)}</i></button>`); }; }
{ const d0 = lk2Drawer; lk2Drawer = function () { let h = d0.apply(this, arguments); try { const st = lk2St(); if (st.lo >= 0) return h; const c = lk2Cur(); if (!c.p || !c.raAll) return h; const cnt = {}; let n = 0; for (const x of c.raAll) { const i = raIx(x); if (i) { cnt[i] = (cnt[i] || 0) + 1; n++; } } if (st.ra && !cnt[st.ra]) { cnt[st.ra] = 0; }
      const ks = Object.keys(cnt).map(Number).sort((a, b) => a - b); if (n < 5 && !st.ra) return h; const s = G.raS === "own" ? "" : G.raS || "";
      const bar = `<div class="ratools lk"><div class="rachips" role="group" aria-label="Filter by rarity"><button class="${st.ra ? "" : "on"}" data-act="raF" data-v="0" aria-pressed="${!st.ra}">All <em>${n}</em></button>${ks.map(k => `<button class="${st.ra === k ? "on" : ""}" style="--ra:${FS_TIER[k][1]}" data-act="raF" data-v="${k}" aria-pressed="${st.ra === k}"><i></i>${FS_TIER[k][0]} <em>${cnt[k]}</em></button>`).join("")}</div><label class="rasort"><span>Sort</span><select data-rasort="1" aria-label="Sort">${[["", "Yours first"], ["rare", "Rarest first"], ["name", "Name"]].map(([v, t]) => `<option value="${v}"${s === v ? " selected" : ""}>${t}</option>`).join("")}</select></label></div>`;
      h = h.replace('<div class="lk2grid"', bar + '<div class="lk2grid"'); } catch (e) { console.warn("rarity drawer", e); } return h; }; }
{ const a0 = lk2After; lk2After = function () { const r = a0.apply(this, arguments); try { const c = document.querySelector("#sheetwrap .ratools.lk .rachips"); if (c && G.raX2) c.scrollLeft = G.raX2; } catch (e) {} return r; }; }
document.addEventListener("change", e => { const el = e.target; if (!el || !el.dataset || !el.dataset.rasort || !sheet || sheet.type !== "lk2") return; G.raS = el.value; lk2R(); });
setTimeout(() => { ACT.raF = d => { const c = document.querySelector("#sheetwrap .ratools.lk .rachips"); G.raX2 = c ? c.scrollLeft : 0; lk2St().ra = +d.v || 0; lk2R(); }; }, 500);
{ const s = document.createElement("style"); s.textContent = `
.raoff{display:none!important}.lksort[hidden]{display:none}
.rac.cwc,.rac.iacard,.rac.lkfxk{position:relative;border-color:color-mix(in srgb,var(--ra) 46%,transparent)}
.rat,.cmcard .cmrar{font-style:normal;font-weight:700;font-size:9.5px;letter-spacing:.5px;line-height:1.2;color:var(--ra,var(--rc))}
.rat{display:block;margin-top:2px}.lkfxk .rat{width:auto!important;height:auto!important;background:none!important;opacity:1!important}
.ratools{display:flex;align-items:center;gap:8px;margin:6px 0 10px;min-width:0}
.rachips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0;padding:2px 0;-webkit-mask:linear-gradient(90deg,#000 calc(100% - 18px),transparent);mask:linear-gradient(90deg,#000 calc(100% - 18px),transparent)}.rachips::-webkit-scrollbar{display:none}
.rachips button{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 11px;border-radius:999px;border:1px solid color-mix(in srgb,var(--ra,#8fb4c8) 38%,transparent);background:rgba(10,16,28,.85);color:#dfe9f2;font:inherit;font-size:12px;cursor:pointer}
.rachips button i{width:8px;height:8px;border-radius:2px;transform:rotate(45deg);background:var(--ra)}.rachips button em{font-style:normal;opacity:.65;font-size:11px}
.rachips button.on{border-color:var(--ra,#8fd8ff);background:color-mix(in srgb,var(--ra,#8fd8ff) 24%,rgba(10,16,28,.95));color:#fff}
.rasort{flex:none;margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#a9bccb}.rasort select{min-height:36px;max-width:132px;border-radius:10px;border:1px solid rgba(160,200,225,.28);background:#0b1422;color:#e6f1f8;font:inherit;font-size:12px;padding:0 8px}
.ratools.lk{margin:4px 0 8px}.lk2t .rat{font-size:9px;margin-top:0;line-height:1.1;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--rc)}
@media (max-width:480px){.rasort span{display:none}}`; document.head.appendChild(s); }
