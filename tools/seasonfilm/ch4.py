# Chapter 4 · The Cult · Season of the Starhive
import sys, json; sys.path.insert(0, '/tmp/sf/lib')
from shots import *
D = json.load(open('/tmp/sf/data.json'))[3]; fs, say, st, ar, nar = D['fs'], D['say'], D['story'], D['arch'], D['nar']
GRN = (168, 255, 58); AMB = (255, 176, 60)
F = Film('ch4', '/tmp/sf/out/ch4')
spores = Particles(260, (1., .62, .22), seed=4, size=(2, 10), vel=(.004, -.012), spread=.02)
spores_g = Particles(220, (.55, 1., .2), seed=5, size=(2, 9), vel=(0, -.03), spread=.015)
ember = Particles(160, (1., .45, .1), seed=6, size=(2, 7), vel=(.01, -.05), spread=.01, flicker=.7)
LIVE = Frames('/tmp/sf/c/brd_live')
hive = dict(tint=(.92, 1.04, .82), lift=(.0, .01, 0), sat=1.08, con=1.1, bloom=.35, vig=.45)
cold = dict(tint=(.8, .9, 1.0), sat=.55, con=1.05, exp=.75, vig=.55)
# 1 cold open: a burning nest, Hale's log
F.add(plate('arch/brd.webp', 9, c0=(.30, .80), c1=(.33, .74), z0=2.6, z1=2.9, par=.08, look=dict(hive, exp=.85), parts=[(ember, 1.2), (spores_g, .6)],
            texts=T_label('Concord fleet channel · quarantine log', (180, 255, 150)), lines=[st['chr'][1][1]], lead=1.4, tin=0, name='cold open', mood='cold'))
# 2 previously
F.add(plate('arch/epx.webp', 7, c0=(.5, .45), c1=(.5, .52), z0=1.15, z1=1.3, par=.05, look=cold, texts=T_label('Previously', (230, 220, 255)), lines=[fs['prevH']], kind='dip', tin=.8, name='previously', mood='prev'))
# 3 title
F.add(plate('arch/brd.webp', 8, c0=(.5, .5), c1=(.48, .46), z0=1.0, z1=1.12, par=.07, look=hive, parts=[(spores_g, .8)],
            texts=T_title('The Ten Seals · Chapter 4', 'The Cult', 'Season of the Starhive', GRN, t0=1.2), kind='dip', tin=.9, name='title', mood='title'))
# 4 the Hive in the Leviathan's ashes
F.add(plate('arch/lev.webp', 7, c0=(.5, .5), c1=(.56, .5), z0=1.0, z1=1.1, par=.06, look=dict(tint=(1, .9, .75), sat=.9, con=1.08, exp=.8, vig=.5), parts=[(spores, 1.3)], lines=[nar['a']], name='ashes'))
# 5 week 1: spores in the Far Reach
F.add(plate('arch/brd.webp', 7, c0=(.72, .22), c1=(.68, .26), z0=2.2, z1=2.5, par=.07, look=hive, parts=[(spores, 1.4)], texts=T_label('Week 1 · the Far Reach', AMB), lines=[say['0']], name='w1 spores'))
# 6 week 2: the nests bloom
F.add(plate('arch/brd.webp', 7, c0=(.25, .86), c1=(.30, .82), z0=2.4, z1=2.9, par=.09, look=dict(hive, bloom=.5), parts=[(spores_g, .9)], texts=T_label('Week 2', AMB), lines=[say['1']], name='w2 nests'))
# 7 Varn at Lantern Nine
F.add(plate('ln/l0.webp', 8, c0=(.45, .5), c1=(.5, .5), z0=1.0, z1=1.1, par=.04, look=dict(tint=(1, .95, .85), sat=.9, exp=.8, vig=.5), parts=[(spores, 1.6)],
            texts=T_label('Lantern Nine · Rim relay · Keeper Ilsa Varn', (255, 220, 160)), lines=[st['chr'][0][1]], name='varn'))
# 8 inside a nest
F.add(plate('arch/brd.webp', 7, c0=(.66, .70), c1=(.62, .66), z0=2.0, z1=2.4, par=.1, look=dict(hive, bloom=.6), parts=[(spores_g, .7)], texts=T_label('Week 5', AMB), lines=[say['4']], name='inside'))
# 9 the nests talk: the live map
F.add(clip(LIVE, 560, 7, z0=1.15, z1=1.3, look=dict(hive, exp=1.5, con=1.15, bloom=.6), texts=T_label('Week 7', AMB), lines=[say['6']], name='pulses'))
# 10 the Architects knew: the Garden
F.add(advisor('p_explain', 'arch/brd.webp', 6, lines=[ar['adv']], col=(150, 255, 120), name='adv devout', mood='lore', kind='dip'))
F.add(plate('lore/architects.webp', 10, c0=(.5, .5), c1=(.5, .46), z0=1.0, z1=1.15, par=.06, look=dict(tint=(1.05, .95, .8), sat=.85, exp=.85, vig=.5),
            texts=T_label('Architect log · The Garden', (255, 214, 140)), lines=[st['alog'][1]], name='garden', mood='lore'))
# 11 the crown takes shape
F.add(clip(LIVE, 1750, 7, z0=1.1, z1=1.25, look=dict(hive, exp=1.5, con=1.15, bloom=.6), texts=T_label('Week 8', AMB), lines=[say['7']], name='crown', mood='build2'))
# 12 the live event: ignite, migrate, fuse
F.add(clip(LIVE, 180, 7, z0=1.2, z1=1.35, look=dict(hive, exp=1.6, con=1.2, bloom=.7), texts=T_label('Finale · The Swarm Ascendant', GRN), lines=[fs['ignite']], kind='dip', name='ignite', mood='event'))
F.add(clip(LIVE, 1480, 7, z0=1.0, z1=1.2, look=dict(hive, exp=1.6, con=1.2, bloom=.7), lines=[fs['migrate']], name='migrate', mood='event'))
F.add(clip(LIVE, 2900, 7, z0=1.05, z1=1.25, look=dict(hive, exp=1.5, con=1.2, bloom=.8), lines=[fs['fuse']], name='fuse', mood='event'))
# 13 rise
F.add(plate('arch/brd.webp', 9, c0=(.44, .36), c1=(.47, .42), z0=1.95, z1=1.3, par=.14, sway=(.6, .8), look=dict(hive, bloom=.7, con=1.15),
            parts=[(spores_g, 1.2)], lines=[fs['rise']], lead=.4, kind='dip', name='rise', mood='rise'))
F.add(plate('arch/brd.webp', 5, c0=(.45, .32), c1=(.45, .30), z0=1.5, z1=1.62, par=.1, look=dict(hive, bloom=.8, con=1.2), parts=[(spores_g, 1.4)],
            texts=T_banner('RISE', 'The Brood Matriarch', GRN, t0=.25), tin=.25, name='banner', mood='banner'))
# 14 the fight
F.add(clip(LIVE, 3930, 9, speed=.85, z0=1.05, z1=1.2, look=dict(hive, exp=1.4, con=1.2, bloom=.7), lines=[fs['fight']], tin=.3, name='fight', mood='fight'))
# 15 outcome
F.add(plate('arch/brd.webp', 9, c0=(.5, .5), c1=(.5, .55), z0=1.15, z1=1.0, par=.06, look=dict(hive, sat=.55, exp=.7, bloom=.2),
            texts=T_title('The Seal Ledger', 'Seal IV · Held', 'The Swarm Ascendant · Season of the Starhive', GRN, t0=2.5), lines=[fs['held'], st['close'][0]], kind='dip', name='held', mood='outcome'))
# 16 what it meant
F.add(advisor('p_closed', 'arch/brd.webp', 8, lines=[nar['c'], ar['def'][1]], col=(150, 255, 120), name='meaning', mood='meaning', kind='dip'))
# 17 next
nxt = json.load(open('/tmp/sf/data.json'))[4]
F.add(plate('mimic/nexus.webp', 9, c0=(.5, .5), c1=(.5, .45), z0=1.1, z1=1.3, par=.06, look=dict(tint=(.8, .95, 1.1), sat=.8, exp=.7, vig=.6),
            texts=T_many(T_label('Next · Chapter 5', (150, 230, 255), t0=3.5, y=1500), T_title('', nxt['nm'], nxt['sea'], (150, 230, 255), t0=4.0, y=760)), lines=[fs['sting']], kind='dip', name='next', mood='next'))
M = '/home/claude/ultradeepfield/docs/'
def soundtrack():
    from score import Score, compose, SIGS, key_of
    T = F.layout(); sg = dict(SIGS['brd']); sg['next_key'] = key_of(nxt['pal']['root']) + 24
    S = Score(T, key_of(D['pal']['root']) + 24, sg['bpm'], sg); compose(S, F.sections(), held=True); S.render(F.dir + '/score.wav')
    F.music = [dict(path=F.dir + '/score.wav', t=0, dur=T + 2, gain=.85, fi=.5, fo=2.5)]
    sx = M + 'sfx/'; by = {sh.name: sh for sh in F.shots}
    F.sfx = [dict(path=sx + 'swarm.mp3', t=by['cold open'].t0 + .5, gain=.35, dur=6, fo=2), dict(path=sx + 'boom.mp3', t=by['title'].t0 + 1.0, gain=.9),
             dict(path=sx + 'swarm.mp3', t=by['fuse'].t0, gain=.5, dur=7, fo=2), dict(path=sx + 'boom.mp3', t=by['banner'].t0 + .2, gain=1.0),
             dict(path=sx + 'charge.mp3', t=by['banner'].t0 - 1.6, gain=.6), dict(path=sx + 'gong.mp3', t=by['held'].t0 + 2.5, gain=.7),
             dict(path=sx + 'boom.mp3', t=by['fight'].t0 + 3, gain=.6), dict(path=sx + 'blast_b.mp3', t=by['fight'].t0 + 5.5, gain=.6)]
if __name__ == '__main__':
    T = F.layout(); print('length', round(T, 1))
    for sh in F.shots: print(f'{sh.t0:6.1f} {sh.dur:5.1f} {sh.name}')
    if len(sys.argv) > 1 and sys.argv[1] == 'film':
        import os as _o; soundtrack(); F.render(only=set(i for i in range(len(F.shots)) if not _o.path.exists(f'{F.dir}/shot{i:02d}.mp4'))); F.mix('/mnt/user-data/outputs/films/Chapter 4 - The Cult.mp4')
    if len(sys.argv) > 1 and sys.argv[1] == 'music':
        soundtrack()
    if len(sys.argv) > 1 and sys.argv[1] == 'stills':
        for i, sh in enumerate(F.shots):
            if len(sys.argv) > 2 and str(i) not in sys.argv[2].split(','): continue
            F.still(sh.t0 + sh.dur * .55, f'/tmp/sf/out/ch4/st{i:02d}.jpg')
