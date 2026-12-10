"""v1070 (owner: "Fix it all"):
* The first Academy step no longer loses players: "Choose your commander name" now opens its own small card (not the deep
  profile sheet) with a ready, unique name already filled in, a 🎲 button for another and one big Save. It opens by itself once
  nothing else is on screen; the coach points at Save.
* The second step, "Name your homeworld", gets the same small card (your capital's current name filled in, 🎲 for another).
* New commanders are not buried in Omen archive catch-up toasts: the backlog waits until the first Academy steps are done.
* A quiet title card shows the moment the page starts loading (a slow bar, no flashes), so phones never sit on a blank screen.
* GAME_V 1070."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1070;", s); assert k == 1

# step 1 opens the name card
rep("""ok: s => !!s.tutNm, open: () => ACT.profile({ u: G.me }), path: () => {""",
    """ok: s => !!s.tutNm, open: () => nmAsk(true), path: () => { if ($("#nmq")) return [['#nmq [data-act="nmqSave"]', "Tap Save, or type your own name first"], SHOWME];""")

rep("""ok: s => !!s.tutHw, open: () => ACT.skin({}), path: () =>""", """ok: s => !!s.tutHw, open: () => hwAsk(), path: () => $("#nmq") ? [['#nmq [data-act="hwqSave"]', "Tap Save, or type your own name first"], SHOWME] :""")

# the Omen backlog waits for the first Academy steps
rep("function omArchTick(T) { const wi = omenWk(T); if (wi < 0 || !ARCH.o_1) return false;",
    "function omArchTick(T) { const wi = omenWk(T); if (wi < 0 || !ARCH.o_1 || omQuiet()) return false; /* v1070 */")

# boot card right after <body>
BOOT = """</style></head><body>
<div id="boot" style="position:fixed;inset:0;z-index:2147483000;background:#05090f;color:#cfe0ff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;font:600 15px/1.3 system-ui,sans-serif;letter-spacing:.32em;transition:opacity 1.2s ease"><div style="font-size:1.35rem;text-shadow:0 0 18px rgba(120,170,255,.45)">ULTRA DEEP FIELD</div><div style="width:min(56vw,240px);height:3px;border-radius:2px;background:rgba(140,170,230,.14);overflow:hidden"><i style="display:block;height:100%;width:36%;background:linear-gradient(90deg,transparent,#8fb4ff,transparent);animation:bootb 2.6s ease-in-out infinite"></i></div><small style="font-weight:400;font-size:.68rem;letter-spacing:.28em;opacity:.55">CHARTING THE DEEP FIELD</small><style>@keyframes bootb{0%{transform:translateX(-110%)}100%{transform:translateX(310%)}}@media (prefers-reduced-motion:reduce){#boot i{animation:none!important;width:100%!important;opacity:.5}}</style></div>
<script>/* v1070 the title card while the game loads */document.addEventListener("DOMContentLoaded",function(){var b=document.getElementById("boot");if(!b)return;setTimeout(function(){b.style.opacity="0";b.style.pointerEvents="none";setTimeout(function(){b.remove()},1300)},250)});</script>
<title>Ultra Deep Field</title>"""
i = s.find("</style></head><body>\n<title>Ultra Deep Field</title>"); assert i > 0 and i < 60000, i
s = s[:i] + BOOT + s[i + len("</style></head><body>\n<title>Ultra Deep Field</title>"):]

JS = r"""/* v1070 the first Academy step: a small name card with a ready, unique name */
const omQuiet = () => { try { return !!(S && S.tut && !S.tut.off && S.tut.i < 6 && !S.tutOmQ); } catch (e) { return false; } };
const NMQ_A = ["Nova", "Vex", "Orion", "Kael", "Astra", "Riven", "Zeph", "Lyra", "Draco", "Sol", "Vega", "Rho", "Cass", "Ion", "Tal", "Sable", "Ember", "Juno", "Kade", "Nyra"],
  NMQ_B = ["star", "void", "rift", "flare", "storm", "shade", "fall", "wind", "forge", "crest", "wake", "light", "fang", "veil"];
function nmTaken(v) { const low = (v || "").toLowerCase(); return ["you", "hive", "unnamed commander", "commander", "admin", "advisor"].includes(low) || BOTS.some(b => b.name.toLowerCase() === low) || Object.entries(G.names || {}).some(([id, n]) => id !== G.me && (n || "").toLowerCase() === low); }
function nmSuggest() { for (let t = 0; t < 40; t++) { const r = a => a[Math.floor(Math.random() * a.length)], v = r(NMQ_A) + r(NMQ_B).replace(/^./, c => t % 2 ? c.toUpperCase() : c) + (t > 8 ? Math.floor(10 + Math.random() * 89) : ""); if (!nmTaken(v)) return v; } return "Nova" + Math.floor(1000 + Math.random() * 8999); }
function nmFirst() { const v = (G.myName || S.cname || "").trim(); return v.length >= 2 && v.length <= 20 && /^[\p{L}\p{N} ._'-]+$/u.test(v) && !nmTaken(v) ? v : nmSuggest(); }
function nmAsk(force) { if (!S || S.tutNm || $("#nmq")) return; if (sheet) { try { closeSheet(); } catch (e) {} } const w = document.createElement("div"); w.id = "nmq";
  w.innerHTML = `<div class="nmqc" role="dialog" aria-label="Choose your commander name"><small>COMMANDER REGISTRY</small><b>What should the galaxy call you?</b><p>Every commander sees this name. Keep this one or type your own; you can change it later from your portrait.</p>
    <div class="nmqr"><input id="cnin" maxlength="20" autocomplete="off" spellcheck="false" value="${esc(nmFirst())}"><button class="nmqd" data-act="nmqRoll" aria-label="Another name">🎲</button></div>
    <button class="btn pri nmqs" data-act="nmqSave">Save name</button></div>`;
  document.body.appendChild(w); requestAnimationFrame(() => w.classList.add("on")); try { coachRender(true); } catch (e) {} }
const HWQ_A = ["Aurel", "Caldera", "Vesper", "Halcyon", "Meridian", "Solace", "Bastion", "Thule", "Kepler", "Elysia", "Ardent", "Nadir", "Corona", "Tessaly"], HWQ_B = ["Prime", "Major", "Reach", "Haven", "Hold", "Crown", "", "", ""];
function hwSuggest() { const r = a => a[Math.floor(Math.random() * a.length)]; return (r(HWQ_A) + " " + r(HWQ_B)).trim(); }
function hwAsk() { if (!S || S.tutHw || $("#nmq")) return; if (sheet) { try { closeSheet(); } catch (e) {} } const h = homePlanet(), cur = (S.homeName || (h && h.name) || "").trim(); const w = document.createElement("div"); w.id = "nmq";
  w.innerHTML = `<div class="nmqc" role="dialog" aria-label="Name your homeworld"><small>IMPERIAL CHARTS</small><b>Name our capital world</b><p>This is the heart of your empire. Keep its name or give it a new one; you can rename it later from the menu.</p>
    <div class="nmqr"><input id="hwnin" maxlength="20" autocomplete="off" spellcheck="false" value="${esc(cur.length >= 2 ? cur : hwSuggest())}"><button class="nmqd" data-act="hwqRoll" aria-label="Another name">🎲</button></div>
    <button class="btn pri nmqs" data-act="hwqSave">Save name</button></div>`;
  document.body.appendChild(w); requestAnimationFrame(() => w.classList.add("on")); try { coachRender(true); } catch (e) {} }
function nmBusy() { if (sheet || battle || !S || !S.faction) return true; for (const el of document.querySelectorAll("#anbo,#authw,#celeb,#chr,#cine,#opn,#ftour,#levin,#sessw,#rvbox,#convcard,#fbW,#clipcard,#omcine,#hccine,#gwjp,#xsgrow,#shotbox,#xs3,#fmnewv")) { const c = getComputedStyle(el); if (c.display !== "none" && c.visibility !== "hidden" && +c.opacity > .05) return true; } return false; }
setInterval(() => { try { if (!S || !tutOn() || !G.me || document.hidden || $("#nmq")) return; const st = TUT[S.tut.i]; if (!st || !/^(Choose your commander name|Name your homeworld)$/.test(st.t)) return; if (nmBusy()) { S._nmW = 0; return; } if ((S._nmW = (S._nmW || 0) + 1) >= 2) (st.t === "Name your homeworld" ? hwAsk() : nmAsk()); } catch (e) {} }, 1500);
setInterval(() => { try { if (S && !S.tutOmQ && S.tut && (S.tut.off || S.tut.i >= 6)) { S.tutOmQ = 1; dirty(); } } catch (e) {} }, 5000);
"""
anchor = "function coachRender(force) {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)

ACTS = """  nmqRoll: () => { const i = $("#nmq #cnin"); if (i) { i.value = nmSuggest(); i.focus(); } },
  nmqSave: () => { ACT.nameSave(); if (S.tutNm) { const w = $("#nmq"); if (w) { w.classList.remove("on"); setTimeout(() => w.remove(), 500); } try { coachRender(true); } catch (e) {} } },
  hwqRoll: () => { const i = $("#nmq #hwnin"); if (i) { i.value = hwSuggest(); i.focus(); } },
  hwqSave: () => { const v = (($("#hwnin") || {}).value || "").replace(/[^\\p{L}\\p{N} '\\-]/gu, "").replace(/\\s+/g, " ").trim().slice(0, 20); if (v.length < 2) return toast("Use at least 2 letters or numbers.", "warn");
    S.homeName = v; S.tutHw = 1; const h = homePlanet(); if (h) { h.name = v; putPlanet(h); } dirty(); toast(`Our capital is ${v}.`, "win"); const w = $("#nmq"); if (w) { w.classList.remove("on"); setTimeout(() => w.remove(), 500); } render(true); try { coachRender(true); } catch (e) {} },
  nameSave: () => {"""
rep("  nameSave: () => {", ACTS)

CSS = """#nmq{position:fixed;inset:0;z-index:260;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,5,12,.62);opacity:0;transition:opacity .5s ease}#nmq.on{opacity:1}
#nmq .nmqc{width:min(92vw,380px);display:grid;gap:10px;padding:20px 18px;border-radius:16px;background:linear-gradient(160deg,#0d1628,#070b16);border:1px solid rgba(130,170,255,.28);box-shadow:0 18px 50px rgba(0,0,0,.6);color:#e6eeff}
#nmq small{letter-spacing:.26em;font-size:.66rem;color:#8fb4ff}#nmq b{font-size:1.2rem}#nmq p{margin:0;font-size:.86rem;opacity:.78;line-height:1.4}
#nmq .nmqr{display:flex;gap:8px}#nmq input{flex:1;min-width:0;font-size:1.1rem;padding:12px;border-radius:10px;border:1px solid rgba(130,170,255,.35);background:#050913;color:#fff}
#nmq .nmqd{font-size:1.3rem;padding:0 14px;border-radius:10px;border:1px solid rgba(130,170,255,.35);background:#0f1a30;color:#fff}#nmq .nmqs{font-size:1.05rem;padding:13px}
</style></head><body>"""
i = s.find("</style></head><body>"); assert 0 < i < 60000
s = s[:i] + CSS + s[i + len("</style></head><body>"):]
open(p, "w", encoding="utf-8").write(s)
print("ok")
