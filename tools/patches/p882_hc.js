/* ---------- v882 the Hollow Choir's hub, built like the other invasions' (owner: "all of its menus should mirror the other invasions
   menu elements style to be as entertaining and addictive"): the Spires as a command list with their art and anchor lights, the
   Choir's tactics with pictures, a Choir Forge and a reward track for the season materials, the Spirebreaker medal ---------- */
Object.assign(HC_CD, { hclanc: "A long black-glass spinal cannon with stabilising blades hung free of it. It fires once, and far.", hcspire: "A spire the height of a moon, crowned with rings of pale gold. Space goes quiet around it.", hcanc: "One of the three anchors that hold a Spire's shield. Break all three together." });
Object.assign(HC_CS, { hclanc: "Spire guard · week 2", hcspire: "Week 2", hcanc: "Week 2" });
const HC_FORGE = [["banner19", "Choir banner", "The eclipse over the dead stars.", { nullf: 100, resid: 30 }],
  ["trail19", "Silent warp trail", "Your fleets leave a black-and-gold wake that swallows starlight.", { resid: 40, reson: 6 }],
  ["laser19", "Eclipse laser colour", "Your guns fire pale gold edged in violet.", { nullf: 60, reson: 8 }],
  ["aura19", "Corona aura", "A black eclipse with a gold corona round your homeworld.", { reson: 20, resid: 30 }],
  ["acc", "Null accelerator (silver)", "A silver time accelerator for your Void Shop inventory.", { nullf: 40 }],
  ["tcore", "Titan Core ⬢", "Pressed out of Resonance Crystal and the residue of a dead star.", { reson: 12, resid: 20 }],
  ["sh", "Void Shards ◆25", "Resonance Crystal sells high.", { reson: 4 }]];
const HC_TRACK = [[100, { sh: 5 }, { nullf: 25 }], [300, { resid: 10 }, { sh: 10 }], [600, { item: "crateM" }, { banner19: 1 }], [1000, { sh: 10 }, { px: 1 }], [1600, { reson: 4 }, { frame19: 1 }], [2400, { sh: 15 }, { trail19: 1 }], [3500, { resid: 20 }, { sh: 30 }], [5000, { reson: 8 }, { tcore: 1 }], [7000, { reson: 12 }, { aura19: 1 }]];
const hcHave = (c, M) => Object.entries(c).every(([k, n]) => (M.m[k] || 0) >= n);
const hcCostTxt = c => Object.entries(c).map(([k, n]) => `<span style="color:${HC_MAT[k][2]}"><img class="hcmi s" src="art/hc/${HC_ICON[k]}.webp" alt="">${n}</span>`).join(" ");
const hcOwn = k => k === "px" ? !!(S.pxOwn || {}).deadstar : /19$/.test(k) ? !!((S.cos || {}).own || {})[k] : false;
function hcGrant(r, why) { const M = hcS(), got = []; for (const k in HC_MAT) if (r[k]) { M.m[k] = (M.m[k] || 0) + r[k]; got.push(`${r[k]} ${HC_MAT[k][0]}`); }
  if (r.sh) { S.shards = (S.shards || 0) + r.sh; got.push(`◆${r.sh}`); } if (r.item) { giveItem(r.item); got.push(SHOP[r.item] ? SHOP[r.item].n : r.item); }
  if (r.tcore) { S.tcore = (S.tcore || 0) + r.tcore; got.push("a Titan Core ⬢"); } if (r.px) { (S.pxOwn = S.pxOwn || {}).deadstar = 1; got.push("the Dead Star planet skin"); } if (r.acc) { giveItem("xb_silver"); got.push("a silver time accelerator"); }
  for (const c of ["frame19", "banner19", "trail19", "laser19", "aura19"]) if (r[c]) { try { cosGive(c); } catch (e) {} got.push(cosDef(c) ? cosDef(c).n : c); }
  dirty(); if (got.length) { toast(`${why}: ${got.join(", ")}`, "win"); try { logReward(why, null, { shards: r.sh || 0, kind: "event" }); } catch (e) {} } return got; }
function hcForgeHTML() { const M = hcS(); return `<h3>The Choir Forge</h3><div class="mimforge">${HC_FORGE.map(([k, n, d, c]) => { const done = hcOwn(k), ok = !done && hcHave(c, M);
    return `<div class="mimfr crcfr hcfr${done ? " done" : ""}"><div><b>${esc(n)}</b><small>${esc(d)}</small><em>${hcCostTxt(c)}</em></div><button class="btn${ok ? " pri" : ""}" data-act="hcForge" data-k="${k}"${ok ? "" : " disabled"}>${done ? "Owned" : "Forge"}</button></div>`; }).join("")}</div>`; }
function hcTrackHTML() { const M = hcS(), pr = mimPrem(), got = M.tr || {};
  const nm = (k, v) => k === "px" ? "Dead Star skin" : k === "item" ? (SHOP[v] ? SHOP[v].n : v) : k === "sh" ? `◆${v}` : k === "tcore" ? "Titan Core ⬢" : /19$/.test(k) ? (cosDef(k) || {}).n || k : `${v} ${HC_MAT[k][0]}`;
  const cell = (r, i, p) => { const id = (p ? "p" : "f") + i, have = got[id], open = (M.pts || 0) >= HC_TRACK[i][0] && (!p || pr); return `<button class="mimtc${p ? " p" : ""}${have ? " got" : open ? " ready" : ""}" data-act="hcTrack" data-i="${i}" data-p="${p ? 1 : 0}"${open && !have ? "" : " disabled"}>${have ? "✓ " : ""}${esc(Object.entries(r).map(([k, v]) => nm(k, v)).join(", "))}</button>`; };
  return `<h3>Choir reward track</h3><p class="note">${fmt(M.pts || 0)} invasion points. Premium rewards need Void Pass Premium${pr ? " (yours is active)" : ""}.</p><div class="mimtrack hctrack">${HC_TRACK.map(([pts, f, p], i) => `<div class="mimtr${(M.pts || 0) >= pts ? " on" : ""}"><b>${fmt(pts)}</b>${cell(f, i, 0)}${cell(p, i, 1)}</div>`).join("")}</div>`; }
/* the Choir's tactics, with pictures, as the Carcinid's are */
function hcTacHTML(T) { const L = hcLearned(T), seal = hcSeals(T);
  const row = (img, nm, d) => `<div class="crctac hctac"><img src="${img}" alt="" loading="lazy"><div><b>${nm}</b><small>${d}</small></div></div>`;
  return `<details class="crclore hclore"><summary>The Choir's tactics</summary>${row("art/hc/c_seeker.webp", "It learns", L.length ? `It has learned ${L.map(k => SH[k].n).join(" and ")}: our most-used ships deal 20% less damage to it this week. Change what you send.` : "It studies what the galaxy sends against it. Next week, the two ships used most against it deal 20% less damage.")}
    ${row("art/harbinger.webp", "The Harbinger sings back", "Fly an Eclipse Harbinger with your fleet and the Choir's shields are 20% weaker.")}${row("art/hc/c_spire.webp", "Zones of silence", "Within reach of a standing Null Spire, the Choir's hulls are 15% tougher. Bring the Spires down and the zones clear.")}
    ${row("art/hc/s_silent.webp", "The Seal Ledger", `${seal.cr} seal${seal.cr === 1 ? "" : "s"} cracked and ${seal.held} held last year. Every cracked seal made us louder: the Choir is ${seal.k >= 1 ? Math.round((seal.k - 1) * 100) + "% stronger" : Math.round((1 - seal.k) * 100) + "% weaker"}.`)}</details>`; }
/* the Spires, as a command list */
function hcSpHTML(T) { const st = hcSpSt(T), M = hcS();
  const rows = HC_SPIRES.map(S0 => { const out = hcClock(T).e >= hcSpEm(S0), s = hcSpOf(st, S0.hj), open = out && hcSpOpen(s, T), mine = s.hit && s.hit[G.me], got = M.got["sp" + S0.hj], pips = [0, 1, 2].map(i => `<i class="${hcAncDown(s, i, T) ? "dn" : ""}">${"ABC"[i]}</i>`).join("");
    return `<div class="crcboss hcboss${s.dead ? " dead" : !out ? " off" : open ? " open" : ""}"><img src="art/hc/c_spire.webp" alt="" loading="lazy"><div><b>▲ ${esc(S0.name)}</b><small>${s.dead ? "Fallen · its zone has cleared" : !out ? `Comes down in ${ftime(hcSpEm(S0) - hcClock(T).e)}` : open ? "SHIELD DOWN · strike it now" : "Shielded · break all three anchors together"} · ${s.hp}/${HC_SPHP}</small><div class="mimbar hcbar2"><i style="width:${s.hp / HC_SPHP * 100}%"></i></div>${out && !s.dead ? `<div class="hcpips">${pips}</div>` : ""}</div>
      ${s.dead ? (mine ? (got ? `<span class="pill">Claimed</span>` : `<button class="btn pri" data-act="hcSpClaim" data-j="${S0.hj}">Spirebreaker</button>`) : "") : out ? `<div class="hcbtns"><button class="btn${open ? " pri" : ""}" data-act="hcGo" data-id="${S0.id}">Go</button><button class="btn" data-act="hcRally" data-j="${S0.hj}">Rally</button></div>` : ""}</div>`; }).join("");
  const down = HC_SPIRES.filter(S0 => hcSpOf(st, S0.hj).dead).length;
  return `<h3>The Null Spires · ${down}/${HC_NS} fallen</h3><p class="note">Each Spire's shield holds while any of its three anchors stands (lit letters). A broken anchor rebuilds after 15 minutes, so break all three together: agree a time with your alliance (Rally posts it to alliance chat). With the shield down, every win breaks two sections.</p><div class="crcbosses">${rows}</div>`; }
setTimeout(() => Object.assign(ACT, {
  hcForge: d => { const F = HC_FORGE.find(r => r[0] === d.k), M = hcS(); if (!F) return; if (hcOwn(d.k)) return toast("You already own it.", "warn"); if (!hcHave(F[3], M)) return toast("Not enough materials yet.", "warn");
    for (const [k, n] of Object.entries(F[3])) M.m[k] -= n; hcGrant({ [d.k]: d.k === "sh" ? 25 : 1 }, "Forged"); try { SFX.build(); } catch (e) {} renderSheet(); },
  hcTrack: d => { const i = +d.i, p = d.p === "1", M = hcS(), T0 = HC_TRACK[i]; if (!T0) return; const id = (p ? "p" : "f") + i; M.tr = M.tr || {}; if (M.tr[id] || (M.pts || 0) < T0[0] || (p && !mimPrem())) return; M.tr[id] = 1; hcGrant(T0[p ? 2 : 1], "Choir reward track"); renderSheet(); } }), 0);
