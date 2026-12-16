"""v1216 THE GALACTIC RECORD: what this galaxy did, kept for good.
Finale outcomes lived only a year (finLedger / FIN_YEAR), so nobody could look back at the history they made. Now each finished finale
(the season finales, the Omen finales and the year-end Eclipse verdict) is written once to the shared record galaxy/history/<k>-<s0>,
and the Archives show it, newest first, above the Cinematic Chronicle.
Writing rules (a wrong record would be worse than none): only online, only from 10 minutes after the finale's window closed (to 3 days for super bosses, the Cube, the Mimic and the Eclipse, whose state only holds the latest fight; 30 days for the Seal Ledger's world bosses and the Omens), only when that state has loaded, only after this
session has run 5 minutes and has seen the same outcome on two checks 5+ minutes apart. The first record stands, except that "held"
replaces "cracked" (held is positive evidence; cracked is what a missing state looks like). One read per finale per device, then a flag
in the save (S.ghW). The Archives read the record with one query when they open; offline they show this device's last year instead.
Omen finales are set pieces with nothing to hold or lose (they have no held/cracked lines), so they're recorded as "Witnessed". No new story text: the names and chapters are the game's own. GAME_V 1216."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1216;", s); assert k == 1

JS = r'''
/* ---------- v1216 the Galactic Record: every finale's outcome on this server, kept for good ---------- */
const GH = { at0: performance.now(), seen: {}, rows: null, loading: 0, err: 0 };
const ghKeys = () => Object.keys(FIN_EV).sort((a, b) => (FIN_EV[a].ch - FIN_EV[b].ch) || (a < b ? -1 : 1));
function ghOutcome(k, s0, T) { try { const t = FIN_EV[k].typ; if (t === "omen") return "seen"; /* the Omen finales are set pieces: nothing to hold or lose */ if (t === "eclipse") return eclVerdict(s0); return finOutcome(k, s0, T); } catch (e) { return null; } }
/* a super boss's, the Omega Cube's and the Mimic's state only hold their latest fight, so those are written within 3 days; the world
   bosses' Seal Ledger (event/wboss .ledger) is kept, so those and the Omen finales may be written up to 30 days on */
const ghFresh = k => ["sb", "dv", "mim", "eclipse"].includes(FIN_EV[k].typ) ? 3 * 864e5 : 30 * 864e5;
function ghSrcOk(k) { const t = FIN_EV[k].typ; if (t === "omen") return true; try { return t === "sb" ? !!G.sb : t === "dv" ? !!G.om : t === "mim" ? !!mimRaw() : !!G.wb; } catch (e) { return false; } }
function ghRow(k, s0, st) { const D = FIN_EV[k], r = { k, s0, st, ch: D.ch | 0, v: 1 }; if (D.typ === "eclipse") { try { r.held = eclHeld(s0); } catch (e) {} } return r; }
async function ghTick() { try {
  if (!S || !G.db || G.mode !== "online" || document.hidden || performance.now() - GH.at0 < 5 * 60e3) return; const T = now(); S.ghW = S.ghW || {};
  for (const k of ghKeys()) { let last = null; try { last = finLast(k, T); } catch (e) {} if (last == null || T - last > FIN_YEAR) continue; const id = k + "-" + last;
    if (S.ghW[id]) continue; let w = null; try { const n0 = Math.max(0, finN(last)); for (let n = Math.max(0, n0 - 1); n <= n0 + 1; n++) { const x = finWinOf(k, n); if (x && x[0] === last) w = x; } } catch (e) {}
    if (!w || T - w[2] < 10 * 60e3 || T - w[2] > ghFresh(k) || !ghSrcOk(k)) continue; const st = ghOutcome(k, last, T); if (!st || st === "live") continue;
    const o = GH.seen[id]; if (!o || o.st !== st) { GH.seen[id] = { st, t: T }; continue; } if (T - o.t < 5 * 60e3) continue; /* the same outcome on two checks */
    const ref = G.db.doc("galaxy/history/" + id), cur = await ref.get(), have = cur && cur.exists ? cur.data() : null;
    if (!have || (have.st === "cracked" && st === "held")) await ref.set(ghRow(k, last, st));
    S.ghW[id] = "set"; dirty();
    if (GH.rows) GH.rows = null; return; /* one write per tick at most */ }
} catch (e) {} }
setInterval(ghTick, 60e3);
async function ghLoad() { if (GH.loading || !G.db || G.mode !== "online") return; GH.loading = 1; GH.err = 0;
  try { const q = await G.db.collection("galaxy/history").limit(500).get(); GH.rows = q.docs.map(d => d.data()).filter(r => r && FIN_EV[r.k] && typeof r.s0 === "number"); }
  catch (e) { GH.err = 1; } GH.loading = 0; if (sheet && sheet.type === "archives") renderSheet(); }
function ghLocal() { const T = now(), out = []; for (const k of ghKeys()) { let last = null; try { last = finLast(k, T); } catch (e) {} if (last == null || T - last > FIN_YEAR) continue; const st = ghOutcome(k, last, T); if (st && st !== "live") out.push(ghRow(k, last, st)); } return out; }
const GH_WORD = { seen: ["Witnessed", "#8fb0e0"], held: ["The seal held", "#ffd27a"], cracked: ["The seal cracked", "#ff6a5a"], worthy: ["Found worthy", "#ffd27a"], weighed: ["Weighed", "#7dffa0"], wanting: ["Found wanting", "#ff3a2a"] };
function ghHTML() { const on = !!G.db && G.mode === "online"; if (on && !GH.rows && !GH.err) ghLoad();
  const seen = {}, rows = (on && GH.rows ? GH.rows : ghLocal()).filter(r => !seen[r.k + r.s0] && (seen[r.k + r.s0] = 1)).sort((a, b) => b.s0 - a.s0), d = t => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  const body = on && !GH.rows && !GH.err ? `<p class="note">Reading the record…</p>` : !rows.length ? `<p class="note">Nothing yet. Every finale this galaxy fights is written here when it ends, held or cracked, and stays for good.</p>`
    : `<div class="ghlist">${rows.map(r => { const D = FIN_EV[r.k], si = Math.floor((r.s0 - VP_BASE) / VP_LEN), sn = (VP_SEASONS[seaCos(si)] || [""])[0], W = GH_WORD[r.st] || [r.st, "#9fb4c8"];
      return `<div class="ghrow" style="--gc:${D.col || "#9fb4c8"}"><i class="ghic">${D.ic || "✦"}</i><div class="ghm"><b>${esc(D.n)}</b><small>${esc(D.typ === "omen" ? "Omen finale" : D.typ === "eclipse" ? "The year's end" : "Chapter " + D.ch + ": " + D.chap)} · Season ${si + 1}${sn ? ", " + esc(sn) : ""} · ${d(r.s0)}${r.k === "ecl" && r.held != null ? ` · ${r.held} of 10 seals held` : ""}</small></div><span class="ghst" style="--sc:${W[1]}">${esc(W[0])}</span></div>`; }).join("")}</div>`;
  return `<h2 class="sec arsec">The Galactic Record</h2><p class="note">${on ? "What this galaxy did, finale by finale, kept for good." : "Offline: this device's view of the last year. The full record shows when you play in the shared galaxy."}</p>${body}`; }
{ const f0 = fmLibHTML; fmLibHTML = function () { let h = ""; try { h = ghHTML(); } catch (e) {} return h + f0.apply(this, arguments); }; }
'''
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, JS + mk)
rep("#chr .fmdev.on{opacity:1}", "#chr .fmdev.on{opacity:1}\n.ghlist{display:flex;flex-direction:column;gap:6px;margin:6px 0 14px}.ghrow{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:10px;align-items:center;padding:9px 11px;border-radius:12px;border:1px solid color-mix(in srgb,var(--gc) 32%,transparent);background:linear-gradient(90deg,color-mix(in srgb,var(--gc) 12%,transparent),rgba(8,12,22,.55) 60%)}.ghic{font-style:normal;font-size:18px;color:var(--gc);text-align:center;text-shadow:0 0 10px color-mix(in srgb,var(--gc) 60%,transparent)}.ghm{min-width:0;display:flex;flex-direction:column;gap:2px}.ghm b{font-size:13px}.ghm small{font-size:11px;opacity:.75;line-height:1.3}.ghst{font-size:10px;letter-spacing:.08em;text-transform:uppercase;padding:4px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--sc) 55%,transparent);color:var(--sc);white-space:nowrap}")
open(p, "w").write(s); print("p1216 ok")
