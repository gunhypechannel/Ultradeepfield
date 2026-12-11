"""v1104 launch day in one place (owner: "the server will restart at launch"). supabase-config.js gets a second date, reset: "YYYY-MM-DD"
(00:00 UTC that day), set by tools/launch/launch.py together with launch:
* the 100 bot commanders count their progress from that moment (BOT_EPOCH), so they start the new server as fresh as the players;
* the one-time account reset (v1098, lr98) fires from it too (version.json "f": {"lr": ms} still works as an override);
* seasons already count from launch: (v575).
Until reset is set nothing changes. GAME_V 1104."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1104;", s); assert k == 1
rep("const BOT_EPOCH = Date.UTC(2026, 9, 19, 13, 40);",
    "const RESET0 = (() => { try { const m = /^(\\d{4})-(\\d{2})-(\\d{2})/.exec(((window.UDF_SUPABASE || {}).reset) || \"\"); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : 0; } catch (e) { return 0; } })(); /* v1104 the launch reset */\nconst BOT_EPOCH = RESET0 || Date.UTC(2026, 9, 19, 13, 40);")
rep("function lr98() { const L = +((G.flags || {}).lr || 0);", "function lr98() { const L = +((G.flags || {}).lr || 0) || RESET0;")
open(p, "w", encoding="utf-8").write(s); print("ok v1104")
