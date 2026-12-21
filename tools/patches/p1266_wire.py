"""v1266 battles anchored (owner: "lots of stuttering, all the sliding and resizing constantly; anchor the ships in formations;
optimize; I want this to be the hallmark of the game"). The joint-strike formations of v1262 now hold in every battle with two or more
squadrons on a side: each side takes a fixed formation on its own half of the field, small hulls in the front rank facing the enemy and
capital ships behind, one slot per squadron given once for the whole fight (reinforcements still on their way included), so nothing
slides or reshuffles; same-type squadrons fly as one formation; the camera holds the wide shot (no zooming in and out). The Cube
Destroyer, bosses, Titans, stations and single-squadron sides keep their own places. Stutter: every unit render a fight will need (its
motion frames and the allies still on their way included) is asked for before the fight starts, so the intro's wait covers them
instead of the renders baking mid-fight. The simulation, damage and results are untouched."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1266;", s); assert k == 1
i = s.find("  /* v1262 formations against a boss"); j = s.find("  /* v1264 a Mimic station", i); assert i > 0 and j > i
NEW = r"""  /* v1262 / v1266 formations: each side holds a fixed formation on its own half, slots given once for the whole fight */
  try { if (!b.fmS && !b.fmOff) { const elig = i => !(pos[i].fl & 2) && Q[i].k !== "worldbreaker" && Q[i].role !== "station" && Q[i].role !== "turret" && !BOSSK[Q[i].k] && !TITAN_LEN[Q[i].k] && !MON[Q[i].k];
        const side = sd => Q.map((q, i) => i).filter(i => Q[i].side === sd), cen = a => a.length ? [a.reduce((s, i) => s + scr[i].x, 0) / a.length, a.reduce((s, i) => s + scr[i].y, 0) / a.length] : [W / 2, (top + bot) / 2];
        const A = side("a"), Dd = side("d"); if (!A.length || !Dd.length) b.fmOff = 1; else { const ca = cen(A), cd = cen(Dd), vert = H > W * 1.1 || Math.abs(ca[1] - cd[1]) >= Math.abs(ca[0] - cd[0]) * .8, S2 = {};
          const bossy = sd => Q.some((q, i) => q.side === sd && (BOSSK[q.k] || TITAN_LEN[q.k] || q.role === "station" || MON[q.k]));
          for (const [sd, own, en] of [["a", ca, cd], ["d", cd, ca]]) { const L0 = side(sd).filter(elig), ks = [...new Set(L0.map(i => Q[i].k))]; if (ks.length < 2) continue; ks.sort((x, y) => bLen(x) - bLen(y) || (x < y ? -1 : 1)); const n = ks.length; /* one slot per ship type: same-type squadrons fly as one formation */
            const cols = vert ? (n > 8 ? 4 : n > 2 ? 3 : 2) : Math.ceil(Math.sqrt(n * 1.4)), rows = Math.ceil(n / cols), slot = {};
            ks.forEach((kk, k) => { const r = Math.floor(k / cols), c = k % cols, inRow = Math.min(cols, n - r * cols), off = (cols - inRow) / 2 + (r % 2 ? .25 : -.25) * (inRow === cols ? 1 : 0), sl = [(c + .5 + off) / cols, rows > 1 ? r / (rows - 1) : .5]; L0.forEach(i => { if (Q[i].k === kk) slot[i] = sl; }); });
            S2[sd] = { slot, front: vert ? (own[1] > en[1] ? 1 : -1) : (own[0] > en[0] ? 1 : -1), eb: bossy(sd === "a" ? "d" : "a"), n, cols, rows };
            const fr = S2[sd].front, cd = b.cdA || (b.cdA = {}); side(sd).forEach(i => { if (Q[i].k === "worldbreaker" && !cd[i]) cd[i] = { x: own[0], y: own[1], v: vert, e: vert ? fr > 0 : fr < 0, cr: 0 }; }); } /* its corner: the rear of its own side */
          if (Object.keys(S2).length) b.fmS = { S: S2, vert, W, top, bot }; else b.fmOff = 1; } }
    const F = b.fmS; if (F) { const fh = bot - top;
      if ((!F.fit || b.intro > 0) && b.lastP && b.lastP.length) { F.fit = 1; for (const sd in F.S) { const G2 = F.S[sd], band = fh * (G2.eb ? .5 : .43), cw = F.vert ? W * .86 / G2.cols : W * (G2.eb ? .42 : .38) / G2.rows, ch = F.vert ? band / Math.max(1, G2.rows) : fh * .8 / G2.cols; let mr = 0;
          for (const p of b.lastP) if (G2.slot[p.i] && p.rx) mr = Math.max(mr, (p.rx * 2) / (cw * 1.08), (p.ry * 2) / (ch * 1.3)); if (mr > 1.02 && b.fitS && b.fitS[sd]) b.fitS[sd] /= Math.min(mr, 1.25); } } /* every ship fits its slot: settled during the intro, then held */
      for (const sd in F.S) { const G2 = F.S[sd]; for (const i in G2.slot) { const [u, v] = G2.slot[i], ii = +i, dr = Math.sin(t * .00035 + ii * 1.9) * W * .005, dz = Math.cos(t * .0003 + ii * 1.3) * fh * .004; let sx, sy;
          const nb = G2.eb ? .47 : .53;
          if (F.vert) { const y0 = G2.front > 0 ? top + fh * nb : top + fh * .04, y1 = G2.front > 0 ? bot - fh * .035 : top + fh * (1 - nb); sx = W * .07 + u * W * .86; sy = G2.front > 0 ? y0 + v * (y1 - y0) : y1 - v * (y1 - y0); }
          else { const x0 = G2.front > 0 ? W * nb + W * .02 : W * .04, x1 = G2.front > 0 ? W * .96 : W * (1 - nb) - W * .02; sy = top + fh * .1 + u * fh * .8; sx = G2.front > 0 ? x0 + v * (x1 - x0) : x1 - v * (x1 - x0); }
          scr[ii].x = sx + dr; scr[ii].y = sy + dz; }
        Q.forEach((q, i) => { if (q.side !== sd || q.k !== "worldbreaker") return; /* the Cube Destroyer: the rear corner of its own side */ if (F.vert) { scr[i].x = W * .13; scr[i].y = G2.front > 0 ? bot - fh * .08 : top + fh * .08; } else { scr[i].y = bot - fh * .1; scr[i].x = G2.front > 0 ? W * .9 : W * .1; } }); } } } catch (e) {}
"""
s = s[:i] + NEW + s[j:]
# the fight's every render asked for before it starts (the intro already waits for the bake queue)
rep("if (!b.paused && !b.done) { if (b.intro > 0) {", "if (!b.pre66) { b.pre66 = 1; try { const sd = { a: 1, d: 1 }; for (const q of b.Q || []) { if (!q || !q.k) continue; const acc = q.acc || (b.acc && b.acc[q.side]); shipArtSoon(q.k, acc, \"side\"); if (typeof MON_WAVE !== \"undefined\" && MON_WAVE[q.k] && typeof MBF_N !== \"undefined\") for (let f = 0; f < MBF_N; f++) shipArtSoon(q.k, \"~f\" + f, \"side\"); } } catch (e) {} } /* v1266 */\n  if (!b.paused && !b.done) { if (b.intro > 0) {")
rep("/* v1109 spread the formations across the field */ const pp = P.filter(p => !BOSSK[Q[p.i].k] && Q[p.i].k !== \"worldbreaker\"); if (pp.length >= 2) {",
    "/* v1109 spread the formations across the field */ const pp = P.filter(p => !BOSSK[Q[p.i].k] && Q[p.i].k !== \"worldbreaker\"); if (pp.length >= 2 && !b.fmS) { /* v1266 anchored formations are not stretched (it moved them every time a squadron died) */")
open(p, "w").write(s); print("p1266 ok")
