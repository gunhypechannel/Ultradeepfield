/* ---------- v1341 world bosses, super bosses and the Omega Cube get the fleet plan of v1339/v1340 (owner: "bring the bigger fleets to world boss and
   Omega Cube fights"): the boss on one fixed place, the fleet's formations and joint strike wings large in front of it. Drawing only. ---------- */
function bt41Bs(b) { return !!(b && b.superSide && b.r && (b.r.wb || b.r.sbk || b.r.omega) && !b.anb); }
function bt41At(b, W, H, mx) { if (!bt41Bs(b)) return bt40CuAt(b, W, H, mx); const f = bt25Fr(b), fh = H * (f.b - f.t), P = b.l25; if (H > W * 1.05) return [W / 2, H * f.t + fh * (b.r.omega ? .3 : .27)]; const left = P && !P.bad && P.low ? P.low === b.superSide : mx < W / 2; return [W * (left ? .28 : .72), H * f.t + fh * .5]; }
/* ---------- v1341 a fight mends itself after the device resets its graphics. The browser's graphics process can restart in a long heavy fight (it is not the game that
   stops); every small picture the fight had painted once and kept (glows, shots, ships, name badges, the backdrop) then came back empty, and the fight went on as a flat
   grey field with most of the ships gone. Now the empty pictures are thrown away and painted again, and the light layer and the 3D boss are made afresh. ---------- */
const BT41H = { n: 0, at: 0, tm: 0 };
function bt41Blank(c) { return !!(c && c.getContext && c.width > 1 && ART_EMPTY(c)); }
function bt41Heal(why) { const b = battle; BT41H.at = performance.now(); BT41H.n++; try { crumb("battle pictures painted again after a graphics reset (" + why + ")"); } catch (e) {}
  const go = f => { try { f(); } catch (e) { try { errCrumb("battle heal: " + (e && e.message)); } catch (er) {} } };
  go(() => { for (const M of [GSPR, RSPR, SPR, HCB_COR]) for (const k in M) if (M[k] && M[k].getContext) delete M[k]; });
  go(() => { if (FB.done >= FB.N * FB.seeds) { FB.at = []; FB.done = 0; FB.busy = false; fbBake(); } });
  go(() => { const S = STU, C = (S && S.cache) || G.stuCache; if (C) for (const k in C) { const v = C[k]; if (!v || !v.getContext) continue; if (bt41Blank(v)) { delete C[k]; ART_PEND.delete(k); } else { delete v._mip; delete v._mipW; } }
    if (S && S.renderer) { G.stuCache = S.cache; STU = null; glFree(S.renderer); } });
  go(() => { WBR.soft = null; if (WBR.r) { const r = WBR.r; if (WBR.b && WBR.sc) WBR.sc.remove(WBR.b.grp); { const e = WB_ENV.get(r); if (e) { e.dispose(); WB_ENV.delete(r); } } WBR.r = null; WBR.b = null; WBR.key = null; WBR.w = WBR.h = 0; glFree(r); } });
  go(() => pnPupLiveFree());
  if (b) go(() => { for (const k in b) { const v = b[k]; if (v && v.getContext && k !== "bg") { if (bt41Blank(v)) b[k] = null; } } b.bg = null; b.dustL = b.fgL = null; b.bd40 = null; b.nm39 = null;
    if (BT41H.n <= 3 && b.gl) { bglFree(b); BGL_POOL.o = BGL_POOL.u = null; b.gl = null; b.glFail = 0; } });
}
function bt41Hurt() { for (const k in GSPR) if (bt41Blank(GSPR[k])) return true; const l = r => { try { return !!(r && r.getContext().isContextLost()); } catch (e) { return false; } }, G0 = battle && battle.gl; return l(WBR.r) || l(PNR.r) || !!(G0 && ((G0.o && G0.o.lost) || (G0.u && G0.u.lost))); }
/* once per reset, a moment after it, when the browser has its new graphics process */
function bt41Reset(why) { if (BT41H.tm || performance.now() - BT41H.at < 1500) return; BT41H.tm = setTimeout(() => { BT41H.tm = 0; if (performance.now() - BT41H.at > 8000 || bt41Hurt()) bt41Heal(why); }, 350); }
{ const f0 = bglHide; bglHide = function (b) { const G0 = b && b.gl; if (G0 && ((G0.o && G0.o.lost) || (G0.u && G0.u.lost))) bt41Reset("light layer"); return f0.apply(this, arguments); }; }
{ const f0 = bindBattleCam; bindBattleCam = function (cv) { if (cv) cv.addEventListener("contextrestored", () => bt41Reset("field")); return f0.apply(this, arguments); }; }
/* a phone can empty them while the game is in the background, without a word: look at one of them on the way back, and before each fight */
function bt41Look() { for (const k in GSPR) { if (bt41Blank(GSPR[k])) bt41Reset("found empty"); return; } }
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && battle) setTimeout(bt41Look, 200); });
{ const f0 = playBattle; playBattle = function () { try { for (const k in GSPR) { if (bt41Blank(GSPR[k])) bt41Heal("before a fight"); break; } } catch (e) {} return f0.apply(this, arguments); }; }
