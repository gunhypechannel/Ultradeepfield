# The Firstborn Titans' puppet rigs (v936), for pn_puppet.py. Each piece: (name, parent, pivot or None for its own centre, match, clip, extra)
# match(part_name, centre) picks the sculpt parts that ride on it (part names as the pn_*.py scripts give them; unmatched parts ride the
# root, the first piece); clip (dir, lo, hi) cuts a part into slabs along dir, so one long part (a wing, a leg, a tail) bends in several
# places; extra goes into the file for the animation (an axis, an angle). Front +x, up +y, about 7 units tall.
import re, numpy as np
TAU = 2 * np.pi
def rx(p):
    r = re.compile(p); return lambda n, c: bool(r.fullmatch(n))
def P(n, par, piv, m=None, clip=None, x=None):
    t = (n, par, None if piv is None else tuple(float(v) for v in piv), m, clip)
    return t + (x,) if x is not None else t
RIGS = {}

# ---- Vespera (v944, rebuilt after the painting): body, head, a three-joint tail, each wing in four spans (bones and membrane as separate
# pieces on the same joint, so the membrane can be glass), and twelve streamers in three joints each
def ves():
    Lx = lambda z: 1.0 - .35 * z - .03 * z * z; Ly = lambda z: .25 + .38 * z
    L = [P('body', None, (0, 0, 0)), P('head', 'body', (2.2, .3, 0), rx(r'head|hc|hj|(hr|hb)_\d|so\d|sr\d|hv\d_\d|hf-?1\d_\d+|(hh|hk)-?1\d|cr\d+')),
         P('tail1', 'body', (-2.0, 0, 0), rx(r'tail\d'), ((1, 0, 0), -3.0, -1.8)), P('tail2', 'tail1', (-3.0, -.25, 0), rx(r'tail\d'), ((1, 0, 0), -4.1, -3.0)),
         P('tail3', 'tail2', (-4.1, -.75, 0), rx(r'tail\d|tf\d'), ((1, 0, 0), -5.7, -4.1))]
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; n = 'R' if s > 0 else 'L'; bones = rx(rf'(ws|wa|wh){S}_\d|wf{S}\d_\d|wx{S}|(wb|wt){S}\d|wv{S}\d\d_\d'); mem = rx(rf'wm{S}')
        Z = [(.0, 1.7), (1.7, 2.9), (2.9, 4.1), (4.1, 5.9)]; par = 'body'
        for q, (z0, z1) in enumerate(Z):
            zp = max(z0, .6); piv = (Lx(zp), Ly(zp), zp * s) if q else (1.0, .2, .6 * s); nm = f'w{q + 1}{n}'
            L += [P(nm, par, piv, bones, ((0, 0, s), z0, z1)), P('m' + nm, nm, piv, mem, ((0, 0, s), z0, z1))]; par = nm
    for i in range(12):
        x0 = .7 - (i // 4) * .55 - (i % 4) * .08; z0 = ((i % 4) - 1.5) * .38; pt = lambda k: (x0 - k * .42, -.35 - k * .27 - .014 * k * k, z0 * (1 + .22 * k) + .15 * np.sin(k * .9 + i))
        L += [P(f's{i}a', 'body', pt(0), rx(rf'st{i}_[012]')), P(f's{i}b', f's{i}a', pt(3), rx(rf'st{i}_[34]')), P(f's{i}c', f's{i}b', pt(5), rx(rf'st{i}_[56]|sk{i}_\d'))]
    return {'script': 'pn_ves.py', 'pieces': L, 'vox': .02, 'tris': 150000, 'gtris': 8000}
RIGS['ves'] = ves()

# ---- Quetzalcoatl: the coil as eight spine joints from the tail up, the neck and head, the jaw, each wing a fan of nine feather joints
def qtz(form):
    Pt = []  # v960 the S-curve path of pn_qtz.py
    for t in np.linspace(0, 1, 30):
        a = t * 3.0 * np.pi; A = 2.6 * (1 - .2 * t); Pt.append(np.array((-np.sin(a) * A - .3 * t, -3.9 + t * 6.6, 1.5 * np.cos(a) * (1 - .4 * t))))   # v1007 rounder (was .7), as pn_qtz.py; v965
    Pt += [Pt[-1] + np.array((.5, .55, -Pt[-1][2] * .4)), Pt[-1] + np.array((1.15, .7, -Pt[-1][2] * .8))]
    H = Pt[-1]; W0 = Pt[-7] + np.array((0, .2, 0)); G = [0, 4, 8, 12, 16, 20, 24, 28]
    seg = lambda i: max(k for k, g in enumerate(G) if g <= i)
    def mk(k):
        def m(n, c):
            r = re.fullmatch(r'(?:b|sc|sg)(\d+)', n) or re.fullmatch(r'pl(\d+)', n) or re.fullmatch(r'f(\d+)(-?1)', n)
            return bool(r) and seg(int(r.group(1))) == k
        return m
    G = list(range(31)); seg = lambda i: min(i, 30)
    # v1000 (owner: "give Quetzalcoatl more joints in his rig"): every segment of the coil is cut in two at its middle, so the spine has
    # 62 joints (s{k} at the segment's start, s{k}h at its middle, each half carrying its slab of the plates, fringes and spines)
    L = []
    for k in range(31):
        tg = Pt[k + 1] - Pt[k]; tg = tg / np.linalg.norm(tg); mid = float(((Pt[k] + Pt[k + 1]) / 2) @ tg)
        L.append(P(f's{k}', f's{k - 1}h' if k else None, Pt[k], mk(k), (tuple(tg), -1e3, mid)))
        L.append(P(f's{k}h', f's{k}', (Pt[k] + Pt[k + 1]) / 2, mk(k), (tuple(tg), mid, 1e3)))
    L += [P('head', 's30h', Pt[30], rx(r'skull|snout|mo|ey-?1|br-?1|hn-?1\d+|th-?1\d|ck-?1\d|fc\w*')), P('jaw', 'head', H + np.array((.17, -.11, 0)), rx(r'jaw|jt-?1\d|jx\w*')),
          P('crR', 'head', H + np.array((.1, .25, .1)), rx(r'cr1\d+')), P('crL', 'head', H + np.array((.1, .25, -.1)), rx(r'cr-1\d+'))]
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; n = 'R' if s > 0 else 'L'; piv = W0 + np.array((.3 * s, 0, -.95))
        L.append(P('wg' + n, 's25', piv, rx(rf'wa{S}')))
        for j in range(9): L.append(P(f'f{n}{j}', 'wg' + n, piv, rx(rf'w{S}{j}[bc]?'), None, j))
    # v1019 (owner: the floating rings and the orb "don't make sense"): the storm orb, its two broken rings (and the Abyssal form's gears and
    # shards) were baked onto the tail tip and hung in one place while he flew; now each is its own piece, flown round him by the game
    L += [P('orb', None, (-.9, 1.6, .35), rx(r'orb[RI]?')), P('rg', None, (0, .9, -1.3), rx('rg')), P('rg2', None, (0, 1.8, -1.0), rx('rg2'))]
    if form == 'f': L += [P('gr0', None, (-2.4, 2.6, -1.4), rx('gr0')), P('gr1', None, (2.6, .2, -1.6), rx('gr1')), P('sd', None, (0, 0, 0), rx(r'sd\d'))]
    return {'script': 'pn_qtz.py', 'args': [form], 'pieces': L, 'vox': .02, 'tris': 260000, 'gtris': 10000, 'err': .022, 'boost': {'head': 2.4, 'jaw': 2.0}, 'pvox': {'head': .011, 'jaw': .013}}   # v1020 the face gets 2.4x its share of triangles; v1018 HD (was vox .026, 160k tris, err .03)
RIGS['qtz_r'] = qtz('r'); RIGS['qtz_f'] = qtz('f')

# ---- Solarion (v940): the star is drawn live (gsBody); the cage is five megastructure bands and a broken outer ring, each turning on its own axis
def sol():
    from sdf import rot
    L = [P('star', None, (0, 0, 0))]
    T = [(.18, 0, 2.2), (1.15, .45, 2.42), (.62, -1.05, 2.64), (1.4, -.35, 2.86), (.95, 1.25, 3.08), (.5, -.6, 3.45)]
    GEMS = ['#3a7bff', '#ffd23a', '#ff2a3a', '#a040ff', '#3aff7a', '#ff8a1a']
    for k, (tx, tz, R) in enumerate(T):
        Rm = rot('x', tx) @ rot('z', tz); n = Rm[1, :]; t = .17 if k == 5 else .15; a = 3.0 if k == 5 else k * .6 + .628 + 1.2566 * (k % 5)
        g = (np.array([np.cos(a), 0, np.sin(a)]) * (R + t / 2 + .13)) @ Rm  # where its gem sits (pn_sol.py), for the gem's glow
        L.append(P(f'ring{k}', 'star', (0, 0, 0), rx(rf'(bd|wn|rv|gm|gb|gr){k}|tr{k}[ab]|(nd|nr|nc|sp){k}\d'), None, {'n': [round(float(v), 4) for v in n], 'g': [round(float(v), 4) for v in g], 'c': GEMS[k]}))
    return {'script': 'pn_sol.py', 'pieces': L, 'vox': .018, 'tris': 150000, 'gtris': 8000, 'err': .04, 'drop': r'core|g[mbr]\d'}  # v941 finer and barely simplified; the gems are built crisp in the game
RIGS['sol'] = sol()

# ---- Nexaris: the world and its roots, the trunk, the heart in its cage, sixteen branches and sixteen hanging twigs
def nex():  # v951 re-sculpt: world (planet, roots, mushrooms), braided trunk with the heart's claws and the side loops, ten limbs with their foliage, pods swinging on threads
    L = [P('world', None, (0, -2.35, 0)), P('trunk', 'world', (0, -.1, 0), rx(r'trunk|hk\d_\d+|(lp|lw|lh)-?1|(lx|lt|lg)-?1\d|cw\d|cb\d_\d')), P('heart', 'trunk', (.45, 2.0, 0), rx('heart'))]
    for i in range(10):
        a = i / 10 * TAU + .3; y0 = 2.55 + .15 * (i % 3); L0 = 3.5 + .6 * ((i * 7) % 3) / 2
        L.append(P(f'b{i}', 'trunk', (np.cos(a) * .3, y0, np.sin(a) * .3), lambda n, c, i=i: bool(re.fullmatch(rf'br{i}\d_\d+|bt{i}_\d+|dr{i}_\d|bf{i}\d_\d+|lf{i}_\d|lv{i}_\d\d|tg{i}_\d_\d', n)), None, round(a, 4)))
        t = np.linspace(.12, 1, 7)[2]; r = L0 * t; p3 = (np.cos(a + .25 * t) * r, y0 + 1.25 * np.sin(np.pi * t * .8) - .35 * t * t - .1, np.sin(a + .25 * t) * r)
        L.append(P(f't{i}', f'b{i}', p3, lambda n, c, i=i: bool(re.fullmatch(rf'(pt|pd|pc){i}_\d', n)), None, round(a, 4)))
    return {'script': 'pn_nex.py', 'pieces': L, 'vox': .026, 'tris': 170000, 'gtris': 8000, 'err': .028}
RIGS['nex'] = nex()

# ---- Xerathis: the singularity, its halo, eight outer and eight inner petals hinged at the heart, six hanging shards, two tendrils
def xer():  # v953 re-sculpt: core (orb, crown, body, great stalactite, floating shards), the gem and bezel spinning, 8 scythes and 8 lotus petals flexing, 6 hanging crystals swinging, 2 orbiting bands
    OC = np.array((0, .7, 0)); L = [P('core', None, (0, 0, 0)), P('halo', 'core', (.85, .7, 0), rx(r'halo2?|hz\d'))]
    for s_ in (1, -1):
        S = '%d' % s_
        for k in range(4):
            ang = .45 - k * .35; b = OC + np.array((-.2, .3 - k * .25, .75 * s_)); dy, dz = np.sin(ang), np.cos(ang) * 1.3 * s_
            L.append(P(f'po{k + (0 if s_ > 0 else 4)}', 'core', tuple(b), rx(rf'po{S}{k}_\d'), None, round(float(np.arctan2(dz, dy)), 4)))
        for k in range(4):
            ang = .9 + k * .28; b = OC + np.array((-.5, .2, .55 * s_)); dy, dz = np.sin(ang), np.cos(ang) * s_
            L.append(P(f'pi{k + (0 if s_ > 0 else 4)}', 'core', tuple(b), rx(rf'pi{S}{k}_\d'), None, round(float(np.arctan2(dz, dy)), 4)))
    for i in range(6):
        a = i / 6 * TAU + .3; L.append(P(f's{i}', 'core', (np.cos(a) * .55, -1.5, np.sin(a) * .7), rx(f'(th|sh){i}')))
    L.append(P('tnR', 'core', (0, -2.2, 0), rx(r'tn1\d'))); L.append(P('tnL', 'core', (0, -3.1, 0), rx(r'tn-1\d')))
    return {'script': 'pn_xer.py', 'pieces': L, 'vox': .026, 'tris': 160000, 'gtris': 8000, 'err': .03}
RIGS['xer'] = xer()

# ---- Thalassor: the body, head, halos, six crescent wing-blades, and six arms in three joints each down to the emitters
def tha():  # v954 re-sculpt: body (keel, stinger, fins, frame centre), head (dome, collar, crown of spikes, beak), halo (rings and falling light), per side the horn, turbine and frame arm flexing together from the shoulder, six arms in three joints down to the nozzles and streams
    L = [P('body', None, (0, 0, 0)), P('head', 'body', (.1, 1.6, 0), rx(r'head|eye\d?|eyes\d|eyeb')), P('halo', 'body', (0, 3.2, 0), rx(r'halo[01]|halo2\d'))]
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; n = 'R' if s > 0 else 'L'
        L += [P(f'wg{n}0', 'body', (0, 1.3, .4 * s), rx(rf'wg{S}0|wp{S}\d+'), None, 0), P(f'wg{n}1', 'body', (0, 1.3, .4 * s), rx(rf'wg{S}1|td{S}|tr{S}'), None, 1), P(f'wg{n}2', 'body', (0, 1.3, .4 * s), rx(rf'wg{S}2|wd{S}'), None, 2)]
    for i in range(6):
        a = [.85, 1.57, 2.29, -.85, -1.57, -2.29][i]; d = np.array([np.cos(a) * .8, 0, np.sin(a)]); pts = [np.array([0, .9, 0]) + d * .9]; p0 = pts[0]
        for t in range(6): p0 = p0 + d * (.62 - t * .04) + np.array([0, .28 - t * .3, 0]); pts.append(p0)
        L += [P(f'a{i}a', 'body', pts[0], rx(rf'ar{i}[01]|fn{i}1|co{i}1'), None, round(a, 4)), P(f'a{i}b', f'a{i}a', pts[2], rx(rf'ar{i}[23]|jt{i}2|fn{i}3|co{i}[23]'), None, round(a, 4)),
              P(f'a{i}c', f'a{i}b', pts[4], rx(rf'ar{i}[45]|jt{i}4|em{i}|eg{i}|bm{i}|co{i}[45]'), None, round(a, 4))]
    return {'script': 'pn_tha.py', 'pieces': L, 'vox': .026, 'tris': 160000, 'gtris': 8000, 'err': .03}
RIGS['tha'] = tha()

# ---- Aurelion, the Bastion: the keep, its two great walls, the halos, eight gun platforms on an orbit
def aur():
    L = [P('keep', None, (0, 0, 0)), P('halo', 'keep', (0, 3.4, 0), rx(r'halo\d'))]
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; L.append(P('wall' + ('R' if s > 0 else 'L'), 'keep', (0, .3, 1.1 * s), rx(rf'(wl|wg|tw|bt){S}\d+')))
    L.append(P('orbit', 'keep', (0, 0, 0)))
    for i in range(8):
        a = i / 8 * TAU; c = (np.cos(a) * 3.3 * .55, -.6 + (i % 3) * .9, np.sin(a) * 3.3 * 1.25); L.append(P(f'pf{i}', 'orbit', c, rx(f'(fp|fg){i}'), None, round(a, 4)))
    return {'script': 'pn_aur.py', 'pieces': L, 'vox': .026, 'tris': 170000, 'gtris': 8000, 'err': .03}  # v955 re-sculpt
RIGS['aur'] = aur()

# ---- the Ascended Bastion: torso, head, halos, shoulder blades, sword-arms at shoulder and elbow, legs at hip and knee, orbiting plates
def aurs():  # v956 re-sculpt: torso (body, eye-core, rear legs), head (spire, visor, crest), halo; per side shoulder plates, upper arm and blade forearm, thigh and shin with foot; 14 orbiting spire-orbs and rocks
    L = [P('torso', None, (0, -.2, 0)), P('head', 'torso', (0, 3.2, 0), rx(r'head-?1?|visor')), P('halo', 'torso', (0, 4.2, 0), rx(r'halo\d'))]
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; n = 'R' if s > 0 else 'L'
        L += [P('ua' + n, 'torso', (0, 1.7, 1.05 * s), rx(rf'ar{S}u\d+g?\d*')), P('sh' + n, 'torso', (0, 2.2, 1.1 * s), rx(rf'sh{S}\d')),
              P('fa' + n, 'ua' + n, (.1, .3, 3.0 * s), rx(rf'ar{S}f\d')),
              P('th' + n, 'torso', (0, -.9, .6 * s), rx(rf'lg{S}t\d+g?\d*')), P('sn' + n, 'th' + n, (.15, -2.5, 2.2 * s), rx(rf'lg{S}s\d+g?\d*|ft{S}'))]
    L.append(P('orbit', 'torso', (0, 0, 0)))
    for i in range(14): L.append(P(f'pl{i}', 'orbit', None, rx(f'pl{i}')))
    return {'script': 'pn_aurs.py', 'pieces': L, 'vox': .026, 'tris': 170000, 'gtris': 8000, 'err': .03}
RIGS['aurs'] = aurs()

# ---- Shivara, the Arbiter (four legs): body and shrine, legs at hip and knee, the caparison plates, head, ears, a four-joint trunk, halos, tail
def shv_r():   # v961 face on: the front legs wide, the hind legs between them
    L = [P('body', None, (0, .45, 0))]
    for sx in (1, -1):
        for sz in (1, -1):
            X = '1' if sx > 0 else '-1'; Z = '1' if sz > 0 else '-1'; n = f'{"F" if sx > 0 else "B"}{"R" if sz > 0 else "L"}'
            m = rx(rf'(lg|ft){X}{Z}|lb{X}{Z}\d'); lx, lz = (1.25, 1.45 * sz) if sx > 0 else (-1.35, 1.0 * sz)
            L += [P('u' + n, 'body', (lx, -.45, lz), m, ((0, 1, 0), -2.0, -.2)), P('d' + n, 'u' + n, (lx, -2.0, lz), m, ((0, 1, 0), -4.3, -2.0)),
                  P('f' + n, 'd' + n, (lx, -4.35, lz), m, ((0, 1, 0), -5.5, -4.3))]
    for sz in (1, -1):
        Z = '1' if sz > 0 else '-1'
        for i in range(7): L.append(P(f'cp{"R" if sz > 0 else "L"}{i}', 'body', (1.95 - (i * .2) ** 2 * .5, .1, sz * (.3 + i * .2)), rx(rf'cp{Z}{i}')))
    L += [P('head', 'body', (1.8, 1.3, 0), rx(r'head|fore|gem|eye-?1|brow-?1|cr\d+|circ|tk-?1\d|tq-?1\d'))]
    for sz in (1, -1):
        Z = '1' if sz > 0 else '-1'; L.append(P('ear' + ('R' if sz > 0 else 'L'), 'head', (1.65, 1.9, .85 * sz), rx(rf'(ear|eg){Z}|er{Z}\d')))
    L += [P('k0', 'head', (2.85, 1.35, 0), rx(r'trunk0|tr0')), P('k1', 'k0', (3.08, .55, 0), rx(r'trunk1|tr[12]')), P('k2', 'k1', (3.12, -.45, 0), rx(r'trunk2|tr[34]')),
          P('k3', 'k2', (3.08, -1.45, 0), rx(r'trunk[345]|tr5')), P('halo', 'body', (.6, 4.2, 0), rx(r'halo\d|ht\d|orb')), P('tail', 'body', (-2.2, .6, 0), rx('tail'))]
    return {'script': 'pn_shv.py', 'args': ['r'], 'pieces': L, 'vox': .03, 'tris': 140000, 'gtris': 8000, 'err': .03}
RIGS['shv_r'] = shv_r()

# ---- Shivara, the Avatar (upright): torso, legs, skirt plates, four arms at shoulder and elbow with their weapons, head, ears, trunk, halo
def shv_f():   # v980 remastered after the painting: four arms, each at shoulder, elbow and wrist, every finger at the knuckle and the middle joint, each hand with its own weapon
    import shv_arm as A
    T = lambda v: tuple(float(x) for x in v)
    L = [P('torso', None, (0, .2, 0))]
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; n = 'R' if s > 0 else 'L'; Hp, Kn, An = A.leg(s)
        L += [P('th' + n, 'torso', T(Hp), rx(rf'lg[tk]{S}')), P('sn' + n, 'th' + n, T(Kn), rx(rf'lg[sgf]{S}|lgr{S}\d'))]
    W = {'ur': 'wtr\\w*', 'ul': 'wvx\\w*', 'lr': 'wfo\\w*', 'll': 'wsc\\w*'}
    for a in A.ARMS:
        Sh, El, Wr, *_ = A.frame(a)
        L += [P('u' + a, 'torso', T(Sh), rx(rf'{a}U')), P('f' + a, 'u' + a, T(El), rx(rf'{a}[FBE]')), P('w' + a, 'f' + a, T(Wr), rx(rf'{a}[HT]|' + W[a]))]
        for j, Fp in enumerate(A.fingers(a)):
            L += [P(f'c{a}{j}', 'w' + a, T(Fp[0]), rx(rf'{a}c{j}')), P(f'd{a}{j}', f'c{a}{j}', T(Fp[1]), rx(rf'{a}[dg]{j}'))]
    for i in range(13):
        a = (i - 6) / 6 * 1.75; L.append(P(f'sk{i}', 'torso', (np.cos(a) * .82, -.55, np.sin(a) * 1.18), rx(f'sk{i}'), None, round(a, 4)))
    L.append(P('head', 'torso', (.55, 2.3, 0), rx(r'head|fore|eye-?1|brow-?1|cr\d+|circ|tk-?1\d|tkb-?1|hn-?1\d')))
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; L.append(P('ear' + ('R' if s > 0 else 'L'), 'head', (.3, 2.7, .6 * s), rx(rf'(ear|eg){S}|er{S}\d')))
    L += [P('k0', 'head', (1.6, 2.6, 0), rx(r'trunk0|tr0')), P('k1', 'k0', (1.85, 1.85, 0), rx(r'trunk1|tr[12]')), P('k2', 'k1', (1.95, 1.0, 0), rx(r'trunk2|tr[34]')),
          P('k3', 'k2', (1.85, .15, 0), rx(r'trunk[3-5]|tr5')), P('halo', 'torso', (-1.4, 3.3, 0), rx(r'halo\d|ht\d+'))]
    for i, (y0, y1, x) in enumerate(((2.3, .5, -1.15), (.5, -1.3, -1.42), (-1.3, -3.0, -1.71), (-3.0, -4.8, -2.0))):
        L.append(P(f'cape{i}', 'torso' if i == 0 else f'cape{i - 1}', (x, y0 if i else 2.2, 0), rx('cape'), ((0, 1, 0), y1, y0)))
    L += [P('sa0', 'torso', (1.0, -.55, 0), rx('sash|sashG'), ((0, 1, 0), -2.2, -.4)), P('sa1', 'sa0', (1.3, -2.2, 0), rx('sash|sashG'), ((0, 1, 0), -4.1, -2.2))]
    return {'script': 'pn_shv.py', 'args': ['f'], 'pieces': L, 'vox': .03, 'tris': 170000, 'gtris': 9000, 'err': .03}
RIGS['shv_f'] = shv_f()

# ---- Ifryx: torso, legs at hip and knee, the skirt of plates, arms at shoulder and elbow with four claws each, head, jaw, the ring of horns
import ifx_arm as IA
def ifx(form):
    L = [P('torso', None, (0, .3, 0))]
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; n = 'R' if s > 0 else 'L'
        Hp, Kn, An = IA.leg(s)   # v972 the long legs (ifx_arm.py)
        L += [P('th' + n, 'torso', tuple(Hp), rx(rf'lg{S}0|lgc{S}|kn{S}|lg{S}9[0-3]')), P('sn' + n, 'th' + n, tuple(Kn), rx(rf'lg{S}1|lgk{S}|ft{S}|tc{S}\d\d|lg{S}9[4-6]')),
              P('au' + n, 'torso', tuple(IA.arm(s)[0]), rx(rf'ar{S}0|ar{S}9[0-4]')), P('af' + n, 'au' + n, tuple(IA.arm(s)[1]), rx(rf'ar{S}1|af{S}\d|ar{S}9[5-8]')),
              P('wr' + n, 'af' + n, tuple(IA.arm(s)[2]), rx(rf'hd{S}|hdk{S}|hdt{S}'))]   # v978 the wrist: the hand bends on its own
        for j in range(4):   # v978 each finger in two: at the knuckle, and the middle joint carrying the rest and its talon
            F = IA.fingers(s)[j]; L.append(P(f'c{n}{j}', 'wr' + n, tuple(F[0]), rx(rf'cl{S}{j}0'))); L.append(P(f'd{n}{j}', f'c{n}{j}', tuple(F[1]), rx(rf'cl{S}{j}[1-39]')))
    for i in range(9):
        a = (i - 4) / 4 * 1.6; L.append(P(f'sk{i}', 'torso', (np.cos(a) * .8 - .1, -.75, np.sin(a) * 1.25), rx(f'sk{i}'), None, round(a, 4)))
    L += [P('head', 'torso', tuple(IA.head_w((.55, 1.3, 0))), rx(r'head|mo|ey-?1|hn-?1\d+|h2-?1\d+|h3-?1\d+|cn\d+')), P('jaw', 'head', tuple(IA.head_w((1.052, .952, 0))), rx(r'jaw|fg-?1[5-9]')),
          P('lip', 'head', tuple(IA.head_w((1.3, 1.05, 0))), rx(r'fg-?1[0-4]')),   # v978 the upper fangs ride a lip that snarls
          P('brR', 'head', tuple(IA.head_w((1.4, 1.5, .05))), rx(r'brw1')), P('brL', 'head', tuple(IA.head_w((1.4, 1.5, -.05))), rx(r'brw-1')),   # v978 the brows furrow
          P('ring', 'torso', IA.RING, rx(r'ring|rt\d+'))]
    return {'script': 'pn_ifx.py', 'args': [form], 'pieces': L, 'vox': .026, 'tris': 160000, 'gtris': 8000, 'err': .03}
RIGS['ifx_r'] = ifx('r'); RIGS['ifx_f'] = ifx('f')

# ---- v1004 Nivalor, the Frozen Eternal: torso, head (crown and beard on it), a cloak of crystal in two spans that sways, legs at hip and
# knee under the robe, arms at shoulder, elbow and wrist, four fingers in two joints each; the orb rides the raised hand
import niv_body as NB
def niv(form):
    L = [P('torso', None, (0, .3, 0)), P('head', 'torso', tuple(NB.NECK), rx(r'head|nose|brw-?1|ey-?1|cb-?1|bd\d|cn\d+|cnb')),
         P('ck1', 'torso', (-1.0, 2.6, 0), rx(r'ck\d'), ((0, 1, 0), -.8, 3.2)), P('ck2', 'ck1', (-1.4, -.8, 0), rx(r'ck\d'), ((0, 1, 0), -6.5, -.8))]
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; n = 'R' if s > 0 else 'L'; Hp, Kn, An = NB.leg(s); Sh, El, Wr = NB.arm(s)
        L += [P('th' + n, 'torso', tuple(Hp), rx(rf'lg{S}0')), P('sn' + n, 'th' + n, tuple(Kn), rx(rf'lg{S}1|kn{S}|ft{S}')),
              P('au' + n, 'torso', tuple(Sh), rx(rf'ar{S}0|af{S}1')), P('af' + n, 'au' + n, tuple(El), rx(rf'ar{S}1|af{S}0|el{S}|fs{S}\d')),
              P('wr' + n, 'af' + n, tuple(Wr), rx(rf'hd{S}|hdt{S}' + (r'|orb|ob\d' if s > 0 else '')))]
        for j, F in enumerate(NB.fingers(s)):
            L += [P(f'c{n}{j}', 'wr' + n, tuple(F[0]), rx(rf'cl{S}{j}0')), P(f'd{n}{j}', f'c{n}{j}', tuple(F[1]), rx(rf'cl{S}{j}[129]'))]
    return {'script': 'pn_niv.py', 'args': [form], 'pieces': L, 'vox': .028, 'tris': 150000, 'gtris': 8000, 'err': .05, 'paintfn': NB.paint_niv}
RIGS['niv_d'] = niv('d'); RIGS['niv_a'] = niv('a')

# ---- v1004 Vorakh, the Iron Sovereign: the chest (root), the hull that swings below it, the head on its neck, the reactor that spins, the
# two chest plates that swing open for the overdrive, each canister tower turning on its shoulder, arms at shoulder, elbow and wrist
import vor_body as VB
def vor(form):   # v1036 remaster: parts named by group prefix, R/L, number (pn_vor.py)
    HD = VB.HEAD; HC = np.array((HD[0] - .25, HD[1] - 1.0, 0))
    L = [P('torso', None, (0, 1.2, 0)), P('hull', 'torso', (.1, -.3, 0), rx(r'hu\d+')),
         P('head', 'torso', tuple(HC), rx(r'hd[RL]?\d+')), P('rx', 'torso', (1.2, 1.3, 0), rx(r'rx\d+'))]
    for s in (1, -1):
        S = 'R' if s > 0 else 'L'; Sh, El, Wr, Fc = VB.arm(s)
        L += [P('cp' + S, 'torso', (1.12, 1.3, 1.15 * s), rx(rf'cp{S}\d+')), P('tw' + S, 'torso', (0, 3.0, 2.15 * s), rx(rf'tw{S}\d+')),
              P('au' + S, 'torso', tuple(Sh), rx(rf'ua{S}\d+')), P('af' + S, 'au' + S, tuple(El), rx(rf'fa{S}\d+')),
              P('fi' + S, 'af' + S, tuple(Wr), rx(rf'fi{S}\d+'))]
    import pn_lib
    return {'script': 'pn_vor.py', 'args': [form], 'pieces': L, 'vox': .028, 'tris': 160000, 'gtris': 9000, 'err': .025, 'paintfn': lambda S: pn_lib.PAINT_FN['vor'](S)}
RIGS['vor_d'] = vor('d'); RIGS['vor_a'] = vor('a')

# ---- Anima, the Upper Manifestation (v1099 rebuild): torso (with the crossed arms and the bar), head (skull, crown, fire), the ring of the
# heavens with its upper chains, and each wing in two spans (inner from the shoulder, outer past z 3.2), so it can lift and fold slowly
def an_up():
    L = [P('torso', None, (0, 2.0, 0)), P('head', 'torso', (.3, 3.05, 0), rx(r'sk\d|sk[co]-?1|ey[bh]?-?1|nse|jw[0m]|jw[fg]\d|crb|cr\d|crg|fl\d+')),
         P('halo', 'torso', (-1.4, 3.3, 0), rx(r'hl\d|hb\d+|kc[01]\d+'))]
    for s in (1, -1):
        S = '1' if s > 0 else '-1'; n = 'R' if s > 0 else 'L'; m = rx(rf'(wg|wt){S}\d_\d+|wb{S}|wp{S}\d')
        L += [P('w1' + n, 'torso', (-.45, 3.1, 1.3 * s), m, ((0, 0, s), 0, 3.2)), P('w2' + n, 'w1' + n, (-.8, 2.7, 3.2 * s), m, ((0, 0, s), 3.2, 7))]
    return {'script': 'an_upper.py', 'pieces': L, 'vox': .03, 'tris': 150000, 'gtris': 8000, 'err': .05}
RIGS['an_up'] = an_up()
