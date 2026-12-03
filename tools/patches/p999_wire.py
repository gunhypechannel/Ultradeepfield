"""v999: voice batch 16 (134 Advisor lines, data only) and 113 new commander poses in the Chamber (pose ids 2+, CM_PX)."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 998;", "const GAME_V = 999;")
# the fifteen studio poses: p 0 is the lineup stance, 1 the commander's second lineup pose, 2+ index CM_PX (a commander skips the one that is its p2)
rep('const cmFig = L => L.o && CM_OBY[L.o] && CM_OBY[L.o].art ? `avatars/full/o_${L.o}.webp` : `avatars/full/${L.c}${L.p ? "_p2" : ""}.webp`;\nconst cmThumb = (c, o, p) => o && CM_OBY[o] && CM_OBY[o].art ? `avatars/full/t/o_${o}.webp` : `avatars/full/t/${c}${p ? "_p2" : ""}.webp`;',
    '''/* v999 thirteen to fourteen more poses per commander, painted from each commander's lineup figure */
const CM_PX = [["imperial_authority", "Imperial Authority"], ["battle_ready", "Battle Ready"], ["defiance", "Defiance"], ["fleet_command", "Fleet Command"], ["tactical_analysis", "Tactical Analysis"], ["victory", "Victory"], ["royal_presence", "Royal Presence"], ["ascension", "Ascension"], ["celestial_judgment", "Celestial Judgment"], ["shadow_stance", "Shadow Stance"], ["guardian", "Guardian"], ["quantum_manipulation", "Quantum Manipulation"], ["military_salute", "Military Salute"], ["ancient_knowledge", "Ancient Knowledge"], ["singularity", "Singularity"]];
const cmPoses = c => [[0, "Commanding Presence"], [1, CM_CMD[c] ? CM_CMD[c].p2 : "Second stance"], ...CM_PX.map(([k, n], i) => [i + 2, n]).filter(([, n]) => !CM_CMD[c] || n !== CM_CMD[c].p2)];
const cmPoseOk = (c, p) => cmPoses(c).some(([q]) => q === p);
const cmPoseKey = (c, p) => !p || !cmPoseOk(c, p) ? c : p === 1 ? c + "_p2" : `${c}_pose_${CM_PX[p - 2][0]}`;
const cmPoseName = (c, p) => { const x = cmPoses(c).find(([q]) => q === p); return x ? x[1] : "Commanding Presence"; };
const cmFig = L => L.o && CM_OBY[L.o] && CM_OBY[L.o].art ? `avatars/full/o_${L.o}.webp` : `avatars/full/${cmPoseKey(L.c, L.p)}.webp`;
const cmThumb = (c, o, p) => o && CM_OBY[o] && CM_OBY[o].art ? `avatars/full/t/o_${o}.webp` : `avatars/full/t/${cmPoseKey(c, p)}.webp`;''')
rep('const title = O ? O.n : `${cmCmdName(L.c)}${L.p ? ` · ${CM_CMD[L.c].p2}` : ""}`',
    'const title = O ? O.n : `${cmCmdName(L.c)}${L.p && cmPoseOk(L.c, L.p) ? ` · ${cmPoseName(L.c, L.p)}` : ""}`')
rep('''return `<p class="cmdesc">How ${esc(cmCmdName(c))} stands in the Chamber and on your profile.</p><div class="cmgrid c3">${[[0, "Commanding Presence"], [1, CM_CMD[c].p2]].map(([p, n]) => cmCard("p", p, L, M, { n, img: `<img src="avatars/full/t/${c}${p ? "_p2" : ""}.webp" alt="" loading="lazy">`, sub: "Pose", r: "common" })).join("")}</div>`; }''',
    '''return `<p class="cmdesc">How ${esc(cmCmdName(c))} stands in the Chamber and on your profile. ${cmPoses(c).length} poses.</p><div class="cmgrid c3">${cmPoses(c).map(([p, n]) => cmCard("p", p, L, M, { n, img: `<img src="avatars/full/t/${cmPoseKey(c, p)}.webp" alt="" loading="lazy">`, sub: "Pose", r: p > 1 ? "rare" : "common" })).join("")}</div>`; }''')
# owner: "animas attacks should come out of his one eye on this form": the sealed judge's attacks leave the single dark eye in his golden crown
rep('A.eye = { x: L.ex, y: L.ey + L.bh * (up ? .01 : .06) }; /* his eyes; the beast\'s maw */',
    'A.eye = L === P && fA === "sup" ? { x: L.cx + (.52 - .5) * L.bw, y: L.cy + (.161 - .5) * L.bh } : { x: L.ex, y: L.ey + L.bh * (up ? .01 : .06) }; /* his eyes; the beast\'s maw; v999 the sealed judge: his one eye, in the crown */')
rep('A.eye = L === P && fA === "sup" ?', 'A.one = L === P && fA === "sup"; A.eye = A.one ?')
# every attack of the sealed judge is charged in that eye first, and the ones that fell from the sky or rose under the fleet now leave it
rep('const hx = A.eye ? A.eye.x : B.cx, hy = A.eye ? A.eye.y : B.cy;',
    'const hx = A.eye ? A.eye.x : B.cx, hy = A.eye ? A.eye.y : B.cy;\n    if (A.one) { const ch = Math.max(0, 1 - u / .35); gl("rgba(255,226,160,1)", hx, hy, B.w * (.05 + .07 * ch), (.35 + .55 * ch) * fade); gl("rgba(255,255,245,1)", hx, hy, B.w * .025 * (1 + ch), .8 * fade);\n      if ((m.a === "collapse" || m.a === "weight" || m.a === "agony") && u < .55) { const k = Math.min(1, u / .3), c = m.a === "agony" ? "rgba(255,60,50,1)" : m.a === "weight" ? "rgba(122,138,255,1)" : "rgba(176,128,255,1)"; ctx.globalAlpha = .75 * fade * (1 - Math.max(0, (u - .35) / .2)); ctx.strokeStyle = c; ctx.lineWidth = 7 * d; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + (fc.x - hx) * k, hy + (fc.y - hy) * k); ctx.stroke(); } }')
rep('else if (m.a === "judge") { for (const p of foes.slice(0, 6)) {',
    'else if (m.a === "judge" && A.one) { for (const p of foes.slice(0, 6)) { const k = Math.min(1, u / .25), x1 = hx + (p.x - hx) * k, y1 = hy + (p.y - hy) * k; ctx.globalAlpha = .75 * fade; ctx.lineCap = "round"; for (const [c, w] of [["rgba(255,214,140,1)", 9], ["rgba(255,248,225,1)", 3.5]]) { ctx.strokeStyle = c; ctx.lineWidth = w * d; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(x1, y1); ctx.stroke(); } if (k >= 1) gl("rgba(255,240,200,1)", p.x, p.y, 30 * d, .8 * fade); } }\n    else if (m.a === "judge") { for (const p of foes.slice(0, 6)) {')
rep('x0 = m.a === "extinct" ? W * .5 : hx, y0 = m.a === "extinct" ? H * .12 : hy;', 'x0 = m.a === "extinct" && !A.one ? W * .5 : hx, y0 = m.a === "extinct" && !A.one ? H * .12 : hy;')
open(p, "w", encoding="utf-8").write(s); print("ok")
