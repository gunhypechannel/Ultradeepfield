"""v1350 films play smoothly: the game stops drawing while a film covers the screen."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1350;", s); assert k == 1
def rep(a, b, n=1):
    global s; assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)
# the title card before a film: the game behind it rests too
rep('if (!battle && document.getElementById("cine")) return 3;', 'if (!battle && (document.getElementById("cine") || document.getElementById("fm91"))) return 3;')
# getting 3D models ready waits for the film to end
rep("if (G3 !== W) return; if (battle) return setTimeout(() => idle(step), 1500);", "if (G3 !== W) return; if (battle || window.__flr) return setTimeout(() => idle(step), 1500);", 2)
rep("function mapWarmStep(t) { const W = G3;", "function mapWarmStep(t) { if (window.__flr) return; const W = G3;")
rep("function glbNext() {", "function glbNext() { if (window.__flr) { setTimeout(glbNext, 600); return; }")
# the scrambled letters on sealed films measured the page again for every letter: now one look per card, then all letters at once; none of it behind a film
rep('const els = document.querySelectorAll(".fmcard.enc [data-e2]"); if (!els.length) return; const H = innerHeight; for (const e of els) { if (Math.random() > .3) continue; const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) continue; e.textContent',
    'if (window.__flr) return; const H = innerHeight, els = [...document.querySelectorAll(".fmcard.enc")].filter(c => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < H; }).flatMap(c => [...c.querySelectorAll("[data-e2]")]); for (const e of els) { if (Math.random() > .3) continue; e.textContent')
rep('setInterval(() => { try { const cb = document.querySelector(".chatbar"), r = cb', 'setInterval(() => { try { if (window.__flr) return; const cb = document.querySelector(".chatbar"), r = cb')
a = "/* ---------- v1337 event cutscenes:"; assert s.count(a) == 1
i = s.index(a); s = s[:i] + open(os.path.join(D, "flr1_rest.js"), encoding="utf-8").read() + "\n" + s[i:]
open(p, "w", encoding="utf-8", newline="").write(s); print("p1350 ok")
