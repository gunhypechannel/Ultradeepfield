"""v1073 (owner: "Build it all": the Judge tied into the story, and a less cluttered Advisor):
THE JUDGE (only what the game already says about him: the Architects' last Warden, an eye opens as the omens pass, the Seal Ledger on
his hand, the Verdict at the Eclipse: seven or more seals held Worthy, four to six Weighed, three or fewer Wanting)
* The Seal Ledger gains "The Judge": his painting with the eyes that are open and the gold / red marks on his hand, the countdown to the
  Verdict, a live forecast ("if the Eclipse came today: Weighed, 5 held; hold 2 more for Worthy"), last year's verdict with her words
  for it, the Judge's notes (every choice that moved the Seal Strain, and the Titans built), and your record before him.
* When a chapter's result is filed, a small card shows his hand marking that seal gold or red (tap for the ledger; it fades by itself).
* The Omen card shows how many of his six eyes are open, and when this omen opened one.
THE ADVISOR
* A new setting, Advisor style: Compact (the default), Full or Voice only. Compact shows her as a small round portrait with a one-line
  caption under the top bar; it never covers the screen or blocks taps, moves on by itself when she finishes speaking, can be tapped
  for the next line, and can be swiped away (or ✕). The full portrait stays for the first Academy steps and scripted scenes.
* GAME_V 1073."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1073;", s); assert k == 1

# ---- the Advisor: compact mode ----
rep('const w = document.createElement("div"); w.id = "adv";\n    w.innerHTML = `<div class="advscrim" data-act="advSkip">',
    'const w = document.createElement("div"); w.id = "adv"; if (advCompact()) { w.className = "cmp" + (advSty() === "voice" ? " vo" : ""); w.innerHTML = `<div class="advc" data-act="advNext" role="status" aria-label="Message from ${ADV}"><img class="advcimg" src="${advArt()}" alt=""><div class="advct"><b>${ADV}</b><span class="say" id="advt"></span></div><button class="advcx" data-act="advSkip" aria-label="Dismiss">✕</button></div>`; $("#app").appendChild(w); advcArm(w); } else {\n    w.innerHTML = `<div class="advscrim" data-act="advSkip">')
rep('    $("#app").appendChild(w);\n  }\n  try { $("#adv").classList.toggle("color", advColor()); } catch (e) {} /* v576 */',
    '    $("#app").appendChild(w); }\n  }\n  try { $("#adv").classList.toggle("color", advColor()); } catch (e) {} /* v576 */')
rep("${advChRow()}", "${advChRow()}${advStyRow()}", 3)

JS_ADV = r"""/* v1073 the Advisor, compact: a small portrait and a caption under the top bar, never over the game */
const advSty = () => (S && S.advSty) || "cmp";
function advCompact() { if (advSty() === "full" || G.advThen || G.advBig) return false; try { if (tutOn() && S.tut.i < 2) return false; } catch (e) {} return true; }
const advStyRow = () => `<div class="tgl advchr"><span>Advisor style<small>${advSty() === "full" ? "Her full portrait and a text box" : advSty() === "voice" ? "Just her portrait; she speaks, nothing to read" : "A small portrait and one line under the top bar; never in the way"}</small></span><span class="advseg" role="group" aria-label="Advisor style">${[["cmp", "Compact"], ["full", "Full"], ["voice", "Voice only"]].map(([v, l]) => `<button class="${advSty() === v ? "on" : ""}" data-act="advStySet" data-v="${v}" aria-pressed="${advSty() === v}">${l}</button>`).join("")}</span></div>`;
function advcArm(w) { const c = w.querySelector(".advc"); if (!c) return; let x0 = null, y0 = 0; c.addEventListener("touchstart", e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
  c.addEventListener("touchend", e => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { c.style.transform = `translateX(${dx > 0 ? 120 : -120}%)`; c.style.opacity = "0"; setTimeout(() => { try { advSkip(); } catch (er) {} }, 220); } }, { passive: true }); }
setInterval(() => { try { const w = $("#adv"); if (!w || !w.classList.contains("cmp") || !advLines || !advLines.length) return; const L = advLines[0], n = Date.now(); if (G.advcL !== L) { G.advcL = L; G.advcT = n; }
  const a = VOICE.el, talk = !!(a && VOICE.on && !a.paused && !a.ended && a.currentTime > 0); w.classList.toggle("talk", talk);
  const need = Math.min(9000, Math.max(2600, L.length * 55)); if ((!talk && n - G.advcT > need) || n - G.advcT > 22000) advNext(); } catch (e) {} }, 400);
"""

# ---- the Judge ----
JS_J = r"""/* v1073 THE JUDGE in the Seal Ledger: his painting (eyes open, the ledger marks), the Verdict countdown and forecast, last year's verdict,
   his notes (the choices that moved the Seal Strain) and your record before him. Only what the game already says about him. */
const JUDGE_ARR = [1, 2, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6];
function judgeVerd(h) { return h >= 7 ? "worthy" : h >= 4 ? "weighed" : "wanting"; }
const JUDGE_VN = { worthy: "Worthy", weighed: "Weighed", wanting: "Found Wanting" }, JUDGE_VC = { worthy: "#ffd27a", weighed: "#7dffa0", wanting: "#ff5a4a" };
function judgeArtHTML(L, led, mk) { const eyes = JUDGE_EYE.map(([x, y], i) => `<i class="jde${i < L ? " on" : ""}" style="left:${x / 11}%;top:${y / 6.2}%"></i>`).join("");
  const marks = JUDGE_MARK.map(([x, y], i) => { const q = led.find(z => z.ch === i + 1), st = q ? q.st : "soon"; return `<i class="jdm ${st}${mk === i + 1 ? " mk" : ""}" style="left:${x / 11}%;top:${y / 6.2}%"></i>`; }).join("");
  return `<div class="jdart"><img src="art/celestial.jpg" alt="The Judge">${eyes}${marks}</div>`; }
function judgePanel(T) { const L = judgeLit(T), led = finLedger(T), h = (() => { try { return eclHeld(T); } catch (e) { return led.filter(x => x.st === "held").length; } })(), left = led.filter(x => x.st === "soon" || x.st === "live").length, v = judgeVerd(h);
  let nx = null; try { nx = finNext("ecl", T); } catch (e) {} let last = null; try { const s0 = finLast("ecl", T); if (s0 != null && T - s0 < FIN_YEAR) last = eclVerdict(s0); } catch (e) {}
  const need = v === "worthy" ? 0 : 7 - h, zone = `<div class="jdmeter"><div class="jdz wanting">Wanting</div><div class="jdz weighed">Weighed</div><div class="jdz worthy">Worthy</div><i style="left:${Math.min(100, h * 10)}%"></i></div>`;
  const fc = sealBegun(T) ? `<p>If the Eclipse came today: <b style="color:${JUDGE_VC[v]}">${JUDGE_VN[v]}</b> · ${h} seal${h === 1 ? "" : "s"} held. ${need > 0 ? (need <= left ? `Hold ${need} more of the ${left} still to come for Worthy.` : `Worthy is out of reach this year; ${left} still to come.`) : "Keep them holding."}</p>` : `<p>He is still waking: the Ten Seals have not begun. Seven or more held at the Eclipse: Worthy. Four to six: Weighed. Three or fewer: Found Wanting.</p>`;
  /* his notes: the choices that moved the Seal Strain */
  const c = S.choices || {}, notes = []; for (const k of ["warden", "pdata", "signal", "queen", "harb"]) { const v2 = c[k]; if (!v2 || !STRAIN_W[k] || STRAIN_W[k][v2] == null) continue; const w = STRAIN_W[k][v2], C = STORY_CH.find(x => x.id === k), rec = k === "harb" ? (v2 === "wake" ? "You woke the Eclipse Harbinger. He will name you at the Eclipse." : "You bound the Eclipse Harbinger with a Warden's heart.") : C && C.out && C.out[v2] ? C.out[v2].rec : v2;
    notes.push(`<li class="${w > 0 ? "up" : "dn"}"><span><b>${esc(k === "harb" ? "The Eclipse Harbinger" : C ? C.t : k)}</b>${esc(rec)}</span><em>${w > 0 ? "▲ strain" : "▼ strain"}</em></li>`); }
  const tn = titansOwned(); if (tn) notes.push(`<li class="up"><span><b>Titans</b>You command ${tn} Titan${tn === 1 ? "" : "s"}. Every Titan built strains the seals.</span><em>▲ strain</em></li>`);
  const sh = S.sealSh || {}, shN = Object.values(sh).reduce((a, b) => a + (b | 0), 0), pat = Object.values(S.sealW || {}).reduce((a, b) => a + (b | 0), 0), fights = Object.keys(S.sealHt || {}).length;
  return `<h2 class="sec">👁 The Judge</h2><div class="jdcard">${judgeArtHTML(L, led)}<div class="jdbody"><small>THE ARCHITECTS' LAST WARDEN</small><p class="note">${L} of 6 eyes open. He carries the Seal Ledger on his hand: gold for a seal held, red for a seal cracked.${nx ? ` The Verdict, at the Eclipse: <b data-end="${nx}">${ftime(nx - T)}</b>.` : ""}</p>${zone}${fc}
    ${last ? `<div class="jdlast" style="--vc:${JUDGE_VC[last]}"><small>LAST YEAR'S VERDICT</small><b>${JUDGE_VN[last]}</b>${ECL_SAY[last] ? `<p>“${esc(ECL_SAY[last][1])}”</p>` : ""}</div>` : ""}</div></div>
    <h2 class="sec">The Judge's notes</h2>${notes.length ? `<ol class="jdnotes">${notes.join("")}</ol>` : `<p class="note">Nothing you've chosen has moved the seals yet. Choices that strain or ease them are written here.</p>`}
    <div class="jdrec"><div><b>${shN}</b><small>seal shards</small></div><div><b>${pat}</b><small>breach patrols</small></div><div><b>${fights}</b><small>finales fought</small></div></div>`; }
/* the moment a seal's result is filed: his hand marks it */
function judgeMoment() { if (!S || !S.sealDisp || $("#jdmo") || $("#adv") || battle || G.chr || G.cineOn) return; S.jdmSeen = S.jdmSeen || {}; const T = now();
  const e = Object.entries(S.sealDisp).find(([k, d]) => !S.jdmSeen[k] && T - d.at < 5 * 864e5); if (!e) return; const [key, d] = e; S.jdmSeen[key] = 1; dirty();
  const w = document.createElement("div"); w.id = "jdmo"; w.innerHTML = `<button class="jdmo ${d.st}" data-act="sealOpen" data-ch="${d.ch}">${judgeArtHTML(judgeLit(T), finLedger(T), d.ch)}<span><small>THE JUDGE</small><b>Seal ${SEAL_RN[d.ch - 1]} · ${d.st === "held" ? "marked gold" : "marked red"}</b><em>The seal ${d.st === "held" ? "held" : "cracked"}. Tap for the Seal Ledger.</em></span></button>`;
  document.body.appendChild(w); requestAnimationFrame(() => w.classList.add("on")); setTimeout(() => { w.classList.remove("on"); setTimeout(() => w.remove(), 900); }, 9000); }
setInterval(() => { try { judgeMoment(); } catch (e) {} }, 7000);
/* the Omen card: his eyes */
setTimeout(() => { try { const o0 = shOmen2; shOmen2 = function () { const h = o0.apply(this, arguments); try { const T = now(), wi = omenWk(T); if (wi < 0 || wi >= JUDGE_ARR.length) return h; const L = JUDGE_ARR[wi], op = wi > 0 && JUDGE_ARR[wi] > JUDGE_ARR[wi - 1] || wi === 0;
  const chip = `<button class="jdchip" data-act="sealOpen" data-ch="0">👁 <b>The Judge</b> · ${L} of 6 eyes open${op ? " · this omen opened one" : ""}<i>›</i></button>`; const i = h.indexOf('<h2 class="sec"'); return i < 0 ? h + chip : h.slice(0, i) + chip + h.slice(i); } catch (e) { return h; } }; } catch (e) {} }, 0);
"""
anchor = "function finScars(W, t, T) {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS_J + JS_ADV + anchor)

rep('    <h2 class="sec">Your seal shards · ${shN} of 10</h2>', '    ${judgePanel(T)}\n    <h2 class="sec">Your seal shards · ${shN} of 10</h2>')
rep("  advChSet: d => {", "  advStySet: d => { S.advSty = d.v; dirty(); const a = $(\"#adv\"); if (a) { try { advSkip(); } catch (e) {} } if (sheet) renderSheet(); else render(true); toast(d.v === \"full\" ? \"Advisor: full portrait.\" : d.v === \"voice\" ? \"Advisor: voice only.\" : \"Advisor: compact.\", \"info\"); },\n  advChSet: d => {")

CSS = """#adv.cmp{opacity:1!important;filter:none!important;animation:none!important;background:none!important;inset:auto;position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 180px);padding-top:0;transform:translateX(-50%);z-index:120;width:min(92vw,420px);pointer-events:none;display:flex;justify-content:center}
#adv.cmp .advc{pointer-events:auto;display:flex;align-items:center;gap:10px;width:100%;padding:6px 8px 6px 6px;border-radius:30px;background:rgba(7,12,26,.95);border:1px solid rgba(120,180,255,.38);box-shadow:0 6px 22px rgba(0,0,0,.45);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:advcIn .4s ease;transition:transform .22s ease,opacity .22s ease}
#adv.cmp .advcimg{width:44px;height:44px;border-radius:50%;object-fit:cover;object-position:50% 12%;flex:0 0 auto;border:2px solid rgba(120,180,255,.55);box-shadow:0 0 0 0 rgba(120,190,255,.5)}
#adv.cmp.talk .advcimg{animation:advcTalk 1.4s ease-in-out infinite}
#adv.cmp .advct{flex:1;min-width:0;display:grid;gap:1px}#adv.cmp .advct b{font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:#8fc4ff}
#adv.cmp .advct .say{font-size:.84rem;line-height:1.3;color:#eef4ff;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
#adv.cmp .advcx{flex:0 0 auto;width:28px;height:28px;border-radius:50%;border:0;background:rgba(255,255,255,.08);color:#cfe0ff;font-size:.8rem}
#adv.cmp.vo{width:auto}#adv.cmp.vo .advc{width:auto;padding:4px}#adv.cmp.vo .advct,#adv.cmp.vo .advcx{display:none}
@keyframes advcIn{from{opacity:0;transform:translateY(-10px)}}@keyframes advcTalk{50%{box-shadow:0 0 0 6px rgba(120,190,255,.0),0 0 14px rgba(120,190,255,.55)}}
@media (prefers-reduced-motion:reduce){#adv.cmp .advc,#adv.cmp.talk .advcimg{animation:none}}
.jdcard,.jdnotes,.jdrec{flex-shrink:0}.jdcard{border:1px solid rgba(120,255,150,.25);border-radius:14px;overflow:hidden;background:#050a08;margin-bottom:12px}
.jdart{position:relative;aspect-ratio:1100/619}.jdart img{width:100%;height:100%;object-fit:cover;display:block}
.jde,.jdm{position:absolute;width:3.2%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none}.jde{background:radial-gradient(circle,#02060a 40%,rgba(2,6,4,.9) 60%,transparent 72%)}
.jde.on{background:radial-gradient(circle,#fff 0,rgba(215,255,225,.8) 35%,transparent 70%);animation:jdeye 3.4s ease-in-out infinite}
.jdm{width:4%}.jdm.held{background:radial-gradient(circle,#fff8dc 0,rgba(255,200,90,.85) 40%,transparent 72%)}.jdm.cracked{background:radial-gradient(circle,#ffd0c4 0,rgba(255,50,30,.85) 40%,transparent 72%);animation:jdcrk 1.6s ease-in-out infinite}
.jdm.live{background:radial-gradient(circle,#fff 0,rgba(200,230,255,.8) 40%,transparent 72%);animation:jdeye 1.8s ease-in-out infinite}.jdm.mk{animation:jdmk 2.2s ease-out 2}
@keyframes jdeye{50%{opacity:.7}}@keyframes jdcrk{50%{opacity:.45}}@keyframes jdmk{0%{transform:translate(-50%,-50%) scale(.2)}40%{transform:translate(-50%,-50%) scale(2.6)}100%{transform:translate(-50%,-50%) scale(1)}}
.jdbody{padding:12px 14px;display:grid;gap:8px}.jdbody small{letter-spacing:.22em;font-size:.62rem;color:#7dffa0}.jdbody p{margin:0;font-size:.86rem;line-height:1.45}
.jdmeter{position:relative;display:grid;grid-template-columns:4fr 3fr 3fr;height:24px;border-radius:12px;overflow:visible;font-size:.62rem;letter-spacing:.12em;text-transform:uppercase}
.jdz{display:grid;place-items:center;color:#0b0f14;font-weight:700}.jdz.wanting{background:#ff5a4a;border-radius:12px 0 0 12px}.jdz.weighed{background:#7dffa0}.jdz.worthy{background:#ffd27a;border-radius:0 12px 12px 0}
.jdmeter i{position:absolute;top:-5px;bottom:-5px;width:4px;margin-left:-2px;background:#fff;border-radius:2px;box-shadow:0 0 8px #fff}
.jdlast{border-left:3px solid var(--vc);padding:4px 0 4px 10px;display:grid;gap:2px}.jdlast b{color:var(--vc)}.jdlast p{font-style:italic;opacity:.85}
.jdnotes{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:6px}.jdnotes li{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:10px;background:#0a0f1c;border:1px solid rgba(160,180,220,.15);font-size:.82rem}
.jdnotes li span{display:grid;gap:2px;min-width:0}.jdnotes li em{font-style:normal;font-size:.72rem;white-space:nowrap}.jdnotes li.up em{color:#ff7a6a}.jdnotes li.dn em{color:#7dffa0}
.jdrec{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px}.jdrec div{display:grid;place-items:center;padding:10px 4px;border-radius:10px;background:#0a0f1c;border:1px solid rgba(160,180,220,.15)}.jdrec b{font-size:1.3rem}.jdrec small{font-size:.66rem;opacity:.7}
.jdchip{display:flex;align-items:center;gap:6px;width:100%;margin:10px 0;padding:10px 12px;border-radius:12px;border:1px solid rgba(120,255,150,.3);background:rgba(10,30,18,.6);color:#dfffe8;font-size:.84rem;text-align:left}.jdchip i{margin-left:auto;font-style:normal;opacity:.6}
#jdmo{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 176px);transform:translate(-50%,-12px);z-index:130;width:min(92vw,400px);opacity:0;transition:opacity .8s ease,transform .8s ease;pointer-events:none}#jdmo.on{opacity:1;transform:translate(-50%,0)}
#jdmo .jdmo{pointer-events:auto;display:flex;gap:10px;align-items:center;width:100%;padding:6px;border-radius:14px;background:rgba(4,10,8,.9);border:1px solid rgba(120,255,150,.3);color:#eef;text-align:left}#jdmo .jdmo.cracked{border-color:rgba(255,90,70,.45)}#jdmo .jdmo.held{border-color:rgba(255,210,122,.5)}
#jdmo .jdart{width:120px;flex:0 0 auto;border-radius:10px;overflow:hidden}#jdmo span{display:grid;gap:2px}#jdmo small{font-size:.6rem;letter-spacing:.22em;color:#7dffa0}#jdmo em{font-style:normal;font-size:.76rem;opacity:.75}
</style></head><body>"""
i = s.find("</style></head><body>"); assert 0 < i < 80000
s = s[:i] + CSS + s[i + len("</style></head><body>"):]
open(p, "w", encoding="utf-8").write(s)
print("ok")
