/* ---------- v1350 the game rests behind a film ----------
   Owner: films in the Cinematic Chronicle were "super laggy and unusable". The base or the map, the open Archives page and every moving panel effect were still
   being drawn at full cost underneath (measured on a phone-speed test: 81-100% of the processor, up to 5,000 3D draws a second, 44% of the film's frames lost).
   While a film covers the screen every drawing loop is held where it is and what lies underneath is not painted. All of it carries on, from the same place, the
   moment the film closes. Covers the Chronicle (own files and YouTube), the breakout film and the event cutscenes. */
const FLR = { on: 0, q: new Map(), idle: [], n: 0, raf: window.requestAnimationFrame.bind(window), caf: window.cancelAnimationFrame.bind(window) };
window.requestAnimationFrame = f => { if (!FLR.on) return FLR.raf(f); const id = -(++FLR.n); FLR.q.set(id, f); return id; };
window.cancelAnimationFrame = id => { if (id < 0) FLR.q.delete(id); else FLR.caf(id); };
/* jobs the game keeps for idle moments (getting 3D models ready: 44% of the processor on its own) wait as well */
if (window.requestIdleCallback) { const r0 = window.requestIdleCallback.bind(window); window.requestIdleCallback = (f, o) => { if (!FLR.on) return r0(f, o); FLR.idle.push([f, o]); return 0; }; }
/* the button that opened the film, and where it stood on the screen: the page can redraw at the very moment of the tap, so its scroll alone is not enough */
addEventListener("click", e => { const b = !FLR.on && e.isTrusted && e.target.closest && e.target.closest(".sheet [data-act][data-k]"); FLR.tap = b ? { q: `.sheet [data-act="${b.dataset.act}"][data-k="${CSS.escape(b.dataset.k)}"]`, y: b.getBoundingClientRect().top, at: performance.now() } : FLR.on ? FLR.tap : null; }, true);
const flrFilm = () => document.querySelector("#fmnewv, #anbo:not(.out), .cine.evf.on");
function flrSet() { const on = flrFilm() ? 1 : 0; if (on === FLR.on) return; FLR.on = on; window.__flr = on; /* a page that is not laid out forgets how far it was scrolled: kept here */
  if (on) { FLR.st = sheet && sheet.type; FLR.anc = FLR.tap && performance.now() - FLR.tap.at < 6000 ? FLR.tap : null; FLR.sc = []; for (const e of document.querySelectorAll("body *")) if (e.scrollTop || e.scrollLeft) FLR.sc.push([e, e.scrollTop, e.scrollLeft]); }
  document.documentElement.classList.toggle("flrest", !!on); const back = () => { for (const [e, y, x] of FLR.sc || []) { const q = e.isConnected ? e : e.classList.contains("sheet") && sheet ? document.querySelector(".sheet") : null; if (q && !(FLR.anc && q.classList.contains("sheet"))) { q.scrollTop = y; q.scrollLeft = x; } } const a = FLR.anc && (sheet && sheet.type) === FLR.st && document.querySelector(FLR.anc.q); if (a) { const d = a.getBoundingClientRect().top - FLR.anc.y; if (Math.abs(d) > 2) document.querySelector(".sheet").scrollTop += d; } }; if (!on) back();
  if (on) return; try { frame.raw = 0; if (adaptRes.s) Object.assign(adaptRes.s, { hold: 3000, bad: 0, good: 0 }); } catch (e) {} /* the pause never counts as a slow device */
  for (const [f, o] of FLR.idle.splice(0)) requestIdleCallback(f, o);
  const L = [...FLR.q]; FLR.q.clear(); FLR.raf(t => { for (const [, f] of L) try { f(t); } catch (e) { console.error(e); } back(); });
  /* a redraw that lands late may put the page back at its top: held for six seconds on the same page, or until it is touched (a slow phone redraws late) */
  const t0 = performance.now(), ev = ["touchstart", "pointerdown", "wheel", "keydown"], stop = () => { for (const e of ev) removeEventListener(e, stop, true); if (!FLR.on) FLR.sc = FLR.anc = null; clearInterval(iv); }, iv = setInterval(() => { if (FLR.on || performance.now() - t0 > 6000 || (sheet && sheet.type) !== FLR.st) return stop(); back(); }, 60); for (const e of ev) addEventListener(e, stop, { capture: true, passive: true });
  if (FLR.want) { FLR.want = 0; try { renderSheet(); } catch (e) { console.error(e); } } }
{ const ob = new MutationObserver(flrSet), seen = new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && (n.id === "anbo" || n.classList.contains("evf"))) ob.observe(n, { attributes: true, attributeFilter: ["class"] }); flrSet(); });
  seen.observe(document.body, { childList: true }); setInterval(flrSet, 1000); }
{ const s = document.createElement("style"); s.textContent = `html.flrest body>*:not(#fmnewv):not(#anbo):not(.cine.evf){visibility:hidden!important;content-visibility:hidden}
#fmnewv.fmpc canvas.fmpcbg{filter:none}`; document.head.appendChild(s); }
/* pages asked for while a film plays are drawn once, after it */
{ const r0 = renderSheet; renderSheet = function () { if (FLR.on) { FLR.want = 1; return; } return r0.apply(this, arguments); }; }
/* an upright film on a PC: the soft backdrop was the whole film decoded a second time under a wide blur; now a tiny picture of it, taken four times a second */
fmPcWrap = function (w) { try { if (!w || w.dataset.pc || !cnPc()) return; const v = w.querySelector("video"); if (!v || /_w\.mp4/.test(v.getAttribute("src") || "")) return; w.dataset.pc = 1; w.classList.add("fmpc");
    const c = document.createElement("canvas"); c.width = 32; c.height = 18; c.className = "fmpcbg"; c.setAttribute("aria-hidden", "true"); w.appendChild(c); const x = c.getContext("2d");
    const iv = setInterval(() => { if (!c.isConnected) return clearInterval(iv); if (v.readyState < 2) return; try { const h = v.videoWidth * 9 / 16; x.globalAlpha = .25; x.drawImage(v, 0, (v.videoHeight - h) / 2, v.videoWidth, h, 0, 0, 32, 18); x.globalAlpha = .16; x.fillStyle = "#000"; x.fillRect(0, 0, 32, 18); } catch (e) {} }, 250); } catch (e) {} };
