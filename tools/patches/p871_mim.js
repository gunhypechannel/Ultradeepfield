/* v871 Mimic fights given the same voice as the Continuum's and the Carcinid's (owner: "build it all", from the list: "Mimic fights get
   the same treatment"). The Advisor reacts once a fight to each Mimic class's signature attack and to a Mimic boss at half strength
   (sharing the 11 s spacing with every other reaction), and the hive-mind speaks: a whispering chorus in cyan over the ship it speaks
   through. Only Mimic units (keys starting "m") count: the crabs also use the Mimic attack table for their claws. */
const MSIG = { pounce: "Stalkers on the line! They're going for our smaller ships!", reap: "That Hunter cut straight through our formation!", drain: "It's draining our ships dry, Commander!",
  absorb: "It's assimilating them! Break that link!", bulwark: "Guardian shields are up. Hit them from the sides!", rend: "Brood Titan! Those sacs are bursting with larvae!",
  storm: "The Alpha's lashing out with everything it has!", pulse: "Nexus pulse! Keep our shields up!", synapse: "Nexus pulse! Keep our shields up!", command: "Nexus pulse! Keep our shields up!",
  lance: "The pylon's charging its lance! Scatter!", adapt: "The pylon's charging its lance! Scatter!", brood: "The hive is spawning more of them!", omegaX: "Omega's charging! Everyone, brace!" };
const MSIG_HALF = "It's weakening, Commander. The whole swarm can feel it.";
const mimQ = q => !!q && typeof q.k === "string" && q.k[0] === "m" && !!MIM_ATK[q.k];
const mimBossQ = q => !!q && /^(malpha|momega)/.test(q.k);
function mimSig(b) { try { if (!b || !b.Q || b.intro > 0 || !b.mAtk) return; const T = b.simT || 0, seen = b.sigSeen || (b.sigSeen = {});
    for (let i = 0; i < b.Q.length; i++) if (mimBossQ(b.Q[i])) cntEterPh(b, i); /* each boss's full strength, noted from the start */
    if (T < 5 || (b.sigAt != null && T - b.sigAt < 11)) return;
    for (const m of b.mAtk) { if (m.t0 > T || T - m.t0 > 1) continue; const q = b.Q[m.s]; if (!mimQ(q)) continue; const line = MSIG[m.a], key = "m_" + (line === MSIG.pulse ? "pulse" : line === MSIG.lance ? "lance" : m.a);
      if (!line || seen[key]) continue; seen[key] = 1; b.sigAt = T; sbSay(line); return; }
    if (!seen.mhalf) for (let i = 0; i < b.Q.length; i++) if (mimBossQ(b.Q[i]) && b.n[i] > 0 && cntEterPh(b, i) >= 1) { seen.mhalf = 1; b.sigAt = T; sbSay(MSIG_HALF); return; } } catch (e) {} }
/* the hive-mind's chorus */
const MIM_CALL = { learn: "We learn.", adapt: "We adapt.", shape: "Your shape is ours now.", many: "We are many.", remember: "The hive remembers.", again: "Again. And again. And again." };
const MIM_CY = "95,232,255";
function mimVo(k) { try { if (!AU || AU.muted || !AU.sfxOn) return; const line = MIM_CALL[k], key = voiceKey(line); if (!VOICE.clips || !VOICE.clips[key]) return; const a = mimVo.el || (mimVo.el = new Audio()); a.setAttribute("playsinline", "");
    a.src = (VOICE.mem && VOICE.mem[key]) || ("voice/" + key + ".mp3?v=" + VOICE.clips[key]); a.volume = Math.min(1, .9 * (AU.sfxVol != null ? Math.max(.4, AU.sfxVol) : 1)); a.play().catch(() => {}); } catch (e) {} }
function mimCall(b, i, k, force) { if (!b || i == null || !MIM_CALL[k]) return false; const T = b.simT || 0, c = b.mCall; if (!force && c && T - c.t < 4.5) return false; b.mCall = { i, k, t: T, txt: MIM_CALL[k] }; mimVo(k); return true; }
function mimCallTick(b) { if (!b || !b.Q || b.intro > 0) return; const T = b.simT || 0, them = []; for (let i = 0; i < b.Q.length; i++) if (mimQ(b.Q[i])) them.push(i); if (!them.length) return;
  const alive = them.filter(i => b.n[i] > 0), big = alive.sort((x, y) => mimBossQ(b.Q[y]) - mimBossQ(b.Q[x]) || (b.n[y] || 0) - (b.n[x] || 0))[0], said = b.mcSaid || (b.mcSaid = {});
  if (big != null && !said.learn && T >= 4) { if (mimCall(b, big, "learn")) said.learn = 1; }
  const al = b.mcAl || (b.mcAl = {}); for (const i of them) { if (b.n[i] > 0) al[i] = 1; else if (al[i]) { al[i] = 0; if (mimBossQ(b.Q[i]) && !said.remember) { said.remember = 1; mimCall(b, i, "remember", true); } else if (!said.adapt && big != null) { if (mimCall(b, big, "adapt")) said.adapt = 1; } } }
  for (const m of b.mAtk || []) { if (m.mc || m.t0 > T || T - m.t0 > .6 || !mimQ(b.Q[m.s])) continue; m.mc = 1;
    if (m.a === "absorb" && !said.shape) { if (mimCall(b, m.s, "shape")) said.shape = 1; } else if ((m.a === "brood" || m.a === "rend") && !said.many) { if (mimCall(b, m.s, "many")) said.many = 1; } else if (m.a === "omegaX" && !said.again) { if (mimCall(b, m.s, "again", true)) said.again = 1; } } }
function mimCallDraw(ctx, b, scr0, T, d, W) { const c = b.mCall; if (!c) return; const age = T - c.t; if (age < 0 || age > 2.8) return; const P0 = scr0[c.i]; if (!P0) return;
  const X = ctx.getTransform ? ctx.getTransform() : { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }, vz = Math.hypot(X.a, X.b) || 1, P = { x: X.a * P0.x + X.c * P0.y + X.e, y: X.b * P0.x + X.d * P0.y + X.f }, H = ctx.canvas.height;
  const Lg = ((b.geo && b.geo[c.i]) ? b.geo[c.i].L : 40) * vz, a = Math.min(1, age / .25, (2.8 - age) / .6), y = clamp(P.y - Lg * .62 - 14 * d, 40 * d, H - 90 * d), n = Math.min(c.txt.length, Math.ceil(age * 30));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `italic 600 ${12.5 * d}px Oxanium, sans-serif`; ctx.textAlign = "center"; const w = ctx.measureText(c.txt).width + 18 * d, x = clamp(P.x, w / 2 + 6 * d, (W || ctx.canvas.width) - w / 2 - 6 * d);
  const g = ctx.createRadialGradient(x, y - 3 * d, 0, x, y - 3 * d, w * .6); g.addColorStop(0, "rgba(0,20,30,.8)"); g.addColorStop(1, "rgba(0,20,30,0)"); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - w * .6, y - 20 * d, w * 1.2, 34 * d);
  ctx.globalCompositeOperation = "lighter"; for (let e = 0; e < 3; e++) { ctx.globalAlpha = a * (e ? .25 : .95); ctx.fillStyle = `rgba(${MIM_CY},1)`; ctx.fillText(c.txt.slice(0, n), x + (e ? Math.sin(T * 3 + e * 2) * 2.5 * d : 0), y + 1 * d + (e ? Math.cos(T * 2.4 + e) * 1.5 * d : 0)); } /* whispered: two faint echoes drift behind it */
  ctx.restore(); }
