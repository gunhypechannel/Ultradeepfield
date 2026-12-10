"""v1076 (owner: "Build it ALL"): on the attack screen
* Battle orders: Combined arms (default), Focus fire (alpha strike +40% on contact, every gun on the most valuable target), Siege
  (turrets, the fortress and capital ships first) or Fighting retreat (fight at range and pull damaged squadrons out early: fewer
  losses, less damage). Your pick stays for every attack until you change it. The simulator's own doctrines do the work.
* Fleet loadouts: save the ships you've picked in one of three slots, and load a slot to fill the picker (capped by what's there).
* Decoy fleets: send one cheap ship that every other commander's radar (and the incoming-attack alert) sees as the whole fleet you
  picked. It reaches the target, fights nothing and turns for home. Only the ship and the fuel are spent.
* GAME_V 1076."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1076;", s); assert k == 1

rep("const docA = DOCTRINES[o.doc] ? o.doc :", "const docA = DOCTRINES[o.doc] ? o.doc : (typeof G !== \"undefined\" && G.me && aOwn === G.me && S && DOCTRINES[S.bOrd]) ? S.bOrd /* v1076 battle orders */ :")
rep('    ${speedBar(p, sel)}\n    <dl class="kv"><dt>Cargo space</dt><dd>${fmt(cargoOf(sel))}</dd></dl>',
    '    ${ordHTML()}${loadHTML(avail)}${decoyHTML(st)}${speedBar(p, sel)}\n    <dl class="kv"><dt>Cargo space</dt><dd>${fmt(cargoOf(sel))}</dd></dl>')
rep('  if (f.mission === "spy") return spyArrive(f, p);',
    '  if (f.mission === "spy") return spyArrive(f, p);\n  if (f.decoy) { note(`Your decoy reached ${p.name}. To every radar it looked like ${fmt(sumShips(f.shown || {}))} ships. It turns for home.`, "info"); return; } /* v1076 */')
rep("from: G.me, pid: f.pid, out: f.out, arrive: f.arrive, ox: f.ox, oy: f.oy, n: f.n,", "from: G.me, pid: f.pid, out: f.out, arrive: f.arrive, ox: f.ox, oy: f.oy, n: f.shown || f.n,")
rep("Math.round(back), sumShips(f.n), mvCode(f)]);", "Math.round(back), sumShips(f.shown || f.n), mvCode(f)]);")
rep('    const f = joint ? sendFleet(p, n, "attack", { arrive: arrive0, tt: arrive0 - T0, muster: jt }) : sendFleet(p, n, "attack"); if (!f) return; callAllies(f);',
    '    if (sheet && sheet.decoy && !joint) { const one = decoyShip(n); if (!one) return toast("A decoy needs one ship to fly it.", "warn"); const fD = sendFleet(p, { [one]: 1 }, "attack", { decoy: 1, shown: n }); if (!fD) return; sheet.decoy = 0; toast(`Decoy launched: one ${SH[one] ? SH[one].n : one} that looks like ${fmt(sumShips(n))} ships. Arrival in ${ftime(fD.arrive - now())}.`, "win"); closeSheet(); render(true); return; } /* v1076 */\n    const f = joint ? sendFleet(p, n, "attack", { arrive: arrive0, tt: arrive0 - T0, muster: jt }) : sendFleet(p, n, "attack"); if (!f) return; callAllies(f);')

JS = r"""/* v1076 battle orders, loadouts and decoys on the attack screen */
const BORD = [["balanced", "Combined arms", "Every squadron picks its most efficient target; badly damaged squadrons withdraw."], ["assault", "Focus fire", "Alpha strike on contact (+40% first volley), then every gun on the most valuable target. Fights to the end."], ["siege", "Siege", "Turrets, the fortress and capital ships first. Best with bombers and heavy hulls."], ["skirmish", "Fighting retreat", "Fight at range and pull damaged squadrons out early. Fewer losses, less damage dealt."]];
const bOrd = () => (S && DOCTRINES[S.bOrd]) ? S.bOrd : "balanced";
function ordHTML() { const o = bOrd(), d = BORD.find(x => x[0] === o); return `<div class="bord"><b>Battle orders</b><div class="segc">${BORD.map(([k, n]) => `<button class="${k === o ? "on" : ""}" data-act="bOrdSet" data-v="${k}">${n}</button>`).join("")}</div><small class="note">${esc(d[2])}</small></div>`; }
function loadHTML(avail) { const L = (S && S.fpre) || [], has = Object.values(pick || {}).some(v => v > 0);
  return `<div class="bload"><b>Loadouts</b><div class="bloads">${[0, 1, 2].map(i => { const x = L[i]; return `<div class="bls"><button class="btn ghost sm" data-act="loadUse" data-i="${i}" ${x ? "" : "disabled"}>${x ? `${esc(x.n)} · ${fmt(sumShips(x.s))}` : `Slot ${i + 1} · empty`}</button><button class="btn ghost sm blsv" data-act="loadSave" data-i="${i}" ${has ? "" : "disabled"} aria-label="Save the picked ships in slot ${i + 1}">💾</button></div>`; }).join("")}</div></div>`; }
function decoyHTML(st) { if (st !== "player" && st !== "hive") return ""; return `<button class="toggle${sheet.decoy ? " on" : ""}" data-act="decoyToggle"><span><b style="font-family:var(--f-display)">🎭 Send as a decoy</b><br><span class="note">One cheap ship flies, but every radar sees the whole fleet you picked. It fights nothing and turns for home.</span></span></button>`; }
function decoyShip(n) { const av = originAvail(); let best = null, bc = Infinity; for (const k in av) { if (!(av[k] > 0) || !SH[k] || k === "spyProbe" || k === "ark" || !(SH[k].atk > 0)) continue; const c = total(SH[k].c || {}); if (c < bc) { bc = c; best = k; } } return best; }
const LOAD_N = ["Boss killer", "Raid party", "Main fleet"];
"""
anchor = "function shPlanet() {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)
ACTS = """  bOrdSet: d => { if (!DOCTRINES[d.v]) return; S.bOrd = d.v; dirty(); renderSheet(); toast(`Battle orders: ${BORD.find(x => x[0] === d.v)[1]}. Every attack fights this way until you change it.`, "info"); },
  loadSave: d => { const i = +d.i, sel = Object.fromEntries(Object.entries(pick || {}).filter(([k, v]) => v > 0 && SH[k])); if (!Object.keys(sel).length) return; S.fpre = S.fpre || []; const old = S.fpre[i]; S.fpre[i] = { n: old ? old.n : LOAD_N[i], s: sel }; dirty(); renderSheet(); toast(`Saved to ${S.fpre[i].n}.`, "win"); },
  loadUse: d => { const x = (S.fpre || [])[+d.i]; if (!x) return; const av = originAvail(); for (const k in pick) delete pick[k]; let short = 0; for (const k in x.s) { const v = Math.min(x.s[k], av[k] || 0); if (v > 0) pick[k] = v; if (v < x.s[k]) short = 1; } renderSheet(); toast(short ? `${x.n} loaded (some ships aren't here).` : `${x.n} loaded.`, "info"); },
  decoyToggle: () => { if (!sheet) return; sheet.decoy = sheet.decoy ? 0 : 1; if (sheet.decoy) sheet.joint = 0; renderSheet(); },
  nameSave: () => {"""
rep("  nameSave: () => {", ACTS)
CSS = """.bord,.bload{display:grid;gap:6px;margin:10px 0}.bord .segc{display:flex;flex-wrap:wrap;gap:4px}.bord .segc button{flex:1 1 40%;font-size:.78rem}
.bloads{display:grid;gap:6px}.bls{display:flex;gap:6px}.bls .btn:first-child{flex:1;justify-content:flex-start;text-align:left}.blsv{flex:0 0 auto}
</style></head><body>"""
i = s.find("</style></head><body>"); assert 0 < i < 90000
s = s[:i] + CSS + s[i + len("</style></head><body>"):]
open(p, "w", encoding="utf-8").write(s)
print("ok")
