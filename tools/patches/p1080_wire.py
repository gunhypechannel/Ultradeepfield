"""v1080 (owner: "I dont like how the seals on the map spoil each season" -> "Rise one at a time"): no more spoilers on the Rim
* The Rim starts empty. A seal's monument only appears when its three-week warning begins: it pushes slowly up out of the dust over
  those three weeks (just the tip at first, fully risen on the day). Held and cracked seals stay standing, so the ring fills in over
  the year as the record of your season.
* Seals that haven't risen show nothing on the map (no monument, no label). In the Seal Ledger they're veiled: "Sealed", no Warden
  name, date, description, art, film or colour, and their shard slot is grey until it rises.
* GAME_V 1080."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1080;", s); assert k == 1

# helper: has this seal risen yet? (held, cracked, live, or the next one inside its three-week warning)
rep('const sealKey = (ch, s0) => "sw_" + ch + "_" + Math.floor(s0 / 864e5);',
    'const sealKey = (ch, s0) => "sw_" + ch + "_" + Math.floor(s0 / 864e5);\n'
    '/* v1080 seals rise one at a time: nothing on the Rim spoils a chapter before its three-week warning */\n'
    'const sealUp = (st, ch, N) => st === "held" || st === "cracked" || st === "live" || !!(N && N.ch === ch && sealStage(N));\n'
    'const sealRiseY = (st, ch, N) => { if (!(N && N.ch === ch) || st === "held" || st === "cracked" || N.live) return 0; const r = Math.max(0, Math.min(1, 1 - N.d / 21)), e = r * r * (3 - 2 * r); return -24 * (1 - (.12 + .88 * e)); };')

# the monuments: hidden until risen, then rising out of the dust
rep('const L = Z.led.find(x => x.ch === ch), D = L ? FIN_EV[L.k] : null, st = L ? L.st : "soon", stg = Z.nx && Z.nx.ch === ch ? stN : 0, col = D ? D.col : "#8fb4ff";\n    if (M.col !== col)',
    'const L = Z.led.find(x => x.ch === ch), D = L ? FIN_EV[L.k] : null, st = L ? L.st : "soon", stg = Z.nx && Z.nx.ch === ch ? stN : 0, col = D ? D.col : "#8fb4ff";\n    if (!sealUp(st, ch, Z.nx)) { M.g.visible = false; continue; } M.g.position.y = sealRiseY(st, ch, Z.nx);\n    if (M.col !== col)')
rep('} else if (ch === 1 && st === "soon" && Z.worthy) ring = .32; /* v1074 last year Worthy */',
    '} else if (ch === 1 && st === "soon" && Z.worthy && stg) ring = .32; /* v1074 last year Worthy (v1080: once Seal I has risen) */')

# map labels and taps: only risen seals
rep('const L = Z.led.find(x => x.ch === ch), st = L ? L.st : "soon", nx = Z.nx && Z.nx.ch === ch && stN, col = st === "held"',
    'const L = Z.led.find(x => x.ch === ch), st = L ? L.st : "soon"; if (!sealUp(st, ch, Z.nx)) continue; const nx = Z.nx && Z.nx.ch === ch && stN, col = st === "held"')

# the ledger: veil the seals that haven't risen
rep('const ring = L.map(q => { const a = -Math.PI / 2 + (q.ch - 1) * TAU / 10, nx = N && N.ch === q.ch && sg; return `<button class="sldot ${q.st}${q.ch === ch ? " sel" : ""}${nx ? " rise" : ""}"',
    'const up = c => { const q = L.find(z => z.ch === c); return sealUp(q ? q.st : "soon", c, N); }, veil = !up(ch);\n'
    '  const ring = L.map(q => { const a = -Math.PI / 2 + (q.ch - 1) * TAU / 10, nx = N && N.ch === q.ch && sg; return `<button class="sldot ${q.st}${up(q.ch) ? "" : " veil"}${q.ch === ch ? " sel" : ""}${nx ? " rise" : ""}"')
rep('''  const stTxt = x.st === "held" ? `✓ Held · ${dt(x.at)}` : x.st === "cracked" ? `✗ Cracked · ${dt(x.at)}` : x.st === "live" ? "● Happening now" : `Comes ${dt(x.at)} · in ${ftime(x.at - T)}`;''',
    '''  const stTxt = veil ? "Not yet risen" : x.st === "held" ? `✓ Held · ${dt(x.at)}` : x.st === "cracked" ? `✗ Cracked · ${dt(x.at)}` : x.st === "live" ? "● Happening now" : `Rising · comes ${dt(x.at)} · in ${ftime(x.at - T)}`;''')
rep('''<div class="slcard" style="--fc:${D.col || "#8fb4ff"}">${A && A.img ?''',
    '''${veil ? `<div class="slcard veil" style="--fc:#8fb4ff"><div class="slbody"><small>SEAL ${R} · CHAPTER ${ch}</small><h3>Sealed</h3><b class="sln">Something sleeps beneath the Rim.</b><span class="slst soon">${stTxt}</span><p>This seal hasn't risen yet. Watch the Rim: when its time draws near, its monument will push up out of the dust, three weeks before it breaks.</p></div></div>` : ""}<div class="slcard" style="--fc:${D.col || "#8fb4ff"}${veil ? ";display:none" : ""}">${A && A.img ?''')
rep('''<span class="${sh[i + 1] ? "on" : ""}" style="--fc:${(FIN_EV[sealK(i + 1)] || {}).col || "#8fb4ff"}">${r}</span>''',
    '''<span class="${sh[i + 1] ? "on" : ""}" style="--fc:${up(i + 1) ? (FIN_EV[sealK(i + 1)] || {}).col || "#8fb4ff" : "#8fb4ff"}">${r}</span>''')
rep('.sldot.sel{outline:2px solid #fff;outline-offset:3px}',
    '.sldot.sel{outline:2px solid #fff;outline-offset:3px}.sldot.veil{opacity:.45;border-style:dashed}.slcard.veil{background:linear-gradient(160deg,rgba(20,28,48,.9),rgba(8,12,22,.95))}.slcard.veil .sln{font-style:italic;opacity:.8}')
open(p, "w", encoding="utf-8").write(s); print("ok v1080")
