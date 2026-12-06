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
