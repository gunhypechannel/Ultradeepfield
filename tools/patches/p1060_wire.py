"""v1060: the Omens, played (owner: "Build it all make it work well and make sense").
Every omen on the map is now something to do, not only something to read:
* Omen investigations: the map's omen button opens the Omen card. A scan probe (20 minutes) reads the omen up close: ◆15, the
  omen's meaning at once (not at the week's end), the omen's margin mark, and a scan counted for the whole galaxy.
* The Cube's count: the sixty marks round the Cube (Omen 4, The Count Begins) light five per omen. The galaxy can hold marks dark:
  each omen that enough commanders scan holds 1 or 2 of its marks back (server tally, story_act "om_<n>"). When the count breaks
  at the end of the prologue, every commander who read an omen claims a share for each mark the galaxy held.
* The margin marks: one per omen, twelve in all. A missed omen can be read from its echo (one echo scan a day, an hour each).
  All twelve open the hidden Thirteenth Record, the Omens frame and the title "Omen Seeker".
* Three omen choices join the story choices (Your chronicle, the galaxy's split): the fire at the Rim, the count, the answer.
  The count choice changes the galaxy: if most commanders broadcast it, omens are easier to hold.
* Alliance expeditions: after your scan, your alliance mounts an expedition on the omen (4 crews: you, every alliance
  commander who scanned it, and one bot ally every 8 hours). ◆25 and a Boost Pack.
* "Previously, in the Omens": a short recap for commanders back after 3+ days, and "The story so far" once for everyone.
* The finales (Shadow at the Wall, Crossed Signals, The Count Breaks) read the count and your choices.
* A push notification when the next omen appears (its first line as the cliffhanger) and when a scan probe is back;
  the count on the sign-in screen.
* The Cinematic Chronicle: "The Omens" recap film, released when the prologue ends (Chapter 1); the owner can preview it.
New lines are text only (no new voice) and are drafts for the owner's approval.
* GAME_V 1060."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1060;", s); assert k == 1

# the map's omen button shows the investigation's state and opens the Omen card
rep("""<i>📜</i></button>`; } /* v577 the week""", """<i>${omxBadge(j)}</i></button>`; } /* v577 the week""")
rep("""clearTimeout(G.omenT); G.omenT = setTimeout(() => { try { if (view === "galaxy" && !sheet && !battle) { if (!archLv(omArc(k))) archUnlock(omArc(k), 1, true); openSheet({ type: "archives", id: omArc(k) }); } } catch (e) {} }, 4200); }""",
    """clearTimeout(G.omenT); G.omenT = setTimeout(() => { try { if (view === "galaxy" && !sheet && !battle) { if (!archLv(omArc(k))) archUnlock(omArc(k), 1, true); openSheet({ type: "omen" }); } } catch (e) {} }, 2600); }""")
rep("advlog: shAdvLog, clog: shCLog,", "advlog: shAdvLog, omen: shOmen, clog: shCLog,")

# the recap film on the Cinematic Chronicle shelf
rep("""  { /* v1059 Lost Chronicles, Film 01 */""", """  { /* v1060 the Omens recap film */ let done = false; try { done = omenWk(T) >= OMEN_K.length; } catch (e) {}
    L.push({ k: "om", n: "The Omens · The Prologue", sub: "Twelve omens and the Cube's count", img: "art/arch/dev.webp", rt: "about 3 min", syn: "Every omen of the prologue, in order, and how far the count ran before it broke.", on: done || own, rel: done ? omStart(OMEN_K.length) : null, out: done ? `The count broke · ${omHeld(T).held} marks held` : own ? "Preview" : "", lock: "Releases when the prologue ends (Chapter 1)" }); }
  { /* v1059 Lost Chronicles, Film 01 */""")
rep("""if (k === "lc1t" || k === "lc1") return lc1Watch(k, d.e); try { closeSheet(); } catch (e) {} if (k === "pm") filmPlay("pm");""",
    """if (k === "lc1t" || k === "lc1") return lc1Watch(k, d.e); try { closeSheet(); } catch (e) {} if (k === "om") return omFilm(); if (k === "pm") filmPlay("pm");""")

JS = r"""/* ---------- v1060 the Omens, played: investigations, the Cube's count, the margin marks, choices, expeditions, recaps.
   Every omen on the map can be read up close with a scan probe. The galaxy's scans hold the Cube's count back, mark by mark. ---------- */
const OMX_SCAN = 20 * 60e3, OMX_ECHO = 60 * 60e3, OMX_COST = { m: 4000, c: 3000, g: 1500 }, OMX_CREW = 4, OMX_BOT = 8 * 3600e3, OMX_N = 12;
const omStart = j => ROT_SEA0 + (j < 4 ? j : j >= 4 * PRO ? OMEN_W() + j - 4 * PRO : 4 + Math.ceil((j - 4) * (OMEN_W() - 4) / (4 * PRO - 4))) * WEEK;
function omx() { const X = S.omx = S.omx || {}; X.c = X.c || {}; X.x = X.x || {}; X.at = X.at || {}; return X; }
const omxN = () => Object.keys((S && S.omx && S.omx.c) || {}).length;
const omTitle = j => { const E = ARCH[omArc(OMEN_K[j])]; return E ? E.t.replace(/^Omen \d+: /, "") : "Omen " + (j + 1); };
/* the count: five marks an omen, lit through its weeks; sixty when the prologue ends */
function omCount(T = now()) { const wi = omenWk(T); if (wi < 0) return 0; if (wi >= OMEN_K.length) return 60; const a = omStart(wi), b = omStart(wi + 1); return Math.min(60, wi * 5 + Math.floor(5 * clamp((T - a) / (b - a), 0, .999))); }
/* the count choice: if most commanders broadcast it, more of them go out to read the omens, and fewer scans hold a mark */
function omTell() { const t = G.storyT && G.storyT.omcount; if (G.mode === "online" && t && t._p >= 3) return (t.tell || 0) / t._p >= .5; return ((S && S.choices) || {}).omcount === "tell"; }
function omShare(j) { const X = omx(), me = X.c[j] === 1; if (G.mode === "online" && G.storyT) { const t = G.storyT["om_" + j], P = Math.max(4, G.storyAct || (((G.storyT.titans || {})._p) | 0)), n = Math.max(t ? t._p || 0 : 0, me ? 1 : 0); return { n, P, r: n / P }; } return { n: me ? 1 : 0, P: 1, r: me ? 1 : 0 }; }
function omHeldOf(j) { const lo = omTell() ? [.3, .1] : [.4, .15], r = omShare(j).r; return r >= lo[0] ? 2 : r >= lo[1] ? 1 : 0; }
function omHeld(T = now()) { const wi = Math.min(omenWk(T), OMEN_K.length); let held = 0; for (let j = 0; j < wi; j++) held += omHeldOf(j); const cur = wi >= 0 && wi < OMEN_K.length ? omHeldOf(wi) : 0; return { held: Math.min(held + cur, omCount(T)), done: held, cur }; }
function omBadge0() { const X = S && S.omx; if (!X) return "🔭"; const T = now(), wi = omenWk(T); if (X.sc) return T >= X.sc.e ? "✦" : "⏳"; return X.c[wi] ? "📜" : "🔭"; }
function omxBadge(j) { try { return omBadge0(); } catch (e) { return "📜"; } }
function omRing(lit, held) { const burn = Math.max(0, lit - held); let s = "";
  for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * Math.PI - Math.PI / 2, big = i % 5 === 0, r0 = big ? 37 : 40.5, r1 = 46.5, c = i < burn ? "var(--omg)" : i < lit ? "var(--omh)" : "var(--omd)";
    s += `<line x1="${(50 + Math.cos(a) * r0).toFixed(2)}" y1="${(50 + Math.sin(a) * r0).toFixed(2)}" x2="${(50 + Math.cos(a) * r1).toFixed(2)}" y2="${(50 + Math.sin(a) * r1).toFixed(2)}" stroke="${c}" stroke-width="${big ? 2.6 : 1.7}" stroke-linecap="round"/>`; }
  return `<svg class="omring" viewBox="0 0 100 100" role="img" aria-label="The Cube's count: ${burn} marks burning, ${held} held dark, of 60">${s}<rect x="42" y="38" width="16" height="16" fill="none" stroke="var(--omg)" stroke-width="1.1" opacity=".7" transform="rotate(45 50 46)"/><text x="50" y="66" text-anchor="middle" class="omrn">${burn}</text><text x="50" y="74" text-anchor="middle" class="omrs">of 60</text></svg>`; }
function omGlyph(j, on) { const P = [[22, 20], [50, 12], [78, 20], [14, 50], [50, 50], [86, 50], [22, 80], [50, 88], [78, 80]]; let h = hash("omglyph" + j) >>> 0, p = h % 9, d = "";
  for (let n = 0; n < 4; n++) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; let q = (h >>> 9) % 9; if (q === p) q = (q + 4) % 9; d += `M${P[p][0]} ${P[p][1]}L${P[q][0]} ${P[q][1]}`; p = q; }
  return `<svg viewBox="0 0 100 100" class="omgl${on ? " on" : ""}" aria-hidden="true"><path d="${d}" fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`; }
/* the alliance expedition on the omen you scanned last and haven't claimed */
function omxCrew() { const X = omx(), a = myAlly(); let j = -1; for (let i = OMEN_K.length - 1; i >= 0; i--) if (X.c[i] === 1 && !X.x[i]) { j = i; break; } if (j < 0) return null; if (!a) return { j, no: 1 };
  const t = (G.storyT || {})["om_" + j], hum = Math.max(1, (t && t[S.ally]) | 0), nb = (() => { try { return allyBots().length; } catch (e) { return 0; } })(), t0 = X.at[j] || Date.now(), bots = Math.min(nb, Math.max(0, Math.floor((Date.now() - t0) / OMX_BOT)));
  const crew = Math.min(OMX_CREW, hum + bots); return { j, hum, bots, nb, crew, next: crew < OMX_CREW && bots < nb ? t0 + (bots + 1) * OMX_BOT : 0 }; }
function omxEchoJ() { const X = omx(), wi = Math.min(omenWk(now()), OMEN_K.length); for (let j = 0; j < wi; j++) if (!X.c[j]) return j; return -1; }
const omxDay = () => Math.floor(now() / DAY);
function omLine(T = now()) { const wi = omenWk(T); if (wi < 0) return ""; if (wi >= OMEN_K.length) return "The Cube's count has broken. The Ten Seals have begun."; return `Omen ${wi + 1} of ${OMEN_K.length} is on the map · The Cube's count: ${omCount(T)} of 60`; }
window.udfOmenLine = () => { try { return omLine(); } catch (e) { return ""; } };

function shOmen() { const T = now(), wi = omenWk(T), X = omx(), on = wi >= 0 && wi < OMEN_K.length, k = on ? OMEN_K[wi] : null, E = k ? ARCH[omArc(k)] : null, lv = k ? archLv(omArc(k)) : 0;
  const hd = `<div class="hd"><div><div class="chapter">The Omens${on ? ` · Omen ${wi + 1} of ${OMEN_K.length}` : ""}</div><h2>${on ? esc(omTitle(wi)) : wi < 0 ? "Before the Omens" : "The Count Has Broken"}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  const out = [];
  if (on && E) out.push(`<section class="omxc omxhero"><div class="omxart" style="background-image:url('${E.img}')"></div><div class="omxtx"><p class="omxfr">${esc(lv ? E.frag : "A new omen is showing on the map.")}</p>${lv >= 2 ? `<p class="note">${esc(E.interp)}</p>` : `<p class="note">${X.c[wi] ? "" : "Its meaning opens in your Archives at the week's end, or now if you scan it."}</p>`}<button class="btn ghost" data-act="omxRec">📜 Open the record</button></div></section>`);
  /* the investigation */
  if (on) { const s = X.sc, mine = X.c[wi]; let b;
    if (s && s.live && s.j === wi) b = T >= s.e ? `<p>Your probe is back from the omen with its reading.</p><button class="btn amber wide" data-act="omxGet">✦ Collect the reading</button>` : `<p>Your probe is reading the omen up close. It's back in <b data-end="${s.e}">${ftime(s.e - T)}</b>.</p>${G.owner ? `<button class="btn ghost" data-act="omxSkip">⏩ Finish now (owner)</button>` : ""}`;
    else if (mine) b = `<p class="omxok">✓ You read this omen${mine === 2 ? " from its echo" : ""}. Its meaning is in your Archives${mine === 1 ? ", and your scan counts toward holding the count back" : ""}.</p>`;
    else if (s) b = `<p>Your probe is out on an echo scan. It's back in <b data-end="${s.e}">${ftime(s.e - T)}</b>, then it can read this omen.</p>`;
    else b = `<p>Send a scan probe to read the omen up close.</p><ul class="omxrw"><li><span class="shard">◆15</span></li><li>Its meaning now, not at the week's end</li><li>Margin mark ${wi + 1} of ${OMEN_K.length}</li><li>Your scan helps the galaxy hold the Cube's count back</li></ul><div class="omxcost">${costHTML(OMX_COST)} <span>· 20 minutes</span></div><button class="btn amber wide" data-act="omxScan">🔭 Launch a scan probe</button>`;
    out.push(`<section class="omxc"><h3>Investigate</h3>${b}</section>`); }
  /* the alliance expedition */
  { const C = omxCrew(); if (C) { let b;
    if (C.no) b = `<p class="note">You read ${esc(omTitle(C.j))}. Join an alliance and it can mount an expedition on every omen you scan: four crews, ◆25 and a Boost Pack.</p>`;
    else { const pip = Array.from({ length: OMX_CREW }, (_, i) => `<i class="${i < C.crew ? "on" : ""}"></i>`).join("");
      b = `<p>Your alliance is mounting an expedition on <b>${esc(omTitle(C.j))}</b>.</p><div class="omxpip">${pip}<span>${C.crew} of ${OMX_CREW} crews</span></div><p class="note">You${C.hum > 1 ? `, ${C.hum - 1} alliance commander${C.hum > 2 ? "s" : ""} who scanned it` : ""}${C.bots ? `, ${C.bots} bot all${C.bots > 1 ? "ies" : "y"}` : ""}. Every alliance commander who scans this omen joins at once${C.next ? `; the next bot ally joins in <b data-end="${C.next}">${ftime(C.next - Date.now())}</b>` : ""}.</p>${C.crew >= OMX_CREW ? `<button class="btn amber wide" data-act="omxExp">⚑ Claim the expedition · ◆25 and a Boost Pack</button>` : ""}`; }
    out.push(`<section class="omxc"><h3>Alliance expedition</h3>${b}</section>`); } }
  /* the Cube's count */
  { const lit = omCount(T), H = omHeld(T), sh = on ? omShare(wi) : null, tell = omTell(), live = G.mode === "online";
    let b = `<div class="omxcount">${omRing(lit, H.held)}<div><p><b>${lit} of 60</b> marks lit round the Cube${H.held ? `, <b class="omh">${H.held} held dark</b> by the galaxy` : ""}.</p>
      <p class="note">Five marks light with every omen. Each omen that enough commanders scan holds one or two of its marks dark${live ? "" : " (offline, your own scans hold them)"}. When the count breaks at the end of the prologue, every mark held is counted in the galaxy's favour.</p>
      ${on && live && sh ? `<p class="note">This omen: <b>${sh.n}</b> commander${sh.n === 1 ? "" : "s"} scanned it (${Math.round(sh.r * 100)}% of the galaxy). ${tell ? "Most commanders broadcast the count: " : ""}${Math.round((tell ? .1 : .15) * 100)}% holds one mark, ${Math.round((tell ? .3 : .4) * 100)}% holds two.</p>` : ""}</div></div>`;
    if (!on && wi >= 0) { const any = omxN() > 0, n = Math.min(60, 10 + 2 * H.held); b += X.share ? `<p class="omxok">✓ You claimed your share: ◆${X.share}.</p>` : any ? `<button class="btn amber wide" data-act="omxShare">✦ Claim your share · ◆${n}</button>` : `<p class="note">Read at least one omen (an echo counts) to claim a share.</p>`; }
    out.push(`<section class="omxc"><h3>The Cube's count</h3>${b}</section>`); }
  /* the margin marks */
  { const n = omxN(), ej = omxEchoJ(), s = X.sc; let b = `<div class="omxgl">${OMEN_K.map((_, j) => `<div title="Omen ${j + 1}">${omGlyph(j, !!X.c[j])}<small>${j + 1}</small></div>`).join("")}</div><p class="note">Every omen record carries one mark in its margin. ${n} of ${OMEN_K.length} read.${n < OMEN_K.length ? " All twelve open a hidden record, the Omens frame and the title “Omen Seeker”." : ""}</p>`;
    if (X.done) b += `<p class="omxok">✓ The Thirteenth Record is open in your Archives.</p>`;
    else if (ej >= 0) { if (s && !s.live && T >= s.e) b += `<button class="btn amber wide" data-act="omxGet">✦ Collect the echo of Omen ${s.j + 1}</button>`; else if (s && !s.live) b += `<p>Echo scan of Omen ${s.j + 1}: back in <b data-end="${s.e}">${ftime(s.e - T)}</b>.</p>${G.owner ? `<button class="btn ghost" data-act="omxSkip">⏩ Finish now (owner)</button>` : ""}`;
      else if (s) b += `<p class="note">Your probe is busy; echo scans wait for it.</p>`; else if (X.ed === omxDay()) b += `<p class="note">One echo scan a day. The next is ready tomorrow.</p>`;
      else b += `<p>Missed one? Read Omen ${ej + 1}, ${esc(omTitle(ej))}, from its echo: one hour, free, once a day.</p><button class="btn ghost wide" data-act="omxEcho">〰 Echo scan Omen ${ej + 1}</button>`; }
    out.push(`<section class="omxc"><h3>The margin marks</h3>${b}</section>`); }
  out.push(`<div class="omxbtn">${wi >= 1 ? `<button class="btn ghost" data-act="omxRecap">▶ Previously, in the Omens</button>` : ""}<button class="btn ghost" data-act="omxArch">📖 Your chronicle</button></div>`);
  return hd + `<div class="omx">${out.join("")}</div>`; }

function omxSay(l) { try { S.say = S.say || []; S.say.push(l); flushSay(); } catch (e) {} }
function omxDone() { const X = omx(); if (X.done || omxN() < OMEN_K.length) return; X.done = 1; dirty(); grantRw({ shards: 60 }, "The twelve margin marks"); try { cosGive("frame10", 1); } catch (e) {} S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes("Omen Seeker")) S.vpTitles.push("Omen Seeker");
  try { archUnlock("o_13", 2, true); } catch (e) {} celebrate({ k: "omx13", kick: "The margin marks", t: "The Thirteenth Record", art: "adv", s: "Twelve marks, read side by side. A hidden page opens in your Archives.", say: OMX_SAY.done, rw: "◆60, the Omens frame and the title “Omen Seeker”.", go: "Read it" }); }
const OMX_SAY = { scan: "The probe is back. I've put the omen's meaning in the Archives, Commander, and the galaxy knows one more of us looked.", echo: "An echo is fainter than the omen was, but the mark in its margin is still there.",
  exp: "The expedition's back. Four crews, one omen, and nobody lost. I'll take that.", done: "Twelve marks, Commander. Read together, they make one more page. Someone wanted it found." };
setTimeout(() => {
  ACT.omxRec = () => { const wi = omenWk(now()); if (wi < 0 || wi >= OMEN_K.length) return; openSheet({ type: "archives", id: omArc(OMEN_K[wi]) }); };
  ACT.omxArch = () => openSheet({ type: "archives" });
  ACT.omxOpen = () => openSheet({ type: "omen" });
  ACT.omxScan = () => { if (typeof canPlay === "function" && !canPlay()) return; const T = now(), wi = omenWk(T), X = omx(); if (wi < 0 || wi >= OMEN_K.length || X.c[wi]) return; if (X.sc) return toast("Your scan probe is already out.", "warn");
    advance(T); if (!pay(OMX_COST)) return toast(`A scan probe needs ${fmt(OMX_COST.m)} metal, ${fmt(OMX_COST.c)} crystal and ${fmt(OMX_COST.g)} gas.`, "warn");
    X.sc = { j: wi, e: T + OMX_SCAN, live: 1 }; dirty(); crumb("omen scan " + wi); toast(`🔭 Scan probe launched toward ${omTitle(wi)}. Back in 20 minutes.`, "win"); try { pushSync(true); } catch (e) {} renderSheet(); };
  ACT.omxEcho = () => { const X = omx(), j = omxEchoJ(); if (j < 0 || X.sc || X.ed === omxDay()) return; X.sc = { j, e: now() + OMX_ECHO, live: 0 }; X.ed = omxDay(); dirty(); toast(`〰 Echo scan of Omen ${j + 1} started. Back in an hour.`, "win"); try { pushSync(true); } catch (e) {} renderSheet(); };
  ACT.omxSkip = () => { const X = omx(); if (!G.owner || !X.sc) return; X.sc.e = now(); dirty(); renderSheet(); };
  ACT.omxGet = () => { const X = omx(), s = X.sc; if (!s || now() < s.e) return; X.sc = null; const j = s.j; if (X.c[j]) { dirty(); return renderSheet(); }
    X.c[j] = s.live ? 1 : 2; X.at[j] = Date.now(); X.last = Date.now(); dirty();
    try { archUnlock(omArc(OMEN_K[j]), 2, true); } catch (e) {}
    if (s.live) { grantRw({ shards: 15 }, "Omen scan"); try { if (window.udfStory && G.mode === "online") window.udfStory.act("om_" + j, S.ally || "", 1).then(() => storySync(true)).catch(() => {}); } catch (e) {} toast(`✦ ${omTitle(j)} read: ◆15, its meaning in your Archives, margin mark ${j + 1}.`, "win"); omxSay(OMX_SAY.scan); }
    else { grantRw({ shards: 5 }, "Omen echo"); toast(`〰 The echo of Omen ${j + 1} read: ◆5 and margin mark ${j + 1}.`, "win"); omxSay(OMX_SAY.echo); }
    omxDone(); renderSheet(); };
  ACT.omxExp = () => { const C = omxCrew(), X = omx(); if (!C || C.no || C.crew < OMX_CREW || X.x[C.j]) return; X.x[C.j] = 1; dirty(); grantRw({ shards: 25, item: "boost5" }, "Omen expedition"); toast(`⚑ Expedition on ${omTitle(C.j)} complete: ◆25 and a Boost Pack.`, "win"); omxSay(OMX_SAY.exp); renderSheet(); };
  ACT.omxShare = () => { const X = omx(); if (X.share || omenWk(now()) < OMEN_K.length || !omxN()) return; const n = Math.min(60, 10 + 2 * omHeld().held); X.share = n; dirty(); grantRw({ shards: n }, "The galaxy's share of the count"); toast(`✦ Your share of the count: ◆${n}.`, "win"); renderSheet(); };
  ACT.omxRecap = () => { try { closeSheet(); } catch (e) {} omRecap(0); };
}, 0);
/* a probe back while the card is open */
setInterval(() => { try { const X = S && S.omx; if (X && X.sc && now() >= X.sc.e && sheet && sheet.type === "omen" && !G.omxRen) { G.omxRen = 1; renderSheet(); } if (!(X && X.sc && now() >= X.sc.e)) G.omxRen = 0; } catch (e) {} }, 3000);

/* the hidden Thirteenth Record (draft lines for the owner's approval) */
ARCH.o_13 = { cat: "omens", t: "The Thirteenth Record: The Ones Who Looked", era: "The prologue", civ: "The Omens", loc: "The margins of the omen records", img: "art/celestial.jpg", th: "The prologue",
  frag: "Twelve omens, twelve marks in the margins. Read side by side, they are not a warning. They are a tally.",
  interp: "Every omen record carries one small mark in its margin, and the marks only make sense together: a count, kept in the Architects' hand, of the commanders who went out to read the signs. The Judge has been weighing the galaxy since the first omen. This page says you were counted among the ones who looked.",
  adv: "It wanted to see who would look, Commander. I'm glad we did.", enc: [], def: ["Commander, the twelve marks make a page. It's a tally, and we're on it."] };
{ const i = ARCH_ORD.indexOf("o_8"); if (i >= 0 && !ARCH_ORD.includes("o_13")) ARCH_ORD.splice(i + 1, 0, "o_13"); }

/* three omen choices, remembered by you and by the galaxy (drafts for the owner's approval) */
STORY_CH.push(
  { id: "omfire", t: "The Fire at the Rim", when: () => omxN() >= 1 && Date.now() - ((S.omx || {}).last || 0) > 10 * 60e3,
    beats: [{ img: "art/arch/lev.webp", kb: "in", chip: "A choice", txt: "On its way home, your scan probe drifted close to the fire along the Rim. It could go into the flames and send back one reading. It would not come back." },
      { adv: 1, line: "I'd like to know what's burning out there, Commander. I'd also like to keep our probe. Your call.", pose: "explain", choice: [["Send it in", "in", "◆20 and one reading", "The probe is lost."], ["Bring it home", "home", "◆10 and ⚡1", "The fire stays a mystery."]] }],
    out: { in: { rw: { shards: 20 }, lines: ["The reading came back hotter than any star. Then nothing. I logged every second of it."], rec: "Sent a probe into the fire at the Rim." },
      home: { rw: { shards: 10, boosts: 1 }, lines: ["It's home. Whatever is behind that fire, I'd rather it didn't learn the shape of our probes."], rec: "Brought a probe home from the fire at the Rim." } } },
  { id: "omcount", t: "The Count", when: () => (!!omx().c[3] || omxN() >= 4) && (S.choiceAt || {}).omfire && Date.now() - S.choiceAt.omfire > 864e5,
    beats: [{ img: "art/arch/dev.webp", kb: "up", chip: "A choice", txt: "Your Advisor has worked out how fast the marks round the Cube are lighting. She can broadcast it to every commander in the galaxy, or keep it between the two of you." },
      { adv: 1, line: "If everyone knows, more of them will go out and read the omens. Some of them will panic. I don't know which matters more.", pose: "cube", choice: [["Broadcast it", "tell", "◆15", "Everyone will know."], ["Keep it quiet", "quiet", "◆15", "Only we will know."]] }],
    out: { tell: { rw: { shards: 15 }, lines: ["It's out. Every relay in the galaxy is carrying it. If most commanders do the same, the omens get easier to hold."], rec: "Broadcast the Cube's count to the galaxy." },
      quiet: { rw: { shards: 15 }, lines: ["Just us, then. I'll keep counting, Commander. Someone has to."], rec: "Kept the Cube's count quiet." } } },
  { id: "omanswer", t: "The Answer", when: () => (!!omx().c[6] || omxN() >= 7) && (S.choiceAt || {}).omcount && Date.now() - S.choiceAt.omcount > 864e5,
    beats: [{ img: (ARCH.o_12 || {}).img || "art/arch/dev.webp", kb: "right", chip: "A choice", txt: "The signal nobody sent is still repeating. Your Advisor can trace the direction it comes from and mark it on the map, or let it fade." },
      { adv: 1, line: "If we mark it, we'll always know where to look. And whatever is there might know we looked.", pose: "point", choice: [["Mark the direction", "mark", "◆20", "Something may notice."], ["Let it fade", "fade", "◆20", "The trail goes cold."]] }],
    out: { mark: { rw: { shards: 20 }, lines: ["Marked. It's coming from past the charted stars, Commander. Further than anything we've ever reached."], rec: "Marked where the signal nobody sent came from." },
      fade: { rw: { shards: 20 }, lines: ["Gone. I'll still hear it in my sleep, if I ever sleep."], rec: "Let the signal nobody sent fade." } } });
;[["I'd like to know what's burning out there, Commander. I'd also like to keep our probe. Your call.", "playful"], ["The reading came back hotter than any star. Then nothing. I logged every second of it.", "grave"],
 ["It's home. Whatever is behind that fire, I'd rather it didn't learn the shape of our probes.", "calm"], ["If everyone knows, more of them will go out and read the omens. Some of them will panic. I don't know which matters more.", "grave"],
 ["It's out. Every relay in the galaxy is carrying it. If most commanders do the same, the omens get easier to hold.", "warm"], ["Just us, then. I'll keep counting, Commander. Someone has to.", "tender"],
 ["If we mark it, we'll always know where to look. And whatever is there might know we looked.", "grave"], ["Marked. It's coming from past the charted stars, Commander. Further than anything we've ever reached.", "awe"],
 ["Gone. I'll still hear it in my sleep, if I ever sleep.", "tender"], [OMX_SAY.scan, "warm"], [OMX_SAY.echo, "calm"], [OMX_SAY.exp, "playful"], [OMX_SAY.done, "awe"]].forEach(([l, m]) => { CIN_MOOD[l] = m; });

/* "Previously, in the Omens": back after three days or more, and once for everyone ("The story so far") */
function omRecap(mode) { const T = now(), wi = Math.min(omenWk(T), OMEN_K.length - 1); if (wi < 0) return; const a = Math.max(0, wi - 3), chip = mode === 2 ? "The story so far" : "Previously, in the Omens", B = [];
  for (let j = a; j <= wi; j++) { const E = ARCH[omArc(OMEN_K[j])]; if (!E) continue; B.push({ img: E.img, kb: ["in", "right", "up", "in"][j % 4], chip: j === a ? chip : `Omen ${j + 1}`, txt: `Omen ${j + 1}: ${omTitle(j)}. ${E.frag}`, who: j === a ? `Omen ${j + 1} of ${OMEN_K.length}` : "" }); }
  const X = omx(), lit = omCount(T), H = omHeld(T);
  B.push({ adv: 1, line: `The Cube's count stands at ${lit} of sixty, Commander${H.held ? `, and the galaxy is holding ${H.held} of them dark` : ""}. ${X.c[wi] ? "We've read this week's omen. The next one won't wait." : "There's a new omen on the map. If we send a probe, we can read it ourselves."}` });
  G.storyBusy = 1; cinema(B, { onSkip: () => { G.storyBusy = 0; } }, () => { G.storyBusy = 0; }); }
function omRecapTick() { try { if (!S || !G.ready || !S.intro || battle || sheet || advLines || G.cineOn || G.storyBusy || $("#celeb") || $("#adv") || (S.tut && S.tut.k !== "done") || G.mode === "connecting" || $("#udfAuth")) return;
    if (!G.omRcAt) G.omRcAt = performance.now() + 75000; if (performance.now() < G.omRcAt) return;
    const wi = omenWk(now()); if (wi < 1 || wi >= OMEN_K.length) return; const X = omx();
    if (X.rc == null) { X.rc = wi; dirty(); omRecap(2); return; }
    if ((G.awayMs || 0) >= 3 * 864e5 && X.rc < wi) { X.rc = wi; dirty(); omRecap(1); } } catch (e) {} }
setInterval(omRecapTick, 20000);

/* the recap film (the Cinematic Chronicle) */
function omFilm() { const T = now(), B = [{ img: "art/arch/dev.webp", kb: "in", chip: "The Cinematic Chronicle", txt: "The Omens. Twelve signs, and a count round the Cube." }];
  OMEN_K.forEach((k, j) => { const E = ARCH[omArc(k)]; if (!E) return; B.push({ img: E.img, kb: ["in", "right", "up", "in"][j % 4], chip: `Omen ${j + 1} of ${OMEN_K.length}`, txt: `${omTitle(j)}. ${E.frag}` }); if (E.enc && E.enc[0]) B.push({ adv: 1, line: E.enc[0] }); });
  const J = ARCH.l_judge, H = omHeld(T); if (J) B.push({ img: J.img, kb: "up", chip: "The count breaks", txt: J.frag });
  B.push({ chip: "This server", txt: `The count ran to sixty. The galaxy held ${H.held} of its marks dark.`, t: 4200 });
  cinema(B, {}, () => {}); }

/* the finales read the count and your choices (draft lines for the owner's approval) */
function omFinLine(k, st) { const T = now(), lit = omCount(T), H = omHeld(T), c = (S && S.choices) || {};
  if ((k === "om1" && st === "embers") || (k === "om3" && st === "voices") || (k === "om2" && st === "stir")) return `The Cube's count stands at ${lit} of sixty, Commander. ${H.held ? `The galaxy is holding ${H.held} of them dark.` : "Nothing is holding it back yet."}`;
  if (k === "om3" && st === "answer" && c.omanswer === "mark") return "Commander, that answer came from the direction we marked. The same place.";
  if (k === "om2" && st === "judge") { const h = H.held, a = h >= 12 ? `We held ${h} marks dark, Commander. The count still broke, but it broke late, and every commander who read an omen bought that time.` : h > 0 ? `The galaxy held ${h} marks dark. Not enough to stop the count. Maybe nothing was.` : "No one held the count back, Commander. Next time, we read the signs together.";
    return a + (c.omcount === "tell" ? " We told everyone what was coming. They came." : ""); }
  return null; }
{ const f0 = finSay; finSay = function (F) { f0(F); try { if (!F || !/^om[123]$/.test(F.k)) return; if (F.si === 0 && F.e > 10 * 60e3 && !F.sim) return; const st = FIN_EV[F.k].st[F.si][1], id = "omx" + F.s0 + F.k + st; G.finSaid = G.finSaid || {}; if (G.finSaid[id]) return; G.finSaid[id] = 1;
    const L = omFinLine(F.k, st); if (L) setTimeout(() => { try { sbSay(L); } catch (e) {} }, 9000); } catch (e) {} }; }

/* push: the next omen (its first line is the cliffhanger) and the probe coming home */
{ const p0 = pushItems; pushItems = function () { const out = p0(); try { const T = now(), X = S && S.omx, ok = at => at > T + 30000 && at < T + 29 * 864e5;
    if (X && X.sc && ok(X.sc.e)) out.push({ tag: "omscan", at: Math.round(X.sc.e), title: X.sc.live ? "Omen scan complete" : "Echo scan complete", body: `Your probe is back from ${X.sc.live ? omTitle(X.sc.j) : "the echo of Omen " + (X.sc.j + 1)}. Collect the reading.` });
    const wi = omenWk(T); if (wi >= -1 && wi + 1 < OMEN_K.length) { const at = omStart(wi + 1), E = ARCH[omArc(OMEN_K[wi + 1])]; if (ok(at)) out.push({ tag: "omen", at: Math.round(at), title: `Omen ${wi + 2} of ${OMEN_K.length} has appeared`, body: (E && E.enc && E.enc[0]) || "A new omen is on the map." }); } } catch (e) {}
  return out.sort((a, b) => a.at - b.at).slice(0, 40); }; }

/* the Archives' story panel links to the Omen card */
{ const s0 = storyPanel; storyPanel = function () { const h = s0(); try { const wi = omenWk(now()); if (wi < 0) return h; return h.replace('<h3 class="chrh">Your chronicle</h3>', `<button class="btn ghost wide omxlink" data-act="omxOpen">☾ The Omens · the Cube's count ${omCount()} of 60 · margin marks ${omxN()} of ${OMEN_K.length}</button><h3 class="chrh">Your chronicle</h3>`); } catch (e) { return h; } }; }
"""
# the galaxy's active commanders this week (story_active), for the count's thresholds; a daily "seen" mark
rep("""su.tally().then(t => { G.storyT = t || {}; strainCheck(); }).catch(() => {}); }""",
    """su.tally().then(t => { G.storyT = t || {}; strainCheck(); }).catch(() => {}); try { if (su.active) su.active().then(n => { G.storyAct = n | 0; }).catch(() => {}); const dk = Math.floor(T / 864e5); if (S.seenAct !== dk) { S.seenAct = dk; dirty(); su.act("seen", "", 0).catch(() => {}); } } catch (e) {} }""")
anchor = "/* ---------- v1028 the Cinematic Chronicle shelf"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)

CSS = """<style>/* v1060 the Omen card */
:root { --omg: #5dff6a; --omh: #ffd36b; --omd: rgba(160, 190, 230, .2); }
.omx { display: grid; gap: 12px; padding: 4px 0 8px; }
.omxc { background: rgba(143, 176, 224, .07); border: 1px solid rgba(143, 176, 224, .22); border-radius: 14px; padding: 12px 14px; display: grid; gap: 8px; min-width: 0; }
.omxc h3 { margin: 0; font-size: .78rem; letter-spacing: .14em; text-transform: uppercase; color: #8fb0e0; }
.omxc p { margin: 0; }
.omxhero { grid-template-columns: minmax(0, 120px) minmax(0, 1fr); align-items: start; }
.omxart { aspect-ratio: 3 / 4; border-radius: 10px; background: #0b1020 center / cover no-repeat; max-width: 100%; }
.omxtx { display: grid; gap: 8px; min-width: 0; } .omxtx .btn { justify-self: start; }
.omxfr { font-style: italic; color: #dfe9ff; }
.omxrw { margin: 0; padding-left: 18px; display: grid; gap: 3px; color: #cfe0ff; font-size: .92rem; }
.omxcost { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: .9rem; } .omxcost span { opacity: .7; }
.omxok { color: #8dffb0; }
.omxpip { display: flex; align-items: center; gap: 6px; } .omxpip i { width: 22px; height: 8px; border-radius: 4px; background: rgba(160, 190, 230, .2); } .omxpip i.on { background: #ffd36b; box-shadow: 0 0 8px #ffd36b88; } .omxpip span { margin-left: 6px; font-size: .85rem; opacity: .8; }
.omxcount { display: grid; grid-template-columns: 116px minmax(0, 1fr); gap: 12px; align-items: center; } .omxcount > div { display: grid; gap: 6px; min-width: 0; }
.omring { width: 116px; height: 116px; filter: drop-shadow(0 0 6px rgba(93, 255, 106, .25)); } .omrn { fill: #eaffef; font: 700 15px system-ui, sans-serif; } .omrs { fill: #9fb4d0; font: 6px system-ui, sans-serif; letter-spacing: .5px; }
b.omh { color: #ffd36b; }
.omxgl { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; } .omxgl > div { display: grid; justify-items: center; gap: 2px; } .omxgl small { font-size: .7rem; opacity: .6; }
.omgl { width: 100%; max-width: 44px; aspect-ratio: 1; stroke: rgba(160, 190, 230, .22); } .omgl.on { stroke: #ffd36b; filter: drop-shadow(0 0 4px #ffd36b99); }
.omxbtn { display: flex; flex-wrap: wrap; gap: 8px; }
.omxlink { margin: 10px 0 4px; }
@media (max-width: 420px) { .omxhero { grid-template-columns: minmax(0, 88px) minmax(0, 1fr); } .omxcount { grid-template-columns: 92px minmax(0, 1fr); } .omring { width: 92px; height: 92px; } }
</style></head>"""
i = s.index("</head>"); s = s[:i] + CSS + s[i + 7:]
open(p, "w", encoding="utf-8").write(s)
print("ok")
