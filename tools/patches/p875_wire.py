"""v875: boss and event planet skins (the owner's 14 paintings, cut by tools/evskin_cut.py), an Events tab in the skin catalogue,
Mythic skins at +10% to all three resources."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 874;", "const GAME_V = 875;")

# ---- the new worlds. Boss worlds are earned the first time you help bring their boss down and are never sold; the season worlds are
#      the final Void Pass reward of their season (and, like every season world before them, Mythic in the shop) ----
rep("for (const [k, n, cost, r, b, glow, d, a, p, e, f] of PX2) PXS[k] = { n, cost, r, b, glow, d, a, p, ec: e, f, v2: 1 };",
"""for (const [k, n, cost, r, b, glow, d, a, p, e, f] of PX2) PXS[k] = { n, cost, r, b, glow, d, a, p, ec: e, f, v2: 1 };
/* v875 boss and event worlds, painted by the owner. [key, name, price, glow, description, fallback look, its colours, glow colour, how it is earned] */
const PX_EVW = [
  ["levworld", "Leviathan's Wake", 2400, "#ff8a4a", "A world clawed open by the Leviathan's coils, scored with fire, a black hole staring from its storms.", "void", ["#0a0408", "#3a1a2a", "#ff8a3a"], [255, 140, 70], "wb:lev"],
  ["ovlworld", "Overlord's Dominion", 2400, "#ff4a6a", "Red-lit pyramids across a desert of violet fire, ruled from the great tomb at its heart.", "rock", ["#2a1406", "#a0582a", "#f0a060"], [255, 70, 110], "wb:ovl"],
  ["krksea", "The Kraken's Sea", 2400, "#a070ff", "A storm-dark ocean world, purple tentacles coiling through every current.", "ocean", ["#040818", "#1a1a5a", "#6a3aa0"], [170, 110, 255], "wb:krk"],
  ["tyrforge", "Iron Tyrant's Forge", 2400, "#ff8a3a", "A riveted war-world of cannons, chains and furnaces that never go out.", "metal", ["#1a0c08", "#6a3a22", "#c07040"], [255, 140, 60], "wb:tyr"],
  ["colshard", "Colossus Shardworld", 2400, "#b070ff", "A violet crystal world bound in steel rails, the quarry the Shard Colossus was cut from.", "void", ["#0a0418", "#3a1a6a", "#c080ff"], [180, 110, 255], "wb:col"],
  ["devmaw", "Devourer's Maw", 2400, "#a060ff", "Cables, machinery and fanged mouths that open straight onto the void.", "metal", ["#06040c", "#2a1a3a", "#7a4aaa"], [170, 90, 255], "wb:dev"],
  ["aexcrown", "Aexion's Crown", 2400, "#4ab8ff", "A blue crystal city on a world of storms, crowned by a beam of light.", "ice", ["#06142a", "#1a5a9a", "#9ad8ff"], [90, 190, 255], "sb:aex"],
  ["omegacube", "Omega Cube", 2400, "#3affd8", "A black machine cube sealed in a shell of teal light.", "metal", ["#020606", "#0a2a28", "#3affd8"], [60, 255, 215], "om"],
  ["aetworld", "Aetherion", 2400, "#ffc860", "Five realms around one burning cube, bound together in gold.", "void", ["#0a0612", "#5a2a6a", "#ffc860"], [255, 200, 100], "aet"],
  ["contam", "The First Contamination", 2400, "#4ac8ff", "A world laced with the proto-molecule's blue web, ghostly drifters trailing from its skies.", "ocean", ["#020814", "#0a2a5a", "#4ac8ff"], [80, 200, 255], ""],
  ["brood", "Brood World", 1500, "#9aff4a", "A world grown over with scaled flesh and glowing green egg-sacs.", "rock", ["#0a0a04", "#3a3a14", "#9aff4a"], [150, 255, 80], ""],
  ["lstation", "The Living Station", 2400, "#5fe8d0", "A world built into a station: dark citadels, teal rune rings and a beating blue core.", "metal", ["#06060c", "#2a2a3a", "#5fe8d0"], [95, 232, 208], ""],
  ["aperture", "The First Aperture", 2400, "#a07aff", "A storm world ringed by a rail, its heart opened into a violet portal.", "void", ["#060418", "#2a1a6a", "#a07aff"], [160, 120, 255], ""],
  ["shglacier", "Shattered Glacier", 1500, "#7ab8ff", "Grey mountains split by blue crystal and lightning, crossed by old rail lines.", "ice", ["#1a2030", "#6a7a9a", "#cfe0ff"], [120, 180, 255], ""]];
for (const [k, n, cost, glow, d, a, p, e, src] of PX_EVW) PXS[k] = { n, cost, r: "all", b: .1, glow, d, a, p, ec: e, f: {}, v2: 1, img: 1, src: src || null };
/* the Carcinid and Continuum worlds get their paintings */
Object.assign(PXS.abyssreef, { img: 1, d: "A tide-world overrun by the Carcinid: war-crabs, claw-cities and a cyan sea. Forged from the Carcinid tide." });
PXS.mimichive.img = 1; /* the owner's Mimic painting */
Object.assign(PXS.cntdebris, { img: 1, n: "Continuum Foundry", d: "A machine world of red-lit foundries, its soldiers sleeping in rows of glass. Forged from the Resurrection War." });
/* which boss pays which world, and how each event world is earned */
const PX_BOSS = { lev: "levworld", ovl: "ovlworld", krk: "krksea", tyr: "tyrforge", col: "colshard", dev: "devmaw" };
function pxEarn(k, why) { if (!S || !PXS[k]) return; S.pxOwn = S.pxOwn || {}; if (S.pxOwn[k]) return; S.pxOwn[k] = 1; dirty();
  setTimeout(() => { try { note(`New planet skin: ${PXS[k].n}! ${why} Put it on any world you hold from Rename & reskin.`, "win"); } catch (e) {} }, 2600); }
function pxSrcTxt(k) { const s = PXS[k]; if (!s) return ""; if (s.src) { const [t, b] = s.src.split(":"), wb = t === "wb" && WB[b] ? WB[b].n.replace(/^The /, "") : "";
    return t === "wb" ? `Help bring down the ${wb}` : t === "sb" ? `Help destroy ${(SBW[b] || {}).n || "the boss"}` : t === "om" ? "Help destroy the Omega Cube" : t === "aet" ? "Help bring down one of Aetherion's great bosses" : ""; }
  const v = typeof VP_SEASONS !== "undefined" ? VP_SEASONS.find(x => x[2] === k) : null; if (v) return `Void Pass final tier · ${v[0]}`;
  return { mimichive: "The Mimic swarm reward track" }[k] || ""; }
const pxIsEv = k => !!(PXS[k] && !PXS[k].prem && (PXS[k].src || pxSrcTxt(k)));""")
rep('].forEach(([l], i) => l.split(" ").forEach(k => PX_BAND_OF[k] = i));', '].forEach(([l], i) => l.split(" ").forEach(k => PX_BAND_OF[k] = i)); PX_BAND_OF.shglacier = 3; PX_BAND_OF.brood = 3; /* v875 owner: "put that one in epic for now" */')
# the season worlds that all shared the Signal Lattice get their own
rep('["The Continuum", "#ff3346", "signal"', '["The Continuum", "#ff3346", "cntdebris"')
rep('["The First Contamination", "#7ff0dc", "signal"', '["The First Contamination", "#7ff0dc", "contam"')
rep('["The Living Station", "#5fe8d0", "signal"', '["The Living Station", "#5fe8d0", "lstation"')
rep('["The First Aperture", "#9ff6ea", "signal"', '["The First Aperture", "#9ff6ea", "aperture"')

# ---- the rewards ----
rep('logReward(`Boss defeated · ${D.n}`, null, { shards: sh, item: it, runes: rn, kind: "battle" });',
    'logReward(`Boss defeated · ${D.n}`, null, { shards: sh, item: it, runes: rn, kind: "battle" }); if (PX_BOSS[key]) pxEarn(PX_BOSS[key], `Earned for helping bring down the ${D.n.replace(/^The /, "")}.`); /* v875 */')
rep('logReward(`${D.n} destroyed`, null, { shards: sh, item: it, runes: rn, kind: "battle" });',
    'logReward(`${D.n} destroyed`, null, { shards: sh, item: it, runes: rn, kind: "battle" }); if (k === "aex") pxEarn("aexcrown", "Earned for helping destroy Aexion."); /* v875 */')
rep('logReward("Omega Cube destroyed", null, { shards: sh, item: it, runes: frag, kind: "battle" });',
    'logReward("Omega Cube destroyed", null, { shards: sh, item: it, runes: frag, kind: "battle" }); pxEarn("omegacube", "Earned for helping destroy the Omega Cube."); /* v875 */')
rep('A.fr = (A.fr || 0) + fr; for (const m in extra)', 'A.fr = (A.fr || 0) + fr; pxEarn("aetworld", "Earned for helping bring down one of Aetherion\'s great bosses."); /* v875 */ for (const m in extra)')

# ---- Mythic worlds: +10% to all three (owner: "mythic planet skins should all give buffs to all 3 resources and also the percentage
#      should be a little higher to kind of bridge the gap for the premium planet skins percentages") ----
rep('[1000, "Mythic", "#ff5a7a", .15, .08]]', '[1000, "Mythic", "#ff5a7a", .10, .10]] /* v875 Mythic: +10% to all three */')
rep("s.band = pxBandOf(s.cost, k); const B = PX_BANDS[s.band];", "s.band = pxBandOf(s.cost, k); if (s.band === 5) s.r = \"all\"; const B = PX_BANDS[s.band];")
rep("<small><span class=\"shard\">◆</span>${fmt(c)} each · +${Math.round(PX_BANDS[bd][3] * 100)}% to one resource or +${Math.round(PX_BANDS[bd][4] * 100)}% to all</small>",
    "<small><span class=\"shard\">◆</span>${fmt(c)} each · ${bd === 5 ? \"+10% to metal, crystal and gas\" : `+${Math.round(PX_BANDS[bd][3] * 100)}% to one resource or +${Math.round(PX_BANDS[bd][4] * 100)}% to all`}</small>")

# ---- an Events tab in the catalogue (owner: "where can players preview these planet skins? Should we add an events skin tab?"):
#      Shop · Events · Premium. Events shows the boss worlds (locked until earned, with how to earn them) and the event and season worlds ----
rep("function pxSorted() { pxPrice(); const E = Object.entries(PXS), shop = E.filter(([k, s]) => !s.prem && !(s.retired && !pxOwned(k)))",
    "function pxSorted(tab) { pxPrice(); const E = Object.entries(PXS), shop = E.filter(([k, s]) => !s.prem && !pxIsEv(k) && !(s.retired && !pxOwned(k)))")
rep('if (prem.length) out.push(["~h", `<div class="pxband" style="--bc:#ffd25a"><b>Premium worlds</b><small>Unlocked by Premium tier</small></div>`]); return out.concat(prem); }',
    '''const ph = ["~h", `<div class="pxband" style="--bc:#ffd25a"><b>Premium worlds</b><small>Unlocked by Premium tier</small></div>`];
  if (tab === "ev") return pxEvSorted(); if (tab === "prem") return prem.length ? [ph].concat(prem) : []; if (tab === "shop") return out;
  if (prem.length) out.push(ph); return out.concat(prem).concat(pxEvSorted()); }
function pxEvSorted() { const E = Object.entries(PXS).filter(([k, s]) => pxIsEv(k) && !(s.retired && !pxOwned(k))), by = (a, b) => a[1].n.localeCompare(b[1].n), bo = E.filter(e => e[1].src).sort(by), ev = E.filter(e => !e[1].src).sort(by);
  return [["~h", `<div class="pxband" style="--bc:#ff5a7a"><b>Boss worlds</b><small>Earned in battle, never sold · +10% to metal, crystal and gas</small></div>`]].concat(bo,
    [["~h", `<div class="pxband" style="--bc:#5fe8d0"><b>Event and season worlds</b><small>Earned from events and the Void Pass, or bought with shards</small></div>`]], ev); }
const pxTabs = () => { const t = G.pxTab || "shop"; return `<div class="segc pxtabs">${[["shop", "Shop"], ["ev", "Events"], ["prem", "Premium"]].map(([k, l]) => `<button class="${t === k ? "on" : ""}" data-act="pxTab" data-v="${k}">${l}</button>`).join("")}</div>`; };
setTimeout(() => Object.assign(ACT, { pxTab: d => { G.pxTab = d.v; try { if (sheet) renderSheet(); else render(true); } catch (e) {} } }), 0); /* v875 */''')
rep('<div class="pxlist">${pxSorted().map(', '${pxTabs()}<div class="pxlist">${pxSorted(G.pxTab || "shop").map(')
rep(': s.prem ? `<button class="btn ghost sm" data-act="premOpen">🔒 Premium Tier ${s.prem}</button>` : `<button class="btn amber sm',
    ': s.prem ? `<button class="btn ghost sm" data-act="premOpen">🔒 Premium Tier ${s.prem}</button>` : s.src ? `<button class="btn ghost sm" disabled>🔒 Earned in battle</button>` : `<button class="btn amber sm')
rep('<em>${pxPerk(s)}</em>', '<em>${pxPerk(s)}</em>${pxIsEv(k) ? `<small class="pxsrc" style="display:block;color:#ffd27a;margin-top:2px">${s.src ? "⚔" : "✦"} ${esc(pxSrcTxt(k))}</small>` : ""}')
rep('if (s.prem) return toast(`${s.n} comes with Premium Tier ${s.prem}.`, "warn");', 'if (s.prem) return toast(`${s.n} comes with Premium Tier ${s.prem}.`, "warn"); if (s.src) return toast(`${s.n} can\'t be bought. ${pxSrcTxt(d.k)} to earn it.`, "warn"); /* v875 */')
open(p, "w", encoding="utf-8").write(s); print("ok")
