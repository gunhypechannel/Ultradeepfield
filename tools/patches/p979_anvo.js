/* ---------- v979 the Anima showdown is voiced (owner: "voice lines for anima fight, make them deep, and moving ... i want this to feel like a
   real endgame showdown") ----------
   Every Anima fight opens with one of five lines from your Advisor, never the same one twice in a row; when the chains strain and when he breaks
   free she rallies the fleet; when one of his halves falls she says it's over, and if the fleet breaks she calls the retreat. */
AWE.anima = ["We haven't come all this way to turn back now. Every ship. Every soul. This is where it ends.",
  "Commander... whatever happens out there, it's been an honour. Now let's give them something to remember.",
  "He was chained before the first star ever burned. Today, we finish what the ancients couldn't.",
  "Look at him. Older than time itself... and still, he fears one thing. Us. All fleets, advance.",
  "Every world we've ever saved is behind us now. If we fall here, there's no one left to protect them."];
const AN_TP_SAY = [["The chains are failing! Hold the line, Commander. If he breaks free, there's nothing behind us!", "Don't you dare give him an inch! Every world we've saved is watching us now!"],
  ["He's free... Steady, everyone. We were born for this moment.", "This is the end of everything, or the start of something new. Fire everything we have!"]];
const AN_WIN_SAY = ["It's over... He's gone. Commander... we did it. We actually did it.", "Let the stars remember this day. The Neverending Punishment... finally has an end."];
const AN_LOSS_SAY = "Fall back! Regroup! ...This isn't over. We'll be back, and next time, he won't be ready.";
const anPick = L => L[Math.floor(Math.random() * L.length)];
{ const k0 = bVoiceKey; bVoiceKey = function (b) { const m = b && b.r && b.r.mon; if (m && AN_M[m]) return "anima"; return k0(b); }; }
function anTpSay(b, j) { const f = "anTp" + j; if (b[f] || !AN_TP_SAY[j]) return; b[f] = 1; setTimeout(() => { try { sbSay(anPick(AN_TP_SAY[j])); } catch (e) {} }, 600); }
/* only his halves can fall; an objective won is not the end of him */
function anEndSay(b, win) { if (b.anEnd) return; b.anEnd = 1; const m = b.r && b.r.mon; if (win && m !== "anupx" && m !== "aninfx") return; setTimeout(() => { try { sbSay(win ? anPick(AN_WIN_SAY) : AN_LOSS_SAY); } catch (e) {} }, 1400); }
/* his fights keep to their own words: none of the everyday "wow" lines in the last battle */
{ const p0 = awePick; awePick = function (k) { if (k !== "anima") return p0(k); let U = []; try { U = JSON.parse(localStorage.getItem("udf_awe") || "[]"); } catch (e) {} let L = AWE.anima.filter(l => !U.includes(voiceKey(l))); if (!L.length) { U = U.filter(u => !AWE.anima.some(l => voiceKey(l) === u)); L = AWE.anima; }
    const line = anPick(L); U.push(voiceKey(line)); while (U.length > 40) U.shift(); try { localStorage.setItem("udf_awe", JSON.stringify(U)); } catch (e) {} return line; }; }
