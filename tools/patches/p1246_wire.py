"""v1246 OUR WORLD BESIDE NHALIS (p1246_ourworld.js), the Empire Origins bridge: whenever Nhalis is on the galaxy map, the world where
Empire Origins is played turns beside it (blue-green, textured, slow), with a small warm light for each Empire Origins ruler. The count
comes from the Supabase function public.eo_world_lights() (counts only, no names; anon may call it). Owner-approved idea from the
Empire Origins story doc ("our world shown on UDF's galaxy map beside Nhalis, with small lights where Empire Origins players' cities are")."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1246;", s); assert k == 1
rep('function aetMapTick(W, t, T) {', open(D + "/p1246_ourworld.js").read() + 'function aetMapTick(W, t, T) {')
rep('X.nh.position.set(nh.x, nh.y, nh.z); X.nh.userData.mat.uniforms.uT.value = t * .001;', 'X.nh.position.set(nh.x, nh.y, nh.z); try { owTick(X, nh, t); } catch (e) {} /* v1246 */ X.nh.userData.mat.uniforms.uT.value = t * .001;')
open(p, "w").write(s)
