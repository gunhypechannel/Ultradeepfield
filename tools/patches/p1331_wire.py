"""v1331 one rarity scale: every card shows FS_TIER's name and colour, with rarity filters and sorting (tools/patches/ra1_rarity.js)."""
import os, re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1331;", s); assert k == 1
rep('<small>${c ? AN_RAR[L + 1] : "Eternal"}</small>', '<small>${c ? AN_RAR[L + 1] : AN_RAR[5]}</small>')
rep("${own ? `${LKR_N[D[3]]} · tap to use`", "${own ? `Yours · tap to use`") if s.count("${own ? `${LKR_N[D[3]]} · tap to use`") else rep("own ? `${LKR_N[D[3]]} · tap to use` : `🔒 ${LKR_N[D[3]]} · Rare and Void Caches`", "own ? `Yours · tap to use` : `🔒 Rare and Void Caches`")
M = "\nsetTimeout(() => boot((window.claude && window.claude.hot"; assert s.count(M) == 1
s = s.replace(M, "\n" + open(os.path.join(D, "ra1_rarity.js"), encoding="utf-8").read() + M); open(p, "w", encoding="utf-8", newline="").write(s); print("p1331 ok")
