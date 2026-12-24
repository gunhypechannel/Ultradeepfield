/* v1305 THE LOOT ECONOMY (owner approved: "so rare loot means something and display loot stays cheap"). Server rules: tools/sql/ec_v1.sql.
   - Each source finds its own tier (the server decides; the hunt boards now show the new odds): pirates and patrols Common to Rare,
     monsters Rare and Epic, the Pyramid Depths Legendary and Mythic with a Depth-forged mark on monster-set pieces, Cubes, world bosses
     and Titans Legendary to Celestial (their find chance halved so their Mythic-and-up finds per fight stay the same).
   - Price bands: display-only cosmetics (banners, frames, wheel themes, clip frames, Advisor outfits) have a low ceiling, hull effects and
     set pieces a high floor. The Sell forms show the allowed range and grey out List outside it; the server refuses it anyway.
   - The Exchange fee grows with rarity (Epic +1 to Celestial +5 points); every Sell form shows the fee for that piece.
   - Trade once: Mythic and above are bound to their owner after one Exchange sale or trade ("Bound" on the tile).
   - Fusion (Locker > Hold > Fusion): five spare display cosmetics of one rarity make one random display cosmetic of the next rarity.
   Everything waits for the server's rules (udfEc.rules); without them (offline, or before ec_v1.sql is applied) the screens are as before. */
const EC = { r: null, at: 0, busy: 0, fz: null, fzBusy: 0 };
const EC_FZ_IN = ["lk_banner", "lk_frame", "lk_wheel", "lk_clip", "lk_adv", "tl_banner", "tl_frame"], EC_FZ_R = [2, 4, 5, 6, 7];
const ecOn = () => !!(EC.r && EC.r.v);
async function ecLoad(force) { if (EC.busy || !window.udfEc || !window.udfEc.rules) return; if (!force && EC.r && now() - EC.at < 300000) return; try { if (!xcOn()) return; } catch (e) { return; }
  EC.busy = 1; try { const r = await window.udfEc.rules(); if (r && r.v) { const was = !!EC.r; EC.r = r; if (!was && sheet && /^(xc|armory|lk2|sets|events|pirate|wboss|omega|gstar)$/.test(sheet.type)) renderSheet(); } } catch (e) {} finally { EC.busy = 0; EC.at = now(); } }
setInterval(() => { try { if (S && G.ready) ecLoad(); } catch (e) {} }, 60000); setTimeout(() => { try { if (S && G.ready) ecLoad(true); } catch (e) {} }, 9000);

/* ---------- bands and fees ---------- */
function ecSlotOf(it) { if (!it) return ""; if (it.slot) return it.slot; try { if (lkIs(it.def)) { const d = cosDef(lkIdOf(it.def)); return d ? "lk_" + d.k : ""; } } catch (e) {} return "cos"; }
function ecBand(kind, slot, rar, set) { const R = EC.r; if (!R) return null; const r = clamp(rar | 0, 1, 8); let k = "";
  if (kind === "cos") k = (R.disp || EC_FZ_IN).includes(slot) ? "show" : "hull"; else if (kind === "gear" && set) k = "hull";
  return k === "show" ? { k, lo: +R.min || 10, hi: +R.show[r - 1] } : k === "hull" ? { k, lo: +R.hull[r - 1], hi: +R.max || 5e7 } : { k: "", lo: +R.min || 10, hi: +R.max || 5e7 }; }
function ecFee(rar, kind) { const b = XC.bal, base = b && b.fee != null ? +b.fee : 5; return !ecOn() || kind === "mat" ? base : base + (+(EC.r.fa || [])[clamp(rar | 0, 1, 8) - 1] || 0); }
function ecRow(B, rar, fee) { const T = FS_TIER[clamp(rar | 0, 1, 8)], k = B.k;
  return `<div class="ecband k-${k || "any"}" style="--rc:${T[1]}"><span class="ecbk">${k === "show" ? "Display piece" : k === "hull" ? "Hull effect" : "Any price"}<small>${esc(T[0])}</small></span><span class="ecbr"><small>${k === "show" ? "Price ceiling" : k === "hull" ? "Price floor" : "Allowed"}</small><b>${k === "show" ? `up to ₵${fmt(B.hi)}` : k === "hull" ? `₵${fmt(B.lo)}+` : `₵${fmt(B.lo)}+`}</b></span><span class="ecbr"><small>Fee</small><b>${fee}%</b></span></div>`; }
function ecNote(B, fee, pr, tail) { const bad = pr >= 10 && B && (pr < B.lo || pr > B.hi);
  return bad ? `<span class="ecbad">${pr < B.lo ? `This piece sells for at least ₵${fmt(B.lo)}.` : `Display pieces of this rarity sell for at most ₵${fmt(B.hi)}.`}</span>${tail || ""}`
    : `${pr >= 10 ? `Fee ${fee}%: you receive <b>₵${fmt(pr - Math.ceil(pr * fee / 100))}</b> if it sells.` : `Set a price ${B && B.k === "hull" ? `of at least ₵${fmt(B.lo)}` : B && B.k === "show" ? `from ₵${fmt(B.lo)} to ₵${fmt(B.hi)}` : "of at least ₵10"}.`}${tail || ""}`; }
/* what the open Sell form is selling: kind, rarity, set, slot */
function ecCosById(id) { const s = String(id); return iaState().items.find(x => String(x.id) === s) || lkItems().find(x => String(x.id) === s) || null; }
function ecFix() { if (!ecOn()) return; try {
    const xp = document.getElementById("xcprice"), pk = XC.pick || "";
    if (xp && pk) { const f = fsOf(), g = pk[0] === "g" ? f.inv.find(x => x.id === pk.slice(2)) : null, mat = pk[0] === "m", rar = g ? g.t : mat ? +pk.slice(-1) : 1;
      if (g || mat) ecPut(xp.closest("label"), "xcfee", '[data-act="xcPost"]', mat ? { k: "", lo: 10, hi: 5e7 } : ecBand("gear", g.s, g.t, g.set), rar, ecFee(rar, mat ? "mat" : "gear"), +xp.value || 0, " The item is held safely by the Exchange until it sells, you cancel it, or it ends."); }
    const ap = document.getElementById("xcastart"); if (ap && pk[0] === "g") { const g = fsOf().inv.find(x => x.id === pk.slice(2)); if (g) { const B = ecBand("gear", g.s, g.t, g.set), fee = ecFee(g.t, "gear");
      ecRowAt(ap.closest("label"), B, g.t, fee); const n = [...(ap.closest(".xcsell") || document).querySelectorAll("p.note")].find(p => /Up to three auctions/.test(p.textContent)); if (n) n.innerHTML = n.innerHTML.replace(/minus the \d+% fee/, `minus the ${fee}% fee`);
      const pr = +ap.value || 0, btn = document.querySelector('[data-act="xcAucPost"]'); if (btn) btn.disabled = pr >= 10 && (pr < B.lo || pr > B.hi); } }
    const ip = document.getElementById("iaprice"), il = document.querySelector('[data-act="iaList"]');
    if (ip && il) { const it = ecCosById(il.dataset.id); if (it) { const rar = it.rar || 4; ecPut(ip.closest("label"), "iafee", '[data-act="iaList"]', ecBand("cos", ecSlotOf(it), rar, null), rar, ecFee(rar, "cos"), +ip.value || 0, " The Exchange holds it until it sells, you cancel, or it ends."); } }
    const vp = document.getElementById("vspr"); if (vp && VS.cur) { const x = VS.cur, it = (x.id && ecCosById(x.id)) || x, rar = x.rar || it.rar || 4;
      ecPut(vp.closest("label"), "vsfee", '[data-act="vsList"]', ecBand("cos", ecSlotOf(it), rar, null), rar, ecFee(rar, "cos"), +vp.value || 0, ""); }
  } catch (e) { console.warn("ec sell", e); } }
function ecRowAt(after, B, rar, fee) { if (!after || !B) return; let row = after.parentNode.querySelector(":scope > .ecband"); const h = ecRow(B, rar, fee);
  if (!row) { after.insertAdjacentHTML("beforebegin", h); } else if (row.outerHTML !== h) row.outerHTML = h; }
function ecPut(label, noteId, btnSel, B, rar, fee, pr, tail) { if (!B) return; ecRowAt(label, B, rar, fee); const n = document.getElementById(noteId); if (n) n.innerHTML = ecNote(B, fee, pr, tail);
  const btn = document.querySelector(btnSel); if (btn && pr >= 10 && (pr < B.lo || pr > B.hi)) btn.disabled = true; }
document.addEventListener("input", e => { const id = e.target && e.target.id; if (id === "xcprice" || id === "xcqty" || id === "iaprice" || id === "iahrs" || id === "vspr" || id === "xcastart") ecFix(); });
{ const x0 = shXc; shXc = function () { const h = x0.apply(this, arguments); if (ecOn() && sheet.tab === "sell") setTimeout(ecFix, 0); return h; }; }
{ const a0 = shArmory; shArmory = function () { let h = a0.apply(this, arguments); try { if (ecOn() && sheet.iaSell) setTimeout(ecFix, 0);
    h = h.replace(/(data-act="iaPick" data-id="(\d+)">#\d+)/g, (m, a, id) => { const it = ecCosById(id); return it && it.tb ? a + " · bound" : a; }); } catch (e) {} return h; }; }
{ const v0 = vsSellForm; vsSellForm = function () { const r = v0.apply(this, arguments); setTimeout(ecFix, 0); return r; }; }
setTimeout(() => { Object.assign(XC_ERR, { band: "that price is outside this piece's range (shown above the price)", top: "that rarity is already the highest", last: "keep one copy of each look", rarity: "all five need the same rarity", count: "pick five spare pieces", cap: "ten fusions a day; more tomorrow", equipped: "unequip it first" });
  try { IA_SRC.fuse = "Fusion"; } catch (e) {} }, 0);

/* ---------- Bound and Depth-forged on gear ---------- */
function ecMark(v) { if (!v || !Array.isArray(v.items)) return; const by = {}; for (const x of v.items) if (x && (x.bind || x.df)) by[x.id] = x; if (!Object.keys(by).length) return;
  let all = []; try { all = fsOf().inv.concat(xcVault().items || []); } catch (e) {} for (const it of all) { const x = by[it.sid]; if (x) { if (x.bind) it.bind = String(x.bind); if (x.df) it.df = 1; } } }
{ const m0 = invMirror; invMirror = function (v) { const r = m0.apply(this, arguments); try { ecMark(v); } catch (e) {} return r; }; }
{ const i0 = xcItemOf; xcItemOf = function (it) { const o = i0.apply(this, arguments); try { if (it && it.df) o.df = 1; } catch (e) {} return o; }; }
{ const b0 = lootBadge; lootBadge = function (it) { let h = b0.apply(this, arguments); try { if (it && (it.df || it.bind === "sold")) { const x = `${it.df ? `<i class="ecdf" title="Forged in the Pyramid Depths: only the Depths make these">⟁ Depth-forged</i>` : ""}${it.bind === "sold" ? `<i class="ecbd" title="Mythic and above trade once: this one is bound to its owner">Bound</i>` : ""}`;
    h = h ? h.replace(/<\/span>\s*$/, x + "</span>") : `<span class="lootb">${x}</span>`; } } catch (e) {} return h; }; }
try { if (typeof LT !== "undefined" && Array.isArray(LT.card)) LT.card.push(it => it && it.df ? `<p class="ecdfc">Forged only in the Pyramid Depths</p>` : ""); } catch (e) {}
/* the cosmetics grid (Sell tab, Locker): a piece bound by its one trade says Bound, not Pass */
{ const m0 = vsMine; vsMine = function () { const L = m0.apply(this, arguments); try { for (const x of L) { const it = ecCosById(x.id); if (it && it.tb) x.tb = 1; } } catch (e) {} return L; }; }
{ const t0 = vsTile; vsTile = function (x) { const h = t0.apply(this, arguments); return x && x.tb ? h.replace('<em class="vsb lock">Pass</em>', '<em class="vsb lock ecvb">Bound</em>') : h; }; }
{ const o0 = vsOpen; vsOpen = function () { const r = o0.apply(this, arguments); try { const x = VS.cur, el = document.getElementById("vsp"); if (x && x.tb && el) { const n = [...el.querySelectorAll(".vsinfo p.note")].find(p => /Void Pass/.test(p.textContent)); if (n) n.textContent = "Bound to you: Mythic and above trade only once."; } } catch (e) {} return r; }; }

/* ---------- the hunt boards: the new rarity by source ---------- */
{ const t0 = ltTierOdds; ltTierOdds = function (k, kill) { if (!ecOn()) return t0.apply(this, arguments); const kd = MS_KIND[k] || "";
    if (/^b/.test(k) || kd === "t" || k === "xcube") return kill ? { 5: .9, 6: .076, 7: .02, 8: .004 } : { 5: .96, 6: .032, 7: .007, 8: .001 };
    if (kd === "f") return { 1: .3, 2: .4, 3: .3 }; return kill ? { 3: .5, 4: .5 } : { 3: .6, 4: .4 }; }; }
{ const o0 = ltOdds; ltOdds = function (k, key) { const o = o0.apply(this, arguments); if (!ecOn()) return o; try { const kd = MS_KIND[k], hot = k === bsHot() ? 2 : 1, rp = ltResP(k, ltResN(k)) / 100;
    if (!kd || /^b/.test(k)) { o.p = Math.min(.95, .3 * hot + rp); o.txt = `Each fight 5%, +1.5% for every segment you break, +25% for the killing blow (at most 42%)${hot > 1 ? ", doubled this week" : ""}. Every piece is Legendary or better`; }
    else if (kd === "t") { o.p = Math.min(.95, msChance(k, true, false, false, key || "") * .5 * hot + rp); o.txt = "11% a win (3% in a Pantheon trial). Every piece is Legendary or better"; }
    else if (kd === "f" && k === "xcube") o.txt += ". Every piece is Legendary or better"; } catch (e) {} return o; }; }

{ const b0 = ltBoard; ltBoard = function (k) { const h = b0.apply(this, arguments); if (!h || !ecOn()) return h; try { const kd = MS_KIND[k] || "";
    const t = /^b/.test(k) || kd === "t" || k === "xcube" ? "" : kd === "f" ? "Pirates and patrols carry Common to Rare pieces; the rarer tiers come from Cubes, world bosses and Titans." : "Legendary and Mythic pieces of this set are forged only in the Pyramid Depths, marked Depth-forged.";
    return t ? h.replace('<p class="lthbf">', `<p class="lthbf ecdeep">${t}</p><p class="lthbf">`) : h; } catch (e) { return h; } }; }

/* ---------- Fusion: a page in the Locker's Hold ---------- */
function ecSpares() { const all = lkItems(), out = {}; const by = {};
  for (const x of all) if (x.status === "owned" && !x.bound && EC_FZ_IN.includes(x.slot) && EC_FZ_R.includes(x.rar | 0)) (by[x.def] = by[x.def] || []).push(x);
  for (const d in by) { const tot = all.filter(x => x.def === d && (x.status === "owned" || x.status === "escrow")).length, a = by[d].sort((p, q) => (p.serial | 0) - (q.serial | 0)), n = Math.min(a.length, tot - 1);
    if (n > 0) for (const x of a.slice(a.length - n)) (out[x.rar] = out[x.rar] || []).push(x); }
  return out; }
const ecNext = r => EC_FZ_R.find(x => x > r) || 0;
function ecFzArt(def) { try { return lkSw(def); } catch (e) { return "<b>◇</b>"; } }
function ecFuseHTML() { const sp = ecSpares(), on = ecOn() && !!(window.udfEc && window.udfEc.fuse) && iaOnline(), F = (EC.r && EC.r.fuse) || { cap: 10, today: 0 }, left = Math.max(0, (F.cap | 0) - (F.today | 0)), G0 = EC.fz;
  const card = r => { const L = sp[r] || [], nx = ecNext(r), T = FS_TIER[r], TN = FS_TIER[nx] || T, n = L.length, ok = on && n >= 5 && nx && left > 0 && !EC.fzBusy;
    return `<div class="ecfz" style="--rc:${T[1]};--nc:${TN[1]}"><div class="ecfzh"><span class="ecfzt"><b style="color:${T[1]}">${esc(T[0])}</b><i>→</i><b style="color:${TN[1]}">${esc(TN[0])}</b></span><small>${n} spare${n === 1 ? "" : "s"}</small></div>
      <div class="ecfzs">${Array.from({ length: 5 }, (_, i) => { const x = L[i]; return `<span class="ecfzp${x ? " on" : ""}" title="${x ? esc((cosDef(lkIdOf(x.def)) || {}).n || x.name || "") + " #" + x.serial : "Empty"}">${x ? ecFzArt(x.def) : ""}</span>`; }).join("")}<span class="ecfzo" aria-hidden="true">${nx ? "✦" : ""}</span></div>
      <button class="btn ${ok ? "amber" : "ghost"} sm" data-act="ecFuse" data-r="${r}" ${ok ? "" : "disabled"}>${!nx ? "Highest rarity" : n >= 5 ? `Fuse 5 into one ${esc(TN[0])}` : `${5 - Math.min(5, n)} more to fuse`}</button></div>`; };
  const got = G0 ? (() => { const T = FS_TIER[G0.rar] || FS_TIER[4], d = cosDef(lkIdOf(G0.def)); return `<div class="ecfzg" style="--rc:${T[1]}"><span class="ecfza">${ecFzArt(G0.def)}</span><div><small>Fused</small><b style="color:${T[1]}">${esc((d && d.n) || G0.name || "A new piece")} #${G0.serial}</b><em>${esc(T[0])} ${d && COS_K[d.k] ? esc(COS_K[d.k][0].toLowerCase()) : "display piece"} · in your Locker</em></div></div>`; })() : "";
  return `<div class="lk3hp ecfzw"><div class="lk3hph"><button class="lk3bk" data-act="lk3Hp" data-h="">‹ Hold</button><b>Fusion</b></div><div class="lk3hpb">
    <p class="ecfzi">Five spare display pieces of one rarity (a second copy of a banner, portrait frame, wheel theme, clip frame or Advisor outfit) fuse into one random display piece of the next rarity. You always keep one copy of every look. Free, ${on ? `${left} of ${F.cap | 0} left today` : "online only"}.</p>
    ${got}<div class="ecfzl">${[2, 4, 5, 6].map(card).join("")}</div></div></div>`; }
{ const h0 = lk2HoldHTML; lk2HoldHTML = function () { const st = lk2St(); if (st.hp === "fuse") { try { return ecFuseHTML(); } catch (e) { console.warn("ec fuse", e); st.hp = ""; } }
    const h = h0.apply(this, arguments); if (st.hp || !ecOn()) return h; try { const sp = ecSpares(), n = Object.values(sp).reduce((a, L) => a + L.length, 0), ready = Object.keys(sp).some(r => sp[r].length >= 5 && ecNext(+r));
      const t = `<button class="lk2h ecfzh2" style="--c:#ff9a5a" data-act="lk2Hold" data-h="fuse"><span class="lk2hi">⚛</span><b>Fusion</b><small>${n ? `${n} spare${n > 1 ? "s" : ""}` : "Five spares, one rarer"}</small>${ready ? `<em class="lk2dot"></em>` : ""}</button>`;
      return h.replace(/<\/div>\s*$/, t + "</div>"); } catch (e) { return h; } }; }
setTimeout(() => { const h1 = ACT.lk2Hold; Object.assign(ACT, {
  lk2Hold: d => { if (d && d.h === "fuse") { const st = lk2St(); st.tab = "hold"; st.hp = "fuse"; EC.fz = null; lk2R(); ecLoad(true); try { const b = document.querySelector("#sheetwrap .lk2hb"); if (b) b.scrollTop = 0; } catch (e) {} return; } return h1(d); },
  ecFuse: async d => { const r = +d.r, L = (ecSpares()[r] || []).slice(0, 5); if (L.length < 5 || EC.fzBusy || !window.udfEc || !window.udfEc.fuse) return; EC.fzBusy = 1; lk2R();
    try { const res = await window.udfEc.fuse(L.map(x => +x.id), xcKey()); if (res && res.v) iaSet(res.v);
      if (res && res.ok && res.got) { EC.fz = res.got; if (EC.r && EC.r.fuse) EC.r.fuse.today = (EC.r.fuse.today | 0) + 1; const T = FS_TIER[res.got.rar] || FS_TIER[4]; toast(`Fused: ${res.got.name || "a new piece"} #${res.got.serial} (${T[0]}) is in your Locker.`, "win"); try { SFX.fanfare(res.got.rar >= 6); } catch (e) {} }
      else toast(`Fusion didn't happen: ${xcErr(res && res.err)}.`, "warn"); } catch (e) { toast("The Exchange can't be reached right now.", "warn"); } finally { EC.fzBusy = 0; lk2R(); } } }); }, 900);

(() => { const st = document.createElement("style"); st.textContent = `
.ecband{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,.85fr);gap:6px;margin:6px 0 4px;padding:7px 9px;border-radius:11px;background:linear-gradient(160deg,color-mix(in srgb,var(--rc) 11%,rgba(9,13,24,.94)),rgba(6,9,16,.94)),repeating-linear-gradient(135deg,rgba(255,255,255,.025) 0 1px,transparent 1px 6px);background-blend-mode:normal;border:1px solid color-mix(in srgb,var(--rc) 34%,transparent)}
.ecband>span{display:flex;flex-direction:column;gap:1px;min-width:0;margin:0}.ecband>span>small{display:block;margin:0;font:600 9.5px Oxanium,sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase;color:#8fa6b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ecband>span>b{display:block;margin:0;font:700 13px Oxanium,sans-serif!important;letter-spacing:0!important;text-transform:none;color:#e8f2fb;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ecband>.ecbk{font:700 12.5px Oxanium,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--rc);white-space:nowrap}.ecband>.ecbk>small{color:color-mix(in srgb,var(--rc) 70%,#9fb4c4)}
.ecband.k-show>.ecbr:nth-child(2)>b{color:#ffd27a}.ecband.k-hull>.ecbr:nth-child(2)>b{color:#7af4ff}
.ecbad{color:#ff9a8a;font-weight:600}.lthbf.ecdeep{color:#d9b48a}.vsb.ecvb{color:#d8e4ff;background:rgba(40,48,90,.85);border-color:rgba(160,180,255,.5)}
.lootb .ecdf,.lootb .ecbd{font-style:normal;display:inline-block;margin:2px 4px 0 0;padding:1px 7px;border-radius:999px;font:700 10px Oxanium,sans-serif;letter-spacing:.06em;white-space:nowrap}
.lootb .ecdf{color:#ffd9a8;background:linear-gradient(90deg,rgba(160,70,20,.55),rgba(90,40,10,.55)),repeating-linear-gradient(60deg,rgba(255,200,140,.12) 0 2px,transparent 2px 5px);border:1px solid rgba(255,170,90,.55);text-shadow:0 0 6px rgba(255,140,60,.6)}
.lootb .ecbd{color:#d8e4ff;background:linear-gradient(90deg,rgba(60,70,120,.55),rgba(30,36,70,.55));border:1px solid rgba(160,180,255,.45)}
:is(.xcard,.fgcard,.fsi):has(.ecdf) .fsimg{filter:drop-shadow(0 0 5px rgba(255,140,60,.55)) saturate(1.15) contrast(1.06)}.fsi:has(.ecdf){box-shadow:inset 0 0 22px rgba(255,130,50,.10)}
#ltcer .ecdfc{margin:6px 0 0;font-size:11.5px;color:#ffd9a8}#ltcer .ecdfc b{font:700 11px Oxanium,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#ffb070;margin-right:6px}
.ecfzw .ecfzi{margin:0;font-size:12px;line-height:1.45;color:#b9aedb}
.ecfz{display:grid;gap:8px;padding:10px 12px;border-radius:14px;background:linear-gradient(165deg,color-mix(in srgb,var(--rc) 10%,#120f22),#0b0918 75%),repeating-linear-gradient(120deg,rgba(255,255,255,.022) 0 1px,transparent 1px 7px);border:1px solid color-mix(in srgb,var(--rc) 30%,transparent)}
.ecfzh{display:flex;align-items:center;gap:8px}.ecfzt{flex:1;display:flex;align-items:center;gap:7px;font:700 13px Oxanium,sans-serif}.ecfzt i{font-style:normal;color:#8a80a8}.ecfzh small{font-size:11.5px;color:#9d93bd}
.ecfzl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:10px}.ecfzs{display:grid;grid-template-columns:repeat(5,minmax(0,58px)) 30px;justify-content:space-between;gap:6px;align-items:center}.ecfzp{aspect-ratio:1;border-radius:10px;display:grid;place-items:center;overflow:hidden;background:rgba(0,0,0,.35);border:1px dashed rgba(201,166,255,.2)}
.ecfzp.on{border:1px solid color-mix(in srgb,var(--rc) 55%,transparent)}.ecfzp .lksw{border-radius:9px;font-size:16px}
.ecfzo{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:var(--nc);font-size:14px;background:radial-gradient(circle,color-mix(in srgb,var(--nc) 22%,transparent),transparent 70%),repeating-conic-gradient(color-mix(in srgb,var(--nc) 30%,transparent) 0 6deg,transparent 6deg 30deg);border:1px solid color-mix(in srgb,var(--nc) 45%,transparent)}
.ecfz .btn{justify-self:stretch}
.ecfzg{display:flex;gap:12px;align-items:center;padding:10px 12px;border-radius:14px;background:radial-gradient(120% 120% at 0% 50%,color-mix(in srgb,var(--rc) 18%,transparent),transparent 60%),linear-gradient(160deg,#16122a,#0b0918);border:1px solid color-mix(in srgb,var(--rc) 50%,transparent)}
.ecfza{width:54px;height:54px;flex:none;border-radius:12px;overflow:hidden;display:grid}.ecfzg>div{display:flex;flex-direction:column;min-width:0}.ecfzg small{font:600 10px Oxanium,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#9d93bd}.ecfzg b{font:700 14px Oxanium,sans-serif}.ecfzg em{font-style:normal;font-size:11.5px;color:#b9aedb}`;
  document.head.appendChild(st); })();
