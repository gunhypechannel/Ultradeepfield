"""v1217 THE LOCKER'S FLAGSHIP, IN 3D (owner: "Locker: 3D flagship centre").
The Flagship and Gear sections of the Locker open with your own flagship, the real 3D model in its faction plating and hull finish,
turning slowly under the studio lights (one turn in 90 s). It is drawn with the picture studio the game already keeps for ship art (its
shaders are compiled when the flagship's battle picture is made), so it opens no new WebGL context: each frame the model is added to the
studio scene, rendered at the stage's size and copied out, then taken away again. The camera distance is fixed from the hull's length, so
the ship never seems to grow or shrink as it turns. 30 frames a second at most, only while the stage is on screen and the app is visible;
the model is freed when the Locker closes. Weaker Android phones (WEAK) show the still flagship picture instead. GAME_V 1217."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1217;", s); assert k == 1

JS = r'''
/* ---------- v1217 the Locker's flagship: the 3D model turning slowly, drawn with the ship-art studio ---------- */
const LKFS = { m: null, acc: "", raf: 0, last: 0 };
function lkfsFree() { const L = LKFS.m; LKFS.m = null; LKFS.acc = ""; if (!L) return; try { const S = studio(); if (S) S.scene.remove(L.grp); L.ship.traverse(o => { if (o.geometry && !L.ship.userData.glb && !L.ship.userData.keepGeo) o.geometry.dispose(); if (o.isSprite) o.material.dispose(); }); } catch (e) {} }
function lkfsModel() { const S = studio(); if (!S) return null; const acc = hullAccK("flagship", iaAcc()); if (LKFS.m && LKFS.acc === acc) return LKFS.m; lkfsFree();
  try { let fin = null, a2 = acc; const mh = /~h([a-z.]+)/.exec(acc); if (mh) { fin = finSplit(mh[1])[0] ? mh[1] : null; a2 = acc.replace(mh[0], ""); }
    let M = shipMats(a2); const F2 = flagMats(M.fac, 2.9); M = Object.assign(Object.create(M), F2); Object.defineProperty(M, "fac", { value: Object.getPrototypeOf(M).fac });
    const ship = glbShip("flagship") || buildShip("flagship", M); if (fin) hullFinish(ship, fin, "flagship"); const FG = M.neon.color;
    const gw = S.glowW || (S.glowW = glowTex("255,255,255", 1)), gl = S.glowT || (S.glowT = glowTex("150,215,255", 1)), gc = [new TH.Color(0xffffff).lerp(FG, .5), FG];
    for (const [x, y, z, rr, c, a] of ship.userData.glow || []) { const sp = new TH.Sprite(new TH.SpriteMaterial({ map: gw, color: c || FG, opacity: a * .32, transparent: true, blending: TH.AdditiveBlending, depthWrite: false })); sp.position.set(x, y, z); sp.scale.setScalar(rr * .8); ship.add(sp); }
    for (const [x, y, z, rr] of ship.userData.eng || []) for (const [d, sc, c] of [[.05, 5, gc[0]], [.5, 3.2, gc[1]]]) { const sp = new TH.Sprite(new TH.SpriteMaterial({ map: gl, color: c, transparent: true, blending: TH.AdditiveBlending, depthWrite: false })); sp.position.set(x - rr * d * 2, y, z); sp.scale.setScalar(rr * sc * .62); ship.add(sp); }
    const fxs = []; ship.traverse(c => { if (c.userData && c.userData.fx) fxs.push([c, c.parent]); }); fxs.forEach(([c, p]) => p.remove(c));
    ship.updateMatrixWorld(true); const bb = new TH.Box3(); ship.traverse(o => { if (o.isMesh && o.geometry) bb.expandByObject(o); }); if (bb.isEmpty()) bb.setFromObject(ship); /* the hull, not its halos */
    const size = bb.getSize(new TH.Vector3()), ctr = bb.getCenter(new TH.Vector3()); ship.position.sub(ctr); fxs.forEach(([c, p]) => { if (c.userData.fx !== 2) p.add(c); });
    const grp = new TH.Group(); grp.add(ship); const lights = [new TH.DirectionalLight(FG, 6), new TH.DirectionalLight(FG, 1.6), new TH.DirectionalLight(0xffffff, .9)];
    lights[0].position.set(-3, -1.5, -5); lights[1].position.set(4, -4, 1); lights[2].position.set(1.5, 7, 3.5);
    LKFS.acc = acc; return (LKFS.m = { ship, grp, lights, span: Math.max(size.x, size.z), hy: size.y, FG }); } catch (e) { return null; } }
const LKFS_TURN = 2 * Math.PI / 90000; /* one slow turn in 90 s */
function lkfsDraw(cv, t) { const S = studio(), L = lkfsModel(); if (!S || !L) return false; const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return true;
  const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  S.renderer.setSize(W, H, false); S.camera.aspect = W / H; const fv = S.camera.fov * Math.PI / 360, fit = Math.max(L.span * .5 / (Math.tan(fv) * W / H), L.hy * 1.25 / Math.tan(fv));
  const dir = new TH.Vector3(.34, .42, 1).normalize(); S.camera.position.copy(dir.multiplyScalar(fit * .94)); S.camera.lookAt(0, 0, 0); S.camera.updateProjectionMatrix();
  L.grp.rotation.y = -.55 + t * LKFS_TURN; S.scene.add(L.grp); for (const l of L.lights) S.scene.add(l);
  const ex0 = S.renderer.toneMappingExposure; S.renderer.toneMappingExposure = .72; try { S.renderer.render(S.scene, S.camera); } catch (e) {} S.renderer.toneMappingExposure = ex0; S.scene.remove(L.grp); for (const l of L.lights) S.scene.remove(l);
  const x = cv.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); const c = L.FG, rgb = `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`;
  x.fillStyle = "#03060e"; x.fillRect(0, 0, W, H); const g = x.createRadialGradient(W * .5, H * .58, 0, W * .5, H * .58, Math.max(W, H) * .62); g.addColorStop(0, `rgba(${rgb},.16)`); g.addColorStop(1, "rgba(3,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  if (!LKFS.st) { LKFS.st = []; for (let i = 0; i < 80; i++) LKFS.st.push([iaRnd(i * 3.7), iaRnd(i * 9.1), .25 + iaRnd(i * 1.9) * .75]); }
  for (const [sx, sy, a] of LKFS.st) { x.globalAlpha = a * .55; x.fillStyle = "#cfe0ff"; x.fillRect(sx * W, sy * H, dp, dp); } x.globalAlpha = 1;
  x.drawImage(S.cv, 0, 0, W, H); return true; }
function lkfsStill(cv) { const r = cv.getBoundingClientRect(); if (!r.width) return; const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); cv.width = W; cv.height = H;
  const x = cv.getContext("2d"), art = shipArtSoon("flagship", iaAcc(), "side"); x.fillStyle = "#03060e"; x.fillRect(0, 0, W, H); if (!art) { setTimeout(() => cv.isConnected && lkfsStill(cv), 800); return; } const L0 = Math.min(W * .42, H * .9); x.drawImage(art, W / 2 - L0, H / 2 - L0 / 2, L0 * 2, L0); }
function lkfsMount() { const cv = document.querySelector("canvas[data-lkfs]"); if (!cv || cv._lkfs) return; cv._lkfs = 1; if (WEAK || !studio()) { lkfsStill(cv); return; }
  const loop = t => { if (!cv.isConnected) { LKFS.raf = 0; lkfsFree(); return; } LKFS.raf = requestAnimationFrame(loop); if (document.hidden || t - LKFS.last < 32) return; LKFS.last = t; if (!lkfsDraw(cv, t)) { cancelAnimationFrame(LKFS.raf); LKFS.raf = 0; lkfsStill(cv); } };
  if (LKFS.raf) cancelAnimationFrame(LKFS.raf); LKFS.raf = requestAnimationFrame(loop); }
function lkfsHTML() { let nm = "Your flagship", sub = ""; try { const fac = playerFac(G.me), f = fsOf(); nm = `${(FS_FAC[fac] || ["Union"])[0]} flagship`; sub = fsBuilt() ? `Lv.${f.lv}` : "Not commissioned yet: build it at the Flagship Dock"; } catch (e) {}
  return `<div class="lkfs"><canvas data-lkfs aria-label="${esc(nm)}, turning slowly"></canvas><div class="lkfsn"><b>${esc(nm)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</div></div>`; }
{ const h0 = lkHead; lkHead = function () { const h = h0.apply(this, arguments); try { const S0 = lkSecs(), [ca] = lkCur(), k = S0[ca] && S0[ca][0]; if (k === "ship" || k === "gear") return h + lkfsHTML(); } catch (e) {} return h; }; }
{ const d0 = lkDecor; lkDecor = function () { d0.apply(this, arguments); try { lkfsMount(); } catch (e) {} }; }
'''
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, JS + mk)
rep("#chr .fmdev.on{opacity:1}", "#chr .fmdev.on{opacity:1}\n.lkfs{position:relative;margin:8px 0 2px;border-radius:14px;overflow:hidden;border:1px solid rgba(160,200,255,.18);background:#03060e;width:100%;aspect-ratio:2.3/1;max-height:250px}.lkfs canvas{display:block;width:100%;height:100%}.lkfsn{position:absolute;left:12px;bottom:9px;display:flex;flex-direction:column;gap:1px;pointer-events:none;text-shadow:0 1px 6px #000}.lkfsn b{font:700 14px var(--f-display);letter-spacing:.02em}.lkfsn small{font-size:11px;opacity:.75}")
open(p, "w").write(s); print("p1217 ok")
