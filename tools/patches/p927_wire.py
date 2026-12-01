"""v927: only Anima fills the battle field. The Titans stand smaller, in open space (an oval vignette around the body instead of the
full-screen backdrop), and ships before them are drawn nearer their normal size. Owner: "No only anima should be that big and the others
should be smaller"."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 926;", "const GAME_V = 927;")
rep('function pnImg(art, wide, dir) { const f = art + (wide ? "_w" : ""), o = PN_BIMG[f];',
    'function pnImg(art, wide, dir, soft) { const f = art + (wide ? "_w" : ""), key = f + (soft ? "|s" : ""), o = PN_BIMG[key];')
rep('const O = PN_BIMG[f] = { c: null }, im = new Image();', 'const O = PN_BIMG[key] = { c: null }, im = new Image();')
rep('''x.globalCompositeOperation = "destination-in";
    const g = x.createLinearGradient(0, 0, 0, c.height);''', '''x.globalCompositeOperation = "destination-in";
    if (soft) { /* v927: an oval vignette around the Titan's body, so it stands in open space */ const fx = soft[0] * c.width, fy = soft[1] * c.height, M = Math.max(c.width, c.height), R = M * .5; x.save(); x.translate(fx, fy); x.scale(c.width / M, c.height / M);
      const r = x.createRadialGradient(0, 0, R * .3, 0, 0, R * .95); r.addColorStop(0, "#000"); r.addColorStop(.55, "rgba(0,0,0,.75)"); r.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = r; x.fillRect(-R * 3, -R * 3, R * 6, R * 6); x.restore(); O.c = c; return; }
    const g = x.createLinearGradient(0, 0, 0, c.height);''')
rep('''  const port = H > W * 1.05, img = pnImg(F[0], !port && (!F[5] || F[6]), F[5]), m0 = Math.min(W, H);''',
    '''  const port = H > W * 1.05, big = !!F[5] /* v927: only Anima fills the field; the Titans stand smaller, in space */, img = pnImg(F[0], !port && (!F[5] || F[6]), F[5], big ? null : F[1]), m0 = Math.min(W, H);''')
rep('''  const h = Math.max(port ? H * .9 : H * 1.02, W * 1.02 / ar) * br, w = h * ar, fy = H * (port ? .27 : .3);
  const cx = clamp(W / 2 + (.5 - fp[0]) * w, W - w / 2, w / 2), cy = fy + (.5 - fp[1]) * h + Math.sin(t * .00017) * m0 * .006 + A.lean * m0 * .015;''',
    '''  let h, w, cx, cy; const bob = Math.sin(t * .00017) * m0 * .006 + A.lean * m0 * .015;
  if (big) { h = Math.max(port ? H * .9 : H * 1.02, W * 1.02 / ar) * br; w = h * ar; const fy = H * (port ? .27 : .3); cx = clamp(W / 2 + (.5 - fp[0]) * w, W - w / 2, w / 2); cy = fy + (.5 - fp[1]) * h + bob; }
  else { h = Math.min(port ? H * .5 : H * .66, (port ? W * 1.15 : W * .72) / ar) * br; w = h * ar; cx = W / 2 + (.5 - F[1][0]) * w; cx = clamp(cx, Math.min(w / 2, W - w / 2), Math.max(w / 2, W - w / 2)); cy = H * (port ? .27 : .32) + (.5 - F[1][1]) * h + bob; }''')
rep("return q.side === b.Q[b.pnb.i].side ? .62 : .5; /* v926 small before a Titan */",
    "return PN_FX[b.Q[b.pnb.i].k][5] ? (q.side === b.Q[b.pnb.i].side ? .62 : .5) : (q.side === b.Q[b.pnb.i].side ? .8 : .7); /* v927: small before Anima, nearer normal before the smaller Titans */")
open(p, "w", encoding="utf-8").write(s); print("ok")
