"""v1348 foldables: an unfolded (nearly square) touch screen fights front to back like a phone, not left against right."""
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1348;", s); assert k == 1
i = s.index("const isFoldOpen = () =>"); assert s.count("const isFoldOpen = () =>") == 1
fn = """/* v1348 one answer to "do the fleets face each other front to back?": tall screens always; on touch screens also the nearly square ones (an unfolded foldable, whose status and task bars leave it only 1.04 times taller than wide) */
function bTall(W, H, r) { return H > W * (r || 1.05) || (MOBILE && H * 1.16 > W); }
"""
s = s[:i] + fn + s[i:]
n = 0
def sub(a, b, want):
    global s, n; c = s.count(a); assert c == want, (c, want, a); s = s.replace(a, b); n += c
sub("H > W * 1.05", "bTall(W, H)", s.count("H > W * 1.05"))
sub("H > W * 1.1", "bTall(W, H, 1.1)", s.count("H > W * 1.1"))
sub("innerHeight > innerWidth * 1.05", "bTall(innerWidth, innerHeight)", 2)
sub("W * (W < H ? .3 : .21)", "W * (bTall(W, H, 1) ? .3 : .21)", 1)
sub(": W < H; /* portrait: the sides", ": bTall(W, H, 1); /* portrait: the sides", 1)
sub("(W < H ? 1.25 : 1)", "(bTall(W, H, 1) ? 1.25 : 1)", 1)
sub("x = W < H || aw > W * .6", "x = bTall(W, H, 1) || aw > W * .6", 1)
sub("function bt40Sh(b, W, H) { return !!b && W > H * 1.05", "function bt40Sh(b, W, H) { return !!b && W > H * 1.05 && !bTall(W, H)", 1)
# on the nearly square screens each side keeps one heading (the lower fleet to the right, the upper to the left), flagships too
sub("face: vert ? null : (isLow ? 1 : -1)", "face: vert ? (H < W * 1.3 ? (isLow ? -1 : 1) : null) : (isLow ? 1 : -1)", 1)
sub("if (e.fa == null) e.fa = foeW", "if (b.l25 && b.l25.vert && !b.l25.bad && H < W * 1.3) e.fa = b.l25.low === sd ? -1 : 1; if (e.fa == null) e.fa = foeW", 1)
# a fight that settled by the clock on slow first frames never got its formation (live since v1325)
sub("if (!b.lastP.length || (b.stF || 0) < 4) return;", "if (!b.lastP.length || (b.stF || 0) < 4 && !b.setl) return;", 1)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1348 ok", n)
