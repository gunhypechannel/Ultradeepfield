"""v1326 Cube garrisons come home again (owner: "Bacon Tempest send his fleet to cube and it never returned after the event. We need
this fixed asap"). v1089 moved the Battle for the Cube to every other weekend and evWeek now counts fortnights (week 25 in Dec 2026),
but event/glory still held week 48 from the old weekly count, so nexusFinalize saw "48 >= 25, already settled" and never settled again:
the garrison of the 18-20 Dec battle was never handed back (and the next battle would have started a fresh record without it).
The glory record now carries ws: 2 (fortnight weeks); a record without it is from the old count and no longer blocks settling.
A player's last claimed return is kept as "b<week>" for the new count, so it can't collide with an old weekly number.
Feedback (owner: "we have to fix feedback not showing up for him, cant send feedback"): since v1242 the floating Feedback button shows only
for the owner and players use Menu > Etc. > Send feedback, which "clicked" the hidden button; the form (z-index 95) then opened under the
menu/sheet overlays (z 9000+), so nothing appeared (no player feedback arrived after 10 Dec). Send feedback now closes the menu and sheet
and opens the form on top of everything."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1326;", s); assert k == 1
rep("(G.glory && G.glory.week >= lastW)", "(G.glory && G.glory.ws === 2 && G.glory.week >= lastW) /* v1326 an old weekly record no longer blocks */")
rep("if (gl && gl.week >= lastW) return;", "if (gl && gl.ws === 2 && gl.week >= lastW) return;")
rep('await G.db.doc("event/glory").set({ week: lastW, ranks, returns });', 'await G.db.doc("event/glory").set({ week: lastW, ws: 2, ranks, returns }); /* v1326 */')
rep("return { week: Math.floor(+d.week || 0), ranks, returns };", "return { week: Math.floor(+d.week || 0), ws: +d.ws === 2 ? 2 : 1, ranks, returns };")
rep("if (!g || S.nexusRet === g.week) return;", "const gk26 = g && (g.ws === 2 ? \"b\" + g.week : g.week); if (!g || S.nexusRet === gk26) return; /* v1326 */")
rep("S.nexusRet = g.week;", "S.nexusRet = gk26;")
rep('fbMenu: () => { const b = document.getElementById("fbBtn"); if (b) b.click(); }, // v336',
    'fbMenu: () => { try { closeMenu(); } catch (e) {} try { closeSheet(); } catch (e) {} setTimeout(() => { window.__shutAt = 0; window.__gdHideAt = 0; const b = document.getElementById("fbBtn"); if (b) b.click(); }, 80); }, // v1326 the form opens on top, after the menu closes')
rep("#fbW{position:fixed;inset:0;z-index:95;", "#fbW{position:fixed;inset:0;z-index:2147482990;")
open(p, "w").write(s); print("p1326 ok")
