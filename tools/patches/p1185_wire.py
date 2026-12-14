"""v1185 FRIENDS NEED BOTH COMMANDERS (owner: "we need to make it so players have to accept players friend requests, when they do they
can view each others sanctuary, see online times, joint strike etc").
* Add friend now sends a request (server: tools/sql/fr_v1.sql, fr_req + fr_send / fr_respond / fr_end / fr_list). The other commander
  sees it under Requests in Friends (and a count on the Friends button, and a note when it arrives) and can Accept or Decline. If both
  ask each other, you become friends at once. Remove friend ends it for both.
* Your friends list is the server's mutual list; one-sided friends from before are sent a request once, automatically.
* Friends see each other's online time (online now, or last seen), can visit each other's Xeno Sanctuary in 3D (Visit Sanctuary on the
  friend row and on the profile card), message, and are invited to joint strikes (joint strikes already invite your friends list).
* Bots stay as before (added at once, they cannot answer).
* Visited domes now carry each creature's quality, variant and shine.
GAME_V 1185."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1185;", s); assert k == 1
rep('hab: (X.hab || []).slice(0, 30).map(c => ({ id: c.id, sp: c.sp, g: c.g || 0, pr: c.pr ? 1 : 0, tr: c.tr || "" }))',
    'hab: (X.hab || []).slice(0, 30).map(c => { try { xsQEnsure(c); } catch (e) {} return { id: c.id, sp: c.sp, g: c.g || 0, pr: c.pr ? 1 : 0, tr: c.tr || "", rq: c.rq | 0, vr: c.vr | 0, sh: c.sh ? 1 : 0 }; })')
rep('sp: c.sp, g: clamp(+c.g || 0, 0, 2), pr: c.pr ? 1 : 0, tr: XS_TR[c.tr] ? c.tr : "" }));',
    'sp: c.sp, g: clamp(+c.g || 0, 0, 2), pr: c.pr ? 1 : 0, tr: XS_TR[c.tr] ? c.tr : "", rq: clamp(+c.rq || 0, 0, 6), vr: clamp(+c.vr || 0, 0, 5), sh: c.sh ? 1 : 0 }));')
rep("friends: shFriends,", "friends: (...a) => shFriends(...a),")
JS = r'''
/* ---------- v1185 friend requests ---------- */
const FR = { f: null, in: [], out: [], t: 0, seenIn: null };
const frOn = () => G.mode === "online" && window.udfFr;
async function frSync(force) { if (!frOn() || !S) return; if (!force && Date.now() - FR.t < 45000) return; FR.t = Date.now();
  try { const r = await window.udfFr.list(); if (!r || !Array.isArray(r.f)) return; FR.f = r.f; FR.in = (r.in || []).filter(u => !(S.blocked || []).includes(u)); FR.out = r.out || [];
    if (!S.frMig) { S.frMig = 1; const old = (S.friends || []).filter(u => !isBot(u) && !FR.f.includes(u) && !FR.out.includes(u)); for (const u of old.slice(0, 50)) { try { await window.udfFr.send(u); FR.out.push(u); } catch (e) {} } }
    const bots = (S.friends || []).filter(u => isBot(u)); const nf = bots.concat(FR.f); if (JSON.stringify(nf) !== JSON.stringify(S.friends || [])) { S.friends = nf; dirty(); }
    const seen = new Set(FR.seenIn || []); const fresh = FR.in.filter(u => !seen.has(u)); if (FR.seenIn && fresh.length) toast(`${nameOf(fresh[0])}${fresh.length > 1 ? ` and ${fresh.length - 1} more` : ""} sent you a friend request. Open Friends to answer.`, "info"); FR.seenIn = FR.in.slice();
    frBadge(); if (sheet && (sheet.type === "friends" || sheet.type === "profile")) renderSheet(); } catch (e) {} }
setInterval(() => { try { if (!document.hidden) frSync(); } catch (e) {} }, 15000); setTimeout(() => frSync(true), 6000);
function frBadge() { const n = FR.in.length; document.querySelectorAll('[data-act="friends"]').forEach(b => { let e = b.querySelector(".frbdg"); if (!n) { if (e) e.remove(); return; } if (!e) { e = document.createElement("em"); e.className = "frbdg"; b.appendChild(e); } e.textContent = n; }); }
setInterval(() => { try { frBadge(); } catch (e) {} }, 3000);
function frSeen(u) { const p = (G.players || {})[u] || {}, T = now(); if (!p.last) return ["", "Not seen yet"]; if (p.last > T - 15 * 60000) return ["on", "Online now"]; return ["", "Last online " + ago(p.last) + " ago"]; }
shFriends = function () { const T = now(), q = (sheet.q || "").trim().toLowerCase(), fr = (S.friends || []).filter(u => u !== G.me), all = new Set(fr.concat(FR.in, FR.out));
  const found = q.length >= 2 ? Object.keys(G.players || {}).filter(u => u !== G.me && !all.has(u) && nameOf(u).toLowerCase().includes(q)).slice(0, 12) : [];
  const head = (u, sub) => { const p = G.players[u] || {}, [c, t] = frSeen(u); return `<span class="dotst${c ? " on" : ""}" aria-label="${c ? "online" : "offline"}"></span><button class="fname" data-act="profile" data-u="${u}"><b>${esc(nameOf(u))}</b><small>${tierBadge(p.score || 0)} Lv.${p.lvl || cmdLevel(p.score || 0)} · ${esc(sub || t)}</small></button>`; };
  const rowF = u => `<div class="frow">${head(u)}${isBot(u) ? "" : `<button class="btn ghost sm" data-act="xs90Visit" data-u="${u}" aria-label="Visit their Sanctuary">❋</button>`}<button class="btn ghost sm" data-act="dmOpen" data-u="${u}" aria-label="Message">✉</button><button class="btn ghost sm" data-act="unfriend" data-u="${u}" aria-label="Remove friend">✕</button></div>`;
  const rowIn = u => `<div class="frow frin">${head(u, "wants to be friends")}<button class="btn amber sm" data-act="frAccept" data-u="${u}">Accept</button><button class="btn ghost sm" data-act="frDecline" data-u="${u}">Decline</button></div>`;
  const rowOut = u => `<div class="frow">${head(u, "request sent")}<button class="btn ghost sm" data-act="unfriend" data-u="${u}">Cancel</button></div>`;
  const rowAdd = u => `<div class="frow">${head(u)}<button class="btn sm" data-act="befriend" data-u="${u}">Add</button></div>`;
  const on = fr.filter(u => frSeen(u)[0]).length;
  return `<div class="hd"><div><div class="chapter">Social</div><h2>Friends · ${fr.length}</h2><p class="note">A friendship needs both of you: send a request and they accept it. Friends see each other online, visit each other's Sanctuary and join each other's joint strikes.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${refCard()}
    ${FR.in.length ? `<h2 class="sec">Requests · ${FR.in.length}</h2><div class="flist">${FR.in.map(rowIn).join("")}</div>` : ""}
    <input class="minput" id="fsearch" value="${esc(sheet.q || "")}" placeholder="Search commanders by name" aria-label="Search commanders" ${G.mode === "online" ? "" : "disabled"}>
    ${found.length ? `<div class="flist">${found.map(rowAdd).join("")}</div>` : q.length >= 2 ? '<p class="note">No commanders match.</p>' : ""}
    <h2 class="sec">Your friends${fr.length ? ` · ${on} online` : ""}</h2><div class="flist">${fr.length ? fr.slice().sort((a, b) => ((G.players[b] || {}).last || 0) - ((G.players[a] || {}).last || 0)).map(rowF).join("") : '<p class="note">No friends yet. Add commanders from their card or search above.</p>'}</div>
    ${FR.out.length ? `<h2 class="sec">Sent · waiting for an answer</h2><div class="flist">${FR.out.map(rowOut).join("")}</div>` : ""}`; };
{ const r0 = renderSheet; renderSheet = function () { const r = r0.apply(this, arguments); try { frDecor(); } catch (e) {} return r; }; }
function frDecor() { const sc = $("#sheetwrap .sheet"); if (!sc) return;
  sc.querySelectorAll('[data-act="befriend"]').forEach(b => { const u = b.dataset.u; if (isBot(u)) return; if (FR.out.includes(u)) { b.textContent = "Request sent · cancel"; b.dataset.act = "unfriend"; } else if (FR.in.includes(u)) { b.textContent = "Accept friend request"; b.dataset.act = "frAccept"; b.classList.add("amber"); } });
  if (sheet && sheet.type === "profile" && sheet.u && sheet.u !== G.me && (S.friends || []).includes(sheet.u) && !isBot(sheet.u) && !sc.querySelector(".frvis")) { const u = sheet.u, [c, t] = frSeen(u), at = sc.querySelector('[data-act="unfriend"]');
    if (at) at.closest(".row2") ? at.closest(".row2").insertAdjacentHTML("afterend", `<div class="frvis"><span class="dotst${c ? " on" : ""}"></span><small>${esc(t)}</small><button class="btn ghost sm" data-act="xs90Visit" data-u="${u}">❋ Visit Sanctuary</button></div>`) : 0; } }
setTimeout(() => { const bf0 = ACT.befriend, uf0 = ACT.unfriend; Object.assign(ACT, {
  befriend: async d => { if (!d.u || d.u === G.me) return; if (isBot(d.u) || !frOn()) return bf0(d);
    try { const r = await window.udfFr.send(d.u); if (r && r.ok) { if (r.st === "f") { toast(`You and ${nameOf(d.u)} are friends now.`, "win"); try { if ((S.buddyN || 0) < 3) { S.buddyN = (S.buddyN || 0) + 1; S.shards = (S.shards || 0) + 3; dirty(); } } catch (e) {} } else toast(`Friend request sent to ${nameOf(d.u)}.`, "win"); }
      else toast({ full: "Your friends list is full (100).", many: "You have 50 requests waiting. Wait for some answers first.", to: "You can't add yourself." }[r && r.err] || "Couldn't send the request. Please try again.", "warn"); } catch (e) { toast("Couldn't reach the server. Please try again.", "warn"); }
    await frSync(true); },
  unfriend: async d => { if (isBot(d.u) || !frOn()) return uf0(d); try { await window.udfFr.end(d.u); } catch (e) {} S.friends = (S.friends || []).filter(u => u !== d.u); dirty(); await frSync(true); render(true); },
  frAccept: async d => { try { const r = await window.udfFr.respond(d.u, true); if (r && r.ok) { toast(`You and ${nameOf(d.u)} are friends now.`, "win"); try { if ((S.buddyN || 0) < 3) { S.buddyN = (S.buddyN || 0) + 1; S.shards = (S.shards || 0) + 3; dirty(); } } catch (e) {} } else toast(r && r.err === "full" ? "Your friends list is full (100)." : "That request is no longer there.", "warn"); } catch (e) { toast("Couldn't reach the server. Please try again.", "warn"); } await frSync(true); },
  frDecline: async d => { try { await window.udfFr.respond(d.u, false); } catch (e) {} await frSync(true); } }); }, 170);
document.head.insertAdjacentHTML("beforeend", `<style>
[data-act="friends"]{position:relative}.frbdg{position:absolute;top:2px;right:2px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#ff5a5a;color:#fff;font:700 .62rem/16px system-ui,sans-serif;font-style:normal;text-align:center;box-shadow:0 0 8px #ff5a5a88}
.frow.frin{border-color:rgba(255,211,106,.45);background:rgba(255,200,90,.06)}
.frvis{display:flex;align-items:center;gap:8px;margin:6px 0}.frvis small{flex:1;color:var(--muted,#a99ec4)}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1185 ok")
