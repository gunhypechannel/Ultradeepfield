/* ---------- v881 THE HOLLOW CHOIR, phase II: The Spires Descend (owner: "build it all") ----------
   From week 2, six Null Spires stand in the galaxy. Each is shielded by three resonance anchors. A broken anchor rebuilds after 15
   minutes, so the shield only falls when all three are down at once: an alliance has to agree a time and split its fleets (the Rally
   button posts the time to alliance chat). While its shield is down, every win against the Spire breaks two of its sections; at zero it
   falls for the rest of the season and its suppression zone clears. Inside a zone (18 around a living Spire) the Choir's hulls are 15%
   tougher, said on every page. Also: the Choir learns the server's favourite ships (the two most used against it last week take 20% less
   damage), the Seal Ledger (each seal that cracked last year makes it 3% stronger, each that held 2% weaker), and the Harbinger sings back
   (Choir shields 20% weaker when one flies with you). All lines are drafts awaiting the owner's approval. */
Object.assign(AL, {
  hclanc: { n: "Void Lancer", atk: 1900, sh: 700, hull: 12500, val: 56000, one: 1 },
  hcspire: { n: "Null Spire", atk: 1400, sh: 5200, hull: 90000, val: 160000, one: 1 },
  hcanc: { n: "Resonance Anchor", atk: 600, sh: 3200, hull: 34000, val: 70000, one: 1 } });
Object.assign(HC_U, { hclanc: 1, hcspire: 1, hcanc: 1 });
Object.assign(MON, {
  hcspire: { n: "Null Spire", sp: "Null Spire", ic: "▲", col: "#e8d49a", rgb: "232,212,154", per: 99, d: "A black-glass spire the height of a moon, crowned with rings of pale gold. Space goes quiet around it: sensors fail, shields falter, and the Choir's ships grow harder to break.", names: ["Spire"] },
  hcanc: { n: "Resonance Anchor", sp: "Anchor", ic: "◇", col: "#cdbdff", rgb: "205,189,255", per: 99, d: "One of the three anchors that hold a Null Spire's shield. Break all three within fifteen minutes of each other and the shield falls.", names: ["Anchor"] } });
Object.assign(HC_M, { hcspire: "hcspire", hcanc: "hcanc" });
Object.assign(HC_ART, { hclanc: "c_lancer", hcspire: "c_spire", hcanc: "s_spires" });
const HC_NS = 6, HC_SPHP = 20, HC_AW = 15 * 60e3, HC_ZONE = 18;
const HC_SPIRES = hcSpiral(HC_NS, 2.7, 22, 22, (j, r, a0, lvl) => ({ id: "hs" + j, kind: "pirate", mon: "hcspire", hj: j, lvl: lvl + 4, r, a0, name: `Null Spire ${["Aletheia", "Cantus", "Vesper", "Tacet", "Requiem", "Nadir"][j]}` }));
const HC_ANCS = HC_SPIRES.flatMap(S0 => [0, 1, 2].map(i => ({ id: `${S0.id}a${i}`, kind: "pirate", mon: "hcanc", hj: S0.hj, ai: i, lvl: S0.lvl - 2, r: S0.r, a0: S0.a0, name: `${S0.name} · Anchor ${"ABC"[i]}`,
  mv: (T, o) => { o = P3(S0, T, o || {}); const a = i / 3 * TAU + .4; o.x += Math.cos(a) * 9; o.z += Math.sin(a) * 9; o.y += 1.5; return o; } }))); /* each anchor rides with its Spire, a third of the way round it */
HC_WEEKS[1] = ["The Spires Descend", "Null Spires have come down out of the dark. Each one holds a zone of silence around it, and each is shielded by three anchors that must fall together."];
/* the shared record of the Spires: event/hc_sp {k, s: {j: {a: [t, t, t], hp, dead, hit: {uid: 1}}}} */
const hcSpDoc = () => "event/hc_sp" + (hcPrevOn() ? "_prev" : "");
function hcSpRaw() { return G.mode === "online" ? (G.hcDoc || {})[hcSpDoc()] || null : ((S && S.ldb) || {})[hcSpDoc()] || null; }
function hcSpNorm(src) { const k = hcKey(), o = src && src.k === k ? src : { k }; o.s = o.s || {}; return o; }
let HSC = {};
function hcSpSt(T) { const src = hcSpRaw(), d = hcSpDoc(); if (HSC.src === src && HSC.d === d && Math.abs(T - HSC.t) < 1500) return HSC.st; HSC = { src, d, t: T, st: hcSpNorm(src ? jcopy(src) : null) }; return HSC.st; }
const hcSpOf = (st, j) => st.s[j] || (st.s[j] = { a: [0, 0, 0], hp: HC_SPHP, dead: 0, hit: {} });
const hcAncDown = (s, i, T) => T - (s.a[i] || 0) < HC_AW;
const hcSpOpen = (s, T) => !s.dead && [0, 1, 2].every(i => hcAncDown(s, i, T));
async function hcSpWrite(fn) { const T = now(); try { const ref = adb().doc(hcSpDoc()); for (let i = 0; i < 6; i++) { const r = ref.acquire ? await ref.acquire({ holder: G.me, ttlMs: 10000 }) : { acquired: 1 }; if (r.acquired) break; await sleep(900); }
    const snap = await casGet(ref), cur = hcSpNorm(snap.exists ? snap.data() : null); const out = fn(cur, T); if (await casSet(ref, snap, cur)) { if (G.mode === "online") { G.hcDoc = G.hcDoc || {}; G.hcDoc[hcSpDoc()] = cur; } HSC = {}; dirty(); try { renderSheet(); } catch (e) {} return out; } } catch (e) {} return null; }
/* the week the Spires come down: week 2 onward, one every 8 hours */
const hcSpEm = x => HC_WK + x.hj * 8 * 3600e3;
/* the Choir learns: what the server sent against it last week */
function hcLearned(T) { const w = hcWeek(T); if (w < 2 || w > 4) return []; const st = hcLSt(T), u = Object.assign({}, ((st.use || {})[w - 1]) || {}); const loc = ((hcS().use || {})[w - 1]) || {}; for (const k in loc) u[k] = Math.max(u[k] || 0, loc[k]);
  return Object.entries(u).filter(([k, n]) => SH[k] && n >= 20).sort((a, b) => b[1] - a[1]).slice(0, 2).map(e => e[0]); }
function hcUseMerge(cur, M) { if (!M.upend) return; cur.use = cur.use || {}; for (const w in M.upend) { const o = cur.use[w] = cur.use[w] || {}; for (const k in M.upend[w]) o[k] = (o[k] || 0) + M.upend[w][k]; } }
/* the Seal Ledger: what last year's finales did to how loud we are */
function hcSeals(T) { T = T || now(); let cr = 0, held = 0; try { for (const k of finKeys()) { const s0 = finLast(k, T); if (s0 == null || T - s0 > FIN_YEAR * 1.2) continue; const o = finOutcome(k, s0, T); if (o === "cracked") cr++; else if (o === "held") held++; } } catch (e) {}
  return { cr, held, k: Math.max(.85, Math.min(1.3, 1 + .03 * cr - .02 * held)) }; }
function hcZoneOf(x, T) { const st = hcSpSt(T), q = P3(x, T, {}); for (const S0 of HC_SPIRES) { if (!hcLive(S0, T)) continue; const s = hcSpOf(st, S0.hj); if (s.dead) continue; const p = P3(S0, T, {}); if (Math.hypot(p.x - q.x, p.z - q.z) < HC_ZONE) return S0; } return null; }
const HC_TAC = { learn: ["The Choir has learned", "Our most-used ships deal 20% less damage to it this week."], song: ["The Harbinger sings back", "Choir shields are 20% weaker while it flies with us."], zone: ["Suppression zone", "Inside a living Spire's zone the Choir's hulls are 15% tougher."], seal: ["The Seal Ledger", "Last year's cracked seals made us louder: the Choir is stronger."], held: ["The Seal Ledger", "The seals that held keep part of us hidden: the Choir is weaker."] };
/* every Choir fight: the usual hunt, with the Choir's own rules applied and noted */
function hcFight(x, f) { if (!HC_M[x.mon] || x.mon === "hcanom") return null; const force = xForce(x); if (!Object.keys(force).length) return null; const T = f.arrive, tac = [];
  const A = stacksOf(f.n, techElVs(x), G.me).concat(allyStacks(f.allies, x.lvl), legionStacks(x.lvl, T)), L = hcLearned(T);
  let hitL = false; for (const s of A) if (L.includes(s.k)) { s.atk *= .8; hitL = true; } if (hitL) tac.push("learn");
  const harb = A.some(s => s.k === "harbinger" && s.own === G.me), zone = x.mon !== "hcspire" && hcZoneOf(x, T), seal = hcSeals(T);
  const D = stacksOf(force, xTech(x), "monster"); for (const s of D) { s.atk *= seal.k; s.hull *= seal.k * (zone || x.mon === "hcspire" ? 1.15 : 1); if (harb) s.sh *= .8; }
  if (harb) tac.push("song"); if (zone || x.mon === "hcspire") tac.push("zone"); if (seal.k > 1.001) tac.push("seal"); else if (seal.k < .999) tac.push("held");
  const M = hcS(), w = Math.max(1, Math.min(4, hcWeek(T))); M.upend = M.upend || {}; M.use = M.use || {}; const P = M.upend[w] = M.upend[w] || {}, U = M.use[w] = M.use[w] || {}; for (const k in f.n) if (SH[k] && f.n[k] > 0) { P[k] = (P[k] || 0) + f.n[k]; U[k] = (U[k] || 0) + f.n[k]; } dirty();
  if (harb) hcSay("song"); const res = simulate(A, D); res.hcTac = tac; return res; }
Object.assign(HC_SAY, { spire: "Commander, something just came down out of the dark. A spire. Space around it has gone quiet.", anc: "One anchor is down. Its shield is still holding on the other two. We need all three at once.",
  open: "The shield is down! Every fleet we have, hit the Spire now, before the anchors rebuild!", fall: "The Spire is falling, Commander. Listen. The silence around it is lifting.",
  song: "The Harbinger is singing back to them, Commander. I don't know how it knows the words.", learn: "They're learning us, Commander. Whatever we send most, they're ready for." });
/* the Spires and their anchors are out from week 2 until they fall; an anchor that is down is hidden until it rebuilds */
function hcLive(x, T) { if (x.mon === "hcspire" || x.mon === "hcanc") { if (!hcOn(T)) return false; const e = hcClock(T).e; if (e < hcSpEm(x) || e >= HC_LEN) return false; const s = hcSpOf(hcSpSt(T), x.hj); if (s.dead) return false; return !(x.mon === "hcanc" && hcAncDown(s, x.ai, T)); } return hcLive0(x, T); }
function hcForce(x) { const n = 1 + Math.floor(x.lvl / 4); return x.mon === "hcanc" ? { hcanc: 1, hcseek: 2 + (n >> 1), hclanc: 1 + Math.floor(n / 4) } : x.mon === "hcspire" ? { hcspire: 1, hcreav: 2 + Math.floor(n / 3), hclanc: 2 + Math.floor(n / 3) } : hcForce0(x); }
function hcLoot(x) { return x.mon === "hcanc" ? { nullf: 3, resid: 2, reson: 0, pts: 30 + (x.lvl >> 1) } : x.mon === "hcspire" ? { nullf: 0, resid: 0, reson: 2 + Math.floor(x.lvl / 15), pts: 60 + x.lvl } : hcLoot0(x); }
Object.assign(HC_MAT, { reson: ["Resonance Crystal", "✦", "#f0dca0"] }); Object.assign(HC_ICON, { reson: "m_resonance" });
const hcObjs = w => w >= 2 ? HC_OBJ2 : HC_OBJ;
const HC_OBJ2 = [["anc", "Break 3 resonance anchors", 3, 10, { resid: 6 }], ["spire", "Strike a Null Spire while its shield is down", 1, 15, { reson: 4 }], ["pat", "Destroy 2 Choir scout patrols", 2, 8, { resid: 4 }], ["anom", "Investigate 2 Silent Stars", 2, 6, { nullf: 4 }]];
function hcSpWin(x, T, W) { const M = hcS(), S0 = HC_SPIRES[x.hj];
  if (x.mon === "hcanc") { W.anc = (W.anc || 0) + 1; M.anc = (M.anc || 0) + 1; hcSpWrite((cur, T2) => { const s = hcSpOf(cur, x.hj); if (!hcAncDown(s, x.ai, T2)) s.a[x.ai] = T2; return [0, 1, 2].every(i => hcAncDown(s, i, T2)); })
      .then(open => { if (open == null) return; hcSay(open ? "open" : "anc"); if (open) note(`${S0.name}'s shield is down for the next 15 minutes. Strike the Spire now!`, "win"); try { hcArch2(); } catch (e) {} }); return; }
  if (x.mon === "hcspire") { hcSpWrite((cur, T2) => { const s = hcSpOf(cur, x.hj); if (!hcSpOpen(s, T2)) return "closed"; s.hp = Math.max(0, s.hp - 2); s.hit = s.hit || {}; s.hit[G.me] = 1; if (s.hp <= 0 && !s.dead) { s.dead = T2; return "fell"; } return "hit"; })
      .then(r => { if (r === "fell") { hcSay("fall"); note(`${x.name} has fallen. Its zone of silence is lifting, and everyone who struck it can claim Spirebreaker in the hub.`, "win"); } else if (r === "hit") note(`${x.name}: two sections broken while its shield was down.`, "win"); else if (r === "closed") note(`${x.name}'s shield came back up before the strike landed. No sections broken.`, "warn");
        if (r === "fell" || r === "hit") { W.spire = (W.spire || 0) + 1; M.spHit = M.spHit || {}; M.spHit[x.hj] = 1; dirty(); } try { hcArch2(); } catch (e) {} }); } }
function hcSpInfo(x, T) { const st = hcSpSt(T), s = hcSpOf(st, x.hj), S0 = HC_SPIRES[x.hj], ag = i => { const d = hcAncDown(s, i, T); return `${"ABC"[i]} ${d ? `down · rebuilds in ${ftime(HC_AW - (T - s.a[i]))}` : "holding"}`; };
  if (x.mon === "hcanc") return `Anchor ${"ABC"[x.ai]} of ${esc(S0.name)}</dd><dt>The shield</dt><dd>Falls only when all three anchors are down at once (each rebuilds 15 minutes after it breaks): ${[0, 1, 2].map(ag).join(" · ")}</dd><dt>Its guard</dt><dd>${hcForceTxt(x)}`;
  const open = hcSpOpen(s, T); return `${open ? "<b style=\"color:#fff2c8\">Shield DOWN</b>" : "Shielded"} · ${s.hp}/${HC_SPHP} sections</dd><dt>Anchors</dt><dd>${[0, 1, 2].map(ag).join(" · ")}</dd><dt>Zone of silence</dt><dd>Within ${HC_ZONE} of it the Choir's hulls are 15% tougher</dd><dt>Its guard</dt><dd>${hcForceTxt(x)}</dd><dt>Coordinate</dt><dd><button class="btn sm" data-act="hcRally" data-j="${x.hj}">Rally your alliance on it</button>`; }
function hcSpHTML(T) { const st = hcSpSt(T), M = hcS(), L = hcLearned(T), seal = hcSeals(T);
  const rows = HC_SPIRES.filter(S0 => hcClock(T).e >= hcSpEm(S0)).map(S0 => { const s = hcSpOf(st, S0.hj), open = hcSpOpen(s, T), dn = [0, 1, 2].filter(i => hcAncDown(s, i, T)).length, mine = s.hit && s.hit[G.me], got = M.got["sp" + S0.hj];
    return `<div class="mimobj hcobj hcsp${s.dead ? " dead" : open ? " open" : ""}"><div><b>▲ ${esc(S0.name)}</b><div class="bar"><i style="width:${s.hp / HC_SPHP * 100}%"></i></div><small>${s.dead ? "Fallen · its zone has cleared" : open ? "SHIELD DOWN · strike it now" : `Shield up · anchors down ${dn}/3`} · ${s.hp}/${HC_SPHP} sections</small></div>
      ${s.dead ? (mine ? (got ? `<span class="pill">Claimed</span>` : `<button class="btn pri" data-act="hcSpClaim" data-j="${S0.hj}">Spirebreaker</button>`) : "") : `<div style="display:flex;gap:4px;flex-wrap:wrap"><button class="btn sm" data-act="hcGo" data-id="${S0.id}">Go</button><button class="btn sm" data-act="hcRally" data-j="${S0.hj}">Rally</button></div>`}</div>`; }).join("");
  return `<h3>The Null Spires</h3><p class="note">Each Spire's shield holds while any of its three anchors stands. A broken anchor rebuilds after 15 minutes, so break all three together: agree a time with your alliance (Rally posts it to alliance chat). With the shield down, every win breaks two of its sections.</p>${rows || `<p class="note">The first Spire comes down at the start of week 2.</p>`}
  <div class="hcrules"><div><b>The Choir has learned</b><span>${L.length ? L.map(k => SH[k].n).join(", ") + " · 20% less damage" : "Nothing yet: it studies what the galaxy sends against it each week."}</span></div><div><b>The Seal Ledger</b><span>${seal.cr} seal${seal.cr === 1 ? "" : "s"} cracked, ${seal.held} held last year · the Choir is ${seal.k >= 1 ? Math.round((seal.k - 1) * 100) + "% stronger" : Math.round((1 - seal.k) * 100) + "% weaker"}</span></div><div><b>The Harbinger</b><span>Fly an Eclipse Harbinger and it sings back: Choir shields 20% weaker</span></div></div>`; }
setTimeout(() => Object.assign(ACT, {
  hcGo: d => { const x = PB[d.id]; if (x) mimGo(x); },
  hcRally: d => { const S0 = HC_SPIRES[+d.j]; if (!S0) return; if (!S.ally) return toast("Join an alliance to rally on a Spire.", "warn"); const at = new Date(Math.ceil((now() + 30 * 60e3) / 300e3) * 300e3), hh = at.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    chatPost("a", null, { u: G.me, x: `▲ RALLY on ${S0.name}: break all three anchors together at ${hh}, within 15 minutes of each other. Then everyone hit the Spire.`, t: now() }).then(ok => toast(ok ? `Rally posted to alliance chat for ${hh}.` : "Couldn't post the rally.", ok ? "win" : "warn")); },
  hcSpClaim: d => { const j = +d.j, M = hcS(), s = hcSpOf(hcSpSt(now()), j); if (!s.dead || !(s.hit && s.hit[G.me]) || M.got["sp" + j]) return; M.got["sp" + j] = 1; S.shards = (S.shards || 0) + 25; M.m.reson = (M.m.reson || 0) + 6; dirty(); toast(`Spirebreaker: +◆25 and 6 Resonance Crystals`, "win"); try { logReward(`Spirebreaker · ${HC_SPIRES[j].name}`, null, { shards: 25, kind: "event" }); } catch (e) {} renderSheet(); } }), 0);
