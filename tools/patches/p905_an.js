/* ---------- v905 THE NEVERENDING PUNISHMENT, phase 5: the Celestial Forge, the Vestiges of Eternity, the Eternal Prison ----------
   THE CELESTIAL FORGE spends the season's Fragments of Eternity and materials: the Prison of Eternity planet skin, the Eternal Judgment
   hull finish, the Crown of the Condemned frame, banners, trail, laser, aura, two Anima portraits, the Advisor's attire, elite flagship
   materials, an accelerator, a Titan Core, shards. Everything here can be forged by anyone; titles are earned, never forged.
   THE VESTIGES OF ETERNITY: six flagship relics (Judgment Cannon, Eternal Carapace, Gravitational Drive, Crown of Eternity, Condemned
   Reactor, Astral Chain Matrix), each forged and raised through five rarities. They work only against monsters, bosses and Titans (never in
   battles between commanders), with set bonuses at 2, 4 and 6 pieces. They are kept for good.
   THE ETERNAL PRISON, after the season, for good: the place he was held. Each week an Echo of Anima (the judge one week, the beast the
   next) under that week's two modifiers; ten tiers to choose from, the reward and the challenge rising together (no power creep: the
   higher tiers ask for better tactics against the modifiers); a weekly ranking by the highest tier beaten. Its name follows the Breaking's
   ending: Echoes of Anima, the Corrupted Prison, or the Veil Breach. All names and numbers are drafts. */
const AN_FORGE = [["px", "Prison of Eternity planet skin", "A dark world bound in golden chains, the galaxy turning inside it.", { frag: 400, chain: 30, astral: 20 }],
  ["hull", "Eternal Judgment hull finish", "Gold and obsidian plate with astral-blue seams. Looks only.", { frag: 300, cgold: 20, judg: 2 }],
  ["frame20", "Crown of the Condemned frame", "An ancient gold crown of the heavens round your portrait.", { cgold: 10, chain: 20 }],
  ["banner20", "Season of the Chains banner", "The two Animas, sealed and awakened.", { frag: 150 }], ["banner21", "Neverending Punishment banner", "The judge in his blue fire.", { frag: 150, temporal: 10 }],
  ["trail20", "Astronomical warp trail", "Your fleets leave rings of gold glyphs behind them.", { astral: 12, frag: 120 }], ["laser21", "Eternity laser colour", "Your guns fire white gold edged in blue.", { temporal: 12, frag: 100 }],
  ["aura21", "Condemned shield aura", "A ring of chained glyphs round your homeworld.", { judg: 2, chain: 20 }],
  ["av_s", "Anima, sealed portrait", "Lead as the Eternal Prisoner.", { cgold: 8, chain: 15 }], ["av_a", "Anima, awakened portrait", "Lead as the Neverending Punishment.", { judg: 2, cgold: 8 }],
  ["adv20", "The Advisor's Eternity attire", "Her outfit for the season (art to come).", { frag: 250, cgold: 10 }],
  ["elitefs", "Elite flagship materials", "Three tier-5 alloys, three tier-5 circuits and two tier-5 crystals.", { alloy: 20, gcore: 10 }],
  ["acc", "Celestial accelerator (silver)", "A silver time accelerator for your Void Shop inventory.", { frag: 80 }], ["tcore", "Titan Core ⬢", "Pressed out of a Shard of Judgment.", { judg: 2, astral: 10 }], ["sh", "Void Shards ◆25", "A Shard of Judgment sells high.", { judg: 1 }]];
const anInvM = () => (anS().inv = anS().inv || {});
const anHave = c => Object.entries(c).every(([k, n]) => (anInvM()[k] || 0) >= n);
const anCostTxt = c => Object.entries(c).filter(([, n]) => n > 0).map(([k, n]) => `<span style="color:${AN_MAT[k][2]}">${AN_MAT[k][1]} ${n}</span>`).join(" ");
const anOwnF = k => k === "px" ? !!(S.pxOwn || {}).prisoneternity : k === "hull" ? !!(S.hullOwn || {}).eternal : k === "av_s" ? !!(S.avOwn || {}).animasealed : k === "av_a" ? !!(S.avOwn || {}).animaawake : /2[01]$/.test(k) ? !!((S.cos || {}).own || {})[k] : false;
function anForge(k) { const f = AN_FORGE.find(f => f[0] === k); if (!f || anOwnF(k) || !anHave(f[3])) return; const I = anInvM(); for (const m in f[3]) I[m] -= f[3][m]; const M = anS(); M.fragSp = (M.fragSp || 0) + (f[3].frag || 0);
  if (k === "px") (S.pxOwn = S.pxOwn || {}).prisoneternity = 1; else if (k === "hull") (S.hullOwn = S.hullOwn || {}).eternal = 1; else if (k === "av_s") (S.avOwn = S.avOwn || {}).animasealed = 1; else if (k === "av_a") (S.avOwn = S.avOwn || {}).animaawake = 1;
  else if (/2[01]$/.test(k)) { try { cosGive(k); } catch (e) {} } else if (k === "elitefs") fsDrop([["alloy", 5, 3], ["circuit", 5, 3], ["crystal", 5, 2]], "the Celestial Forge", { nocap: true }); else if (k === "acc") giveItem("xb_silver"); else if (k === "tcore") S.tcore = (S.tcore || 0) + 1; else if (k === "sh") S.shards = (S.shards || 0) + 25;
  dirty(); anBurst(".anforge"); toast(`${f[1]}: forged.`, "win"); renderSheet(); }
function anForgeHTML() { return `<h3>The Celestial Forge</h3><p class="note">Spend what the season drops. Anyone can forge everything here.</p><div class="mimforge anforge">${AN_FORGE.map(([k, n, d, c]) => { const own = anOwnF(k), ok = !own && anHave(c);
  return `<div class="mimfr anfr${own ? " done" : ""}"><div><b>${esc(n)}</b><small>${esc(d)}</small><em>${anCostTxt(c)}</em></div><button class="btn${ok ? " pri" : ""}" data-act="anForge" data-k="${k}"${ok ? "" : " disabled"}>${own ? "Owned" : "Forge"}</button></div>`; }).join("")}</div>`; }
/* the Vestiges of Eternity */
const AN_VEST = [["cannon", "Celestial Judgment Cannon", "Weapons against monsters, bosses and Titans", "atk", 3], ["carapace", "Eternal Carapace", "Hull against monsters, bosses and Titans", "hul", 3],
  ["drive", "Gravitational Drive", "Shields against monsters, bosses and Titans; a Gravity Ward for every two levels", "shd", 2], ["crown", "Crown of Eternity", "Your flagship's Hunter bonus against monsters, bosses and Titans", "boss", 2],
  ["reactor", "Condemned Reactor", "More Fragments and materials from every win against Anima", "mat", 6], ["matrix", "Astral Chain Matrix", "Allied fleets in your fights against Anima strike harder", "ally", 4]];
const AN_RAR = ["", "Rare", "Epic", "Legendary", "Mythic", "Eternal"], AN_RCOL = ["", "#6ab8ff", "#b46aff", "#ffb04a", "#ff5a8a", "#fff2c8"];
const anV = () => (S.anv = S.anv || { lv: {} }), anVL = k => +(anV().lv[k] || 0), anVN = () => AN_VEST.filter(([k]) => anVL(k) > 0).length;
const anVCost = L => ({ frag: 60 * L * L, chain: 4 * L, astral: 3 * L, cgold: L >= 3 ? 2 * L : 0, judg: L >= 4 ? L - 3 : 0 });
const anCelest = x => !!x && (AN_M[x.mon] || (typeof PN_M !== "undefined" && PN_M[x.mon]));
function anVsB(k, x) { const v = anV().lv, n = anVN(), cel = anCelest(x); let b = 0;
  if (k === "atk") b = 3 * (v.cannon || 0) + (n >= 2 ? 5 : 0) + (n >= 6 && cel ? 10 : 0); else if (k === "hul") b = 3 * (v.carapace || 0) + (n >= 6 && cel ? 10 : 0); else if (k === "shd") b = 2 * (v.drive || 0); else if (k === "boss") b = 2 * (v.crown || 0);
  return b; }
const anWardN = () => (anS().ward || 0) + (anVN() >= 4 ? 1 : 0) + Math.floor(anVL("drive") / 2);
function anVUp(k) { const L = anVL(k) + 1; if (L > 5) return; const c = anVCost(L); if (!anHave(c)) return; const I = anInvM(); for (const m in c) I[m] -= c[m]; anS().fragSp = (anS().fragSp || 0) + c.frag; anV().lv[k] = L; dirty(); anBurst(`.anvest .v_${k}`); toast(`${AN_VEST.find(v => v[0] === k)[1]}: ${AN_RAR[L]}.`, "win"); renderSheet(); }
function anVestHTML() { const n = anVN();
  return `<h3>Vestiges of Eternity</h3><p class="note">Six flagship relics, kept for good. They work only against monsters, bosses and Titans, never in battles between commanders.</p><div class="anvest">${AN_VEST.map(([k, nm, d, s, per]) => { const L = anVL(k), c = L < 5 ? anVCost(L + 1) : null, ok = c && anHave(c);
    return `<div class="anv v_${k}${L ? " on" : ""}" style="--rc:${AN_RCOL[L] || "rgba(255,255,255,.2)"}"><i>${["✦", "⛨", "◉", "♛", "⚛", "⛓"][AN_VEST.findIndex(v => v[0] === k)]}</i><div><b>${esc(nm)}</b><small>${esc(d)}${L ? ` · <em>${s === "mat" ? "+" + per * L + "% loot" : s === "ally" ? "+" + per * L + "% allies" : "+" + per * L + "%"}</em>` : ""}</small><span class="rar">${L ? AN_RAR[L] : "Not forged"}</span>${c ? `<em class="c">${anCostTxt(c)}</em>` : ""}</div>${c ? `<button class="btn${ok ? " pri" : ""}" data-act="anVUp" data-k="${k}"${ok ? "" : " disabled"}>${L ? "Raise" : "Forge"}</button>` : `<span class="pill">Eternal</span>`}</div>`; }).join("")}</div>
  <div class="anset">${[[2, "+5% weapons against monsters, bosses and Titans"], [4, "A Gravity Ward, and Eternal Agony halved"], [6, "The Seal of Eternity: +10% weapons and hull against Anima and the Titans"]].map(([m, t]) => `<div class="${n >= m ? "on" : ""}"><b>${m} pieces</b><span>${t}</span></div>`).join("")}</div>`; }
/* the Eternal Prison */
const anPost = T => anOn(T) && anWeek(T) === 9;
const AN_PMOD = [["starfall", "Starfall", "The Echo's shields are 20% stronger.", { esh: 1.2 }], ["veil", "Fraying Veil", "Your shields 10% weaker; rewards 20% higher.", { ysh: .9, rw: 1.2 }], ["gold", "Golden Hour", "Your weapons 15% stronger.", { yatk: 1.15 }],
  ["twin", "Twin Echo", "Both halves answer: the other half joins the fight.", { twin: 1 }], ["glyph", "Silent Glyphs", "Every gun on the field fires 10% weaker, his and yours.", { yatk: .9, eatk: .9 }], ["chains", "Living Chains", "The Echo's guns 15% weaker, its hull 25% greater.", { eatk: .85, ehull: 1.25 }]];
const anPWeek = T => Math.max(0, Math.floor((anClock(T).e - AN_LEN) / (7 * 864e5)));
function anPMods(T) { const n = anPWeek(T), a = AN_ATK.filter(a => a[4] <= 7), h = hash("anp" + n); return { atk: a[h % a.length], mod: AN_PMOD[(h >> 5) % AN_PMOD.length], half: n % 2 ? "inf" : "up", n }; }
const anPName = () => ({ v: "Echoes of Anima", p: "The Corrupted Prison", d: "The Veil Breach" })[anSt().out] || "The Eternal Prison";
const AN_PRX = [{ id: "anprison", kind: "pirate", mon: "anprison", hj: 0, sgk: "prison", lvl: 50, a0: 0, hvx: 1, ank: "prison", name: "The Eternal Prison", get r() { return anRim() * .16; }, mv: (T, o) => anSet(o || {}, anSgP([0, -10, 30])) }];
AN_SG.anprison = { sc: 3, col: "#e8c26a" }; AN_M.anprison = 1; AL.anprison = { n: "The Eternal Prison", atk: 0, sh: 0, hull: 1, val: 1 }; MON.anprison = { n: "The Eternal Prison", sp: "The Eternal Prison", ic: "✦", col: "#e8c26a", rgb: hexRgb("#e8c26a"), per: 99, d: "Where he was held. His echoes still answer.", names: ["The Eternal Prison"] };
AN_SGB.prison = { k: "prison", n: "The Eternal Prison", mon: "anprison", w: 9, need: 0, f: {} };
const anTier = () => clamp(+(anV().tier || 1), 1, 10);
function anPForce(T) { const P = anPMods(T), t = anTier(); const f = P.half === "up" ? { anup: 1, ansent: 1 + (t >> 2), aneye: 1 } : { aninf: 1, anccrui: 1 + (t >> 2), ancdest: 2 }; if (P.mod[3].twin) f[P.half === "up" ? "aninf" : "anup"] = 1; return f; }
function anPMods2(T, ya, da, tac) { const P = anPMods(T), m = P.mod[3], t = anTier(), out = anSt().out, k = 1 + .35 * (t - 1) * (out === "d" ? 1.1 : 1);
  da.atk *= k * (m.eatk || 1); da.sh *= k * (m.esh || 1); da.hull = (da.hull || 1) * k * (m.ehull || 1); ya.atk *= m.yatk || 1; ya.sh *= m.ysh || 1;
  tac.push(`Tier ${t} Echo: ${Math.round(k * 100)}% of his strength.`, `This week: ${P.mod[1]}. ${P.mod[2]}`, `And his ${P.atk[1]}: ${P.atk[2]}`); }
function anPWin(x, T) { const P = anPMods(T), t = anTier(), rw = (P.mod[3].rw || 1) * (anSt().out === "p" ? 1.15 : anSt().out === "d" ? 1.1 : 1), V = anV();
  const L = { frag: Math.round(20 * t * rw), judg: t >= 6 ? 1 : 0, chain: Math.round(2 * t * rw), astral: t >= 3 ? Math.round(t * rw) : 0, cgold: t >= 8 ? 2 : 0 }, I = anInvM(); for (const k in L) if (L[k]) I[k] = (I[k] || 0) + L[k];
  V.wk = V.wk || {}; const key = "w" + P.n; V.wk[key] = V.wk[key] || {}; if (!V.wk[key][t]) { V.wk[key][t] = 1; S.shards = (S.shards || 0) + 5 * t; note(`First Tier ${t} clear this week: ◆${5 * t}.`, "win"); }
  dirty(); note(`The Echo breaks: ${Object.entries(L).filter(([, v]) => v).map(([k, v]) => `${v} ${AN_MAT[k][0]}`).join(", ")}.`, "win");
  (async () => { const ref = adb().doc("event/anp"); const snap = await casGet(ref), cur = snap.exists ? snap.data() : {}; if (cur.wk !== P.n) { cur.wk = P.n; cur.best = {}; cur.n = {}; } cur.best = cur.best || {}; cur.n = cur.n || {}; cur.best[G.me] = Math.max(+cur.best[G.me] || 0, t); cur.n[G.me] = (+cur.n[G.me] || 0) + 1; await casSet(ref, snap, cur); (G.anDoc = G.anDoc || {})["event/anp"] = cur; try { renderSheet(); } catch (e) {} })().catch(e => console.warn("anp", e)); }
function anRankHTML() { const d = ((G.anDoc || {})["event/anp"]) || ((S.ldb || {})["event/anp"]) || {}, P = anPMods(now()); if (d.wk !== P.n) return `<p class="note">No Echo broken yet this week. Be the first.</p>`;
  const L = Object.keys(d.best || {}).map(u => [u, +d.best[u], +(d.n || {})[u] || 0]).sort((a, b) => b[1] - a[1] || b[2] - a[2]).slice(0, 10);
  return `<ol class="anrank">${L.map(([u, t, n], i) => `<li class="${u === G.me ? "me" : ""}"><b>${i + 1}</b><span>${esc(nameOf(u))}</span><em>Tier ${t}</em><small>${n} win${n === 1 ? "" : "s"}</small></li>`).join("")}</ol>`; }
function shAnPrison(x) { const T = now(), P = anPMods(T), t = anTier(), tab = AN_TAB === "forge" || AN_TAB === "vest" || AN_TAB === "rank" ? AN_TAB : "echo", o = anSt().out;
  const head = `<div class="an2 anpris"><div class="chapter" style="color:#e8c26a;letter-spacing:.16em;font-size:11px">CHAPTER III · ${esc(anPName()).toUpperCase()}</div>
    <nav class="antabs">${[["echo", "Echoes"], ["vest", "Vestiges"], ["forge", "Forge"], ["rank", "Ranking"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-act="anTab" data-t="${k}">${l}</button>`).join("")}</nav>`;
  let body = "";
  if (tab === "echo") body = `<div class="anhalfart ${P.half}"><img src="art/an/${P.half === "up" ? "anima_upper_manifestation" : "anima_infernal_manifestation"}.webp" alt=""><div class="anhaltxt"><small>This week · Echo of the ${P.half === "up" ? "Judge" : "Beast"}</small><span>${o === "v" ? "Held in his chains, his echo still answers." : o === "p" ? "The corrupted prison spills echoes and anomalies." : "Through the breach in the veil, his echo is stronger."}</span></div></div>
    <div class="anatk"><b>${esc(P.mod[1])}</b><p>${esc(P.mod[2])}</p><small>And his ${esc(P.atk[1])}: ${esc(P.atk[2])}</small><em>Changes in ${ftime(7 * 864e5 - Math.max(0, anClock(T).e - AN_LEN) % (7 * 864e5))}</em></div>
    <h3>Choose your tier</h3><div class="antiers">${Array.from({ length: 10 }, (_, i) => i + 1).map(k => { const cl = ((anV().wk || {})["w" + P.n] || {})[k]; return `<button class="${k === t ? "on" : ""}${cl ? " cl" : ""}" data-act="anTier" data-t="${k}"><b>${k}</b><small>${cl ? "✓" : `◆${5 * k}`}</small></button>`; }).join("")}</div>
    <p class="note">Tier ${t}: his echo at ${Math.round((1 + .35 * (t - 1)) * 100)}% strength. ${20 * t} Fragments a win; the first clear of each tier each week pays ◆${5 * t}.</p><button class="btn pri" data-act="jump" data-to="strike">Send a fleet at the Echo</button>`;
  else if (tab === "vest") body = anVestHTML(); else if (tab === "forge") body = anForgeHTML(); else body = `<h3>This week's ranking</h3>${anRankHTML()}<p class="note">By the highest tier beaten, then by wins. Resets every week.</p>`;
  return head + body + `</div>`; }
setTimeout(() => Object.assign(ACT, { anForge: d => anForge(d.k), anVUp: d => anVUp(d.k), anTier: d => { anV().tier = +d.t; dirty(); renderSheet(); } }), 0);
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `
.anhaltxt small{display:block;margin-bottom:4px}.anfr{border-color:rgba(232,194,106,.3);background:rgba(30,22,8,.45)}.anfr em span{margin-right:6px;font-style:normal}
.anvest{display:flex;flex-direction:column;gap:8px;flex:none}.anv{display:flex;align-items:center;gap:10px;padding:10px;border-radius:12px;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px var(--rc)}.anv.on{background:radial-gradient(ellipse at 0 50%,color-mix(in srgb,var(--rc) 18%,transparent),rgba(10,8,14,.6))}
.anv>i{width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:18px;color:var(--rc);box-shadow:0 0 0 1px var(--rc),0 0 16px color-mix(in srgb,var(--rc) 50%,transparent)}.anv>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.anv b{font-size:13px}.anv small{font-size:11px;opacity:.75}.anv small em{font-style:normal;color:var(--rc)}
.anv .rar{font:700 10px/1 system-ui;letter-spacing:.14em;text-transform:uppercase;color:var(--rc)}.anv .c{font-style:normal;font-size:11px}.anv .c span{margin-right:5px}
.anset{display:flex;flex-direction:column;gap:4px;flex:none}.anset>div{display:flex;gap:10px;font-size:12px;opacity:.5}.anset>div.on{opacity:1;color:#ffe0a0}.anset b{flex:none;width:64px}
.antiers{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;flex:none}.antiers button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 0;border-radius:10px;border:1px solid rgba(232,194,106,.25);background:rgba(255,255,255,.03);color:inherit;font:inherit;cursor:pointer}.antiers b{font:700 16px/1 Cinzel,Georgia,serif}.antiers small{font-size:10px;opacity:.7}.antiers .on{background:rgba(232,194,106,.18);border-color:#e8c26a;box-shadow:0 0 14px rgba(232,194,106,.35)}.antiers .cl small{color:#8fe8a6}
.anrank{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px;flex:none}.anrank li{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:9px;background:rgba(255,255,255,.03)}.anrank li.me{box-shadow:inset 0 0 0 1px #e8c26a}.anrank b{width:20px;color:#e8c26a}.anrank span{flex:1}.anrank em{font-style:normal;color:#ffe0a0}.anrank small{opacity:.6}`; document.head.appendChild(st); } catch (e) {} }, 0);
