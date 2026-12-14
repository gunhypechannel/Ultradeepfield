"""v1191 NEW LOOT (owner: "i want to further enhance and remaster companions and flagship effects, locker loot, what other highly unique
loot can we come up with", then "build it all, what is most logical and safe for our game"). Everything is earned, nothing is sold.
Ship effects gain four kinds (Ship › Entrance / Finisher / Living trail / Season prism), on the v1180 LKFX system:
* Entrance: drawn round your flagship for the first seconds of a battle. Warp Fold (free), Nebula Bloom, Titan-bone Gate.
* Finisher: plays when your side wins. Halo Ring, Gravity Well, Meteor Wake.
* Living trail: a trail behind your flagship that grows longer and warmer with your win streak (S.lkStk, 10 wins = full).
  Living Trail (free), Streak Flame, and the Heirloom Trail, which only comes from breeding two Mythic-or-better creatures (1 in 4).
* Season prism: reach Void Pass tier 20 in a season and keep that season's prism for good; it can never be earned after the season.
Companion forms: the escort becomes Ascended at bond 5 (two slow orbiting motes) and Exalted at bond 10 (motes plus the halo).
Trophy relics: your first win over each World Boss, super boss, Omega Cube and Titan gives a dated relic in the Hall of Deeds.
Emotes: 12 commander emotes (3 free, the rest from Rare and Void Caches), one worn on your profile (Look › Emote).
GAME_V 1191."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1191;", s); assert k == 1
rep("lkcache: () => lkCacheHTML(), lkfx: () => lkFxHTML(),", "lkcache: () => lkCacheHTML(), lkfx: () => lkFxHTML(), lkemo: () => lkEmoHTML(),")
JS = r'''
/* ---------- v1191 new loot: entrances, finishers, living trails, season prisms, companion forms, relics, emotes ---------- */
Object.assign(LKFX, { en0: ["en", "Warp Fold", "140,210,255", 0], en1: ["en", "Nebula Bloom", "255,140,220", 3], en2: ["en", "Titan-bone Gate", "255,226,170", 5],
  fn0: ["fn", "Halo Ring", "255,214,130", 3], fn1: ["fn", "Gravity Well", "170,130,255", 4], fn2: ["fn", "Meteor Wake", "255,150,90", 5],
  lt0: ["lt", "Living Trail", "120,220,255", 0], lt1: ["lt", "Streak Flame", "255,160,80", 3], lt2: ["lt", "Heirloom Trail", "200,255,230", 5, "heir"] });
Object.assign(LKFX_K, { en: ["Entrance", "How your flagship arrives: drawn round it for the first seconds of every battle."], fn: ["Finisher", "Plays round your flagship when your side wins the battle."],
  lt: ["Living trail", "A trail behind your flagship that grows longer and warmer with every win in a row (ten wins: full length)."], sp: ["Season prism", "Reach Void Pass tier 20 in a season to keep that season's prism for good. Once a season ends, its prism can never be earned again."] });
const SP_RGB = h => { try { const n = parseInt(String(h).replace("#", "").slice(0, 6), 16); return `${n >> 16 & 255},${n >> 8 & 255},${n & 255}`; } catch (e) { return "220,220,255"; } };
function spEnsure() { const F = S && S.lkFx && S.lkFx.own || {}; let cur = -1; try { cur = vpState().s; } catch (e) {} const ids = new Set(Object.keys(F).filter(id => /^sp\d+$/.test(id))); if (cur >= 0) ids.add("sp" + cur);
  for (const id of ids) { const si = +id.slice(2); if (!LKFX[id] && COS_SEA[si]) LKFX[id] = ["sp", `${COS_SEA[si]} Prism`, SP_RGB(COS_C2[si]), 5, "season"]; } }
function spSync() { try { const v = vpState(), F = lkFx(); if (v && typeof v.s === "number" && Math.floor((v.xp || 0) / VP_XP) >= 20 && !F.own["sp" + v.s]) { spEnsure(); F.own["sp" + v.s] = 1; dirty(); toast(`✦ The ${COS_SEA[v.s]} Prism is yours for good (Ship › Season prism).`, "win"); } } catch (e) {} }
setInterval(() => { try { if (S && G.ready) spSync(); } catch (e) {} }, 60000);
{ const p0 = lkFxPool; lkFxPool = function () { return p0.apply(this, arguments).filter(id => LKFX[id] && !LKFX[id][4]); }; }
{ const f0 = lkFx; lkFx = function () { const F = f0.apply(this, arguments); try { spEnsure(); } catch (e) {} return F; }; }
{ const s1 = lkSecs; lkSecs = function () { const r = s1.apply(this, arguments); try { r[1][3].push(["Entrance", "lkfx", { fk: "en" }], ["Finisher", "lkfx", { fk: "fn" }], ["Living trail", "lkfx", { fk: "lt" }], ["Season prism", "lkfx", { fk: "sp" }]); r[0][3].push(["Emote", "lkemo", {}]); } catch (e) {} return r; }; }
/* the drawing: slow, soft, never a flash or a swelling object */
function lkFx2Draw(ctx, o) { const { cx, cy, L, face, t, F } = o, pv = !o.bt, G2 = c => glowSprite(`rgba(${c},1)`); ctx.save(); ctx.globalCompositeOperation = "lighter";
  const lt = F.lt && LKFX[F.lt]; if (lt) { const stk = pv ? 4 + 6 * (.5 + .5 * Math.sin(t * .0004)) : clamp(S.lkStk || 0, 0, 10), k0 = .35 + .065 * stk, len = L * (.55 + .07 * stk), tx = cx - face * L * .42;
    for (let k = 0; k < 40; k++) { const u = k / 39, x = tx - face * u * len, y = cy + Math.sin(t * .0007 + u * 5) * L * .02 * u, r = L * (.06 - .045 * u);
      const c = F.lt === "lt2" ? `${Math.round(160 + 90 * Math.sin(t * .0003 + u * 3))},${Math.round(225 + 30 * Math.sin(t * .00025 + u * 2 + 2))},${Math.round(220 + 35 * Math.sin(t * .0002 + u * 4 + 4))}` : F.lt === "lt1" ? `255,${Math.round(190 - 90 * u)},${Math.round(110 - 70 * u)}` : stk >= 7 ? "255,214,140" : lt[2];
      ctx.globalAlpha = k0 * (1 - u) * .38; ctx.drawImage(G2(c), x - r * 2.4, y - r * 1.6, r * 4.8, r * 3.2); } }
  if (pv && F.sp && !LKFX[F.sp]) { const k1 = Object.keys(LKFX).find(id => LKFX[id][0] === "sp"); F.sp = k1 || null; } const sp = F.sp && LKFX[F.sp]; if (sp) { const c = sp[2], rx = L * .58, ry = L * .2; ctx.globalAlpha = .16; ctx.drawImage(G2(c), cx - rx * 1.2, cy - ry * 1.6, rx * 2.4, ry * 3.2);
    const sw = Math.sin(t * .0003); ctx.globalAlpha = .3; ctx.drawImage(G2(c), cx + sw * rx * .8 - L * .08, cy - ry, L * .16, ry * 2); ctx.globalAlpha = .4; ctx.strokeStyle = `rgba(${c},.7)`; ctx.lineWidth = Math.max(1, L * .004); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, Math.PI * (1.05 + .1 * sw), Math.PI * (1.95 + .1 * sw)); ctx.stroke(); }
  const en = F.en && LKFX[F.en], e = pv ? (t * .00028) % 1.25 : o.en; if (en && e != null && e < 1) { const a = Math.sin(Math.PI * Math.min(1, e)), c = en[2];
    if (F.en === "en0") { for (const sd of [-1, 1]) { const x = cx + sd * L * (.08 + .5 * e); ctx.globalAlpha = a * .7; ctx.drawImage(G2(c), x - L * .02, cy - L * .32, L * .04, L * .64); ctx.globalAlpha = a * .25; ctx.drawImage(G2(c), x - L * .1, cy - L * .36, L * .2, L * .72); } }
    else if (F.en === "en1") { for (let k = 0; k < 11; k++) { const ang = k * 2.4, d = L * (.25 + .25 * ((k * 37) % 10) / 10) * (.6 + .4 * e), r = L * (.12 + .04 * (k % 3)); ctx.globalAlpha = a * .35; ctx.drawImage(G2(k % 2 ? c : "170,140,255"), cx + Math.cos(ang) * d - r, cy + Math.sin(ang) * d * .5 - r, r * 2, r * 2); } }
    else { ctx.strokeStyle = `rgba(${c},.85)`; ctx.lineCap = "round"; for (let k = 0; k < 7; k++) { const u = (k - 3) / 3, x = cx - face * L * .15 + u * L * .5; ctx.globalAlpha = a * (.65 - Math.abs(u) * .2); ctx.lineWidth = Math.max(1.5, L * .016); ctx.beginPath(); ctx.moveTo(x, cy + L * .28); ctx.quadraticCurveTo(x + u * L * .08, cy - L * .1, cx - face * L * .15 + u * L * .12, cy - L * .38); ctx.stroke(); } ctx.globalAlpha = a * .3; ctx.drawImage(G2(c), cx - L * .5, cy - L * .45, L, L * .9); } }
  const fn = F.fn && LKFX[F.fn], w = pv ? (.5 + .5 * Math.sin(t * .0006)) ** 2 : o.win; if (fn && w > 0) { const c = fn[2];
    if (F.fn === "fn0") { for (let k = 0; k < 3; k++) { const ph = (t * .00012 + k / 3) % 1, rx = L * (.25 + .5 * ph); ctx.globalAlpha = w * .55 * (1 - ph); ctx.strokeStyle = `rgba(${c},.9)`; ctx.lineWidth = Math.max(1, L * .007); ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * .32, 0, 0, 7); ctx.stroke(); } }
    else if (F.fn === "fn1") { for (let k = 0; k < 18; k++) { const ph = (t * .00018 + k / 18) % 1, ang = k * 2.1 + ph * 5, d = L * .6 * (1 - ph), r = L * .025; ctx.globalAlpha = w * .7 * Math.sin(Math.PI * ph); ctx.drawImage(G2(c), cx + Math.cos(ang) * d - r * 2, cy + Math.sin(ang) * d * .4 - r * 2, r * 4, r * 4); } ctx.globalAlpha = w * .25; ctx.drawImage(G2("90,60,200"), cx - L * .2, cy - L * .1, L * .4, L * .2); }
    else { for (let k = 0; k < 7; k++) { const ph = (t * .00016 + k * .143) % 1, x0 = cx - L * .6 + ((k * 53) % 10) / 10 * L * 1.2, y0 = cy - L * .7, x = x0 - face * ph * L * .35, y = y0 + ph * L * .55, ln = L * .22; ctx.globalAlpha = w * .6 * Math.sin(Math.PI * ph); const g = ctx.createLinearGradient(x, y, x + face * ln * .6, y - ln); g.addColorStop(0, `rgba(${c},.9)`); g.addColorStop(1, `rgba(${c},0)`); ctx.strokeStyle = g; ctx.lineWidth = Math.max(1.5, L * .012); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + face * ln * .6, y - ln); ctx.stroke(); } } }
  if (F.es && o.cp && o.bond >= 5) { const cc = o.cp.c || "#c9a6ff", ex = cx - face * L * .58 + Math.sin(t * .0005) * L * .03, ey = cy - L * .3 + Math.sin(t * .0009) * L * .03;
    for (let k = 0; k < 2; k++) { const ang = t * .0006 + k * Math.PI, r = L * .018; ctx.globalAlpha = .8; ctx.drawImage(glowSprite(cc), ex + Math.cos(ang) * L * .13 - r * 2, ey + Math.sin(ang) * L * .045 - r * 2, r * 4, r * 4); } }
  ctx.restore(); }
{ const d0 = lkFxDraw; lkFxDraw = function (ctx, o) { d0(ctx, o); try { lkFx2Draw(ctx, o); } catch (e) {} }; }
lkBfx = function (ctx, b, q, cx, cy, L, face, t, T, p) { const X = b.lkfx || (b.lkfx = lkFxCtx()); const F = X.F; if (!F.sh && !F.df && !F.vc && !F.es && !F.en && !F.fn && !F.lt && !F.sp && !X.res) return;
  const win = b.R && b.R.winner === q.side && b.end != null ? Math.max(0, Math.min(1, (T - (b.end - 1.2)) / 1.5)) : 0;
  lkFxDraw(ctx, { cx, cy, L, face, t, wd: (p && p.wd) || 0, win, F, cp: X.cp, bond: X.bond, res: X.res, bt: 1, en: T < 2.6 ? T / 2.6 : null }); };
/* the preview cycles the new kinds */
{ const h0 = lkFxHTML; lkFxHTML = function () { let h = h0.apply(this, arguments); try { const k = sheet.fk;
    if (k === "es") { const X = lkFxCtx(), b = X.bond || 0; h += `<div class="lkforms">${[[0, "Base form", "Flies beside your flagship"], [5, "Ascended", "Two motes orbit it"], [10, "Exalted", "The motes and a golden halo"]].map(([n, a, d]) => `<div class="${b >= n ? "on" : ""}"><b>${a}</b><small>${b >= n ? d : `Bond level ${n}`}</small></div>`).join("")}</div>`; }
    if (k === "lt") h += `<p class="note">Win streak now: <b>${S.lkStk || 0}</b>. The Heirloom Trail comes only from breeding two Mythic-or-better creatures in the Sanctuary.</p>`;
    if (k === "sp" && !Object.keys(LKFX).some(id => LKFX[id][0] === "sp")) h += `<p class="note">No season is running right now.</p>`; } catch (e) {} return h; }; }
/* streak and trophy relics */
function relicOf(rep) { const out = []; try { const nm = k => { const P = PN_DEF.find(D => D.m === k || (D.forms || []).some(f => f.m === k)); if (P) { const f = (P.forms || []).find(f => f.m === k); return f && f.n !== P.n ? `${P.n} · ${f.n}` : P.n; } return (MON[k] && MON[k].n) || (WB[k] && WB[k].n) || k; };
    if (rep.wb && WB[rep.wb]) out.push(["wb:" + rep.wb, WB[rep.wb].n]); if (rep.sbk && SBW[rep.sbk]) out.push(["sb:" + rep.sbk, SBW[rep.sbk].n]); if (rep.omega) out.push(["omega", "Omega Cube"]);
    const d = rep.start && rep.start.d, ks = new Set(rep.mon ? [rep.mon] : []); if (d) { if (Array.isArray(d)) d.forEach(x => x && x.k && ks.add(x.k)); else for (const k in d) ks.add(k); }
    for (const k of ks) if ((PN_M[k] && PN_M[k] !== "esc") || (typeof TITAN_LEN !== "undefined" && TITAN_LEN[k])) out.push(["pn:" + k, nm(k)]); } catch (e) {} return out; }
{ const r1 = recordBattle; recordBattle = function (rep) { const had = rep && rep.recDone; const r = r1.apply(this, arguments);
    try { if (rep && !had && rep.recDone && !rep.test) { const w = repWin(rep); S.lkStk = w ? (S.lkStk || 0) + 1 : rep.winner === "draw" ? S.lkStk || 0 : 0;
      if (w) { const R = S.relic = S.relic || {}; for (const [k, n] of relicOf(rep)) if (!R[k]) { R[k] = { at: Date.now(), n }; toast(`🏆 Trophy relic: ${n}, your first victory over it. See the Hall of Deeds.`, "win"); } } dirty(); } } catch (e) {} return r; }; }
{ const h0 = lkHallHTML; lkHallHTML = function () { const h = h0.apply(this, arguments); try { const R = S.relic || {}, ks = Object.keys(R).sort((a, b) => R[a].at - R[b].at);
    return h + `<h2 class="sec">Trophy relics</h2><p class="note">One for your first victory over each World Boss, super boss, the Omega Cube and every Titan form. ${ks.length} so far.</p><div class="lkrelics">${ks.map(k => `<div class="lkrel"><i>🏆</i><b>${esc(R[k].n)}</b><small>${new Date(R[k].at).toLocaleDateString()}</small></div>`).join("") || '<p class="note">None yet. Bring down a great boss or a Titan.</p>'}</div>`; } catch (e) { return h; } }; }
/* the heirloom from breeding two Mythic-or-better creatures */
setTimeout(() => { const b0 = ACT.xsBreed; if (b0) ACT.xsBreed = d => { const X = xsOf(), [ia, ib] = G.xsSel || [], a = X.hab.find(c => c.id === ia), c2 = X.hab.find(c => c.id === ib), n0 = X.eggs.length, r = b0(d);
    try { if (a && c2 && X.eggs.length > n0 && (a.rq | 0) >= 5 && (c2.rq | 0) >= 5) { const F = lkFx(); if (!F.own.lt2 && Math.random() < .25) { F.own.lt2 = 1; dirty(); toast("✦ An heirloom: the Heirloom Trail (Ship › Living trail).", "win"); } } } catch (e) {} return r; }; }, 200);
/* emotes */
const LKEMO = [["salute", "🫡", "Salute", 1], ["gg", "🤝", "Good game", 1], ["star", "⭐", "Star pilot", 1], ["fire", "🔥", "On fire", 0], ["crown", "👑", "Crowned", 0], ["moon", "🌙", "Night watch", 0],
  ["comet", "☄️", "Comet", 0], ["shield", "🛡️", "Unbroken", 0], ["galaxy", "🌌", "Wanderer", 0], ["dragon", "🐉", "Wyrm-friend", 0], ["gem", "💎", "Treasure hunter", 0], ["rocket", "🚀", "Full burn", 0]];
const lkEmo = () => { const E = S.lkEmo = S.lkEmo || { own: {}, eq: "" }; for (const e of LKEMO) if (e[3]) E.own[e[0]] = 1; return E; };
function lkEmoGive() { const E = lkEmo(), P = LKEMO.filter(e => !E.own[e[0]]); if (!P.length) return null; const e = P[Math.floor(Math.random() * P.length)]; E.own[e[0]] = 1; dirty(); return { t: `${e[1]} Emote: ${e[2]}`, ic: e[1], rar: "rare" }; }
{ const r0 = lkRollR, v0 = lkRollV; lkRollR = function () { if (Math.random() < .08) { const g = lkEmoGive(); if (g) return g; } return r0.apply(this, arguments); };
  lkRollV = function () { const out = v0.apply(this, arguments); if (Math.random() < .2) { const g = lkEmoGive(); if (g) out.unshift(g); } return out; }; }
LK_T.lkemo = ["lkemo", "Emote", "☺"];
function lkEmoHTML() { const E = lkEmo(); return `<div class="hd"><div><div class="chapter">Look</div><h2>Emote</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div><p class="note">Wear one on your profile. More come from Rare and Void Caches.</p>
  <div class="lkemog">${LKEMO.map(e => { const own = !!E.own[e[0]], on = E.eq === e[0]; return `<button class="lkemo${on ? " on" : ""}${own ? "" : " lock"}" data-act="lkEmoEq" data-id="${own ? e[0] : ""}"${own ? "" : " disabled"}><i>${e[1]}</i><b>${e[2]}</b><small>${on ? "✓ Worn" : own ? "Tap to wear" : "🔒 Caches"}</small></button>`; }).join("")}</div>${E.eq ? `<button class="btn ghost wide" data-act="lkEmoEq" data-id="-">Wear none</button>` : ""}`; }
setTimeout(() => Object.assign(ACT, { lkEmoEq: d => { if (!d.id) return; const E = lkEmo(); E.eq = d.id === "-" ? "" : E.own[d.id] ? d.id : E.eq; dirty(); renderSheet(); } }), 0);
{ const r0 = renderSheet; renderSheet = function () { const r = r0.apply(this, arguments); try { if (sheet && sheet.type === "profile" && (!sheet.u || sheet.u === G.me)) { const E = lkEmo(), e = LKEMO.find(x => x[0] === E.eq), sc = $("#sheetwrap .sheet"), hd = sc && sc.querySelector("h2, .pname, .hd b");
    if (e && hd && !sc.querySelector(".lkemochip")) hd.insertAdjacentHTML("afterend", `<div class="lkemochip">${e[1]} ${esc(e[2])}</div>`); const R = Object.keys(S.relic || {}).length; if (R && hd && !sc.querySelector(".lkrelchip")) hd.insertAdjacentHTML("afterend", `<div class="lkemochip lkrelchip">🏆 ${R} trophy relic${R === 1 ? "" : "s"}</div>`); } } catch (e) {} return r; }; }
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
CSS = '.lkforms{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}.lkforms div{padding:8px;border-radius:12px;border:1px solid rgba(201,166,255,.2);background:#0d0a18;opacity:.6}.lkforms div.on{opacity:1;border-color:#c9a6ff}.lkforms b{display:block;font-size:.82rem;color:#efe7ff}.lkforms small{font-size:.7rem;color:#a99ec4}.lkrelics{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}.lkrel{display:grid;gap:2px;padding:10px;border-radius:12px;border:1px solid rgba(255,211,106,.35);background:linear-gradient(160deg,#21180a,#0b0814)}.lkrel i{font-style:normal;font-size:20px}.lkrel b{font-size:.82rem;color:#ffe9b8}.lkrel small{color:#b9a98a;font-size:.7rem}.lkemog{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}.lkemo{display:grid;justify-items:center;gap:2px;padding:10px 6px;border-radius:14px;border:1px solid rgba(201,166,255,.25);background:#120d22;color:#efe7ff;font:inherit;cursor:pointer}.lkemo i{font-style:normal;font-size:28px}.lkemo b{font-size:.8rem}.lkemo small{font-size:.68rem;color:#a99ec4}.lkemo.on{border-color:#8dffb0;box-shadow:0 0 12px rgba(141,255,176,.25)}.lkemo.lock{opacity:.45}.lkemochip{display:inline-block;margin:4px 6px 4px 0;padding:3px 10px;border-radius:999px;border:1px solid rgba(201,166,255,.45);background:rgba(120,90,200,.15);color:#efe7ff;font-size:.74rem;font-weight:700}'
rep('.lkfxc{display:grid;gap:8px}', CSS + '.lkfxc{display:grid;gap:8px}')
open(p, "w", encoding="utf-8").write(s)
