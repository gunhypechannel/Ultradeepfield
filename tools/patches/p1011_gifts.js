/* ---------- v1011 alliance gifts from purchases (owner: "We need to create a gift system for when player buys void shards their alliance gets
   gifts like in game of war", "Build it all") ----------
   When anyone in your alliance buys a pack, the server makes a gift for every member (made only on the server, from the verified grant, so it
   can't be faked; a refund cancels the unopened ones). Four tiers by the pack's price, each with FIXED contents (no paid randomness):
   Common (to $0.99), Rare (to $9.99), Epic (to $19.99), Legendary (above). Every gift raises the alliance's Gift Level (1-10), and each level
   makes later gifts 12% bigger. Gifts last 48 hours; members who joined less than a day before the purchase don't get it; at most 40 a day.
   The ALLIANCE > GIFTS tab: the Gift Level bar, the gifts waiting (Open / Open all) with a chest that shakes, bursts and shows what was inside,
   a Thank button that sends the buyer a heart, the Cube victory gifts beside them, and "show my name on gifts I send" (anonymous by default).
   Buyers are told how many allies thanked them. A Legendary gift announces itself to everyone. */
const PG_T = [
  { n: "Common Supply Cache", c: "#9fb7c9", rw: { m: 10000, c: 6000, g: 2500, boosts: 1 } },
  { n: "Rare Supply Cache", c: "#4fb3ff", rw: { m: 30000, c: 18000, g: 7500, boosts: 3 } },
  { n: "Epic Supply Cache", c: "#b46bff", rw: { m: 90000, c: 55000, g: 22000, boosts: 6, tc: 1 } },
  { n: "Legendary Supply Cache", c: "#ffbf3f", rw: { m: 250000, c: 150000, g: 60000, boosts: 12, tc: 3, shards: 5 } }];
const PG_LVL = [0, 100, 300, 600, 1000, 1600, 2500, 4000, 6000, 9000];
function pgRw(t, lvl) { const T = PG_T[clamp(t | 0, 0, 3)], f = 1 + .12 * (clamp(lvl | 0, 1, 10) - 1), r = {}; for (const [k, v] of Object.entries(T.rw)) r[k] = k === "tc" || k === "shards" ? v : Math.round(v * f / (k === "boosts" ? 1 : 100)) * (k === "boosts" ? 1 : 100); return r; }
const PGS = { d: null, at: 0, busy: false, seen: {}, legSeen: {} };
function pgOn() { return !!(window.udfGift && G.mode === "online" && myAlly()); }
async function pgFetch(force) { if (!window.udfGift || G.mode !== "online" || PGS.busy) return; if (!force && Date.now() - PGS.at < 60000) return; PGS.busy = true;
  try { const d = await udfGift.mine(); PGS.at = Date.now(); if (!d) return; const was = PGS.d; PGS.d = d;
    /* a Legendary gift announces itself, once */
    for (const g of d.gifts || []) if (g.tier === 3 && !PGS.legSeen[g.id]) { PGS.legSeen[g.id] = 1; if (was) { toast(`★ A Legendary gift has arrived for the whole alliance${g.by ? " from " + g.by : ""}! Open it in Alliance > Gifts.`, "win"); try { SFX.fanfare(); } catch (e) {} } }
    /* the buyer hears how many allies thanked them */
    if (d.thanks > 0) { toast(`♥ ${d.thanks} ${d.thanks > 1 ? "allies" : "ally"} thanked you for your gift${d.thanks > 1 ? "s" : ""}.`, "win"); udfGift.seen().catch(() => {}); }
    if (!was || (was.gifts || []).length !== (d.gifts || []).length || was.lvl !== d.lvl) render(true); }
  catch (e) {} finally { PGS.busy = false; } }
setInterval(() => { try { if (pgOn()) pgFetch(); } catch (e) {} }, 30000);
/* a pack you just bought: look again at once, so your own gift shows up */
{ const p0 = packsDeliver; packsDeliver = async function () { const r = await p0.apply(this, arguments); setTimeout(() => pgFetch(true), 1500); return r; }; }
const pgCount = () => ((PGS.d && PGS.d.gifts) || []).length + (typeof giftsOpen === "function" ? giftsOpen().length : 0);
/* the Gifts tab */
AL_IC.gift = '<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-1.5-3.5-5-4.5-6-2.5S8 9 12 9zM12 9c1.5-3.5 5-4.5 6-2.5S16 9 12 9z"/>';
{ const t0 = alTabs; alTabs = function (a, pg) { const h = t0.apply(this, arguments), n = pgCount();
    const b = `<button class="${pg === "gift" ? "on" : ""}" data-act="alPg" data-v="gift"${pg === "gift" ? ' aria-current="page"' : ""}>${AL_SV(AL_IC.gift)}<span>Gifts</span>${n ? `<i class="cbadge">${n}</i>` : ""}</button>`;
    return h.replace(/(<button[^>]*data-v="mem")/, b + "$1"); }; }
{ const p0 = alPage; alPage = function (a, pg) { if (pg !== "gift") return p0.apply(this, arguments); pgFetch(); const h = p0.call(this, a, "gift"); const i = h.indexOf('<div class="alpane">');
    return (i < 0 ? h : h.slice(0, i)) + `<div class="alpane">${pgPane(a)}</div>`; }; }
function pgPane(a) { const d = PGS.d, T = now();
  const lvl = d ? d.lvl : 1, pts = d ? d.pts : 0, nx = d && d.next, lo = PG_LVL[lvl - 1] || 0, pc = nx ? clamp((pts - lo) / (nx - lo), 0, 1) : 1;
  const bar = `<div class="mcard pgl"><div class="pglh"><b>GIFT LEVEL ${lvl}</b><span>${nx ? `${fmt(pts)} / ${fmt(nx)}` : "MAX"}</span></div><div class="pgbar"><i style="width:${(pc * 100).toFixed(1)}%"></i></div>
    <p class="note">Every pack anyone in the alliance buys sends every member a gift, and raises the Gift Level: each level makes every gift 12% bigger. Gifts last 48 hours.</p></div>`;
  if (!window.udfGift || G.mode !== "online") return bar + `<div class="mcard"><p class="note">Gifts from packs need the online game and an account.</p></div>` + pgVictory();
  const L = (d && d.gifts) || [];
  const rows = L.map(g => { const P = PG_T[g.tier], left = Date.parse(g.exp) - Date.now();
    return `<div class="pgrow" style="--gc:${P.c}"><div class="pgchip">${pgBoxSvg(g.tier, 34)}</div><div class="pgtx"><b>${P.n}</b><small>${g.mine ? "From you" : g.by ? "From " + esc(g.by) : "From an alliance member"} · Lv ${g.lvl} · ${ftime(Math.max(0, left))} left</small><div class="pgrw">${rwText(pgRw(g.tier, g.lvl))}</div></div>
      <button class="btn pri" data-act="pgOpen" data-id="${g.id}">Open</button></div>`; }).join("");
  const list = `<div class="mcard"><div class="pglh"><b>SUPPLY GIFTS · ${L.length}</b>${L.length > 1 ? `<button class="btn amber" data-act="pgOpenAll">Open all</button>` : ""}</div>${L.length ? `<div class="pglist">${rows}</div>` : `<p class="note">No gifts waiting. When an ally buys a pack, a gift lands here for everyone.</p>`}</div>`;
  const me = `<div class="mcard"><label class="pgsw"><input type="checkbox" data-act="pgName" ${d && d.show ? "checked" : ""}> <span>Show my name on gifts I send</span></label><p class="note">${d && d.given ? `Your packs have sent ${d.given} gift${d.given > 1 ? "s" : ""} to the alliance that ${d.given > 1 ? "are" : "is"} still live. ` : ""}Off: allies see "from an alliance member".</p></div>`;
  return bar + list + pgVictory() + me; }
function pgVictory() { const L = typeof giftsOpen === "function" ? giftsOpen() : []; if (!L.length) return "";
  return `<div class="mcard"><div class="pglh"><b>VICTORY GIFTS · ${L.length}</b>${L.length > 1 ? `<button class="btn" data-act="giftAll">Open all</button>` : ""}</div><div class="pglist">${L.slice(0, 20).map(([id, g]) => `<div class="pgrow" style="--gc:#7fe0b0"><div class="pgchip">${pgBoxSvg(0, 34, "#7fe0b0")}</div><div class="pgtx"><b>${GIFT_T[g.t][0]}</b><small>from ${esc(nameOf(g.by))}${g.w ? " · " + esc(g.w) : ""}</small><div class="pgrw">${rwText(GIFT_T[g.t][1])}</div></div><button class="btn" data-act="giftOpen" data-id="${id}">Open</button></div>`).join("")}</div></div>`; }
/* the chest: a little box with a ribboned lid, in the tier's colour */
function pgBoxSvg(t, sz, col) { const c = col || PG_T[t].c;
  return `<svg class="pgbox" viewBox="0 0 64 64" width="${sz}" height="${sz}"><defs><linearGradient id="pgg${t}${sz}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#1a2233"/></linearGradient></defs>
    <rect x="10" y="28" width="44" height="28" rx="3" fill="url(#pgg${t}${sz})" stroke="${c}" stroke-width="2"/><g class="pglid"><rect x="7" y="18" width="50" height="12" rx="3" fill="${c}" stroke="#fff" stroke-opacity=".5"/><path d="M32 18c-4-8-13-9-13-3s9 3 13 3zM32 18c4-8 13-9 13-3s-9 3-13 3z" fill="none" stroke="#fff" stroke-width="2.4"/></g>
    <rect x="29" y="18" width="6" height="38" fill="#fff" fill-opacity=".8"/>${t >= 3 ? `<circle cx="32" cy="40" r="5" fill="#fff" fill-opacity=".9"/>` : ""}</svg>`; }
/* opening: the server marks them opened (once), then the chest plays and the rewards are given */
async function pgOpenIds(ids) { if (!ids.length || !window.udfGift) return; let got = [];
  try { got = (await udfGift.open(ids)) || []; } catch (e) { toast("Couldn't open the gift. Check your connection and try again.", "warn"); return; }
  if (PGS.d) PGS.d.gifts = (PGS.d.gifts || []).filter(g => !ids.includes(g.id));
  if (!got.length) { toast("That gift was already opened or has expired.", "warn"); render(true); pgFetch(true); return; }
  const sum = { m: 0, c: 0, g: 0, boosts: 0, tc: 0, shards: 0 }, tiers = [0, 0, 0, 0];
  act(() => { for (const x of got) { const r = pgRw(x.tier, x.lvl); tiers[x.tier]++; grantRw(r, PG_T[x.tier].n); for (const k in r) sum[k] = (sum[k] || 0) + r[k];
      if (r.shards && SEC && SEC.base) SEC.base.sh += r.shards; /* a gift is no cheat */ } });
  pgShow(got, sum, tiers); }
function pgShow(got, sum, tiers) { const top = Math.max(...got.map(x => x.tier)), P = PG_T[top], one = got.length === 1;
  const el = document.createElement("div"); el.className = "pgov"; el.style.setProperty("--gc", P.c);
  el.innerHTML = `<div class="pgstage"><div class="pgrays"></div><div class="pgbig">${pgBoxSvg(top, 150)}</div><div class="pgout" hidden><h2>${one ? P.n : `${got.length} gifts opened`}</h2>
    ${one ? "" : `<p class="note">${tiers.map((n, i) => n ? `${n} ${PG_T[i].n.split(" ")[0]}` : "").filter(Boolean).join(" · ")}</p>`}<div class="pgrw big">${rwText(sum)}</div>
    <div class="pgbtns"><button class="btn" data-pg="thank">♥ ${one ? "Thank the buyer" : "Thank them all"}</button><button class="btn pri" data-pg="close">Collect</button></div></div></div>`;
  document.body.appendChild(el); try { SFX.charge(); } catch (e) {}
  setTimeout(() => { el.classList.add("burst"); try { SFX.fanfare(); } catch (e) {} el.querySelector(".pgout").hidden = false; }, 1300);
  el.addEventListener("click", e => { const b = e.target.closest("[data-pg]"); if (!b) return;
    if (b.dataset.pg === "thank") { got.forEach(x => udfGift.thank(x.id).catch(() => {})); b.disabled = true; b.textContent = "♥ Thanks sent"; try { SFX.ok(); } catch (e) {} return; }
    el.classList.add("out"); setTimeout(() => el.remove(), 300); render(true); }); }
setTimeout(() => Object.assign(ACT, {
  pgOpen: d => pgOpenIds([d.id]),
  pgOpenAll: () => pgOpenIds(((PGS.d && PGS.d.gifts) || []).map(g => g.id)),
  pgName: (d, el) => { const on = !(PGS.d && PGS.d.show); if (PGS.d) PGS.d.show = on; udfGift.pref(on).then(() => toast(on ? "Your name will show on the gifts you send." : "Your gifts will be anonymous.", "info")).catch(() => {}); render(true); }
}), 0);
{ const st = document.createElement("style"); st.textContent = `
.pgl .pglh,.pglh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}
.pglh b{letter-spacing:.08em;font-size:.82rem}
.pgbar{height:10px;border-radius:6px;background:rgba(255,255,255,.08);overflow:hidden}.pgbar i{display:block;height:100%;background:linear-gradient(90deg,#4fb3ff,#b46bff,#ffbf3f);border-radius:6px;transition:width .6s}
.pglist{display:flex;flex-direction:column;gap:8px}.pgrow{display:flex;align-items:center;gap:10px;padding:8px;border-radius:10px;background:linear-gradient(90deg,color-mix(in srgb,var(--gc) 16%,transparent),transparent);border:1px solid color-mix(in srgb,var(--gc) 40%,transparent)}
.pgtx{flex:1;min-width:0}.pgtx b{display:block;color:var(--gc)}.pgtx small{opacity:.75;display:block}.pgrw{margin-top:3px;display:flex;flex-wrap:wrap;gap:6px;font-size:.85rem}
.pgchip{flex:none;filter:drop-shadow(0 0 6px var(--gc))}.pgsw{display:flex;align-items:center;gap:8px;cursor:pointer}
.pgov{position:fixed;inset:0;z-index:9999;background:rgba(3,6,14,.82);display:flex;align-items:center;justify-content:center;animation:pgin .25s ease-out;padding:16px}
.pgov.out{opacity:0;transition:opacity .3s}@keyframes pgin{from{opacity:0}}
.pgstage{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;max-width:420px;width:100%}
.pgbig{filter:drop-shadow(0 0 18px var(--gc));animation:pgshake 1.3s ease-in}.pgbig .pglid{transform-origin:32px 18px;transition:transform .5s cubic-bezier(.2,1.6,.4,1)}
.pgov.burst .pgbig{animation:pgpop .5s ease-out forwards}.pgov.burst .pglid{transform:translate(-6px,-22px) rotate(-28deg)}
@keyframes pgshake{0%,30%{transform:scale(.7) rotate(0)}40%{transform:scale(1) rotate(-4deg)}50%{transform:rotate(5deg)}60%{transform:rotate(-6deg)}70%{transform:rotate(7deg)}80%{transform:rotate(-8deg)}90%{transform:rotate(8deg) scale(1.05)}100%{transform:rotate(0) scale(1.08)}}
@keyframes pgpop{to{transform:scale(.8) translateY(-6px)}}
.pgrays{position:absolute;top:-40px;width:340px;height:340px;border-radius:50%;background:repeating-conic-gradient(color-mix(in srgb,var(--gc) 55%,transparent) 0 8deg,transparent 8deg 22deg);opacity:0;mask:radial-gradient(circle,#000 20%,transparent 68%);-webkit-mask:radial-gradient(circle,#000 20%,transparent 68%);pointer-events:none}
.pgov.burst .pgrays{opacity:.9;animation:pgspin 18s linear infinite,pgrayin .6s ease-out}@keyframes pgspin{to{transform:rotate(360deg)}}@keyframes pgrayin{from{opacity:0;transform:scale(.3)}}
.pgout{position:relative;animation:pgup .5s ease-out}.pgout h2{color:var(--gc);margin:6px 0;text-shadow:0 0 14px var(--gc)}@keyframes pgup{from{opacity:0;transform:translateY(16px)}}
.pgrw.big{justify-content:center;font-size:1.05rem;gap:10px;margin:10px 0 14px}.pgbtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
@media (prefers-reduced-motion:reduce){.pgbig,.pgov.burst .pgrays,.pgov.burst .pgbig{animation:none}}`; document.head.appendChild(st); }
