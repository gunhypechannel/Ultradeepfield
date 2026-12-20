"""v1254 THE CUBE QUEEN, BREADCRUMB (owner-approved, live): an Archive note in Ages of the Deep. Under the record of the Last Eclipse
(a_2), once its meaning is open, a faint inscription: "Two lights were set at the founding: one to remember, one to count." Written, not
spoken (an inscription in the margin); nothing names her."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1254;", s); assert k == 1
rep('<p>${esc(E.interp)}</p></div><div class="aradv">', '<p>${esc(E.interp)}</p>${id === "a_2" ? `<p class="arqb" style="margin:10px 0 0;font-size:11.5px;font-style:italic;letter-spacing:.04em;color:rgba(232,196,120,.62);text-align:right">“Two lights were set at the founding: one to remember, one to count.”</p>` : ""}</div><div class="aradv">')
open(p, "w").write(s); print("p1254 ok")
