/* ---------- v1345 every story film has its place in the Chronicle, in story order ----------
   Season trailers and recaps, the three films of each invasion and the later story films play from YouTube only: a film shows as ready once its date
   has come and its id is in films/youtube.json. Keys: op b5 s2r b2 s3t b3 b4 c0, s<n>t / s<n>r (n = 3-14), crc1-3 mim1-3 cnt1-3 hc1-3, and c:0-c:9. */
const flS = n => VP_BASE + (n - 1) * VP_LEN, flSN = n => String((VP_SEASONS[seaCos(n - 1)] || [""])[0]).replace(/^Season of (the )?/, ""), flBan = n => `art/season/s${seaCos(n - 1) + 1}-banner.webp`;
{ const Y = o => FL_NEW.push(Object.assign({ yt: 1 }, o)), W4 = 4 * WEEK, st = { s2t: flS(2) - 2 * WEEK, s1r: flS(2) - WEEK, b9: flS(2) + WEEK, b6: flS(2) + 2 * WEEK, b7: flS(2) + 3 * WEEK, b8: flS(2) + W4 };
  for (const x of FL_NEW) x.st = st[x.k] || x.at;
  Y({ k: "op", n: "Before the Darkness", sub: "The opening", rt: "4 min", col: "#8ad8ff", at: 0, st: flS(1), img: flBan(1), syn: "Where the story starts." });
  Y({ k: "b5", n: "Why You", sub: "The night of the ambush", rt: "1 min", col: "#8ad8ff", at: 0, st: flS(1) + 1, img: flBan(1), syn: "\"It was not the strongest fleet I chose. It was the commander who went back for the escape pods.\"" });
  Y({ k: "b2", n: "The Clock at Lantern Nine", sub: "Season 3", rt: "1 min", col: "#ffc56a", at: flS(3) + 2 * WEEK, img: flBan(3), syn: "Keeper Varn's Lantern is blinking in time with something she can't explain.", lock: "Releases during Season 3" });
  Y({ k: "b3", n: "The Count Breaks", sub: "Season 3 finale", rt: "1 min", col: "#c88aff", at: flS(4), st: flS(4) - 3, img: flBan(3), syn: "Every omen lights up at once. Then there is silence.", lock: "Releases when Season 3 ends" });
  Y({ k: "b4", n: "The Eclipse", sub: "The verdict", rt: "2 min", col: "#ffd36a", at: flS(14), st: flS(14) - 3, img: flBan(13), syn: "The black hole has gone silent. The Judge is moving.", lock: "Releases when the Eclipse ends" });
  Y({ k: "c0", n: "Chapter Zero · Proto-Molecule", sub: "Vesper Station", rt: "3 min", col: "#8ad8ff", at: flS(PRO + 22), img: "art/aet/a_vesper.webp", syn: "A survey crew pulls something out of the Cube's debris field. It's warm, and it hums.", lock: "Releases when the Aetherion saga begins" });
  for (let n = 2; n <= 14; n++) { const nm = flSN(n);
    if (n > 2) Y({ k: `s${n}t`, n: `Season ${n} trailer · ${nm}`, sub: "What comes next", rt: "short film", col: "#5fe0d8", at: flS(n) - 2 * WEEK, img: flBan(n), syn: `Season ${n} is on its way.`, lock: `Releases two weeks before Season ${n}` });
    Y({ k: `s${n}r`, n: `Season ${n} recap · ${nm}`, sub: "The story so far", rt: "short film", col: "#c88aff", at: flS(n + 1), st: flS(n + 1) - 2, img: flBan(n), syn: `Season ${n}, told by the ones who saw it.`, lock: `Releases when Season ${n} ends` }); }
  /* the invasions: the Warning a week before it opens, the Invasion with its last week, the Aftermath when it is over */
  for (const [p, s, col, T] of [
    ["crc", 5, "#5fb8ff", [["Something Under the Wall", "1 min", "There is a crack in the wall, and black water is coming through it."], ["The Carcinid Tide", "3 min", "Breach Zones tear open across the galaxy, and the Abyssal Crown rises."], ["The Last General of Atlantis", "1 min", "\"You can have my army, but you can never have my allegiance.\""]]],
    ["mim", 8, "#5fd8ff", [["Say the Word", "1 min", "Ships are coming home with voices that sound like their own crews."], ["The Mimic Protocol", "3 min", "The hives build nests from our wrecks and send our dead ships back to us."], ["Not Enough", "1 min", "Omega is gone. But not all of it."]]],
    ["cnt", 11, "#ff5a5a", [["Continuity", "1 min", "For four seconds, every Mimic hive in the galaxy falls silent."], ["The Resurrection War", "3 min", "Kill a Continuum commander and its mind travels home to an Ark."], ["Entry Zero", "1 min", "\"It wasn't trying to win, Commander. It was trying to get out.\""]]],
    ["hc", 14, "#e8d8a0", [["A Star Went Out", "1 min", "No collapse. No explosion. One star simply stops. Then another."], ["The Hollow Choir", "3 min", "Black glass ships gather round our stars and drink the light."], ["The Stars Came Back", "1 min", "The song breaks, and the stars return one by one."]]]]) {
    const t0 = flS(s) + EV_SH, inv = T[1][0];
    T.forEach(([n, rt, syn], i) => Y({ k: p + (i + 1), n, sub: `${inv} · ${["The Warning", "The Invasion", "The Aftermath"][i]}`, rt, col, at: [t0 - WEEK, t0 + 3 * WEEK, t0 + 28 * DAY][i], st: i === 2 ? t0 + 28 * DAY - 4 : 0,
      img: p === "hc" ? `art/hc/${["s_silent", "key", "s_aftermath"][i]}.webp` : p === "mim" ? `art/mimic/${["stalker", "banner", "nexus"][i]}.webp` : flBan(s), syn, lock: ["Releases a week before the invasion", "Releases in the invasion's last week", "Releases when the invasion ends"][i] })); }
  for (const x of FL_NEW) if (!x.st) x.st = x.at; }
const flyId2 = k => { const e = FLY.L[k] || {}; return flyId(innerWidth > innerHeight ? e.w || e.t : e.t || e.w); };
function flyHas(k) { try { return !!flyId2(k); } catch (e) { return false; } }
{ const l0 = fmLib; fmLib = function () { const T = now(), own = !!G.owner, L = l0.apply(this, arguments), rank = f => { const x = flGet(f.k), m = /^c:(\d+)$/.exec(f.k); return x ? x.st : m ? flS(5 + +m[1]) - 5 : f.k === "om" ? flS(4) - 1 : f.k === "pm" ? flS(PRO + 22) + 1 : Infinity; };
    for (const f of L) { const x = flGet(f.k); if (!x || !x.yt) continue; f.img = x.img; const id = flyHas(x.k), open = T >= x.at; f.on = id && (open || own); f.out = f.on ? (open ? "Story film" : "Preview") : ""; f.rel = f.on && open && x.at ? x.at : null; if (open && !id) f.lock = "Coming soon"; }
    const S1 = L.map((f, i) => [rank(f), i, f]).sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0])).map(a => a[2]);
    if (!FL_SH.on || own) return S1; let n = 0; FL_SH.more = 0; return S1.filter(f => f.lock === "Coming soon" ? false : f.on && !fm91Sil(f) ? true : ++n <= 6 ? true : (FL_SH.more++, false)); };
  /* the shelf: everything that is out (a film still waiting for its video stays off it), the next six sealed films, and how many wait behind them */
  const h0 = fmLibHTML; fmLibHTML = function () { FL_SH.on = 1; FL_SH.more = 0; let h; try { h = h0.apply(this, arguments); } finally { FL_SH.on = 0; } return h + (FL_SH.more ? `<p class="note" style="text-align:center;margin-top:8px">${FL_SH.more} more films are sealed for the seasons ahead.</p>` : ""); }; }
const FL_SH = { on: 0, more: 0 };
