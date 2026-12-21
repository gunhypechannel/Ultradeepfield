"""v1262 battle replays with allied reinforcements (owner's video: a joint strike on the Super Cube, 30 allied fleets): cluttered, huge
ships, no formations, things sliding. Cause: the replay sized the fight and chose its layout mode from the squadrons on screen in the very
first frame, before the allies warp in. With only the first commander's five squadrons present it was not a "big fight", so same-type
squadrons were never merged into formations, and every hull was scaled for five squadrons; when the other 29 fleets arrived, 150+
oversized squadrons piled on the Cube and the push-apart layout kept shoving them around. Now both are decided from the whole force,
reinforcements still on their way included (each side+type counted once, as the formations will merge them), and the arrivals no
longer change the formation grid. The simulation and the look of the field are untouched."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1262;", s); assert k == 1
rep('let alive = 0; Q.forEach((q, i) => { if (b.n[i] > 0 && !(pos[i].fl & 6)) alive++; });',
    'let alive = 0, all0 = 0; Q.forEach((q, i) => { if (b.n[i] > 0 && !(pos[i].fl & 6)) alive++; if ((b.n[i] > 0 || (pos[i].fl & 4)) && !(pos[i].fl & 2)) all0++; }); /* v1262 the whole force, allies on their way included */')
rep('if (b.al0 == null && alive) b.al0 = alive;', 'if (b.al0 == null && alive) b.al0 = Math.max(alive, all0);')
rep('let A0 = 0; for (const i of reps) { const [rx, ry] = fpOf(i); A0 += rx * ry * 4; }',
    '''const szs = b.fitLk ? reps : (() => { const seen = new Set(reps.map(i => Q[i].side + Q[i].k)), o = reps.slice(); Q.forEach((q, i) => { if ((pos[i].fl & 4) && !(pos[i].fl & 2) && !seen.has(q.side + q.k)) { seen.add(q.side + q.k); o.push(i); } }); return o; })(); /* v1262 sized for the allies still to come */
    let A0 = 0; for (const i of szs) { const [rx, ry] = fpOf(i); A0 += rx * ry * 4; }''')
rep('const Ar = { a: 0, d: 0 }; for (const i of reps) { const [rx, ry] = fpOf(i); Ar[Q[i].side] += rx * ry * 4; }',
    'const Ar = { a: 0, d: 0 }; for (const i of szs) { const [rx, ry] = fpOf(i); Ar[Q[i].side] += rx * ry * 4; }')
rep("  if (!b.ord) { const bk = i => { const q = Q[i];", r"""  /* v1262 formations against a boss (owner: "no sense of formations, things sliding back and forth"): the side fighting a boss holds a
     neat formation on its own half, small hulls in the front rank facing the boss and capital ships behind, one slot per squadron given
     once for the whole force (allies still to come included), so arrivals never reshuffle it. Each formation keeps a slow drift; the
     simulation's lunges no longer slide it back and forth. The Cube Destroyer, stations and giants keep their own places. */
  try { const bossSd = b.superSide || (Q.some(q => q.side === "d" && BOSSK[q.k]) ? "d" : Q.some(q => q.side === "a" && BOSSK[q.k]) ? "a" : null);
    if (bossSd && !b.fmOff) { const me = bossSd === "a" ? "d" : "a";
      if (!b.fmS) { const L = Q.map((q, i) => i).filter(i => Q[i].side === me && !(pos[i].fl & 2) && Q[i].k !== "worldbreaker" && Q[i].role !== "station" && Q[i].role !== "turret" && !BOSSK[Q[i].k] && !TITAN_LEN[Q[i].k] && !(MON[Q[i].k]));
        if (L.length < 6 || new Set(Q.filter(q => q.side === me).map(q => q.own)).size < 2) b.fmOff = 1; else { /* only joint strikes: a commander's own fights keep their look */ const E = Q.map((q, i) => i).filter(i => Q[i].side === bossSd), mx = a => a.reduce((s, i) => s + scr[i].x, 0) / a.length, my = a => a.reduce((s, i) => s + scr[i].y, 0) / a.length;
          const dx = mx(L) - mx(E), dy = my(L) - my(E), vert = Math.abs(dy) >= Math.abs(dx) * .8 || H > W * 1.1, n = L.length;
          L.sort((i, j) => bLen(Q[i].k) - bLen(Q[j].k) || i - j);
          const cols = vert ? (n > 8 ? 4 : 3) : Math.ceil(Math.sqrt(n * 1.4)), rows = Math.ceil(n / cols), slot = {};
          L.forEach((i, k) => { const r = Math.floor(k / cols), c = k % cols, inRow = Math.min(cols, n - r * cols), off = (cols - inRow) / 2 + (r % 2 ? .25 : -.25) * (inRow === cols ? 1 : 0);
            slot[i] = [(c + .5 + off) / cols, rows > 1 ? r / (rows - 1) : .5]; });
          if (b.fitS && b.fitS[me]) b.fitS[me] *= .82; /* the ranks fit their slots */ b.fmS = { me, slot, vert, front: vert ? (dy > 0 ? 1 : -1) : (dx > 0 ? 1 : -1), W, top, bot }; } }
      const F = b.fmS; if (F) { const top = F.top, bot = F.bot, W = F.W, fh = bot - top; /* held from the first frame: the field may tighten later, the formation does not move */
        for (const i in F.slot) { const [u, v] = F.slot[i], ii = +i, dr = Math.sin(t * .00035 + ii * 1.9) * W * .006, dz = Math.cos(t * .0003 + ii * 1.3) * fh * .004; let sx, sy;
          if (F.vert) { const y0 = F.front > 0 ? top + fh * .47 : top + fh * .04, y1 = F.front > 0 ? bot - fh * .035 : top + fh * .53; sx = W * .07 + u * W * .86; sy = F.front > 0 ? y0 + v * (y1 - y0) : y1 - v * (y1 - y0); }
          else { const x0 = F.front > 0 ? W * .56 : W * .04, x1 = F.front > 0 ? W * .96 : W * .44; sy = top + fh * .1 + u * fh * .8; sx = F.front > 0 ? x0 + v * (x1 - x0) : x1 - v * (x1 - x0); }
          scr[ii].x = sx + dr; scr[ii].y = sy + dz; } } } } catch (e) {}
  if (!b.ord) { const bk = i => { const q = Q[i];""")
rep("fs = (busy ? 8.5 : 10.5) * dS, nm = bUnitName(q.k, busy ? 9 : 13)", "fs = (busy || b.fmS ? 8.5 : 10.5) * dS, nm = bUnitName(q.k, busy || b.fmS ? 9 : 13)")
s = s.replace("allyIn && !busy", "allyIn && !(busy || b.fmS)")
rep("  if (b.focus && t < b.focus.until) return;\n  if (b.intro > 0) return; /* v1121", "  if (b.focus && t < b.focus.until) return;\n  if (b.fmS) { b.focus = { s: 1, x: .5, y: .5, until: t + 4000, cine: \"wide\" }; return; } /* v1262 a joint strike in formation stays on the wide shot: no cuts in and out */\n  if (b.intro > 0) return; /* v1121")
rep('if (!busy && !giant(q.k)) continue;', 'if (!busy && !b.fmS && !giant(q.k)) continue;')
rep('const key = q.side + q.k + (giant(q.k) ? "" : "|"', 'const key = q.side + q.k + (giant(q.k) || b.fmS ? "" : "|"')
# v1262 the alliance crest above the Cube (owner: "shrink the icon above the cube, keep it one size, visible mostly when zoomed in")
rep("const css = want < 72 ? 60 : want < 100 ? 84 : want < 132 ? 116 : 148, n = crestNo(hid), bmp = crestBitmap(n, css);",
    "const css = 46, fadeK = clamp((want - 70) / 70, 0, 1), n = crestNo(hid), bmp = crestBitmap(n, css); if (fadeK <= 0) { el.style.display = \"none\"; el.dataset.why = \"far\"; return; }")
rep("el.style.display = \"\"; el.dataset.why = \"\"; el.style.transform = `translate(",
    "el.style.display = \"\"; el.dataset.why = \"\"; el.style.opacity = (.25 + .75 * fadeK).toFixed(2); el.style.transform = `translate(")
open(p, "w").write(s); print("p1262 ok")
