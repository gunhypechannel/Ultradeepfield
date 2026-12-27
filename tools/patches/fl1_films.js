/* ---------- v1342 the story films in the Cinematic Chronicle ----------
   Eleven films made outside the game (production notes on the owner's PC). Files on the media site, tall and wide: films/sf_<k>.mp4 and
   sf_<k>_w.mp4, the chapters as films/ch<n>.mp4 and ch<n>_w.mp4 (?v=FL_V; raise it when a file is replaced). A film opens when the story it tells
   has happened here, like every film on the shelf. The chapter films show the seal holding: where it cracked, the in-game edition still plays. */
const FL_V = 1342, FL_CH = 5, FL_S2 = VP_BASE + VP_LEN;
const FL_NEW = [
  { k: "s2t", n: "Season 2 trailer · The Signal", sub: "What comes after the omens", rt: "1½ min", col: "#5fe0d8", at: 0, syn: "A pulse from beyond the Rim, every ninety seconds, in our own call sign. Season 2 begins January 4." },
  { k: "s1r", n: "Season 1 recap · Omens", sub: "The story so far", rt: "2 min", col: "#c88aff", at: FL_S2, syn: "The comets, the ring of cold lights and the first watch, told by the ones who saw it.", lock: "Releases when Season 1 ends" },
  { k: "b7", n: "The Keeper", sub: "Lantern Nine", rt: "1 min", col: "#ffc56a", at: 0, syn: "Keeper Ilsa Varn, her grandmother's Lantern, and the one instruction she was left." },
  { k: "b8", n: "One Name", sub: "The Advisor", rt: "1 min", col: "#8ad8ff", at: 0, syn: "She remembers every commander who stood beside her." },
  { k: "b9", n: "Before the Name", sub: "The signal log", rt: "1 min", col: "#5fe0d8", at: FL_S2 + 4 * WEEK, syn: "Four days alone with the Signal.", lock: "Releases during Season 2" },
  { k: "b6", n: "The Lost Scouts", sub: "Past the Rim", rt: "1 min", col: "#7fb8ff", at: FL_S2 + 6 * WEEK, syn: "Two scouts followed the Signal. Their beacons are still going.", lock: "Releases during Season 2" }];
const flGet = k => FL_NEW.find(x => x.k === k), flCh = k => { const m = /^c:(\d+)$/.exec(k); return m && +m[1] < FL_CH ? +m[1] + 1 : 0; };
{ const l0 = fmLib; fmLib = function () { const L = l0.apply(this, arguments), T = now(), own = !!G.owner;
    for (const f of L) if (flCh(f.k)) f.rt = "about 3 min";
    return FL_NEW.map(x => { const open = T >= x.at; return { k: x.k, n: x.n, sub: x.sub, img: `art/film/${x.k}.webp`, rt: x.rt, syn: x.syn, on: open || own, rel: open && x.at ? x.at : null, out: open ? "Story film" : own ? "Preview" : "", lock: x.lock || "" }; }).concat(L); };
  const c0 = fm91Col; fm91Col = function (f) { const x = flGet(f.k); return x ? x.col : c0.apply(this, arguments); };
  const r0 = fm22Rel; fm22Rel = function (f) { const x = flGet(f.k); return x ? x.at : r0.apply(this, arguments); }; }
/* the player: tall or wide by the shape of the screen; closes at the end, on Close and on Escape */
const FLP = { w: null };
function flPlay(k) { if (FLP.w || document.getElementById("fmnewv")) return; const c = flCh(k), x = flGet(k); if (!c && !x) return; const wide = innerWidth > innerHeight, w = document.createElement("div"); w.id = "fmnewv"; w.className = "flv"; w.setAttribute("role", "dialog"); w.setAttribute("aria-label", x ? x.n : "Chapter " + c);
  w.innerHTML = `<div class="fmnv-in"><video src="${MEDIA}films/${c ? "ch" + c : "sf_" + k}${wide ? "_w" : ""}.mp4?v=${FL_V}" controls playsinline preload="auto"></video><button class="btn ghost" data-act="fmNewClose">✕ Close</button></div>`;
  const v = w.querySelector("video"), fail = () => { if (FLP.w !== w) return; ACT.fmNewClose(); toast("The film didn't load. Check your connection and try again.", "warn"); };
  FLP.w = w; FLP.key = e => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); ACT.fmNewClose(); } }; FLP.vis = () => { if (document.hidden) v.pause(); };
  v.muted = !!AU.muted; try { v.volume = Math.max(0, Math.min(1, AU.vol / 100)); } catch (e) {} v.addEventListener("error", fail); v.addEventListener("ended", () => { if (FLP.w === w) ACT.fmNewClose(); });
  addEventListener("keydown", FLP.key, true); document.addEventListener("visibilitychange", FLP.vis); document.body.appendChild(w); G.cineOn = 1; v.play().catch(() => {}); /* refused without a fresh tap: the play button is there */
  try { if (AU.mus && AU.ctx) { AU.fmG = AU.mus.gain.value; AU.mus.gain.setTargetAtTime(0, AU.ctx.currentTime, .15); } } catch (e) {} }
setTimeout(() => { const x0 = ACT.fmNewClose, w0 = ACT.fmWatch;
  ACT.fmNewClose = function () { if (FLP.w) { removeEventListener("keydown", FLP.key, true); document.removeEventListener("visibilitychange", FLP.vis); FLP.w = null; G.cineOn = 0; const v = document.querySelector("#fmnewv video"); x0.apply(this, arguments); if (v) try { v.removeAttribute("src"); v.load(); } catch (e) {} return; } return x0.apply(this, arguments); };
  ACT.fmWatch = function (d) { const k = String(d.k || ""), c = flCh(k); if (flGet(k) || (c && fmChOut(c - 1) !== "cracked")) { const f = fmLib().find(y => y.k === k); if (!f || !f.on) return; return fm91Open(f, () => flPlay(k)); } return w0.apply(this, arguments); }; }, 0);
document.head.insertAdjacentHTML("beforeend", `<style>#fmnewv.flv .fmnv-in{width:100%}#fmnewv.flv video{width:100%;min-height:0;flex:0 1 auto;height:calc(100% - 56px);object-fit:contain}#fmnewv.flv .btn{min-height:44px;flex:none}
@media (orientation:landscape) and (max-height:560px){#fmnewv.flv video{height:100%;max-height:100%}#fmnewv.flv .btn{position:absolute;right:max(10px,env(safe-area-inset-right,0px));top:8px;z-index:2;background:rgba(0,0,0,.55)}}</style>`);
/* the shelf is the last thing on a long Archives page: a button at the top goes straight to it */
{ const a0 = shArch; shArch = function () { const h = a0.apply(this, arguments); if (!sheet || sheet.id) return h; let n = 0; try { n = fmLib().filter(f => f.on && !fm91Sil(f)).length; } catch (e) {}
    return h.replace('<div class="arsum">', `<button class="eolink agln" data-act="flShelf"><span class="eot"><b>🎬 Story films</b><small>The Cinematic Chronicle · ${n ? `${n} ready to watch` : "sealed for now"}</small></span><i>›</i></button><div class="arsum">`); }; }
setTimeout(() => { ACT.flShelf = () => { let stop = 0; const quit = () => { stop = 1; }, ev = ["touchstart", "wheel", "pointerdown", "keydown"]; for (const e of ev) addEventListener(e, quit, { passive: true, capture: true, once: true });
    /* aimed again if the page is redrawn on the way, until the player touches it */
    const go = () => { const e = document.querySelector(".sheet .fmlib"); if (stop || !e) return; const t = (e.previousElementSibling && e.previousElementSibling.previousElementSibling) || e, y = t.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .5) t.scrollIntoView({ block: "start", behavior: "instant" }); };
    go(); const t0 = Date.now(), iv = setInterval(() => { go(); if (stop || Date.now() - t0 > 4000) { clearInterval(iv); for (const e of ev) removeEventListener(e, quit, { capture: true }); } }, 200); }; }, 0);
