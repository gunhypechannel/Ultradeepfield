/* v881 the Spires' zones of silence on the map: a dim violet disc and a thin gold ring round every Spire still standing (week 2 on) */
{ const b0 = MARC[14].build, t0 = MARC[14].tick;
  MARC[14].build = (W, A) => { b0(W, A); A.zn = HC_SPIRES.map(() => { const d = finSpr(W, A, "40,20,70", 0x2a1846, true); d.material.blending = TH.NormalBlending; d.renderOrder = 1; const r = finRing(A, 0xcdbdff, 128); return { d, r }; }); A.zq = {}; };
  MARC[14].tick = (W, A, st, t, T) => { t0(W, A, st, t, T); const sst = hcSpSt(T);
    for (const S0 of HC_SPIRES) { const z = A.zn[S0.hj], s = hcSpOf(sst, S0.hj), on = st.w >= 2 && !s.dead && (st.prev ? true : hcLive(S0, T) || hcClock(T).e >= hcSpEm(S0)); z.d.visible = z.r.visible = on; if (!on) continue;
      const q = P3(S0, T, A.zq), op = hcSpOpen(s, T); z.d.position.set(q.x, q.y + .2, q.z); z.d.scale.setScalar(HC_ZONE * 2.6); z.d.material.opacity = op ? .18 : .4;
      z.r.position.set(q.x, q.y + .3, q.z); z.r.scale.setScalar(HC_ZONE); z.r.material.opacity = (op ? .9 : .45) * (.8 + .2 * Math.sin(t * .0016 + S0.hj)); z.r.rotation.z = -t * .00003; } }; }
