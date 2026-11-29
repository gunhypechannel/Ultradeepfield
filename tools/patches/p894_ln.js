/* ---------- v894 the Rim Lanterns in play (owner: "build it all"):
   The Lantern Watch: while the Choir is here, any commander can send half their home fleet to stand watch at a Lantern for 12 hours.
     Every ship on watch holds back the dark: the watched Lantern lives longer, and the whole galaxy darkens a little less. Back home
     after the watch, ◆3 (once a day).
   Lantern light: fleets setting out from a world on the Rim fly 5% faster while the Lantern nearest it burns (8% once rekindled).
   The Rekindling: after the Last Light each Lantern can be rekindled once a season by anyone (resources); it burns brighter for the
     rest of the season and keeps the names of those who rekindled it. ---------- */
const LN_WATCH = 12 * 3600e3, LN_RC = { m: 400000, c: 250000, g: 120000 };
const lnSt = T => { const st = gsSt(T || now()); const l = st.ln || {}; l.w = l.w || {}; l.r = l.r || {}; return l; };
function lnPts(T) { T = T || now(); const W = lnSt(T).w, p = [0, 0, 0, 0, 0]; for (const u in W) { const w = W[u]; if (w && w.until > T && p[w.i] != null) p[w.i] += w.p || 0; } return p; }
const lnHold = (i, T) => .1 * (1 - Math.exp(-(lnPts(T)[i] || 0) / 20000)); /* the watched Lantern holds out longer */
const lnRelief = T => .1 * (1 - Math.exp(-lnPts(T).reduce((a, b) => a + b, 0) / 60000)); /* and the whole galaxy darkens a little less */
const lnRek = (i, T) => { const r = lnSt(T).r[i]; return !!(r && r.k === hcKey() && r.by && r.by.length); };
function binK(i, T) { T = T || now(); const D = typeof galDarkT === "function" ? galDarkT(T) : 0; return clamp((.3 + i * .11 + lnHold(i, T) - D) / .06, 0, 1); }
/* Lantern light: the Lantern nearest a Rim world */
function lnNear(p) { if (!p || p.r == null || p.r < LAYERS[0].r0) return -1; const a = Math.atan2(Math.sin(p.a0 || 0), Math.cos(p.a0 || 0)), q = pos(p, now()), aa = Math.atan2(q.y, q.x); let bi = 0, bd = 9;
  for (let i = 0; i < 5; i++) { const la = i / 5 * TAU + .5, d = Math.abs(Math.atan2(Math.sin(aa - la), Math.cos(aa - la))); if (d < bd) { bd = d; bi = i; } } return bi; }
function lnSpd(p) { try { const i = lnNear(p); if (i < 0 || binK(i) <= 0) return 0; return lnRek(i) ? .08 : .05; } catch (e) { return 0; } }
/* the watch */
const lnCombat = () => { const o = {}; for (const k in S.ships) { const n = Math.floor((S.ships[k] || 0) / 2); if (n > 0 && SH[k] && SH[k].atk > 0 && k !== "spyProbe" && !/colon|sat|recycler|hauler|cargo/i.test(k)) o[k] = n; } return o; };
const lnPow = n => Math.round(Object.keys(n).reduce((a, k) => a + n[k] * total(SH[k].c), 0) / 1000);
function lnCanWatch(T) { T = T || now(); return hcOn(T) && !awLit(T); }
async function lnWatch(i) { const T = now(); if (!lnCanWatch(T) || S.lnW) return; const n = lnCombat(), cnt = Object.values(n).reduce((a, b) => a + b, 0); if (!cnt) return toast("No warships at home to send on watch.", "warn");
  for (const k in n) S.ships[k] -= n[k]; const p = lnPow(n), A0 = myAlly(); S.lnW = { i, until: T + LN_WATCH, n, p }; dirty();
  const ok = await gsWrite(cur => { cur.ln = cur.ln || {}; const w = cur.ln.w = cur.ln.w || {}; for (const u in w) if (!(w[u].until > T)) delete w[u]; w[G.me] = { i, until: T + LN_WATCH, p, tag: A0 ? A0.tag : "", nm: S.homeName || "" }; return 1; });
  if (!ok) { for (const k in n) S.ships[k] += n[k]; S.lnW = null; dirty(); return toast("Couldn't reach the Lantern. Ships stayed home.", "warn"); }
  toast(`${cnt} ships are on watch at ${BIN_DEF[i].n} for 12 hours.`, "win"); try { renderSheet(); } catch (e) {} }
function lnReturn() { try { const w = S && S.lnW; if (!w || now() < w.until) return; for (const k in w.n) S.ships[k] = (S.ships[k] || 0) + w.n[k]; S.lnW = null;
  const day = Math.floor(now() / 864e5); let msg = `Your watch at ${BIN_DEF[w.i].n} is over. The ships are home.`; if (S.lnPaid !== day) { S.lnPaid = day; S.shards = (S.shards || 0) + 3; msg += " +◆3."; try { logReward(`Lantern Watch at ${BIN_DEF[w.i].n}`, null, { shards: 3, kind: "event" }); } catch (e) {} }
  dirty(); note(msg, "win"); } catch (e) {} }
setInterval(lnReturn, 5000);
/* the Rekindling */
const lnCanRek = (i, T) => awLit(T || now()) && !lnRek(i, T) ;
async function lnRekindle(i) { const T = now(); if (!awLit(T)) return; const mine = (lnSt(T).r[i] || {}); if (mine.k === hcKey() && (mine.by || []).some(x => x.u === G.me)) return toast("You've already rekindled this Lantern this season.", "warn");
  if (!pay(LN_RC)) return toast("Not enough resources yet.", "warn"); const A0 = myAlly();
  const ok = await gsWrite(cur => { cur.ln = cur.ln || {}; const r = cur.ln.r = cur.ln.r || {}; const c = r[i] && r[i].k === hcKey() ? r[i] : (r[i] = { k: hcKey(), by: [] }); if (c.by.some(x => x.u === G.me)) return 0; c.by.push({ u: G.me, nm: S.homeName || "", tag: A0 ? A0.tag : "", at: T }); if (c.by.length > 30) c.by.shift(); return 1; });
  if (!ok) { S.res.m += LN_RC.m; S.res.c += LN_RC.c; S.res.g += LN_RC.g; dirty(); return toast("Couldn't reach the Lantern. Resources returned.", "warn"); }
  S.shards = (S.shards || 0) + 5; dirty(); toast(`${BIN_DEF[i].n} burns brighter. Your name is in its light. +◆5`, "win"); try { renderSheet(); } catch (e) {} }
function lnCardHTML(i) { const T = now(), L = lnSt(T), W = Object.entries(L.w).filter(([u, w]) => w.i === i && w.until > T), r = L.r[i], rek = lnRek(i, T), mine = S.lnW, out = [];
  if (lnCanWatch(T)) { const p = lnPts(T)[i] || 0, n = lnCombat(), cnt = Object.values(n).reduce((a, b) => a + b, 0);
    out.push(`<div class="gsw"><b>⛨ The Lantern Watch</b><p class="gswt">Ships on watch hold back the dark: this Lantern lives longer, and the whole galaxy darkens a little less. ${W.length ? `On watch now: ${W.map(([u, w]) => esc(w.tag ? `[${w.tag}] ${w.nm || ""}` : w.nm || "a commander")).join(", ")}.` : "Nobody is keeping watch here."}${p ? ` Holding back ${Math.round(lnHold(i, T) * 1000) / 10}% of the dark here.` : ""}</p>
      ${mine ? `<p class="gswt">Your watch: ${mine.i === i ? "here" : "at " + esc(BIN_DEF[mine.i].n)}, home in <span data-end="${mine.until}">${ftime(mine.until - T)}</span>.</p>` : `<button class="btn sm" data-act="lnWatch" data-i="${i}"${cnt ? "" : " disabled"}>Send half your home fleet (${fmt(cnt)} ships) for 12 h</button><p class="gswt" style="opacity:.7">◆3 when they come home, once a day.</p>`}</div>`); }
  out.push(`<div class="gsw"><b>✦ Lantern light</b><p class="gswt">Fleets setting out from a Rim world fly ${rek ? "8" : "5"}% faster while the Lantern nearest it burns.${binK(i, T) <= 0 ? " This one is dark now." : ""}</p></div>`);
  if (awLit(T) || rek) out.push(`<div class="gsw"><b>✧ The Rekindling</b><p class="gswt">${rek ? `Rekindled this season by ${r.by.slice(-8).map(x => esc(x.tag ? `[${x.tag}] ${x.nm}` : x.nm)).join(", ")}. It burns brighter: Lantern light is 8% here.` : "The Choir is gone. Rekindle this Lantern and it burns brighter for the rest of the season, with your name in its light."}</p>${(r && r.k === hcKey() && (r.by || []).some(x => x.u === G.me)) ? "" : `<button class="btn sm" data-act="lnRek" data-i="${i}">Rekindle · ${costHTML(LN_RC)}</button>`}</div>`);
  return `<div class="gsws">${out.join("")}</div>`; }
/* on the map: a slow gold ring round a watched Lantern; a rekindled one burns a little bigger */
function lnMapTick(W, b, i, t) { try { const T = now(), w = (lnPts(T)[i] || 0) > 0, rk = lnRek(i, T); if (w && !b.lnRing) { const m = new TH.Mesh(new TH.TorusGeometry(b.sep * 1.2, b.sep * .012, 6, 128), new TH.MeshBasicMaterial({ color: 0xffd890, transparent: true, opacity: .6, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); m.rotation.x = Math.PI / 2 - .2; b.grp.add(m); b.lnRing = m; }
  if (b.lnRing) { b.lnRing.visible = w; b.lnRing.rotation.z = t * .00003; b.lnRing.material.opacity = .45 + .2 * Math.sin(t * .0012 + i); } if (rk) for (const st of [b.big, b.small]) { const B = st.userData.B; if (B) B.g.scale.multiplyScalar(1.12); } } catch (e) {} }
