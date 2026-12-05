# A season film for any chapter from its spec (chapters 1-10). Each spec chooses its own art, crops, particles, look, beats and live footage.
import sys, json, os; sys.path.insert(0, '/tmp/sf/lib'); import numpy as np
from shots import *
from specs import SPECS
DATA = json.load(open('/tmp/sf/data.json'))
NEWV = {0: "Signal degraded. Thirty-one percent. Relaying on Lantern band.", 2: "It isn't a warning. It's an apology.", 5: "All channels open. No signal.",
        7: "Still here. Still here. Still here.", 8: "What did you do with what we left you?", 9: "Spectral archive. Ember of Kesh. Surface luminosity falling."}
def P(kind, **k):
    if kind == 'ember': return Motes(130, (1., .55, .25), 'ember', seed=6, size=(6, 34), vel=(.01, -.05), streak=.6)
    if kind == 'spore': return Motes(90, (1., .72, .38), 'spore', seed=4, size=(10, 80), vel=(.004, -.012), spread=.02)
    if kind == 'green': return Motes(90, (.62, 1., .4), 'spore', seed=5, size=(10, 80), vel=(0, -.02))
    if kind == 'cyan': return Motes(80, (.55, .9, 1.), 'shard', seed=7, size=(10, 70), vel=(-.004, -.01), spin=1.)
    if kind == 'crystal': return Motes(80, (.75, .9, 1.), 'shard', seed=8, size=(12, 90), vel=(.012, .004), spin=1.)
    if kind == 'ash': return Motes(150, (1., 1., 1.), 'ash', seed=9, size=(8, 60), vel=(.006, .012))
    if kind == 'gold': return Motes(120, (1., .85, .5), 'grit', seed=10, size=(5, 26), vel=(0, -.008), mode='add')
    if kind == 'violet': return Motes(80, (.85, .62, 1.), 'shard', seed=11, size=(10, 70), spin=.8)
    if kind == 'stone': return Motes(140, (1., .97, .94), 'grit', seed=12, size=(5, 34), vel=(0, .015))
    if kind == 'multi': return Motes(80, (.92, .82, 1.), 'shard', seed=13, size=(10, 70), spin=.8)
    return Motes(80, (1, 1, 1), 'grit', seed=1)
AMB = {'cold': [('rumble', .3)], 'prev': [('wind', .18)], 'title': [('rumble', .35)], 'build': [('wind', .22)], 'build2': [('wind', .2), ('rumble', .2)],
       'lore': [('pulse', .2)], 'event': [('rumble', .45)], 'rise': [('rumble', .6), ('pulse', .3)], 'banner': [], 'fight': [('rumble', .5)],
       'outcome': [('wind', .2)], 'meaning': [('pulse', .15)], 'next': [('pulse', .3), ('wind', .15)]}
CHARS = {'varn': '/tmp/sf/chars/varn.png', 'hale': '/tmp/sf/chars/hale.png'}
def build(c, held=True):
    D = DATA[c]; S = SPECS[c]; fs, say, st, ar, nar = D['fs'] or {}, D['say'], D['story'], D['arch'], D['nar']; reel = D.get('reel') or {}
    col = S['col']; look = S['look']; pa = P(S['part']); pb = P(S.get('part2', S['part']))
    fogc = np.array(S.get('fog', [x / 255 * .45 for x in col]), np.float32); FG = Fog(fogc, density=S.get('fogd', .18), seed=30 + c)
    F = Film(f'ch{c + 1}', f'/tmp/sf/out/ch{c + 1}'); F.c = c; F.spec = S
    lv = S.get('live_dir', f"{S['gk']}_live"); LIVE = Frames(f"/tmp/sf/c/{lv}") if os.path.exists(f"/tmp/sf/c/{lv}") else None
    def add(sh):
        if not hasattr(sh, 'amb'): sh.amb = AMB.get(getattr(sh, 'mood', 'build'), [])
        return F.add(sh)
    def A(key, name, lines=(), mood='build', dur=7, texts=None, kind='x', tin=.8, lk=None, parts=None, lead=.6, rays=None, focus=None):
        x = S['shots'][key]; path = x['art']; c0, c1, z0, z1 = x['c0'], x['c1'], x['z0'], x['z1']
        return plate(path, dur, c0=c0, c1=c1, z0=z0, z1=z1, par=x.get('par', .07), depth=x.get('depth'), sway=x.get('sway', (1, .3)), look=lk or x.get('look', look),
                     parts=parts if parts is not None else [(pb if x.get('p2') else pa, x.get('pamt', 1.))], texts=texts, lines=lines, name=name, mood=mood, kind=kind, tin=tin, lead=lead,
                     fog=FG, rays=rays or x.get('rays'), focus=focus or x.get('focus'))
    def L(f0, name, lines=(), mood='build', dur=7, texts=None, kind='x', z=(1.1, 1.25), speed=1.):
        if LIVE is None or LIVE.n < 10 or f0 is None: return A(S['fallback'], name, lines, mood, dur, texts, kind)
        return clip(LIVE, f0, dur, speed=speed, z0=z[0], z1=z[1], look=dict(look, **S.get('live_look', dict(exp=1.5, con=1.15, bloom=.6))), texts=texts, lines=lines, name=name, mood=mood, kind=kind,
                    parts=[(pa, .6)])
    def who(k, lines, name):
        if os.path.exists(CHARS[k]):
            if k == 'varn': return comms(CHARS[k], 8, lines=lines, who='Keeper Ilsa Varn', where='Lantern Nine · Rim relay', col=(255, 214, 150), c0=(.37, .42), c1=(.39, .40), name=name, parts=[(pa, .5)], fog=FG)
            return comms(CHARS[k], 8, lines=lines, who='Captain Oren Hale', where='Concord fleet channel', col=(170, 210, 255), c0=(.45, .42), c1=(.47, .40), name=name, parts=[(pa, .5)], fog=FG)
        sh = plate('ln/l0.webp', 8, c0=(.45, .5), c1=(.5, .5), z0=1.0, z1=1.1, par=.04, look=dict(tint=(1, .95, .85), sat=.9, exp=.8, vig=.5), parts=[(pa, 1.)], fog=FG,
                   texts=T_label('Lantern Nine · Rim relay · Keeper Ilsa Varn' if k == 'varn' else 'Concord fleet channel · Captain Oren Hale', (255, 220, 160)), lines=lines, name=name)
        sh.radio = True; return sh
    # 1 cold open: the device and its voice, then Hale's log
    cold = [NEWV[c]] if c in NEWV else []
    add(A('cold', 'cold open', lines=cold, mood='cold', dur=6 if cold else 5, tin=0, lead=1.2, texts=T_label((D['dev'] or {}).get('h', 'Concord fleet channel'), col)))
    add(who('hale', [st['chr'][1][1]], 'hale log'))
    # 2 previously
    if c > 0:
        add(plate(S['prev_art'], 7, c0=(.5, .45), c1=(.5, .52), z0=1.15, z1=1.3, par=.05, look=dict(tint=(.8, .9, 1.0), sat=.5, con=1.05, exp=.72, vig=.55), fog=FG,
                  parts=[(P('ash'), .6)], texts=T_label('Previously', (230, 220, 255)), lines=[fs['prevH']], kind='dip', tin=.8, name='previously', mood='prev'))
    # 3 title
    add(A('title', 'title', mood='title', dur=8, kind='dip', tin=.9, rays=(.5, .18, .5), texts=T_title(f'The Ten Seals · Chapter {c + 1}', D['nm'], D['sea'], col, t0=1.2)))
    # 4 how it began
    add(A('begin', 'begin', lines=[nar['a']], focus=(.85, .45, .7)))
    # 5 the weeks
    for i, (w, key) in enumerate(S['weeks']):
        if key == 'varn': add(who('varn', [st['chr'][0][1]], 'varn')); continue
        lab = T_label(f'Week {w + 1}', col); md = 'build2' if w >= 6 else 'build'
        add(L(key, f'w{w}', lines=[say[str(w)]], texts=lab, mood=md) if isinstance(key, int) else A(key, f'w{w}', lines=[say[str(w)]], texts=lab, mood=md, focus=(.4, .7, .6)))
    # 6 the Advisor, and the Architects' log
    add(advisor(S.get('pose1', 'p_explain'), S['shots']['title']['art'], 6, lines=[ar['adv']], col=col, name='adv', mood='lore', kind='dip'))
    add(plate(S.get('log_art', 'lore/architects.webp'), 10, c0=(.5, .5), c1=(.5, .46), z0=1.0, z1=1.15, par=.06, look=dict(tint=(1.05, .95, .8), sat=.85, exp=.85, vig=.5),
              parts=[(P('gold'), .8)], rays=(.5, .25, .4), fog=Fog((.35, .28, .2), .15, seed=77), texts=T_label(f"Architect log · {st['alog'][0]}", (255, 214, 140)), lines=[st['alog'][1]], name='log', mood='lore'))
    # 7 the finale: the live event
    stg = [k for k in (fs.keys()) if k not in ('prevH', 'prevC', 'held', 'cracked', 'sting', 'fight')]
    fe = D['fe'] or {}; sts = {x[1]: x[0] for x in (fe.get('st') or [])}; setT = fe.get('set') or 1
    first = True; skip = set(S.get('live_skip', []))
    for k in stg[:4]:
        f0 = None if k in skip else (S.get('live_f', {}).get(k) or (int(sts.get(k, 0) / setT * 3780) + 90 if sts else 300))
        sh = L(f0, k, lines=[fs[k]], mood='event', kind='dip' if first else 'x', texts=T_label(f"Finale · {fe.get('n', '')}", col) if first else None)
        if f0 is None and k in S.get('live_art', {}): sh = A(S['live_art'][k], k, lines=[fs[k]], mood='event', kind='dip' if first else 'x', texts=T_label(f"Finale · {fe.get('n', '')}", col) if first else None)
        add(sh); first = False
    if not stg:
        for j, f0 in enumerate(S.get('live_beats', [400, 1500, 2600])):
            add(L(f0, f'event{j}', lines=[], mood='event', dur=5, kind='dip' if j == 0 else 'x', texts=T_label(f"Finale · {fe.get('n', '')}", col) if j == 0 else None))
    # 8 rise
    add(A('rise', 'rise', lines=[], mood='rise', dur=5, kind='dip', lead=.4, rays=(.5, .3, .6)))
    add(A('banner', 'banner', mood='banner', dur=5, tin=.25, rays=(.5, .25, .6), texts=T_banner('RISE', S['warden'], col, t0=.25)))
    # 9 the fight
    fl = fs.get('fight') or (reel.get('win') or [''])[0]
    add(L(S.get('fight_f', 3930), 'fight', lines=[fl] if fl else [], mood='fight', dur=9, speed=S.get('fight_speed', .85)) if not S.get('fight_art') else
        A(S['fight_art'], 'fight', lines=[fl] if fl else [], mood='fight', dur=9))
    # 10 the outcome
    hl = fs.get('held') or (reel.get('win') or ['', ''])[-1]
    add(A('held', 'held', lines=[hl, st['close'][0]], mood='outcome', dur=9, kind='dip', lk=dict(look, sat=.55, exp=.7, bloom=.2),
          texts=T_title('The Seal Ledger', f"Seal {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][c]} · Held", f"{fe.get('n', '')} · {D['sea']}", col, t0=2.5)))
    # 11 what it meant
    add(advisor(S.get('pose2', 'p_closed'), S['shots']['title']['art'], 8, lines=[nar['c'], ar['def'][1]], col=col, name='meaning', mood='meaning', kind='dip'))
    # 12 next
    sting = fs.get('sting') or (reel.get('bridge') or [''])[0]
    nx = DATA[c + 1] if c + 1 < 10 else None
    nc = S.get('next_c', (.5, .5)); add(plate(S['next_art'], 9, c0=nc, c1=(nc[0], nc[1] - .05), z0=1.1, z1=1.3, par=.06, look=dict(tint=(.85, .9, 1.05), sat=.75, exp=.68, vig=.6), fog=Fog((.2, .2, .28), .2, seed=90),
                texts=T_many(T_label('Next · ' + (f'Chapter {c + 2}' if nx else 'The Eclipse'), (220, 220, 255), t0=3.5, y=1500),
                             T_title('', nx['nm'] if nx else 'The Eclipse', nx['sea'] if nx else 'Every seal has been tested', (220, 220, 255), t0=4.0, y=760)),
                lines=[sting] if sting else [], kind='dip', name='next', mood='next'))
    return F

def soundtrack(F, held=True):
    from score import Score, compose, SIGS, key_of
    c = F.c; D = DATA[c]; T = F.layout(); sg = dict(SIGS[D['gk']]); nx = DATA[c + 1] if c + 1 < 10 else DATA[0]
    sg['next_key'] = key_of(nx['pal']['root']) + 24
    S = Score(T, key_of(D['pal']['root']) + 24, sg['bpm'], sg); compose(S, F.sections(), held=held); S.render(F.dir + '/score.wav')
    F.music = [dict(path=F.dir + '/score.wav', t=0, dur=T + 2, gain=.85, fi=.5, fo=2.5)]
    sx = '/home/claude/ultradeepfield/docs/sfx/'; by = {sh.name: sh for sh in F.shots}
    F.sfx = [dict(path=sx + 'boom.mp3', t=by['title'].t0 + 1.0, gain=.9), dict(path=sx + 'boom.mp3', t=by['banner'].t0 + .2, gain=1.0),
             dict(path=sx + 'charge.mp3', t=by['banner'].t0 - 1.6, gain=.6), dict(path=sx + 'gong.mp3', t=by['held'].t0 + 2.5, gain=.7),
             dict(path=sx + 'boom.mp3', t=by['fight'].t0 + 3, gain=.6), dict(path=sx + 'blast_b.mp3', t=by['fight'].t0 + 5.5, gain=.6)] + F.spec.get('sfx', [])

if __name__ == '__main__':
    c = int(sys.argv[1]) - 1; F = build(c); T = F.layout(); print('length', round(T, 1))
    for i, sh in enumerate(F.shots): print(f'{i:2d} {sh.t0:6.1f} {sh.dur:5.1f} {sh.name}')
    mode = sys.argv[2] if len(sys.argv) > 2 else ''
    if mode == 'stills':
        from PIL import Image
        ims = []
        for i, sh in enumerate(F.shots):
            p = f'{F.dir}/st{i:02d}.jpg'; F.still(sh.t0 + sh.dur * .55, p); ims.append(Image.open(p).resize((240, 427)))
        cols = 8; S = Image.new('RGB', (240 * cols, 427 * ((len(ims) + cols - 1) // cols)))
        for i, im in enumerate(ims): S.paste(im, ((i % cols) * 240, (i // cols) * 427))
        S.save(f'{F.dir}/sheet.jpg', quality=82)
    if mode == 'film':
        if os.path.exists(f'{F.dir}/final.done'): sys.exit(0)
        for f in os.listdir(F.dir):
            if f.endswith('.tmp.mp4'): os.remove(f'{F.dir}/{f}')
        soundtrack(F); F.render(only=set(i for i in range(len(F.shots)) if not os.path.exists(f'{F.dir}/shot{i:02d}.mp4'))); D = DATA[c]
        F.mix(f"/mnt/user-data/outputs/films/Chapter {c + 1} - {D['nm']}.mp4"); open(f'{F.dir}/final.done', 'w').write('1')
