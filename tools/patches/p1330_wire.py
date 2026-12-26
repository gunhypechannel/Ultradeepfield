"""v1330 small visual fixes: a Titan's escorts sized for their new models; Hive units larger on a phone; the Starhive drone ring larger and
clearer; the set emblem behind the flagship (Locker, Flagship tab) bright enough to see."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1330;", s); assert k == 1
rep("e.s *= .5; e.w *= .5; if (P.vert) {", "const ek = P.vert ? .95 : .72; e.s *= ek; e.w *= ek; /* v1330 */ if (P.vert) {")
rep("e.x = W * (.5 + sd * .37); e.y = lowS ? top + fh * (.1 + .12 * row)", "e.x = W * (.5 + sd * (W < H * .6 ? .39 : .37)); e.y = lowS ? top + fh * (.1 + .12 * row)")
# Hive packs on a phone: up to a third larger, within the slot's own spacing
rep("  b.scr25 = scr; }", "  b.scr25 = scr; }\nconst BT30_HIVE = { drone: 1.38, spitter: 1.38, brute: 1.3, lord: 1.3 };\n{ const p0 = bt25Plan; bt25Plan = function (b, scr, Q, W, H, top, bot) { const P = p0.apply(this, arguments); try { if (P && P.vert && W < H * .6) { const L = []; for (const i in P.u) { const e = P.u[i]; if (BT30_HIVE[Q[i].k] && !e.hv) { e.hv = 1; L.push([e, BT30_HIVE[Q[i].k]]); } } if (L.length && L.length <= 4) for (const [e, k] of L) { e.s *= k; if (e.w) e.w *= k; } } } catch (e) {} return P; }; }")
rep('w = Math.min(L * (dr ? 2.2 : 2.1), vf2Cap(ds)), h = w * (dr ? .46 : .42)', 'w = Math.min(L * (dr ? 2.65 : 2.1), vf2Cap(ds) * (dr ? 1.25 : 1)), h = w * (dr ? .56 : .42) /* v1330 the swarm larger */')
rep('(dr ? .68 : .55) * a0, false); }', '(dr ? .92 : .55) * a0, false); }')
rep('x.globalAlpha = .07; x.drawImage(c, W / 2 - R', 'x.globalAlpha = .34 /* v1330 */; x.drawImage(c, W / 2 - R')
rep('x.globalAlpha = .08; x.drawImage(c, cx - R', 'x.globalAlpha = .62 /* v1330 */; x.drawImage(c, cx - R')
# in a battle, the ships themselves are painted before a Titan's (or beast's) dozens of animation frames, so no hull waits as a white shape or a haze
rep('queueArt({ isConnected: true }, () => shipArt(k, accent, view), () => {}); }', 'queueArt({ isConnected: true }, () => shipArt(k, accent, view), () => {}); if (battle && view === "side" && ART_Q.length > 1 && !/~[fp]\\d/.test(accent)) { const it = ART_Q.pop(); let i = 0; while (i < ART_Q.length && ART_Q[i].hull) i++; it.hull = 1; ART_Q.splice(i, 0, it); } /* v1330 */ }')
rep("{ const sd = n % 2 ? 1 : -1, row = n >> 1;", "{ const sd = n % 2 ? 1 : -1, row = n >> 1; /* v1330 clear of the Back and Log buttons */")if 0 else None
rep("e.y = lowS ? top + fh * (.1 + .12 * row)", "e.y = lowS ? top + fh * ((W < H * .6 ? .19 : .1) + .12 * row)")
rep("bp = .24;", "bp = .13 /* v1330 */;")
open(p, "w").write(s); print("p1330 ok")
