/* ---------- v895 the Lantern pages remastered, and the Advisor speaks for the Lanterns (owner: "the advisor better voice lantern stuff,
   those pages look like they could also need a remaster"). Each Lantern opens on its portrait (rendered from the map), its light as a
   slowly breathing ring that empties as the Choir puts it out, and the Watch, Lantern light and the Rekindling as panels in its colour.
   The Finder shows each Lantern's face. ---------- */
const BIN_COL = ["#ffd9a0", "#ff8a5a", "#a8d8ff", "#ffb070", "#c8a0ff"];
const LN_SAY = {
  first: "The Rim Lanterns, Commander. The old charts say the Architects hung them out there, so anything coming home out of the dark would know where the light begins.",
  0: "Hesper and Vael. When you can see the gold and the blue together, you're facing home.",
  1: "The Forge Twins. The red one has been tearing its sister apart for a billion years. Slowly.",
  2: "Iselle's Mirror. Two suns so alike, the first charts drew them as one star, seen twice.",
  3: "The Ember Pair. Every colony ship that ever crossed the Rim passed between them. Captains still drink to them before a long jump.",
  4: "Nhal and Sora. Their fire runs the wrong way round, and nobody knows why. The Choir's scouts were first seen in their light.",
  watch: "Our ships are on watch at the Lantern, Commander. As long as they're there, the dark has to wait.",
  home: "The watch is over. Our ships are home, and the Lantern held.",
  dark: "Commander... one of the Rim Lanterns just went out. The Choir has reached the edge of everything.",
  rek: "Look at it burn, Commander. Your name is in that light now.",
  lit: "The Lanterns are burning again. All five. Whoever comes home now will find the way." };
function lnSay(k, id) { try { S.lnSaid = S.lnSaid || {}; const key = id || String(k); if (S.lnSaid[key]) return; S.lnSaid[key] = 1; dirty(); const L = LN_SAY[k]; if (L) setTimeout(() => { try { sbSay(L); } catch (e) {} }, 700); } catch (e) {} }
function lnSayTick() { try { if (!G.ready || !S) return; const T = now(), K = hcKey(); if (hcOn(T) && !awLit(T) && [0, 1, 2, 3, 4].some(i => binK(i, T) <= 0)) lnSay("dark", "dark" + K); if (awLit(T) && S.lnSaid && S.lnSaid["dark" + K]) lnSay("lit", "lit" + K); } catch (e) {} }
setInterval(lnSayTick, 6000);
function shBinSun() { const i = +sheet.i, D = BIN_DEF[i]; if (!D) return ""; const T = now(), [stK, stT] = binState(i, T), k = binK(i, T), rek = lnRek(i, T), col = BIN_COL[i];
  setTimeout(() => { lnSay("first"); lnSay(i, "l" + i); }, 400);
  const head = `<div class="gsh lnh" style="--gc:${col}"><img src="art/ln/l${i}.webp" alt="" loading="lazy" onerror="this.style.display='none'"><div class="gsht"><div class="chapter">Rim Lantern · beyond the edge</div><h2>✧ ${esc(D.n)}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  const ring = `<div class="lnst ${stK}${rek ? " rek" : ""}" style="--lc:${col};--k:${k.toFixed(3)}"><div class="lnring"><i></i><span>${Math.round(k * 100)}%</span></div><div class="lnstt"><small>Its light</small><b>${esc(stT.replace(/^[^ ]+ /, ""))}</b><span>${esc(D.s)}</span></div></div>`;
  return head + `<p class="note gsd lnd">${esc(D.d)}</p>` + ring + `<div class="lnps" style="--lc:${col}">${lnCardHTML(i)}</div>`
    + `<div class="gsrow"><button class="btn ghost sm" data-act="binGo" data-i="${i}">◎ Look at it</button><button class="btn ghost sm" data-act="find" data-r="z">✦ All star wonders</button></div>`
    + `<blockquote class="lnq" style="--lc:${col}">${esc(BIN_LORE)}</blockquote>`; }
