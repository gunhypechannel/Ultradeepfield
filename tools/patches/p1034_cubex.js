/* ---------- v1034 the Cube panel gets a close button (owner: "We need to put a close button on this window for cube, cant close it").
   With the Cube strip at the top of the HUD the panel's own header is hidden, so once opened it had no way to close. A ✕ in its corner closes
   it; tapping the strip again still toggles it, and Escape closes it too. ---------- */
(function () {
  const base = cubePanelHTML;
  cubePanelHTML = function () { const h = base(); return h.replace('<div class="cpbody">', '<div class="cpbody"><button class="cpx" data-act="cubePanelClose" aria-label="Close">✕</button>'); };
  ACT.cubePanelClose = () => { G.cubeOpen = false; const el = $("#cubepanel"); if (el) { el._h = ""; if ($("#hud .cubeb")) el.remove(); } try { SFX.tap && SFX.tap(); } catch (e) {} };
  document.addEventListener("keydown", e => { if (e.key === "Escape" && G.cubeOpen) ACT.cubePanelClose(); });
  const st = document.createElement("style");
  st.textContent = "#cubepanel .cpbody{position:relative}#cubepanel .cpx{position:absolute;top:6px;right:6px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(4,10,16,.82);color:#e8f6ff;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2;padding:0}#cubepanel .cpx:active{transform:scale(.92)}#cubepanel .cpcap{padding-right:40px}";
  document.head.appendChild(st);
})();
/* ---------- v1034 a way back out of the Cube scan (owner: "I have to keep closing the app just to exit the 'scan cube' option").
   Inspect / Scan the Cube flies the camera in close to the Cube, and nothing brought it back. Now a "Back" button appears while you are
   parked at the Cube; it (or the phone's own Back gesture) returns the camera to where you were and ends the scan. ---------- */
(function () {
  const W3 = () => window.G3 || (typeof G3 !== "undefined" ? G3 : null);
  let saved = null, pushed = false, btn = null;
  const snap = () => { const g = W3(); if (!g || !g.cam) return null; const c = g.cam; return { tx: c.tx, ty: c.ty, tz: c.tz, dist: c.dist, th: c.th, ph: c.ph }; };
  function show() { if (btn) return; btn = document.createElement("button"); btn.id = "cubeback"; btn.innerHTML = "‹&nbsp; Back"; btn.onclick = e => { e.stopPropagation(); back(true); }; $("#app").appendChild(btn); }
  function hide() { if (btn) { btn.remove(); btn = null; } }
  function back(fromBtn) { const g = W3(); G.cubeScan = 0; if (g && g.cam && saved) { g.cam.follow = null; g.cam.followFleet = null; g.cam.goal = { tx: saved.tx, ty: saved.ty, tz: saved.tz, dist: saved.dist }; if (saved.th != null) { g.cam.th = saved.th; g.cam.ph = saved.ph; } }
    saved = null; hide(); try { SFX.tap && SFX.tap(); } catch (e) {} if (fromBtn && pushed) { pushed = false; try { history.back(); } catch (e) {} } }
  function enter() { if (!saved) saved = snap(); show(); if (!pushed) { try { history.pushState({ cubeScan: 1 }, ""); pushed = true; } catch (e) {} } }
  window.addEventListener("popstate", () => { if (pushed) { pushed = false; if (saved || btn) back(false); } });
  const wrap = k => { const f = ACT[k]; if (!f) return; ACT[k] = function (...a) { const s = snap(); const r = f.apply(this, a); if (!saved) saved = s; enter(); return r; }; };
  wrap("cubeScan"); wrap("cubeScanHere");
  // leaving the galaxy map ends it quietly
  setInterval(() => { if (btn && typeof view !== "undefined" && view !== "galaxy") { saved = null; hide(); if (pushed) { pushed = false; try { history.back(); } catch (e) {} } } }, 700);
  const st = document.createElement("style");
  st.textContent = "#cubeback{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(200px + env(safe-area-inset-bottom));z-index:60;padding:12px 26px;border-radius:999px;border:1px solid rgba(120,255,170,.55);background:rgba(4,14,10,.88);color:#c9ffe0;font:700 15px/1 inherit;letter-spacing:.12em;text-transform:uppercase;box-shadow:0 6px 24px rgba(0,0,0,.55),0 0 18px rgba(80,255,150,.18);cursor:pointer}#cubeback:active{transform:translateX(-50%) scale(.95)}#app.cine #cubeback{display:none}";
  document.head.appendChild(st);
})();
