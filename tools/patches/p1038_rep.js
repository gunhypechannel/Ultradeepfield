/* ---------- v1038 battle reports kept across devices (owner: "my joint strike on the cube battle report is gone, i didnt delete it?").
   Cause: the reports live in their own cloud record, written just before the save. A second device opened with an older copy wrote its
   older report list first, and only then was its save turned away (the other device had saved more recently), so the newer list,
   with the joint strike in it, was overwritten. Now the report list is written only after the save itself is accepted.
   And any joint strike you took part in during the last three days whose report is missing is put back from the strike's own record
   (each strike once, so a report you delete stays deleted). ---------- */
async function repRescue() { try { if (!G.db || !G.me || G.mode !== "online" || !S || !Array.isArray(S.reports)) return; S.repRes = S.repRes || {};
    const sn = await G.db.collection("assaults").where("status", "==", "done").limit(300).get(), T = now(); let n = 0;
    for (const d of sn.docs || []) { const a = d.data ? d.data() : null, id = d.id; if (!a || !id || !a.members || !a.members[G.me] || !a.result || !a.result.rep || S.repRes[id]) continue;
      const r0 = a.result.rep, at = +r0.at || 0; if (!at || T - at > 3 * 864e5) continue; S.repRes[id] = at;
      const has = S.reports.concat(S.savedReps || []).some(r => r && r.title === r0.title && Math.abs((+r.at || 0) - at) < 5000); if (has) continue;
      const rep = Object.assign({ id: "r" + (S.seq++), loot: { m: 0, c: 0, g: 0 } }, r0, { rescued: 1 }); if (a.result.loot && a.result.loot[G.me]) rep.loot = a.result.loot[G.me];
      let i = S.reports.findIndex(r => (+r.at || 0) < at); if (i < 0) i = S.reports.length; S.reports.splice(i, 0, rep); if (S.reports.length > 25) S.reports.length = 25; n++; }
    for (const k in S.repRes) if (T - S.repRes[k] > 6 * 864e5) delete S.repRes[k];
    if (n) { dirty(); softRender(); try { toast(n === 1 ? "A missing joint strike report was restored to your Mail." : `${n} missing joint strike reports were restored to your Mail.`, "win"); } catch (e) {} }
  } catch (e) {} }
setTimeout(repRescue, 20000); setInterval(repRescue, 15 * 60e3);
