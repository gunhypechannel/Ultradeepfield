"""v1048: Anima makes no sound of his own (owner: "build it all" on keeping him silent): the chains' strain and shatter keep their steel,
stone and dissonant bells but lose the growl, the backward breath and the roar of what was bound (a deep hull groan and a sub boom take
their place). And the five eye attacks now fire in the Infernal Manifestation's fights too, whenever their siege rule is in force: the
attack in force is carried into those reports as well (an5)."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1048;", s); assert k == 1
rep("anGrowl(o, t + D * .25, D * .75, 52, 78, .13, D * .6);   /* something in the dark, waking */",
    "efxOsc(o, t + D * .25, \"sawtooth\", 38, 46, .06, D * .6, D * .75);   /* v1048 the hull of the prison groaning (no creature voice) */")
rep("efxNz(o, t + D - 1.1, \"bandpass\", 300, 5200, .9, .22, 1.05, 1.15);   /* the breath drawn in backwards, just before */",
    "efxNz(o, t + D - 1.1, \"lowpass\", 900, 160, .7, .12, 1.05, 1.15);   /* v1048 the chains drawing taut, just before */")
rep("anGrowl(o, t + .08, 2.2, 96, 41, .3, .06);   /* the roar of what was bound */",
    "efxOsc(o, t + .08, \"sine\", 48, 22, .42, .01, 2.2);   /* v1048 a sub boom where the roar was: Anima makes no sound of his own */")
rep("if (res.anAtk) { rep.anAtk = res.anAtk; rep.anBrk = res.anBrk;", "if (res.anAtk) { rep.anAtk = res.anAtk; rep.an5 = res.an5; rep.anBrk = res.anBrk;")
rep("lossD: lossesOf(res.start.d, res.dLeft) }); if (res.anAtk) rep.anAtk = res.anAtk;", "lossD: lossesOf(res.start.d, res.dLeft) }); if (res.anAtk) { rep.anAtk = res.anAtk; rep.an5 = res.an5; }")
rep("  if (res.anAtk) rep.anAtk = res.anAtk; if (sheet) closeSheet(); playBattle(rep); };", "  if (res.anAtk) { rep.anAtk = res.anAtk; rep.an5 = res.an5; } if (sheet) closeSheet(); playBattle(rep); };")
rep("else if (AN5[ak] && !A.ev.some(m => m.a === ak)) A.ev.push({ a: ak, t0: Math.max(1.6, end * .18) });",
    "else { const k5 = AN5[ak] ? ak : AN5[r.an5] ? r.an5 : null; if (k5 && !A.ev.some(m => m.a === k5)) A.ev.push({ a: k5, t0: Math.max(1.6, end * .18) }); } /* v1048 Infernal fights too */")
rep("const ak = (b.r || {}).anAtk, a5 = AN5[ak] ? ak : A.kind === \"up\" ? \"judge\" : null,", "const ak = (b.r || {}).anAtk, a5 = AN5[ak] ? ak : AN5[(b.r || {}).an5] ? b.r.an5 : A.kind === \"up\" ? \"judge\" : null,")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, """/* v1048 the siege attack in force, carried into the Infernal fights too */
{ const sf0 = anSgFight; anSgFight = function (x, f) { const r = sf0.apply(this, arguments); try { const o = AN_SGB[x.sgk], A0 = anAtkNow(f.arrive), k = A0 && A0.a[0]; if (r && o && (o.k === "up" || o.k === "inf") && AN5[k]) r.an5 = k; } catch (e) {} return r; }; }
""" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
