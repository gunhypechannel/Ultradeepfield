"""v1164 DEPTHS VANITY, part two (owner: "need more avatar vanity", "build it all").
* Chat bubbles: commanders who wear a Pyramid Depths rank title get that rank's bubble in chat (bronze Delver to the gilded, cyan-edged
  Vaultkeeper's Heir), seen by everyone, since the title is already on their public card.
* The Depths Standard: from rank Delver, a banner in your rank's colours flies from your HQ on the base, woven texture and the Depths sigil,
  moving slowly in the wind (no size changes). It follows your deepest rank.
* The Exchange ticker carries the Depths: this week's reseal and the galaxy's Signature count.
GAME_V 1164."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1164;", s); assert k == 1
rep('<div class="cm${mine ? " me" : ""}${ment ? " ment" : ""}', '<div class="cm${mine ? " me" : ""}${pydBub(m.u)}${ment ? " ment" : ""}')
JS = r'''
/* ---------- v1164 Depths chat bubbles, the HQ standard, the ticker ---------- */
function pydBub(u) { try { const t = u === G.me ? S.vpTitle : (G.players[u] || {}).ttl; if (!t) return ""; const i = PYD_RANK.findIndex(R => R[1] === t); return i >= 0 ? ` cbub-d${i + 1}` : ""; } catch (e) { return ""; } }
const PSTD = { g: null, k: null, cloth: null, base: null };
function pydStdRank() { const b = S ? S.depBest || 0 : 0; let r = 0; PYD_RANK.forEach((R, i) => { if (b >= R[0]) r = i + 1; }); return r; }
function pydStdTex(r) { const R = PYD_RANK[r - 1];
  return texCanvas(256, 384, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, R[3]); g.addColorStop(1, "#0a0806"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const rr = rnd(77 + r); x.globalAlpha = .16; for (let y = 0; y < h; y += 3) { x.fillStyle = rr() < .5 ? "#000" : "#fff"; x.fillRect(0, y, w, 1); } for (let X = 0; X < w; X += 3) { x.fillStyle = rr() < .5 ? "#000" : "#fff"; x.fillRect(X, 0, 1, h); } x.globalAlpha = 1;
    x.strokeStyle = R[2]; x.lineWidth = 10; x.strokeRect(12, 12, w - 24, h - 60); x.lineWidth = 3; x.strokeRect(26, 26, w - 52, h - 88);
    x.fillStyle = R[2]; x.beginPath(); x.moveTo(w / 2 - 62, 110); x.lineTo(w / 2 + 62, 110); x.lineTo(w / 2, 230); x.closePath(); x.fill();
    x.fillStyle = R[3]; x.beginPath(); x.moveTo(w / 2 - 30, 128); x.lineTo(w / 2 + 30, 128); x.lineTo(w / 2, 186); x.closePath(); x.fill();
    x.fillStyle = R[2]; x.font = "bold 24px Georgia, serif"; x.textAlign = "center"; x.fillText(R[1].toUpperCase(), w / 2, 280);
    for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(i * w / 7, h - 48); x.lineTo((i + .5) * w / 7, h); x.lineTo((i + 1) * w / 7, h - 48); x.closePath(); x.fill(); } }); }
function pydStdFree() { if (!PSTD.g) return; PSTD.g.parent && PSTD.g.parent.remove(PSTD.g); PSTD.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); PSTD.g = null; PSTD.cloth = null; PSTD.k = null; }
function pydStdBuild(W, r) { pydStdFree(); if (!r || !W || !W.hq || !W.scene) return; const box = holBVis(W.hq, new TH.Box3()); if (box.isEmpty()) return;
  const R = PYD_RANK[r - 1], h = box.max.y - box.min.y, ph = Math.max(1.3, Math.min(2.6, h * .4)), g = new TH.Group(); g.name = "pydStd";
  const gold = new TH.MeshStandardMaterial({ color: new TH.Color(R[2]), metalness: .9, roughness: .28, emissive: new TH.Color(R[2]).multiplyScalar(.08) });
  const pole = new TH.Mesh(new TH.CylinderGeometry(.045, .06, ph, 10), gold); pole.position.y = ph / 2; g.add(pole);
  const fin = new TH.Mesh(new TH.OctahedronGeometry(.13, 0), gold); fin.scale.set(1, 1.6, 1); fin.position.y = ph + .16; g.add(fin);
  const bw = ph * .42, bh = ph * .62, geo = new TH.PlaneGeometry(bw, bh, 12, 16); geo.translate(bw / 2 + .05, ph - bh / 2 - .12, 0);
  const cloth = new TH.Mesh(geo, new TH.MeshStandardMaterial({ map: pydStdTex(r), side: TH.DoubleSide, roughness: .78, metalness: .05 })); cloth.castShadow = true; g.add(cloth);
  g.position.set(box.max.x - .25, box.max.y - .05, box.max.z - .25); g.rotation.y = Math.PI / 4; W.scene.add(g);
  PSTD.g = g; PSTD.cloth = cloth; PSTD.base = Float32Array.from(geo.attributes.position.array); PSTD.k = r + ":" + W.hq.uuid; PSTD.bw = bw; }
function pydStdTick(t) { try { const W = typeof C3 !== "undefined" ? C3 : null; if (!W || !W.scene || !S) return; const r = pydStdRank(), k = r + ":" + (W.hq ? W.hq.uuid : "");
    if (!r) { if (PSTD.g) pydStdFree(); return; } if (PSTD.k !== k || (PSTD.g && PSTD.g.parent !== W.scene)) pydStdBuild(W, r);
    const c = PSTD.cloth; if (!c) return; const a = c.geometry.attributes.position, B = PSTD.base, s = t * .001;
    for (let i = 0; i < a.count; i++) { const x = B[i * 3] - .05, u = Math.max(0, x / PSTD.bw); a.array[i * 3 + 2] = B[i * 3 + 2] + Math.sin(x * 3.1 - s * 1.3 + B[i * 3 + 1] * .8) * .09 * u; }
    a.needsUpdate = true; c.geometry.computeVertexNormals(); } catch (e) {} }
{ const o = drawColony; drawColony = function (t) { const r = o.apply(this, arguments); try { pydStdTick(t); } catch (e) {} return r; }; }
{ const t0 = xcTickHTML; xcTickHTML = function () { const h = t0.apply(this, arguments); try { const d = PYD.d, sg = PYD.top ? PYD.top.sigs : null; if (!d) return h; const add = `<span style="--rc:#e8c25a">▼ Pyramid Depths · reseals in ${ftime(Date.parse(d.reseal) - now())}${sg != null ? ` · ${fmt(sg)} Signature${sg === 1 ? "" : "s"} found` : ""}</span>`;
      return h ? h.replace(/(<div style="--dur:[^"]*">)/, "$1" + add) : h; } catch (e) { return h; } }; }
setTimeout(() => { try { pydTop(); } catch (e) {} }, 9000);
document.head.insertAdjacentHTML("beforeend", `<style>
.cm.cbub-d1:not(.me),.cm.cbub-d1.me{border:1px solid rgba(201,138,74,.6);background:linear-gradient(160deg,rgba(90,58,26,.55),rgba(30,20,10,.75)),repeating-linear-gradient(90deg,rgba(201,138,74,.06) 0 1px,transparent 1px 14px)}
.cm.cbub-d2:not(.me),.cm.cbub-d2.me{border:1px solid rgba(207,216,224,.6);background:linear-gradient(160deg,rgba(90,106,122,.5),rgba(20,26,32,.8)),repeating-linear-gradient(90deg,rgba(207,216,224,.06) 0 1px,transparent 1px 14px)}
.cm.cbub-d3:not(.me),.cm.cbub-d3.me{border:1px solid rgba(255,211,106,.7);background:linear-gradient(160deg,rgba(138,90,16,.55),rgba(30,20,6,.82)),repeating-linear-gradient(90deg,rgba(255,211,106,.07) 0 1px,transparent 1px 14px);box-shadow:inset 0 0 12px rgba(255,211,106,.12)}
.cm.cbub-d4:not(.me),.cm.cbub-d4.me{border:1px solid rgba(154,106,255,.7);background:linear-gradient(160deg,rgba(40,24,70,.7),rgba(10,8,14,.9)),repeating-linear-gradient(45deg,rgba(154,106,255,.07) 0 1px,transparent 1px 10px);box-shadow:inset 0 0 12px rgba(154,106,255,.15)}
.cm.cbub-d5:not(.me),.cm.cbub-d5.me{border:1px solid rgba(255,233,168,.85);background:linear-gradient(160deg,rgba(120,96,40,.6),rgba(10,30,34,.88)),repeating-linear-gradient(90deg,rgba(255,233,168,.08) 0 1px,transparent 1px 12px);box-shadow:inset 0 0 14px rgba(63,232,240,.18),0 0 0 1px rgba(63,232,240,.25)}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1164 ok")
