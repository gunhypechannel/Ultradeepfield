/* ---------- v889 the Nullbreaker (owner: "Build it all"): the Concord's answer to the Hollow Choir, a Titan forged round a Sovereign
   Heart Fragment. Its blueprint is the Heart itself, from bringing down the Choir Sovereign; it can't be bought. In battle it hits the
   Choir 60% harder. Its hull is sculpted (tools/sculpt/hc_nb.py -> art/hc/m/nullbreaker.bin). ---------- */
SH.nullbreaker = { n: "Nullbreaker", cls: "Titan", c: { m: 600000, c: 650000, g: 400000 }, atk: 21000, sh: 16000, hull: 150000, cargo: 20000, bs: 2100, fu: 900, dt: "hyper", sz: 1.5, tc: 0, req: { shipyard: 12, hyper: 9, ionT: 9, computer: 10 },
  d: "A Titan the Concord forged round a Sovereign Heart Fragment: Concord steel and black Choir glass grown together, the captured heart burning in an open cage amidships, a null lance down its spine. It hits the Hollow Choir 60% harder. Its blueprint is the Heart itself; it can't be bought." };
RF.nullbreaker = Object.assign({}, RF.harbinger || {});
{ const tg = SHIP_CLASSES.find(g => g.id === "titan"); if (tg && !tg.ships.includes("nullbreaker")) tg.ships.push("nullbreaker"); }
Object.assign(CPROF, { nullbreaker: ["titan", "beam", .28, .08, 2.4, 6] }); Object.assign(DRAWK, { nullbreaker: 2 }); Object.assign(TITAN_LEN, { nullbreaker: 3.0 }); Object.assign(SIDE_LEN, { nullbreaker: 2.1 });
Object.assign(MINI_CLS, { nullbreaker: "x" }); Object.assign(SHOT_COL, { nullbreaker: "#fff2c8" }); Object.assign(CAP2, { nullbreaker: ["beam", 4, "#fff2c8", .24, { hv: 1 }] });
ART.nullbreaker = "art/nullbreaker.webp";
BP.nullbreaker = { c: "heart", need: 1 }; BPC.heart = { n: "Sovereign Heart Fragment", ic: "♦", col: "#fff2c8", src: "Bring down the Choir Sovereign", ch: 0 };
Object.assign(HC_SC, { nullbreaker: { s: .62, eng: [[-2.62, 0, .34, .14], [-2.62, .22, .19, .1], [-2.62, -.22, .19, .1], [-2.62, 0, -.34, .14], [-2.62, .22, -.19, .1], [-2.62, -.22, -.19, .1]] } });
function nbShip() { hcSculptLoad("nullbreaker"); if (HC_GEO.nullbreaker) { const g = hcSculpted("nullbreaker"); g.userData.engCol = [0xc8e6ff, 0x3a8cff]; return g; }
  const C = hcMats(), g = new TH.Group(), b = new TH.Mesh(new TH.ConeGeometry(.6, 6, 6), C.silver); b.rotation.z = -Math.PI / 2; g.add(b); const l = new TH.Mesh(new TH.CylinderGeometry(.08, .08, 5, 8), C.gold); l.rotation.z = Math.PI / 2; l.position.y = .5; g.add(l);
  g.userData.eng = [[-3, 0, 0, .2]]; g.userData.engCol = [0xc8e6ff, 0x3a8cff]; return g; }
/* the blueprint, recovered from the Sovereign's wreck */
function nbHeart() { S.bpc = S.bpc || {}; S.bpU = S.bpU || {}; if (S.bpU.nullbreaker) { S.bpc.heart = (S.bpc.heart || 0) + 1; return; } S.bpU.nullbreaker = 1; dirty();
  setTimeout(() => { try { note("Blueprint unlocked: the Nullbreaker. Your Shipyard can build it now.", "win"); SFX.fanfare && SFX.fanfare(); advHolo("Commander, our engineers have the Sovereign's heart on the bench. It's still warm. They say they can build a ship around it. They're calling it the Nullbreaker.", true); } catch (e) {} }, 2600); }
