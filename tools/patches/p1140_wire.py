"""v1140 monsters: sharper, and smaller on a computer (owner: "we need ... more sharper looking monsters, they start to look a little fuzzy";
"monsters can be a bit smaller on pc, they are bigger than bosses, super bosses, titans etc").
* On a computer screen a hunt monster was sized by the screen's width: on a wide monitor it filled about 80% of it, bigger than any boss,
  and its battle sprite (640 px) was stretched to over 1,200 px, so it looked soft. Now a monster is at most about 45% of a wide
  screen's width.
* Monster sprites bake at 896 px instead of 640 (with a little less supersampling, so baking costs about the same), sharp at that size on
  a computer and on a large phone such as the Fold. Weaker phones keep the lighter sprites.
* Faster opening: the game now opens from the copy on your device straight away and checks for a newer one in the background (it used to
  wait for the server on every open, and re-ask about every picture). When a newer version is live the "Update now" bar still appears;
  tapping it loads the new version from the server. The service worker side of this is in main's docs/sw.js (tools/qa swpatch).
GAME_V 1140."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1140;", s); assert k == 1
rep('  return L; }; /* v933 a Titan may stand as tall as a world boss */',
    '  if (MON[k] && !MOBILE && innerWidth > innerHeight * 1.2) L = Math.min(L, W * .45 / (DRAWK[k] || 2)); /* v1140 a monster stays smaller than a boss on a wide computer screen */\n  return L; }; /* v933 a Titan may stand as tall as a world boss */')
rep('grand && k === "worldbreaker" && !MOBILE ? 1024 /* v738 sharp on a computer screen */ : 640) : WEAK ? 352 : 448, H = W / 2, ss = hero ? SSAA : WEAK ? 1.25 : 1.5;',
    'grand && k === "worldbreaker" && !MOBILE ? 1024 /* v738 sharp on a computer screen */ : grand && MON[k] ? 896 /* v1140 sharp monsters */ : 640) : WEAK ? 352 : 448, H = W / 2, ss = hero ? SSAA : WEAK ? 1.25 : grand && MON[k] && !WEAK ? 1.25 : 1.5;')
rep('setTimeout(() => location.reload(), 400); }; document.body.appendChild(b); }', 'setTimeout(() => location.replace(location.pathname + "?u=" + v + location.hash), 400); }; document.body.appendChild(b); } /* v1140 ?u= asks the service worker for the server copy */')
rep('const GAME_V = 1140;', 'const GAME_V = 1140;\ntry { if (/[?&]u=\\d+/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash); } catch (e) {} /* v1140 */')
open(p, "w", encoding="utf-8").write(s)
print("p1140 ok")
