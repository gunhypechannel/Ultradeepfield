"""v1213 the Academy starts with building for everyone (owner approved shortening the onboarding: "Approved all, do whats most logical").
Saves show players who finished the opening (faction chosen, prologue done) and stopped at Academy step 0, "Choose your commander
name", with the step open (four since 2026-11-24, one came back for weeks and never passed it). v812 already skipped the two naming
steps for brand-new commanders (S.fst); now every commander past the prologue who has not named anything skips them too: the two
steps are paid out, the Academy opens at "Build a Metal Extractor", and once the Metal Extractor and Solar Array stand the Advisor
says the portrait at the top changes the name (a line the Advisor already voices). Naming is still there any time. GAME_V 1213."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1213;", s); assert k == 1
JS = r'''
/* v1213: the naming steps never stand between a commander and the first build */
function nm1213() { try { if (!S || !S.intro || !S.faction || !S.tut || S.tut.i >= 2 || S.tut.i < 0 || S.tutNm || G.cineOn || battle || $("#cine")) return; { const q = $("#nmq"); if (q) q.remove(); }
  for (let i = S.tut.i; i < 2; i++) { const rw = TUT[i].rw || {}; for (const k of ["m", "c", "g"]) if (rw[k]) S.res[k] += rw[k]; }
  S.tut.i = 2; S.tut.open = 0; S.nm1213 = 1; dirty(); } catch (e) {} }
setInterval(() => { try { nm1213();
  if (S && S.nm1213 === 1 && !S.tutNm && !S.fsNm && S.b && S.b.metalMine >= 1 && S.b.solar >= 1 && !G.cineOn && !battle && !$("#adv") && !$("#celeb")) { S.nm1213 = 2; S.fsNm = 1; dirty(); say(["One more thing, Commander: the galaxy still knows you only as \"Commander\". Tap your portrait at the top any time to choose a name."]); } } catch (e) {} }, 3000);
'''
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, JS + mk)
open(p, "w").write(s); print("p1213 ok")
