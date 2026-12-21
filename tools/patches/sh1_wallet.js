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
setTimeout(() => { const v0 = ACT.vpPrem; if (v0) ACT.vpPrem = function () { SHW.why = "vp_prem:" + vpSeason(); try { return v0.apply(this, arguments); } finally { SHW.why = ""; } }; }, 0);
