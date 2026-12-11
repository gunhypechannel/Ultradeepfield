"""v1098 (owner: "finish it all"). A Titan's title card (FIRSTBORN TITAN / its name) held for the first 3.2 units of battle time, about
11 seconds at normal speed, before the fight could be seen; it now holds 1.1 (about 3.5 s), the same animation, just quicker.
* The launch-day reset (owner: "Yes, at launch"): when docs/version.json carries "f": {"lr": <launch time in ms since 1970, UTC>}, every
  empire created before that moment starts over once, the next time it opens the game (at least 15 s after loading, so a cloud save has
  arrived): the same steps as Settings > Start over (its colonies are released, the homeworld keeps its name, the account stays), then a
  welcome message. S.lr98 marks it done; empires created after the launch moment are never touched. Nothing happens until the flag is set.
GAME_V 1098 (also brings the second half of v1097, the no-white-out work, to everyone who already had v1097)."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1098;", s); assert k == 1
rep("if (T < 3.2) { const u = T / 3.2, a = Math.min(1, u * 4, (1 - u) * 3);", "if (T < 1.1) { const u = T / 1.1, a = Math.min(1, u * 4, (1 - u) * 3);")
rep('fetch("version.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(j => { if (j && j.f) G.flags = j.f; /* v740 server switches */',
    'fetch("version.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(j => { if (j && j.f) { G.flags = j.f; try { lr98(); } catch (e) {} } /* v740 server switches; v1098 the launch reset */')
rep("/* ---------- 100 bot commanders: deterministic", """/* v1098 the launch-day reset: one fresh start for every empire made before the launch moment in version.json ("lr") */
function lr98() { const L = +((G.flags || {}).lr || 0); if (!L || typeof S === "undefined" || !S || S.lr98 || !(S.t < L) || now() < L || performance.now() < 15000) return;
  for (const p of myPlanets()) if (p.kind !== "home") { p.owner = null; p.garrison = {}; p.cq = null; p.hiveDown = now() + 10 * 60000; p.shieldUntil = 0; try { putPlanet(p); } catch (e) {} }
  const lp = G.mode === "offline" ? { "home-local": S.lp["home-local"] } : {}, hn = S.homeName;
  store.shrinkOk = true; S = newState(); FOG = null; S.lp = lp; S.homeName = hn; S.savedAt = now(); S.lr98 = 1;
  try { closeSheet(); closeMenu(); } catch (e) {} view = "base"; rebuild(); dirty(); flush(); render(true);
  try { toast("Launch day: every commander starts fresh. Your homeworld is waiting.", "win"); } catch (e) {} try { intro(); } catch (e) {} }
/* ---------- 100 bot commanders: deterministic""")
open(p, "w", encoding="utf-8").write(s); print("ok v1098")
