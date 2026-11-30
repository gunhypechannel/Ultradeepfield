"""v888: the Great Stars in the Finder ("Star wonders"): every star listed with its holder, bonus, distance and what the Choir is doing to
it, and while the finder is on them their rings pulse on the map."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 887;", "const GAME_V = 888;")
rep('<button class="${r === "y" ? "on" : ""}" data-act="find" data-r="y"><span style="color:#ffd36b">▲</span> Stations</button>', '<button class="${r === "y" ? "on" : ""}" data-act="find" data-r="y"><span style="color:#ffd36b">▲</span> Stations</button>${gsOn() ? `<button class="${r === "z" ? "on" : ""}" data-act="find" data-r="z"><span style="color:#ffe6a8">✦</span> Star wonders</button>` : ""}')
rep('  if (r === "y") { // abandoned pyramids', '''  if (r === "z") { /* v888 the Great Stars: nearest first */
    const st = gsSt(T), list = GSO.map((O, i) => ({ O, i, d: dist(O) })).sort((a, b) => a.d - b.d);
    return `<div class="hd"><div><div class="chapter" style="color:#ffe6a8">🔭 Finder</div><h2>Star wonders</h2><p class="note">The twelve Great Stars, two in every layer. Beat a star's guardians to claim it for your alliance: every member gets its light's bonus while you hold it. Their rings pulse on the map while this is open.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${segAll}
      <div class="list">${list.map(({ O, i, d }) => { const D = GS_DEF[i], ss = st.s[i] || {}, L = LAYERS[D.lay - 1], hc = ss.al ? gsCol(ss.al) : "#ffe6a8", dk = gsDark(i, T), dr = typeof hvDrain === "function" && hcOn(T) ? hvDrain(i, T) : null, storm = gsStorm(i, T) > 0;
        const state = dk ? "◌ gone dark" : dr && dr.on ? `✺ being drained · ${Math.round(dr.d * 100)}%` : storm ? "☀ solar storm" : ss.al ? (ss.al === S.ally ? "your alliance's" : `held by [${esc(ss.tag)}]`) : "unclaimed";
        return `<button class="tgt gsft" data-act="gstar" data-id="${i}" style="--hc:${hc}"><img src="${gsArtSrc(i)}" alt="" loading="lazy"><span><span class="nm">✦ ${esc(D.n)}</span><br><span class="sub">L${L.n} ${esc(L.name)} · ${Math.round(d)} away · ${gsBonusTxt(D.b)}</span></span><span class="pill${dk || (dr && dr.on) ? "" : ss.al ? "" : " amb"}" style="${ss.al && !dk ? `border-color:${hc};color:${hc}` : ""}">${state}</span></button>`; }).join("")}</div>
      <button class="btn ghost wide" data-act="gsList">Holders and rankings</button><button class="btn ghost wide" data-act="findClear">Clear highlight</button>`;
  }
  if (r === "y") { // abandoned pyramids''')
rep('(!G.find || G.find === "o" || hl || (kind === 1 && clashAt(it)))', '(!G.find || G.find === "o" || G.find === "z" || hl || (kind === 1 && clashAt(it)))')
rep('H.ringM.color.set(hc || "#e8d49a"); H.hr2.material.color.set(hc || "#e8d49a"); H.ringM.opacity = hc ? .75 : .28;', 'H.ringM.color.set(hc || "#e8d49a"); H.hr2.material.color.set(hc || "#e8d49a"); H.ringM.opacity = G.find === "z" ? .7 + .3 * Math.sin(t * .004 + i) : hc ? .75 : .28; if (G.find === "z") { H.hr2.material.opacity = .5 + .4 * Math.sin(t * .004 + i); H.hr2.scale.multiplyScalar(1.15 + .12 * Math.sin(t * .003 + i)); } /* v888 the finder on the stars */')
rep(".hcmi.s{", ".gsft img{width:40px;height:40px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 10px color-mix(in srgb,var(--hc) 55%,transparent);margin-right:8px}\n.hcmi.s{")
open(p, "w", encoding="utf-8").write(s); print("ok")
