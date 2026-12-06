/* ---------- v1041 hull finishes that work, and a simpler picker (owner: "my premium player hull upgrades color upgrades are broke, not
   working, also can we fix eternal judgement hull color, make the whole color selection simplier and more elegant").
   1. What broke them: the Eternal Judgment finish (forged, v905) was never given a livery entry, so the first imported hull that wore it threw
      while its shader was being built. The half-built ship stayed in the studio's scene, so every hull picture drawn after it failed too:
      one Eternal ship and the whole fleet went back to plain grey. Every finish now has its livery entry (filled in from the finish itself
      if a new one is ever added without one), a failed picture never leaves anything behind in the studio, and a hull whose finished
      picture fails is drawn in its standard plating instead of not at all.
   2. Eternal Judgment has its own plate texture (art/hull/eternal.webp): black obsidian plates, gold trim and filigree, astral-blue light
      in the seams. Before, the texture was missing and the hull drew as flat near-black.
   3. The picker: one panel, one preview, one row of finishes. "Whole fleet" (the default) plates every ship type at once; "One ship type"
      opens the type chips. Only finishes you can wear sit in the main row; the rest wait in one quiet line (by tier, and the forged
      ones by name). The trim is one switch away instead of a second wall of swatches. ---------- */
(function () {
  for (const f in HULL_F) { if (LIV_K[f] == null) LIV_K[f] = HULL_F[f].met >= .8 ? 0 : 1; if (!LIV_C[f]) LIV_C[f] = HULL_F[f].col; }
  if (!LIV_K.eternal) LIV_K.eternal = 0; LIV_C.eternal = "#120e08";
  HULL_F.ruby.ts = .32; HULL_F.emerald.ts = .32; HULL_F.diamond.ts = .4;   /* larger facets: at battle size the fine pattern read as red-and-black camouflage, not cut gem */
  HULL_F.eternal.d = "Forged at the Celestial Forge"; HULL_F.continuum && (HULL_F.continuum.d = "From the Continuum season"); HULL_F.carcinid && (HULL_F.carcinid.d = "From the Abyssal Breach");
  HULL_F.mimic && (HULL_F.mimic.d = "From the Mimic Forge");
})();
{ const s0 = shipArt; shipArt = function (k, accent, view) {
    const S = studio(); if (S && S.scene && !S.__base) S.__base = new Set(S.scene.children);
    const r = s0.apply(this, arguments); if (r !== null || !S || !S.scene) return r;
    try { if (S.__base) for (const c of [...S.scene.children]) if (!S.__base.has(c)) S.scene.remove(c); } catch (e) {}   /* a failed picture leaves nothing behind */
    const ak = hullAccK(k, accent); if (!/~h[a-z.]+/.test(ak)) return r;
    try { crumb("finished hull picture failed, standard plating: " + k + " " + ak); } catch (e) {}
    const plain = s0.call(this, k, ak.replace(/~h[a-z.]+/, ""), view); if (plain) S.cache[k + "|" + ak + "|" + view] = plain; return plain; }; }
const HF_ORDER = f => HULL_F[f].t >= 99 ? 50 : HULL_F[f].t;
function hfMine() { const ownN = k => { try { return own(k) || 0; } catch (e) { return (S.ships || {})[k] || 0; } }; return Object.keys(SH).filter(k => ownN(k) > 0 || hullOf(k)); }
function hfScope() { if (S.hullScope) return S.hullScope; const m = hfMine(), fs = new Set(m.map(k => hullOf(k) || "")); return fs.size > 1 ? "one" : "all"; }
function hfSw(f, on, act, extra) { const F = f ? HULL_F[f] : null;
  return `<button class="hf2s${on ? " on" : ""}" data-act="${act}" data-f="${f}"${extra || ""} aria-label="${F ? F.n : "Standard"}"><i style="background:${f ? `url(art/hull/${f}.webp?v=${HULL_TV}) center/220%` : "linear-gradient(135deg,#3a4652,#9aa8b6 50%,#55626e)"}"></i><small>${F ? esc(F.n.replace(/ hull.*$/i, "")) : "Standard"}</small></button>`; }
hullSection = function () {
  const mine = hfMine(), ks = mine.length ? mine : ["fighter", "corvette", "battleship"], scope = hfScope(), sel = SH[G.hullK] && ks.includes(G.hullK) ? G.hullK : ks[0];
  const fin = hullOf(sel), tr = hullTrimOf(sel), all = Object.keys(HULL_F).sort((a, b) => HF_ORDER(a) - HF_ORDER(b)), ok = all.filter(hullOk), lk = all.filter(f => !hullOk(f));
  const tiers = {}; for (const f of lk) { const t = HULL_F[f].t; if (t < 99) (tiers[t] = tiers[t] || []).push(HULL_F[f].n); }
  const forged = lk.filter(f => HULL_F[f].t >= 99 && f !== "mimic");
  const lockLine = (Object.keys(tiers).length || forged.length) ? `<p class="hf2lk">${Object.entries(tiers).map(([t, n]) => `<span>Tier ${t}: ${n.map(esc).join(", ")}</span>`).join("")}${forged.length ? `<span>Event finishes: ${forged.map(f => esc(HULL_F[f].n)).join(", ")}</span>` : ""}</p>` : "";
  const name = fin ? HULL_F[fin].n + (tr ? ` <em>· ${HULL_F[tr].n} trim</em>` : "") : "Standard plating";
  return `<div class="hfsec hf2"><div class="hfsh"><b>Hull finish</b><small>Looks only. Other commanders see it too.</small></div>
    <div class="hfprev"><canvas class="shipart" data-ship="${sel}" role="img" aria-label="${esc(SH[sel].n)}${fin ? " in " + HULL_F[fin].n : ""}"></canvas><span>${esc(SH[sel].n)}</span><b class="hf2n">${name}</b></div>
    <div class="hf2seg" role="tablist"><button class="${scope === "all" ? "on" : ""}" data-act="hullScope" data-s="all" role="tab" aria-selected="${scope === "all"}">Whole fleet</button><button class="${scope === "one" ? "on" : ""}" data-act="hullScope" data-s="one" role="tab" aria-selected="${scope === "one"}">One ship type</button></div>
    ${scope === "one" ? `<div class="hfks">${ks.map(k => `<button class="${k === sel ? "on" : ""}" data-act="hullK" data-k="${k}">${esc(SH[k].n)}${hullOf(k) ? ` <i style="background:url(art/hull/${hullOf(k)}.webp?v=${HULL_TV}) center/220%"></i>` : ""}</button>`).join("")}</div>` : ""}
    <div class="hf2row">${hfSw("", !fin, "hullPick2")}${ok.map(f => hfSw(f, f === fin, "hullPick2")).join("")}</div>
    ${ok.length ? "" : `<button class="gwlink" data-act="premOpen">See the premium tiers ›</button>`}${lockLine}
    ${fin ? `<div class="hf2tr"><button class="hf2tog${tr || G.hfTrim ? " on" : ""}" data-act="hullTrimTog"><i></i>Two-tone trim</button>${tr || G.hfTrim ? `<div class="hf2row sm">${hfSw("", !tr, "hullTrim2")}${ok.filter(f => f !== fin).map(f => hfSw(f, f === tr, "hullTrim2")).join("")}</div>` : ""}</div>` : ""}
  </div>`; };
(function () {
  const types = () => S.hullScope === "one" || (!S.hullScope && hfScope() === "one") ? [SH[G.hullK] ? G.hullK : hfMine()[0] || "fighter"] : Object.keys(SH);
  const done = () => { dirty(); try { (sheet ? renderSheet : render)(true); } catch (e) { render(true); } };
  Object.assign(ACT, {
    hullScope: d => { S.hullScope = d.s === "one" ? "one" : "all"; done(); },   /* nothing changes until a finish is picked */
    hullPick2: d => { const f = d.f || ""; if (f && !hullOk(f)) return toast(`${HULL_F[f].n} isn't unlocked yet.`, "warn"); const L = types();
      S.hullF = Object.assign({}, S.hullF); S.hullT = Object.assign({}, S.hullT); for (const k of L) { if (f) S.hullF[k] = f; else { delete S.hullF[k]; delete S.hullT[k]; } if (f && S.hullT[k] === f) delete S.hullT[k]; }
      if (f) hullTex(f); toast(f ? `${L.length > 1 ? "Your whole fleet" : SH[L[0]].n}: ${HULL_F[f].n}.` : `${L.length > 1 ? "Your whole fleet" : SH[L[0]].n}: standard plating.`, "win"); try { if (f) fgSnd("fg_reveal"); } catch (e) {} done(); },
    hullTrim2: d => { const t = d.t || d.f || ""; if (t && !hullOk(t)) return; const L = types(); S.hullT = Object.assign({}, S.hullT); for (const k of L) { if (t && hullOf(k) && hullOf(k) !== t) S.hullT[k] = t; else delete S.hullT[k]; } if (t) hullTex(t); done(); },
    hullTrimTog: () => { const k = SH[G.hullK] ? G.hullK : hfMine()[0]; if (G.hfTrim || (k && hullTrimOf(k))) { G.hfTrim = 0; const L = types(); S.hullT = Object.assign({}, S.hullT); for (const x of L) delete S.hullT[x]; dirty(); } else G.hfTrim = 1; try { (sheet ? renderSheet : render)(true); } catch (e) {} } });
  const st = document.createElement("style");
  st.textContent = ".hf2 .hfprev canvas{height:170px}.hf2 .hfprev .hf2n{position:absolute;left:10px;bottom:8px;font:700 15px var(--f-display);color:#fff;text-shadow:0 1px 6px #000}.hf2 .hfprev .hf2n em{font:500 12px var(--f-body,inherit);color:#cfe;font-style:normal}"
    + ".hf2seg{display:flex;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:3px;gap:3px}.hf2seg button{all:unset;flex:1;text-align:center;cursor:pointer;font-size:12.5px;padding:8px 6px;border-radius:9px;color:var(--muted)}.hf2seg button.on{background:rgba(255,210,90,.16);color:#ffd25a;box-shadow:inset 0 0 0 1px rgba(255,210,90,.45)}"
    + ".hf2row{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:10px 6px}.hf2row.sm{grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:8px 4px;margin-top:8px}"
    + ".hf2s{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px;min-width:0}.hf2s i{width:46px;height:46px;border-radius:50%;box-shadow:0 0 0 1px rgba(255,255,255,.18),0 3px 10px rgba(0,0,0,.5);transition:transform .2s,box-shadow .2s}.hf2row.sm .hf2s i{width:34px;height:34px}"
    + ".hf2s small{font-size:10.5px;color:var(--muted);text-align:center;line-height:1.15;max-width:100%;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.hf2s.on i{box-shadow:0 0 0 2px #0b1118,0 0 0 4px #ffd25a,0 0 14px rgba(255,210,90,.55);transform:scale(1.06)}.hf2s.on small{color:#ffd25a}"
    + ".hf2lk{margin:0;font-size:11px;color:var(--muted);opacity:.85;display:flex;flex-wrap:wrap;gap:4px 12px}.hf2lk span::before{content:'🔒 ';opacity:.7}"
    + ".hf2tog{all:unset;cursor:pointer;display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted)}.hf2tog i{width:30px;height:17px;border-radius:9px;background:rgba(255,255,255,.15);position:relative;transition:background .2s}.hf2tog i::after{content:'';position:absolute;left:2px;top:2px;width:13px;height:13px;border-radius:50%;background:#cfd8e2;transition:left .2s}.hf2tog.on{color:#ffd25a}.hf2tog.on i{background:rgba(255,210,90,.55)}.hf2tog.on i::after{left:15px;background:#ffd25a}";
  document.head.appendChild(st);
})();
