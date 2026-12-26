"""v1339 big fleets: fixed places, larger ships, no resolution jumps mid-fight, action between the lines (bt39_battle.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); here = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1339;", s); assert k == 1
# the resolution: one step in a fight at most, only when it really crawls; everything kept in pixels moves with it, the backdrop is stretched instead of repainted
rep('b.ft > 19 && !(b.intro > 0)', '(b.ft > 19 && b.tier < 2 || b.ft > 30 && b.simT > .3 && !b.dn39) && !(b.intro > 0)')
rep('else if (b.qs > 1) b.qs = Math.max(1, b.qs - (b.ft > 45 ? .5 : .25)); b.fc = 0;', 'else if (b.qs > 1) { b.dn39 = 1; b.qs = Math.max(1, b.qs * (b.ft > 45 ? .6 : .75)); } b.fc = 0;')
rep('else if (b.qs0 && b.qs < b.qs0) b.qs = Math.min(b.qs0, b.qs + .25);', '')
rep('if (cv.width !== cwid || cv.height !== chei) { cv.width = cwid;', 'if (cv.width !== cwid || cv.height !== chei) { if (b.setl && Math.abs(cv.width / cv.height / (cwid / chei) - 1) < .01) try { bt39Scale(b, cwid / cv.width); } catch (e) {} cv.width = cwid;')
rep('const mg = b.mg && b.mg.W === W && b.mg.H === H ? b.mg', 'if (b.mgK) { b.mgK = 0; if (b.mg) { b.mg.W = W; b.mg.H = H; } } const mg = b.mg && b.mg.W === W && b.mg.H === H ? b.mg')
rep('if (!b.bg || b.bg.width !== W || b.bg.height !== H) {', 'if (!b.bg || ((b.bg.width !== W || b.bg.height !== H) && !bt39Same(b.bg, W, H))) {')
rep('ctx.drawImage(b.bg, 0, 0); }', 'ctx.drawImage(b.bg, 0, 0, W, H); }')
# flagships hold their place
rep('e.dead = null; if (e.x == null) { e.x = tx;', 'const f39 = bt39Flag(b, sd, kS); if (f39) { tx = e.x = f39[0]; ty = e.y = f39[1]; if (!e.iaA) e.iaA = t; } e.dead = null; if (e.x == null) { e.x = tx;')
rep('Math.min(cap, Math.max(1, visN(q.role, n)));', 'bt39Wing(q, n, Math.min(cap, Math.max(1, visN(q.role, n))));')
# the superlaser's impact: a tighter blast with thin fronts instead of rings across the whole field
rep('const Rs = Math.max(W, H) * (m.mode === "nova" ? .34 : m.mode === "sweep" ? .2 : .26)', 'const Rs = Math.min(W, H) * (m.mode === "nova" ? .42 : m.mode === "sweep" ? .24 : .3)')
rep('[[0, red, 9], [.12, "#ff9a5a", 5], [.24, "#ffffff", 2.5]]', '[[0, red, 4], [.12, "#ff9a5a", 2.4], [.24, "#ffffff", 1.4]]')
# nothing heavy in the background during a fight: the other screens' shader and model warm-up waits; the ships of this fight load first, in the intro
rep('setTimeout(() => idle(function step(dl) { if (G3 !== W) return;', 'setTimeout(() => idle(function step(dl) { if (G3 !== W) return; if (battle) return setTimeout(() => idle(step), 1500);')
rep('setTimeout(() => idle(function step() { if (G3 !== W) return;\n', 'setTimeout(() => idle(function step() { if (G3 !== W) return; if (battle) return setTimeout(() => idle(step), 1500);\n')
rep('  const k = GLB_Q.shift(); GLB_RUN = 1;', '  const h39 = bt39GlbPick(); if (h39 < 0) { clearTimeout(glbNext.h); glbNext.h = setTimeout(glbNext, 700); return; }\n  const k = GLB_Q.splice(h39, 1)[0]; GLB_RUN = 1;')
rep('if ((ART_Q.length || !fbReady()) && (b.introHold || 0) < 4500)', 'if ((ART_Q.length || !fbReady() || bt39GlbWait(b)) && (b.introHold || 0) < 4500)')
rep('const cw = cv.clientWidth || 1, ch = cv.clientHeight || 1, bpr = cv.width / cw, now', 'const z39 = bCvSz(cv), cw = z39[0] || 1, ch = z39[1] || 1, bpr = cv.width / cw, now')
# the open strip is known once the ships have their places: no page measuring during the fight
rep('const vb = b.vbT > t ? b.vb :', 'const vb = b.l39 && !b.l39.bad && b.setl ? (b.vb = [H * b.l39.ft, H * b.l39.fb]) : b.vbT > t ? b.vb :')
rep('if (f.n-- > 0) return f; f.n = 30;', 'if (f.n-- > 0 || (b.l39 && !b.l39.bad && b.setl && !(b.intro > 0))) return f; f.n = 30;')
# the flagship's name: drawn once with its glow, then reused (asking the page for its font every frame cost over 1 ms a frame, 50 ms after a panel update)
rep('ctx.save(); ctx.font = `700 ${fz}px ${cssFont()}`; ctx.textAlign = "center"; ctx.fillStyle = e.rgba; ctx.shadowColor = e.rgba; ctx.shadowBlur = 8 * d; ctx.globalAlpha = .9; ctx.fillText(FACTIONS[e.f].n, x, y + L0 * .34); ctx.restore(); }',
    'const nc = bt39Name(b, FACTIONS[e.f].n, e.rgba, fz, d); ctx.save(); ctx.globalAlpha = .9; ctx.drawImage(nc, x - nc.width / 2, y + L0 * .34 - nc.height * .6); ctx.restore(); }')
mk = "/* ---------- v1333 the films:"; assert s.count(mk) == 1
s = s.replace(mk, open(os.path.join(here, "bt39_battle.js"), encoding="utf-8").read() + mk)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1339 ok")
