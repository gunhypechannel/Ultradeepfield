/* v1270 VOID SHARDS ON THE SERVER (owner chose the Pocket Legends model: every recommended option). Dark until the server's sh_on is set.
   When it is on and the commander plays online, S.shards becomes a window onto the server wallet: reading it gives the server balance
   (plus changes still on their way), and every place in the game that adds or spends shards keeps working unchanged: a change is
   queued and sent as sh_earn (daily cap on the server) or sh_spend (checked against the balance). The first time, the save's balance
   is moved to the server as it stands (sh_import). Pack grants are credited by the server itself when they are collected. */
const SHW = { on: false, bal: 0, mute: 0, why: "", busy: 0, at: 0, seq: 0, inst: null, err: 0 };
const SH_QK = "udf_shq_v1";
function shQ() { try { const q = JSON.parse(localStorage.getItem(SH_QK) || "[]"); return Array.isArray(q) ? q.filter(x => x && x.u === G.me) : []; } catch (e) { return SHW.qm || (SHW.qm = []); } }
function shQSet(q) { try { localStorage.setItem(SH_QK, JSON.stringify(q.slice(-400))); } catch (e) { SHW.qm = q; } }
const shPend = () => shQ().reduce((a, x) => a + x.d, 0);
function shSecSync() { try { if (SEC && SEC.base) SEC.base.sh = SHW.bal; } catch (e) {} }
SHW.get = function () { return SHW.bal; };
SHW.set = function (v) { const n = Math.max(0, Math.round(+v || 0)), dlt = n - SHW.bal; SHW.bal = n; shSecSync(); if (!dlt || SHW.mute) return;
    const q = shQ(); q.push({ u: G.me, d: dlt, w: String(SHW.why || (dlt > 0 ? "earn" : "spend")).slice(0, 40), k: "c" + Date.now().toString(36) + (SHW.seq++).toString(36) + Math.random().toString(36).slice(2, 6) }); shQSet(q); setTimeout(shFlush, 40); };
function shInstall() { if (!S || !SHW.on) return; const d = Object.getOwnPropertyDescriptor(S, "shards"); if (d && d.get === SHW.get) return;
  Object.defineProperty(S, "shards", { get: SHW.get, set: SHW.set, enumerable: true, configurable: true }); SHW.inst = S; shSecSync(); }
function shUninstall() { if (!S) return; const d = Object.getOwnPropertyDescriptor(S, "shards"); if (d && d.get === SHW.get) { const v = SHW.bal; Object.defineProperty(S, "shards", { value: v, writable: true, enumerable: true, configurable: true }); } }
function shTake(v) { if (!v || typeof v.sh !== "number") return; SHW.v = v; SHW.bal = Math.max(0, v.sh + shPend()); shSecSync(); }
async function shFlush() { if (!SHW.on || SHW.busy || G.mode !== "online" || !window.udfXc || !window.udfXc.shEarn) return; SHW.busy = 1;
  try { for (let guard = 0; guard < 60; guard++) { const q = shQ(); if (!q.length) break; const x = q[0]; let r = null;
      try { r = x.d > 0 ? await window.udfXc.shEarn(Math.min(x.d, 1000), x.w, x.k) : await window.udfXc.shSpend(-x.d, x.w, x.k); } catch (e) { r = null; }
      if (!r) { SHW.err++; break; } /* offline or the call failed: keep it for later */
      const q2 = shQ(); const i = q2.findIndex(y => y.k === x.k); if (i >= 0) { if (x.d > 1000 && r.ok) { q2[i] = Object.assign({}, x, { d: x.d - 1000, k: x.k + "+" }); } else q2.splice(i, 1); } shQSet(q2);
      if (r.v) shTake(r.v); else if (r.err) { try { await shRefresh(true); } catch (e) {} }
      if (r.err === "funds") { try { toast("Your Void Shards were corrected to match the server.", "warn"); } catch (e) {} }
      if (r.err === "import") { SHW.on = false; shUninstall(); break; } }
  } finally { SHW.busy = 0; try { if (sheet) renderSheet(); render(); } catch (e) {} } }
async function shRefresh(force) { if (G.mode !== "online" || !S || !window.udfXc || !window.udfXc.shView) return; if (!force && now() - SHW.at < 45000) return; SHW.at = now();
  let v = null; try { v = await window.udfXc.shView(); } catch (e) { return; } if (!v || v.err) return;
  if (!v.on) { if (SHW.on) { SHW.on = false; shUninstall(); } return; }
  if (!v.migrated) { const d = Object.getOwnPropertyDescriptor(S, "shards"), local = d && d.get === SHW.get ? SHW.bal : Math.max(0, Math.round(+S.shards || 0)); let r = null; try { r = await window.udfXc.shImport(local); } catch (e) { return; } if (!r || !r.v) return; v = r.v; }
  const was = SHW.on; SHW.on = true; shTake(v); shInstall(); if (!was) shFlush(); }
setInterval(() => { try { if (SHW.on && S && SHW.inst !== S) shInstall(); } catch (e) {} }, 300);
setInterval(() => { try { shRefresh(false); if (SHW.on && shQ().length) shFlush(); } catch (e) {} }, 15000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(() => { try { shRefresh(true); } catch (e) {} }, 1500); });
/* pack grants: the server credits them when they are collected, so the save's copy changes without a call */
{ const p0 = pkApply; pkApply = function (c, sign) { if (!SHW.on) return p0.apply(this, arguments); SHW.mute++; try { return p0.apply(this, arguments); } finally { SHW.mute--; setTimeout(() => { try { shRefresh(true); } catch (e) {} }, 2500); } }; }
/* buying the Void Pass Premium is recorded by the server for this season */
setTimeout(() => { const v0 = ACT.vpPrem; if (v0) ACT.vpPrem = function () { SHW.why = "vp_prem:" + vpSeason() + ":" + cosSx(); try { return v0.apply(this, arguments); } finally { SHW.why = ""; } }; }, 0);
/* ---------- shard listings on the Exchange (xc_post_sh): the shards are held by the Exchange until they sell, are cancelled or end ---------- */
setTimeout(() => Object.assign(XC_ERR, { shprice: "that price per shard is outside the Exchange's limits", shday: "you've reached today's limit for selling Void Shards", young: "accounts can sell Void Shards from their fourth day", off: "shard trading isn't open yet", import: "your Void Shards are still being moved to the server", n: "list between ◆10 and ◆5,000" }), 0);
function shSellHTML() { if (!SHW.on) return ""; const n = Math.round(+(sheet.shN || 0)), pr = Math.round(+(sheet.shPr || 0)), b = XC.bal, fee = b ? b.fee : 5, hr = +(sheet.shHr || 72), per = n > 0 && pr > 0 ? Math.round(pr / n) : 0;
  return `<h2 class="sec">Void Shards</h2><div class="xcsell shsell"><p class="note">You hold <b>◆${fmt(SHW.bal)}</b>. Sell some for Galactic Credits; other commanders use them for the Void Pass and shop caches.</p>
    <label>Amount (◆) <input class="minput" id="shn" type="number" min="10" max="${Math.min(5000, SHW.bal)}" value="${n || ""}" placeholder="e.g. 100"></label><label>Price (₵) <input class="minput" id="shpr" type="number" min="1" value="${pr || ""}" placeholder="e.g. 10000"></label>
    <div class="xcdur">${[[24, "24 hours"], [72, "3 days"], [168, "7 days"]].map(([h, t]) => `<button class="${hr === h ? "on" : ""}" data-act="shHr" data-v="${h}">${t}</button>`).join("")}</div>
    <p class="note" id="shfee">${n >= 10 && pr > 0 ? `₵${fmt(per)} a shard. Fee ${fee}%: you receive <b>₵${fmt(pr - Math.ceil(pr * fee / 100))}</b> if it sells.` : "Between ◆10 and ◆5,000 a listing."} The Exchange holds the shards until they sell, you cancel, or the listing ends.</p>
    <button class="btn amber wide" data-act="shPost" ${n >= 10 && n <= SHW.bal && pr > 0 ? "" : "disabled"}>List ◆${fmt(n || 0)}</button></div>`; }
{ const h0 = shXc; shXc = function () { let h = h0.apply(this, arguments); try { if (sheet.tab === "sell" && xcOn() && !XC.bunOn && !XC.pick && SHW.on) { const a = '<h2 class="sec">Materials</h2>'; if (h.includes(a)) h = h.replace(a, shSellHTML() + a); } } catch (e) {} return h; }; }
setTimeout(() => Object.assign(ACT, {
  shHr: d => { sheet.shHr = +d.v; renderSheet(); },
  shPost: async () => { const n = Math.round(+(sheet.shN || 0)), pr = Math.round(+(sheet.shPr || 0)), hr = +(sheet.shHr || 72); if (!(n >= 10) || !(pr > 0)) return; if (shQ().length) { await shFlush(); }
    try { const r = await window.udfXc.shPost(n, pr, hr, xcKey()); if (r && r.ok) { sheet.shN = sheet.shPr = ""; if (r.sv) shTake(r.sv); toast(`◆${fmt(n)} listed on the Exchange for ₵${fmt(pr)}.`, "win"); try { xcLoad && xcLoad(true); } catch (e) {} }
      else toast(`Listing refused (${r && r.err === "shprice" ? `price between ₵${fmt(r.min)} and ₵${fmt(r.max)} for ◆${fmt(n)}` : xcErr(r && r.err)}).`, "warn"); } catch (e) { toast("Couldn't reach the Exchange. Please try again.", "warn"); } renderSheet(); } }), 0);
document.addEventListener("input", e => { const el = e.target; if (!el || (el.id !== "shn" && el.id !== "shpr") || !sheet || sheet.type !== "xc") return; sheet.shN = (document.getElementById("shn") || {}).value || ""; sheet.shPr = (document.getElementById("shpr") || {}).value || "";
  const n = Math.round(+sheet.shN || 0), pr = Math.round(+sheet.shPr || 0), f = document.getElementById("shfee"), btn = document.querySelector('[data-act="shPost"]'), b = XC.bal, fee = b ? b.fee : 5;
  if (f) f.innerHTML = n >= 10 && pr > 0 ? `₵${fmt(Math.round(pr / n))} a shard. Fee ${fee}%: you receive <b>₵${fmt(pr - Math.ceil(pr * fee / 100))}</b> if it sells. The Exchange holds the shards until they sell, you cancel, or the listing ends.` : "Between ◆10 and ◆5,000 a listing.";
  if (btn) { btn.disabled = !(n >= 10 && n <= SHW.bal && pr > 0); btn.textContent = `List ◆${fmt(n || 0)}`; } });
/* the shard card on the market, and shards arriving from the Exchange */
setTimeout(() => { const c0 = xcCard; xcCard = function (item, extra, rar) { try { if (item && item.kind === "sh") { const T = xcTier(5); return `<div class="xcard r5" style="--rc:${T[1]}"><span class="xci"><i class="lksw" style="--c1:#7b4bff;--c2:#c9a6ff">◆</i></span><div class="xcm"><b style="color:${T[1]}">${esc(item.name || "Void Shards")}</b><small>Void Shards · for the Void Pass and shop caches</small>${extra || ""}</div></div>`; } } catch (e) {} return c0.apply(this, arguments); }; }, 0);
{ const i0 = xcInbox; xcInbox = async function (quiet) { let had = 0; try { const L = await window.udfXc.inbox(); had = Array.isArray(L) && L.some(r => r.item && r.item.kind === "sh" && !(S.xcGot || []).includes(r.id)); if (had && !quiet) for (const r of L) if (r.item && r.item.kind === "sh" && !(S.xcGot || []).includes(r.id)) toast(r.reason === "bought" ? `${r.item.name} are in your wallet.` : `${r.item.name} came back from the Exchange.`, r.reason === "bought" ? "win" : "info"); } catch (e) {}
    const r = await i0.apply(this, arguments); if (had) try { await shRefresh(true); } catch (e) {} return r; }; }
