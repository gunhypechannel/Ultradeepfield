/* ---------- v1031 the new season films in the Boss Lab for the owner's audit (owner: "update the battle lab with all videos so I can audit
   them"): the rendered Chronicle cut of every chapter (painted 2.5D, live-event footage, Varn and Hale on comms, each season's own score),
   played as real video at the top of the Films tab. Files in docs/films/ (720x1280); a chapter not rendered yet is listed as "rendering". ---------- */
const FM_NEW = [[0, "The Proto-Molecule · The Birth of a New Era"], [1, "The Wall Breaks"], [2, "The Count Speeds Up"], [3, "The Five Seals"], [4, "The Cult"], [5, "The Vault Seal"], [6, "The Door"], [7, "Echoes of Every Eclipse"], [8, "What Failure Looks Like"], [9, "The Last Gate"], [10, "The Gaze"], [11, "Play Store trailer (16:9, 45 s)"]];
let FM_NEW_ON = {}; /* chapter -> file version, read from films/index.json so a newly rendered film shows up without a new build */
const fmNewLoad = () => fetch("films/index.json?t=" + Date.now()).then(r => r.ok ? r.json() : {}).then(j => { FM_NEW_ON = j || {}; try { if (sheet && sheet.type === "bosslab") render(true); } catch (e) {} }).catch(() => {});
ACT.fmNewPlay = d => { const k = +d.k, v = FM_NEW_ON[k]; if (!v) return toast("Still rendering."); const w = document.createElement("div"); w.id = "fmnewv";
  w.innerHTML = `<div class="fmnv-in"><video src="films/ch${k}.mp4?v=${v}" controls autoplay playsinline preload="auto"></video><button class="btn ghost" data-act="fmNewClose">✕ Close</button></div>`;
  document.body.appendChild(w); try { if (AU.mus) { AU.fmG = AU.mus.gain.value; AU.mus.gain.setTargetAtTime(0, AU.ctx.currentTime, .15); } } catch (e) {} };
ACT.fmNewClose = () => { const w = document.getElementById("fmnewv"); if (w) { const v = w.querySelector("video"); if (v) v.pause(); w.remove(); } try { if (AU.mus && AU.fmG != null) { AU.mus.gain.setTargetAtTime(AU.fmG, AU.ctx.currentTime, .4); AU.fmG = null; } } catch (e) {} };
document.head.insertAdjacentHTML("beforeend", `<style>#fmnewv{position:fixed;inset:0;z-index:99999;background:#000;display:flex;align-items:center;justify-content:center}
#fmnewv .fmnv-in{position:relative;height:100%;max-width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}
#fmnewv video{max-height:calc(100% - 56px);max-width:100vw;background:#000}</style>`);
setTimeout(() => { try { const l0 = labAllHTML; labAllHTML = function (T) { const html = l0(T); if (!fmNewLoad.on) { fmNewLoad.on = 1; fmNewLoad(); } if (!/class="labtabs"/.test(html) || ((sheet && sheet.labTab) || "films") !== "films") return html;
    const rows = FM_NEW.map(([c, n]) => `<div class="strow"><div style="flex:1;min-width:0"><b>🎬 ${c >= 1 && c <= 10 ? `Chapter ${c} · ` : ""}${esc(n)}</b><div class="note">${FM_NEW_ON[c] ? (c === 11 ? "The promo cut" : "The Chronicle cut") : "Rendering…"}</div></div><button class="btn ghost" data-act="fmNewPlay" data-k="${c}" ${FM_NEW_ON[c] ? "" : "disabled"}>▶ Watch</button></div>`).join("");
    const blk = `<h2 class="sec">The Ten Seals · new Chronicle films</h2><div class="strows">${rows}</div>`;
    const i = html.indexOf('<h2 class="sec"'); return i < 0 ? html + blk : html.slice(0, i) + blk + html.slice(i); }; } catch (e) { console.warn("p1031 lab", e); } }, 0);
