# Solarion, the Chained Star (v897), after the owner's painting (tools/art_src/pn/sol.webp): a white-hot star boiling with orange plasma,
# caged in three broken Architect gyroscope rings of bronze and gunmetal, clamps and anchors on the rings, a spear of an axis through it.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-3.8, -3.9, -3.8), (3.8, 3.9, 3.8), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
CORE = mat((1, .85, .55), .3, 0, e=(1.1, .8, .4)); PLASMA = mat((.8, .25, .04), .5, 0, e=(.95, .3, .03)); PLASMA2 = mat((.6, .12, .02), .6, 0, e=(.75, .16, .02))
# v939 the cage in polished gold and vibranium (dark violet-silver metal with violet energy running through it), owner's request
BRONZE = mat((.78, .56, .2), .12, 1, v=(1, .7, .25)); GUN = mat((.2, .17, .28), .16, 1, v=(.6, .3, 1)); GLOW = mat((1, .6, .2), .3, 0, e=(.9, .45, .1))
M.add('core', lambda p: sphere(p, (0, 0, 0), 1.25), CORE)
M.add('plasma', lambda p: sphere(p, (0, 0, 0), 1.45) - np.maximum(noise3(p, 2.2, 3), 0) * .55, PLASMA)
M.add('plasma2', lambda p: np.maximum(sphere(p, (0, 0, 0), 1.95) - np.maximum(noise3(p, 3.1, 5), 0) * .9, .06 - np.abs(noise3(p * 1.3, 2.6, 6)) * .5), PLASMA2)
for i in range(7):  # flares bursting out
    a = i * 2.4; b = (i % 3 - 1) * .6; d = np.array([np.cos(a) * np.cos(b), np.sin(b), np.sin(a) * np.cos(b)])
    M.add(f'fl{i}', lambda p, d=d: rcone(p, tuple(d * 1.2), tuple(d * (2.2 + (i % 2) * .5)), .32, .03), PLASMA)
# the three rings, each broken by a gap, each on its own tilt
for k, (R, tx, tz, gap) in enumerate(((2.3, .3, 0, 0), (2.75, 1.25, .5, 2), (3.25, .5, -1.1, 4))):
    Rm = rot('x', tx) @ rot('z', tz)
    def rf(p, R=R, Rm=Rm, gap=gap):
        q = p @ Rm.T; d = ring(q, (0, 0, 0), 'y', R, .3, .14); a2 = np.arctan2(q[..., 2], q[..., 0]); d = np.maximum(d, -(np.abs(np.mod(a2 * 14, 1) - .5) - .44) * .3 - np.where(np.abs(q[..., 1]) < .12, 0, 1))
        a = np.arctan2(q[..., 2], q[..., 0]); cut = np.abs(np.mod(a - gap + np.pi, 2 * np.pi) - np.pi) - .32
        return np.maximum(d, -cut / 3)
    M.add(f'r{k}', rf, BRONZE if k != 1 else GUN)
    def rg(p, R=R, Rm=Rm, gap=gap):
        q = p @ Rm.T; d = ring(q, (0, 0, 0), 'y', R, .06, .16)
        a = np.arctan2(q[..., 2], q[..., 0]); cut = np.abs(np.mod(a - gap + np.pi, 2 * np.pi) - np.pi) - .32
        return np.maximum(d, -cut / 3)
    M.add(f'rg{k}', rg, GLOW)
    for j in range(10):  # spikes along the outside of the ring
        a = gap + .6 + j * .55; c0 = np.array([np.cos(a) * (R + .1), 0, np.sin(a) * (R + .1)]) @ Rm; c1 = np.array([np.cos(a) * (R + .45 + (j % 2) * .25), 0, np.sin(a) * (R + .45 + (j % 2) * .25)]) @ Rm
        M.add(f'rs{k}{j}', lambda p, c0=tuple(c0), c1=tuple(c1): spike(p, c0, c1, .07), GUN)
    for j in range(4):  # clamps on the ring
        a = gap + 1.0 + j * 1.35; c = np.array([np.cos(a) * R, 0, np.sin(a) * R]) @ Rm
        M.add(f'cl{k}{j}', lambda p, c=c: box(p, tuple(c), (.24, .24, .24), .04), GUN)
M.add('axis', lambda p: cap(p, (0, -3.8, 0), (0, 3.8, 0), .09), GUN)
M.add('axisT', lambda p: rcone(p, (0, 3.0, 0), (0, 3.85, 0), .25, .02), BRONZE); M.add('axisB', lambda p: rcone(p, (0, -3.0, 0), (0, -3.85, 0), .25, .02), BRONZE)
M.bake(sys.argv[1], paint(M))
