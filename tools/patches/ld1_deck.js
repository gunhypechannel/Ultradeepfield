/* ---------- v1355 the preview deck: your flagship stays on screen while the pieces slide past under it. Slide the tiles, drag the ship
   itself or run a finger along the rarity rail; whatever reaches the middle is on the ship at once. Hold the ship to compare with what you
   wear now. Owner: "It should be easier to preview loot ... slide tiles to preview quicker". ---------- */
const LD = { el: null, at: 0, tx: 0, fam: "", own: 0, L: [], i: -1, raf: 0, cmp: 0, st: 104 };
const ldEq = fam => { const st = iaState(), id = (st.eq || {})[fam], it = id && st.items.find(x => x.id === id && x.status === "owned"); return it && IA_TH[it.def] ? it.def : null; };
const ldMine = def => iaState().items.find(x => x.def === def && x.status === "owned") || iaState().items.find(x => x.def === def && x.status === "escrow") || null;
function ldList() { const F = IA_FAMS.find(f => f[0] === LD.fam) || IA_FAMS[0], own = iaOwnedSet(), L = F[2]().filter(k => IA_TH[k]); return LD.own ? L.filter(k => own.has(k) === (LD.own === 1)) : L; }
function ldOpen(def) { if (!IA_TH[def]) return; ldClose(1); LD.fam = iaFamOf(def); LD.own = 0; LD.i = -1;
  const el = LD.el = document.createElement("div"); el.id = "ldk"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Preview deck");
  el.innerHTML = `<div class="ldtop"><div class="ldfam"></div><button class="x" data-act="ldX" aria-label="Close">✕</button></div>
    <div class="ldst"><canvas aria-label="Your flagship wearing this piece"></canvas><em class="ldcmp">Hold the ship to compare</em></div>
    <div class="ldin"><small></small><b></b><p></p></div><div class="ldstrip" tabindex="0" aria-label="Slide to preview"></div>
    <div class="ldrail" aria-hidden="true"></div><div class="ldfil"></div><div class="ldact"></div>`;
  document.body.appendChild(el); document.body.classList.add("ldon"); ldWire(el); ldBuild(def); requestAnimationFrame(() => el.classList.add("on")); }
function ldClose(q) { const el = LD.el; if (!el) return; const def = LD.L[LD.i]; LD.el = null; clearTimeout(LD.rt); clearTimeout(LD.tx); cancelAnimationFrame(LD.raf); LD.raf = 0; el.remove(); document.body.classList.remove("ldon");
  if (!q && sheet && sheet.type === "armory") { if (def) { sheet.iaFam = iaFamOf(def); sheet.iaDef = def; sheet.iaId = null; sheet.iaSell = null; sheet.iaFrom = 0; } renderSheet(); } }
function ldBuild(def) { const el = LD.el; if (!el) return; LD.L = ldList(); LD.i = -1; const own = iaOwnedSet(), eq = ldEq(LD.fam);
  el.querySelector(".ldfam").innerHTML = IA_FAMS.filter(f => f[2]().length).map(f => `<button class="${f[0] === LD.fam ? "on" : ""}" data-act="ldFam" data-v="${f[0]}">${esc(f[1])}</button>`).join("");
  el.querySelector(".ldfil").innerHTML = [["0", "All"], ["1", "Mine"], ["2", "Still to find"]].map(([v, n]) => `<button class="${String(LD.own) === v ? "on" : ""}" data-act="ldOwn" data-v="${v}">${n}</button>`).join("");
  { const fb = el.querySelector(".ldfam"), b = fb.querySelector(".on"); if (b) fb.scrollLeft = b.offsetLeft - fb.offsetLeft - (fb.clientWidth - b.offsetWidth) / 2; }
  const s = el.querySelector(".ldstrip"); s.innerHTML = LD.L.map((k, i) => { const D = IA_TH[k], T = iaRar(D.rar); return `<button class="ldt${own.has(k) ? "" : " dim"}" style="--rc:${T[1]}" data-act="ldTo" data-i="${i}">${iaSwatch(k)}<b>${esc(D.n.replace(/^.+ · /, "").replace(/ (Weapon Colour|Thruster|Engines|Firing Effect|Arrival)$/, ""))}</b><small>${eq === k ? "Equipped" : own.has(k) ? "Owned" : esc(T[0])}</small></button>`; }).join("") || `<p class="note">Nothing here yet.</p>`;
  el.querySelector(".ldrail").innerHTML = LD.L.map(k => `<i style="--rc:${iaRar(IA_TH[k].rar)[1]}"></i>`).join("") + "<u></u>";
  ldGo(Math.max(0, LD.L.indexOf(def)), 0); ldPick(1); }
function ldGo(i, smooth) { const s = LD.el && LD.el.querySelector(".ldstrip"); if (!s) return; i = Math.max(0, Math.min(LD.L.length - 1, i)); s.scrollTo({ left: i * LD.st, behavior: smooth && !reduced ? "smooth" : "instant" }); }
/* whatever sits in the middle is on the ship */
function ldPick(force) { const el = LD.el; if (!el) return; const s = el.querySelector(".ldstrip"), n = LD.L.length, i = Math.max(0, Math.min(n - 1, Math.round(s.scrollLeft / LD.st))), u = el.querySelector(".ldrail u");
  if (u && n) { u.style.width = 100 / n + "%"; u.style.left = Math.max(0, Math.min(n - 1, s.scrollLeft / LD.st)) * 100 / n + "%"; }
  if (!n) { LD.i = -1; el.querySelector(".ldin b").textContent = LD.own === 1 ? "None collected yet" : "You have them all"; el.querySelector(".ldin small").textContent = ""; el.querySelector(".ldin p").textContent = ""; el.querySelector(".ldact").innerHTML = ""; ldShow(ldEq(LD.fam)); return; }
  if (i === LD.i && !force) return; const first = LD.i < 0; LD.i = i; const k = LD.L[i], D = IA_TH[k], T = iaRar(D.rar), it = ldMine(k), eq = ldEq(LD.fam) === k; el.style.setProperty("--rc", T[1]); el.style.setProperty("--o", D.o);
  s.querySelectorAll(".ldt.on").forEach(b => b.classList.remove("on")); if (s.children[i]) s.children[i].classList.add("on");
  const T0 = performance.now(), fast = !force && T0 - (LD.at || 0) < 90; LD.at = T0; clearTimeout(LD.tx); const rest = () => { if (LD.el !== el || LD.L[LD.i] !== k) return;
  el.querySelector(".ldin p").textContent = `${D.d || ""}${D.src && !it ? ` Found in: ${D.src}.` : ""}`;
  el.querySelector(".ldact").innerHTML = it && it.status === "escrow" ? `<p class="note">Listed on the Exchange.</p>` : it ? `<button class="btn ${eq ? "ghost" : "amber"}" data-act="ldEquip" data-id="${eq ? "" : it.id}">${eq ? "Unequip" : "Equip"}</button>` : iaOnline() ? `<button class="btn ghost" data-act="ldFind" data-def="${esc(k)}">Find it on the Exchange</button>` : `<p class="note">Sign in to collect this piece.</p>`; };
  el.querySelector(".ldin small").textContent = `${T[0]} ${iaFamLbl(k)} · ${i + 1} of ${n}${it ? " · yours" : ""}`; el.querySelector(".ldin b").textContent = D.n; if (fast) LD.tx = setTimeout(rest, 110); else rest();
  if (!LD.cmp) ldShow(k); if (!first && !reduced && navigator.vibrate) try { navigator.vibrate(4); } catch (e) {} }
function ldShow(k) { let cv = LD.el && LD.el.querySelector("canvas"); if (!cv) return; const fam = k ? iaFamOf(k) : "thruster";
  /* each family has its own stage: start a clean canvas when it changes */
  if (cv.dataset.fam && cv.dataset.fam !== fam) { const n = cv.cloneNode(false); cv.replaceWith(n); cv = n; } cv.dataset.fam = fam; if (k && sheet && sheet.type === "armory") { sheet.iaDef = k; sheet.iaFam = fam; } /* the gun stage mixes effect and colour from the sheet */ try { iaStage(cv, k, {}); } catch (e) {} }
function ldWire(el) { const s = el.querySelector(".ldstrip"), st = el.querySelector(".ldst"), rail = el.querySelector(".ldrail"), cmp = el.querySelector(".ldcmp");
  s.addEventListener("scroll", () => { if (!LD.raf) LD.raf = requestAnimationFrame(() => { LD.raf = 0; ldPick(); }); }, { passive: true });
  s.addEventListener("wheel", e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); ldGo(LD.i + (e.deltaY > 0 ? 1 : -1), 1); } }, { passive: false });
  /* the ship: drag to slide, hold to compare */
  let x0 = 0, l0 = 0, dr = 0, tm = 0; const off = () => { clearTimeout(tm); if (LD.cmp) { LD.cmp = 0; cmp.textContent = "Hold the ship to compare"; cmp.classList.remove("on"); ldShow(LD.L[LD.i]); } if (dr === 2) { const i = Math.round(s.scrollLeft / LD.st); ldGo(i, 1); clearTimeout(LD.rt); LD.rt = setTimeout(() => { s.style.scrollSnapType = ""; }, 320); } dr = 0; };
  st.addEventListener("pointerdown", e => { clearTimeout(LD.rt); x0 = e.clientX; l0 = s.scrollLeft; dr = 1; try { st.setPointerCapture(e.pointerId); } catch (x) {} tm = setTimeout(() => { if (dr !== 1) return; const q = ldEq(LD.fam); LD.cmp = 1; cmp.textContent = q ? `Now wearing: ${IA_TH[q].n}` : "Now wearing: nothing in this slot"; cmp.classList.add("on"); ldShow(q); }, 260); });
  st.addEventListener("pointermove", e => { if (!dr || LD.cmp) return; const dx = e.clientX - x0; if (dr === 1 && Math.abs(dx) < 8) return; if (dr === 1) { dr = 2; clearTimeout(tm); s.style.scrollSnapType = "none"; } s.scrollLeft = l0 - dx * 1.4; });
  st.addEventListener("pointerup", off); st.addEventListener("pointercancel", off);
  /* the rail: the whole collection under one finger */
  let on = 0; const rg = e => { const r = rail.getBoundingClientRect(); ldGo(Math.floor((e.clientX - r.left) / r.width * LD.L.length), 0); };
  rail.addEventListener("pointerdown", e => { on = 1; clearTimeout(LD.rt); s.style.scrollSnapType = ""; try { rail.setPointerCapture(e.pointerId); } catch (x) {} rg(e); }); rail.addEventListener("pointermove", e => { if (on) rg(e); }); for (const k of ["pointerup", "pointercancel"]) rail.addEventListener(k, () => { on = 0; }); }
document.addEventListener("keydown", e => { if (!LD.el) return; if (e.key === "ArrowRight") { e.preventDefault(); ldGo(LD.i + 1, 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); ldGo(LD.i - 1, 1); } else if (e.key === "Escape") { e.stopPropagation(); ldClose(); } }, true);
/* a tap on an Armory tile opens the deck on that piece */
document.addEventListener("click", e => { const b = e.target && e.target.closest && e.target.closest("[data-act=iaSel]"); if (!b || !sheet || sheet.type !== "armory" || !IA_TH[b.dataset.def]) return; e.preventDefault(); e.stopImmediatePropagation(); ldOpen(b.dataset.def); }, true);
setTimeout(() => { Object.assign(ACT, {
  ldX: () => ldClose(), ldTo: d => ldGo(+d.i, 1), ldFam: d => { LD.fam = d.v; ldBuild(ldEq(d.v)); }, ldOwn: d => { const k = LD.L[LD.i]; LD.own = +d.v; ldBuild(k); }, ldFind: d => { ldClose(1); ACT.iaFind({ def: d.def }); },
  ldEquip: async d => { const k = LD.L[LD.i], keep = sheet && sheet.iaDef; if (sheet) sheet.iaDef = k; try { await ACT.iaEq({ id: d.id }); } finally { if (sheet && keep != null) sheet.iaDef = keep; } if (LD.el) ldBuild(LD.L[LD.i] || k); } }); }, 400);
{ const st = document.createElement("style"); st.textContent = `
#ldk{position:fixed;inset:0;z-index:LDZ;background:linear-gradient(180deg,#03060e,#060d1a 60%,#04070f);display:flex;flex-direction:column;opacity:0;transition:opacity .2s;padding:env(safe-area-inset-top) env(safe-area-inset-right) max(12px,env(safe-area-inset-bottom)) env(safe-area-inset-left);overscroll-behavior:contain}
#ldk.on{opacity:1}body.ldon .iastage canvas{display:none}
#ldk .ldtop{display:flex;align-items:center;gap:8px;padding:10px 12px}#ldk .ldfam{display:flex;gap:6px;overflow-x:auto;flex:1;min-width:0;scrollbar-width:none}#ldk .ldfam::-webkit-scrollbar,#ldk .ldstrip::-webkit-scrollbar{display:none}
#ldk .ldfam button,#ldk .ldfil button{flex:none;min-height:40px;padding:0 14px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:#cfe0f2;font:600 13px Oxanium,sans-serif}#ldk .ldfam .on,#ldk .ldfil .on{border-color:#7fd4ff;color:#fff;background:rgba(60,140,200,.24)}
#ldk .x{position:static;flex:none;width:44px;height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#fff;font:600 18px Oxanium,sans-serif}
#ldk .ldst{position:relative;flex:1 1 0;min-height:130px;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}#ldk .ldst canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#ldk .ldcmp{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);white-space:nowrap;font:600 12px Oxanium,sans-serif;color:#b9cbe0;background:rgba(4,8,14,.66);padding:5px 12px;border-radius:999px;pointer-events:none}#ldk .ldcmp.on{color:#ffd98a}
#ldk .ldin{padding:12px 18px 8px;text-align:center;min-height:112px}#ldk .ldin small{display:block;font:600 12px Oxanium,sans-serif;color:var(--rc)}#ldk .ldin b{display:block;font:700 22px/1.2 Oxanium,sans-serif;color:#fff;margin:3px 0 4px}#ldk .ldin p{margin:0 auto;max-width:560px;font-size:13.5px;line-height:1.35;color:#b8c8da}
#ldk .ldstrip{flex:none;display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px calc(50% - 48px);scrollbar-width:none;outline:none}
#ldk .ldt{flex:none;width:96px;height:112px;scroll-snap-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px 4px;border-radius:14px;border:1px solid color-mix(in srgb,var(--rc) 45%,transparent);background:rgba(10,20,34,.9);color:#e8f1fb;font:inherit;text-align:center;transition:border-color .15s,background .15s}
#ldk .ldt b{font:600 12px/1.15 Oxanium,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#ldk .ldt small{font-size:11px;color:var(--rc)}#ldk .ldt.dim .iasw{opacity:.75}#ldk .ldt.on{border-color:var(--rc);background:color-mix(in srgb,var(--rc) 20%,#0a1422);box-shadow:inset 0 0 0 1px var(--rc)}
#ldk .ldrail{position:relative;display:flex;flex:none;height:36px;margin:4px 18px 0;align-items:center;touch-action:none;cursor:pointer}#ldk .ldrail i{flex:1;height:5px;background:var(--rc);opacity:.6}#ldk .ldrail u{position:absolute;top:8px;height:20px;min-width:10px;border-radius:5px;border:2px solid #fff;box-sizing:border-box;pointer-events:none}
#ldk .ldfil{display:flex;justify-content:center;gap:6px;padding:4px 12px}#ldk .ldact{display:flex;justify-content:center;min-height:50px;padding:6px 18px 0}#ldk .ldact .btn{min-width:min(320px,100%)}
@media (max-height:520px) and (orientation:landscape){#ldk .ldin{min-height:0;padding:4px 18px}#ldk .ldin p,#ldk .ldfil{display:none}#ldk .ldt{height:76px}#ldk .ldrail{height:26px}#ldk .ldrail u{top:3px}#ldk .ldst{min-height:90px}#ldk .ldact{min-height:44px;padding-top:2px}#ldk .ldtop{padding:4px 12px}}
@media (prefers-reduced-motion:reduce){#ldk{transition:none}}`; document.head.appendChild(st); }
