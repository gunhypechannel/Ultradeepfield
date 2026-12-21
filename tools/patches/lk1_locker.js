/* v1268 LOCKER COSMETICS ON THE EXCHANGE (owner: "when I go to sell items it still only shows flag ship gear and materials").
   Every Locker cosmetic (banners, frames, trails, auras, lasers, Advisor outfits, wheel themes, clip frames, animated skins) is a
   numbered server item (cos_def "lk:<id>"). What a commander already owns is claimed once per account (cos_lk_claim; the server
   mints at most one copy of each per account through that route). Once claimed, the server decides: sell it and it leaves your
   Locker, buy one and it arrives. Claimed pieces can be listed after a 3-day hold. They live in S.lkI, apart from the Armory's S.ia. */
const LK_RX = /^[a-z]{3,7}[A-Z]?\d{1,2}$/, LK_HOLD = 3 * 864e5, LK = { busy: 0, at: 0 };
const lkDefOf = id => "lk:" + id, lkIdOf = def => String(def || "").slice(3), lkIs = def => /^lk:/.test(String(def || ""));
function lkItems() { return S && Array.isArray(S.lkI) ? S.lkI : []; }
function lkHeld(it) { return it && it.src === "locker" && Date.parse(it.at) > now() - LK_HOLD ? Date.parse(it.at) + LK_HOLD - now() : 0; }
/* what this device owns that the server has not been told about yet */
function lkPending() { if (!S) return []; const C = cosOf(), done = S.lkC || {}, out = [];
  for (const id in C.own) if (C.own[id] && !done[id] && LK_RX.test(id) && cosDef(id)) out.push(id); return out; }
/* the server is the record for every claimed piece: keep the Locker in step with it */
function lkApply(items) { if (!S) return; const C = cosOf(), held = new Set(items.filter(x => x.status === "owned" || x.status === "escrow").map(x => lkIdOf(x.def))), done = S.lkC = S.lkC || {}; let ch = 0, gone = [], got = [];
  for (const id of held) { if (!done[id]) { done[id] = 1; ch = 1; } if (!C.own[id] && cosDef(id)) { C.own[id] = 1; got.push(id); ch = 1; } }
  for (const id in done) if (!held.has(id) && C.own[id]) { delete C.own[id]; for (const k in C.eq) if (C.eq[k] === id) C.eq[k] = null; gone.push(id); ch = 1; }
  if (ch) dirty(); return { got, gone }; }
async function lkClaim() { if (LK.busy || !iaOnline() || !window.udfXc || !window.udfXc.cosLkClaim) return; const ids = lkPending(); if (!ids.length) return; LK.busy = 1;
  try { for (let i = 0; i < ids.length; i += 300) { const part = ids.slice(i, i + 300), r = await window.udfXc.cosLkClaim(part.map(lkDefOf)); if (!r || !r.ok) break; const done = S.lkC = S.lkC || {}; for (const id of part) done[id] = 1; if (r.v) iaSet(r.v); }
    dirty(); if (sheet && sheet.type === "xc") renderSheet(); } catch (e) {} finally { LK.busy = 0; LK.at = now(); } }
/* split every server view: Locker pieces go to S.lkI, the Armory keeps the rest */
{ const s0 = iaSet; iaSet = function (v) { if (!v || !Array.isArray(v.items) || !S) return s0.apply(this, arguments);
    const lk = v.items.filter(x => lkIs(x.def)), rest = v.items.filter(x => !lkIs(x.def)); S.lkI = lk;
    let r; try { const res = lkApply(lk); if (res && res.got.length) setTimeout(() => { try { toast(res.got.length === 1 ? `${cosDef(res.got[0]).n} is in your Locker.` : `${res.got.length} cosmetics arrived in your Locker.`, "win"); } catch (e) {} }, 400); } catch (e) {}
    r = s0.call(this, Object.assign({}, v, { items: rest })); if (lkPending().length && now() - LK.at > 15000) setTimeout(lkClaim, 50); return r; }; }
setTimeout(() => Object.assign(XC_ERR, { hold: "Locker pieces can be listed 3 days after they join the server", locker: "Locker cosmetics can't be salvaged" }), 0);
function lkSw(def) { const d = cosDef(lkIdOf(def)); if (!d) return `<b>◇</b>`; return `<i class="lksw" style="--c1:${d.col};--c2:${d.col2}">${(COS_K[d.k] && COS_K[d.k][1]) || "◆"}</i>`; }
setTimeout(() => { const c0 = xcCard; xcCard = function (item, extra, rar) { try { if (item && item.kind === "cos" && lkIs(item.def)) { const d = cosDef(lkIdOf(item.def)), r = rar || item.t || 4, T = iaRar(r);
    return `<div class="xcard r${r}" style="--rc:${T[1]}"><span class="xci">${lkSw(item.def)}</span><div class="xcm"><b style="color:${T[1]}">${esc(item.name || (d ? d.n : "Cosmetic"))}</b><small>${esc(T[0])} ${d && COS_K[d.k] ? esc(COS_K[d.k][0].toLowerCase()) : "cosmetic"} · Locker${item.minted ? ` · ${item.minted} in the galaxy` : ""}</small>${extra || ""}</div></div>`; } } catch (e) {} return c0.apply(this, arguments); };
  const x0 = xsIcon; xsIcon = function (it) { try { if (it && it.kind === "cos" && lkIs(it.def)) return lkSw(it.def); } catch (e) {} return x0.apply(this, arguments); }; }, 0);
setTimeout(() => { const cf = ACT.xcConf; if (cf) ACT.xcConf = d => { try { const r = (XC.rows || []).find(x => String(x.id) === String(d.id)); if (r && r.item && lkIs(r.item.def) && cosDef(lkIdOf(r.item.def))) { const save = IA_TH[r.item.def]; IA_TH[r.item.def] = IA_TH[r.item.def] || { n: r.item.name, rar: 0 }; try { return cf(d); } finally { if (!save) delete IA_TH[r.item.def]; } } } catch (e) {} return cf(d); }; }, 0);
/* the Sell tab: every cosmetic you hold, Locker and Armory alike */
function lkSellHTML() { const ar = iaState().items.filter(x => x.status === "owned" && !x.bound), lk = lkItems().filter(x => x.status === "owned" && !x.bound), all = [...lk, ...ar], pend = lkPending().length, nb = lkItems().filter(x => x.status === "owned" && x.bound).length;
  const row = it => { const held = lkHeld(it), item = { kind: "cos", def: it.def, serial: it.serial, minted: it.minted, name: iaName(it), t: it.rar };
    return `<div class="lkrow">${xcCard(item, "", it.rar)}<div class="xcbuy">${held ? `<small class="note">Tradable in ${ftime(held)}</small>` : `<button class="btn sm" data-act="iaSellOpen" data-id="${it.id}">Sell</button>`}</div>${sheet.iaSell === it.id ? iaSellHTML(it) : ""}</div>`; };
  return `<h2 class="sec">Cosmetics</h2>${pend ? `<p class="note">Numbering ${pend} Locker piece${pend > 1 ? "s" : ""} with the Exchange…</p>` : ""}${nb ? `<p class="note">${nb} Void Pass piece${nb > 1 ? "s" : ""} can be traded once that season's Void Pass is bought with Void Shards on this account.</p>` : ""}<div class="xclist lklist">${all.map(row).join("") || '<p class="note">No cosmetics to sell yet. Locker pieces you own appear here once the Exchange has numbered them.</p>'}</div>`; }
{ const h0 = shXc; shXc = function () { let h = h0.apply(this, arguments); try { if (sheet.tab === "sell" && xcOn() && !XC.bunOn && !XC.pick) { if (lkPending().length && !LK.busy && now() - LK.at > 15000) setTimeout(lkClaim, 50); else if (now() - IA.at > 20000) setTimeout(() => iaSync(true, true), 50);
      const a = '<h2 class="sec">Materials</h2>'; if (h.includes(a)) h = h.replace(a, lkSellHTML() + a); } } catch (e) {} return h; }; }
document.addEventListener("input", e => { const el = e.target; if (!el || (el.id !== "iaprice" && el.id !== "iahrs") || !sheet || sheet.type !== "xc") return; sheet.iaPr = (document.getElementById("iaprice") || {}).value || ""; sheet.iaHr = +((document.getElementById("iahrs") || {}).value || 72);
  const f = document.getElementById("iafee"), b = XC.bal, fee = b ? b.fee : 5, pr = Math.round(+sheet.iaPr || 0); if (f) f.innerHTML = pr >= 10 ? `Fee ${fee}%: you receive <b>₵${fmt(pr - Math.ceil(pr * fee / 100))}</b> if it sells. The Exchange holds it until it sells, you cancel, or it ends.` : "Set a price of at least ₵10."; });
(() => { const st = document.createElement("style"); st.textContent = `.lksw{display:grid;place-items:center;width:100%;height:100%;border-radius:10px;font-style:normal;font-size:20px;color:#fff;text-shadow:0 1px 3px #000a;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.22),transparent 55%),repeating-linear-gradient(135deg,rgba(255,255,255,.06) 0 2px,transparent 2px 5px),linear-gradient(135deg,var(--c1),var(--c2))}
.lkrow{display:flex;flex-direction:column;gap:6px}.lkrow .xcbuy{justify-content:flex-end}`; document.head.appendChild(st); })();
