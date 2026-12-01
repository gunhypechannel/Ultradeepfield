"""v935: the Titans move (p935_titan.js: every form's body animated on the map and in battle, with wind-up and strike poses that lunge
at the fleet when its moves fire); Anima moves (p935_an.js: the judge sways and attacks from his eye, the beast prowls, lunges and
screams with its jaw dropping open); the Iron Tyrant's claw back to its size before v791."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 934;", "const GAME_V = 935;")
# the Titans' rigs and their battle drawing go after the super bosses' move code (MON_WAVE, BMV and the battle frames are declared above)
rep("function bShDraw(", R("p935_titan.js").rstrip("\n") + "\n" + R("p935_an.js").rstrip("\n") + "\nfunction bShDraw(")
rep("if (art) { ctx.save(); ctx.translate(cx, cy); ctx.scale(-1, 1); ctx.drawImage(art, -Lr, -Lr / 2, Lr * 2, Lr); ctx.restore(); }",
    "if (!dying && q.role === \"station\" && PN_M[q.k] && pnStaDraw(ctx, b, q, i, cx, cy, Lr, T, real)) {} /* v935 the Titan moves */ else if (art) { ctx.save(); ctx.translate(cx, cy); ctx.scale(-1, 1); ctx.drawImage(art, -Lr, -Lr / 2, Lr * 2, Lr); ctx.restore(); }")
# Anima: where each form's painting is, so its jaw can be cut from it; the moves start at his eye or the beast's maw
rep("const P = place(fA), Q = fB ? place(fB) : null, L = mix > 0 ? Q : P;", "const P = place(fA), Q = fB ? place(fB) : null, L = mix > 0 ? Q : P; A.pl = [[fA, P, 1 - mix], [fB, Q, mix]]; A.fade = fade; /* v935 */")
rep("b.scC = src ? { x: src.x, y: src.y } : { x: W / 2, y: H * .26 };", "const asr = b.anb && b.anb.src; b.scC = src ? { x: src.x, y: src.y } : asr ? { x: asr.x, y: asr.y } : { x: W / 2, y: H * .26 }; /* v935 his eye, the beast's maw */")
# the Iron Tyrant's claw as it was before v791 (owner: "His claw looks oversized when before it looked better")
rep("arm.position.set(15.8, -2.2, 0); arm.scale.setScalar(2.3); arm.rotation.z = -.75;", "arm.position.set(15.5, -.6, 0); arm.scale.setScalar(1.7); arm.rotation.z = -.62; /* v935 back to its size before v791 */")
open(p, "w", encoding="utf-8").write(s); print("ok")
