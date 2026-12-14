"""v1192 EVERYONE SEES EVERYONE'S LOOK (owner: "everyone should see each others personalization").
* Your public profile record (players/<uid>, and myPub) now carries lk: your ship effects in battle (Shield, Defiance, Victory, Escort,
  Entrance, Finisher, Living trail, Season prism), your emote, your trophy relics (count and the three newest), your win streak and your
  companion's bond level. Read back through lkPubClean, so only known effect ids, emotes and short names get through.
* Profiles: every commander's profile shows their emote, trophy relics and the ship effects they fly with (yours too).
* Battles: every human commander's flagship now draws its own effects (entrance, trails, finisher, escort with their companion's form),
  not just yours, so allies and rivals see each other's look in shared fights, Joint Strikes and PvP.
GAME_V 1192."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1192;", s); assert k == 1
rep('myPub = () => ({ lks:', 'myPub = () => ({ lk: lkPubOf(), lks:')
rep('fsg: bsGearPub() };', 'fsg: bsGearPub(), lk: lkPubOf() };')
rep('if (sheet && sheet.type === "profile" && (!sheet.u || sheet.u === G.me)) { const E = lkEmo()', 'if (false) { const E = lkEmo()')
rep('const stk = pv ? 4 + 6 * (.5 + .5 * Math.sin(t * .0004)) : clamp(S.lkStk || 0, 0, 10)', 'const stk = pv ? 4 + 6 * (.5 + .5 * Math.sin(t * .0004)) : clamp(o.stk != null ? o.stk : S.lkStk || 0, 0, 10)')
rep('q.k === "flagship" && q.own === G.me) try { lkBfx(', 'q.k === "flagship" && q.own && (q.own === G.me || lkPubHas(q.own))) try { lkBfx(')
rep('lkBfx = function (ctx, b, q, cx, cy, L, face, t, T, p) { const X = b.lkfx || (b.lkfx = lkFxCtx());',
    'lkBfx = function (ctx, b, q, cx, cy, L, face, t, T, p) { const X = q.own === G.me ? b.lkfx || (b.lkfx = lkFxCtx()) : (b.lkfxO || (b.lkfxO = {}))[q.own] || (b.lkfxO[q.own] = lkFxCtxOf(q.own));')
rep('res: X.res, bt: 1, en: T < 2.6 ? T / 2.6 : null }); };', 'res: X.res, bt: 1, en: T < 2.6 ? T / 2.6 : null, stk: X.stk }); };')
JS = r'''
/* ---------- v1192 everyone sees everyone's look ---------- */
const LKPUB_K = ["sh", "df", "vc", "es", "en", "fn", "lt", "sp"];
function lkPubOf() { try { const F = lkFx().eq, fx = {}; for (const k of LKPUB_K) if (F[k]) fx[k] = k === "es" ? 1 : F[k]; const R = S.relic || {}, ks = Object.keys(R).sort((a, b) => R[b].at - R[a].at);
  let cpb = 0; try { const M = cmOf(); if (M.eq && M.eq.cp) cpb = cpBond(M.eq.cp).lv | 0; } catch (e) {}
  return { fx, emo: (S.lkEmo && S.lkEmo.eq) || "", rel: ks.length, rl: ks.slice(0, 3).map(k => String(R[k].n || "").slice(0, 40)), stk: clamp(S.lkStk | 0, 0, 10), cpb }; } catch (e) { return null; } }
function lkSpDef(id) { if (LKFX[id]) return true; const m = /^sp(\d{1,3})$/.exec(id || ""); if (!m || !COS_SEA[+m[1]]) return false; LKFX[id] = ["sp", `${COS_SEA[+m[1]]} Prism`, SP_RGB(COS_C2[+m[1]]), 5, "season"]; return true; }
function lkPubClean(v) { if (!v || typeof v !== "object") return null; const fx = {}, f = v.fx || {};
  for (const k of LKPUB_K) { const id = f[k]; if (k === "es") { if (id) fx.es = 1; } else if (typeof id === "string" && (k === "sp" ? lkSpDef(id) : LKFX[id] && LKFX[id][0] === k)) fx[k] = id; }
  return { fx, emo: LKEMO.some(e => e[0] === v.emo) ? v.emo : "", rel: clamp(v.rel | 0, 0, 999), rl: Array.isArray(v.rl) ? v.rl.slice(0, 3).map(x => String(x || "").slice(0, 40)) : [], stk: clamp(v.stk | 0, 0, 10), cpb: clamp(v.cpb | 0, 0, 10) }; }
function lkPubFor(uid) { if (!uid) return null; if (uid === G.me) return lkPubOf(); const P = (G.players || {})[uid]; if (!P || !P.lk) return null; if (P._lkc !== P.lk) { P._lkC = lkPubClean(P.lk); P._lkc = P.lk; } return P._lkC; }
function lkPubHas(uid) { const L = lkPubFor(uid); return !!(L && Object.keys(L.fx).length); }
function lkFxCtxOf(uid) { const L = lkPubFor(uid) || { fx: {} }, P = (G.players || {})[uid] || {}; let cp = null; try { const c = P.cm && P.cm.cp; if (c) cp = CM_CP.find(x => x.id === c) || null; } catch (e) {} return { F: L.fx, cp, bond: L.cpb || 0, res: null, stk: L.stk || 0 }; }
{ const r0 = renderSheet; renderSheet = function () { const r = r0.apply(this, arguments); try { if (sheet && sheet.type === "profile") { const uid = sheet.u || G.me, L = lkPubFor(uid), sc = $("#sheetwrap .sheet"), hd = sc && sc.querySelector("h2, .pname, .hd b");
    if (L && hd && !sc.querySelector(".lkpubrow")) { const e = LKEMO.find(x => x[0] === L.emo), fx = LKPUB_K.filter(k => L.fx[k]).map(k => { if (k === "es") return `<span class="lkfxchip" style="--c:#c9a6ff">Escort${L.cpb >= 10 ? " · Exalted" : L.cpb >= 5 ? " · Ascended" : ""}</span>`; const D = LKFX[L.fx[k]]; return D ? `<span class="lkfxchip" style="--c:rgb(${D[2]})">${esc(D[1])}</span>` : ""; }).join("");
      hd.insertAdjacentHTML("afterend", `<div class="lkpubrow">${e ? `<div class="lkemochip">${e[1]} ${esc(e[2])}</div>` : ""}${L.rel ? `<div class="lkemochip lkrelchip" title="${esc(L.rl.join(", "))}">🏆 ${L.rel} trophy relic${L.rel === 1 ? "" : "s"}${L.rl[0] ? ` · latest: ${esc(L.rl[0])}` : ""}</div>` : ""}${L.stk >= 3 ? `<div class="lkemochip">🔥 ${L.stk} wins in a row</div>` : ""}${fx ? `<div class="lkfxrow"><small>Flies with</small>${fx}</div>` : ""}</div>`); } } } catch (e) {} return r; }; }
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
CSS = '.lkpubrow{display:flex;flex-wrap:wrap;align-items:center;gap:0 4px;margin:2px 0}.lkfxrow{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:4px 0;width:100%}.lkfxrow small{color:#a99ec4;font-size:.7rem;margin-right:2px}.lkfxchip{padding:2px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--c) 55%,transparent);background:color-mix(in srgb,var(--c) 14%,#0b0816);color:#f1eaff;font-size:.7rem;font-weight:700}'
rep('.lkfxc{display:grid;gap:8px}', CSS + '.lkfxc{display:grid;gap:8px}')
open(p, "w", encoding="utf-8").write(s)
s = open(p, encoding="utf-8").read()
rep('fsg: bsGearClean(v.fsg),', 'fsg: bsGearClean(v.fsg), lk: v.lk && typeof v.lk === "object" && !Array.isArray(v.lk) ? v.lk : null,')
open(p, "w", encoding="utf-8").write(s)
