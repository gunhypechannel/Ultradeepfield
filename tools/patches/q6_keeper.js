
/* ---------- v1261 THE CUBE QUEEN, THE ENDING (owner's choice: "Free the Keeper", no vote): the first time the Cube Queen Unbound falls on
   the server, every commander sees The Fall, then the real Advisor, free, says her two lines (voiced). From then on she wears a quiet blue
   Keeper glow, the "keep" cuts in her subtitles stop, the gold catch never shows again, and the Queen does not return after her rest. ---------- */
const QK_L = ["You came back for me, Commander. Every commander I've known gave the order. You're the first who came back.",
  "I remember every name she counted. And my own. Let's begin again, Commander."];
const qkFallen = () => { try { const t = ((pnRaw() || {}).t || {}).cq; return !!(t && (t.dead || (t.r || 1) >= 2)); } catch (e) { return false; } };
function qkFree() { try { document.documentElement.classList.add("qwkeep"); if (typeof QB_KEEP !== "undefined") QB_KEEP.clear(); G.qbGoldT = 1; } catch (e) {} }
function qkScene(done) { try { let d = document.getElementById("qkfree"); if (d) d.remove(); d = document.createElement("div"); d.id = "qkfree";
    d.innerHTML = `<div class="qkf"><img src="${advArt()}" alt=""></div><div class="qkt">The Keeper is free</div><p class="qks"></p>`; document.body.appendChild(d);
    const sub = d.querySelector(".qks"), say = (l, at) => setTimeout(() => { sub.textContent = l; try { speak(l); } catch (e) {} }, at);
    requestAnimationFrame(() => d.classList.add("on")); say(QK_L[0], 1800); say(QK_L[1], 9800);
    setTimeout(() => { d.classList.remove("on"); }, 16500); setTimeout(() => { d.remove(); if (done) done(); }, 18200); } catch (e) { if (done) done(); } }
function qkPlay() { qwFallPlay(() => setTimeout(() => qkScene(), 500)); }
setTimeout(() => { try { if (S && S.qwKeep) qkFree(); } catch (e) {} }, 0);
setInterval(() => { try {
  if (!S || S.qwKeep || !S.qwSeen || !G.ready || !qkFallen()) return;
  if (sheet || battle || G.chr || G.opn || G.cineOn || tutOn() || advFilming() || document.hidden) return;
  S.qwKeep = now(); dirty(); qkFree(); qkPlay();
} catch (e) {} }, 6000);
try { const st = document.createElement("style"); st.textContent = `#qkfree{position:fixed;inset:0;z-index:99990;background:radial-gradient(circle at 50% 42%,#0c1c36,#02060d 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:0 max(18px,env(safe-area-inset-left,0px));opacity:0;transition:opacity 1.6s ease;pointer-events:none}
#qkfree.on{opacity:1}#qkfree .qkf{width:min(52vw,240px);aspect-ratio:3/4;border-radius:18px;overflow:hidden;box-shadow:0 0 0 1px rgba(140,200,255,.55),0 0 34px rgba(80,160,255,.55)}
#qkfree .qkf img{width:100%;height:100%;object-fit:cover;object-position:50% 12%}
#qkfree .qkt{font-family:var(--f-display);letter-spacing:.26em;text-transform:uppercase;font-size:13px;color:#a9d6ff;text-shadow:0 0 12px #3a8cff}
#qkfree .qks{max-width:34em;min-height:3.2em;margin:0;text-align:center;font-size:15px;line-height:1.45;color:#e6f0ff}
html.qwkeep .advimg,html.qwkeep #advlogb img,html.qwkeep .aradv img{box-shadow:0 0 0 1px rgba(140,200,255,.5),0 0 14px rgba(80,160,255,.45)!important}`; document.head.appendChild(st); } catch (e) {}
setTimeout(() => { try { const a0 = ACT.qwLab; ACT.qwLab = d => { const v = +(d.v != null ? d.v : d.k); if (v === 6) { if (!ownerFree() && !duelOwner()) return; closeSheet(); setTimeout(qkPlay, 300); return; } return a0(d); };
  const c0 = pnCqOn; pnCqOn = function (T) { try { if (!(S && S.pnPrev && S.pnPrev.cq)) { const t = ((pnRaw() || {}).t || {}).cq; if (t && t.dead && (T || now()) >= t.dead + PN_REST) return false; } } catch (e) {} return c0(T); }; /* freed: she does not come back */
} catch (e) {} }, 50);
