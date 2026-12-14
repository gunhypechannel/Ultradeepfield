"""v1180 FLAGSHIP EFFECTS, THE ESCORT, GIFTS, BEST DRESSED (owner: "build it all").
* Four new Ship slots in the Locker: Shield (a textured lattice round your flagship in battle, a slow light sweeping across it),
  Defiance (slow embers rise off your flagship once its hull is badly hurt), Victory (a slow gold wake and halo as your side wins),
  Escort (your companion flies beside your flagship in battle; a halo once your bond reaches 10).
  Every one is off until you equip it, so battles look exactly as before unless you choose otherwise. The base styles are yours;
  the rarer ones come from Rare and Void Caches. Each page has a live preview on your flagship.
* Set resonance: wear a banner, frame and warp trail from the same season and your flagship carries that season's glow.
* Gift a spare: give a spare copy of an Armory piece to a member of your own alliance (you keep at least one, three gifts a day,
  nothing is paid). Server function cos_gift.
* Best dressed: the five most stylish commanders you know of, in the Hall of Deeds.
GAME_V 1180."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1180;", s); assert k == 1
rep("lkcache: () => lkCacheHTML(),", "lkcache: () => lkCacheHTML(), lkfx: () => lkFxHTML(),")
rep("if (!dying && (!lo || hfxFin(b, i))) try { hfxOver(ctx, b, i, cx, cy, L, face, t, T, busy, d, scr); } catch (e) {} /* v1105 */",
    "if (!dying && (!lo || hfxFin(b, i))) try { hfxOver(ctx, b, i, cx, cy, L, face, t, T, busy, d, scr); } catch (e) {} /* v1105 */\n      if (!dying && q.k === \"flagship\" && q.own === G.me) try { lkBfx(ctx, b, q, cx, cy, L, face, t, T, p); } catch (e) {} /* v1180 */")
JS = r'''
/* ---------- v1180 flagship effects, the escort, gifts, best dressed ---------- */
const LKFX = { sh0: ["sh", "Azure Lattice", "110,200,255", 0], sh1: ["sh", "Void Lattice", "190,120,255", 3], sh2: ["sh", "Solar Lattice", "255,205,110", 4], sh3: ["sh", "Crimson Lattice", "255,90,90", 5],
  df0: ["df", "Ember", "255,130,60", 0], df1: ["df", "Void Ember", "200,110,255", 3], df2: ["df", "Starfire", "160,230,255", 4],
  vc0: ["vc", "Gold Wake", "255,210,120", 0], vc1: ["vc", "Aurora Wake", "120,255,200", 3], vc2: ["vc", "Void Crown", "200,140,255", 5] };
const LKFX_K = { sh: ["Shield", "A textured lattice round your flagship in battle, with a slow light sweeping across it."], df: ["Defiance", "Slow embers rise off your flagship once its hull is badly hurt."], vc: ["Victory", "A slow wake and halo behind your flagship as your side wins."], es: ["Escort", "Your companion flies beside your flagship in battle."] };
function lkFx() { const F = S.lkFx = S.lkFx && typeof S.lkFx === "object" ? S.lkFx : {}; F.own = F.own || {}; F.eq = F.eq || {}; for (const id in LKFX) if (!LKFX[id][3]) F.own[id] = 1; return F; }
function lkFxPool() { const F = lkFx(); return Object.keys(LKFX).filter(id => LKFX[id][3] && !F.own[id]); }
function lkFxGive(id) { const F = lkFx(), D = LKFX[id]; F.own[id] = 1; dirty(); return { t: `✦ ${D[1]} · ${LKFX_K[D[0]][0]} effect`, ic: "✦", rar: "epic" }; }
{ const r0 = lkRollR, v0 = lkRollV; lkRollR = function () { const P = lkFxPool(); if (P.length && Math.random() < .1) return lkFxGive(P[Math.floor(Math.random() * P.length)]); return r0.apply(this, arguments); };
  lkRollV = function () { const out = v0.apply(this, arguments), P = lkFxPool(); if (P.length && Math.random() < .25) out.unshift(lkFxGive(P[Math.floor(Math.random() * P.length)])); return out; }; }
function lkResonance() { try { const C = cosOf(), m = k => { const id = C.eq[k]; const d = id && cosDef(id); return d ? d.si : null; }, a = m("banner"); if (a == null || a !== m("frame") || a !== m("trail")) return null; const d = cosDef(C.eq.banner); return { si: a, c: d.col }; } catch (e) { return null; } }
let LK_LAT = null;
function lkLattice() { if (LK_LAT) return LK_LAT; const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d"), R = 9, H = R * Math.sqrt(3); x.strokeStyle = "#fff"; x.lineWidth = 1.2;
  for (let row = -1; row < 128 / H + 1; row++) for (let col = -1; col < 256 / (R * 1.5) + 1; col++) { const cx0 = col * R * 1.5, cy0 = row * H + (col % 2 ? H / 2 : 0); x.globalAlpha = .35 + .5 * ((hash("l" + row + "_" + col) % 100) / 100); x.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; const px = cx0 + R * Math.cos(a), py = cy0 + R * Math.sin(a); k ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); x.stroke(); }
  return LK_LAT = c; }
function lkFxDraw(ctx, o) { const { cx, cy, L, face, t, wd, win, F } = o; ctx.save(); ctx.globalCompositeOperation = "lighter";
  const res = o.res; if (res) { ctx.globalAlpha = .22; ctx.drawImage(glowSprite(res.c), cx - L * .75, cy - L * .2, L * 1.5, L * .5); }
  if (F.sh && LKFX[F.sh]) { const c = LKFX[F.sh][2], rx = L * .62, ry = L * .26; ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.clip();
    ctx.globalAlpha = .12; ctx.drawImage(glowSprite(`rgba(${c},1)`), cx - rx * 1.2, cy - ry * 1.3, rx * 2.4, ry * 2.6);
    ctx.globalAlpha = .16; ctx.drawImage(lkLattice(), cx - rx, cy - ry, rx * 2, ry * 2); const sw = cx + rx * Math.sin(t * .00045);
    const g = ctx.createLinearGradient(sw - rx * .25, 0, sw + rx * .25, 0); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(.5, `rgba(${c},.45)`); g.addColorStop(1, `rgba(${c},0)`); ctx.globalAlpha = .5; ctx.fillStyle = g; ctx.fillRect(sw - rx * .25, cy - ry, rx * .5, ry * 2);
    ctx.globalAlpha = .55; ctx.drawImage(lkLattice(), sw - rx * .22, cy - ry, rx * .44, ry * 2); ctx.restore();
    ctx.globalAlpha = .35; ctx.strokeStyle = `rgba(${c},.8)`; ctx.lineWidth = Math.max(1, L * .006); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.stroke(); }
  if (F.df && LKFX[F.df] && wd > .55) { const c = LKFX[F.df][2], k0 = Math.min(1, (wd - .55) / .25); for (let k = 0; k < 14; k++) { const ph = (t * .00022 + k * .071) % 1, hx = ((hash("df" + k) % 1000) / 1000 - .5) * L * .8, x = cx + hx + Math.sin(t * .0006 + k) * L * .02, y = cy + L * .06 - ph * L * .34, r = L * (.012 + .01 * ((k * 7) % 3));
      ctx.globalAlpha = k0 * .75 * Math.sin(Math.PI * ph); ctx.drawImage(glowSprite(`rgba(${c},1)`), x - r * 3, y - r * 3, r * 6, r * 6); }
    ctx.globalAlpha = k0 * .18; ctx.drawImage(glowSprite(`rgba(${c},1)`), cx - L * .5, cy - L * .14, L, L * .28); }
  if (F.vc && LKFX[F.vc] && win > 0) { const c = LKFX[F.vc][2]; ctx.globalAlpha = win * .35; ctx.drawImage(glowSprite(`rgba(${c},1)`), cx - L * .6, cy - L * .3, L * 1.2, L * .6);
    const ax = cx - face * L * .45; for (let k = 0; k < 4; k++) { const len = L * (.9 + k * .25), w = L * (.05 - k * .008); ctx.globalAlpha = win * (.5 - k * .09); ctx.drawImage(glowSprite(`rgba(${c},1)`), face > 0 ? ax - len : ax, cy - w + (k - 1.5) * L * .03, len, w * 2); }
    ctx.globalAlpha = win * .5; ctx.strokeStyle = `rgba(${c},.9)`; ctx.lineWidth = Math.max(1, L * .008); ctx.beginPath(); ctx.ellipse(cx, cy - L * .2, L * .16, L * .04, 0, 0, 7); ctx.stroke(); }
  if (F.es && o.cp) { const cc = o.cp.c || "#c9a6ff", ex = cx - face * L * .58 + Math.sin(t * .0005) * L * .03, ey = cy - L * .3 + Math.sin(t * .0009) * L * .03, r = L * .085;
    ctx.globalAlpha = .55; ctx.drawImage(glowSprite(cc), ex - r * 2, ey - r * 2, r * 4, r * 4); ctx.globalAlpha = .9; ctx.drawImage(glowSprite("#ffffff"), ex - r * .5, ey - r * .5, r, r);
    for (let k = 1; k < 6; k++) { ctx.globalAlpha = .18 * (1 - k / 6); ctx.drawImage(glowSprite(cc), ex + face * k * r * .55 - r * .6, ey - r * .6, r * 1.2, r * 1.2); }
    if (o.bond >= 10) { ctx.globalAlpha = .6; ctx.strokeStyle = "rgba(255,224,138,.9)"; ctx.lineWidth = Math.max(1, L * .005); ctx.beginPath(); ctx.ellipse(ex, ey - r * 1.1, r * .9, r * .25, 0, 0, 7); ctx.stroke(); } }
  ctx.restore(); }
function lkFxCtx() { const F = lkFx().eq; let cp = null, bond = 0; try { const M = cmOf(); if (M.eq && M.eq.cp) { cp = CM_CP.find(x => x.id === M.eq.cp) || null; bond = cpBond(M.eq.cp).lv; } } catch (e) {} return { F, cp, bond, res: lkResonance() }; }
function lkBfx(ctx, b, q, cx, cy, L, face, t, T, p) { const X = b.lkfx || (b.lkfx = lkFxCtx()); const F = X.F; if (!F.sh && !F.df && !F.vc && !F.es && !X.res) return;
  const win = b.R && b.R.winner === q.side && b.end != null ? Math.max(0, Math.min(1, (T - (b.end - 1.2)) / 1.5)) : 0;
  lkFxDraw(ctx, { cx, cy, L, face, t, wd: (p && p.wd) || 0, win, F, cp: X.cp, bond: X.bond, res: X.res }); }
/* ---------- the Ship pages: Shield, Defiance, Victory, Escort ---------- */
{ const s1 = lkSecs; lkSecs = function () { const r = s1.apply(this, arguments); try { r[1][3].push(["Shield", "lkfx", { fk: "sh" }], ["Defiance", "lkfx", { fk: "df" }], ["Victory", "lkfx", { fk: "vc" }], ["Escort", "lkfx", { fk: "es" }]); } catch (e) {} return r; }; }
LK_T.lkfx = ["lkfx", "Effects", "✦"];
const LKR_N = ["Common", "Common", "Uncommon", "Rare", "Epic", "Legendary"];
function lkFxHTML() { const k = LKFX_K[sheet.fk] ? sheet.fk : "sh", F = lkFx(), X = lkFxCtx(), res = X.res;
  const head = `<div class="hd"><div><div class="chapter">Ship</div><h2>${LKFX_K[k][0]}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div><div class="lkfxst"><canvas class="lkfxcv" data-fk="${k}"></canvas><span>${esc(LKFX_K[k][1])}</span></div>`;
  if (k === "es") { const M = cmOf(), cp = M.eq && M.eq.cp && CM_CP.find(x => x.id === M.eq.cp), on = !!F.eq.es;
    return head + `<div class="lkfxc"><p class="note">${cp ? `${esc(cp.n)} flies beside your flagship${on ? "" : " once you turn this on"}. At bond level 10 it wears a halo.` : "Wear a companion first (Look › Companion), then it can fly beside your flagship."}</p><button class="btn ${on ? "ghost" : "amber"} wide" data-act="lkFxEq" data-k="es" data-id="${on ? "" : "1"}"${cp ? "" : " disabled"}>${on ? "Turn the escort off" : "Fly my companion as an escort"}</button></div>`; }
  const ids = Object.keys(LKFX).filter(id => LKFX[id][0] === k);
  return head + `${res ? `<p class="lkres" style="--rc:${res.c}">✦ Set resonance: your ${esc(COS_SEA[res.si])} banner, frame and trail give your flagship that season's glow.</p>` : `<p class="note">Set resonance: wear a banner, frame and warp trail from the same season and your flagship carries that season's glow.</p>`}
    <div class="lkfxg">${[null].concat(ids).map(id => { const own = !id || !!F.own[id], on = (F.eq[k] || null) === id, D = id && LKFX[id];
      return `<button class="lkfxk${on ? " on" : ""}${own ? "" : " lock"}" style="--c:${D ? `rgb(${D[2]})` : "#666"}" data-act="${own ? "lkFxEq" : "lkFxPrev"}" data-k="${k}" data-id="${id || ""}"><i></i><b>${D ? esc(D[1]) : "Off"}</b><small>${on ? "✓ In battle" : !id ? "Battles as before" : own ? `${LKR_N[D[3]]} · tap to use` : `🔒 ${LKR_N[D[3]]} · Rare and Void Caches`}</small></button>`; }).join("")}</div>`; }
function lkFxPrevLoop() { const cv = document.querySelector(".sheet .lkfxcv"); if (!cv) return; if (cv._run) return; cv._run = 1; let art = null; try { const u = fsArt(facOf()); if (u) { art = new Image(); art.src = u; } } catch (e) {}
  const draw = t => { if (!cv.isConnected) return; const W = cv.clientWidth || 320, H = cv.clientHeight || 160, dpr = Math.min(2, devicePixelRatio || 1); if (cv.width !== W * dpr) { cv.width = W * dpr; cv.height = H * dpr; } const x = cv.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    const L = Math.min(W * .7, H * 1.9), cx = W / 2, cy = H / 2; if (art && art.complete && art.naturalWidth) { const w = L, h = w * art.naturalHeight / art.naturalWidth; x.drawImage(art, cx - w / 2, cy - h / 2, w, h); }
    const X = lkFxCtx(), F = Object.assign({}, X.F), k = cv.dataset.fk, pv = (sheet && sheet.fxPrev) || null; if (pv && LKFX[pv]) F[LKFX[pv][0]] = pv; else if (k !== "es" && !F[k]) F[k] = k + "0"; if (k === "es" && !F.es) F.es = 1;
    lkFxDraw(x, { cx, cy, L, face: 1, t, wd: k === "df" ? .8 : 0, win: k === "vc" ? .6 + .4 * Math.sin(t * .0007) ** 2 : 0, F, cp: X.cp, bond: X.bond, res: X.res }); requestAnimationFrame(draw); };
  requestAnimationFrame(draw); }
{ const d0 = lkDecor; lkDecor = function () { d0.apply(this, arguments); try { if (sheet && sheet.type === "lkfx") setTimeout(lkFxPrevLoop, 30); } catch (e) {} }; }
/* ---------- gift a spare Armory piece to an alliance member ---------- */
function lkGiftOpen() { const a = (() => { try { return myAlly(); } catch (e) { return null; } })(); if (!a) return toast("Join an alliance to give gifts to its members.", "info");
  const st = iaState(), def = sheet && sheet.iaDef, eqIds = new Set(Object.values(st.eq || {})), mine = st.items.filter(x => x.def === def && x.status === "owned"), spare = mine.filter(x => !eqIds.has(x.id));
  if (mine.length < 2 || !spare.length) return toast("You can gift a piece only when you hold a spare copy.", "info");
  const it = spare[spare.length - 1], M = Object.keys(a.members || {}).filter(u => u !== G.me);
  if (!M.length) return toast("Nobody else is in your alliance yet.", "info"); G.lkGift = it.id;
  lkModal(`<div class="lkgift"><h3 class="lkh3">Gift ${esc(iaName(it))} <small>to someone in your alliance</small></h3><p class="note">You keep your other copy. Three gifts a day. Nothing is paid for it.</p><div class="lknwl">${M.map(u => `<div><span><b>${esc(nameOf(u))}</b><small>${esc((G.players && G.players[u] && G.players[u].nm) || "Alliance member")}</small></span><button class="btn amber sm" data-act="lkGiftTo" data-u="${esc(u)}">Gift</button></div>`).join("")}</div></div>`, "lkmgift"); }
async function lkGiftTo(u) { const id = G.lkGift; if (!id || !window.udfXc || !udfXc.cosGift) return; document.querySelectorAll(".lkmd").forEach(e => e.remove());
  try { const r = await udfXc.cosGift(id, u); if (r && r.ok) { if (r.v) iaSet(r.v); toast(`Gift sent to ${nameOf(u)}. ${r.left > 0 ? `${r.left} more today.` : "That was today's last gift."}`, "win"); try { lkSound(); } catch (e) {} }
    else toast({ ally: "They need to be in your alliance.", last: "Keep one copy: you can only gift a spare.", equipped: "Unequip it first.", bound: "That piece is bound to you.", today: "Three gifts a day: try again tomorrow.", own: "That piece isn't in your Armory now." }[r && r.err] || "Couldn't send the gift. Please try again.", "warn"); }
  catch (e) { toast("Couldn't reach the Armory. Please try again.", "warn"); } if (sheet) renderSheet(); }
{ const b0 = lkBar; lkBar = function (sc) { b0.apply(this, arguments); try { if (sheet.type !== "armory") return; const st = iaState(), def = sheet.iaDef, eqIds = new Set(Object.values(st.eq || {})), mine = st.items.filter(x => x.def === def && x.status === "owned");
    if (mine.length < 2 || !mine.some(x => !eqIds.has(x.id))) return; let el = sc.querySelector(".lkeq");
    if (!el) { el = document.createElement("div"); el.className = "lkeq"; el.innerHTML = `<div class="lkeqi"><div><b>${esc((IA_TH[def] || {}).n || "Armory piece")}</b><small>${mine.length} copies</small></div></div><div class="lkeqb"></div>`; sc.appendChild(el); }
    const bx = el.querySelector(".lkeqb"); if (bx && !bx.querySelector("[data-act=lkGift]")) bx.insertAdjacentHTML("beforeend", `<button class="btn ghost sm" data-act="lkGift">🎁 Gift a spare</button>`); } catch (e) {} }; }
/* ---------- best dressed ---------- */
function lkBestDressed() { const L = []; try { for (const [u, P] of Object.entries(G.players || {})) if (P && P.lks != null) L.push([u, +P.lks]); } catch (e) {} try { if (!L.some(x => x[0] === G.me)) L.push([G.me, lkStyle()]); } catch (e) {} return L.sort((a, b) => b[1] - a[1]).slice(0, 5); }
{ const h0 = lkHallHTML; lkHallHTML = function () { const h = h0.apply(this, arguments), B = lkBestDressed();
    return h + `<h3 class="lkh3">Best dressed <small>the most stylish commanders you know of</small></h3><div class="lkbd5">${B.map(([u, sc], i) => { const r = lkRank(sc); return `<div class="${u === G.me ? "me" : ""}"><em>${i + 1}</em><b>${esc(u === G.me ? (G.myName || "You") : nameOf(u))}</b><span style="color:${r.c}">◈ ${esc(r.n)} · ${fmt(sc)}</span></div>`; }).join("")}</div>`; }; }
setTimeout(() => Object.assign(ACT, {
  lkFxEq: d => { const F = lkFx(); if (d.id && d.k !== "es" && !F.own[d.id]) return; if (d.id) F.eq[d.k] = d.k === "es" ? 1 : d.id; else delete F.eq[d.k]; if (sheet) sheet.fxPrev = null; dirty(); try { lkSound(); } catch (e) {} toast(d.id ? `${d.k === "es" ? "Escort" : LKFX[d.id][1]} is on for your battles.` : `${LKFX_K[d.k][0]} is off: battles look as before.`, "win"); renderSheet(); },
  lkFxPrev: d => { if (sheet) { sheet.fxPrev = d.id; toast(`Previewing ${LKFX[d.id][1]}. Find it in Rare and Void Caches.`, "info"); renderSheet(); } },
  lkGift: () => lkGiftOpen(), lkGiftTo: d => lkGiftTo(d.u) }), 130);
document.head.insertAdjacentHTML("beforeend", `<style>
.lkfxst{position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(201,166,255,.28);background:radial-gradient(80% 90% at 50% 40%,#1c1538,#06050c);margin-bottom:8px}
.lkfxcv{display:block;width:100%;height:clamp(150px,30vh,260px)}.lkfxst span{position:absolute;left:12px;right:12px;bottom:8px;color:#cfc4ea;font-size:.76rem;text-shadow:0 1px 6px #000}
.lkfxg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.lkfxk{display:grid;justify-items:start;gap:3px;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid color-mix(in srgb,var(--c) 40%,transparent);background:linear-gradient(160deg,#171127,#0a0714);color:#efe7ff;font:inherit;cursor:pointer}
.lkfxk i{width:100%;height:6px;border-radius:3px;background:linear-gradient(90deg,transparent,var(--c),transparent);opacity:.85}.lkfxk b{font-size:.88rem}.lkfxk small{color:#a99ec4;font-size:.7rem}
.lkfxk.on{border-color:var(--c);box-shadow:0 0 16px color-mix(in srgb,var(--c) 35%,transparent)}.lkfxk.on small{color:#8dffb0}.lkfxk.lock{opacity:.7}
.lkfxc{display:grid;gap:8px}.lkres{padding:8px 12px;border-radius:12px;border:1px solid var(--rc);color:#fff;background:color-mix(in srgb,var(--rc) 14%,#0b0816);font-size:.8rem}
.lkbd5{display:grid;gap:6px}.lkbd5>div{display:grid;grid-template-columns:26px minmax(0,1fr) auto;gap:8px;align-items:center;padding:8px 12px;border-radius:12px;border:1px solid rgba(201,166,255,.18);background:#110c1f}.lkbd5>div.me{border-color:rgba(255,211,106,.55)}
.lkbd5 em{font-style:normal;font:700 1rem Georgia,serif;color:#ffd36a}.lkbd5 b{color:#fff;font-size:.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lkbd5 span{font-size:.74rem;font-weight:700}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1180 ok")
