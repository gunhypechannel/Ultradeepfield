# pup_dump.py <titan script> [form]: list a Titan's parts by name prefix, with each group's box (to design its puppet joints)
import sys, re, runpy, numpy as np
sys.path.insert(0, __file__.rsplit('/', 1)[0])
import sdf
CAP = {}
def cap(self, path, paint_=None): CAP['M'] = self
sdf.Model.bake = cap
import pn_lib; pn_lib.Model.bake = cap
scr = sys.argv[1]; sys.argv = [scr, '/tmp/x', '.05'] + sys.argv[2:]
runpy.run_path(scr, run_name='__main__')
M = CAP['M']; st = .12; cx = [np.arange(M.lo[i], M.hi[i] + st, st, dtype=np.float32) for i in range(3)]; CP = np.stack(np.meshgrid(*cx, indexing='ij'), -1)
G = {}
for (n, f, m, k) in M.parts:
    g = re.sub(r'(-?\d+)+$', '', n); d = f(CP); msk = d < st
    if not msk.any(): continue
    pts = CP[msk]; lo, hi = pts.min(0), pts.max(0)
    if g in G: G[g] = (np.minimum(G[g][0], lo), np.maximum(G[g][1], hi), G[g][2] + 1)
    else: G[g] = (lo, hi, 1)
for g, (lo, hi, c) in G.items(): print(f'{g:8s} x{c:<3d} lo {np.round(lo, 1)} hi {np.round(hi, 1)}')
