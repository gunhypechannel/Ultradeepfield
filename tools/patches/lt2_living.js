/* v1299 MYTHIC LIVING LOOT AND EXOTIC SIGNATURE PIECES (plan doc "Exchange and loot remaster", section "Mythic, Exotic and Celestial made
   unique"; server rules in tools/sql/lv_v1.sql, calls in window.udfLt; the game works without them).
   - Mythic pieces live: every enemy unit your fleets destroy while a Mythic piece is worn counts on that piece (the server keeps the count,
     capped per fight and per day). Three awakenings, at 100, 1,000 and 10,000 kills, each add a layer to the piece's look on your flagship,
     drawn with the Ascension layers (v1289): I a glyph ring of its set, II a spark trail, III its set's element. The stage shows on the
     piece's tile, in its inspect card and on the Exchange (listings carry it).
   - Exotic pieces are signature pieces: the server rolls a trait when one appears (a hue shift, one of the 24 Elder rune glyphs, one of
     the game's find tones, and a name made of the two), never repeated while unused ones remain. Tiles show the "1 of a kind" seal, the
     rune and the trait's name, the piece's art turns by its hue, and the tone plays when it is revealed or inspected.
   - Prism Dust: 2 for every Exotic salvaged or dismantled (server); 3 rerolls a trait (inspect card). Earn-only.
   Without the server (offline, or the SQL not applied yet) kills are counted on this device only and an Exotic gets a trait rolled here. */
const LV = { m: {}, dust: 0, cost: 3, ok: false, at: 0, acc: 0, busy: 0, ids: [] };
const LV_H = [-60, -45, -30, -18, 18, 30, 45, 60], LV_HW = ["Umbral", "Dusk", "Tide", "Drift", "Glint", "Ember", "Flare", "Nova"];
const LV_RN = ["Fehu", "Uruz", "Thurisaz", "Ansuz", "Raidho", "Kaunan", "Gebo", "Wunjo", "Hagalaz", "Naudiz", "Isa", "Jera", "Eihwaz", "Perthro", "Algiz", "Sowilo", "Tiwaz", "Berkanan", "Ehwaz", "Mannaz", "Laguz", "Ingwaz", "Dagaz", "Othala"];
const LV_SN = ["chime", "rise", "horn", "impact"], LV_AW = [100, 1000, 10000], LV_AWN = ["", "Awakening I", "Awakening II", "Awakening III"], LV_AWL = ["", "a glyph ring", "a spark trail", "its element"];
const lvStage = k => k >= 10000 ? 3 : k >= 1000 ? 2 : k >= 100 ? 1 : 0;
const lvRune = g => (typeof WHL_RUNES === "string" ? [...WHL_RUNES][g | 0] : "") || "✦";
/* a trait rolled on this device (only when the server's is not there) */
function lvRollLocal(it) { const h = typeof ascHash === "function" ? ascHash(String(it.id) + (it.set || "") + it.s) : (Math.random() * 1e9) | 0, hi = h % 8, g = (h >>> 3) % 24, sd = (h >>> 8) % 4;
  return { h: LV_H[hi], g, snd: sd, sn: LV_SN[sd], n: LV_HW[hi] + " " + LV_RN[g], local: 1 }; }
/* the server's lines onto the pieces in the hold (by their server id), or the device's own counts */
function lvApply() { try { if (!S || !fsBuilt()) return; const f = fsOf(), all = f.inv.concat((() => { try { return xcVault().items || []; } catch (e) { return []; } })());
    for (const it of all) { if (!it || it.t < 6 || it.t > 7) continue; const d = it.sid != null ? LV.m[it.sid] : null;
      if (d) { if (it.t === 6) { it.lvk = d.lvk | 0; it.lvs = d.lvs | 0; } if (d.xt) it.xt = d.xt; if (d.xr) it.xr = d.xr; }
      else if (it.t === 7 && !it.xt) it.xt = lvRollLocal(it);
      else if (it.t === 6) it.lvs = lvStage(it.lvk | 0); } } catch (e) {} }
async function lvLoad(force) { if (!window.udfLt || !S || LV.busy) return; if (!force && now() - LV.at < 240e3) return; if (typeof invOn === "function" && !(invOn() && INV.ready)) return;
  LV.busy = 1; try { const r = await window.udfLt.lvMine(); if (r && r.ok) { LV.ok = true; LT.lvOk = true; LV.m = {}; for (const x of r.items || []) LV.m[x.id] = x; LV.dust = r.dust | 0; LV.cost = r.cost || 3; LV.at = now(); lvApply(); try { fsBump(); } catch (e) {} } } catch (e) {} finally { LV.busy = 0; } }
{ const m0 = invMirror; invMirror = function () { const r = m0.apply(this, arguments); lvApply(); setTimeout(() => lvLoad(), 1500); return r; }; }
setInterval(() => { try { if (S && G.ready) lvLoad(); } catch (e) {} }, 300e3);
setTimeout(() => { try { lvApply(); } catch (e) {} }, 3000);

/* ---------- kills ---------- */
function lvKillsOf(rep) { if (!rep || rep.test || !rep.start && !rep.winner) return 0; const side = rep.kind === "defense" || rep.kind === "raid" ? "d" : "a", L = side === "a" ? rep.lossD : rep.lossA; let n = 0;
  for (const v of Object.values(L || {})) n += Math.max(0, +v || 0); return Math.min(400, Math.round(n)); }
function lvAwake(it, st) { try { const T = FS_TIER[6], el = document.createElement("div"); el.className = "lvaw"; el.style.setProperty("--sc", it.set ? ltCol(it.set) : T[1]);
    el.innerHTML = `<i class="lvawr">${[1, 2, 3].map(j => `<b class="${st >= j ? "on" : ""}"></b>`).join("")}</i><small>${esc(LV_AWN[st])}</small><b>${esc(fsItemName(it))}</b><span>${fmt(LV_AW[st - 1])} kills · it now wears ${esc(LV_AWL[st])}</span>`;
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("on")); el.addEventListener("click", () => el.remove()); setTimeout(() => { el.classList.remove("on"); setTimeout(() => el.remove(), 1200); }, 6500);
    lvxTone("rise"); setTimeout(() => { try { lvxTone("chime"); } catch (e) {} }, 1800); S.log.unshift({ t: S.t, msg: `${fsItemName(it)}: ${LV_AWN[st]} (${fmt(LV_AW[st - 1])} kills).`, kind: "win" }); if (S.log.length > 30) S.log.length = 30; } catch (e) {} }
function lvFlush() { if (!window.udfLt || !LV.ok || LV.busy || LV.acc <= 0) return; const ids = fsEquipped(fsOf()).filter(x => x.t === 6 && x.sid != null).map(x => x.sid); if (!ids.length) { LV.acc = 0; return; }
  const n = Math.min(400, LV.acc); LV.acc -= n; LV.busy = 1;
  window.udfLt.lvKill(ids, n, xcKey()).then(r => { if (r && r.ok) for (const x of r.res || []) { const prev = LV.m[x.id] || {}; LV.m[x.id] = Object.assign({}, prev, { id: x.id, lvk: x.lvk, lvs: x.lvs }); const it = fsOf().inv.find(y => y.sid === x.id); if (it) { it.lvk = x.lvk; it.lvs = x.lvs; if (x.up) lvAwake(it, x.lvs); } } else if (r && r.err !== "rate") LV.acc += n; try { fsBump(); } catch (e) {} })
    .catch(() => { LV.acc += n; }).finally(() => { LV.busy = 0; if (LV.acc > 0) setTimeout(lvFlush, 20e3); }); }
{ const a0 = addReport; addReport = function (rep) { const r = a0.apply(this, arguments); try { if (S && fsBuilt()) { const n = lvKillsOf(rep), eq = n ? fsEquipped(fsOf()).filter(x => x.t === 6) : [];
      if (eq.length) { if (LV.ok && eq.some(x => x.sid != null)) { LV.acc += n; clearTimeout(LV.ft); LV.ft = setTimeout(lvFlush, 12e3); }
        else for (const it of eq) { const s0 = lvStage(it.lvk | 0); it.lvk = (it.lvk | 0) + n; it.lvs = lvStage(it.lvk); if (it.lvs > s0) setTimeout(() => lvAwake(it, it.lvs), 2500); dirty(); } } } } catch (e) {} return r; }; }

/* ---------- the flagship's look: the best awakened Mythic piece worn adds its layers (with the Ascension code) ---------- */
function lvLook(f, r) { if (!f || !f.inv || !S) return r; let best = null; for (const it of fsEquipped(f)) if (it.t === 6 && BSET[it.set] && (it.lvs | 0) > 0 && (!best || it.lvs > best.lvs)) best = it; if (!best || !FS_LOOK[best.set]) return r;
  const fl = (r && r.fl) || "", i = fl.indexOf("~"), pre = i < 0 ? fl : fl.slice(0, i), P = i < 0 ? ["", "", "", "", "0"] : fl.slice(i + 1).split("."); while (P.length < 5) P.push(""); const k = best.set, st = best.lvs | 0;
  if (!P[3]) P[3] = k; if (st >= 2) P[4] = String(Math.max(+P[4] || 0, 1)); if (st >= 3 && !P[2]) P[2] = k;
  const o = r ? Object.assign({}, r) : { s: k, n: 0, t: 1 }; o.fl = pre + "~" + P.join("."); return o; }
{ const l0 = fsLookOf; fsLookOf = function (f) { const r = l0.apply(this, arguments); try { return lvLook(f, r); } catch (e) { return r; } }; }

/* ---------- tiles, cards, listings: the badges ---------- */
function lvBadge(it) { if (!it) return ""; let h = "";
  if (it.t === 6 && (it.lvk != null || it.lvs != null)) { const k = it.lvk | 0, st = it.lvs != null ? it.lvs | 0 : lvStage(k), nx = LV_AW[st];
    h += `<i class="lvb lvm s${st}" title="${st ? esc(LV_AWN[st]) : "Living Mythic"}: ${fmt(k)} kills${nx ? `, next awakening at ${fmt(nx)}` : ""}"><u>${[1, 2, 3].map(j => `<b class="${st >= j ? "on" : ""}"></b>`).join("")}</u>${st ? esc(LV_AWN[st]) : "Living"} · ${fmt(k)}${nx ? `/${fmt(nx)}` : ""} kills</i>`; }
  if (it.t === 7 && it.xt && it.xt.n) { const hi = Math.max(0, LV_H.indexOf(+it.xt.h)); h += `<i class="lvb lvx lvh${hi}" title="One of a kind: the ${esc(it.xt.n)} trait"><b>${esc(lvRune(it.xt.g))}</b>1 of a kind · ${esc(it.xt.n)}</i>`; }
  return h ? `<span class="lvbs">${h}</span>` : ""; }
{ const b0 = lootBadge; lootBadge = function (it) { const h = b0.apply(this, arguments); try { return h + lvBadge(it); } catch (e) { return h; } }; }
/* the Exotic's own tone when it is revealed */
LT.card.push((it, kind) => { if (it && it.t === 7 && it.xt && it.xt.sn) setTimeout(() => { try { lvxTone(it.xt.sn); } catch (e) {} }, 3800); return ""; });
LT.card.push(it => it && it.t === 6 && (it.lvk != null) ? `<p class="lvcard">A living piece: every kill while you wear it counts. It awakens at 100, 1,000 and 10,000.</p>` : "");

/* ---------- inspect: the count, the trait, Prism Dust and the reroll ---------- */
function lvInsHTML(it) { if (!it) return ""; if (it.t === 6) { const k = it.lvk | 0, st = it.lvs != null ? it.lvs | 0 : lvStage(k), nx = LV_AW[st], pv = st ? LV_AW[st - 1] : 0, p = nx ? Math.max(0, Math.min(1, (k - pv) / (nx - pv))) : 1;
    return `<div class="lvins lvm"><small>Living Mythic · ${fmt(k)} kills</small><div class="lvaws">${[1, 2, 3].map(j => `<span class="${st >= j ? "on" : ""}"><b>${["I", "II", "III"][j - 1]}</b><em>${fmt(LV_AW[j - 1])}</em><i>${esc(LV_AWL[j])}</i></span>`).join("")}</div>${nx ? `<div class="lvbar"><b style="width:${(p * 100).toFixed(1)}%"></b></div><p>${fmt(nx - k)} more kills to ${esc(LV_AWN[st + 1])}</p>` : `<p>Fully awakened.</p>`}${LV.ok ? "" : `<p class="lvoff">Counted on this device until the server's count is reachable.</p>`}</div>`; }
  if (it.t === 7 && it.xt) { const x = it.xt, can = LV.ok && it.sid != null && !x.local;
    return `<div class="lvins lvx"><small>Signature trait</small><div class="lvxt"><b class="lvrn">${esc(lvRune(x.g))}</b><span><b>${esc(x.n)}</b><em>Hue ${x.h > 0 ? "+" : ""}${x.h}° · glyph ${esc(LV_RN[x.g] || "")} · tone ${esc(x.sn || LV_SN[x.snd] || "")}${it.xr ? ` · rerolled ${it.xr}×` : ""}</em></span><button class="btn ghost sm" data-lv="tone">Hear it</button></div>
      ${can ? `<div class="lvrr"><span>Prism Dust <b>${fmt(LV.dust)}</b> · a reroll costs ${LV.cost}</span><button class="btn sm" data-lv="rr" ${LV.dust >= LV.cost ? "" : "disabled"}>Reroll trait</button></div><p>Salvage an Exotic for 2 Prism Dust. It can't be bought.</p>` : `<p class="lvoff">${x.local ? "Rolled on this device: the server rolls the real one when your hold syncs." : "Rerolls need the server."}</p>`}</div>`; }
  return ""; }
{ const i0 = bsInspect; bsInspect = function (set, slot, id, tier) { const r = i0.apply(this, arguments); try { const el = document.getElementById("bsins"); if (!el) return r; const f = fsOf(), all = f.inv.concat(xcVault().items), it = el.dataset.id ? all.find(x => x.id === el.dataset.id) : null;
      if (!it || (tier && tier !== it.t)) return r; const h = lvInsHTML(it); if (h) { const hd = el.querySelector(".bsihd"); if (hd) hd.insertAdjacentHTML("afterend", h); }
      if (it.t === 7 && it.xt) { el.classList.add("lvhx"); el.querySelector(".bsiart")?.classList.add("lvh" + Math.max(0, LV_H.indexOf(+it.xt.h))); try { lvxTone(it.xt.sn || "chime"); } catch (e) {} }
      if (!el.__lv) { el.__lv = 1; el.addEventListener("click", e => { const b = e.target.closest("[data-lv]"); if (!b) return; const it2 = all.concat(fsOf().inv).find(x => x.id === el.dataset.id); if (!it2) return;
        if (b.dataset.lv === "tone") { try { lvxTone((it2.xt && it2.xt.sn) || "chime"); } catch (er) {} }
        else if (b.dataset.lv === "rr") lvReroll(it2); }); } } catch (e) { console.warn("lv ins", e); } return r; }; }
async function lvReroll(it) { if (!window.udfLt || !LV.ok || it.sid == null || LV.busy) return; if (LV.dust < LV.cost) { toast(`A reroll needs ${LV.cost} Prism Dust.`, "warn"); return; } LV.busy = 1;
  try { const r = await window.udfLt.lvReroll(it.sid, xcKey()); if (r && r.ok) { LV.dust = r.dust | 0; LV.m[it.sid] = Object.assign({}, LV.m[it.sid] || {}, { id: it.sid, xt: r.xt, xr: ((LV.m[it.sid] || {}).xr | 0) + 1 }); it.xt = r.xt; it.xr = LV.m[it.sid].xr; toast(`New trait: ${r.xt.n}.`, "win"); try { lvxTone(r.xt.sn); } catch (e) {} try { fsBump(); } catch (e) {} }
    else toast(r && r.err === "dust" ? `A reroll needs ${LV.cost} Prism Dust.` : "The reroll didn't go through. Try again.", "warn"); } catch (e) { toast("The server can't be reached right now.", "warn"); } finally { LV.busy = 0; }
  try { const el = document.getElementById("bsins"); if (el && el.dataset.id === it.id) bsInspect(el.dataset.set, el.dataset.s, it.id); } catch (e) {} }

(() => { const st = document.createElement("style"); const HUE = LV_H.map((h, i) => `.fsi:has(.lvh${i}) .fsic,.xcard:has(.lvh${i}) .xci .fsimg,.ltcard:has(.lvh${i}) .ltart .fsimg,.bsiart.lvh${i} .fsimg,.lthbt:has(.lvh${i}) .fsimg{filter:hue-rotate(${h}deg) saturate(1.25)}`).join("\n");
  st.textContent = `${HUE}
.lvbs{display:flex;flex-wrap:wrap;gap:4px;margin:3px 0 2px}.lvb{font-style:normal;display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:999px;font:600 11px Oxanium,sans-serif;letter-spacing:.03em;white-space:nowrap}
.lvm{color:#ff8a9c;background:rgba(255,79,106,.1);border:1px solid rgba(255,79,106,.4)}.lvm u{display:inline-flex;gap:2px;text-decoration:none}.lvm u b{width:6px;height:6px;transform:rotate(45deg);border:1px solid rgba(255,138,156,.6)}.lvm u b.on{background:#ff4f6a;box-shadow:0 0 5px #ff4f6a}
.lvm.s3{color:#ffd0d8;border-color:#ff4f6a;background:linear-gradient(90deg,rgba(255,79,106,.22),rgba(255,79,106,.06))}
.lvx{color:#bdfff4;background:linear-gradient(90deg,rgba(63,242,214,.16),rgba(63,242,214,.04));border:1px solid rgba(63,242,214,.55);box-shadow:inset 0 0 8px rgba(63,242,214,.15)}.lvx b{font:700 12px system-ui,sans-serif;color:#3ff2d6;text-shadow:0 0 6px rgba(63,242,214,.6)}
.lvcard{margin:6px 0 0;font-size:11.5px;color:#ff9aab}
.lvins{margin:8px 0;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);text-align:left}.lvins>small{display:block;font:600 10.5px Oxanium,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8fa6b8;margin-bottom:6px}.lvins p{margin:6px 0 0;font-size:11.5px;color:#9fb4c4}.lvins .lvoff{color:#7f95a6}
.lvaws{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.lvaws span{display:grid;justify-items:center;gap:1px;padding:6px 4px;border-radius:10px;border:1px solid rgba(255,79,106,.2);background:rgba(0,0,0,.25);color:#8fa6b8}.lvaws b{font:700 14px Cinzel,Oxanium,serif;color:#a87884}.lvaws em{font:600 11px Oxanium,sans-serif;font-style:normal}.lvaws i{font:500 10.5px system-ui,sans-serif;font-style:normal;text-align:center}
.lvaws span.on{border-color:rgba(255,79,106,.6);background:radial-gradient(circle at 50% 20%,rgba(255,79,106,.18),rgba(0,0,0,.25) 70%);color:#ffd0d8}.lvaws span.on b{color:#ff4f6a;text-shadow:0 0 8px rgba(255,79,106,.6)}
.lvbar{height:6px;margin-top:8px;border-radius:3px;background:rgba(255,255,255,.07);overflow:hidden}.lvbar b{display:block;height:100%;background:linear-gradient(90deg,#a8283c,#ff4f6a),repeating-linear-gradient(90deg,rgba(255,255,255,.2) 0 1px,transparent 1px 4px);background-blend-mode:overlay}
.lvxt{display:flex;align-items:center;gap:10px}.lvxt .lvrn{flex:none;width:40px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:50%;font:700 22px system-ui,sans-serif;color:#3ff2d6;border:1px solid rgba(63,242,214,.5);background:radial-gradient(circle,rgba(63,242,214,.15),transparent 70%);text-shadow:0 0 8px rgba(63,242,214,.7)}
.lvxt>span{flex:1;min-width:0;display:grid}.lvxt>span b{font:700 14px Oxanium,sans-serif;color:#bdfff4}.lvxt>span em{font-style:normal;font-size:11px;color:#8fa6b8}
.lvrr{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;font-size:12px;color:#cfe2f0}.lvrr b{color:#3ff2d6}
.lvaw{position:fixed;left:50%;top:22%;z-index:9450;width:min(88vw,360px);transform:translate(-50%,14px);opacity:0;transition:opacity 1.1s ease,transform 1.4s ease;padding:14px 16px;border-radius:16px;text-align:center;background:radial-gradient(120% 90% at 50% 0%,color-mix(in srgb,var(--sc) 16%,transparent),transparent 60%),linear-gradient(170deg,#1a1020,#08060c 70%);border:1px solid rgba(255,79,106,.5);box-shadow:0 14px 40px rgba(0,0,0,.6)}
.lvaw.on{opacity:1;transform:translate(-50%,0)}.lvaw small{display:block;font:600 11px Oxanium,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#ff8a9c}.lvaw>b{display:block;font:700 16px Oxanium,sans-serif;color:#ffd0d8;margin:3px 0}.lvaw span{font-size:12px;color:#c9b4bc}
.lvawr{display:flex;gap:8px;justify-content:center;margin-bottom:6px}.lvawr b{width:10px;height:10px;transform:rotate(45deg);border:1px solid rgba(255,138,156,.6)}.lvawr b.on{background:#ff4f6a;box-shadow:0 0 8px #ff4f6a}
@media (prefers-reduced-motion:reduce){.lvaw{transition:none}}`; document.head.appendChild(st); })();
