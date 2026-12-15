"""v1201 FREEZE ATTRIBUTION v3 + archive/label sweep fixes. The first v1198 reports (owner's PC): battle stalls of ~1 s with the
main thread busy throughout (lt), of which drawBattle is only 0.4-0.5 s; a 4.5 s stall opening the map with texture 0.4 s. The
rest was untimed. Every big piece of a frame is now timed by name (after the whole script has loaded, so later wrappers keep
it): the UI (render, renderSheet), saving (flush, syncPlayer), the economy tick (advance, rebuild), the 3D map (init3D, draw3D,
map3DRebuild, overlay3D, fleet3D, mapBloom), the battle's parts (bglLight, bglBackdrop, drawBattleFlags, battleHUD, cpEscDraw,
lkBfx) and the studio bakes (bake). GAME_V 1201."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1201;", s); assert k == 1
rep("const tb = performance.now(), a = mk(); if (a) dr(cv, a); const dt = performance.now() - tb;",
    "const tb = performance.now(), a = mk(); if (a) dr(cv, a); const dt = performance.now() - tb; try { pfzAdd(\"bake\", dt); } catch (e) {}")
JS = r'''
/* ---------- v1201 freeze attribution v3: every big piece of a frame, by name ---------- */
setTimeout(() => { const T = (k, f) => typeof f !== "function" || f.__pfz ? f : Object.assign(function () { const t = performance.now(); try { return f.apply(this, arguments); } finally { pfzAdd(k, performance.now() - t); } }, { __pfz: 1 });
  try { render = T("ui", render); } catch (e) {} try { renderSheet = T("sheet", renderSheet); } catch (e) {} try { flush = T("save", flush); } catch (e) {} try { syncPlayer = T("sync", syncPlayer); } catch (e) {}
  try { advance = T("advance", advance); } catch (e) {} try { rebuild = T("rebuild", rebuild); } catch (e) {}
  try { init3D = T("mapinit", init3D); } catch (e) {} try { draw3D = T("map3d", draw3D); } catch (e) {} try { map3DRebuild = T("maprebuild", map3DRebuild); } catch (e) {} try { overlay3D = T("mapover", overlay3D); } catch (e) {} try { fleet3D = T("mapfleet", fleet3D); } catch (e) {} try { mapBloom = T("mapbloom", mapBloom); } catch (e) {}
  try { bglLight = T("bgl", bglLight); } catch (e) {} try { bglBackdrop = T("bgl", bglBackdrop); } catch (e) {} try { drawBattleFlags = T("bflags", drawBattleFlags); } catch (e) {} try { battleHUD = T("bhud", battleHUD); } catch (e) {}
  try { cpEscDraw = T("cpesc", cpEscDraw); } catch (e) {} try { lkBfx = T("lkfx", lkBfx); } catch (e) {} }, 0);
'''
rep("\nsetTimeout(() => boot((window.claude && window.claude.hot", JS + "\nsetTimeout(() => boot((window.claude && window.claude.hot")
open(p, "w").write(s); print("p1201 ok")
