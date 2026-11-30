/* ---------- v914 the Boss Lab in calendar order: what is live now first, then everything still to come in the order it arrives (each
   with its date and how long until it does), then what is on the map all the time, then what has run its course. The dates are read with
   every owner preview switched off, so they are the players' calendar ---------- */
function labSched(T, L, sec) { const PV = ["mimPrev", "crcPrev", "hcPrev", "cntPrev", "anPrev", "pnPrev", "aetPrev", "arcPrev"], keep = {}; for (const p of PV) { keep[p] = S[p]; S[p] = null; }
  const H = 6 * 3600e3, HOR = 420 * 864e5, firstOn = on => { if (on(T)) return { live: 1 }; for (let t = T + H; t < T + HOR; t += H) if (on(t)) { let a = t - H, b = t; while (b - a > 60e3) { const m = (a + b) / 2; if (on(m)) b = m; else a = m; } return { next: b }; } return {}; };
  const win = (t0f, len) => t => { const e = t - t0f(t); return e >= 0 && e < len; }, rot = ks => { let live = 0, next = Infinity; for (const k of ks) { const s = rotNextOf(k, T); if (s <= T) live = 1; else next = Math.min(next, s); } return live ? { live: 1 } : next < Infinity ? { next } : {}; };
  const fin = ks => { let next = Infinity; for (const k of ks) for (let n = 0; n < 3; n++) { const w = finWinOf(k, n); if (!w) break; if (T >= w[0] && T < w[1]) return { live: 1 }; if (w[0] > T) { next = Math.min(next, w[0]); break; } } return next < Infinity ? { next } : {}; };
  const WHEN = {
    mim: () => firstOn(win(t => mimT0(t), MIM_LEN)), crc: () => firstOn(win(t => crcT0(t), CRC_LEN)), hc: () => firstOn(win(t => hcT0(t), HC_LEN)), cnt: () => firstOn(win(t => cntT0(t), CNT_LEN)),
    an: () => firstOn(win(() => anT0(), AN_LEN)), pn: () => T >= pnT0() ? { always: 1 } : { next: pnT0() }, aet: () => firstOn(t => { const e = aetE(t); return e >= 0 && e < AET_SN * VP_LEN; }),
    sb: () => rot(Object.keys(SBW)), wb: () => { const r = rot([...ROTS, ...ROTS_X]); return r; }, cube: () => rot(["dv", "conv"]),
    om: () => fin(Object.keys(FIN_EV).filter(k => FIN_EV[k].typ === "omen")), seal: () => fin(finKeys().concat(["ecl"])),
    arc: () => ({ always: 1 }), gs: () => ({ always: 1 }), judge: () => ({ always: 1 }) };
  let out; try { out = L.map(([k, t, h]) => { let w = {}; try { w = (WHEN[k] || (() => ({ always: 1 })))(); } catch (e) {} return { k, t, h, ...w }; }); } finally { for (const p of PV) S[p] = keep[p]; }
  const d = t => `${new Date(t).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}, ${new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
  const head = (x, tag) => `${x.t} <span class="note" style="font-weight:400">· ${tag}</span>`, grp = (t, c) => `<div class="chapter" style="margin:18px 0 2px;color:${c}">${t}</div>`;
  const live = out.filter(x => x.live), next = out.filter(x => !x.live && x.next).sort((a, b) => a.next - b.next), always = out.filter(x => !x.live && !x.next && x.always), past = out.filter(x => !x.live && !x.next && !x.always);
  return (live.length ? grp("● Live now", "#7dff9a") + live.map(x => sec(head(x, '<b style="color:#7dff9a">live now</b>'), x.h)).join("") : "")
    + (next.length ? grp("Coming up, in order", "#ffd36b") + next.map(x => sec(head(x, `${d(x.next)} · in ${ftime(x.next - T)}`), x.h)).join("") : "")
    + (always.length ? grp("On the map all the time", "#9fb8ff") + always.map(x => sec(head(x, "always on"), x.h)).join("") : "")
    + (past.length ? grp("Run their course (preview only)", "#8a93a8") + past.map(x => sec(head(x, "no date ahead"), x.h)).join("") : ""); }
