/* ---------- v910 the event pages glow: the Mimic Protocol, the Carcinid Tide, the Hollow Choir, the Continuum and Aetherion get the
   treatment Anima's page has: a living painting (it breathes), a ring of light running round the hero in the season's colour, the next
   move pulsing, a dot on every section chip with something to collect, and a flare across the screen on a big claim and on the first
   look at a new week ---------- */
EVK_T.add("hc");
EVK_SKIN.hc = { col: "#e8d49a", col2: "#9fb8ff", tok: "art/season/s20-token.webp", frm: "art/season/s20-frame.webp", adv: "art/season/s20-adv.webp", ap: "50% 3%", as: "250%", motif: "stars", hue: [45, 220, 50, 260], line: "Commander, the stars are going silent." };
const EVG_T = new Set(["mimic", "carcinid", "hc", "cnt", "aet", "aettgt", "aetsaga"]);
const EVG_WK = { mimic: T => mimWeek(T), carcinid: T => crcWeek(T), hc: T => hcWeek(T), cnt: T => cntStage(T) };
function evgDots(html) { /* a section chip lights when its section holds something ready to collect */
  const hs = [...html.matchAll(/<h3 id="(evs\d+)"/g)]; if (!hs.length) return html; const ready = new Set();
  hs.forEach((m, i) => { const seg = html.slice(m.index, i + 1 < hs.length ? hs[i + 1].index : html.length);
    for (const b of seg.matchAll(/<button([^>]*)>/g)) { const a = (b[1].match(/data-act="([^"]+)"/) || [])[1]; if (a && !/\sdisabled/.test(b[1]) && EVK_CLAIM.test(a) && !/Prev/.test(a)) { ready.add(m[1]); break; } } });
  return ready.size ? html.replace(/<button data-act="evsJump" data-id="(evs\d+)">/g, (m, id) => ready.has(id) ? `<button class="evg-dot" data-act="evsJump" data-id="${id}">` : m) : html; }
function evgWeek() { /* the first look at a new week of an event is a moment */
  try { const t = sheet && sheet.type, f = EVG_WK[t]; if (!f) return; const w = f(now()); if (!(w >= 1)) return; S.evgSeen = S.evgSeen || {}; const key = w + ":" + (t === "cnt" ? cntT0(now()) : ""); if (S.evgSeen[t] === key) return;
    const first = S.evgSeen[t] == null; S.evgSeen[t] = key; save && save(); if (first && w > 1) return; /* nobody needs a flare for a week they never saw begin */
    setTimeout(() => { const h = document.querySelector(".evs-hero .evk-ht span"), sk = evkSkinOf(t); if (h && sheet && sheet.type === t) evFlare(evkTxt(h.innerHTML), sk.col); }, 450); } catch (e) {} }
{ const b = evkStage; evkStage = html => { let h = b(html); if (sheet && EVG_T.has(sheet.type)) { h = evgDots(h); if (h.includes("evs-hero")) h = h.replace('<div class="evk-hero evs-hero"', '<div class="evk-hero evs-hero evg"'); evgWeek(); } return h; }; }
{ const b = aetHero; aetHero = T => b(T).replace(/<div class="evk-hero(?![^"]*evg)/, '<div class="evk-hero evg'); }
/* a big claim in an event is a flare in its colours */
{ const b = evkBurst; evkBurst = (el, big) => { b(el, big); try { if (!big || !sheet || !EVG_T.has(sheet.type)) return; const a = (el && el.dataset && el.dataset.act) || "", sk = evkSkinOf(sheet.type);
  evFlare(/Boss/.test(a) ? "Boss defeated" : /Mile/.test(a) ? "Milestone reached" : /Ally/.test(a) ? "Alliance reward" : "Reward claimed", sk.col); } catch (e) {} }; }
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `@property --evga{syntax:"<angle>";inherits:false;initial-value:0deg}
.evk-hero.evg{box-shadow:0 0 0 1px color-mix(in srgb,var(--c) 40%,transparent),0 14px 46px color-mix(in srgb,var(--c) 24%,transparent)}
.evk-hero.evg::after{content:"";position:absolute;inset:0;padding:2px;pointer-events:none;z-index:4;background:conic-gradient(from var(--evga),transparent 0deg 220deg,color-mix(in srgb,var(--c) 70%,transparent) 290deg,#fff 318deg,var(--c) 330deg,transparent 360deg);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:evgspin 7s linear infinite}
.evk-hero.evg .evk-art{animation:evgbreath 16s ease-in-out infinite alternate;transform-origin:50% 40%}
.evk-hero.evg .evk-ht b{text-shadow:0 0 18px color-mix(in srgb,var(--c) 70%,transparent),0 2px 8px rgba(0,0,0,.8)}
.evk-hero.evg .evs-medal{filter:drop-shadow(0 0 12px color-mix(in srgb,var(--c) 70%,transparent));animation:evgmedal 4.5s ease-in-out infinite}
.sheet.evk .evs-say .evk-next{animation:evgpulse 2.8s ease-in-out infinite}
.sheet.evk .evs-nav button.evg-dot{position:relative;border-color:var(--sc);color:#fff;box-shadow:0 0 12px color-mix(in srgb,var(--sc) 45%,transparent)}
.sheet.evk .evs-nav button.evg-dot::after{content:"";position:absolute;top:-2px;right:-2px;width:9px;height:9px;border-radius:50%;background:#ff5a4a;box-shadow:0 0 8px #ff5a4a;animation:evgdot 1.6s ease-in-out infinite}
.sheet.evk .evs-h::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,color-mix(in srgb,var(--sc) 55%,transparent),transparent)}
@keyframes evgspin{to{--evga:360deg}}
@keyframes evgbreath{from{transform:scale(1.02)}to{transform:scale(1.08) translateY(-1.2%)}}
@keyframes evgmedal{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes evgpulse{0%,100%{box-shadow:0 6px 22px rgba(255,180,60,.22),0 0 0 0 color-mix(in srgb,var(--sc) 0%,transparent)}50%{box-shadow:0 6px 22px rgba(255,180,60,.3),0 0 26px 2px color-mix(in srgb,var(--sc) 45%,transparent)}}
@keyframes evgdot{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
@media (prefers-reduced-motion:reduce){.evk-hero.evg::after,.evk-hero.evg .evk-art,.evk-hero.evg .evs-medal,.sheet.evk .evs-say .evk-next,.sheet.evk .evs-nav button.evg-dot::after{animation:none}}`; document.head.appendChild(st); } catch (e) {} }, 0);
/* the season map arcs from v907 grow with the camera, so they read from the whole-galaxy view as the older ones do */
for (const c of [10, 11, 12, 13, 22, 23, 24, 25, 26]) { const tk = MARC[c].tick; MARC[c].tick = (W, A, st, t, T) => { try { arPtsScale(W, A); } catch (e) {} tk(W, A, st, t, T);
  const k = clamp(((W.cam && W.cam.dist) || 300) / 300, 1, 3); if (k > 1) for (const o of A.grp.children) if (o.isSprite) o.scale.multiplyScalar(k); }; }
