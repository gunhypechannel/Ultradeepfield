"""v1066 (owner, 2026-12-09):
* Anima is being reworked ("i dont like how anima turned out ... any suggestions on how to fix him?" → "build it all"): the Lost
  Chronicles teaser and Film 01 leave the Cinematic Chronicle for players (the owner still sees both) until his new design is approved.
* The Omen card, remastered ("what can we do to revise and master the omens page more to be more visually entertaining" → "build it all"):
  - a hero: the omen's painting across the top, drifting slowly under a vignette, the title set large over it, its first line typing
    itself out (once per omen), the Advisor's voiced line playing once if it has a recording; the card takes its colours from the painting;
  - the Cube's count: the ring of sixty marks round a slowly turning wireframe Cube; held marks gold; marks lit since you last looked
    flare softly; tap it for the galaxy's numbers;
  - the scan: while the probe is out a radar sweep turns over the painting and the probe flies its arc out to the omen and back home;
    when it is collected the meaning reveals sentence by sentence and the margin mark burns into the constellation;
  - the margin marks as a constellation of twelve stars, joined as you read them, missed omens pulsing as echoes, the full
    constellation opening the Thirteenth Record;
  - a timeline of the twelve omens to swipe: past ones with their paintings (tap to replay one), this week's glowing, the rest
    dark silhouettes;
  - the alliance expedition as four crew ships flying at the omen (you, your allies, bot allies on their timers);
  - a slow starfield and drifting dust behind the card, and a quiet ambient bed while it is open (fire for the Rim, a ticking
    hum for the Cube, the pulse for the Signal, a deep wind for the rest), fading out when it closes;
  - the next omen's countdown over its darkened silhouette.
  Slow everywhere; prefers-reduced-motion stills it.
* GAME_V 1066."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1066;", s); assert k == 1
rep("  { /* v1059 Lost Chronicles, Film 01 */ let o = null;", "  if (own) { /* v1059 Lost Chronicles, Film 01 (v1066: the owner's only, while Anima is reworked) */ let o = null;")
rep("advlog: shAdvLog, omen: shOmen, clog: shCLog,", "advlog: shAdvLog, omen: shOmen2, clog: shCLog,")
rep("""    X.c[j] = s.live ? 1 : 2; X.at[j] = Date.now(); X.last = Date.now(); dirty();""", """    X.c[j] = s.live ? 1 : 2; X.at[j] = Date.now(); X.last = Date.now(); dirty(); G.omxRev = j; G.omxBurn = j; /* v1066 the reveal */""")

JS = r"""/* ---------- v1066 the Omen card, remastered ---------- */
const OMX_COL = {};
function omxColOf(img, cb) { if (OMX_COL[img] !== undefined) return OMX_COL[img]; OMX_COL[img] = null; const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"); c.width = c.height = 12; const x = c.getContext("2d"); x.drawImage(im, 0, 0, 12, 12); const d = x.getImageData(0, 0, 12, 12).data; let r = 0, g = 0, b = 0, w = 0;
    for (let i = 0; i < d.length; i += 4) { const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]), s2 = mx ? (mx - mn) / mx : 0, k = s2 * s2 * (mx / 255) + .001; r += d[i] * k; g += d[i + 1] * k; b += d[i + 2] * k; w += k; }
    r /= w; g /= w; b /= w; const m = Math.max(r, g, b) || 1, f = 235 / m; OMX_COL[img] = `${Math.round(Math.min(255, r * f))},${Math.round(Math.min(255, g * f))},${Math.round(Math.min(255, b * f))}`; if (cb) cb(OMX_COL[img]); } catch (e) {} }; im.src = img; return null; }
const OMX_STARS = [[18, 70], [34, 40], [52, 58], [70, 28], [92, 46], [112, 22], [132, 52], [150, 30], [170, 62], [190, 38], [210, 64], [228, 34]];
function omxRing2(lit, held, fresh) { const burn = Math.max(0, lit - held); let s = "";
  for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * Math.PI - Math.PI / 2, big = i % 5 === 0, r0 = big ? 37 : 40.5, r1 = 46.5, c = i < burn ? "var(--omg)" : i < lit ? "var(--omh)" : "var(--omd)", nw = fresh && i >= fresh[0] && i < fresh[1];
    s += `<line class="${nw ? "omnw" : ""}" style="${nw ? `animation-delay:${((i - fresh[0]) * .35).toFixed(2)}s` : ""}" x1="${(50 + Math.cos(a) * r0).toFixed(2)}" y1="${(50 + Math.sin(a) * r0).toFixed(2)}" x2="${(50 + Math.cos(a) * r1).toFixed(2)}" y2="${(50 + Math.sin(a) * r1).toFixed(2)}" stroke="${c}" stroke-width="${big ? 2.6 : 1.7}" stroke-linecap="round"/>`; }
  return `<div class="omcw"><svg class="omring" viewBox="0 0 100 100" role="img" aria-label="The Cube's count: ${burn} marks burning, ${held} held dark, of 60">${s}<text x="50" y="84" text-anchor="middle" class="omrn">${burn}</text><text x="50" y="91" text-anchor="middle" class="omrs">of 60</text></svg><div class="omcube"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`; }
function omxConst(X, wi) { const n = OMEN_K.length, on = j => !!X.c[j]; let ln = "", st = "";
  for (let j = 0; j < n - 1; j++) if (on(j) && on(j + 1)) ln += `<line x1="${OMX_STARS[j][0]}" y1="${OMX_STARS[j][1]}" x2="${OMX_STARS[j + 1][0]}" y2="${OMX_STARS[j + 1][1]}" class="omcl"/>`;
  for (let j = 0; j < n; j++) { const [x, y] = OMX_STARS[j], got = on(j), cur = j === wi && !got, miss = j < Math.min(wi, n) && !got, burn = G.omxBurn === j, cls = got ? "got" : cur ? "cur" : miss ? "miss" : "fut";
    st += `<g class="oms ${cls}${burn ? " burn" : ""}"><circle cx="${x}" cy="${y}" r="${got ? 4.2 : 3}"/>${miss || cur ? `<circle class="omsp" cx="${x}" cy="${y}" r="3"/>` : ""}<text x="${x}" y="${y + 11}" text-anchor="middle">${j + 1}</text></g>`; }
  return `<svg class="omconst" viewBox="0 0 246 84" role="img" aria-label="The margin marks: ${Object.keys(X.c).length} of 12">${ln}${st}</svg>`; }
function omxScanSvg(s, T) { const tot = s.e - (s.st || (s.e - (s.live ? OMX_SCAN : OMX_ECHO))), p = clamp(1 - (s.e - T) / tot, 0, 1);
  return `<svg class="omscan" viewBox="0 0 300 74" data-e="${s.e}" data-tot="${tot}" aria-hidden="true"><path d="M22 58 Q150 -12 278 26" class="omsar"/><circle cx="22" cy="58" r="7" class="omsh"/><text x="22" y="72" text-anchor="middle">home</text><circle cx="278" cy="26" r="9" class="omso"/><circle cx="278" cy="26" r="16" class="omsor"/><text x="278" y="48" text-anchor="middle">omen</text><circle class="omsprobe" r="3.4" cx="22" cy="58"/></svg>`; }
function omxExpSvg(C) { let s = `<circle cx="276" cy="34" r="10" class="omso"/><circle cx="276" cy="34" r="18" class="omsor"/>`; for (let i = 0; i < OMX_CREW; i++) { const filled = i < C.crew, who = i === 0 ? "you" : i < C.hum ? "ally" : "bot", y = 14 + i * 13, x0 = 30;
    s += filled ? `<g class="omxsh ${who}" style="animation-delay:${(i * .8).toFixed(1)}s"><path d="M${x0} ${y} l14 4 l-14 4 l4 -4 z"/><line x1="${x0 - 14}" y1="${y + 4}" x2="${x0}" y2="${y + 4}" class="omxtr"/></g>` : `<circle cx="${x0 + 6}" cy="${y + 4}" r="5" class="omxempty"/>`; }
  return `<svg class="omexp" viewBox="0 0 300 68" aria-hidden="true">${s}</svg>`; }
function shOmen2() { const T = now(), wi = omenWk(T), X = omx(), N = OMEN_K.length, on = wi >= 0 && wi < N, k = on ? OMEN_K[wi] : null, E = k ? ARCH[omArc(k)] : null, lv = k ? archLv(omArc(k)) : 0;
  const img = E ? E.img : "art/arch/dev.webp", rgb = omxColOf(img, () => { try { const el = document.querySelector(".omx2"); if (el) el.style.setProperty("--omc", OMX_COL[img]); } catch (e) {} }) || "143,176,224";
  const s = X.sc, scanning = s && T < s.e, title = on ? omTitle(wi) : wi < 0 ? "Before the Omens" : "The Count Has Broken";
  const out = [];
  /* the hero */
  out.push(`<section class="omhero">${E ? `<div class="omhi" style="background-image:url('${E.img}')"></div>` : `<div class="omhi omhi0"></div>`}<div class="omhv"></div>${scanning ? `<div class="omhscan"></div>` : ""}
    <div class="omht"><small>${on ? `OMEN ${wi + 1} OF ${N}` : "THE OMENS"}</small><h1>${esc(title)}</h1>${E && lv ? `<p class="omhf" data-w="${wi}" data-full="${esc(E.frag)}">${G.omxTy === wi ? esc(E.frag) : ""}</p>` : on ? `<p class="omhf">A new omen is showing on the map.</p>` : ""}</div>
    <button class="x omhx" data-act="close" aria-label="Close">✕</button></section>`);
  if (on && E && lv >= 2) { const rv = G.omxRev === wi, ss = String(E.interp).match(/[^.!?]+[.!?]+(\s|$)/g) || [E.interp]; out.push(`<section class="omxc omxmean"><h3>What it means</h3><p>${ss.map((x, i) => `<span class="${rv ? "omrv" : ""}" style="${rv ? `animation-delay:${(i * 1.1).toFixed(1)}s` : ""}">${esc(x)}</span>`).join("")}</p><button class="btn ghost" data-act="omxRec">📜 Open the record</button></section>`); }
  /* the investigation */
  if (on) { const mine = X.c[wi]; let b;
    if (s && s.live && s.j === wi) b = T >= s.e ? `<p>Your probe is back from the omen with its reading.</p><button class="btn amber wide" data-act="omxGet">✦ Collect the reading</button>` : `${omxScanSvg(s, T)}<p>Your probe is reading the omen up close. It's back in <b data-end="${s.e}">${ftime(s.e - T)}</b>.</p>${G.owner ? `<button class="btn ghost" data-act="omxSkip">⏩ Finish now (owner)</button>` : ""}`;
    else if (mine) b = `<p class="omxok">✓ You read this omen${mine === 2 ? " from its echo" : ""}. Its meaning is above and in your Archives${mine === 1 ? ", and your scan counts toward holding the count back" : ""}.</p>`;
    else if (s) b = `${T < s.e ? omxScanSvg(s, T) : ""}<p>Your probe is out on an echo scan. ${T < s.e ? `It's back in <b data-end="${s.e}">${ftime(s.e - T)}</b>, then it can read this omen.` : "Collect it below first."}</p>`;
    else b = `<p>Send a scan probe to read the omen up close.</p><ul class="omxrw"><li><span class="shard">◆15</span></li><li>Its meaning now, not at the week's end</li><li>Margin mark ${wi + 1} of ${N}</li><li>Your scan helps the galaxy hold the Cube's count back</li></ul><div class="omxcost">${costHTML(OMX_COST)} <span>· 20 minutes</span></div><button class="btn amber wide" data-act="omxScan">🔭 Launch a scan probe</button>`;
    out.push(`<section class="omxc"><h3>Investigate</h3>${b}</section>`); }
  /* the alliance expedition */
  { const C = omxCrew(); if (C) { let b;
    if (C.no) b = `<p class="note">You read ${esc(omTitle(C.j))}. Join an alliance and it can mount an expedition on every omen you scan: four crews, ◆25 and a Boost Pack.</p>`;
    else b = `${omxExpSvg(C)}<p>Your alliance is mounting an expedition on <b>${esc(omTitle(C.j))}</b>: <b>${C.crew} of ${OMX_CREW}</b> crews.</p><p class="note">You${C.hum > 1 ? `, ${C.hum - 1} alliance commander${C.hum > 2 ? "s" : ""} who scanned it` : ""}${C.bots ? `, ${C.bots} bot all${C.bots > 1 ? "ies" : "y"}` : ""}. Every alliance commander who scans this omen joins at once${C.next ? `; the next bot ally joins in <b data-end="${C.next}">${ftime(C.next - Date.now())}</b>` : ""}.</p>${C.crew >= OMX_CREW ? `<button class="btn amber wide" data-act="omxExp">⚑ Claim the expedition · ◆25 and a Boost Pack</button>` : ""}`;
    out.push(`<section class="omxc"><h3>Alliance expedition</h3>${b}</section>`); } }
  /* the Cube's count */
  { const lit = omCount(T), H = omHeld(T), sh = on ? omShare(wi) : null, tell = omTell(), live = G.mode === "online", ls = X.ls == null ? lit : X.ls, fresh = lit > ls ? [ls, lit] : null; if (X.ls !== lit) { X.ls = lit; dirty(); }
    let b = `<details class="omxdet"><summary class="omxcount">${omxRing2(lit, H.held, fresh)}<div><p><b>${lit} of 60</b> marks lit round the Cube${H.held ? `, <b class="omh">${H.held} held dark</b> by the galaxy` : ""}.</p><p class="note">Tap for the galaxy's numbers.</p></div></summary>
      <div class="omxdetb"><p class="note">Five marks light with every omen. Each omen that enough commanders scan holds one or two of its marks dark${live ? "" : " (offline, your own scans hold them)"}. When the count breaks at the end of the prologue, every mark held is counted in the galaxy's favour.</p>
      ${on && live && sh ? `<p class="note">This omen: <b>${sh.n}</b> commander${sh.n === 1 ? "" : "s"} scanned it (${Math.round(sh.r * 100)}% of the galaxy). ${tell ? "Most commanders broadcast the count: " : ""}${Math.round((tell ? .1 : .15) * 100)}% holds one mark, ${Math.round((tell ? .3 : .4) * 100)}% holds two.</p>` : ""}
      <div class="omxheld">${OMEN_K.map((_, j) => `<i class="${j < Math.min(wi, N) ? "p" + omHeldOf(j) : j === wi ? "cur" : ""}" title="Omen ${j + 1}"></i>`).join("")}</div><p class="note">Marks held, omen by omen.</p></div></details>`;
    if (!on && wi >= 0) { const any = omxN() > 0, n = Math.min(60, 10 + 2 * H.held); b += X.share ? `<p class="omxok">✓ You claimed your share: ◆${X.share}.</p>` : any ? `<button class="btn amber wide" data-act="omxShare">✦ Claim your share · ◆${n}</button>` : `<p class="note">Read at least one omen (an echo counts) to claim a share.</p>`; }
    out.push(`<section class="omxc"><h3>The Cube's count</h3>${b}</section>`); }
  /* the margin marks, a constellation */
  { const n = omxN(), ej = omxEchoJ(); let b = `${omxConst(X, wi)}<p class="note">Every omen record carries one mark in its margin. <b>${n} of ${N}</b> read.${n < N ? " All twelve open a hidden record, the Omens frame and the title “Omen Seeker”." : ""}</p>`;
    if (X.done) b += `<button class="btn amber wide" data-act="omx13">✦ Read the Thirteenth Record</button>`;
    else if (ej >= 0) { if (s && !s.live && T >= s.e) b += `<button class="btn amber wide" data-act="omxGet">✦ Collect the echo of Omen ${s.j + 1}</button>`; else if (s && !s.live) b += `<p>Echo scan of Omen ${s.j + 1}: back in <b data-end="${s.e}">${ftime(s.e - T)}</b>.</p>${G.owner ? `<button class="btn ghost" data-act="omxSkip">⏩ Finish now (owner)</button>` : ""}`;
      else if (s) b += `<p class="note">Your probe is busy; echo scans wait for it.</p>`; else if (X.ed === omxDay()) b += `<p class="note">One echo scan a day. The next is ready tomorrow.</p>`;
      else b += `<p>Missed one? Read Omen ${ej + 1}, ${esc(omTitle(ej))}, from its echo: one hour, free, once a day.</p><button class="btn ghost wide" data-act="omxEcho">〰 Echo scan Omen ${ej + 1}</button>`; }
    out.push(`<section class="omxc"><h3>The margin marks</h3>${b}</section>`); }
  /* the timeline */
  out.push(`<section class="omxc"><h3>The twelve omens</h3><div class="omtl">${OMEN_K.map((kk, j) => { const R = ARCH[omArc(kk)], past = j < wi || wi >= N, cur = j === wi; return `<button class="omtc ${past ? "past" : cur ? "cur" : "fut"}" ${past || cur ? `data-act="omxOne" data-j="${j}"` : "disabled"} aria-label="Omen ${j + 1}"><span class="omti" style="background-image:url('${R ? R.img : ""}')"></span><b>${j + 1}</b><small>${past || cur ? esc(omTitle(j)) : "?"}</small></button>`; }).join("")}</div><p class="note">Tap an omen to see it again.</p></section>`);
  /* the next omen */
  if (wi >= -1 && wi + 1 < N) { const at = omStart(wi + 1), R = ARCH[omArc(OMEN_K[wi + 1])]; out.push(`<section class="omnext"><span class="omti" style="background-image:url('${R ? R.img : ""}')"></span><div><small>NEXT OMEN</small><b data-end="${at}">${ftime(at - T)}</b></div></section>`); }
  out.push(`<div class="omxbtn">${wi >= 1 ? `<button class="btn ghost" data-act="omxRecap">▶ Previously, in the Omens</button>` : ""}<button class="btn ghost" data-act="omxArch">📖 Your chronicle</button></div>`);
  setTimeout(() => { try { omxAfter(wi, E, k); } catch (e) {} }, 0);
  return `<div class="omx omx2" style="--omc:${rgb}"><div class="omsky" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 53) % 100}%;animation-delay:-${i * 4}s"></i>`).join("")}</div>${out.join("")}</div>`; }
function omxAfter(wi, E, k) { if (!(sheet && sheet.type === "omen")) return;
  const p = document.querySelector(".omhf[data-full]"); if (p && G.omxTy !== wi) { G.omxTy = wi; const full = p.dataset.full; if (reduced) p.textContent = full; else { let i = 0; clearInterval(G.omxTyI); G.omxTyI = setInterval(() => { try { i += 2; const el = document.querySelector(".omhf[data-full]"); if (!el) { clearInterval(G.omxTyI); return; } el.textContent = full.slice(0, i); if (i >= full.length) clearInterval(G.omxTyI); } catch (e) { clearInterval(G.omxTyI); } }, 45); } }
  const X = omx(); X.spk = X.spk || {}; if (E && E.enc && E.enc[0] && !X.spk[wi] && voiceHas(E.enc[0])) { X.spk[wi] = 1; dirty(); setTimeout(() => { try { if (sheet && sheet.type === "omen") speak(E.enc[0]); } catch (e) {} }, 1400); }
  if (G.omxRev === wi || G.omxBurn != null) setTimeout(() => { G.omxRev = null; G.omxBurn = null; }, 300);
  omAmbStart(k === "lev" ? "crackle" : k === "cube" ? "tick" : k === "sig" ? "pulse" : "wind");
  clearInterval(G.omxPI); G.omxPI = setInterval(() => { try { const sv = document.querySelector(".omscan"); if (!sv || !(sheet && sheet.type === "omen")) { clearInterval(G.omxPI); return; } const e2 = +sv.dataset.e, tot = +sv.dataset.tot, u = clamp(1 - (e2 - now()) / tot, 0, 1), q = u < .5 ? u * 2 : 2 - u * 2, a = 1 - q;
      const x = a * a * 22 + 2 * a * q * 150 + q * q * 278, y = a * a * 58 + 2 * a * q * -12 + q * q * 26, pr = sv.querySelector(".omsprobe"); if (pr) { pr.setAttribute("cx", x.toFixed(1)); pr.setAttribute("cy", y.toFixed(1)); } } catch (e) {} }, 400); }
/* a quiet ambient bed while the card is open */
const OMAMB = { cur: null };
function omAmbStart(kind) { try { if (!SFX.ok() || OMAMB.cur) return; const C = AU.ctx, t = C.currentTime, out = C.createGain(); out.gain.setValueAtTime(.0001, t); out.gain.setTargetAtTime(kind === "pulse" ? .05 : .06, t, 1.4); out.connect(AU.sfx); const nodes = [];
    const f0 = kind === "crackle" ? 48 : kind === "tick" ? 55 : kind === "pulse" ? 44 : 41; for (const [f, v] of [[f0, 1], [f0 * 1.505, .35]]) { const o = C.createOscillator(), g = C.createGain(); o.type = "sine"; o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(out); o.start(); nodes.push(o); }
    const buf = C.createBuffer(1, C.sampleRate * 2, C.sampleRate), ch = buf.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; const ns = C.createBufferSource(); ns.buffer = buf; ns.loop = true; const fl = C.createBiquadFilter(); fl.type = kind === "crackle" ? "highpass" : "lowpass"; fl.frequency.value = kind === "crackle" ? 2200 : 380; const ng = C.createGain(); ng.gain.value = kind === "crackle" ? 0 : .22; ns.connect(fl); fl.connect(ng); ng.connect(out); ns.start(); nodes.push(ns);
    const iv = setInterval(() => { try { const t2 = C.currentTime; if (kind === "crackle") { for (let j = 0; j < 4; j++) { const at = t2 + Math.random() * .9; ng.gain.setValueAtTime(0, at); ng.gain.linearRampToValueAtTime(.35 * Math.random(), at + .006); ng.gain.linearRampToValueAtTime(0, at + .05); } }
        else if (kind === "pulse" || kind === "tick") { const o = C.createOscillator(), g = C.createGain(); o.type = "sine"; o.frequency.value = kind === "pulse" ? 640 : 1700; g.gain.setValueAtTime(.0001, t2); g.gain.exponentialRampToValueAtTime(kind === "pulse" ? .22 : .06, t2 + .012); g.gain.exponentialRampToValueAtTime(.0001, t2 + (kind === "pulse" ? .55 : .06)); o.connect(g); g.connect(out); o.start(t2); o.stop(t2 + .6); } } catch (e) {} }, kind === "pulse" ? 2400 : 1000);
    OMAMB.cur = { out, nodes, iv }; } catch (e) {} }
function omAmbStop() { const c = OMAMB.cur; if (!c) return; OMAMB.cur = null; clearInterval(c.iv); try { c.out.gain.setTargetAtTime(.0001, AU.ctx.currentTime, .5); } catch (e) {} setTimeout(() => { for (const n of c.nodes) try { n.stop(); } catch (e) {} try { c.out.disconnect(); } catch (e) {} }, 2600); }
setInterval(() => { try { if (OMAMB.cur && !(sheet && sheet.type === "omen")) omAmbStop(); } catch (e) {} }, 800);
function omRecapOne(j) { const E = ARCH[omArc(OMEN_K[j])]; if (!E) return; const B = [{ img: E.img, kb: ["in", "right", "up", "in"][j % 4], chip: `Omen ${j + 1} of ${OMEN_K.length}`, txt: `${omTitle(j)}. ${E.frag}` }]; if (E.enc && E.enc[0]) B.push({ adv: 1, line: E.enc[0] }); G.storyBusy = 1; cinema(B, { onSkip: () => { G.storyBusy = 0; } }, () => { G.storyBusy = 0; }); }
setTimeout(() => {
  ACT.omxOne = d => { const j = +d.j; if (!(j >= 0 && j < OMEN_K.length) || j > omenWk(now())) return; try { closeSheet(); } catch (e) {} omRecapOne(j); };
  ACT.omx13 = () => openSheet({ type: "archives", id: "o_13" });
}, 0);
"""
anchor = "/* ---------- v1028 the Cinematic Chronicle shelf"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)

CSS = """<style>/* v1066 the Omen card, remastered */
.omx2 { --omc: 143,176,224; position: relative; isolation: isolate; }
.omx2 .omxc { background: rgba(var(--omc), .07); border-color: rgba(var(--omc), .26); backdrop-filter: blur(2px); }
.omx2 .omxc h3 { color: rgb(var(--omc)); }
.omsky { position: absolute; inset: -40px -16px; z-index: -1; pointer-events: none; overflow: hidden; background:
  radial-gradient(1px 1px at 12% 18%, #fff8, transparent), radial-gradient(1px 1px at 67% 9%, #fff6, transparent), radial-gradient(1.4px 1.4px at 38% 46%, #fff7, transparent),
  radial-gradient(1px 1px at 84% 62%, #fff5, transparent), radial-gradient(1.2px 1.2px at 22% 78%, #fff6, transparent), radial-gradient(1px 1px at 55% 88%, #fff5, transparent),
  radial-gradient(1px 1px at 92% 30%, #fff6, transparent), radial-gradient(1.3px 1.3px at 5% 55%, #fff5, transparent); background-size: 260px 260px; animation: omsky 160s linear infinite; }
.omsky i { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: rgba(var(--omc), .55); box-shadow: 0 0 6px rgba(var(--omc), .8); animation: omdust 40s ease-in-out infinite; }
@keyframes omsky { to { background-position: 260px 520px; } }
@keyframes omdust { 0%, 100% { transform: translate(0, 0); opacity: .2; } 50% { transform: translate(18px, -30px); opacity: .8; } }
.omhero { position: relative; border-radius: 16px; overflow: hidden; min-height: 320px; display: flex; align-items: flex-end; background: #05060c; }
.omhi { position: absolute; inset: -6%; background: center / cover no-repeat; animation: omkb 46s ease-in-out infinite alternate; }
.omhi0 { background: radial-gradient(circle at 50% 40%, rgba(var(--omc), .35), #05060c 70%); }
@keyframes omkb { from { transform: scale(1.02) translate(0, 0); } to { transform: scale(1.12) translate(-2.5%, -2%); } }
.omhv { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 35%, transparent 45%, rgba(3,4,10,.35) 82%), linear-gradient(transparent 48%, rgba(3,4,10,.9)); }
.omhscan { position: absolute; inset: 0; background: conic-gradient(from 0deg at 50% 45%, rgba(var(--omc), .0) 0deg, rgba(var(--omc), .28) 18deg, rgba(var(--omc), 0) 40deg, transparent 360deg); animation: omspin2 7s linear infinite; mix-blend-mode: screen; }
@keyframes omspin2 { to { transform: rotate(360deg); } }
.omht { position: relative; padding: 18px 16px 16px; display: grid; gap: 6px; }
.omht small { letter-spacing: .28em; font-size: .7rem; color: rgb(var(--omc)); text-shadow: 0 0 10px rgba(var(--omc), .8); }
.omht h1 { margin: 0; font-size: clamp(1.5rem, 6.4vw, 2.3rem); line-height: 1.08; letter-spacing: .02em; text-wrap: balance; color: #fff; text-shadow: 0 2px 18px rgba(0,0,0,.8), 0 0 24px rgba(var(--omc), .45); }
.omhf { margin: 0; min-height: 2.8em; font-style: italic; color: #e8efff; text-shadow: 0 1px 8px #000; max-width: 60ch; }
.omhx { position: absolute; top: 10px; right: 10px; z-index: 2; background: rgba(5,6,12,.55); }
.omxmean p { line-height: 1.55; } .omrv { opacity: 0; animation: omrv 1.6s ease forwards; } @keyframes omrv { from { opacity: 0; filter: blur(4px); } to { opacity: 1; filter: none; } }
.omcw { position: relative; width: 120px; height: 120px; perspective: 380px; flex: none; } .omcw .omring { width: 120px; height: 120px; }
.omcube { position: absolute; left: 50%; top: 42%; width: 30px; height: 30px; margin: -15px 0 0 -15px; transform-style: preserve-3d; animation: omcube 70s linear infinite; }
.omcube i { position: absolute; inset: 0; border: 1px solid rgba(93,255,106,.85); background: rgba(93,255,106,.06); box-shadow: inset 0 0 8px rgba(93,255,106,.35); }
.omcube i:nth-child(1) { transform: translateZ(15px); } .omcube i:nth-child(2) { transform: rotateY(180deg) translateZ(15px); } .omcube i:nth-child(3) { transform: rotateY(90deg) translateZ(15px); }
.omcube i:nth-child(4) { transform: rotateY(-90deg) translateZ(15px); } .omcube i:nth-child(5) { transform: rotateX(90deg) translateZ(15px); } .omcube i:nth-child(6) { transform: rotateX(-90deg) translateZ(15px); }
@keyframes omcube { from { transform: rotateX(-22deg) rotateY(0); } to { transform: rotateX(-22deg) rotateY(360deg); } }
.omnw { animation: omnw 2.4s ease-out both; } @keyframes omnw { 0% { stroke: #fff; filter: drop-shadow(0 0 4px #fff); } 100% { } }
.omxdet summary { list-style: none; cursor: pointer; } .omxdet summary::-webkit-details-marker { display: none; }
.omxdet .omxcount { grid-template-columns: 120px minmax(0, 1fr); } .omxdetb { display: grid; gap: 8px; margin-top: 8px; }
.omxheld { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 4px; } .omxheld i { height: 10px; border-radius: 3px; background: rgba(160,190,230,.15); }
.omxheld i.p1 { background: #ffd36b88; } .omxheld i.p2 { background: #ffd36b; box-shadow: 0 0 6px #ffd36b; } .omxheld i.p0 { background: rgba(93,255,106,.5); } .omxheld i.cur { outline: 1px solid rgb(var(--omc)); }
.omconst { width: 100%; height: auto; max-width: 100%; } .omcl { stroke: rgba(255,211,107,.6); stroke-width: .8; }
.oms circle { fill: rgba(160,190,230,.25); } .oms text { font: 7px system-ui, sans-serif; fill: rgba(200,215,240,.55); }
.oms.got circle:first-child { fill: #ffd36b; filter: drop-shadow(0 0 2.5px #ffd36b); } .oms.got text { fill: #ffe3a0; }
.oms.cur circle:first-child { fill: rgb(var(--omc)); } .omsp { fill: none !important; stroke: rgba(var(--omc), .8); stroke-width: .6; transform-box: fill-box; transform-origin: center; animation: omsp 3.2s ease-out infinite; }
.oms.miss .omsp { stroke: rgba(255,211,107,.6); } @keyframes omsp { from { transform: scale(.6); opacity: 1; } to { transform: scale(2.4); opacity: 0; } }
.oms.burn circle:first-child { animation: omburn 2.6s ease-out; transform-box: fill-box; transform-origin: center; } @keyframes omburn { 0% { transform: scale(3.4); fill: #fff; } 100% { transform: scale(1); } }
.omscan { width: 100%; height: auto; } .omscan text { font: 8px system-ui, sans-serif; fill: rgba(200,215,240,.6); } .omsar { fill: none; stroke: rgba(var(--omc), .4); stroke-width: 1; stroke-dasharray: 3 4; }
.omsh { fill: #5dd2ff; } .omso { fill: rgb(var(--omc)); filter: drop-shadow(0 0 5px rgb(var(--omc))); } .omsor { fill: none; stroke: rgba(var(--omc), .4); stroke-width: 1; }
.omsprobe { fill: #fff; filter: drop-shadow(0 0 4px #fff) drop-shadow(0 0 8px rgb(var(--omc))); transition: cx .4s linear, cy .4s linear; }
.omexp { width: 100%; height: auto; } .omxsh { animation: omxsh 9s ease-in-out infinite alternate; } @keyframes omxsh { from { transform: translateX(0); } to { transform: translateX(150px); } }
.omxsh path { fill: #8fb0e0; } .omxsh.you path { fill: #5dd2ff; } .omxsh.ally path { fill: #ffd36b; } .omxtr { stroke: rgba(255,255,255,.3); stroke-width: 1.2; } .omxempty { fill: none; stroke: rgba(160,190,230,.35); stroke-dasharray: 2 2; }
.omtl { display: grid; grid-auto-flow: column; grid-auto-columns: 92px; gap: 8px; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 4px; -webkit-overflow-scrolling: touch; }
.omtc { scroll-snap-align: start; position: relative; display: grid; gap: 2px; justify-items: start; padding: 0 0 6px; border-radius: 10px; overflow: hidden; border: 1px solid rgba(var(--omc), .22); background: rgba(5,6,12,.6); color: #dfe9ff; text-align: left; }
.omtc .omti { width: 100%; aspect-ratio: 3 / 4; background: center / cover no-repeat; } .omtc b { position: absolute; top: 4px; left: 6px; font-size: .75rem; text-shadow: 0 1px 4px #000; } .omtc small { padding: 0 6px; font-size: .68rem; line-height: 1.2; }
.omtc.fut .omti { filter: brightness(.12) blur(6px) grayscale(.6); } .omtc.cur { border-color: rgb(var(--omc)); box-shadow: 0 0 14px rgba(var(--omc), .5); } .omtc.past .omti { filter: saturate(.85); }
.omnext { position: relative; overflow: hidden; border-radius: 14px; min-height: 84px; display: flex; align-items: center; padding: 12px 14px; border: 1px solid rgba(var(--omc), .2); }
.omnext .omti { position: absolute; inset: 0; background: center / cover no-repeat; filter: brightness(.18) blur(8px) grayscale(.5); transform: scale(1.1); }
.omnext div { position: relative; display: grid; gap: 2px; } .omnext small { letter-spacing: .24em; font-size: .68rem; color: rgb(var(--omc)); } .omnext b { font-size: 1.25rem; color: #fff; font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) { .omhi, .omsky, .omsky i, .omcube, .omhscan, .omxsh, .omsp, .omnw, .omrv, .omburn { animation: none !important; } .omrv { opacity: 1; } }
</style></head>"""
i = s.index("</head>"); s = s[:i] + CSS + s[i + 7:]
open(p, "w", encoding="utf-8").write(s)
print("ok")
