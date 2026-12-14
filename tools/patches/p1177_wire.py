"""v1177 THE LOCKER, ONE SYSTEM (owner: "i want this all truly combine and reorganized and re optimized to be simple and elegant";
"build it all").
* Five sections instead of eight drawers with each old page's own tabs inside them:
  - Commander: commander, outfit, pose, aura, companion, evolving, portrait, frame, title, loadouts.
  - Display: banner, chamber, arrival, Advisor outfit, clip frame, wheel theme.
  - Flagship: thrusters, firing effects, weapon colours (and any newer Armory family), warp trail, laser, homeworld aura, living skin.
  - Gear: hold, sets, forge, materials.
  - Items: items, collections, Vault.
* One row of slot chips under the sections is the only navigation; the old pages' own tab rows and headers are gone inside the Locker.
* A slim identity bar (your framed portrait, name, title, style ring) replaces the tall stage, so each slot's own preview stage sits right
  under it; every item card shares one look (rounded, rarity edge, equipped and New marks) whichever system it comes from.
* Title has its own slot: every title you have earned, one tap to wear it.
* The Locker remembers the last slot you used in each section.
* Sanctuary in the Game Menu opens straight on the Sanctuary tab (owner: "it should take you all the way here"); Locker closes the menu too.
GAME_V 1177."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1177;", s); assert k == 1
rep("vault: shVault,", "vault: shVault, lktitle: () => lkTitleHTML(),")
JS = r'''
/* ---------- v1177 the Locker, one system ---------- */
function lkSecs() { const fams = (typeof IA_FAMS !== "undefined" ? IA_FAMS : [["thruster", "Thrusters"]]).map(f => [f[1], "armory", { iaFam: f[0] }]);
  return [["me", "You", "◈", [["Commander", "chamber", { tab: "cmd" }], ["Outfit", "chamber", { tab: "out" }], ["Pose", "chamber", { tab: "pose" }], ["Aura", "chamber", { tab: "au" }], ["Companion", "chamber", { tab: "cp" }], ["Evolving", "chamber", { tab: "ev" }], ["Portrait", "avatars", {}], ["Frame", "wardrobe", { k: "frame" }], ["Title", "lktitle", {}], ["Loadouts", "chamber", { tab: "lo" }]]],
    ["show", "Display", "⚑", [["Banner", "wardrobe", { k: "banner" }], ["Chamber", "chamber", { tab: "bg" }], ["Arrival", "chamber", { tab: "en" }], ["Advisor", "wardrobe", { k: "adv" }], ["Clip frame", "wardrobe", { k: "clip" }], ["Wheel", "wardrobe", { k: "wheel" }]]],
    ["ship", "Flagship", "✦", fams.concat([["Warp trail", "wardrobe", { k: "trail" }], ["Laser", "wardrobe", { k: "laser" }], ["World aura", "wardrobe", { k: "aura" }], ["Living skin", "wardrobe", { k: "skinx" }]])],
    ["gear", "Gear", "⬢", [["Hold", "flagship", { tab: "gear" }], ["Sets", "sets", {}], ["Forge", "flagship", { tab: "forge" }], ["Materials", "flagship", { tab: "mats" }]]],
    ["bag", "Items", "▣", [["Items", "inv", {}], ["Collections", "chamber", { tab: "col" }], ["Vault", "vault", {}]]]]; }
LK_T.lktitle = ["lktitle", "Title", "🎖"];
const LK_DEF = { chamber: { tab: "out" }, wardrobe: { k: "banner" }, armory: { iaFam: "thruster" }, flagship: { tab: "over" } };
function lkCur() { const S0 = lkSecs(); for (let a = 0; a < S0.length; a++) for (let c = 0; c < S0[a][3].length; c++) { const [, t, pr] = S0[a][3][c]; if (t !== sheet.type) continue; const D = LK_DEF[t] || {}; if (Object.keys(pr).every(k => (sheet[k] == null ? D[k] : sheet[k]) === pr[k])) return [a, c]; }
  for (let a = 0; a < S0.length; a++) for (let c = 0; c < S0[a][3].length; c++) if (S0[a][3][c][1] === sheet.type) return [a, c]; return [0, 0]; }
function lkTitleHTML() { const L = (S.vpTitles || []).slice(), cur = S.vpTitle || null;
  return `<div class="hd"><div><div class="chapter">Commander</div><h2>Title</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <p class="note">A title shows under your name on your profile and your card. Earn more from the Depths ranks, seasons and achievements.</p>
    <div class="lktl">${[null].concat(L).map(t => `<button class="lktc${cur === t ? " on" : ""}" data-act="vpTitle" data-v="${esc(t || "")}"><span>${t ? "🎖" : "○"}</span><b>${t ? esc(t) : "No title"}</b><small>${cur === t ? "✓ Wearing" : "Wear"}</small></button>`).join("")}</div>${L.length ? "" : `<p class="note">No titles yet.</p>`}`; }
lkHead = function () { const sc = lkStyle(), r = lkRank(sc), S0 = lkSecs(), [ca, cc] = lkCur(), ring = 2 * Math.PI * 16, off = ring * (1 - r.p), sec = S0[ca];
  return `<div class="lkbar"><div class="lkpt">${cosFrame(G.me, avCanvas(G.me, "avc"))}</div><div class="lkid"><small>The Locker</small><b>${esc(G.myName || "Commander")}</b>${S.vpTitle ? `<i>🎖 ${esc(S.vpTitle)}</i>` : ""}</div>
    <div class="lkrg" style="--c:${r.c}" title="Style ${fmt(sc)}${r.next ? ` · ${fmt(r.next[0] - sc)} to ${r.next[1]}` : ""}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="t"/><circle cx="20" cy="20" r="16" class="f" stroke-dasharray="${ring.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><span><b>${esc(r.n)}</b><small>${fmt(sc)} style</small></span></div>
    <button class="lkx" data-act="close" aria-label="Close">✕</button></div>
  <nav class="lksec" role="tablist">${S0.map(([k, n, ic], a) => `<button role="tab" aria-selected="${a === ca}" class="${a === ca ? "on" : ""}" data-act="lkSec" data-a="${a}"><span>${ic}</span><b>${n}</b></button>`).join("")}</nav>
  <div class="lkchips" role="tablist">${sec[3].map(([n], c) => `<button role="tab" aria-selected="${c === cc}" class="${c === cc ? "on" : ""}" data-act="lkChip" data-a="${ca}" data-c="${c}">${esc(n)}</button>`).join("")}</div>`; };
function lkGoTo(a, c) { const S0 = lkSecs(), sec = S0[a]; if (!sec) return; const ch = sec[3][c] || sec[3][0]; (G.lkLast = G.lkLast || {})[a] = c;
  G.sheetDir = 0; sheet = Object.assign({ type: ch[1], lk: 1 }, ch[2]); renderSheet(); try { lkSound(); } catch (e) {} try { const sc = $("#sheetwrap .sheet"); if (sc) sc.scrollTop = 0; } catch (e) {}
  setTimeout(() => { try { const on = document.querySelector(".lkchips .on"); if (on) on.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {} }, 60); }
setTimeout(() => Object.assign(ACT, {
  xsMenu: () => { try { if (G.trayOpen) { G.trayOpen = false; trayRender(); dock(); } } catch (e) {} try { closeSheet(); } catch (e) {} setTimeout(() => openSheet({ type: "detail", kind: "b", k: "sanct", qty: 1, tab: xsLvl() ? 1 : 0 }), 60); },
  lkSec: d => lkGoTo(+d.a, (G.lkLast || {})[+d.a] || 0),
  lkChip: d => lkGoTo(+d.a, +d.c),
  lkGo: d => { const S0 = lkSecs(); for (let a = 0; a < S0.length; a++) { const c = S0[a][3].findIndex(x => x[1] === d.t); if (c >= 0) return lkGoTo(a, c); } },
  lkOpen: d => { try { if (G.trayOpen) { G.trayOpen = false; trayRender(); dock(); } } catch (e) {} try { if (sheet && !(sheet.lk && LK_T[sheet.type])) closeSheet(); } catch (e) {} setTimeout(() => lkGoTo(0, (G.lkLast || {})[0] || 1), 40); } }), 80);
document.head.insertAdjacentHTML("beforeend", `<style>
.lkr .cwtabs,.lkr .cmtabs,.lkr .iafam,.lkr .fstabs,.lkr .xctabs,.lkr .lkdr{display:none!important}
.lkbar{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:10px;align-items:center;padding:8px 10px;border-radius:14px;border:1px solid rgba(201,166,255,.3);background:radial-gradient(120% 140% at 0% 0%,rgba(140,100,230,.28),transparent 60%),linear-gradient(180deg,#151026,#09070f)}
.lkbar .lkpt .avc{width:44px;height:44px}.lkbar .lkid{display:grid;gap:0;min-width:0}.lkbar .lkid small{letter-spacing:.26em;text-transform:uppercase;font-size:.58rem;color:#b7a6e6}.lkbar .lkid b{font:700 1rem/1.15 Georgia,serif;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lkbar .lkid i{font-style:normal;font-size:.72rem;color:#ffe08a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lkbar .lkrg{position:relative;width:auto;height:40px;display:flex;align-items:center;gap:6px}.lkbar .lkrg svg{position:relative;inset:auto;width:40px;height:40px;transform:rotate(-90deg)}.lkbar .lkrg circle{stroke-width:4}.lkbar .lkrg span{display:grid;gap:0}.lkbar .lkrg span b{margin:0;font:700 .8rem/1 inherit;color:var(--c)}.lkbar .lkrg span small{margin:2px 0 0;font-size:.6rem;color:#a99ec4;letter-spacing:0;text-transform:none}
.lksec{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.lksec button{display:grid;justify-items:center;gap:2px;padding:9px 2px 7px;border-radius:12px;border:1px solid rgba(201,166,255,.2);background:linear-gradient(180deg,#1b1430,#0c0917);color:#c7bce2;font:inherit;cursor:pointer;min-width:0;transition:border-color .4s,box-shadow .6s,color .4s}
.lksec button span{font-size:1.15rem;color:#c9a6ff;text-shadow:0 0 8px rgba(201,166,255,.45)}.lksec button b{font-size:.66rem;letter-spacing:.08em;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.lksec button.on{color:#fff;border-color:rgba(220,200,255,.7);background:linear-gradient(180deg,#33285a,#140f28);box-shadow:0 0 16px rgba(170,130,255,.26)}.lksec button.on span{color:#f2e8ff;text-shadow:0 0 12px rgba(220,200,255,.8)}
.lkchips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 1px 4px;margin-bottom:2px}.lkchips::-webkit-scrollbar{display:none}
.lkchips button{flex:none;padding:7px 13px;border-radius:999px;border:1px solid rgba(201,166,255,.22);background:rgba(20,15,36,.85);color:#cfc4ea;font:inherit;font-size:.8rem;cursor:pointer;white-space:nowrap;transition:background .4s,border-color .4s,color .4s}
.lkchips button.on{background:linear-gradient(180deg,#e2d4ff,#a98cf0);border-color:#efe6ff;color:#1a1030;font-weight:700}
.lkr .cwc,.lkr .cmcard,.lkr .iacard{border-radius:12px!important;transition:transform .5s ease,box-shadow .6s ease,border-color .4s}
.lkr .cwc.on,.lkr .cmcard.on,.lkr .iacard.on{box-shadow:0 0 0 1px rgba(255,255,255,.25),0 0 16px rgba(170,130,255,.25)}
.lktl{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}.lktc{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;column-gap:10px;align-items:center;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid rgba(232,194,90,.25);background:linear-gradient(160deg,#1a150d,#0a0806);color:#f0e2bf;font:inherit;cursor:pointer}
.lktc span{grid-row:span 2;font-size:1.3rem}.lktc b{font-size:.88rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lktc small{font-size:.7rem;color:#a99a72}.lktc.on{border-color:#ffe08a;box-shadow:0 0 14px rgba(255,200,90,.25)}.lktc.on small{color:#8dffb0}
@media (max-width:520px){.lksec button b{font-size:.58rem;letter-spacing:.04em}.lkbar .lkrg span small{display:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1177 ok")
