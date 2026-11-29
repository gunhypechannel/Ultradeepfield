/* ---------- v880 SEASON MAP ARCS: the galaxy changes week by week toward each season's finale (owner: "Every season should have some
   sort of progressive map changing throughout the season to complement the live event build up and to boost the lore of the game,
   taking elements from Fortnite", then "Build it ALL"). One shared engine: each season cycle registers an arc with a build and a
   per-frame tick that is told the stage (0 = the teaser in the last 30 hours of the season before, 1-4 = the weeks) and how far through
   it we are; the Advisor points out each week's change once. The owner previews any arc and week (S.arcPrev, Battle Lab). Nothing here
   changes a fight; the Hollow Choir's light (below) is the one arc with a capped economic effect, and it says so. ---------- */
const MARC = {}, ARC_TEASE = 30 * 3600e3;
function arcState(T) { const p = S && S.arcPrev; if (p && p.cyc != null && (ownerFree() || G.owner)) return { cyc: p.cyc, w: p.w, u: Math.min(1, (T - p.at) / 600e3 + .35), prev: 1, si: -1 };
  const si = vpSeason(T), e = T - (VP_BASE + si * VP_LEN); if (e > VP_LEN - ARC_TEASE) { const nx = seaCyc(si + 1); if (MARC[nx] && MARC[nx].tease !== false) return { cyc: nx, w: 0, u: (e - (VP_LEN - ARC_TEASE)) / ARC_TEASE, si: si + 1 }; }
  const w = Math.min(4, 1 + Math.floor(e / (7 * 864e5))); return { cyc: seaCyc(si), w, u: (e - (w - 1) * 7 * 864e5) / (7 * 864e5), si }; }
function arcFree(W) { const A = W.arc; if (!A) return; try { W.scene.remove(A.grp); A.grp.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); if (A.exp0 != null && !W.fin) W.renderer.toneMappingExposure = A.exp0; } catch (e) {} W.arc = null; }
function arcTick(W, t, T) { if (!W || !W.scene) return; const st = view === "galaxy" && !G.finSim && !G.sbSim && !G.dvSim && !W.fin ? arcState(T) : null, D = st && MARC[st.cyc];
  if (!D || (D.on && !D.on(st, T))) { if (W.arc) arcFree(W); return; }
  if (!W.arc || W.arc.cyc !== st.cyc) { arcFree(W); const A = W.arc = { cyc: st.cyc, grp: new TH.Group(), exp0: W.renderer.toneMappingExposure }; W.scene.add(A.grp); try { D.build(W, A); } catch (e) { mapErr(e); } }
  try { D.tick(W, W.arc, st, t, T); } catch (e) { mapErr(e); }
  try { const L = D.say && D.say[st.w]; if (L && G.ready && !battle && !sheet && st.si >= 0) { S.arcSaid = S.arcSaid || {}; const id = st.si + ":" + st.w; if (!S.arcSaid[id]) { S.arcSaid[id] = 1; const ks = Object.keys(S.arcSaid); if (ks.length > 40) delete S.arcSaid[ks[0]]; dirty(); setTimeout(() => { try { sbSay(L); } catch (e) {} }, 2500); } } } catch (e) {} }
/* the owner's preview */
function arcLabHTML(row0, b) { const N = { 14: "The Hollow Choir · the stars go out" };
  return Object.keys(MARC).map(c => row0("◐", N[c] || ("Season cycle " + c), `The map as it will look · ${S.arcPrev && S.arcPrev.cyc == c ? `previewing ${S.arcPrev.w ? "week " + S.arcPrev.w : "the teaser"}` : "off"}`, [0, 1, 2, 3, 4].map(w => b("arcPrev", c + ":" + w, w ? "W" + w : "Teaser")).join("") + b("arcPrev", "", "Off"))).join(""); }
setTimeout(() => Object.assign(ACT, { arcPrev: d => { if (!ownerFree() && !duelOwner()) return; const [c, w] = String(d.k || "").split(":"); S.arcPrev = c ? { cyc: +c, w: +w, at: now() } : null; dirty(); toast(c ? `Previewing the season's map, ${+w ? "week " + w : "teaser"} (this device only). Open the map.` : "Map preview off."); try { renderSheet(); } catch (e) {} } }), 0);

/* ---------- the Hollow Choir's arc: the stars go out. Every Silent Star is a black hole in the starfield with a thin gold ring round it;
   the whole galaxy dims week by week; the server's Light of the Galaxy meter relights them (stars come back in order as it fills) ---------- */
const HC_LDAY = 300, HC_LM = [[25, 8, { nullf: 6 }], [50, 12, { resid: 5 }], [75, 16, { nullf: 12 }], [100, 25, { resid: 10 }]];
const hcLDoc = () => "event/hc" + (hcPrevOn() ? "_prev" : "");
function hcLRaw() { return G.mode === "online" ? (G.hcDoc || {})[hcLDoc()] || null : ((S && S.ldb) || {})[hcLDoc()] || null; }
function hcLNorm(src) { const k = hcKey(), o = src && src.k === k ? src : { k }; o.lt = +o.lt || 0; o.con = o.con || {}; o.cday = o.cday || {}; return o; }
let HLC = {};
function hcLSt(T) { const src = hcLRaw(), d = hcLDoc(); if (HLC.src === src && HLC.d === d && Math.abs(T - HLC.t) < 2000) return HLC.st; HLC = { src, d, t: T, st: hcLNorm(src ? jcopy(src) : null) }; return HLC.st; }
function hcLight(st) { st = st || hcLSt(now()); const n = Object.keys(st.con).length; return Math.min(1, st.lt / (400 + 120 * n)); }
function hcLCon(st, pts, T) { const day = Math.floor(T / 864e5), c = st.cday[G.me] && st.cday[G.me][0] === day ? st.cday[G.me] : [day, 0], add = Math.max(0, Math.min(pts, HC_LDAY - c[1])); c[1] += add; st.cday[G.me] = c; st.con[G.me] = (st.con[G.me] || 0) + add; st.lt += add; return add; }
function hcLQueue(pts) { const M = hcS(); M.lpend = (M.lpend || 0) + pts; dirty(); hcLFlush(); }
let HC_LFL = 0;
async function hcLFlush(force) { const M = hcS(), T = now(); if (!M.lpend || G.hcFlushing || (!force && T - HC_LFL < 120e3) || !G.ready) return; HC_LFL = T; G.hcFlushing = 1;
  try { const ref = adb().doc(hcLDoc()); for (let i = 0; i < 6; i++) { const r = ref.acquire ? await ref.acquire({ holder: G.me, ttlMs: 10000 }) : { acquired: 1 }; if (r.acquired) break; await sleep(1200); }
    const snap = await casGet(ref), cur = hcLNorm(snap.exists ? snap.data() : null); hcLCon(cur, M.lpend, T);
    if (await casSet(ref, snap, cur)) { M.lpend = 0; if (G.mode === "online") { G.hcDoc = G.hcDoc || {}; G.hcDoc[hcLDoc()] = cur; } HLC = {}; dirty(); } } catch (e) {} finally { G.hcFlushing = 0; } }
setInterval(() => { try { if (S && S.hc && S.hc.lpend) hcLFlush(); } catch (e) {} }, 60e3);
/* how dark it is: the week's darkness, less what the server has relit */
const hcDarkOf = (w, L) => [.12, .25, .5, .75, 1][Math.max(0, Math.min(4, w))] * (1 - L);
/* which silent stars the light has given back: in order, as the meter fills */
const hcRelit = (j, L) => j < Math.floor(L * HC_NA + 1e-6);
/* a world near a star that is still dark produces less: 5% in weeks 1-2, 10% in weeks 3-4, never more; shown on the hub */
function hcDimMul(p) { try { if (!p || typeof hcOn !== "function" || !hcOn(now())) return 1; const T = now(), w = hcWeek(T), L = hcLight(), q = P3(p, T, {});
    for (const x of HC_ANOMS) { if (!hcLive(x, T) || hcRelit(x.hj, L)) continue; const a = P3(x, T, {}); if (Math.hypot(a.x - q.x, a.z - q.z) < 16) return w >= 3 ? .9 : .95; } } catch (e) {} return 1; }
MARC[14] = { on: (st, T) => st.prev || (hcFlag() && (st.w === 0 || hcOn(T))),
  build(W, A) { const n = HC_NA; A.hole = []; A.ring = []; A.lit = []; A.q = {};
    for (let j = 0; j < n; j++) { const h = finSpr(W, A, "0,0,0", 0x000000, true); h.material.blending = TH.NormalBlending; h.renderOrder = 3; A.hole.push(h);
      const r = finRing(A, 0xe8c27a, 96); r.renderOrder = 4; A.ring.push(r); const l = finSpr(W, A, "255,236,190", 0xfff0c8); A.lit.push(l); const c = finSpr(W, A, "255,200,110", 0xffc870); c.renderOrder = 2; (A.cor = A.cor || []).push(c); }
    A.uv = finPts(W, A, MOBILE ? 160 : 320, 5, "184,154,255"); },
  tick(W, A, st, t, T) { const L = st.prev ? Math.min(.35, st.w * .05) : hcLight(), dark = st.w === 0 ? .06 * st.u : hcDarkOf(st.w, L) * (.85 + .15 * Math.min(1, st.u * 2));
    if (A.exp0 != null) W.renderer.toneMappingExposure = A.exp0 * (1 - .2 * dark);
    const n = st.w === 0 ? 1 : HC_NA, e = st.prev ? (st.w - 1) * 7 * 864e5 + st.u * 7 * 864e5 : hcClock(T).e; let k = 0;
    for (let j = 0; j < HC_NA; j++) { const x = HC_ANOMS[j], on = j < n && (st.w === 0 || st.prev || hcEm(x) <= e), relit = st.w > 0 && hcRelit(j, L), q = P3(x, T, A.q), h = A.hole[j], r = A.ring[j], l = A.lit[j];
      const fade = st.w === 0 ? Math.min(1, st.u * 3) : 1, pulse = .85 + .15 * Math.sin(t * .0011 + j);
      h.visible = r.visible = A.cor[j].visible = on && !relit; l.visible = on && relit; if (!on) continue;
      if (!relit) { const cz = A.cor[j]; cz.position.set(q.x, q.y + .4, q.z); cz.scale.setScalar(34 * fade * (.95 + .05 * Math.sin(t * .0009 + j))); cz.material.opacity = .85 * fade * pulse; h.position.set(q.x, q.y + .6, q.z); h.scale.setScalar(15 * fade); h.material.opacity = .96 * fade; r.position.set(q.x, q.y + .4, q.z); r.scale.setScalar(12 * fade); r.material.opacity = .8 * fade * pulse; r.rotation.z = t * .00004 + j; }
      else { l.position.set(q.x, q.y + .5, q.z); l.scale.setScalar(14 + 2 * Math.sin(t * .002 + j)); l.material.opacity = .55; }
      if (!relit && k < A.uv.P.length / 3 - 20) for (let i = 0; i < 20; i++, k++) { const a = (i / 20) * TAU + t * .00006 * (j % 2 ? 1 : -1), rr = 6 + 5 * ((i * 37 % 11) / 11); A.uv.P[k * 3] = q.x + Math.cos(a) * rr; A.uv.P[k * 3 + 1] = q.y + Math.sin(t * .0007 + i) * .8; A.uv.P[k * 3 + 2] = q.z + Math.sin(a) * rr; const b = .45 * fade * (.6 + .4 * Math.sin(t * .003 + i * 1.7)); A.uv.C[k * 3] = b * .72; A.uv.C[k * 3 + 1] = b * .6; A.uv.C[k * 3 + 2] = b; } }
    for (; k < A.uv.P.length / 3; k++) { A.uv.C[k * 3] = A.uv.C[k * 3 + 1] = A.uv.C[k * 3 + 2] = 0; } A.uv.up(); },
  say: { 0: "Commander... a star at the edge of our charts just went out. No collapse. No flash. It's simply gone.",
    1: "Another star went dark overnight, Commander. The map is a little dimmer than it was yesterday.",
    2: "More stars gone. Our long-range charts are starting to look like a city at night with the power failing.",
    3: "Half the outer stars are dark now. Some of our colonies are farming by lamplight.",
    4: "If this keeps up, the only light left in the galaxy will be theirs." } };
/* the Light of the Galaxy on the hub: the shared meter, its four milestones, and what the dark costs */
function hcLightHTML() { const T = now(), M = hcS(), st = hcLSt(T), L = hcLight(st), my = (st.con[G.me] || 0) + (M.lpend || 0), n = Object.keys(st.con).length, w = hcWeek(T), dim = w >= 3 ? 10 : 5, lit = Math.floor(L * HC_NA + 1e-6);
  return `<h3>The Light of the Galaxy</h3><div class="mimsup"><div class="mimbar big hcbar"><i style="width:${Math.round(L * 100)}%"></i></div><b>${Math.round(L * 100)}%</b></div>
  <p class="note" style="margin-top:4px">Every Choir ship destroyed, every silent star investigated and every transmission decoded pushes the dark back, for everyone. ${lit} of ${HC_NA} dead stars relit · ${n} commander${n === 1 ? "" : "s"} · your share ${fmt(my)}${M.lpend ? " (sending)" : ""}. Worlds near a star that is still dark produce ${dim}% less until it is relit; that is the most it can ever cost.</p>
  <div class="crcms">${HC_LM.map(([pc, sh, mt]) => { const got = M.got["l" + pc], ok = L * 100 >= pc && my > 0; return `<div class="crcm hcm${got ? " got" : ok ? " ok" : ""}"><b>${pc}%</b><small>◆${sh} · ${Object.entries(mt).map(([m, v]) => v + " " + HC_MAT[m][0].split(" ")[0]).join("")}</small>${got ? `<span class="pill">Claimed</span>` : `<button class="btn${ok ? " pri" : ""}" data-act="hcLClaim" data-p="${pc}"${ok ? "" : " disabled"}>Claim</button>`}</div>`; }).join("")}</div>`; }
setTimeout(() => Object.assign(ACT, { hcLClaim: d => { const pc = +d.p, Rw = HC_LM.find(x => x[0] === pc), M = hcS(), st = hcLSt(now()); if (!Rw || M.got["l" + pc] || hcLight(st) * 100 < pc || !((st.con[G.me] || 0) + (M.lpend || 0) > 0)) return;
  M.got["l" + pc] = 1; S.shards = (S.shards || 0) + Rw[1]; for (const [m, v] of Object.entries(Rw[2])) M.m[m] = (M.m[m] || 0) + v; dirty(); toast(`The Light of the Galaxy ${pc}%: +◆${Rw[1]}`, "win"); try { logReward(`The Light of the Galaxy ${pc}%`, null, { shards: Rw[1], kind: "event" }); } catch (e) {} renderSheet(); } }), 0);
