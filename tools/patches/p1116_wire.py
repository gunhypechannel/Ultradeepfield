"""v1116 the boss set names approved, and every piece viewable (owner: "Approve all, it should work like pocket legends, each piece should be viewable").
* The set names the owner approved replace the boss-name placeholders for everyone (Conduit Bastion, Worldeater, Caged Void, Hivemother,
  Plunderer's Iron, Glass Horizon, Shardbound, Black Scale, Eightfold Deep, Five Seals, Assimilator), with their flavour line in the Set Book.
  Item names follow ("Mythic Black Scale Main Weapon"). Listings already on the Exchange keep the name they were listed with.
* Inspect any piece: tap a slot in the Set Book (owned or not), "Inspect" on a find, or a set piece in the Exchange. A full view with the
  piece's art in its rarity's light, its stats, a rarity strip to see the same piece at every rarity, the set's bonuses (worn ones lit),
  where it drops, its record, and Equip / Find on the Exchange / Order this piece.
GAME_V 1116."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1116;", s); assert k == 1

# approved names (the flavour stays in BSET_DRAFT, now public)
for key, old, new in [("bovl", "Overlord", "Conduit Bastion"), ("bdev", "Devourer", "Worldeater"), ("bwar", "Warden", "Caged Void"), ("bbrd", "Matriarch", "Hivemother"),
                      ("btyr", "Tyrant", "Plunderer's Iron"), ("bwym", "Wyrm", "Glass Horizon"), ("bcol", "Colossus", "Shardbound"), ("blev", "Leviathan", "Black Scale"),
                      ("bkrk", "Kraken", "Eightfold Deep"), ("bpen", "Pentarch", "Five Seals"), ("bomg", "Omega", "Assimilator")]:
    rep(f'{key}: {{ n: "{old}", src:', f'{key}: {{ n: "{new}", src:')
rep('function bsDraftHTML(k) { if (!bsOwner() || !BSET_DRAFT[k]) return ""; const [n, fl] = BSET_DRAFT[k]; return `<div class="bsdraft"><small>Draft for your approval · only you see this</small><b>${esc(n)} set</b><i>${esc(fl)}</i></div>`; }',
    'function bsDraftHTML(k) { if (!BSET_DRAFT[k]) return ""; return `<p class="bsflav">${esc(BSET_DRAFT[k][1])}</p>`; } /* v1116 approved: the flavour line for everyone */')
# slots in the Set Book open the inspect view
rep('return `<span class="bss${it ? " own" : ""}" style="${it ? `--rc:${FS_TIER[it.t][1]}` : ""}" title="${esc(it ? fsItemName(it) : nm)}">',
    'return `<span class="bss${it ? " own" : ""}" style="${it ? `--rc:${FS_TIER[it.t][1]}` : ""}" title="${esc(it ? fsItemName(it) : nm)}" role="button" tabindex="0" data-act="bsIns" data-k="${k}" data-s="${sl}">')
# the find gets an Inspect button
rep('<div class="bsbtn"><button class="btn ghost sm" data-bs="book">Set Book</button>', '<div class="bsbtn"><button class="btn ghost sm" data-bs="ins">Inspect</button><button class="btn ghost sm" data-bs="book">Set Book</button>')
rep('const done = go => { el.classList.remove("on"); setTimeout(() => { el.remove(); G.bsOn = 0; if (go) ACT.bsBook({ k: it.set }); bsNext(); }, 600); };\n  el.addEventListener("click", e => { const b = e.target.closest("[data-bs]"); if (b) done(b.dataset.bs === "book"); }); }',
    'const done = go => { el.classList.remove("on"); setTimeout(() => { el.remove(); G.bsOn = 0; if (go === "book") ACT.bsBook({ k: it.set }); else if (go === "ins") bsInspect(it.set, it.s, it.id); bsNext(); }, 600); };\n  el.addEventListener("click", e => { const b = e.target.closest("[data-bs]"); if (b) done(b.dataset.bs === "ok" ? null : b.dataset.bs); }); }')
# set pieces on the Exchange can be inspected too
rep('<button class="xcpv" data-act="xcPh" data-id="${r.id}">Prices</button></span>', '<button class="xcpv" data-act="xcPh" data-id="${r.id}">Prices</button>${r.item.kind === "gear" && BSET[r.item.set] ? `<button class="xcpv" data-act="xcIns" data-id="${r.id}">Inspect</button>` : ""}</span>')

INS = r'''
/* ---------- v1116 inspect any piece ---------- */
function bsInspect(set, slot, id, tier) { const B = BSET[set]; if (!B || !FS_SLOT[slot]) return; const f = fsOf(), all = f.inv.concat(xcVault().items), ext = G.bsExt && G.bsExt.set === set && G.bsExt.s === slot ? G.bsExt : null, own = id ? all.find(x => x.id === id) : ext ? null : bsOwned(set)[slot];
  const it0 = own || ext || null, t = tier || (it0 ? it0.t : 5), it = Object.assign({ s: slot, set, f: it0 ? it0.f : (FS_FAC[S.faction] ? S.faction : "terran"), lv: it0 && (!tier || tier === it0.t) ? it0.lv || 0 : 0 }, { t });
  const T = FS_TIER[t], st = fsItemStats(it), worn = fsSetCounts(fsEquipped(f))[set] || 0, eqd = own && Object.values(f.eq || {}).includes(own.id), real = it0 && it0.t === t, pv = real && Array.isArray(it0.pv) ? it0.pv : [];
  let el = document.getElementById("bsins"); if (!el) { el = document.createElement("div"); el.id = "bsins"; document.body.appendChild(el); el.addEventListener("click", bsInsClick); }
  el.style.setProperty("--rc", T[1]); el.style.setProperty("--sc", B.col); el.dataset.set = set; el.dataset.s = slot; el.dataset.id = own ? own.id : "";
  el.innerHTML = `<div class="bsi"><button class="x" data-bi="close" aria-label="Close">✕</button><div class="bsiart${real ? "" : " ghost"}"><i class="bsiring"></i><i class="bsiglow"></i><span class="fsimg ${fsGearCls(it)}"></span>${t >= 7 ? `<i class="bsimote">${"<b></b>".repeat(8)}</i>` : ""}</div>
    <div class="bsihd"><small>${esc(B.n)} set · ${esc(FS_SLOT[slot][1])}</small><b style="color:${T[1]}">${esc(fsItemName(it))}${it.lv ? ` <em>+${it.lv}</em>` : ""}</b><span>${real ? (eqd ? "Equipped" : own ? "In your hold" : "On the Exchange") : own ? `You have the ${esc(FS_TIER[own.t][0])} one · showing ${esc(T[0])}` : "Not found yet · showing what it would be"}</span></div>
    <div class="bsitiers">${FS_TIER.slice(1).map((x, i) => `<button class="${i + 1 === t ? "on" : ""}" style="--tc:${x[1]}" data-bi="tier" data-t="${i + 1}" title="${esc(x[0])}">${esc(x[0][0])}</button>`).join("")}</div>
    <div class="bsistat">${Object.entries(st).map(([a, v]) => `<div><span>${esc(FS_STAT[a] || a)}</span><b>${fsPct(a, v)}</b></div>`).join("") || '<div><span>No stats</span><b>—</b></div>'}</div>
    <div class="bsiset"><small>${esc(B.n)} set · ${worn}/8 worn</small>${B.b.map(([n, o]) => `<i class="${worn >= n ? "up" : "off"}">${n}: ${Object.entries(o).map(([a, v]) => `${FS_STAT[a]} ${fsPct(a, v)}`).join(", ")}${n === 8 ? ` · ${esc(FS_LOOK[set][2])} · Nemesis +10%` : n === 6 ? " · motes · Nemesis +5%" : n === 4 ? " · aura" : " · glow"}</i>`).join("")}
      <p class="bsiflav">${esc((BSET_DRAFT[set] || ["", ""])[1])}</p><p class="bsisrc">Drops in fights with ${[...new Set(B.src.map(x => x[0] === "c" && x.length === 2 ? "ovl" : x))].map(bsSrcName).map(esc).join(", ")}</p></div>
    ${pv.length ? `<div class="bsipv"><small>Record</small>${pv.slice(-6).map(h => `<i>${h.k === "find" ? `Found by ${esc(h.by || "a commander")} · ${esc(h.src || "")}` : h.k === "orig" ? `First listed by ${esc(h.by || "a commander")}` : `${esc(h.from || "?")} → ${esc(h.to || "?")} for ₵${fmt(h.cr || 0)}`}<em>${h.at ? new Date(h.at).toLocaleDateString() : ""}</em></i>`).join("")}</div>` : ""}
    <div class="bsiact">${own && !eqd && real ? `<button class="btn amber sm" data-bi="equip">Equip</button>` : ""}<button class="btn sm" data-bi="find">Find on the Exchange</button><button class="btn ghost sm" data-bi="order">Order this piece</button></div></div>`;
  requestAnimationFrame(() => el.classList.add("on")); }
function bsInsClick(e) { const el = document.getElementById("bsins"), b = e.target.closest("[data-bi]"); if (!el) return; if (e.target === el) return bsInsClose(); if (!b) return; const set = el.dataset.set, sl = el.dataset.s, k = b.dataset.bi;
  if (k === "close") return bsInsClose(); if (k === "tier") return bsInspect(set, sl, el.dataset.id || null, +b.dataset.t);
  if (k === "equip") { bsInsClose(); try { ACT.fsEquip({ id: el.dataset.id }); } catch (er) {} return; }
  if (k === "find") { bsInsClose(); XC.f = { q: "", cat: "gear:" + sl, rar: 0, sort: "price_asc", set }; openSheet({ type: "xc", tab: "market" }); xcLoad("market"); return; }
  if (k === "order") { bsInsClose(); XC.of = { slot: sl, set, rar: 5, max: "" }; XC.oconf = null; openSheet({ type: "xc", tab: "orders" }); xcLoad("orders"); } }
function bsInsClose() { const el = document.getElementById("bsins"); if (!el) return; el.classList.remove("on"); G.bsExt = null; setTimeout(() => el.remove(), 450); }
setTimeout(() => Object.assign(ACT, {
  bsIns: d => bsInspect(d.k, d.s),
  xcIns: d => { const r = XC.rows.find(x => x.id === +d.id); if (!r) return; G.bsExt = Object.assign({}, r.item); bsInspect(r.item.set, r.item.s, null, r.item.t); } }), 0);
document.head.insertAdjacentHTML("beforeend", `<style>
#bsins{position:fixed;inset:0;z-index:9300;display:flex;align-items:flex-end;justify-content:center;background:rgba(3,5,12,.72);opacity:0;transition:opacity .45s ease}#bsins.on{opacity:1}
.bsi{position:relative;width:min(440px,100%);max-height:92vh;overflow:auto;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));border-radius:20px 20px 0 0;background:linear-gradient(180deg,color-mix(in srgb,var(--rc) 14%,#0a1020),#070b16 46%);border:1px solid color-mix(in srgb,var(--rc) 50%,transparent);border-bottom:0;box-shadow:0 -10px 40px color-mix(in srgb,var(--rc) 25%,transparent);transform:translateY(30px);transition:transform .6s cubic-bezier(.2,.8,.2,1)}
#bsins.on .bsi{transform:none}.bsi>.x{position:absolute;right:12px;top:12px}
.bsiart{position:relative;width:150px;height:150px;margin:4px auto 8px;display:flex;align-items:center;justify-content:center}.bsiart .fsimg{position:relative;width:110px;height:110px;z-index:2;animation:bsFloat 6s ease-in-out infinite}
.bsiring{position:absolute;inset:6px;border-radius:50%;border:2px solid color-mix(in srgb,var(--rc) 70%,transparent);box-shadow:0 0 24px color-mix(in srgb,var(--rc) 45%,transparent),inset 0 0 20px color-mix(in srgb,var(--rc) 30%,transparent);border-top-color:transparent;animation:bsSpin 18s linear infinite}
.bsiglow{position:absolute;inset:20px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--rc) 45%,transparent),transparent 70%);animation:bsBreath 5s ease-in-out infinite}@keyframes bsBreath{50%{opacity:.55;transform:scale(1.06)}}
.bsiart.ghost .fsimg{filter:grayscale(.85) brightness(.75)}.bsiart.ghost .bsiring{border-style:dashed}
.bsimote{position:absolute;inset:0;z-index:3;pointer-events:none}.bsimote b{position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:50%;background:var(--rc);box-shadow:0 0 8px var(--rc);animation:bsOrb 9s linear infinite}${Array.from({ length: 8 }, (_, i) => `.bsimote b:nth-child(${i + 1}){animation-delay:-${(i * 1.125).toFixed(2)}s}`).join("")}
@keyframes bsOrb{from{transform:rotate(0) translateX(70px) scale(.8)}50%{transform:rotate(180deg) translateX(66px) scale(1.2)}to{transform:rotate(360deg) translateX(70px) scale(.8)}}
.bsihd{text-align:center;display:grid;gap:2px}.bsihd small{font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--sc)}.bsihd b{font-size:19px;text-shadow:0 0 16px color-mix(in srgb,var(--rc) 50%,transparent)}.bsihd b em{font-style:normal;font-size:14px;color:#e8fbff}.bsihd span{font-size:11.5px;color:#9fb0c8}
.bsitiers{display:flex;gap:4px;justify-content:center;margin:10px 0}.bsitiers button{width:30px;height:30px;border-radius:8px;border:1px solid color-mix(in srgb,var(--tc) 60%,transparent);background:rgba(0,0,0,.35);color:var(--tc);font-weight:800;font-size:12px}.bsitiers button.on{background:color-mix(in srgb,var(--tc) 30%,transparent);box-shadow:0 0 12px color-mix(in srgb,var(--tc) 60%,transparent)}
.bsistat{display:grid;gap:4px;margin:4px 0 10px}.bsistat div{display:flex;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.04);font-size:12.5px}.bsistat span{color:#b6c4d8}.bsistat b{color:#e8fbff}
.bsiset{padding:10px;border-radius:12px;background:linear-gradient(160deg,color-mix(in srgb,var(--sc) 14%,transparent),rgba(0,0,0,.2));border:1px solid color-mix(in srgb,var(--sc) 40%,transparent);display:grid;gap:4px}.bsiset small{font-size:11px;color:var(--sc);font-weight:700}.bsiset i{font-style:normal;font-size:11px;padding:3px 7px;border-radius:8px;background:rgba(255,255,255,.05);color:#7f8ea6}.bsiset i.up{color:#0b1020;background:var(--sc)}
.bsiflav{font-style:italic;font-size:12px;color:#c9d6e8;margin:6px 0 0}.bsisrc{font-size:11px;color:#8fa0b8;margin:0}.bsipv{margin:10px 0 0;display:grid;gap:3px}.bsipv small{font-size:11px;color:#9fb0c8}.bsipv i{display:flex;justify-content:space-between;gap:8px;font-style:normal;font-size:11.5px;color:#d7e3f2}.bsipv em{font-style:normal;color:#7f8ea6}
.bsiact{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.bss[role=button]{cursor:pointer}.bsflav{font-style:italic;font-size:12px;color:#c9d6e8;margin:2px 0 4px}
@media (prefers-reduced-motion:reduce){.bsiart .fsimg,.bsiring,.bsiglow,.bsimote b{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", INS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1116")
