/* ---------- v936 the Firstborn Titans as sculpted puppets (owner: "all of them need to move anatomically correct, they look so stiff and
   rigid ... i wanted these ones to be upgrades", then "build it all the sculpted puppets way") ----------
   The old Titans and super bosses are jointed puppets built in code, moved joint by joint and drawn live; the Titans were one fused sculpt
   that could only be bent. Now each Titan's sculpt is cut into jointed sculpted pieces (tools/sculpt/pn_puppet.py with the rigs in
   pup_rigs.py -> docs/art/pn/p/<form>.pup): wings in three hinged spans, tails, trunks and spines as chains, legs at hip and knee, arms
   at shoulder and elbow with fingers and claws, jaws, ears, petals, branches, rings and orbiting platforms. Each Titan has its own
   motion: breathing and weight, wing strokes whose tips lag the roots, chains that follow through, legs that step, ears that flap,
   and every attack staged as wind-up, strike and recovery on its real full-screen moves. Drawn live in battle (like the world bosses)
   and on the map, where every so often it rears up and strikes on its own. The v935 frames stay as the fallback while a puppet loads. */
const PN_PUP = { pn_sol: "sol", pn_ves: "ves", pn_nex: "nex", pn_xer: "xer", pn_aur: "aur", pn_aurs: "aurs", pn_shv: "shv_r", pn_shvf: "shv_f", pn_qtz: "qtz_r", pn_qtzf: "qtz_f", pn_tha: "tha", pn_ifx: "ifx_r", pn_ifxf: "ifx_f" }, PN_PUPD = {};
function pnPupLoad(k) { const f = PN_PUP[k]; if (!f || PN_PUPD[f] !== undefined || typeof fetch !== "function" || !TH) return; PN_PUPD[f] = null;
  fetch("art/pn/p/" + f + ".pup").then(r => r.ok ? r.arrayBuffer() : Promise.reject(Error("HTTP " + r.status))).then(buf => { const dv = new DataView(buf); if (dv.getUint32(0, true) !== 0x31505550) throw Error("not PUP1");
    const hl = dv.getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, hl))), o0 = 8 + hl;
    for (const p of H.pieces) { if (p.l) p.geo = cntMeshGeo(buf.slice(o0 + p.o, o0 + p.o + p.l)); if (p.gl) p.ggeo = cntMeshGeo(buf.slice(o0 + p.go, o0 + p.go + p.gl)); }
    PN_PUPD[f] = H.pieces; for (const k2 in PN_PUP) if (PN_PUP[k2] === f) pnSwap(k2); }).catch(e => { console.warn("puppet " + f, e && e.message); }); }
/* the puppet: one joint per piece at its pivot, the piece's sculpt (and its glow layer) hung from it */
function pnPupBuild(k) { const D = PN_PUPD[PN_PUP[k]]; if (!D) return null; const root = new TH.Group(), J = {}, V = {}, mat = pnSculptMat(), gm = cntGhostMat();
  for (const p of D) { const j = new TH.Group(), pv = p.v, pp = p.p ? V[p.p] : [0, 0, 0]; j.name = "pj_" + p.n; j.position.set(pv[0] - pp[0], pv[1] - pp[1], pv[2] - pp[2]); (p.p && J[p.p] ? J[p.p] : root).add(j); J[p.n] = j; V[p.n] = pv;
    if (p.geo) { const m = new TH.Mesh(p.geo, mat); m.position.set(-pv[0], -pv[1], -pv[2]); m.userData.sculpt = 1; j.add(m); }
    if (p.ggeo) { const m = new TH.Mesh(p.ggeo, gm); m.position.set(-pv[0], -pv[1], -pv[2]); m.userData.sculpt = 1; m.renderOrder = 3; j.add(m); } }
  root.userData.pup = k; root.userData.keepGeo = 1; return root; }
/* a puppet's joints by name (each copy on the map has its own) and each joint's extra (an axis, an angle) */
const PN_PJ = new WeakMap();
function pnPupJ(o) { let J = PN_PJ.get(o); if (J) return J; J = {}; o.traverse(c => { if (c.name && c.name.startsWith("pj_")) { J[c.name.slice(3)] = c; c.userData.p0 = [c.position.x, c.position.y, c.position.z]; } }); PN_PJ.set(o, J); return J; }
const pnPX = (k, n) => { const D = PN_PUPD[PN_PUP[k]]; if (!D) return null; const C = D.x || (D.x = {}); if (!(n in C)) { const p = D.find(q => q.n === n); C[n] = p ? p.x : null; } return C[n]; };
const pnSm = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
/* an attack staged: the wind-up gathers before the move lands (wu), the strike snaps out and holds (st), then it recovers */
function pnPh(u) { const wu = u < -.32 || u > .14 ? 0 : u < -.02 ? pnSm((u + .32) / .3) : 1 - pnSm((u + .02) / .16), st = u < -.03 || u > .92 ? 0 : u < .1 ? pnSm((u + .03) / .13) : u < .5 ? 1 : 1 - pnSm((u - .5) / .42); return [wu, st]; }
function pnAtkPh(b, T) { let wu = 0, st = 0, sig = 0; for (const m of (b && b.bmA) || []) { const D = (BMV_DUR[m.a] || 2) + .5, [a, c] = pnPh((T - m.t0) / D); if (a > wu) wu = a; if (c > st) { st = c; sig = m.sig ? 1 : 0; } } return { wu, st, sig }; }
/* on the map: now and then it rears up and strikes on its own (every 17 s, its own moment) */
function pnMapPh(s, k) { const P = 17, u = ((s + (hash(k) % 97) * .13) % P - 11) / 3.2; const [wu, st] = pnPh(u); return { wu, st, sig: 0 }; }
let pnQ = null, pnV = null;
const pnAx = (j, ax, a) => { if (!j) return; pnV.set(ax[0], ax[1], ax[2]).normalize(); j.quaternion.setFromAxisAngle(pnV, a); };
const ppR = (j, x, y, z) => { if (j) j.rotation.set(x || 0, y || 0, z || 0); };
const ppP = (j, x, y, z) => { if (!j) return; const p = j.userData.p0 || [0, 0, 0]; j.position.set(p[0] + (x || 0), p[1] + (y || 0), p[2] + (z || 0)); }; /* moved from where it rests */
/* each family's motion: J the joints, s seconds, a = { wu, st, sig }; front +x, up +y; +z rotation swings a hanging limb forward */
const PN_ANIM = {
  ves(J, s, a, k) { const { wu, st } = a, ph = s * 1.25, f = x => Math.sin(x) + .22 * Math.sin(2 * x);
    ppR(J.body, .03 * Math.sin(s * .6), 0, .04 * Math.sin(ph) + wu * .12 - st * .2); ppP(J.body, st * .6 - wu * .25, .14 * Math.sin(ph - 1.3) + wu * .25, 0);
    const AMP = [.34, .27, .3], WU = [.55, .3, .25], ST = [.6, .35, .35];
    for (const [n, sg] of [["R", 1], ["L", -1]]) for (let i = 0; i < 3; i++) { const lift = AMP[i] * f(ph - i * .6) * (1 + st * .6) + wu * WU[i] - st * ST[i] * (.5 + .5 * Math.sin(s * 9)); ppR(J["w" + (i + 1) + n], -sg * lift, sg * (.05 * Math.sin(ph - i * .6 + 1) - st * .12), 0); }
    for (let i = 1; i <= 3; i++) ppR(J["tail" + i], 0, .2 * Math.sin(s * 1.6 - i * .75) + st * .12 * Math.sin(s * 6 - i), .08 * Math.sin(ph - i * .6 + 1) + wu * .18 - st * .1);
    ppR(J.head, 0, .12 * Math.sin(s * .55), .07 * Math.sin(ph + .8) + wu * .28 - st * .32);
    ppR(J.apR, .1 * Math.sin(s * 1.3), .22 * Math.sin(s * 1.6), .1 * Math.sin(s * 1.1)); ppR(J.apL, -.1 * Math.sin(s * 1.3 + 1), -.22 * Math.sin(s * 1.6 + 1), .1 * Math.sin(s * 1.1 + 1)); },
  qtz(J, s, a, k) { const { wu, st } = a;
    for (let i = 0; i < 8; i++) { const w = i / 7, up = i >= 5 ? (i - 4) / 3 : 0; ppR(J["s" + i], .045 * Math.sin(s * .9 - i * .6), .07 * Math.sin(s * 1.1 - i * .75) * (.6 + w * .6), .045 * Math.sin(s * 1.1 - i * .75 + 1.5) + up * (wu * .2 - st * .25)); }
    ppR(J.head, .05 * Math.sin(s * .8), .16 * Math.sin(s * .7) - .1 * Math.sin(s * 1.1 - 6), .08 * Math.sin(s * 1.1 + 2) + wu * .35 - st * .4);
    ppR(J.jaw, 0, 0, -(.08 + .06 * Math.max(0, Math.sin(s * 2.1))) - wu * .25 - st * .6);
    for (const [n, sg] of [["R", 1], ["L", -1]]) { const beat = .28 * (Math.sin(s * 1.2) + .2 * Math.sin(s * 2.4)) + wu * .45 - st * .4; ppR(J["wg" + n], -sg * beat, 0, 0);
      for (let j = 0; j < 9; j++) ppR(J["f" + n + j], -sg * ((j - 4) * .05 * (1 + .6 * Math.sin(s * 1.2 - j * .3)) + (j - 4) * .06 * (wu + st) + .04 * Math.sin(s * 3 - j * .5)), 0, .03 * Math.sin(s * 2 - j * .4)); } },
  sol(J, s, a, k) { const { wu, st } = a, SP = [.14, -.1, .075];
    for (let i = 0; i < 3; i++) { const j = J["ring" + i], n = pnPX(k, "ring" + i); if (!j || !n) continue; pnAx(j, n, s * SP[i] * (1 + st * 3) + (st - wu) * .5 * (i % 2 ? -1 : 1)); pnQ.setFromAxisAngle(pnV.set(1, 0, 0), .05 * Math.sin(s * .7 + i * 2)); j.quaternion.premultiply(pnQ); j.scale.setScalar(1 + st * .07 - wu * .03); }
    if (J.star) J.star.scale.setScalar(1 + .025 * Math.sin(s * 1.6) - wu * .06 + st * .12);
    for (let i = 0; i < 7; i++) { const j = J["fl" + i]; if (j) j.scale.setScalar(1 + .28 * Math.max(0, Math.sin(s * 1.1 + i * 1.7)) + st * .7 - wu * .25); } },
  nex(J, s, a, k) { const { wu, st } = a; ppR(J.trunk, .03 * Math.sin(s * .6 + 1), .04 * Math.sin(s * .35), .045 * Math.sin(s * .8));
    if (J.heart) J.heart.scale.setScalar(1 + .07 * Math.pow(Math.max(0, Math.sin(s * 2.4)), 8) + .05 * Math.pow(Math.max(0, Math.sin(s * 2.4 - .55)), 8) + st * .16);
    for (let i = 0; i < 16; i++) { const an = pnPX(k, "b" + i), j = J["b" + i]; if (j && an != null) { pnAx(j, [-Math.sin(an), 0, Math.cos(an)], .09 * Math.sin(s * 1.1 + i * .9) + st * .4 - wu * .15); pnQ.setFromAxisAngle(pnV.set(0, 1, 0), .05 * Math.sin(s * .7 + i)); j.quaternion.premultiply(pnQ); }
      ppR(J["t" + i], .12 * Math.sin(s * 1.4 + i * 1.3), 0, .12 * Math.sin(s * 1.2 + i)); } },
  xer(J, s, a, k) { const { wu, st } = a; ppR(J.core, .1 * Math.sin(s * .5), .06 * Math.sin(s * .37), .04 * Math.sin(s * .6));
    if (J.halo) { ppR(J.halo, s * .3, 0, 0); J.halo.scale.setScalar(1 + st * .25 - wu * .1); }
    for (let i = 0; i < 8; i++) { const ao = pnPX(k, "po" + i), ai = pnPX(k, "pi" + i);
      if (ao != null) pnAx(J["po" + i], [0, -Math.sin(ao), Math.cos(ao)], .13 * Math.sin(s * 1.1 - ao) + wu * .3 - st * .75);
      if (ai != null) pnAx(J["pi" + i], [0, -Math.sin(ai), Math.cos(ai)], -.15 * Math.sin(s * 1.1 - ai + 1) + wu * .2 - st * .5); }
    for (let i = 0; i < 6; i++) ppR(J["s" + i], .08 * Math.sin(s * .9 + i * 1.3), 0, .11 * Math.sin(s * 1.2 + i) - st * .2);
    ppR(J.tnR, 0, .2 * Math.sin(s * 1.1), .1 * Math.sin(s * 1.3)); ppR(J.tnL, 0, -.2 * Math.sin(s * 1.1 + 1), .1 * Math.sin(s * 1.3 + 1)); },
  tha(J, s, a, k) { const { wu, st } = a; if (J.body) { ppP(J.body, 0, .16 * Math.sin(s * 1.1 - 1.6) + wu * .2, 0); ppR(J.body, .03 * Math.sin(s * .5), .1 * Math.sin(s * .3), .03 * Math.sin(s * .7) - st * .08); }
    const AM = [.1, .16, .22], WU = [.35, .22, .12], ST = [.25, .45, .55];
    for (let i = 0; i < 6; i++) { const an = pnPX(k, "a" + i + "a"); if (an == null) continue; const ax = [-Math.sin(an), 0, Math.cos(an)];
      ["a", "b", "c"].forEach((c, n) => pnAx(J["a" + i + c], ax, AM[n] * Math.sin(s * 1.1 - n * .8 - i * .25) + wu * WU[n] - st * ST[n])); }
    for (const [n, sg] of [["R", 1], ["L", -1]]) for (let j = 0; j < 3; j++) ppR(J["wg" + n + j], -sg * (.14 * Math.sin(s * 1.1 - j * .35 + .7) + wu * .3 - st * .25), 0, 0);
    ppR(J.head, 0, .22 * Math.sin(s * .45), .05 * Math.sin(s * .9) + wu * .15 - st * .12); if (J.halo) { ppR(J.halo, 0, s * .3, 0); ppP(J.halo, 0, .12 * Math.sin(s * 1.3) + wu * .25, 0); } },
  aur(J, s, a, k) { const { wu, st } = a; ppR(J.keep, .02 * Math.sin(s * .5), .05 * Math.sin(s * .25), .025 * Math.sin(s * .6)); ppP(J.keep, 0, .12 * Math.sin(s * .8), 0);
    ppR(J.wallR, .04 * Math.sin(s * .9) + st * .18 - wu * .06, 0, 0); ppR(J.wallL, -.04 * Math.sin(s * .9) - st * .18 + wu * .06, 0, 0);
    if (J.halo) ppR(J.halo, .04 * Math.sin(s * .7), s * .2, 0); ppR(J.orbit, 0, s * .09 + st * .5, 0);
    for (let i = 0; i < 8; i++) { const j = J["pf" + i]; if (!j) continue; ppR(j, .1 * Math.sin(s * .9 + i), s * .4 + i, .1 * Math.sin(s * .8 + i * 2) - st * .35); ppP(j, 0, .18 * Math.sin(s * 1.3 + i) + wu * .4, 0); } },
  aurs(J, s, a, k) { const { wu, st } = a; if (J.torso) { ppP(J.torso, 0, .05 * Math.sin(s * 1.5), 0); ppR(J.torso, .02 * Math.sin(s * .5), .07 * Math.sin(s * .4) - wu * .15 + st * .12, .03 * Math.sin(s * 1.5) - st * .08); }
    for (const [n, sg] of [["R", 1], ["L", -1]]) { const sw = Math.sin(s * .9 + (sg > 0 ? 0 : Math.PI)), atk = sg > 0 ? 1 : .35;
      ppR(J["ua" + n], sg * (.06 + .04 * Math.sin(s * .7)), 0, .1 * sw + atk * (wu * 2.3 + st * .9)); ppR(J["fa" + n], 0, 0, .12 + .12 * Math.sin(s * .9 + (sg > 0 ? -.6 : Math.PI - .6)) + atk * (wu * .6 + st * .05));
      ppR(J["sh" + n], sg * .04 * Math.sin(s * 1.5), 0, 0); ppR(J["th" + n], 0, 0, .05 * Math.sin(s * .8 + (sg > 0 ? 0 : 2)) - st * .12); ppR(J["sn" + n], 0, 0, -(.05 + .05 * Math.sin(s * .8 + (sg > 0 ? -.5 : 1.5))) - st * .1); }
    ppR(J.head, 0, .2 * Math.sin(s * .4), -.04 + .04 * Math.sin(s * .8) + wu * .1 - st * .12); if (J.halo) ppR(J.halo, 0, s * .3, 0); ppR(J.orbit, 0, s * .1 + st * .4, 0);
    for (let i = 0; i < 14; i++) { const j = J["pl" + i]; if (j) { ppR(j, .3 * Math.sin(s * .5 + i), .4 * Math.sin(s * .4 + i * 2), .3 * Math.sin(s * .6 + i * 3)); ppP(j, 0, .15 * Math.sin(s * 1.1 + i), 0); } } },
  shv_r(J, s, a, k) { const { wu, st } = a, rear = wu * .2 - st * .04, P = s * .7 / TAU, legs = [["FR", 0], ["BL", .25], ["FL", .5], ["BR", .75]], calm = 1 - Math.max(wu, st);
    for (const [n, off] of legs) { const p = ((P + off) % 1 + 1) % 1, sw = p < .32, th = sw ? -.16 + .32 * pnSm(p / .32) : .16 - .32 * ((p - .32) / .68), kn = sw ? Math.sin(Math.PI * p / .32) * .32 : 0, front = n[0] === "F";
      ppR(J["u" + n], 0, 0, th * calm + (front ? wu * .5 - st * .1 : -wu * .1)); ppR(J["d" + n], 0, 0, -kn * calm - (front ? wu * .7 : 0)); }
    if (J.body) { const hx = -1.35, hy = -3.7, py = .45, c = Math.cos(rear), sn = Math.sin(rear), dx = -hx, dy = py - hy; J.body.rotation.set(.025 * Math.sin(P * TAU * 2), 0, rear); J.body.position.set(hx + dx * c - dy * sn, hy + dx * sn + dy * c + .04 * Math.cos(P * TAU * 4) - st * .1, 0); }
    for (const [n, sg] of [["R", 1], ["L", -1]]) { const fl = .12 + .3 * Math.pow(Math.max(0, Math.sin(s * 1.6 + (sg > 0 ? 0 : .8))), 3) + wu * .8 + st * .5; ppR(J["ear" + n], 0, sg * fl, .04 * Math.sin(s * 1.6));
      for (let i = 0; i < 7; i++) ppR(J["cp" + n + i], sg * (.05 * Math.sin(s * 1.9 - i * .45) + st * .12), 0, -.06 * Math.sin(P * TAU * 2 - i * .3)); }
    const TU = [1.0, .7, .55, .55]; for (let i = 0; i < 4; i++) ppR(J["k" + i], 0, .12 * Math.sin(s * .8 - i * .55) * calm, .1 * Math.sin(s * 1.1 - i * .6) + wu * TU[i] + st * (i === 0 ? .4 : -.2));
    ppR(J.head, 0, .06 * Math.sin(s * .5), .04 * Math.sin(P * TAU * 2) + wu * .25 - st * .25); ppR(J.tail, 0, .3 * Math.sin(s * 1.3), .1 + .05 * Math.sin(s * .9)); if (J.halo) ppR(J.halo, 0, s * .25, 0); },
  shv_f(J, s, a, k) { const { wu, st } = a; if (J.torso) { ppP(J.torso, 0, .04 * Math.sin(s * 1.5), 0); ppR(J.torso, .02 * Math.sin(s * .6), .06 * Math.sin(s * .45) - wu * .12 + st * .1, .02 * Math.sin(s * 1.5)); }
    for (const [n, sg] of [["R", 1], ["L", -1]]) { const o = sg > 0 ? 0 : Math.PI;
      ppR(J["th" + n], 0, 0, .04 * Math.sin(s * .8 + o)); ppR(J["sn" + n], 0, 0, -.04 - .04 * Math.sin(s * .8 + o - .5));
      const sc = sg < 0 ? 1 : .3; ppR(J["lu" + n], sg * .05 * Math.sin(s * .7), 0, .1 * Math.sin(s * .9 + o) + sc * (wu * 2.4 + st * .8)); ppR(J["lf" + n], 0, 0, .15 + .1 * Math.sin(s * .9 + o - .6) + sc * (wu * .6 + st * .1));
      const tr = sg > 0 ? 1 : .3; ppR(J["uu" + n], sg * .06 * Math.sin(s * .8 + o), 0, tr * (-wu * .35 + st * .7)); ppR(J["uf" + n], sg * .08 * Math.sin(s * .8 + o - .6), 0, tr * (-wu * .2 + st * .35)); }
    for (let i = 0; i < 11; i++) { const an = pnPX(k, "sk" + i) || 0; pnAx(J["sk" + i], [-Math.sin(an), 0, Math.cos(an)], .05 * Math.sin(s * 1.2 - i * .3) + st * .12); }
    for (const [n, sg] of [["R", 1], ["L", -1]]) ppR(J["ear" + n], 0, sg * (.1 + .25 * Math.pow(Math.max(0, Math.sin(s * 1.5 + (sg > 0 ? 0 : 1))), 3) + wu * .6), 0);
    for (let i = 0; i < 3; i++) ppR(J["k" + i], 0, .1 * Math.sin(s * .8 - i * .6), .1 * Math.sin(s * 1.1 - i * .6) + wu * (i ? .5 : .8) - st * .2);
    ppR(J.head, 0, .15 * Math.sin(s * .45), .04 * Math.sin(s * .9) + wu * .2 - st * .2); if (J.halo) ppR(J.halo, s * .2, 0, 0); },
  ifx(J, s, a, k) { const { wu, st } = a; if (J.torso) { ppP(J.torso, 0, .05 * Math.sin(s * 1.4), 0); ppR(J.torso, .02 * Math.sin(s * .6), .06 * Math.sin(s * .5) - wu * .1, .03 * Math.sin(s * 1.4) + wu * .1 - st * .1); }
    for (const [n, sg] of [["R", 1], ["L", -1]]) { const o = sg > 0 ? 0 : 1.3;
      ppR(J["th" + n], 0, 0, .04 * Math.sin(s * .8 + o) - st * .08); ppR(J["sn" + n], 0, 0, -.04 * Math.sin(s * .8 + o - .5) + st * .1);
      ppR(J["au" + n], sg * (.05 * Math.sin(s * .7 + o) + wu * .25), 0, .08 * Math.sin(s * .9 + o) - wu * .5 + st * 1.25); ppR(J["af" + n], 0, 0, .12 + .1 * Math.sin(s * .9 + o - .7) + wu * .9 + st * .15);
      for (let j = 0; j < 4; j++) ppR(J["c" + n + j], 0, sg * (j - 1.5) * .05 * wu, -(.15 + .15 * Math.sin(s * 1.3 + j * .4 + o)) + wu * .5 - st * .6); }
    for (let i = 0; i < 9; i++) { const an = pnPX(k, "sk" + i) || 0; pnAx(J["sk" + i], [-Math.sin(an), 0, Math.cos(an)], .05 * Math.sin(s * 1.3 - i * .35) + st * .1); }
    ppR(J.head, .04 * Math.sin(s * .7), .2 * Math.sin(s * .4), .05 * Math.sin(s * .9) + wu * .35 - st * .15); ppR(J.jaw, 0, 0, -(.05 + .05 * Math.max(0, Math.sin(s * 2.2))) - wu * .5 - st * .25);
    ppR(J.ring, s * .12 + st * .6, 0, 0); } };
PN_ANIM.qtz_r = PN_ANIM.qtz_f = PN_ANIM.qtz; PN_ANIM.ifx_r = PN_ANIM.ifx_f = PN_ANIM.ifx;
function pnPupPose(o, k, s, a) { const f = PN_ANIM[PN_PUP[k]]; if (!f) return; if (!pnQ) { pnQ = new TH.Quaternion(); pnV = new TH.Vector3(); } try { f(pnPupJ(o), s, a, k); } catch (e) {} }
/* the Titan's model is its puppet once the puppet has loaded (the sculpt until then) */
{ const b0 = pnBuild; pnBuild = function (k) { const t = PN_M[k]; if (t && t !== "esc" && PN_PUP[k]) { pnPupLoad(k); const g = pnPupBuild(k);
      if (g) { const D = PN_BY[t], F = D && D.forms.find(F => F.m === k), col = (F && F.col) || (D && D.col) || "#ffffff"; g.userData.eng = []; g.userData.engCol = [0xffffff, pnColN(col)]; const h = pnGlowSp(col, 9, .28); h.userData.sculpt = 1; h.userData.fx = 1; g.add(h); return g; } }
    return b0(k); }; }
/* a puppet is never merged into one piece, nor bent by the old vertex wave */
{ const m0 = mergeGroup; mergeGroup = src => src && src.userData && src.userData.pup ? src : m0(src); }
{ const a0 = monAnimate; monAnimate = (master, kind, U) => master && master.userData && master.userData.pup ? undefined : a0(master, kind, U); }
/* on the map: its life, and now and then a strike */
{ const p0 = pnMapPose; pnMapPose = (it, o, t, T) => { p0(it, o, t, T); if (!it.pnc && o.body && o.body.userData && o.body.userData.pup) { const s = t / 1000; pnPupPose(o.body, it.mon, s, pnMapPh(s, it.mon)); } }; }
/* in battle: drawn live, like the world bosses */
const PNR = {};
function pnPupLive(k, t, T, b) { if (!PN_PUP[k]) return null; pnPupLoad(k); if (!PN_PUPD[PN_PUP[k]]) return null;
  try { if (!PNR.r) { const cv = document.createElement("canvas"); PNR.r = glNew({ canvas: cv, alpha: true, antialias: true }); PNR.r.setPixelRatio(1); PNR.r.outputEncoding = TH.sRGBEncoding; PNR.r.toneMapping = TH.ACESFilmicToneMapping; PNR.r.toneMappingExposure = 1.2; PNR.r.setClearColor(0, 0);
      const S = PNR.sc = new TH.Scene(); S.environment = wbEnv(PNR.r); const L1 = new TH.DirectionalLight(0xfff1e0, 3.4); L1.position.set(4, 6, 5); S.add(L1); const L2 = new TH.DirectionalLight(0x6fc8ff, 3.8); L2.position.set(-6, 2.5, -5); S.add(L2);
      const L3 = new TH.DirectionalLight(0xffc890, .7); L3.position.set(-3, -2, 6); S.add(L3); S.add(new TH.AmbientLight(0x4a5468, .2)); PNR.cam = new TH.PerspectiveCamera(28, 2, .1, 400); }
    if (PNR.k !== k || !PNR.o) { if (PNR.o) PNR.sc.remove(PNR.o); const o = pnBuild(k); if (!o || !o.userData.pup) return null; const fx = []; o.traverse(c => { if (c.userData && c.userData.fx) fx.push(c); }); fx.forEach(c => o.remove(c)); /* framed on the body, its halo added back after */
      o.rotation.y = (typeof CRC_FACE !== "undefined" && CRC_FACE[k]) || 0; PNR.sc.add(o); o.updateMatrixWorld(true); const bb = new TH.Box3().setFromObject(o), size = bb.getSize(new TH.Vector3()), ctr = bb.getCenter(new TH.Vector3()); o.position.sub(ctr);
      const dir = new TH.Vector3(.06, .32, 1).normalize(), span = Math.max(size.x, size.z * .4, size.y * 2.2); PNR.cam.position.copy(dir.multiplyScalar(span * 1.12 * MBF_Z)); PNR.cam.lookAt(0, 0, 0); fx.forEach(c => o.add(c)); PNR.o = o; PNR.k = k; }
    const W2 = MOBILE ? 760 : 1000, H2 = W2 / 2; if (PNR.w !== W2) { PNR.r.setSize(W2, H2, false); PNR.cam.aspect = 2; PNR.cam.updateProjectionMatrix(); PNR.w = W2; }
    pnPupPose(PNR.o, k, t / 1000, pnAtkPh(b, T)); PNR.r.render(PNR.sc, PNR.cam); return PNR.r.domElement; } catch (e) { return null; } }
function pnPupLiveFree() { if (!PNR.r) return; try { if (PNR.o) PNR.sc.remove(PNR.o); const e = WB_ENV.get(PNR.r); if (e) { e.dispose(); WB_ENV.delete(PNR.r); } PNR.r.dispose(); PNR.r.forceContextLoss(); } catch (e) {} for (const k in PNR) delete PNR[k]; }
{ const f0 = wbArtFree; wbArtFree = () => { try { pnPupLiveFree(); } catch (e) {} return f0(); }; }
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const cv = pnPupLive(q.k, performance.now(), T, b); if (!cv) return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    const A = pnAtkPh(b, T), L = Lr * MBF_Z * (1 + .05 * A.st), lx = -(A.st * .07 - A.wu * .025) * Lr; ctx.save(); ctx.translate(cx + lx, cy + A.st * Lr * .015); ctx.scale(-1, 1); ctx.drawImage(cv, -L, -L / 2, L * 2, L); ctx.restore(); return true; }; }
