/* ---------- v922 Commander Chamber: six more companions drawn in code (SVG), and companions earned from the evolving sets ---------- */
let cmCpN = 0;
/* each drawing is 46x46; currentColor is the companion's colour; ids carry a counter so gradients never clash between copies */
const CM_CPX = {
  cdrone: u => `<svg viewBox="0 0 46 46"><defs><linearGradient id="cdh${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a6c78"/><stop offset=".55" stop-color="#1c1d24"/><stop offset="1" stop-color="#07070a"/></linearGradient><linearGradient id="cdb${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".5"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
    <path class="cxsweep" d="M23 23 L14 46 L32 46Z" fill="url(#cdb${u})"/>
    <path d="M1 14 L9 15.5 L13 22 L5 20.5Z M45 14 L37 15.5 L33 22 L41 20.5Z" fill="#17181e" stroke="currentColor" stroke-width=".6" stroke-opacity=".8"/>
    <path d="M8 16.5 L15.5 10.5 L30.5 10.5 L38 16.5 L32 25 L14 25Z" fill="url(#cdh${u})" stroke="#9aa0ac" stroke-width=".5"/>
    <path d="M15.5 10.5 L23 14 L30.5 10.5" fill="none" stroke="#c8ccd6" stroke-width=".4" opacity=".6"/>
    <rect class="cxpulse" x="14.5" y="16.6" width="17" height="2.6" rx="1.3" fill="currentColor"/>
    <circle cx="23" cy="17.9" r="1.5" fill="#fff"/></svg>`,
  holo: u => `<svg viewBox="0 0 46 46"><defs><radialGradient id="hoc${u}"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>
    <g class="cxflick" fill="none" stroke="currentColor" stroke-width=".8">
      <polygon points="23,5 38,14 38,32 23,41 8,32 8,14" stroke-opacity=".85"/>
      <path d="M23 5 L23 41 M8 14 L38 32 M38 14 L8 32 M23 5 L8 32 L38 32Z M23 41 L8 14 L38 14Z" stroke-opacity=".35"/>
      <path d="M10 19 H36 M9 23 H37 M10 27 H36" stroke-opacity=".18" stroke-width=".5"/></g>
    <circle cx="23" cy="23" r="7" fill="url(#hoc${u})" class="cxpulse"/>
    <ellipse class="cxdash" cx="23" cy="23" rx="21" ry="6" fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray="3 4" stroke-opacity=".7"/></svg>`,
  crab: u => `<svg viewBox="0 0 46 46"><defs><radialGradient id="crs${u}" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#3c6a70"/><stop offset=".55" stop-color="#14262c"/><stop offset="1" stop-color="#05090c"/></radialGradient></defs>
    <g stroke="#1e3a40" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M14 27 L7 31 L5 36 M15 30 L9 35 L8 40 M31 30 L37 35 L38 40 M32 27 L39 31 L41 36"/></g>
    <g stroke="currentColor" stroke-width=".5" stroke-opacity=".6" fill="none"><path d="M14 27 L7 31 L5 36 M32 27 L39 31 L41 36"/></g>
    <g class="cxclawl"><path d="M15 21 L9 16 L5 9" stroke="#1e3a40" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M5.5 10 C0.5 8 0.5 2.5 5 1.5 C4 4 5 6 7.5 7.5Z M5.5 10 C5 6.5 7.5 4.5 10 5.5 C8.5 6.5 7.5 8 7.5 9.5Z" fill="url(#crs${u})" stroke="currentColor" stroke-width=".5"/></g>
    <g class="cxclawr"><path d="M31 21 L37 16 L41 9" stroke="#1e3a40" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M40.5 10 C45.5 8 45.5 2.5 41 1.5 C42 4 41 6 38.5 7.5Z M40.5 10 C41 6.5 38.5 4.5 36 5.5 C37.5 6.5 38.5 8 38.5 9.5Z" fill="url(#crs${u})" stroke="currentColor" stroke-width=".5"/></g>
    <path d="M10 25 C10 16 16 13 23 13 C30 13 36 16 36 25 C36 31 30 33 23 33 C16 33 10 31 10 25Z" fill="url(#crs${u})" stroke="#4a7a80" stroke-width=".6"/>
    <path class="cxpulse" d="M15 21.5 L23 17.5 L31 21.5 M13.5 26.5 L23 23 L32.5 26.5 M17 30 L23 28 L29 30" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="22" r=".9" fill="currentColor"/><circle cx="32" cy="22" r=".9" fill="currentColor"/>
    <path d="M19 14 L17 9 M27 14 L29 9" stroke="#2a4a50" stroke-width="1.2"/><circle cx="17" cy="8.5" r="1.6" fill="currentColor"/><circle cx="29" cy="8.5" r="1.6" fill="currentColor"/>
    <circle cx="17" cy="8.5" r=".6" fill="#fff"/><circle cx="29" cy="8.5" r=".6" fill="#fff"/></svg>`,
  levm: u => `<svg viewBox="0 0 46 46"><defs><linearGradient id="lvb${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a1a12"/><stop offset="1" stop-color="#060302"/></linearGradient></defs>
    <radialGradient id="lvg${u}"><stop offset="0" stop-color="currentColor" stop-opacity=".45"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient><circle cx="23" cy="23" r="10" fill="url(#lvg${u})" class="cxpulse"/>
    <path d="M9.5 12.6 Q7.4 16 7 19.5" fill="none" stroke="#1a0f0a" stroke-width="2.6" stroke-linecap="round" class="cxcoil"/>
    <g class="cxcoil">
      <path d="M23 6 A17 17 0 1 1 9.5 12.6" fill="none" stroke="url(#lvb${u})" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M23 6 A17 17 0 1 1 9.5 12.6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="1.6 2.4" stroke-linecap="round" opacity=".95"/>
      <path d="M23 2.2 C27.5 2.4 30 4.6 30.5 6.4 C27.6 7.6 25 9 22.8 9.8 Z" fill="url(#lvb${u})" stroke="#ffd36b" stroke-width=".5"/>
      <path d="M26 3.2 L24.5 0.4 M28 4 L28.8 1" stroke="#ffd36b" stroke-width=".8" stroke-linecap="round"/>
      <circle cx="27.4" cy="5.6" r="1" fill="currentColor"/><circle cx="27.4" cy="5.6" r=".4" fill="#fff"/></g></svg>`,
  aexm: u => `<svg viewBox="0 0 46 46"><defs><linearGradient id="axc${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="currentColor"/><stop offset="1" stop-color="#0a2a4a"/></linearGradient><linearGradient id="axt${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef4fa"/><stop offset="1" stop-color="#6a7888"/></linearGradient></defs>
    <g class="cxshard"><path d="M23 1 L26 7 L23 9 L20 7Z" fill="url(#axt${u})"/><path d="M23 45 L26 39 L23 37 L20 39Z" fill="url(#axt${u})"/></g>
    <g class="cxshard2"><path d="M3 23 L9 20 L11 23 L9 26Z" fill="url(#axt${u})"/><path d="M43 23 L37 20 L35 23 L37 26Z" fill="url(#axt${u})"/></g>
    <path d="M23 10 L33 23 L23 36 L13 23Z" fill="url(#axc${u})" stroke="#e8f8ff" stroke-width=".6"/>
    <path d="M23 10 L23 36 M13 23 L33 23 M23 10 L18 23 L23 36 M23 10 L28 23 L23 36" fill="none" stroke="#fff" stroke-width=".35" opacity=".6"/>
    <circle class="cxpulse" cx="23" cy="23" r="3" fill="#fff" style="filter:drop-shadow(0 0 3px currentColor)"/></svg>`,
  relic: u => `<svg viewBox="0 0 46 46"><defs><linearGradient id="rls${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3530"/><stop offset=".5" stop-color="#6a6258"/><stop offset="1" stop-color="#1a1714"/></linearGradient></defs>
    <ellipse class="cxdash" cx="23" cy="24" rx="20" ry="5" fill="none" stroke="currentColor" stroke-width=".6" stroke-dasharray="1 3" stroke-opacity=".8"/>
    <path d="M23 3 L31 14 L28 40 L18 40 L15 14Z" fill="url(#rls${u})" stroke="#8a7e6c" stroke-width=".5"/>
    <path d="M23 3 L23 40 M15 14 L31 14" fill="none" stroke="#1a1612" stroke-width=".5" opacity=".7"/>
    <g class="cxpulse" fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round"><path d="M20.5 18 L23 16 L25.5 18 M21 22 H25 M23 22 V26 M20.5 30 C22 28.5 24 28.5 25.5 30 M22 34 L24 34"/></g>
    <circle cx="23" cy="10" r="1.3" fill="currentColor"/></svg>`
};
const cmCpSvg = st => CM_CPX[st] ? CM_CPX[st](++cmCpN) : "";
/* the six companions are earned from the evolving sets (stage III) or bought */
{ const G0 = cmGetOk; cmGetOk = get => !!get && (get.evo ? cmEvoAt(get.evo[0]).st >= get.evo[1] : G0(get)); }
{ const H0 = cmHow; cmHow = (kind, it) => { const g = it && it.get || {}; if (kind !== "o" && g.evo) { const e = CM_EVO.find(x => x.id === g.evo[0]), st = cmEvoAt(g.evo[0]).st, R = ["0", "I", "II", "III", "IV", "V"]; return `Reach stage ${R[g.evo[1]]} of ${e ? e.n : "an evolving set"} (you are at ${st ? "stage " + R[st] : "the start"})`; } return H0(kind, it); }; }
/* the Evolving tab lists what a set also earns: companions (stage III) and an energy colour (stage V) */
const cmEvoGifts = e => { const R = ["", "I", "II", "III", "IV", "V"], g = [...CM_CP.filter(c => c.get && c.get.evo && c.get.evo[0] === e.id).map(c => [c.get.evo[1], `the <b style="color:${c.c}">${esc(c.n)}</b> companion`]),
  ...(typeof CM_PAL !== "undefined" ? CM_PAL : []).filter(p => p.get && p.get.evo && p.get.evo[0] === e.id).map(p => [p.get.evo[1], `the <b style="color:${p.a1}">${esc(p.n)}</b> energy colour`])].sort((a, b) => a[0] - b[0]);
  return g.length ? `<small class="note cmevg">${g.map(([k, t]) => `Stage ${R[k]}: ${t}`).join(" · ")}</small>` : ""; };
(function () { const el = document.createElement("style"); el.id = "cmcss6"; el.textContent = `
.cmcp.cx{width:46px;height:46px}.cmcp.cx svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;color:var(--cc);filter:drop-shadow(0 0 4px color-mix(in srgb,var(--cc) 55%,transparent))}
.cmcp.cx .cxpulse{animation:cxpulse 4s ease-in-out infinite}
.cmcp.cx .cxflick{animation:cxflick 7s steps(1,end) infinite}
.cmcp.cx .cxdash{animation:cxdash 24s linear infinite}
.cmcp.cx .cxsweep{transform-origin:23px 23px;transform-box:view-box;animation:cxsweep 9s ease-in-out infinite alternate}
.cmcp.cx .cxcoil{transform-origin:23px 23px;transform-box:view-box;animation:cmspin 46s linear infinite}
.cmcp.cx .cxclawl{transform-origin:15px 21px;transform-box:view-box;animation:cxclaw 6s ease-in-out infinite}
.cmcp.cx .cxclawr{transform-origin:31px 21px;transform-box:view-box;animation:cxclaw 6s ease-in-out infinite reverse}
.cmcp.cx .cxshard,.cmcp.cx .cxshard2{transform-origin:23px 23px;transform-box:view-box;animation:cxout 6s ease-in-out infinite}.cmcp.cx .cxshard2{animation-delay:-3s}
.cmst.calm .cmcp.cx *{animation:none!important}
.cmevg{display:block;margin-top:3px;opacity:.9}
@keyframes cxpulse{0%,100%{opacity:.75}50%{opacity:1}}
@keyframes cxflick{0%,46%,50%,100%{opacity:1}47%{opacity:.55}}
@keyframes cxdash{to{stroke-dashoffset:-70}}
@keyframes cxsweep{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
@keyframes cxclaw{0%,100%{transform:rotate(0)}50%{transform:rotate(-7deg)}}
@keyframes cxout{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}`; document.head.appendChild(el); })();
