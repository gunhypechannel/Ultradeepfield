"""v1175 THE LOCKER (owner: "how can we combine the commander chamber, and the banners frames trails and more, and change avatar. i want all
of the loot and stuff to go in one locker system ... elegant and visually engaging"; "build it all, make it cool, make it engaging, make it
addictive and innovative and elegant").
* One Locker holds everything you own and wear: Outfit (the Commander Chamber), Portrait (avatars), Look (banners, frames, trails, auras,
  lasers and the rest), Flagship (Infinite Armory skins), Gear (the flagship hold), Sets (the Set Book), Items (your consumables) and Vault (Void Token shop).
* Every one of those pages now opens inside the Locker: a lit stage at the top shows you as others see you (your banner behind, your
  portrait in its frame, your title), with slow light rays and drifting dust, and a row of glowing drawers to move between them.
* Style rating: everything you wear adds to it (premium and set pieces most, Chamber outfits, flagship skins, worn gear tiers). It climbs
  through Rookie, Sharp, Striking, Iconic, Legendary and Mythic, with a ring that fills toward the next rank; other commanders see your rank
  on your profile.
* Collection count: how many cosmetics, outfits, skins and pieces you own, shown on the stage and per drawer.
* One button: "Open your Locker" on your profile replaces the three separate buttons, and the game menu has a Locker tile.
GAME_V 1175."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1175;", s); assert k == 1
# the profile: one Locker button in place of three
rep('${cmShowcase(uid, me)}${me ? `<button class="btn ghost wide sm" data-act="cmOld">⚑ Banners, frames, trails and more</button>` : ""}',
    '${cmShowcase(uid, me)}${me ? `<button class="btn wide lkbtn" data-act="lkOpen"><span>◈</span> Open your Locker <small>${lkSummary()}</small></button>` : `<div class="lkrank">${lkRankChip(P)}</div>`}')
rep('${me ? `<div class="row2"><button class="btn wide" data-act="avatars">Change avatar</button><button class="btn ghost wide" data-act="achOpen">✦ Achievements · ${fmt(achPts())} AP</button></div>` : ""}',
    '${me ? `<button class="btn ghost wide" data-act="achOpen">✦ Achievements · ${fmt(achPts())} AP</button>` : ""}')
# the game menu: a Locker tile
rep('<button class="ctile xstile" style="--c:#6fffb0" data-act="xsMenu">',
    '<button class="ctile lktile" style="--c:#c9a6ff" data-act="lkOpen"><span class="ctic lkic">◈</span><b>Locker</b><small>${lkSummary()}</small></button><button class="ctile xstile" style="--c:#6fffb0" data-act="xsMenu">')
rep("const myPub = () => ({ fsg: bsGearPub(),", "const myPub = () => ({ lks: (() => { try { return lkStyle(); } catch (e) { return 0; } })(), fsg: bsGearPub(),")
JS = r'''
/* ---------- v1175 the Locker ---------- */
const LK_D = [["chamber", "Outfit", "◈"], ["avatars", "Portrait", "◉"], ["wardrobe", "Look", "⚑"], ["armory", "Flagship", "✦"], ["flagship", "Gear", "⬢", { tab: "gear" }], ["sets", "Sets", "❖"], ["inv", "Items", "▣"], ["vault", "Vault", "◆"]];
const LK_T = Object.fromEntries(LK_D.map(d => [d[0], d]));
const LK_R = [[0, "Rookie", "#8fa6b8"], [60, "Sharp", "#6fe0ff"], [150, "Striking", "#7dffb0"], [300, "Iconic", "#c9a6ff"], [520, "Legendary", "#ffb84a"], [800, "Mythic", "#ff5a7a"]];
function lkCounts() { const o = { chamber: 0, avatars: 0, wardrobe: 0, armory: 0, flagship: 0, inv: 0, sets: 0, vault: 0 };
  try { const M = cmOf(); o.chamber = Object.keys(M.own || {}).reduce((a, k) => a + (M.own[k] && typeof M.own[k] === "object" ? Object.keys(M.own[k]).length : M.own[k] ? 1 : 0), 0); } catch (e) {}
  try { o.avatars = AV_LIST.length + AV_XIDS.filter(k => (S.avOwn || {})[k]).length; } catch (e) {}
  try { const C = cosOf(); o.wardrobe = Object.keys(C.own || {}).filter(k => C.own[k]).length; } catch (e) {}
  try { o.armory = iaState().items.filter(x => x.status === "owned" || x.status === "escrow").length; } catch (e) {}
  try { o.flagship = fsOf().inv.length; } catch (e) {} try { o.inv = invCount(); } catch (e) {}
  try { o.sets = Object.keys(BSET).reduce((a, k) => a + Object.keys(bsOwned(k) || {}).length, 0); } catch (e) {}
  try { o.vault = S.vtok || 0; } catch (e) {}
  return o; }
function lkStyle() { let sc = 0;
  try { const C = cosOf(); for (const k in COS_K) { const id = C.eq && C.eq[k]; const d = id && cosDef(id); if (!d) continue; sc += /S\d+$/.test(id) ? 70 : /F\d+$/.test(id) ? 14 : 40; } } catch (e) {}
  try { const M = cmOf(); for (const k of CM_K) { const v = M.eq && M.eq[k]; if (v) sc += k === "o" ? 45 : k === "ev" || k === "en" ? 40 : 20; } } catch (e) {}
  try { const st = iaState(); for (const id of Object.values(st.eq || {})) { const it = st.items.find(x => x.id === id); if (it) sc += 35 + 10 * (iaRar(IA_TH[it.def] ? IA_TH[it.def].rar : 0).i || 0); } } catch (e) {}
  try { for (const it of fsEquipped(fsOf())) sc += Math.max(0, (it.t || 1) - 2) * 9 + (it.sg ? 30 : 0) + (+it.kst || 0) * 4; } catch (e) {}
  try { if (S.vpTitle) sc += 25; } catch (e) {}
  return Math.round(sc); }
function lkRank(sc) { let i = 0; for (let j = 0; j < LK_R.length; j++) if (sc >= LK_R[j][0]) i = j; const R = LK_R[i], N = LK_R[i + 1]; return { i, n: R[1], c: R[2], next: N, p: N ? (sc - R[0]) / (N[0] - R[0]) : 1 }; }
function lkSummary() { try { const c = lkCounts(), n = c.chamber + c.wardrobe + c.armory + c.flagship + c.sets, r = lkRank(lkStyle()); return `${r.n} style · ${fmt(n)} owned`; } catch (e) { return "Everything you own and wear"; } }
function lkRankChip(P) { const sc = P && P.lks; if (sc == null) return ""; const r = lkRank(sc); return `<span class="lkchip" style="--c:${r.c}">◈ ${esc(r.n)} style</span>`; }
function lkHead() { const c = lkCounts(), sc = lkStyle(), r = lkRank(sc), tot = c.chamber + c.wardrobe + c.armory + c.flagship + c.sets, ban = (() => { try { return cosEq(G.me, "banner"); } catch (e) { return null; } })();
  const ring = 2 * Math.PI * 30, off = ring * (1 - r.p);
  return `<div class="lkst${cosBannerCls(ban)}" style="${cosBannerStyle(ban)}"><div class="lkray"></div><div class="lkspot"></div><canvas class="lkdust"></canvas>
    <div class="lktop"><small>The Locker</small><button class="lkx" data-act="close" aria-label="Close">✕</button></div>
    <div class="lkme"><div class="lkpt">${cosFrame(G.me, avCanvas(G.me, "avc big"))}</div><div class="lkid"><b>${esc(G.myName || "Commander")}</b>${S.vpTitle ? `<i>🎖 ${esc(S.vpTitle)}</i>` : ""}<span>${fmt(tot)} owned · ${c.vault ? `${fmt(c.vault)} Void Tokens` : "Void Tokens from the Pass"}</span></div>
      <div class="lkrg" style="--c:${r.c}" title="Style rating"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30" class="t"/><circle cx="36" cy="36" r="30" class="f" stroke-dasharray="${ring.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><b>${fmt(sc)}</b><small>${esc(r.n)}</small></div></div>
    ${r.next ? `<p class="lknx">${fmt(r.next[0] - sc)} style to <b style="color:${r.next[2]}">${r.next[1]}</b>: wear rarer pieces, complete sets, bind Keeper Stars.</p>` : `<p class="lknx">Mythic style: the galaxy sees it on your card.</p>`}</div>
  <nav class="lkdr" role="tablist">${LK_D.map(([t, n, ic]) => `<button role="tab" aria-selected="${sheet.type === t}" class="${sheet.type === t ? "on" : ""}" data-act="lkGo" data-t="${t}"><span>${ic}</span><b>${n}</b><small>${t === "vault" ? (c.vault ? "◆" + fmt(c.vault) : "Shop") : t === "avatars" ? "Faces" : fmt(c[t] || 0)}</small></button>`).join("")}</nav>`; }
function lkDecor() { const w = $("#sheetwrap"), sc = w && w.querySelector(".sheet"); if (!sc) return;
  if (!sheet || !sheet.lk || !LK_T[sheet.type]) { sc.classList.remove("lkr"); return; }
  sc.classList.add("lkr"); const hd = [...sc.querySelectorAll(".hd")].find(e => !e.closest(".lkhd")); if (hd) hd.classList.add("lkhide");
  let L = sc.querySelector(".lkhd"); if (!L) { L = document.createElement("div"); L.className = "lkhd"; const g = sc.querySelector(".grab"); if (g) g.after(L); else sc.prepend(L); }
  const h = lkHead(); if (L.dataset.h !== h) { L.innerHTML = h; L.dataset.h = h; try { thumbs(L); } catch (e) {} }
  try { pydMotes(L.querySelector(".lkdust"), MOBILE ? 18 : 30, false, .8); } catch (e) {} }
{ const r1 = renderSheet; renderSheet = function () { const r = r1.apply(this, arguments); try { lkDecor(); } catch (e) { console.warn("locker", e); } return r; }; }
/* every page the Locker holds opens inside it */
{ const o1 = openSheet; openSheet = function (s0) { if (s0 && LK_T[s0.type] && s0.type !== "flagship" && !s0.nolk && s0.lk == null) s0.lk = 1; return o1.apply(this, arguments); }; }
function lkSound() { try { if (typeof AU === "undefined" || !AU.ctx || AU.muted || AU.sfxOn === false) return; const c = AU.ctx, t = c.currentTime, out = AU.sfx || AU.master || c.destination; [523.25, 783.99].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .06); g.gain.exponentialRampToValueAtTime(.05, t + i * .06 + .01); g.gain.exponentialRampToValueAtTime(.0001, t + i * .06 + .5); o.connect(g); g.connect(out); o.start(t + i * .06); o.stop(t + i * .06 + .6); }); } catch (e) {} }
setTimeout(() => Object.assign(ACT, {
  lkOpen: d => { const t = d && LK_T[d.t] ? d.t : (sheet && sheet.lk && LK_T[sheet.type] ? sheet.type : "chamber"); try { if (sheet && !(sheet.lk && LK_T[sheet.type])) closeSheet(); } catch (e) {} setTimeout(() => { openSheet(Object.assign({ type: t, lk: 1 }, LK_T[t][3] || {})); lkSound(); }, 40); },
  lkGo: d => { if (!LK_T[d.t] || !sheet) return; if (sheet.type === d.t) return; G.sheetDir = 1; sheet = Object.assign({ type: d.t, lk: 1 }, LK_T[d.t][3] || {}); renderSheet(); lkSound(); try { const sc = $("#sheetwrap .sheet"); if (sc) sc.scrollTop = 0; } catch (e) {} } }), 60);
document.head.insertAdjacentHTML("beforeend", `<style>
.lkr .lkhide{display:none!important}
.lkhd{display:grid;gap:10px;margin-bottom:4px}
.lkst{position:relative;overflow:hidden;border-radius:16px;padding:12px 14px 12px;min-height:170px;border:1px solid rgba(201,166,255,.35);background:radial-gradient(120% 90% at 50% 0%,rgba(120,90,200,.35),transparent 60%),linear-gradient(180deg,#120c22,#07060e);box-shadow:0 12px 30px rgba(0,0,0,.55),inset 0 0 0 1px rgba(0,0,0,.5);isolation:isolate}
.lkst::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,5,12,.55),rgba(6,5,12,.15) 40%,rgba(6,5,12,.85));z-index:0;pointer-events:none}
.lkray{position:absolute;inset:-40% -50%;background:conic-gradient(from 200deg at 50% 0%,transparent 0deg,rgba(220,200,255,.10) 12deg,transparent 24deg,transparent 40deg,rgba(220,200,255,.07) 52deg,transparent 64deg);animation:lkray 40s linear infinite;z-index:0;pointer-events:none;mix-blend-mode:screen}
@keyframes lkray{from{transform:rotate(-6deg)}50%{transform:rotate(6deg)}to{transform:rotate(-6deg)}}
.lkspot{position:absolute;left:50%;top:-30%;width:70%;height:130%;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(230,215,255,.18),transparent);z-index:0;pointer-events:none}
.lkdust{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}
.lktop,.lkme,.lknx{position:relative;z-index:2}.lktop{display:flex;align-items:center;justify-content:space-between}.lktop small{letter-spacing:.3em;text-transform:uppercase;font-size:.66rem;color:#d9c8ff}
.lkx{width:34px;height:34px;border-radius:50%;border:1px solid rgba(201,166,255,.45);background:rgba(10,8,18,.6);color:#efe6ff;font:inherit;cursor:pointer}
.lkme{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;margin-top:6px}.lkpt .avc.big{width:84px;height:84px}
.lkid{display:grid;gap:2px;min-width:0}.lkid b{font:700 1.2rem/1.1 Georgia,serif;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-shadow:0 2px 6px #000}.lkid i{font-style:normal;color:#ffe08a;font-size:.8rem}.lkid span{color:#b9b0cf;font-size:.74rem}
.lkrg{position:relative;width:72px;height:72px;display:grid;place-items:center;text-align:center}.lkrg svg{position:absolute;inset:0;transform:rotate(-90deg)}.lkrg circle{fill:none;stroke-width:5}.lkrg .t{stroke:rgba(255,255,255,.1)}.lkrg .f{stroke:var(--c);stroke-linecap:round;filter:drop-shadow(0 0 5px var(--c));transition:stroke-dashoffset 1.4s ease}
.lkrg b{position:relative;font:700 1rem/1 Georgia,serif;color:#fff;margin-top:10px}.lkrg small{position:relative;font-size:.56rem;letter-spacing:.12em;text-transform:uppercase;color:var(--c);margin-top:-14px}
.lknx{margin:8px 0 0;font-size:.74rem;color:#c3b9da}
.lkdr{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px}
.lkdr button{display:grid;justify-items:center;gap:1px;padding:8px 2px 6px;border-radius:12px 12px 6px 6px;border:1px solid rgba(201,166,255,.22);background:linear-gradient(180deg,#1c1530,#0d0a18);color:#cbbfe6;font:inherit;cursor:pointer;min-width:0;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 3px 8px rgba(0,0,0,.45);transition:border-color .4s,box-shadow .6s,color .4s}
.lkdr button span{font-size:1.1rem;color:#c9a6ff;text-shadow:0 0 8px rgba(201,166,255,.45)}.lkdr button b{font-size:.64rem;letter-spacing:.06em;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;max-width:100%}.lkdr button small{font-size:.6rem;color:#8f86a8}
.lkdr button.on{color:#fff;border-color:rgba(220,200,255,.75);background:linear-gradient(180deg,#352a5a,#15102a);box-shadow:0 0 18px rgba(170,130,255,.28),inset 0 1px 0 rgba(255,255,255,.14)}.lkdr button.on span{color:#f0e6ff;text-shadow:0 0 12px rgba(220,200,255,.8)}
@media (max-width:520px){.lkdr{grid-template-columns:repeat(4,minmax(0,1fr))}.lkpt .avc.big{width:68px;height:68px}}
.lkbtn{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;background:linear-gradient(180deg,#3a2c66,#1a1230)!important;border:1px solid rgba(201,166,255,.6)!important;color:#f3ecff!important;box-shadow:0 0 16px rgba(160,120,255,.25)}.lkbtn span{color:#d9c8ff}.lkbtn small{width:100%;text-align:center;font-size:.7rem;color:#c3b9da;font-weight:400;letter-spacing:.02em;text-transform:none}
.lkrank{display:flex;justify-content:center}.lkchip{font-size:.75rem;padding:3px 10px;border-radius:999px;color:var(--c);border:1px solid color-mix(in srgb,var(--c) 55%,transparent);background:rgba(10,8,18,.6)}
.lktile .lkic{display:grid;place-items:center;font-size:1.3rem;color:#c9a6ff;text-shadow:0 0 10px rgba(201,166,255,.55)}
@media (prefers-reduced-motion:reduce){.lkray{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1175 ok")
