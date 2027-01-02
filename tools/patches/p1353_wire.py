"""v1353 the fresh start really happens: an empire is old when it was not founded after the reset moment (S.lrAt), not by S.t, which catches up to
now in the first second after loading (found in the rehearsal for 4 January 2027: no empire would have restarted). Tried every 3 s, not every 2 min."""
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
def rep(a, b):
    global s; assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1353;", s); assert k == 1
rep("return !!(L && S && !S.lr98 && S.t < L && now() >= L);", "return !!(L && S && !(S.lrAt >= L) && now() >= L);")
rep('|| !S || S.lr98 || !(S.t < L) || now() < L || performance.now() < 15000) return;', '|| !S || S.lrAt >= L || now() < L || performance.now() < 15000) return;')
rep("S.savedAt = now(); S.lr98 = 1;", "S.savedAt = now(); S.lr98 = 1; S.lrAt = now();")
rep("/* v1104 the launch reset */\nconst BOT_EPOCH", "/* v1104 the launch reset */\nsetInterval(() => { try { if (typeof G !== \"undefined\" && G.ready && frDue()) lr98(); } catch (e) {} }, 3000);\n{ const n0 = newState; newState = function () { const r = n0.apply(this, arguments); try { r.lrAt = now(); } catch (e) {} return r; }; const m0 = migrate; migrate = function (o) { const at = (o && o.lrAt) || 0 /* a loaded save keeps its own founding stamp; none = older than the reset */, r = m0.apply(this, arguments); try { if (r) r.lrAt = at; } catch (e) {} return r; }; }\nconst BOT_EPOCH")
rep('Your homeworld is waiting.", "win"); } catch (e) {} try { intro(); } catch (e) {} }', 'Your homeworld is waiting.", "win"); } catch (e) {} try { if (G.askFac0) { S.facAsked = 0; G.askFac = G.askFac0; G.askFac(); } else intro(); } catch (e) {} } /* the whole beginning, as a new commander sees it: the opening, the House, the pods */')
# an open "choose your faction" sheet picks a default when it is closed: drop it unpicked, or the new empire would skip the opening (found 1 Jan 2027)
rep('try { closeSheet(); closeMenu(); } catch (e) {} view = "base"; rebuild(); dirty(); flush(); render(true);\n  try { toast("Launch day:', 'try { if (sheet && sheet.type === "faction") sheet.type = "lr"; closeSheet(); closeMenu(); } catch (e) {} view = "base"; rebuild(); dirty(); flush(); render(true);\n  try { toast("Launch day:')
open(p, "w", encoding="utf-8", newline="").write(s); print("p1353 ok")
