/* ---------- v882 THE GREAT STARS (owner: "i feel like we should somehow build different stars across the map ... like wonders that
   alliances can hold, maybe they can be guarded by a fleet", then "12 stars and build them in 3d", "the stars should be brilliant with
   glows and elemental effects solar flares, ejections, gravity pulling its matter back in curves and loops ... star cards to the
   archives ... visible in cinematic mode").
   Twelve named stars, two in every layer, each a landmark you can see from across the galaxy and each built in code: its own surface,
   coronas, light spikes, prominence loops with matter running along them and falling back, flares, and coronal mass ejections whose
   slower matter is pulled back down. Each is guarded by a fleet from the galaxy's past (the Hive, the Collective, the Mimics, the
   Carcinid, the Continuum, the Architects' sentinels ...). Beat the guardian and the star belongs to your alliance: your surviving
   ships stay as its garrison, members can station more by flying there, and every member gets the star's bonus (+2 to 5%). Other
   alliances can take it from you: they fight the garrison plus the star's bastion (a third of its old guardians, bound to whoever
   holds the light). A captured star settles for 2 hours before it can be attacked again. Every star has a solar storm on its own
   clock (40 minutes in every 9 hours): the holder's bonus doubles, and every ship fighting there loses a quarter of its shields.
   Holders' members harvest starlight once a day per star. Every star has an Archive card; the server remembers who lit it first.
   Switched off for players until version.json has "f": {"gs": 1}; the owner previews it from the Battle Lab. All lore and Advisor
   lines are drafts awaiting the owner's approval. */
const GS_Y = 5, GS_TRUCE = 2 * 3600e3, GS_BAST = .35, GS_REGEN = 12 * 3600e3, GS_STORM_P = 9 * 3600e3, GS_STORM_L = 40 * 60e3;
const GS_LVL = [8, 14, 20, 26, 32, 38];
/* k, name, look, layer, orbit, angle, radius, colours [deep, bright, hot], guardian name, guardian (base counts), bonus, description */
const GS_DEF = [
  { n: "Aurelis", t: "giant", lay: 1, r: 392, a: .35, R: 4.6, c: ["#b8560e", "#ffc24a", "#fff6d8"], gn: "The Hive Ascendant", gf: { drone: 400, spitter: 220, brute: 90, lord: 24, leviathan: 2 }, b: { prod: 3 },
    d: "A golden giant on the Rim, the first great light most commanders ever see. The Hive has nested in its warmth since before the Concord." },
  { n: "Ember of Kesh", t: "red", lay: 1, r: 398, a: 3.62, R: 7, c: ["#4a0804", "#e2401c", "#ffb070"], gn: "The Moth Choir", gf: { smoth: 8 }, b: { gath: 5 },
    d: "A swollen red giant near the end of its life, mottled with spots the size of worlds. Solar Moths circle it endlessly, drunk on its light." },
  { n: "The Twins of Oru", t: "binary", lay: 2, r: 312, a: 1.92, R: 2.6, c: ["#1a3fa0", "#7fb6ff", "#f0f8ff"], c2: ["#8a2a08", "#ff9a40", "#fff0d0"], gn: "The Mimic Brood", gf: { mstalk: 8, mhunt: 4, mguard: 4 }, b: { cargo: 5 },
    d: "A blue star and an orange one locked in a dance, a river of fire pouring from one to the other. A Mimic brood nests where the stream crosses." },
  { n: "Caldera", t: "pulsar", lay: 2, r: 318, a: 5.08, R: 1.5, c: ["#1a4cff", "#9fd8ff", "#ffffff"], gn: "The Collective Lighthouse", gf: { cdrone: 70, sphere: 8 }, b: { spd: 4 },
    d: "The collapsed heart of a star, spinning thirty times a second. Its beams sweep the Far Reach like a lighthouse. The Collective uses it as a beacon." },
  { n: "Thessaly's Veil", t: "nebula", lay: 3, r: 238, a: .96, R: 3.5, c: ["#7a1a6a", "#ff7ad0", "#fff0fa"], gn: "The Reef Shrine", gf: { cscut: 10, cwar: 5, cguard: 5, clanc: 2 }, b: { rsch: 4 },
    d: "A young star still wrapped in the cloud it was born from, pink and teal. The Carcinid built a shrine in the cloud and still guard it." },
  { n: "Halcyon", t: "ringed", lay: 3, r: 236, a: 4.2, R: 3.8, c: ["#a0601a", "#ffd890", "#ffffff"], gn: "The Stone Wardens", gf: { ctort: 3, reat: 5 }, b: { bld: 4 },
    d: "A calm white-gold star circled by broad rings of dust and ice. Crystal Tortoises graze the rings; the Rock Eaters follow them." },
  { n: "The Pale Warden", t: "dwarf", lay: 4, r: 170, a: 2.6, R: 1.9, c: ["#5a7aff", "#d8e6ff", "#ffffff"], gn: "The Architects' Sentinels", gf: { sent: 3, domSent: 5 }, b: { shd: 3 },
    d: "A white dwarf no bigger than a world, caged in turning golden rings. The Architects built the cage, and their sentinels never left." },
  { n: "Nadir's Eye", t: "magnetar", lay: 4, r: 166, a: 5.74, R: 1.7, c: ["#3a10a0", "#b48aff", "#ffffff"], gn: "The Gravity Weavers", gf: { gspider: 4, cram: 3 }, b: { atk: 3 },
    d: "A magnetar: its field is so strong it bends light into loops you can see. Gravity Spiders spin their webs along the field lines." },
  { n: "The Shroud", t: "dying", lay: 5, r: 110, a: 1.46, R: 2.2, c: ["#0c6a7a", "#7ff0ff", "#ffffff"], gn: "The Ghost Pod", gf: { gwhale: 4, cserp: 3 }, b: { hul: 3 },
    d: "A dying star throwing off its outer layers in glowing shells, one after another. Ghost Whales sing in the shells. Nobody knows why." },
  { n: "The Loom", t: "loom", lay: 5, r: 106, a: 4.7, R: 3.6, c: ["#b04a10", "#ffb050", "#fff4dc"], gn: "The Continuum Foundry", gf: { cnint: 10, cnexe: 5, cnasm: 3, cndre: 1 }, b: { prod: 4 },
    d: "A star half wrapped in an Architect megastructure that was never finished. The Continuum found it and is trying to finish it for themselves." },
  { n: "Ouroboros", t: "ouro", lay: 6, r: 48, a: 2.2, R: 3.4, c: ["#a02a10", "#ff8050", "#fff0e0"], gn: "The Leviathan's Brood", gf: { slevi: 3, vmanta: 4 }, b: { boss: 5 },
    d: "A star being eaten alive by an unseen companion: its fire spirals off into a burning disc around nothing. The Leviathan's brood feed at the edge." },
  { n: "The Crown of Ash", t: "crown", lay: 6, r: 52, a: 5.2, R: 8, c: ["#3a0a7a", "#c890ff", "#fff8ff"], gn: "The Last Dominion", gf: { domStrider: 4, domCol: 1 }, b: { atk: 2, shd: 2, hul: 2 },
    d: "The largest star in the galaxy, a violet hypergiant crowned in flame, burning so fast it will not last. The Architects' last army still stands before it." }];
/* each guardian is calibrated to 5x (the Rim) to 9x (the Core) the strongest beast of its layer: one commander can't take a star alone */
const GS_KC = [.68, 2.7, 2.4, 9, 1.55, 1.03, 1.56, 2.6, 4.4, 5.3, 6.9, 5.2];
GS_DEF.forEach((D, i) => { D.i = i; D.lvl = GS_LVL[D.lay - 1]; D.k = GS_KC[i]; });
const GS_BN = { prod: ["Production", "of every resource", "+"], gath: ["Gathering", "speed at resource fields", "+"], cargo: ["Cargo", "space on every ship", "+"], spd: ["Fleet speed", "on every flight", "+"], rsch: ["Research", "time", "−"], bld: ["Building", "time", "−"],
  shd: ["Shields", "in every battle", "+"], atk: ["Weapons", "in every battle", "+"], hul: ["Hulls", "in every battle", "+"], boss: ["Damage", "to monsters and bosses", "+"] };
const GS_BT = { prod: "production", gath: "gathering speed", cargo: "cargo space", spd: "fleet speed", rsch: "research time", bld: "building time", shd: "shields", atk: "weapons", hul: "hulls", boss: "damage to monsters and bosses" };
const gsBonusTxt = (b, k2) => Object.entries(b).map(([k, v]) => `${GS_BN[k][2]}${v * (k2 || 1)}% ${GS_BT[k]}`).join(", ");
const GSO = GS_DEF.map((D, i) => ({ id: "gs_" + i, gsi: i, kind: "gstar", name: D.n, r: D.r * SC / 2.5, a0: D.a, lvl: D.lvl,
  mv: (T, o) => { o = o || {}; const rr = D.r * SC / 2.5; o.x = Math.cos(D.a) * rr; o.y = GS_Y; o.z = Math.sin(D.a) * rr; return o; } }));
const GS_BY = {}; GSO.forEach(o => GS_BY[o.id] = o);
const gsById = id => typeof id === "string" && GS_BY[id] || null;
/* switched on by the server (f.gs), or the owner's preview on this device */
const gsPrevOn = () => !!(S && S.gsPrev && ownerFree());
const gsOn = () => gsPrevOn() || !!(G.flags && G.flags.gs);
const gsS = () => { S.gs = S.gs || {}; const M = S.gs; M.seen = M.seen || {}; M.said = M.said || {}; M.got = M.got || {}; M.ret = M.ret || {}; return M; };
/* the solar storms: 40 minutes in every 9 hours, each star on its own clock */
const gsStormOff = i => (hash("gs" + i) % 1000) / 1000 * GS_STORM_P;
const gsStorm = (i, T) => { const ph = (T + gsStormOff(i)) % GS_STORM_P; return ph < GS_STORM_L ? GS_STORM_L - ph : 0; };
const gsStormNext = (i, T) => GS_STORM_P - (T + gsStormOff(i)) % GS_STORM_P;
/* the Choir's harvest (phase III) can put a star out; until then they all burn */
const gsDark = (i, T) => false;
/* alliance colours: twelve hues, picked by the alliance's id */
const GS_PAL = ["#55d6e8", "#ff5a6a", "#7be37b", "#ffb040", "#b48aff", "#ff7ad0", "#4f8bff", "#e8e06a", "#40e0b0", "#ff8a40", "#c0c8ff", "#e85aff"];
const gsCol = aid => aid ? GS_PAL[hash(String(aid)) % GS_PAL.length] : null;
/* the shared record: event/gs {s: {i: {al, tag, an, since, truce, gar: {uid: ships}, gk: {g, t}, first: {tag, an, at}, hist: [{tag, at}], ret: {uid: {n, at}}}}} */
const gsDoc = () => "event/gs" + (gsPrevOn() ? "_prev" : "");
function gsRaw() { return G.mode === "online" ? (G.gsDoc || {})[gsDoc()] || null : ((S && S.ldb) || {})[gsDoc()] || null; }
function gsNorm(src) { const o = src && typeof src === "object" ? src : {}; o.s = o.s || {}; return o; }
let GSC = {};
function gsSt(T) { const src = gsRaw(), d = gsDoc(); if (GSC.src === src && GSC.d === d && Math.abs(T - GSC.t) < 1500) return GSC.st; GSC = { src, d, t: T, st: gsNorm(src ? jcopy(src) : null) }; return GSC.st; }
const gsOf = (st, i) => { const s = st.s[i] || (st.s[i] = {}); s.gar = s.gar || {}; s.hist = s.hist || []; s.ret = s.ret || {}; return s; };
async function gsWrite(fn) { const T = now(); try { const ref = adb().doc(gsDoc()); for (let i = 0; i < 6; i++) { const r = ref.acquire ? await ref.acquire({ holder: G.me, ttlMs: 10000 }) : { acquired: 1 }; if (r.acquired) break; await sleep(900); }
    const snap = await casGet(ref), cur = gsNorm(snap.exists ? snap.data() : null); const out = fn(cur, T); if (await casSet(ref, snap, cur)) { gsCache(cur); return out; } } catch (e) {} return null; }
function gsCache(cur) { if (G.mode === "online") { G.gsDoc = G.gsDoc || {}; G.gsDoc[gsDoc()] = cur; } GSC = {}; GSB = {}; dirty(); try { renderSheet(); } catch (e) {} }
/* the guardian: worn down by every failed attack, it recovers over 12 hours */
const gsGk = (s, T) => { const g = s.gk; return g ? Math.min(1, g.g + Math.max(0, T - g.t) / GS_REGEN) : 1; };
function gsForce(i, k) { const D = GS_DEF[i], o = {}; for (const u in D.gf) o[u] = Math.max(1, Math.round(D.gf[u] * D.k * k)); return o; }
function gsDefStacks(s, i, T) { const D = GS_DEF[i]; if (!s.al) return stacksOf(gsForce(i, gsGk(s, T)), { mon: D.lvl }, "monster");
  let st = stacksOf(gsForce(i, GS_BAST), { mon: D.lvl }, "monster"); for (const u in s.gar) st = st.concat(stacksOf(s.gar[u], techOf(u), u)); return st; }
/* the bonus: every star your alliance holds and that still burns (doubled in a storm), added to the flagship's bonus totals */
let GSB = {};
function gsB(k) { if (!S || !S.ally || !gsOn()) return 0; const T = now(); if (!GSB.v || T - GSB.t > 2000 || GSB.a !== S.ally) { const st = gsSt(T), v = {}; for (let i = 0; i < 12; i++) { const s = st.s[i]; if (!s || s.al !== S.ally || gsDark(i, T)) continue; const m = gsStorm(i, T) ? 2 : 1; for (const b in GS_DEF[i].b) v[b] = (v[b] || 0) + GS_DEF[i].b[b] * m; } GSB = { v, t: T, a: S.ally }; } return GSB.v[k] || 0; }
const gsHeld = (aid, T) => { const st = gsSt(T || now()); return GS_DEF.filter((D, i) => st.s[i] && st.s[i].al === aid && aid).map(D => D.i); };
/* the Advisor (drafts) */
const GS_SAY = { first: "Commander, the great stars. Twelve of them, and the Architects built their wall around every one. Whoever holds one, holds a piece of the galaxy's light.",
  claim: "The star is ours, Commander. Feel that? Everything we do runs a little warmer now.", lost: "We've lost a Great Star, Commander. Someone else is warming their hands at it.",
  storm: "Solar storm on one of the great stars. Its holder's light just doubled, and every shield near it is burning thin. If we want it, now's the time.",
  s: ["Aurelis. Most commanders see it on their first night. I did.", "The Ember of Kesh. It's dying, slowly. The moths don't seem to mind.", "The Twins of Oru. One's been feeding on the other for a million years. Neither has let go.",
    "Caldera. Thirty turns a second, Commander. It's the most reliable clock in the galaxy.", "Thessaly's Veil. A star still being born. I'd like to see it when it's finished.", "Halcyon. The calmest light out here. The rings hum if you listen.",
    "The Pale Warden. Someone caged that star on purpose, Commander. I'd like to know what it did.", "Nadir's Eye. Don't fly through the loops. The field would pull the iron out of our hulls.", "The Shroud. Every few thousand years it sheds another layer. We're watching it die in slow motion.",
    "The Loom. The Architects stopped building halfway. The Continuum would very much like to finish the job.", "Ouroboros. Something we can't see is eating it. Whatever it is, it's patient.", "The Crown of Ash. The biggest star there is, Commander, and it's burning itself out. Everything that bright does."] };
function gsSay(k, i) { try { const M = gsS(), id = k + (i != null ? i : ""); if (M.said[id]) return; M.said[id] = 1; dirty(); const L = i != null ? GS_SAY.s[i] : GS_SAY[k]; setTimeout(() => { try { sbSay(L); } catch (e) {} }, 500); } catch (e) {} }
/* ---------- the fight at a star (online: one shared record, locked, compare-and-set) ---------- */
async function gsResolve(f) {
  G.resolving.add(f.id); const i = f.gs, D = GS_DEF[i], O = GSO[i], T0 = now();
  const home = msg => { if (msg) note(msg, "warn"); f.phase = "back"; f.back = Math.max(T0, f.arrive) + (f.tt || 60000); if (!Object.values(f.n || {}).some(v => v > 0)) S.fleets = S.fleets.filter(x => x !== f); };
  try {
    if (!D) return home(); if (!gsOn()) return home(`${D.n} can't be claimed yet. Fleet returning, nothing lost.`);
    const A0 = myAlly(); if (!S.ally || !A0) return home(`Only an alliance can hold a Great Star. Join one first. Fleet returning, nothing lost.`);
    const at = f.arrive, ref = adb().doc(gsDoc());
    for (let k = 0; k < 8; k++) { const r = ref.acquire ? await ref.acquire({ holder: G.me, ttlMs: 15000 }) : { acquired: 1 }; if (r.acquired) break; await sleep(1500); }
    const snap = await casGet(ref), cur = gsNorm(snap.exists ? snap.data() : null), s = gsOf(cur, i);
    if (s.al === S.ally) { const g = Object.assign({}, s.gar[G.me] || {}); for (const k in f.n) if (f.n[k] > 0) g[k] = (g[k] || 0) + f.n[k]; s.gar[G.me] = g; if (!(await casSet(ref, snap, cur))) throw CAS_RETRY; f.casN = 0; gsCache(cur);
      S.fleets = S.fleets.filter(x => x !== f); note(`Ships stationed at ${D.n} for [${A0.tag}]. They defend it until you recall them.`, "win"); return; }
    if (s.al && at < (s.truce || 0)) return home(`${D.n} is still settling under [${s.tag}]: it can be attacked in ${ftime(s.truce - at)}. Fleet returning, nothing lost.`);
    const storm = gsStorm(i, at) > 0, mine0 = Object.assign({}, f.n), g0 = s.al ? GS_BAST : gsGk(s, at), A = stacksOf(f.n, techOf(null), G.me), Dk = gsDefStacks(s, i, at);
    if (storm) for (const x of A.concat(Dk)) x.sh *= .75;
    const res = simulate(A, Dk), win = res.winner === "a";
    const rep = mkRep({ at, kind: "attack", title: `Great Star · ${D.n}`, aUids: [G.me], aName: S.homeName + " Fleet", dName: s.al ? `${D.n} · [${s.tag}]` : D.gn, lvl: D.lvl, ptype: "gas", fortL: 0, alien: !s.al,
      start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) });
    const was = s.al ? { tag: s.tag, al: s.al } : null;
    if (win) {
      if (s.al) { for (const u in res.dByOwn || {}) { if (u === "monster") continue; const n = cleanShips(res.dByOwn[u]); if (Object.keys(n).length) s.ret[u] = { n, at }; } }
      s.al = S.ally; s.tag = A0.tag; s.an = A0.name; s.since = at; s.truce = at + GS_TRUCE; s.gar = { [G.me]: cleanShips(res.aLeft) }; s.gk = { g: 1, t: at };
      if (!s.first) s.first = { tag: A0.tag, an: A0.name, at }; s.hist.unshift({ tag: A0.tag, at }); s.hist = s.hist.slice(0, 6);
    } else if (s.al) { const g = {}; for (const u in res.dByOwn || {}) { if (u === "monster") continue; const n = cleanShips(res.dByOwn[u]); if (Object.keys(n).length) g[u] = n; } s.gar = g; }
    else { let v0 = 0, v1 = 0; for (const k in res.start.d) { const val = (AL[k] || {}).val || 1; v0 += (res.start.d[k] || 0) * val; v1 += ((res.dLeft || {})[k] || 0) * val; } s.gk = { g: Math.max(.08, g0 * (v0 ? v1 / v0 : 1)), t: at }; }
    if (!(await casSet(ref, snap, cur))) throw CAS_RETRY; f.casN = 0; gsCache(cur);
    if (storm) rep.gsStorm = 1; repairDocks(rep, lossesOf(mine0, win ? {} : cleanShips(res.aLeft)));
    if (win) { S.fleets = S.fleets.filter(x => x !== f); S.wins++; const M = gsS(); M.caps = (M.caps || 0) + 1; M.cap = M.cap || {}; M.cap[i] = at; dirty();
      note(`${D.n} is ours! [${A0.tag}] holds the star: every member gets ${gsBonusTxt(D.b)}. Our ${fmt(Object.values(s.gar[G.me]).reduce((a, b) => a + b, 0))} surviving ships stay as its garrison.${was ? ` [${was.tag}]'s survivors are flying home.` : ""}`, "win");
      gsSay("claim"); try { archUnlock("x_gs" + i, 2); archUnlock("x_gstars", 2); } catch (e) {} try { logReward(`Great Star claimed · ${D.n}`, null, { kind: "battle" }); } catch (e) {} }
    else { f.n = cleanShips(res.aLeft); note(s.al ? `[${s.tag}]'s garrison at ${D.n} held.${storm ? " The storm burned everyone's shields." : ""}` : `${D.gn} drove us back from ${D.n}. The guardians are worn down to ${Math.round(gsGk(s, at) * 100)}% and recover over 12 hours.`, "loss"); home(); }
    addReport(rep); try { mapClash(O, rep); } catch (e) {} try { archUnlock("x_gs" + i, 1); } catch (e) {}
  } catch (e) { if (e === CAS_RETRY && await casAgain(f, gsResolve)) return; home("Lost contact with the star. Fleet returning."); }
  finally { G.resolving.delete(f.id); dirty(); progress(); softRender(); }
}
/* ships coming home from a star: recalled, or the survivors of a garrison that lost it */
function gsBack(i, n, T) { const h = homePlanet(); n = cleanShips(n); if (!Object.keys(n).length) return; if (!h) { for (const k in n) S.ships[k] = (S.ships[k] || 0) + n[k]; dirty(); return; }
  const tt = Math.max(60000, travelMs(GSO[i], h, n)), hp = pos(h, T); S.fleets.push({ id: "f" + (S.seq++), pid: GSO[i].id, mission: "attack", n, out: T - 1, arrive: T, tt, back: T + tt, loot: null, phase: "back", ox: hp.x, oy: hp.y, from: null, spd: 100, fuel: 0 }); dirty(); return tt; }
let GS_RT = 0;
function gsRetCheck() { if (!S || !G.ready || !gsOn() || GS_RT) return; const T = now(), st = gsSt(T), M = gsS();
  for (let i = 0; i < 12; i++) { const s = st.s[i], r = s && s.ret && s.ret[G.me]; if (!r) continue; const id = i + ":" + r.at; if (!M.ret[id]) { M.ret[id] = 1; const tt = gsBack(i, r.n, T); note(`We lost ${GS_DEF[i].n}. Our garrison's survivors are flying home${tt ? `: ${ftime(tt)}` : ""}.`, "loss"); gsSay("lost"); }
    GS_RT = 1; gsWrite(cur => { const s2 = gsOf(cur, i); if (s2.ret[G.me] && s2.ret[G.me].at === r.at) delete s2.ret[G.me]; }).finally(() => { GS_RT = 0; }); return; } }
setInterval(() => { try { gsRetCheck(); } catch (e) {} }, 15e3);
/* ---------- the stars in 3D ---------- */
const GS_GLSL = `float gh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float gn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gf(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*gn(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}`;
const gsV3 = h => { const c = new TH.Color(h); return new TH.Vector3(c.r, c.g, c.b); };
/* the burning surface: granulation that churns, sunspots, a hot limb */
function gsCoreMat(U, c, o) { o = o || {}; return new TH.ShaderMaterial({ uniforms: { uT: U, uC0: { value: gsV3(c[0]) }, uC1: { value: gsV3(c[1]) }, uC2: { value: gsV3(c[2]) }, uF: { value: o.f || 3.2 }, uSp: { value: o.spot || .5 }, uI: { value: o.i || 1.25 }, uSd: { value: o.sd || 0 } }, toneMapped: false,
  vertexShader: "varying vec3 vP,vN,vV;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",
  fragmentShader: "uniform float uT,uF,uSp,uI,uSd;uniform vec3 uC0,uC1,uC2;varying vec3 vP,vN,vV;" + GS_GLSL + "void main(){vec3 p=normalize(vP)*uF+uSd;float t=uT*.06;float g=gf(p+vec3(t,-t*.7,t*.4));float c=gf(p*3.3-vec3(t*1.6,t,0.));float v=g*.6+c*.4;float sp=smoothstep(.7,.76,gf(p*.6+vec3(17.,3.,t*.15)))*uSp;vec3 col=mix(uC0,uC1,smoothstep(.22,.7,v));col=mix(col,uC2,smoothstep(.6,.88,v));col*=1.-sp*.75;float mu=clamp(dot(normalize(vN),normalize(vV)),0.,1.);col*=.5+.75*pow(mu,.45);col+=uC1*pow(1.-mu,2.5)*1.1;gl_FragColor=vec4(col*uI,1.);}" }); }
/* a prominence: a tube of plasma whose brightness runs along it */
function gsLoopMat(U, col, dir) { return new TH.ShaderMaterial({ uniforms: { uT: U, uC: { value: gsV3(col) }, uA: { value: 1 }, uD: { value: dir || 1 } }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, side: TH.DoubleSide, toneMapped: false,
  vertexShader: "varying vec2 vU;varying vec3 vN,vV;void main(){vU=uv;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",
  fragmentShader: "uniform float uT,uA,uD;uniform vec3 uC;varying vec2 vU;varying vec3 vN,vV;void main(){float s=vU.x;float fl=fract(s*4.-uT*.35*uD);float b=.3+.7*pow(fl,2.5);float e=sin(s*3.14159);float mu=abs(dot(normalize(vN),normalize(vV)));float a=b*pow(e,.6)*(.35+.65*mu)*uA;gl_FragColor=vec4(mix(uC*1.5,vec3(1.,.95,.85),b*.3)*a*1.8,a);}" }); }
/* a soft glowing point cloud, coloured per point */
function gsPtsMat(W, size, map) { return new TH.PointsMaterial({ size, map: map || glowTex("255,255,255", 1), vertexColors: true, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, sizeAttenuation: true, toneMapped: false }); }
/* the eruption: matter thrown off in a cone; the slower part is pulled back down by the star's gravity */
function gsCmeMat(U, col, R) { return new TH.ShaderMaterial({ uniforms: { uAge: { value: 99 }, uR: { value: R }, uG: { value: R * .55 }, uC: { value: gsV3(col) }, uPx: { value: 900 }, uL: { value: 9 } }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false,
  vertexShader: "uniform float uAge,uR,uG,uPx,uL;attribute vec3 aD;attribute vec3 aS;varying float vA,vH;void main(){float t=uAge;float r=uR+aS.x*t-aS.y*.5*uG*t*t;float al=step(uR*.97,r)*step(t,uL);r=max(r,uR);vec3 sd=normalize(cross(aD,vec3(.3,1.,.2)));vec3 p=aD*r+sd*sin(t*1.1+aS.z*6.)*aS.z*t*.25;vec4 mv=modelViewMatrix*vec4(p,1.);vA=al*(1.-smoothstep(uL*.55,uL,t))*smoothstep(0.,.25,t);vH=clamp(1.-t/(uL*.5),0.,1.);gl_PointSize=clamp(uPx*(.4+aS.z*.8)*uR*.09/-mv.z,1.5,46.);gl_Position=projectionMatrix*mv;}",
  fragmentShader: "uniform vec3 uC;varying float vA,vH;void main(){vec2 d=gl_PointCoord-.5;float r=length(d);float f=smoothstep(.5,0.,r);f*=f;gl_FragColor=vec4(mix(uC,vec3(1.,.97,.9),vH*.7)*f*vA*1.4,f*vA);}" }); }
/* light spikes: the glare of something too bright to look at */
let GS_RAYT = null;
function gsRayTex() { if (GS_RAYT) return GS_RAYT; GS_RAYT = texCanvas(256, 256, (x, w, h) => { const c = w / 2; x.translate(c, c); x.globalCompositeOperation = "lighter"; for (let i = 0; i < 6; i++) { x.save(); x.rotate(i / 6 * Math.PI + (i % 2 ? .08 : 0)); const L = i % 2 ? c * .62 : c * .98, g = x.createLinearGradient(-L, 0, L, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.5, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.beginPath(); x.moveTo(-L, 0); x.lineTo(0, -1.3); x.lineTo(L, 0); x.lineTo(0, 1.3); x.closePath(); x.fill(); x.restore(); } }); return GS_RAYT; }
const gsSpr = (W, grp, rgb, col, op, core) => { const s = new TH.Sprite(W.additive(glowTex(rgb, core || .9), col, op)); s.material.toneMapped = false; grp.add(s); return s; };
const gsRgb = h => { const c = new TH.Color(h); return `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`; };
/* one burning body: surface, three coronas, the glare, its prominence loops with matter running along them, and its eruptions */
function gsBody(W, U, R, c, o) { o = o || {}; const g = new TH.Group(), det = new TH.Group(); g.add(det); const lo = MOBILE || WEAK;
  const core = new TH.Mesh(new TH.SphereGeometry(R, lo ? 36 : 56, lo ? 24 : 40), gsCoreMat(U, c, o)); g.add(core);
  const cor = [gsSpr(W, g, gsRgb(c[2]), new TH.Color(c[2]), 1, 1), gsSpr(W, g, gsRgb(c[1]), new TH.Color(c[1]), .8), gsSpr(W, g, gsRgb(c[1]), new TH.Color(c[0]).lerp(new TH.Color(c[1]), .6), .42), gsSpr(W, g, gsRgb(c[1]), new TH.Color(c[1]), .12)];
  const rays = new TH.Sprite(W.additive(gsRayTex(), new TH.Color(c[2]).lerp(new TH.Color(c[1]), .35), .95)); rays.material.toneMapped = false; g.add(rays);
  const B = { g, det, core, cor, rays, R, c, loops: [], flow: null, cme: [], fl: [], s: o.sc || 1 };
  const nL = lo ? Math.ceil((o.loops || 5) / 2) : (o.loops || 5), FP = [], rnd = (k => () => (k = (k * 16807) % 2147483647) / 2147483647)(1 + (o.sd || 1) * 7919);
  for (let j = 0; j < nL; j++) { const ax = new TH.Vector3(rnd() - .5, (rnd() - .5) * 1.4, rnd() - .5).normalize(), tg = new TH.Vector3().crossVectors(ax, new TH.Vector3(rnd(), rnd(), rnd()).normalize()).normalize(), sep = .22 + rnd() * .35, h = R * (.35 + rnd() * .9);
    const a = ax.clone().applyAxisAngle(tg, sep).multiplyScalar(R * .98), b = ax.clone().applyAxisAngle(tg, -sep).multiplyScalar(R * .98), tw = new TH.Vector3().crossVectors(ax, tg).multiplyScalar(h * (rnd() - .5) * .6);
    const pts = []; for (let q = 0; q <= 8; q++) { const u = q / 8, m = a.clone().lerp(b, u), up = Math.sin(u * Math.PI); pts.push(m.normalize().multiplyScalar(R * .98 + h * up * (1 + .25 * Math.sin(u * 6.28))).add(tw.clone().multiplyScalar(up))); }
    const cv = new TH.CatmullRomCurve3(pts), mt = gsLoopMat(U, j % 3 === 2 ? c[2] : c[1], j % 2 ? 1 : -1), tube = new TH.Mesh(new TH.TubeGeometry(cv, 40, R * (.045 + rnd() * .035), 7, false), mt);
    det.add(tube); const smp = cv.getSpacedPoints(48); B.loops.push({ tube, mt, ph: rnd() * 6.28, sp: .00006 + rnd() * .00008, smp }); FP.push(smp); }
  { const N = lo ? 60 : 160, P = new Float32Array(N * 3), C = new Float32Array(N * 3), Q = []; const cc = new TH.Color(c[2]).lerp(new TH.Color(c[1]), .4);
    for (let q = 0; q < N; q++) { Q.push([q % Math.max(1, FP.length), Math.random(), .00012 + Math.random() * .00018, Math.random() < .5 ? 1 : -1]); C[q * 3] = cc.r; C[q * 3 + 1] = cc.g; C[q * 3 + 2] = cc.b; }
    const ge = new TH.BufferGeometry(); ge.setAttribute("position", new TH.BufferAttribute(P, 3)); ge.setAttribute("color", new TH.BufferAttribute(C, 3)); const pt = new TH.Points(ge, gsPtsMat(W, R * .16)); pt.frustumCulled = false; det.add(pt); B.flow = { pt, P, Q, FP }; }
  for (let j = 0; j < (lo ? 1 : 2); j++) { const N = lo ? 140 : 320, D3 = new Float32Array(N * 3), S3 = new Float32Array(N * 3), P = new Float32Array(N * 3);
    for (let q = 0; q < N; q++) { const sp = .5 + Math.random() * .7, v = new TH.Vector3((Math.random() - .5) * sp, 1, (Math.random() - .5) * sp).normalize(); D3.set([v.x, v.y, v.z], q * 3); const fall = Math.random() < .55 ? 1 : 0; S3.set([R * (fall ? .35 + Math.random() * .45 : .7 + Math.random() * 1.4), fall, Math.random()], q * 3); }
    const ge = new TH.BufferGeometry(); ge.setAttribute("position", new TH.BufferAttribute(P, 3)); ge.setAttribute("aD", new TH.BufferAttribute(D3, 3)); ge.setAttribute("aS", new TH.BufferAttribute(S3, 3));
    const mt = gsCmeMat(U, j ? c[2] : c[1], R), pt = new TH.Points(ge, mt); pt.frustumCulled = false; det.add(pt); const fl = gsSpr(W, det, gsRgb(c[2]), new TH.Color(c[2]), 0, 1); B.cme.push({ pt, mt, fl, at: -1e9, nx: performance.now() + 1500 + Math.random() * 9000 + j * 6000 }); }
  return B; }
/* every frame: churn, breathe, run the matter along the loops (it falls faster on the way down), and set off the eruptions */
function gsBodyTick(B, t, dt, near, storm, camQ) { const R = B.R, br = 1 + .06 * Math.sin(t * .0013 + R) + (storm ? .25 : 0);
  B.cor[0].scale.setScalar(R * 4 * br); B.cor[1].scale.setScalar(R * 8 * br); B.cor[2].scale.setScalar(R * 18 * (storm ? 1.35 : 1)); B.cor[2].material.opacity = storm ? .6 : .42; B.cor[3].scale.setScalar(R * 40 * (storm ? 1.3 : 1));
  B.rays.scale.setScalar(R * 16 * (.92 + .08 * Math.sin(t * .0021 + R * 3)) * (storm ? 1.3 : 1)); B.rays.material.rotation = t * .00002 + R; B.core.rotation.y = t * .00003;
  B.det.visible = near; if (!near) return;
  for (const L of B.loops) { const k = .55 + .45 * Math.sin(t * L.sp + L.ph); L.tube.scale.setScalar(.8 + .2 * k); L.mt.uniforms.uA.value = (.45 + .55 * k) * (storm ? 1.4 : 1); }
  { const F = B.flow; if (F.FP.length) for (let q = 0; q < F.Q.length; q++) { const z = F.Q[q], smp = F.FP[z[0]]; const u0 = z[1], h = Math.sin(u0 * Math.PI); z[1] += dt * z[2] * (.35 + 1.5 * (1 - h)) * (storm ? 1.6 : 1); /* slow over the top, fast coming down */
      if (z[1] >= 1) { z[1] = 0; z[0] = (z[0] + 1) % F.FP.length; } const u = z[3] > 0 ? z[1] : 1 - z[1], fi = u * (smp.length - 1), a = Math.floor(fi), b = Math.min(smp.length - 1, a + 1), w = fi - a; F.P[q * 3] = smp[a].x + (smp[b].x - smp[a].x) * w; F.P[q * 3 + 1] = smp[a].y + (smp[b].y - smp[a].y) * w; F.P[q * 3 + 2] = smp[a].z + (smp[b].z - smp[a].z) * w; }
    F.pt.geometry.attributes.position.needsUpdate = true; }
  for (const E of B.cme) { const now_ = performance.now(); if (now_ > E.nx) { E.at = now_; E.nx = now_ + (storm ? 4000 + Math.random() * 6000 : 12000 + Math.random() * 22000); const ax = new TH.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(); E.pt.quaternion.setFromUnitVectors(new TH.Vector3(0, 1, 0), ax); E.fl.position.copy(ax).multiplyScalar(R * 1.02); }
    const age = (now_ - E.at) / 1000; E.mt.uniforms.uAge.value = age; E.mt.uniforms.uPx.value = (G3 && G3.size ? G3.size[1] : 800) * .9; E.pt.visible = age < 10; const fa = age < 1.6 ? Math.sin(Math.min(1, age / 1.6) * Math.PI) : 0; E.fl.material.opacity = fa * .95; E.fl.scale.setScalar(R * (1.5 + 3 * fa)); } }
/* the twelve, each with what makes it itself */
function buildGStar(W, i) { const D = GS_DEF[i], U = { value: 0 }, R = D.R, grp = new TH.Group(), X = { grp, U, bodies: [], spin: [], tick: null, D }, lo = MOBILE || WEAK;
  const body = (r, c, o) => { const B = gsBody(W, U, r, c, Object.assign({ sd: i * 3 + X.bodies.length }, o || {})); grp.add(B.g); X.bodies.push(B); return B; };
  const pts = (N, fn, size, map) => { const P = new Float32Array(N * 3), C = new Float32Array(N * 3), cl = new TH.Color(); for (let q = 0; q < N; q++) { const r = fn(q, cl); P.set(r, q * 3); C.set([cl.r, cl.g, cl.b], q * 3); } const ge = new TH.BufferGeometry(); ge.setAttribute("position", new TH.BufferAttribute(P, 3)); ge.setAttribute("color", new TH.BufferAttribute(C, 3)); const p = new TH.Points(ge, gsPtsMat(W, size, map)); p.frustumCulled = false; return p; };
  const gold = new TH.MeshStandardMaterial({ color: 0xd9b56c, metalness: .9, roughness: .3, emissive: 0x6a4a10, emissiveIntensity: .6 });
  const addRing = (r0, r1, col, op, tilt) => { const tx = texCanvas(256, 4, (x, w) => { for (let q = 0; q < w; q++) { const v = .35 + .65 * Math.abs(Math.sin(q * .21) * Math.sin(q * .047 + 1)) * (q % 37 < 3 ? .2 : 1); x.fillStyle = `rgba(255,255,255,${v * Math.sin(q / w * Math.PI)})`; x.fillRect(q, 0, 1, 4); } });
    const ge = new TH.RingGeometry(r0, r1, 128, 1), P = ge.attributes.position, UV = ge.attributes.uv; for (let q = 0; q < P.count; q++) { const d = Math.hypot(P.getX(q), P.getY(q)); UV.setXY(q, (d - r0) / (r1 - r0), .5); }
    const m = new TH.Mesh(ge, new TH.MeshBasicMaterial({ map: tx, color: col, transparent: true, opacity: op, side: TH.DoubleSide, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false })); m.rotation.x = -Math.PI / 2 + (tilt || 0); grp.add(m); return m; };
  if (D.t === "giant") { body(R, D.c, { loops: 8, f: 3.4 }); }
  else if (D.t === "red") { body(R, D.c, { loops: 6, f: 2.2, spot: 1, i: 1.1 }); const em = pts(lo ? 120 : 300, (q, cl) => { cl.set(q % 3 ? "#ff6a2a" : "#ffb060"); const a = Math.random() * TAU, e = Math.random() * 2 - 1, r = R * (1.3 + Math.random() * 2.4); return [Math.cos(a) * r * Math.sqrt(1 - e * e), e * r, Math.sin(a) * r * Math.sqrt(1 - e * e)]; }, R * .12); grp.add(em); X.spin.push([em, .00002]); }
  else if (D.t === "binary") { const A = body(R, D.c, { loops: 4 }), B = body(R * .8, D.c2, { loops: 3 }); A.R2 = 1; const st = pts(lo ? 120 : 280, (q, cl) => { cl.set(q % 2 ? D.c2[1] : D.c2[2]); return [0, 0, 0]; }, R * .22); grp.add(st); const sQ = []; for (let q = 0; q < st.geometry.attributes.position.count; q++) sQ.push(Math.random());
    X.tick = (t, dt) => { const a = t * .00008, d = R * 5.2; A.g.position.set(Math.cos(a) * d * .44, 0, Math.sin(a) * d * .44); B.g.position.set(-Math.cos(a) * d * .56, 0, -Math.sin(a) * d * .56); const P = st.geometry.attributes.position;
      for (let q = 0; q < sQ.length; q++) { sQ[q] = (sQ[q] + dt * .00009) % 1; const u = sQ[q], s0 = B.g.position, s1 = A.g.position, sw = Math.sin(u * Math.PI) * R * 1.4, nx = -(s1.z - s0.z), nz = s1.x - s0.x, nl = Math.hypot(nx, nz) || 1, tw = Math.sin(u * 9 + q) * R * .15;
        P.setXYZ(q, s0.x + (s1.x - s0.x) * u + nx / nl * sw + tw, Math.sin(u * 7 + q * .3) * R * .18, s0.z + (s1.z - s0.z) * u + nz / nl * sw); } P.needsUpdate = true; }; }
  else if (D.t === "pulsar") { body(R, D.c, { loops: 3, f: 5, i: 1.6 }); const pv = new TH.Group(); pv.rotation.z = .42; grp.add(pv); const sp = new TH.Group(); pv.add(sp);
    const bm = new TH.ShaderMaterial({ uniforms: { uC: { value: gsV3(D.c[1]) } }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, side: TH.DoubleSide, toneMapped: false, vertexShader: "varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 uC;varying vec2 vU;void main(){float w=pow(sin(vU.x*6.28318*.5)*1.,1.);float a=pow(1.-vU.y,2.4)*.5*(.35+.65*abs(sin(vU.x*3.14159)));gl_FragColor=vec4(mix(uC,vec3(1.),(1.-vU.y)*.5)*a,a);}" });
    const tl = new TH.Group(); tl.rotation.z = .55; sp.add(tl); for (const s of [1, -1]) { const L = R * 46, c = new TH.Mesh(new TH.CylinderGeometry(R * 2.2, R * .2, L, 24, 1, true), bm); c.position.y = s * (L / 2 + R * .8); if (s < 0) c.rotation.z = Math.PI; tl.add(c); }
    const neb = addRing(R * 6, R * 16, D.c[1], .22, .3); X.tick = t => { sp.rotation.y = t * .004; neb.rotation.z = t * .00003; }; }
  else if (D.t === "nebula") { body(R, D.c, { loops: 5 }); const cl1 = new TH.Color("#ff7ad0"), cl2 = new TH.Color("#40e0d0"), cl3 = new TH.Color("#8a6aff");
    const nb = pts(lo ? 500 : 1400, (q, cl) => { const k = Math.random(); cl.copy(k < .45 ? cl1 : k < .8 ? cl2 : cl3).multiplyScalar(.35 + Math.random() * .4); const a = Math.random() * TAU, rr = R * (3 + Math.pow(Math.random(), .7) * 12), e = (Math.random() - .5) * .9; return [Math.cos(a) * rr, e * rr * .5 + Math.sin(a * 3) * R, Math.sin(a) * rr * .8]; }, R * 1.1); grp.add(nb); X.spin.push([nb, .000012]);
    for (let q = 0; q < 6; q++) { const s = gsSpr(W, grp, q % 2 ? "255,122,208" : "64,224,208", 0xffffff, .16); const a = q / 6 * TAU; s.position.set(Math.cos(a) * R * 7, (q % 3 - 1) * R * 1.5, Math.sin(a) * R * 6); s.scale.setScalar(R * 14); } }
  else if (D.t === "ringed") { body(R, D.c, { loops: 5 }); const r1 = addRing(R * 2.4, R * 5.2, "#ffe0b0", .55, .35), r2 = addRing(R * 5.6, R * 8.4, "#c0d8ff", .32, .35); X.tick = t => { r1.rotation.z = t * .00004; r2.rotation.z = -t * .000025; };
    const ds = pts(lo ? 200 : 500, (q, cl) => { cl.set("#fff0d0").multiplyScalar(.5); const a = Math.random() * TAU, rr = R * (2.4 + Math.random() * 6); const v = new TH.Vector3(Math.cos(a) * rr, (Math.random() - .5) * R * .15, Math.sin(a) * rr).applyAxisAngle(new TH.Vector3(1, 0, 0), .35); return [v.x, v.y, v.z]; }, R * .1); grp.add(ds); X.spin.push([ds, .00003]); }
  else if (D.t === "dwarf") { body(R, D.c, { loops: 3, f: 4.5, i: 1.35 }); const cage = new TH.Group(); grp.add(cage); const rs = [];
    for (let q = 0; q < 3; q++) { const r = new TH.Mesh(new TH.TorusGeometry(R * (2.6 + q * .7), R * .07, 8, 96), gold); r.rotation.set(q * 1.1, q * .7, 0); cage.add(r); rs.push(r);
      for (let n = 0; n < 4; n++) { const o = new TH.Mesh(new TH.OctahedronGeometry(R * .22, 0), gold); const a = n / 4 * TAU; o.position.set(Math.cos(a) * R * (2.6 + q * .7), 0, Math.sin(a) * R * (2.6 + q * .7)); r.add(o); o.rotation.x = Math.PI / 2; } }
    const lat = new TH.LineSegments(new TH.EdgesGeometry(new TH.IcosahedronGeometry(R * 1.7, 1)), new TH.LineBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: .35, blending: TH.AdditiveBlending, depthWrite: false })); cage.add(lat);
    X.tick = t => { rs.forEach((r, q) => { r.rotation.y = t * (.0002 + q * .00007) * (q % 2 ? -1 : 1); r.rotation.x = q * 1.1 + Math.sin(t * .0001 + q) * .2; }); lat.rotation.y = -t * .00005; }; }
  else if (D.t === "magnetar") { body(R, D.c, { loops: 2, f: 5, i: 1.7 }); const fg = new TH.Group(); fg.rotation.z = .3; grp.add(fg); const ml = [];
    for (let q = 0; q < (lo ? 8 : 14); q++) { const Lf = R * (3 + (q % 5) * 1.6), P = []; for (let s = 0; s <= 64; s++) { const th = .12 + s / 64 * (Math.PI - .24), r = Lf * Math.sin(th) * Math.sin(th); P.push(new TH.Vector3(r * Math.sin(th), r * Math.cos(th), 0)); }
      const mt = gsLoopMat(U, q % 2 ? D.c[1] : "#ff7aff", q % 2 ? 1 : -1); const tb = new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(P), 64, R * .045, 5, false), mt); tb.rotation.y = q / (lo ? 8 : 14) * TAU; fg.add(tb); ml.push(mt); }
    const jm = new TH.ShaderMaterial({ uniforms: { uC: { value: gsV3("#d8c0ff") }, uT: U }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, side: TH.DoubleSide, toneMapped: false, vertexShader: "varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 uC;uniform float uT;varying vec2 vU;void main(){float a=pow(1.-vU.y,1.6)*(.55+.45*sin(vU.y*30.-uT*4.));gl_FragColor=vec4(uC*a,a*.8);}" });
    for (const s of [1, -1]) { const c = new TH.Mesh(new TH.CylinderGeometry(R * 1.2, R * .15, R * 18, 16, 1, true), jm); c.position.y = s * R * 9.5; if (s < 0) c.rotation.z = Math.PI; fg.add(c); } X.tick = t => { fg.rotation.y = t * .0004; }; }
  else if (D.t === "dying") { body(R, D.c, { loops: 3, f: 4, i: 1.7 }); const sh = [], sm = c => new TH.ShaderMaterial({ uniforms: { uC: { value: gsV3(c) }, uA: { value: 1 } }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, side: TH.DoubleSide, toneMapped: false,
      vertexShader: "varying vec3 vN,vV,vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}", fragmentShader: "uniform vec3 uC;uniform float uA;varying vec3 vN,vV,vP;" + GS_GLSL + "void main(){float mu=abs(dot(normalize(vN),normalize(vV)));float rim=pow(1.-mu,2.2);float n=gf(normalize(vP)*3.);float a=(rim*.9+.08)*(.5+n)*uA;gl_FragColor=vec4(uC*a,a);}" });
    for (let q = 0; q < 3; q++) { const m = new TH.Mesh(new TH.SphereGeometry(1, 40, 28), sm(q === 1 ? "#ff5a4a" : "#40e0f0")); m.scale.set(1, .8, 1); grp.add(m); sh.push(m); }
    X.tick = t => sh.forEach((m, q) => { const u = ((t * .00002) + q / 3) % 1, r = R * (2 + u * 12); m.scale.set(r, r * .82, r); m.material.uniforms.uA.value = Math.sin(u * Math.PI) * .9; m.rotation.y = q + u; }); }
  else if (D.t === "loom") { body(R, D.c, { loops: 6 }); const fr = new TH.Group(); grp.add(fr); const ico = new TH.IcosahedronGeometry(R * 2.1, 2), E = new TH.EdgesGeometry(ico), P = E.attributes.position, keep = [];
    for (let q = 0; q < P.count; q += 2) { const y0 = P.getY(q), x0 = P.getX(q), ang = Math.atan2(P.getZ(q), x0); if (ang < 1.6 || y0 > R * 1.2) keep.push(P.getX(q), P.getY(q), P.getZ(q), P.getX(q + 1), P.getY(q + 1), P.getZ(q + 1)); }
    const LG = new TH.BufferGeometry(); LG.setAttribute("position", new TH.BufferAttribute(new Float32Array(keep), 3)); fr.add(new TH.LineSegments(LG, new TH.LineBasicMaterial({ color: 0xffd080, transparent: true, opacity: .75, blending: TH.AdditiveBlending, depthWrite: false })));
    const pm = new TH.MeshStandardMaterial({ color: 0x18120c, metalness: .8, roughness: .45, emissive: 0x3a2008, emissiveIntensity: .5, side: TH.DoubleSide }), IP = ico.attributes.position;
    for (let q = 0; q < IP.count; q += 3) { const cx = (IP.getX(q) + IP.getX(q + 1) + IP.getX(q + 2)) / 3, cz = (IP.getZ(q) + IP.getZ(q + 1) + IP.getZ(q + 2)) / 3, cy = (IP.getY(q) + IP.getY(q + 1) + IP.getY(q + 2)) / 3; if (!(Math.atan2(cz, cx) < .9 && cy < R * .9) || (q / 3) % 3 === 0) continue;
      const tg = new TH.BufferGeometry(); tg.setAttribute("position", new TH.BufferAttribute(new Float32Array([IP.getX(q), IP.getY(q), IP.getZ(q), IP.getX(q + 1), IP.getY(q + 1), IP.getZ(q + 1), IP.getX(q + 2), IP.getY(q + 2), IP.getZ(q + 2)]), 3)); tg.computeVertexNormals(); fr.add(new TH.Mesh(tg, pm)); }
    const sp = pts(lo ? 24 : 60, (q, cl) => { cl.set("#ffe8b0"); return [0, 0, 0]; }, R * .18); fr.add(sp); const sQ = [...Array(sp.geometry.attributes.position.count)].map(() => [Math.random() * TAU, Math.random() * 2 - 1, Math.random()]);
    X.tick = t => { fr.rotation.y = t * .00003; const Pp = sp.geometry.attributes.position; sQ.forEach((z, q) => { const a = 1.6 + Math.sin(t * .0003 * (1 + z[2]) + q) * .12, e = z[1], r = R * 2.15; Pp.setXYZ(q, Math.cos(a) * r * Math.sqrt(1 - e * e), e * r, Math.sin(a) * r * Math.sqrt(1 - e * e)); }); Pp.needsUpdate = true; }; }
  else if (D.t === "ouro") { const A = body(R, D.c, { loops: 4 }); const bh = new TH.Group(); grp.add(bh); bh.position.set(R * 5.5, 0, 0);
    bh.add(new TH.Mesh(new TH.SphereGeometry(R * .55, 32, 20), new TH.MeshBasicMaterial({ color: 0x000000 })));
    const dm = new TH.ShaderMaterial({ uniforms: { uT: U }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, side: TH.DoubleSide, toneMapped: false, vertexShader: "varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform float uT;varying vec2 vP;" + GS_GLSL + "void main(){float r=length(vP);float a=atan(vP.y,vP.x);float rr=r/" + (R * 2.6).toFixed(3) + ";float sw=gf(vec3(cos(a-uT*.6/(rr+.2))*3.,sin(a-uT*.6/(rr+.2))*3.,rr*6.));float b=smoothstep(.2,.3,rr)*(1.-smoothstep(.75,1.,rr))*(.4+sw);vec3 c=mix(vec3(1.,.35,.1),vec3(1.,.95,.8),pow(1.-rr,2.));gl_FragColor=vec4(c*b*1.5,b);}" });
    const dk = new TH.Mesh(new TH.CircleGeometry(R * 2.6, 96), dm); dk.rotation.x = -Math.PI / 2 + .35; bh.add(dk); const ho = gsSpr(W, bh, "255,170,90", 0xffb070, .45); ho.scale.setScalar(R * 7);
    const st = pts(lo ? 140 : 360, (q, cl) => { cl.set(q % 3 ? D.c[1] : D.c[2]); return [0, 0, 0]; }, R * .2); grp.add(st); const sQ = [...Array(st.geometry.attributes.position.count)].map(() => Math.random());
    X.tick = (t, dt) => { const P = st.geometry.attributes.position, b = bh.position; sQ.forEach((u0, q) => { const u = sQ[q] = (u0 + dt * .00006 * (1 + u0 * 2.5)) % 1; /* gravity: faster as it falls in */ const ang = Math.PI + u * 5.2 + (q % 5) * .03, rr = R * 4.3 * Math.pow(1 - u, 1.3) + R * .1;
      P.setXYZ(q, b.x + Math.cos(ang) * rr, Math.sin(u * 9 + q) * R * .12 * (1 - u) + (q % 3 - 1) * R * .05 * (1 - u), b.z + Math.sin(ang) * rr * .6); }); P.needsUpdate = true; bh.rotation.y = t * .0001; }; }
  else if (D.t === "crown") { body(R, D.c, { loops: 10, f: 2.6, i: 1.3 }); const cr = new TH.Group(); grp.add(cr); const fm = gsLoopMat(U, "#e0a0ff", 1);
    for (let q = 0; q < (lo ? 10 : 18); q++) { const a = q / (lo ? 10 : 18) * TAU, h = R * (1 + (q % 3) * .4), Pp = []; for (let s = 0; s <= 10; s++) { const u = s / 10; Pp.push(new TH.Vector3(Math.cos(a) * (R * .98 + h * u), R * .4 + Math.sin(u * 3) * R * .1, Math.sin(a) * (R * .98 + h * u))); }
      cr.add(new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(Pp), 12, R * .06 * (1 - (q % 3) * .2), 5, false), fm)); }
    const ou = pts(lo ? 150 : 400, (q, cl) => { cl.set(q % 2 ? "#c890ff" : "#ffe0ff").multiplyScalar(.6); const a = Math.random() * TAU, e = Math.random() * 2 - 1, r = R * (1.4 + Math.random() * 3); return [Math.cos(a) * r * Math.sqrt(1 - e * e), e * r, Math.sin(a) * r * Math.sqrt(1 - e * e)]; }, R * .1); grp.add(ou);
    X.tick = t => { cr.rotation.y = t * .00005; ou.rotation.y = -t * .00002; ou.scale.setScalar(1 + .15 * ((t * .00005) % 1)); }; }
  /* who holds it: a ring on the plane in the holder's colour, and a halo */
  const ringM = new TH.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: .4, side: TH.DoubleSide, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false });
  const hr = new TH.Mesh(new TH.RingGeometry(.96, 1, 160), ringM); hr.rotation.x = -Math.PI / 2; hr.position.y = -GS_Y + .3; grp.add(hr); const hr2 = new TH.Mesh(new TH.RingGeometry(.985, 1, 160), ringM.clone()); hr2.rotation.x = -Math.PI / 2; hr2.position.y = -GS_Y + .3; grp.add(hr2);
  const hh = gsSpr(W, grp, "255,255,255", 0xffffff, 0); X.hold = { hr, hr2, hh, ringM };
  grp.traverse(o => { if (o.material && o.material.transparent) o.renderOrder = 3; }); /* over the fog of war (renderOrder 1): a landmark is seen from anywhere */
  return X; }
function gsFree(W) { const Z = W.gs; if (!Z) return; try { W.scene.remove(Z.grp); Z.grp.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose && !o.isSprite) o.material.dispose(); }); } catch (e) {} W.gs = null; }
function gsTick(W, t, T) { if (!W || !W.scene) return; const on = gsOn() && view === "galaxy" && !G.finSim && !G.sbSim && !G.dvSim; if (!on) { if (W.gs) gsFree(W); return; }
  if (!W.gs) { const Z = W.gs = { grp: new TH.Group(), S: [], t0: t }; W.scene.add(Z.grp); for (let i = 0; i < 12; i++) { try { const X = buildGStar(W, i), q = P3(GSO[i], T, {}); X.grp.position.set(q.x, q.y, q.z); Z.grp.add(X.grp); Z.S.push(X); } catch (e) { mapErr(e); Z.S.push(null); } } }
  const Z = W.gs, dt = Math.min(100, t - (Z.lt || t)), cp = W.camera.position, st = gsSt(T); Z.lt = t;
  for (let i = 0; i < 12; i++) { const X = Z.S[i]; if (!X) continue; const D = GS_DEF[i], s = st.s[i] || {}, storm = gsStorm(i, T) > 0, dk = gsDark(i, T), d = cp.distanceTo(X.grp.position), near = d < D.R * 70 + 120 && !dk;
    X.grp.visible = !dk; if (dk) continue; X.U.value = t * .001; X.grp.scale.setScalar(1); for (const B of X.bodies) gsBodyTick(B, t, dt, near, storm);
    { const far = Math.max(1, d / 420), cl = clamp((d - D.R * 8) / (D.R * 45), .12, 1); for (const B of X.bodies) { B.cor[2].scale.multiplyScalar(far); B.cor[3].scale.multiplyScalar(far); B.rays.scale.multiplyScalar(Math.min(2.4, far)); B.rays.material.opacity = .95 * cl; B.cor[1].material.opacity = .8 * (.45 + .55 * cl); B.cor[2].material.opacity *= (.35 + .65 * cl); B.cor[3].material.opacity = .12 * cl; } } /* seen from across the galaxy, the glare holds its size */
    if (near) { for (const [o, sp] of X.spin) o.rotation.y = t * sp; if (X.tick) X.tick(t, dt); }
    const H = X.hold, hc = s.al ? gsCol(s.al) : null, rr = D.R * (D.t === "pulsar" || D.t === "magnetar" || D.t === "dwarf" ? 9 : D.t === "crown" || D.t === "red" ? 3.2 : 4.6); H.hr.scale.setScalar(rr); H.hr2.scale.setScalar(rr * (1.08 + .04 * Math.sin(t * .0015 + i)));
    H.ringM.color.set(hc || "#e8d49a"); H.hr2.material.color.set(hc || "#e8d49a"); H.ringM.opacity = hc ? .75 : .28; H.hr2.material.opacity = hc ? .35 + .25 * Math.sin(t * .002 + i) : .12;
    H.hh.material.color.set(hc || "#000000"); H.hh.material.opacity = hc ? .32 : 0; H.hh.scale.setScalar(D.R * 10 * Math.max(1, d / 420)); }
  /* a storm starting anywhere: the Advisor tells you once a day */
  try { if (G.ready && !sheet && !battle) for (let i = 0; i < 12; i++) if (gsStorm(i, T) > GS_STORM_L - 60e3) { const M = gsS(), id = "storm" + Math.floor(T / 864e5); if (!M.said[id]) { M.said[id] = 1; dirty(); setTimeout(() => { try { sbSay(GS_SAY.storm); } catch (e) {} }, 1200); } break; } } catch (e) {}
  try { if (G.ready && !sheet && !battle && !gsS().said.first) gsSay("first"); } catch (e) {} }
/* labels and tap targets on the map */
function gsHits(W, proj, cp, k, lbl, hits, T) { if (!W.gs) return; const st = gsSt(T);
  for (let i = 0; i < 12; i++) { const X = W.gs.S[i]; if (!X || !X.grp.visible) continue; const s = proj(X.grp.position); if (!s) continue; const D = GS_DEF[i], ss = st.s[i] || {}, dd = cp.distanceTo(X.grp.position), sr = D.R * 1.6 / dd * k, storm = gsStorm(i, T) > 0, col = ss.al ? gsCol(ss.al) : "#ffe6a8";
    hits.push({ gs: i, x: s[0], y: s[1], sr: Math.max(sr, 14) }); lbl(-sr - 3, `✦ ${D.n}${ss.al ? ` · [${ss.tag}]` : ""}${storm ? " · ☀ STORM" : ""}`, s[0], s[1] + Math.max(sr * 1.3, 10) + 14, col); } }
/* ---------- the pages ---------- */
const gsArtSrc = i => `art/gs/s${i}.webp`;
function gsGarTxt(s) { const L = Object.entries(s.gar || {}).map(([u, n]) => [u, Object.values(n).reduce((a, b) => a + b, 0)]).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]); return L; }
function shGStar() { const i = +sheet.id, D = GS_DEF[i], O = GSO[i]; if (!D) return ""; const T = now(), st = gsSt(T), s = st.s[i] || {}, M = gsS(), storm = gsStorm(i, T), hc = s.al ? gsCol(s.al) : null, mine = s.al && s.al === S.ally, truce = s.al && T < (s.truce || 0);
  if (!M.seen[i]) { M.seen[i] = 1; dirty(); try { archUnlock("x_gs" + i, 1); archUnlock("x_gstars", 1); } catch (e) {} gsSay("s", i); }
  const h = originPlanet(), avail = originAvail(), sel = selected(), sentOut = S.fleets.some(f => f.gs === i && f.phase === "out"), L = LAYERS[D.lay - 1];
  const head = `<div class="gsh" style="--gc:${D.c[1]};--gh:${hc || D.c[1]}"><img src="${gsArtSrc(i)}" alt="" loading="lazy" onerror="this.style.display='none'"><div class="gsht"><div class="chapter">Great Star · Layer ${D.lay} · ${esc(L.name)}</div><h2>✦ ${esc(D.n)}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button>${storm ? `<div class="gsstorm">☀ SOLAR STORM · ${ftime(storm)}</div>` : ""}</div>`;
  const hold = s.al ? `<div class="gshold" style="--hc:${hc}"><i></i><div><small>${mine ? "Held by your alliance" : "Held by"}</small><b>[${esc(s.tag)}] ${esc(s.an || "")}</b><span>since ${new Date(s.since).toLocaleDateString([], { month: "short", day: "numeric" })}${truce ? ` · settling, can't be attacked for ${ftime(s.truce - T)}` : ""}</span></div></div>`
    : `<div class="gshold free"><i></i><div><small>Unclaimed</small><b>Guarded by ${esc(D.gn)}</b><span>${Math.round(gsGk(s, T) * 100)}% strength${gsGk(s, T) < 1 ? " · recovering" : ""}</span></div></div>`;
  const bon = `<div class="gsbon"><div><small>Its light gives the holding alliance</small><b>${gsBonusTxt(D.b)}</b><span>${storm ? `Doubled during this storm: ${gsBonusTxt(D.b, 2)}` : `Doubled in its solar storm · next in ${ftime(gsStormNext(i, T))}`}</span></div></div>`;
  const day = Math.floor(T / 864e5), got = M.got[day + ":" + i], harv = mine ? `<button class="btn pri wide" data-act="gsHarvest" data-i="${i}"${got ? " disabled" : ""}>${got ? "Starlight harvested today" : `☀ Harvest starlight · ◆${2 + D.lay} and resources`}</button>` : "";
  const gL = gsGarTxt(s), myG = (s.gar || {})[G.me], gar = s.al ? `<h2 class="sec">Garrison</h2><p class="note">Ships stationed here defend the star, with its bastion: a third of its old guardians, bound to whoever holds the light.${mine ? " Fly ships here to station them." : ""}</p>${gL.length ? `<div class="gsgar">${gL.slice(0, 8).map(([u, n]) => `<div><span>${esc(u === G.me ? "You" : nameOf(u))}</span><b>${fmt(n)} ships</b></div>`).join("")}</div>` : `<p class="note">No ships stationed. Only the bastion stands guard.</p>`}${myG ? `<button class="btn ghost wide" data-act="gsRecall" data-i="${i}">Recall your ${fmt(Object.values(myG).reduce((a, b) => a + b, 0))} ships</button>` : ""}` : "";
  const scan = `<h2 class="sec">${s.al ? "The bastion" : "The guardians"}</h2>${unitGrid(gsForce(i, s.al ? GS_BAST : gsGk(s, T)))}`;
  let body = "";
  if (!gsOn()) body = `<p class="note">The Great Stars open soon.</p>`;
  else if (!S.ally) body = `<p class="note">Only an alliance can hold a Great Star. Join or found one to claim it.</p>`;
  else if (!canPlay()) body = `<p class="note">${G.mode === "connecting" ? connNote() : "You can only watch this galaxy."}</p>`;
  else if (!Object.keys(avail).length) body = `${originBar()}<p class="note">No ships at ${esc(h ? h.name : S.homeName)}.</p>`;
  else { const key = "gs" + JSON.stringify(sel) + i + S.r.weapons + S.r.shields + S.r.armor + (s.al || "") + JSON.stringify(s.gar || {}) + (storm ? 1 : 0);
    if (!mine && sheet.oddsKey !== key) { sheet.oddsKey = key; const A = stacksOf(sel, techOf(null), G.me), Dk = gsDefStacks(gsOf(jcopy(st), i), i, T); if (storm) for (const x of A.concat(Dk)) x.sh *= .75; sheet.odds = Object.keys(sel).length ? forecast(A, Dk, {}, 10).win : 0; }
    const o = sheet.odds || 0; body = `<h2 class="sec" id="strike">${mine ? "Station ships" : s.al ? `Take it from [${esc(s.tag)}]` : "Claim the star"}</h2>${originBar()}${picker(avail)}${speedBar(O, sel)}${mine ? "" : oddsBlock(o)}
      <button class="btn wide${mine ? "" : " amber"}" data-act="gsGo" data-i="${i}" ${Object.keys(sel).length && !sentOut && !(truce && !mine) ? "" : "disabled"}>${sentOut ? "Fleet already en route" : mine ? "Station these ships" : truce ? "Settling: wait for it" : s.al ? `⚔ Attack [${esc(s.tag)}]` : "⚔ Claim the star"}</button>`; }
  const hist = `<h2 class="sec">Its history</h2><dl class="kv">${s.first ? `<dt>First Light</dt><dd>[${esc(s.first.tag)}] ${esc(s.first.an || "")} · ${new Date(s.first.at).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}</dd>` : `<dt>First Light</dt><dd>Nobody has claimed it yet. The first alliance to do so is remembered here forever.</dd>`}${(s.hist || []).length > 1 ? `<dt>Holders</dt><dd>${s.hist.map(x => `[${esc(x.tag)}]`).join(" ← ")}</dd>` : ""}${h ? `<dt>Flight from ${esc(h.name)}</dt><dd>${ftime(travelMs(h, O, { fighter: 1 }))}</dd>` : ""}<dt>Solar storms</dt><dd>40 minutes every 9 hours: the bonus doubles, every ship here loses a quarter of its shields</dd></dl>`;
  return head + `<p class="note gsd">${D.d}</p>` + hold + bon + harv + `<div class="gsrow"><button class="btn ghost sm" data-act="cineObj" data-id="${O.id}">🎥 Cinematic view</button><button class="btn ghost sm" data-act="gsList">All Great Stars</button><button class="btn ghost sm" data-act="archEntry" data-id="x_gs${i}">Archive card</button></div>` + gar + scan + body + hist; }
function shGStars() { const T = now(), st = gsSt(T), by = {}; for (let i = 0; i < 12; i++) { const s = st.s[i]; if (s && s.al) (by[s.al] = by[s.al] || { tag: s.tag, an: s.an, n: [] }).n.push(i); }
  const rank = Object.entries(by).sort((a, b) => b[1].n.length - a[1].n.length);
  const rows = GS_DEF.map((D, i) => { const s = st.s[i] || {}, storm = gsStorm(i, T), hc = s.al ? gsCol(s.al) : "#e8d49a";
    return `<button class="gsli" data-act="gstar" data-id="${i}" style="--hc:${hc}"><img src="${gsArtSrc(i)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><span><b>${esc(D.n)}</b><small>Layer ${D.lay} · ${gsBonusTxt(D.b)}${storm ? " · ☀ storm" : ""}</small></span><em>${s.al ? `[${esc(s.tag)}]` : "Free"}</em></button>`; }).join("");
  return `<div class="hd"><div><div class="chapter" style="color:#ffe6a8">Wonders of the galaxy</div><h2>✦ The Great Stars</h2><p class="note">Twelve stars the Architects built their wall around. Beat a star's guardians to claim it for your alliance: every member gets its bonus while you hold it. Others can take it from you.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    ${S.ally ? `<div class="gsbon"><div><small>Your alliance's stars</small><b>${gsHeld(S.ally, T).length ? gsHeld(S.ally, T).map(i => GS_DEF[i].n).join(", ") : "None yet"}</b><span>${["prod", "gath", "cargo", "spd", "rsch", "bld", "shd", "atk", "hul", "boss"].filter(k => gsB(k)).map(k => `${GS_BN[k][2]}${gsB(k)}% ${GS_BT[k]}`).join(" · ") || "Claim one to light your worlds"}</span></div></div>` : ""}
    ${rank.length ? `<h2 class="sec">The Lightholders</h2><div class="gsgar">${rank.slice(0, 6).map(([a, r], j) => `<div style="--hc:${gsCol(a)}"><span>${j + 1}. [${esc(r.tag)}] ${esc(r.an || "")}</span><b>${r.n.length} star${r.n.length > 1 ? "s" : ""}</b></div>`).join("")}</div>` : ""}
    <h2 class="sec">All twelve</h2><div class="gslist">${rows}</div>`; }
function gsLayerRow(L) { const ls = GS_DEF.filter(D => D.lay === L.n); if (!ls.length || !gsOn()) return ""; const st = gsSt(now()); return `<dt>Great Stars</dt><dd>${ls.map(D => { const s = st.s[D.i] || {}; return `<span role="button" tabindex="0" class="gslnk" data-act="gstar" data-id="${D.i}" style="color:${s.al ? gsCol(s.al) : "#ffe6a8"}">✦ ${esc(D.n)}${s.al ? ` [${esc(s.tag)}]` : ""}</span>`; }).join(" · ")}</dd>`; }
function gsAllyHTML(aid) { if (!gsOn() || !aid) return ""; const L = gsHeld(aid); return `<h2 class="sec">Great Stars</h2><p class="note">${L.length ? L.map(i => `✦ ${esc(GS_DEF[i].n)} (${gsBonusTxt(GS_DEF[i].b)})`).join("<br>") : "This alliance holds no Great Star yet."}</p><button class="btn ghost sm" data-act="gsList">All Great Stars</button>`; }
/* the Battle Lab: the owner's preview, the record and the guardians' strength */
function gsLabHTML(row0, b) { return row0("✦", "The Great Stars", `Twelve wonders alliances hold · ${gsPrevOn() ? "previewing on this device" : gsOn() ? "live" : "off for players"}`, b("gsPrev", "1", gsPrevOn() ? "Preview on" : "Preview") + b("gsPrev", "0", "Off") + b("gsList", "", "Open")); }
setTimeout(() => Object.assign(ACT, {
  gstar: d => { const i = +d.id, O = GSO[i]; if (!O) return; pick = {}; for (const k in S.ships) if (S.ships[k] && SH[k]) pick[k] = S.ships[k];
    if (view !== "galaxy") { view = "galaxy"; render(); } G.sel = null; G.selNode = null; if (G3 && !d.nofly) { G3.cam.followFleet = null; G3.cam.follow = null; const q = P3(O, now()); G3.cam.goal = { tx: q.x, ty: q.y, tz: q.z, dist: GS_DEF[i].R * 16 + 30 }; }
    openSheet({ type: "gstar", id: i }); },
  gsList: () => openSheet({ type: "gstars" }),
  gsGo: d => act(() => { const i = +d.i, O = GSO[i], D = GS_DEF[i]; if (!O || !canPlay() || !gsOn()) return; if (!S.ally) return toast("Only an alliance can hold a Great Star.", "warn"); if (slotsFull()) return;
    const n = takeShips(pick); if (!Object.keys(n).length) return; const f = sendFleet(O, n, "attack", { gs: i }); if (!f) return; closeSheet(); toast(`Fleet launched to ${D.n}. Arrival in ${ftime(f.tt)}.`); }),
  gsRecall: d => { const i = +d.i; gsWrite(cur => { const s = gsOf(cur, i), n = s.gar[G.me]; delete s.gar[G.me]; return n || null; }).then(n => { if (!n) return toast("Couldn't reach the star. Try again.", "warn"); const tt = gsBack(i, n, now()); toast(`Garrison recalled from ${GS_DEF[i].n}. Home in ${ftime(tt || 0)}.`, "win"); renderSheet(); }); },
  gsHarvest: d => { const i = +d.i, D = GS_DEF[i], T = now(), M = gsS(), day = Math.floor(T / 864e5), s = gsSt(T).s[i]; if (!s || s.al !== S.ally || M.got[day + ":" + i]) return; M.got[day + ":" + i] = 1; for (const k in M.got) if (+k.split(":")[0] < day - 2) delete M.got[k];
    const sh = 2 + D.lay, R0 = { m: 5000 * D.lay, c: 3500 * D.lay, g: 1800 * D.lay }; S.shards = (S.shards || 0) + sh; for (const k in R0) S.res[k] = (S.res[k] || 0) + R0[k]; dirty(); toast(`Starlight from ${D.n}: ◆${sh}, ${fmt(R0.m)} metal, ${fmt(R0.c)} crystal, ${fmt(R0.g)} gas`, "win"); try { logReward(`Starlight · ${D.n}`, R0, { shards: sh, kind: "event" }); } catch (e) {} renderSheet(); },
  gsPrev: d => { if (!ownerFree() && !duelOwner()) return; S.gsPrev = d.id === "1" || d.k === "1" ? 1 : 0; GSC = {}; GSB = {}; dirty(); toast(S.gsPrev ? "Great Stars preview on (this device only). Open the map." : "Great Stars preview off."); try { renderSheet(); } catch (e) {} } }), 0);
/* the Archive cards' fragments and first encounters (drafts) */
const GS_FRAG = ["First light, last light. Every traveller passes it twice.", "It is dying the way old kings die: slowly, and taking everything warm with it.", "Two hearts, one fire. Neither will let the other go.",
  "It keeps time for the whole galaxy. If it ever stops, run.", "Something is being born behind the veil. Let it finish.", "Calm water, calm light. The rings remember every ship that passed.",
  "We caged it so it could not fall. Or so it could not leave. The record does not say which.", "Do not look into the eye. It looks back, and it pulls.", "It sheds its skins like a snake, one every thousand years. The ghosts live in the skins.",
  "We meant to wrap it whole. We stopped. The reason is in the half we did not build.", "It is eating itself, and it is not hungry. Something else is.", "The brightest fire burns the shortest. We built the wall so it would burn for us."];
const GS_ENC = ["The Hive has nested in Aurelis's warmth for longer than anyone has kept records.", "The Solar Moths never leave the Ember. They will die with it.", "The Mimic brood nests in the river of fire between the Twins.",
  "The Collective uses Caldera's beams to keep its time.", "The Carcinid shrine inside the Veil is older than their homeworld.", "The rings of Halcyon hum at a pitch you can hear through a hull.",
  "The Architects' sentinels still walk the Warden's cage.", "Gravity Spiders spin their webs along the magnetar's field lines.", "Ghost Whales sing inside the Shroud's shells.",
  "The Continuum is trying to finish the Loom for themselves.", "Whatever is eating Ouroboros cannot be seen. Only its disc can.", "The Last Dominion stands before the Crown, still waiting for orders."];
