/* ---------- v1251 THE OPENING, REMASTERED (owner: "remaster and revise the game opening to be better explained and better executed ...
   more visually engaging and addictive", then "build it all, i want a AAA game"). On top of the v1024 film, keeping its one camera journey:
   - nothing from the game shows through the film: the Cube war's fleet, the Great Star banners and the live-battle tag are hidden for its length;
   - choosing a House: a tap shows that House's fleet lifting out of the line, its colours and its creed; a second tap (Lead them) confirms;
   - the pods are saved by the player: after "Go back for the pods" the swarm has to be shot off them, a tap on a drone fires the nearest
     warship at it (rings mark the drones in reach); six down, or fifteen seconds, and the rescue goes on as before;
   - the first celebration gives the goal of the whole game: hold the Ten Seals until the Eclipse, ten seals drawn in a row;
   - a new commander's base stays quiet while the tutorial runs (no Omen band, no Cube banner). ---------- */
const OPN_FG = { need: 6, ms: 15000 };
function opnFgUi() { const O = G.opn, w = $("#opn"); if (!O || !w) return; let r = w.querySelector(".opfg"); if (!r) { r = document.createElement("div"); r.className = "opfg"; r.innerHTML = Array.from({ length: 5 }, () => `<i></i>`).join("") + `<div class="opfgx"></div>`; w.appendChild(r); }
  $("#opn .opsub").innerHTML = `<p class="ask">Tap the swarm to shoot it off the pods <b>${O.fg.k} / ${OPN_FG.need}</b></p>`; }
function opnFgEnd() { const O = G.opn; if (!O || !O.fg || O.fg.done) return; O.fg.done = 1; const r = $("#opn .opfg"); if (r) r.remove(); opnSub(""); O.podDone = 1; opnFx("whoosh"); if (!O.o.replay) { S.proPod = "back"; dirty(); } }
function opnFgKill() { const O = G.opn; if (!O || !O.fg || O.fg.done) return; O.fg.k++; try { navigator.vibrate && navigator.vibrate(18); } catch (e) {} opnFgUi(); if (O.fg.k >= OPN_FG.need) setTimeout(opnFgEnd, 700); }
/* drones in reach, as screen points */
function opnFgPts() { const O = G.opn, W = G3; if (!O || !O.hv || !W || !W.camera) return []; const cv = W.renderer && W.renderer.domElement, R = cv ? cv.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight }, V = O._fgV || (O._fgV = new TH.Vector3()), he = O.T - O.hT0, out = [];
  for (const h of O.hv) { if (!h.p || h.dead || he < h.d + 1200) continue; V.set(h.p[0], h.p[1], h.p[2]).project(W.camera); if (V.z > 1 || Math.abs(V.x) > 1 || Math.abs(V.y) > 1) continue; out.push({ h, x: R.left + (V.x + 1) / 2 * R.width, y: R.top + (1 - V.y) / 2 * R.height }); } return out; }
function opnFgTap(e) { const O = G.opn; if (!O || !O.fg || O.fg.done || e.target.closest("button")) return; const x = e.clientX, y = e.clientY, P = opnFgPts(); let best = null, bd = 1e9;
  for (const p of P) { const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = p; } }
  const fx = $("#opn .opfgx"); if (fx) { const s = document.createElement("span"); s.style.left = x + "px"; s.style.top = y + "px"; fx.appendChild(s); setTimeout(() => s.remove(), 600); }
  if (!best || bd > Math.max(70, innerWidth * .14)) return; const F = O.expF, ships = F.items.filter(s => s && s.on), war = ships.filter(s => s.war), from = (war.length ? war : ships);
  if (!from.length) return; const h = best.h, s2 = from.slice().sort((a, b) => Math.hypot(a.pos.x - h.p[0], a.pos.z - h.p[2]) - Math.hypot(b.pos.x - h.p[0], b.pos.z - h.p[2]))[0];
  opnShoot(O, s2.pos, h.p, 0xffd27a, 420, { h, mz: 3, kill: 1 }); try { opnFx("zap", .1); } catch (er) {} }
/* each frame while the fight is on: the rings over the drones in reach, and the clock (its own loop: the film's tick is out of reach) */
function opnFgLoop() { requestAnimationFrame(opnFgLoop); let O; try { O = G.opn; } catch (e) { return; } if (!O || !O.fg || O.fg.done) return; if (performance.now() - O.fg.t0 > OPN_FG.ms) return opnFgEnd();
  const rs = document.querySelectorAll("#opn .opfg > i"); if (!rs.length) return; const P = opnFgPts(), cx = innerWidth / 2, cy = innerHeight / 2;
  P.sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy)); rs.forEach((el, i) => { const p = P[i]; if (!p) { el.style.opacity = 0; return; } el.style.opacity = 1; el.style.transform = `translate(${p.x - 22}px,${p.y - 22}px)`; }); }
setTimeout(() => requestAnimationFrame(opnFgLoop), 0);
/* the Cube war never in the opening; a new commander's base stays quiet while the tutorial runs */
setInterval(() => { try { const q = !!(typeof tutOn === "function" && tutOn()); document.body.classList.toggle("tutq", q); } catch (e) {} }, 1000);
/* v1251 installed once the whole script has run: the opening's own functions are declared inside a block and re-assign themselves when it runs */
setTimeout(() => { try {
/* the House: preview first, then confirm */
opnPick = function () { const O = G.opn; if (!O) return; const sub = { terran: "Survival through strength", solar: "Master the Architects' machines", nyx: "Study the dark", verdant: "Guard the guardians" };
  const show = () => { const items = OPN_FAC.map(f => [FACTIONS[f].n, f, sub[f], FACTIONS[f].acc]); opnChoice("fac", items, v => {
      if (v.endsWith(":ok")) { const f = v.slice(0, -3); O.prevF = null; O.picked = 1; O.pickF = f; O.pickT = performance.now();
        if (!O.o.replay) { S.faction = f; dirty(); try { store.lastPlayer = ""; syncPlayer(); } catch (e) {} if (C3) C3.fac = null; }
        try { SFX.rune({ terran: "water", solar: "fire", nyx: "spirit", verdant: "earth" }[f], true); } catch (e) {} try { navigator.vibrate && navigator.vibrate([20, 40, 30]); } catch (e) {}
        opnSub(`You lead the ${FACTIONS[f].n}.`); O.subClr = performance.now() + 1800; return; }
      O.prevF = v; try { SFX.click(); } catch (e) {} try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} show(); });
    const el = $("#opn .opch"); if (O.prevF && el) { el.querySelectorAll(".opbt").forEach(b => b.classList.toggle("sel", b.dataset.v === O.prevF));
      const F = FACTIONS[O.prevF]; el.insertAdjacentHTML("beforeend", `<div class="opfac" style="--c:${F.acc}"><p>${esc(F.creed || "")}</p><p class="look">${esc(F.d || "")}</p><button class="opbt go" data-op="fac" data-v="${O.prevF}:ok"><b>Lead the ${esc(F.n)}</b></button></div>`); }
    $("#opn .opsub").innerHTML = O.prevF ? "" : `<p class="ask">Choose your House</p>`; };
  show(); };
/* the pods: after "go back", the player shoots the swarm off them */
{ const ask0 = opnPodAsk; opnPodAsk = function (again) { ask0(again); const O = G.opn; if (!O || !O.wait || O.wait.k !== "pod") return; const fn = O.wait.fn;
    O.wait.fn = v => { if (v === "back" && !O.fg && O.hv && O.expF) { O.fg = { t0: performance.now(), k: 0 }; opnFgUi(); return; } fn(v); }; }; }
/* each frame while the fight is on: the rings over the drones in reach, and the clock */
/* the goal of the whole game, on the first celebration */
{ const s0 = showCeleb; showCeleb = function (c) { const r = s0.apply(this, arguments); try { if (c && c.t === "This World Is Ours") { const box = $("#celeb .cbbox"), at = box && (box.querySelector(".cbrw") || box.querySelector(".cbs"));
      if (at) at.insertAdjacentHTML("afterend", `<div class="cbgoal"><small>Your mission</small><b>Hold the Ten Seals until the Eclipse</b><div class="cbseals">${Array.from({ length: 10 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div></div>`); } } catch (e) {} return r; }; }
{ const cb0 = typeof cubeBand === "function" ? cubeBand : null; if (cb0) cubeBand = function () { try { if (tutOn()) return ""; } catch (e) {} return cb0.apply(this, arguments); }; }
} catch (e) { console.warn("v1251 opening", e); } }, 0);
document.addEventListener("pointerdown", e => { try { if (G.opn && G.opn.fg && e.target.closest && e.target.closest("#opn")) opnFgTap(e); } catch (er) {} }, true);
document.head.insertAdjacentHTML("beforeend", `<style>
body:has(#app.opnon) .bsban,#app.opnon #lbchip{opacity:0!important;visibility:hidden!important;pointer-events:none!important}
body.tutq #omband,body.tutq .evbar .omb{display:none!important}
#opn .opbt.fac.sel{border-color:var(--c);box-shadow:0 0 0 1px var(--c) inset;background:rgba(10,18,28,.92)}
#opn .opfac{grid-column:1/-1;display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center;padding:10px 12px;border-radius:12px;background:rgba(6,12,20,.78);border:1px solid color-mix(in srgb,var(--c) 45%,transparent)}
#opn .opfac p{margin:0;color:#dfe9f5;font-size:13.5px;line-height:1.35}#opn .opfac p.look{color:#9fb3c8;font-size:12.5px}#opn .opfac .opbt.go{width:100%;max-width:320px;border-color:var(--c);color:#fff}
#opn .opfg{position:absolute;inset:0;pointer-events:none;z-index:3}#opn .opfg>i{position:absolute;left:0;top:0;width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,214,122,.85);box-shadow:0 0 10px rgba(255,190,90,.35);opacity:0;transition:opacity .25s ease}
#opn .opfg>i::after{content:"";position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:50%;background:#ffd27a}
#opn .opfgx span{position:absolute;width:36px;height:36px;margin:-18px;border-radius:50%;border:1px solid rgba(255,230,170,.7);animation:opfgr .6s ease-out forwards}@keyframes opfgr{from{opacity:.9}to{opacity:0}}
#opn .opsub .ask b{color:#ffd27a;margin-left:6px}
#celeb .cbgoal{margin:8px auto 4px;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,211,107,.35);background:rgba(20,16,8,.5);max-width:320px;text-align:center}
#celeb .cbgoal small{display:block;letter-spacing:.18em;text-transform:uppercase;color:#c9a95a;font-size:10.5px}#celeb .cbgoal b{display:block;color:#ffe7a8;font-size:14.5px;margin:2px 0 6px}
#celeb .cbseals{display:flex;justify-content:center;gap:5px}#celeb .cbseals i{width:16px;height:16px;border-radius:50%;border:1.5px solid #c9a95a;background:radial-gradient(circle at 50% 50%,rgba(255,215,120,.55) 0 30%,transparent 32%);opacity:0;animation:cbsl .5s ease forwards;animation-delay:calc(.6s + var(--i) * .12s)}@keyframes cbsl{to{opacity:1}}
</style>`);
