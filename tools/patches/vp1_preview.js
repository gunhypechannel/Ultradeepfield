/* v1283 THE PREVIEW, REMASTERED (owner: "Lots of previews not working how do we fix all of them and improve the view system to make
   it faster and cleaner, i want this consignment to be amazing").
   The cosmetic preview (#vsp: Exchange, Sell, Market, Showroom, caches) shows every piece full size: portrait frames round your own
   portrait, Advisor outfits at full height, wheel themes as a large wheel, clip frames as a whole card, and Armory pieces (thrusters,
   firing effects, colours, arrivals) on the Armory's own live flagship stage instead of a small swatch. Before, those flat pictures were
   sized for a small card and collapsed to nothing in the big stage.
   Faster: the 3D stage keeps one renderer between previews (its shaders stay compiled), so the next preview opens at once; the renderer
   is let go a minute after the last preview closes.
   Banners without art show the dark cloth of their card (they washed out to white) and warp trails are bright enough to see.
   Cleaner: ‹ › arrows on the picture (and swipe, and the arrow keys) step through the pieces of the grid it was opened from, with
   "3 / 12"; on wide or short screens the picture and the details sit side by side. Equip, Sell, wishlist, try-on, prices and recent
   sales stay as they were. */
const VP = { keep: null, idle: 0 };
/* the pieces the arrows step through: the grid's current category when the open piece is in it */
function vpNav() { const L = (VS.list || []).filter(x => x && x.k), cur = VS.cur, cat = (typeof sheet !== "undefined" && sheet && sheet.vsCat) || "all";
  const F = cat !== "all" ? L.filter(x => vsCatOf(x.def) === cat) : L; return cur && F.some(x => x.k === cur.k) ? F : L; }
function vpStep(n) { const L = vpNav(), cur = VS.cur; if (L.length < 2 || !cur) return; const i = Math.max(0, L.findIndex(x => x.k === cur.k)); vsOpen(L[(i + n + L.length) % L.length].k); }
/* dress the preview vsOpen just built */
function vpDress() { const el = document.getElementById("vsp"), x = VS.cur; if (!el || !x) return; const st = el.querySelector(".vsbox>.vs3, .vsbox>.vs2"); if (!st) return;
  const d = vsLkD(x.def); st.dataset.k = d ? d.k : IA_TH[x.def] ? "ia" : "";
  /* a portrait frame goes round your own portrait */
  const fav = st.querySelector(".pfr .cfav"); if (fav && typeof avCanvas === "function") { fav.outerHTML = avCanvas(G.me, "avc vpav"); try { thumbs(st); } catch (e) {} }
  /* an Armory piece plays on the Armory's flagship stage */
  if (!d && IA_TH[x.def] && st.classList.contains("vsia")) { st.innerHTML = `<canvas class="vpia" data-ia="${esc(x.def)}" aria-label="${esc(IA_TH[x.def].n)} on a flagship"></canvas>`; try { iaMount(); } catch (e) {} }
  /* the 3D picture follows the stage when it changes size (the Sell form makes a side-by-side box taller) */
  if (st.classList.contains("vs3") && typeof ResizeObserver !== "undefined") { const ro = new ResizeObserver(() => { const R = VS.R; if (!st.isConnected) { ro.disconnect(); return; } if (!R || !R.rd || !R.cam) return; const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; R.rd.setSize(w, h, false); R.cam.aspect = w / h; R.cam.updateProjectionMatrix(); }); ro.observe(st); }
  const L = vpNav(); if (L.length > 1) { const i = Math.max(0, L.findIndex(y => y.k === x.k));
    st.insertAdjacentHTML("beforeend", `<button class="vpnav l" data-act="vpStep" data-d="-1" aria-label="Previous piece">‹</button><button class="vpnav r" data-act="vpStep" data-d="1" aria-label="Next piece">›</button><em class="vpn">${i + 1} / ${L.length}</em>`);
    let sx = 0, sy = 0; st.addEventListener("touchstart", e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
    st.addEventListener("touchend", e => { const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dy) < 45) vpStep(dx < 0 ? 1 : -1); }, { passive: true }); } }
setTimeout(() => { if (typeof vsOpen !== "function") return; const o0 = vsOpen; vsOpen = function () { const r = o0.apply(this, arguments); try { vpDress(); } catch (e) { console.warn("vp", e); } return r; }; }, 5);
/* one 3D renderer for the preview, kept between pieces */
function vpIdle() { clearTimeout(VP.idle); VP.idle = setTimeout(() => { if (document.getElementById("vsp")) return vpIdle(); const K = VP.keep; VP.keep = null; if (!K) return; try { K.rd.dispose(); K.rd.forceContextLoss && K.rd.forceContextLoss(); } catch (e) {} }, 60000); }
setTimeout(() => { if (typeof vs3 !== "function" || typeof vs3Free !== "function") return; const f0 = vs3, free0 = vs3Free;
  vs3Free = function () { const R = VS.R, K = VP.keep; if (!R || !K || R.rd !== K.rd) return free0.apply(this, arguments);
    cancelAnimationFrame(VS.raf); VS.raf = 0; VS.R = null;
    try { R.sc.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map && m.map.userData && m.map.userData.vs) m.map.dispose(); m.dispose(); }); }); } catch (e) {}
    vpIdle(); };
  vs3 = function (cv, d) { if (!cv || typeof TH === "undefined" || !cv.closest || !cv.closest("#vsp")) return f0.apply(this, arguments);
    clearTimeout(VP.idle); let K = VP.keep; try { if (K && K.rd.getContext().isContextLost()) { VP.keep = K = null; } } catch (e) { VP.keep = K = null; }
    if (!K) { const r = f0.call(this, cv, d); if (VS.R && VS.R.rd) VP.keep = { rd: VS.R.rd, cv }; return r; }
    cv.replaceWith(K.cv); const RC = TH.WebGLRenderer; TH.WebGLRenderer = function () { return K.rd; }; try { return f0.call(this, K.cv, d); } finally { TH.WebGLRenderer = RC; } }; }, 5);
setTimeout(() => Object.assign(ACT, { vpStep: d => vpStep(+d.d || 1) }), 0);
document.addEventListener("keydown", e => { if (!document.getElementById("vsp") || /^(INPUT|SELECT|TEXTAREA)$/.test((e.target && e.target.tagName) || "")) return; if (e.key === "ArrowRight") vpStep(1); else if (e.key === "ArrowLeft") vpStep(-1); });
(() => { const st = document.createElement("style"); st.textContent = `
#vsp .vsbox>.vs3,#vsp .vsbox>.vs2{position:relative}
#vsp .vs2>.cpv{width:100%;height:100%;aspect-ratio:auto;border-radius:0;transform:none!important}
#vsp .vs2>.cpv.pfr .cfr{width:auto;height:64%;aspect-ratio:1;padding:6px}
#vsp .vs2>.cpv.pfr .cfr.art{padding:10px}#vsp .vs2>.cpv.pfr .cfrimg{max-width:none;max-height:none}
#vsp .vs2 .vpav,#vsp .vs2 .pfr .cfav{width:100%!important;height:100%!important;border-radius:50%!important;border:0!important;box-shadow:none!important;font-size:64px}
#vsp .vs2>.cpv.pwh i{width:auto;height:76%}
#vsp .vs2>.cpv.padv{background:radial-gradient(ellipse 45% 70% at 50% 62%,color-mix(in srgb,var(--c1) 34%,transparent),transparent 70%),radial-gradient(circle at 50% 50%,#121a33,#05070f 75%)}#vsp .vs2>.cpv.padv img{filter:drop-shadow(0 0 18px color-mix(in srgb,var(--c1) 45%,transparent))}
#vsp .vs2>.cpv.pcl{width:auto;height:88%;aspect-ratio:9/12;margin:auto;border-radius:12px}
#vsp .vs2>.cpv.pcl i{font-size:12px}#vsp .vs2>.cpv.pcl b{font-size:24px}#vsp .vs2>.cpv.pcl small{font-size:12px}
#vsp .vs2.vsia{display:block}#vsp .vs2 .vpia{display:block;width:100%;height:100%}
#vsp .vpnav{position:absolute;top:50%;transform:translateY(-50%);z-index:2;width:40px;height:58px;padding:0;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(4,8,14,.55);color:#fff;font:700 28px/1 Oxanium,sans-serif;display:grid;place-items:center;cursor:pointer;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
#vsp .vpnav.l{left:8px}#vsp .vpnav.r{right:8px}#vsp .vpnav:active{background:rgba(40,60,80,.7)}
#vsp .vpn{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);z-index:2;font:600 12px Oxanium,sans-serif;letter-spacing:.08em;padding:3px 10px;border-radius:999px;background:rgba(4,8,14,.6);color:#cfe3f5;font-style:normal;pointer-events:none}
@media (min-width:760px) and (min-aspect-ratio:1/1),(min-width:760px) and (max-height:640px){
#vsp{align-items:center}
#vsp .vsbox{width:min(1000px,100%);display:grid;grid-template-columns:minmax(0,1.35fr) minmax(290px,1fr);max-height:92vh;overflow:hidden}
#vsp .vsbox>.vs3,#vsp .vsbox>.vs2{height:auto;min-height:min(62vh,460px);border-radius:20px 0 0 20px}
#vsp .vsbox>.vsinfo{max-height:92vh;overflow:auto;padding:48px 18px 18px;justify-content:center}}`; document.head.appendChild(st); })();
