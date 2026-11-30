# v891: the Great Stars are on the map for the whole Choir season (not only from its harvest), and the dark galaxy: the background sky
# goes out with the Choir and comes back at the Last Light.
import sys, os
f = sys.argv[1]; s = open(f, encoding="utf-8").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
rep("const GAME_V = 890;", "const GAME_V = 891;")
R = lambda p: open(os.path.join(D, p), encoding="utf-8").read()
rep('HVB = { sec, v: hcOn(T) && hcWeek(T) >= 3 }', 'HVB = { sec, v: hcOn(T) } /* v891 the whole Choir season, so they never pop into view */')
rep('    add(new TH.Points(g, new TH.PointsMaterial({ color: 0xd6ecf5, size: 2.6, sizeAttenuation: false, map: glowTex("255,255,255", 1), transparent: true, depthWrite: false } /* v143: round stars, not square pixels */))); }',
    '    const skyP = add(new TH.Points(g, new TH.PointsMaterial({ color: 0xd6ecf5, size: 2.6, sizeAttenuation: false, map: glowTex("255,255,255", 1), transparent: true, depthWrite: false, vertexColors: true } /* v143: round stars, not square pixels */))); galSkyPrep(skyP, a, r); scene.userData.sky = skyP; /* v891 each can go out */ }')
rep('const sp = add(new TH.Sprite(additive(glowTex(rgb, .55), 0xffffff, .5))); sp.position.set(x, y, z); sp.scale.setScalar(s); }',
    'const sp = add(new TH.Sprite(additive(glowTex(rgb, .55), 0xffffff, .5))); sp.position.set(x, y, z); sp.scale.setScalar(s); (scene.userData.neb = scene.userData.neb || []).push(sp); }')
rep('function hvTick(W, t, T) { HC_TU.value = t * .001; awTick(T);', 'function hvTick(W, t, T) { HC_TU.value = t * .001; galDarkTick(W, T); /* v891 */ awTick(T);')
rep('/* the blueprint, recovered from the Sovereign\'s wreck */', R("p891_gd.js") + '/* the blueprint, recovered from the Sovereign\'s wreck */')
open(f, "w", encoding="utf-8").write(s); print("ok v891")
