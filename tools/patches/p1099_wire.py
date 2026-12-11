"""v1099 Anima's Meshy models, remade (owner: "missing the detail on his face, it gets washed out ... and gets blobbed up").
The v910 game files had been cut from the 1.5-1.7M-vertex Meshy exports to 60k triangles by a script that merged across the texture's
seams; Meshy's texture is thousands of small islands, so his face (and much of his body) came out scrambled, with holes. Both forms are
remade from the owner's raw exports with gltfpack (seams kept, positions quantized): desktop ~240-275k triangles, 2048 colour and normal
maps (docs/models/anima_*.glb, 8.6/10 MB); phones ~110-120k triangles, 2048 colour, 1024 normal (docs/models/m/, 4.6/5.5 MB).
The glow that lit him from within (emissive = his texture x1.4) is halved to x0.7, so the shading of his face reads. His battles keep his
paintings. GAME_V 1099 (the files load with ?h=GAME_V, so every device fetches the new ones)."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1099;", s); assert k == 1
rep("mt.emissiveIntensity = 1.4; } mt.needsUpdate = true;", "mt.emissiveIntensity = .7; } mt.needsUpdate = true;")
open(p, "w", encoding="utf-8").write(s); print("ok v1099")
