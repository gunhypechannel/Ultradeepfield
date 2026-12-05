import json, os, sys, subprocess
src = sys.argv[1]; out = '/tmp/op/vo/b19'; os.makedirs(out, exist_ok=True)
b = open(src, 'rb').read(); hl = int(b[:10]); idx = json.loads(b[10:10+hl]); o = 10 + hl
for k, n in idx:
    open(f'{out}/{k}.mp3', 'wb').write(b[o:o+n]); o += n
jobs = json.load(open('/tmp/op/vo/jobs.json'))
L = [{"key": j["key"], "where": j["where"], "line": j["line"]} for j in jobs if os.path.exists(f'{out}/{j["key"]}.mp3')]
json.dump(L, open('/tmp/op/vo/lines19.json', 'w')); print(len(idx), 'clips,', len(L), 'lines')
subprocess.run(['python3', 'tools/voice_conv.py', out, '/tmp/op/vo/lines19.json'], cwd='/home/claude/ultradeepfield', check=True)
