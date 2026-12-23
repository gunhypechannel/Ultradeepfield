/* ---------- v1294 THE LOCKER, LOADOUT-FIRST (owner: "focus on the locker we need to innovate some clean way to deliver the locker. Its
   still kinda all over the place", then "Build it all"). One screen instead of 3 sections and 43 chips:
   a big live preview on top (your commander in the Chamber, swaying slowly; or your flagship turning slowly with its engines lit and its
   guns firing in your laser colour), a row of slots under it like a character sheet, each showing what it wears, and three loadouts at
   the end of the row. Tap a slot and a drawer slides up with only that slot's pieces: art first, owned first, rarity as the tile's glow
   and a small gem, locked pieces dimmed (where they drop is shown on the selected piece). Tapping a piece tries it on the big preview
   (or ‹ › on the preview); one Equip button stays pinned at the foot of the drawer, above Back. Slots that were two systems are one slot
   with parts: Engines (thruster + warp trail), Lasers (weapon colour + firing effect + laser colour), Arrival (warp-in + battle
   entrance + the Chamber arrival). Two tabs only: Style and Hold (flagship, gear, sets, forge, materials, items, collections, crafting,
   caches, the Hall, the Book, the Vault: the existing pages, with Back to the Locker). The sheet is opaque. Every older Locker page is
   still one tap away (⋯ in each drawer): favourites, filters, search, copies and serial history, the alliance uniform, the toggles. ---------- */
const lk2St = () => G.lk2 = G.lk2 || { tab: "style", view: "cmd", slot: "", part: 0, sel: null, lo: -1, arm: "" };
const lk2P = (src, k, n) => ({ src, k, n });
const LK2_V = [["cmd", "Commander", "◉"], ["ship", "Flagship", "✦"], ["disp", "Display", "⚑"]];
const LK2_SL = {
  cmd: [["out", "Outfit", [lk2P("cm", "o", "Outfit"), lk2P("cm", "c", "Commander"), lk2P("cm", "pal", "Colour"), lk2P("cm", "fin", "Finish")]],
    ["pose", "Pose", [lk2P("cm", "p", "Pose")]], ["aura", "Aura", [lk2P("cm", "au", "Aura")]], ["comp", "Companion", [lk2P("cm", "cp", "Companion")]],
    ["evo", "Evolving", [lk2P("cm", "ev", "Evolving")]], ["port", "Portrait", [lk2P("av", "", "Portrait")]], ["frame", "Frame", [lk2P("cos", "frame", "Frame")]],
    ["title", "Title", [lk2P("ttl", "", "Title")]], ["emo", "Emote", [lk2P("emo", "", "Emote")]]],
  ship: [["skin", "Skin", [lk2P("cos", "skinx", "Living skin")]], ["eng", "Engines", [lk2P("ia", "thruster", "Thruster"), lk2P("cos", "trail", "Warp trail")]],
    ["las", "Lasers", [lk2P("ia", "wcol", "Colour"), lk2P("ia", "wpn", "Firing effect"), lk2P("cos", "laser", "Laser")]],
    ["arr", "Arrival", [lk2P("ia", "warp", "Warp-in"), lk2P("fx", "en", "Battle entrance"), lk2P("cm", "en", "Chamber")]],
    ["waura", "World aura", [lk2P("cos", "aura", "World aura")]],
    ["bfx", "Battle FX", [lk2P("fx", "sh", "Shield"), lk2P("fx", "df", "Defiance"), lk2P("fx", "vc", "Victory"), lk2P("fx", "fn", "Finisher"), lk2P("fx", "lt", "Living trail"), lk2P("fx", "sp", "Season prism"), lk2P("fx", "es", "Escort")]]],
  disp: [["ban", "Banner", [lk2P("cos", "banner", "Banner")]], ["bg", "Chamber", [lk2P("cm", "bg", "Chamber"), lk2P("cm", "al", "Standard")]],
    ["adv", "Advisor", [lk2P("cos", "adv", "Advisor")]], ["clip", "Clip frame", [lk2P("cos", "clip", "Clip frame")]], ["whl", "Wheel", [lk2P("cos", "wheel", "Wheel")]]] };
const lk2Slot = (v, s) => (LK2_SL[v] || []).find(x => x[0] === s) || null;
const LK2_HOLD = [["fs", "Flagship", "✦", { type: "flagship", tab: "over" }, "#7af4ff"], ["gear", "Gear hold", "⬢", { type: "flagship", tab: "gear" }, "#ffb347"], ["sets", "Sets", "❖", { type: "sets" }, "#c58bff"],
  ["forge", "Forge", "⚒", { type: "flagship", tab: "forge" }, "#ff8a5a"], ["mats", "Materials", "◇", { type: "flagship", tab: "mats" }, "#5dff8a"], ["inv", "Items", "▣", { type: "inv" }, "#4fc3ff"],
  ["col", "Collections", "❋", { type: "chamber", tab: "col" }, "#3fe8e0"], ["craft", "Craft", "⚙", { type: "chamber", tab: "craft" }, "#ffd36b"], ["cache", "Caches", "✧", { type: "lkcache" }, "#c88aff"],
  ["hall", "Hall of Deeds", "🏆", { type: "lkhall" }, "#ffcf5a"], ["book", "Collection Book", "📖", { type: "lkbook" }, "#9fb4ff"], ["vault", "Vault", "◆", { type: "vault" }, "#ff6ad5"]];
const LK2_HOLDT = { flagship: 1, sets: 1, inv: 1, vault: 1, lkcache: 1, lkhall: 1, lkbook: 1 };
/* rarity: one scale for every system (the Forge's tiers), shown as a glow and a gem */
const LK2_CR = { common: 1, uncommon: 2, rare: 3, epic: 4, legendary: 5, mythic: 6, exotic: 7, celestial: 8, transcendent: 8 };
const lk2Rt = t => { const T = FS_TIER[Math.max(1, Math.min(8, t | 0))] || FS_TIER[1]; return { n: T[0], c: T[1], k: Math.max(1, t | 0) }; };
const lk2Rc = r => { const R = cmRar(r || "common"); return { n: R[0], c: R[1], k: LK2_CR[r] || 1 }; };
const lk2CosR = d => d.x ? lk2Rt(({ rare: 3, epic: 4, legendary: 5, mythic: 6 })[d.xr] || 3) : d.set ? lk2Rt(5) : d.k === "skinx" ? lk2Rt(6) : d.free ? lk2Rt(2) : lk2Rt(4);
const lk2I = (id, n, art, r, own, on, how, x) => Object.assign({ id: String(id), n, art, r, own: !!own, on: !!on, how: how || "" }, x || {});
const lk2Img = src => `<img src="${src}" alt="" loading="lazy" decoding="async">`;
const LK2_NONE = `<i class="lk2none">∅</i>`;
/* ---------- the pieces of each part ---------- */
function lk2CmIt(k) { const M = cmOf(), e = M.eq, cur = k === "p" ? String(e.p | 0) : k === "al" ? (e.al ? "std" : "") : String(e[k] || ""), out = [];
  const add = (id, n, art, r, how, none, fn) => { id = String(id); const own = cmHas(k, k === "p" ? +id : id); out.push(lk2I(id, n, art, lk2Rc(r), own, id === cur, own ? "" : how, { none: !!none, fn, nu: own && !!id && k !== "c" && k !== "p" && !M.seen[k + ":" + id] })); };
  if (k === "c") AV_LIST.forEach(([id, n]) => add(id, n.replace(/^The /, ""), lk2Img(`avatars/full/t/${id}.webp`), "common", ""));
  else if (k === "o") { add("", "Standard issue", lk2Img(`avatars/full/t/${e.c}.webp`), "common", "", 1); CM_OUT.forEach(o => add(o.id, o.n, lk2Img(cmThumb(o.c, o.id, 0)), o.r, cmHow("o", o))); }
  else if (k === "p") cmPoses(e.c).forEach(([p, n]) => add(p, n, lk2Img(`avatars/full/t/${cmPoseKey(e.c, p)}.webp`), p > 1 ? "rare" : "common", ""));
  else if (k === "au") { add("", "None", LK2_NONE, "common", "", 1); CM_AU.forEach(it => add(it.id, it.n, `<i class="cmsw au" style="--a1:${it.c1};--a2:${it.c2}"></i>`, it.r, cmHow("au", it))); }
  else if (k === "cp") { add("", "None", LK2_NONE, "common", "", 1); CM_CP.forEach(it => add(it.id, it.n, `<span class="cmsw cpw">${cmCpHTML(it.id)}</span>`, it.r, cmHow("cp", it))); }
  else if (k === "bg") CM_BG.forEach(it => add(it.id, it.n, `<i class="cmsw bgw" style="--b0:${it.c0};--b1:${it.c1};--b2:${it.c2}">${lk2Img(`skins/${it.pl}.webp`)}</i>`, it.r, cmHow("bg", it)));
  else if (k === "ev") { add("", "No evolution", LK2_NONE, "common", "", 1); CM_EVO.forEach(ev => { const v = cmEvoAt(ev.id).v; ev.st.forEach((nm, i) => add(`${ev.id}:${i + 1}`, nm, `<i class="cmsw evw s${i + 1}" style="--e1:${ev.c1};--e2:${ev.c2}"><b>${["I", "II", "III", "IV", "V"][i]}</b></i>`, ["rare", "epic", "legendary", "mythic", "transcendent"][i], `${ev.what}: ${fmt(v)} of ${fmt(ev.tiers[i])}`, 0, `${ev.n} · ${nm}`)); }); }
  else if (k === "en") CM_EN.forEach(it => add(it.id, it.n, `<i class="cmsw enw en-${it.id}"><b>✧</b></i>`, it.r, cmEnHow(it)));
  else if (k === "pal") { add("", "The chamber's own", LK2_NONE, "common", "", 1); CM_PAL.forEach(p => add(p.id, p.n, `<i class="cmsw pal" style="--a1:${p.a1};--a2:${p.a2};--b2:${p.b2}"></i>`, p.r, cmEnHow({ get: p.get }))); }
  else if (k === "fin") { add("", "Painted finish", LK2_NONE, "common", "", 1); CM_FIN.forEach(f => add(f.id, f.n, `<i class="cmsw fin fin-${f.fx}" style="--f1:${f.c1};--f2:${f.c2}"><i class="cmfin fin-${f.fx}" style="--f1:${f.c1};--f2:${f.c2}"></i></i>`, f.r, `${VT}${f.get.vt} Void Tokens, or craft it`)); }
  else if (k === "al") { add("", "No standard", LK2_NONE, "common", "", 1); add("std", "Alliance standard", S.ally ? `<i class="cmsw bgw">${lk2Img(`art/crest/c${crestNo(S.ally)}.webp`)}</i>` : `<i class="lk2none">⚑</i>`, "rare", "Join an alliance"); }
  return out; }
function lk2CosIds(k) { const C = cosOf(), cur = vpSeason(), all = []; for (let si = 0; si < COS_SEA.length; si++) { const live = cosLive(si, cur); for (const id of [k + si, k + "F" + si, k + "S" + si]) { const d = cosDef(id); if (!d) continue; if (d.free && k !== "frame" && k !== "trail") continue; if (d.set && k !== "aura") continue; if (live || C.own[id]) all.push(id); } }
  try { for (const id of cxIds(k)) all.push(id); } catch (e) {} return all; }
function lk2CosHow(d) { try { return d.x ? cxSrc(d) : d.si === 12 ? "Tide of the Carcinid · the Abyssal Forge and the reward track" : d.set ? `Own every ${COS_SEA[d.si]} season cosmetic` : `Void Pass · Season ${cosNo(d.si)} · ${d.free ? "free" : "premium"} tier ${d.tier}`; } catch (e) { return ""; } }
function lk2CosIt(k) { const C = cosOf(); C.seen = C.seen || {}; const cur = C.eq[k] || "", out = [lk2I("", "None", LK2_NONE, lk2Rt(1), 1, !cur, "", { none: 1 })];
  for (const id of lk2CosIds(k)) { const d = cosDef(id); if (!d) continue; const own = !!C.own[id]; out.push(lk2I(id, d.n, cosPreview(d), lk2CosR(d), own, cur === id, own ? "" : lk2CosHow(d), { nu: own && !C.seen[id], d })); } return out; }
function lk2IaIt(fam) { const F = IA_FAMS.find(f => f[0] === fam); if (!F) return []; const st = iaState(), mine = st.items.filter(x => x.status === "owned" || x.status === "escrow"), eqIt = mine.find(x => x.id === (st.eq || {})[fam] && x.status === "owned"), cnt = {};
  for (const it of mine) cnt[it.def] = (cnt[it.def] || 0) + 1;
  const out = [lk2I("", "None", LK2_NONE, lk2Rt(1), 1, !eqIt, "", { none: 1 })];
  for (const def of F[2]()) { const D = IA_TH[def]; if (!D) continue; out.push(lk2I(def, D.n.replace(/ (Weapon Colour|Arrival)$/, ""), `<canvas class="lk2iat" data-d="${def}"></canvas>`, lk2Rt(D.rar), !!cnt[def], !!eqIt && eqIt.def === def, `Found in ${D.src || "battle"}`, { cnt: cnt[def] || 0 })); } return out; }
function lk2FxIt(k) { const F = lkFx(), cur = F.eq[k] ? String(F.eq[k]) : "";
  if (k === "es") { const M = cmOf(), cp = M.eq && M.eq.cp; return [lk2I("", "Off", LK2_NONE, lk2Rt(1), 1, !cur, "", { none: 1 }), lk2I("1", "Companion escort", `<canvas class="lk2fxt" data-d="es:1"></canvas>`, lk2Rt(4), !!cp, !!cur, "Wear a companion first (Commander › Companion)")]; }
  const out = [lk2I("", "Off", LK2_NONE, lk2Rt(1), 1, !cur, "", { none: 1 })];
  for (const id of Object.keys(LKFX).filter(i => LKFX[i][0] === k)) { const D = LKFX[id]; out.push(lk2I(id, D[1], `<canvas class="lk2fxt" data-d="${k}:${id}"></canvas>`, lk2Rt(Math.max(1, D[3] | 0)), !!F.own[id], cur === id, k === "sp" ? "Reach Void Pass tier 20 in its season" : id === "lt2" ? "Breed two Mythic creatures in the Sanctuary" : "Rare and Void Caches")); }
  return out; }
function lk2AvIt() { const cur = avOf(G.me), ids = AV_LIST.map(x => x[0]).concat(AV_XIDS.filter(k => (S.avOwn || {})[k])).concat(CM_PORT.filter(k => cmHas("o", k.slice(2)))); if (cur && !ids.includes(cur)) ids.unshift(cur);
  const lab = id => id === "photo" ? "Your photo" : /^o_/.test(id) && CM_OBY[id.slice(2)] ? CM_OBY[id.slice(2)].n : (AV_LIST.concat(AV_X).find(x => x[0] === id) || [0, "Portrait"])[1];
  return ids.map(id => lk2I(id, String(lab(id)).replace(/^The /, ""), `<canvas class="avc" data-av="${id}|${facOf()}|${G.me}"></canvas>`, lk2Rt(/^o_/.test(id) ? 4 : AV_XIDS.includes(id) ? 3 : 1), 1, id === cur, "")); }
function lk2TtlIt() { const cur = S.vpTitle || ""; return [lk2I("", "No title", LK2_NONE, lk2Rt(1), 1, !cur, "", { none: 1 })].concat((S.vpTitles || []).map(t => lk2I(t, t, `<span class="lk2ttl"><i>🎖</i><b>${esc(t)}</b></span>`, lk2Rt(/^Collector/.test(t) ? 5 : 4), 1, t === cur, ""))); }
function lk2EmoIt() { const E = lkEmo(); return [lk2I("", "None", LK2_NONE, lk2Rt(1), 1, !E.eq, "", { none: 1 })].concat(LKEMO.map(e => lk2I(e[0], e[2], `<span class="lk2emo">${e[1]}</span>`, lk2Rt(e[3] ? 1 : 3), !!E.own[e[0]], E.eq === e[0], "Rare and Void Caches"))); }
function lk2Items(p) { const C = lk2Items.c || (lk2Items.c = {}), key = p.src + ":" + p.k; if (C[key]) return C[key]; let L = [];
  try { L = p.src === "cm" ? lk2CmIt(p.k) : p.src === "cos" ? lk2CosIt(p.k) : p.src === "ia" ? lk2IaIt(p.k) : p.src === "fx" ? lk2FxIt(p.k) : p.src === "av" ? lk2AvIt() : p.src === "ttl" ? lk2TtlIt() : p.src === "emo" ? lk2EmoIt() : []; } catch (e) { console.warn("lk2 items", key, e); }
  /* owned first; "none" leads; otherwise the order the game keeps (seasons, families) */
  const none = L.filter(x => x.none), own = L.filter(x => !x.none && x.own), lock = L.filter(x => !x.none && !x.own); return C[key] = none.concat(own, lock); }
const lk2On = p => lk2Items(p).find(x => x.on) || null;
/* the piece the drawer is on: the one you tapped, else the one you wear */
function lk2Cur() { const st = lk2St(), sl = st.slot && lk2Slot(st.view, st.slot), p = sl && sl[2][Math.min(sl[2].length - 1, st.part | 0)]; if (!p) return { sl: null, p: null, x: null };
  const L = lk2Items(p), x = (st.sel != null && L.find(y => y.id === st.sel)) || L.find(y => y.on) || L[0] || null; return { sl, p, x, L }; }
/* ---------- the stage ---------- */
function lk2CmL(over) { const M = cmOf(), L = {}; for (const k of CM_K) L[k] = M.eq[k]; Object.assign(L, over || {}); L.p = L.p | 0; if (L.o && (!CM_OBY[L.o] || CM_OBY[L.o].c !== L.c)) L.o = ""; return L; }
function lk2CmTry(k, id) { const e = cmOf().eq; if (k === "o") { if (!id) return { o: "" }; const o = CM_OBY[id]; return o ? (o.c !== e.c ? { o: id, c: o.c, p: 0 } : { o: id }) : {}; }
  if (k === "c") return id !== e.c ? { c: id, o: "", p: 0 } : {}; if (k === "p") return { p: +id, o: "" }; if (k === "al") return { al: id }; return { [k]: id }; }
const lk2CmStage = (L, mat) => `<div class="lk2cm${mat ? " mat" : ""}">${cmStage(L, { calm: reduced, mat: mat ? 1 : 0 })}</div>`;
const lk2Frame = (id, inner) => { const d = id && cosDef(id); return d ? `<span class="cfr${d.art ? " art" : " fs-" + (d.fr || "ring")}" style="--c1:${d.col};--c2:${d.col2}">${inner}${d.art ? `<img class="cfrimg" src="${d.art}" alt="">` : ""}</span>` : inner; };
function lk2Card(o) { o = o || {}; const C = cosOf(), ban = o.ban !== undefined ? o.ban : C.eq.banner, fr = o.fr !== undefined ? o.fr : C.eq.frame, av = o.av || avOf(G.me), tt = o.ttl !== undefined ? o.ttl : S.vpTitle, E = lkEmo(), em = LKEMO.find(x => x[0] === (o.emo !== undefined ? o.emo : E.eq)), bd = ban && cosDef(ban);
  return `<div class="lk2card${bd && bd.art ? " art" : ""}" style="${bd ? cosBannerStyle(ban) : ""}"><div class="lk2cardp">${lk2Frame(fr, `<canvas class="avc big" data-av="${av}|${facOf()}|${G.me}" role="img" aria-label="Portrait"></canvas>`)}</div><div class="lk2cardt"><b>${esc(G.myName || "Commander")}</b>${tt ? `<i>🎖 ${esc(tt)}</i>` : ""}${em ? `<span>${em[1]} ${esc(em[2])}</span>` : ""}<small>${esc(bd ? bd.n : "No banner")}</small></div></div>`; }
const lk2Hex = rgb => "#" + String(rgb).split(",").slice(0, 3).map(v => (+v | 0).toString(16).padStart(2, "0")).join("");
/* what the flagship fires: the laser colour, else the weapon colour, else the faction's own light; plus the firing effect */
function lk2Bolt(tr) { tr = tr || {}; const C = cosOf(), las = tr.las !== undefined ? tr.las : C.eq.laser || "", wc = tr.wc !== undefined ? tr.wc : iaMySlot("wcol") || "", wp = tr.wp !== undefined ? tr.wp : iaMySlot("wpn") || ""; return `${las}|${wc}|${wp}`; }
function lk2FsStage(key) { return `<div class="lk2fs">${lkfsHTML()}<canvas class="lk2bolt" data-b="${esc(key || lk2Bolt())}"></canvas></div>`; }
function lk2Stage() { const st = lk2St(), M = cmOf();
  if (st.lo >= 0) { const x = M.lo[st.lo], l = x && x.l; if (!l) return { html: lk2CmStage(lk2CmL()), mode: "cm" }; return { html: lk2CmStage(lk2CmL(Object.fromEntries(CM_K.filter(k => l[k] !== undefined).map(k => [k, l[k]])))), mode: "cm" }; }
  const { p, x } = lk2Cur(), id = x ? x.id : "";
  if (p) { const k = p.k;
    if (p.src === "cm") return k === "en" ? { html: lk2CmStage(lk2CmL({ en: id || M.eq.en }), 1), mode: "cm" } : { html: lk2CmStage(lk2CmL(lk2CmTry(k, id))), mode: "cm" };
    if (p.src === "av") return { html: lk2Card({ av: id }), mode: "card" }; if (p.src === "ttl") return { html: lk2Card({ ttl: id || null }), mode: "card" }; if (p.src === "emo") return { html: lk2Card({ emo: id }), mode: "card" };
    if (p.src === "cos") { const d = id && cosDef(id);
      if (k === "frame") return { html: lk2Card({ fr: id || null }), mode: "card" }; if (k === "banner") return { html: lk2Card({ ban: id || null }), mode: "card" };
      if (k === "laser") return { html: lk2FsStage(lk2Bolt({ las: id })), mode: "fs" };
      if (d && (k === "trail" || k === "aura" || k === "skinx")) return { html: `<canvas class="lk2v3" data-v3="${id}"></canvas>`, mode: "v3" };
      if (d) return { html: `<div class="lk2flat" style="--c1:${d.col};--c2:${d.col2}">${cosPreview(d, 1)}</div>`, mode: "flat" };
      return st.view === "disp" ? { html: lk2Card(), mode: "card" } : { html: lk2FsStage(), mode: "fs" }; }
    if (p.src === "ia") { if (k === "wcol") return { html: lk2FsStage(lk2Bolt({ wc: id })), mode: "fs" }; if (k === "wpn") return { html: lk2FsStage(lk2Bolt({ wp: id })), mode: "fs" };
      return id ? { html: `<canvas class="lk2iac" data-ia="${id}"></canvas>`, mode: "ia" } : { html: lk2FsStage(), mode: "fs" }; }
    if (p.src === "fx") return id ? { html: `<canvas class="lk2fxc" data-fx="${k}:${id}"></canvas>`, mode: "fx" } : { html: lk2FsStage(), mode: "fs" }; }
  if (st.view === "ship") return { html: lk2FsStage(), mode: "fs" }; if (st.view === "disp") return { html: lk2Card(), mode: "card" };
  return { html: lk2CmStage(lk2CmL()), mode: "cm" }; }
function lk2Caption() { const st = lk2St(), M = cmOf(), e = M.eq;
  if (st.view === "ship") { let nm = "Your flagship", sub = ""; try { const f = fsOf(); nm = `${(FS_FAC[playerFac(G.me)] || ["Union"])[0]} flagship`; sub = fsBuilt() ? `Lv.${f.lv} · turning slowly` : "Not commissioned yet"; } catch (e2) {} return [nm, sub]; }
  if (st.view === "disp") { const d = cosDef(cosOf().eq.banner); return [d ? d.n : "Your banner", "Banner · frame · portrait"]; }
  const O = e.o && CM_OBY[e.o]; return [O ? O.n : cmCmdName(e.c), O ? `${cmCmdName(e.c)} · ${cmRar(O.r)[0]}` : (CM_CMD[e.c] ? CM_CMD[e.c].tag : "Commander")]; }
/* ---------- the slot row ---------- */
function lk2SlotHTML(v, s) { const st = lk2St(), [id, n, P] = s; let on = null, nu = 0; for (const p of P) { const L = lk2Items(p); if (!on) { const o = L.find(x => x.on && !x.none); if (o) on = o; } nu += L.filter(x => x.nu).length; }
  const open = st.slot === id && st.lo < 0, r = on ? on.r : null;
  return `<button class="lk2slot${open ? " on" : ""}${on ? "" : " lk2em"}" style="--rc:${r ? r.c : "#6d6590"}" data-act="lk2Slot" data-s="${id}" aria-label="${esc(n)}${on ? ": " + esc(on.n) : ""}"><span class="lk2sa">${on ? on.art : `<i class="lk2plus">+</i>`}</span><b>${esc(n)}</b>${nu ? `<em class="lk2dot" aria-label="${nu} new"></em>` : ""}</button>`; }
function lk2LoBtns() { const st = lk2St(), M = cmOf(); return [0, 1, 2].map(i => { const x = M.lo[i], l = x && x.l;
  return `<button class="lk2slot lk2lo${st.lo === i ? " on" : ""}${l ? "" : " lk2em"}" data-act="lk2Lo" data-i="${i}" aria-label="Loadout ${i + 1}"><span class="lk2sa">${l ? lk2Img(cmThumb(l.c, l.o, l.p)) : `<i class="lk2plus">＋</i>`}<em class="lk2lon">${i + 1}</em></span><b>${esc(x ? x.n : "Look " + (i + 1))}</b></button>`; }).join(""); }
/* ---------- the drawer ---------- */
function lk2Foot(p, x) { const st = lk2St(), rr = x.r; let pri = "", sec = "", why = "";
  if (x.on) pri = x.none || p.src === "av" || (p.src === "cm" && /^(c|p|bg|en)$/.test(p.k)) ? `<button class="btn ghost lk2eq" disabled>✓ Wearing</button>` : `<button class="btn ghost lk2eq" data-act="lk2Un">Unequip</button>`;
  else if (x.own) pri = `<button class="btn amber lk2eq" data-act="lk2Eq">Equip</button>`;
  else { pri = `<button class="btn ghost lk2eq" disabled>🔒 Locked</button>`; why = x.how; }
  if (p.src === "cm" && !x.own) { const it = cmItem(p.k, x.id), g = (it && it.get) || {};
    if (g.vt && /^(o|au|cp|bg|fin)$/.test(p.k)) { const key = p.k + ":" + x.id, arm = st.arm === key; sec += `<button class="btn ${arm ? "amber" : "ghost"} sm" data-act="lk2Buy"${(S.vtok || 0) >= g.vt ? "" : " disabled"}>${arm ? "Confirm " : ""}${VT}${g.vt}</button>`; }
    try { if (cmCraftOf(p.k, it)) sec += `<button class="btn ghost sm" data-act="lk2Pg" data-g="craft">⚒ Craft</button>`; } catch (e) {} }
  if (p.src === "cos" && !x.own && x.d && !x.d.x && !x.d.set) sec += `<button class="btn ghost sm" data-act="lk2Pass">Void Pass</button>`;
  if (p.src === "cos" && x.own && x.id) { const it = lkItems().find(q => lkIdOf(q.def) === x.id && q.status === "owned"); if (it && !it.bound && !lkHeld(it)) sec += `<button class="btn ghost sm" data-act="lk2Sell">Sell</button>`; }
  if (p.src === "ia" && x.id) { if (x.own) { const it = iaState().items.find(q => q.def === x.id && q.status === "owned"); if (it && !it.bound) sec += `<button class="btn ghost sm" data-act="lk2Sell">Sell</button>`; } else if (iaOnline()) sec += `<button class="btn ghost sm" data-act="lk2Find">Find it</button>`; }
  const state = x.on ? "Wearing" : x.own ? (x.cnt > 1 ? `${x.cnt} owned` : "Yours") : "Not yours yet";
  return `<div class="lk2ft" style="--rc:${rr.c}"><div class="lk2fi"><b>${esc(x.fn || x.n)}</b><small>${x.none ? "" : `<i class="lk2gem"></i>${esc(rr.n)} · `}${esc(state)}${why ? ` · ${esc(why)}` : ""}</small></div>
    <div class="lk2fb"><button class="btn ghost sm lk2more" data-act="lk2More" aria-label="More options for ${esc(p.n)}" title="More: the full page">⋯</button>${sec}${pri}</div></div>`; }
function lk2Tile(x, sel) { return `<button class="lk2t${x.own ? "" : " lk2lock"}${x.on ? " on" : ""}${sel ? " sel" : ""}${x.none ? " none" : ""}" style="--rc:${x.r.c}" data-act="lk2Pick" data-id="${esc(x.id)}" aria-label="${esc(x.n)}${x.on ? ", wearing" : x.own ? "" : ", locked"}"><span class="lk2ta">${x.art}</span><b>${esc(x.n)}</b>${x.none ? "" : `<i class="lk2gem" title="${esc(x.r.n)}"></i>`}${x.on ? `<em class="lk2ok">✓</em>` : ""}${x.nu ? `<em class="lk2nu"></em>` : ""}${x.own ? "" : `<em class="lk2lk">🔒</em>`}</button>`; }
function lk2Drawer() { const st = lk2St(), M = cmOf();
  if (st.lo >= 0) { const x = M.lo[st.lo], l = x && x.l, C = cosOf(), bits = [];
    if (l) { const O = l.o && CM_OBY[l.o]; bits.push(O ? O.n : cmCmdName(l.c)); const au = l.au && CM_AU.find(a => a.id === l.au); if (au) bits.push(au.n); const cp = l.cp && CM_CP.find(a => a.id === l.cp); if (cp) bits.push(cp.n);
      for (const k of COS_ORDER) { const id = l.cos ? l.cos[k] : l[k]; const d = id && cosDef(id); if (d) bits.push(d.n); } if (l.fx) for (const k in l.fx) { const D = LKFX[l.fx[k]]; if (D) bits.push(D[1]); } if (l.ttl) bits.push("🎖 " + l.ttl); }
    return `<div class="lk2dr lk2lod"><div class="lk2drh"><span><small>Loadout ${st.lo + 1}</small><b>${esc(x ? x.n : "")}</b></span><button class="lk2drx" data-act="lk2Shut" aria-label="Close the drawer">✕</button></div>
      <div class="lk2lob">${l ? `<p class="lk2lop">Saves and wears your whole look: commander, outfit, pose, aura, companion, chamber, colours, portrait, banner, frame, trail, laser, auras, Advisor, wheel, clip frame, battle effects, Armory pieces, emote and title.</p><div class="lk2chips">${bits.map(b => `<span>${esc(b)}</span>`).join("")}</div>${l.at ? `<p class="lk2lop">Saved ${new Date(l.at).toLocaleDateString()}</p>` : ""}` : `<p class="lk2lop">Empty. Save the look you are wearing now, then wear it again with one tap.</p>`}</div>
      <div class="lk2ft"><div class="lk2fb"><button class="btn ghost sm lk2more" data-act="lkLook" aria-label="Full look: photo card and more looks" title="Full look: photo card and more looks">📸</button><button class="btn ghost" data-act="lk2LoSave">${l ? "Save current look here" : "Save current look"}</button>${l ? `<button class="btn amber lk2eq" data-act="lk2LoWear">Wear this look</button>` : ""}</div></div></div>`; }
  const { sl, p, x, L } = lk2Cur(); if (!sl || !p) return ""; const pi = sl[2].indexOf(p), own = L.filter(y => y.own && !y.none).length, tot = L.filter(y => !y.none).length;
  const shape = p.src === "cm" && /^(o|c|p)$/.test(p.k) ? "tall" : p.src === "ttl" ? "wide" : "sq";
  let pre = ""; if (p.src === "cm" && p.k === "cp") { try { pre = `<div class="lk2pre">${cpBondHTML()}</div>`; } catch (e) {} }
  if (p.src === "cm" && p.k === "p" && cmOf().eq.o) pre = `<p class="lk2note">Poses dress the standard uniform: wearing one sets your outfit aside.</p>`;
  if (p.src === "ia" && !iaOnline()) pre = `<p class="lk2note">Armory pieces live on the server: sign in and play online to collect and equip them. You can try any of them on here.</p>`;
  if (p.src === "ttl" && !(S.vpTitles || []).length) pre = `<p class="lk2note">Earn titles from the Depths ranks, seasons, evolving sets and collections.</p>`;
  return `<div class="lk2dr"><div class="lk2drh"><span><small>${esc(sl[1])}</small><b>${esc(p.n)} <em>${own} of ${tot} yours</em></b></span><button class="lk2drx" data-act="lk2Shut" aria-label="Close the drawer">✕</button></div>
    ${sl[2].length > 1 ? `<div class="lk2parts" role="tablist">${sl[2].map((q, i) => `<button role="tab" aria-selected="${i === pi}" class="${i === pi ? "on" : ""}" data-act="lk2Part" data-i="${i}">${esc(q.n)}</button>`).join("")}</div>` : ""}
    <div class="lk2grid" data-shape="${shape}">${pre}${L.map(y => lk2Tile(y, x && y.id === x.id)).join("")}</div>${x ? lk2Foot(p, x) : ""}</div>`; }
/* ---------- Hold ---------- */
function lk2HoldHTML() { let c = {}, cd = {}, N = { c: 0, r: 0, v: 0 }; try { c = lkCounts(); } catch (e) {} try { N = lkCacheN(); } catch (e) {}
  try { cd = { book: !!(lkWeekReady() || lkBkClaims().length), cache: N.c + N.r + N.v > 0, hall: lkHallClaims().length > 0 }; } catch (e) {}
  const sub = { fs: (() => { try { return fsBuilt() ? `Lv.${fsOf().lv} · looks and mix` : "Not built yet"; } catch (e) { return ""; } })(), gear: `${fmt(c.flagship || 0)} pieces`, sets: `${fmt(c.sets || 0)} set pieces`, forge: "Make gear", mats: "Rare materials", inv: `${fmt(c.inv || 0)} items`,
    col: "Outfit collections", craft: "From materials", cache: N.c + N.r + N.v ? `${N.c + N.r + N.v} to open` : "None to open", hall: "Deeds and relics", book: "Sets and the weekly challenge", vault: c.vault ? `${VT}${fmt(c.vault)} Void Tokens` : "Void Tokens" };
  return `<div class="lk2hold">${LK2_HOLD.map(([k, n, ic, , col]) => `<button class="lk2h" style="--c:${col}" data-act="lk2Hold" data-h="${k}"><span class="lk2hi">${ic}</span><b>${esc(n)}</b><small>${esc(sub[k] || "")}</small>${cd[k] ? `<em class="lk2dot"></em>` : ""}</button>`).join("")}</div>`; }
/* ---------- the sheet ---------- */
function lk2HTML() { lk2Items.c = {}; const st = lk2St(); if (!LK2_SL[st.view]) st.view = "cmd";
  const sc = lkStyle(), r = lkRank(sc), ring = 2 * Math.PI * 10, off = ring * (1 - r.p); let nw = 0; try { nw = lkNewList().length; } catch (e) {}
  const top = `<div class="lk2top"><div class="lk2tabs" role="tablist"><button role="tab" aria-selected="${st.tab === "style"}" class="${st.tab === "style" ? "on" : ""}" data-act="lk2Tab" data-v="style">Style</button><button role="tab" aria-selected="${st.tab === "hold"}" class="${st.tab === "hold" ? "on" : ""}" data-act="lk2Tab" data-v="hold">Hold</button></div>
    <span class="lk2tt">The Locker</span>${nw ? `<button class="lk2new" data-act="lkNew">${nw} new</button>` : ""}<button class="lk2rk" style="--c:${r.c}" data-act="lkStyleBk" aria-label="Style ${fmt(sc)}, ${esc(r.n)}: the breakdown and your best look"><svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="10" class="t"/><circle cx="13" cy="13" r="10" class="f" stroke-dasharray="${ring.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><b>${esc(r.n)}</b><small>${fmt(sc)}</small></button><button class="lk2x" data-act="close" aria-label="Close the Locker">✕</button></div>`;
  if (st.tab === "hold") return `<div class="lk2w">${top}<div class="lk2body lk2hb">${lk2HoldHTML()}</div></div>`;
  const dr = !!(st.slot || st.lo >= 0), S0 = lk2Stage(), [cn, cs] = lk2Caption(), d = lk2Drawer();
  const views = `<div class="lk2vw" role="tablist">${LK2_V.map(([k, n, ic]) => `<button role="tab" aria-selected="${st.view === k}" class="${st.view === k ? "on" : ""}" data-act="lk2View" data-v="${k}"><i>${ic}</i><span>${n}</span></button>`).join("")}</div>`;
  const arrows = dr && st.lo < 0 ? `<button class="lk2ar l" data-act="lk2Step" data-d="-1" aria-label="Previous piece">‹</button><button class="lk2ar r" data-act="lk2Step" data-d="1" aria-label="Next piece">›</button>` : "";
  return `<div class="lk2w">${top}<div class="lk2body${dr ? " dr" : ""}${st.lo >= 0 ? " lo" : ""}"><div class="lk2stage" data-mode="${S0.mode}">${views}<div class="lk2sv">${S0.html}</div>${arrows}<div class="lk2cap"><b>${esc(cn)}</b><small>${esc(cs)}</small></div></div>
    <div class="lk2slots">${LK2_SL[st.view].map(s => lk2SlotHTML(st.view, s)).join("")}<span class="lk2sep" aria-hidden="true"></span>${lk2LoBtns()}</div>${d}</div></div>`; }
/* ---------- live parts: the flagship's guns, the battle-effect stage, the 3D stage, the thumbnails ---------- */
const LK2 = { cam: null, art: null }, LK2_FSK = 1.34;
/* the Locker's turning flagship keeps a margin round it: the studio fit is to the hull's length, so on a tall stage the near end left the frame */
{ const d0 = lkfsDraw; lkfsDraw = function (cv) { const L = cv && cv.closest && cv.closest(".lk2fs") ? lkfsModel() : null; if (!L) return d0.apply(this, arguments); if (L.span0 == null) L.span0 = L.span; L.span = L.span0 * LK2_FSK; try { return d0.apply(this, arguments); } finally { L.span = L.span0; } }; }
function lk2BoltMount() { const cv = document.querySelector("#sheetwrap .lk2bolt"); if (!cv || cv._run) return; cv._run = 1; let last = 0, nx = 0, fired = 0; const shots = [];
  const loop = t => { if (!cv.isConnected) return; requestAnimationFrame(loop); if (document.hidden || t - last < 30) return; last = t; const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return;
    const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const x = cv.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
    const L = LKFS.m, Sx = typeof studio === "function" ? studio() : null, fc = cv.parentElement && cv.parentElement.querySelector("canvas[data-lkfs]"); if (!L || !Sx || !fc || typeof TH === "undefined") return;
    const fr = fc.getBoundingClientRect(); if (!fr.width || !fr.height) return; const FW = fr.width * dp, FH = fr.height * dp, ox0 = (fr.left - r.left) * dp, oy0 = (fr.top - r.top) * dp;
    const cam = LK2.cam || (LK2.cam = new TH.PerspectiveCamera(Sx.camera.fov, 1, .01, 5000)); cam.fov = Sx.camera.fov; cam.aspect = FW / FH; const fv = cam.fov * Math.PI / 360, fit = Math.max((L.span0 || L.span) * LK2_FSK * .5 / (Math.tan(fv) * FW / FH), L.hy * 1.25 / Math.tan(fv));
    cam.position.copy(new TH.Vector3(.34, .42, 1).normalize().multiplyScalar(fit * .94)); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
    const th = L.grp.rotation.y, Y = new TH.Vector3(0, 1, 0), half = L.span * .5, P = v => { const q = v.applyAxisAngle(Y, th).project(cam); return [ox0 + (q.x * .5 + .5) * FW, oy0 + (-q.y * .5 + .5) * FH]; };
    const a = P(new TH.Vector3(half * .82, 0, 0)), b = P(new TH.Vector3(half * 4.2, 0, 0)), dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy); if (Ln < 40 * dp) return;
    const [las, wc, wp] = String(cv.dataset.b || "").split("|"), dL = las && cosDef(las), D = wp && IA_TH[wp];
    if (t - fired > 1500) { fired = t; for (let j = 0; j < 2; j++) shots.push({ t0: t + j * 160, n: nx++, j }); } while (shots.length && t - shots[0].t0 > 1300) shots.shift();
    x.save(); x.globalCompositeOperation = "lighter"; x.lineCap = "round"; const ux = dx / Ln, uy = dy / Ln, px = -uy, py = ux;
    for (const s of shots) { const k = (t - s.t0) / 1000; if (k < 0 || k > 1) continue; const off = (s.j ? 1 : -1) * 5 * dp, ox = a[0] + px * off, oy = a[1] + py * off, hx = ox + dx * k, hy = oy + dy * k, fade = k > .8 ? (1 - k) / .2 : 1;
      const col = dL ? (s.n % 2 ? dL.col2 : dL.col) : (iaShotCol(wp || null, wc || null, s.n) || `rgba(${(() => { try { const c = L.FG; return `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`; } catch (e) { return "255,110,120"; } })()},1)`);
      x.globalAlpha = .55 * fade; x.strokeStyle = col; x.lineWidth = 3.4 * dp; x.beginPath(); x.moveTo(hx - ux * 26 * dp, hy - uy * 26 * dp); x.lineTo(hx, hy); x.stroke(); x.globalAlpha = .95 * fade; x.strokeStyle = "#ffffff"; x.lineWidth = 1.1 * dp; x.stroke();
      if (D) { x.globalAlpha = fade; iaShotOne(x, D, hx, hy, ux, uy, dp * 1.6, s.n * 977 + s.j, col, Math.min(1, k / .9), ox, oy, ox + dx, oy + dy); } else { x.globalAlpha = .8 * fade; x.drawImage(glowSprite(col), hx - 9 * dp, hy - 9 * dp, 18 * dp, 18 * dp); }
      if (k < .1) { x.globalAlpha = .7 * (1 - k / .1); x.drawImage(glowSprite(col), ox - 10 * dp, oy - 10 * dp, 20 * dp, 20 * dp); } }
    x.restore(); };
  requestAnimationFrame(loop); }
function lk2ShipArt() { if (LK2.art) return LK2.art; try { const u = fsArt(facOf()); if (u) { const im = new Image(); im.onload = () => { document.querySelectorAll("canvas.lk2fxt").forEach(c => { c._d = null; }); try { lk2Thumbs(document); } catch (e) {} }; im.src = typeof u === "string" ? u : u.toDataURL ? u.toDataURL() : ""; LK2.art = im; } } catch (e) {} return LK2.art; }
function lk2FxPaint(x, W, H, key, t) { const [k, id] = key.split(":"), art = lk2ShipArt(), L = Math.min(W * .74, H * 1.9), cx = W / 2, cy = H / 2;
  if (art && art.complete && art.naturalWidth) { const w = L, h = w * art.naturalHeight / art.naturalWidth; x.drawImage(art, cx - w / 2, cy - h / 2, w, h); }
  const X = lkFxCtx(), F = {}; if (k === "es") F.es = 1; else F[k] = id;
  lkFxDraw(x, { cx, cy, L, face: 1, t, wd: k === "df" ? .8 : 0, win: k === "vc" ? .6 + .4 * Math.sin(t * .0007) ** 2 : 0, F, cp: X.cp, bond: X.bond, res: null, fam: X.fam, mim: X.mim }); }
function lk2FxMount() { const cv = document.querySelector("#sheetwrap .lk2fxc"); if (!cv || cv._run) return; cv._run = 1; let last = 0;
  const loop = t => { if (!cv.isConnected) return; requestAnimationFrame(loop); if (document.hidden || t - last < 30) return; last = t; const r = cv.getBoundingClientRect(); if (!r.width) return; const dp = Math.min(2, window.devicePixelRatio || 1), W = r.width, H = r.height;
    if (cv.width !== Math.round(W * dp)) { cv.width = Math.round(W * dp); cv.height = Math.round(H * dp); } const x = cv.getContext("2d"); x.setTransform(dp, 0, 0, dp, 0, 0); x.fillStyle = "#05050c"; x.fillRect(0, 0, W, H);
    const g = x.createRadialGradient(W * .5, H * .5, 0, W * .5, H * .5, Math.max(W, H) * .6); g.addColorStop(0, "rgba(90,70,170,.25)"); g.addColorStop(1, "rgba(5,5,12,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    try { lk2FxPaint(x, W, H, cv.dataset.fx || "", t); } catch (e) {} };
  requestAnimationFrame(loop); }
function lk2V3Mount() { const cv = document.querySelector("#sheetwrap .lk2v3"); if (!cv) { if (VS.R && VS.R.lk2) vs3Free(); return; } if (VS.R && VS.R.lk2 && VS.R.rd && VS.R.rd.domElement === cv) return;
  const d = cosDef(cv.dataset.v3); if (!d) return; try { vs3(cv, d); } catch (e) { console.warn("lk2 v3", e); return; } const R = VS.R; if (!R) return; R.lk2 = 1;
  if (typeof ResizeObserver !== "undefined") { const ro = new ResizeObserver(() => { if (!cv.isConnected || VS.R !== R) { ro.disconnect(); return; } const w = cv.parentElement.clientWidth, h = cv.parentElement.clientHeight; if (!w || !h) return; R.rd.setSize(w, h, false); R.cam.aspect = w / h; R.cam.updateProjectionMatrix(); }); ro.observe(cv.parentElement); } }
function lk2IaPaint(x, W, H, def, dp) { const D = IA_TH[def]; if (!D) return; const fam = iaFamOf(def), t = 1800;
  x.fillStyle = "#04060e"; x.fillRect(0, 0, W, H); const g = x.createRadialGradient(W * .5, H * .5, 0, W * .5, H * .5, W * .75); g.addColorStop(0, `rgba(${D.o},.2)`); g.addColorStop(1, "rgba(4,6,14,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.save(); x.globalCompositeOperation = "lighter";
  if (fam === "thruster") { x.translate(W * .9, H * .5); x.scale(1, 2); iaFlagPlume(x, [[0, 0]], Math.PI, W * 1.15, 1, 1, t, dp, false, def, `rgba(${D.o},1)`, "255,120,90", 1.7); }
  else if (fam === "warp") iaArrOne(x, D, W * .5, H * .5, W * .3, .45, dp, t);
  else { const wc = fam === "wcol" ? def : null, wp = fam === "wpn" ? def : null; x.lineCap = "round";
    for (let j = 0; j < 2; j++) { const col = iaShotCol(wp, wc, j) || `rgba(${D.o},1)`, y = H * (.36 + j * .28), x0 = W * .1, x1 = W * .74; x.globalAlpha = .6; x.strokeStyle = col; x.lineWidth = 3.4 * dp; x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); x.stroke(); x.globalAlpha = 1; x.strokeStyle = "#fff"; x.lineWidth = dp; x.stroke();
      if (wp) iaShotOne(x, D, x1, y, 1, 0, dp * 1.3, 977 * j + 3, col, .5, x0, y, x1 + W * .2, y); else x.drawImage(glowSprite(col), x1 - 9 * dp, y - 9 * dp, 18 * dp, 18 * dp); } }
  x.restore(); }
function lk2Thumbs(root) { (root || document).querySelectorAll("canvas.lk2iat, canvas.lk2fxt").forEach(cv => { const k = cv.dataset.d; if (cv._d === k) return; const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return; cv._d = k;
  const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  try { if (cv.classList.contains("lk2iat")) lk2IaPaint(x, W, H, k, dp); else { x.setTransform(dp, 0, 0, dp, 0, 0); x.fillStyle = "#06050d"; x.fillRect(0, 0, r.width, r.height); const kk = k.split(":")[0]; lk2FxPaint(x, r.width, r.height, k, kk === "en" ? 1400 : kk === "fn" ? 2600 : 2000); } } catch (e) {} }); }
/* after every draw of the Locker: mount what moves, draw what doesn't */
function lk2After() { const w = $("#sheetwrap"), sh = w && w.querySelector(".sheet"); if (!sh) return; sh.classList.add("lk2s");
  try { thumbs(sh); } catch (e) {} try { lk2Thumbs(sh); } catch (e) {} try { iaMount(); } catch (e) {} try { lkfsMount(); } catch (e) {} try { lk2BoltMount(); } catch (e) {} try { lk2FxMount(); } catch (e) {} try { lk2V3Mount(); } catch (e) {}
  { const st = sh.querySelector(".lk2cm.mat .cmst.mat:not(.in)"), f = st && st.querySelector(".cmfig"); if (f) { const go = () => st.classList.add("in"); if (f.complete) go(); else { f.addEventListener("load", go, { once: true }); f.addEventListener("error", go, { once: true }); } } }
  const S0 = lk2St(); if (S0.scroll) { S0.scroll = 0; const t = sh.querySelector(".lk2t.sel"); if (t) try { t.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) {} }
  const stg = sh.querySelector(".lk2stage"); if (stg && !stg._sw) { stg._sw = 1; let sx = 0, sy = 0; stg.addEventListener("touchstart", e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
    stg.addEventListener("touchend", e => { const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dy) < 45 && lk2St().slot) lk2Step(dx < 0 ? 1 : -1); }, { passive: true }); }
  setTimeout(() => { try { if (sheet && sheet.type === "lk2") lk2Thumbs($("#sheetwrap .sheet")); } catch (e) {} }, 420); }
const lk2R = () => { if (sheet && sheet.type === "lk2") renderSheet(); };
function lk2Step(n) { const st = lk2St(), c = lk2Cur(); if (!c.L || !c.L.length) return; const i = Math.max(0, c.L.findIndex(y => c.x && y.id === c.x.id)); st.sel = c.L[(i + n + c.L.length) % c.L.length].id; st.arm = ""; st.scroll = 1; lk2Seen(c.p, st.sel); lk2R(); }
function lk2Seen(p, id) { if (!p || !id) return; try { if (p.src === "cos") { const C = cosOf(); C.seen = C.seen || {}; if (C.own[id] && !C.seen[id]) { C.seen[id] = 1; dirty(); } } else if (p.src === "cm") { const M = cmOf(); if (!M.seen[p.k + ":" + id] && cmHas(p.k, id)) { M.seen[p.k + ":" + id] = 1; dirty(); } } } catch (e) {} }
/* ---------- equipping ---------- */
async function lk2Equip(p, id) { const nm = (() => { const x = lk2Items(p).find(y => y.id === id); return x ? x.n : ""; })();
  if (p.src === "cm") { const M = cmOf(), k = p.k, v = k === "p" ? +id : id; if (!cmHas(k, v)) return; let note = "";
    if (k === "o" && v) { const o = CM_OBY[v]; if (o && o.c !== M.eq.c) { M.eq.c = o.c; M.eq.p = 0; } } if (k === "c" && v !== M.eq.c) { M.eq.o = ""; M.eq.p = 0; } if (k === "p" && M.eq.o) { M.eq.o = ""; note = " Outfit set aside: poses dress the standard uniform."; }
    M.eq[k] = v; if (M.eq.o && CM_OBY[M.eq.o] && CM_OBY[M.eq.o].c !== M.eq.c) M.eq.o = ""; const ch = cmApplyAvatar(); dirty(); if (ch) try { render(true); } catch (e) {} try { syncPlayer(); } catch (e) {} toast(id || k === "p" ? `${nm} on.${note}` : "Taken off.", "win"); }
  else if (p.src === "cos") { const C = cosOf(); if (id && !C.own[id]) return; if (id) C.eq[p.k] = id; else delete C.eq[p.k]; if (p.k === "adv") { const h = document.getElementById("advh"); if (h) h.remove(); } if (p.k === "wheel") G.whlOff = null; dirty(); try { syncPlayer(); } catch (e) {} toast(id ? `${nm} on.` : `${p.n} taken off.`, "win"); }
  else if (p.src === "ia") { if (!iaOnline()) { toast("Sign in and play online to equip Armory pieces.", "info"); return; } const it = id ? iaState().items.find(q => q.def === id && q.status === "owned") : null; if (id && !it) return;
    const keep = sheet && sheet.iaDef; if (sheet) sheet.iaDef = id || (IA_FAMS.find(f => f[0] === p.k) || [0, 0, () => []])[2]()[0]; try { await ACT.iaEq({ id: it ? it.id : "" }); } finally { if (sheet && sheet.type === "lk2") sheet.iaDef = keep; } }
  else if (p.src === "fx") { const F = lkFx(); if (id && p.k !== "es" && !F.own[id]) return; if (id) F.eq[p.k] = p.k === "es" ? 1 : id; else delete F.eq[p.k]; dirty(); try { syncPlayer(); } catch (e) {} toast(id ? `${nm} is on for your battles.` : `${p.n} is off: battles look as before.`, "win"); }
  else if (p.src === "av") { ACT.avatar({ id }); }
  else if (p.src === "ttl") { S.vpTitle = id || null; dirty(); try { syncPlayer(); } catch (e) {} toast(id ? `Title: ${id}.` : "No title.", "win"); }
  else if (p.src === "emo") { const E = lkEmo(); if (id && !E.own[id]) return; E.eq = id || ""; dirty(); try { syncPlayer(); } catch (e) {} toast(id ? `${nm} on your profile.` : "No emote.", "win"); }
  try { lkSound(); } catch (e) {} try { if (navigator.vibrate && !reduced) navigator.vibrate(8); } catch (e) {} const st = lk2St(); st.sel = null; st.arm = ""; lk2R(); }
/* ---------- loadouts: the whole look ---------- */
function lk2LoSave(i) { const M = cmOf(); if (!M.lo[i]) return; const e = M.eq, C = cosOf(), F = lkFx(), E = lkEmo();
  M.lo[i].l = { c: e.c, o: e.o || "", p: e.p || 0, au: e.au || "", cp: e.cp || "", bg: e.bg || "deck", ev: e.ev || "", en: e.en || "", al: e.al || "", pal: e.pal || "", fin: e.fin || "", banner: C.eq.banner || null, frame: C.eq.frame || null,
    cos: Object.assign({}, C.eq), fx: Object.assign({}, F.eq), emo: E.eq || "", ttl: S.vpTitle || null, av: S.avatar || null, ia: Object.assign({}, iaState().eq || {}), at: now() };
  /* the same look in the Full look screen's list (its weekly task counts it) */ try { const LS = lkLooks(); LS[i] = { n: M.lo[i].n, c: Object.assign({}, C.eq), m: Object.assign({}, M.eq), av: S.avatar || null, t: S.vpTitle || null, ia: Object.assign({}, iaState().eq || {}), at: Date.now() }; } catch (e) {}
  dirty(); try { lkSound(); } catch (e) {} toast(`Your look is saved to ${M.lo[i].n}.`, "win"); lk2R(); }
function lk2LoWear(i) { const M = cmOf(), x = M.lo[i]; if (!x || !x.l) return; const l = x.l, C = cosOf(); let skip = 0;
  for (const k of CM_K) { if (l[k] === undefined) continue; if (cmHas(k, l[k])) M.eq[k] = l[k]; else skip++; } if (M.eq.o && CM_OBY[M.eq.o] && CM_OBY[M.eq.o].c !== M.eq.c) M.eq.o = "";
  if (l.cos) { for (const k of COS_ORDER) { const id = l.cos[k]; if (!id) delete C.eq[k]; else if (C.own[id]) C.eq[k] = id; else skip++; } }
  else for (const k of ["banner", "frame"]) { if (l[k] === null) delete C.eq[k]; else if (l[k] && C.own[l[k]]) C.eq[k] = l[k]; }
  if (l.fx) { const F = lkFx(); for (const k of LKPUB_K) { const v = l.fx[k]; if (!v) delete F.eq[k]; else if (k === "es" || F.own[v]) F.eq[k] = v; else skip++; } }
  if (l.emo !== undefined) { const E = lkEmo(); E.eq = l.emo && E.own[l.emo] ? l.emo : ""; } if (l.ttl !== undefined) S.vpTitle = l.ttl && (S.vpTitles || []).includes(l.ttl) ? l.ttl : null;
  G.whlOff = null; const ch = cmApplyAvatar(); dirty(); if (ch) try { render(true); } catch (e) {} try { syncPlayer(); } catch (e) {} try { lkSound(); } catch (e) {}
  if (l.av && !M.pf && l.av !== S.avatar) try { ACT.avatar({ id: l.av }); } catch (e) {}
  if (l.ia && iaOnline()) (async () => { const st = iaState(); for (const sl in l.ia) { const id = l.ia[sl]; if ((st.eq || {})[sl] === id) continue; const it = id && st.items.find(y => y.id === id && y.status === "owned"); if (id && !it) continue; const keep = sheet && sheet.iaDef; try { if (sheet && !id) sheet.iaDef = (IA_FAMS.find(f => f[0] === sl) || [0, 0, () => []])[2]()[0]; await ACT.iaEq({ id: id || "" }); } catch (e) {} finally { if (sheet && sheet.type === "lk2") sheet.iaDef = keep; } } lk2R(); })();
  toast(`Wearing ${x.n}${skip ? ` · ${skip} piece${skip > 1 ? "s" : ""} you no longer have left out` : ""}.`, "win"); lk2R(); }
/* ---------- opening it, and every old way in ---------- */
const LK2_TAB2K = { cmd: "c", out: "o", pose: "p", au: "au", cp: "cp", bg: "bg", pal: "pal", fin: "fin", ev: "ev", en: "en" };
function lk2Find(src, k) { for (const v in LK2_SL) for (const s of LK2_SL[v]) { const i = s[2].findIndex(p => p.src === src && p.k === k); if (i >= 0) return [v, s[0], i]; } return null; }
function lk2Page(s) { openSheet(Object.assign({ nolk: 1 }, s)); }
function lk2Open(o) { o = o || {}; const st = lk2St(); st.tab = o.tab || "style"; if (o.view) st.view = o.view; st.slot = o.slot || ""; st.part = o.part | 0; st.sel = o.sel || null; st.lo = -1; st.arm = "";
  if (sheet && sheet.type === "lk2") { renderSheet(); return; } try { if (G.trayOpen) { G.trayOpen = false; trayRender(); dock(); } } catch (e) {} try { if (sheet) closeSheet(); } catch (e) {}
  setTimeout(() => { openSheet({ type: "lk2" }); try { lkSound(); } catch (e) {} }, 40); }
function lk2GoType(t, pr) { pr = pr || {}; let f = null;
  if (t === "wardrobe") f = lk2Find("cos", pr.k || "banner"); else if (t === "chamber") { if (/^(col|craft|lo|old)$/.test(pr.tab || "")) return pr.tab === "lo" ? lk2Open({ view: "cmd" }) : lk2Page({ type: "chamber", tab: pr.tab === "old" ? "col" : pr.tab }); f = lk2Find("cm", LK2_TAB2K[pr.tab] || "o"); }
  else if (t === "armory") f = lk2Find("ia", pr.iaFam || "thruster"); else if (t === "lkfx") f = lk2Find("fx", pr.fk || "sh"); else if (t === "avatars") f = lk2Find("av", ""); else if (t === "lktitle") f = lk2Find("ttl", ""); else if (t === "lkemo") f = lk2Find("emo", "");
  else if (LK2_HOLDT[t]) return lk2Page(Object.assign({ type: t }, pr));
  lk2Open(f ? { view: f[0], slot: f[1], part: f[2], sel: pr.sel || null } : {}); }
try { lkGoType = lk2GoType; } catch (e) {}
try { SHEET_NAME.lk2 = "the Locker"; } catch (e) {}
{ const r0 = renderSheet; renderSheet = function () { const r = r0.apply(this, arguments); try { if (sheet && sheet.type === "lk2") lk2After(); else { const sh = $("#sheetwrap .sheet"); if (sh) sh.classList.remove("lk2s"); if (VS.R && VS.R.lk2) vs3Free(); } } catch (e) { console.warn("lk2", e); } return r; }; }
{ const c0 = closeSheet; closeSheet = function () { const r = c0.apply(this, arguments); try { if (VS.R && VS.R.lk2) vs3Free(); } catch (e) {} return r; }; }
/* the older Locker pages open on their own (with their own tabs), never inside the retired three-section frame */
{ const o0 = openSheet; openSheet = function (s0) { try { if (s0 && typeof LK_T !== "undefined" && LK_T[s0.type] && s0.lk == null) s0.nolk = 1; } catch (e) {} return o0.apply(this, arguments); }; }
setTimeout(() => Object.assign(ACT, {
  lkOpen: d => { if (d && d.t) return lk2GoType(d.t, d); lk2Open({ view: lk2St().view }); },
  lkGo: d => lk2GoType(d.t, {}),
  lk2Tab: d => { const st = lk2St(); st.tab = d.v === "hold" ? "hold" : "style"; st.slot = ""; st.lo = -1; st.sel = null; lk2R(); },
  lk2View: d => { const st = lk2St(); if (!LK2_SL[d.v]) return; st.view = d.v; st.slot = ""; st.lo = -1; st.sel = null; st.arm = ""; lk2R(); },
  lk2Slot: d => { const st = lk2St(); if (!lk2Slot(st.view, d.s)) { const v = Object.keys(LK2_SL).find(k => lk2Slot(k, d.s)); if (!v) return; st.view = v; } if (st.slot === d.s && st.lo < 0) { st.slot = ""; st.sel = null; } else { st.slot = d.s; st.part = 0; st.sel = null; st.lo = -1; } st.arm = ""; st.scroll = 1; lk2R(); try { lkSound(); } catch (e) {} },
  lk2Part: d => { const st = lk2St(); st.part = +d.i || 0; st.sel = null; st.arm = ""; st.scroll = 1; lk2R(); },
  lk2Pick: d => { const st = lk2St(), c = lk2Cur(); st.sel = d.id; st.arm = ""; lk2Seen(c.p, d.id); lk2R(); },
  lk2Step: d => lk2Step(+d.d || 1),
  lk2Shut: () => { const st = lk2St(); st.slot = ""; st.sel = null; st.lo = -1; st.arm = ""; lk2R(); },
  lk2Eq: () => { const c = lk2Cur(); if (c.p && c.x && c.x.own) lk2Equip(c.p, c.x.id); },
  lk2Un: () => { const c = lk2Cur(); if (c.p && c.x && c.x.on) lk2Equip(c.p, ""); },
  lk2Lo: d => { const st = lk2St(), i = +d.i; if (st.lo === i) { st.lo = -1; } else { st.lo = i; st.slot = ""; st.sel = null; } st.arm = ""; lk2R(); },
  lk2LoSave: () => lk2LoSave(lk2St().lo), lk2LoWear: () => lk2LoWear(lk2St().lo),
  lk2Buy: () => { const st = lk2St(), c = lk2Cur(); if (!c.p || !c.x || c.p.src !== "cm") return; const it = cmItem(c.p.k, c.x.id), g = it && it.get; if (!g || !g.vt || cmHas(c.p.k, c.x.id)) return; const key = c.p.k + ":" + c.x.id;
    if (st.arm !== key) { st.arm = key; lk2R(); return; } st.arm = ""; if ((S.vtok || 0) < g.vt) { toast("Not enough Void Tokens.", "bad"); lk2R(); return; } S.vtok -= g.vt; try { cmOwnMark(key); } catch (e) { cmOf().own[key] = 1; } dirty(); try { SFX.fanfare(true); } catch (e) {} toast(`${it.n} is yours. Tap Equip to wear it.`, "win"); lk2R(); },
  lk2Sell: () => { try { ACT.xcOpen(); setTimeout(() => { try { ACT.xcTab({ v: "sell" }); } catch (e) {} }, 90); } catch (e) {} },
  lk2Find: () => { const c = lk2Cur(); if (c.x && c.x.id) ACT.iaFind({ def: c.x.id }); },
  lk2Pass: () => ACT.vpOpen(),
  lk2Pg: d => { if (d.g === "craft") lk2Page({ type: "chamber", tab: "craft" }); },
  lk2More: () => { const c = lk2Cur(), p = c.p; if (!p) return; const id = c.x ? c.x.id : "", CT = { c: "cmd", o: "out", p: "pose", au: "au", cp: "cp", bg: "bg", ev: "ev", en: "en", pal: "pal", fin: "fin", al: "bg" };
    if (p.src === "cm") lk2Page({ type: "chamber", tab: CT[p.k] || "out" }); else if (p.src === "cos") lk2Page({ type: "wardrobe", k: p.k, sel: id || null }); else if (p.src === "ia") lk2Page({ type: "armory", iaFam: p.k, iaDef: id || null });
    else if (p.src === "fx") lk2Page({ type: "lkfx", fk: p.k }); else if (p.src === "av") lk2Page({ type: "avatars" }); else if (p.src === "ttl") lk2Page({ type: "lktitle" }); else if (p.src === "emo") lk2Page({ type: "lkemo" }); },
  lk2Hold: d => { const h = LK2_HOLD.find(x => x[0] === d.h); if (h) lk2Page(Object.assign({}, h[3])); } }), 300);
document.head.insertAdjacentHTML("beforeend", `<style>
#sheetwrap .sheet.lk2s{top:0!important;bottom:0!important;height:100%;max-height:none!important;overflow:hidden!important;padding:calc(10px + env(safe-area-inset-top,0px)) 12px calc(8px + env(safe-area-inset-bottom,0px));gap:8px;border-radius:0!important;border-top:0!important;background:radial-gradient(130% 55% at 50% 0%,#1b1338 0%,rgba(27,19,56,0) 62%),linear-gradient(180deg,#0c0a18,#05050b)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}
@media (min-width:700px){#sheetwrap .sheet.lk2s{width:min(1180px,100vw)}}
#sheetwrap .sheet.lk2s>.grab{display:none}
#sheetwrap .sheet.lk2s>.sbk{position:relative;bottom:auto;flex:none;margin:0;padding:0;background:none}
#sheetwrap .sheet.lk2s>.sbk .sbkb{min-height:40px;background:#0f0d1c;border-color:rgba(201,166,255,.25);-webkit-backdrop-filter:none;backdrop-filter:none}
.lk2w{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px}
.lk2top{flex:none;display:flex;align-items:center;gap:8px;min-width:0}
.lk2tabs{flex:none;display:flex;gap:2px;padding:3px;border-radius:999px;background:#120f22;border:1px solid rgba(201,166,255,.22)}
.lk2tabs button{border:0;background:none;color:#b9add8;font:inherit;font-weight:700;font-size:.82rem;letter-spacing:.08em;text-transform:uppercase;padding:8px 16px;border-radius:999px;cursor:pointer;transition:background .4s,color .4s}
.lk2tabs button.on{background:linear-gradient(180deg,#e9dfff,#b496f2);color:#1a1030}
.lk2tt{flex:1;min-width:0;font-size:.62rem;letter-spacing:.32em;text-transform:uppercase;color:#8f84b4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lk2new{flex:none;border:1px solid rgba(255,120,200,.55);background:rgba(60,14,44,.8);color:#ffc6ea;font:inherit;font-size:.72rem;font-weight:700;padding:6px 10px;border-radius:999px;cursor:pointer}
.lk2rk{flex:none;display:flex;align-items:center;gap:6px;padding:3px 10px 3px 3px;border-radius:999px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:#0f0c1c;color:var(--c);font:inherit;cursor:pointer}
.lk2rk svg{width:26px;height:26px;transform:rotate(-90deg)}.lk2rk circle{fill:none;stroke-width:3}.lk2rk .t{stroke:rgba(255,255,255,.1)}.lk2rk .f{stroke:var(--c);stroke-linecap:round}
.lk2rk b{font-size:.74rem;letter-spacing:.04em}.lk2rk small{font-size:.66rem;color:#a99ec4}
.lk2x{flex:none;width:36px;height:36px;border-radius:50%;border:1px solid rgba(201,166,255,.35);background:#120f22;color:#efe6ff;font:inherit;font-size:15px;cursor:pointer}
.lk2body{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;gap:10px}
.lk2stage{position:relative;flex:1;min-height:170px;border-radius:18px;overflow:hidden;isolation:isolate;background:radial-gradient(90% 70% at 50% 45%,#17123a,#05050c 75%);border:1px solid rgba(201,166,255,.18);transition:flex-basis .45s ease}
.lk2sv{position:absolute;inset:0;display:grid;place-items:center}
.lk2sv>canvas,.lk2sv>div{width:100%;height:100%}
.lk2cm .cmst{height:100%!important;min-height:0!important;border:0!important;border-radius:0!important}
.lk2cm .cmfw{animation:lk2sway 22s ease-in-out infinite;transform-origin:50% 90%}
@keyframes lk2sway{0%,100%{transform:perspective(1100px) rotateY(-8deg)}50%{transform:perspective(1100px) rotateY(8deg)}}
.lk2fs{position:relative;overflow:hidden;background:#03060e}.lk2fs .lkfs{position:absolute;inset:0;height:100%;max-height:none;aspect-ratio:auto;border:0;border-radius:0;margin:0}.lk2fs .lkfs canvas{width:100%;height:100%;display:block}.lk2fs .lkfsn{display:none}
.lk2bolt{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.lk2flat{display:grid;place-items:center;background:radial-gradient(60% 60% at 50% 50%,color-mix(in srgb,var(--c1) 22%,transparent),transparent 70%)}
.lk2flat>.cpv{width:min(86%,520px);height:84%;aspect-ratio:auto;transform:none!important;border-radius:14px}
.lk2flat>.cpv.padv{width:100%;height:100%;background:none}.lk2flat>.cpv.padv img{height:100%;width:auto;max-width:none;object-fit:contain}
.lk2flat>.cpv.pwh{width:auto;aspect-ratio:1}.lk2flat>.cpv.pwh i{width:auto;height:84%}
.lk2flat>.cpv.pcl{width:auto;height:84%;aspect-ratio:9/12}.lk2flat>.cpv.pcl b{font-size:24px}
.lk2card{position:relative;width:min(88%,440px)!important;height:auto!important;min-height:150px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:14px;align-items:center;padding:18px;border-radius:18px;border:1px solid color-mix(in srgb,var(--c1,#c9a6ff) 55%,transparent);background:radial-gradient(120% 140% at 0% 0%,color-mix(in srgb,var(--c1,#7a5ae0) 45%,transparent),transparent 60%),radial-gradient(120% 140% at 100% 100%,color-mix(in srgb,var(--c2,#3a2c66) 45%,transparent),transparent 60%),linear-gradient(160deg,#1a1430,#0a0814);box-shadow:0 20px 50px rgba(0,0,0,.6),0 0 40px color-mix(in srgb,var(--c1,#7a5ae0) 22%,transparent)}
.lk2cardp .avc.big{width:96px;height:96px}.lk2cardp .cfr{width:auto;height:auto}
.lk2cardt{display:grid;gap:4px;min-width:0}.lk2cardt b{font:700 1.25rem/1.1 Georgia,serif;color:#fff;text-shadow:0 2px 8px #000;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lk2cardt i{font-style:normal;color:#ffe08a;font-size:.84rem}.lk2cardt span{font-size:.86rem;color:#f3ecff}.lk2cardt small{font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:#c9bde6;opacity:.8}
.lk2vw{position:absolute;z-index:6;top:10px;left:10px;display:flex;gap:4px;padding:3px;border-radius:999px;background:rgba(6,5,14,.78);border:1px solid rgba(201,166,255,.2)}
.lk2vw button{display:flex;align-items:center;gap:5px;border:0;background:none;color:#b9add8;font:inherit;font-size:.74rem;font-weight:600;padding:6px 11px;border-radius:999px;cursor:pointer;transition:background .4s,color .4s}
.lk2vw button i{font-style:normal;color:#c9a6ff}.lk2vw button.on{background:rgba(201,166,255,.2);color:#fff}
.lk2cap{position:absolute;z-index:5;left:14px;right:14px;bottom:10px;display:grid;gap:1px;pointer-events:none;text-shadow:0 2px 8px #000}
.lk2cap b{font:700 1.05rem/1.15 Georgia,serif;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lk2cap small{font-size:.72rem;color:#c3b9da}
.dr .lk2cap{display:none}
.lk2ar{position:absolute;z-index:6;top:50%;transform:translateY(-50%);width:36px;height:52px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(6,5,14,.6);color:#fff;font:700 26px/1 inherit;cursor:pointer;display:grid;place-items:center}
.lk2ar.l{left:8px}.lk2ar.r{right:8px}
.lk2slots{flex:none;display:flex;align-items:flex-start;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px 2px 4px;scroll-snap-type:x proximity}.lk2slots::-webkit-scrollbar{display:none}
.lk2slot{position:relative;flex:none;width:66px;display:grid;justify-items:center;align-content:start;gap:4px;min-height:0;padding:0;border:0;background:none;color:#cfc4ea;font:inherit;cursor:pointer;scroll-snap-align:start}
.lk2sa{position:relative;width:62px;height:62px;border-radius:16px;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 80% at 50% 35%,#211a40,#0b0916);border:1px solid color-mix(in srgb,var(--rc,#6d6590) 60%,transparent);box-shadow:inset 0 0 16px color-mix(in srgb,var(--rc,#6d6590) 30%,transparent);transition:border-color .4s,box-shadow .5s}
.lk2slot b{font-size:.62rem;font-weight:600;letter-spacing:.04em;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lk2slot.on .lk2sa{border-color:#efe6ff;box-shadow:0 0 0 2px rgba(201,166,255,.45),inset 0 0 16px color-mix(in srgb,var(--rc) 40%,transparent)}.lk2slot.on b{color:#fff}
.lk2slot.lk2em .lk2sa{border-style:dashed;border-color:rgba(201,166,255,.25);box-shadow:none}
.lk2plus{font-style:normal;font-size:22px;color:#6f6496}
.lk2sep{flex:none;width:1px;margin:6px 4px 20px;background:rgba(201,166,255,.25)}
.lk2lo .lk2sa{border-radius:50%}.lk2lon{position:absolute;right:2px;bottom:2px;font-style:normal;font-size:.6rem;font-weight:700;color:#1a1030;background:#d9c8ff;border-radius:999px;padding:1px 5px}
.lk2dot{position:absolute;top:-2px;right:0;width:9px;height:9px;border-radius:50%;background:#ff5ab0;box-shadow:0 0 8px #ff5ab0}
.lk2sa img,.lk2ta img{width:100%;height:100%;object-fit:cover;object-position:50% 12%}
.lk2sa canvas,.lk2ta canvas{width:100%;height:100%;display:block}
.lk2sa .cmsw,.lk2ta .cmsw{width:74%;height:74%;margin:0}.lk2sa .cmsw.bgw,.lk2ta .cmsw.bgw{width:84%;height:74%}.lk2ta .cmsw.cpw .cmcp,.lk2sa .cmsw.cpw .cmcp{left:50%;top:50%;transform:translate(-50%,-50%)}
.lk2sa .cpv,.lk2ta .cpv{width:100%;height:100%;aspect-ratio:auto;border-radius:0;margin:0;transform:none!important}
.lk2sa .cpv.pfr .cfr,.lk2ta .cpv.pfr .cfr{width:66%;height:auto}.lk2sa .cpv.padv img,.lk2ta .cpv.padv img{height:100%;width:auto;object-fit:cover}
.lk2sa .cpv.pcl,.lk2ta .cpv.pcl{padding:4px}.lk2sa .cpv.pcl i,.lk2sa .cpv.pcl small,.lk2ta .cpv.pcl i,.lk2ta .cpv.pcl small{display:none}.lk2sa .cpv.pcl b,.lk2ta .cpv.pcl b{font-size:9px}
.lk2sa .cpv.pbn span,.lk2ta .cpv.pbn span{font-size:14px;letter-spacing:.15em}.lk2sa .ptrn,.lk2ta .ptrn{display:none}
.lk2sa .avc,.lk2ta .avc{width:86%;height:86%;border-radius:50%}
.lk2none{font-style:normal;font-size:24px;color:#6f6496}
.lk2ttl{display:grid;justify-items:center;gap:2px;padding:6px;text-align:center}.lk2ttl i{font-style:normal;font-size:20px}.lk2ttl b{font-size:.7rem;color:#ffe08a;line-height:1.15}
.lk2sa .lk2ttl b{display:none}
.lk2emo{font-size:34px;line-height:1}.lk2sa .lk2emo{font-size:28px}
.lk2dr{position:absolute;left:0;right:0;bottom:0;height:62%;z-index:8;display:flex;flex-direction:column;gap:8px;padding:10px 10px 10px;border-radius:20px 20px 16px 16px;background:linear-gradient(180deg,#151127,#0a0814);border:1px solid rgba(201,166,255,.28);box-shadow:0 -14px 40px rgba(0,0,0,.65);animation:lk2up .42s cubic-bezier(.2,.8,.2,1) both}
@keyframes lk2up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
.dr .lk2stage{flex:0 0 calc(38% - 10px);min-height:0}.lk2body.lo .lk2stage{flex:1 1 auto}.lk2body.lo .lk2dr{height:auto;max-height:62%}
.lk2drh{flex:none;display:flex;align-items:center;gap:8px}.lk2drh span{flex:1;min-width:0;display:grid}.lk2drh small{font-size:.6rem;letter-spacing:.26em;text-transform:uppercase;color:#9a8fc0}.lk2drh b{font-size:.98rem;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lk2drh b em{font-style:normal;font-weight:400;font-size:.72rem;color:#9a8fc0;margin-left:6px}
.lk2drx{flex:none;width:32px;height:32px;border-radius:50%;border:1px solid rgba(201,166,255,.3);background:#0d0b19;color:#efe6ff;font:inherit;cursor:pointer}
.lk2parts{flex:none;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.lk2parts::-webkit-scrollbar{display:none}
.lk2parts button{flex:none;padding:6px 12px;border-radius:999px;border:1px solid rgba(201,166,255,.22);background:#100d1e;color:#cfc4ea;font:inherit;font-size:.76rem;cursor:pointer;transition:background .4s,color .4s}
.lk2parts button.on{background:linear-gradient(180deg,#e2d4ff,#a98cf0);border-color:#efe6ff;color:#1a1030;font-weight:700}
.lk2grid{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px;align-content:start;padding:2px 2px 6px;scrollbar-width:thin}
.lk2grid[data-shape=wide]{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}
.lk2t{position:relative;display:grid;gap:4px;padding:0;border:0;background:none;color:#d9cff2;font:inherit;cursor:pointer;text-align:center;min-width:0}
.lk2ta{position:relative;display:grid;place-items:center;aspect-ratio:1;border-radius:14px;overflow:hidden;background:radial-gradient(85% 85% at 50% 35%,color-mix(in srgb,var(--rc) 18%,#1b1534),#08070f);border:1px solid color-mix(in srgb,var(--rc) 55%,transparent);box-shadow:inset 0 0 18px color-mix(in srgb,var(--rc) 28%,transparent);transition:box-shadow .5s,border-color .4s,filter .4s}
.lk2grid[data-shape=tall] .lk2ta{aspect-ratio:3/4}.lk2grid[data-shape=wide] .lk2ta{aspect-ratio:auto;min-height:64px}
.lk2t b{font-size:.66rem;font-weight:600;line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lk2t.lk2lock .lk2ta>*{filter:grayscale(.55) brightness(.5)}.lk2t.lk2lock b{color:#8a80a8}
.lk2t.sel .lk2ta{border-color:#fff;box-shadow:0 0 0 2px color-mix(in srgb,var(--rc) 70%,#fff),0 0 18px color-mix(in srgb,var(--rc) 45%,transparent),inset 0 0 18px color-mix(in srgb,var(--rc) 35%,transparent)}
.lk2t.none .lk2ta{background:#0c0a17;border-style:dashed;border-color:rgba(201,166,255,.22);box-shadow:none}
.lk2gem{position:absolute;top:6px;right:6px;width:8px;height:8px;transform:rotate(45deg);background:var(--rc);box-shadow:0 0 6px var(--rc);border-radius:1px}
.lk2ok{position:absolute;top:4px;left:4px;font-style:normal;font-size:.62rem;font-weight:800;color:#06200f;background:#7dffb0;border-radius:999px;padding:1px 5px;box-shadow:0 0 8px rgba(125,255,176,.6)}
.lk2nu{position:absolute;top:7px;left:7px;width:7px;height:7px;border-radius:50%;background:#ff5ab0;box-shadow:0 0 6px #ff5ab0}
.lk2lk{position:absolute;right:5px;top:calc(100% - 38px);font-style:normal;font-size:.7rem;opacity:.85}
.lk2grid[data-shape=tall] .lk2lk{top:auto;bottom:24px}
.lk2pre,.lk2note{grid-column:1/-1}.lk2note{margin:0 0 2px;font-size:.72rem;color:#a99ec4}.lk2pre .lkbond{margin:0}
.lk2ft{flex:none;display:grid;gap:8px;padding-top:8px;border-top:1px solid rgba(201,166,255,.16)}
.lk2fi{display:grid;gap:2px;min-width:0}.lk2fi b{font-size:.92rem;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lk2fi small{position:relative;font-size:.7rem;color:#b4a9d0;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.lk2fi .lk2gem{position:relative;display:inline-block;top:-1px;right:auto;margin-right:6px;width:7px;height:7px}
.lk2fb{display:flex;gap:6px;align-items:center}.lk2fb .btn{margin:0}.lk2eq{flex:1;min-height:42px}.lk2more{min-width:40px;font-size:18px;line-height:1}
.lk2lod .lk2lob{flex:1;min-height:0;overflow-y:auto}.lk2lop{margin:0 0 8px;font-size:.76rem;color:#b4a9d0}
.lk2chips{display:flex;flex-wrap:wrap;gap:6px}.lk2chips span{font-size:.72rem;padding:4px 9px;border-radius:999px;border:1px solid rgba(201,166,255,.25);background:#100d1e;color:#e6dcff}
.lk2lod .lk2fb .btn{flex:1;min-height:42px}
.lk2hb{overflow-y:auto}
.lk2hold{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px;align-content:start;padding:2px}
.lk2h{position:relative;display:grid;justify-items:center;gap:4px;padding:14px 6px 12px;border-radius:16px;border:1px solid color-mix(in srgb,var(--c) 35%,transparent);background:radial-gradient(90% 70% at 50% 20%,color-mix(in srgb,var(--c) 16%,transparent),transparent 70%),linear-gradient(180deg,#151127,#0a0814);color:#e9e2ff;font:inherit;cursor:pointer;text-align:center}
.lk2hi{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;font-size:24px;color:var(--c);background:radial-gradient(closest-side,color-mix(in srgb,var(--c) 22%,transparent),transparent);text-shadow:0 0 12px var(--c)}
.lk2h b{font-size:.8rem}.lk2h small{font-size:.66rem;color:#a99ec4}.lk2h .lk2dot{top:8px;right:10px}
@media (min-width:760px) and (min-aspect-ratio:1/1),(min-width:760px) and (max-height:640px){
.lk2body:not(.lk2hb){display:grid;grid-template-columns:minmax(0,1.25fr) minmax(330px,1fr);grid-template-rows:minmax(0,1fr);gap:12px}
.lk2body:not(.lk2hb) .lk2stage{grid-column:1;grid-row:1;min-height:0;flex:none}
.lk2slots{grid-column:2;grid-row:1;flex-wrap:wrap;align-content:flex-start;overflow-y:auto;overflow-x:hidden;gap:12px 10px;padding:4px}
.lk2slot{width:74px}.lk2sa{width:70px;height:70px}.lk2sep{width:100%;height:1px;margin:2px 0}
.lk2dr{position:relative;grid-column:2;grid-row:1;height:auto;min-height:0;border-radius:18px;animation-name:lk2in}
@keyframes lk2in{from{transform:translateX(30px);opacity:0}to{transform:none;opacity:1}}
.dr .lk2stage{flex:none}.dr .lk2slots{display:none}.dr .lk2cap{display:grid}
.lk2grid{grid-template-columns:repeat(auto-fill,minmax(84px,1fr))}.lk2ft{grid-template-columns:minmax(0,1fr) auto;align-items:center}.lk2ft .lk2eq{min-width:150px}}
@media (min-width:760px) and (max-height:640px){.lk2note{display:none}.lk2drh small{display:none}}
@media (max-width:560px){.lk2tt{display:none}}@media (max-width:759px),(max-aspect-ratio:1/1) and (min-height:641px){.dr .lk2vw{display:none}}@media (max-width:360px){.lk2vw button span{display:none}}
@media (prefers-reduced-motion:reduce){.lk2cm .cmfw,.lk2dr{animation:none}}
</style>`);
