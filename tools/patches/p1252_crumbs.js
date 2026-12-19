/* ---------- v1252 THE CUBE QUEEN, BREADCRUMBS (owner-approved, live before the expansion): small wrongnesses only a returning player will
   read later. 1) A few of her story lines lose the same word in their subtitle: "keep" (the voice still says it). 2) When she speaks of the
   Cube counting, her portrait catches gold for two frames. 3) The whisper under the pods choice (in p1252_open2.js). Nothing names her. ---------- */
const QB_KEEP = new Set(["Its heart beats a moment before the Void's, Commander. Not after. Before. I keep asking myself what it's counting down to.",
  "I always thought the wall kept something out, Commander. Now I think it was built to keep twelve lights in. Something out there wants them.",
  "Six hearts, Commander. I keep wanting to call them parts. I can't.",
  "They didn't build the galaxy's edge to keep us in, Commander. They built it to keep that out."]);
const qbCut = l => l.replace(/\bkeep /, "");
setTimeout(() => { const ah = advHolo; advHolo = function (line, force) { const r = ah.apply(this, arguments); try {
    const w = $("#advh"), sp = w && w.querySelector(".hsay span"); if (sp && G.holoCur === line) {
      if (QB_KEEP.has(line)) sp.textContent = qbCut(line);
      if (/\bCube\b/.test(line) && /\bcount/i.test(line) && !G.qbGoldT) { G.qbGoldT = 1; setTimeout(() => { const im = w.querySelector(".advimg"); if (im) { im.classList.add("qbgold"); setTimeout(() => im.classList.remove("qbgold"), 70); } G.qbGoldT = 0; }, 1500); } }
  } catch (e) {} return r; };
  if (typeof chrSub === "function") { const cs = chrSub; chrSub = function (t) { return cs.call(this, QB_KEEP.has(t) ? qbCut(t) : t); }; }
}, 0);
try { const st = document.createElement("style"); st.textContent = "#advh .advimg.qbgold{filter:sepia(.7) saturate(2.4) hue-rotate(-14deg) brightness(1.04)!important}"; document.head.appendChild(st); } catch (e) {}
