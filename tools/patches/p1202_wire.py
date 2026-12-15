"""v1202 PRE-BAKE THE NEXT FIGHT. A battle draws its ships and monsters from 3D "studio" pictures baked on first use; a Titan
needs 24 animation poses plus 6 strike poses, a sea monster 24, and each hull its side picture. Baked during the fight, each one
stalls the frame (in the harness 0.2-0.8 s each, dozens per Titan fight). Now, while one of your attack fleets is flying, the
game bakes what that fight will need (the target's poses and your fleet's hull pictures) one per idle moment: on the base, or on
the map once you've left it alone for 4 s, never during a battle. The fight then finds them ready. Pictures are identical.
GAME_V 1202."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1202;", s); assert k == 1
JS = r'''
/* ---------- v1202 pre-bake the next fight ---------- */
function preBakeList() { const out = [], S0 = studio(); if (!S0 || !S || !S.fleets) return out; const T = now(), seen = new Set();
  const add = (k, acc) => { try { const a = hullAccK(k, acc), key = k + "|" + a + "|side"; if (seen.has(key) || S0.cache[key] !== undefined || ART_PEND.has(key)) return; seen.add(key); out.push([k, a, key]); } catch (e) {} };
  for (const f of S.fleets) { if (!f || f.phase === "back" || !(f.arrive > T) || !/attack|raid|hunt|strike/.test(f.mission || "")) continue;
    const e = (G.byId && G.byId[f.pid]) || (typeof PB !== "undefined" && PB[f.pid]) || (typeof NB !== "undefined" && NB[f.pid]), k = e && e.mon;
    if (k && MON_WAVE[k]) { for (let i = 0; i < MBF_N; i++) add(k, "~f" + i); if (PN_SC[k]) for (const ph of PN_APH) for (const lv of [1, 2]) add(k, "~f" + (100 + ph * 10 + lv)); }
    for (const sk in (f.n || {})) if ((f.n[sk] | 0) > 0 && (SH[sk] || DF[sk])) add(sk, myAcc() + "^me"); }
  return out.slice(0, IOS ? 36 : 80); }
function preBakeTick(chain) { if (preBakeTick.on && !chain) return; preBakeTick.on = false; try { if (document.hidden || battle || artBusy || G.sliding) return; if (view === "galaxy" && performance.now() - lastInput < 4000) return;
    const L = preBakeList(); if (!L.length) return; const [k, a, key] = L[0]; ART_PEND.add(key); try { shipArt(k, a, "side"); } catch (e) {} ART_PEND.delete(key);
    const idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 2500 }) : f => setTimeout(f, 400); if (L.length > 1) { preBakeTick.on = true; idle(() => preBakeTick(true)); } } catch (e) {} }
setInterval(preBakeTick, 8000);
window.__preBakeList = preBakeList; window.__preBakeTick = preBakeTick;
'''
rep("\nsetTimeout(() => boot((window.claude && window.claude.hot", JS + "\nsetTimeout(() => boot((window.claude && window.claude.hot")
open(p, "w").write(s); print("p1202 ok")
