/* v949: the Academy's safety net (owner: "if something got skipped accidentally it would auto recommend the next progression task so
   players were always moving forward"). (1) Skipping the Academy only pauses it: the Quests tab and the Advisor offer Resume Academy.
   (2) While the current step waits (a build, research, ships or a fleet in flight), the Advisor suggests the next directive or fleet-path
   step to do meanwhile. (3) A step a player is stuck on (Show me tapped 4+ times, or 10 minutes of play on it without a wait) can be
   passed: "Move on to the next step" (no reward for that one; recorded in S.tutSk for the daily check). */
const TUT_NOPASS = new Set(["research-astrophysics-lv-2", "dock", "commission-your-flagship"]);
function tutWaiting() { const st = TUT[S.tut.i]; if (!st || st.ok(S)) return false;
  if (GUIDE_WAIT.test(GD.label || "") || /^Not enough resources/.test(GD.label || "")) return true;
  const g = st.go || {}, ships = !!st.fast || g.s === "ships";
  if (ships && S.sq && S.sq.length) return true; if (!ships && g.v === "build" && S.bq) return true; if (g.v === "lab" && S.rq) return true;
  if ((st.fly || st.hive || st.find || st.fm) && S.fleets.some(f => f.phase === "out" || f.phase === "back")) return true;
  return false; }
function tutAlt() { if (!tutOn() || S.tut.i < TUT_BASICS || !tutWaiting()) return null;
  const q = quest(), flying = S.fleets.some(f => f.phase === "out" || f.phase === "back"), g = (q && q.go) || "";
  if (q && !q.ok(S) && !(q.hive && flying) && !(/^build/.test(g) && S.bq) && !(g === "lab" && S.rq) && !(g === "fleet" && S.sq && S.sq.length)) return { k: "Directive", t: q.t, act: "go" };
  const sp = shipStep(); if (sp && !sp.ok() && !spBlocked(sp)) return { k: "Fleet path", t: sp.need ? `${sp.need.n} Lv.${sp.need.l}` : sp.t, act: "shipShow" };
  return null; }
function tutPassable() { const st = tutOn() ? TUT[S.tut.i] : null; if (!st || st.ok(S) || TUT_NOPASS.has(st.id) || (S.tutEconBack && st.id === "econ-radar") || tutWaiting()) return false;
  return ((S.tutH || {})[st.id] || 0) >= 4 || ((S.tutA || {})[st.id] || 0) >= 600; }
function tutExtra(done) { if (done || !S || !S.tut) return ""; const a = tutAlt(), p = tutPassable();
  return (a ? `<div class="cneed tutalt">⏳ While you wait · ${esc(a.k)}: <b>${esc(a.t)}</b> <button class="btn ghost sm" data-act="${a.act}">Go ›</button></div>` : "")
    + (p ? `<div class="cneed tutpass">Stuck on this one? <button class="btn ghost sm" data-act="tutPass">Move on to the next step ›</button></div>` : ""); }
const tutPillTag = () => tutPassable() ? "STUCK? TAP FOR HELP" : tutAlt() ? "⏳ WAITING · MORE TO DO" : "";
const tutPaused = () => !!(S && S.tut && S.tut.off && S.tut.i < TUT.length);
function tutPausedHTML() { if (!tutPaused()) return ""; const st = TUT[S.tut.i], acad = S.tut.i <= ACAD_END;
  return `<h2 class="sec">${acad ? "Flight Academy" : "Missions"} · paused</h2><article class="card quest hi"><header>🎓 ${acad ? `Step ${S.tut.i + 1} of ${ACAD_END + 1}` : `Mission ${S.tut.i - ACAD_END} of ${MIS_N}`}: ${esc(st.t)}</header><p>You skipped the ${acad ? "Academy" : "missions"}. ${acad ? "Its steps, rewards and free speed-ups" : "The missions and their rewards"} are still waiting: pick up where you left off.</p>
    <div class="rw"><span class="cost">${costHTML(st.rw || {})}${st.rw && st.rw.shards ? ` <span class="shard">◆${st.rw.shards}</span>` : ""}</span><button class="btn amber" data-act="tutResume">Resume</button></div></article>`; }
