/* v1318 the set tiers on screen and the new odds (rt1_stage.js holds the table; the server's rules are tools/sql/rt_v1.sql).
   - The odds, the same numbers as the server's inv_tier: a kill at tier I finds Legendary 10%, Mythic 2.5%, Exotic 0.6%, Celestial
     0.15%; at tier VIII Legendary 28%, Mythic 9%, Exotic 3%, Celestial 1%; straight steps between; damage only a quarter of each; the rest
     Epic or Rare, Epic a larger share at higher tiers (a kill 50% to 60%, damage 40% to 50%).
   - Offline play (no server inventory) rolls these odds here (bsRollTier). With the server's inventory the hunt boards show them once the
     server says it rolls them (ec_rules 'rt'); until then they show the server's current odds.
   - The Set Book card and the flagship's set panel (Locker > Flagship > Sets) show the tier as a row of 8 pips with "Tier IV",
     "Rare to Celestial" and the bonus factor; the hunt board says the tier instead of "Legendary and Mythic only from the Depths". */
function rtOdds(k, kill) { const s = rtStage(k); if (!s) return null; const f = (s - 1) / 7, m = kill ? 1 : .25;
  const c = (.0015 + f * .0085) * m, e = (.006 + f * .024) * m, y = (.025 + f * .065) * m, l = (.10 + f * .18) * m, ep = (kill ? .5 : .4) + f * .1, r = 1 - c - e - y - l;
  return { 3: r * (1 - ep), 4: r * ep, 5: l, 6: y, 7: e, 8: c }; }
function rtRoll(k, kill) { const o = rtOdds(k, kill); let r = Math.random(); for (const t of [8, 7, 6, 5, 4]) { if (r < o[t]) return t; r -= o[t]; } return 3; }
/* the server rolls these odds (or the game rolls them here, offline) */
function rtLive() { try { if (typeof invOn === "function" && invOn()) return !!(EC.r && EC.r.rt); } catch (e) {} return true; }
const RT_COL = ["", "#8fb4c8", "#7fd0e0", "#6fe0c0", "#a8e070", "#ffd27a", "#ffb04a", "#ff8a6a", "#ffe9a8"];
function rtPips(k) { const s = rtStage(k); return `<span class="rtpp" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7, 8].map(i => `<i class="${i <= s ? "on" : ""}"></i>`).join("")}</span>`; }
function rtLine(k) { const s = rtStage(k); if (!s) return ""; const f = RT_F[s];
  return `<div class="rtln" style="--rt:${RT_COL[s]}" title="Set tier ${RT_RN[s]} of VIII: later tiers find rarer pieces and carry stronger set bonuses">${rtPips(k)}<b>Tier ${RT_RN[s]}</b><span>Rare to Celestial${f > 1 ? ` · bonuses ×${f}` : ""}</span></div>`; }
setTimeout(() => {
  { const b0 = bsRollTier; bsRollTier = function (kill, set) { return rtStage(set) ? rtRoll(set, kill) : b0.apply(this, arguments); }; }
  { const t0 = ltTierOdds; ltTierOdds = function (k, kill) { return rtStage(k) && rtLive() ? rtOdds(k, kill) : t0.apply(this, arguments); }; }
  { const b0 = ltBoard; ltBoard = function (k) { let h = b0.apply(this, arguments); try { if (!h || !rtStage(k) || !rtLive()) return h; const s = rtStage(k);
      const t = `<div class="lthbf ecdeep rtdeep">${rtLine(k)}Every piece of this set can be Rare to Celestial; tier ${RT_RN[s]} of VIII. Later tiers find rarer pieces and carry stronger set bonuses.</div>`;
      h = /<p class="lthbf ecdeep">[^<]*<\/p>/.test(h) ? h.replace(/<p class="lthbf ecdeep">[^<]*<\/p>/, t) : h.replace('<p class="lthbf">', t + '<p class="lthbf">'); } catch (e) {} return h; }; }
  /* the Set Book: the tier under each card's title */
  { const s0 = shSets; shSets = function () { let h = s0.apply(this, arguments); try { if (typeof h !== "string" || sheet.tab === "ws" || sheet.tab === "hall") return h;
      h = h.replace(/(<div class="bscard[^"]*"[^>]*id="bs-(\w+)"[^>]*>[\s\S]*?<div class="bsch">[\s\S]*?<\/div>)/g, (m, a, k) => rtStage(k) ? a + rtLine(k) : a); } catch (e) {} return h; }; }
  /* the flagship's set panel: the tier under the chosen set's name */
  { const a0 = armSetsHTML; armSetsHTML = function (f) { let h = a0.apply(this, arguments); try { const k = sheet && sheet.stSel; if (typeof h !== "string" || !k || !rtStage(k)) return h;
      h = h.replace(/(<div class="stdet"[^>]*><div class="stdh">[\s\S]*?<\/small><\/div><\/div>)/, (m, a) => a + rtLine(k)); } catch (e) {} return h; }; }
}, 0);
(() => { const st = document.createElement("style"); st.textContent = `.rtln{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;margin:6px 0 2px;font:600 12px Oxanium,sans-serif;color:#cfd8e0}
.rtln b{color:var(--rt);letter-spacing:.06em;font-size:12.5px}.rtln span:not(.rtpp){color:#aab6c0;font-weight:500}
.rtpp{display:inline-flex;gap:3px}.rtpp i{width:9px;height:9px;transform:rotate(45deg);border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.05);border-radius:2px}
.rtpp i.on{background:linear-gradient(135deg,var(--rt),rgba(0,0,0,.35));border-color:var(--rt)}
.stdet .rtln{margin:8px 0 4px}.rtdeep .rtln{margin:0 0 4px}`; document.head.appendChild(st); })();
