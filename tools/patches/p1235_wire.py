"""v1235 THE OMENS, PHASE D (map): the map shows the story so far.
1. Every omen already passed keeps a faint scar on the map for the rest of the prologue (35% of its brightness), at the same place it
   showed, so by Season 3 the galaxy carries the whole investigation. Gone again when the Count Breaks shows them all itself, and
   after the prologue.
2. The Cube's mark ring on the map now shows the real count (lit marks, and the ones the galaxy holds dark dimmer) instead of a
   placeholder that cycled 1 to 7.
3. Season 2: each of the four voices, once it has appeared, sends a thin arc of slow light toward the Cube (brighter for the voices you
   traced with a scan), until Crossed Signals crosses them itself. Particles only, slow, no pulsing in size."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1235;", s); assert k == 1
rep('const om = ok === k, l0 = FIN_EV[k] ? finLast(k, T) : null, s0 = om ? omenWk0(T) : all ?',
    'const om = ok === k, pst = om || all ? null : ombPast(k, T), l0 = FIN_EV[k] ? finLast(k, T) : null, s0 = om ? omenWk0(T) : pst != null ? pst : all ?')
rep('on = s0 != null && !o2 && !(F && F.k === k) && (om || all || (T - s0 < FIN_YEAR',
    'on = s0 != null && !o2 && !(F && F.k === k) && (om || all || pst != null || (T - s0 < FIN_YEAR')
rep('if (Z.tick && (Z.nt || 0) <= t) { Z.tick(t); Z.nt = t + 33; } } }',
    'if (Z.tick && (Z.nt || 0) <= t) { Z.tick(t); Z.nt = t + 33; ombDim(Z, pst != null && k !== "vox" && k !== "cube" ? .35 : 1); } } }\n'
    '/* v1235 an omen already passed keeps a faint scar through the prologue; "vox" = the four voices\' arcs toward the Cube in Season 2 */\n'
    'function ombPast(k, T) { if (k === "vox") { const a = VP_BASE + VP_LEN, b = finWinOf("om3", 0)[0]; return T >= a && T < b ? a : null; } const j = OMEN_K.indexOf(k), wi = omenWk(T); return j >= 0 && j < wi && wi < OMEN_K.length ? omStart(j) : null; }\n'
    'function ombDim(Z, f) { if (Z.dimF === f && f === 1) return; Z.dimF = f; Z.grp.traverse(o => { const m = o.material; if (!m || m.opacity == null) return; const u = m.userData; if (u.dl === undefined || m.opacity !== u.dl) u.b = m.opacity; m.opacity = u.b * f; u.dl = m.opacity; }); }')
rep('return t => { const lit = 1 + Math.floor((Date.now() / 864e5) % 7); for (let i = 0; i < n; i++) { const b = i < lit ? 1.2 + .3 * Math.sin(t * .004 + i) : .3;',
    'return t => { const T = now(), lit = omCount(T), hd = Math.min(lit, omHeld(T).held), burn = lit - hd; /* v1235 the real count: lit, then held dark */ for (let i = 0; i < n; i++) { const b = i < burn ? 1.2 + .15 * Math.sin(t * .0015 + i) : i < lit ? .62 : .3;')
# the voices' arcs, as a scar of its own
rep('const FIN_SCAR = {', '''const FIN_SCAR = {   vox: (W, X) => { const cp = new TH.Vector3(); try { if (W.nexus) W.nexus.getWorldPosition(cp); } catch (e) {} const m = MOBILE ? 70 : 120, L0 = LAYERS[0].r1, L2 = (LAYERS[2].r0 + LAYERS[2].r1) / 2;
    const src = { abyss: [Math.cos(-2.4) * (L0 + 46), 0, Math.sin(-2.4) * (L0 + 46)], seal: [Math.cos(.6) * L2, 60, Math.sin(.6) * L2], sig: [Math.cos(-.7) * L0 * 2.4, 8, Math.sin(-.7) * L0 * 2.4], wym: (() => { try { const q = finP1("wym", omStart(OMEN_K.indexOf("wym"))); return [q.x, q.y, q.z]; } catch (e) { return [L0 * 1.2, 0, 0]; } })() };
    const col = { abyss: [.25, .9, 1], seal: [.92, .94, 1], sig: [1, .2, .16], wym: [1, .45, .2] }, A = OMB_VOICE.map(k => ({ k, j: OMEN_K.indexOf(k), s: src[k], c: col[k], p: finPts(W, X, m, 20, "255,255,255") }));
    for (const a of A) for (let i = 0; i < m; i++) { const u = i / (m - 1); a.p.P[i * 3] = a.s[0] + (cp.x - a.s[0]) * u; a.p.P[i * 3 + 1] = a.s[1] + (cp.y + 30 - a.s[1]) * u + 70 * Math.sin(u * Math.PI); a.p.P[i * 3 + 2] = a.s[2] + (cp.z - a.s[2]) * u; }
    return t => { const wi = omenWk(now()), X = omx(); for (const a of A) { const f = wi < a.j ? 0 : X.c[a.j] ? .95 : .5, h = (t * .00004 + a.j * .29) % 1; for (let i = 0; i < m; i++) { const u = i / (m - 1), d = Math.min(Math.abs(u - h), 1 - Math.abs(u - h)), b = f * (.45 + 1.4 * Math.exp(-d * 30)); a.p.C[i * 3] = b * a.c[0]; a.p.C[i * 3 + 1] = b * a.c[1]; a.p.C[i * 3 + 2] = b * a.c[2]; } a.p.up(); } }; },''')
open(p, "w").write(s); print("p1235 ok")
