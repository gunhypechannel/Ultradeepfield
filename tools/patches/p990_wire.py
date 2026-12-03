"""v990: the elemental effects kept smooth on slow phones, given element sounds and vibration (p990_efxtune.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 989;", "const GAME_V = 990;")
rep('${tglRow("voiceToggle", VOICE.on, "Advisor voice")}', '${tglRow("voiceToggle", VOICE.on, "Advisor voice")}${navigator.vibrate ? tglRow("hapToggle", EFXH.on, "Vibration on heavy hits") : ""}')
rep("  voiceToggle: () => { VOICE.on = !VOICE.on;", '  hapToggle: () => { EFXH.on = !EFXH.on; try { localStorage.setItem("void.hap", EFXH.on ? "1" : "0"); } catch (e) {} if (EFXH.on) try { navigator.vibrate(30); } catch (e) {} renderSheet(); }, /* v990 */\n  voiceToggle: () => { VOICE.on = !VOICE.on;')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p990_efxtune.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
