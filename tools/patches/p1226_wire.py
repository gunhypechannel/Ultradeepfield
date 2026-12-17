"""v1226 (part 1) A LIGHTER SAVE.
One perf report (Fold, v1213) caught a save taking 549 ms inside a 718 ms freeze, in the same frames as the map warm-up that v1214 fixed;
other reports show saves near 12 ms. Every save still did up to four synchronous device writes (localStorage is a blocking disk write on
Android WebViews): the save and its signature, and every 5 minutes the backup copy and its signature, all in the same task.
Now the 5-minute backup copy is written a moment later (idle callback, or 1.5 s) instead of in the same frame as the save.
(Skipping unchanged saves was tried and dropped: every save stamps savedAt, which the device-versus-cloud check needs.) When the page is being hidden it is written at once, as before."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1226;", s); assert k == 1
rep('try { localStorage.setItem(KEY, full); localStorage.setItem(KEY + ".sig", fsig); if (Date.now() - SEC.bakT > 300000 && !SEC.blocked) { SEC.bakT = Date.now(); localStorage.setItem(KEY + ".bak", full); localStorage.setItem(KEY + ".bak.sig", fsig); } } catch (e) {}',
    'try { localStorage.setItem(KEY, full); localStorage.setItem(KEY + ".sig", fsig);\n'
    '    if (Date.now() - SEC.bakT > 300000 && !SEC.blocked) { SEC.bakT = Date.now(); const wb = () => { try { localStorage.setItem(KEY + ".bak", full); localStorage.setItem(KEY + ".bak.sig", fsig); } catch (e) {} };\n'
    '      if (document.hidden) wb(); else if (window.requestIdleCallback) requestIdleCallback(wb, { timeout: 4000 }); else setTimeout(wb, 1500); } /* v1226: the backup copy a moment later, not in the same frame */ } catch (e) {}')
open(p, "w").write(s); print("p1226 ok")
