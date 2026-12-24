/* v1314 FLEET CARD REMASTER (owner: "How else can we remaster this page to be more visually engaging" then "build it all fix it all").
   Every fleet in flight on the Fleets tab is a "flight hero" card: a starfield route strip with the two worlds drawn as real planets,
   the fleet's lead hull gliding slowly along the track, an ETA ring round the destination, ship and cargo chips, formation chips,
   three stat tiles and every action in one even grid of tiles that never overlap. The card keeps every capability of the old one
   (map, call allies / joint pill / add participants, recall, strike boosts, alliance help, hurry, afterburners, boost items,
   joint-strike formation for the leader, per-fleet formation). While these cards are on screen the floating Advisor pill
   ("Next on your path"), the Advisor log avatar and the Feedback pill sit in a strip of their own above the dock and the talking
   Advisor bubble moves up over the HUD, so none of them can cover a button. */
const FL14_IC = {
  map: '<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.6-6-10.5a6 6 0 0112 0C18 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/></svg>',
  recall: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/></svg>',
  help: '<svg viewBox="0 0 24 24"><path d="M3 12l4-4 4 2 3-2 7 6-3 3-4-3"/><path d="M7 8l-4 4 6 6 2-2M13 15l2 2M11 17l2 2"/></svg>',
  burn: '<svg viewBox="0 0 24 24"><path d="M12 3c1 3 5 5 5 10a5 5 0 01-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/></svg>',
  boost: '<svg viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 8-12h-6z"/></svg>',
  hurry: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
  allies: '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 14.3c.6-.2 1.3-.3 2-.3 3.3 0 6 2.5 6 6"/></svg>',
  add: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
  joint: '<svg viewBox="0 0 24 24"><path d="M4 20L20 4M14 4h6v6M4 4l16 16M4 14v6h6"/></svg>'
};
/* a tile in the action grid: icon over a short label, the cost under it */
function fl14Tile(o) {
  const at = o.attrs || "";
  if (o.info) return `<div class="fl14b info${o.cls ? " " + o.cls : ""}" title="${esc(o.title || o.l)}"><i>${FL14_IC[o.ic] || ""}</i><span>${o.l}</span>${o.sub ? `<small>${o.sub}</small>` : ""}</div>`;
  return `<button class="fl14b${o.cls ? " " + o.cls : ""}" data-act="${o.act}" ${at}${o.dis ? " disabled" : ""}${o.aria ? ` aria-label="${esc(o.aria)}"` : ""}><i>${FL14_IC[o.ic] || ""}</i><span>${o.l}</span>${o.sub ? `<small>${o.sub}</small>` : ""}</button>`;
}
/* every action the old card had, under the same conditions and data-acts */
function fl14Acts(f, rem, bnd) {
  const T = now(), t = [], sh = S.shards || 0, A = f.assault && G.assaults[f.assault];
  const canRecall = f.phase === "out" && !f.assault && f.mission !== "convoy", canHurry = bnd && (!f.assault || f.phase === "back") && f.phase !== "resolving";
  t.push(fl14Tile({ act: "fleetMap", attrs: `data-id="${f.id}"`, ic: "map", l: "Map", aria: "Show on map" }));
  if (f.mission === "attack" && f.phase === "out" && !f.assault && G.mode === "online" && rem > 20000) t.push(fl14Tile({ act: "callJoint", attrs: `data-id="${f.id}"`, ic: "allies", l: "Call allies", cls: "pri", aria: "Call allies to join" }));
  else if (A) { t.push(fl14Tile({ info: 1, ic: "joint", l: "Joint", sub: `${memberCount(A)}/${A.max}`, cls: "go", title: "Joint strike members" }));
    if (!f.launched && T < A.launch) t.push(fl14Tile({ act: "assault", attrs: `data-id="${f.assault}"`, ic: "add", l: "Add", sub: "participants", cls: "pri", aria: "Add participants" })); }
  if (canRecall) t.push(fl14Tile({ act: "recallF", attrs: `data-id="${f.id}"`, ic: "recall", l: "Recall" }));
  try { const a = fhStrike(f); if (a) { const left = strikeMarchLeft(a), bc = strikeBurnCost(a), hc = shardCost(left);
    if (S.boosts > 0) t.push(fl14Tile({ act: "strikeBoost", attrs: `data-id="${a.id}" data-k="item"`, ic: "boost", l: "−5 min", sub: `×${fmt(S.boosts)}`, aria: "Use a boost on the strike: 5 minutes off" }));
    t.push(fl14Tile({ act: "strikeBoost", attrs: `data-id="${a.id}" data-k="burn"`, ic: "burn", l: "Burn", sub: `<b class="shard">◆${bc}</b>`, dis: sh < bc, aria: "Afterburners on the strike" }));
    t.push(fl14Tile({ act: "strikeHurry", attrs: `data-id="${a.id}"`, ic: "hurry", l: "Hurry", sub: `<b class="shard">◆${hc}</b>`, cls: "amber", dis: sh < hc, aria: "Hurry the strike" })); } } catch (e) {}
  try { const al = myAlly(); if (al && G.db && fhOK(f)) { const r = al.fhelp && al.fhelp[G.me];
    if (r && r.id === fhId(f) && r.e > T) t.push(fl14Tile({ info: 1, ic: "help", l: "Helped", sub: `${Object.keys(r.by || {}).length}/${HELP_MAX}`, cls: "ok", title: "Alliance help on this flight" }));
    else if (fhEnd(f) - T > 60000) t.push(fl14Tile({ act: "askFHelp", attrs: `data-id="${f.id}"`, ic: "help", l: "Ask help", aria: "Ask your alliance to help speed up this flight" })); } } catch (e) {}
  if (canHurry && rem > 0) { const c = shardCost(rem); t.push(fl14Tile({ act: "hurry", attrs: `data-id="${f.id}"`, ic: "hurry", l: "Hurry", sub: `<b class="shard">◆${c}</b>`, cls: "amber", dis: sh < c, aria: "Hurry: arrive now" })); }
  if ((!f.assault || f.phase === "back") && f.phase !== "resolving" && rem > 20000) { const c = boostCost(f);
    t.push(fl14Tile({ act: "fBoost", attrs: `data-id="${f.id}"`, ic: "burn", l: "Afterburn", sub: `<b class="shard">◆${c}</b>`, dis: sh < c, aria: "Afterburners: the rest of the trip 50% faster" }));
    if (S.boosts > 0) t.push(fl14Tile({ act: "fBoostItem", attrs: `data-id="${f.id}"`, ic: "boost", l: "−5 min", sub: `boost ×${fmt(S.boosts)}`, aria: "Use boost: 5 minutes off" })); }
  return t;
}
/* a world on the route: the real planet when it has one, a textured marker for fields, pirates, the Cube and monsters */
function fl14World(p, nm, end, f) {
  const real = p && p.id && G.byId[p.id] === p && PAL[p.type];
  const ic = f && f.nid && p === fleetTarget(f) ? "⛏" : p === NEXUS ? "◆" : f && (f.xid || f.cx) && p === fleetTarget(f) ? "☠" : "✦";
  return `<div class="fl14w${end ? " end" : ""}"><span class="fl14o">${real ? `<canvas data-p="${p.id}" aria-hidden="true"></canvas>` : `<em>${ic}</em>`}${end ? '<svg class="fl14ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><circle class="on" cx="24" cy="24" r="22"/></svg>' : ""}</span><b>${esc(nm)}</b></div>`;
}
function fl14Card(f, T, hw) {
  const tg = fleetTarget(f), o = f.from && G.byId[f.from] ? G.byId[f.from] : homePlanet(), bnd = fleetBounds(f), tot = Object.values(f.n || {}).reduce((a, b) => a + b, 0);
  const rem = bnd ? Math.max(0, bnd[1] - T) : 0, back = f.phase === "back", gath = f.phase === "gather", hm = fleetHome(f);
  const oNm = o ? o.name : S.homeName, tNm = tg ? tg.name : "—", hNm = hm ? hm.name : S.homeName;
  const st = f.mission === "attack" && f.phase === "out" ? "atk" : back ? "back" : gath ? "gath" : f.mission === "transfer" ? "xfer" : f.mission === "spy" ? "spy" : "go";
  const pill = f.mission === "attack" && f.phase === "out" ? "bad" : back ? "ok" : "go";
  const P0 = back ? [tg, tNm] : [o, oNm], P1 = back ? [hm, hNm] : [tg, tNm];
  const cl = f.cargo || f.loot, load = cl ? total(cl) : 0, cap = cargoOf(f.n || {});
  const sk = Object.entries(f.n || {}).filter(([, v]) => v).sort((a, b) => b[1] - a[1]), lead = sk.length ? sk[0][0] : "";
  const ships = sk.slice(0, 4).map(([k, v]) => `<span class="fl14s"><canvas data-u="${k}" aria-hidden="true"></canvas><b>${fmt(v)}</b>${esc(SH[k] ? SH[k].n : k)}</span>`).join("") + (sk.length > 4 ? `<span class="fl14s more">+${sk.length - 4} more</span>` : "") || `<span class="fl14s">${f.loot ? "Cargo only" : "—"}</span>`;
  let form = "";
  if (f.n && sumShips(f.n) && f.assault && G.assaults[f.assault]) { const a = G.assaults[f.assault], cur = FORMS[a.form] ? a.form : "wedge", ld = a.leader === G.me && T < a.arrive;
    form = `<div class="fl14f"><div class="segc fform">${Object.entries(FORMS).map(([k, F]) => `<button class="${k === cur ? "on" : ""}" data-act="strikeForm" data-id="${a.id}" data-v="${k}" title="${esc(F.d)}" ${ld ? "" : "disabled"}>${F.ic} ${F.n}</button>`).join("")}</div><p class="note">Joint strike formation${ld ? ": the whole army flies this way." : `, set by ${esc(nameOf(a.leader))}.`}</p></div>`; }
  else if (f.n && sumShips(f.n)) form = `<div class="fl14f"><div class="segc fform">${Object.entries(FORMS).map(([k, F]) => `<button class="${fformOf(f) === k ? "on" : ""}" data-act="fleetForm" data-id="${f.id}" data-v="${k}" title="${esc(F.d)}">${F.ic} ${F.n}</button>`).join("")}</div></div>`;
  const acts = fl14Acts(f, rem, bnd), cols = acts.length <= 5 ? Math.max(3, acts.length) : Math.ceil(acts.length / 2);
  const track = `<div class="fl14trk"><div class="bar fl14bar">${bnd && !gath ? `<i data-s="${bnd[0]}" data-e="${bnd[1]}"><em class="fl14sh">${lead ? `<canvas data-u="${lead}" aria-hidden="true"></canvas>` : ""}</em></i>` : `<i class="full"><em class="fl14sh">${lead ? `<canvas data-u="${lead}" aria-hidden="true"></canvas>` : ""}</em></i>`}</div>
    <div class="fl14mid"><span>${gath ? "⛏ gathering" : back ? (f.recalled ? "↩ recalled" : "↩ heading home") : `${ftime(f.tt || 0)} one way`}</span>${load ? `<span>cargo <b>${fmt(load)}</b>${cap ? ` / ${fmt(cap)}` : ""}</span>` : ""}</div></div>`;
  return `<div class="fcard fl14 s-${st}"${bnd ? ` data-ring="${bnd[0]}|${bnd[1]}"` : ""}>
    <div class="fl14hd"><b>${CAPS[f.cap] ? `<img class="fcap" src="avatars/${f.cap}.webp" alt="" title="${esc(capName(f.cap))}">` : ""}<span class="fl14k">${fleetLabel(f)}</span><span class="fl14t">${esc(tNm)}</span></b><span class="pill ${pill}">${bnd ? `<span data-end="${bnd[1]}">${ftime(rem)}</span>` : "…"}</span></div>
    <div class="fl14rt">${fl14World(P0[0], P0[1], 0, f)}${track}${fl14World(P1[0], P1[1], 1, f)}</div>
    <div class="route fl14r">${esc(oNm)} → ${esc(tNm)}${back || gath ? ` → ${esc(hNm)}` : ""} · ${fmt(tot)} ships${load ? ` · cargo ${fmt(load)}` : ""}</div>
    <div class="fl14ss">${ships}</div>${fleetResRow(f)}${form}
    <div class="tl ftl fl14st"><span>Flight<b>${ftime(f.tt || 0)}</b><small>one way</small></span><span>${bnd ? bnd[2] : "Status"}<b>${bnd ? `<span data-end="${bnd[1]}">${ftime(rem)}</span>` : "in battle"}</b>${bnd ? `<small>at ${atClock(bnd[1])}</small>` : ""}</span><span>Speed<b>${f.spd || 100}%</b><small class="fg">⛽ ${fmt(f.fuel || 0)} gas</small></span></div>
    <div class="fl14a c${cols} w${Math.min(8, acts.length)}">${acts.join("")}</div></div>`;
}
function fl14Cards(sorted, T, hw) { setTimeout(fl14Tick, 0); return sorted.map(f => { try { return fl14Card(f, T, hw); } catch (e) { crumb && crumb("fl14 " + e); return ""; } }).join(""); }
/* the ETA ring follows the trip; the floating Advisor, its log avatar and the Feedback pill move to their strip */
function fl14Tick() {
  try { const T = now(); document.querySelectorAll("#view .fl14[data-ring]").forEach(c => { const [s, e] = c.dataset.ring.split("|").map(Number), k = clamp((T - s) / Math.max(1, e - s), 0, 1);
    c.style.setProperty("--fl14p", k.toFixed(4)); });
    fl14Float(); } catch (e) {}
}
function fl14Float() {
  const app = $("#app"), b = document.body; if (!app) return;
  const on = view === "fleets" && !sheet && !!document.querySelector("#view .fl14");
  const vis = el => el && getComputedStyle(el).display !== "none" && getComputedStyle(el).visibility !== "hidden" && el.offsetWidth > 0;
  const co = $("#coach"), fb = $("#fbBtn"), lg = $("#advlogb"), cbox = co && co.querySelector(".cbox");
  /* on a wide screen the cards sit in a centred column: what already floats in the side margins stays there (an open Advisor
     box narrows to fit the margin); otherwise it all moves into a strip above the dock, which grows to hold an open box */
  const cr = on ? document.querySelector("#view .fl14").getBoundingClientRect() : null, lG = cr ? cr.left : 0, rG = cr ? innerWidth - cr.right : 0;
  const coIn = vis(co) && (cbox && b.classList.contains("fl14side") || rG < co.offsetWidth + 20), lfIn = (vis(fb) || vis(lg)) && lG < 140;
  const box = on && cbox && coIn, wide = rG >= 260; /* wide: the open box narrows to the right margin; else it moves into the strip */
  const any = on && ((coIn && (box ? !wide : !!co.querySelector(".cpill"))) || lfIn);
  b.classList.toggle("fl14on", !!on); b.classList.toggle("fl14strip", !!any); b.classList.toggle("fl14side", !!(box && wide)); b.classList.toggle("fl14box", !!(box && !wide));
  if (box) { b.style.setProperty("--fl14sw", Math.floor(rG - 20) + "px"); b.style.setProperty("--fl14bx", (wide ? 0 : co.offsetHeight + 4) + "px"); } else b.style.setProperty("--fl14bx", "0px");
  if (on) { /* the strip sits on whatever is lowest on screen: the dock (and the Galaxy button that rises out of it) or the tray */
    const dk = $("#dock"), r = dk && dk.getBoundingClientRect(); let top = innerHeight;
    if (r && r.width > innerWidth * .5 && r.top > innerHeight * .5) { top = r.top; dk.querySelectorAll("*").forEach(e => { const q = e.getBoundingClientRect(); if (q.height && q.top < top && q.top > innerHeight * .5) top = q.top; }); }
    const tr = $("#tray"), tq = tr && tr.offsetHeight ? tr.getBoundingClientRect() : null; if (tq && tq.top < top && tq.top > innerHeight * .5) top = tq.top;
    const base = Math.min(r ? r.top : innerHeight, tq ? tq.top : innerHeight);
    b.style.setProperty("--fl14bot", Math.max(0, Math.round(innerHeight - top)) + "px"); b.style.setProperty("--fl14up", Math.max(0, Math.round(base - top)) + "px"); b.style.setProperty("--fl14lg", vis(lg) ? "1" : "0"); }
}
document.addEventListener("click", () => setTimeout(() => { try { fl14Float(); } catch (e) {} }, 60), true);
setInterval(() => { if (typeof view !== "undefined" && (view === "fleets" || document.body.classList.contains("fl14on"))) fl14Tick(); }, 1000);
(() => { const st = document.createElement("style"); st.id = "fl14css"; st.textContent = `
.fl14{flex:none;position:relative;gap:8px;padding:12px;border-radius:14px;border:1px solid rgba(85,214,232,.22);background:radial-gradient(120% 70% at 100% 0%,rgba(85,214,232,.08),transparent 60%),linear-gradient(180deg,#0d1a26,#0a131d);box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 6px 18px rgba(0,0,0,.35);overflow:hidden;--fl14c:var(--cyan)}
.fl14.s-atk{--fl14c:#ff7a6a;border-color:rgba(255,98,98,.3)}.fl14.s-back{--fl14c:var(--green);border-color:rgba(113,223,144,.26)}.fl14.s-gath{--fl14c:var(--gas)}.fl14.s-spy{--fl14c:#c8a8ff;border-color:rgba(200,168,255,.26)}
.fl14 .fl14hd{display:flex;justify-content:space-between;align-items:center;gap:8px;min-width:0}
.fl14 .fl14hd>b{display:flex;align-items:center;gap:7px;min-width:0;font-family:var(--f-display);font-size:14px}
.fl14 .fl14hd .fcap{margin:0;width:26px;height:26px;vertical-align:0}
.fl14 .fl14k{flex:none;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--fl14c);border:1px solid color-mix(in srgb,var(--fl14c) 45%,transparent);background:color-mix(in srgb,var(--fl14c) 10%,transparent);padding:3px 7px;border-radius:6px;white-space:nowrap}
.fl14 .fl14t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px;letter-spacing:.04em}
.fl14 .fl14hd .pill{flex:none;font-size:15px;padding:4px 10px;border-radius:8px;letter-spacing:.06em;font-variant-numeric:tabular-nums;background:rgba(3,10,18,.6)}
.fl14 .fl14rt{position:relative;display:grid;grid-template-columns:64px minmax(0,1fr) 64px;align-items:center;gap:6px;padding:10px 8px 8px;border-radius:12px;border:1px solid rgba(120,180,255,.14);overflow:hidden;
 background:radial-gradient(1px 1px at 12% 30%,rgba(255,255,255,.75) 50%,transparent 51%),radial-gradient(1px 1px at 38% 70%,rgba(255,255,255,.5) 50%,transparent 51%),radial-gradient(1.4px 1.4px at 63% 22%,rgba(200,230,255,.8) 50%,transparent 51%),radial-gradient(1px 1px at 82% 64%,rgba(255,255,255,.55) 50%,transparent 51%),radial-gradient(1px 1px at 52% 46%,rgba(255,240,220,.45) 50%,transparent 51%),radial-gradient(1px 1px at 24% 84%,rgba(255,255,255,.4) 50%,transparent 51%),radial-gradient(90% 120% at 50% 120%,color-mix(in srgb,var(--fl14c) 16%,transparent),transparent 70%),repeating-linear-gradient(115deg,rgba(255,255,255,.012) 0 2px,transparent 2px 7px),#050b13;
 background-size:140px 70px,140px 70px,140px 70px,140px 70px,140px 70px,140px 70px,100% 100%,100% 100%,100% 100%;animation:fl14drift 90s linear infinite}
@keyframes fl14drift{to{background-position:-140px 0,-140px 0,-140px 0,-140px 0,-140px 0,-140px 0,0 0,0 0,0 0}}
.fl14.s-back .fl14rt{animation-direction:normal}
.fl14 .fl14w{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0}
.fl14 .fl14w b{font-family:var(--f-display);font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#cfe6f2;max-width:64px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fl14 .fl14o{position:relative;width:46px;height:46px;display:grid;place-items:center}
.fl14 .fl14o canvas{width:40px;height:40px;display:block}
.fl14 .fl14o em{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:16px;color:#ffe2b0;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.25),transparent 40%),repeating-radial-gradient(circle at 60% 60%,rgba(255,255,255,.05) 0 2px,transparent 2px 5px),radial-gradient(circle,#4a2c1a,#1a0f0a 70%);box-shadow:0 0 12px rgba(255,170,90,.25)}
.fl14 .fl14ring{position:absolute;inset:0;width:46px;height:46px;transform:rotate(-90deg)}
.fl14 .fl14ring circle{fill:none;stroke:rgba(255,255,255,.1);stroke-width:2.5}
.fl14 .fl14ring circle.on{stroke:var(--fl14c);stroke-linecap:round;stroke-dasharray:138.2;stroke-dashoffset:calc(138.2 * (1 - var(--fl14p,0)));transition:stroke-dashoffset 1s linear;filter:drop-shadow(0 0 3px var(--fl14c))}
.fl14 .fl14trk{min-width:0;display:flex;flex-direction:column;gap:7px}
.fl14 .fl14bar{position:relative;height:6px;border-radius:4px;overflow:visible;background:repeating-linear-gradient(90deg,rgba(160,200,230,.28) 0 6px,transparent 6px 12px);margin:14px 6px 0}
.fl14 .fl14bar i{position:relative;border-radius:4px;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--fl14c) 90%,#fff) 0 10px,var(--fl14c) 10px 20px);background-size:40px 100%;box-shadow:0 0 10px var(--fl14c);transition:width 1s linear;animation:fl14flow 6s linear infinite;min-width:2px}
.fl14 .fl14bar i.full{width:100%}
@keyframes fl14flow{to{background-position:40px 0}}
.fl14 .fl14sh{position:absolute;right:-15px;top:50%;width:30px;height:30px;margin-top:-15px;display:block;filter:drop-shadow(0 0 6px var(--fl14c));animation:fl14bob 7s ease-in-out infinite}
.fl14 .fl14sh canvas{width:30px;height:30px;display:block;transform:rotate(90deg)}
.fl14.s-back .fl14sh canvas{transform:rotate(90deg)}
@keyframes fl14bob{50%{transform:translateY(-2px)}}
.fl14 .fl14mid{display:flex;justify-content:space-between;gap:6px;font-size:11.5px;color:var(--muted);padding:0 4px;white-space:nowrap;overflow:hidden}
.fl14 .fl14mid b{color:var(--text);font-family:var(--f-display);font-weight:600}
.fl14 .fl14r{display:none}
.fl14 .fl14ss{display:flex;flex-wrap:wrap;gap:5px}
.fl14 .fl14s{display:inline-flex;align-items:center;gap:5px;padding:3px 9px 3px 3px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.03);font-size:12.5px;color:var(--muted)}
.fl14 .fl14s.more{padding-left:9px}
.fl14 .fl14s canvas{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle,rgba(85,214,232,.16),transparent 70%)}
.fl14 .fl14s b{color:var(--text);font-family:var(--f-display);font-size:12.5px}
.fl14 .fres{border-radius:10px;padding:6px 8px;gap:6px 8px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05)}
.fl14 .fres .cost.gain{display:flex;flex-wrap:wrap;gap:5px}
.fl14 .fres .cost.gain .ci{padding:2px 8px;border-radius:999px;background:rgba(3,10,18,.55);border:1px solid rgba(255,255,255,.08);font-family:var(--f-display);font-size:12.5px}
.fl14 .fres .ci svg{width:14px;height:14px}
.fl14 .fl14f .segc{padding:2px;gap:2px;border-radius:10px}
.fl14 .fl14f .segc button{padding:6px 2px;font-size:12px;letter-spacing:.02em;white-space:nowrap;min-width:0}
.fl14 .fl14f .note{margin:4px 0 0;font-size:12px}
.fl14 .fl14st{gap:6px}
.fl14 .fl14st>span{padding:5px 8px;border-radius:10px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05);min-width:0}
.fl14 .fl14st b{font-size:14px}
.fl14 .fl14a{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.fl14 .fl14a.c4{grid-template-columns:repeat(4,minmax(0,1fr))}.fl14 .fl14a.c5{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}.fl14 .fl14a.c4 .fl14b{font-size:10.5px;letter-spacing:.03em}.fl14 .fl14a.c5 .fl14b{font-size:10px;letter-spacing:0;padding-left:2px;padding-right:2px}
.fl14 .fl14b{appearance:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:56px;padding:6px 4px 5px;border-radius:11px;border:1px solid rgba(85,214,232,.3);background:linear-gradient(180deg,rgba(85,214,232,.1),rgba(85,214,232,.03));color:#bff3fa;font-family:var(--f-display);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;min-width:0;position:relative;z-index:1}
.fl14 .fl14b>i{width:20px;height:20px;display:block}
.fl14 .fl14b>i svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.fl14 .fl14b span{line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.fl14 .fl14b small{font-size:10.5px;letter-spacing:.02em;text-transform:none;color:var(--muted);line-height:1.1;white-space:nowrap}
.fl14 .fl14b small .shard{font-size:11px;display:inline-flex;align-items:center;gap:1px}.fl14 .fl14b small .shi{width:11px;height:11px}
.fl14 .fl14b.amber{border-color:rgba(240,169,69,.45);background:linear-gradient(180deg,rgba(240,169,69,.16),rgba(240,169,69,.04));color:#ffd9a0}
.fl14 .fl14b.pri{border-color:rgba(85,214,232,.6);background:linear-gradient(180deg,rgba(85,214,232,.2),rgba(85,214,232,.06))}
.fl14 .fl14b.info{cursor:default;border-style:dashed}
.fl14 .fl14b.info.ok{color:var(--green);border-color:rgba(113,223,144,.45)}
.fl14 .fl14b.info.go{color:var(--cyan)}
.fl14 .fl14b:disabled{opacity:.45;cursor:default}
.fl14 .fl14b:not(:disabled):not(.info):active{background:rgba(85,214,232,.22)}
@media (min-width:700px){.fl14 .fl14rt{grid-template-columns:80px minmax(0,1fr) 80px}.fl14 .fl14o{width:56px;height:56px}.fl14 .fl14o canvas{width:50px;height:50px}.fl14 .fl14ring{width:56px;height:56px}.fl14 .fl14w b{max-width:80px;font-size:11px}.fl14 .fl14a.w4{grid-template-columns:repeat(4,minmax(0,1fr))}.fl14 .fl14a.w5{grid-template-columns:repeat(5,minmax(0,1fr))}.fl14 .fl14a.w6{grid-template-columns:repeat(6,minmax(0,1fr))}.fl14 .fl14a.w7{grid-template-columns:repeat(7,minmax(0,1fr))}.fl14 .fl14a.w8{grid-template-columns:repeat(8,minmax(0,1fr))}.fl14 .fl14a .fl14b{font-size:11.5px;letter-spacing:.06em}}
@media (prefers-reduced-motion:reduce){.fl14 .fl14rt,.fl14 .fl14bar i,.fl14 .fl14sh{animation:none}}
body.fl14strip #view{margin-bottom:calc(56px + var(--fl14bx,0px) + var(--fl14up,0px))}
body.fl14side #coach{max-width:var(--fl14sw,280px)!important}body.fl14side #coach .cbox{max-width:100%}
body.fl14strip.fl14box #coach{max-width:calc(100% - 20px)!important}
body.fl14strip:not(.fl14side) #coach{bottom:calc(var(--fl14bot,66px) + 4px)!important;top:auto!important;right:10px!important;max-width:calc(100% - (var(--fl14lg,0) * 52px) - 132px)!important}
body.fl14strip #coach .cpill{max-width:100%;min-height:46px;height:46px}
body.fl14strip #coach .cpill .cav{width:40px;height:40px}
body.fl14strip #fbBtn{bottom:calc(var(--fl14bot,66px) + var(--fl14bx,0px) + 13px)!important;left:calc(10px + var(--fl14lg,0) * 52px)!important;top:auto!important}
body.fl14strip #advlogb{top:auto!important;bottom:calc(var(--fl14bot,66px) + var(--fl14bx,0px) + 5px)!important;left:10px!important}
body.fl14on #adv.cmp{top:calc(env(safe-area-inset-top,0px) + 6px)!important}
`; document.head.appendChild(st); })();
