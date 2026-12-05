# cut a rendered film at its end (and, for weekly reels, into one file per week) using the per-frame shot log
import json, sys, subprocess, os
src, cd, out = sys.argv[1], sys.argv[2], sys.argv[3]; mode = sys.argv[4] if len(sys.argv) > 4 else 'film'
sh = json.load(open(cd + '/shots.json')); n = len(sh)
end = next((i for i, v in enumerate(sh) if v == -1 and i > 30), n)
def cut(a, b, dst, fade=1.0):
    t0, t1 = a / 30, b / 30; d = t1 - t0; fo = max(0, d - fade)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t0:.3f}', '-i', src, '-t', f'{d:.3f}', '-vf', f'fade=t=in:st=0:d=0.4,fade=t=out:st={fo:.2f}:d={fade}', '-af', f'afade=t=in:st=0:d=0.3,afade=t=out:st={fo:.2f}:d={fade}', '-c:v', 'libx264', '-crf', '24', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', dst], check=True)
if mode == 'film': cut(0, end, out); print('film', out, end)
else:
    for w in range(9):
        a = next((i for i, v in enumerate(sh) if v == 5 * w), None); b = next((i for i, v in enumerate(sh) if v == 5 * (w + 1)), end)
        if a is None: continue
        cut(a, b, out.replace('{w}', str(w + 1)), .6); print('week', w + 1, a, b)
