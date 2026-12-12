"""v1106 live events as a complete experience (owner: "focus on the live events next ... what can we do to make each event a more complete
experience" then "build it all"). The seven staged season finales (the Leviathan, the Swarm Ascendant, the Dark Rehearsal, Aeon Fracture,
the Ruin Tide, the Trial of the Gate, the Gaze) get one layer around the finale page they already had, which becomes the War Room:
* BEFORE: the War Room (the finale page) adds what to bring (its element, the runes that counter it and your own strongest ships), a War Room
  card on the Events page while a finale is near or live, and phone reminders a day before, ten minutes before and when the fight opens.
* DURING: report in at every stage for War Marks; a strike card after each hit on the finale boss (sections broken, share of its hull, your
  total, your rank, the marks it earned); a galaxy-wide hull track with milestones at 75%, 50% and 25% and the kill, each a reward every
  commander who struck it claims; the killing blow is announced to everyone, named on the map band, and replays in slow motion.
* AFTER: your recap (damage, rank, strikes, marks, milestones, killing blow, the seal's fate, the next chapter's name) as a 1080x1920 card to
  save or share; honours shown on your commander profile to every player.
* THE WAR CHEST: each finale's own marks buy its honour title, that boss's gear materials (super bosses) or Titan Cores (world bosses) and
  useful items. Hull finishes are deliberately not sold here: the owner keeps hull colours for the top premium levels.
GAME_V 1106."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1106;", s); assert k == 1

LVX = r'''
/* ---------- v1106 LIVE EVENT EXPERIENCE: the War Room, marks, strike cards, milestones, the killing blow, the recap and the War Chest ---------- */
const LVX_K = () => Object.keys(FIN_EV).filter(k => FIN_EV[k].st && (FIN_EV[k].typ === "wb" || FIN_EV[k].typ === "sb"));
const lvxBoss = k => FIN_EV[k].typ === "wb" ? WB[k] : SBW[k];
const lvxBossN = k => String((lvxBoss(k) || {}).n || FIN_EV[k].n).replace(/^The /, "");
const lvxEnd = (k, s0) => FIN_EV[k].typ === "wb" ? s0 + WB_LIVE : s0 + FIN_EV[k].set + SB_WIN;
const LVX_MS = [[.75, "75% hull", { sh: 5, it: "boost5", mk: 20 }], [.5, "Half its hull", { sh: 8, it: "runes3", mk: 30 }], [.25, "25% hull", { sh: 12, it: "repairKit", mk: 40 }], [0, "It falls", { sh: 20, it: "teleport", mk: 60 }]];
/* the window to show: the live one, else the last one for 7 days after it ended (recap and War Chest), else the next */
function lvxWin(k, T = now()) { const w = finCur(k, T); if (w) return { s0: w[0], end: w[2], live: 1 }; const l = finLast(k, T); if (l != null && T - lvxEnd(k, l) < 7 * 864e5 && T >= l) return { s0: l, end: lvxEnd(k, l), past: 1 }; const n = finNext(k, T); return { s0: n, end: lvxEnd(k, n), soon: 1 }; }
/* the shared boss for that window: hull left (0..1), damage by commander, the final blow, when it fell */
function lvxSt(k, s0, T = now()) { const D = FIN_EV[k]; try { if (D.typ === "wb") { const st = wbState(T), dead = +((st.dead || {})[k]) || 0; return { hp: clamp((st.hp[k] | 0) / WB_SEG, 0, 1), dmg: (st.dmg || {})[k] || {}, last: (st.last || {})[k] || null, dead: dead >= s0 ? dead : 0, u: WB_SEG }; }
  const st = sbState(k, s0 + D.set); return { hp: clamp(st.hp / 100, 0, 1), dmg: st.dmg || {}, last: st.last || null, dead: st.dead || 0, u: 100 }; } catch (e) { return { hp: 1, dmg: {}, last: null, dead: 0, u: 100 }; } }
function lvxRec(k, s0) { S.lvx = S.lvx && typeof S.lvx === "object" ? S.lvx : {}; const id = k + ":" + s0; if (!S.lvx[id]) { S.lvx[id] = { st: [], ms: [], n: 0, d: 0, mk: 0, kill: 0 }; const ks = Object.keys(S.lvx); if (ks.length > 24) delete S.lvx[ks[0]]; } return S.lvx[id]; }
const lvxMk = k => ((S.lvxM || {})[k] | 0);
function lvxMkAdd(k, n, R) { S.lvxM = S.lvxM || {}; S.lvxM[k] = lvxMk(k) + n; if (R) R.mk += n; dirty(); }
function lvxRank(st) { const L = Object.entries(st.dmg).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]); const i = L.findIndex(e => e[0] === G.me); return { r: i + 1, n: L.length, tot: L.reduce((a, e) => a + e[1], 0), my: st.dmg[G.me] || 0 }; }
/* a strike on a finale boss: the card, the marks, the record (called from addReport) */
function lvxRep(rep) { const k = rep.wb && FIN_EV[rep.wb] && FIN_EV[rep.wb].typ === "wb" ? rep.wb : rep.sbk && FIN_EV[rep.sbk] && FIN_EV[rep.sbk].typ === "sb" ? rep.sbk : null; if (!k || rep.test) return;
  const w = finCur(k, rep.at); if (!w) return; const sg = rep.wbSeg || rep.sbSeg; if (!sg) return; const seg = Math.max(0, sg[0] - sg[1]); if (!seg) return;
  const st = lvxSt(k, w[0], rep.at), pc = seg / st.u * 100, R = lvxRec(k, w[0]), mk = clamp(Math.round(4 + pc * 3), 4, 40); R.n++; R.d += seg; lvxMkAdd(k, mk, R);
  const kill = sg[1] === 0; if (kill) { R.kill = 1; rep.lvxKill = 1; } const rk = lvxRank(st); lvxCard(k, { seg, pc, my: rk.my / st.u * 100, r: rk.r, n: rk.n, mk, kill }); }
function lvxCard(k, o) { const D = FIN_EV[k]; let el = $("#lvxcard"); if (el) el.remove(); el = document.createElement("div"); el.id = "lvxcard"; el.style.setProperty("--fc", D.col); el.dataset.act = "finOpen"; el.dataset.k = k;
  el.innerHTML = o.kill ? `<b class="lk">◆ KILLING BLOW</b><span>You brought down ${esc(lvxBossN(k))}. The seal holds.</span><small>+${o.mk} War Marks · rank #${o.r} of ${o.n}</small>`
    : `<b>Your strike on ${esc(lvxBossN(k))}</b><span>${fmt(o.seg)} section${o.seg > 1 ? "s" : ""} · ${o.pc.toFixed(1)}% of its hull</span><small>Your total ${o.my.toFixed(1)}% · rank #${o.r} of ${o.n} · +${o.mk} War Marks</small>`;
  ($("#app") || document.body).appendChild(el); setTimeout(() => { try { el.classList.add("out"); setTimeout(() => el.remove(), 900); } catch (e) {} }, 7000); }
/* the killing blow, once for every commander: a banner over the map */
function lvxTick() { if (!S || !G.ready) return; const T = now(); S.lvxKs = S.lvxKs || {};
  for (const k of LVX_K()) { const w = lvxWin(k, T); if (w.soon) continue; const st = lvxSt(k, w.s0, T); if (!st.dead || !st.last || T - st.dead > 2 * 864e5) continue; const id = k + w.s0; if (S.lvxKs[id]) continue; S.lvxKs[id] = 1; dirty();
    const me = st.last === G.me, el = document.createElement("div"); el.id = "lvxkill"; el.style.setProperty("--fc", FIN_EV[k].col); el.dataset.act = "finOpen"; el.dataset.k = k;
    el.innerHTML = `<small>◆ KILLING BLOW</small><b>${esc(me ? "You" : nameOf(st.last))}</b><span>${me ? "landed the final strike on" : "brought down"} ${esc(lvxBossN(k))}. The seal holds.</span>`; const old = $("#lvxkill"); if (old) old.remove();
    ($("#app") || document.body).appendChild(el); setTimeout(() => { try { el.classList.add("out"); setTimeout(() => el.remove(), 1200); } catch (e) {} }, 8000); break; } }
setInterval(() => { try { lvxTick(); } catch (e) {} }, 5000);
/* honours: shown on your profile to every commander */
const lvxHonPub = () => Object.keys(S.lvxHon || {}).filter(k => FIN_EV[k]).slice(0, 10);
const lvxHonClean = v => Array.isArray(v) ? v.filter(k => typeof k === "string" && FIN_EV[k]).slice(0, 10) : [];
function lvxHonHTML(P) { const L = lvxHonClean(P && P.hon); return L.length ? `<div class="lvxhon">${L.map(k => `<span style="--fc:${FIN_EV[k].col}">${FIN_EV[k].ic} ${esc(lvxBossN(k))} Hunter</span>`).join("")}</div>` : ""; }
/* the War Chest: its own marks, its own goods */
function lvxShop(k) { const D = FIN_EV[k], L = [["hon", `Honour: ${lvxBossN(k)} Hunter`, 150, "A title on your commander profile, seen by every player."]];
  if (D.typ === "sb" && SBW[k] && SBW[k].mats) for (const m of SBW[k].mats.slice(0, 4)) if (SBM[m]) L.push(["m:" + m, `${SBM[m][0]} ×2`, 45, `Toward the ${lvxBossN(k)} gear set.`]);
  if (D.typ === "wb") L.push(["tc", "Titan Core ×1", 60, "Titan Cores, as a boss kill gives."]);
  L.push(["it:teleport", SHOP.teleport.n, 80, SHOP.teleport.d()], ["it:boost5", SHOP.boost5.n, 25, SHOP.boost5.d()], ["it:runes3", SHOP.runes3.n, 30, SHOP.runes3.d()], ["it:repairKit", SHOP.repairKit.n, 20, SHOP.repairKit.d()]); return L; }
/* what to bring: the boss's element, the runes that counter it, and your own hardest-hitting ships */
function lvxBring(k) { const el = BOSS_EL[k], ctr = el ? elCounter(el) : null, a = el ? elAff(el) : null;
  const top = Object.entries(S.ships || {}).filter(([q, n]) => n > 0 && SH[q] && SH[q].atk >= 50).map(([q, n]) => [q, n, n * SH[q].atk]).sort((x, y) => y[2] - x[2]).slice(0, 3);
  return `<div class="lvxbring">${el && ELEM[el] ? `<p><b style="color:${ELEM[el].col}">${ELEM[el].n}</b> is its element. ${ctr && ELEM[ctr] ? `Socketed <b style="color:${ELEM[ctr].col}">${ELEM[ctr].n}</b> runes add to your weapons against it${a && a.pct > 0 ? `: <b>+${a.pct}%</b> for you now.` : ". You have none socketed yet."}` : ""}</p>` : ""}
    ${top.length ? `<p>Your hardest hitters: ${top.map(([q, n]) => `<b>${fmt(n)} ${esc(SH[q].n)}</b>`).join(", ")}.</p>` : "<p>Build combat ships before it opens: every strike counts toward the milestones.</p>"}<p class="note">Damaged ships come home to the Repair Yard, so a strike costs time, not your fleet.</p></div>`; }
/* the War Room: everything that sits around the finale page */
function lvxRoom(k) { const D = FIN_EV[k], T = now(), w = lvxWin(k, T), st = lvxSt(k, w.s0, T), R = lvxRec(k, w.s0), rk = lvxRank(st), F = finNow(T), on = w.live && F && F.k === k ? F : null, fight = on && on.e >= D.set;
  const mine = rk.my > 0, msHTML = LVX_MS.map(([thr, n, rw], i) => { const hit = thr ? st.hp <= thr : !!st.dead, got = R.ms.includes(i), can = hit && mine && !got && !w.soon;
    return `<li class="${hit ? "hit" : ""}${got ? " got" : ""}"><b>${esc(n)}</b><small>◆${rw.sh} · ${esc(SHOP[rw.it].n)} · +${rw.mk} marks</small>${can ? `<button class="btn amber sm" data-act="lvxMs" data-k="${k}" data-i="${i}">Claim</button>` : got ? "<i>✓</i>" : ""}</li>`; }).join("");
  const track = `<div class="lvxtrack"><div class="lvxbar"><i style="width:${Math.round(st.hp * 100)}%;background:${D.col}"></i>${[75, 50, 25].map(p => `<u style="left:${p}%"></u>`).join("")}</div><span>${w.soon ? "Full hull until the fight opens" : st.dead ? `Fallen · killing blow: <b>${esc(nameOf(st.last))}</b>` : `${Math.round(st.hp * 100)}% hull left across the galaxy`}</span></div>`;
  const si = on ? on.si : -1, rep = on && !R.st.includes(si) ? `<button class="btn wide amber" data-act="lvxIn" data-k="${k}">◎ Report in for ${esc(D.st[si][2])} · +${si === D.st.length - 1 ? 25 : 15} War Marks</button>` : on ? `<p class="note">Reported in for ${esc(D.st[si][2])}. ${si < D.st.length - 1 ? "Come back for the next stage." : ""}</p>` : "";
  const part = `<div class="lvxpart"><div><b>${fmt(lvxMk(k))}</b><small>War Marks</small></div><div><b>${R.n}</b><small>Strikes</small></div><div><b>${(rk.my / st.u * 100).toFixed(1)}%</b><small>Your damage</small></div><div><b>${rk.r ? "#" + rk.r : "–"}</b><small>${rk.n ? `of ${rk.n}` : "Rank"}</small></div></div>`;
  const done = w.past || st.dead, recap = done && (R.n || R.st.length) ? `<h2 class="sec">Your recap</h2><p class="note">${R.kill ? "You landed the killing blow. " : ""}${R.n} strike${R.n === 1 ? "" : "s"}, ${(rk.my / st.u * 100).toFixed(1)}% of its hull${rk.r ? `, rank #${rk.r} of ${rk.n}` : ""}, ${R.mk} War Marks earned.</p><button class="btn wide" data-act="lvxShare" data-k="${k}">↗ Save or share your recap</button>` : "";
  const shop = lvxShop(k).map(([id, n, c, d]) => { const own = id === "hon" && (S.lvxHon || {})[k]; return `<div class="lvxit"><div><b>${esc(n)}</b><small>${esc(d)}</small></div>${own ? "<i>Owned</i>" : `<button class="btn ${lvxMk(k) >= c ? "amber" : "ghost"} sm" data-act="lvxBuy" data-k="${k}" data-id="${id}" ${lvxMk(k) >= c ? "" : "disabled"}>${c} marks</button>`}</div>`; }).join("");
  return `<div class="lvxroom" style="--fc:${D.col}"><h2 class="sec">◎ War Room</h2>${track}${rep}${part}<h2 class="sec">Milestones</h2><p class="note">Every commander who has struck it claims each one as the galaxy reaches it.</p><ol class="lvxms">${msHTML}</ol>
    ${w.soon || on ? `<h2 class="sec">What to bring</h2>${lvxBring(k)}` : ""}${recap}<h2 class="sec">War Chest</h2><p class="note">Marks come from reporting in at each stage and from every strike. They belong to this finale.</p><div class="lvxshop">${shop}</div></div>`; }
/* the recap card, 1080 x 1920 for a phone's story */
function lvxShare(k) { const D = FIN_EV[k], T = now(), w = lvxWin(k, T), st = lvxSt(k, w.s0, T), R = lvxRec(k, w.s0), rk = lvxRank(st), held = !!st.dead, nx = Object.keys(FIN_EV).find(x => FIN_EV[x].ch === D.ch + 1);
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920; const x = c.getContext("2d"), img = new Image();
  const paint = () => { x.fillStyle = "#04060c"; x.fillRect(0, 0, 1080, 1920); if (img.complete && img.naturalWidth) { const r = Math.max(1080 / img.naturalWidth, 1100 / img.naturalHeight), iw = img.naturalWidth * r, ih = img.naturalHeight * r; x.drawImage(img, (1080 - iw) / 2, 0, iw, ih); }
    const g = x.createLinearGradient(0, 600, 0, 1180); g.addColorStop(0, "rgba(4,6,12,0)"); g.addColorStop(1, "rgba(4,6,12,1)"); x.fillStyle = g; x.fillRect(0, 600, 1080, 600); x.fillStyle = "#04060c"; x.fillRect(0, 1180, 1080, 740);
    const rg = x.createRadialGradient(540, 1500, 0, 540, 1500, 700); rg.addColorStop(0, D.col + "40"); rg.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = rg; x.fillRect(0, 900, 1080, 1020);
    x.textAlign = "center"; x.fillStyle = "rgba(255,214,102,.95)"; x.font = "700 34px Oxanium, sans-serif"; x.fillText("ULTRA DEEP FIELD", 540, 80);
    x.fillStyle = D.col; x.font = "600 36px Oxanium, sans-serif"; x.fillText(`THE TEN SEALS · CHAPTER ${D.ch}`, 540, 1060);
    x.fillStyle = "#f4f8ff"; x.font = "800 84px Oxanium, sans-serif"; x.fillText(D.n, 540, 1160, 1000);
    x.fillStyle = held ? "#9dffb0" : "#ff9a8a"; x.font = "600 44px Oxanium, sans-serif"; x.fillText(held ? "The seal held" : w.live ? "The hunt goes on" : "The seal cracked", 540, 1230);
    const box = (bx, by, v, l) => { x.fillStyle = "rgba(255,255,255,.06)"; x.strokeStyle = D.col + "88"; x.lineWidth = 3; x.beginPath(); x.roundRect ? x.roundRect(bx, by, 460, 190, 22) : x.rect(bx, by, 460, 190); x.fill(); x.stroke(); x.fillStyle = "#fff"; x.font = "800 72px Oxanium, sans-serif"; x.fillText(v, bx + 230, by + 100); x.fillStyle = "rgba(220,232,250,.75)"; x.font = "500 32px Oxanium, sans-serif"; x.fillText(l, bx + 230, by + 152); };
    box(60, 1300, (rk.my / st.u * 100).toFixed(1) + "%", "of its hull, yours"); box(560, 1300, rk.r ? "#" + rk.r : "–", rk.n ? `of ${rk.n} commanders` : "rank"); box(60, 1520, String(R.n), R.n === 1 ? "strike" : "strikes"); box(560, 1520, "+" + R.mk, "War Marks");
    if (R.kill) { x.fillStyle = D.col; x.font = "800 50px Oxanium, sans-serif"; x.fillText("◆ I LANDED THE KILLING BLOW ◆", 540, 1780); } else if (st.last && held) { x.fillStyle = "rgba(230,240,255,.85)"; x.font = "500 36px Oxanium, sans-serif"; x.fillText(`Killing blow: ${nameOf(st.last)}`, 540, 1780, 1000); }
    if (nx) { x.fillStyle = "rgba(200,215,240,.7)"; x.font = "500 32px Oxanium, sans-serif"; x.fillText(`Next: Chapter ${FIN_EV[nx].ch} · ${FIN_EV[nx].n}`, 540, 1840, 1000); }
    x.fillStyle = "rgba(255,214,102,.85)"; x.font = "600 30px Oxanium, sans-serif"; x.fillText(CLIP_URL, 540, 1895);
    c.toBlob(b => { if (!b) return toast("The recap could not be made.", "warn"); shotShow(b); const f = document.querySelector(".shotflash"); if (f) f.remove(); }, "image/jpeg", .92); };
  img.onload = paint; img.onerror = paint; img.src = `art/arch/${k}.webp?v=1`; }
setTimeout(() => Object.assign(ACT, {
  lvxIn: d => { const k = d.k, D = FIN_EV[k], F = finNow(now()); if (!F || F.k !== k) return toast("This stage is over.", "info"); const R = lvxRec(k, F.s0); if (R.st.includes(F.si)) return; R.st.push(F.si); const n = F.si === D.st.length - 1 ? 25 : 15; lvxMkAdd(k, n, R); toast(`Reported in for ${D.st[F.si][2]}: +${n} War Marks.`, "win"); renderSheet(); },
  lvxMs: d => { const k = d.k, i = +d.i, w = lvxWin(k), st = lvxSt(k, w.s0), R = lvxRec(k, w.s0), M = LVX_MS[i]; if (!M || R.ms.includes(i) || !(st.dmg[G.me] > 0)) return; if (M[0] ? st.hp > M[0] : !st.dead) return;
    R.ms.push(i); S.shards = (S.shards || 0) + M[2].sh; giveItem(M[2].it); lvxMkAdd(k, M[2].mk, R); try { logReward(`${FIN_EV[k].n} milestone`, null, { shards: M[2].sh, item: M[2].it, kind: "event" }); } catch (e) {} toast(`${M[1]}: ◆${M[2].sh}, ${SHOP[M[2].it].n} and ${M[2].mk} War Marks.`, "win"); renderSheet(); },
  lvxBuy: d => { const k = d.k, it = lvxShop(k).find(x => x[0] === d.id); if (!it) return; if (lvxMk(k) < it[2]) return toast("Not enough War Marks yet.", "warn"); const id = it[0];
    if (id === "hon") { if ((S.lvxHon || {})[k]) return; S.lvxHon = S.lvxHon || {}; S.lvxHon[k] = now(); } else if (id === "tc") S.tcore = (S.tcore || 0) + 1; else if (id.startsWith("m:")) sbMatGive([[id.slice(2), 2]], "the War Chest"); else if (id.startsWith("it:")) giveItem(id.slice(3)); else return;
    S.lvxM[k] = lvxMk(k) - it[2]; dirty(); toast(`${it[1]} from the War Chest.`, "win"); renderSheet(); },
  lvxShare: d => lvxShare(d.k),
  lvxGo: () => { const f = lvxFocus(); if (f) ACT.finOpen({ k: f.k }); else toast("No season finale is near right now.", "info"); } }), 0);
document.head.insertAdjacentHTML("beforeend", `<style>
.lvxroom h2.sec{color:var(--fc)}.lvxtrack{margin:6px 0 10px}.lvxbar{position:relative;height:12px;border-radius:7px;background:rgba(255,255,255,.08);overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}.lvxbar i{position:absolute;left:0;top:0;bottom:0;border-radius:7px;box-shadow:0 0 12px var(--fc)}.lvxbar u{position:absolute;top:-2px;bottom:-2px;width:2px;background:rgba(255,255,255,.55)}.lvxtrack span{display:block;font-size:12px;color:#c9d4e6;margin-top:5px}
.lvxpart{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}.lvxpart div{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:8px 4px;text-align:center}.lvxpart b{display:block;font-size:17px;color:#fff}.lvxpart small{font-size:10.5px;color:#9fb0c8}
.lvxms{list-style:none;margin:0;padding:0;display:grid;gap:6px}.lvxms li{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07)}.lvxms li b{flex:0 0 auto;min-width:92px;font-size:13px}.lvxms li small{flex:1;font-size:11.5px;color:#a9b6cb}.lvxms li.hit{border-color:var(--fc);box-shadow:0 0 10px rgba(255,255,255,.04) inset}.lvxms li.got{opacity:.7}.lvxms li i{color:#9dffb0;font-style:normal}
.lvxbring p{margin:4px 0;font-size:13px;line-height:1.45}.lvxshop{display:grid;gap:6px}.lvxit{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07)}.lvxit div{flex:1;min-width:0}.lvxit b{display:block;font-size:13px}.lvxit small{font-size:11px;color:#9fb0c8}.lvxit i{font-style:normal;color:#9dffb0;font-size:12px}.btn.sm{padding:6px 10px;font-size:12px;min-height:0}
#lvxcard{position:fixed;left:50%;bottom:calc(88px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;min-width:260px;max-width:min(92vw,420px);padding:12px 16px;border-radius:14px;background:rgba(6,9,18,.92);border:1px solid var(--fc);box-shadow:0 0 22px rgba(0,0,0,.6),0 0 14px var(--fc) inset;color:#eef4ff;display:flex;flex-direction:column;gap:3px;text-align:center;animation:lvxIn .6s ease-out;cursor:pointer}#lvxcard b{font-size:14px;color:var(--fc)}#lvxcard b.lk{font-size:18px;letter-spacing:.12em}#lvxcard span{font-size:13px}#lvxcard small{font-size:11.5px;color:#aab8cc}#lvxcard.out,#lvxkill.out{opacity:0;transition:opacity .9s}
#lvxkill{position:fixed;left:50%;top:calc(var(--hudH,150px) + 54px);transform:translateX(-50%);z-index:61;padding:14px 22px;border-radius:16px;background:radial-gradient(120% 140% at 50% 0%,rgba(30,20,10,.95),rgba(6,8,14,.94));border:1px solid var(--fc);color:#fff;text-align:center;display:flex;flex-direction:column;gap:2px;animation:lvxIn 1.2s ease-out;cursor:pointer;max-width:92vw}#lvxkill small{letter-spacing:.2em;color:var(--fc);font-size:12px}#lvxkill b{font-size:22px}#lvxkill span{font-size:13px;color:#d8e2f2}
@keyframes lvxIn{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
.lvxhon{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.lvxhon span{font-size:12px;padding:4px 9px;border-radius:12px;border:1px solid var(--fc);color:#fff;background:rgba(255,255,255,.04)}
.omb.fin em{display:block;font-style:normal;font-size:10.5px;color:#ffe6b0}
</style>`);
'''
rep("function finBand(T) { const F = finNow(T); if (F) {", LVX.lstrip("\n") + "function finBand(T) { const F = finNow(T); if (F) {")
# the War Room inside the finale page
rep('<h2 class="sec">${on ? "The event" : "How it unfolds"}</h2>', '${(() => { try { return lvxRoom(k); } catch (e) { return ""; } })()}<h2 class="sec">${on ? "The event" : "How it unfolds"}</h2>')
rep('<div class="chapter" style="color:${D.col}">${on ? "● LIVE · " : ""}The Ten Seals', '<div class="chapter" style="color:${D.col}">${on ? "● LIVE · " : ""}War Room · The Ten Seals')
# the map band names the killing blow
rep('${up ? /* v684 not "The Shadow at the Wall · The Shadow" */ "<i>⚔ Attack</i>" : ""}</button>`; }',
    '${up ? /* v684 not "The Shadow at the Wall · The Shadow" */ "<i>⚔ Attack</i>" : ""}${(() => { try { const st = LVX_K().includes(F.k) ? lvxSt(F.k, F.s0, T) : null; return st && st.dead && st.last ? `<em>Killing blow: ${esc(nameOf(st.last))}</em>` : ""; } catch (e) { return ""; } })()}</button>`; }')
# strikes
rep("function addReport(rep) { try { tchRep(rep); } catch (e) {}", "function addReport(rep) { try { lvxRep(rep); } catch (e) {} /* v1106 */ try { tchRep(rep); } catch (e) {}")
# honours on the profile, published
rep("${xsProfHTML(P, me)}", "${lvxHonHTML(P)}${xsProfHTML(P, me)}")
rep("cos: cosPubOf() };", "cos: cosPubOf(), hon: lvxHonPub() };")
rep("cos: cosPubClean(v.cos),", "cos: cosPubClean(v.cos), hon: lvxHonClean(v.hon),")
# reminders
rep('  try { if ((S.shopFree || "") === shopDay()) add("wheel"',
    '  try { for (const k of LVX_K()) { const D = FIN_EV[k], nx = finNext(k, T); add("fin24" + k, nx - 864e5, `${D.n} begins tomorrow`, "A season finale. Open the War Room to see what to bring."); add("fin10" + k, nx - 10 * 60e3, `${D.n} in 10 minutes`, "Report in at the War Room and ready your fleet."); const w = finCur(k, T), f0 = (w ? w[0] : nx) + D.set; if (D.set) add("finF" + k, f0 - 5 * 60e3, `${lvxBossN(k)}: the fight opens in 5 minutes`, "Every strike counts toward the galaxy\'s milestones."); } } catch (e) {} /* v1106 */\n  try { if ((S.shopFree || "") === shopDay()) add("wheel"')
# the Events page card
rep('["gifts", "Alliance Gifts", "🎁"]];', '["gifts", "Alliance Gifts", "🎁"], ["fin", "War Room", "◎"]]; /* v1106 */')
rep('cube: { el: "circuit", c1: "#3dff8a", c2: "#c8ffdc", shelf: "s" }, rw:', 'cube: { el: "circuit", c1: "#3dff8a", c2: "#c8ffdc", shelf: "s" }, fin: { el: "fire", c1: "#ffb04a", c2: "#ffe2b0", shelf: "s" }, rw:')
rep("const evShow = (key, T = now()) => { const g =", "const lvxFocus = (T = now()) => { try { let best = null; for (const k of LVX_K()) { const w = lvxWin(k, T); const sc = w.live ? 0 : w.past ? 1 : 2, d = w.soon ? w.s0 - T : 0; if (w.soon && d > 7 * 864e5) continue; if (!best || sc < best.sc || (sc === best.sc && d < best.d)) best = { k, w, sc, d }; } return best; } catch (e) { return null; } };\nconst evShow = (key, T = now()) => { if (key === \"fin\") return !!lvxFocus(T); const g =")
rep('  if (k === "rw") return [false, evxDay(T)];', '  if (k === "rw") return [false, evxDay(T)];\n  if (k === "fin") { const f = lvxFocus(T); return f ? [!!f.w.live, f.w.live ? f.w.end : f.w.soon ? f.w.s0 : 0] : [false, 0]; }')
rep('  else { body = tab === "rk" && EVB[k] ? evRankHTML(k)',
    '  else if (k === "fin") { const f = lvxFocus(T); if (f) { const D = FIN_EV[f.k]; body = `<div class="evinfo"><h4>${esc(D.n)}</h4><p>${esc(D.d || "")}</p><h4>${f.w.live ? "Live now" : f.w.past ? "Just ended" : "Starts"}</h4><p>${f.w.live ? `Ends in <b data-end="${f.w.end}">${ftime(f.w.end - T)}</b>.` : f.w.past ? "Your recap and the War Chest stay open for a week." : `In <b data-end="${f.w.s0}">${ftime(f.w.s0 - T)}</b>.`}</p></div>`; claim = `<button class="btn amber evclaim" data-act="finOpen" data-k="${f.k}">◎ Open the War Room</button>`; } }\n  else { body = tab === "rk" && EVB[k] ? evRankHTML(k)')
rep("const EV_HOW = {", 'const EV_HOW = {\n  fin: { s: [["◎", "Report in", "Open the War Room at each stage of a season finale and report in for War Marks."], ["⚔", "Strike the boss", "When the fight opens, every strike earns marks and shows your share and rank."], ["▮", "Claim the milestones", "At 75%, 50% and 25% hull, and when it falls, everyone who struck it claims a reward."], ["◆", "Spend your marks", "The War Chest sells that finale\'s honour title, gear materials and items."]],\n    go: ["Open the War Room", "lvxGo", { k: "fin" }], p: [["Reporting in at a stage", "+15 marks"], ["Reporting in for the fight", "+25 marks"], ["A strike", "+4 to +40 marks"], ["Each milestone", "+20 to +60 marks"]],\n    tip: "Every stage of a finale counts, Commander. Report in, strike when it opens, and the War Chest pays for it." },')
rep("const myPub = () => ({ score: score(),", "const myPub = () => ({ hon: lvxHonPub(), score: score(),")
rep("function evBanner(k, T) { ", "function evBanner(k, T) { if (k === \"fin\") { const f = lvxFocus(T); if (f) { const D = FIN_EV[f.k]; return `<div class=\"evban ev-fin\" style=\"background:radial-gradient(120% 90% at 70% 40%,${D.col}55,rgba(6,4,10,.95) 70%)\"><img src=\"art/arch/${f.k}.webp?v=1\" alt=\"\" loading=\"lazy\" style=\"object-fit:cover\"><span class=\"evt\">${esc(D.n)}</span><span class=\"evend\">${f.w.live ? `Ends in: <b data-end=\"${f.w.end}\">${ftime(f.w.end - T)}</b>` : f.w.soon ? `Starts in: <b data-end=\"${f.w.s0}\">${ftime(f.w.s0 - T)}</b>` : \"Recap and War Chest open\"}</span></div>`; } } ")
open(p, "w", encoding="utf-8").write(s); print("ok v1106")
