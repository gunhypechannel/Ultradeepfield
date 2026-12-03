/* ---------- v1000 the chat moderator, the translator and the owner's moderation desk ----------
   (owner: "can we add a universal chat translator, can we add chat bot moderators to warn and ban players from chatting for offensive language?
   can we up all the backend for that?", "yes build it all free only")
   The moderator lives on the server (supabase/migrations/v1000_moderation.sql): it removes an offensive message, counts a strike and climbs the ladder
   (a warning, a 1-hour mute, a 24-hour mute, a chat ban). Here the game shows what it did, refuses to send while you are muted, hides offensive words
   in older messages too (and, where there is no server, such as the Claude artifact, stops the message before it is sent), and translates messages with
   the browser's own on-device translator (Chrome's Translator API: free; where the browser has none, the button isn't shown). */
const MOD_W = [["fuck", 0], ["fck", 1], ["fuk", 1], ["fuq", 1], ["motherfucker", 0], ["shit", 1], ["bullshit", 1], ["shithead", 1], ["bitch", 1], ["cunt", 1], ["dick", 1],
  ["dickhead", 1], ["cock", 1], ["cocksucker", 0], ["pussy", 1], ["asshole", 1], ["arsehole", 1], ["bastard", 1], ["whore", 1], ["slut", 1], ["twat", 1], ["wanker", 1],
  ["douchebag", 1], ["jackass", 1], ["dumbass", 1], ["bollocks", 1], ["retard", 1], ["retarded", 1], ["faggot", 0], ["fag", 1], ["nigger", 0], ["nigga", 0], ["chink", 1],
  ["spic", 1], ["kike", 1], ["wetback", 0], ["tranny", 1], ["dyke", 1], ["paki", 1], ["gook", 1], ["coon", 1], ["beaner", 1], ["raghead", 0], ["towelhead", 0],
  ["sandnigger", 0], ["kys", 1], ["kill yourself", 1], ["go die", 1], ["rape", 1], ["rapist", 1], ["heil hitler", 1], ["sieg heil", 1], ["porn", 1], ["dildo", 1], ["cum", 1],
  ["blowjob", 1], ["handjob", 1], ["puta", 1], ["puto", 1], ["mierda", 1], ["pendejo", 1], ["cabron", 1], ["maricon", 1], ["scheisse", 1], ["hurensohn", 1], ["salope", 1],
  ["connard", 1], ["putain", 1], ["merde", 1]].map(([w, whole]) => { const p = w.replace(/([a-z])/g, "$1+"); return [w, whole ? new RegExp(" " + p + "(s|es|d|ed|er|ers|ing|y|z)? ") : new RegExp(p)]; });
const MOD_LEET = "013457@$!|+", MOD_TO = "oieastasiit";
const modNorm = t => " " + String(t || "").toLowerCase().replace(/[013457@$!|+]/g, c => MOD_TO[MOD_LEET.indexOf(c)]).replace(/[*#]/g, "").replace(/[^a-z]+/g, " ").trim() + " ";
function modHit(t) { const n = modNorm(t); if (n.length <= 2) return null; const j = n.replace(/\b(\w) (?=\w\b)/g, "$1"), sq = n.replace(/ /g, "");
  for (const [w, re] of MOD_W) if (re.source[0] === " " ? re.test(n) || re.test(j) : re.test(sq)) return w; return null; }
const MOD_GONE = "✱ removed by the moderator ✱";
const modText = (m, mine) => m && m.mod ? MOD_GONE : !mine && modHit(m.x) ? MOD_GONE : m.x;           // older messages, from before the moderator, are hidden too
const MOD = { st: null, at: 0 };
function modRefresh(force) { if (!window.udfMod || G.mode !== "online") return Promise.resolve(MOD.st); if (!force && now() - MOD.at < 60000) return Promise.resolve(MOD.st);
  MOD.at = now(); return udfMod.me().then(r => { MOD.st = r || {}; if (r && r.at && r.at > (S.modSeen || 0) && r.act && r.act !== "clear" && r.act !== "unmute" && r.act !== "unban") { S.modSeen = r.at; dirty(); modNotice(r); } if (sheet && sheet.type === "chat") renderSheet(); return MOD.st; }, () => MOD.st); }
const modMuted = () => { const r = MOD.st; return r && (r.banned ? "ban" : r.muted && r.until > now() ? r.until : 0); };
const MOD_TXT = { warn: ["⚠ A warning from the moderator", "Your message broke the chat rules (offensive language), so it was removed. This is your first strike. A second one within 30 days mutes you for an hour."],
  mute1h: ["⏳ Muted for 1 hour", "A second strike: your message was removed and you can't chat for an hour. A third strike within 30 days mutes you for a day."],
  mute24h: ["⏳ Muted for 24 hours", "A third strike: your message was removed and you can't chat for a day. One more within 30 days and you're banned from chat."],
  ban: ["⛔ Banned from chat", "A fourth strike: you can no longer post in chat or send messages. Your empire, fleets and progress are untouched. If you think this was a mistake, send feedback from Settings."] };
function modNotice(r) { const t = MOD_TXT[r.act]; if (!t) return; openSheet({ type: "modnote", act: r.act, until: r.until }); }
function shModNote() { const t = MOD_TXT[sheet.act] || ["Moderator", ""], u = sheet.until && sheet.until > now() ? `<p class="note">Until ${new Date(sheet.until).toLocaleString(undefined, { weekday: "short", hour: "numeric", minute: "2-digit" })}.</p>` : "";
  return `<div class="hd"><div><div class="chapter">Chat moderator</div><h2>${t[0]}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <p>${t[1]}</p>${u}<p class="note">The rules: no slurs, no insults aimed at other commanders, no sexual talk, no telling anyone to hurt themselves. Strikes fade after 30 days.</p>
    <button class="btn wide" data-act="close">Understood</button>`; }
function modErr(e) { const m = String((e && e.message) || ""); if (!/UDF_(MUTED|SLOW|DENY)/.test(m)) return false;
  if (/UDF_MUTED\|ban/.test(m)) toast("You're banned from chat.", "loss");
  else if (/UDF_MUTED\|(\d+)/.test(m)) { const t = +m.match(/UDF_MUTED\|(\d+)/)[1]; toast(`You're muted for ${ftime(t - now())} more.`, "warn"); }
  else if (/UDF_SLOW/.test(m)) toast("Too many messages. Wait a minute.", "warn");
  else toast("The server refused that message.", "warn");
  modRefresh(true); return true; }

/* the translator: the browser's own (Chrome 138+, on the device, free). Each message is translated once into your language and kept for the session. */
const TR = { ok: typeof self !== "undefined" && "Translator" in self, tl: String((navigator.language || "en")).slice(0, 2).toLowerCase(), out: {}, busy: {}, det: null, tr: {}, src: {} };
async function trMsg(m, ask) {
  const id = m.id, text = String(m.x || ""); if (!TR.ok || !text || TR.busy[id] || (TR.out[id] !== undefined && !ask)) return; TR.busy[id] = 1;
  try { let src = "";
    if ("LanguageDetector" in self) { TR.det = TR.det || await LanguageDetector.create(); const r = await TR.det.detect(text); if (r && r[0] && r[0].confidence > .45) src = String(r[0].detectedLanguage || "").slice(0, 2); }
    if (!src) src = TR.tl === "en" ? "" : "en";
    if (!src || src === TR.tl) { TR.out[id] = ""; if (ask) toast(src ? "That's already in your language." : "Couldn't tell what language that is.", "warn"); }
    else { const k = src + ">" + TR.tl; if (!TR.tr[k]) { const a = await Translator.availability({ sourceLanguage: src, targetLanguage: TR.tl }); if (a === "unavailable") throw new Error("pair"); TR.tr[k] = await Translator.create({ sourceLanguage: src, targetLanguage: TR.tl }); }
      TR.out[id] = await TR.tr[k].translate(text); TR.src[id] = src; } }
  catch (e) { TR.out[id] = ""; if (ask) toast("Your browser can't translate that language yet.", "warn"); }
  TR.busy[id] = 0; if (sheet && sheet.type === "chat") renderSheet(); }
const trLang = c => { try { return new Intl.DisplayNames([navigator.language || "en"], { type: "language" }).of(c); } catch (e) { return c; } };
const trLine = m => TR.out[m.id] ? `<span class="ctr">🌐 ${esc(TR.out[m.id])}<small>${esc(trLang(TR.src[m.id] || ""))} → ${esc(trLang(TR.tl))}</small></span>` : TR.busy[m.id] ? `<span class="ctr">🌐 translating…</span>` : "";
function trAuto(L) { if (!TR.ok || !S.chatAutoTr) return; for (const m of L.slice(-30)) if (m.u !== G.me && m.x && !m.r && !m.mod && TR.out[m.id] === undefined) trMsg(m); }

/* the owner's moderation desk */
function modDeskLoad() { if (G.modBusy || !window.udfMod) return; G.modBusy = 1; udfMod.list().then(r => { G.modDesk = r; G.modErr = 0; }, e => { G.modErr = (e && e.message) || "error"; }).then(() => { G.modBusy = 0; if (sheet && sheet.type === "moddesk") renderSheet(); }); }
const MOD_ACT = { warn: "Warned", mute1h: "Muted 1 h", mute24h: "Muted 24 h", ban: "Banned", unmute: "Unmuted", unban: "Unbanned", clear: "Cleared" };
function shModDesk() {
  const hd = `<div class="hd"><div><div class="chapter">Owner</div><h2>Chat moderation</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  if (!G.owner) return hd + `<p class="note">Only the game's owner can use this.</p>`;
  if (!window.udfMod) return hd + `<p class="note">The moderator runs on the website's server; open the game from the website to use this desk.</p>`;
  if (!G.modDesk) { modDeskLoad(); return hd + (G.modErr ? `<p class="note">Couldn't load (${esc(G.modErr)}).</p>` : `<p class="note">Loading…</p>`); }
  const D = G.modDesk, nm = (u, n) => esc(n || nameOf(u) || String(u).slice(0, 8)), tm = t => !t ? "" : ago(t) === "now" ? "just now" : `${ago(t)} ago`;
  const st = u => u.banned ? "⛔ banned" : u.until && u.until > now() ? `⏳ muted ${ftime(u.until - now())}` : `${u.strikes} strike${u.strikes === 1 ? "" : "s"}`;
  const btns = u => [["mute1h", "1 h"], ["mute24h", "24 h"], [u.banned ? "unban" : "ban", u.banned ? "Unban" : "Ban"], ["unmute", "Unmute"], ["clear", "Clear"]].map(([a, l]) => `<button class="btn ghost sm" data-act="modSet" data-u="${esc(u.uid)}" data-v="${a}">${l}</button>`).join("");
  const users = (D.users || []).map(u => `<div class="mdu"><div><b>${nm(u.uid, u.name)}</b><small>${st(u)} · last: ${esc(MOD_ACT[u.act] || u.act || "")} ${tm(u.at)}</small></div><div class="mdb">${btns(u)}</div></div>`).join("") || `<p class="note">Nobody has a strike. All quiet.</p>`;
  const log = (D.log || []).slice(0, 40).map(l => `<div class="mdl"><b>${esc(MOD_ACT[l.act] || l.act)}</b> ${nm(l.uid)}${l.hit ? ` · “${esc(l.hit)}”` : ""}${l.by ? " · by you" : ""}<small>${tm(l.at)}${l.x ? ` · ${esc(String(l.x).slice(0, 90))}` : ""}</small></div>`).join("") || `<p class="note">Nothing yet.</p>`;
  const watch = (D.watch || []).slice(0, 30).map(w => `<div class="mdl"><b>${esc({ shards: "Void Shards", vip: "VIP points", level: "Level" }[w.kind] || w.kind)}</b> ${nm(w.uid)}: ${fmt(+w.d.from || 0)} → ${fmt(+w.d.to || 0)} in ${w.d.min} min<small>${tm(w.at)}</small></div>`).join("") || `<p class="note">No unusual saves.</p>`;
  const words = (D.words || []).map(([w]) => `<button class="mdw" data-act="modWordX" data-v="${esc(w)}" title="Remove">${esc(w)} ✕</button>`).join("");
  return hd + `<p class="note">The moderator removes offensive messages and climbs the ladder by itself: a warning, a 1-hour mute, a 24-hour mute, then a chat ban (strikes fade after 30 days). Here you can step in.</p>
    <h3 class="viph">Commanders</h3>${users}
    <h3 class="viph">What the moderator did</h3>${log}
    <h3 class="viph">Save watch</h3><p class="note">Saves where Void Shards, VIP points or level jumped faster than play allows. Logged only: check before acting.</p>${watch}
    <h3 class="viph">Blocked words</h3><div class="mdws">${words}</div><div class="chatin"><input class="minput" id="modWord" maxlength="40" placeholder="Add a word or phrase" autocomplete="off"><button class="btn" data-act="modWordAdd">Add</button></div>
    <button class="btn ghost wide" data-act="modDeskR">Refresh</button>`; }
