# fb-20261208: Bacon Tempest (Android, v1053): "Entire Fleet is missing. All ships from all 5 planets are missing and only
# 9 reapers appear." Nothing was lost: on Dec 7 he claimed the Great Star in slot 1 and then stationed his whole home fleet
# there (event/gs s.1.gar holds his ~6,100 ships). Opening a star pre-selects every docked ship, so one "fly here" sends
# them all. Stationed ships are listed only on that star's own panel (with its Recall button); the Fleets tab showed the
# Cube garrison but not Great Star garrisons, so the fleet looked gone. The Fleets tab now lists every Great Star
# garrison of yours, with its ships and a button that opens the star (where Recall is). No version bump.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
A = '    <h2 class="sec">${label} · ${sorted.length}</h2>'
B = ('    ${(() => { try { /* fb-20261208 Great Star garrisons on the Fleets tab */ const st = gsSt(now()), L = []; for (const i in st.s) { const n = ((st.s[i] || {}).gar || {})[G.me]; if (n && GS_DEF[+i] && sumShips(n)) L.push([+i, n]); }'
     ' return L.length ? `<h2 class="sec">Stationed at Great Stars</h2>` + L.map(([i, n]) => `<div class="fcard"><div class="top"><b>✦ ${esc(GS_DEF[i].n)} · garrison</b><span class="pill go">${fmt(sumShips(n))} ships</span></div>'
     '<div class="route">${Object.entries(n).filter(([, v]) => v).map(([k, v]) => `${fmt(v)} ${SH[k] ? SH[k].n : k}`).join(", ")}</div><p class="note" style="margin:4px 0">They guard the star until you recall them.</p>'
     '<div class="acts"><button class="btn sm" data-act="gstar" data-id="${i}">Open the star to recall</button></div></div>`).join("") : ""; } catch (e) { return ""; } })()}\n' + A)
assert t.count(A) == 1, A
t = t.replace(A, B, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
