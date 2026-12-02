/* ---------- v952 motes of each Titan's light rising round it (owner: "Refine them and remaster them even more, what other unique elements
   can we take from their art ... BUILD IT ALL"): every painting has sparks of its colour drifting in the air round the Titan (Nexaris's
   spores, Xerathis's violet embers, Ifryx's cinders). Live only, slow, thickening with each stage. */
const TT_SP = new WeakMap();
function ttSpores(o, k, s, st) { const C = TT[k]; if (!C || !PNR.sc) return; let X = TT_SP.get(o);
  if (!X) { const N = 110, g = new TH.BufferGeometry(); g.setAttribute("position", new TH.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute("color", new TH.BufferAttribute(new Float32Array(N * 3), 3));
    X = { p: new TH.Points(g, new TH.PointsMaterial({ size: .3, map: glowTex("255,255,255", 1), vertexColors: true, transparent: true, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })), N, S: [] };
    X.p.frustumCulled = false; for (let i = 0; i < N; i++) X.S.push([((i * 47) % 101) / 101 * 6.283, 1.2 + ((i * 29) % 37) / 37 * 4, ((i * 13) % 17) / 17, .05 + ((i * 7) % 11) / 11 * .08]); TT_SP.set(o, X); }
  if (TT_SP.cur && TT_SP.cur !== X.p && TT_SP.cur.parent) TT_SP.cur.parent.remove(TT_SP.cur); TT_SP.cur = X.p; /* only the Titan on screen */ if (X.p.parent !== PNR.sc) PNR.sc.add(X.p); const P = X.p.geometry.attributes.position.array, Co = X.p.geometry.attributes.color.array, c = C.ac, n = Math.round(X.N * (.45 + st * .275));
  for (let i = 0; i < X.N; i++) { const [a0, r, ph, sp] = X.S[i], u = ((s * sp * .35 + ph) % 1 + 1) % 1, an = a0 + s * sp * .4, l = i < n ? Math.sin(Math.PI * u) * (.55 + .45 * Math.sin(s * 3 + i)) : 0;
    P.set([Math.cos(an) * r, -3.8 + u * 8, Math.sin(an) * r], i * 3); Co.set([c[0] * l * 1.8, c[1] * l * 1.8, c[2] * l * 1.8], i * 3); }
  X.p.position.copy(o.position); X.p.scale.copy(o.scale); X.p.geometry.attributes.position.needsUpdate = true; X.p.geometry.attributes.color.needsUpdate = true; }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const c = l0(k, t, T, b); try { if (!TT[k] && TT_SP.cur && TT_SP.cur.parent) TT_SP.cur.parent.remove(TT_SP.cur); if (c && TT[k] && PNR.o) ttSpores(PNR.o, k, performance.now() / 1000, b && b.end ? ttStage(T, b) : 0); } catch (e) {} return c; }; }
