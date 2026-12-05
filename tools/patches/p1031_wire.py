# v1031: release of fb-20261205-1521 (Android keeps only one big 3D world at a time, p_fb20261129_andworlds.py) on top of v1030.
# Apply p_fb20261129_andworlds.py first, then this. Bumps GAME_V only.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
a, b = 'const GAME_V = 1030;', 'const GAME_V = 1031;'
assert t.count(a) == 1, a
t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
