"""v1256 THE CUBE QUEEN, BREADCRUMBS (owner-approved section 8, live): the last three, all art or text, no new voice.
1) During a Battle for the Cube, once every 47 minutes, the Cube's lattice draws a woman's crowned silhouette around itself for about
   seven seconds, faint and slow, in the Cube's own green circuitry. Nothing names it.
2) During Cube Devastation, when the Advisor speaks, her portrait flickers for two frames to a geometric shape (once every 20 minutes).
3) The Last Eclipse (a_2) shows "An older copy" from day 7 together, identical but for its last line: "I'll be the one counting."
   Written only (the copy's audio is not read aloud)."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1256;", s); assert k == 1

# 3) the older copy
rep('<p><b>${ADV}</b>${esc(E.adv)}</p></div>',
    '<p><b>${ADV}</b>${esc(E.adv)}</p></div>${id === "a_2" && (S.bondDays || 1) >= 7 ? `<div class="arold" style="margin:10px 2px 4px;padding:9px 12px;border:1px dashed rgba(190,170,130,.28);border-radius:8px;opacity:.78"><small style="display:block;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(214,196,150,.6);margin-bottom:4px">An older copy of this record</small><p style="margin:0;font-size:12.5px;font-style:italic;color:rgba(214,222,238,.72)">“Remember this the next time a Warden falls and the whole galaxy cheers. I\'ll be the one counting.”</p></div>` : ""}')

# 1) the lattice silhouette, beside the strike beam in cubeLiveFx
rep("  // the strike beam on the designated homeworld\n  const cs = cubeStrike(T);",
    "  try { qlSil(W, X, ph, T, c, lite); } catch (e) {} /* v1256 */\n  // the strike beam on the designated homeworld\n  const cs = cubeStrike(T);")

JS = r'''
/* ---------- v1256 THE CUBE QUEEN, BREADCRUMBS (owner-approved, live): the lattice draws her once in a while during the Battle for the
   Cube; her portrait flickers to geometry during Cube Devastation. Nothing names her. ---------- */
function qlSilTex() { return texCanvas(256, 512, x => {
  const path = () => { x.beginPath(); x.moveTo(128, 34);
    for (const [a, b] of [[112, 52], [100, 22], [104, 58], [90, 40], [96, 66]]) x.lineTo(a, b); // the crown, left
    x.quadraticCurveTo(92, 92, 104, 112); x.lineTo(110, 128); x.lineTo(70, 140); x.quadraticCurveTo(48, 146, 46, 170); // neck, shoulder plate
    x.lineTo(54, 236); x.lineTo(78, 214); x.lineTo(92, 262); x.quadraticCurveTo(84, 300, 70, 360); x.quadraticCurveTo(48, 440, 30, 500); // arm, waist, gown
    x.lineTo(226, 500); x.quadraticCurveTo(208, 440, 186, 360); x.quadraticCurveTo(172, 300, 164, 262); x.lineTo(178, 214); x.lineTo(202, 236);
    x.lineTo(210, 170); x.quadraticCurveTo(208, 146, 186, 140); x.lineTo(146, 128); x.lineTo(152, 112); x.quadraticCurveTo(164, 92, 160, 66);
    for (const [a, b] of [[166, 40], [152, 58], [156, 22], [144, 52]]) x.lineTo(a, b); x.closePath(); };
  x.save(); path(); x.clip(); x.strokeStyle = "rgba(150,255,180,.6)"; x.lineWidth = 2.4;
  for (let i = -512; i < 768; i += 20) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 512, 512); x.stroke(); x.beginPath(); x.moveTo(i + 512, 0); x.lineTo(i, 512); x.stroke(); }
  x.fillStyle = "rgba(200,255,215,.8)"; for (let yy = 10; yy < 512; yy += 20) for (let xx = (yy / 20 | 0) % 2 ? 10 : 0; xx < 256; xx += 20) x.fillRect(xx - 2, yy - 2, 4, 4); x.restore();
  path(); x.strokeStyle = "rgba(170,255,195,.95)"; x.lineWidth = 5; x.stroke(); }); }
function qlSil(W, X, ph, T, c, lite) {
  const per = 2820000, off = hash("ql" + evWeek(T)) % per, k = ph.i >= 1 && ph.i <= 5 ? ((T - ph.t0 + off) % per) / 7000 : 9;
  if (k >= 1 || lite) { if (X.sil) X.sil.visible = false; return; }
  if (!X.sil) { X.sil = new TH.Sprite(new TH.SpriteMaterial({ map: qlSilTex(), color: 0x7dffa0, transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false }));
    X.sil.renderOrder = 5; W.nexus.add(X.sil); X.silH = clamp((W.nexus.scale.x || 6) * 18, 40, 180); }
  const e = Math.sin(k * Math.PI); X.sil.visible = true; const ns = W.nexus.scale.x || 1; X.sil.position.set(0, X.silH * .08 / ns, 0); X.sil.scale.set(X.silH * .5 / ns, X.silH / ns, 1);
  X.sil.material.opacity = e * e * .5 * (.85 + .15 * Math.sin(T * .004)); }
const QL_GEO = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="none" stroke="#9cffb8" stroke-width="1.6"><path d="M50 10 88 30 88 70 50 90 12 70 12 30Z"/><path d="M50 10 50 50 88 70M50 50 12 70M12 30 50 50 88 30" opacity=".8"/><path d="M31 20 69 40 69 80M69 20 31 40 31 80M12 50 50 70 88 50" opacity=".45"/></g><circle cx="50" cy="50" r="3" fill="#d8ffe4"/></svg>');
setTimeout(() => { const ah = advHolo; advHolo = function (line) { const r = ah.apply(this, arguments); try {
    const T = now(); if (G.holoCur === line && typeof dvNow === "function" && dvNow(T) && T - (G.qlGeoT || 0) > 1200000) { G.qlGeoT = T;
      setTimeout(() => { const im = document.querySelector("#advh .advimg"); if (!im) return; const b = im.getBoundingClientRect(); if (b.width < 8) return;
        const d = document.createElement("div"); d.style.cssText = `position:fixed;left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px;z-index:9999;pointer-events:none;background:#050b0a url("${QL_GEO}") center/72% no-repeat;border-radius:${getComputedStyle(im).borderRadius}`;
        document.body.appendChild(d); setTimeout(() => d.remove(), 66); }, 2400); }
  } catch (e) {} return r; }; }, 0);
'''
anchor = "/* ---------- v1252 THE CUBE QUEEN, BREADCRUMBS"
rep(anchor, JS.strip("\n") + "\n" + anchor)
open(p, "w").write(s); print("p1256 ok")
