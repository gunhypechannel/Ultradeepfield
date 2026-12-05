# score.py: an original orchestral score for each season film, laid to the film's sections, rendered with FluidSynth
# (MuseScore General Lite + GeneralUser GS soundfonts). Every season has its own key (from its palette), tempo, and a signature
# instrument; all of them share one motif, the Seals motif (5, b3, b7 below, 4: the game's C#-A-E-B), so the chapters feel like one saga.
import numpy as np, fluidsynth, math, subprocess, os
SR = 44100
SF_MS = '/tmp/sf/sfont/MSGL.sf3'; SF_GU = '/tmp/sf/sfont/generaluser-1.47.1/package/GeneralUser.sf2'
# General MIDI programs
STR, STRS, CHOIR, OOH, VOX, HORN, TBN, TBA, TPT, TIMP, PIZZ, HARP, CELESTA, PIANO, CB, CELLO, TAIKO, PAD, PADW, HALO, MBOX, SITAR, OHIT, RCYM, GLOCK, TREM = \
    48, 49, 52, 53, 54, 60, 57, 58, 56, 47, 45, 46, 8, 0, 43, 42, 116, 89, 92, 94, 10, 104, 55, 119, 9, 44
MOTIF = [7, 3, -2, 5]
class Score:
    def __init__(s, T, key, bpm, sig):
        s.T = T; s.key = key; s.bpm = bpm; s.sig = sig; s.ev = []; s.prog = {}; s.ch = {}
    def chan(s, prog, bank='ms'):
        k = (prog, bank)
        if k not in s.ch:
            c = len(s.ch)
            if c >= 9: c += 1  # skip drums channel 9
            s.ch[k] = c
        return s.ch[k]
    def n(s, prog, pitch, t, dur, vel, bank='ms'):
        if t >= s.T or vel <= 0: return
        s.ev.append((t, 1, s.chan(prog, bank), int(pitch), int(min(127, max(1, vel)))))
        s.ev.append((min(s.T + 3, t + dur), 0, s.chan(prog, bank), int(pitch), 0))
    def chord(s, prog, pitches, t, dur, vel, bank='ms'):
        for p in pitches: s.n(prog, p, t, dur, vel, bank)
    def render(s, out):
        fs = fluidsynth.Synth(samplerate=float(SR), gain=.35)
        ids = {'ms': fs.sfload(SF_MS), 'gu': fs.sfload(SF_GU)}
        for (prog, bank), c in s.ch.items(): fs.program_select(c, ids[bank], 0, prog)
        try: fs.set_reverb(.85, .35, .9, .6)
        except Exception: pass
        ev = sorted(s.ev, key=lambda e: (e[0], e[1])); buf = []; cur = 0.
        for t, on, c, p, v in ev:
            if t > cur: buf.append(np.array(fs.get_samples(int((t - cur) * SR)), np.int16)); cur = t
            (fs.noteon(c, p, v) if on else fs.noteoff(c, p))
        end = s.T + 4
        if end > cur: buf.append(np.array(fs.get_samples(int((end - cur) * SR)), np.int16))
        a = np.concatenate(buf).astype(np.float32).reshape(-1, 2) / 32768.
        fs.delete()
        a = a / (np.abs(a).max() + 1e-6) * .7
        raw = out + '.raw.wav'; import scipy.io.wavfile as wv; wv.write(raw, SR, (a * 32767).astype(np.int16))
        # a hall: a little more air than the soundfont reverb alone
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', raw, '-af', 'aecho=0.8:0.55:70|140:0.25|0.18,highpass=f=28,acompressor=threshold=-20dB:ratio=2.5:attack=40:release=400:makeup=1.6', out], check=True)
        os.remove(raw)

def key_of(root_hz): return int(round(69 + 12 * math.log2(root_hz / 440)))
MINOR = [0, 2, 3, 5, 7, 8, 10]
def deg(root, d, octv=0):  # scale degree (0-based) in natural minor
    return root + MINOR[d % 7] + 12 * (d // 7 + octv)
PROG = [(0, 'm'), (5, 'M'), (2, 'M'), (6, 'M')]  # i - VI - III - VII
PROG2 = [(0, 'm'), (3, 'm'), (5, 'M'), (4, 'M')]  # i - iv - VI - V
def triad(root, d, q, base):
    r = deg(root, d) + base; return [r, r + (3 if q == 'm' else 4), r + 7]

def compose(S, sections, held=True):
    """sections: list of (t0, t1, mood). Lays the cues."""
    R = S.key; beat = 60 / S.bpm; bar = beat * 4; sig = S.sig
    for (a, b, mood) in sections:
        L = b - a
        if L <= .2: continue
        if mood == 'cold':
            S.chord(CB, [R + 12, R + 19], a + 1.5, L - .5, 50); S.chord(STR, [R + 24, R + 31], a + 2.5, L - 1, 38)
            S.n(sig['lead'], R + 36 + MOTIF[0], a + L * .55, 2.5, 46, sig.get('bank', 'ms'))
        elif mood == 'prev':
            t = a + .4
            for i, iv in enumerate(MOTIF): S.n(PIANO, R + 36 + iv, t + i * beat * 1.5, beat * 2, 52)
            S.chord(STR, [R + 24, R + 31, R + 36], a, L, 34)
        elif mood == 'title':
            S.n(TIMP, R + 24, a + .2, .4, 100); S.n(TIMP, R + 24, a + .65, .4, 110)
            S.chord(HORN, [R + 36, R + 43, R + 48], a + 1.0, L - 1, 92); S.chord(TBN, [R + 24, R + 31], a + 1.0, L - 1, 86)
            S.chord(CHOIR, [R + 48, R + 51, R + 55], a + 1.0, L - .8, 70); S.n(OHIT, R + 36, a + 1.0, .6, 90, 'gu')
            S.chord(STR, [R + 24, R + 36, R + 43], a + 1.0, L - .5, 80)
        elif mood in ('build', 'build2'):
            k = 0; t = a; inten = .75 if mood == 'build' else .95
            while t < b - .1:
                d, q = PROG[k % 4]; tr = triad(R, d, q, 36)
                S.chord(STR, [tr[0] - 12, tr[0], tr[2]], t, bar, int(54 * inten + 20))
                S.n(CB, tr[0] - 24, t, bar, int(60 * inten + 20))
                # the season's ostinato
                for i in range(8):
                    tt = t + i * beat / 2
                    if tt >= b: break
                    S.n(sig['ost'], tr[[0, 1, 2, 1][i % 4]] + 12, tt, beat * .45, int(48 * inten + 28 + (8 if i % 4 == 0 else 0)), sig.get('bank', 'ms'))
                if k % 2 == 1: S.n(sig['lead'], R + 48 + MOTIF[k // 2 % 4], t, bar * .9, int(56 * inten + 20), sig.get('bank', 'ms'))
                if mood == 'build2': S.n(TIMP, tr[0] - 12, t, .5, 70)
                t += bar; k += 1
        elif mood == 'lore':
            S.chord(CHOIR, [R + 36, R + 43, R + 46, R + 50], a + .3, L - .3, 52)
            t = a
            while t < b - .2:
                for i, iv in enumerate([0, 7, 10, 14, 15, 14, 10, 7]):
                    if t + i * beat / 2 < b: S.n(HARP, R + 48 + iv, t + i * beat / 2, beat, 46)
                t += bar
            S.chord(PAD, [R + 24, R + 31], a, L, 40, 'gu')
        elif mood == 'event':
            k = 0; t = a
            while t < b - .1:
                d, q = PROG2[k % 4]; tr = triad(R, d, q, 36)
                for i in range(16):
                    tt = t + i * beat / 4
                    if tt >= b: break
                    S.n(STRS if i % 2 else STR, tr[[0, 2, 1, 2][i % 4]], tt, beat * .22, 70 + (14 if i % 4 == 0 else 0))
                S.chord(HORN, [tr[0] + 12, tr[1] + 12], t, bar * .95, 82); S.chord(TBN, [tr[0] - 12, tr[0]], t, bar * .95, 76)
                S.n(TIMP, tr[0] - 12, t, .4, 105); S.n(TIMP, tr[0] - 12, t + beat * 2, .4, 90)
                S.n(TAIKO, 40, t + beat, .3, 100, 'gu'); S.n(TAIKO, 40, t + beat * 3, .3, 100, 'gu')
                S.n(sig['lead'], R + 48 + MOTIF[k % 4], t, bar * .9, 84, sig.get('bank', 'ms'))
                t += bar; k += 1
            S.chord(CHOIR, [R + 48, R + 55], a, L, 62)
        elif mood == 'rise':
            S.n(RCYM, 60, max(a, b - 2.2), 2.2, 90, 'gu')
            S.chord(CB, [R + 12], a, L, 70); S.chord(STR, [R + 13, R + 25], a + .5, L - .5, 58)  # a dissonant b2 hum under the reveal
        elif mood == 'banner':
            S.n(OHIT, R + 36, a + .2, .8, 120, 'gu'); S.chord(TBN, [R + 24, R + 31, R + 36], a + .2, L, 115); S.chord(HORN, [R + 36, R + 43, R + 48], a + .2, L, 110)
            S.n(TIMP, R + 24, a + .2, .6, 127); S.n(TAIKO, 40, a + .2, .5, 120, 'gu'); S.chord(CHOIR, [R + 48, R + 51, R + 55, R + 60], a + .2, L, 92)
        elif mood == 'fight':
            fb = 60 / max(140, S.bpm * 1.5); t = a; k = 0
            while t < b - .1:
                d, q = PROG2[k % 4]; tr = triad(R, d, q, 36)
                for i in range(16):
                    tt = t + i * fb / 4
                    if tt >= b: break
                    S.n(STRS, tr[[0, 0, 2, 0][i % 4]], tt, fb * .2, 82 + (16 if i % 4 == 0 else 0))
                S.chord(TBN, [tr[0] - 12, tr[0]], t, fb * 1.5, 100); S.chord(HORN, [tr[1] + 12, tr[2] + 12], t + fb * 2, fb * 1.5, 96)
                for j in range(4): S.n(TIMP, tr[0] - 12, t + j * fb, .25, 100 + (20 if j == 0 else 0))
                S.n(TAIKO, 40, t + fb * 1.5, .3, 110, 'gu'); S.n(TAIKO, 40, t + fb * 3.5, .3, 110, 'gu')
                S.n(sig['lead'], R + 48 + MOTIF[k % 4], t, fb * 3.8, 96, sig.get('bank', 'ms'))
                t += fb * 4; k += 1
        elif mood == 'outcome':
            if held:  # the relative major, warm, resolving
                Rm = R + 3; S.chord(STR, [Rm + 24, Rm + 31, Rm + 36, Rm + 40], a + .3, L * .55, 70); S.chord(HORN, [Rm + 36, Rm + 40, Rm + 43], a + 1.2, L * .5, 64)
                S.chord(STR, [Rm + 29, Rm + 36, Rm + 41, Rm + 45], a + L * .55, L * .45, 66); S.chord(CHOIR, [Rm + 48, Rm + 52, Rm + 55], a + L * .5, L * .5, 56)
                S.n(sig['lead'], Rm + 48 + MOTIF[0], a + 2, 3, 60, sig.get('bank', 'ms'))
            else:
                S.chord(STR, [R + 24, R + 27, R + 31], a + .3, L, 58); S.chord(CB, [R + 12], a, L, 60); S.n(CELLO, R + 36 + MOTIF[0], a + 2, 3, 58)
        elif mood == 'meaning':
            t = a + .5
            for rep in range(3):
                for i, iv in enumerate(MOTIF):
                    if t < b - 1: S.n(PIANO, R + 48 + iv, t, beat * 2.5, 64 - rep * 4)
                    t += beat * 1.6
                t += beat
            S.chord(STR, [R + 24, R + 31], a, L, 30)
        elif mood == 'next':
            nk = sig.get('next_key', R + 5)
            S.chord(TREM, [nk + 24, nk + 25, nk + 31], a, L, 46); S.chord(CB, [nk], a, L, 50)
            for i, iv in enumerate(MOTIF): S.n(CELESTA, nk + 60 + iv, a + 1.5 + i * beat * 1.2, beat * 2, 54)
            S.n(TIMP, nk + 12, b - 1.0, .5, 110); S.chord(TBN, [nk + 12, nk + 19], b - 1.0, 1.0, 100)
    return S

SIGS = {  # each season's voice: ostinato instrument, lead instrument, tempo
    'lev': dict(ost=STR, lead=TBN, bpm=84), 'dv': dict(ost=PIANO, lead=PAD, bpm=92, bank='gu'), 'conv': dict(ost=HARP, lead=CHOIR, bpm=78),
    'brd': dict(ost=PIZZ, lead=OOH, bpm=96), 'krk': dict(ost=CELESTA, lead=HALO, bpm=88), 'wym': dict(ost=CELLO, lead=TBA, bpm=72),
    'aex': dict(ost=PIZZ, lead=HARP, bpm=100), 'vae': dict(ost=STR, lead=TPT, bpm=70), 'khz': dict(ost=SITAR, lead=CHOIR, bpm=86, bank='gu'),
    'med': dict(ost=CELESTA, lead=STR, bpm=76), 'pm': dict(ost=PIANO, lead=HORN, bpm=80)}
