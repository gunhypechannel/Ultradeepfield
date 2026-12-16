"""v1215 THE AETHERION PAGE BEFORE AND AFTER ITS SAGA.
Between seasons the Aetherion saga page was a title and nothing else: "The saga isn't running". It now says when the saga arrives
(its first season's number, the date and a live countdown), names its four seasons from the season list, and, once it's over, points
to the Archives. No new story text: the season names are the existing VP_SEASONS entries 15-18. GAME_V 1215."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1215;", s); assert k == 1
rep('''if (!sg) return `<div class="hd"><div><div class="chapter">Aetherion</div><h2>The saga isn't running</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;''',
'''if (!sg) return aetSagaIdleHTML(T);''')
rep("function shAetSaga() {", '''/* v1215 the page between sagas: when it comes, its four seasons, and where its records go */
function aetSagaIdleHTML(T) { const t0 = AET_T0(), si0 = Math.round((t0 - VP_BASE) / VP_LEN), e = aetE(T), before = e < 0, end = t0 + AET_SN * VP_LEN;
  const rows = [0, 1, 2, 3].map(i => { const v = VP_SEASONS[15 + i] || ["Season " + (si0 + i + 1), "#9ff6ea"], a = t0 + i * VP_LEN, now0 = T >= a && T < a + VP_LEN;
    return `<div class="mimwk aetwk${now0 ? " on" : T >= a + VP_LEN ? " past" : ""}"><b>${si0 + i + 1}</b><span>${esc(v[0])}</span></div>`; }).join("");
  const when = before ? `<p class="note">Four seasons of its own, from <b>Season ${si0 + 1}</b>: ${new Date(t0).toLocaleDateString([], { year: "numeric", month: "long", day: "numeric" })} · in <span data-end="${t0}">${ftime(t0 - T)}</span>.</p>`
    : `<p class="note">The saga ended on ${new Date(end).toLocaleDateString([], { year: "numeric", month: "long", day: "numeric" })}. What happened is kept in the Archives.</p><button class="btn wide" data-act="omxArch">Open the Archives</button>`;
  return `<div class="hd"><div><div class="chapter">Aetherion</div><h2>${before ? "The Aetherion saga is coming" : "The Aetherion saga"}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    ${when}<h2 class="sec">Its seasons</h2><div class="mimwks aetwks">${rows}</div>`; }
function shAetSaga() {''')
open(p, "w").write(s); print("p1215 ok")
