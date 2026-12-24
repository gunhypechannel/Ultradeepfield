/* v1306 HUNT OF THE WEEK (owner approved). Server: tools/sql/ec_v2.sql. Each UTC week three monster or Titan sets are chosen by the server
   (the same for everyone); their foes find a piece 50% more often. Shown as a card on the Events page, a badge on those sets' hunt boards
   (with the boosted odds) and on their Set Book cards. Hidden when the server's rules are not there (offline, or before ec_v2.sql). */
const ecHunt = () => { try { return ecOn() && Array.isArray(EC.r.hunt) ? EC.r.hunt.filter(k => BSET[k]) : []; } catch (e) { return []; } };
const ecHuntOn = k => ecHunt().includes(k);
const ecBoost = () => (EC.r && +EC.r.boost) || 1.5;
const ecHuntPct = () => Math.round((ecBoost() - 1) * 100);
function ecHuntCard() { const L = ecHunt(); if (!L.length) return ""; const end = +EC.r.ends || 0, T = now();
  return `<div class="echc"><div class="echch"><span><small>Hunt of the week</small><b>Three sets drop ${ecHuntPct()}% more often</b></span>${end > T ? `<em>Ends in <b data-end="${end}">${ftime(end - T)}</b></em>` : ""}</div>
    <div class="echcs">${L.map(k => { const by = (() => { try { return bsOwned(k); } catch (e) { return {}; } })(), n = Object.keys(by).length;
      return `<button class="echs" style="--sc:${ltCol(k)}" data-act="bsBook" data-k="${k}"><b>${esc(ltSetN(k))}</b><small>${n}/8 found · +${ecHuntPct()}%</small><i>${Array.from({ length: 8 }, (_, i) => `<u class="${i < n ? "on" : ""}"></u>`).join("")}</i></button>`; }).join("")}</div></div>`; }
const ecHuntBadge = () => `<em class="echb">Hunt of the week · +${ecHuntPct()}%</em>`;
/* the Events page: the card above the tabs */
{ const e0 = shEvents; shEvents = function () { const h = e0.apply(this, arguments); try { const c = ecHuntCard(); if (c && typeof h === "string" && h.includes('<div class="evtabs evx-tabs')) return h.replace('<div class="evtabs evx-tabs', c + '<div class="evtabs evx-tabs'); } catch (e) {} return h; }; }
/* hunt boards: the badge and the boosted chance */
{ const o0 = ltOdds; ltOdds = function (k) { const o = o0.apply(this, arguments); try { if (ecHuntOn(k)) { const rp = ltResP(k, ltResN(k)) / 100; o.p = Math.min(.95, (o.p - rp) * ecBoost() + rp); o.txt += ` · +${ecHuntPct()}% this week (Hunt of the week)`; } } catch (e) {} return o; }; }
{ const b0 = ltBoard; ltBoard = function (k) { const h = b0.apply(this, arguments); try { if (h && ecHuntOn(k)) return h.replace(/(<div class="lthbh"><div><small>Hunt board<\/small><b>[^<]*<\/b>)/, `$1${ecHuntBadge()}`).replace('<section class="lthb"', '<section class="lthb echunt"'); } catch (e) {} return h; }; }
/* the Set Book cards */
{ const s0 = shSets; shSets = function () { let h = s0.apply(this, arguments); try { if (typeof h !== "string") return h; for (const k of ecHunt()) h = h.replace(new RegExp(`(<div class="bscard[^"]*)("[^>]*id="bs-${k}"[^>]*><div class="bsch">[\\s\\S]*?</div>)`), `$1 echunt$2${ecHuntBadge()}`); } catch (e) {} return h; }; }

(() => { const st = document.createElement("style"); st.textContent = `
.echc{margin:8px 0 10px;padding:10px 12px;border-radius:14px;background:radial-gradient(120% 140% at 100% 0%,rgba(255,150,70,.14),transparent 55%),linear-gradient(165deg,rgba(26,18,14,.96),rgba(8,10,18,.96)),repeating-linear-gradient(125deg,rgba(255,210,160,.03) 0 1px,transparent 1px 6px);border:1px solid rgba(255,170,100,.38)}
.echch{display:flex;align-items:flex-end;gap:10px;margin-bottom:8px}.echch>span{flex:1;min-width:0;display:flex;flex-direction:column}.echch small{font:600 10.5px Oxanium,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#ffb070}
.echch>span>b{font:700 14.5px Oxanium,sans-serif;color:#f3e6d8}.echch em{font-style:normal;font-size:11.5px;color:#b8a898;white-space:nowrap}.echch em b{color:#ffd9a8;font-weight:600}
.echcs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.echs{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:3px;min-width:0;padding:7px 9px;border-radius:11px;background:linear-gradient(160deg,color-mix(in srgb,var(--sc) 12%,rgba(10,12,22,.92)),rgba(7,9,16,.92));border:1px solid color-mix(in srgb,var(--sc) 40%,transparent)}
.echs b{font:700 12.5px Oxanium,sans-serif;color:var(--sc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.echs small{font-size:11px;color:#a9b8c6}
.echs i{display:grid;grid-template-columns:repeat(8,1fr);gap:2px}.echs u{height:4px;border-radius:1px;background:rgba(255,255,255,.1)}.echs u.on{background:var(--sc)}
.echb{display:inline-block;margin:3px 0 0;padding:1px 8px;border-radius:999px;font:700 10px Oxanium,sans-serif;letter-spacing:.08em;font-style:normal;color:#ffd9a8;white-space:nowrap;background:linear-gradient(90deg,rgba(150,70,20,.5),rgba(80,36,12,.5)),repeating-linear-gradient(60deg,rgba(255,200,140,.1) 0 2px,transparent 2px 5px);border:1px solid rgba(255,170,90,.5)}
.lthbh .echb{display:block;width:max-content}.bscard>.echb{margin:2px 0 4px}
.lthb.echunt{border-color:rgba(255,170,90,.5)}.bscard.echunt{border-color:color-mix(in srgb,#ffaa5a 55%,transparent)}
@media (max-width:520px){.echcs{grid-template-columns:1fr;gap:5px}.echs{display:grid;grid-template-columns:1fr auto;align-items:center;gap:3px 10px;padding:6px 10px}.echs i{grid-column:1/-1}}`;
  document.head.appendChild(st); })();
