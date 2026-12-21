/* v1269 the Starhive Nest and the Kraken Egg Clutch loom (owner: "make the starhive nest bigger and more menacing looking because it
   looks puny and insignificant and also kraken eggs should be bigger too"). In battle both are drawn as large as a Mimic Hive. The
   nest grows a crown of black chitin thorns and a ring of hanging larva pods lit amber from inside (code-built, textured, still). */
setTimeout(() => { MIM_STA.snest = .6; MIM_STA.kegg = .52; }, 0);
function snChitinTex() { if (snChitinTex.t) return snChitinTex.t; const N = 256, c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"), im = x.createImageData(N, N), D = im.data;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = i / N, v = j / N, s = Math.sin(v * 70 + Math.sin(u * 9) * 2.2) * .5 + .5, n = (Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1, r = Math.abs(n), k = (j * N + i) * 4;
    const b = 14 + 26 * s * s + 18 * r, vein = Math.pow(Math.max(0, Math.sin(u * 31 + v * 7 + Math.sin(v * 13) * 1.5)), 40); D[k] = b + 120 * vein; D[k + 1] = b * .72 + 52 * vein; D[k + 2] = b * .42; D[k + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new TH.CanvasTexture(c); t.wrapS = t.wrapT = TH.RepeatWrapping; t.repeat.set(1, 3); return (snChitinTex.t = t); }
function snMenace(g) { try { if (!g || g.userData.snMen) return g; g.userData.snMen = 1; g.updateMatrixWorld(true); const B = new TH.Box3().setFromObject(g); if (B.isEmpty()) return g;
    const S = new TH.Vector3(), C = new TH.Vector3(); B.getSize(S); B.getCenter(C); g.worldToLocal(C); const R = Math.max(S.x, S.z) * .5, H = S.y, sc = 1 / Math.max(1e-6, g.scale.x || 1);
    const tex = snChitinTex(), mat = new TH.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: .05, roughness: .38, metalness: .4, color: 0x7a5a44, emissive: 0x3a1600, emissiveMap: tex, emissiveIntensity: .45 });
    const pod = new TH.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: .03, roughness: .3, metalness: .1, color: 0xffc880, emissive: 0xff7a10, emissiveMap: tex, emissiveIntensity: 2.2, transparent: true, opacity: .92 });
    const grp = new TH.Group(); grp.position.copy(C); grp.scale.setScalar(sc); g.add(grp); const rs = R / sc, hs = H / sc;
    /* thorns: curved, tapering, barbed at the tip, jutting out and down from the envelope */
    for (let i = 0; i < 16; i++) { const a = i * 2.399 + .3, y = (-.42 + (i % 5) * .19) * hs, L = rs * (.55 + (i % 3) * .22), cg = new TH.ConeGeometry(rs * .085, L, 7, 6, false), P = cg.attributes.position, v = new TH.Vector3();
      for (let j = 0; j < P.count; j++) { v.fromBufferAttribute(P, j); const u = (v.y / L) + .5; P.setXYZ(j, v.x * (1 + .15 * Math.sin(j)), v.y, v.z + u * u * L * .28); } cg.computeVertexNormals(); cg.translate(0, L * .5, 0);
      const m = new TH.Mesh(cg, mat), rr = rs * (.78 + .1 * Math.cos(y / hs * 3)); m.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); m.lookAt(Math.cos(a) * rs * 6, y - L * .9, Math.sin(a) * rs * 6); m.rotateX(Math.PI / 2); grp.add(m); }
    /* a crown of longer spines round the stalk */
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, L = rs * .9, cg = new TH.ConeGeometry(rs * .07, L, 6, 3); cg.translate(0, L * .5, 0); const m = new TH.Mesh(cg, mat); m.position.set(Math.cos(a) * rs * .38, hs * .36, Math.sin(a) * rs * .38); m.lookAt(Math.cos(a) * rs * 3, hs * 1.2, Math.sin(a) * rs * 3); m.rotateX(Math.PI / 2); grp.add(m); }
    /* larva pods hanging under the rim, each a translucent amber sac */
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .2, sg = new TH.SphereGeometry(rs * .12, 14, 10); sg.scale(1, 1.7, 1); const m = new TH.Mesh(sg, pod), rr = rs * (.62 + (i % 2) * .14); m.position.set(Math.cos(a) * rr, -hs * (.5 + (i % 3) * .07), Math.sin(a) * rr); m.rotation.z = Math.cos(a) * .25; m.rotation.x = Math.sin(a) * .25; grp.add(m);
      const st = new TH.Mesh(new TH.CylinderGeometry(rs * .012, rs * .02, rs * .2, 5), mat); st.position.set(m.position.x, m.position.y + rs * .24, m.position.z); grp.add(st); }
  } catch (e) { console.warn("nest", e); } return g; }
{ const b0 = buildMonster; buildMonster = function (k, part) { const g = b0.apply(this, arguments); try { if (k === "swasp" && part === "nest") return snMenace(g); } catch (e) {} return g; }; }
setTimeout(() => { try { delete MMERGE.snest; } catch (e) {} }, 0);
