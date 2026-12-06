"""v1039: battles held in one fixed, pulled-back shot with a layout that is set once and kept; grander Titans; steadier frame rate
(owner: "just set one camera angle and stay the pulled back where everything is in frame", "make sure every battle is fixed in this
pulled back framed and everything should fill most of the screen neatly", "the game is super glitchy in battle simulation ... stable
60 fps", "all the new titan bosses are small and should be larger and more grand in scale")."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1039;", s); assert k == 1
# 1. the camera: one fixed wide shot of the whole field (no punch-ins, no director moves); the player can still pinch and drag, and a
#    double tap comes back to it
rep('if (vw.mode === "auto") { if (b.cine) try { cineDirect(b, t, T, W, H); } catch (e) {} /* v678 the director */ const fo = b.focus && t < b.focus.until ? b.focus : null; vw.ts = fo ? fo.s : 1; vw.tx = fo ? fo.x : .5; vw.ty = fo ? fo.y : .5;',
    'if (vw.mode === "auto") { vw.ts = 1; vw.tx = .5; vw.ty = .5; /* v1039 one fixed, pulled-back shot: the whole field in frame for the whole fight */')
rep("b.shake = Math.min(b.shake || 0, 16) * .93;", "b.shake = Math.min(b.shake || 0, 6) * .9; /* v1039 a light tremor at most: the frame stays put */")
# 2. the layout is set once: sizes come from the forces at the start, not from what is left alive, so nothing grows, shrinks or reshuffles
#    as ships die (the formations only move as the ships really move)
rep("b.jitA += (clamp((alive - 16) / 24, 0, 1) - b.jitA) * Math.min(1, real / 1500);", "b.jitA += (clamp(((b.al0 || alive) - 16) / 24, 0, 1) - b.jitA) * Math.min(1, real / 1500);")
rep("const crowd = clamp(Math.sqrt(22 / Math.max(22, alive)), .46, .92), fitOf = sd => (b.fitS && b.fitS[sd]) || b.fit || crowd, zy = (bot - top) * (alive > 30 ? .27 : .14), busy = alive > 30;",
    "if (b.al0 == null && alive) b.al0 = alive; const alive0 = b.al0 || alive; /* v1039 sized from the forces at the start */ const crowd = clamp(Math.sqrt(22 / Math.max(22, alive0)), .46, .92), fitOf = sd => (b.fitS && b.fitS[sd]) || b.fit || crowd, zy = (bot - top) * (alive0 > 30 ? .27 : .14), busy = alive0 > 30;")
rep("b.fit = b.fit ? b.fit + (fitT - b.fit) * Math.min(1, real / 700) : fitT;", "if (!b.fitLk) b.fit = b.fit ? b.fit + (fitT - b.fit) * Math.min(1, real / 700) : fitT; if (!b.fitLk && b.intro <= 0 && T > 1.2) b.fitLk = 1; /* v1039 then held */")
rep("const F0 = b.fitS || (b.fitS = { a: tgt.a, d: tgt.d }), ek = Math.min(1, real / 700); F0.a += (tgt.a - F0.a) * ek; F0.d += (tgt.d - F0.d) * ek; }",
    "const F0 = b.fitS || (b.fitS = { a: tgt.a, d: tgt.d }), ek = Math.min(1, real / 700); if (!b.fitLk) { F0.a += (tgt.a - F0.a) * ek; F0.d += (tgt.d - F0.d) * ek; } }")
# 3. the Titans, grand: about a third more of the field's height, and the full width on a phone
rep('const Lw = Wd * .92 / (2 * F.fx), Lh = Hd * (q.k === "pn_shvf" ? .52 : q.k === "pn_ves" ? .46 : q.k === "pn_ifx" || q.k === "pn_ifxf" ? .49 : .38) / F.fy;',
    'const Lw = Wd * (Hd > Wd ? .96 : 1) / (2 * F.fx), Lh = Hd * (Hd > Wd ? .88 : 1.08) * (q.k === "pn_shvf" ? .64 : q.k === "pn_ves" ? .58 : q.k === "pn_ifx" || q.k === "pn_ifxf" ? .62 : .52) / F.fy; /* v1039 grander: on a phone the full width, on a computer more of the height */')
# 4. a steady frame rate: start at a resolution the screen can hold for the size of the fight, step down only in the first seconds
#    (a resize mid-fight rebuilds the backdrop and every cached layer: a visible hitch), and never climb back once a battle has
#    needed to step down (the climbing back and stepping down again was a hitch every few seconds)
rep("if (!b.qs) b.qs = Math.min(window.devicePixelRatio || 1, WEAK ? 1.5 : IOS ? (b.Q.length > 20 ? 1.5 : 2) : MOBILE ? 2 : 2.5);",
    "if (!b.qs) b.qs = Math.min(window.devicePixelRatio || 1, WEAK ? 1.5 : IOS ? (b.Q.length > 20 ? 1.5 : 2) : MOBILE ? (b.Q.length > 24 ? 1.75 : 2) : (b.Q.length > 24 ? 1.5 : 2)); /* v1039 */")
rep("if (b.fc > 8 && b.fms > 800 && b.ft > 19) {", "if (b.fc > 8 && b.fms > 800 && b.ft > 19 && (b.tier < 2 || (b.simT || 0) < 8)) { b.dn = 1;")
rep("else if (b.fms > 5000 && b.ft < 13.5) {", "else if (!b.dn && b.fms > 5000 && b.ft < 13.5) {")
# 5. the Leviathan circles well outside the Architects' wall (owner: "leviathan should be more back so that his head does not poke through
#    the wall"): its body ring stood only 30 out from the wall, and its coils drift in and out by more than that; now 90 out, and its head
#    waits further back until the breach (when it is meant to come through)
rep("let a = X.aB - TAU, r = X.R + 90, y = 40, sc = 0;", "let a = X.aB - TAU, r = X.R + 150, y = 40, sc = 0;")
rep("r = X.R + 90 + (X.rB - X.R - 90) * k;", "r = X.R + 150 + (X.rB - X.R - 150) * k;")
rep("if (X.b.N) { const R0 = X.R + 60; X.b.ring = { R0, Rh: r, a, y: 30, yh: y, k: sc,", "if (X.b.N) { const R0 = X.R + 120; X.b.ring = { R0, Rh: r, a, y: 30, yh: y, k: sc,")
rep("if (X.b.N) { const R0 = X.R + 60; X.b.ring = { R0, Rh: r, a, y: 30 - 300 * sink,", "if (X.b.N) { const R0 = X.R + 120; X.b.ring = { R0, Rh: r, a, y: 30 - 300 * sink,")
rep("if (B.N) { const R0 = O.RW + 70; B.ring = { R0, Rh: R0, a, y: 26, yh: 30, k: 1,", "if (B.N) { const R0 = O.RW + 110; B.ring = { R0, Rh: R0, a, y: 26, yh: 30, k: 1,")
# 6. the formations fill the field (owner: "i want them to take up more of the screen, to much blank space"): the fleets are sized to
#    cover about 60% of the open field (was 42-44%), each side about two thirds of its half (was a half)
rep("const fitT = A0 ? clamp(crowd * Math.sqrt((W * .88 * (bot - top)) * (busy ? .44 : .42) / A0), .4, 1.85) : crowd;",
    "const fitT = A0 ? clamp(crowd * Math.sqrt((W * .88 * (bot - top)) * (busy ? .6 : .58) / A0), .4, 2.3) : crowd; /* v1039 */")
rep("const half = W * .88 * (bot - top) * .5 * (busy ? .52 : .5), fs = sd => Ar[sd] ? clamp(fitOf(sd) * Math.sqrt(half / Ar[sd]), .35, 2.4) : null",
    "const half = W * .88 * (bot - top) * .5 * (busy ? .68 : .66), fs = sd => Ar[sd] ? clamp(fitOf(sd) * Math.sqrt(half / Ar[sd]), .35, 2.8) : null")
# 7. the hunt's "next" countdown looked only 14 weeks ahead and, finding nothing, showed every boss as rising in 7 days (owner: "why does it
#    say we are gonna have all 5 titans on the map in 7 days? there is only ever supposed to be one at a time"): the schedule itself is one
#    at a time; the countdown now looks two years ahead, so each boss shows its own real date
rep("const wbNext = (k, T = now()) => { const c = wbCycOf(k, T); for (let i = 0; i < 14; i++) {", "const wbNext = (k, T = now()) => { const c = wbCycOf(k, T); for (let i = 0; i < 110; i++) {")
# 8. a boss shown on the map by the Boss Lab's preview is only a picture on this device: attacking it sent a real fleet at a boss that was
#    not really there (owner: "leviathan fight is broken when i attack him", "maybe a battle lab glitched since i started to watch that
#    event?"). The preview now says so instead of launching
rep('if (!wbOn(key)) return toast(`The ${D.n} is away until the next hunt.`, "warn");',
    'if (G.wbShow && (() => { const w = wbWin(key, wbCycOf(key, now())); return !(w && now() >= w[0] && now() < w[1]); })()) return toast(`This ${D.n} is the Boss Lab preview, shown on this device only, so it can\'t be attacked. Watch its fight from the Boss Lab\'s battle test.`, "warn"); if (!wbOn(key)) return toast(`The ${D.n} is away until the next hunt.`, "warn");')
# 9. bosses drawn larger, and the fleets in front of them (owner: "Draw the bosses larger and the fleet on top of them?"): a boss side may
#    now grow to 3.2x the fleet's scale (was 2.2x), and bosses and stations are drawn first, behind every squadron
rep('tgt = { a: boss("a") ? Math.min(ta || com, com * 2.2) : com, d: boss("d") ? Math.min(td || com, com * 2.2) : com };',
    'tgt = { a: boss("a") ? Math.min((ta || com) * 1.35, com * 3.2) : com, d: boss("d") ? Math.min((td || com) * 1.35, com * 3.2) : com }; /* v1039 */')
rep("if (!b.ord) b.ord = Q.map((q, i) => i).sort((i, j) => b.z[i] - b.z[j]);",
    "if (!b.ord) { const bk = i => { const q = Q[i]; return BOSSK[q.k] || q.role === \"station\" || q.k === \"worldbreaker\" || (MON[q.k] && bBig(q.k)) ? 1 : 0; }; b.ord = Q.map((q, i) => i).sort((i, j) => (bk(j) - bk(i)) || (b.z[i] - b.z[j])); } /* v1039 bosses behind the fleets */")
# 10. Vorakh's Annihilation Cannons are built in the air before they fire (p1039_vorcan.txt replaces the move's drawing)
D = os.path.dirname(os.path.abspath(__file__))
_a = s.index('    if (m.a === "lances") { n5Once(m, "s", () => vrSnd("charge"));   /* Annihilation Cannons */'); _b = s.index('    else if (m.a === "rain") { n5Once(m, "s", () => vrSnd("barrage"));   /* Iron Barrage */', _a)
s = s[:_a] + open(os.path.join(D, "p1039_vorcan.txt"), encoding="utf-8").read() + s[_b:]
# 11. ships never go invisible: empty hull pictures (a lost studio context) are never kept, the studio is rebuilt, and battles clear them
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, open(os.path.join(D, "p1039_art.js"), encoding="utf-8").read() + "\n" + a)
# 12. effects drawn over a Titan use the size it is really drawn at (owner: "quetzalcoatl has some kind of face glow that is way far off the
#     left of his face and you can see it come in and out of frame on the left side of the screen as he rotates"): the Titan is drawn at
#     a size fitted to its picture (v959), but the wrappers that draw over it (his eye trails, storm, lightning) still placed their
#     effects with the unfitted size, so anything away from the centre landed in the wrong place, swinging as he turned
rep("{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const F = q && PN_FILL[q.k]; if (!F || !(Math.max(F.fx, F.fy) > .2)) return s0(ctx, b, q, i, cx, cy, Lr, T, real);",
    "{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const F = q && PN_FILL[q.k]; PNR.fitQ = null; if (!F || !(Math.max(F.fx, F.fy) > .2)) return s0(ctx, b, q, i, cx, cy, Lr, T, real);")
rep("Lr = Math.min(Lw, Lh) / (z * k);", "Lr = Math.min(Lw, Lh) / (z * k); PNR.fitQ = q; PNR.fitLr = Lr;")
rep("{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real);",
    "{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real); if (PNR.fitQ === q && PNR.fitLr) Lr = PNR.fitLr; /* v1039 the fitted size */", 8)
open(p, "w", encoding="utf-8").write(s); print("ok")
