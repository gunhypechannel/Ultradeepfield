/* ---------- v1233 THE OMEN INVESTIGATION BOARD (the Archives, id "om:board" and "om:board:<j>")
   Everything here is already written: each omen's five pieces of evidence are its own record's encounter line, fragment, the Advisor's
   thought, its meaning and its fade line. The season questions are owner-approved (2026-12-17). Nothing new is said about the story. ---------- */
const OMB_SEA = [["Season of Omens", "What is moving outside the wall?", "143,176,224"], ["Season of the Signal", "Who is calling, and who answered?", "95,232,208"], ["Season of the Countdown", "What happens when the count runs out?", "255,207,106"]];
const OMB_WARD = ["lev", "brd", "krk", "wym", "aex", "vae", "khz", "med"], OMB_VOICE = ["abyss", "seal", "sig", "wym"];
const ombSea = j => clamp(Math.floor((omStart(j) - VP_BASE) / VP_LEN), 0, 2);
const ombDay = t => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric", timeZone: "UTC" }); /* the calendar is kept in UTC: an omen arrives on Monday 00:00 UTC */
const ombFin = si => finWinOf(["om1", "om3", "om2"][si], 0)[0];
/* the five pieces of evidence: [name, found, the record's words, how to find it] */
function ombEv(j, T = now()) { const wi = omenWk(T), k = omArc(OMEN_K[j]), E = ARCH[k] || {}, lv = archLv(k), X = omx();
  return [["The sighting", wi >= j, (E.enc || [])[0] || "", `Appears on the map ${ombDay(omStart(j))}`],
    ["The fragment", lv >= 1, E.frag || "", "Fly to the omen from its band, or open its page"],
    ["The Advisor's reading", !!X.c[j], E.adv || "", "Send a scan probe to read it up close"],
    ["What it means", lv >= 2, E.interp || "", "Comes in when its week ends, or with a scan"],
    ["How it faded", wi > j, (E.def || [])[0] || "", "Comes in when the next omen appears"]]; }
const ombN = (j, T) => ombEv(j, T).filter(e => e[1]).length;
/* where the story is, and what you can do next */
function ombNext(T = now()) { const wi = omenWk(T), X = omx(), N = OMEN_K.length;
  if (wi < 0) return ["The first omen appears soon.", null];
  if (wi >= N) return ["The count has broken. Every omen is in the record.", null];
  const s = X.sc; if (s && s.live && s.j === wi) return T >= s.e ? ["Your probe is back. Collect its reading.", "omenGo"] : [`Your probe is reading Omen ${wi + 1}. Back in ${ftime(s.e - T)}.`, null];
  if (!X.c[wi]) return [`Send a scan probe to Omen ${wi + 1}, ${omTitle(wi)}.`, "omenGo"];
  for (const c of [100, 102, 101]) { const q = "q_" + c; if (ARCH[q] && archLv(q) >= 2 && !((S.archR || {})[q] >= 2)) return [`Read the new Architect Log, “${ARCH[q].t}”.`, "log:" + q]; }
  const nx = wi + 1 < N ? omStart(wi + 1) : null; return [nx ? `Omen ${wi + 2} appears in ${ftime(nx - T)}.` : "The last omen is on the map. The count is nearly full.", null]; }
function ombProg(T = now()) { const wi = omenWk(T), N = OMEN_K.length; let ev = 0; for (let j = 0; j < N; j++) ev += ombN(j, T); const [txt, act] = ombNext(T);
  const btn = act === "omenGo" ? `<button class="btn amber sm" data-act="omenGo" data-k="${OMEN_K[wi]}">Go to the omen</button>` : act && act.startsWith("log:") ? `<button class="btn ghost sm" data-act="archEntry" data-id="${act.slice(4)}">Read it</button>` : "";
  return `<div class="ombprog"><div class="ombpt"><b>${wi < 0 ? "Before the Omens" : wi >= N ? "All twelve omens" : `Omen ${wi + 1} of ${N}`}</b><span>${ev} of ${N * 5} pieces of evidence</span></div><div class="ombbar"><i style="width:${(ev / (N * 5) * 100).toFixed(1)}%"></i></div><p>${esc(txt)}</p>${btn}</div>`; }
/* the connections, drawn: the Cube in the middle, the twelve omens round it in the order they came */
function ombMap(T = now()) { const wi = omenWk(T), N = OMEN_K.length, C = 150, R = 104, pos = j => { const a = -Math.PI / 2 + j / N * TAU; return [C + Math.cos(a) * R, C + Math.sin(a) * R]; };
  const crossed = T >= ombFin(1), jv = judgeShow(T), ln = [], nd = [];
  for (let j = 0; j < N; j++) { const k = OMEN_K[j], [x, y] = pos(j), seen = wi >= j, col = OMB_SEA[ombSea(j)][2];
    const tie = k === "cube" ? seen : OMB_VOICE.includes(k) && k !== "wym" ? crossed && seen : k === "wym" ? crossed : k === "khz" ? seen && !!omx().c[j] || archLv(omArc(k)) >= 2 : false;
    if (tie) ln.push(`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${C}" y2="${C}" stroke="rgba(${col},.55)" stroke-width="1.4"/>`);
    nd.push(`<g class="ombn${seen ? " on" : ""}${j === wi ? " now" : ""}" data-act="ombOm" data-j="${j}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${j === wi ? 13 : 11}" fill="${seen ? `rgba(${col},.22)` : "rgba(20,28,40,.8)"}" stroke="rgba(${col},${seen ? .95 : .35})" stroke-width="${j === wi ? 2 : 1.2}"/><text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle">${j + 1}</text></g>`); }
  const judge = jv > 0 ? `<path d="M ${C - 140} ${C - 6} A 140 140 0 0 1 ${C + 140} ${C - 6}" fill="none" stroke="rgba(215,255,225,${(.25 + .5 * jv).toFixed(2)})" stroke-width="1" stroke-dasharray="3 5"/><text x="${C}" y="10" text-anchor="middle" class="ombjt">The Judge watches</text>` : "";
  return `<svg class="ombsvg" viewBox="0 0 300 300" role="img" aria-label="How the omens connect">${judge}${ln.join("")}<rect x="${C - 15}" y="${C - 15}" width="30" height="30" rx="3" fill="rgba(93,255,106,.14)" stroke="rgba(93,255,106,.8)" transform="rotate(45 ${C} ${C})"/><text x="${C}" y="${C + 4}" text-anchor="middle" class="ombct">Cube</text>${nd.join("")}</svg>
  <ul class="omblg"><li><i style="--c:93,255,106"></i>A line to the Cube: a connection the record has shown</li>${crossed ? `<li>Four voices crossed above the Cube (Crossed Signals)</li>` : ""}${jv > 0 ? `<li>The giant at the edge of the galaxy watches every omen</li>` : ""}</ul>`; }
/* what each omen is tied to, only once the game itself has shown it */
function ombTies(j, T = now()) { const k = OMEN_K[j], L = [];
  if (OMB_WARD.includes(k) && omenWk(T) >= 11) L.push("One of the eight Wardens stirring");
  if (k === "cube") L.push("Starts the Cube's count: five marks for every omen, sixty in all");
  if (OMB_VOICE.includes(k) && T >= ombFin(1)) L.push("One of the four voices that crossed above the Cube");
  if (k === "khz" && (omx().c[j] || archLv(omArc(k)) >= 2)) L.push("Its glyphs keep the same countdown as the Cube");
  if (judgeShow(T) > 0 && omenWk(T) >= j) L.push("The Judge opened another eye");
  return L; }
function ombTile(j, T) { const wi = omenWk(T), k = OMEN_K[j], E = ARCH[omArc(k)] || {}, seen = wi >= j, n = ombN(j, T);
  const st = !seen ? `Season ${ombSea(j) + 1} · ${ombDay(omStart(j))}` : j === wi ? "On the map now" : n >= 5 ? "Fully read" : "Faded";
  return `<button class="ombt${seen ? "" : " lock"}${j === wi ? " now" : ""}" data-act="ombOm" data-j="${j}" style="--c:${OMB_SEA[ombSea(j)][2]}">${seen && E.img ? `<span class="ombi" style="background-image:url('${E.img}')"></span>` : `<span class="ombi ombi0">☾</span>`}<span class="ombtt"><small>Omen ${j + 1}</small><b>${seen ? esc(omTitle(j)) : "Not yet seen"}</b><em>${st}</em><span class="ombdots">${[0, 1, 2, 3, 4].map(i => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</span></span></button>`; }
function ombTimeline(T) { const wi = omenWk(T), R = [];
  OMEN_K.forEach((k, j) => R.push([omStart(j), wi >= j, `Omen ${j + 1}${wi >= j ? ` · ${omTitle(j)}` : ""}`, omx().at && omx().at[j] ? `you read it ${ombDay(omx().at[j])}` : ""]));
  ["om1", "om3", "om2"].forEach(f => { const w = finWinOf(f, 0); R.push([w[0], T >= w[0], `Finale · ${FIN_EV[f].n}`, T >= w[2] ? "witnessed" : T >= w[0] ? "happening now" : "", 1]); });
  R.sort((a, b) => a[0] - b[0]);
  return `<ol class="ombtl">${R.map(([t, on, l, n, fin]) => `<li class="${on ? "on" : ""}${fin ? " fin" : ""}"><span>${ombDay(t)}</span><b>${esc(l)}</b>${n ? `<small>${esc(n)}</small>` : ""}</li>`).join("")}</ol>`; }
function ombHTML(id) { const T = now(), wi = omenWk(T), m = /^om:board:(\d+)$/.exec(id);
  if (m) return ombOmHTML(+m[1], T);
  const hd = `<div class="hd archd"><div style="flex:1;min-width:0"><div class="chapter" style="color:#e2c48a">The Omens</div><h2>The Omen Investigation</h2><p class="note">Twelve signs before the Ten Seals. What we have seen, what it means, and what we still don't know.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  const seas = OMB_SEA.map(([nm, q, col], si) => { const js = OMEN_K.map((k, j) => j).filter(j => ombSea(j) === si), f = ombFin(si), fn = FIN_EV[["om1", "om3", "om2"][si]].n;
    return `<section class="ombsea" style="--c:${col}"><div class="ombsh"><h3>${esc(nm)}</h3><span>${esc(T >= f ? `${fn} · ${ombDay(f)}` : `Ends with ${fn} · ${ombDay(f)}`)}</span></div><p class="ombq"><b>Still unanswered:</b> ${esc(q)}</p><div class="ombgrid">${js.map(j => ombTile(j, T)).join("")}</div></section>`; }).join("");
  return hd + ombProg(T) + `<div class="ombrow"><button class="btn ghost sm" data-act="ombRecap">▶ Previously in the Omens</button></div>` + seas
    + `<h3 class="ombh">How it connects</h3>${ombMap(T)}<h3 class="ombh">Timeline</h3>${ombTimeline(T)}`; }
function ombOmHTML(j, T) { const wi = omenWk(T), k = OMEN_K[j], ak = omArc(k), E = ARCH[ak] || {}, seen = wi >= j, si = ombSea(j);
  const hd = `<div class="hd archd"><div style="flex:1;min-width:0"><div class="chapter" style="color:rgb(${OMB_SEA[si][2]})">Omen ${j + 1} of ${OMEN_K.length} · ${esc(OMB_SEA[si][0])}</div><h2>${seen ? esc(omTitle(j)) : "Not yet seen"}</h2><p class="note">${seen ? `${esc(E.era || "")} · ${esc(E.loc || "")}` : `Appears ${ombDay(omStart(j))}`}</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  if (!seen) return hd + `<p class="note">Nothing is known about this omen yet. It appears on the map ${ombDay(omStart(j))}.</p>`;
  const ev = ombEv(j, T), ties = ombTies(j, T), cyc = [100, 102, 101][si], D = STORY[cyc], heard = D ? D.chr.filter((x, i) => (S.story || {})[si + ":chr" + i]) : [], lg = "q_" + cyc;
  return hd + (E.img ? `<div class="ombhero" style="background-image:url('${E.img}')"></div>` : "")
    + `<h3 class="ombh">Evidence · ${ev.filter(e => e[1]).length} of 5</h3><div class="ombev">${ev.map(([n, ok, txt, how]) => `<div class="ombe${ok ? " on" : ""}"><small>${esc(n)}</small>${ok ? `<p>${esc(txt)}</p>` : `<p class="ombhow">${esc(how)}</p>`}</div>`).join("")}</div>`
    + (ties.length ? `<h3 class="ombh">Known connections</h3><ul class="ombties">${ties.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : "")
    + `<h3 class="ombh">Still unanswered</h3><p class="ombq">${esc(OMB_SEA[si][1])}</p>`
    + (heard.length || archLv(lg) ? `<h3 class="ombh">This season's transmissions</h3>${heard.map(([w, l]) => `<div class="ombtx"><b>📡 ${esc(w)}</b><p>${esc(l)}</p></div>`).join("")}${archLv(lg) && ARCH[lg] ? `<button class="btn ghost sm" data-act="archEntry" data-id="${lg}">📜 Architect Log · ${esc(ARCH[lg].t)}</button>` : ""}` : "")
    + `<div class="ombrow">${archLv(ak) ? `<button class="btn ghost sm" data-act="archEntry" data-id="${ak}">Open the full record</button>` : ""}${j === wi ? `<button class="btn amber sm" data-act="omenGo" data-k="${k}">Show it on the map</button>` : ""}</div>`; }
const ombLink = () => { try { const T = now(), wi = omenWk(T), N = OMEN_K.length; let ev = 0; for (let j = 0; j < N; j++) ev += ombN(j, T); return `<button class="eolink omblink" data-act="ombOpen"><span class="eot"><b>☾ The Omen Investigation</b><small>${wi < 0 ? "Before the Omens" : wi >= N ? "All twelve omens" : `Omen ${wi + 1} of ${N}`} · ${ev} of ${N * 5} pieces of evidence</small></span><i>›</i></button>`; } catch (e) { return ""; } };
{ const b = shArch; shArch = function () { const id = sheet && sheet.id; if (typeof id === "string" && id.startsWith("om:board")) return ombHTML(id); return b.apply(this, arguments); }; }
setTimeout(() => { try { Object.assign(ACT, { ombOpen: () => openSheet({ type: "archives", id: "om:board" }), ombOm: d => openSheet({ type: "archives", id: "om:board:" + d.j }), ombRecap: () => { closeSheet(); setTimeout(() => { try { omRecap(1); } catch (e) {} }, 350); } }); } catch (e) {} }, 0);
document.head.insertAdjacentHTML("beforeend", `<style>
.ombprog{border:1px solid #e2c48a55;border-radius:14px;padding:12px 14px;margin:6px 0 10px;background:linear-gradient(135deg,#1c1710cc,#0e1320cc)}
.ombpt{display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}.ombpt b{color:#e2c48a;font-size:16px}.ombpt span{font-size:12px;opacity:.8}
.ombbar{height:6px;border-radius:3px;background:#ffffff14;margin:8px 0;overflow:hidden}.ombbar i{display:block;height:100%;background:linear-gradient(90deg,#8fb0e0,#5fe8d0,#ffcf6a)}
.ombprog p{margin:4px 0 8px;font-size:14px}.ombrow{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
.ombsea{margin:14px 0;padding:10px 12px;border-radius:14px;border:1px solid rgba(var(--c),.35);background:linear-gradient(180deg,rgba(var(--c),.08),transparent)}
.ombsh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}.ombsh h3{margin:0;color:rgb(var(--c));font-size:16px;letter-spacing:.04em}.ombsh span{font-size:12px;opacity:.75}
.ombq{font-size:13px;opacity:.9;margin:6px 0 10px}.ombq b{color:#e2c48a;font-weight:600}
.ombgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.ombt{display:flex;gap:8px;align-items:center;text-align:left;padding:8px;border-radius:12px;border:1px solid rgba(var(--c),.4);background:#0b1220cc;color:#e8f0ff;cursor:pointer;min-width:0}
.ombt.now{border-color:rgb(var(--c));box-shadow:0 0 0 1px rgba(var(--c),.5) inset}.ombt.lock{opacity:.6}
.ombi{flex:none;width:44px;height:44px;border-radius:9px;background-size:cover;background-position:center;border:1px solid rgba(var(--c),.4)}.ombi0{display:grid;place-items:center;color:rgba(var(--c),.8);font-size:20px;background:#121a28}
.ombtt{min-width:0;display:flex;flex-direction:column}.ombtt small{font-size:10.5px;letter-spacing:.08em;opacity:.7;text-transform:uppercase}.ombtt b{font-size:13.5px;line-height:1.2;overflow:hidden;text-overflow:ellipsis}.ombtt em{font-style:normal;font-size:11.5px;opacity:.75}
.ombdots{display:flex;gap:3px;margin-top:4px}.ombdots i{width:7px;height:7px;border-radius:50%;border:1px solid rgba(var(--c),.6)}.ombdots i.on{background:rgb(var(--c))}
.ombh{margin:16px 0 8px;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:#e2c48a}
.ombsvg{display:block;width:min(100%,340px);margin:0 auto}.ombsvg text{fill:#dfe8f5;font-size:10px;font-family:var(--f-display,sans-serif)}.ombsvg .ombct{fill:#9dffa8;font-size:9px}.ombsvg .ombjt{fill:#cfeee0;font-size:9px;letter-spacing:.08em}
.ombsvg .ombn{cursor:pointer}.ombsvg .ombn:not(.on) text{fill:#6f7c90}
.omblg{list-style:none;padding:0;margin:6px 0;font-size:12px;opacity:.85}.omblg li{margin:3px 0}.omblg i{display:inline-block;width:14px;height:2px;background:rgb(var(--c));vertical-align:middle;margin-right:6px}
.ombtl{list-style:none;padding:0;margin:0;border-left:2px solid #ffffff1c}.ombtl li{position:relative;padding:4px 0 8px 14px;opacity:.55;font-size:13px}.ombtl li.on{opacity:1}
.ombtl li::before{content:"";position:absolute;left:-6px;top:9px;width:10px;height:10px;border-radius:50%;background:#1a2232;border:1px solid #8fb0e0}.ombtl li.on::before{background:#8fb0e0}.ombtl li.fin::before{border-radius:2px;transform:rotate(45deg);border-color:#e2c48a}.ombtl li.fin.on::before{background:#e2c48a}
.ombtl span{display:inline-block;min-width:54px;opacity:.7;font-size:12px}.ombtl small{display:block;margin-left:54px;opacity:.7;font-size:11.5px}
.ombhero{height:150px;border-radius:14px;background-size:cover;background-position:center;margin:4px 0 6px;border:1px solid #e2c48a33}
.ombev{display:grid;gap:8px}.ombe{padding:10px 12px;border-radius:12px;border:1px solid #ffffff1a;background:#0b1220aa}.ombe.on{border-color:#e2c48a55;background:linear-gradient(135deg,#1b1610cc,#0b1220cc)}
.ombe small{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#e2c48a}.ombe p{margin:4px 0 0;font-size:14px;line-height:1.45}.ombe .ombhow{opacity:.6;font-style:italic}
.ombties{margin:0;padding-left:18px;font-size:14px}.ombties li{margin:3px 0}
.ombtx{padding:8px 12px;border-left:2px solid #5fe8d0;margin:6px 0;background:#0b1a1caa;border-radius:0 10px 10px 0}.ombtx b{font-size:12.5px;color:#9ff3e4}.ombtx p{margin:3px 0 0;font-size:13.5px}
</style>`);
