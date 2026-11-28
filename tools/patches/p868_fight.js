/* v868 Continuum and Carcinid fights given a voice (owner: "no advisor lines for any of it? ... carcinid or continuum fights?", "what else
   would make their fights feel special and dramatic", then "yes build it all, but then what about the carcinid too? they should have lines
   for their fights").
   1. The Advisor opens every Continuum fight (patrol, commander, Prime Ark; the Eternal Commander already has its entrance line) and the
      Breach Nest's fights.
   2. She reacts to the big attacks, each once a fight, never closer than 12 s to her last reaction: the Eternal Commander's six, the
      commander's lance, the Prime Ark's rebirth and reflection, a Carcinid boss's claws, beam and brood, the Nest's hatching and geyser, the
      Kraken's roar, ink and drag; and when a Carcinid boss's shell is half gone.
   3. The Continuum speaks: short machine lines in red over the ship that says them, in its own cold voice (when the scan ends, when one of
      theirs dies, the executioner's strike, now and then as the fight goes on; the Eternal Commander at each phase and as it dies; the
      Prime Ark as it rebuilds).
   4. The Eternal Commander's phases are moments: at half and at a quarter of its strength the field dims, its eyes flare, time slows for a
      breath, a red card names the phase, the Advisor and the Commander both speak, and the dread's heartbeat quickens for the rest of it. */
Object.assign(AWE, {
  cnt: ["Continuum patrol. They fight like a machine, Commander, because that's what they are.", "Every ship we destroy, they'll try to rebuild. Make it count.", "They don't panic and they don't retreat. Then neither do we."],
  cncom: ["A Continuum Commander. It's linked to every hull out there. Kill it, and they lose their voice.", "Watch its lance, Commander. It doesn't miss twice.", "It's calculating our next move. Let's do something it won't expect."],
  cnprime: ["The Prime Ark. Everything they've lost comes back through that reactor.", "If it finishes rebuilding them, we start over. Hit the reactor, Commander!"],
  crcnest: ["That's a Breach Nest. Every egg in that rift is another warship next week.", "Close the rift, Commander, and the hatchlings die with it."] });
function cntVoiceKey(ks) { if (!ks.some(k => CNT_U[k])) return undefined; if (ks.includes("cneter")) return null; /* its entrance speaks for it */ if (ks.includes("cnprime")) return "cnprime"; if (ks.includes("cncom")) return "cncom"; return "cnt"; }
const BSIG = { eBarrage: "Missiles incoming! The whole sky's turning red!", eSwarm: "Drone swarm! They're locking onto everything we've got!", eOrb: "That sphere is pulling our ships in. Get them clear!",
  eGrid: "It's caging them! Break formation, now!", eRes: "It's raising its dead, Commander. Those wrecks are firing again!", lance: "There's the lance. Brace!",
  pRebirth: "The Ark is rebuilding them. Stop that reactor!", pReflect: "It's throwing our own fire back at us!",
  crush: "It's got our ships in its claws! Focus fire on that pincer!", beam: "Abyssal beam! Get out of its line!", brood: "It's spitting out young! Clear them before they grow!",
  nHatch: "The Nest is hatching! Burn them before they reach us!", nGeyser: "Geyser under the fleet! Move!",
  kRoar: "That roar's a shockwave! Hold the line together!", kInk: "Ink cloud! We're blind in there, Commander.", kDrag: "It's dragging our ships under!" };
const BSIG_HALF = "Its shell is cracking! Keep at it!";
function sigScan(b) { try { if (!b || !b.Q || b.intro > 0) return; const T = b.simT || 0, seen = b.sigSeen || (b.sigSeen = {});
    for (let i = 0; i < b.Q.length; i++) if (crcBoss(b.Q[i])) cntEterPh(b, i); /* each boss's full strength, noted from the start */
    if (T < 5) return; const n0 = T; if (b.sigAt != null && n0 - b.sigAt < 11) return; /* 11 s of battle time */
    for (const L of [b.kAtk, b.cAtk, b.nsA, b.krA]) if (L) for (const m of L) { if (m.t0 > T || T - m.t0 > 1) continue; const a = m.a, q = b.Q[m.s]; if (!q || !BSIG[a] || seen[a]) continue;
      if (a === "lance" && q.k !== "cncom") continue; if ((a === "crush" || a === "beam" || a === "brood") && !crcBoss(q)) continue;
      seen[a] = 1; b.sigAt = n0; sbSay(BSIG[a]); return; }
    if (!seen.half) for (let i = 0; i < b.Q.length; i++) if (crcBoss(b.Q[i]) && b.n[i] > 0 && cntEterPh(b, i) >= 1) { seen.half = 1; b.sigAt = n0; sbSay(BSIG_HALF); return; } } catch (e) {} }
/* the Continuum's own voice */
const CNT_CALL = { scan: "Targets catalogued.", noted: "Resistance noted.", recalc: "Recalculating.", losses: "Your losses are acceptable.", lost: "Unit lost. Unit will return.", exec: "Execute.",
  ph1: "Damage is irrelevant.", ph2: "You have done this before. It did not matter then.", die: "This form ends. We do not.", rebirth: "Restore. Return. Resume." };
function cntVo(k) { try { if (!AU || AU.muted || !AU.sfxOn) return; const line = CNT_CALL[k], key = voiceKey(line); if (!VOICE.clips || !VOICE.clips[key]) return; const a = cntVo.el || (cntVo.el = new Audio()); a.setAttribute("playsinline", "");
    a.src = (VOICE.mem && VOICE.mem[key]) || ("voice/" + key + ".mp3?v=" + VOICE.clips[key]); a.volume = Math.min(1, .9 * (AU.sfxVol != null ? Math.max(.4, AU.sfxVol) : 1)); a.play().catch(() => {}); } catch (e) {} }
function cntCall(b, i, k, force) { if (!b || i == null || !CNT_CALL[k]) return false; const T = b.simT || 0, c = b.kCall; if (!force && c && T - c.t < 4.5) return false; b.kCall = { i, k, t: T, txt: CNT_CALL[k] }; cntVo(k); return true; }
function cntCallDraw(ctx, b, scr, them, geoL, T, d, W, H) { const c = b.kCall; if (!c) return; const age = T - c.t; if (age < 0 || age > 2.8) return; const P = scr[c.i]; if (!P) return;
  const a = Math.min(1, age / .15, (2.8 - age) / .5), Lg = geoL(c.i), y = clamp(P.y - Lg * .62 - 14 * d, 40 * d, H - 90 * d), n = Math.min(c.txt.length, Math.ceil(age * 40)), G = "▓▒░#/<>01";
  let s = c.txt.slice(0, n); if (age < .5) s = s.split("").map((ch, j) => ch !== " " && ((j * 7 + (T * 30 | 0)) % 5 === 0) ? G[(j + (T * 20 | 0)) % G.length] : ch).join(""); /* typed out, glitching as it lands */
  ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.font = `700 ${12 * d}px "Share Tech Mono", ui-monospace, monospace`; ctx.textAlign = "center"; const w = ctx.measureText(c.txt).width + 16 * d, x = clamp(P.x, w / 2 + 6 * d, W - w / 2 - 6 * d);
  ctx.globalAlpha = a * .78; ctx.fillStyle = "rgba(12,0,2,1)"; ctx.fillRect(x - w / 2, y - 12 * d, w, 18 * d); ctx.globalAlpha = a; ctx.strokeStyle = `rgba(${CNT_RED},1)`; ctx.lineWidth = 1 * d; kBox(ctx, x, y - 3 * d, w / 2 + 2 * d, d);
  ctx.fillStyle = (T * 12 | 0) % 7 ? `rgba(${CNT_RED},1)` : "rgba(255,220,220,1)"; ctx.fillText(s, x, y + 1 * d); ctx.globalAlpha = a * .5; ctx.beginPath(); ctx.moveTo(P.x, P.y - Lg * .3); ctx.lineTo(x, y + 6 * d); ctx.stroke(); ctx.restore(); }
/* what makes them speak, once a frame from the dread layer */
function cntCallTick(b, scr, them, us, T, sT) { if (b.intro > 0) return; const big = them.filter(i => b.n[i] > 0).sort((x, y) => (b.Q[y].k === "cneter") - (b.Q[x].k === "cneter") || (bLen(b.Q[y].k) || 1) - (bLen(b.Q[x].k) || 1))[0];
  if (big == null) return;
  if (!b.kcScan && sT >= 2.9) { b.kcScan = 1; cntCall(b, big, "scan"); }
  const al = b.kcAl || (b.kcAl = {}); for (const i of them) { if (b.n[i] > 0) al[i] = 1; else if (al[i] && !b.kcLost && b.Q[i].k !== "cneter") { b.kcLost = 1; al[i] = 0; const sp = them.find(j => b.n[j] > 0); if (sp != null) cntCall(b, sp, "lost"); } }
  for (const m of b.kAtk || []) if (m.a === "execute" && !m.call && m.t0 <= T && T - m.t0 < .5) { m.call = 1; if (!b.kcEx || T - b.kcEx > 10) { b.kcEx = T; cntCall(b, m.s, "exec"); } }
    else if (m.a === "pRebirth" && !m.call && m.t0 <= T && T - m.t0 < .5) { m.call = 1; if (!b.kcRb) { b.kcRb = 1; cntCall(b, m.s, "rebirth", true); } }
  if (sT > 8 && (b.kcNext == null || T >= b.kcNext)) { const n0 = b.kUs0 || 1, f = us.reduce((a, i) => a + (b.n[i] || 0), 0) / n0, said = b.kcSaid || (b.kcSaid = {});
    const k = f < .75 && !said.losses ? "losses" : !said.noted ? "noted" : !said.recalc ? "recalc" : null; b.kcNext = T + 14 + ((T * 7) % 6);
    if (k && cntCall(b, big, k)) said[k] = 1; } }
/* the Eternal Commander's phases, as moments */
function cntPhaseMoment(ctx, b, i, P, Lg, ph, T, t, W, H, d, rs) { const pp = b.kPhS || (b.kPhS = {});
  if (ph > (pp[i] || 0)) { pp[i] = ph; b.kPhMax = Math.max(b.kPhMax || 0, ph); b.kPhT = { t: T, ph, i }; b.slowUntil = Math.max(b.slowUntil || 0, t + 1100); b.shake = Math.max(b.shake || 0, 16 * d); try { mimSfx("omega", 0); } catch (e) {}
    try { sbSay(ph >= 2 ? "It's breaking apart. Don't let it finish what it's starting!" : "It's hurt, Commander. Now it's angry."); } catch (e) {} cntCall(b, i, ph >= 2 ? "ph2" : "ph1", true); }
  const M = b.kPhT; if (!M || M.i !== i) return; const k = (T - M.t) / 2.6; if (k < 0 || k >= 1) return;
  b.kDark = Math.max(b.kDark || 0, .45 * Math.sin(Math.PI * Math.min(1, k * 1.6)));
  ctx.globalCompositeOperation = "lighter"; const R = Lg * (.3 + 1.4 * Math.min(1, k * 2)); ctx.globalAlpha = (1 - k) * .9; ctx.drawImage(rs, P.x - R, P.y - R * .6, R * 2, R * 1.2); /* its eyes flare */
  ctx.strokeStyle = `rgba(${CNT_RED},1)`; ctx.lineWidth = (5 - 4 * k) * d; ctx.globalAlpha = (1 - k) * .8; ctx.beginPath(); ctx.ellipse(P.x, P.y, Lg * (.4 + 2.2 * k), Lg * (.18 + 1 * k), 0, 0, TAU); ctx.stroke();
  if (k > .08 && k < .92) { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = Math.min(1, (k - .08) / .1, (.92 - k) / .15); ctx.textAlign = "center"; ctx.font = `800 ${20 * d}px Oxanium, sans-serif`; ctx.fillStyle = `rgba(${CNT_RED},1)`; ctx.strokeStyle = "rgba(0,0,0,.9)"; ctx.lineWidth = 6 * d;
    const t1 = M.ph >= 2 ? "PHASE III · OVERLOAD" : "PHASE II · ENRAGED"; ctx.strokeText(t1, W / 2, H * .44); ctx.fillText(t1, W / 2, H * .44); ctx.globalCompositeOperation = "lighter"; } }
