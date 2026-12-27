/* ---------- v1343 story films from YouTube ----------
   films/youtube.json on the media site: { "s2t": { "w": "<11 letter id>", "t": "<id of the tall upload>" }, "c:0": {...} }. A film listed there plays from the owner's
   channel inside the same window; no new release is needed to add one. List a film only once it has opened to players: the list is public.
   An upright screen uses "t" and keeps our own tall file until there is one. If YouTube is blocked, silent or the video is gone, our own file plays. */
const FLY = { L: {}, at: 0 }, flyId = s => /^[\w-]{11}$/.test(s || "") ? s : "";
function flyLoad() { if (Date.now() - FLY.at < 6e5) return; FLY.at = Date.now(); fetch(`${MEDIA}films/youtube.json`).then(r => r.ok ? r.json() : {}).then(j => { FLY.L = j && typeof j === "object" ? j : {}; }).catch(() => { FLY.at = Date.now() - 54e4; }); }
{ const s0 = shArch; shArch = function () { flyLoad(); return s0.apply(this, arguments); };
  const p0 = flPlay; flPlay = function (k) { flyLoad(); const e = FLY.L[k] || {}, id = flyId(innerWidth > innerHeight ? e.w : e.t), f = id && fmLib().find(y => y.k === k); if (!f || f.out === "Preview" || FLP.w || document.getElementById("fmnewv")) return p0.apply(this, arguments); flyPlay(k, id, f, p0); }; }
function flyPlay(k, id, f, own) { const Y = "https://www.youtube-nocookie.com", w = document.createElement("div"); w.id = "fmnewv"; w.className = "flv fly"; w.setAttribute("role", "dialog"); w.setAttribute("aria-label", f.n);
  w.innerHTML = `<div class="fmnv-in"><iframe title="${esc(f.n)}" src="${Y}/embed/${id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1${AU.muted ? "&mute=1" : ""}&origin=${encodeURIComponent(location.origin)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><button class="btn ghost" data-act="fmNewClose">✕ Close</button></div>`;
  const fr = w.querySelector("iframe"), t0 = Date.now(); let heard = 0, cc = 0, iv = 0; const send = o => { try { fr.contentWindow.postMessage(JSON.stringify(Object.assign({ id: 1, channel: "widget" }, o)), Y); } catch (e) {} }, cmd = (func, ...args) => send({ event: "command", func, args });
  const end = () => { clearInterval(iv); removeEventListener("message", hear); }, back = () => { if (FLP.w !== w) return; ACT.fmNewClose(); own(k); };
  const hear = e => { if (e.origin !== Y || e.source !== fr.contentWindow) return; let d; try { d = JSON.parse(e.data); } catch (x) { return; }
    if (!heard) { heard = 1; cmd("addEventListener", "onError"); cmd("addEventListener", "onStateChange"); try { cmd("setVolume", Math.round(Math.max(0, Math.min(100, AU.vol)))); } catch (x) {} }
    if (!cc && ((d.event === "onStateChange" && d.info === 1) || (d.event === "infoDelivery" && d.info && d.info.playerState === 1))) { cc = 1; const off = () => { if (FLP.w === w) cmd("unloadModule", "captions"); }; off(); setTimeout(off, 700); } /* our films carry their own captions; the CC button still turns YouTube's on */
    if (d.event === "onError") back(); else if ((d.event === "onStateChange" && d.info === 0) || (d.event === "infoDelivery" && d.info && d.info.playerState === 0)) { if (FLP.w === w) ACT.fmNewClose(); } };
  FLP.w = w; FLP.key = e => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); ACT.fmNewClose(); } }; FLP.vis = () => { if (document.hidden) cmd("pauseVideo"); };
  addEventListener("message", hear); addEventListener("keydown", FLP.key, true); document.addEventListener("visibilitychange", FLP.vis); document.body.appendChild(w); G.cineOn = 1;
  iv = setInterval(() => { if (FLP.w !== w) return end(); if (!heard) { if (Date.now() - t0 > 9000) return back(); send({ event: "listening" }); } }, 250);
  try { if (AU.mus && AU.ctx) { AU.fmG = AU.mus.gain.value; AU.mus.gain.setTargetAtTime(0, AU.ctx.currentTime, .15); } } catch (e) {} }
document.head.insertAdjacentHTML("beforeend", `<style>#fmnewv.fly iframe{display:block;border:0;width:100%;flex:0 1 auto;height:calc(100% - 56px);background:#000}
@media (orientation:landscape) and (max-height:560px){#fmnewv.fly iframe{height:100%}#fmnewv.fly .btn{top:auto;bottom:max(64px,env(safe-area-inset-bottom,0px))}}</style>`);
