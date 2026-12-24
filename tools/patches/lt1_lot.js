/* v1313 THE LOT PAGE (owner, on the Exchange lot sheet: "When I click buy nothing happens, and what could we do with the black space up
   top? Seem wasted").
   Why Buy did nothing: every Locker cosmetic (lk:* defs, e.g. "Sphinx Ascendant aura #1", lk:auraS8) was stopped by the Armory's
   "update the game to preview this cosmetic" guard on xcConf (it only knows Armory defs, and it wraps outside the Locker's own
   exemption), and its toast, like every toast, was drawn under the opaque lot sheet (#toasts lives inside #app, below #bzov). A buyer short
   of credits got a greyed Buy with no reason, and a finished purchase or a server refusal (gone / own / funds / frozen / sign in) was also
   only told in a hidden toast, while the sheet stayed as it was.
   Now: Locker cosmetics go straight to Confirm; every tap answers on the page itself (confirm with the balance after, "Buying...", a
   "Yours" reveal on the stage, or a plain reason in red); any toast raised while the lot is open is shown on top of it.
   The lot is a full-screen page: the top is a big live stage of the piece (the preview's own 3D scene for auras, planet skins, trails,
   lasers and banners, the Armory's live stage for its pieces, the turning card on the pedestal for the rest) with its rarity glow, serial,
   featured and deal badges and its name; the details, set count, Record, Prices, Inspect, Preview / try on, price and Buy sit pinned at
   the bottom. Side by side on wide screens. Wraps bzOv, bzLotHTML, bzLotRefresh, bzMount, vs3Free, vsClose, toast, ACT.xcConf, ACT.xcBuy. */
const LQ = { n: 0, st: "", msg: "", cls: "", got: 0, cd: 0, ro: null, mute: 0, free: null, mount: null };
function lqOn() { return !!(BZ.lot && (BZ.ov === "lot" || BZ.ov === "lot-buy")); }
function lqKnown(it) { return !!(it && it.kind === "cos" && (IA_TH[it.def] || bzLk(it.def))); }
function lqWhere(it) { if (!it) return "you"; if (it.kind === "gear" || it.kind === "mat") return "your Flagship hold"; if (it.kind === "sh") return "your Void Shards"; if (it.kind === "cos" && bzLk(it.def)) return "your Locker"; return "your collection"; }
function lqEnsure() { const r = BZ.lot; if (r && !(XC.rows || []).some(x => +x.id === +r.id)) XC.rows = (XC.rows || []).concat([Object.assign({}, r, { _bzx: 1 })]); }
function lqRow() { return BZ.lot ? bzRowById(BZ.lot.id) || BZ.lot : null; }
function lqKind(r) { const it = (r && r.item) || {}, d = it.kind === "cos" ? bzLk(it.def) : null; return d && bz3k(d) && typeof TH !== "undefined" ? "3d" : it.kind === "cos" && IA_TH[it.def] ? "ia" : "turn"; }
function lqDeal(r) { try { return typeof xcDealPct === "function" ? xcDealPct(r) : typeof xsDeal === "function" ? xsDeal(r) : 0; } catch (e) { return 0; } }
function lqStageHTML(r) { const it = r.item || {}, T = xcTier(r.rar || it.t || 1), k = lqKind(r), dl = lqDeal(r);
  const art = k === "3d" ? `<div class="lq3"><canvas></canvas></div>` : k === "ia" ? `<canvas class="bzia lqia" data-ia="${esc(it.def)}"></canvas>`
    : `<div class="bzturn lqturn"><div class="bzcard${(r.rar || 0) >= 7 ? " foil" : ""}">${it.kind === "gear" ? `<span class="xci lqshow" data-show="${xcShowEnc(it, r.rar)}" role="button" aria-label="Show ${esc(it.name || "this piece")}"><span class="fsimg ${fsGearCls(it)}"></span></span>` : bzArt(r, true)}</div></div>`;
  return `<div class="lqst k-${k}${LQ.st === "ok" ? " won" : ""}" style="--rc:${T[1]}"><i class="lqrays"></i><i class="lqdust"></i><div class="lqart">${art}<img class="bzped lqped" alt="" src="${bzPed()}"></div><i class="lqrim"></i>
    <div class="lqtop"><span class="lqgem"><i></i>${esc(T[0])}${it.serial ? ` · #${it.serial}${it.minted ? ` of ${it.minted}` : ""}` : ""}</span>${r.feat ? `<span class="lqchip lfeat">★ Featured</span>` : ""}${dl ? `<span class="lqchip ldeal">Deal −${dl}%</span>` : ""}</div>
    <div class="lqname"><b>${esc(r.name || it.name || "")}</b></div><div class="lqsold" aria-hidden="true">Yours</div></div>`; }
function lqDockHTML(r) { const it = r.item || {}, b = XC.bal, ends = r.exp ? new Date(r.exp).getTime() : 0, d = it.kind === "cos" ? bzLk(it.def) : null, ia = it.kind === "cos" && IA_TH[it.def], C = bzColOf(it), conf = XC.conf === +r.id && LQ.st !== "busy" && LQ.st !== "ok";
  const pv = (it.pv || []).some(h => h.k !== "orig") ? `<button class="xcpv" data-act="xcPv" data-id="${r.id}">Record</button>` : "";
  const extra = `<small>${r.qty > 1 && it.kind === "mat" ? `×${fmt(r.qty)} · ` : ""}Seller: ${esc(r.seller || "")}${ends ? ` · ends in <em data-lqcd="${ends}">${ftime(Math.max(0, ends - now()))}</em>` : ""}</small><span class="xcpvr">${pv}<button class="xcpv" data-act="xcPh" data-id="${r.id}">Prices</button>${it.kind === "gear" && BSET[it.set] ? `<button class="xcpv" data-act="xcIns" data-id="${r.id}">Inspect</button>` : ""}</span>`
    + `${XC.phOpen === r.id ? xcPhHTML(r.cat, r.rar, r.set || it.set || "") : ""}${XC.sel === r.id ? `<div class="xcpvl">${(it.pv || []).map(h => `<i>${h.k === "orig" ? `First listed by ${esc(h.by || "a commander")}` : h.k === "find" ? `Found by ${esc(h.by || "a commander")} · ${esc(h.src || "")}` : `${esc(h.from || "?")} → ${esc(h.to || "?")} for ₵${fmt(h.cr || 0)}`} · ${new Date(h.at || 0).toLocaleDateString()}</i>`).join("")}</div>` : ""}`;
  let act; if (r.mine) act = `<span class="lqyours">Your listing</span>`;
  else if (LQ.st === "ok") act = `<button class="btn amber lqbuy" data-act="bzOvX">Done</button>`;
  else if (LQ.st === "busy") act = `<button class="btn amber lqbuy" disabled>Buying…</button>`;
  else if (LQ.st === "gone") act = `<button class="btn ghost lqbuy" data-act="bzOvX">Back to the floor</button>`;
  else if (conf) act = `<button class="btn ghost" data-act="xcConf" data-id="">Cancel</button><button class="btn amber lqbuy lqconf" data-act="xcBuy" data-id="${r.id}">Confirm ₵${fmt(r.price)}</button>`;
  else act = `<button class="btn amber lqbuy" data-act="lqBuy" data-id="${r.id}">Buy</button>`;
  const bl = r.mine || LQ.st === "ok" ? "" : b && b.cr != null ? conf ? `Balance after: ₵${fmt(Math.max(0, b.cr - r.price))}` : `You have ₵${fmt(b.cr)}` : "";
  return `<div class="lqdk"><div class="lqin"><div class="lqchips">${bzTrendHTML(r)}${C ? `<span class="bzown">You own ${C[0]}/${C[1]} of ${esc(C[2])}</span>` : ""}${d || ia ? `<button class="btn ghost sm" data-act="bzPrev" data-id="${r.id}">${ia ? "Preview on my flagship" : "Preview in 3D · try on"}</button>` : ""}</div>
    <div class="xclist lqcard">${xcCard(it, extra, r.rar)}</div></div>${LQ.msg ? `<div class="lqmsg ${LQ.cls || "info"}" role="status">${esc(LQ.msg)}</div>` : ""}
    <div class="lqbar"><div class="lqpr"><b>₵ ${fmt(r.price)}</b>${bl ? `<small>${bl}</small>` : ""}</div><div class="lqbtns">${act}</div></div></div>`; }
function lqSay(msg, cls) { LQ.msg = msg || ""; LQ.cls = cls || "info"; lqRefresh(); }
function lqRefresh() { if (!lqOn()) return; const r = lqRow(), el = document.querySelector("#bzov .lqdk"); if (!r || !el) return; const sc = el.querySelector(".lqin"), y = sc ? sc.scrollTop : 0;
  el.outerHTML = lqDockHTML(r); const nu = document.querySelector("#bzov .lqin"); if (nu && y) nu.scrollTop = y; const st = document.querySelector("#bzov .lqst"); if (st) st.classList.toggle("won", LQ.st === "ok"); }
function lqMount() { try { if (!lqOn() || document.getElementById("vsp")) return; const r = lqRow(); if (!r || lqKind(r) !== "3d") return; let cv = document.querySelector("#bzov .lq3 canvas"); if (!cv || (VS.R && VS.R.rd && VS.R.rd.domElement === cv)) return; cv = lqFresh(cv);
    const d = bzLk(r.item.def); if (!d) return; vs3(cv, d); if (VS.R) VS.R.lt = 1;
    if (window.ResizeObserver && !LQ.ro) { LQ.ro = new ResizeObserver(() => { try { const R = VS.R, c = document.querySelector("#bzov .lq3 canvas"); if (!R || !R.lt || !c || R.rd.domElement !== c) return; const w = c.parentElement.clientWidth, h = c.parentElement.clientHeight; if (w > 20 && h > 20) { R.rd.setSize(w, h, false); R.cam.aspect = w / h; R.cam.updateProjectionMatrix(); } } catch (e) {} }); LQ.ro.observe(cv.parentElement); } } catch (e) { console.warn("lt", e); } }
/* a canvas whose WebGL context was released cannot take a new one: mount on a fresh canvas */
function lqFresh(cv) { if (!cv || !cv._lqu) { if (cv) cv._lqu = 1; return cv; } const nc = document.createElement("canvas"); nc._lqu = 1; cv.replaceWith(nc); return nc; }
function lqTick() { const els = document.querySelectorAll("#bzov [data-lqcd]"); if (!els.length) return; for (const el of els) { const left = +el.dataset.lqcd - now(); el.textContent = left > 0 ? ftime(left) : "ended"; } }
function lqStart() { clearInterval(LQ.cd); LQ.cd = setInterval(lqTick, 1000); setTimeout(lqMount, 60); setTimeout(() => { try { iaMount(); } catch (e) {} }, 60); }
function lqStop() { clearInterval(LQ.cd); LQ.cd = 0; try { if (LQ.ro) LQ.ro.disconnect(); } catch (e) {} LQ.ro = null; LQ.st = ""; LQ.msg = "";
  try { if (VS.R && VS.R.lt && !document.getElementById("vsp")) LQ.free(); } catch (e) {} setTimeout(() => { try { const hc = document.querySelector(".bzhero .bz3 canvas"); if (hc && !(VS.R && VS.R.rd && VS.R.rd.domElement === hc)) hc.replaceWith(document.createElement("canvas")); bzMount(); } catch (e) {} }, 80); }
function lqMirror(msg, kind) { const ov = document.getElementById("bzov"); if (!ov) return false; let box = ov.querySelector(".lqts"); if (!box) { box = document.createElement("div"); box.className = "lqts"; box.setAttribute("aria-live", "polite"); ov.appendChild(box); }
  for (const c of box.children) if (c.textContent === String(msg)) return true; const el = document.createElement("div"); el.className = "lqt " + (kind || "info"); el.textContent = String(msg); box.appendChild(el);
  while (box.children.length > 2) box.firstChild.remove(); setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 600); }, 3800); return true; }
setTimeout(() => { try {
  const h0 = bzLotHTML; bzLotHTML = function (r) { try { LQ.n++; LQ.st = ""; LQ.msg = ""; XC.conf = null; return `<div class="lqp" style="--rc:${xcTier(r.rar || (r.item || {}).t || 1)[1]}">${lqStageHTML(r)}${lqDockHTML(r)}</div>`; } catch (e) { console.warn("lt", e); return h0.apply(this, arguments); } };
  bzLotRefresh = lqRefresh;
  const o0 = bzOv; bzOv = function (kind) { const was = !!document.querySelector("#bzov.k-lot"); const r = o0.apply(this, arguments); try { const on = BZ.ov === "lot"; document.body.classList.toggle("lqlot", on); if (on) lqStart(); else if (was) lqStop(); } catch (e) {} return r; };
  const m0 = bzMount; bzMount = function () { if (lqOn()) return; return m0.apply(this, arguments); };
  const f0 = vs3Free; LQ.free = f0; vs3Free = function () { if (BZ.hold && VS.R && VS.R.lt && lqOn()) return; return f0.apply(this, arguments); };
  const c0 = vsClose; vsClose = function () { const r = c0.apply(this, arguments); if (lqOn()) setTimeout(lqMount, 120); return r; };
  const t0 = toast; toast = function (msg, kind) { try { if (document.getElementById("bzov")) { if (LQ.mute) return; if (lqMirror(msg, kind)) return; } } catch (e) {} return t0.apply(this, arguments); };
  const cf = ACT.xcConf, b0 = ACT.xcBuy; Object.assign(ACT, {
    /* Locker cosmetics have their own 3D preview: they go straight to Confirm (the Armory's guard only knows Armory pieces) */
    xcConf: d => { try { const id = +d.id, r = id ? (XC.rows || []).concat(BZ.lot ? [BZ.lot] : []).find(x => +x.id === id) : null; if (lqOn()) { LQ.msg = ""; if (LQ.st !== "ok") LQ.st = ""; lqEnsure(); }
        if (r && r.item && r.item.kind === "cos" && !IA_TH[r.item.def] && bzLk(r.item.def)) { XC.conf = id; renderSheet(); lqRefresh(); return; } } catch (e) {} const x = cf(d); lqRefresh(); return x; },
    lqBuy: d => { const r = bzRowById(d.id) || BZ.lot; if (!r) return; LQ.st = ""; LQ.msg = "";
      if (!xcOn()) return lqSay("The Exchange is offline right now. Connect and sign in to buy.", "err");
      const b = XC.bal; if (!b || b.cr == null) { lqSay("Checking your Galactic Credits… tap Buy again in a moment.", "info"); xcLoad("market"); return; }
      if (b.cr < r.price) return lqSay(`Not enough Galactic Credits: this lot is ₵${fmt(r.price)} and you have ₵${fmt(b.cr)} (₵${fmt(r.price - b.cr)} more to earn).`, "err");
      if (r.item && r.item.kind === "cos" && !lqKnown(r.item)) return lqSay("Update the game to preview this cosmetic before buying it.", "err");
      lqEnsure(); ACT.xcConf({ id: r.id }); },
    xcBuy: async d => { if (!lqOn()) return b0(d); if (LQ.st === "busy") return; const n0 = LQ.n, id = +d.id, r = bzRowById(id) || BZ.lot, it = (r && r.item) || {}; lqEnsure(); LQ.st = "busy"; LQ.msg = ""; lqRefresh();
      const U = window.udfXc, ub = U && U.buy; let res = null, er = null;
      if (ub) U.buy = function () { return Promise.resolve(ub.apply(this, arguments)).then(x => { res = x || { err: "key" }; if (x && x.ok && XC.bal && x.cr != null) XC.bal.cr = x.cr; return x; }, e => { er = e || {}; throw e; }); };
      const vf = xcVaultFx; xcVaultFx = function () {}; BZ.ov = "lot-buy"; LQ.mute = 1;
      try { await b0(d); } catch (e) { er = er || e || {}; } finally { if (U && U.buy !== ub) U.buy = ub; xcVaultFx = vf; LQ.mute = 0; if (BZ.ov === "lot-buy") BZ.ov = "lot"; }
      if (!lqOn() || LQ.n !== n0) return; const nm = (r && (r.name || it.name)) || "It";
      if (res && res.ok) { LQ.st = "ok"; LQ.got = id; lqSay(`${nm} is yours. Paid ₵${fmt(res.paid != null ? res.paid : r ? r.price : 0)}: delivering to ${lqWhere(it)}.`, "ok"); }
      else if (res) { const e = res.err; LQ.st = e === "gone" || e === "own" ? "gone" : ""; if (e === "funds" && XC.bal && res.cr != null) XC.bal.cr = res.cr; XC.conf = null;
        lqSay(e === "funds" ? `Not enough Galactic Credits${res.cr != null ? `: you have ₵${fmt(res.cr)}` : ""}. Nothing was charged.` : e === "gone" ? "Too late: this lot has already sold or ended. Nothing was charged." : `Couldn't buy: ${xcErr(e)}. Nothing was charged.`, "err"); }
      else if (er) { LQ.st = ""; lqSay(er.code === "unavailable" ? "Sign in to buy on the Exchange." : "No answer from the Exchange. Tap Confirm again: you will never be charged twice.", "err"); }
      else { LQ.st = ""; lqSay("Still finishing your last purchase. Give it a moment.", "info"); } } });
  for (const k of ["xcPh", "xcIns", "xcPv"]) { const f = ACT[k]; if (f) ACT[k] = d => { if (lqOn()) lqEnsure(); return f(d); }; }
  document.addEventListener("keydown", e => { if (e.key === "Escape" && document.querySelector("#bzov.k-lot") && !document.getElementById("vsp") && !document.getElementById("xcshow")) bzOv(); });
} catch (e) { console.warn("lt", e); } }, 400);
document.head.insertAdjacentHTML("beforeend", `<style>
#bzov.k-lot{padding:0;align-items:stretch;justify-content:stretch;background:#02050a}
#bzov.k-lot>.bzop{width:100%;max-width:none;height:100%;max-height:none;padding:0;border:0;border-radius:0;overflow:hidden;background:#02050a;display:flex}
#bzov.k-lot>.bzop>.x{top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));z-index:6}
.lqp{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column}
.lqst{position:relative;flex:1 1 auto;min-height:250px;overflow:hidden;background:radial-gradient(70% 60% at 50% 46%,color-mix(in srgb,var(--rc) 22%,#03060b),#03060b 72%);box-shadow:inset 0 -1px 0 color-mix(in srgb,var(--rc) 40%,transparent)}
.lqrays{position:absolute;left:50%;top:46%;width:170vmax;height:170vmax;margin:-85vmax 0 0 -85vmax;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--rc) 6%,transparent) 0 5deg,transparent 5deg 15deg);-webkit-mask-image:radial-gradient(closest-side,#000 8%,transparent 62%);mask-image:radial-gradient(closest-side,#000 8%,transparent 62%);animation:lqspin 140s linear infinite;pointer-events:none}
@keyframes lqspin{to{transform:rotate(360deg)}}
.lqdust{position:absolute;inset:0;pointer-events:none;opacity:.55;background-image:radial-gradient(1px 1px at 12% 18%,#cfe6ff 50%,transparent 51%),radial-gradient(1px 1px at 34% 72%,#9fb4d0 50%,transparent 51%),radial-gradient(1.5px 1.5px at 81% 26%,#fff3d6 50%,transparent 51%),radial-gradient(1px 1px at 66% 58%,#9fb4d0 50%,transparent 51%),radial-gradient(1px 1px at 22% 44%,#cfe6ff 50%,transparent 51%),radial-gradient(1px 1px at 91% 74%,#cfe6ff 50%,transparent 51%),radial-gradient(1px 1px at 48% 12%,#9fb4d0 50%,transparent 51%),radial-gradient(1.5px 1.5px at 7% 82%,#d8c8ff 50%,transparent 51%);background-size:340px 300px}
.lqart{position:absolute;left:0;right:0;top:clamp(44px,9%,70px);bottom:clamp(64px,15%,96px);container-type:size;--pw:min(86cqw,460px,80cqh)}
.lqart>.lq3{position:absolute;left:0;right:0;bottom:calc(var(--pw) * .06);height:min(calc(100cqh - var(--pw) * .06),94cqw,540px);-webkit-mask-image:radial-gradient(60% 62% at 50% 50%,#000 58%,transparent 100%);mask-image:radial-gradient(60% 62% at 50% 50%,#000 58%,transparent 100%)}
.lqart>.lq3 canvas{width:100%;height:100%;display:block}
.lqart>canvas.lqia{position:absolute;left:0;top:0;bottom:calc(var(--pw) * .1);width:100%;height:calc(100cqh - var(--pw) * .1)}
.lqart>.lqturn{inset:0 0 calc(var(--pw) * .19) 0;place-items:end center;perspective:900px}.lqart .bzcard.foil::after{display:none}
.lqart .bzcard{width:min(60cqw,calc(100cqh - var(--pw) * .19),340px);height:min(60cqw,calc(100cqh - var(--pw) * .19),340px)}
.lqart .bzcard .fsimg{width:88%;height:88%}.lqart .bzcard .bzgl{font-size:min(30vw,20vh,130px)}.lqart .bzcard .bzcp{transform:scale(.9);inset:0}
.lqart .lqshow{flex:none;position:relative;width:100%;height:100%;border:0;background:none;border-radius:18px;display:block}.lqart .lqshow .fsimg{position:absolute;inset:4%;width:auto;height:auto}
.lqart>.lqped{width:var(--pw);bottom:0}
.lqrim{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 70px color-mix(in srgb,var(--rc) 22%,transparent),inset 0 0 2px color-mix(in srgb,var(--rc) 45%,transparent)}
.lqtop{position:absolute;left:max(14px,env(safe-area-inset-left));right:64px;top:max(14px,env(safe-area-inset-top));display:flex;flex-wrap:wrap;gap:6px;z-index:3}
.lqgem{display:inline-flex;align-items:center;gap:7px;padding:5px 11px 5px 8px;border-radius:999px;background:rgba(2,5,10,.72);border:1px solid color-mix(in srgb,var(--rc) 55%,transparent);color:var(--rc);font:700 11px var(--f-display,system-ui);letter-spacing:.14em;text-transform:uppercase;box-shadow:0 0 16px color-mix(in srgb,var(--rc) 30%,transparent)}
.lqgem i{width:13px;height:13px;clip-path:polygon(50% 0,95% 30%,80% 100%,20% 100%,5% 30%);background:linear-gradient(135deg,#fff 0,var(--rc) 28%,color-mix(in srgb,var(--rc) 55%,#000) 62%,var(--rc) 80%,#fff 100%)}
.lqchip{padding:5px 10px;border-radius:999px;font:700 11px system-ui;letter-spacing:.06em;background:rgba(2,5,10,.72)}.lqchip.lfeat{color:#ffd36a;border:1px solid rgba(255,211,106,.5)}.lqchip.ldeal{color:#7dffb0;border:1px solid rgba(125,255,176,.45)}
.lqname{position:absolute;left:16px;right:16px;bottom:12px;text-align:center;z-index:3;pointer-events:none}
.lqname b{display:block;font:800 clamp(19px,5.6vw,30px)/1.15 var(--f-display,system-ui);letter-spacing:.03em;color:#f4f8ff;text-shadow:0 0 18px color-mix(in srgb,var(--rc) 70%,transparent),0 2px 4px #000;overflow-wrap:anywhere}
.lqsold{position:absolute;left:50%;top:40%;z-index:4;padding:8px 22px;border:2px solid var(--rc);border-radius:10px;color:var(--rc);background:rgba(2,5,10,.6);font:800 26px var(--f-display,system-ui);letter-spacing:.3em;text-transform:uppercase;text-shadow:0 0 14px color-mix(in srgb,var(--rc) 60%,transparent);transform:translate(-50%,-50%) rotate(-8deg);opacity:0;pointer-events:none;transition:opacity 1.2s ease}
.lqst.won .lqsold{opacity:1}
.lqst.won::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(105deg,transparent 35%,color-mix(in srgb,var(--rc) 22%,transparent) 50%,transparent 65%);background-size:300% 100%;animation:lqsweep 3.6s ease-out 1 forwards}
@keyframes lqsweep{from{background-position:130% 0}to{background-position:-130% 0}}
.lqdk{flex:0 0 auto;display:flex;flex-direction:column;gap:8px;padding:12px max(14px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));background:linear-gradient(180deg,#0b1724,#060d16);border-top:1px solid color-mix(in srgb,var(--rc,#5ff0ff) 30%,rgba(95,240,255,.2));color:#e6f2fb}
.lqdk>*{width:100%;max-width:720px;margin:0 auto}
.lqin{max-height:30vh;overflow-y:auto;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}
.lqchips{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.lqcard .xcard{padding:8px 12px}.lqcard .xci{display:none}.lqcard .xcm>b[style]{display:none}.lqcard .xsser{display:none}.lqcard .xcm small{font-size:12px}.lqcard .xcpvr{display:flex;gap:14px;margin-top:4px}
.lqmsg{padding:9px 12px;border-radius:10px;font-size:13px;line-height:1.35}
.lqmsg.err{background:rgba(255,90,90,.1);border:1px solid rgba(255,110,110,.5);color:#ffc4c4}.lqmsg.ok{background:color-mix(in srgb,var(--rc,#ffd36a) 12%,transparent);border:1px solid color-mix(in srgb,var(--rc,#ffd36a) 55%,transparent);color:#fff1d0}.lqmsg.info{background:rgba(95,240,255,.07);border:1px solid rgba(95,240,255,.3);color:#cfefff}
.lqbar{display:flex;align-items:center;justify-content:space-between;gap:12px}
.lqpr{min-width:0}.lqpr b{display:block;font:800 26px var(--f-display,system-ui);color:#ffe9a8;text-shadow:0 0 14px rgba(255,211,106,.35)}.lqpr small{display:block;font-size:11.5px;color:#9fb6c8}
.lqbtns{display:flex;gap:8px;align-items:center;flex:none}.lqbtns .btn{min-height:46px}
.lqbuy{min-width:132px;font-size:16px!important;letter-spacing:.12em}.lqbuy.lqconf{box-shadow:0 0 18px rgba(255,211,106,.45)}
.lqyours{font-size:13px;color:#9fe8ff;padding:8px 12px;border:1px solid rgba(95,240,255,.35);border-radius:10px}
.lqts{position:absolute;left:50%;top:max(60px,calc(env(safe-area-inset-top) + 52px));transform:translateX(-50%);z-index:8;display:flex;flex-direction:column;gap:6px;width:min(92%,460px);pointer-events:none}
.lqt{padding:9px 13px;border-radius:12px;background:rgba(10,22,34,.96);border:1px solid rgba(95,240,255,.4);border-left:3px solid #5ff0ff;color:#e8f6ff;font-size:13.5px;box-shadow:0 6px 18px rgba(0,0,0,.55);transition:opacity .5s}.lqt.warn{border-left-color:#ff9a6a}.lqt.win{border-left-color:#ffd36a}.lqt.out{opacity:0}
body.lqlot #bsins{z-index:99984}body.lqlot .iarev{z-index:99986}
@media (min-width:700px) and (min-aspect-ratio:5/4){.lqp{flex-direction:row}.lqst{flex:1.3 1 0;min-height:0}.lqdk{flex:0 0 min(500px,38%);max-width:none;justify-content:center;gap:12px;border-top:0;border-left:1px solid color-mix(in srgb,var(--rc,#5ff0ff) 30%,rgba(95,240,255,.2));padding-top:max(60px,env(safe-area-inset-top))}.lqin{max-height:none;flex:0 1 auto}.lqcard .xcm small{font-size:13.5px}.lqchips .bzown{font-size:13px}.lqdk>*{max-width:none}}
@media (prefers-reduced-motion:reduce){.lqrays{animation:none}.lqst.won::after{animation:none}}
</style>`);
