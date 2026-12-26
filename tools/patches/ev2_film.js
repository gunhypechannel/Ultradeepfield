/* ---------- v1337 event cutscenes: a short film when a commander first opens a live event ----------
   One film per boss and one for the Battle for the Cube, wide and tall (art/ev-<key>-h/-v.mp4), with their own sound. Each plays once per
   commander by itself (S.evf), only while the event is live, never in the Academy, a battle or a story film; Replay is on the event page.
   The name is drawn by the game (sharp, translated, never cropped); at = the second the boss is revealed in the [wide, tall] film. */
const EVF = { war: [6.2, 6.2], ovl: [5.6, 5.6], dev: [4.9, 4.9], krk: [6.2, 6.2], lev: [6.2, 6.2], brd: [6.2, 6.2], tyr: [6.2, 6.2], wym: [6.2, 6.2], col: [6.2, 6.2], cube: [6.2, 6.2] }, EVFS = { el: null };
const evfName = k => k === "cube" ? "Battle for the Cube" : WB[k].n;
const evfBtn = k => EVF[k] ? `<button class="btn ghost evfb" data-act="evFilm" data-k="${k}">▶ ${(S.evf || {})[k] ? "Replay" : "Watch"} cutscene</button>` : "";
/* marks each drawn Events page with the tab it really shows (a tab not open yet falls back to the Void Pass) */
const evfHero = (ev, T) => `<i hidden data-evt="${ev}"></i>` + evfBtn(evfTab(ev, T));
/* the Events page in front: the window when one is open, else the page itself */
const evfShown = () => { const win = !!(sheet && sheet.type === "events"), L = [...document.querySelectorAll(".evx [data-evt]")].filter(e => { const x = e.closest(".evx"); return x.offsetParent && !!x.closest(".sheet") === win; }); return L.length ? L[0].dataset.evt : null; };
const evfLive = (k, T) => { try { return k === "cube" ? !!evActive(T) : !!EVF[k] && wbOn(k, T) && (wbState(T).hp[k] | 0) > 0; } catch (e) { return false; } };
/* the film an Events page tab stands for: the boss that is here now, else the next one due */
function evfTab(ev, T) { if (ev === "cube") return "cube"; const g = ev === "sboss" ? 1 : ev === "tboss" ? 2 : 0; if (!g) return null; try { const L = wbMain(g).filter(k => EVF[k]); return L.find(k => evfLive(k, T)) || L.find(k => (S.evf || {})[k]) || null; } catch (e) { return null; } }
/* which event is open on screen */
function evfOpen() { const T = now(); let k = null; if (sheet && sheet.type !== "events") k = sheet.type === "wboss" ? sheet.id : sheet.type === "nexus" || sheet.type === "cubepick" ? "cube" : null; else { const t = evfShown(); if (t) k = evfTab(t, T); } return k && EVF[k] && evfLive(k, T) ? k : null; }
function evfCheck() { try { if (!S || !G.ready || evfBusy()) return; const k = evfOpen(); if (!k || (S.evf || {})[k] || EVFS.no === k || !cineOk()) return; evfPlay(k, true); } catch (e) {} }
function evfPlay(k, auto) { if (EVFS.el || !EVF[k]) return; const wide = innerWidth > innerHeight, w = document.createElement("div"); w.className = "cine evf"; w.style.setProperty("--sc", k === "cube" ? "#5dff6a" : WB[k].col); w.setAttribute("role", "dialog"); w.setAttribute("aria-label", evfName(k));
  w.innerHTML = `<video playsinline preload="auto" disablepictureinpicture aria-hidden="true"></video><div class="evfn"><b>${esc(evfName(k))}</b></div><button class="cinex evfs" hidden>Sound on</button><button class="cinex">Skip ›</button>`;
  const v = w.firstChild, nm = w.querySelector(".evfn"), sb = w.querySelector(".evfs"), at = EVF[k][wide ? 0 : 1], sil = AU.muted || !AU.sfxOn; let over = 0, t0 = 0, mg = null, on = 0;
  const vol = () => { try { v.volume = Math.max(0, Math.min(1, AU.vol / 100 * AU.sv / 100 * 1.25)); } catch (e) {} }; v.muted = sil; vol();
  const music = off => { try { if (!AU.mus || !AU.ctx) return; if (off) { mg = AU.mus.gain.value; AU.mus.gain.setTargetAtTime(0, AU.ctx.currentTime, .15); } else if (mg != null) { AU.mus.gain.setTargetAtTime(mg, AU.ctx.currentTime, .5); mg = null; } } catch (e) {} };
  const key = e => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); end(); } }, vis = () => { if (document.hidden) v.pause(); else if (on) v.play().catch(() => {}); };
  const end = why => { if (over) return; over = 1; clearTimeout(late); clearTimeout(cap); removeEventListener("keydown", key, true); document.removeEventListener("visibilitychange", vis); w.classList.remove("on"); music(false); if (on) G.cineOn = 0; if (why === "load") { if (auto) EVFS.no = k; else toast("The cutscene didn't load. Check your connection and try again.", "warn"); }
    const g0 = v.volume, f = setInterval(() => { try { v.volume = Math.max(0, v.volume - g0 / 8); } catch (e) {} }, 60); setTimeout(() => { clearInterval(f); try { v.pause(); v.removeAttribute("src"); v.load(); } catch (e) {} w.remove(); EVFS.el = null; evfFree(); }, 700); };
  const late = setTimeout(() => end("load"), auto ? 5000 : 9000), cap = setTimeout(end, 9e4);
  v.addEventListener("playing", () => { clearTimeout(late); if (over || on) return; if (auto && evfOpen() !== k) return end(); on = 1; t0 = performance.now(); G.cineOn = 1; music(true); w.classList.add("on"); if (!(S.evf = S.evf || {})[k]) { S.evf[k] = 1; dirty(); } if (matchMedia("(hover:hover)").matches) try { w.querySelector(".cinex:not(.evfs)").focus({ preventScroll: true }); } catch (e) {} });
  v.addEventListener("timeupdate", () => { if (v.currentTime >= at + .5) nm.classList.add("on"); if (v.duration && v.currentTime > v.duration - .9) nm.classList.remove("on"); }); v.addEventListener("ended", () => end()); v.addEventListener("error", () => end("load"));
  for (const t of ["pointerdown", "pointerup", "touchstart", "touchend", "mousedown", "wheel"]) w.addEventListener(t, e => e.stopPropagation(), { passive: true });
  w.addEventListener("click", e => { e.stopPropagation(); if (e.target === sb) { v.muted = false; vol(); sb.hidden = true; return; } if (performance.now() - t0 > 600) end(); });
  addEventListener("keydown", key, true); document.addEventListener("visibilitychange", vis); document.body.appendChild(w); EVFS.el = w; EVFS.v = v; v.src = `art/ev-${k}-${wide ? "h" : "v"}.mp4`;
  /* a browser that refuses sound without a fresh tap plays it silent and offers the sound */
  v.play().catch(e => { if (over || !e || e.name === "AbortError") return; if (e.name === "NotAllowedError" && !v.muted) { v.muted = true; sb.hidden = false; v.play().catch(() => end("load")); } else end("load"); }); }
/* the film comes first: the boss's Archives record (first visit) or hologram line (later visits) waits until it is over */
const evfBusy = () => !!(EVFS.el || G.cineOn || battle || tutOn() || G.wbShow || advLines || $("#adv") || document.getElementById("omcine"));
function evfHold(s) { if (EVFS.free) return false; try { const k = !s ? null : s.type === "wboss" ? s.id : s.type === "nexus" || (s.type === "events" && s.ev === "cube") ? "cube" : null; if (!k || !EVF[k] || (S.evf || {})[k] || EVFS.no === k || evfBusy() || !cineOk() || !evfLive(k, now())) return false; EVFS.holo = s; setTimeout(() => { if (EVFS.holo === s && !EVFS.el) evfFree(); }, 1200); return true; } catch (e) { return false; } }
function evfFree() { const s = EVFS.holo; EVFS.holo = null; if (!s || !sheet || sheet.type !== s.type || sheet.id !== s.id) return; try { EVFS.free = 1; G.tapAt = Date.now(); if (!archSheetSeen(s)) bossHolo(s); } catch (e) {} EVFS.free = 0; }
{ const a0 = archSheetSeen; archSheetSeen = function (s) { return evfHold(s) ? true : a0.apply(this, arguments); }; }
/* checked right after a tap has done its work, so the film may start with sound */
document.addEventListener("click", () => { evfCheck(); setTimeout(evfCheck, 350); });
setTimeout(() => { ACT.evFilm = d => evfPlay(d.k, false); }, 0);
{ const s = document.createElement("style"); s.textContent = `
.cine.evf{position:fixed;inset:0;z-index:99998;background:#000;pointer-events:none}.cine.evf.on{pointer-events:auto;cursor:pointer}@media (min-aspect-ratio:21/10){.cine.evf>video{object-fit:contain}}
.evfn{position:absolute;left:16px;right:16px;bottom:max(15%,calc(env(safe-area-inset-bottom) + 84px));text-align:center;opacity:0;transition:opacity .6s ease;pointer-events:none}.evfn.on{opacity:1}
.evfn b{display:inline-block;padding:0 .4em .45em;font-weight:700;font-size:clamp(20px,min(6.2vw,7vh),58px);letter-spacing:.2em;text-indent:.2em;text-transform:uppercase;color:#f0f5ff;text-shadow:0 2px 18px #000,0 0 5px #000;border-bottom:2px solid rgba(240,245,255,.5);line-height:1.25}
.cine.evf .cinex{z-index:2}.cine.evf .evfs{right:auto;left:14px}.evf .evfs[hidden]{display:none}.evfb{display:block;width:100%;min-height:44px;margin:0 0 8px}`; document.head.appendChild(s); }
