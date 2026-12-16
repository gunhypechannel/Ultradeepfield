"""v1218 A HELD SEAL LEAVES ITS MARK (owner: "Victory marks on the map").
Since v574 a cracked seal scars the map for a year (FIN_SCAR); a held one left nothing. Now each chapter finale the galaxy held leaves a
seal sigil at the place it was fought (finP1: the boss's ground, the super boss's station): engraved gold rings with ten rune marks and
the chapter's numeral, lying flat in space, turning once every four minutes at a steady brightness (no pulsing, no growing). It stays as
long as a scar would (until that chapter's finale comes round again, FIN_YEAR) and is hidden while that chapter's own event is on. The
owner's Map Lab preview (G.labMap.scars) shows every sigil too. GAME_V 1218."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1218;", s); assert k == 1

JS = r'''
/* ---------- v1218 the seal sigils: where the galaxy held a seal, the map remembers ---------- */
const HSIG_TEX = {};
function hsigTex(ch, col) { const key = ch + col; if (HSIG_TEX[key]) return HSIG_TEX[key]; const N = 512, c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"), R = N / 2; x.translate(R, R); x.lineCap = "round";
  const ring = (r, w, a) => { x.globalAlpha = a; x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); };
  x.strokeStyle = "#ffd98a"; x.shadowColor = "rgba(255,200,110,.85)"; x.shadowBlur = 10;
  ring(R * .94, 3, .9); ring(R * .88, 1.4, .7); ring(R * .62, 2.4, .85); ring(R * .56, 1, .55);
  for (let i = 0; i < 120; i++) { const a = i / 120 * TAU, l = i % 12 === 0 ? .1 : i % 3 === 0 ? .045 : .022; x.globalAlpha = i % 12 === 0 ? .95 : .55; x.lineWidth = i % 12 === 0 ? 2.6 : 1.2; x.beginPath(); x.moveTo(Math.cos(a) * R * .88, Math.sin(a) * R * .88); x.lineTo(Math.cos(a) * R * (.88 - l), Math.sin(a) * R * (.88 - l)); x.stroke(); }
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, cx = Math.cos(a) * R * .75, cy = Math.sin(a) * R * .75; x.save(); x.translate(cx, cy); x.rotate(a + Math.PI / 2); x.globalAlpha = .9; x.lineWidth = 2.2;
    x.beginPath(); const k = i % 4; if (k === 0) { x.moveTo(0, -14); x.lineTo(0, 14); x.moveTo(-9, -5); x.lineTo(9, 5); } else if (k === 1) { x.arc(0, 0, 9, 0, TAU); x.moveTo(0, -15); x.lineTo(0, -9); } else if (k === 2) { x.moveTo(-10, 10); x.lineTo(0, -12); x.lineTo(10, 10); x.moveTo(-5, 2); x.lineTo(5, 2); } else { x.moveTo(-9, -9); x.lineTo(9, 9); x.moveTo(9, -9); x.lineTo(-9, 9); x.moveTo(0, -13); x.lineTo(0, 13); } x.stroke(); x.restore(); }
  x.globalAlpha = 1; x.shadowBlur = 16; x.shadowColor = col; x.fillStyle = "#fff4d6"; x.font = `700 ${Math.round(R * .42)}px Cinzel, Georgia, serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText((SEAL_RN[ch - 1] || ""), 0, R * .03);
  const t = new TH.CanvasTexture(c); t.anisotropy = 4; return (HSIG_TEX[key] = t); }
function finHeldMarks(W, t, T) { W.finHeld = W.finHeld || {}; const F = finNow(T), lab = G.labMap && performance.now() < G.labMap.until ? G.labMap : null, all = lab && lab.scars;
  for (const k of finKeys()) { const D = FIN_EV[k]; let s0 = null, on = false; try { s0 = finLast(k, T); if (all && s0 == null) s0 = Math.floor(T / WEEK) * WEEK; on = s0 != null && !(F && F.k === k) && (all || (T - s0 < FIN_YEAR && finOutcome(k, s0, T) === "held")); } catch (e) { on = false; }
    const Y = W.finHeld[k]; if (!on || (Y && Y.s0 !== s0)) { if (Y) { W.scene.remove(Y.m); Y.m.geometry.dispose(); Y.m.material.dispose(); delete W.finHeld[k]; } if (!on) continue; }
    let Z = W.finHeld[k]; if (!Z) { let P = null; try { P = finP1(k, s0); } catch (e) {} if (k === "dv" && W.nexus) P = W.nexus.position; if (!P || !isFinite(P.x) || !isFinite(P.z)) { W.finHeld[k] = { s0, m: new TH.Mesh(new TH.PlaneGeometry(1, 1), new TH.MeshBasicMaterial({ visible: false })) }; continue; }
      const m = new TH.Mesh(new TH.PlaneGeometry(1, 1), new TH.MeshBasicMaterial({ map: hsigTex(D.ch, D.col || "#ffd27a"), transparent: true, opacity: .62, blending: TH.AdditiveBlending, depthWrite: false, side: TH.DoubleSide, toneMapped: false }));
      m.rotation.x = -Math.PI / 2; m.position.set(P.x, (P.y || 0) + 3, P.z); m.scale.setScalar(D.typ === "sb" ? 70 : 56); m.renderOrder = 2; W.scene.add(m); Z = W.finHeld[k] = { s0, m }; }
    if (Z.m.material.map) Z.m.rotation.z = t * (TAU / 240000); /* one slow turn in four minutes */ } }
{ const f0 = finScars; finScars = function (W, t, T) { f0.apply(this, arguments); try { finHeldMarks(W, t, T); } catch (e) {} }; }
'''
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, JS + mk)
open(p, "w").write(s); print("p1218 ok")
