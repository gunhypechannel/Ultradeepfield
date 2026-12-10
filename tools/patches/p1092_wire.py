"""v1092 (owner: "i asked over and over not to used the elemental meshy models, what the hell are they doing in the game?")
* The five Elementals (ice, fire, light, storm, nature) and the Wyrm never wear the Meshy models again: v923 took the models off every boss
  but missed these six in its list, so the Convergence still skinned them. They are on their code-built bodies everywhere (map, battle,
  reels), and their model files are never even downloaded.
* GAME_V 1092."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1092;", s); assert k == 1
rep('"khezaroth", "kraken", "leviathan"]) delete BOSS_GLB[k];', '"khezaroth", "kraken", "leviathan", "wyrm", "el_ice", "el_fire", "el_light", "el_storm", "el_nature"]) delete BOSS_GLB[k];')
open(p, "w", encoding="utf-8").write(s); print("ok v1092")
