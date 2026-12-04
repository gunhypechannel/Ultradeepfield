"""v1012: the Void Pass remastered for eight-week seasons: 64 tiers (eight a week), Week Caches, cosmetics spread over the season (p1012_vp.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1011;", "const GAME_V = 1012;")
rep("VP_TIERS = 40, VP_XP = 4000,", "VP_TIERS = 64, VP_XP = 2500,")
rep("if ((S.shards || 0) < 20 || v.xp >= VP_TIERS * VP_XP) return; S.shards -= 20;", "if ((S.shards || 0) < 15 || v.xp >= VP_TIERS * VP_XP) return; S.shards -= 15;")
rep("if ((S.shards || 0) < 150 || v.xp >= VP_TIERS * VP_XP) return; S.shards -= 150;", "if ((S.shards || 0) < 120 || v.xp >= VP_TIERS * VP_XP) return; S.shards -= 120;")
rep('${(S.shards || 0) >= 20 ? "" : "disabled"}>+1 tier · ◆20</button><button class="btn ghost sm" data-act="vpSkip10" ${(S.shards || 0) >= 150 ? "" : "disabled"}>+10 tiers · ◆150</button>',
    '${(S.shards || 0) >= 15 ? "" : "disabled"}>+1 tier · ◆15</button><button class="btn ghost sm" data-act="vpSkip10" ${(S.shards || 0) >= 120 ? "" : "disabled"}>+10 tiers · ◆120</button>')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1012_vp.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
