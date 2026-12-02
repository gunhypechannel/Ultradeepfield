/* ---------- v978 Ifryx comes alive (owner: "why does ifrits arms just sit there, they dont reach move throw slash, stance, pose, stagger
   anything, he is the most boring boss ever, what can we do to bring him to life?") ----------
   His body is choreographed now, slow and heavy. At rest he is never still: he breathes, shifts his weight from foot to foot, rolls his
   shoulders, flexes his claws open and shut, turns his head to watch the fleet, his jaw working. Every attack has its own wind-up and its own
   strike: he raises a claw to the sky and brings it down for Solar Judgment; twists and rakes both arms across the field for the Firestorm;
   throws his arms wide and sweeps them down for the Inferno; lifts the sun over his head in both hands and thrusts it at you for the Nova;
   calls the meteors down with both arms; crouches and drives both fists into the ground for the Eruption; cocks an arm back and rakes the
   Rupture open; throws his head back and roars with his arms flung wide for the Cataclysm, then claws forward. He holds a stance between
   (crouched, weight forward), and when your heavy hits land he staggers: he rocks back, his head snaps, his arms flinch. */
const IFX_POSE = {
  judg: [.28, { aR: [2.6, 0, .35], eR: .7, cR: .2, aL: [.35, 0, -.25], tor: [.04, -.12, .12], hd: [0, -.15, .3] }, { aR: [.25, .1, 1.35], eR: .05, cR: -1.1, aL: [.5, 0, .3], tor: [0, .1, -.22], hd: [0, 0, -.12], jw: -.3, dy: -.04 }],
  fstorm: [.12, { aR: [.7, -.7, .5], aL: [.9, .5, .3], eR: .5, eL: .4, tor: [0, -.45, -.05], hd: [0, -.3, 0], cR: .2, cL: .2 }, { aR: [.7, .9, .9], aL: [.6, -.7, 1], eR: .1, eL: .2, tor: [0, .5, -.15], hd: [0, .35, -.05], cR: -.9, cL: -.9, jw: -.25 }, 1],
  wings: [.45, { aR: [2.3, 0, -.35], aL: [2.3, 0, -.35], eR: .3, eL: .3, tor: [0, 0, .18], hd: [0, 0, .35], jw: -.35, cR: .3, cL: .3 }, { aR: [.35, .3, 1.25], aL: [.35, .3, 1.25], eR: .15, eL: .15, tor: [0, 0, -.25], hd: [0, 0, -.1], cR: -1, cL: -1, dy: -.06 }],
  radnova: [.55, { aR: [2.8, .2, .35], aL: [2.8, .2, .35], eR: 1.1, eL: 1.1, tor: [0, 0, .2], hd: [0, 0, .45], jw: -.2, cR: -.3, cL: -.3 }, { aR: [.55, .35, 1.45], aL: [.55, .35, 1.45], eR: .05, eL: .05, tor: [0, 0, -.28], hd: [0, 0, -.05], jw: -.6, cR: .35, cL: .35, dy: -.05 }],
  meteors: [.35, { aR: [2.6, 0, -.45], aL: [2.6, 0, -.45], eR: .4, eL: .4, tor: [0, 0, .2], hd: [0, 0, .5], jw: -.6, cR: .3, cL: .3 }, { aR: [.2, .2, 1.05], aL: [.2, .2, 1.05], eR: .1, eL: .1, tor: [0, 0, -.3], hd: [0, 0, -.15], cR: -1, cL: -1, dy: -.08 }],
  erupt: [.22, { aR: [2.0, .2, .2], aL: [2.0, .2, .2], eR: 1.2, eL: 1.2, tor: [0, 0, .15], hd: [0, 0, .3], cR: -1.2, cL: -1.2, jw: -.3 }, { aR: [.05, .45, .55], aL: [.05, .45, .55], eR: -.1, eL: -.1, tor: [0, 0, -.42], hd: [0, 0, -.2], cR: -1.3, cL: -1.3, jw: -.5, dy: -.28, th: .45, kn: -.7 }],
  rupture: [.45, { aR: [1.9, -.5, -.7], eR: .9, cR: .4, aL: [.4, .2, .3], tor: [0, -.4, .05], hd: [0, -.25, .1], th: .15, kn: -.25, dy: -.06 }, { aR: [.3, 1, 1.15], eR: .1, cR: -1, aL: [.5, -.2, .1], tor: [0, .45, -.22], hd: [0, .3, -.1], jw: -.4, dy: -.1, th: .25, kn: -.35 }],
  cataclysm: [.68, { aR: [1.9, -.3, -.3], aL: [1.9, -.3, -.3], eR: .25, eL: .25, tor: [0, 0, .25], hd: [0, 0, .6], jw: -.85, cR: .45, cL: .45 }, { aR: [.6, .5, 1.3], aL: [.6, .5, 1.3], eR: .2, eL: .2, tor: [0, 0, -.32], hd: [0, 0, -.1], jw: -.6, cR: -1.1, cL: -1.1, dy: -.1, th: .3, kn: -.45 }]
};
const IFX_KEYS = ["aR", "aL", "eR", "eL", "cR", "cL", "tor", "hd", "jw", "dy", "th", "kn"];
const ifxEz = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), ifxEzo = x => 1 - (1 - clamp(x, 0, 1)) ** 3;
/* the pose for a move at progress u: wind up, strike, hold, recover */
function ifxPoseAt(kind, u) { const P = IFX_POSE[kind]; if (!P || u < 0 || u > 1) return null; const [sU, W, S, slow] = P, o = {};
  let w, s; if (u < sU) { w = ifxEz(u / sU); s = 0; } else if (u < .82) { const v = slow ? clamp((u - sU) / (.82 - sU), 0, 1) : ifxEzo((u - sU) / .12); w = 1 - v; s = v; } else { const r = 1 - ifxEz((u - .82) / .18); w = 0; s = r; }
  for (const k of IFX_KEYS) { const a = W[k], b = S[k]; if (a == null && b == null) continue; if (Array.isArray(a) || Array.isArray(b)) { const A = a || [0, 0, 0], B = b || [0, 0, 0]; o[k] = [0, 1, 2].map(i => A[i] * w + B[i] * s); } else o[k] = (a || 0) * w + (b || 0) * s; }
  return o; }
/* what he is doing this frame, read in the puppet's own call (the battle is passed there) */
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { if (k === "pn_ifx" || k === "pn_ifxf") { let best = null;
      for (const m of (b && b.bmA) || []) { if (!IFX_POSE[m.a]) continue; const u = (T - m.t0) / (BMV_DUR[m.a] || 2.5); if (u >= 0 && u <= 1 && (!best || m.t0 > best.t0)) best = { a: m.a, u, t0: m.t0 }; }
      PNR.ifxMv = best; let hit = 0; try { const now2 = performance.now(); for (const h of batImpacts(b || {})) if (now2 - h.t < 260 && h.r > 15) hit++; } catch (e) {} PNR.ifxHitK = Math.min(1, (PNR.ifxHitK || 0) * .9 + hit * .12); }
    return l0(k, t, T, b); }; }
PN_ANIM.ifx = (J, s, a, k) => { const w0 = PNR.ifxWu || 0, s0 = PNR.ifxSt || 0, mv = PNR.ifxMv, P = mv ? ifxPoseAt(mv.a, mv.u) || {} : {}, hk = PNR.ifxHitK || 0, wu = Math.max(a.wu || 0, w0) * (mv ? 0 : 1), st = Math.max(a.st || 0, s0) * (mv ? 0 : 1);
  const g = (k2, i) => { const v = P[k2]; return v == null ? 0 : i == null ? v : v[i]; };
  /* at rest: breath, weight shifting from foot to foot, a fighting crouch */
  const br = Math.sin(s * 1.1), sh = Math.sin(s * .42), stagger = hk * Math.sin(s * 9) * .5 + hk;
  if (J.torso) { ppP(J.torso, 0, .06 * br - .08 + g("dy") - .1 * wu - .05 * stagger, .05 * sh); ppR(J.torso, .035 * sh + g("tor", 0), .08 * Math.sin(s * .31) + g("tor", 1), -.06 + .025 * br + g("tor", 2) + .14 * wu - .12 * st + .12 * stagger); }
  for (const [n, sg] of [["R", 1], ["L", -1]]) { const o = sg > 0 ? 0 : 1.7, side = k2 => g(k2 + n, 0), A = P["a" + n] || [0, 0, 0];
    ppR(J["th" + n], 0, 0, .12 + .05 * sg * sh + g("th") + .2 * wu); ppR(J["sn" + n], 0, 0, -.18 - .05 * sg * sh + g("kn") - .3 * wu);
    /* the arm: raised out (x), swept in across him (y), swung forward at the fleet (z) */
    const gst = Math.pow(Math.max(0, Math.sin(s * .48 + o)), 4) * (mv ? 0 : 1), ab = .18 * Math.sin(s * .55 + o) + .1 + .45 * gst + A[0] + .35 * wu - .25 * stagger, inw = A[1] + .04 * Math.sin(s * .37 + o), fw = .16 * Math.sin(s * .7 + o + 1) + .35 * gst + A[2] - .2 * wu + .6 * st + .35 * stagger;
    ppR(J["au" + n], -sg * ab, sg * inw, fw);
    ppR(J["af" + n], 0, 0, .25 + .18 * Math.sin(s * .8 + o - .7) + (P["e" + n] != null ? P["e" + n] - .25 : 0) + .6 * wu - .1 * st);
    const curl = P["c" + n] != null ? P["c" + n] : -.35 - .3 * (.5 + .5 * Math.sin(s * .9 + o)) + .7 * gst + .5 * wu - .6 * st; /* the claws flex open and shut */
    for (let j = 0; j < 4; j++) { const f1 = curl + .08 * Math.sin(s * 1.7 + j * .6 + o); ppR(J["c" + n + j], 0, sg * (j - 1.5) * .06 * (1 + curl), f1 * .7); ppR(J["d" + n + j], 0, 0, f1 * .9 + .05 * Math.sin(s * 2.1 + j)); }   /* each finger bends at the knuckle and again in the middle */
    /* the wrist: cocked back as he winds up, snapped down through the strike, rolling slowly at rest */
    const wp = mv ? (P["w" + n] != null ? P["w" + n] : (curl < -.6 ? -.45 : .35)) : .15 * Math.sin(s * .66 + o) - .1; ppR(J["wr" + n], sg * .08 * Math.sin(s * .5 + o), 0, wp + .3 * wu - .3 * st); }
  /* the face: a lip that curls back off the fangs, brows that drive down into a glare, both harder when he strikes or roars */
  const ang = clamp(.35 + (mv ? .65 : 0) + hk + .5 * wu, 0, 1.4), jo = -(g("jw") || 0);
  ppR(J.lip, 0, 0, .06 + .22 * jo + .08 * ang + .03 * Math.sin(s * 1.9)); ppR(J.brR, -.22 * ang, 0, -.1 * ang); ppR(J.brL, .22 * ang, 0, -.1 * ang);
  for (let i = 0; i < 9; i++) { const an = pnPX(k, "sk" + i) || 0; pnAx(J["sk" + i], [-Math.sin(an), 0, Math.cos(an)], .06 * Math.sin(s * 1.1 - i * .35) + .15 * stagger + g("tor", 2) * -.3); }
  /* the head: watching the fleet, turning slowly; it snaps back when struck */
  ppR(J.head, .05 * Math.sin(s * .5) + g("hd", 0), .28 * Math.sin(s * .23) + .1 * Math.sin(s * .61) + g("hd", 1), -.05 + .04 * br + g("hd", 2) + .35 * wu - .15 * st + .25 * stagger);
  ppR(J.jaw, 0, 0, -(.06 + .08 * Math.max(0, Math.sin(s * 1.3))) + g("jw") - .5 * wu - .25 * st - .3 * hk);
  ppR(J.ring, s * .1 + .5 * (g("tor", 2) < -.1 ? 1 : 0), 0, 0); };
PN_ANIM.ifx_r = PN_ANIM.ifx_f = PN_ANIM.ifx;
