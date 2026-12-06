"""v1038: battle reports kept across devices (the report list is written after the save is accepted), and missing joint strike reports restored."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1038;", s); assert k == 1
a = "      if (reps) { await store.db.doc(`data/users/${store.uid}/reps`).set({ v: 1, at: S.savedAt, json: reps }); store.repsJ = reps; } // v293: reports first, so a device that loads this save finds them\n"
rep(a, "")
rep("store.lastW = Date.now(); store.seq = seq;", "store.lastW = Date.now(); store.seq = seq; if (reps) { await store.db.doc(`data/users/${store.uid}/reps`).set({ v: 1, at: S.savedAt, json: reps }); store.repsJ = reps; } /* v1038 the reports only once the save is accepted: a device turned away no longer overwrites the newer list */")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, open(os.path.join(D, "p1038_rep.js"), encoding="utf-8").read() + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
