"""v1097 (owner rule: no white-out). The v1096 TikTok recapture caught Nivalor's fight washing the whole screen pale white-blue and
keeping it that way:
* Eternal Blizzard: every queued copy of the move drew its own full-screen haze (.22 of a near-white blue), its 220 snow streaks and
  its 10 big gust glows; three or four overlapping copies stacked into a white screen (mean brightness 50 -> 160). The storm is now
  drawn once a frame (the strongest copy), its haze a deep storm blue at .12, the gusts softer; each copy still lands its own hits.
* Diamond Dust (his overdrive) opened with a .55 near-white flash -> .14.
* Khezaroth's seals (and every boss sweep that uses the same helper): every ship under a pillar exploded on the same frame, dozens of
  additive blooms stacking into white over the fleet. They now go off one after another (45 ms apart, in waves of 8), 30% smaller, and at most 14
  are drawn per move; damage is unchanged.
* Explosions everywhere: when more than 3 land within 0.4 s (huge fleets, alliance fights, sweeps), each further one draws smaller and
  dimmer (only the first 2 get a white-hot core, and only the first the big burst halo and lens flare), so a crowd of blasts reads as a crowd, never a white sheet.
* Fireballs also dim by how much of the screen they cover together, not just by how many there are: at close zoom a handful of huge
  fireballs overlapping on a boss's strike added up to white.
* Khezaroth's seals themselves: where the three pillars land, each drew a big glow at full strength with a white core over it; three
  overlapping glows went white over the fleet (frame brightness 42 -> 110 in one frame). The glows are smaller and at 40%, the pillars'
  white core at 20% (it stays a violet strike).
* The real amplifier: the battle's GPU bloom. On a big strike (a boss's slam, a crowd of blasts) the bloom spread every bright pixel
  into one white blob (Khezaroth's seals: frame brightness 44 -> 108; with no bloom, 90 and readable). The bloom now backs off at once
  while the battle's flash is up or many fireballs burn together, and eases back over about half a second.
* GAME_V 1097."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1097;", s); assert k == 1
rep('''    if (m.a === "rain") { n5Once(m, "s", () => nvSnd("wind"));   /* Eternal Blizzard */
      ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .22 * fade; ctx.fillStyle = "rgba(200,225,255,1)"; ctx.fillRect(0, 0, W, H); ctx.restore();
      for (let j = 0; j < 220 * q; j++) {''',
'''    if (m.a === "rain") { n5Once(m, "s", () => nvSnd("wind"));   /* Eternal Blizzard (v1097: drawn once a frame, however many copies are queued) */
      const bzF = (b.bmA || []).reduce((mx2, m2) => { if (m2.a !== "rain") return mx2; const u2 = (T - m2.t0) / ((BMV_DUR.rain || 2) + .6); return u2 < 0 || u2 > 1 ? mx2 : Math.max(mx2, Math.min(1, u2 / .08, (1 - u2) / .2)); }, 0);
      if (!X.bz97) { X.bz97 = 1; const fade = bzF;
      ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .12 * fade; ctx.fillStyle = "rgba(70,110,170,1)"; ctx.fillRect(0, 0, W, H); ctx.restore();
      for (let j = 0; j < 220 * q; j++) {''')
rep('''      for (let j = 0; j < 10 * q; j++) gl(NV_1, (W * h976(j, 7) + t * .3 * d) % W, H * h976(j, 8), m0 * .18, .1 * fade);   /* the gusts */''',
'''      for (let j = 0; j < 10 * q; j++) gl(NV_1, (W * h976(j, 7) + t * .3 * d) % W, H * h976(j, 8), m0 * .18, .06 * fade);   /* the gusts */ }''')
rep('ctx.globalAlpha = .55 * (1 - e / .2); ctx.fillStyle = "rgba(235,248,255,1)"; ctx.fillRect(0, 0, W, H);',
    'ctx.globalAlpha = .14 * (1 - e / .2); ctx.fillStyle = "rgba(235,248,255,1)"; ctx.fillRect(0, 0, W, H);')
rep('hit[i] = t; aexBoom(b, p.x, p.y, t + 160, size, Object.keys(hit).length % 3 === 1);',
    'hit[i] = t; const nh = Object.keys(hit).length; if (nh <= 14) aexBoom(b, p.x, p.y, t + 160 + ((nh - 1) % 8) * 45, size * .7, nh % 3 === 1);')
rep("""  const k = b.lowFx ? .35 : PERF.battleCap * (b.tier >= 2 ? .6 : 1), R = Math.random;
  b.flashes.push({ x, y, t, r: (16 + size * 28) * d, life: 110 + size * 80, rot: R() * .8 });""",
"""  const k = b.lowFx ? .35 : PERF.battleCap * (b.tier >= 2 ? .6 : 1), R = Math.random;
  const n97 = (b.ex97 = (b.ex97 || []).filter(q => t - q < 400 && q <= t)).push(t), dm97 = n97 > 3 ? Math.sqrt(3 / n97) : 1; size *= dm97;   /* v1097: crowds of blasts dim */
  if (n97 <= 2) b.flashes.push({ x, y, t, r: (16 + size * 28) * d, life: 110 + size * 80, rot: R() * .8 });""")
rep("if (size >= 1.5 && !b.lowFx) { (b.bursts589", "if (size >= 1.5 && !b.lowFx && n97 <= 1) { (b.bursts589")
rep("if (size >= 1.8 && b.flares.length < 6) b.flares.push(", "if (size >= 1.8 && b.flares.length < 6 && n97 <= 1) b.flares.push(")
rep("const fdim = Math.min(1, (busy ? 22 : 45) / Math.max(1, b.fire.length));",
    "const fdim = Math.min(1, (busy ? 22 : 45) / Math.max(1, b.fire.length), .45 / Math.max(.01, b.fire.reduce((a2, o2) => a2 + (t >= o2.t ? o2.r1 * o2.r1 * 5.6 : 0), 0) / (W * H)));   /* v1097: and by the screen they cover */")
rep('for (const [lw, c2] of [[1, C(1)], [.35, "#ffffff"]]) { ctx.strokeStyle = c2; ctx.lineWidth = wd * lw; ctx.beginPath(); ctx.moveTo(x, -H * .2); ctx.lineTo(x, y); ctx.stroke(); } ctx.drawImage(gl, x - r * 1.5, y - r * 1.5, r * 3, r * 3); } });',
    'for (const [lw, c2, a7] of [[1, C(1), .7], [.35, "#ffffff", .2]]) { ctx.globalAlpha = (1 - k3) * a7; ctx.strokeStyle = c2; ctx.lineWidth = wd * lw; ctx.beginPath(); ctx.moveTo(x, -H * .2); ctx.lineTo(x, y); ctx.stroke(); } ctx.globalAlpha = (1 - k3) * .4; ctx.drawImage(gl, x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2); } });')
rep("b.glComp = { e: b.expo, w1: Math.min(1.2, lv0 * b.expo) * .42, w2: Math.min(1.2, lv0 * b.expo) * .75 }; return true;",
    "const bt97 = 1 / (1 + 14 * Math.min(.5, b.flash || 0) + .06 * Math.max(0, ((b.fire || []).length + (b.flashes || []).length) - 6)); b.bd97 = Math.min(bt97, (b.bd97 || 1) + .04);   /* v1097 bloom backs off on big moments */\n    b.glComp = { e: b.expo, w1: Math.min(1.2, lv0 * b.expo) * .42 * b.bd97, w2: Math.min(1.2, lv0 * b.expo) * .75 * b.bd97 }; return true;")
open(p, "w", encoding="utf-8").write(s); print("ok v1097")
