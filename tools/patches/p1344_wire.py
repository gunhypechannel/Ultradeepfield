"""v1344 YouTube's own captions stay off when a film starts (v1343 sent one early request, which YouTube sometimes missed)."""
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
def r(a, b):
    global s
    assert s.count(a) == 1, a[:60]; s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1344;", s); assert k == 1
r('''const off = () => { if (FLP.w === w) cmd("unloadModule", "captions"); }; off(); setTimeout(off, 700); }''',
  '''const off = () => { if (FLP.w === w) { cmd("setOption", "captions", "track", {}); cmd("unloadModule", "captions"); } }; ccOff = off; ccT = Date.now(); [0, 300, 700, 1200, 2000, 3000, 4500].forEach(t => setTimeout(off, t)); }
    if (d.event === "onApiChange" && ccOff && Date.now() - ccT < 6000) ccOff();''')
r("let heard = 0, cc = 0, iv = 0;", "let heard = 0, cc = 0, ccOff = null, ccT = 0, iv = 0;")
r('''cmd("addEventListener", "onStateChange");''', '''cmd("addEventListener", "onStateChange"); cmd("addEventListener", "onApiChange");''')
open(p, "w", encoding="utf-8", newline="").write(s); print("p1344 ok")
