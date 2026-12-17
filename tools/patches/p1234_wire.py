"""v1234 THE OMENS, PHASE C: taking part.
1. Tracing the voices (Season 2): a scan of one of the four voices (the Abyss, the Five Lights, the red Signal, the guttering halo) draws its
   line toward the Cube on your Board straight away (before Crossed Signals only you see your own lines); the Season 2 section shows each
   voice: traced by you, and how much of the galaxy has read it (the shared scan counts that already hold the count back).
2. Holding marks made visible: every season section shows how many of its omens' marks the galaxy holds dark (omHeldOf).
3. Investigator's seals: read every omen of a season (scan or echo scan) and its seal is claimable on the Board: ◆20, earn-only.
4. The title "Witness of the Count" (owner-approved name): every one of the twelve omens read before the Count Breaks begins.
5. The next-action line now also points at a claimable seal and at a missed omen's free daily echo scan."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1234;", s); assert k == 1
# 1 the voices' lines: your own scan draws it; after Crossed Signals everyone's are drawn
rep('const tie = k === "cube" ? seen : OMB_VOICE.includes(k) && k !== "wym" ? crossed && seen : k === "wym" ? crossed : k === "khz" ? seen && !!omx().c[j] || archLv(omArc(k)) >= 2 : false;',
    'const tie = k === "cube" ? seen : OMB_VOICE.includes(k) ? seen && (crossed || !!omx().c[j]) : k === "khz" ? seen && !!omx().c[j] || archLv(omArc(k)) >= 2 : false; /* v1234 a scan traces a voice */')
rep('<ul class="omblg"><li><i style="--c:93,255,106"></i>A line to the Cube: a connection the record has shown</li>',
    '<ul class="omblg"><li><i style="--c:93,255,106"></i>A line to the Cube: a connection the record has shown, or a voice you traced with a scan</li>')
rep('["The Advisor\'s reading", !!X.c[j], E.adv || "", "Send a scan probe to read it up close"],',
    '["The Advisor\'s reading", !!X.c[j], E.adv || "", wi > j ? "Read it from its echo: a free scan once a day, on the omen page" : "Send a scan probe to read it up close"],')
# 2-3 season sections: voices traced, marks held dark, the seal
rep('<p class="ombq"><b>Still unanswered:</b> ${esc(q)}</p><div class="ombgrid">${js.map(j => ombTile(j, T)).join("")}</div></section>`; }).join("");',
    '<p class="ombq"><b>Still unanswered:</b> ${esc(q)}</p>${ombSeal(si, js, T)}<div class="ombgrid">${js.map(j => ombTile(j, T)).join("")}</div>${ombSeaFoot(si, js, T)}</section>`; }).join("");')
rep('const ombLink = () => {',
    '''/* v1234 the season's seal, its voices and its held marks */
function ombSealOk(si, js, T = now()) { const X = omx(), wi = omenWk(T); return js.length > 0 && js.every(j => wi >= j && X.c[j] && archLv(omArc(OMEN_K[j])) >= 1); }
function ombSeal(si, js, T) { const X = omx(), got = (X.seal || {})[si]; if (got) return `<p class="ombseal on">✦ Investigator's seal · ${esc(OMB_SEA[si][0])}</p>`;
  if (ombSealOk(si, js, T)) return `<div class="ombseal"><span>✦ Every omen of this season is read. Its investigator's seal is yours.</span><button class="btn amber sm" data-act="ombSealGet" data-s="${si}">Claim · ◆20</button></div>`;
  const n = js.filter(j => X.c[j]).length; return `<p class="ombseal off">Investigator's seal: read all ${js.length} of this season's omens with a scan (${n} of ${js.length})</p>`; }
function ombSeaFoot(si, js, T) { const wi = omenWk(T), seen = js.filter(j => wi >= j), X = omx(); let h = "";
  if (si === 1 && seen.length) h += `<div class="ombvox"><b>The voices</b>${OMB_VOICE.map(k => { const j = OMEN_K.indexOf(k); if (wi < j) return `<span class="off">? Not yet heard</span>`; const sh = omShare(j), on = G.mode === "online"; return `<span class="${X.c[j] ? "on" : ""}">${X.c[j] ? "✓" : "·"} ${esc(omTitle(j))}${on ? ` <em>${Math.round(clamp(sh.r, 0, 1) * 100)}% of the galaxy</em>` : ""}</span>`; }).join("")}<small>A scan traces a voice toward the Cube on your board.</small></div>`;
  if (seen.length) { const held = seen.reduce((a, j) => a + omHeldOf(j), 0); h += `<p class="ombheld">Marks held dark this season: <b>${held}</b> of ${seen.length * 5}${G.mode === "online" ? "" : " (offline, your own scans hold them)"}</p>`; }
  return h; }
function ombWitTick() { try { if (!S || !G.ready) return; const X = omx(); if (X.wit || omxN() < OMEN_K.length) return; const w0 = finWinOf("om2", 0)[0]; if (!OMEN_K.every((k, j) => X.c[j] && (X.at[j] || 0) < w0)) return;
    X.wit = 1; S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes("Witness of the Count")) S.vpTitles.push("Witness of the Count"); dirty(); toast("☾ Every omen read before the count breaks. New title: “Witness of the Count”.", "win"); } catch (e) {} }
setInterval(ombWitTick, 20000);
const ombLink = () => {''')
# 5 next action: a seal to claim, a missed omen's echo
rep('  if (!X.c[wi]) return [`Send a scan probe to Omen ${wi + 1}, ${omTitle(wi)}.`, "omenGo"];',
    '''  if (!X.c[wi]) return [`Send a scan probe to Omen ${wi + 1}, ${omTitle(wi)}.`, "omenGo"];
  for (let si = 0; si < 3; si++) { const js = OMEN_K.map((k, j) => j).filter(j => ombSea(j) === si); if (!(X.seal || {})[si] && ombSealOk(si, js, T)) return [`Claim the ${OMB_SEA[si][0]} investigator's seal below.`, null]; }
  { const ej = omxEchoJ(); if (ej >= 0 && !X.sc && X.ed !== omxDay()) return [`Missed one? Read Omen ${ej + 1}, ${omTitle(ej)}, from its echo: free, once a day.`, "omen"]; }''')
rep('const btn = act === "omenGo" ?', 'const btn = act === "omen" ? `<button class="btn ghost sm" data-act="ombOmen">Open the omen page</button>` : act === "omenGo" ?')
rep('ombRecap: () => { closeSheet();',
    '''ombOmen: () => openSheet({ type: "omen" }), ombSealGet: d => { const si = +d.s, X = omx(); X.seal = X.seal || {}; if (X.seal[si]) return; const js = OMEN_K.map((k, j) => j).filter(j => ombSea(j) === si); if (!ombSealOk(si, js)) return; X.seal[si] = Date.now(); dirty(); grantRw({ shards: 20 }, "Investigator's seal · " + OMB_SEA[si][0]); toast(`✦ ${OMB_SEA[si][0]}: investigator's seal. ◆20.`, "win"); renderSheet(); }, ombRecap: () => { closeSheet();''')
rep('.ombtx{padding:8px 12px;', '''.ombseal{margin:0 0 10px;font-size:12.5px;display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:8px 10px;border-radius:10px;border:1px solid #e2c48a66;background:#1f190ecc}.ombseal.on{color:#ffe29a;border-color:#e2c48a}.ombseal.off{background:none;border-style:dashed;opacity:.75}
.ombvox{margin:10px 0 4px;display:flex;flex-direction:column;gap:3px;font-size:13px}.ombvox b{color:rgb(var(--c));font-size:12px;letter-spacing:.06em;text-transform:uppercase}.ombvox span{opacity:.75}.ombvox span.on{opacity:1;color:#c8fff4}.ombvox span.off{opacity:.45}.ombvox em{font-style:normal;font-size:11.5px;opacity:.7}.ombvox small{opacity:.65;font-size:11.5px}
.ombheld{margin:8px 0 0;font-size:12.5px;opacity:.85}.ombheld b{color:#ffcf6a}
.ombtx{padding:8px 12px;''')
open(p, "w").write(s); print("p1234 ok")
