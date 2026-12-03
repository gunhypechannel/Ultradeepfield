"""v1000: the chat moderator (server: supabase/migrations/v1000_moderation.sql), the free on-device chat translator, the owner's moderation desk."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1000_mod.js"), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 999;", "const GAME_V = 1000;")
rep("async function chatPost(ch, to, msg, quiet) {", JS + "async function chatPost(ch, to, msg, quiet) {")
rep("""  catch (e) {
    if (e && e.code === "invalid_argument") { try { const s = await ref.get();""", """  catch (e) {
    if (modErr(e)) return false; /* v1000 the moderator said no */
    if (e && e.code === "invalid_argument") { try { const s = await ref.get();""")
rep("""return toast("Chat needs the shared galaxy.", "warn");
  if (now() - CHAT.last < 1500) return toast("Slow down a little.", "warn"); CHAT.last = now();""",
    """return toast("Chat needs the shared galaxy.", "warn");
  if (now() - CHAT.last < 1500) return toast("Slow down a little.", "warn"); CHAT.last = now();
  { const mu = modMuted(); if (mu) return toast(mu === "ban" ? "You're banned from chat." : `You're muted for ${ftime(mu - now())} more.`, "warn"); } /* v1000 */
  if (!window.udfMod && modHit(text)) return toast("That message breaks the chat rules (offensive language), so it wasn't sent.", "warn"); /* v1000 no server moderator here: stop it before it goes */""")
rep("""inp.value = ""; sheet.reply = null; sheet.draft = ""; if (!(await chatPost(ch, to, msg))) { inp.value = text; return; } renderSheet();""",
    """inp.value = ""; sheet.reply = null; sheet.draft = ""; if (!(await chatPost(ch, to, msg))) { inp.value = text; return; } renderSheet(); if (window.udfMod && modHit(text)) setTimeout(() => modRefresh(true), 600);""")
rep("""const log = msgs => { const L = msgs.filter(m => !blocked.has(m.u)); let prev = null, html = "";""",
    """const log = msgs => { const L = msgs.filter(m => !blocked.has(m.u)); let prev = null, html = ""; modRefresh();""")
rep("""${m.re ? `<span class="cre"><b>${esc(m.re.u === G.me ? "You" : nameOf(m.re.u))}</b> ${esc(m.re.x)}</span>` : ""}""",
    """${m.re ? `<span class="cre"><b>${esc(m.re.u === G.me ? "You" : nameOf(m.re.u))}</b> ${esc(m.re.x && modHit(m.re.x) ? "✱" : m.re.x)}</span>` : ""}""")
rep("""${m.r ? `${mine ? "" : `<span class="cx csub">shared a battle report</span>`}${repCard(m)}` : `<span class="cx">${fmtX(m.x)}</span>`}<time>""",
    """${m.r ? `${mine ? "" : `<span class="cx csub">shared a battle report</span>`}${repCard(m)}` : `<span class="cx${m.mod || (!mine && modHit(m.x)) ? " cmod" : ""}">${fmtX(modText(m, mine))}</span>${mine ? "" : trLine(m)}`}<time>""")
rep("""${mine ? "" : `<button class="crep2" data-act="reportMsg" data-id="${m.id}" data-u="${esc(m.u)}">⚑ Report</button><button class="crep2" data-act="block" data-u="${esc(m.u)}">Block</button>`}</div>`;""",
    """${mine ? "" : `${TR.ok && m.x && !m.r && !m.mod ? `<button class="crep2" data-act="chatTr" data-id="${m.id}">🌐 Translate</button>` : ""}<button class="crep2" data-act="reportMsg" data-id="${m.id}" data-u="${esc(m.u)}">⚑ Report</button><button class="crep2" data-act="block" data-u="${esc(m.u)}">Block</button>${G.owner && window.udfMod ? `<button class="crep2" data-act="modSet" data-u="${esc(m.u)}" data-v="mute1h">Mute 1 h</button><button class="crep2" data-act="modSet" data-u="${esc(m.u)}" data-v="ban">Ban</button>` : ""}`}</div>`;""")
rep("""    CHAT.view = L; return `<div class="chatlog">""", """    CHAT.view = L; trAuto(L); return `<div class="chatlog">""")
rep("""    <div class="chatin"><button class="btn ghost sm cib" data-act="chatEmoT" aria-label="Emoji">😊</button><button class="btn ghost sm cib" data-act="chatRepPick" aria-label="Share a battle report">⚔</button>""",
    """    ${(() => { const mu = modMuted(); return mu ? `<p class="cmute">${mu === "ban" ? "⛔ You're banned from chat by the moderator." : `⏳ The moderator muted you. You can chat again in ${ftime(mu - now())}.`}</p>` : ""; })()}${G.owner && window.udfMod ? `<button class="btn ghost sm cmdesk" data-act="modDesk">🛡 Moderation desk</button>` : ""}
    <div class="chatin"><button class="btn ghost sm cib" data-act="chatEmoT" aria-label="Emoji">😊</button><button class="btn ghost sm cib" data-act="chatRepPick" aria-label="Share a battle report">⚔</button>${TR.ok ? `<button class="btn ghost sm cib${S.chatAutoTr ? " on" : ""}" data-act="chatAutoTr" aria-label="Translate every message" title="Translate every message into ${esc(trLang(TR.tl))}">🌐</button>` : ""}""")
rep("""  chatReact: async d => {""", """  chatTr: d => { const m = chatFind(d.id); if (m) { TR.out[m.id] = undefined; trMsg(m, true); } }, /* v1000 */
  chatAutoTr: () => { S.chatAutoTr = !S.chatAutoTr; dirty(); toast(S.chatAutoTr ? `Chat is translated into ${trLang(TR.tl)} as it arrives.` : "Chat translation off.", "win"); renderSheet(); },
  modDesk: () => { G.modDesk = null; openSheet({ type: "moddesk" }); }, modDeskR: () => { G.modDesk = null; renderSheet(); },
  modSet: async d => { if (!G.owner || !window.udfMod) return; try { G.modDesk = await udfMod.set(d.u, d.v, "owner"); toast(`${nameOf(d.u)}: ${MOD_ACT[d.v] || d.v}.`, "win"); } catch (e) { toast("Couldn't do that.", "warn"); } if (sheet) renderSheet(); },
  modWordAdd: async () => { const i = $("#modWord"), w = i && i.value.trim(); if (!w || !window.udfMod) return; try { G.modDesk = await udfMod.word(w, true, false); toast(`“${w}” added.`, "win"); } catch (e) { toast("Couldn't add it.", "warn"); } renderSheet(); },
  modWordX: async d => { if (!window.udfMod) return; try { G.modDesk = await udfMod.word(d.v, true, true); } catch (e) { toast("Couldn't remove it.", "warn"); } renderSheet(); },
  chatReact: async d => {""")
rep("packadmin: shPackAdmin,", "packadmin: shPackAdmin, moddesk: shModDesk, modnote: shModNote,")
rep("""+ (G.owner ? `<button class="btn ghost wide" data-act="packAdmin">Owner tools: grant, refund and testers</button>` : "");""",
    """+ (G.owner ? `<button class="btn ghost wide" data-act="packAdmin">Owner tools: grant, refund and testers</button>${window.udfMod ? `<button class="btn ghost wide" data-act="modDesk">🛡 Chat moderation desk</button>` : ""}` : "");""")
rep(".chatin{display:flex;gap:6px}", ".chatin{display:flex;gap:6px}.ctr{display:block;margin-top:4px;padding-top:4px;border-top:1px dashed rgba(140,170,220,.25);font-size:13px;color:#cfe0ff}.ctr small{display:block;font-size:10px;opacity:.6}.cx.cmod{opacity:.55;font-style:italic}.cmute{margin:0 0 6px;padding:8px 10px;border-radius:10px;background:rgba(255,120,80,.12);color:#ffb38a;font-size:13px}.cmdesk{margin:0 0 6px}.chatin .cib.on{background:rgba(110,170,255,.25);border-color:#7fb0ff}.mdu{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;padding:8px 0;border-bottom:1px solid rgba(140,160,200,.15)}.mdu small,.mdl small{display:block;opacity:.65;font-size:11px}.mdb{display:flex;flex-wrap:wrap;gap:4px}.mdl{padding:6px 0;border-bottom:1px solid rgba(140,160,200,.1);font-size:13px}.mdws{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 8px}.mdw{font-size:12px;padding:3px 8px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:inherit}")
open(p, "w", encoding="utf-8").write(s); print("ok")
