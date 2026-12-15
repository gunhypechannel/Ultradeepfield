# fb-20261215: the owner's iPhone (v1199) was killed 24 s after launch while on Mail. Every launch builds the base first; the
# session restore then moves to the screen the player was on, and the base (~175 MB of textures) stayed alive behind it.
# On iPhone/iPad, when the restored screen is neither the base nor the map (the map already releases the base itself), the base
# is released half a second later. It is built again when the player opens it (the v588 "Opening your base..." wait).
# Only at launch: moving between screens during play keeps the base as before (v381).
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
R = [
 ('if (view !== o.view) { view = o.view; render(); } crumb(`session restored:',
  'if (view !== o.view) { view = o.view; render(); } if (IOS && view !== "base" && view !== "galaxy") setTimeout(() => { try { if (!battle && view !== "base" && view !== "galaxy") worldDrop("col", "opened on another screen"); } catch (e) {} }, 500); /* fb-20261215 */ crumb(`session restored:'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
