/* ---------- v1252 THE OPENING, REMASTERED, PART 2 ----------
   1. The whisper: the first time the pods choice appears, something under her voice says "Don't..." (a breadcrumb; sound only).
   2. The galaxy reveal: the first time a new commander opens the Galaxy map after landing, the camera starts on their world, pulls
      back over the whole galaxy to the Void at its heart, and comes home again while the Advisor names it. Any tap ends it.
   3. Founder's Week: seven daily supply drops for a new commander (one claim per calendar day, earn-only rewards), from a chip on the base. */
const GALREV_L = "This is our galaxy, Commander. The Void at its heart, the Hive at our door, and one small world that is ours.";
const FW_L1 = "Come back each day this week, Commander. Fleet Command is sending supplies to help our new world.", FW_L7 = "Seven days, Commander. Look at what we've built.";
const OPN_WHISPER = "Don't...";
const FW_RW = [{ m: 5000, c: 3000, g: 1000 }, { shards: 5 }, { m: 10000, c: 6000, g: 2000 }, { shards: 8 }, { m: 15000, c: 10000, g: 4000 }, { shards: 10 }, { m: 25000, c: 15000, g: 8000, shards: 20 }];
const fwDay = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
function fwRwTxt(r) { const a = []; if (r.m) a.push(fmt(r.m) + " metal"); if (r.c) a.push(fmt(r.c) + " crystal"); if (r.g) a.push(fmt(r.g) + " gas"); if (r.shards) a.push("◆" + r.shards); return a.join(" · "); }
function fwCan() { const F = S && S.fw; return !!(F && F.got < 7 && F.last !== fwDay()); }
function opnWhisper() { try { if (!AU || AU.muted || !VOICE.on || !VOICE.clips) return; const k = voiceKey(OPN_WHISPER); if (!VOICE.clips[k]) return; const a = opnWhisper.el || (opnWhisper.el = new Audio()); a.setAttribute("playsinline", "");
    a.src = (VOICE.mem && VOICE.mem[k]) || (MEDIA + "voice/" + k + ".mp3?v=" + VOICE.clips[k]); a.volume = Math.min(1, .32 * (AU.sfxVol != null ? Math.max(.4, AU.sfxVol) : 1)); a.play().catch(() => {}); } catch (e) {} }
/* the galaxy reveal */
function galRevRun() { const h = homePlanet(); if (!h || !G3 || !G3.cam) return false; const C = G3.cam; S.galRev = 1; dirty(); const R = G.galRev = { t0: performance.now(), h };
  C.followFleet = null; C.follow = h.id; C.goal = { dist: 45 };
  const cap = document.createElement("div"); cap.id = "galrev"; cap.innerHTML = `<small>Ultra Deep Field</small><b>Your galaxy</b>`; document.body.appendChild(cap); R.cap = cap;
  /* v1252 the camera is eased frame by frame (slow and steady): out from your world to the whole galaxy and its heart, a hold, then home */
  const E = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), L3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const home = () => { try { const q = P3(h, now()); return [q.x, q.y, q.z]; } catch (e) { return [0, 0, 0]; } };
  const tick = () => { if (G.galRev !== R) return; const e = performance.now() - R.t0; let tg, d;
    if (e < 1800) { requestAnimationFrame(tick); return; }
    if (!R.said) { R.said = 1; C.follow = null; try { advHolo(GALREV_L, true); } catch (er) {} cap.classList.add("on"); }
    if (e < 9800) { const k = E((e - 1800) / 8000); tg = L3(home(), [0, 0, 0], E((e - 3300) / 6500)); d = 45 + 935 * Math.pow(k, 1.3); }
    else if (e < 12600) { tg = [0, 0, 0]; d = 980; }
    else if (e < 18600) { const k = E((e - 12600) / 6000); if (!R.back) { R.back = 1; cap.classList.remove("on"); } tg = L3([0, 0, 0], home(), k); d = 980 - 920 * Math.pow(k, .8); }
    else return galRevEnd();
    C.goal = { tx: tg[0], ty: tg[1], tz: tg[2], dist: d }; requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  R.tap = () => { if (performance.now() - R.t0 > 1200) galRevEnd(); }; setTimeout(() => document.addEventListener("pointerdown", R.tap, true), 400); return true; }
function galRevEnd() { const R = G.galRev; if (!R) return; G.galRev = null; try { document.removeEventListener("pointerdown", R.tap, true); } catch (e) {} if (R.cap) { R.cap.classList.remove("on"); setTimeout(() => { try { R.cap.remove(); } catch (e) {} }, 900); }
  try { if (G3 && G3.cam && R.h) { G3.cam.follow = R.h.id; G3.cam.goal = { dist: 60 }; } } catch (e) {} }
/* Founder's Week */
function fwOpen() { if (!S.fw) return; const F = S.fw, can = fwCan(), first = !F.seen; F.seen = 1; dirty(); let w = $("#fwk"); if (w) w.remove(); w = document.createElement("div"); w.id = "fwk";
  w.innerHTML = `<div class="fwbox" role="dialog" aria-label="Founder's Week"><small>Founder's Week</small><h3>Supplies for a new world</h3><p>One supply drop a day for your first seven days. Missed a day? The next drop waits for you.</p>
    <div class="fwgrid">${FW_RW.map((r, i) => `<div class="fwd${i < F.got ? " got" : i === F.got && can ? " now" : ""}"><b>Day ${i + 1}</b><span>${fwRwTxt(r)}</span>${i < F.got ? "<em>✓ Claimed</em>" : i === F.got && can ? "<em>Ready</em>" : ""}</div>`).join("")}</div>
    <div class="fwbar">${can ? `<button class="btn amber" data-fw="claim">Claim Day ${F.got + 1}</button>` : `<span>${F.got >= 7 ? "All seven drops claimed. Well done, Commander." : "Next drop tomorrow."}</span>`}<button class="btn ghost" data-fw="x">Close</button></div></div>`;
  document.body.appendChild(w); w.addEventListener("click", ev => { const b = ev.target.closest("[data-fw]"); if (!b && ev.target !== w) return; if (b && b.dataset.fw === "claim") return fwClaim(); w.remove(); });
  if (first) try { advHolo(FW_L1, true); } catch (e) {} }
function fwClaim() { const F = S.fw; if (!fwCan()) return; const i = F.got, r = FW_RW[i]; act(() => { F.got = i + 1; F.last = fwDay(); }); grantRw(r, "Founder's Week, day " + (i + 1)); toast(`Founder's Week, day ${i + 1}: ${fwRwTxt(r)}.`, "win");
  try { if (F.got >= 7) advHolo(FW_L7, true); } catch (e) {} saveSoon(); fwOpen(); fwChip(); }
function fwChip() { let c = $("#fwchip"); const on = !!(S && S.fw && fwCan() && view === "base" && !G.opn && !G.chr && !sheet && !battle && !G.galRev);
  if (!on) { if (c) c.hidden = true; return; } if (!c) { c = document.createElement("button"); c.id = "fwchip"; c.type = "button"; c.addEventListener("click", () => fwOpen()); document.body.appendChild(c); }
  c.innerHTML = `<i>🎁</i><span><b>Founder's Week</b><small>Day ${S.fw.got + 1} supplies ready</small></span>`; c.hidden = false; }
setTimeout(() => {
  const pa = opnPodAsk; opnPodAsk = function (again) { const r = pa.apply(this, arguments); if (!again && !(G.opn && G.opn.whis)) { if (G.opn) G.opn.whis = 1; setTimeout(() => { if (G.opn) opnWhisper(); }, 2600); } return r; };
}, 0);
setInterval(() => { try { if (!S || !G) return;
    /* Founder's Week starts for a commander who lands while the Academy is still running */
    if (!S.fw && S.proDone && typeof tutOn === "function" && tutOn() && !G.opn) { S.fw = { t0: fwDay(), got: 0, last: null }; dirty(); }
    fwChip();
    if (!S.galRev && S.proDone && !G.opn && !G.chr && !G.galRev && view === "galaxy" && !sheet && !battle && G3 && G3.cam && G3.warmed && tutOn()) {
      if ((G.galSeen = (G.galSeen || 0) + 1) > 2) galRevRun(); } else if (view !== "galaxy") G.galSeen = 0;
  } catch (e) {} }, 1000);
try { const st = document.createElement("style"); st.textContent = `
#galrev{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 300px);transform:translateX(-50%);z-index:60;pointer-events:none;text-align:center;opacity:0;transition:opacity 1.6s ease;color:#eaf3ff;text-shadow:0 2px 12px #000c}
#galrev.on{opacity:1}#galrev small{display:block;font-size:10px;letter-spacing:.32em;text-transform:uppercase;color:#9fc4ff}#galrev b{display:block;font-family:var(--f-display);font-size:24px;letter-spacing:.08em;font-weight:600}
#fwchip{position:fixed;left:max(10px,env(safe-area-inset-left,0px));bottom:calc(env(safe-area-inset-bottom,0px) + 150px);z-index:40;display:flex;gap:8px;align-items:center;padding:7px 12px 7px 9px;border-radius:14px;border:1px solid rgba(255,211,107,.55);background:linear-gradient(180deg,rgba(40,30,8,.92),rgba(18,14,6,.92));color:#ffe7b0;box-shadow:0 0 14px rgba(255,190,80,.28);font:inherit;cursor:pointer;max-width:min(240px,60vw)}
#fwchip i{font-style:normal;font-size:20px}#fwchip span{display:grid;text-align:left;min-width:0}#fwchip b{font-size:12.5px}#fwchip small{font-size:10.5px;color:#d9c08a}
#fwk{position:fixed;inset:0;z-index:300;display:grid;place-items:center;background:rgba(2,5,12,.7);padding:16px}
#fwk .fwbox{width:min(460px,100%);max-height:calc(100dvh - 32px);overflow:auto;background:linear-gradient(180deg,#0d1628,#070c18);border:1px solid rgba(255,211,107,.4);border-radius:18px;padding:16px;display:grid;gap:10px;color:#e6eefc;box-shadow:0 0 30px rgba(255,190,80,.18)}
#fwk small{font-size:10px;letter-spacing:.28em;text-transform:uppercase;color:#ffd36b}#fwk h3{margin:0;font-family:var(--f-display);font-size:19px}#fwk p{margin:0;font-size:13px;color:#b8c7e2}
#fwk .fwgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px}
#fwk .fwd{border:1px solid rgba(143,176,224,.22);background:rgba(143,176,224,.06);border-radius:12px;padding:8px 10px;display:grid;gap:3px;min-width:0}#fwk .fwd b{font-size:12px}#fwk .fwd span{font-size:11px;color:#c6d4ee}#fwk .fwd em{font-style:normal;font-size:10.5px;color:#8dffb0}
#fwk .fwd.got{opacity:.55}#fwk .fwd.now{border-color:#ffd36b;box-shadow:0 0 12px rgba(255,211,107,.35) inset}#fwk .fwd.now em{color:#ffd36b}
#fwk .fwbar{display:flex;gap:8px;justify-content:flex-end;align-items:center;flex-wrap:wrap}#fwk .fwbar span{font-size:12.5px;color:#b8c7e2;margin-right:auto}`; document.head.appendChild(st); } catch (e) {}
