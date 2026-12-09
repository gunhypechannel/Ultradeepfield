"""Install voice clips: python3 tools/voice_conv.py <dir of <key>.mp3 from ElevenLabs> <lines.json [{key, where, line}]>
Trims silence at both ends, pads 0.12 s, loudness-normalises to -19 LUFS / -1.5 dBTP, 32 kHz mono 56 kbps -> <udf-media>/voice/<key>.mp3 (the media repo; commit and push it there too);
adds the mouth envelope (25 fps, chr(48 + min(41, int(42 * (rms / max) ** .7)))) to docs/voice/env.json, the key to index.json, then
runs voice_add.py so the voice lab and checker list them."""
import sys, os, json, subprocess, numpy as np
src, lines = sys.argv[1], json.load(open(sys.argv[2])); V = "docs/voice"
# v1067: the clips themselves live in the media repo (gunhypechannel/udf-media, cloned at /home/claude/udf-media); index.json and env.json stay here
MV = os.environ.get("UDF_MEDIA", "/home/claude/udf-media") + "/voice"; os.makedirs(MV, exist_ok=True)
idx = json.load(open(f"{V}/index.json")); env = json.load(open(f"{V}/env.json")); done = []
for x in lines:
    k = x["key"]; i = f"{src}/{k}.mp3"
    if not os.path.exists(i): print("missing", k); continue
    o = f"{MV}/{k}.mp3"
    w = "/tmp/_vc.wav"  # two passes: the trim+pad and loudnorm chained in one graph can stall on some clips
    subprocess.run(["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", i, "-af", "silenceremove=start_periods=1:start_threshold=-50dB:stop_periods=-1:stop_threshold=-50dB:stop_duration=0.3,apad=pad_dur=0.12", w], check=True, timeout=120)
    subprocess.run(["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", w, "-af", "loudnorm=I=-19:TP=-1.5", "-ar", "32000", "-ac", "1", "-b:a", "56k", o], check=True, timeout=120)
    pcm = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", o, "-f", "s16le", "-ac", "1", "-ar", "8000", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(pcm, np.int16).astype(np.float32); n = 320; fr = [float(np.sqrt(np.mean(a[j:j + n] ** 2))) for j in range(0, len(a), n)]
    mx = max(fr) or 1; env[k] = "".join(chr(48 + min(41, int(42 * (r / mx) ** .7))) for r in fr); idx[k] = 1; done.append(x)
json.dump(idx, open(f"{V}/index.json", "w"), separators=(",", ":")); json.dump(env, open(f"{V}/env.json", "w"), separators=(",", ":"))
json.dump(done, open("/tmp/voice_new.json", "w")); subprocess.run(["python3", "tools/voice_add.py", "/tmp/voice_new.json"], check=True); print(len(done), "clips installed")
