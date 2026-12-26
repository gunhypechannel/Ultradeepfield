/* ---------- v1333 the films: one short film per moment, recoloured by the game ----------
   CINE_HAVE lists the clips that ship in docs/art; an empty list changes nothing for players. Set complete: behind the emblem, in the set's colour.
   Titan defeated and the day's first big win: full screen before the results card. Tap to skip. The clip is fetched while
   the battle plays (as a file, not a decoded video) and left out if it still is not ready 3 s after the end; the video lets go of its memory when it ends. Reduced motion and data saver: no films. */
const CINE_HAVE = [], CINE = { test: null };
const cineSrc = (kind, tall) => { if (CINE.test) return CINE.test; const k = kind === "set" ? "set" : kind + (tall ? "-v" : "-h"); return CINE_HAVE.includes(k) ? `art/cine-${k}.mp4` : null; };
const cineOk = () => { try { if (matchMedia("(prefers-reduced-motion:reduce)").matches) return false; const c = navigator.connection; return !(c && (c.saveData || /2g/.test(c.effectiveType || ""))); } catch (e) { return true; } };
/* the file for one battle, held only until that battle's film ends */
function cineFetch(src) { CINE.p = { src, url: null }; const o = CINE.p; fetch(src).then(r => r.ok ? r.blob() : null).then(b => { if (b && CINE.p === o) o.url = URL.createObjectURL(b); }).catch(() => {}); }
function cineDrop() { const o = CINE.p; CINE.p = null; if (o && o.url) try { URL.revokeObjectURL(o.url); } catch (e) {} }
function cineVid(src, cls, done) { const w = document.createElement("div"); w.className = "cine " + cls; w.innerHTML = `<video muted playsinline preload="auto" disablepictureinpicture aria-hidden="true"></video><i class="cinet"></i><i class="cinev"></i>`;
  const v = w.firstChild; let over = 0; v.muted = true; const end = ok => { if (over) return; over = 1; clearTimeout(late); clearTimeout(cap); w.classList.remove("on"); setTimeout(() => { try { v.pause(); v.removeAttribute("src"); v.load(); } catch (e) {} w.remove(); if (cls !== "cine-set") cineDrop(); }, 900); if (done) done(ok); };
  const late = setTimeout(() => end(false), cls === "cine-set" ? 12e3 : 3000), cap = setTimeout(() => end(true), 24e3);
  v.addEventListener("playing", () => { clearTimeout(late); if (!over) w.classList.add("on"); }, { once: true }); v.addEventListener("ended", () => end(true)); v.addEventListener("error", () => end(false));
  v.src = CINE.p && CINE.p.src === src && CINE.p.url || src; const p = v.play(); if (p && p.catch) p.catch(() => end(false)); w.cineEnd = end; return w; }
/* set complete */
{ const c0 = bsCeremony; bsCeremony = function (k) { const r = c0.apply(this, arguments); try { const src = cineSrc("set"); if (src && cineOk()) { let n = 0; const go = () => { const el = document.getElementById("bsdone"); if (!el) { if (n++ < 60) setTimeout(go, 250); return; } if (el.querySelector(".cine")) return; const w = cineVid(src, "cine-set"); el.insertBefore(w, el.firstChild); el.addEventListener("click", e => { if (e.target.closest("[data-x]")) w.cineEnd(true); }); }; setTimeout(go, 620); } } catch (e) {} return r; }; }
/* battles */
function cineOf(b) { const r = b && b.r; if (!r || (r.test && !CINE.test) || !repWin(r) || b.film) return null; const me = (r.aUids || []).includes(G.me); if (/^pn_/.test(r.mon || "") && r.winner === "a" && me) return "titan";
  if (CINE.test) return "win"; if (S.cineD === utcDay()) return null; const big = r.wb || r.sbk || r.captured || r.kind === "defense"; return big ? "win" : null; }
{ const p0 = playBattle; playBattle = function () { const r = p0.apply(this, arguments); try { cineDrop(); const kind = cineOf(battle), src = kind && cineSrc(kind, innerHeight > innerWidth); if (src && cineOk()) cineFetch(src); } catch (e) {} return r; }; }
{ const f0 = finishBattle; finishBattle = function () { const b = battle, was = b && b.done, r = f0.apply(this, arguments); try { if (!b || was || !b.done) return r; const kind = cineOf(b); if (!kind) return r; b.film = 1; const root = document.getElementById("battle"), src = cineSrc(kind, innerHeight > innerWidth); if (!root || !src || !cineOk()) return r;
      const T = b.r, col = kind === "titan" && PN_DEF.reduce((a, D) => a || (D.forms.some(f => f.m === T.mon) ? D.col || D.c : ""), "") || "#ffd27a"; const w = cineVid(src, "cine-full", ok => { root.classList.remove("cining"); if (ok && kind === "win" && !T.test) { S.cineD = utcDay(); dirty(); } }); w.style.setProperty("--sc", col);
      w.insertAdjacentHTML("beforeend", `<div class="cinec"><em>${kind === "titan" ? "Titan defeated" : "Victory"}</em><b>${esc(String(kind === "titan" ? T.dName || "" : T.title || "").split(" · ")[0])}</b></div><button class="cinex" aria-label="Skip the film">Skip ›</button>`); w.addEventListener("click", e => { e.stopPropagation(); w.cineEnd(true); }); root.classList.add("cining"); root.appendChild(w); } catch (e) {} return r; }; }
{ const s = document.createElement("style"); s.textContent = `
.cine{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .9s ease;pointer-events:none;isolation:isolate}.cine.on{opacity:1}.cine>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cine>video::-webkit-media-controls,.cine>video::-webkit-media-controls-overlay-play-button{display:none!important;-webkit-appearance:none}
.cinet{position:absolute;inset:0;background:var(--sc);mix-blend-mode:color;opacity:0}.cine-set .cinet{opacity:.82}.cinev{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 48%,transparent 42%,rgba(2,4,10,.82) 100%)}
#bsdone>.cine-set{z-index:0}#bsdone>.cine-set.on{opacity:.9}#bsdone>.bsdc{position:relative;z-index:1}
.cine-full{z-index:60;background:#02040a}.cine-full.on{pointer-events:auto;cursor:pointer}/* the results card reads as solid again: a later card style had left it half see-through over the battle */
#battle #bres>.card.bres-in{background:rgba(6,16,26,.965)!important}#battle.cining #bres{opacity:0}#battle #bres{transition:opacity .7s ease}
.cinec{position:absolute;left:16px;right:16px;bottom:max(76px,calc(env(safe-area-inset-bottom) + 64px));text-align:center;display:grid;gap:6px;text-shadow:0 2px 14px #000}.cinec em{font-style:normal;font-size:clamp(22px,5.4vw,42px);letter-spacing:.16em;text-transform:uppercase;color:var(--sc)}.cinec b{font-size:15px;font-weight:500;color:#e6eef8}
.cinex{position:absolute;right:14px;bottom:max(18px,env(safe-area-inset-bottom));min-height:44px;padding:0 16px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(4,8,16,.6);color:#fff;font:inherit;font-size:14px;cursor:pointer}`; document.head.appendChild(s); }
