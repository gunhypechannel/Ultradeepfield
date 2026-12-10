"""v1075 (owner: "Build it ALL"):
* Invite friends: every commander gets a personal invite link (Friends page). A friend who joins through it gets ◆50 once they're in;
  you get ◆100 for each invited friend who reaches Academy step 10. The page lists who joined, how far they are, and their reward.
  Server: ref_codes + referrals tables, RPCs ref_code / ref_join / ref_mine / ref_claim (step 10 is checked on the server).
* Chat translation everywhere: where the browser has no built-in translator, the Translate button opens Google Translate instead.
* GAME_V 1075."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1075;", s); assert k == 1

rep('<h2>Friends · ${fr.length}</h2><p class="note">Add commanders from their player card or search below.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>',
    '<h2>Friends · ${fr.length}</h2><p class="note">Add commanders from their player card or search below.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${refCard()}')
rep('${TR.ok && m.x && !m.r && !m.mod ? `<button class="crep2" data-act="chatTr" data-id="${m.id}">🌐 Translate</button>` : ""}',
    '${m.x && !m.r && !m.mod ? (TR.ok ? `<button class="crep2" data-act="chatTr" data-id="${m.id}">🌐 Translate</button>` : `<a class="crep2" href="https://translate.google.com/?sl=auto&tl=${encodeURIComponent(TR.tl)}&text=${encodeURIComponent(m.x)}&op=translate" target="_blank" rel="noopener">🌐 Translate</a>`) : ""}')

JS = r"""/* v1075 invite friends: a personal link; ◆50 for the friend who joins with it, ◆100 for you when they reach Academy step 10 */
const REF_URL = "https://gunhypechannel.github.io/Ultradeepfield/";
try { const m = /[?&]ref=([a-z0-9]{4,12})/i.exec(location.search); if (m) { try { if (!localStorage.getItem("udf.ref")) localStorage.setItem("udf.ref", m[1].toLowerCase()); } catch (e) {} } } catch (e) {}
const REFS = { code: null, list: null, t: 0, busy: 0 };
function refLoad(force) { if (G.mode !== "online" || !window.udfRef || REFS.busy) return; if (!force && Date.now() - REFS.t < 60000 && REFS.code) return; REFS.busy = 1; REFS.t = Date.now();
  Promise.all([window.udfRef.code(), window.udfRef.mine()]).then(([c, l]) => { REFS.code = c || REFS.code; REFS.list = Array.isArray(l) ? l : []; }).catch(() => {}).finally(() => { REFS.busy = 0; if (sheet && sheet.type === "friends") renderSheet(); }); }
function refCard() { if (G.mode !== "online") return `<section class="refc"><b>🎁 Invite friends</b><p class="note">Invites work in the shared galaxy. Sign in to get your link.</p></section>`;
  refLoad(); const link = REFS.code ? REF_URL + "?ref=" + REFS.code : "", L = REFS.list || [], done = L.filter(x => x.step >= 10).length;
  const rows = L.map(x => { const ok = x.step >= 10, got = x.claimed; return `<div class="refr"><span><b>${esc(x.name || "Commander")}</b><small>${ok ? "Academy step 10 reached" : `Academy step ${Math.max(1, x.step || 1)} of 10`}</small></span>${got ? `<em>◆100 ✓</em>` : ok ? `<button class="btn amber sm" data-act="refClaim" data-u="${esc(x.u)}">Claim ◆100</button>` : `<em class="dim">◆100 at step 10</em>`}</div>`; }).join("");
  return `<section class="refc"><div class="refh"><b>🎁 Invite friends</b><small>${L.length} joined · ${done} reached step 10</small></div><p class="note">Your friend gets ◆50 when they join with your link. You get ◆100 for every friend who reaches Academy step 10.</p>
    <div class="refl"><input class="minput" readonly value="${esc(link || "Loading your link…")}" aria-label="Your invite link" id="refin"><button class="btn sm" data-act="refCopy" ${link ? "" : "disabled"}>Copy</button>${navigator.share ? `<button class="btn amber sm" data-act="refShare" ${link ? "" : "disabled"}>Share</button>` : ""}</div>${rows ? `<div class="refrs">${rows}</div>` : ""}</section>`; }
/* the friend's side: once signed in, the stored code is sent once; ◆50 on a fresh join */
setInterval(() => { try { if (!S || G.mode !== "online" || !window.udfRef || S.refJ) return; let c = null; try { c = localStorage.getItem("udf.ref"); } catch (e) {} if (!c) return; S.refJ = 1; dirty();
  window.udfRef.join(c).then(r => { if (r === "ok") { grantRw({ shards: 50 }, "Joined with a friend's invite"); toast("🎁 You joined with a friend's invite: ◆50.", "win"); dirty(); } }).catch(() => { S.refJ = 0; }); } catch (e) {} }, 8000);
"""
anchor = "function shFriends() {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)
ACTS = """  refCopy: () => { const v = REFS.code ? REF_URL + "?ref=" + REFS.code : ""; if (!v) return; try { navigator.clipboard.writeText(v).then(() => toast("Invite link copied.", "win")).catch(() => { const i = $("#refin"); if (i) { i.select(); } toast("Select the link and copy it.", "info"); }); } catch (e) { const i = $("#refin"); if (i) i.select(); } },
  refShare: () => { const v = REFS.code ? REF_URL + "?ref=" + REFS.code : ""; if (!v || !navigator.share) return; navigator.share({ title: "Ultra Deep Field", text: "Join me in Ultra Deep Field: build an empire, command fleets, fight the Titans. You get ◆50 when you join with my link.", url: v }).catch(() => {}); },
  refClaim: d => { if (!window.udfRef) return; window.udfRef.claim(d.u).then(ok => { if (ok) { grantRw({ shards: 100 }, "A friend reached Academy step 10"); toast("🎁 ◆100: your friend reached Academy step 10.", "win"); dirty(); } else toast("Not yet: they need Academy step 10.", "info"); refLoad(true); }).catch(() => toast("Couldn't reach the server. Try again.", "warn")); },
  nameSave: () => {"""
rep("  nameSave: () => {", ACTS)
CSS = """.refc{flex-shrink:0;display:grid;gap:8px;padding:12px 14px;margin:8px 0 12px;border-radius:14px;background:linear-gradient(150deg,#141c34,#0a0f1e);border:1px solid rgba(255,210,122,.35)}
.refh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.refh small{opacity:.7;font-size:.74rem}.refl{display:flex;gap:6px}.refl .minput{flex:1;min-width:0;margin:0}
.refrs{display:grid;gap:6px}.refr{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:#0a0f1c}.refr span{display:grid;min-width:0}.refr small{font-size:.72rem;opacity:.7}.refr em{font-style:normal;color:#ffd27a;font-size:.8rem}.refr em.dim{opacity:.6}
a.crep2{text-decoration:none;display:inline-flex;align-items:center}
</style></head><body>"""
i = s.find("</style></head><body>"); assert 0 < i < 90000
s = s[:i] + CSS + s[i + len("</style></head><body>"):]
open(p, "w", encoding="utf-8").write(s)
print("ok")
