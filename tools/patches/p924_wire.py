"""v924: the Advisor keeps one pose (owner: "the only alt poses the adviser can use are these ones but only when absolutely
necessary, otherwise she should remain the same pose most of the time"); the Titan and Anima remaster follows in this patch."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 923;", "const GAME_V = 924;")
# story scenes: her standing smile for every line; the owner's open-mouthed smile only for a victory she is excited about, her
# eyes-closed smile only for tender lines. The ten old poses (alarm, salute, pointing, defeated...) are never shown again.
rep('const k = b.pose || POSE_LINE[b.line] || POSE_MOOD[m] || "explain"; return `<img class="cnpose${b.choice ? " ch" : ""}" src="art/adv/p_${k}.webp" alt="${ADV}">`; }',
    'const k0 = b.pose || POSE_LINE[b.line] || POSE_MOOD[m] || "explain", k = advAltPose(k0, m); return `<img class="cnpose${b.choice ? " ch" : ""}" src="art/adv/p_${k}.webp" alt="${ADV}">`; }\n'
    '/* v924 the owner\'s rule: her standing smile, the eyes-closed one only for tender lines */ const advAltPose = (k, m) => m === "tender" ? "closed" : "talk";')
# the season event pages show her standing smile, not the pointing or alarm poses
rep('adv: "art/adv/p_point.webp"', 'adv: "art/adv/p_talk.webp"')
rep('adv: "art/adv/p_alarm.webp"', 'adv: "art/adv/p_talk.webp"')
# celebrations: her laughing close-up for a real victory, her own portrait otherwise
rep('function advCelebArt(c) { return afOn() ?', 'function advCelebArt(c) { if (!afOn()) { const d = S && cosDef(cosOf().eq.adv); const h = { firstwin: "h_laugh", firstday: "h_laugh", acad: "h_laugh", missions: "h_laugh", wardenback: "h_closed" }[c.k]; return d && d.art ? d.art : h ? `art/adv/${h}.webp` : ADV_ART; } return afOn() ?')
# her portrait and the small head on the quest and path bubbles: the owner's standing smile ("you can only use the ones I just
# gave you recently, the others shouldn't be used"); season Advisor outfits players own keep their own art
import re
for name, f in [("ADV_ART", "p924_adv_main.b64"), ("ADV_BUST", "p924_adv_bust.b64")]:
    s, n = re.subn(name + r' = "data:image/webp;base64,[^"]+"', lambda m: name + ' = "data:image/webp;base64,' + R(f).strip() + '"', s); assert n == 1, (name, n)
open(p, "w", encoding="utf-8").write(s); print("ok")
