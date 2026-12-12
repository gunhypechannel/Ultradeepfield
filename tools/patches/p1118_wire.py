"""v1118 THE WAKING STARS (owner: "at the beginning of season 1 … stars wake up one at a time, part of the omens season … they stay on until
Hollow Choir … the map gradually gets brighter"; "build it all, whatever you think is most logical").
* One Great Star wakes with each omen, Rim to Core in their existing order: Aurelis with Omen 1 on launch day, the Crown of Ash with Omen 12.
  Worked out from the shared omen clock (omenWk), so every device agrees.
* A sleeping star is an ember on the map (small, dim and still) labelled "asleep"; its page says which omen wakes it and when. Its
  guardians sleep with it: nobody can send a fleet to claim it (scouting still works). An alliance that already holds a star keeps it, its
  bonus and its garrison while it sleeps (nothing is taken away).
* When a star wakes, the next time you look at the galaxy it ignites slowly (about nine seconds, never a flash), with a banner and a word
  from the Advisor; a newcomer sees the latest star wake and how many burn.
* The map's own light (the nebulae and the far stars) rises with every burning star, from 60% with none to full with all twelve, and falls
  again as the Hollow Choir's Harvesters drain them (the Choir's existing drain is unchanged: stars stay lit until it comes for them).
GAME_V 1118."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1118;", s); assert k == 1

# claims: a sleeping star can't be fought over (its holders can still station ships)
rep('if (!gsOn()) return home(`${D.n} can\'t be claimed yet. Fleet returning, nothing lost.`);',
    'if (!gsOn()) return home(`${D.n} can\'t be claimed yet. Fleet returning, nothing lost.`); if (!gsAwake(i, f.arrive) && (gsSt(T0).s[i] || {}).al !== S.ally) return home(`${D.n} is still asleep. It wakes with Omen ${i + 1}. Fleet returning, nothing lost.`); /* v1118 */')
rep('if (!S.ally) return toast("Only an alliance can hold a Great Star.", "warn"); if (slotsFull()) return;',
    'if (!S.ally) return toast("Only an alliance can hold a Great Star.", "warn"); if (!gsAwake(i, now()) && (gsSt(now()).s[i] || {}).al !== S.ally) return toast(`${D.n} is still asleep. It wakes with Omen ${i + 1}.`, "warn"); if (slotsFull()) return;')
rep('else if (!S.ally) body = `<p class="note">Only an alliance can hold a Great Star. Join or found one to claim it.</p>`;',
    'else if (!gsAwake(i, T) && !mine) body = gsSleepHTML(i, T); /* v1118 */\n  else if (!S.ally) body = `<p class="note">Only an alliance can hold a Great Star. Join or found one to claim it.</p>`;')
# labels and lists
rep('lbl(-sr - 3, `✦ ${D.n}${ss.al ? ` · [${ss.tag}]` : ""}${storm ? " · ☀ STORM" : ""}`', 'lbl(-sr - 3, `✦ ${D.n}${ss.al ? ` · [${ss.tag}]` : ""}${storm ? " · ☀ STORM" : ""}${gsAwake(i, T) ? "" : " · ☾ asleep"}`')
rep('${gsDark(i, T) ? " · ◌ gone dark" : hvDrain(i, T).on ?', '${!gsAwake(i, T) ? ` · ☾ asleep until Omen ${i + 1}` : gsDark(i, T) ? " · ◌ gone dark" : hvDrain(i, T).on ?')
rep('const state = dk ? "◌ gone dark" : dr && dr.on ?', 'const state = dk ? "◌ gone dark" : !gsAwake(i, T) ? `☾ asleep · Omen ${i + 1}` : dr && dr.on ?')
# the map: embers, the slow ignition, the announcement
rep('    if (near) { for (const [o, sp] of X.spin) o.rotation.y = t * sp; if (X.tick) X.tick(t, dt); }',
    '    try { gsWakeFx(Z, X, i, T, t); } catch (e) {} /* v1118 */\n    if (near) { for (const [o, sp] of X.spin) o.rotation.y = t * sp; if (X.tick) X.tick(t, dt); }')
rep('  const Z = W.gs, dt = Math.min(100, t - (Z.lt || t)), cp = W.camera.position, st = gsSt(T); Z.lt = t;',
    '  const Z = W.gs, dt = Math.min(100, t - (Z.lt || t)), cp = W.camera.position, st = gsSt(T); Z.lt = t; try { gsWakeCheck(W, Z, T, t); } catch (e) {} /* v1118 */')
# the map's light follows the burning stars
rep('dk = 1 - clamp(((W.gd || {}).v) || 0, 0, 1), s = t * .001;', 'dk = (1 - clamp(((W.gd || {}).v) || 0, 0, 1)) * gsLitK(), s = t * .001;')

WK = r'''
/* ---------- v1118 the waking stars ---------- */
/* star i wakes with omen i+1 (Rim to Core); worked out from the shared omen clock */
const gsAwake = (i, T) => { try { return omenWk(T || now()) >= i; } catch (e) { return true; } };
const gsAwakeN = T => { let n = 0; for (let i = 0; i < 12; i++) if (gsAwake(i, T)) n++; return n; };
function gsWakeAt(i, T) { if (gsAwake(i, T)) return T; let lo = T, hi = T + 500 * 864e5; if (!gsAwake(i, hi)) return null; for (let k = 0; k < 40 && hi - lo > 60e3; k++) { const m = (lo + hi) / 2; if (gsAwake(i, m)) hi = m; else lo = m; } return hi; }
function gsSleepHTML(i, T) { const D = GS_DEF[i], at = gsWakeAt(i, T); return `<div class="gssleep" style="--gc:${D.c[1]}"><b>☾ ${esc(D.n)} is asleep</b><p>It wakes with Omen ${i + 1}${at ? `, in ${ftime(at - T)}` : ""}. Until then its guardians sleep with it, and no alliance can claim it. The Great Stars wake one with each omen, from the Rim to the Core.</p><small>${gsAwakeN(T)} of 12 burn now.</small></div>`; }
/* the map's light: 60% with no star burning, full with all twelve; a star the Choir has drained no longer counts */
let GSLK = { s: -1, v: 1 };
function gsLitK() { const sec = Math.floor(Date.now() / 1000); if (GSLK.s === sec) return GSLK.v; let lit = 0; const T = now(); for (let i = 0; i < 12; i++) if (gsAwake(i, T) && !gsDark(i, T)) lit++; GSLK = { s: sec, v: .6 + .4 * lit / 12 }; return GSLK.v; }
/* who woke since you last looked: the newest one ignites slowly; a banner and the Advisor tell you */
function gsWakeCheck(W, Z, T, t) { Z.wa = Z.wa || {}; if (!S || !G.ready) return; const n = gsAwakeN(T), was = S.gsWoke;
  if (was == null) { S.gsWoke = n; dirty(); if (n > 0) { Z.wa[n - 1] = t; gsWakeSay(n - 1, n, true); } }
  else if (n > was) { for (let i = was; i < n; i++) Z.wa[i] = t + (i - was) * 2500; S.gsWoke = n; dirty(); gsWakeSay(n - 1, n, false); }
  else if (n < was) { S.gsWoke = n; dirty(); } /* a new launch: the stars sleep again */
  if (!Z.lk || t - Z.lk > 1000) { Z.lk = t; const L = gsLitK(), C = (W.scene.userData || {}).cl1108 || []; for (const sp of C) { if (sp.userData.op1118 == null) sp.userData.op1118 = sp.material.opacity; sp.material.opacity = sp.userData.op1118 * (.55 + .45 * (L - .6) / .4); } } }
function gsWakeSay(i, n, first) { const D = GS_DEF[i]; setTimeout(() => { try { const el = document.createElement("div"); el.className = "bsban gswake"; el.style.setProperty("--rc", D.c[1]);
      el.innerHTML = `<i>✦</i><span><small>${first ? `Omen ${i + 1} · ${n} of 12 Great Stars burn` : `Omen ${i + 1} · a Great Star wakes`}</small>${esc(D.n)} burns again${n < 12 ? ` · ${12 - n} still asleep` : " · all twelve burn"}</span>`;
      document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("on")); el.addEventListener("click", () => el.remove()); setTimeout(() => { el.classList.remove("on"); setTimeout(() => el.remove(), 900); }, 8000);
      try { lvxTone("rise"); } catch (e) {} try { sbSay(`Commander, ${D.n} has woken. Its light is on the map again, and its guardians with it.${n < 12 ? ` ${12 - n} Great Stars still sleep.` : " All twelve burn now."}`); } catch (e) {} } catch (e) {} }, 2200); }
/* drawing: an ember while asleep, then a slow ignition (about nine seconds) */
function gsWakeFx(Z, X, i, T, t) { const aw = gsAwake(i, T), s0 = Z.wa && Z.wa[i]; let a = aw ? 1 : 0;
  if (aw && s0 != null) { const e = clamp((t - s0) / 9000, 0, 1); a = e * e * (3 - 2 * e); if (e >= 1) delete Z.wa[i]; }
  if (a >= 1) return; const k = .32 + .68 * a; /* v1118b a sleeping star holds still (owner: no swelling and shrinking) */ X.grp.scale.setScalar(k);
  for (const B of X.bodies || []) { if (B.rays && B.rays.material) B.rays.material.opacity *= .12 + .88 * a; if (B.cor && B.cor[1] && B.cor[1].material) B.cor[1].material.opacity *= .3 + .7 * a; } }
document.head.insertAdjacentHTML("beforeend", `<style>
.gssleep{margin:8px 0;padding:12px;border-radius:14px;background:radial-gradient(circle at 12% 30%,color-mix(in srgb,var(--gc) 16%,transparent),rgba(8,12,22,.9) 60%);border:1px dashed color-mix(in srgb,var(--gc) 55%,transparent)}.gssleep b{display:block;font-size:15px;color:var(--gc)}.gssleep p{margin:6px 0;font-size:12.5px;color:#c9d6e8}.gssleep small{font-size:11px;color:#8fa0b8}
.bsban.gswake{top:calc(env(safe-area-inset-top,0px) + 110px)}
</style>`);
'''
rep("function shEvents(inline) {", WK.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1118")
