/* v1318 the set tiers on screen and the new odds (rt1_stage.js holds the table; the server's rules are tools/sql/rt_v1.sql).
   - The odds, the same numbers as the server's inv_tier: a kill at tier I finds Legendary 10%, Mythic 2.5%, Exotic 0.6%, Celestial
     0.15%; at tier VIII Legendary 28%, Mythic 9%, Exotic 3%, Celestial 1%; straight steps between; damage only a quarter of each; the rest
     Epic or Rare, Epic a larger share at higher tiers (a kill 50% to 60%, damage 40% to 50%).
   - Offline play (no server inventory) rolls these odds here (bsRollTier). With the server's inventory the hunt boards show them once the
     server says it rolls them (ec_rules 'rt'); until then they show the server's current odds.
   - The Set Book card and the flagship's set panel (Locker > Flagship > Sets) show the tier as a row of 8 pips with "Tier IV",
     "Rare to Celestial" and the bonus factor; the hunt board says the tier instead of "Legendary and Mythic only from the Depths".
   - Commander level gates (RT_LV in rt1_stage.js): below a set's level, fsSetCounts leaves that set out of YOUR flagship's counts, so its
     bonuses, Nemesis, Invasion Bane, Ascension, its look, its battle hull effects and specials and its map effects stay off (they all
     count sets there). Pieces still drop, trade, show and can be worn; every screen counts them with the raw count (rtRawCounts) and shows
     "Unlocks at Commander Lv N" with the bonuses greyed. Other commanders' gear is counted as before (their level is not known here).
   - When your level reaches a set you own pieces of, a one-time reveal: "<Set> awakened" (S.rtAw remembers which sets are open; the
     first check marks the ones already open quietly).
   - The full set is the goal: the Set Book card, the flagship's set panel, the hunt board and the piece inspect sheet show a full-set box
     with the x/8 worn bar and the 8-piece bonus by name. */
function rtOdds(k, kill) { const s = rtStage(k); if (!s) return null; const f = (s - 1) / 7, m = kill ? 1 : .25;
  const c = (.0015 + f * .0085) * m, e = (.006 + f * .024) * m, y = (.025 + f * .065) * m, l = (.10 + f * .18) * m, ep = (kill ? .5 : .4) + f * .1, r = 1 - c - e - y - l;
  return { 3: r * (1 - ep), 4: r * ep, 5: l, 6: y, 7: e, 8: c }; }
function rtRoll(k, kill) { const o = rtOdds(k, kill); let r = Math.random(); for (const t of [8, 7, 6, 5, 4]) { if (r < o[t]) return t; r -= o[t]; } return 3; }
/* the server rolls these odds (or the game rolls them here, offline) */
function rtLive() { try { if (typeof invOn === "function" && invOn()) return !!(EC.r && EC.r.rt); } catch (e) {} return true; }
const RT_COL = ["", "#8fb4c8", "#7fd0e0", "#6fe0c0", "#a8e070", "#ffd27a", "#ffb04a", "#ff8a6a", "#ffe9a8"];
function rtPips(k) { const s = rtStage(k); return `<span class="rtpp" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7, 8].map(i => `<span class="${i <= s ? "on" : ""}"></span>`).join("")}</span>`; }
/* ---------- commander level gates ---------- */
const rtLvOf = k => RT_LV[k] | 0;
const rtLocked = k => { const L = rtLvOf(k); if (!L) return false; try { return myCmdLv() < L; } catch (e) { return false; } };
const rtRawCounts = fsSetCounts;
const rtMine = items => { try { const f = S && S.fs; if (!f || !Array.isArray(f.inv) || !Array.isArray(items) || !items.length) return false; for (const it of items) if (!f.inv.includes(it)) return false; return true; } catch (e) { return false; } };
fsSetCounts = function (items) { const c = rtRawCounts.apply(this, arguments); try { if (rtMine(items)) for (const k in c) if (rtLocked(k)) delete c[k]; } catch (e) {} return c; };
const rtWornRaw = k => { try { return rtRawCounts(fsEquipped(fsOf()))[k] || 0; } catch (e) { return 0; } };
const rtB8 = k => { const B = BSET[k], r = B && B.b && B.b.find(x => x[0] === 8); return r ? Object.entries(r[1]).map(([a, v]) => `${FS_STAT[a] || a} ${fsPct(a, v)}`).join(", ") : ""; };
function rtLockTxt(k) { const L = rtLvOf(k); let me = 0; try { me = myCmdLv(); } catch (e) {} return `Unlocks at Commander Lv ${L}${me ? ` · you are Lv ${me}` : ""}`; }
/* the full-set box: the x/8 worn bar, the 8-piece bonus, and the lock when the commander is below the set's level */
function rtFull(k, w) { const B = BSET[k]; if (!B) return ""; w = Math.min(8, w == null ? rtWornRaw(k) : w); const lk = rtLocked(k), L = rtLvOf(k);
  const extra = FS_LOOK[k] ? ` · Ascension · ${esc(FS_LOOK[k][2])} · Nemesis +10%` : "";
  return `<div class="rtfs${lk ? " lk" : ""}${w >= 8 && !lk ? " full" : ""}" style="--sc:${B.col || "#ffd27a"}"><div class="rtfh"><small>Full set</small><span class="rtfb"><i style="width:${(w / 8 * 100).toFixed(1)}%"></i></span><b>${w}/8</b></div>
    <p><em>8/8</em>${esc(rtB8(k))}${extra}</p>${lk ? `<p class="rtlk"><span class="rtlki" aria-hidden="true"></span>${esc(rtLockTxt(k))}. Its bonuses stay off until then.</p>` : L ? `<p class="rtlv">Commander Lv ${L} set</p>` : ""}</div>`; }
function rtLine(k) { const s = rtStage(k); if (!s) return ""; const f = RT_F[s];
  return `<div class="rtln" style="--rt:${RT_COL[s]}" title="Set tier ${RT_RN[s]} of VIII: later tiers find rarer pieces and carry stronger set bonuses">${rtPips(k)}<b>Tier ${RT_RN[s]}</b><span>Rare to Celestial${f > 1 ? ` · bonuses ×${f}` : ""}</span></div>`; }
setTimeout(() => {
  { const b0 = bsRollTier; bsRollTier = function (kill, set) { return rtStage(set) ? rtRoll(set, kill) : b0.apply(this, arguments); }; }
  { const t0 = ltTierOdds; ltTierOdds = function (k, kill) { return rtStage(k) && rtLive() ? rtOdds(k, kill) : t0.apply(this, arguments); }; }
  { const b0 = ltBoard; ltBoard = function (k) { let h = b0.apply(this, arguments); try { if (h && BSET[k]) h = h.replace('<div class="lthbt8">', rtFull(k) + '<div class="lthbt8">'); } catch (e) {} try { if (!h || !rtStage(k) || !rtLive()) return h; const s = rtStage(k);
      const t = `<div class="lthbf ecdeep rtdeep">${rtLine(k)}Every piece of this set can be Rare to Celestial; tier ${RT_RN[s]} of VIII. Later tiers find rarer pieces and carry stronger set bonuses.</div>`;
      h = /<p class="lthbf ecdeep">[^<]*<\/p>/.test(h) ? h.replace(/<p class="lthbf ecdeep">[^<]*<\/p>/, t) : h.replace('<p class="lthbf">', t + '<p class="lthbf">'); } catch (e) {} return h; }; }
  /* the Set Book: the tier under each card's title */
  { const s0 = shSets; shSets = function () { let h = s0.apply(this, arguments); try { if (typeof h !== "string" || sheet.tab === "ws" || sheet.tab === "hall") return h;
      const raw = rtRawCounts(fsEquipped(fsOf()));
      h = h.replace(/(<div class="bscard[^"]*"[^>]*id="bs-(\w+)"[^>]*>[\s\S]*?<div class="bsch">[\s\S]*?<\/div>)/g, (m, a, k) => { if (!BSET[k]) return a; const w = raw[k] || 0;
        if (rtLocked(k)) a = a.replace(/ 0\/8 worn/, ` ${w}/8 worn`).replace('<div class="bscard', '<div class="bscard rtlocked');
        return a + rtLine(k) + rtFull(k, w); }); } catch (e) {} return h; }; }
  /* the flagship's set panel: the tier under the chosen set's name */
  { const a0 = armSetsHTML; armSetsHTML = function (f) { let h = a0.apply(this, arguments); try { if (typeof h !== "string") return h; const raw = rtRawCounts(fsEquipped(f || fsOf()));
      /* the set emblems: the raw count and a lock for a set above the commander's level */
      h = h.replace(/(data-act="stSel" data-k="(\w+)">[\s\S]*?<small>)(\d+)\/(\d+)(<\/small>)/g, (m, a, k, n, mx, z) => rtLocked(k) ? `${a}${Math.min(raw[k] || 0, +mx)}/${mx} · Lv ${rtLvOf(k)}${z}` : m);
      const k = sheet && sheet.stSel; if (!k || !BSET[k]) return h;
      if (rtLocked(k)) h = h.replace(/(<div class="stdet"[^>]*><div class="stdh">[\s\S]*?<small>)\d+ of /, `$1${raw[k] || 0} of `).replace('<div class="stdet"', '<div class="stdet rtlocked"');
      h = h.replace(/(<div class="stdet[^"]*"[^>]*><div class="stdh">[\s\S]*?<\/small><\/div><\/div>)/, (m, a) => a + rtLine(k) + rtFull(k, raw[k] || 0)); } catch (e) {} return h; }; }
  /* the piece inspect sheet: the full-set box under the set's name, the raw count */
  { const i0 = bsInspect; bsInspect = function (set) { const r = i0.apply(this, arguments); try { const el = document.getElementById("bsins"), q = el && el.querySelector(".bsiset > small"); if (q && BSET[set]) { const w = rtWornRaw(set);
      q.textContent = `${BSET[set].n} set · ${w}/8 worn`; q.insertAdjacentHTML("afterend", rtLine(set) + rtFull(set, w)); if (rtLocked(set)) el.querySelector(".bsiset").classList.add("rtlocked"); } } catch (e) {} return r; }; }
}, 0);
/* ---------- "<Set> awakened": once, when the commander's level reaches a set they own pieces of ---------- */
const RTAW = { q: [] };
function rtAwCheck() { try { if (!S || !G.ready || !S.fs) return; let L = 0; try { L = myCmdLv(); } catch (e) { return; } const A = S.rtAw && typeof S.rtAw === "object" ? S.rtAw : (S.rtAw = {}), first = !A._;
    let ch = 0; for (const k in RT_LV) { if (A[k] || L < RT_LV[k] || !BSET[k]) continue; A[k] = 1; ch = 1; if (!first && rtHas(k) && RTAW.q.length < 3) RTAW.q.push(k); } /* at most three reveals from one check */
    if (first) { A._ = 1; ch = 1; } if (ch) { try { fsBump(); } catch (e) { dirty(); } } if (RTAW.q.length && !document.getElementById("rtaw")) rtAwShow(RTAW.q.shift()); } catch (e) {} }
const rtHas = k => { try { const f = fsOf(); return f.inv.concat(xcVault().items || []).some(x => x.set === k); } catch (e) { return false; } };
function rtAwShow(k) { const B = BSET[k]; if (!B) return; const w = rtWornRaw(k), el = document.createElement("div"); el.id = "rtaw"; el.style.setProperty("--sc", B.col || "#ffd27a");
  el.innerHTML = `<div class="rtawc" role="dialog" aria-label="${esc(B.n)} awakened"><small>Commander Lv ${rtLvOf(k)} reached</small><b>${esc(B.n)} awakened</b>
    <p>Its set bonuses now count${w ? `: you wear ${w} of 8` : ""}.</p>${rtFull(k, w)}<div class="rtawb"><button class="btn amber" data-rtaw="book">See it in the Set Book</button><button class="btn ghost" data-rtaw="close">Close</button></div></div>`;
  el.addEventListener("click", e => { const b = e.target.closest("[data-rtaw]"); if (!b && e.target !== el) return; el.classList.remove("on"); setTimeout(() => { el.remove(); if (RTAW.q.length) rtAwShow(RTAW.q.shift()); }, 700);
    if (b && b.dataset.rtaw === "book") try { ACT.bsBook({ k }); } catch (er) {} });
  document.body.appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("on"))); try { SFX.fanfare(true); } catch (e) {} }
setInterval(rtAwCheck, 5000);
(() => { const st = document.createElement("style"); st.textContent = `.rtln{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;margin:6px 0 2px;font:600 12px Oxanium,sans-serif;color:#cfd8e0}
.rtln b{color:var(--rt);letter-spacing:.06em;font-size:12.5px}.rtln span:not(.rtpp){color:#aab6c0;font-weight:500}
.rtpp{display:inline-flex;gap:3px}.rtpp span{display:block;width:9px;height:9px;transform:rotate(45deg);border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.05);border-radius:2px}
.rtpp span.on{background:linear-gradient(135deg,var(--rt),rgba(0,0,0,.35));border-color:var(--rt)}
.stdet .rtln{margin:8px 0 4px}.rtdeep .rtln{margin:0 0 4px}
.rtfs{margin:8px 0;padding:9px 11px;border-radius:10px;border:1px solid rgba(255,210,122,.3);background:#0b1220;border:1px solid color-mix(in srgb,var(--sc) 45%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--sc) 14%,#0b1220),#0b1220 70%);font-size:13px;line-height:1.35;color:#dbe4ea}
.rtfh{display:flex;align-items:center;gap:8px}.rtfh small{font:700 11px Oxanium,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--sc)}.rtfh b{font:700 13px Oxanium,sans-serif;color:#fff}
.rtfb{flex:1;height:7px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}.rtfb i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,color-mix(in srgb,var(--sc) 55%,#000),var(--sc));transition:width .8s ease}
.rtfs p{margin:6px 0 0;line-height:1.35}.rtfs p em{font:700 12px Oxanium,sans-serif;font-style:normal;color:#0b1220;background:var(--sc);border-radius:4px;padding:1px 6px;margin-right:6px}
.rtfs.full{box-shadow:inset 0 0 0 1px var(--sc)}.rtfs .rtlv{color:#93a3ae;font-size:11.5px}
.rtfs.lk{border-color:rgba(160,170,180,.35);background:linear-gradient(135deg,#151b24,#0b1220 70%)}.rtfs.lk .rtfh small{color:#aab4bd}.rtfs.lk p em{background:#6b7580}.rtfs.lk .rtfb i{background:#6b7580}
.rtlk{display:flex;gap:7px;align-items:flex-start;color:#ffd27a!important;font-weight:600}.rtlki{flex:none;width:10px;height:8px;margin-top:6px;border-radius:2px;background:#ffd27a;position:relative}
.rtlki:before{content:"";position:absolute;left:1.5px;top:-6px;width:5px;height:6px;border:1.5px solid #ffd27a;border-bottom:0;border-radius:4px 4px 0 0}
.rtlocked .bsbon i,.rtlocked .stbon>div,.bsiset.rtlocked>i{opacity:.45;filter:grayscale(.8)}
#rtaw{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,6,12,.82);opacity:0;transition:opacity .7s ease}#rtaw.on{opacity:1}
.rtawc{width:min(420px,100%);padding:20px 18px 16px;border-radius:16px;border:1px solid var(--sc);background:#0a1019;background:linear-gradient(160deg,color-mix(in srgb,var(--sc) 18%,#0a1019),#0a1019 60%);text-align:center;color:#dbe4ea;font-size:14px}
.rtawc>small{display:block;font:700 11px Oxanium,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#93a3ae}.rtawc>b{display:block;margin:4px 0 6px;font:700 22px Oxanium,sans-serif;color:var(--sc)}
.rtawc .rtfs{text-align:left}.rtawb{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px}`; document.head.appendChild(st); })();
