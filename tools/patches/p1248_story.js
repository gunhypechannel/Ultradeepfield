/* ---------- v1248 THE COMPLETE STORY and the new Battle Lab (owner: "one complete story of the game with all the videos chronologically
   stitched together to make a beginning to end story"; "everything organized and in order so I can audit them more effectively").
   The Lab opens on three tabs: Story (every film in the order the game tells it, one card per chapter, Play all / Play from here, an ending
   switch, watched / notes / voice on every film), Calendar (what is live and next, the event cinematics) and Battles (every boss preview and
   the fight tests). The old page stays under "Everything (old Lab)". The story player puts a title card between films, a small bar on top
   (Next, Note, Stop) and notes the owner types are kept here and sent to feedback/labnote-* for Claude to read. ---------- */
const STY = { vc: {}, tick: 0 };
function styEd() { return S.styEd === "cracked" ? "cracked" : "held"; }
function styD(t) { try { return t && isFinite(t) ? new Date(t).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }) : ""; } catch (e) { return ""; } }
function styFin(k) { try { const w = finWinOf(k, 0); return w ? w[0] : 0; } catch (e) { return 0; } }
function styList() { const ed = styEd(), good = ed === "held", L = [], part = { p: "" }, grp = { g: "", d: 0 };
  const P = p => { part.p = p; }, Gp = (g, d) => { grp.g = g; grp.d = d || 0; };
  const add = (id, t, kind, o) => L.push(Object.assign({ id, t, kind, part: part.p, g: grp.g, gd: grp.d }, o));
  const film = (id, t, mk, o) => add(id, t, "film", Object.assign({ mk }, o || {}));
  const watch = (k, t) => add("watch:" + k, t || `The finale · ${FIN_EV[k].n}`, "watch", { k });
  const reel = (k, t) => film("reel:" + k + (k === "aet" ? "" : ":" + (good ? "win" : "lose")), t, () => reelFilm(k, k === "aet" ? null : good ? "win" : "lose", [now() - 14 * 864e5, now()]));
  const bossN = k => { try { return chrBossN(k); } catch (e) { return k; } };
  P("Part I · The Omens");
  Gp("The opening"); add("intro", "The opening", "intro");
  Gp("The Prologue · Part 1 · Omens", styFin("om1")); film("pro100", "Part 1 · Omens", () => fmSeason(100, good));
  Gp("The Prologue · Part 2 · The Signal", styFin("om3")); film("pro102", "Part 2 · The Signal", () => fmSeason(102, good)); if (CHR_W.om3) watch("om3", "The finale · Crossed Signals");
  Gp("The Prologue · Part 3 · The Countdown", styFin("om2")); film("pro101", "Part 3 · The Countdown", () => fmSeason(101, good)); if (CHR_W.om2) watch("om2", "The finale · The Count Breaks");
  P("Part II · The Ten Seals");
  Gp("The Proto-Molecule"); if (FILMS.pm) film("film:pm", "The Proto-Molecule", () => fmFilm("pm"));
  const ks = finKeys();
  for (let c = 0; c < 10; c++) { const C = CHR[c]; if (!C) continue; const gk = ks[c], ok = C.D && C.D.ok;
    Gp(`Chapter ${c + 1} · ${C.n}`, styFin(gk));
    if (C.open) film(`ch${c}:open`, "The season opens", () => CHR[c].open);
    film(`ch${c}:wk`, "Eight weeks, week by week", () => fmWeeks(c));
    if (C.linkFilm) film(`ch${c}:link`, `Toward ${bossN(ok)}`, () => CHR[c].linkFilm);
    if (ok && SBW[ok]) film(`sb:${ok}`, bossN(ok), () => fmSuper(ok));
    if (CHR_W[gk]) watch(gk); else if (REEL[gk]) reel(gk, `The finale · ${FIN_EV[gk].n}`);
    film(`ch${c}:${ed}`, `Chapter ${c + 1} ends · the seal ${good ? "held" : "cracked"}`, () => fmChapter(c, ed));
    if (c === 0 && REEL.crc) { Gp("The Tide of the Carcinid", (() => { try { return crcT0(now()); } catch (e) { return 0; } })()); reel("crc", "The Tide of the Carcinid"); }
    if (c === 6 && REEL.cnt) { Gp("The Resurrection War"); reel("cnt", "The Resurrection War"); } }
  Gp("The Eclipse · The Verdict", styFin("ecl")); if (CHR_W.ecl) watch("ecl", "The Eclipse");
  P("Part III · After the Seals");
  if (FM_SEA[14]) { Gp("The Hollow Choir"); film("hc14", "The Stars Go Out", () => fmSeason(14, good)); }
  if (REEL.aet) { Gp("The Aetherion Saga"); reel("aet", "The Aetherion Saga"); }
  Gp("The Neverending Punishment"); film("an", "Anima", () => fmAnima(true), { silent: 1 });
  Gp("The Firstborn Pantheon"); [[22, "I · The Firstborn Wake"], [23, "II · Aurelion"], [24, "III · Shivara"], [25, "IV · Quetzalcoatl"], [26, "V · Judgment of the Firstborn"]].forEach(([c, t]) => { if (FM_SEA[c]) film("pn" + c, t, () => fmSeason(c, good)); });
  return L; }
/* lines, voice and length of each film (once a session) */
function styInfo(it) { const key = it.id; if (STY.vc[key]) return STY.vc[key]; let n = 0, miss = 0, ms = 0;
  try { if (it.kind === "film") { const F = it.mk(); for (const s of (F && F.shots) || []) { let x = []; try { x = typeof s.lines === "function" ? s.lines() : s.lines || []; } catch (e) {} x = x.filter(l => typeof l === "string"); n += x.length; miss += x.filter(l => !voiceHas(l)).length; ms += Math.max(s.min || 6000, x.reduce((a, l) => a + l.length * 62 + 900, 0) + 800); } }
    else if (it.kind === "watch") { const x = Object.values(FIN_SAY[it.k] || {}).filter(l => typeof l === "string"); n = x.length; miss = x.filter(l => !voiceHas(l)).length; ms = 200000; }
    else if (it.kind === "intro") ms = 150000; } catch (e) {}
  return STY.vc[key] = { n, miss, ms, ready: !!VOICE.clips }; }
function styMin(ms) { const m = Math.round(ms / 60000); return m < 1 ? "<1 min" : m + " min"; }
/* ---------- the player ---------- */
function styBusy() { return !!(G.chr || G.cineOn || battle || G.opn || document.querySelector("#cine, #fmnewv, #opn.on")); }
function styPlay(i, solo) { styStop(1); const L = styList(); if (!L[i]) return; try { closeSheet(); } catch (e) {} try { closeMenu(); } catch (e) {}
  G.sty = { i, solo: !!solo, L, tok: 0 }; S.styLast = L[i].id; dirty(); styCard(L[i], i, L.length, () => { if (G.sty && G.sty.i === i) styRun(); }); }
function styRun() { const Y = G.sty; if (!Y) return; const it = Y.L[Y.i], tok = ++Y.tok, done = sk => { if (G.sty === Y && Y.tok === tok) styDone(Y, sk); };
  Y.t0 = performance.now(); Y.seen = 0; Y.idle = 0; try { labReset(); } catch (e) {}
  try { if (it.kind === "film") { const F = it.mk(); if (!F || chrPlay(F, { done }) === false) return setTimeout(() => done(true), 400); }
    else if (it.kind === "watch") { G.finSaid = {}; G.finSim = { k: it.k, t0: performance.now(), s0: Math.floor(now() / 60000) * 60000, L: 180 }; setTimeout(() => { try { if (!chrWatch(it.k, { sim: 1, done })) done(true); } catch (e) { done(true); } }, 300); }
    else if (it.kind === "intro") { if (typeof opnCan === "function" && opnCan()) { opnPlay({ replay: true }); setTimeout(() => { const b = document.querySelector("#opn [data-op=go]"); if (b) b.click(); }, 400); } else cinOpen(() => proPlay(true)); } /* v1251 the 3D opening, as a new commander sees it */ } catch (e) { console.warn(e); setTimeout(() => done(true), 400); }
  clearInterval(Y.iv); Y.iv = setInterval(() => { if (G.sty !== Y || Y.tok !== tok) return clearInterval(Y.iv); const b = styBusy(); if (b) { Y.seen = 1; Y.idle = 0; }
    else if (Y.seen || performance.now() - Y.t0 > 9000) { Y.idle += 700; if (Y.idle >= 2100) { clearInterval(Y.iv); done(false); } } }, 700);
  styBar(); }
function styDone(Y, sk) { clearInterval(Y.iv); const it = Y.L[Y.i]; if (!sk || performance.now() - Y.t0 > 20000) { S.labSeen = S.labSeen || {}; S.labSeen[it.id] = Date.now(); dirty(); }
  try { labReset(); } catch (e) {} try { if (battle && it.kind === "intro") battleFree(battle); } catch (e) {}
  if (Y.solo || Y.i + 1 >= Y.L.length) { styStop(); if (Y.i + 1 >= Y.L.length && !Y.solo) toast("The end of the story so far."); setTimeout(() => { try { if (!sheet) openSheet({ type: "bosslab" }); } catch (e) {} }, 600); return; }
  Y.i++; S.styLast = Y.L[Y.i].id; dirty(); styBar(); const ni = Y.i; setTimeout(() => { if (G.sty === Y && Y.i === ni) styCard(Y.L[ni], ni, Y.L.length, () => { if (G.sty === Y && Y.i === ni) styRun(); }); }, 500); }
function styStop(quiet) { const Y = G.sty; if (!Y) return; G.sty = null; clearInterval(Y.iv); Y.tok++; try { if (G.chr) chrStop(true); } catch (e) {} try { if (G.opn) opnSkip(); } catch (e) {} try { labReset(); } catch (e) {} const b = $("#stybar"); if (b) b.remove(); const c = $("#stycard"); if (c) c.remove(); const n = $("#stynote"); if (n) n.remove(); }
function styNext() { const Y = G.sty; if (!Y) return; const c = $("#stycard"); if (c) c.remove(); const tok = ++Y.tok; try { if (G.chr) { G.chr.opt.done = null; chrStop(true); } } catch (e) {} try { if (G.opn) opnSkip(); } catch (e) {} setTimeout(() => { if (G.sty === Y && Y.tok === tok) styDone(Y, true); }, 250); }
/* the title card between films: fades in from black and out again, no flash; a tap moves on */
function styCard(it, i, n, go) { let c = $("#stycard"); if (c) c.remove(); c = document.createElement("div"); c.id = "stycard";
  c.innerHTML = `<div class="stc-in"><small>${esc(it.part)}</small><b>${esc(it.g)}</b><h3>${esc(it.t)}</h3><span>${it.gd ? `In the game · ${esc(styD(it.gd))} · ` : ""}${i + 1} of ${n}</span></div>`;
  document.body.appendChild(c); let gone = 0; const end = () => { if (gone) return; gone = 1; c.classList.remove("on"); setTimeout(() => { c.remove(); if (G.sty) go(); }, 700); };
  requestAnimationFrame(() => c.classList.add("on")); c.addEventListener("click", end); setTimeout(end, 3600); }
function styBar() { const Y = G.sty; let b = $("#stybar"); if (!Y) { if (b) b.remove(); return; } if (!b) { b = document.createElement("div"); b.id = "stybar"; document.body.appendChild(b); }
  const it = Y.L[Y.i]; b.innerHTML = `<span>${Y.solo ? "" : `${Y.i + 1}/${Y.L.length} · `}${esc(it.t)}</span>${Y.solo ? "" : `<button data-act="styNext" title="Next film">⏭</button>`}<button data-act="styNoteOpen" title="Add a note at this moment">⚑</button><button data-act="styStop" title="Stop">■</button>`; }
function styNoteOpen() { const Y = G.sty; if (!Y) return; const it = Y.L[Y.i], t = Math.round((performance.now() - Y.t0) / 1000); let n = $("#stynote"); if (n) n.remove(); n = document.createElement("div"); n.id = "stynote";
  n.innerHTML = `<b>⚑ Note on “${esc(it.t)}” at ${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}</b><textarea rows="3" maxlength="600" placeholder="What should change here?"></textarea><div><button class="btn ghost" data-act="styNoteX">Cancel</button><button class="btn" data-act="styNoteSave" data-k="${t}">Save note</button></div>`;
  document.body.appendChild(n); setTimeout(() => { try { n.querySelector("textarea").focus(); } catch (e) {} }, 50); }
function styNoteSave(t, id, title) { const n = $("#stynote"), tx = n && n.querySelector("textarea"), v = tx ? tx.value.trim() : ""; if (n) n.remove(); if (!v) return;
  const N = { id, title, t: +t || 0, note: v, at: Date.now(), v: GAME_V }; S.labNotes = (S.labNotes || []).concat([N]).slice(-300); dirty();
  try { hqPush({ kind: "labnote", status: "log", at: N.at, now: GAME_V, film: id, title, t: N.t, note: v.slice(0, 600), ed: styEd() }); } catch (e) {} toast("Note saved. Claude can read it."); }
/* ---------- the Lab ---------- */
function labHub() { const tab = ["sto", "cal", "bat", "old"].includes(S.labHub) ? S.labHub : "sto";
  const tb = (k, n) => `<button class="${tab === k ? "on" : ""}" data-act="labHubTab" data-k="${k}">${n}</button>`;
  const hd = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter">Owner</div><h2>Battle Lab</h2></div><div class="fhdb"><button class="x" data-act="close" aria-label="Close">✕</button></div></div><div class="labhubt">${tb("sto", "Story")}${tb("cal", "Calendar")}${tb("bat", "Battles")}${tb("old", "Everything")}</div>`;
  const old = lt => { const k0 = sheet && sheet.labTab; try { if (sheet) sheet.labTab = lt; return STY.lab0(); } finally { if (sheet) sheet.labTab = k0; } };
  const strip = (H, keepTabs) => H.replace(/^[\s\S]*?<\/div><\/div>/, "").replace(keepTabs ? /^$/ : /<div class="labtabs">[\s\S]*?<\/div>/, "").replace(/<button class="btn ghost wide" data-act="stressOpen">[\s\S]*?<\/button>/, "");
  const secs = H => { const parts = H.split(/<h2 class="sec"[^>]*>/); parts.shift(); return t => { const p = parts.find(x => x.startsWith(t)); return p ? '<h2 class="sec">' + p.replace(/<div class="chapter"[^>]*>[^<]*<\/div>\s*$/, "") : ""; }; };
  if (tab === "old") return hd + `<p class="note">The old Lab, every section as it was.</p>` + strip(STY.lab0(), 1);
  if (tab === "cal") { const fs = secs(old("films")); return hd + `<p class="note">Every live event in the order the calendar runs them, what is live now and what comes next.</p>` + strip(old("fights")) + fs("Event cinematics"); }
  if (tab === "bat") { const fs = secs(old("films")); return hd + `<button class="btn wide" data-act="stressOpen">⚔ Run every boss fight test and read the reports</button>` + fs("The rotation calendar").replace("The rotation calendar", "Preview any boss"); }
  return hd + styHTML(); }
function styHTML() { const L = styList(), seen = S.labSeen || {}, notes = S.labNotes || [], ed = styEd(); let tot = 0, nw = 0, nm = 0; const info = L.map(it => { const f = styInfo(it); tot += f.ms; if (seen[it.id]) nw++; nm += f.miss; return f; });
  const li = S.styLast ? L.findIndex(x => x.id === S.styLast) : -1;
  let h = `<div class="stysum"><p><b>The Complete Story</b> · ${L.length} films · about ${Math.round(tot / 3600000 * 10) / 10} hours · ${nw} watched · ${notes.length} note${notes.length === 1 ? "" : "s"}${nm ? ` · <b style="color:#ff9b8a">${nm} lines without a voice</b>` : " · every line voiced"}</p>
    <div class="styrow"><button class="btn" data-act="styPlay" data-k="0">▶ Play the whole story</button>${li > 0 ? `<button class="btn ghost" data-act="styPlay" data-k="${li}">▶ Continue · ${esc(L[li].t)}</button>` : ""}</div>
    <div class="styrow"><span class="note">Ending</span><button class="btn ghost${ed === "held" ? " on" : ""}" data-act="styEdSet" data-k="held">The seals hold</button><button class="btn ghost${ed === "cracked" ? " on" : ""}" data-act="styEdSet" data-k="cracked">The seals crack</button></div></div>`;
  let pp = "", pg = null;
  L.forEach((it, i) => { const f = info[i], nn = notes.filter(x => x.id === it.id).length;
    if (it.part !== pp) { if (pg !== null) h += `</div>`; pg = null; pp = it.part; h += `<h2 class="sec">${esc(it.part)}</h2>`; }
    if (it.g !== pg) { if (pg !== null) h += `</div>`; pg = it.g; h += `<div class="stygrp"><div class="stygh"><b>${esc(it.g)}</b>${it.gd ? `<span>${esc(styD(it.gd))}</span>` : ""}</div>`; }
    const vc = it.silent ? `<i class="cs">silent by design</i>` : !f.ready ? "" : f.n === 0 ? "" : f.miss ? `<i class="cm">🔇 ${f.miss} of ${f.n} lines unvoiced</i>` : `<i class="cv">🔊 ${f.n} lines</i>`;
    h += `<div class="styit${seen[it.id] ? " seen" : ""}"><div class="sti"><b>${i + 1}. ${esc(it.t)}</b><div class="stc">${f.ms ? `<i>${styMin(f.ms)}</i>` : ""}${vc}${seen[it.id] ? `<i class="cw">✓ watched ${esc(styD(seen[it.id]))}</i>` : ""}${nn ? `<i class="cn">⚑ ${nn}</i>` : ""}</div></div><div class="stb"><button class="btn ghost" data-act="styPlay" data-k="${i}" data-s="1" title="Play this film">▶</button><button class="btn ghost" data-act="styPlay" data-k="${i}" title="Play from here to the end">⏩</button></div></div>`; });
  if (pg !== null) h += `</div>`;
  if (notes.length) h += `<h2 class="sec">Your notes</h2><div class="strows">${notes.slice().reverse().map((x, j) => `<div class="strow"><div style="flex:1;min-width:0"><b>${esc(x.title)} · ${Math.floor(x.t / 60)}:${String(x.t % 60).padStart(2, "0")}</b><div class="note">${esc(x.note)}</div><div class="note">${esc(styD(x.at))} · v${x.v}</div></div><button class="btn ghost" data-act="styNoteDel" data-k="${notes.length - 1 - j}">✕</button></div>`).join("")}</div>`;
  h += `<h2 class="sec">Extras</h2><p class="note">Recorded videos (Dec 5 to 9, an older cut than the films above) and the trailer.</p><div class="strows">${[...Array(12).keys()].map(c => `<div class="strow"><div style="flex:1;min-width:0"><b>${c === 11 ? "Play Store trailer" : c === 0 ? "The Proto-Molecule · recorded" : `Chapter ${c} · recorded`}</b></div><button class="btn ghost" data-act="fmNewPlay" data-k="${c}">▶</button></div>`).join("")}</div>`;
  return h; }
setTimeout(() => { try { if (typeof shBossLab === "function" && !STY.lab0) { STY.lab0 = shBossLab; shBossLab = labHub; }
  Object.assign(ACT, { labHubTab: d => { S.labHub = d.k; renderSheet(); }, styPlay: d => { if (!duelOwner()) return; styPlay(+d.k || 0, d.s === "1"); }, styStop: () => { styStop(); setTimeout(() => { try { openSheet({ type: "bosslab" }); } catch (e) {} }, 300); },
    styNext: () => styNext(), styNoteOpen: () => styNoteOpen(), styNoteX: () => { const n = $("#stynote"); if (n) n.remove(); },
    styNoteSave: d => { const Y = G.sty, it = Y && Y.L[Y.i]; styNoteSave(d.k, it ? it.id : "?", it ? it.t : "?"); },
    styNoteDel: d => { const a = S.labNotes || []; a.splice(+d.k, 1); S.labNotes = a; dirty(); renderSheet(); },
    styEdSet: d => { S.styEd = d.k === "cracked" ? "cracked" : "held"; dirty(); renderSheet(); } }); } catch (e) { console.warn(e); } }, 0);
document.head.insertAdjacentHTML("beforeend", `<style>
.labhubt{display:flex;gap:6px;margin:4px 0 10px;flex-wrap:wrap}.labhubt button{flex:1 1 auto;min-width:70px;padding:9px 10px;border-radius:10px;border:1px solid #2a3a50;background:#0c1420;color:#9fb3c8;font:600 14px inherit}.labhubt button.on{background:#17324d;color:#fff;border-color:#4d8fd6}
.stysum{border:1px solid #23364d;border-radius:12px;padding:10px 12px;background:#0b1320;margin-bottom:6px}.stysum p{margin:0 0 8px}.styrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px}.styrow .btn.on{border-color:#4d8fd6;color:#fff;background:#17324d}
.stygrp{margin:10px 0 4px}.stygh{display:flex;justify-content:space-between;gap:8px;align-items:baseline;padding:4px 2px;border-bottom:1px solid #1d2c3e;color:#cfe0f2}.stygh span{color:#7f93a8;font-size:12px;white-space:nowrap}
.styit{display:flex;gap:8px;align-items:center;padding:7px 2px;border-bottom:1px solid #121c29}.styit .sti{flex:1;min-width:0}.styit .sti b{font-weight:600;font-size:14px}.styit.seen .sti b{color:#9fb3c8}
.stc{display:flex;gap:6px;flex-wrap:wrap;margin-top:3px}.stc i{font-style:normal;font-size:11.5px;padding:1px 7px;border-radius:9px;background:#131f2e;color:#8ea4ba}.stc .cv{color:#8fe3a8}.stc .cm{color:#ffb4a6;background:#2a1414}.stc .cs{color:#c9b6ff}.stc .cw{color:#9fd0ff}.stc .cn{color:#ffd36b}
.styit .stb{display:flex;gap:4px}.styit .stb .btn{min-width:40px;padding:6px 8px}
#stycard{position:fixed;inset:0;z-index:100002;background:#000;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .6s ease;cursor:pointer}#stycard.on{opacity:1}
#stycard .stc-in{text-align:center;padding:0 24px;max-width:640px;display:flex;flex-direction:column;gap:8px}#stycard small{letter-spacing:.2em;text-transform:uppercase;color:#7f93a8;font-size:12px}#stycard b{color:#ffd36b;font-size:15px;letter-spacing:.06em}#stycard h3{margin:0;color:#e9f2ff;font-size:clamp(22px,6vw,34px);font-weight:600}#stycard span{color:#7f93a8;font-size:12.5px}
#stybar{position:fixed;z-index:100001;top:calc(env(safe-area-inset-top,0px) + 6px);left:calc(env(safe-area-inset-left,0px) + 8px);display:flex;align-items:center;gap:4px;max-width:calc(100vw - 120px);padding:3px 4px 3px 10px;border-radius:18px;background:rgba(6,12,20,.72);border:1px solid #23364d;color:#cfe0f2;font-size:12px}
#stybar span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}#stybar button{flex:0 0 auto;width:30px;height:30px;border-radius:15px;border:0;background:#13243a;color:#e9f2ff;font-size:14px}
#stynote{position:fixed;z-index:100003;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 48px);width:min(92vw,420px);background:#0b1320;border:1px solid #33506f;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;color:#e9f2ff}
#stynote textarea{width:100%;box-sizing:border-box;background:#060c14;color:#e9f2ff;border:1px solid #23364d;border-radius:8px;padding:8px;font:14px inherit;resize:vertical}#stynote div{display:flex;gap:8px;justify-content:flex-end}
</style>`);
