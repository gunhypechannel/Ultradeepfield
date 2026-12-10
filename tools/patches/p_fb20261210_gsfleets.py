# fb-20261210: a player (v1070) reported "home world has ships, but the Fleets tab shows zero ships to use as transport".
# His save: 0 ships at home, no fleets in flight, but ~6,000 ships stationed as the garrison of a Great Star his alliance
# holds (event/gs). The Fleets tab lists the Cube garrison, never a Great Star garrison, so those ships vanished from view.
# Now the Fleets tab shows a "Stationed at Great Stars" card per star you garrison, with an Open button (the star's sheet
# has the Recall). Read-only display; no version bump.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
FN = ('/* fb-20261210 the Fleets tab lists your ships stationed at Great Stars (they were invisible there) */\n'
      'function gsFleetsHTML() { try { if (!gsOn() || !G.me) return ""; const st = gsSt(now()), rows = [];\n'
      '  for (let i = 0; i < 12; i++) { const s = st.s[i], g = s && s.gar && s.gar[G.me], n = g ? sumShips(g) : 0; if (!n || !GS_DEF[i]) continue;\n'
      '    rows.push(`<div class="fcard"><div class="top"><b>✦ ${esc(GS_DEF[i].n)}${s.tag ? ` · [${esc(s.tag)}] garrison` : ""}</b><span class="pill go">${fmt(n)} ships</span></div><div class="route">${Object.entries(g).filter(([, v]) => v).map(([k, v]) => `${fmt(v)} ${SH[k] ? SH[k].n : k}`).join(", ")}</div><div class="acts"><button class="btn sm" data-act="gstar" data-id="${i}">Open the star to recall</button></div></div>`); }\n'
      '  return rows.length ? `<h2 class="sec">Stationed at Great Stars</h2><p class="note">These ships guard your alliance\'s stars, not your planets. Recall them to use them again.</p>${rows.join("")}` : ""; } catch (e) { return ""; } }\n'
      'function vFleets() {')
R = [
 ('function vFleets() {', FN),
 ('} catch (e) { return ""; } })()}\n    <h2 class="sec">${label} · ${sorted.length}</h2>',
  '} catch (e) { return ""; } })()}${gsFleetsHTML()}\n    <h2 class="sec">${label} · ${sorted.length}</h2>'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
