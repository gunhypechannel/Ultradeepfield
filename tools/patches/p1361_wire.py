"""v1361 every weapon has its own sound in battle (owner, 2 Jan 2027: "better weapon sound effects ... in both battle simulation and films").
Laser, beam, plasma, ion, missile, torpedo, rail gun, flak and bio-acid each fire with their own voice, pitched by hull size and side.
The sound now plays when the ship FIRES, not when the shot lands. Sounds: docs/sfx/wp_*.mp3, made by tools/sfx_src/weapons.py (no samples bought).
If a file hasn't loaded, the old sound plays."""
import sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
def rep(a, b):
    global s; assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep('"win": 0.738, "loss": 0.741};', '"win": 0.738, "loss": 0.741, "wp_laser": .5, "wp_needle": .46, "wp_plasma": .62, "wp_ion": .5, "wp_beam": .6, "wp_torp": .7, "wp_rail": .72, "wp_flak": .42, "wp_spit": .55};')
rep('  plasma(enemy) { if (!SFX.ok()) return;', '''  /* v1361 one voice per weapon. wk: the weapon, sz: 0 small craft, 1 escorts, 2 capital hulls. Each weapon books its own gap, so a big
     fight stays a mix of different guns instead of one gun repeated; small craft are lighter and higher, capital hulls deeper and louder */
  WG: { laser: .13, beam: .34, plasma: .2, ion: .22, mass: .3, torpedo: .32, flak: .26, acid: .17 },
  wpn(wk, sz, enemy, pan) { if (!SFX.ok()) return; const k = wk === "laser" ? (enemy ? "wp_needle" : "wp_laser") : { plasma: "wp_plasma", ion: "wp_ion", beam: "wp_beam", mass: "wp_rail", torpedo: "wp_torp", flak: "wp_flak", acid: "wp_spit" }[wk], F = k && sfxF(k);
    if (!F) { if (wk === "plasma" || wk === "torpedo") SFX.plasma(enemy); else SFX.laser(enemy); return; }
    if (SFX.busy("w_" + wk + (enemy ? 1 : 0), SFX.WG[wk] || .15)) return; const z = sz === 0 ? 0 : sz === 2 ? 2 : 1;
    SFX.pb(F, AU.ctx.currentTime, SFX_F[k] * [.62, .85, 1.1][z], pan, [1.22, 1, .84][z] * (enemy ? .92 : 1) * (.95 + Math.random() * .1), [.1, .16, .26][z]); },
  plasma(enemy) { if (!SFX.ok()) return;''')
# a capital hull's lance: its own weapon, where the ship stands
rep('if (!m.sb || m.tri < 0) SFX.laser(m.side === "d");', 'if (!m.sb || m.tri < 0) SFX.wpn(cprof((Q[m.s] || {}).k)[1], 2, m.side === "d", sp(hx, hy));')
# a shot leaves the ship
rep('if (f.first && !f.snd) { f.snd = 1; if (f.mis) SFX.swarm(f.n, sp(sx, sy)); }', 'if (f.first && !f.snd) { f.snd = 1; if (v.wk === "torpedo") SFX.wpn("torpedo", f.sz, f.side === "d", sp(sx, sy)); else if (f.mis) SFX.swarm(f.n, sp(sx, sy)); else if (v.wk && v.wk !== "none" && !v.ab) SFX.wpn(v.wk, f.sz, f.side === "d", sp(sx, sy)); }')
# the shot used to sound only where it landed: silent there now unless the new sounds are missing
rep('{ sp(ex, ey); if (v.wk === "plasma" || v.wk === "torpedo") SFX.plasma(f.side === "d");', '{ sp(ex, ey); if (sfxF("wp_laser")) {} else if (v.wk === "plasma" || v.wk === "torpedo") SFX.plasma(f.side === "d");')
open(p, "w", encoding="utf-8", newline="").write(s); print("p1361 ok")
