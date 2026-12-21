"""v1279 sliders and typed amounts on the Transfer screen (owner, with a screenshot of the From / To transfer screen: "Nothing has changed
looks exactly the same"). v1278 put sliders on the attack picker; this screen has its own rows of 0% / 25% / 50% / 100% buttons for each
resource and each ship type. Every row now also has a slider and a box to type the exact amount (the % buttons stay as shortcuts), and
saved formations (from v1278) appear here too. An exact amount is kept in st.lsn (ships) / st.lrn (resources) until a % button is used."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1279;", s); assert k == 1
rep("const want = { m: Math.floor(src.m * pct.m / 100), c: Math.floor(src.c * pct.c / 100), g: Math.floor(src.g * pct.g / 100) };",
    "const lrn = st.lrn || {}, wq = r => lrn[r] != null ? Math.max(0, Math.min(Math.floor(src[r]), lrn[r])) : Math.floor(src[r] * pct[r] / 100), want = { m: wq(\"m\"), c: wq(\"c\"), g: wq(\"g\") }; /* v1279 an exact amount wins */")
rep("else if (mode === \"pick\") { for (const k in avail) { const v = Math.floor(avail[k] * (spct[k] || 0) / 100); if (v > 0) n[k] = v; } }",
    "else if (mode === \"pick\") { const lsn = st.lsn || {}; for (const k in avail) { const v = lsn[k] != null ? Math.max(0, Math.min(avail[k], lsn[k])) : Math.floor(avail[k] * (spct[k] || 0) / 100); if (v > 0) n[k] = v; } }")
rep("""data-act="logiPct" data-r="${r}" data-p="${v}">${v}%</button>`).join("")}</div></div>`).join("")}""",
    """data-act="logiPct" data-r="${r}" data-p="${v}">${v}%</button>`).join("")}</div>${lgSl("r", r, L.want[r], Math.floor(L.src[r]))}</div>`).join("")}""")
rep("""data-act="logiShip" data-k="${k}" data-p="${x}">${x}%</button>`).join("")}</div></div>`; }).join("") || '<p class="note">No ships here.</p>'}</div>` : ""}""",
    """data-act="logiShip" data-k="${k}" data-p="${x}">${x}%</button>`).join("")}</div>${lgSl("s", k, (L.n || {})[k] || 0, v)}</div>`; }).join("") || '<p class="note">No ships here.</p>'}</div>${lgPreHTML(L.avail)}` : ""}""")
rep("  logiPct: d => { const s = logiSt(); s.lr = s.lr || { m: 0, c: 0, g: 0 }; s.lr[d.r] = +d.p || 0; logiRedraw(); },",
    "  logiPct: d => { const s = logiSt(); s.lr = s.lr || { m: 0, c: 0, g: 0 }; s.lr[d.r] = +d.p || 0; if (s.lrn) delete s.lrn[d.r]; logiRedraw(); },")
rep("  logiShip: d => { const s = logiSt(); s.ls = s.ls || {}; s.ls[d.k] = +d.p || 0; logiRedraw(); },",
    "  logiShip: d => { const s = logiSt(); s.ls = s.ls || {}; s.ls[d.k] = +d.p || 0; if (s.lsn) delete s.lsn[d.k]; logiRedraw(); },")
JS = r'''
/* v1279 the Transfer screen's sliders, typed amounts and saved formations */
function lgSl(t, k, val, max) { if (!(max > 0)) return ""; const p = Math.round(val / max * 100); return `<div class="lgsl"><input class="pkrange" type="range" min="0" max="${max}" step="1" value="${val}" data-lg="${t}:${k}" style="--p:${p}%" aria-label="Amount"><input class="minput lgnum" type="number" inputmode="numeric" min="0" max="${max}" value="${val}" data-lgn="${t}:${k}" aria-label="Exact amount"></div>`; }
function lgPreHTML(av) { const L = (typeof pkPre === "function" ? pkPre() : []); if (!L.length) return ""; return `<div class="pkpre"><small class="note" style="width:100%">Your formations</small>${L.map((f, i) => `<span class="pkpc"><button data-act="lgPreUse" data-i="${i}">${esc(f.n)}</button></span>`).join("")}</div>`; }
function lgSet(t, k, v) { const st = logiSt(); if (t === "s") { st.lsn = st.lsn || {}; st.lsn[k] = Math.max(0, Math.floor(+v || 0)); } else { st.lrn = st.lrn || {}; st.lrn[k] = Math.max(0, Math.floor(+v || 0)); } }
document.addEventListener("input", e => { const el = e.target; if (!el || !el.dataset) return; const a = el.dataset.lg || el.dataset.lgn; if (!a) return; const [t, k] = a.split(":"); lgSet(t, k, el.value);
  if (el.dataset.lg) { pkSlStyle(el); const n = el.parentElement && el.parentElement.querySelector(".lgnum"); if (n) n.value = el.value; const b = el.closest(".lres") && el.closest(".lres").querySelector(".ci b"); if (b) b.textContent = fmt(+el.value); el.closest(".lres") && el.closest(".lres").querySelectorAll(".seg button.on").forEach(x => x.classList.remove("on")); }
  else { clearTimeout(lgSet._t); lgSet._t = setTimeout(() => { logiRedraw(); const n = document.querySelector(`[data-lgn="${a}"]`); if (n) { n.focus(); try { const L = n.value.length; n.setSelectionRange(L, L); } catch (x) {} } }, 600); } });
document.addEventListener("change", e => { const el = e.target; if (el && el.dataset && el.dataset.lg) logiRedraw(); });
setTimeout(() => Object.assign(ACT, { lgPreUse: d => { const f = pkPre()[+d.i]; if (!f) return; const st = logiSt(); st.lmode = "pick"; st.lsn = {}; st.ls = {}; for (const k in f.s) st.lsn[k] = f.s[k]; logiRedraw(); toast(`“${f.n}” picked (as many as are here).`, "info"); } }), 0);
(() => { const st = document.createElement("style"); st.textContent = `.lres{flex-wrap:wrap}.lres .lgsl{flex:1 0 100%;display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:10px;align-items:center;margin:2px 0 6px}.lres .lgnum{width:100%;text-align:right;padding:6px 8px}`; document.head.appendChild(st); })();
'''
rep('function pnFight(x, f) {', JS + '\nfunction pnFight(x, f) {')
rep("const pc = (L.spct || {})[k] || 0; return `<div class=\"lres\"><span class=\"ci\"><b>${fmt(Math.floor(v * pc / 100))}</b>",
    "const pc = (L.spct || {})[k] || 0, ex = (logiSt().lsn || {})[k] != null; return `<div class=\"lres\"><span class=\"ci\"><b>${fmt((L.n || {})[k] || 0)}</b>")
rep('<button class="${pc === x ? "on" : ""}" data-act="logiShip"', '<button class="${pc === x && !ex ? "on" : ""}" data-act="logiShip"')
rep('<button class="${L.pct[r] === v ? "on" : ""}" data-act="logiPct"', '<button class="${L.pct[r] === v && (logiSt().lrn || {})[r] == null ? "on" : ""}" data-act="logiPct"')
open(p, "w").write(s); print("p1279 ok")
