# Vespera, the Veil Empress (v897; rebuilt in v944 after the owner's painting tools/art_src/pn/ves.webp, in its pose): a manta-dragon of
# the void flying with her wings raised and swept back. Glass-violet membranes full of nebula and starlight with white veins running
# through them, stretched over chrome bones: a leading spar curling into a hooked talon at each tip and three finger bones fanning
# from the wrist to the scalloped trailing edge. A long chrome head with a crest of swept-back horns, a spined back, a blazing violet
# heart in her chest, a long tail, and twelve glass streamers trailing beneath her. Front +x, up +y, wings along z.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-5.6, -3.3, -5.7), (5.2, 3.1, 5.7), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
CHROME = mat((.42, .42, .5), .07, 1)   # v945 polished smooth: no plate seams, no painted veins (they read as grain)
MEM = mat((.09, .025, .3), .1, .15, e=(.13, .03, .46))   # v945 its nebula, stars and veins are drawn per pixel (p945); MEM['g'] = 1
STREAM = mat((.2, .1, .5), .1, .2, e=(.17, .06, .48))
SOCK = mat((.3, .12, .75), .08, 0, e=(.42, .14, 1.0)); HEART = mat((1, .85, 1), .2, 0, e=(1.0, .55, 1.4)); EYE = mat((1, .85, 1), .2, 0, e=(.8, .5, 1.2))
# --- the body, neck and head
# v946 as in the painting: a body of glowing violet glass caged in chrome ribs, open beneath so the heart shows, a chrome keel along the
# back and the belly, the neck glass ringed with chrome collars, and silver filigree scrolling over the flanks and the head
M.add('body', lambda p: ell(p, (0, 0, 0), (2.3, .46, .78)), MEM)
M.add('keel', lambda p: ell(p, (-.1, .36, 0), (2.25, .16, .2)), CHROME)
M.add('bkeel', lambda p: ell(p, (-.5, -.36, 0), (1.5, .1, .13)), CHROME)
def rib(x0):
    rx0 = np.sqrt(max(1e-3, 1 - (x0 / 2.3) ** 2)); ry, rz = .46 * rx0 * 1.05, .78 * rx0 * 1.05
    def f(p):
        x, y, z = p[..., 0], p[..., 1], p[..., 2]; e = np.sqrt((y / ry) ** 2 + (z / rz) ** 2) - 1; xc = x0 - .28 * np.clip(1 - y / ry, 0, 2) * .5
        d = np.maximum(np.abs(e) * min(ry, rz) - .05, np.abs(x - xc) - .06 - .03 * np.clip(y / ry, 0, 1))
        return np.maximum(d, -.18 * ry / .46 - y)
    return f
for j, x0 in enumerate(np.linspace(-1.55, 1.75, 9)): M.add(f'rb{j}', rib(x0), CHROME)
M.add('neck', lambda p: rcone(p, (1.8, .15, 0), (2.85, .5, 0), .36, .24), MEM)
for j, u in enumerate((.18, .5, .8)):
    c = np.array((1.8, .15, 0)) + u * np.array((1.05, .35, 0)); rr = .36 + (.24 - .36) * u + .03; ax = np.array((1.05, .35, 0)) / np.linalg.norm((1.05, .35, 0))
    M.add(f'nc{j}', lambda p, c=c, rr=rr, ax=ax: np.maximum(np.abs(np.linalg.norm(p - c - ((p - c) @ ax)[..., None] * ax, axis=-1) - rr) - .035, np.abs((p - c) @ ax) - .06), CHROME)
def flank_z(x, y): return .78 * np.sqrt(np.clip(1 - (x / 2.3) ** 2 - (y / .46) ** 2, .02, 1)) + .015
for s_ in (1, -1):  # scrolls of silver filigree over each flank
    for k, (x0, y0, R0, n) in enumerate(((.55, .05, .42, 2.2), (-.75, 0, .36, 2.0), (1.45, .02, .26, 1.8))):
        pts = []
        for t in np.linspace(0, 1, 16):
            a = t * n * 2 * np.pi; r = R0 * (1 - .78 * t); x = x0 + np.cos(a) * r; y = y0 + np.sin(a) * r * .55; pts.append((x, y, s_ * flank_z(x, y)))
        tube(M, f'fl{"%d" % s_}{k}_', pts, .03, .016, CHROME)
# v944 the head as the painting has it: a long flat crescent blade jutting forward, its chrome rim curling down into a hooked point, glass
# beneath it, violet oval sockets set into it, chrome veins across it, two great horns rising off the top, crown blades swept back
HX = [2.1, 2.6, 3.2, 3.8, 4.3, 4.65, 4.78]; HU = [.55, .82, .92, .86, .62, .25, -.1]; HL = [-.35, -.18, .0, .12, .12, .02, -.12]
def head_plate(p):
    x, y, z = p[..., 0], p[..., 1], p[..., 2]; yu = np.interp(x, HX, HU); yl = np.interp(x, HX, HL); th = .05 + .07 * np.clip((y - yl) / np.maximum(yu - yl, .05), 0, 1)
    return np.maximum(np.maximum(np.abs(z) - th, np.maximum(y - yu, yl - y)), np.maximum(HX[0] - x, x - HX[-1])) * .7
M.add('head', head_plate, MEM)
def head_cap(p):  # chrome armour over the top of the blade, its lower edge waved, as in the painting
    x, y, z = p[..., 0], p[..., 1], p[..., 2]; yu = np.interp(x, HX, HU); yl = np.interp(x, HX, HL); ym = yl + (yu - yl) * (.45 + .1 * np.sin(x * 9))
    return np.maximum(np.maximum(np.abs(z) - .14, np.maximum(y - yu - .01, ym - y)), np.maximum(HX[0] - x, x - HX[-1] + .05)) * .7
M.add('hc', head_cap, CHROME)
def head_veil(p):  # the glass sail hanging under the head and throat, its edge drawn into hooked points
    x, y, z = p[..., 0], p[..., 1], p[..., 2]; yl = np.interp(x, HX, HL); saw = np.abs(np.mod(x * 2.2, 1) - .5) * 2; yb = yl - .2 - .6 * np.clip((x - 2.0) / 1.2, 0, 1) * np.clip((4.6 - x) / .8, 0, 1) - .3 * saw ** 2
    return np.maximum(np.maximum(np.abs(z) - .035, np.maximum(y - yl - .05, yb - y)), np.maximum(2.0 - x, x - 4.5)) * .7
M.add('hj', head_veil, MEM)
rim = [(HX[k], HU[k] + .03, 0) for k in range(len(HX))] + [(4.72, -.35, 0), (4.55, -.58, 0)]
tube(M, 'hr_', rim, .15, .03, CHROME)                                                                           # the chrome rim and its hooked point
tube(M, 'hb_', [(2.1, -.3, 0), (2.9, -.1, 0), (3.7, .1, 0), (4.3, .1, 0), (4.7, -.05, 0)], .07, .03, CHROME)       # its lower edge
for k, (x, y, rx_, ry_) in enumerate(((3.25, .62, .2, .1), (3.85, .55, .17, .085), (4.3, .38, .11, .06))):         # the sockets, burning violet
    M.add(f'so{k}', lambda p, x=x, y=y, rx_=rx_, ry_=ry_: ell(p, (x, y, 0), (rx_, ry_, .16)), SOCK)
    M.add(f'sr{k}', lambda p, x=x, y=y, rx_=rx_, ry_=ry_: np.sqrt((np.sqrt(((p[..., 0] - x) / rx_) ** 2 + ((p[..., 1] - y) / ry_) ** 2) - 1.1) ** 2 * (rx_ * ry_) + p[..., 2] ** 2) - .035, CHROME)
for s_ in (1, -1):  # filigree ridges scrolling along each side of the head
    for k, (yo, ph) in enumerate(((.62, 0), (.42, 1.6))):
        pts = [(x, np.interp(x, HX, HL) + (np.interp(x, HX, HU) - np.interp(x, HX, HL)) * yo + .05 * np.sin(x * 5 + ph), s_ * (.165 if yo > .5 else .14)) for x in np.linspace(2.25, 4.35, 12)]
        tube(M, f'hf{"%d" % s_}{k}_', pts, .028, .018, CHROME)
for k, x in enumerate((2.6, 3.0, 3.55, 4.05)):                                                                    # chrome veins across the plate
    tube(M, f'hv{k}_', [(x, np.interp(x, HX, HU), 0), (x - .25, (np.interp(x, HX, HU) + np.interp(x, HX, HL)) / 2, 0), (x - .45, np.interp(x - .45, HX, HL) + .05, 0)], .045, .015, CHROME)
for s_ in (1, -1):  # the great horn blades: rising off the brow and sweeping back, each in two curved sections
    for k, (b0, d0, L0, w0) in enumerate((((3.55, .85, .14), (-.25, 1, 0), .8, .2), ((3.0, .95, .17), (-.45, 1, 0), 1.0, .22), ((2.55, .85, .22), (-.8, .7, 0), 1.0, .2))):
        b0 = (b0[0], b0[1], b0[2] * s_); d0 = np.array((d0[0], d0[1], .15 * s_)); e0 = np.array(b0) + d0 / np.linalg.norm(d0) * L0 * .92; d1 = (-1, .55 - .12 * k, .25 * s_)
        M.add(f'hh{"%d" % s_}{k}', lambda p, b0=b0, d0=tuple(d0), L0=L0, w0=w0, s_=s_: blade_d(p, b0, d0, L0, w0, .05, (0, .25, s_), 0), CHROME)
        M.add(f'hk{"%d" % s_}{k}', lambda p, e0=tuple(e0), d1=d1, L0=L0, w0=w0, s_=s_: blade_d(p, e0, d1, L0 * .9, w0 * .8, .04, (0, .3, s_), 0), CHROME)
for j in range(5):  # crown blades swept back off the top of the head
    o = (j - 2) / 2; M.add(f'cr{j}', lambda p, o=o: blade_d(p, (2.5 - abs(o) * .15, .75, o * .12), (-1, .3 - abs(o) * .12, o * .35), 1.3 - abs(o) * .35, .16, .035, (0, .3, o), 0), CHROME)
for j in range(10):  # the frill of spikes round the neck
    a = (j / 9 - .5) * 3.0; d = (-.6, np.cos(a) * .7, np.sin(a) * .9)
    M.add(f'fr{j}', lambda p, a=a, d=d: blade_d(p, (2.35, .3 + np.cos(a) * .25, np.sin(a) * .32), d, .8 + .25 * np.cos(a), .12, .03, (0, np.sin(a), -np.cos(a)), .2), CHROME)
for s_ in (1, -1): horn(M, f'sh{s_}_', (1.2, .38, .55 * s_), (-.15, .45, .25 * s_), (-.45, .05, .05 * s_), .14, CHROME, 7)      # the shoulder talons
for j in range(9):  # the spined back
    x = 1.6 - j * .45; M.add(f'sp{j}', lambda p, x=x, j=j: spike(p, (x, .38 - abs(x) * .05, 0), (x - .55, .95 - j * .05, 0), .09), CHROME)
M.add('heart', lambda p: sphere(p, (1.0, -.32, 0), .38), HEART)
M.add('hring', lambda p: ring(p, (1.0, -.32, 0), 'x', .5, .04, .05), CHROME)
# --- the tail, ending in a fan of blades
tube(M, 'tail', [(-2.0, 0, 0), (-2.8, -.2, 0), (-3.6, -.5, 0), (-4.4, -.95, 0), (-5.1, -1.5, 0)], .32, .05, CHROME)
for j in range(3): M.add(f'tf{j}', lambda p, j=j: blade_d(p, (-4.8, -1.3, 0), (-.7, -.5 + j * .5, (j - 1) * .3), .9, .18, .04, (0, 0, 1), .1), CHROME)
# --- the wings: raised and swept back as in the painting
def Lx(z): return 1.0 - .35 * z - .03 * z * z
def Ly(z): return .25 + .38 * z
def chord(z): return 2.4 * np.clip(1 - (z / 5.5) ** 1.6, 0, 1) + .3 - .5 * np.maximum(0, np.sin(np.pi * (z - .6) / 1.15)) ** 1.5 + .1 * (np.abs(np.mod(z * 4.2, 1) - .5) - .25)  # v944 scalloped and serrated
def wing_mem(s):
    def f(p):
        x, y, z = p[..., 0], p[..., 1], p[..., 2] * s; zc = np.clip(z, .3, 5.3); lx = Lx(zc); c = chord(zc); tx = lx - c
        sy = Ly(zc) - .18 * np.clip((lx - x) / np.maximum(c, .1), 0, 1) ** 1.3
        return np.maximum(np.maximum(np.abs(y - sy) - .045, np.maximum(x - lx, tx - x)), np.maximum(.3 - z, z - 5.3)) * .7
    return f
for s in (1, -1):
    S = '1' if s > 0 else '-1'
    M.add(f'wm{S}', wing_mem(s), MEM)
    sp = [(Lx(z), Ly(z) + .02, z * s) for z in np.linspace(.5, 5.3, 9)]; tube(M, f'ws{S}_', sp, .15, .05, CHROME)            # the leading spar
    W = (Lx(1.9), Ly(1.9), 1.9 * s); tube(M, f'wa{S}_', [(1.0, .2, .6 * s), ((1.0 + W[0]) / 2, (W[1] + .2) / 2 + .1, (.6 + 1.9) / 2 * s), W], .17, .12, CHROME)  # the arm
    for j, zt in enumerate((1.75, 2.9, 4.05)):  # three finger bones fanning from the wrist to the trailing edge
        T = (Lx(zt) - chord(zt) + .05, Ly(zt) - .16, zt * s); m = ((W[0] + T[0]) / 2, (W[1] + T[1]) / 2 + .06, (W[2] + T[2]) / 2)
        tube(M, f'wf{S}{j}_', [W, m, T], .09, .025, CHROME)
    tip = (Lx(5.3), Ly(5.3) + .02, 5.3 * s); horn(M, f'wh{S}_', tip, (.32, -.05, .12 * s), (.15, -.45, 0), .07, CHROME, 7)   # the hooked talon
    M.add(f'wx{S}', lambda p, tip=tip, s=s: blade_d(p, tip, (-.2, .35, .3 * s), 1.6, .2, .04, (0, 1, 0), .7), CHROME)                  # v944 the scythe sweeping on past the tip
    for k, z in enumerate(np.linspace(.9, 5.0, 10)):  # barbs along the leading spar
        b0 = (Lx(z), Ly(z) + .05, z * s); M.add(f'wb{S}{k}', lambda p, b0=b0: spike(p, b0, (b0[0] + .3, b0[1] + .22, b0[2]), .045), CHROME)
    for k, z in enumerate(np.linspace(.9, 5.0, 8)):  # long curved points off the trailing edge, hooked back
        T0 = (Lx(z) - chord(z) + .12, Ly(z) - .17, z * s)
        M.add(f'wt{S}{k}', lambda p, T0=T0, k=k, s=s: blade_d(p, T0, (-1, -.12 - .04 * k, .18 * s * (k / 7)), .75 + .12 * k, .15, .03, (0, 1, 0), .35), MEM)
    for j, zt in enumerate((1.75, 2.9, 4.05)):  # chrome veins branching off each finger through the membrane
        Wm = ((W[0] + Lx(zt) - chord(zt)) / 2, (W[1] + Ly(zt) - .16) / 2 + .03, (W[2] + zt * s) / 2)
        for q, dz in enumerate((-.45, .45)):
            z2 = zt + dz; E2 = (Lx(z2) - chord(z2) * .85, Ly(z2) - .14, z2 * s); tube(M, f'wv{S}{j}{q}_', [Wm, ((Wm[0] + E2[0]) / 2, (Wm[1] + E2[1]) / 2 + .03, (Wm[2] + E2[2]) / 2), E2], .04, .012, CHROME)
# --- twelve glass streamers trailing beneath her
for i in range(12):
    x0 = .7 - (i // 4) * .55 - (i % 4) * .08; z0 = ((i % 4) - 1.5) * .38; pts = []
    for k in range(8): pts.append((x0 - k * .42, -.35 - k * .27 - .014 * k * k, z0 * (1 + .22 * k) + .15 * np.sin(k * .9 + i)))
    tube(M, f'st{i}_', pts, .075, .02, STREAM); e = np.array(pts[-1]); horn(M, f'sk{i}_', tuple(e), (-.18, -.12, .02), (.1, -.2, 0), .025, CHROME, 5)
M.bake(sys.argv[1], paint(M))
