/* ---------- v1035 the Cube panel made simple (owner: "We need to simplify and make the controls for the cube easier to navigate, its very
   confusing, make it easy to recall your ships from the cube").
   The panel now reads top to bottom: what is happening and for how long; YOUR SHIPS (holding the Cube, or flying to it) with one big Recall
   button each (tap, then "Yes, recall" to confirm); the Cube's state in three short lines; two big actions (Send ships, Fly to the Cube);
   and the extras in one small row (Watch the fight, Replay arrival, Effects). The ✕ closes it; Back leaves the fly-to. ---------- */
cubePanelHTML = function () {
  const T = now(), ph = cubePhase(T); if (!ph) return ""; const cur = nexusNow(T), cs = cubeStrike(T), integ = cubeIntegrity(cur), st = nexusStandings(T).slice(0, 3), open = G.cubeOpen, live = evActive(T);
  const garrMine = live && cur.garrison && cur.garrison[G.me] ? sumShips(cur.garrison[G.me]) : 0;
  const flying = S.fleets.filter(f => f.pid === "nexus" && (f.phase === "out" || f.phase === "muster")), canRec = flying.filter(f => f.phase === "out" && !f.assault), joint = flying.length - canRec.length;
  const flyN = flying.reduce((s, f) => s + sumShips(f.n || {}), 0), home = homePlanet(), tt = home && garrMine ? Math.max(60000, travelMs(NEXUS, home, cur.garrison[G.me])) : 0;
  const lastHold = garrMine && Object.keys(cur.garrison).filter(u => sumShips(cur.garrison[u] || {})).length <= 1;
  const garr = cur.holder ? Object.values(cur.garrison).reduce((s, g) => s + sumShips(g), 0) : 0, loc = ph.i <= 2 && cubeWorldPos(T, ph) ? (ph.i < 2 ? "Inbound from deep space" : "Descending on the Void") : ph.i === 6 ? "Returning to orbit" : "Over the Void [0:0:0]";
  const bar = (l, v, c) => `<div class="cpb"><span>${l}</span><i><b style="width:${Math.round(clamp(v, 0, 1) * 100)}%;background:${c}"></b></i><em>${Math.round(v * 100)}%</em></div>`;
  const ask = G.cubeAsk || "";
  let yours = "";
  if (garrMine) yours += `<div class="cpy"><div class="cpyl"><b>■ ${fmt(garrMine)} ships</b> holding the Cube</div>${ask === "g" ? `<p class="cpyq">${lastHold ? "Yours are the last ships holding it: if they leave, the Cube falls back to the Warden. " : ""}Recall them to ${esc(S.homeName)}? Home in about ${ftime(tt)}.</p>
      <div class="cpyb"><button class="btn red" data-act="cubeRecallGo">Yes, recall</button><button class="btn ghost" data-act="cubeRecallNo">Cancel</button></div>` : `<div class="cpyb"><button class="btn red" data-act="cubeRecallG">↩ Recall home</button></div>`}</div>`;
  if (flying.length) yours += `<div class="cpy"><div class="cpyl"><b>➜ ${flying.length} fleet${flying.length === 1 ? "" : "s"}</b> flying to the Cube · ${fmt(flyN)} ships</div>${canRec.length ? (ask === "f" ? `<p class="cpyq">Turn ${canRec.length === 1 ? "it" : `all ${canRec.length}`} around and fly home?</p><div class="cpyb"><button class="btn red" data-act="cubeRecallFGo">Yes, recall</button><button class="btn ghost" data-act="cubeRecallNo">Cancel</button></div>`
      : `<div class="cpyb"><button class="btn red" data-act="cubeRecallF">↩ Recall ${canRec.length === 1 ? "fleet" : "all " + canRec.length}</button></div>`) : ""}${joint ? `<p class="cpyq">${joint} in a joint strike: they fly with their group and can't turn back alone.</p>` : ""}</div>`;
  if (!yours && live && ph.i < 6) yours = `<div class="cpy none">None of your ships are at the Cube.</div>`;
  return `<button class="cph" data-act="cubePanel"><span class="cpdot"></span><b>CUBE LIVE · ${ph.n.toUpperCase()}</b><span class="cpt" data-end="${ph.i === 6 ? ph.end : ph.t0 + EV_DUR}">${ftime((ph.i === 6 ? ph.end : ph.t0 + EV_DUR) - T)}</span><span class="cpx">${open ? "▴" : "▾"}</span></button>
    ${open ? `<div class="cpbody"><button class="cpclose" data-act="cubePanelClose" aria-label="Close">✕</button>
      <p class="cpcap"><b>${esc(ph.n)}</b> · ends in <b data-end="${ph.end}">${ftime(ph.end - T)}</b><br><span>${esc(ph.i === 6 ? (cur.holder ? `${allyTag(cur.holder)} were crowned` : "The Collective kept the Cube") : "Goal: seize the Cube and hold it for your alliance")}</span></p>
      <h4 class="cpsec">Your ships</h4>${yours || `<div class="cpy none">The battle is over.</div>`}
      <h4 class="cpsec">The Cube</h4>
      <div class="cprow"><span>Where</span><b>${loc}</b></div>
      ${cur.holder ? `<div class="cprow"><span>Held by</span><b>${esc(allyTag(cur.holder))} · ${fmt(garr)} ships</b></div>` : bar("Warden", integ, "#5dff8a")}${bar("Shields", ph.shield / 1.35, "#55d6e8")}
      <div class="cprow"><span>Fires next at</span><b>${cs ? `<a data-act="cubeTarget" data-id="${cs.p.id}">${esc(cs.p.name)}</a>${cs.p.owner === G.me ? ` <span style="color:var(--red)">(yours!)</span>` : ""} · ${cs.firing ? "FIRING" : `<span data-end="${cs.impact}">${ftime(cs.impact - T)}</span>`}` : ph.i < 3 ? "—, still arriving" : "—"}</b></div>
      ${st.length ? `<div class="cprow"><span>Leaders</span><b>${st.map(([a, v], i) => `${i + 1}. ${esc((G.alliances[a] || {}).tag || "?")} ${ftime(v)}`).join(" · ")}</b></div>` : ""}
      <div class="cpbig">${ph.i < 6 ? `<button class="btn" data-act="nexus">⚔ ${live ? "Send ships" : "Open"}</button>` : ""}<button class="btn ghost" data-act="cubeScan">◎ Fly to the Cube</button></div>
      <div class="cpsmall"><button data-act="siegeWatch">🎥 Watch the fight</button><button data-act="liveReplay">▶ Replay arrival</button><button data-act="fxLite">${FX_LITE() ? "Effects: Lite" : "Effects: Full"}</button>${duelOwner() ? `<button data-act="cubeDemo" data-n="60">60 vs 60 test</button>` : ""}</div></div>` : ""}`;
};
(function () {
  const redraw = () => { const el = $("#cubepanel"); if (el) { el._h = ""; el.innerHTML = cubePanelHTML(); } };
  Object.assign(ACT, {
    cubeRecallG: () => { G.cubeAsk = "g"; redraw(); }, cubeRecallF: () => { G.cubeAsk = "f"; redraw(); }, cubeRecallNo: () => { G.cubeAsk = ""; redraw(); },
    cubeRecallGo: async () => { G.cubeAsk = ""; const rs = renderSheet; let had = sheet; try { if (!sheet) { sheet = { nxRecallAsk: 0 }; renderSheet = () => {}; } await ACT.nxRecall({ ok: 1 }); }
      finally { if (!had) { sheet = null; renderSheet = rs; } } redraw(); },
    cubeRecallFGo: () => { G.cubeAsk = ""; const T = now(), L = S.fleets.filter(f => f.pid === "nexus" && f.phase === "out" && !f.assault); L.forEach(f => { try { ACT.recallF({ id: f.id }); } catch (e) {} });
      if (L.length) toast(`${L.length === 1 ? "Fleet" : L.length + " fleets"} turned around for home.`); redraw(); },
    cubePanelClose: () => { G.cubeOpen = false; G.cubeAsk = ""; const el = $("#cubepanel"); if (el) { el._h = ""; if ($("#hud .cubeb")) el.remove(); else el.innerHTML = cubePanelHTML(); } try { SFX.tap && SFX.tap(); } catch (e) {} } });
  const st = document.createElement("style");
  st.textContent = "#cubepanel .cpclose{position:absolute;top:6px;right:6px;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(4,10,16,.85);color:#e8f6ff;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2;padding:0}"
    + "#cubepanel .cpcap{padding-right:44px;line-height:1.45}#cubepanel .cpcap span{opacity:.8}"
    + "#cubepanel .cpsec{margin:10px 0 4px;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#7fffb0;opacity:.85}"
    + "#cubepanel .cpy{border:1px solid rgba(120,255,170,.28);background:rgba(20,60,36,.35);border-radius:10px;padding:8px 10px;margin:4px 0;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}"
    + "#cubepanel .cpy.none{opacity:.7;display:block}#cubepanel .cpyl{flex:1 1 150px;min-width:0}#cubepanel .cpyq{flex:1 1 100%;margin:2px 0;font-size:12px;opacity:.9}"
    + "#cubepanel .cpyb{display:flex;gap:6px}#cubepanel .cpyb .btn{min-height:40px;padding:0 16px;font-size:13px}"
    + "#cubepanel .cpbig{display:flex;gap:8px;margin-top:10px}#cubepanel .cpbig .btn{flex:1;min-height:44px;font-size:13px}"
    + "#cubepanel .cpsmall{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#cubepanel .cpsmall button{flex:1 1 auto;background:none;border:1px solid rgba(255,255,255,.18);color:#cfe;border-radius:8px;padding:7px 8px;font-size:11px;cursor:pointer}";
  document.head.appendChild(st);
})();
/* ---------- v1035 the sculpted super bosses always show (owner: "why did we make a video with vaelthar's old model? wasn't he updated?").
   Vaelthar's and Khezaroth's sculpted heads and bodies (v1021-v1022) load the first time the boss is built; until they arrive the old parts
   show, and when they landed only the world bosses (WB) were rebuilt, never the super bosses (SBW): a first fight of the session kept the
   old Vaelthar to the end. Now every boss whose model the sculpt belongs to is rebuilt when it lands (battle and map), and the sculpts are
   fetched a few seconds after the game opens, before anyone needs them. ---------- */
{ const s0 = wbSculptSwap; wbSculptSwap = function (b) { s0(b); try { const ks = Object.keys(typeof SBW !== "undefined" ? SBW : {}).filter(k => SBW[k].m3 === b);
      if (typeof WBR !== "undefined" && WBR.key && (ks.includes(WBR.key) || (WBR.b && WBR.b.m3 === b))) WBR.key = null;
      if (G3 && G3.wbM) for (const k of Object.keys(G3.wbM)) { const M = G3.wbM[k]; if (M && M.b && !M.pd && ((SBW[k] && SBW[k].m3 === b) || M.m3 === b)) { try { G3.scene.remove(M.b.grp); } catch (e) {} delete G3.wbM[k]; } } } catch (e) {} };
  setTimeout(() => { try { for (const b of Object.keys(WB_SC)) wbSculpt(b); } catch (e) {} }, 4000); }
