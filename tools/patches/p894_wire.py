# v894: the Rim Lanterns in play: the Lantern Watch, Lantern light (Rim fleets fly faster) and the Rekindling after the Last Light.
import sys, os
f = sys.argv[1]; s = open(f, encoding="utf-8").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
rep("const GAME_V = 893;", "const GAME_V = 894;")
R = lambda p: open(os.path.join(D, p), encoding="utf-8").read()
rep("function binState(i, T) { T = T || now(); const D = typeof galDarkT === \"function\" ? galDarkT(T) : 0, k = clamp((.3 + i * .11 - D) / .06, 0, 1);",
    "function binState(i, T) { T = T || now(); const D = typeof galDarkT === \"function\" ? galDarkT(T) - lnHold(i, T) : 0, k = binK(i, T); /* v894 the watch holds it */")
rep("v = clamp(.1 * wk + .32 * dk / 12 + .14 * ark, 0, .84) * (1 - .3 * hcLight()); }", "v = clamp(.1 * wk + .32 * dk / 12 + .14 * ark, 0, .84) * (1 - .3 * hcLight()); v = Math.max(0, v - lnRelief(T)); /* v894 the Lantern Watch */ }")
rep("const k = clamp((.3 + i * .11 - D) / .06, 0, 1); b.gdk = k;", "const k = clamp((.3 + i * .11 + lnHold(i, T) - D) / .06, 0, 1); b.gdk = k;")
rep('<button class="btn amber wide" data-act="binGo" data-i="${i}">◎ Look at it</button>', '${lnCardHTML(i)}<button class="btn amber wide" data-act="binGo" data-i="${i}">◎ Look at it</button>')
rep("try { binTick(W, b, t); } catch (e) {} /* v892 */", "try { binTick(W, b, t); lnMapTick(W, b, W.binaries.indexOf(b), t); } catch (e) {} /* v892, v894 */")
rep("+ capSpdNow() /* v647 */ : 1)", "+ capSpdNow() /* v647 */ + lnSpd(from) /* v894 Lantern light */ : 1)")
rep('  binSun: d => openSheet({ type: "binsun", i: +d.i }),', '  binSun: d => openSheet({ type: "binsun", i: +d.i }), lnWatch: d => act(() => { if (canPlay()) lnWatch(+d.i); }), lnRek: d => act(() => { if (canPlay()) lnRekindle(+d.i); }), /* v894 */')
rep('/* the blueprint, recovered from the Sovereign\'s wreck */', R("p894_ln.js") + '/* the blueprint, recovered from the Sovereign\'s wreck */')
open(f, "w", encoding="utf-8").write(s); print("ok v894")
