/* ---------- v925 the Great Stars: Starlanes and the alliance's stars ----------
   Owner: "We need to add efficient flights to the stars, and on alliance page it should show all held star wonders".
   Starlanes: the Architects' lanes run to every Great Star. Any flight to or from one is 40% quicker and burns half the gas; to or
   from a star your own alliance holds, 60% quicker and a quarter of the gas (stationing, reinforcing and coming home). */
const GS_LANE = { any: [.6, .5], held: [.4, .25] }; /* [flight time, gas] */
function gsLaneK(from, to) { try { if (!gsOn()) return null; const g = [to, from].find(o => o && o.kind === "gstar" && o.gsi != null); if (!g) return null;
  const s = gsSt(now()).s[g.gsi]; return s && S && S.ally && s.al === S.ally ? GS_LANE.held : GS_LANE.any; } catch (e) { return null; } }
{ const t0 = travelMs; travelMs = function (from, to, n, r = S.r, pct = 100) { const t = t0(from, to, n, r, pct), k = r === S.r ? gsLaneK(from, to) : null; return k ? Math.round(t * k[0]) : t; }; }
{ const f0 = fuelFor; fuelFor = function (from, to, n, pct = 100) { const f = f0(from, to, n, pct), k = gsLaneK(from, to); return k ? Math.ceil(f * k[1]) : f; }; }
const gsLaneTxt = i => { const s = gsSt(now()).s[i], own = s && S && S.ally && s.al === S.ally; return own ? "Your alliance's lane: flights here and home are 60% quicker and burn a quarter of the gas." : "Flights here and back are 40% quicker and burn half the gas (60% and a quarter for the alliance that holds it)."; };
/* the alliance page: every star the alliance holds, as cards */
function gsAllyCards(aid) { if (!gsOn() || !aid) return ""; const T = now(), st = gsSt(T), L = gsHeld(aid, T);
  const card = i => { const D = GS_DEF[i], s = st.s[i] || {}, gar = Object.values(s.gar || {}).reduce((a, n) => a + (typeof sumShips === "function" ? sumShips(n || {}) : 0), 0), storm = gsStorm(i, T);
    return `<button class="gsac${storm ? " storm" : ""}" data-act="gstar" data-id="${i}" style="--gc:${gsCol(aid) || "#ffd36b"}"><img src="${gsArtSrc(i)}" alt="" loading="lazy"><span><b>✦ ${esc(D.n)}</b><small>${esc(gsBonusTxt(D.b))}</small><small>${s.since ? `Held ${ago(s.since)}` : "Held"} · ${gar ? `${fmt(gar)} ships on guard` : "the bastion alone on guard"}${storm ? " · ☀ solar storm: bonus doubled" : ""}</small></span></button>`; };
  return `<h2 class="sec">Great Stars · ${L.length} of 12</h2>${L.length ? `<div class="gsacs">${L.map(card).join("")}</div>` : `<p class="note">This alliance holds no Great Star yet.</p>`}<p class="note">Starlanes: every flight to a Great Star is 40% quicker on half the gas; to your own alliance's stars, 60% quicker on a quarter.</p><button class="btn ghost sm" data-act="gsList">All Great Stars</button>`; }
(function () { const el = document.createElement("style"); el.id = "gs925"; el.textContent = `
.gsacs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:6px 0 8px}
.gsac{display:flex;flex-direction:column;text-align:left;padding:0;border-radius:12px;overflow:hidden;border:1px solid color-mix(in srgb,var(--gc) 55%,transparent);background:rgba(8,12,22,.8);color:inherit;box-shadow:0 0 14px color-mix(in srgb,var(--gc) 22%,transparent)}
.gsac img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}
.gsac span{display:flex;flex-direction:column;gap:2px;padding:7px 9px 9px}.gsac b{font-size:13px;color:#ffe9b0}.gsac small{font-size:11px;opacity:.85;line-height:1.3}
.gsac.storm{border-color:#ffb040;box-shadow:0 0 18px rgba(255,176,64,.45)}`; document.head.appendChild(el); })();
