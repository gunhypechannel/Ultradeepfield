/* ---------- v890 the Nullbreaker after the owner's painting (tools/art_src/hc/nullbreaker.webp): its card art, its re-sculpted hull,
   and its Titan inspection (3D viewer, the Null Lance and its arrival). ---------- */
TITAN_INFO.nullbreaker = { tag: "The Concord's answer to the Choir · heart-forged lance", ab: "Null Lance", role: "Choir-killer, heavy line breaker",
  adv: ["Hits the Hollow Choir 60% harder", "Null Lance: the Sovereign Heart drives a beam of gold light through the line", "Heavy hull and shields; needs no Titan Cores"],
  weak: ["Only one blueprint exists: the Heart from the Choir Sovereign", "No fighter screen: bombers and swarms get close", "Slow to turn its spear"],
  more: ["The Sovereign Heart in its eclipse ring", "Null Lance down the spear", "Scythe-thorn armour along both flanks", "Ribbed gold core vents", "Violet Choir engines"],
  seq: [[0, "The Sovereign Heart flares in its ring"], [1.0, "The eclipse opens round it"], [2.0, "Gold light runs down the spine to the prow"], [3.0, "The lance gathers at the spear's point"], [3.8, "The Null Lance fires"], [5.2, "Where it struck, the dark goes out"]],
  arrive: "Slides out of a black eclipse, the heart burning gold in its crown" };
Object.assign(TADV.built, { nullbreaker: ["The Nullbreaker is out of the dock, Commander. The Sovereign's heart is beating in its crown, and this time it's on our side.", "Nullbreaker commissioned. The engineers swear the heart turned to look at them."] });
Object.assign(TADV.battle, { nullbreaker: ["The Nullbreaker is on the line. Point the spear, Commander.", "Nullbreaker on the field. Let the heart do the talking."] });
Object.assign(TADV.foe, { nullbreaker: "Commander, they've built a Nullbreaker. Keep bombers on it and don't stand in front of that spear." });
ADV_NEWS.x_t3_nullbreaker = "The Nullbreaker. That gold in its crown is the Sovereign's own heart, Commander. I keep expecting it to sing.";
function nbT3(V, t, ab, ar, Q) { const sh = V.ship, ud = sh.userData, EY = [-1.74, .84, 0], TIP = 3.72;
  /* the sculpted hull is fetched the first time it's needed: once it's in, rebuild the view with it */
  if (!V.nbOk) { if (HC_GEO.nullbreaker) { V.nbOk = 1; if (!(ud.eng && ud.eng.length > 1)) { setTimeout(() => { if (G.t3 === V) { t3Free(); t3Start(); } }, 0); return; } } else hcSculptLoad("nullbreaker"); }
  const spr = (c, o, keep) => { const s = new TH.Sprite(new TH.SpriteMaterial({ map: V.gt, color: c, transparent: true, opacity: o, blending: TH.AdditiveBlending, depthWrite: false })); sh.add(s); if (!keep) V.extra.push(s); return s; };
  if (!ud.nbH) { ud.nbH = spr(0xffd890, .8, 1); ud.nbH.position.set(...EY); }
  const flare = ab < 0 ? 0 : ab < 1 ? ab : ab < 5.4 ? 1 : Math.max(0, 1 - (ab - 5.4) / .8); ud.nbH.scale.setScalar(.9 + .12 * Math.sin(t * .0018) + flare * 1.6); ud.nbH.material.opacity = .7 + .3 * flare;
  if (ab >= 0) { if (!Q.ring) { Q.ring = new TH.Mesh(new TH.TorusGeometry(.62, .035, 8, 64), new TH.MeshBasicMaterial({ color: 0xffc060, transparent: true, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); Q.ring.rotation.y = Math.PI / 2; Q.ring.position.set(...EY); sh.add(Q.ring); V.extra.push(Q.ring);
      Q.run = spr(0xffe0a0, 0); Q.chg = spr(0xfff2c8, 0); Q.mf = spr(0xffffff, 0); }
    const op = ab < 1 ? 0 : Math.min(1, (ab - 1) / .8); Q.ring.scale.setScalar(1 + op * .5 + .04 * Math.sin(t * .01)); Q.ring.material.opacity = op * (ab > 5.4 ? Math.max(0, 1 - (ab - 5.4) / .8) : 1);
    const ru = ab >= 2 && ab < 3 ? ab - 2 : -1; Q.run.material.opacity = ru < 0 ? 0 : .9; if (ru >= 0) { Q.run.position.set(EY[0] + (TIP - EY[0]) * ru, EY[1] * (1 - ru), 0); Q.run.scale.setScalar(.7); }
    const cg = ab >= 3 && ab < 3.8 ? (ab - 3) / .8 : ab >= 3.8 && ab < 5.2 ? 1 : 0; Q.chg.position.set(TIP + .1, 0, 0); Q.chg.scale.setScalar(.3 + cg * 1.8); Q.chg.material.opacity = cg;
    if (ab >= 3.8 && ab < 5.2) { if (!Q.beam) { const mb = (r, c, o) => { const m = new TH.Mesh(new TH.CylinderGeometry(r, r, 1, 18, 1, true), new TH.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); m.rotation.z = Math.PI / 2; sh.add(m); V.extra.push(m); return m; };
        Q.beam = mb(.12, 0xfff6e0, 1); Q.sheath = mb(.34, 0xb070ff, .45); }
      const u = (ab - 3.8) / 1.4, Lb = 50, fl = 1 - Math.max(0, u - .75) / .25, wb = 1 + .3 * Math.sin(t * .05); for (const [m, o] of [[Q.beam, 1], [Q.sheath, .45]]) { m.scale.set(wb, Lb * Math.min(1, u * 6), wb); m.position.set(TIP + Lb * Math.min(1, u * 6) / 2, 0, 0); m.material.opacity = o * fl; }
      Q.mf.position.set(TIP + .1, 0, 0); Q.mf.scale.setScalar(1.6 + Math.random()); Q.mf.material.opacity = fl; }
    else if (Q.beam) { Q.beam.visible = Q.sheath.visible = false; Q.mf.material.opacity = 0; } }
  if (ar >= 0) { if (!Q.ecl) { const tx = texCanvas(256, 256, (x, W, H) => { const g = x.createRadialGradient(W / 2, H / 2, W * .3, W / 2, H / 2, W * .5); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(.62, "rgba(0,0,0,1)"); g.addColorStop(.72, "rgba(255,190,90,1)"); g.addColorStop(.8, "rgba(160,80,255,.55)"); g.addColorStop(1, "rgba(60,20,120,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); });
      Q.ecl = new TH.Sprite(new TH.SpriteMaterial({ map: tx, transparent: true, depthWrite: false })); V.sc.add(Q.ecl); V.extra.push(Q.ecl); sh.userData.p0x = sh.position.x; }
    const u = clamp(ar / 4, 0, 1), e = 1 - Math.pow(1 - u, 3); Q.ecl.position.set(-7, 0, 0); Q.ecl.scale.setScalar(V.R0 * 1.4 * Math.min(1, ar * 1.2) * (ar < 4 ? 1 : Math.max(0, 1 - (ar - 4) / 1.2)) + .001); sh.position.x = sh.userData.p0x - 15 * (1 - e); } }
/* fetch the hull early for anyone who has the blueprint or the ship, so battles and the Shipyard draw the real one */
setInterval(() => { try { if (typeof S !== "undefined" && S && ((S.bpU && S.bpU.nullbreaker) || (S.ships && S.ships.nullbreaker))) hcSculptLoad("nullbreaker"); } catch (e) {} }, 8000);
