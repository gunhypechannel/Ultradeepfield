# pn_piece.py <rig> <workdir> <out.pup> <piece> <source.pup>: one piece of a Titan baked again, every other piece copied from the source file (v1346)
# The Firstborn Titans as sculpted puppets (v936): each Titan's sculpt (tools/sculpt/pn_*.py) is cut into jointed pieces by its rig in
# pup_rigs.py, every piece baked as its own closed sculpt (so a joint that turns never tears), and all of them packed into one file:
#   python3 pn_puppet.py <rig> <workdir> <out.pup>        e.g. python3 pn_puppet.py ves /tmp/pup docs/art/pn/p/ves.pup
# A rig piece: (name, parent, pivot, match[, clip]) - match(part_name, centre) says which sculpt parts belong to it; clip (dir, lo, hi)
# keeps only the slab lo <= p.dir <= hi of them (a little overlap is added, so cut pieces still close over each other as they bend).
# File (little-endian): 'PUP1', u32 header length, header JSON {pieces: [{n, p, v, o, l, go, gl}]}, padded to 4, then CNT2 blobs.
import sys, os, re, json, runpy, subprocess, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
import sdf, pn_lib
from pup_rigs import RIGS
rig, work, out, ONLY, SRC = sys.argv[1:6]; R = RIGS[rig]
CAP = {}
def cap(self, path, paint_=None): CAP['M'] = self
saved = pn_lib.Model.bake; pn_lib.Model.bake = cap
argv0 = sys.argv; sys.argv = [os.path.join(D, R['script']), '/tmp/x', str(R.get('vox', .045))] + R.get('args', []); runpy.run_path(sys.argv[0], run_name='__main__'); sys.argv = argv0
pn_lib.Model.bake = saved; M = CAP['M']
st = .12; cx = [np.arange(M.lo[i], M.hi[i] + st, st, dtype=np.float32) for i in range(3)]; CP = np.stack(np.meshgrid(*cx, indexing='ij'), -1)
def box(f):
    d = f(CP); m = d < st
    if not m.any(): return None
    pts = CP[m]; return pts.min(0), pts.max(0)
pieces = R['pieces']; names = [p[0] for p in pieces]; parts = {n: [] for n in names}; root = names[0]
DROP = re.compile(R['drop']) if R.get('drop') else None  # parts left out (drawn some other way in the game)
for (pn, f, m, k) in M.parts:
    if DROP and DROP.fullmatch(pn): continue
    b = box(f)
    if b is None: continue
    c = (b[0] + b[1]) / 2; hit = []
    for P in pieces:
        if P[3] and P[3](pn, c): hit.append(P)
    if not hit: parts[root].append((pn, f, m, k)); continue
    clipped = [P for P in hit if len(P) > 4 and P[4]]
    if not clipped: parts[hit[0][0]].append((pn, f, m, k)); continue
    for P in clipped:
        dv, lo, hi = P[4]; dv = np.array(dv, np.float32); dv /= np.linalg.norm(dv); ov = .07
        g = lambda p, f=f, dv=dv, lo=lo - ov, hi=hi + ov: np.maximum(f(p), np.maximum(lo - p @ dv, p @ dv - hi))
        if box(g) is not None: parts[P[0]].append((pn + '@' + P[0], g, m, k))
import shutil; shutil.rmtree(work, ignore_errors=True)  # v978 a fresh folder every build: leftover pieces from an older rig were being packed in
os.makedirs(work, exist_ok=True); raw = {}; ctr = {}
for P in pieces:
    nm = P[0]; L = parts[nm]
    if not L or nm != ONLY: continue
    lo = np.full(3, 1e9, np.float32); hi = np.full(3, -1e9, np.float32)
    for (_, f, _, _) in L:
        b = box(f)
        if b is not None: lo = np.minimum(lo, b[0]); hi = np.maximum(hi, b[1])
    S = pn_lib.Model(lo - .2, hi + .2, R.get('pvox', {}).get(nm, M.vox))   # v1020 a piece may be baked finer (the face)
    for (n, f, m, k) in L: S.parts.append((n, f, m, k))  # already armoured where the material asks (the Titan's own Model.add did it)
    S.bake(f'{work}/{nm}', (R['paintfn'] if R.get('paintfn') else __import__('an_lib').apaint if R.get('apaint') else pn_lib.paint)(S)); raw[nm] = os.path.getsize(f'{work}/{nm}/F.bin') // 12; ctr[nm] = (lo + hi) / 2
b = open(SRC, 'rb').read(); hl = int.from_bytes(b[4:8], 'little'); H = json.loads(b[8:8 + hl]); o0 = 8 + hl; blobs = []; off = 0
def pack(d, n):
    o = d + '.cnt'; subprocess.run(['node', os.path.join(D, 'pack.js'), d, str(int(n)), o, str(R.get('err', .04))], check=True, capture_output=True); x = open(o, 'rb').read(); return x + b'\0' * ((-len(x)) % 4)
def tris(x): return int.from_bytes(x[8:12], 'little') // 3
for e in H['pieces']:
    for a, l, sfx in (('o', 'l', ''), ('go', 'gl', '_g')):
        if not e.get(l): continue
        x = b[o0 + e[a]:o0 + e[a] + e[l]]
        if e['n'] == ONLY and os.path.exists(f'{work}/{ONLY}{sfx}/F.bin'): n0 = tris(x); x = pack(f'{work}/{ONLY}{sfx}', max(300 if not sfx else 120, n0 * (1.5 if not sfx else 1.1))); print(ONLY + sfx, n0, '->', tris(x), 'triangles')
        e[a] = off; e[l] = len(x); blobs.append(x); off += len(x)
h = json.dumps(H, separators=(',', ':')).encode(); h += b' ' * ((-len(h)) % 4)
with open(out, 'wb') as fo: fo.write(b'PUP1'); fo.write(len(h).to_bytes(4, 'little')); fo.write(h); [fo.write(x) for x in blobs]
print(out, os.path.getsize(out), 'bytes, was', len(b))
