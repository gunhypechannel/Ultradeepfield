"""v1152 THE INFINITE ARMORY, part three (owner: "continue", following the build order in the status doc).
* Arrival effects (directive Part 1 "warp effects / fleet arrival effects"): six effects that play around your flagship as it arrives in
  battle (Rift Tear, Solar Gate, Cube Lattice, Abyssal Tide, Starfall, Celestial Chains), with a Preview Chamber that replays the arrival.
* The Armory Workshop (Part 13): salvage a cosmetic you don't want into Armory shards, and craft a chosen cosmetic from shards
  (server-side: cos_salvage / cos_craft, five crafts a day, every craft gets its own serial and history).
* Collections (Part 14): seven themed sets across the families (Omega Ascendant, Celestial Judgment, Continuum Resurrection,
  Carcinid Abyss, Firstborn Architect, Golden Dynasty, Diamond Eternity). Completing one earns its title, worn in the Armory.
* Style presets (Part 10): save what you're wearing under a name and put it all back on in one tap; pieces you no longer own show as missing.
* The Exchange: a family filter for Cosmetics (thrusters, firing effects, weapon colours, arrivals).
Motion stays slow; arrivals draw lines and rings, nothing grows or flashes white.
GAME_V 1152."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1152;", s); assert k == 1

rep("if (e.x == null) { e.x = tx; e.y = ty; }", "if (e.x == null) { e.x = tx; e.y = ty; e.iaA = t; } e.iaL = L0;")
rep("const shots = b.fgS; if (!shots) return;", "try { iaArrFx(ctx, b, t, d); } catch (e) {} const shots = b.fgS; if (!shots) return;")

JS = r'''
/* ---------- v1152 the Armory, part three ---------- */
const IA_WA = {
  wa_rift: { fam: "warp", n: "Rift Tear Arrival", rar: 5, o: "160,80,255", c: "rgba(235,220,255,1)", fx: "rift", src: "Super Bosses and World Bosses", d: "A violet tear opens beside the ship as it arrives, then seals behind it." },
  wa_solar: { fam: "warp", n: "Solar Gate Arrival", rar: 6, o: "255,200,90", c: "rgba(255,246,220,1)", fx: "gate", src: "Titans", d: "A slow-turning ring of gold light frames the ship as it comes through." },
  wa_cube: { fam: "warp", n: "Cube Lattice Arrival", rar: 6, o: "80,255,140", c: "rgba(220,255,230,1)", fx: "lattice", src: "The Omega Cube and Cube battles", d: "Green lattice squares fold in around the hull and fade." },
  wa_tide: { fam: "warp", n: "Abyssal Tide Arrival", rar: 4, o: "40,220,210", c: "rgba(215,255,250,1)", fx: "tide", src: "Monster hunts", d: "Turquoise ripples spread through the dark as the ship surfaces." },
  wa_star: { fam: "warp", n: "Starfall Arrival", rar: 5, o: "150,200,255", c: "rgba(240,248,255,1)", fx: "fall", src: "Super Bosses and World Bosses", d: "Streaks of starlight trail in behind the ship and settle." },
  wa_chain: { fam: "warp", n: "Celestial Chains Arrival", rar: 7, o: "255,214,120", c: "rgba(255,250,230,1)", fx: "chains", src: "Titans", d: "Gold chains circle the ship as it arrives, then fall away." } };
Object.assign(IA_TH, IA_WA);
const IA_AORDER = ["wa_chain", "wa_solar", "wa_cube", "wa_rift", "wa_star", "wa_tide"];
IA_FAMS.push(["warp", "Arrivals", () => IA_AORDER, "Arrival effects"]);
function iaArOf(u) { if (!u) return null; if (u === G.me) return iaMySlot("warp"); const c = iaLk(u); return c ? c.wa || null : null; }
{ const s0 = iaSet; iaSet = function (v) { const r = s0.apply(this, arguments); try { if (v && S && S.ia && v.shards != null) S.ia.shards = +v.shards; } catch (e) {} return r; }; }
/* one arrival, drawn around a ship of half-length L at (x, y); q runs 0..1 over the arrival */
function iaArrOne(ctx, D, x, y, L, q, d, t) { const ga = ctx.globalAlpha, a = q < .15 ? q / .15 : q > .7 ? (1 - q) / .3 : 1, c = `rgba(${D.o},1)`, lw = Math.max(1, L * .012);
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.strokeStyle = c; ctx.lineWidth = lw;
  if (D.fx === "rift") { const h = L * .55, open = Math.min(1, q / .3) * (q > .6 ? 1 - (q - .6) / .4 : 1); ctx.globalAlpha = ga * a * .9; ctx.beginPath(); ctx.moveTo(x - L * .9, y - h * open); ctx.quadraticCurveTo(x - L * 1.05, y, x - L * .9, y + h * open); ctx.stroke(); ctx.globalAlpha = ga * a * .5; ctx.drawImage(glowSprite(c), x - L * 1.2, y - h * open, L * .5, h * 2 * open + 1); }
  else if (D.fx === "gate") { const rot = t * .0004; ctx.globalAlpha = ga * a * .85; ctx.beginPath(); ctx.ellipse(x, y, L * .35, L * .7, 0, rot, rot + Math.PI * 1.6); ctx.stroke(); ctx.globalAlpha = ga * a * .4; ctx.beginPath(); ctx.ellipse(x, y, L * .42, L * .8, 0, -rot, -rot + Math.PI * 1.2); ctx.stroke(); }
  else if (D.fx === "lattice") { const z = L * .06; for (let k = 0; k < 10; k++) { const ang = k / 10 * Math.PI * 2, r0 = L * (1.4 - q * .9), px = x + Math.cos(ang) * r0, py = y + Math.sin(ang) * r0 * .55; ctx.globalAlpha = ga * a * .8; ctx.strokeRect(px - z, py - z, z * 2, z * 2); } }
  else if (D.fx === "tide") { for (let k = 0; k < 3; k++) { const ph = (q * 1.4 + k * .3) % 1; ctx.globalAlpha = ga * a * .7 * (1 - ph); ctx.beginPath(); ctx.ellipse(x, y, L * (.4 + ph * 1.2), L * (.2 + ph * .5), 0, 0, Math.PI * 2); ctx.stroke(); } }
  else if (D.fx === "fall") { for (let k = 0; k < 7; k++) { const yy = y + (iaRnd(k) - .5) * L * .9, len = L * (1.6 - q) * (.6 + iaRnd(k + 9) * .6); ctx.globalAlpha = ga * a * .6; ctx.beginPath(); ctx.moveTo(x - L * .8 - len, yy); ctx.lineTo(x - L * .8, yy); ctx.stroke(); } }
  else if (D.fx === "chains") { const n = 12, rot = t * .0005; for (let k = 0; k < n; k++) { const ang = rot + k / n * Math.PI * 2, px = x + Math.cos(ang) * L * .95, py = y + Math.sin(ang) * L * .5 + q * q * L * .4; ctx.globalAlpha = ga * a * .85; ctx.beginPath(); if (k % 2) ctx.ellipse(px, py, L * .045, L * .025, ang, 0, Math.PI * 2); else ctx.ellipse(px, py, L * .045, L * .009, ang, 0, Math.PI * 2); ctx.stroke(); } }
  ctx.restore(); ctx.globalAlpha = ga; }
function iaArrFx(ctx, b, t, d) { if (!b || !b.flags) return; for (const sd of ["a", "d"]) for (const e of b.flags[sd] || []) { if (e.iaA == null || e.dead != null || e.x == null) continue; if (e.iaA > t) e.iaA = t; const q = (t - e.iaA) / 3000; if (q < 0 || q > 1) continue; const w = iaArOf(e.u); if (!w || !IA_TH[w]) continue; iaArrOne(ctx, IA_TH[w], e.x, e.y, e.iaL || 60 * d, q, d, t); } }
/* the Preview Chamber replays the arrival */
{ const st0 = iaStage; iaStage = function (cv, th, opt) { if (!th || iaFamOf(th) !== "warp") return st0.apply(this, arguments); if (!cv || cv._ia === th) return; cv._ia = th; if (cv._raf) return; const acc = iaAcc(), stars = []; for (let i = 0; i < 70; i++) stars.push([iaRnd(i * 3.1), iaRnd(i * 7.7), .3 + iaRnd(i * 1.3) * .7]);
    const loop = () => { if (!cv.isConnected) { cv._raf = 0; return; } cv._raf = requestAnimationFrame(loop); const r = cv.getBoundingClientRect(); if (!r.width) return; const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      const ctx = cv.getContext("2d"), t = performance.now(), D = IA_TH[cv._ia]; if (!D || iaFamOf(cv._ia) !== "warp") return; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#03060e"; ctx.fillRect(0, 0, W, H);
      for (const [x, y, a] of stars) { ctx.globalAlpha = a * .6; ctx.fillStyle = "#cfe0ff"; ctx.fillRect(x * W, y * H, dp, dp); } ctx.globalAlpha = 1;
      const per = 3400, q = (t % per) / per, art = shipArtSoon("flagship", acc, "side"), L0 = Math.min(W * .26, H * .55), x = W * .55, y = H * .52;
      if (art) { ctx.globalAlpha = Math.min(1, q / .25); ctx.drawImage(art, x - L0, y - L0 / 2, L0 * 2, L0); ctx.globalAlpha = 1; }
      if (q < .7) iaArrOne(ctx, D, x, y, L0, q / .7, dp, t); };
    cv._raf = requestAnimationFrame(loop); }; }
{ const sw0 = iaSwatchW; iaSwatchW = function (def) { const D = IA_TH[def]; if (D && D.fam === "warp") return `<span class="iasw iaswa" style="--o:${D.o}"><i></i></span>`; return sw0.apply(this, arguments); }; }
/* collections */
const IA_COL = [
  ["omegaasc", "Omega Ascendant", ["th_omega", "wf_omega", "wc_green", "wa_cube"]],
  ["celjudg", "Celestial Judgment", ["th_celestial", "wf_judgment", "wc_gold", "wa_chain"]],
  ["contres", "Continuum Resurrection", ["th_crimson", "wf_neural", "wc_red", "wa_rift"]],
  ["carcaby", "Carcinid Abyss", ["th_abyssal", "wf_abyss", "wc_cyan", "wa_tide"]],
  ["firstarch", "Firstborn Architect", ["th_firstborn", "wf_firstborn", "wc_white", "wa_solar"]],
  ["golddyn", "Golden Dynasty", ["th_phoenix", "wf_diamond", "wc_gold", "wa_solar"]],
  ["diaeter", "Diamond Eternity", ["th_quantum", "wf_diamond", "wc_white", "wa_star"]] ];
function iaOwnedSet() { const s = new Set(); for (const it of iaState().items) if (it.status === "owned" || it.status === "escrow") s.add(it.def); return s; }
function iaColHTML() { const own = iaOwnedSet(), done = IA_COL.filter(c => c[2].every(k => own.has(k)));
  return `<h2 class="sec">Collections <small>${done.length} of ${IA_COL.length} complete</small></h2><div class="iacols">${IA_COL.map(([k, n, L]) => { const have = L.filter(x => own.has(x)).length, full = have === L.length, worn = S.iaTitle === k;
    return `<div class="iacol${full ? " full" : ""}"><div class="iacolh"><b>${esc(n)}</b><small>${have}/${L.length}${full ? " · title earned" : ""}</small></div><div class="iacolr">${L.map(x => `<button class="${own.has(x) ? "have" : ""}" data-act="iaSel" data-def="${x}" title="${esc(IA_TH[x].n)}">${iaSwatch(x)}</button>`).join("")}</div>${full ? `<button class="btn ghost sm" data-act="iaTitle" data-k="${k}">${worn ? "Wearing this title" : "Wear the title"}</button>` : ""}</div>`; }).join("")}</div>`; }
/* the Workshop: salvage and craft */
const iaShv = r => [2, 5, 10, 20, 40, 80, 160, 320][Math.max(1, Math.min(8, r)) - 1];
const iaCost = def => { const D = IA_TH[def]; return D ? iaShv(D.rar) * (D.rar >= 7 ? 4 : 3) : 0; };
function iaWorkHTML(def, it) { const st = iaState(), sh = +(st.shards || 0), on = iaOnline(), cost = iaCost(def), eq = it && Object.values(st.eq || {}).includes(it.id), D = IA_TH[def];
  return `<div class="iawork"><div><b>Workshop</b><small>Armory shards: <em>${fmt(sh)}</em>${st.day && st.day.crafts != null ? ` · crafts today ${st.day.crafts}/5` : ""}</small></div><div class="iaworkb">
    <button class="btn ghost sm" data-act="iaCraft" data-def="${def}" ${on && sh >= cost ? "" : "disabled"}>Craft ${esc(D.n.replace(" Weapon Colour", ""))} · ${fmt(cost)} shards</button>
    ${it && it.status === "owned" && !it.bound ? `<button class="btn ghost sm" data-act="iaSalv" data-id="${it.id}" ${on && !eq ? "" : "disabled"} title="${eq ? "Unequip it first" : ""}">Salvage #${it.serial} · +${fmt(iaShv(D.rar))} shards</button>` : ""}</div></div>`; }
/* style presets */
function iaPreHTML() { const L = Array.isArray(S.iaPre) ? S.iaPre : [], st = iaState(); const has = id => st.items.some(x => x.id === id && x.status === "owned");
  return `<h2 class="sec">Style presets</h2><div class="iapres">${L.map((p, i) => { const miss = Object.values(p.eq || {}).filter(id => !has(id)).length; return `<div class="iapre"><span>${Object.values(p.eq || {}).map(id => { const it = st.items.find(x => x.id === id); return it ? iaSwatch(it.def) : `<span class="iasw iamiss"></span>`; }).join("")}</span><b>${esc(p.n)}</b>${miss ? `<small class="warn">${miss} missing</small>` : ""}<button class="btn ghost sm" data-act="iaPreUse" data-i="${i}" ${iaOnline() ? "" : "disabled"}>Wear</button><button class="btn ghost sm" data-act="iaPreDel" data-i="${i}" aria-label="Remove preset">✕</button></div>`; }).join("") || `<p class="note">Save what you're wearing as a preset to switch looks in one tap.</p>`}
    <div class="iapresave"><input class="minput" id="iapren" maxlength="24" placeholder="Preset name, e.g. Omega War Fleet"><button class="btn ghost sm" data-act="iaPreSave">Save current look</button></div></div>`; }
{ const a1 = shArmory; shArmory = function () { let h = a1.apply(this, arguments); try { const st = iaState(), def = sheet.iaDef && IA_TH[sheet.iaDef] ? sheet.iaDef : null, it = def ? st.items.find(x => x.def === def && x.id === sheet.iaId) || st.items.find(x => x.def === def && x.status === "owned") : null;
      if (def) { const i0 = h.indexOf('<div class="iastage">'), i1 = i0 < 0 ? -1 : h.indexOf("</div></div>", i0); if (i1 > 0) h = h.slice(0, i1 + 12) + iaWorkHTML(def, it) + h.slice(i1 + 12); }
      const title = S.iaTitle && IA_COL.find(c => c[0] === S.iaTitle); if (title) h = h.replace("<h2>The Infinite Armory</h2>", `<h2>The Infinite Armory</h2><div class="iatitle">${esc(title[1])}</div>`);
      h = h.replace('<div class="iasoon">', iaColHTML() + iaPreHTML() + '<div class="iasoon">'); } catch (e) {} return h; }; }
setTimeout(() => { try { Object.assign(ACT, {
  iaTitle: d => { S.iaTitle = S.iaTitle === d.k ? null : d.k; dirty(); renderSheet(); },
  iaSalv: async d => { const id = +d.id, it = iaState().items.find(x => x.id === id); if (!it) return; if (sheet.iaSalvC !== id) { sheet.iaSalvC = id; toast(`Tap Salvage again to turn ${iaName(it)} into shards. This can't be undone.`, "warn"); setTimeout(() => { if (sheet && sheet.iaSalvC === id) sheet.iaSalvC = 0; }, 6000); return; }
    sheet.iaSalvC = 0; try { const r = await window.udfXc.cosSalvage(id); if (r && r.ok) { iaSet(r.v); toast(`Salvaged for ${r.shards} shards.`, "win"); } else toast(r && r.err === "equipped" ? "Unequip it first." : "Couldn't salvage that one.", "warn"); } catch (e) { toast("Couldn't reach the Armory.", "warn"); } renderSheet(); },
  iaCraft: async d => { const def = d.def; try { const r = await window.udfXc.cosCraft(def, xcKey()); if (r && r.ok) { iaSet(r.v); IA.justGot = r.got.id; iaReveal(r.got); } else toast(r && r.err === "cap" ? "Five crafts a day: the Workshop opens again tomorrow." : r && r.err === "shards" ? `Not enough shards (${fmt(r.have)} of ${fmt(r.need)}).` : "Couldn't craft that.", "warn"); } catch (e) { toast("Couldn't reach the Armory.", "warn"); } renderSheet(); },
  iaPreSave: () => { const n = ((document.getElementById("iapren") || {}).value || "").trim().slice(0, 24) || `Look ${(S.iaPre || []).length + 1}`, eq = Object.assign({}, iaState().eq || {}); if (!Object.keys(eq).length) { toast("Equip something first.", "info"); return; } S.iaPre = (Array.isArray(S.iaPre) ? S.iaPre : []).concat([{ n, eq }]).slice(-8); dirty(); toast(`Saved "${n}".`, "win"); renderSheet(); },
  iaPreDel: d => { S.iaPre = (S.iaPre || []).filter((_, i) => i !== +d.i); dirty(); renderSheet(); },
  iaPreUse: async d => { const p = (S.iaPre || [])[+d.i]; if (!p) return; const st = iaState(); let n = 0, miss = 0; for (const [sl, id] of Object.entries(p.eq || {})) { if (!st.items.some(x => x.id === id && x.status === "owned")) { miss++; continue; } try { const r = await window.udfXc.cosEquip(sl, id); if (r && r.v) { iaSet(r.v); n++; } } catch (e) {} }
    toast(`${p.n}: ${n} piece${n === 1 ? "" : "s"} on${miss ? `, ${miss} no longer yours` : ""}.`, miss ? "warn" : "win"); renderSheet(); } }); } catch (e) {} }, 190);
/* the Exchange: a family filter under Cosmetics */
document.addEventListener("change", e => { try { if (e.target && e.target.id === "xccat" && sheet && sheet.type === "xc") { xcReadF(); renderSheet(); } } catch (er) {} });
{ const r0 = xcReadF; xcReadF = function () { r0.apply(this, arguments); try { const el = document.getElementById("xcslot"); XC.f = Object.assign({}, XC.f, { slot: el && XC.f.cat === "cos" ? el.value : "" }); } catch (e) {} }; }
{ const x0 = shXc; shXc = function () { let h = x0.apply(this, arguments); try { if ((XC.f || {}).cat === "cos") h = h.replace(/(id="xccat">[\s\S]*?<\/select>)/, m => m + `<select class="minput" id="xcslot" aria-label="Family">${[["", "Every family"], ["thruster", "Thrusters"], ["wpn", "Firing effects"], ["wcol", "Weapon colours"], ["warp", "Arrivals"]].map(([v, n]) => `<option value="${v}"${(XC.f.slot || "") === v ? " selected" : ""}>${n}</option>`).join("")}</select>`); } catch (e) {} return h; }; }
document.head.insertAdjacentHTML("beforeend", `<style>
.iaswa::before{left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:none;border:2px solid rgba(var(--o),1);filter:blur(.4px);box-shadow:0 0 8px rgba(var(--o),.8)}
.iaswa i{left:50%;margin-left:-4px}
.iamiss{opacity:.35;background:repeating-linear-gradient(45deg,#333 0 4px,#222 4px 8px)}
.iawork{flex-shrink:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin:8px 0 2px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07)}
.iawork>div:first-child{display:flex;flex-direction:column}.iawork b{font-size:12.5px}.iawork small{font-size:11.5px;opacity:.75}.iawork em{font-style:normal;color:#7dffb0}.iaworkb{display:flex;flex-wrap:wrap;gap:6px}
.iatitle{display:inline-block;margin-top:2px;padding:2px 10px;border-radius:999px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#ffd77a;border:1px solid rgba(255,215,122,.4)}
.iacols{flex-shrink:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;margin:4px 0}
.iacol{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.02)}.iacol.full{border-color:rgba(255,215,122,.45)}
.iacolh{display:flex;justify-content:space-between;gap:6px}.iacolh b{font-size:12.5px}.iacolh small{font-size:11px;opacity:.7}
.iacolr{display:flex;gap:6px}.iacolr button{padding:2px;border-radius:14px;border:1px solid transparent;background:none;opacity:.4}.iacolr button.have{opacity:1;border-color:rgba(255,255,255,.12)}
.iapres{flex-shrink:0;display:flex;flex-direction:column;gap:6px;margin:4px 0}.iapre{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.025)}
.iapre>span{display:flex;gap:4px}.iapre b{flex:1;min-width:80px;font-size:12.5px}.iapre .warn{color:#ffb070;font-size:11px}
.iapresave{display:flex;gap:6px;flex-wrap:wrap}.iapresave input{flex:1;min-width:140px}
</style>`);
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
print("ok p1152")
