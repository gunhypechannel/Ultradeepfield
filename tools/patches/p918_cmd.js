/* ---------- v918 your commander in the moment of victory: when a battle you watch ends in your win, your commander steps onto the
   results card in your Chamber look (evolving set, aura colour), with a burst of light and the arrival you chose. Off in the Chamber
   (S.cm.vic = 0) or with calm motion it is a still picture. Stage V of an evolving set also adds its title to your titles. ---------- */
function cmVictory() { try { const M = cmOf(); if (M.vic === 0) return ""; const L = { ...M.eq }; if (L.o && (!CM_OBY[L.o] || CM_OBY[L.o].c !== L.c)) L.o = "";
    const fig = cmFig(L), au = CM_AU.find(a => a.id === L.au), EV = cmEvoHTML(L, fig), P = cmEvParse(L.ev), c1 = P ? P.e.c1 : au ? au.c1 : "#ffd36b", calm = reduced || !!M.calm;
    return `<div class="cmvic${calm ? " calm" : ""} en-${L.en || "quantum"}" style="--v1:${c1}"><i class="cmvb"></i><span class="cmfb${EV.cls}" style="${EV.st}"><img class="cmfig" src="${fig}" alt="" decoding="async">${EV.html}</span>${EV.title ? `<span class="cmttl" style="color:${c1}">${esc(EV.title)}</span>` : ""}</div>`; } catch (e) { return ""; } }
function cmEvoTitles() { try { for (const e of CM_EVO) if (cmEvoAt(e.id).st >= 5) { S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes(e.title)) { S.vpTitles.push(e.title); dirty(); toast(`New title: ${e.title}. Wear it from your titles.`, "win"); } } } catch (e) {} }
setInterval(cmEvoTitles, 90e3); setTimeout(cmEvoTitles, 12e3);
Object.assign(ACT, { cmVic: () => { const M = cmOf(); M.vic = M.vic === 0 ? 1 : 0; dirty(); renderSheet(); } });
{ const el = document.createElement("style"); el.id = "cmcss4"; el.textContent = `
.cmvic{position:relative;height:170px;display:flex;justify-content:center;align-items:flex-end;margin:34px 0 4px;overflow:hidden;border-radius:12px;background:radial-gradient(60% 70% at 50% 80%,color-mix(in srgb,var(--v1) 28%,transparent),transparent 70%)}
.cmvic .cmfb{height:150px;margin-bottom:18px;animation:cmvicup 1.1s cubic-bezier(.2,.8,.2,1) both,cmidle 8s ease-in-out 1.1s infinite}
.cmvic .cmfb>.cmfig{height:100%;width:auto;filter:drop-shadow(0 0 12px color-mix(in srgb,var(--v1) 60%,transparent))}
.cmvic .cmorb,.cmvic .cmgrav{display:none}
.cmvic .cmvb{position:absolute;left:50%;bottom:6px;width:240px;height:240px;margin-left:-120px;border-radius:50%;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--v1) 55%,transparent) 0 3deg,transparent 3deg 15deg);-webkit-mask-image:radial-gradient(closest-side,#000 20%,transparent 70%);mask-image:radial-gradient(closest-side,#000 20%,transparent 70%);transform-origin:50% 50%;animation:cmvicb 1.4s ease-out both,cmspin 80s linear 1.4s infinite}
.cmvic .cmttl{position:absolute;bottom:6px;left:50%;transform:translateX(-50%)}
.cmvic.calm .cmfb,.cmvic.calm .cmvb{animation:none}
@keyframes cmvicup{0%{opacity:0;transform:translateY(30%) scale(.92);filter:brightness(2.2)}60%{opacity:1}100%{opacity:1;transform:none;filter:none}}
@keyframes cmvicb{0%{opacity:0;transform:scale(.2)}40%{opacity:1}100%{opacity:.7;transform:scale(1)}}`; document.head.appendChild(el); }
