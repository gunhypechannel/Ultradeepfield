"""v1030 (wip): the Chronicle voiced — Advisor narration across the PM film and the ten chapters, the scout scene, torn textured debris, Lantern/fleet transmissions heard in-game (p1030_story.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1029;", "const GAME_V = 1030;")
rep('advLog(`📡 ${who}: ${l}`, "news"); toast(`📡 ${who} on the Lantern channel`, "win"); }', 'advLog(`📡 ${who}: ${l}`, "news"); toast(`📡 ${who} on the Lantern channel`, "win"); try { if (chrVo(l)) speak(l); } catch (e) {} }')
js = open(os.path.join(D, "p1030_story.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
css = "#chr .fmdev .advz{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,86vw);padding:18px 20px;border:1px solid rgba(255,120,100,.55);background:rgba(20,6,6,.72);box-shadow:0 0 40px rgba(255,80,60,.25)}\n#chr .fmdev .advz .hd{position:static;color:#ff9a88;letter-spacing:.18em;margin-bottom:10px}\n.fmcard .fmwk{margin-top:4px;align-self:flex-start;padding:5px 10px;border-radius:999px;border:1px solid rgba(226,196,138,.4);background:rgba(226,196,138,.08);color:#e2c48a;font:600 11.5px system-ui}\n#chr .fmdev .advz .fr.big{position:static;color:#ffe0d8;text-shadow:0 0 14px rgba(255,90,70,.5);font-size:14px}\n"
rep("#chr .fmdev.on{opacity:1}\n", "#chr .fmdev.on{opacity:1}\n" + css)
open(p, "w", encoding="utf-8").write(s); print("ok")
