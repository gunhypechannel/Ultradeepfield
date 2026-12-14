"""v1182 COMPANION LORE AND SEASON KEEPSAKES (owner: "all approved, build all").
* Companion lore: every companion has three lines of its story, the first at bond level 2, the next at 5, the last at 10. They read
  in the Companion bond panel; a line not yet earned shows as a sealed line with the level that opens it.
* Season keepsakes: reach Void Pass tier 10 in a season and you keep that season's keepsake for good: a dated piece in the Hall of
  Deeds with one line of the season's story. Each keepsake pays a Rare Cache once. They cannot be bought or earned later: you had to
  be there.
GAME_V 1182."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1182;", s); assert k == 1
JS = r'''
/* ---------- v1182 companion lore and season keepsakes (owner approved: "all approved, build all") ---------- */
const CP_LORE = {
  orb: ["It woke in the reactor of your first ship and never went back to sleep.", "It hums a little brighter whenever your fleet comes home whole.", "Engineers swear it holds a charge no reactor ever gave it. It chose you."],
  cube: ["A sliver of the Omega Cube, small enough to hold and too stubborn to break.", "It solves itself while you sleep. Each morning it is a different shape.", "It remembers the great Cube it came from, and it does not want to go back."],
  shards: ["Pieces of a crystal moon that shattered before your sector had a name.", "They ring like glass when a storm is coming.", "Put back together, they would make a map. They are waiting for you to be ready."],
  dm: ["It weighs nothing and bends the light around it.", "Scanners read it as an empty space shaped like a sphere.", "Somewhere inside it a small dark star turns, slow and patient."],
  galaxy: ["A hologram of the whole sector, updated with every scout you send.", "It shows a little more of the dark each time you fight in it.", "Lately it has started drawing stars no scout has reached yet."],
  eye: ["It opened during the Chains and has watched over its keeper since.", "It sees what a fleet will do a heartbeat before the fleet does.", "Those who freed the chained world say the Eye was looking for one commander. It found you."],
  drone: ["A scout drone that came back from a mission nobody else survived.", "It keeps the flight log of every battle you have fought.", "It has started flying ahead of your fleet, as if it knows the way."],
  station: ["A working model of an orbital station, down to the docking lights.", "Its little shipyard builds nothing, but the lights never stop.", "Some say a whole crew lives aboard, too small to be seen. They salute you."],
  wisp: ["Born in the Mimic's season, it copies the light of whatever it is near.", "It took your colours first, then your temper.", "It has stopped copying. What it shows now is its own."],
  cdrone: ["A Continuum watcher, rebuilt to watch for you instead.", "It still hears the machine choir from the Resurrection War. It does not answer.", "It chose its side long ago. It flies on yours."],
  holo: ["An AI that lives in the light between your consoles.", "It learned your voice in a week and your tactics in a month.", "It asked for a name once. It has been thinking about yours since."],
  crab: ["A Carcinid scout that walked out of the abyss and stayed.", "Its shell is harder than most hulls in your fleet.", "The abyss still calls it home. It keeps choosing your deck."],
  levm: ["A young Leviathan, small enough to sleep on your star chart.", "It grows only when you are not looking.", "One day it will be too big for any hangar. It has decided to stay anyway."],
  aexm: ["A Construct built from Aexion warform parts, still learning to walk.", "It stands guard by the door when your fleet is out.", "Its makers built it to fight. It has learned to wait for you instead."],
  relic: ["Something older than the Pyramids, found in a field of wreckage.", "It warms when you open the Depths, and cools when you close them.", "The marks on it match the stone in the deepest vault. It is a key."] };
const CP_LORE_L = [2, 5, 10];
{ const h0 = cpBondHTML; cpBondHTML = function () { const h = h0.apply(this, arguments); try { const M = cmOf(), id = M.eq && M.eq.cp, L = id && CP_LORE[id]; if (!L) return h; const lv = cpBond(id).lv;
    const lore = `<div class="cplore"><small>Its story</small>${L.map((t, i) => lv >= CP_LORE_L[i] ? `<p>${esc(t)}</p>` : `<p class="seal">Sealed · opens at bond level ${CP_LORE_L[i]}</p>`).join("")}</div>`;
    return h.replace(/<\/div>\s*$/, lore + "</div>"); } catch (e) { return h; } }; }
const SEA_LORE = ["The deep woke, and the first Leviathan rose to meet us.", "A Cube came out of the dark, and it would not stop asking questions.", "Five Elementals, one Pentarch, and a war of the old powers.", "The Starhive swarmed, and every sky buzzed for eight weeks.", "Something wore our faces and our fleets: the Mimic's season.", "The Wyrm coiled around a sun and dared us to take it back.", "The Aeon turned, and time ran wrong at the edges of the map.", "We walked through the Ruin of a world older than ours.", "The Sphinx asked its riddle, and the galaxy had to answer.", "A star turned to stone, and the Petrified Sentinel stood watch.", "Omens in every sector, and a count that ran to sixty.", "The Countdown, when every clock in the galaxy agreed.", "The Carcinid climbed out of the abyss with its shell of glass.", "A Signal from nowhere, and everyone who heard it changed course.", "The Continuum rose again: the Resurrection War.", "Contamination spread, and we learned what clean space was worth.", "The Living Station breathed, and it was hungry.", "The Awakening: something under the map opened its eyes.", "The Aperture opened, and light came through from the other side.", "The Dead Stars spoke, and the dark listened.", "The Chains held a world, until we broke them.", "Eternity: the season that would not end, until it did.", "The Firstborn stood up, and the Titans walked again.", "Aurelion burned gold across half the galaxy.", "Shivara danced, and worlds kept time.", "Quetzalcoatl, the feathered storm, came on the thunder.", "Judgment: every season before it was weighed."];
function lkKeepSync() { const K = S.keep = S.keep || {}; try { const v = vpState(); if (v && typeof v.s === "number" && Math.floor((v.xp || 0) / VP_XP) >= 10 && !K[v.s]) { K[v.s] = Date.now(); dirty(); toast(`Keepsake of the ${COS_SEA[v.s] || "season"} is yours for good: see the Hall of Deeds.`, "win"); } } catch (e) {} return K; }
{ const h0 = lkHallHTML; lkHallHTML = function () { const h = h0.apply(this, arguments), K = lkKeepSync(), C = S.keepC = S.keepC || {}; let cur = -1; try { cur = vpState().s; } catch (e) {}
    const ks = Object.keys(K).map(Number).sort((a, b) => a - b), tier = (() => { try { return Math.floor((vpState().xp || 0) / VP_XP); } catch (e) { return 0; } })();
    const sec = `<h3 class="lkh3">Season keepsakes <small>reach Void Pass tier 10 in a season to keep its keepsake for good</small></h3><div class="lkkeep">${ks.map(si => `<div class="on" style="--kc:${COS_C2[si] || "#ffd36b"}"><i>✶</i><b>${esc(COS_SEA[si] || "Season")}</b><small>${esc(SEA_LORE[si] || "")}</small><em>${new Date(K[si]).toLocaleDateString()}</em>${C[si] ? `<small class="lkdc">✓ Rare Cache claimed</small>` : `<button class="btn amber sm" data-act="lkKeepClaim" data-s="${si}">Claim Rare Cache</button>`}</div>`).join("")}
      ${cur >= 0 && !K[cur] ? `<div style="--kc:${COS_C2[cur] || "#ffd36b"}"><i>✶</i><b>${esc(COS_SEA[cur] || "This season")}</b><small>This season's keepsake: Void Pass tier ${Math.min(tier, 10)} of 10.</small><span class="lkkp"><u style="width:${Math.min(100, tier * 10)}%"></u></span></div>` : ""}</div>`;
    return h.replace('<h3 class="lkh3">Best dressed', sec + '<h3 class="lkh3">Best dressed'); }; }
{ const c0 = lkHallClaims; lkHallClaims = function () { const r = c0.apply(this, arguments); try { const K = lkKeepSync(), C = S.keepC = S.keepC || {}; if (Object.keys(K).some(k => !C[k])) r.push(["keep", "", "", "", 1, 1, "r"]); } catch (e) {} return r; }; }
setTimeout(() => Object.assign(ACT, { lkKeepClaim: d => { const K = lkKeepSync(), C = S.keepC = S.keepC || {}, si = +d.s; if (!K[si] || C[si]) return; C[si] = 1; S.vcR = (S.vcR || 0) + 1; dirty(); toast(`Keepsake of the ${COS_SEA[si]}: a Rare Cache is in your Bag.`, "win"); try { lkSound(); } catch (e) {} renderSheet(); } }), 140);
setTimeout(() => { try { if (S) lkKeepSync(); } catch (e) {} }, 12000);
document.head.insertAdjacentHTML("beforeend", `<style>
.cplore{margin-top:10px;padding-top:10px;border-top:1px solid rgba(201,166,255,.18);display:grid;gap:6px}.cplore small{letter-spacing:.24em;text-transform:uppercase;font-size:.6rem;color:#b7a6e6}
.cplore p{margin:0;color:#e9e1ff;font:italic .88rem/1.45 Georgia,serif;animation:lkup .9s ease both}.cplore p.seal{font:600 .72rem system-ui,sans-serif;color:#6f6590;letter-spacing:.04em}
.lkkeep{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}
.lkkeep>div{display:grid;gap:4px;padding:12px;border-radius:14px;border:1px solid color-mix(in srgb,var(--kc) 30%,transparent);background:linear-gradient(170deg,#141024,#08060f);opacity:.75}
.lkkeep>div.on{opacity:1;border-color:color-mix(in srgb,var(--kc) 65%,transparent);background:radial-gradient(90% 70% at 50% 0%,color-mix(in srgb,var(--kc) 16%,transparent),transparent 70%),linear-gradient(170deg,#1d1530,#0b0816);box-shadow:0 0 16px color-mix(in srgb,var(--kc) 16%,transparent)}
.lkkeep i{font-style:normal;font-size:1.3rem;color:var(--kc);text-shadow:0 0 10px var(--kc)}.lkkeep b{color:#fff;font:700 .92rem Georgia,serif}.lkkeep small{color:#cfc4ea;font:italic .78rem/1.4 Georgia,serif}.lkkeep em{font-style:normal;color:#a99ec4;font-size:.68rem}
.lkkp{height:5px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}.lkkp u{display:block;height:100%;background:var(--kc)}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1182 ok")
