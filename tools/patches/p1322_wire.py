"""v1322 filmic set effects from video sprite sheets (vf1_sheets.js). Owner: "ultra dynamic and highly visually engaging special effects"
for set gear. Six 4x4 RGBA sprite sheets made with Higgsfield AI video (Kling 4.5), docs/art/fx/fx_{flame,frost,smoke,arc,sand,holo}.webp,
become real effects on the set hull on top of v1320/v1321's clean pass: flame tongues standing on the hull's upper silhouette (and a flame
wake from the engines at 6/8 pieces), frost crystals blooming on the rim (a crystallize burst on completion and on hits), void smoke wisps
peeling off and rising, electric arcs jumping between hot points, a sand stream spiralling round the long axis, holo panels flickering in
near the hull. Tinted once into each set's colours (luminance kept, never white), mip levels, cross-faded frames; Locker (projected model
silhouette), Flagship tab / Set Book hero, battle (fewer instances) and the map's nearest one or two flagships (GPU billboards, shared
mip-mapped textures). Lazy loading; weak / memory-tier / GPU-safe devices keep the v1321 procedural look. Every capability kept."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1322;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/vf1_sheets.js").read() + mk)
open(p, "w").write(s); print("p1322 ok")
