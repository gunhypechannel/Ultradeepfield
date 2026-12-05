import json, os, sys, subprocess
src = sys.argv[1]; out = '/tmp/op/vo/b20'; os.makedirs(out, exist_ok=True)
b = open(src, 'rb').read(); hl = int(b[:10]); idx = json.loads(b[10:10+hl]); o = 10 + hl
for k, n in idx: open(f'{out}/{k}.mp3', 'wb').write(b[o:o+n]); o += n
F = json.load(open('/home/claude/ultradeepfield/tools/voice_pending/b18_failed.json'))
L = [{"key": k, "where": w, "line": l} for k, t, l, w in F if os.path.exists(f'{out}/{k}.mp3')]
json.dump(L, open('/tmp/op/vo/lines20.json', 'w')); print(len(idx), 'files,', len(L), 'lines')
subprocess.run(['python3', 'tools/voice_conv.py', out, '/tmp/op/vo/lines20.json'], cwd='/home/claude/ultradeepfield', check=True, stdin=subprocess.DEVNULL)
