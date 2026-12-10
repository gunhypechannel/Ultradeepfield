"""v1087 (owner: "whats up with the whole fleet inflating at the beginning, i want everything to look realistic and natural";
"iron tyrant was cut off"): nothing changes size on its own any more
* Battle screen: the fleets' size is settled on the first frame and held (it used to ease in over the first ~1.2 s while squadrons
  warped in, so the whole fleet visibly swelled), and hero bosses no longer grow from 55% to full size at the start.
* Map battles: squadrons keep one steady size (2.4x the old escort), watched or not; the camera moves in instead (v1083 eased them
  from 1.6x to 8x when you tapped Watch, which looked like inflating).
* Wide windows (a PC): a world boss is sized to the battle field's real height and kept inside it, not half off the top.
* GAME_V 1087."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1087;", s); assert k == 1
rep('function bRise(b, q) { if (!b || !(b.intro > 0) || !bHero(q.k) || !b.intro0) return 1;', 'function bRise(b, q) { return 1; /* v1087 no growing in */ if (!b || !(b.intro > 0) || !bHero(q.k) || !b.intro0) return 1;')
rep('if (!b.fitLk) b.fit = b.fit ? b.fit + (fitT - b.fit) * Math.min(1, real / 700) : fitT; if (!b.fitLk && b.intro <= 0 && T > 1.2) b.fitLk = 1;',
    'if (!b.fitLk) { b.fit = fitT; if (reps.length) b.fitLk = 1; } /* v1087 settled on the first frame, then held: no swelling while the fleets warp in */')
rep('const F0 = b.fitS || (b.fitS = { a: tgt.a, d: tgt.d }), ek = Math.min(1, real / 700); if (!b.fitLk) {',
    'const F0 = b.fitS || (b.fitS = { a: tgt.a, d: tgt.d }), ek = 1; if (!b.fitLk) {')
rep('tl ? 1e9 : H * 1.3 * (big > 1 ? 1.08 : 1)), ah = tl ? aw * .85 : aw / 2;', 'tl ? 1e9 : Math.min(H * 1.3, typeof bot === "number" ? (bot - top) * 1.8 : 1e9) * (big > 1 ? 1.08 : 1)), ah = tl ? aw * .85 : aw / 2; /* v1087 fits the field on a PC */', n=2)
rep('ctx.translate(cx, cy); ctx.rotate(Math.sin(t * .0003) * .04); if (wbk) {',
    '{ const tl0 = H > W * 1.1, ah0 = Math.min(Lc * 1.3, (bot - top) * .92); b.cyF = tl0 ? cy : clamp(cy, top + ah0 * .5, Math.max(top + ah0 * .5, bot - ah0 * .5)); } ctx.translate(cx, b.cyF); ctx.rotate(Math.sin(t * .0003) * .04); if (wbk) {')
rep('b.wbBox = { cx, cy, aw, ah }; }', 'b.wbBox = { cx, cy: b.cyF != null ? b.cyF : cy, aw, ah }; }')
rep('c.wk = (c.wk || 1.6) + ((G3 && G3.cam.cine && G3.cam.cineBattle === c ? 8 : 1.6) - (c.wk || 1.6)) * .05; /* v1083 */', 'c.wk = 2.4; /* v1087 one steady size */')
open(p, "w", encoding="utf-8").write(s); print("ok v1087")
