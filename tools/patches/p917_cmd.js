/* ---------- v917 the Commander Chamber grows: evolving sets (six looks that change in five stages as you play: Omega counts the
   Assimilation Cubes you destroy, Anima the vestment levels you forge, the Continuum and the Carcinid the events you fight, Aexion
   his arrivals you fight, the Primordial set the World Boss rewards you claim), arrivals (nine ways your commander appears in the
   Chamber, four of them earned at an evolving set's fourth stage), and your alliance's standard behind your commander. Progress is
   kept for good in S.cm.ev (a record of each event and reward, so it outlives the events' own reset); any stage you reached stays
   yours to wear, earlier ones too. ---------- */
const CM_K = ["c", "p", "o", "au", "cp", "bg", "ev", "en", "al"];
const CM_EVO = CM_CFG.evo.map(([id, n, col, c1, c2, what, tiers, st, title, fx]) => ({ id, n, col, c1, c2, what, tiers, st, title, fx, r: "mythic" }));
const CM_EN = CM_CFG.en.map(([id, n, r, get]) => ({ id, n, r, get }));
function cmTrack() { if (!S) return; const M = S.cm = S.cm || {}, E = M.ev = M.ev || {}; let ch = 0; const put = (b, k) => { const o = E[b] = E[b] || {}; if (!o[k]) { o[k] = 1; ch = 1; } };
  try { if (S.cnt && S.cnt.k && (S.cnt.pts || 0) > 0) put("cnt", S.cnt.k); if (S.crc && S.crc.k && (S.crc.pts || 0) > 0) put("crc", S.crc.k); if (S.mim && S.mim.k && (S.mim.pts || 0) > 0) put("mim", S.mim.k);
    for (const k in S.wbGot || {}) put("wb", k); if (S.sbGot && S.sbGot.aex) put("aex", String(S.sbGot.aex)); } catch (e) {}
  if (ch) dirty(); }
setInterval(cmTrack, 60e3);
const cmEvN = b => Object.keys(((S && S.cm && S.cm.ev) || {})[b] || {}).length;
const CM_EVV = { omega: () => stat("cubes"), anima: () => AN_VEST.reduce((s, v) => s + anVL(v[0]), 0), rwar: () => cmEvN("cnt"), carcinid: () => cmEvN("crc"), aexion: () => cmEvN("aex"), lev: () => cmEvN("wb") };
function cmEvoAt(id) { const e = CM_EVO.find(x => x.id === id); if (!e) return { v: 0, st: 0 }; let v = 0; try { v = +CM_EVV[id]() || 0; } catch (x) {} let st = 0; while (st < 5 && v >= e.tiers[st]) st++;
  const M = cmOf(); for (let s = 5; s >= 1; s--) if (M.own["ev:" + id + ":" + s]) { st = Math.max(st, s); break; } for (let s = 1; s <= st; s++) if (!M.own["ev:" + id + ":" + s]) { M.own["ev:" + id + ":" + s] = 1; dirty(); }
  return { v, st, e }; }
const cmEvParse = s => { const [id, k] = String(s || "").split(":"), e = CM_EVO.find(x => x.id === id), st = +k; return e && st >= 1 && st <= 5 ? { e, st } : null; };
/* how one look reads on the stage: the set's pattern traced over the commander (masked to the painting), a rim of its light, a ring
   of what it carries orbiting from stage III, levitation and a gravity well from stage IV, its title at stage V */
function cmEvoHTML(L, fig) { const P = cmEvParse(L.ev); if (!P) return { cls: "", st: "", html: "", under: "", title: "" }; const { e, st } = P, n = st >= 5 ? 6 : st >= 3 ? 3 : 0;
  return { cls: ` evo s${st} fx-${e.fx}`, st: `--e1:${e.c1};--e2:${e.c2}`, html: `<i class="cmev" style="-webkit-mask-image:url(${fig});mask-image:url(${fig})"></i>${n ? `<span class="cmorb"><span>${Array.from({ length: n }, (_, i) => `<i style="--i:${i};--n:${n}"></i>`).join("")}</span></span>` : ""}`,
    under: st >= 4 ? `<div class="cmgrav" style="--e1:${e.c1};--e2:${e.c2}"><i></i><b></b></div>` : "", title: st >= 5 ? e.title : "" }; }
const cmAlHTML = id => { const b = `<i><img src="art/crest/c${crestNo(id)}.webp" alt="" decoding="async"></i>`; return `<div class="cmal">${b}${b}</div>`; };
function cmEnOk(it) { const g = it.get || {}; if (g.free) return true; if (g.lv) return myCmdLv() >= g.lv; if (g.evo) return cmEvoAt(g.evo[0]).st >= g.evo[1]; return false; }
const cmEnHow = it => { const g = it.get || {}; if (g.free) return "Free for every commander"; if (g.lv) return `Reach commander level ${g.lv} (you are ${myCmdLv()})`; if (g.evo) { const e = CM_EVO.find(x => x.id === g.evo[0]); return `Reach stage ${["", "I", "II", "III", "IV", "V"][g.evo[1]]} of ${e ? e.n : "an evolving set"}`; } return ""; };
function cmEvoTab(L, M) { return `<p class="cmdesc">Evolving sets change as you play, in five stages. The count is kept for good. Wear any stage you have reached, earlier ones too. They show over every outfit.</p>
  <div class="cmgrid c3">${cmCard("ev", "", L, M, { n: "No evolution", img: `<i class="cmsw none">∅</i>`, sub: "Yours", r: "common" })}</div>
  ${CM_EVO.map(e => { const { v, st } = cmEvoAt(e.id), nx = e.tiers[st], cc = CM_CFG.col[e.col] || [e.n, "", e.c1];
    return `<div class="cmevs" style="--e1:${e.c1};--e2:${e.c2}"><div class="cmcoh"><b>${esc(e.n)}</b><small>Stage ${st}/5</small></div><div class="cmbarp"><i style="width:${st >= 5 ? 100 : (st / 5 + Math.min(1, (v - (e.tiers[st - 1] || 0)) / Math.max(1, nx - (e.tiers[st - 1] || 0))) / 5) * 100}%"></i></div>
      <small class="note">${esc(e.what)}: <b>${fmt(v)}</b>${st < 5 ? ` · next stage at ${fmt(nx)}` : " · complete"}${st >= 5 ? ` · title <b style="color:${e.c1}">${esc(e.title)}</b>` : ""}</small>
      <div class="cmgrid c5">${e.st.map((nm, i) => cmCard("ev", `${e.id}:${i + 1}`, L, M, { n: nm, img: `<i class="cmsw evw s${i + 1}" style="--e1:${e.c1};--e2:${e.c2}"><b>${["I", "II", "III", "IV", "V"][i]}</b></i>`, sub: `at ${fmt(e.tiers[i])}`, r: ["rare", "epic", "legendary", "mythic", "transcendent"][i] })).join("")}</div></div>`; }).join("")}`; }
function cmEnTab(L, M) { return `<p class="cmdesc">How your commander appears in the Chamber. Tap one to watch it.</p><div class="cmgrid c3">${CM_EN.map(it => cmCard("en", it.id, L, M, { n: it.n, img: `<i class="cmsw enw en-${it.id}"><b>✧</b></i>`, sub: cmHas("en", it.id) ? "Yours" : esc(cmEnHow(it)) })).join("")}</div>`; }
{ const css = `
.cmfb{position:relative;height:100%;display:flex;align-items:flex-end;justify-content:center;animation:cmidle 8s ease-in-out infinite;transform-origin:50% 100%;max-width:96%}
.cmfb>.cmfig{animation:none;max-width:100%}
.cmst.mat.in .cmfb>.cmfig{animation:cmmat 1.25s cubic-bezier(.3,.6,.2,1) both}
.cmev{position:absolute;inset:0;pointer-events:none;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-position:50% 100%;mask-position:50% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;mix-blend-mode:screen;opacity:0}
.cmfb.evo.s1 .cmev{opacity:.22}.cmfb.evo.s2 .cmev{opacity:.36}.cmfb.evo.s3 .cmev{opacity:.48}.cmfb.evo.s4 .cmev,.cmfb.evo.s5 .cmev{opacity:.6}
.cmfb.evo.s2 .cmfig,.cmfb.evo.s3 .cmfig{filter:drop-shadow(0 0 10px color-mix(in srgb,var(--e1) 55%,transparent)) drop-shadow(0 8px 10px rgba(0,0,0,.5))}
.cmfb.evo.s4 .cmfig,.cmfb.evo.s5 .cmfig{filter:drop-shadow(0 0 16px color-mix(in srgb,var(--e1) 70%,transparent)) drop-shadow(0 0 40px color-mix(in srgb,var(--e2) 50%,transparent))}
.cmfb.evo.s4,.cmfb.evo.s5{margin-bottom:5%}
.fx-circuit .cmev{background:repeating-linear-gradient(0deg,transparent 0 21px,color-mix(in srgb,var(--e1) 75%,transparent) 21px 22px,transparent 22px 34px,color-mix(in srgb,var(--e1) 40%,transparent) 34px 35px),repeating-linear-gradient(90deg,transparent 0 29px,color-mix(in srgb,var(--e1) 60%,transparent) 29px 30px,transparent 30px 41px),linear-gradient(180deg,transparent 42%,color-mix(in srgb,var(--e1) 70%,transparent) 50%,transparent 58%);background-size:100% 100%,100% 100%,100% 300%;animation:cmevscan 9s linear infinite}
.fx-runes .cmev{background:repeating-conic-gradient(from 0deg at 50% 38%,color-mix(in srgb,var(--e1) 60%,transparent) 0 2deg,transparent 2deg 14deg),radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--e2) 50%,transparent),transparent 60%);animation:cmevpulse 7s ease-in-out infinite}
.fx-neural .cmev{background:repeating-linear-gradient(180deg,transparent 0 6px,color-mix(in srgb,var(--e1) 80%,transparent) 6px 7px),linear-gradient(180deg,transparent 40%,color-mix(in srgb,var(--e1) 55%,transparent) 50%,transparent 60%);background-size:100% 100%,100% 260%;animation:cmevscan 6s linear infinite}
.fx-tide .cmev{background:radial-gradient(circle at 30% 20%,var(--e1),transparent 20%),radial-gradient(circle at 70% 50%,var(--e1),transparent 18%),radial-gradient(circle at 40% 80%,var(--e1),transparent 22%),radial-gradient(circle at 60% 30%,var(--e2),transparent 30%);background-size:140% 140%;animation:cmevtide 14s ease-in-out infinite alternate}
.fx-facets .cmev{background:repeating-linear-gradient(60deg,transparent 0 22px,color-mix(in srgb,var(--e1) 70%,transparent) 22px 23px),repeating-linear-gradient(-60deg,transparent 0 22px,color-mix(in srgb,var(--e1) 70%,transparent) 22px 23px),linear-gradient(115deg,transparent 35%,#fff8 50%,transparent 65%);background-size:100% 100%,100% 100%,300% 100%;animation:cmevshine 8s ease-in-out infinite}
.fx-molten .cmev{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.028' numOctaves='2' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 .55 0 0 0 0 .15 1 0 0 0 0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='table' tableValues='0 0 0 0 0 .9 0 0 0 0 0'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E") 0 0/220px 220px;animation:cmevlava 26s linear infinite}
@keyframes cmevlavap{0%,100%{filter:brightness(.9)}50%{filter:brightness(1.4)}}
.cmorb{position:absolute;left:50%;top:44%;width:150%;aspect-ratio:1;transform:translate(-50%,-50%) perspective(700px) rotateX(74deg);transform-style:preserve-3d;pointer-events:none}
.cmorb>span{position:absolute;inset:0;transform-style:preserve-3d;animation:cmspin 46s linear infinite}
.cmorb i{--a:calc(var(--i) / var(--n) * 360deg);position:absolute;inset:0;transform-style:preserve-3d;transform:rotate(var(--a))}
.cmorb i::before{content:"";position:absolute;left:50%;top:-6px;width:12px;height:12px;margin-left:-6px;transform:rotate(calc(-1 * var(--a))) rotateX(-74deg);animation:cmbill 46s linear infinite}
@keyframes cmbill{from{transform:rotate(calc(-1 * var(--a))) rotateX(-74deg)}to{transform:rotate(calc(-1 * var(--a) - 360deg)) rotateX(-74deg)}}
.fx-circuit .cmorb i::before{background:rgba(4,20,10,.9);border:1px solid var(--e1);box-shadow:0 0 8px var(--e1)}
.fx-runes .cmorb i::before{border-radius:50%;border:2px solid var(--e1);box-shadow:0 0 8px var(--e1)}
.fx-neural .cmorb i::before{border-radius:50%;background:radial-gradient(circle,#fff,var(--e1) 40%,transparent 70%)}
.fx-tide .cmorb i::before{border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,color-mix(in srgb,var(--e1) 50%,transparent) 50%,transparent 70%)}
.fx-facets .cmorb i::before{background:linear-gradient(160deg,#fff,var(--e1));clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.fx-molten .cmorb i::before{border-radius:50%;background:radial-gradient(circle,#fff6c0,var(--e1) 45%,transparent 70%)}
.cmgrav{position:absolute;left:50%;bottom:4%;width:58%;height:9%;transform:translateX(-50%);z-index:3;pointer-events:none}
.cmgrav i{position:absolute;inset:0;border-radius:50%;border:2px solid color-mix(in srgb,var(--e1) 70%,transparent);box-shadow:0 0 22px var(--e1),inset 0 0 18px var(--e2);animation:cmpulse 6s ease-in-out infinite}
.cmgrav b{position:absolute;inset:-30% 8%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--e1) 35%,transparent),transparent);filter:blur(4px)}
.cmttl{display:inline-block;margin-top:3px;padding:1px 8px;border-radius:999px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;border:1px solid currentColor;background:rgba(0,0,0,.35)}
.cmal{position:absolute;left:3%;right:3%;top:40%;display:flex;justify-content:space-between;z-index:2;pointer-events:none;animation:cmhol 9s ease-in-out infinite}
.cmal i{width:21%;max-width:110px;aspect-ratio:.6;display:flex;justify-content:center;padding-top:12%;background:linear-gradient(180deg,color-mix(in srgb,var(--b2) 30%,rgba(6,10,18,.6)),color-mix(in srgb,var(--b2) 8%,transparent));border-top:2px solid color-mix(in srgb,var(--b2) 70%,transparent);clip-path:polygon(0 0,100% 0,100% 84%,50% 100%,0 84%)}
.cmal img{width:84%;height:auto;align-self:flex-start;filter:drop-shadow(0 0 8px var(--b2))}
.cmst.calm .cmfb,.cmst.calm .cmev,.cmst.calm .cmorb>span,.cmst.calm .cmorb i::before,.cmst.calm .cmgrav i,.cmst.calm .cmal{animation:none!important}
.cmevs{padding:10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--e1) 30%,transparent);background:color-mix(in srgb,var(--e1) 5%,rgba(6,10,18,.9));margin:10px 0}
.cmevs .cmcoh b{color:var(--e1)}.cmevs .cmbarp i{background:linear-gradient(90deg,var(--e2),var(--e1))}
.cmgrid.c5{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-top:8px}
.cmgrid.c5 .cmcard{padding:6px 3px 16px}.cmgrid.c5 .cmcard .cmci{height:58px}.cmgrid.c5 .cmrar{font-size:7.5px;letter-spacing:.3px}.cmgrid.c5 .cmcard b{font-size:10.5px}.cmgrid.c5 .cmcard small{font-size:9.5px}
.cmsw.evw{width:52px;height:52px;display:grid;place-items:center;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--e1) 45%,transparent),color-mix(in srgb,var(--e2) 25%,transparent) 70%,transparent);border:1px solid color-mix(in srgb,var(--e1) 50%,transparent)}
.cmsw.evw b{font-family:var(--f-display,serif);color:#fff;text-shadow:0 0 8px var(--e1)}
.cmsw.evw.s4,.cmsw.evw.s5{box-shadow:0 0 16px var(--e1)}
.cmsw.enw{display:grid;place-items:center;background:radial-gradient(closest-side,rgba(122,244,255,.25),transparent);border:1px solid rgba(122,244,255,.25)}
.cmsw.enw b{font-size:26px;color:#bff7ff}
.cmst.mat.in.en-military .cmfb>.cmfig{animation:cmen-drop 1.1s cubic-bezier(.3,1.25,.5,1) both}
.cmst.mat.in.en-shadow .cmfb>.cmfig{animation:cmen-shadow 1.6s ease-out both}
.cmst.mat.in.en-omega .cmfb>.cmfig{animation:cmen-omega 1.6s steps(12) both}
.cmst.mat.in.en-celestial .cmfb>.cmfig{animation:cmen-celest 1.8s ease-out both}
.cmst.mat.in.en-resur .cmfb>.cmfig{animation:cmen-resur 1.5s steps(14) both}
.cmst.mat.in.en-abyssal .cmfb>.cmfig{animation:cmen-abyss 1.7s cubic-bezier(.2,.7,.2,1) both}
.cmst.mat.in.en-warform .cmfb>.cmfig{animation:cmen-warf 1.4s ease-out both}
.cmst.mat.in.en-primordial .cmfb>.cmfig{animation:cmen-prim 1.8s ease-out both}
.cmst.mat:not(.en-quantum) .cmscan{display:none}
.cmenfx{position:absolute;left:50%;top:50%;width:70%;aspect-ratio:1;transform:translate(-50%,-50%) scale(0);border-radius:50%;z-index:3;pointer-events:none;opacity:0}
.cmst.mat.in.en-celestial .cmenfx{border:3px solid #ffd47a;box-shadow:0 0 40px #ffd47a,inset 0 0 40px #9a6bff;animation:cmen-ring 1.8s ease-out both}
.cmst.mat.in.en-abyssal .cmenfx{top:88%;height:auto;aspect-ratio:3;border:2px solid #3fe8f0;box-shadow:0 0 30px #3fe8f0;animation:cmen-ring 1.7s ease-out both}
.cmst.mat.in.en-omega .cmenfx{border-radius:6%;border:2px solid #3dff8a;box-shadow:0 0 30px #3dff8a;animation:cmen-ring 1.6s ease-out both}
.cmst.mat.in.en-military .cmenfx{top:90%;aspect-ratio:4;background:radial-gradient(closest-side,#fff8,transparent);animation:cmen-ring .9s .35s ease-out both}
@keyframes cmevscan{from{background-position:0 0,0 0,0 0}to{background-position:0 0,0 0,0 -300%}}
@keyframes cmevpulse{0%,100%{filter:brightness(.8)}50%{filter:brightness(1.3)}}
@keyframes cmevtide{from{background-position:0 0,0 0,0 0,0 0}to{background-position:40% 30%,-30% 20%,20% -30%,-20% 10%}}
@keyframes cmevshine{0%,60%{background-position:0 0,0 0,140% 0}100%{background-position:0 0,0 0,-140% 0}}
@keyframes cmevlava{to{background-position:0 -220px}}
@keyframes cmhol{0%,100%{opacity:.62}50%{opacity:.8}}
@keyframes cmen-drop{0%{transform:translateY(-60%);opacity:0;filter:brightness(1.6)}35%{opacity:1}100%{transform:none;opacity:1}}
@keyframes cmen-shadow{0%{opacity:0;filter:blur(14px) brightness(0)}60%{opacity:1;filter:blur(3px) brightness(.4)}100%{opacity:1;filter:none}}
@keyframes cmen-omega{0%{clip-path:inset(0 0 100% 0);filter:brightness(1.8) hue-rotate(60deg) saturate(2)}80%{clip-path:inset(0 0 0 0);filter:brightness(1.4) hue-rotate(30deg)}100%{clip-path:inset(0);filter:none}}
@keyframes cmen-celest{0%{opacity:0;transform:scale(.86);filter:brightness(3) sepia(1)}50%{opacity:1}100%{opacity:1;transform:none;filter:none}}
@keyframes cmen-resur{0%{opacity:0;transform:translateX(-4%);filter:hue-rotate(-40deg) saturate(3) brightness(1.6)}30%{opacity:1;transform:translateX(3%)}55%{transform:translateX(-2%)}80%{transform:translateX(1%);filter:saturate(1.5)}100%{transform:none;filter:none;opacity:1}}
@keyframes cmen-abyss{0%{transform:translateY(40%);clip-path:inset(0 0 100% 0);filter:brightness(.6) hue-rotate(-20deg)}100%{transform:none;clip-path:inset(0);filter:none}}
@keyframes cmen-warf{0%{opacity:0;transform:scale(1.08);filter:brightness(3) saturate(0) drop-shadow(0 0 30px #9fe4ff)}40%{opacity:1}100%{transform:none;filter:none;opacity:1}}
@keyframes cmen-prim{0%{opacity:0;filter:brightness(3) sepia(1) saturate(4) hue-rotate(-15deg)}45%{opacity:1;filter:brightness(1.8) sepia(.6) saturate(2)}100%{opacity:1;filter:none}}
@keyframes cmen-ring{0%{opacity:0;transform:translate(-50%,-50%) scale(.1)}30%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) scale(1.2)}}
@media (prefers-reduced-motion:reduce){.cmst *{animation:none!important}}`;
  const el = document.createElement("style"); el.id = "cmcss2"; el.textContent = css; document.head.appendChild(el); }
{ const el = document.createElement("style"); el.id = "cmcss3"; el.textContent = [["quantum", "#7af4ff"], ["military", "#ffd36b"], ["shadow", "#ff3346"], ["omega", "#3dff8a"], ["celestial", "#ffd47a"], ["resur", "#ff3346"], ["abyssal", "#3fe8f0"], ["warform", "#9fe4ff"], ["primordial", "#ff8a3a"]].map(([k, c]) => `.cmsw.enw.en-${k}{background:radial-gradient(closest-side,${c}55,transparent);border-color:${c}66}.cmsw.enw.en-${k} b{color:${c};text-shadow:0 0 10px ${c}}`).join("\n"); document.head.appendChild(el); }
