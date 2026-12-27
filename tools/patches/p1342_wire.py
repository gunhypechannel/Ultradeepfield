"""v1342 the new story films in the Cinematic Chronicle (fl1_films.js): recap, trailer, four bridge films; chapters 1 to 5 play the remasters."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1342;", s); assert k == 1
def rep(a, b):
    global s; assert s.count(a) == 1, a[:70]; s = s.replace(a, b)
rep("S.fmSeen = S.fmSeen || {}; for (const f of fmLib()) {", "S.fmSeen = S.fmSeen || {}; const nw = []; for (const f of fmLib()) {")
rep("`, \"news\"); toast(`🎬 New film in the Archives: ${f.n}`, \"win\"); } } catch (e) {} }", "`, \"news\"); nw.push(f.n); } if (nw.length) toast(nw.length > 1 ? `🎬 ${nw.length} new films in the Archives` : `🎬 New film in the Archives: ${nw[0]}`, \"win\"); } catch (e) {} }")
a = "/* ---------- v1337 event cutscenes:"; assert s.count(a) == 1
i = s.index(a); s = s[:i] + open(os.path.join(D, "fl1_films.js"), encoding="utf-8").read() + s[i:]
open(p, "w", encoding="utf-8", newline="").write(s); print("p1342 ok")
