#!/usr/bin/env python3
"""Press the four sides of a Meshy pyramid flat (v912, the Pyramid Overlord: Meshy made its faces lumpy).
The pyramid is found from the mesh itself: its apex is the highest point, its base the height where the body widens into the legs; the
half-width falls linearly from the base to the apex along x and z. Every vertex above the base that lies near a face (within `band`
of it) is moved onto that face's plane; anything deeper (the glowing core, recesses) is left as it is. Normals are recomputed.
usage: glb_flatpyr.py in.glb out.glb [y_base=0.07] [band=0.07]"""
import sys
import numpy as np
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from glb_pack import read, write
from glb_decimate import get

src, dst = sys.argv[1], sys.argv[2]
yb = float(sys.argv[3]) if len(sys.argv) > 3 else .07
band = float(sys.argv[4]) if len(sys.argv) > 4 else .07
j, b = read(src); b = bytearray(b)
pr = j['meshes'][0]['primitives'][0]; ai = pr['attributes']['POSITION']; P = get(j, b, ai).astype(np.float64)
F = get(j, b, pr['indices']).reshape(-1, 3).astype(np.int64)
ya = P[:, 1].max()
# the slope of each pair of faces: the 98th-percentile half-width in thin slices above the base, fitted against the height below the apex
hs, kx, kz = [], [], []
for y in np.linspace(yb + .03, ya - .08, 12):
    m = np.abs(P[:, 1] - y) < .01
    if m.sum() < 30: continue
    h = ya - y; kx.append(np.percentile(np.abs(P[m, 0]), 98) / h); kz.append(np.percentile(np.abs(P[m, 2]), 98) / h)
kx, kz = float(np.median(kx)), float(np.median(kz)); print('apex', round(ya, 3), 'kx', round(kx, 3), 'kz', round(kz, 3))
cx, cz = np.median(P[P[:, 1] > ya - .05, 0]), np.median(P[P[:, 1] > ya - .05, 2])
x, y, z = P[:, 0] - cx, P[:, 1], P[:, 2] - cz; h = ya - y; up = y > yb
fx = np.abs(x) / np.maximum(kx * h, 1e-6) >= np.abs(z) / np.maximum(kz * h, 1e-6)  # which pair of faces the vertex belongs to
tx, tz = kx * h, kz * h
dx, dz = np.abs(x) - tx, np.abs(z) - tz
sx = up & fx & (np.abs(dx) < band); sz = up & ~fx & (np.abs(dz) < band)
# move along the face normal: for an x-face the plane is |x| = kx (ya - y); project (|x|, y) onto it
nx = np.array([1, kx]) / np.hypot(1, kx); nz = np.array([1, kz]) / np.hypot(1, kz)
d = (np.abs(x) - kx * (ya - y)) / np.hypot(1, kx)
x2 = np.where(sx, np.sign(x) * (np.abs(x) - d * nx[0]), x); y2 = np.where(sx, y - d * nx[1], y)
d = (np.abs(z) - kz * (ya - y2)) / np.hypot(1, kz)
z2 = np.where(sz, np.sign(z) * (np.abs(z) - d * nz[0]), z); y2 = np.where(sz, y2 - d * nz[1], y2)
P2 = np.stack([x2 + cx, y2, z2 + cz], 1)
print('flattened', int(sx.sum() + sz.sum()), 'of', len(P), 'vertices')
# normals from the faces
N = np.zeros_like(P2); fn = np.cross(P2[F[:, 1]] - P2[F[:, 0]], P2[F[:, 2]] - P2[F[:, 0]])
for k in range(3): np.add.at(N, F[:, k], fn)
N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
# the pressed vertices take their face's own normal, so each side shades as one flat plane
N[sx] = np.stack([np.sign(x[sx]) * nx[0], np.full(sx.sum(), nx[1]), np.zeros(sx.sum())], 1)
N[sz] = np.stack([np.zeros(sz.sum()), np.full(sz.sum(), nz[1]), np.sign(z[sz]) * nz[0]], 1)
def put(i, A):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; off = v.get('byteOffset', 0) + a.get('byteOffset', 0)
    assert v.get('byteStride', 12) in (0, 12); A = np.ascontiguousarray(A, np.float32); b[off:off + A.nbytes] = A.tobytes()
    a['min'] = A.min(0).tolist(); a['max'] = A.max(0).tolist()
put(ai, P2)
if 'NORMAL' in pr['attributes']: put(pr['attributes']['NORMAL'], N)
write(dst, j, bytes(b)); print(dst)
