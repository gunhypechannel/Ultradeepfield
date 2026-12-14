/* ---------- v1193 the companions, remastered and expanded (owner: "build it aLL") ----------
   New companions (all earned): nine Titan Hatchlings (the trophy relic of a first win over that Titan), the Mimic Pup (own six companions),
   the Sanctuary Familiar (own an Epic-or-better creature; it wears your best creature's portrait), five Elemental Motes (expand that
   element's rune ring once), the Pocket Cube Destroyer (a Cube or Omega trophy relic), Cosmic Koi (40 Void Tokens), the Salvage Bot
   (35 Void Tokens), the Alliance Standard Drone (be in an alliance at commander level 10), the Star Astrolabe (Astrophysics 8), the
   Prism Moth (win Best Dressed) and the Season Wisp (Void Pass tier 15 in a season; it keeps that season's colour).
   Remaster: in battle the escort is the companion itself, drawn from its own art, with its own slow behaviour (the Cube moves in front
   as a shield plate when the flagship is hit, the Eye watches the enemy side, the Crab walks the hull, serpents circle, drones sweep a
   scan, the koi swim a loop, the Mimic Pup turns into your other companions). Forms: Ascended (bond 5) adds a turning rune ring,
   Exalted (bond 10) a golden halo, in the Chamber and in battle. Moods in the Chamber after a win, a loss, or a long time away (never a
   voice). The Companion card: its forms, bond, battles together and its story. */
const CP_TIT = PN_DEF.map(D => [D.k, D.n, D.col || "#9fd4ff"]);
const CP_NEW = [
  ...CP_TIT.map(([k, n, c]) => ["h_" + k, `${n} Hatchling`, c, "hatch_" + k, "legendary", { tit: k }]),
  ["mimpup", "Mimic Pup", "#9cf6ff", "mimic", "epic", { cpn: 6 }],
  ["famil", "Sanctuary Familiar", "#7dffb8", "famil", "epic", { xsq: 3 }],
  ...Object.keys(ELEM).map(e => ["el_" + e, `${ELEM[e].n} Mote`, ELEM[e].col, "elem_" + e, "rare", { el: e }]),
  ["pcube", "Pocket Cube Destroyer", "#5dff9a", "pcube", "epic", { relx: "cube|omega" }],
  ["koi", "Cosmic Koi", "#ff9a5a", "koi", "rare", { vt: 40 }],
  ["salv", "Salvage Bot", "#ffc061", "salv", "rare", { vt: 35 }],
  ["aldrone", "Alliance Standard Drone", "#ffd36a", "aldrone", "epic", { al: 10 }],
  ["astro", "Star Astrolabe", "#e8c27a", "astrolabe", "epic", { astro: 8 }],
  ["moth", "Prism Moth", "#c9a6ff", "moth", "mythic", { bd: 1 }],
  ["swisp", "Season Wisp", "#bfe8ff", "swisp", "legendary", { swisp: 1 }]];
for (const [id, n, c, st, r, get] of CP_NEW) if (!CM_CP.some(x => x.id === id)) CM_CP.push({ id, n, c, st, r, get });
/* earning */
const cpRelHas = f => Object.keys(S && S.relic || {}).some(f);
{ const G1 = cmGetOk; cmGetOk = get => { if (!get) return false; try {
    if (get.tit) return cpRelHas(k => /^pn:/.test(k) && PN_M[k.slice(3)] === get.tit);
    if (get.cpn) return CM_CP.filter(c => c.id !== "mimpup" && (cmOf().own["cp:" + c.id] || (c.get && !c.get.cpn && !c.get.vt && G1(c.get)))).length >= get.cpn;
    if (get.xsq) return ((S.xs && S.xs.hab) || []).some(c => (c.rq | 0) >= get.xsq);
    if (get.el) return ringX(get.el) >= 2 || ringT(get.el) >= 1;
    if (get.relx) return cpRelHas(k => new RegExp(get.relx, "i").test(k));
    if (get.al) return !!(S && S.ally) && myCmdLv() >= get.al;
    if (get.astro) return ((S.r && S.r.astro) || 0) >= get.astro;
    if (get.bd) return !!(S.bdWk || S.bdWon);
    if (get.swisp) return !!(S.swisp && Object.keys(S.swisp).length);
  } catch (e) { return false; } return G1(get); }; }
{ const H1 = cmHow; cmHow = (kind, it) => { const g = it && it.get || {}; if (kind === "cp") { const D = g.tit && PN_DEF.find(x => x.k === g.tit);
    if (D) return `Win your first battle against ${D.n}, ${D.t} (its trophy relic hatches it)`;
    if (g.cpn) return `Own ${g.cpn} other companions: it learns to copy them`;
    if (g.xsq) return `Raise an Epic-or-better creature in the Xeno Sanctuary: your best one follows you`;
    if (g.el) return `Expand your ${ELEM[g.el].n} rune ring twice, or upgrade it once (now: ${ringX(g.el)} expansions, tier ${ringT(g.el)})`;
    if (g.relx) return `Win a trophy relic from a Cube Destroyer or the Omega Cube`;
    if (g.al) return `Join an alliance and reach commander level ${g.al}`;
    if (g.astro) return `Research Astrophysics to level ${g.astro}`;
    if (g.bd) return `Win Best Dressed in the galaxy for a week`;
    if (g.swisp) return `Reach Void Pass tier 15 in any season: it keeps that season's colour`; } return H1(kind, it); }; }
setInterval(() => { try { if (!S || !G.ready) return; const v = vpState(); if (v && typeof v.s === "number" && Math.floor((v.xp || 0) / VP_XP) >= 15 && !(S.swisp || {})[v.s]) { S.swisp = S.swisp || {}; S.swisp[v.s] = 1; S.swispC = v.s; dirty(); toast(`✦ A Season Wisp joined you, in the colours of ${COS_SEA[v.s]} (Chamber › Companions).`, "win"); } } catch (e) {} }, 60000);
const cpCol = it => it && it.id === "swisp" && S && S.swispC != null && COS_C2[S.swispC] ? COS_C2[S.swispC] : it ? it.c : "#c9a6ff";
/* the best creature for the Familiar: highest quality, then shiny, then growth */
function cpFamSp(X) { X = X || (S && S.xs) || {}; const h = (X.hab || []).slice().sort((a, b) => ((b.rq | 0) - (a.rq | 0)) || ((b.sh ? 1 : 0) - (a.sh ? 1 : 0)) || ((b.g | 0) - (a.g | 0))); return h[0] ? { sp: h[0].sp, sh: !!h[0].sh, rq: h[0].rq | 0 } : null; }
/* ---------- the new art (46 x 46, coloured by currentColor) ---------- */
const cpHatch = (k, u) => { const base = `<defs><radialGradient id="hb${u}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="currentColor" stop-opacity=".95"/><stop offset=".55" stop-color="currentColor" stop-opacity=".45"/><stop offset="1" stop-color="#0a0816"/></radialGradient><radialGradient id="hg${u}"><stop offset="0" stop-color="currentColor" stop-opacity=".5"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><circle cx="23" cy="25" r="20" fill="url(#hg${u})"/>`;
  const eyes = `<circle cx="20.3" cy="17.5" r="1.5" fill="#fff"/><circle cx="25.7" cy="17.5" r="1.5" fill="#fff"/><circle cx="20.6" cy="17.8" r=".7" fill="#0a0816"/><circle cx="26" cy="17.8" r=".7" fill="#0a0816"/>`;
  const body = `<ellipse cx="23" cy="29" rx="8.5" ry="7.5" fill="url(#hb${u})" stroke="currentColor" stroke-width=".5"/><circle cx="23" cy="18" r="6.6" fill="url(#hb${u})" stroke="currentColor" stroke-width=".5"/>`;
  const M = {
    sol: `<g class="cxcoil"><path d="M23 4 L24.4 7.6 L28 8 L25.2 10.4 L26 14 L23 12 L20 14 L20.8 10.4 L18 8 L21.6 7.6Z" fill="currentColor"/></g>${body}<g fill="none" stroke="#e7c58a" stroke-width="1.1"><circle cx="13" cy="30" r="2.2"/><circle cx="10" cy="33.5" r="2.2"/><circle cx="33" cy="30" r="2.2"/><circle cx="36" cy="33.5" r="2.2"/></g><path class="cxpulse" d="M23 25.5 L24.2 28.4 L27.2 28.6 L24.8 30.5 L25.6 33.4 L23 31.7 L20.4 33.4 L21.2 30.5 L18.8 28.6 L21.8 28.4Z" fill="#fff6d8"/>`,
    ves: `<path d="M15 24 C6 18 3 30 9 36 C12 32 14 29 16 28Z M31 24 C40 18 43 30 37 36 C34 32 32 29 30 28Z" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-width=".5"/>${body}<g fill="currentColor"><circle cx="19" cy="10.5" r=".9"/><circle cx="23" cy="9.3" r="1.1"/><circle cx="27" cy="10.5" r=".9"/></g><path class="cxpulse" d="M17 34 C20 38 26 38 29 34" fill="none" stroke="currentColor" stroke-width=".8" stroke-opacity=".7"/>`,
    nex: `<g fill="none" stroke="#5a4a2a" stroke-width="1.5" stroke-linecap="round"><path d="M18 35 C16 39 12 40 10 43 M23 36 L23 44 M28 35 C30 39 34 40 36 43"/></g><g fill="none" stroke="currentColor" stroke-width=".5" stroke-opacity=".7"><path d="M18 35 C16 39 12 40 10 43 M28 35 C30 39 34 40 36 43"/></g>${body}<path class="cxpulse" d="M23 11.5 C21 7 17 6 15.5 7.5 C18 8 20 9.5 23 11.5Z M23 11.5 C25 7 29 6 30.5 7.5 C28 8 26 9.5 23 11.5Z" fill="currentColor"/>`,
    xer: `<g class="cxcoil">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="23" cy="9" rx="2.6" ry="6" transform="rotate(${a} 23 18)" fill="currentColor" fill-opacity=".38" stroke="currentColor" stroke-width=".4"/>`).join("")}</g>${body}<circle class="cxpulse" cx="23" cy="29" r="2.2" fill="#ffe6ff"/>`,
    aur: `${body}<g fill="none" stroke="#dfeeff" stroke-width=".9" stroke-opacity=".9"><path d="M15 27 C17 22 29 22 31 27"/><path d="M15.5 31 C18 27 28 27 30.5 31"/><path d="M17.5 12.5 C20 10 26 10 28.5 12.5"/></g><path d="M23 34 L19 31.5 L19 27.5 L23 26 L27 27.5 L27 31.5Z" fill="currentColor" fill-opacity=".5" stroke="#dfeeff" stroke-width=".6"/>`,
    shv: `<ellipse class="cxpulse" cx="23" cy="8.5" rx="6.5" ry="1.8" fill="none" stroke="#fff3cf" stroke-width="1"/>${body}<g stroke="#fff3cf" stroke-width=".6" fill="none"><path d="M12 26 L34 26 M23 24 L23 27"/><path d="M12 26 L10 30 L14 30Z M34 26 L32 30 L36 30Z" fill="#fff3cf" fill-opacity=".6"/></g>`,
    qtz: `<path d="M9 36 C9 28 17 30 19 34 C21 38 29 40 31 33 C33 26 25 24 25 19" fill="none" stroke="url(#hb${u})" stroke-width="5.5" stroke-linecap="round"/><path d="M9 36 C9 28 17 30 19 34 C21 38 29 40 31 33 C33 26 25 24 25 19" fill="none" stroke="currentColor" stroke-width=".5"/><circle cx="24" cy="16.5" r="5.2" fill="url(#hb${u})" stroke="currentColor" stroke-width=".5"/><g class="cxpulse" fill="currentColor" fill-opacity=".85"><path d="M21 12.5 L16 6 L20.5 10Z M24 11.5 L23 4.5 L25.5 10.5Z M27 12.5 L31 6.5 L27.5 11Z"/></g><circle cx="22.4" cy="16" r="1.2" fill="#fff"/><circle cx="26.2" cy="16" r="1.2" fill="#fff"/><circle cx="22.6" cy="16.3" r=".55" fill="#0a0816"/><circle cx="26.4" cy="16.3" r=".55" fill="#0a0816"/>`,
    tha: `<g fill="none" stroke="#8a8f9c" stroke-width="2" stroke-linecap="round"><path d="M18.5 13 C15 9 15 5 17 3.5"/><path d="M27.5 13 C31 9 31 5 29 3.5"/></g>${body}<rect x="19" y="27" width="8" height="5" rx="1" fill="#2a2c36" stroke="#8a8f9c" stroke-width=".6"/><circle class="cxpulse" cx="23" cy="29.5" r="1.6" fill="#ffb15a"/>`,
    niv: `<g class="cxpulse" fill="#e8f6ff" stroke="currentColor" stroke-width=".4"><path d="M18 12 L16.5 5 L20 10.5Z M23 11 L23 3 L25 10Z M28 12 L29.5 5 L26 10.5Z"/></g>${body}<g stroke="#e8f6ff" stroke-width=".7" stroke-linecap="round"><path d="M23 25 L23 33 M19.5 27 L26.5 31 M26.5 27 L19.5 31"/></g>`,
    vor: `<path d="M16.5 12.5 L17 7 L20 10 L23 5.5 L26 10 L29 7 L29.5 12.5Z" fill="#9aa0ac" stroke="#d8dce4" stroke-width=".5"/>${body}<path d="M16 26 L30 26 L28.5 34 L17.5 34Z" fill="#4a4f5a" fill-opacity=".85" stroke="#d8dce4" stroke-width=".6"/><circle class="cxpulse" cx="23" cy="30" r="1.5" fill="currentColor"/>`,
    ifx: `<path class="cxpulse" d="M23 3 C27 7 29 9 27 13 C26 11 25 10.5 24.5 11.5 C25 9 23.5 7.5 23 6.5 C22.5 8.5 20 9 20.5 12 C18 10 18.5 6.5 23 3Z" fill="#ffb35a"/>${body}<path d="M31 32 C35 32 37 29 37 26 C38.5 29 38 33 34.5 35Z" fill="#ff7a3a" fill-opacity=".85"/>` };
  return `<svg viewBox="0 0 46 46">${base}${M[k] || body}${k === "qtz" ? "" : eyes}</svg>`; };
const cpElem = (e, u) => { const core = { fire: `<path d="M23 13 C28 18 29 22 27 27 C26 30 20 30 19 27 C17 22 20 19 23 13Z" fill="currentColor"/><path d="M23 19 C25 22 25.5 24 24.5 26.5 C23.5 28 22 27.5 21.5 26 C21 24 22 22 23 19Z" fill="#fff4d8"/>`,
    water: `<path d="M23 12 C27 18 29.5 21.5 29.5 24.5 C29.5 28 26.5 30.5 23 30.5 C19.5 30.5 16.5 28 16.5 24.5 C16.5 21.5 19 18 23 12Z" fill="currentColor"/><path d="M20 24 C20 26 21 27.5 22.5 28" stroke="#eaf8ff" stroke-width="1" fill="none" stroke-linecap="round"/>`,
    earth: `<path d="M23 13 L29.5 17 L29.5 26 L23 30.5 L16.5 26 L16.5 17Z" fill="currentColor"/><path d="M23 13 L23 30.5 M16.5 17 L29.5 26 M29.5 17 L16.5 26" stroke="#fff3cf" stroke-width=".5" stroke-opacity=".7"/>`,
    air: `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 19 C21 15 30 16 30 21 C30 24 26 25 24 23"/><path d="M14 25 C20 22 28 24 27.5 28 C27 30.5 24 30.5 23 29"/></g>`,
    spirit: `<path d="M23 12 L25 19.5 L32 21.5 L25 23.5 L23 31 L21 23.5 L14 21.5 L21 19.5Z" fill="currentColor"/><circle cx="23" cy="21.5" r="2" fill="#fff"/>` }[e];
  return `<svg viewBox="0 0 46 46"><defs><radialGradient id="eg${u}"><stop offset="0" stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><circle cx="23" cy="22" r="19" fill="url(#eg${u})"/>
    <circle class="cxdash" cx="23" cy="22" r="15" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 3.2" stroke-opacity=".8"/><circle cx="23" cy="22" r="11.5" fill="none" stroke="currentColor" stroke-width=".4" stroke-opacity=".5"/>
    <g class="cxcoil" fill="currentColor">${[0, 72, 144, 216, 288].map(a => `<path d="M23 5.3 L24.2 7 L23 8.7 L21.8 7Z" transform="rotate(${a} 23 22)"/>`).join("")}</g><g class="cxpulse">${core}</g></svg>`; };
Object.assign(CM_CPX, {
  ...Object.fromEntries(CP_TIT.map(([k]) => ["hatch_" + k, u => cpHatch(k, u)])),
  ...Object.fromEntries(Object.keys(ELEM).map(e => ["elem_" + e, u => cpElem(e, u)])),
  mimic: u => `<svg viewBox="0 0 46 46"><defs><linearGradient id="mp${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9fbff"/><stop offset=".5" stop-color="currentColor"/><stop offset="1" stop-color="#2a3a5a"/></linearGradient></defs>
    <g stroke="#2a3a5a" stroke-width="1.6" stroke-linecap="round"><path d="M15 34 L13 39 M20 35 L19.5 40 M26 35 L26.5 40 M31 34 L33 39"/></g>
    <path d="M12 22 L34 22 L34 35 L12 35Z" fill="url(#mp${u})" stroke="#e8fdff" stroke-width=".6"/><path class="cxsweep" d="M12 22 L34 22 L32 12 L14 12Z" fill="url(#mp${u})" stroke="#e8fdff" stroke-width=".6"/>
    <path d="M13 22 L16 25 L19 22 L22 25 L25 22 L28 25 L31 22 L34 22" fill="#fff" stroke="none"/><circle cx="18.5" cy="29" r="1.8" fill="#0a1220"/><circle cx="27.5" cy="29" r="1.8" fill="#0a1220"/><circle cx="19" cy="28.5" r=".6" fill="#fff"/><circle cx="28" cy="28.5" r=".6" fill="#fff"/>
    <path class="cxflick" d="M12 26 L34 26" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/></svg>`,
  famil: u => `<svg viewBox="0 0 46 46"><defs><radialGradient id="fm${u}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="currentColor" stop-opacity=".8"/><stop offset="1" stop-color="currentColor" stop-opacity=".05"/></radialGradient></defs><path d="M10 26 C10 15 17 9 24 9 C32 9 37 15 37 22 C37 30 31 34 24 34 C20 34 17 37 12 39 C14 35 10 32 10 26Z" fill="url(#fm${u})"/><circle cx="20" cy="20" r="1.6" fill="#0a1a12"/><circle cx="28" cy="20" r="1.6" fill="#0a1a12"/></svg>`,
  pcube: u => `<svg viewBox="0 0 46 46"><defs><linearGradient id="pc${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f46"/><stop offset="1" stop-color="#0b0d10"/></linearGradient></defs>
    <path d="M23 6 L39 14.5 L39 31.5 L23 40 L7 31.5 L7 14.5Z" fill="url(#pc${u})" stroke="#6b737c" stroke-width=".6"/><path d="M23 6 L39 14.5 L23 23 L7 14.5Z" fill="#4a5058"/><path d="M23 23 L23 40 M7 14.5 L23 23 L39 14.5" stroke="#1a1d22" stroke-width=".8" fill="none"/>
    <g class="cxpulse" stroke="currentColor" stroke-width=".7" fill="none"><path d="M15 10.3 L31 18.7 M31 10.3 L15 18.7 M11 21 L11 30 M15 23.2 L15 32.2 M31 23.2 L31 32.2 M35 21 L35 30"/></g><circle class="cxflick" cx="23" cy="31" r="1.4" fill="#ff5a5a"/></svg>`,
  koi: u => `<svg viewBox="0 0 46 46"><g class="cxcoil">${[0, 180].map((a, i) => `<g transform="rotate(${a} 23 23)"><path d="M23 6 C28 6 31 8.5 31 11 C31 13.5 28 16 23 16 C20 16 18 14.5 16.5 13 L12 15.5 L13 11 L12 6.5 L16.5 9 C18 7.5 20 6 23 6Z" fill="${i ? "#fff6ec" : "currentColor"}" stroke="#fff" stroke-width=".4"/><path d="M24 8 C26 9 26.5 11 25 13" fill="none" stroke="${i ? "currentColor" : "#fff6ec"}" stroke-width="2" stroke-linecap="round" stroke-opacity=".9"/><circle cx="28.5" cy="10" r=".8" fill="#141018"/></g>`).join("")}</g><circle cx="23" cy="23" r="3" fill="currentColor" fill-opacity=".18"/></svg>`,
  salv: u => `<svg viewBox="0 0 46 46"><path d="M23 9 L23 4" stroke="#8a8f9c" stroke-width="1"/><circle class="cxflick" cx="23" cy="3.5" r="1.4" fill="currentColor"/>
    <rect x="13" y="9" width="20" height="15" rx="3" fill="#3a3c44" stroke="#9aa0ac" stroke-width=".6"/><rect x="15" y="10.5" width="6" height="4" fill="#5a5e68"/><rect x="26" y="18" width="5" height="4" fill="#6a5a3a"/>
    <circle cx="23" cy="16.5" r="4.2" fill="#101218" stroke="#9aa0ac" stroke-width=".6"/><circle class="cxpulse" cx="23" cy="16.5" r="2.3" fill="currentColor"/>
    <rect x="15" y="25" width="16" height="10" rx="2" fill="#2c2e35" stroke="#9aa0ac" stroke-width=".6"/><path d="M15 27 L9 31 L10 35 M31 27 L37 31 L36 35" stroke="#8a8f9c" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M18 35 L17 40 M28 35 L29 40" stroke="#8a8f9c" stroke-width="2" stroke-linecap="round"/></svg>`,
  aldrone: u => `<svg viewBox="0 0 46 46"><path d="M23 18 L23 40" stroke="#c8ccd6" stroke-width="1"/><path class="cxsweep" d="M23 21 L38 22 C36 26 38 30 38 33 L23 32Z" fill="currentColor" fill-opacity=".85" stroke="#fff3cf" stroke-width=".5"/><path d="M27 25 L30 27.5 L27 30 L24 27.5Z" fill="#fff3cf" fill-opacity=".85"/>
    <ellipse cx="23" cy="14" rx="9" ry="4.5" fill="#2e323c" stroke="#c8ccd6" stroke-width=".6"/><ellipse cx="23" cy="13" rx="4" ry="2" fill="currentColor" fill-opacity=".8"/><g stroke="#c8ccd6" stroke-width=".8"><path d="M8 9 L16 12 M38 9 L30 12"/></g><g class="cxflick" fill="#c8ccd6" fill-opacity=".5"><ellipse cx="7" cy="8.5" rx="5" ry="1"/><ellipse cx="39" cy="8.5" rx="5" ry="1"/></g></svg>`,
  astrolabe: u => `<svg viewBox="0 0 46 46"><g fill="none" stroke="currentColor"><ellipse class="cxcoil" cx="23" cy="23" rx="18" ry="18" stroke-width="1.2" stroke-dasharray="1 2.4"/><g class="cxcoil"><ellipse cx="23" cy="23" rx="15" ry="6" stroke-width="1" transform="rotate(25 23 23)"/></g><g class="cxsweep"><ellipse cx="23" cy="23" rx="15" ry="6" stroke-width="1" transform="rotate(-35 23 23)"/></g><circle cx="23" cy="23" r="10" stroke-width=".6" stroke-opacity=".7"/></g>
    <path class="cxpulse" d="M23 17 L24.5 21.5 L29 23 L24.5 24.5 L23 29 L21.5 24.5 L17 23 L21.5 21.5Z" fill="#fff6dc"/><circle cx="38" cy="16.5" r="1.3" fill="#fff6dc"/><circle cx="9" cy="31" r="1" fill="#fff6dc"/></svg>`,
  moth: u => `<svg viewBox="0 0 46 46"><defs><linearGradient id="mo${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9cf6ff"/><stop offset=".35" stop-color="currentColor"/><stop offset=".7" stop-color="#ffb3e6"/><stop offset="1" stop-color="#fff2b0"/></linearGradient></defs>
    <g class="cxclawl"><path d="M22 20 C14 8 4 9 5 17 C6 22 14 24 22 22Z M22 23 C15 25 9 31 12 35 C15 37 20 31 22 25Z" fill="url(#mo${u})" fill-opacity=".85" stroke="#fff" stroke-width=".4"/></g>
    <g class="cxclawr"><path d="M24 20 C32 8 42 9 41 17 C40 22 32 24 24 22Z M24 23 C31 25 37 31 34 35 C31 37 26 31 24 25Z" fill="url(#mo${u})" fill-opacity=".85" stroke="#fff" stroke-width=".4"/></g>
    <ellipse cx="23" cy="23" rx="1.8" ry="7" fill="#2a2140" stroke="#fff" stroke-width=".4"/><path d="M22.4 16.5 C21 13 19 12 18 12 M23.6 16.5 C25 13 27 12 28 12" stroke="#fff" stroke-width=".5" fill="none"/><circle class="cxpulse" cx="11" cy="16" r="1.4" fill="#fff"/><circle class="cxpulse" cx="35" cy="16" r="1.4" fill="#fff"/></svg>`,
  swisp: u => `<svg viewBox="0 0 46 46"><defs><radialGradient id="sw${u}" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>
    <path class="cxsweep" d="M23 8 C30 15 33 22 31 29 C29.5 34 26 36 23 36 C18 36 15 32 15.5 27 C16 22 20 20 21 14 C22 17 23 19 25 20 C25 16 24 12 23 8Z" fill="url(#sw${u})"/><path d="M19 37 C17 40 15 41 12 41 M27 37 C29 40 31 41 34 41" stroke="currentColor" stroke-width=".8" stroke-opacity=".6" fill="none"/><circle cx="21" cy="28" r="1" fill="#0d1020"/><circle cx="25.5" cy="28" r="1" fill="#0d1020"/></svg>` });
/* ---------- in the Chamber: forms, moods, the Familiar's portrait, the Mimic Pup's copies, the Season Wisp's colour ---------- */
const cpMood = () => { const m = S && S.cpMood; if (!m) return ""; const a = Date.now() - m.at; if (a > 8 * 3600e3) return "sleep"; if (a < 2 * 3600e3) return m.w ? "happy" : "sad"; return ""; };
{ const c0 = cmCpHTML; cmCpHTML = function (id, o2) { let h = c0.apply(this, arguments); try { const it = CM_CP.find(x => x.id === id); if (!it || !h) return h; const other = !!G.cpOther, lv = other ? (G.cpOtherBond | 0) : cpBond(id).lv;
    if (id === "swisp") h = h.replace(/--cc:[^;"]+/, `--cc:${cpCol(it)}`);
    if (id === "famil") { const f = other ? G.cpOtherFam : cpFamSp(); if (f) h = h.replace("</svg>", `</svg><img class="cpfam${f.sh ? " sh" : ""}" src="${xsImg(f.sp)}" alt="">`).replace('class="cmcp', `style="--fc:${xsCol(f.sp)}" class="cmcp`); }
    if (id === "mimpup" && !other) { const own = CM_CP.filter(c => c.id !== "mimpup" && c.id !== "famil" && cmOf().own["cp:" + c.id]); if (own.length) { const c = own[Math.floor(Date.now() / 600000) % own.length]; h = h.replace(/<\/div>$/, `<div class="cpmimc">${c0(c.id)}</div></div>`); } }
    const extra = (lv >= 5 ? '<em class="cpf5"></em>' : "") + (lv >= 10 ? '<em class="cpf10"></em>' : "") + (!other && cmOf().eq.cp === id && cpMood() ? `<s class="cpmood ${cpMood()}"></s>` : "");
    if (extra) h = h.replace(/<\/div>$/, extra + "</div>"); if (!other && cmOf().eq.cp === id && cpMood()) h = h.replace('class="cmcp', `class="cmcp mood-${cpMood()}`); } catch (e) {} return h; }; }
{ const s0 = cmStage; cmStage = function (L, opt) { const mine = !L || !L.cpUid || L.cpUid === G.me; const keep = [G.cpOther, G.cpOtherBond, G.cpOtherFam]; if (!mine) { const P = lkPubFor(L.cpUid) || {}; G.cpOther = 1; G.cpOtherBond = P.cpb | 0; G.cpOtherFam = P.fam || null; }
    try { return s0.apply(this, arguments); } finally { [G.cpOther, G.cpOtherBond, G.cpOtherFam] = keep; } }; }
/* ---------- in battle: the companion itself, with its own slow behaviour ---------- */
const CP_BSVG = { orb: `<svg viewBox="0 0 46 46"><defs><radialGradient id="o" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><circle cx="23" cy="23" r="13" fill="url(#o)"/><ellipse cx="23" cy="23" rx="17" ry="5" fill="none" stroke="currentColor" stroke-width=".8" stroke-opacity=".7"/></svg>`,
  cube: `<svg viewBox="0 0 46 46"><path d="M23 7 L37 15 L37 31 L23 39 L9 31 L9 15Z" fill="#0d1a14" stroke="currentColor" stroke-width="1.2"/><path d="M23 7 L23 23 L37 31 M23 23 L9 31" stroke="currentColor" stroke-width=".8" fill="none"/><path d="M9 15 L23 23 L37 15" stroke="currentColor" stroke-width=".8" fill="none" stroke-opacity=".6"/></svg>`,
  shards: `<svg viewBox="0 0 46 46"><g fill="currentColor" fill-opacity=".75" stroke="#fff" stroke-width=".5"><path d="M17 8 L21 18 L17 30 L13 18Z"/><path d="M29 12 L33 21 L29 34 L25 21Z"/><path d="M23 22 L26 29 L23 40 L20 29Z"/></g></svg>`,
  dm: `<svg viewBox="0 0 46 46"><defs><radialGradient id="d" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#05030a"/><stop offset=".85" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><circle cx="23" cy="23" r="15" fill="url(#d)"/></svg>`,
  galaxy: `<svg viewBox="0 0 46 46"><g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M23 23 C23 14 34 14 35 22 C36 31 24 35 16 30" stroke-width="1.6"/><path d="M23 23 C23 32 12 32 11 24 C10 15 22 11 30 16" stroke-width="1.6" stroke-opacity=".7"/></g><circle cx="23" cy="23" r="3" fill="#fff"/></svg>`,
  eye: `<svg viewBox="0 0 46 46"><path d="M5 23 C12 12 34 12 41 23 C34 34 12 34 5 23Z" fill="#0b0a18" stroke="currentColor" stroke-width="1.2"/><circle cx="23" cy="23" r="7" fill="currentColor"/><circle cx="23" cy="23" r="3" fill="#05030a"/><circle cx="21" cy="21" r="1.2" fill="#fff"/></svg>`,
  drone: `<svg viewBox="0 0 46 46"><ellipse cx="23" cy="24" rx="11" ry="6" fill="#4a5462" stroke="#c8d0da" stroke-width=".6"/><circle cx="23" cy="24" r="2.6" fill="currentColor"/><g fill="#c8d0da" fill-opacity=".55"><ellipse cx="9" cy="17" rx="6" ry="1.2"/><ellipse cx="37" cy="17" rx="6" ry="1.2"/></g><path d="M13 20 L10 17 M33 20 L36 17" stroke="#c8d0da" stroke-width=".8"/></svg>`,
  station: `<svg viewBox="0 0 46 46"><ellipse cx="23" cy="23" rx="17" ry="6.5" fill="none" stroke="#c8d0da" stroke-width="2.2"/><ellipse cx="23" cy="23" rx="17" ry="6.5" fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray="2 3"/><rect x="20" y="15" width="6" height="16" rx="2" fill="#3a4250" stroke="#c8d0da" stroke-width=".6"/><circle cx="23" cy="23" r="1.8" fill="currentColor"/></svg>`,
  wisp: `<svg viewBox="0 0 46 46"><defs><radialGradient id="w" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><path d="M23 7 C30 15 32 22 30 29 C28 34 18 34 16 29 C14 23 20 19 21 13 C22 17 24 19 25 20 C25 16 24 11 23 7Z" fill="url(#w)"/></svg>` };
const CP_IMG = {}; const cpRgba = (h, a) => { const m = /^#([0-9a-f]{6})$/i.exec(h || ""); if (!m) return `rgba(200,180,255,${a})`; const n = parseInt(m[1], 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
function cpSprite(it, fam) { const col = cpCol(it), key = it.id + "|" + col + "|" + (fam ? fam.sp : ""); if (CP_IMG[key]) return CP_IMG[key];
  let svg = CM_CPX[it.st] ? CM_CPX[it.st]("b" + it.id) : CP_BSVG[it.st] || CP_BSVG.orb; svg = svg.replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="138" height="138" style="color:${col}" `);
  const im = new Image(); im.decoding = "async"; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); const o = { im, fam: null };
  if (it.id === "famil" && fam) { const f = new Image(); f.decoding = "async"; f.src = xsImg(fam.sp); o.fam = f; o.famCol = xsCol(fam.sp); o.sh = fam.sh; } return (CP_IMG[key] = o); }
function cpEscDraw(ctx, o) { const { cx, cy, L, face, t } = o, it = o.cp; if (!it) return; const S2 = cpSprite(it, o.fam), cc = cpCol(it), sz = L * .24, bob = Math.sin(t * .0009) * L * .025;
  let ex = cx - face * L * .58 + Math.sin(t * .0005) * L * .03, ey = cy - L * .3 + bob, rot = 0, alpha = 1;
  const st = it.st, hit = Math.min(1, (o.wd || 0) * 3);
  if (st === "cube" || st === "pcube") { ex += (cx + face * L * .42 - ex) * hit; ey += (cy - L * .05 - ey) * hit; }
  else if (st === "crab") { ex = cx + Math.sin(t * .00022) * L * .2; ey = cy - L * .14; }
  else if (st === "levm" || st === "hatch_qtz" || st === "aexm") { const a = t * .00028; ex = cx + Math.cos(a) * L * .64; ey = cy + Math.sin(a) * L * .22 - L * .04; rot = Math.atan2(Math.cos(a) * .22, -Math.sin(a)) * .35; }
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  if (o.bond >= 5) { ctx.globalAlpha = .55; ctx.strokeStyle = cc; ctx.lineWidth = Math.max(1, L * .004); ctx.setLineDash([L * .012, L * .02]); ctx.lineDashOffset = -t * .006; ctx.beginPath(); ctx.ellipse(ex, ey, sz * .78, sz * .26, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
  ctx.globalAlpha = .4; ctx.drawImage(glowSprite(o.fam && S2.famCol || cc), ex - sz, ey - sz, sz * 2, sz * 2);
  if (o.bond >= 10) { ctx.globalAlpha = .7; ctx.strokeStyle = "rgba(255,224,138,.95)"; ctx.lineWidth = Math.max(1, L * .005); ctx.beginPath(); ctx.ellipse(ex, ey - sz * .62, sz * .36, sz * .1, 0, 0, 7); ctx.stroke(); }
  if ((st === "drone" || st === "cdrone" || st === "salv" || st === "eye") && o.bt) { const sw = Math.sin(t * .00035) * L * .08, tx = ex + face * L * .55; const g = ctx.createLinearGradient(ex, ey, tx, ey); g.addColorStop(0, cpRgba(cc, .33)); g.addColorStop(1, cpRgba(cc, 0)); ctx.globalAlpha = .5; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(tx, ey - L * .1 + sw); ctx.lineTo(tx, ey + L * .1 + sw); ctx.closePath(); ctx.fill(); }
  if ((st === "cube" || st === "pcube") && hit > .05) { ctx.globalAlpha = .45 * hit; ctx.strokeStyle = cc; ctx.lineWidth = Math.max(1.5, L * .01); ctx.beginPath(); ctx.ellipse(ex + face * sz * .55, ey, sz * .18, sz * .75, 0, 0, 7); ctx.stroke(); }
  ctx.restore(); ctx.save();
  const drawIt = (im, a) => { if (!im || !im.complete || !im.naturalWidth) return; ctx.globalAlpha = a; ctx.translate(ex, ey); if (rot) ctx.rotate(rot); if (st === "koi" || st === "astrolabe") ctx.rotate(t * (st === "koi" ? .00022 : .00008)); ctx.drawImage(im, -sz / 2, -sz / 2, sz, sz); };
  if (st === "mimic" && o.mim && o.mim.length) { const per = 9000, k = Math.floor(t / per), ph = (t % per) / per, cur = k % (o.mim.length + 1), cOf = i => i === 0 ? S2.im : cpSprite(o.mim[i - 1]).im;
    const fade = ph > .85 ? (ph - .85) / .15 : 0; ctx.save(); drawIt(cOf(cur), alpha * (1 - fade)); ctx.restore(); if (fade) { ctx.save(); drawIt(cOf((cur + 1) % (o.mim.length + 1)), alpha * fade); ctx.restore(); } }
  else if (o.fam && S2.fam && S2.fam.complete && S2.fam.naturalWidth) { ctx.save(); ctx.translate(ex, ey); ctx.beginPath(); ctx.arc(0, 0, sz * .42, 0, 7); ctx.clip(); ctx.globalAlpha = .95; const im = S2.fam, k2 = Math.max(sz * .84 / im.naturalWidth, sz * .84 / im.naturalHeight); ctx.drawImage(im, -im.naturalWidth * k2 / 2, -im.naturalHeight * k2 / 2, im.naturalWidth * k2, im.naturalHeight * k2); ctx.restore();
    ctx.save(); ctx.globalAlpha = .9; ctx.strokeStyle = S2.sh ? `hsl(${(t * .02) % 360},90%,75%)` : S2.famCol; ctx.lineWidth = Math.max(1, L * .006); ctx.beginPath(); ctx.arc(ex, ey, sz * .44, 0, 7); ctx.stroke(); ctx.restore(); }
  else { ctx.save(); drawIt(S2.im, alpha); ctx.restore(); }
  if (st === "eye") { ctx.save(); ctx.globalAlpha = .9; ctx.drawImage(glowSprite("#ffffff"), ex + face * sz * .1 - sz * .07, ey - sz * .07, sz * .14, sz * .14); ctx.restore(); }
  ctx.restore(); }
/* the companions a Mimic Pup can turn into, and the Familiar's creature, for you and (published) for others */
const cpMimList = () => CM_CP.filter(c => c.id !== "mimpup" && c.id !== "famil" && cmOf().own["cp:" + c.id]).slice(0, 8);
{ const x0 = lkFxCtx; lkFxCtx = function () { const X = x0.apply(this, arguments); try { X.fam = cpFamSp(); X.mim = cpMimList(); } catch (e) {} return X; }; }
{ const p0 = lkPubOf; lkPubOf = function () { const o = p0.apply(this, arguments); try { if (o) { const f = cpFamSp(); if (f) o.fam = { sp: f.sp, sh: f.sh ? 1 : 0 }; if (S.swispC != null) o.swc = S.swispC | 0; } } catch (e) {} return o; }; }
{ const c0 = lkPubClean; lkPubClean = function (v) { const o = c0.apply(this, arguments); try { if (o && v.fam && typeof v.fam.sp === "string" && (XS[v.fam.sp] || XS_EVN[v.fam.sp])) o.fam = { sp: v.fam.sp, sh: !!v.fam.sh }; } catch (e) {} return o; }; }
{ const x1 = lkFxCtxOf; lkFxCtxOf = function (uid) { const X = x1.apply(this, arguments); try { const L = lkPubFor(uid); X.fam = L && L.fam || null; X.mim = []; } catch (e) {} return X; }; }
/* ---------- the Companion card ---------- */
function cpCardHTML() { const id = sheet.id || (cmOf().eq.cp), it = CM_CP.find(x => x.id === id); if (!it) return `<div class="hd"><div><h2>Companion</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div><p class="note">Wear a companion first.</p>`;
  const own = cmHas("cp", id), b = cpBond(id), worn = cmOf().eq.cp === id, L = CP_LORE[id] || [], bat = (S.cpBat || {})[id] || 0, R = { common: "#9fb6c4", rare: "#5ab8ff", epic: "#c07aff", legendary: "#ffc94a", mythic: "#ff7ad9" }[it.r] || "#c9a6ff";
  return `<div class="hd"><div><div class="chapter" style="color:${R}">${esc(it.r || "")} companion</div><h2>${esc(it.n)}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
  <div class="cpcbig" style="--rc:${R}"><div class="cpcz">${cmCpHTML(id)}</div></div>
  ${own ? "" : `<p class="note">🔒 ${esc(cmHow("cp", it))}</p>`}
  <div class="lkforms">${[[0, "Base form", "As it first came to you"], [5, "Ascended", "A turning rune ring"], [10, "Exalted", "The ring and a golden halo"]].map(([n, a, d]) => `<div class="${own && b.lv >= n ? "on" : ""}"><b>${a}</b><small>${own && b.lv >= n ? d : `Bond level ${n}`}</small></div>`).join("")}</div>
  ${own ? `<div class="cpcst"><span><b>${b.lv}</b><small>Bond level</small></span><span><b>${fmt(bat)}</b><small>Battles together</small></span><span><b>${b.nx ? Math.round(b.p * 100) + "%" : "Full"}</b><small>To next level</small></span></div>` : ""}
  ${L.length ? `<div class="cplore"><small>Its story</small>${L.map((t, i) => own && b.lv >= CP_LORE_L[i] ? `<p>${esc(t)}</p>` : `<p class="seal">Sealed · opens at bond level ${CP_LORE_L[i]}</p>`).join("")}</div>` : ""}
  ${own ? (worn ? `<p class="note" style="text-align:center">✓ Flying with you</p>` : `<button class="btn amber wide" data-act="cpWear" data-id="${id}">Wear ${esc(it.n)}</button>`) : ""}`; }
setTimeout(() => Object.assign(ACT, { cpCard: d => openSheet({ type: "cpcard", id: d.id || cmOf().eq.cp }), cpWear: d => { if (!cmHas("cp", d.id)) return; const M = cmOf(); M.eq.cp = d.id; dirty(); flush(); toast(`${(CM_CP.find(x => x.id === d.id) || {}).n || "Your companion"} flies with you now.`, "win"); renderSheet(); } }), 0);
{ const h0 = cpBondHTML; cpBondHTML = function () { const h = h0.apply(this, arguments); try { const id = cmOf().eq.cp; if (id) return h.replace(/<\/div>\s*$/, `<button class="btn ghost sm cpcbtn" data-act="cpCard" data-id="${id}">Companion card ›</button></div>`); } catch (e) {} return h; }; }
{ const h1 = lkFxHTML; lkFxHTML = function () { let h = h1.apply(this, arguments); try { if (sheet.fk === "es" && cmOf().eq.cp) h += `<button class="btn ghost wide" data-act="cpCard">✦ Companion card</button>`; } catch (e) {} return h; }; }
/* moods, battles together, and a hatchling's arrival */
{ const r1 = recordBattle; recordBattle = function (rep) { const had = rep && rep.recDone, rel0 = Object.assign({}, S.relic || {}); const r = r1.apply(this, arguments);
    try { if (rep && !had && rep.recDone && !rep.test) { const w = repWin(rep), id = cmOf().eq.cp; S.cpMood = { w: !!w, at: Date.now() }; if (id) { S.cpBat = S.cpBat || {}; S.cpBat[id] = (S.cpBat[id] || 0) + 1; }
      for (const k in S.relic || {}) if (!rel0[k] && /^pn:/.test(k)) { const T = PN_M[k.slice(3)], c = CM_CP.find(x => x.id === "h_" + T); if (c && !cmOf().own["cp:" + c.id] && cmHas("cp", c.id)) toast(`🥚 A ${c.n} hatched from your trophy relic. It's waiting in the Chamber.`, "win"); } dirty(); } } catch (e) {} return r; }; }
Object.assign(CP_LORE, {
  h_sol: ["It hatched from the warmth your victory left in the relic.", "It carries a little star and two chain links, and will not let go of either.", "Solarion was chained. Its hatchling chose you freely."],
  h_ves: ["Its veil-wings are thinner than light. You only see them when it turns.", "It hides behind you when strangers are near, then watches them for a long time.", "The Veil Empress kept secrets. This one keeps yours."],
  h_nex: ["Little roots trail from its feet wherever it rests.", "Leaves sprout from its head after every win, and fall after every loss.", "It is a seed of the Worldroot. One day it will need somewhere to grow."],
  h_xer: ["Its petals open a little wider every day it spends with you.", "Where it sleeps, the air smells like flowers that do not exist yet.", "The Reality Bloom unfolded worlds. This one is still learning to unfold itself."],
  h_aur: ["Its shell is made of plates that click shut when danger is near.", "It always sits between you and the door.", "The Eternal Bastion never fell. Its hatchling does not plan to either."],
  h_shv: ["It holds a pair of tiny scales and weighs everything it finds.", "It tilts its head at every choice you make, as if keeping score.", "The Celestial Arbiter judged the stars. Its hatchling has decided about you."],
  h_qtz: ["A feathered little serpent that rides the air currents of your bridge.", "When it is happy, the lights flicker as if a storm were passing.", "The Celestial Tempest was a storm with a mind. This is the first breeze of it."],
  h_tha: ["Its horns are warm, like iron just out of the forge.", "It taps on the hull at night, shaping something only it can see.", "The Worldforger made worlds. Its hatchling is starting small."],
  h_ifx: ["Its crest is a flame that never burns what it loves.", "It falls asleep curled round the warmest reactor on the ship.", "The First Flame lit the dark. A spark of it lights your way now."],
  h_niv: ["Frost crystals grow on its crown and never melt.", "It breathes on the viewports and draws stars in the frost.", "The Frozen Eternal waited an age. Its hatchling is very good at waiting for you."],
  h_vor: ["It wears a little iron crown and a breastplate it will not take off.", "It stands guard at the hatch every time the fleet docks.", "The Iron Sovereign ruled with iron. Its hatchling rules only your heart."],
  mimpup: ["It looked like a crate until it blinked.", "It copies whatever companion it saw last, badly, and is very proud of it.", "Mimics copy to hunt. This one copies to belong."],
  famil: ["The bravest creature in your Sanctuary, following you as a gentle light.", "It finds its way back to you no matter how far the fleet flies.", "Every creature you raise teaches it a little more about you."],
  el_fire: ["A mote of living flame from your Fire ring.", "It flickers brighter when the guns are loud.", "The fire runes hum when it passes."], el_water: ["A droplet that never falls.", "It ripples whenever a shield takes a hit.", "The water runes grow calm when it is near."],
  el_earth: ["A crystal of the deep stone, turning slowly.", "It is heavy for its size, and very patient.", "The earth runes settle when it rests."], el_air: ["A little whirlwind that never quite stops.", "It tugs at the flags on the bridge for fun.", "The air runes sing when it spins."],
  el_spirit: ["A four-pointed spark of spirit light.", "It is quiet. It notices everything.", "The spirit runes glow softly when it watches you."],
  pcube: ["A Cube Destroyer, small enough to fit in your hand, and just as sure of itself.", "Its seams glow green when it is calm and red when it is not.", "It has never once lost a staring contest."],
  koi: ["Two glowing fish that swim loops through open space.", "They always swim in opposite directions and always meet again.", "Sailors say koi in the void bring fleets safely home."],
  salv: ["Built from forge scraps, no two of its plates match.", "It collects bolts from every wreck it passes.", "It was made from what was left. It thinks that is the best way to be made."],
  aldrone: ["It flies your alliance's colours wherever you go.", "In a Joint Strike it flies a little higher.", "Every commander who flies under that banner is its friend."],
  astro: ["Brass rings that turn to the stars you have reached.", "It adds a new mark each time your astrophysics grows.", "It is drawing a map of every sky you will ever see."],
  moth: ["Its wings hold every colour of the best-dressed commander in the galaxy.", "It rests on the brightest thing in the room, which is usually you.", "It was won by style, and it never lets you forget it."],
  swisp: ["A wisp that wears the colours of the season you found it in.", "It glows a little when that season's music plays.", "Seasons end. This one stayed."] });
