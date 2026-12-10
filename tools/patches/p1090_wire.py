"""v1090 (owner: Xeno Sanctuary "Living dome", "Daily loop", "Show it off"; "build all the rest")
* Living dome (3D Sanctuary): day and night follow your local clock (the light dims and cools at night, fireflies come out, creatures
  slow down and doze with a soft "z"); each zone has its weather (mist and drizzle over the pool, embers and heat over the lava,
  dust over the crags, cloud wisps drifting through the sky islands, sparkles rising from the spirit shards); now and then two creatures
  of a zone meet and circle each other to play. Tap a creature: it hops, hearts rise, it chirps, and its mood goes up.
* Daily loop: every creature has a mood (0-5 hearts; feeding +2, a pet +1 every 4 hours, -1 a day). A happy creature (4+ hearts)
  gives a quarter more of its element bonus. Care for the dome each day (pet 3 creatures or feed one) to build a streak: day 3 ◆30,
  day 7 ◆80, day 14 ◆150, day 30 a rare egg. Bloom Sunday: breeding on a Sunday (UTC) has a 10% chance of a prismatic egg. A featured
  species each week drops eggs twice as often.
* Show it off: your dome is shared (species, growth, prismatics, companion) and listed in "Sanctuaries of the galaxy": visit any of
  them in 3D, give it a heart once a day; the three most-hearted domes of the week earn ◆200 / ◆100 / ◆50 (claimed on the
  Sanctuary page the next week). Photo mode in the 3D dome saves or shares a framed picture.
* GAME_V 1090."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1090;", s); assert k == 1

# visiting another dome: xsOf answers with the visited dome (S.xs is never touched)
rep('const xsOf = () => { const X = (S.xs = S.xs || {});', 'const xsOf = () => { if (G.xsVisit) return G.xsVisit.X; const X = (S.xs = S.xs || {});')
# happy creatures give a quarter more
rep('function xsPct(e) { if (!S || !S.xs || !xsLvl()) return 0; let v = 0; for (const c of S.xs.hab || []) { const D = XS[c.sp]; if (D && D[0] === e) v += XR[D[1]][3] * (c.pr ? 1.5 : 1) * xsTrMul(c);',
    'function xsPct(e) { if (!S || !S.xs || !xsLvl()) return 0; let v = 0; for (const c of S.xs.hab || []) { const D = XS[c.sp]; if (D && D[0] === e) v += XR[D[1]][3] * (c.pr ? 1.5 : 1) * xsTrMul(c) * (xs90Mood(c.id) >= 4 ? 1.25 : 1);')
# the living dome hooks
rep('o.prev = 1; p.set(x, y, z); o.holder.position.copy(p);', 'try { const m = xs90Mod(V, o, x, y, z, ts); x = m[0]; y = m[1]; z = m[2]; } catch (er) {} o.prev = 1; p.set(x, y, z); o.holder.position.copy(p);')
rep('if (cy < .8) cy = .8; V.cam.position.set(cx, cy, cz); V.cam.lookAt(V.tgt); V.rd.render(V.sc, V.cam); }',
    'if (cy < .8) cy = .8; V.cam.position.set(cx, cy, cz); V.cam.lookAt(V.tgt); try { xs90Tick(V, ts, dk); } catch (er) {} V.rd.render(V.sc, V.cam); if (V.snap) { V.snap = 0; try { xs90Photo(V.cv.toDataURL("image/jpeg", .92)); } catch (er) {} } }')
rep('V.sel = hit[1]; V.tdist = clamp(hit[2] * 2.6, 7, 16);', 'V.sel = hit[1]; if (hit[1].k === "c") try { xs90Pet(V, hit[1].id); } catch (er) {} V.tdist = clamp(hit[2] * 2.6, 7, 16);')
rep('function xs3Close() { const V = G.xs3; G.xs3 = null;', 'function xs3Close() { const V = G.xs3; G.xs3 = null; if (G.xsVisit) { G.xsVisit = null; setTimeout(() => { try { if (sheet) renderSheet(); } catch (e) {} }, 50); }')
rep('<div class="xs3top"><div><b>Xeno Sanctuary</b><small id="xs3sub"></small></div><button class="xs3x" aria-label="Close the 3D Sanctuary">✕</button></div>',
    '<div class="xs3top"><div><b>${G.xsVisit ? esc(G.xsVisit.n) + "\'s Sanctuary" : "Xeno Sanctuary"}</b><small id="xs3sub"></small></div><button class="xs3x xs3cam" aria-label="Photo mode" onclick="event.stopPropagation();xs90Snap()">📷</button><button class="xs3x" aria-label="Close the 3D Sanctuary">✕</button></div>')
# a visit shows only the creature, no actions
rep('function xs3Card() { const V = G.xs3, el = document.getElementById("xs3card"), hint = document.getElementById("xs3hint"); if (!V || !el) return; const s = V.sel, X = xsOf(), T = now(); if (hint) hint.hidden = !!s; if (!s) { el.hidden = true; el.innerHTML = ""; return; } let h = "";',
    'function xs3Card() { const V = G.xs3, el = document.getElementById("xs3card"), hint = document.getElementById("xs3hint"); if (!V || !el) return; const s = V.sel, X = xsOf(), T = now(); if (hint) hint.hidden = !!s; if (!s) { el.hidden = true; el.innerHTML = ""; return; } let h = "";\n'
    '  if (G.xsVisit) { const c = s.k === "c" ? X.hab.find(x => x.id === s.id) : null; if (!c) { el.hidden = true; return; } const D = XS[c.sp], r = XR[D[1]]; el.innerHTML = `<div class="xs3cr" style="--c:${xsCol(c.sp)};--r:${r[1]}"><img src="${xsImg(c.sp)}" alt=""><div><b>${c.pr ? "✦ " : ""}${esc(xsName(c.sp))}${X.comp === c.id ? \' <span class="xs3star">★ Companion</span>\' : ""}</b><small style="color:${r[1]}">${r[0]}${c.pr ? " · Prismatic" : ""} · ${xsGrow(c)[0]}</small></div></div>`; el.hidden = false; return; }')
# featured species: a second chance at the egg
rep('function xsEggDrop(x, rep, f) {', 'function xsEggDrop(x, rep, f) { if (!xsEggDrop.w90) { xsEggDrop.w90 = 1; try { const X0 = xsOf(), n0 = X0.eggs.length; xsEggDrop(x, rep, f); if (X0.eggs.length === n0 && (xsEvSp(x.mon) || x.mon) === xs90Feat()) xsEggDrop(x, rep, f); } finally { xsEggDrop.w90 = 0; } return; }')

JS = r"""
/* ---------- v1090 the Sanctuary, alive: day and night, weather, play, petting, moods, the daily care streak, Bloom Sunday,
   the featured species, sanctuaries on show and photo mode ---------- */
const XS90_Z = { water: "120,220,255", fire: "255,150,60", earth: "255,200,120", air: "220,240,255", spirit: "225,140,255" };
const xs90Day = () => new Date().toISOString().slice(0, 10);
function xs90Care() { const C = S.xsCare = S.xsCare || { day: "", pets: {}, fed: 0, mood: {} }; if (C.day !== xs90Day()) { C.day = xs90Day(); C.pets = {}; C.fed = 0; C.done = 0; } C.mood = C.mood || {}; return C; }
function xs90Mood(id) { if (!S || !S.xsCare || !S.xsCare.mood) return 2; const m = S.xsCare.mood[id]; if (!m) return 2; return clamp(m.m - Math.floor((Date.now() - m.t) / 864e5), 0, 5); }
function xs90MoodAdd(id, n) { const C = xs90Care(), cur = xs90Mood(id); C.mood[id] = { m: clamp(cur + n, 0, 5), t: Date.now() }; }
function xs90Feat(T = now()) { const L = Object.keys(XS).filter(k => !XS[k][2]); return L[Math.floor(T / (7 * 864e5)) % L.length]; }
const XS90_RW = { 3: { shards: 30 }, 7: { shards: 80 }, 14: { shards: 150 }, 30: { egg: 1 } };
/* the care streak (xsCare: one step a day) now also counts petting 3 creatures; milestones pay out once each */
function xs90CareCheck() { const C = xs90Care(); if (G.xsVisit || C.done || (Object.keys(C.pets).length < 3 && !C.fed)) return; C.done = 1; try { xsCare(); } catch (e) {} const n = xsStreakN(), R = XS90_RW[n], st = S.xsSt;
  if (R && st && st.rw !== n + ":" + st.d) { st.rw = n + ":" + st.d; let msg = `💚 ${n}-day care streak reward: `; if (R.shards) { S.shards = (S.shards || 0) + R.shards; msg += "◆" + R.shards; } if (R.egg) { const X = xsOf(), L = Object.keys(XS).filter(k => !XS[k][2] && XS[k][1] >= 2); if (X.eggs.length < XS_EGGS) { X.eggs.push({ sp: L[(Math.random() * L.length) | 0], pr: 0 }); msg += "a rare egg"; } else msg += "a rare egg (your egg store is full, so take ◆150 instead)", S.shards = (S.shards || 0) + 150; } toast(msg + ".", "win"); }
  dirty(); }
/* tap a creature: it hops, hearts rise, it chirps */
function xs90Pet(V, id) { if (G.xsVisit) { V.hop = { id, t0: performance.now() }; return; } const C = xs90Care(), o = V.cr.get(id); if (!o) return; V.hop = { id, t0: performance.now() };
  const k = "p" + id, last = (C.pt || (C.pt = {}))[k] || 0; if (Date.now() - last > 4 * 3600e3) { C.pt[k] = Date.now(); xs90MoodAdd(id, 1); }
  C.pets[id] = 1; dirty(); xs90Hearts(V, o); try { SFX.ok && SFX.ok(); } catch (e) {} xs90CareCheck(); }
function xs90Hearts(V, o) { const f = V.f90 || xs90Init(V); for (let i = 0; i < 5; i++) { const h = f.hearts[(f.hi++) % f.hearts.length]; h.t0 = performance.now() + i * 120; h.p.copy(o.pos).add(new TH.Vector3((Math.random() - .5) * o.size * .6, o.size * .4, (Math.random() - .5) * o.size * .6)); h.s = .5 + Math.random() * .4; } }
function xs90Tex(draw) { const cv = document.createElement("canvas"); cv.width = cv.height = 64; draw(cv.getContext("2d")); const t = new TH.CanvasTexture(cv); return t; }
function xs90Init(V) { const sc = V.sc, mk = (tex, col, o) => { const sp = new TH.Sprite(new TH.SpriteMaterial({ map: tex, color: col, transparent: true, opacity: 0, depthWrite: false, blending: TH.AdditiveBlending })); sp.renderOrder = 20; sc.add(sp); return Object.assign({ sp, t0: -1e9, p: new TH.Vector3() }, o || {}); };
  const dot = xs90Tex(x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.35, "rgba(255,255,255,.5)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  const heart = xs90Tex(x => { x.fillStyle = "#ff7aa8"; x.font = "48px serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("❤", 32, 36); }), zz = xs90Tex(x => { x.fillStyle = "#cfe6ff"; x.font = "bold 34px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("z", 32, 34); });
  V.tex.push(dot, heart, zz); const f = { hearts: [], hi: 0, wx: [], ff: [], zz: [] };
  for (let i = 0; i < 16; i++) f.hearts.push(mk(heart, 0xffffff)); f.hearts.forEach(h => { h.sp.material.blending = TH.NormalBlending; });
  /* weather in each zone */
  XS3_Z.forEach((zk, zi) => { const a = xs3Ang(zi), cx = Math.cos(a) * 15.5, cz = Math.sin(a) * 15.5, col = new TH.Color(`rgb(${XS90_Z[zk]})`);
    for (let i = 0; i < 18; i++) f.wx.push(mk(dot, col, { zk, cx, cz, ph: Math.random(), r: Math.random() * 6.5, an: Math.random() * TAU, v: .5 + Math.random() })); });
  for (let i = 0; i < 26; i++) { const a = Math.random() * TAU, r = 4 + Math.random() * 20; f.ff.push(mk(dot, new TH.Color(0xd8ff8a), { x: Math.cos(a) * r, z: Math.sin(a) * r, y: 1 + Math.random() * 6, ph: Math.random() * 9 })); }
  for (let i = 0; i < 6; i++) { const z = mk(zz, 0xffffff); z.sp.material.blending = TH.NormalBlending; f.zz.push(z); }
  sc.traverse(o => { if (o.isLight) { o.userData.i0 = o.intensity; } }); f.exp0 = V.rd.toneMappingExposure; V.f90 = f; return f; }
/* how bright the dome is now: 1 at midday, 0 at midnight, by your own clock */
function xs90Light() { const d = new Date(), h = d.getHours() + d.getMinutes() / 60; return clamp(.5 - .5 * Math.cos((h - 1) / 24 * TAU) * 1.25, 0, 1); }
function xs90Mod(V, o, x, y, z, ts) { const f = V.f90, day = f ? f.day : 1, night = 1 - day; let X = x, Y = y, Z = z;
  if (night > .5 && !o.comp && (hash(String(o.c.id)) % 3) === 0) { const k = (night - .5) * 2; Y = y - k * Math.max(0, y - .8) * .6; } /* dozing low */
  const P = V.play; if (P && (o.c.id === P.a || o.c.id === P.b)) { const u = (performance.now() - P.t0) / P.dur; if (u >= 0 && u <= 1) { const w = Math.sin(u * Math.PI), an = u * TAU * 1.5 + (o.c.id === P.a ? 0 : Math.PI); X = x + (P.mx - x + Math.cos(an) * 1.6) * w; Z = z + (P.mz - z + Math.sin(an) * 1.6) * w; Y = y + (P.my - y) * w + Math.sin(u * TAU * 3) * .3 * w; } }
  const H = V.hop; if (H && H.id === o.c.id) { const u = (performance.now() - H.t0) / 1300; if (u >= 0 && u <= 1) { Y += Math.sin(u * Math.PI) * o.size * .55; o.body.rotation.z = Math.sin(u * Math.PI) * .25; } else if (u > 1) { o.body.rotation.z = 0; V.hop = null; } }
  return [X, Y, Z]; }
function xs90Tick(V, ts, dk) { const f = V.f90 || xs90Init(V), tn = performance.now(); f.day = f.day == null ? xs90Light() : f.day + (xs90Light() - f.day) * .002; const day = f.day, night = 1 - day;
  /* light: dimmer and bluer at night */ V.sc.traverse(o => { if (o.isLight && o.userData.i0 != null) o.intensity = o.userData.i0 * (o.isHemisphereLight ? .45 + .55 * day : .3 + .7 * day); }); V.rd.toneMappingExposure = f.exp0 * (.78 + .22 * day);
  for (const o of V.cr.values()) if (o.halo && !o.c.pr) o.halo.material.opacity = (o.halo.userData.o0 || (o.halo.userData.o0 = o.halo.material.opacity)) * (1 + night * .8);
  /* play: now and then two creatures of a zone meet */
  if (!V.play || tn - V.play.t0 > V.play.dur + 6000) { if (!V.nPlay) V.nPlay = tn + 8000; if (tn > V.nPlay) { V.nPlay = tn + 14000 + Math.random() * 12000; const by = {}; for (const o of V.cr.values()) if (!o.comp) (by[o.zi] = by[o.zi] || []).push(o); const zs = Object.values(by).filter(l => l.length >= 2);
      if (zs.length && night < .7) { const L = zs[(Math.random() * zs.length) | 0], a = L[0], b = L[1]; V.play = { a: a.c.id, b: b.c.id, t0: tn, dur: 5200, mx: (a.pos.x + b.pos.x) / 2, my: Math.max(a.pos.y, b.pos.y) + .5, mz: (a.pos.z + b.pos.z) / 2 }; } } }
  xs90Wx(f, ts); /* fireflies at night */ for (const q of f.ff) { q.sp.position.set(q.x + Math.sin(ts * .3 + q.ph) * 1.5, q.y + Math.sin(ts * .7 + q.ph) * .6, q.z + Math.cos(ts * .25 + q.ph) * 1.5); q.sp.scale.setScalar(.3); q.sp.material.opacity = Math.max(0, night - .35) * (.5 + .5 * Math.sin(ts * 3 + q.ph * 5)); }
  /* dozing z's */ let zi = 0; if (night > .55) for (const o of V.cr.values()) { if (zi >= f.zz.length) break; if (o.comp || (hash(String(o.c.id)) % 3) !== 0) continue; const z = f.zz[zi++], u = ((ts * .3) + zi * .37) % 1; z.sp.position.set(o.pos.x + u * .8, o.pos.y + o.size * .5 + u * 1.4, o.pos.z); z.sp.scale.setScalar(.45 + u * .3); z.sp.material.opacity = (night - .55) * 2 * Math.sin(u * Math.PI); }
  for (; zi < f.zz.length; zi++) f.zz[zi].sp.material.opacity = 0;
  /* hearts */ for (const h of f.hearts) { const u = (tn - h.t0) / 1400; if (u < 0 || u > 1) { h.sp.material.opacity = 0; continue; } h.sp.position.set(h.p.x, h.p.y + u * 2.2, h.p.z); h.sp.scale.setScalar(h.s * (.6 + u * .5)); h.sp.material.opacity = Math.sin(u * Math.PI); } }
function xs90Wx(f, ts) { for (const w of f.wx) { const k = w.zk, u = (ts * .12 * w.v + w.ph) % 1, a = w.an + ts * .05 * w.v; let x = w.cx + Math.cos(a) * w.r, z = w.cz + Math.sin(a) * w.r, y, op, sc;
    if (k === "water") { y = 6 - u * 6; op = .5 * Math.sin(u * Math.PI); sc = .22; } else if (k === "fire") { y = .5 + u * 7; op = .8 * Math.sin(u * Math.PI); sc = .35 * (1 - u * .5); }
    else if (k === "earth") { y = 1.6 + Math.sin(ts * .4 + w.ph * 9) * .8; op = .3; sc = .28; } else if (k === "air") { x += (u - .5) * 10; y = 5 + w.r * .4; op = .25 * Math.sin(u * Math.PI); sc = 2.4; } else { y = 1 + u * 9; op = .7 * Math.sin(u * Math.PI); sc = .3 + .15 * Math.sin(ts * 6 + w.ph * 9); }
    w.sp.position.set(x, y, z); w.sp.scale.setScalar(sc); w.sp.material.opacity = op; } }
/* photo mode */
function xs90Snap() { const V = G.xs3; if (!V) return; V.snap = 1; }
function xs90Photo(url) { const nm = G.xsVisit ? G.xsVisit.n : (S.homeName || "My"), el = document.createElement("div"); el.id = "xs90ph";
  el.innerHTML = `<div class="xs90c"><img src="${url}" alt="Sanctuary photo"><div class="xs90cap"><b>${esc(nm)}'s Xeno Sanctuary</b><small>Ultra Deep Field</small></div><div class="xs90b"><button class="btn amber" data-x="save">Save</button>${navigator.share ? `<button class="btn ghost" data-x="share">Share</button>` : ""}<button class="btn ghost" data-x="close">Close</button></div></div>`;
  document.body.appendChild(el); el.addEventListener("click", ev => { const b = ev.target.closest("[data-x]"); if (!b) { if (ev.target === el) el.remove(); return; } const x = b.dataset.x;
    if (x === "close") el.remove(); else if (x === "save") { const a = document.createElement("a"); a.href = url; a.download = "sanctuary.jpg"; document.body.appendChild(a); a.click(); a.remove(); }
    else if (x === "share") fetch(url).then(r => r.blob()).then(bl => navigator.share({ files: [new File([bl], "sanctuary.jpg", { type: "image/jpeg" })], title: "My Xeno Sanctuary", text: "My Xeno Sanctuary in Ultra Deep Field" })).catch(() => {}); }); }
/* sanctuaries on show */
const XS90 = { list: null, t: 0, pubT: 0, sig: "" };
function xs90Snapshot() { const X = S.xs || {}; return { hab: (X.hab || []).slice(0, 30).map(c => ({ id: c.id, sp: c.sp, g: c.g || 0, pr: c.pr ? 1 : 0, tr: c.tr || "" })), comp: X.comp || "", lvl: xsLvl() }; }
function xs90Publish() { try { if (G.mode !== "online" || !window.udfXs || !xsLvl() || G.xsVisit) return; const snap = xs90Snapshot(), sig = JSON.stringify(snap); if (sig === XS90.sig && Date.now() - XS90.pubT < 6 * 3600e3) return; if (Date.now() - XS90.pubT < 120000) return; XS90.pubT = Date.now(); XS90.sig = sig; window.udfXs.publish(S.homeName || "Commander", snap).catch(() => {}); } catch (e) {} }
setInterval(xs90Publish, 60000);
function xs90Load() { if (!window.udfXs || G.mode !== "online" || Date.now() - XS90.t < 30000) return; XS90.t = Date.now(); window.udfXs.list().then(L => { XS90.list = L || []; if (sheet && sheet.type === "sanct") renderSheet(); }).catch(() => {}); }
function xs90HTML() { const C = xs90Care(), X = S.xs || {}, F = xs90Feat(), happy = (X.hab || []).filter(c => xs90Mood(c.id) >= 4).length, nx = [3, 7, 14, 30].find(n => n > xsStreakN());
  let h = `<h2 class="sec">Caring for the dome</h2><div class="xs90care"><div><b>💚 ${xsStreakN()}-day streak</b><small>${C.done ? "Today's care is done." : `Today: pet ${Math.max(0, 3 - Object.keys(C.pets).length)} more creature${3 - Object.keys(C.pets).length === 1 ? "" : "s"} in the 3D dome, or feed one.`}${nx ? ` Next reward on day ${nx}: ${XS90_RW[nx].egg ? "a rare egg" : "◆" + XS90_RW[nx].shards}.` : ""}</small></div><div><b>${happy} happy</b><small>4+ hearts give a quarter more of their bonus</small></div></div>`;
  h += `<div class="xs90feat"><img src="${xsImg(F)}" alt=""><span><b>Featured this week: ${esc(xsName(F))}</b><small>Its eggs drop twice as often from hunts.${new Date().getUTCDay() === 0 ? " · 🌸 Bloom Sunday: breeding today has a 10% chance of a prismatic egg." : " · Bloom Sunday: breeding on Sundays can give a prismatic egg."}</small></span></div>`;
  if ((X.hab || []).length) h += `<div class="xs90moods">${X.hab.slice(0, 24).map(c => `<span title="${esc(xsName(c.sp))}"><img src="${xsImg(c.sp)}" alt=""><i>${"♥".repeat(xs90Mood(c.id))}${"♡".repeat(5 - xs90Mood(c.id))}</i></span>`).join("")}</div>`;
  if (G.mode === "online" && window.udfXs) { xs90Load(); const L = XS90.list; h += `<h2 class="sec">Sanctuaries of the galaxy</h2><p class="note">Visit any dome in 3D and give it a heart (once a day). The week's three most-hearted domes earn ◆200, ◆100 and ◆50.</p><button class="btn ghost wide" data-act="xs90Claim">Claim last week's prize</button>`;
    h += L ? (L.length ? `<div class="strows">${L.map((x, i) => `<div class="strow"><div style="flex:1;min-width:0"><b>${i + 1}. ${esc(x.n || "A commander")}${x.u === G.me ? " · you" : ""}</b><div class="note">${x.c} creature${x.c === 1 ? "" : "s"} · ♥ ${x.l} this week</div></div><button class="btn ghost sm" data-act="xs90Visit" data-u="${esc(x.u)}">Visit</button>${x.u !== G.me ? `<button class="btn amber sm" data-act="xs90Like" data-u="${esc(x.u)}">♥</button>` : ""}</div>`).join("")}</div>` : `<p class="note">No domes on show yet. Yours appears here soon.</p>`) : `<p class="note">Loading…</p>`; }
  return h; }
setTimeout(() => { try { const s0 = sanctCard; sanctCard = function () { const h = s0.apply(this, arguments); try { return xsLvl() && !G.xsVisit ? h + xs90HTML() : h; } catch (e) { return h; } }; } catch (e) {}
  ACT.xs90Visit = d => { if (!window.udfXs) return; window.udfXs.get(d.u).then(r => { if (!r || !r.d) return toast("That dome isn't open right now.", "warn"); const hab = (Array.isArray(r.d.hab) ? r.d.hab : []).filter(c => c && XS[c.sp]).slice(0, 30).map((c, i) => ({ id: "v" + String(c.id || i).replace(/[^\w-]/g, "").slice(0, 16), sp: c.sp, g: clamp(+c.g || 0, 0, 2), pr: c.pr ? 1 : 0, tr: XS_TR[c.tr] ? c.tr : "" })); G.xsVisit = { n: r.n || "A commander", X: { hab, comp: r.d.comp ? "v" + String(r.d.comp).replace(/[^\w-]/g, "").slice(0, 16) : "", eggs: [], inc: [], seen: {} } }; try { closeSheet(); } catch (e) {} xs3Open(); }).catch(() => toast("Couldn't open that dome.", "warn")); };
  ACT.xs90Like = d => { if (!window.udfXs) return; window.udfXs.like(d.u).then(r => { if (r && r.ok) { toast("♥ Heart given.", "ok"); XS90.t = 0; xs90Load(); } else toast(r && r.why === "today" ? "You've already given that dome a heart today." : "You can't heart that dome.", "warn"); }).catch(() => {}); };
  ACT.xs90Claim = () => { if (!window.udfXs) return; window.udfXs.claim().then(r => { if (r && r.ok) { S.shards = (S.shards || 0) + r.shards; dirty(); toast(`🏆 Your dome placed #${r.rank} last week: ◆${r.shards}.`, "ok"); } else toast(r && r.why === "rank" ? "Your dome wasn't in last week's top three." : "Nothing to claim this week.", "warn"); }).catch(() => {}); };
  /* feeding counts as care and lifts the mood; Bloom Sunday on breeding */
  const f0 = ACT.xsFeed; if (f0) ACT.xsFeed = d => { const X = xsOf(), c = X.hab.find(x => x.id === d.id), g0 = c ? c.g || 0 : 0; f0(d); if (c && (c.g || 0) !== g0 && !G.xsVisit) { xs90MoodAdd(c.id, 2); const C = xs90Care(); C.fed++; dirty(); xs90CareCheck(); } };
  const b0 = ACT.xsBreed; if (b0) ACT.xsBreed = d => { const X = xsOf(), n0 = X.eggs.length; b0(d); if (X.eggs.length > n0 && new Date().getUTCDay() === 0 && Math.random() < .1) { X.eggs[X.eggs.length - 1].pr = 1; dirty(); toast("🌸 Bloom Sunday: a prismatic egg!", "ok"); } };
  const st = document.createElement("style"); st.textContent = `
.xs90care{display:flex;gap:10px;margin:6px 0 10px}.xs90care>div{flex:1;min-width:0;padding:10px 12px;border-radius:12px;background:rgba(80,255,170,.06);border:1px solid rgba(80,255,170,.25)}.xs90care b{display:block;color:#9fffc8}.xs90care small{color:#b8c8c0;font-size:.74rem}
.xs90feat{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;background:rgba(255,210,120,.06);border:1px solid rgba(255,210,120,.3);margin-bottom:10px}.xs90feat img{width:46px;height:46px;object-fit:contain}.xs90feat b{display:block;color:#ffd88a}.xs90feat small{color:#c8bfae;font-size:.74rem}
.xs90moods{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.xs90moods span{display:flex;flex-direction:column;align-items:center;width:58px}.xs90moods img{width:40px;height:40px;object-fit:contain}.xs90moods i{font-style:normal;font-size:.6rem;color:#ff8ab0;letter-spacing:-1px}
#xs3 .xs3cam{right:58px}
#xs90ph{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.82);display:grid;place-items:center;padding:16px}#xs90ph .xs90c{max-width:min(560px,94vw);background:#0b1218;border:1px solid rgba(160,255,220,.3);border-radius:16px;overflow:hidden}
#xs90ph img{display:block;width:100%;height:auto}#xs90ph .xs90cap{padding:10px 14px}#xs90ph .xs90cap b{display:block;color:#bfffe6;font-family:Georgia,serif}#xs90ph .xs90cap small{color:#8aa}#xs90ph .xs90b{display:flex;gap:8px;padding:0 14px 14px}`; document.head.appendChild(st); }, 0);
"""
rep("function xs3Close() {", JS + "\nfunction xs3Close() {")
open(p, "w", encoding="utf-8").write(s); print("ok v1090")
