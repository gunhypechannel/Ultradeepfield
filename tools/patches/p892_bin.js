/* ---------- v892 the Rim Lanterns (owner: the five binary suns off the edge of the map should be part of the map and the story, and as
   beautiful as the twelve Great Stars). Each sun is now a full Great-Star body: a churning surface, coronas, rays, prominence loops with
   matter running along them, and eruptions. They have names and a story, a card when tapped, a place in the Finder, and they are the
   first lights the Hollow Choir puts out; they come back at the Last Light. ---------- */
let BIN_V = null; const BIN_U = { value: 0 }, BIN_DEF = [
  { n: "Hesper and Vael", s: "a gold sun pouring fire into a blue one", d: "The oldest of the Lanterns. Pilots on the Rim navigate by them: when you can see the gold and the blue together, you're facing home." },
  { n: "The Forge Twins", s: "a white sun and a furious red one", d: "The red twin is tearing its sister apart, very slowly, and has been for a billion years. The old shipwrights swore their best hulls were tempered in its light." },
  { n: "Iselle's Mirror", s: "two blue-white suns, almost alike", d: "Two suns so alike the first charts drew them as one star seen twice. The Architects' wall-script names them a single word: 'reflection'." },
  { n: "The Ember Pair", s: "an orange sun and a gold one", d: "The warmest light on the Rim. Every Concord colony ship that crossed the edge passed between them, and their captains still toast the Ember Pair before a long jump." },
  { n: "Nhal and Sora", s: "a violet sun feeding a teal one", d: "The strangest pair. Their stream of fire runs the wrong way round, against their orbit, and nobody has ever explained why. The Choir's scouts were first seen in their light." } ];
const BIN_LORE = "Five pairs of suns burn just beyond the galaxy's edge. The old charts call them the Rim Lanterns and say the Architects hung them there, so that anything coming home out of the dark would know where the light begins. When the Hollow Choir comes, they are the first lights it puts out.";
function binPal(col) { const c = new TH.Color(col), hx = x => "#" + x.getHexString(); return [hx(c.clone().multiplyScalar(.32)), hx(c), hx(c.clone().lerp(new TH.Color(0xffffff), .72))]; }
function binRemaster(s, col, rad, additive, i, j) { try { const B = gsBody({ additive }, BIN_U, rad, binPal(col), { sd: 60 + i * 2 + j, loops: j ? 4 : 6, rk: .32, f: 3 }); s.add(B.g); B.g.traverse(o => { o.userData.gsSkip = 1; }); s.userData.B = B;
  s.children[0].visible = false; s.userData.c.material.opacity *= .45; s.userData.f.material.opacity *= .7; } catch (e) { console.warn("lantern", e); } }
function binTick(W, b, t) { const k = b.gdk == null ? 1 : b.gdk, dt = Math.min(100, t - (b.lt || t)); b.lt = t; BIN_U.value = t * .001; const cp = W.camera.position;
  for (const st of [b.big, b.small]) { const B = st.userData.B; if (!B) continue; st.getWorldPosition(BIN_V || (BIN_V = new TH.Vector3())); const near = cp.distanceTo(BIN_V) < B.R * 30 + 160;
    gsBodyTick(B, t, dt, near && k > .5, false); if (k < 1) { B.g.scale.setScalar(Math.max(.02, .35 + .65 * k)); for (const c of B.cor) c.material.opacity *= k; B.rays.material.opacity *= k; } else B.g.scale.setScalar(1); } }
/* where each pair stands in the Choir's story: burning, dimming, gone dark, relit */
function binState(i, T) { T = T || now(); const D = typeof galDarkT === "function" ? galDarkT(T) : 0, k = clamp((.3 + i * .11 - D) / .06, 0, 1);
  if (k <= 0) return ["dark", "◌ Gone dark: the Choir put it out"]; if (k < 1 || (D > 0 && .3 + i * .11 - D < .15)) return ["dim", "◐ Dimming: the Choir is near"];
  return typeof awLit === "function" && awLit(T) ? ["lit", "✦ Relit at the Last Light"] : ["lit", "✦ Burning"]; }
function binHits(W, proj, cp, k, lbl, hits) { (W.binaries || []).forEach((b, i) => { if (!b.grp.visible) return; const s = proj(b.grp.position); if (!s) return; const D = BIN_DEF[i], dd = cp.distanceTo(b.grp.position), sr = b.sep * .6 / dd * k;
  hits.push({ bin: i, x: s[0], y: s[1], sr: Math.max(sr, 16) }); lbl(-sr - 3, `✧ ${D.n}`, s[0], s[1] + Math.max(sr, 10) + 14, "#ffe9c0"); }); }
function shBinSun() { const i = +sheet.i, D = BIN_DEF[i]; if (!D) return ""; const [stK, stT] = binState(i);
  return `<div class="hd"><div><div class="chapter" style="color:#ffe9c0">The Rim Lanterns</div><h2>✧ ${esc(D.n)}</h2><p class="note">${esc(D.s)}, beyond the galaxy's edge</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <div class="binst ${stK}">${esc(stT)}</div><p>${esc(D.d)}</p><p class="note">${esc(BIN_LORE)}</p>
    <button class="btn amber wide" data-act="binGo" data-i="${i}">◎ Look at it</button>`; }
function binGo(i) { const b = G3 && (G3.binaries || [])[i]; if (!b) return; closeSheet(); G3.cam.follow = null; G3.cam.followFleet = null; const p = b.grp.position; G3.cam.goal = { tx: p.x, ty: p.y, tz: p.z, dist: b.sep * 9 }; }
