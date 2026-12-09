"""v1067: films and voice lines served from the media site (owner: "Do whatever is best for more future updates" / "do it all for me").
The game site had grown to about 1.07 GB, over GitHub Pages' 1 GB limit, and its publishes had started to time out. The 13 films
(194 MB) and 3,066 voice clips (138 MB) now live in the repo gunhypechannel/udf-media, published at
https://gunhypechannel.github.io/udf-media/ (the same origin as the game, so nothing changes for players: the service worker
already sends mp3 and mp4 straight to the network). Their indexes (films/index.json, voice/index.json, voice/env.json) stay with
the game. Off github.io (a local test copy) the game still looks for them beside itself.
New films and voice clips go to udf-media from now on.
* GAME_V 1067."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1067;", s); assert k == 1
rep("const voiceKey = s => hash(String(s)).toString(36);", "const MEDIA = /\\.github\\.io$/.test(location.hostname) ? \"/udf-media/\" : \"\"; /* v1067 films and voice live on the media site */ const voiceKey = s => hash(String(s)).toString(36);")
rep('<video src="films/lc1_teaser.mp4', '<video src="${MEDIA}films/lc1_teaser.mp4')
rep('<video src="films/ch${k}.mp4', '<video src="${MEDIA}films/ch${k}.mp4')
rep('<video src="films/an_breakout.mp4', '<video src="${MEDIA}films/an_breakout.mp4')
rep('("voice/" + k + ".mp3?v="', '(MEDIA + "voice/" + k + ".mp3?v="', 2)
rep('("voice/" + key + ".mp3?v="', '(MEDIA + "voice/" + key + ".mp3?v="', 2)
open(p, "w", encoding="utf-8").write(s)
print("ok")
