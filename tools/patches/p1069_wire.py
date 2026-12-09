"""v1069 (owner: "Do it all for me"):
* The Event Horizon Wyrm's gravity well really pulls: every 14 seconds, for about four and a half, your ships drift slowly toward
  its maw (up to an eighth of the way, easing in and out), then settle back into their line; the light streams follow them.
* The Omen card's painting is brighter on dark omens (a lighter vignette and a gentle lift on the picture itself).
* GAME_V 1069."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1069;", s); assert k == 1
rep("try { bFitAll(b, scr, W, H); } catch (e) {} /* v1047 */", "try { bFitAll(b, scr, W, H); } catch (e) {} /* v1047 */ try { wymPull(b, scr, Q); } catch (e) {} /* v1069 */")
rep("const cyc = (t % 14000) / 14000, pu = cyc < .32 ? Math.sin(cyc / .32 * Math.PI) : 0;", "const pu = b.wymPu || 0; /* v1069 the same pull that moves the ships */")
rep(".omhi { position: absolute; inset: -6%; background: center / cover no-repeat; animation: omkb 46s ease-in-out infinite alternate; }",
    ".omhi { position: absolute; inset: -6%; background: center / cover no-repeat; animation: omkb 46s ease-in-out infinite alternate; filter: brightness(1.22) saturate(1.12) contrast(1.04); }")
rep("radial-gradient(ellipse at 50% 35%, transparent 45%, rgba(3,4,10,.35) 82%), linear-gradient(transparent 48%, rgba(3,4,10,.9))",
    "radial-gradient(ellipse at 50% 35%, transparent 55%, rgba(3,4,10,.25) 88%), linear-gradient(transparent 55%, rgba(3,4,10,.86))")
JS = r"""/* v1069 the Event Horizon Wyrm's pull moves the fleet: a slow drift toward its maw every 14 seconds, then back into line */
function wymPull(b, scr, Q) { if (!b.r || b.r.wb !== "wym" || WBR.key !== "wym" || !WBR.mouth || !b.wbBox || b.done) { b.wymPu = 0; return; }
  const t = performance.now(), cyc = (t % 14000) / 14000, pu = reduced ? 0 : cyc < .32 ? Math.sin(cyc / .32 * Math.PI) : 0, hp = WBR.hp != null ? WBR.hp : 1; b.wymPu = hp > 0 ? pu : 0; if (!(b.wymPu > .001)) return;
  const bx = b.wbBox, mx = bx.cx + (WBR.mouth.u - .5) * bx.aw, my = bx.cy + (WBR.mouth.v - .5) * bx.ah, k = .125 * b.wymPu * (hp <= .25 ? 1.3 : hp <= .5 ? 1.15 : 1);
  Q.forEach((q, i) => { if (!q || q.side === b.superSide || !scr[i] || !(b.n[i] > 0)) return; const p = scr[i]; scr[i] = Object.assign({}, p, { x: p.x + (mx - p.x) * k, y: p.y + (my - p.y) * k }); }); }
"""
anchor = "function ttnFx(ctx, b, scr, Q, W, H, t, d, lo) {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)
open(p, "w", encoding="utf-8").write(s)
print("ok")
