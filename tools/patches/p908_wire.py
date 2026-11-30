"""v908: the Call to Arms, one rule for every live finale (the owner: "a system for other bosses with live events ... where players can participate
faster"). While a live finale runs, and from an hour before it, every fleet sent at its boss arrives within two minutes and regroups fast:
Anima's Breaking of Eternity, the Pantheon's Ascensions, every Ten Seals world-boss finale (the Leviathan and the rest), and the Omega
Cube. The band says so while a Call to Arms is on. (The Resurrection War's finale already has its own fast travel.)"""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 907;", "const GAME_V = 908;")
rep("try { if (to && to.mon && AN_M[to.mon] && anLvNear(now())) t = Math.min(t, 12e4); if (to && to.pnk && pnAscNear(to.pnk, now())) t = Math.min(t, 12e4); /* v906 the Titan's call */ } catch (e) {}",
    "if (liveRally(to, now())) t = Math.min(t, LRALLY_T); /* v908 the Call to Arms */")
rep("/* the blueprint, recovered from the Sovereign's wreck */", """/* ---------- v908 the Call to Arms: every live finale, and the hour before it, fleets sent at its boss arrive within two minutes ---------- */
const LRALLY_T = 12e4, LRALLY_PRE = 36e5;
function liveRally(to, T) { if (!to) return false;
  try { if (to.mon && AN_M[to.mon] && anLvNear(T)) return true; } catch (e) {}
  try { if (to.pnk && pnAscNear(to.pnk, T)) return true; } catch (e) {}
  try { if (to.kind === "wboss" && to.wb && FIN_EV[to.wb] && FIN_EV[to.wb].typ === "wb") { const F = finNow(T) || finNow(T + LRALLY_PRE); if (F && F.k === to.wb) return true; } } catch (e) {}
  try { if (to === OMO && (omOn(T) || omOn(T + LRALLY_PRE))) return true; } catch (e) {}
  return false; }
function rallyName(T) { try { const L = anLv(T); if (L.on || (L.pre && L.until < LRALLY_PRE)) return "the Breaking of Eternity"; } catch (e) {} try { const A = pnAsc(T); if (A && (A.on || (A.pre && A.until < LRALLY_PRE))) return pnAscName(A.k); } catch (e) {}
  try { const F = finNow(T) || finNow(T + LRALLY_PRE); if (F && FIN_EV[F.k].typ === "wb") return FIN_EV[F.k].n; } catch (e) {} try { if (omOn(T) || omOn(T + LRALLY_PRE)) return "the Omega Cube"; } catch (e) {} return null; }
function rallyBand(T) { const n = rallyName(T); return n ? `<div class="rallyb"><b>⚡ CALL TO ARMS</b><span>${esc(n)}: fleets sent at it arrive within two minutes</span></div>` : ""; }
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `.rallyb{display:flex;gap:8px;align-items:center;justify-content:center;padding:4px 10px;margin:2px auto 0;max-width:max-content;border-radius:20px;background:rgba(255,200,90,.12);box-shadow:inset 0 0 0 1px rgba(255,200,90,.55),0 0 16px rgba(255,180,60,.3);font-size:11px;animation:anpulse 3s infinite}.rallyb b{color:#ffd47a;letter-spacing:.14em}`; document.head.appendChild(st); } catch (e) {} }, 0);
/* the blueprint, recovered from the Sovereign's wreck */""")
rep("+ anBand(T) + pnBand(T) + wheelBand();", "+ anBand(T) + pnBand(T) + rallyBand(T) + wheelBand();")
open(p, "w", encoding="utf-8").write(s); print("ok")
