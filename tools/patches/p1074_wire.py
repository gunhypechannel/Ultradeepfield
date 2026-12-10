"""v1074 (owner: "Go with b, all approved" on the Judge lore draft):
* Who the Judge is (Option B, approved): the Architects' own judgement, given a body and left behind; the Seal Ledger on his hand is
  the only record they kept of who held the line. Shown in the Seal Ledger's Judge section.
* Last year's verdict lasts: Worthy puts a faint gold ring on Seal I's monument until its chapter ends, and everyone who earned a seal
  shard that year carries the title "Worthy of the Judge" in the ledger; Found Wanting starts the year with a higher Seal Strain (+8
  strain points) and the Advisor's promise line ("We have one year to undo this...") when the first build-up begins.
* Six new Advisor lines (approved, voiced): a seal marked gold / red, an omen opening another eye, the forecast falling to Wanting or
  reaching Worthy, one month before the Eclipse.
* GAME_V 1074."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1074;", s); assert k == 1

rep("function strainNow() { const P = strainPts(storyTally());", "function strainNow() { const P = strainPts(storyTally()) + jdWantP();")
rep('<small>THE ARCHITECTS\' LAST WARDEN</small><p class="note">${L} of 6 eyes open.',
    '<small>THE ARCHITECTS\' LAST WARDEN</small><p class="jdlore">When the Architects left, they left one part of themselves behind: their judgement, given a body. He weighs us the way they would have, and the Seal Ledger on his hand is the only record they kept of who held the line.</p><p class="note">${L} of 6 eyes open.')
rep('<small>LAST YEAR\'S VERDICT</small><b>${JUDGE_VN[last]}</b>${ECL_SAY[last] ? `<p>“${esc(ECL_SAY[last][1])}”</p>` : ""}</div>',
    '<small>LAST YEAR\'S VERDICT</small><b>${JUDGE_VN[last]}</b>${ECL_SAY[last] ? `<p>“${esc(ECL_SAY[last][1])}”</p>` : ""}${jdLastFx(last)}</div>')
# Worthy: a faint gold ring on Seal I until its chapter ends
rep('if (st === "held") { ec = Z.gold; em = .55 + .08 * Math.sin(tt * .7 + ch); ring = .75; halo = .38; }',
    'if (st === "held") { ec = Z.gold; em = .55 + .08 * Math.sin(tt * .7 + ch); ring = .75; halo = .38; } else if (ch === 1 && st === "soon" && Z.worthy) ring = .32; /* v1074 last year Worthy */')
rep("if (t > Z.lt) { Z.lt = t + 3000; try { Z.led = finLedger(T); Z.nx = sealNext(T); } catch (e) { Z.led = []; Z.nx = null; } }",
    "if (t > Z.lt) { Z.lt = t + 3000; try { Z.led = finLedger(T); Z.nx = sealNext(T); Z.worthy = jdLast(T) === \"worthy\"; } catch (e) { Z.led = []; Z.nx = null; } }")
# the gold / red line when his hand marks a seal
rep("document.body.appendChild(w); requestAnimationFrame(() => w.classList.add(\"on\")); setTimeout(() => { w.classList.remove(\"on\"); setTimeout(() => w.remove(), 900); }, 9000); }",
    "document.body.appendChild(w); requestAnimationFrame(() => w.classList.add(\"on\")); setTimeout(() => { w.classList.remove(\"on\"); setTimeout(() => w.remove(), 900); }, 9000); setTimeout(() => { try { say([d.st === \"held\" ? JD_SAY.gold : JD_SAY.red]); } catch (er) {} }, 2500); }")

JS = r"""/* v1074 the Judge: last year's verdict lasts, and the Advisor speaks of him (approved lines) */
const JD_SAY = { gold: "Gold on his hand, Commander. He saw that.", red: "Red. He'll carry that mark to the Eclipse.", eye: "Another eye is open. He's paying closer attention now.", want: "If he weighed us today, Commander, we'd be found wanting. We still have time.", worthy: "Seven seals. If the Eclipse came now, he'd find us worthy.", month: "One month until he weighs us. Every seal still counts." };
function jdLast(T) { try { const s0 = finLast("ecl", T); if (s0 != null && T - s0 < FIN_YEAR) return eclVerdict(s0); } catch (e) {} return null; }
function jdWantP() { try { return jdLast(now()) === "wanting" ? 8 : 0; } catch (e) { return 0; } }
function jdLastFx(v) { if (v === "worthy") { const sh = Object.values((S && S.sealSh) || {}).some(n => n > 0); return `<p class="note">Seal I's monument wears a faint gold ring until its chapter ends.${sh ? " <b style=\"color:#ffd27a\">Your title: Worthy of the Judge.</b>" : ""}</p>`; }
  if (v === "wanting") return `<p class="note">This year began with a heavier Seal Strain.</p>`; return `<p class="note">He is waiting to see what this year brings.</p>`; }
function jdTick() { if (!S || !S.intro || (typeof omQuiet === "function" && omQuiet())) return; const T = now(); S.jd = S.jd || {}; const J = S.jd;
  /* an omen opens another eye */
  const L = judgeLit(T); if (J.eye == null) J.eye = L; else if (L > J.eye) { J.eye = L; dirty(); try { say([JD_SAY.eye]); } catch (e) {} return; }
  if (!sealBegun(T)) return;
  /* the forecast */
  let h = 0; try { h = eclHeld(T); } catch (e) {} const v = judgeVerd(h); if (J.fc == null) J.fc = v; else if (v !== J.fc) { const was = J.fc; J.fc = v; dirty(); if (v === "wanting" && was === "weighed") { try { say([JD_SAY.want]); } catch (e) {} return; } if (v === "worthy") { try { say([JD_SAY.worthy]); } catch (e) {} return; } }
  /* a month before the Eclipse */
  let nx = null; try { nx = finNext("ecl", T); } catch (e) {} if (nx && nx - T < 30 * 864e5 && nx > T && J.mon !== nx) { J.mon = nx; dirty(); try { say([JD_SAY.month]); } catch (e) {} return; }
  /* the year after Found Wanting: her promise when the first build-up begins */
  const N = sealNext(T); if (N && N.ch === 1 && sealStage(N) >= 1 && jdLast(T) === "wanting" && J.prom !== N.at) { J.prom = N.at; dirty(); try { say([ECL_SAY.wanting[1]]); } catch (e) {} } }
setInterval(() => { try { jdTick(); } catch (e) {} }, 9000);
"""
anchor = "function judgeMoment() {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)
CSS = """.jdlore{font-style:italic;color:#cfeedd;opacity:.92}
</style></head><body>"""
i = s.find("</style></head><body>"); assert 0 < i < 90000
s = s[:i] + CSS + s[i + len("</style></head><body>"):]
open(p, "w", encoding="utf-8").write(s)
print("ok")
