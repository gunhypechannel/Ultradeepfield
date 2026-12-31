/* ---------- v1352 the Starhive looms: the nest is drawn as big as its half of the field allows, and its wasps swarm around it ---------- */
/* Drawing only: the simulation, its targets and its losses are untouched. */
function hv1Big(b, q) { if (!q || q.k !== "snest" || b && b.anb) return 0; const Q = b && b.Q; return !Q || Q.every(o => !o || o.side !== q.side || o.k === "snest" || o.k === "swasp") ? 1 : 0; }
function hv1L(vert, W, fh) { return vert ? Math.min(fh * .5, W * .86) : Math.min(fh * .88, W * .34); }
{ const k0 = bt26StaK; bt26StaK = function (b, q, W, H, fh, zs) { const r = k0.apply(this, arguments); try { const g = hv1Big(b, q); if (g) return Math.max(r, hv1L(bt26Vert(W, H), W, fh) * g / (W * MIM_STA.snest)); } catch (e) {} return r; }; }
{ const l0 = bt25Lock; bt25Lock = function (b, scr, Q, W, H, top, bot) { const r = l0.apply(this, arguments); try { const P = b && b.l25; if (!P || !scr || b.anb) return r; const n = Q.findIndex(q => q && q.k === "snest"); if (n < 0 || !scr[n] || hv1Big(b, Q[n]) !== 1) return r;
      const fh = Math.max(1, bot - top), v = bt26Vert(W, H), L = hv1L(v, W, fh), low = P.low ? Q[n].side === P.low : Q[n].side === "d", t = performance.now(), br = Math.sin(t * .0004) * fh * .006;
      const x = v ? W * .5 : low ? W * .22 : W * .78, y = (v ? low ? top + L * .5 - fh * .012 : bot - L * .5 - fh * .03 : (top + bot) / 2) + br;
      Q.forEach((q, i) => { if (!q || q.side !== Q[n].side || !scr[i]) return; if (q.k === "snest") scr[i] = Object.assign({}, scr[i], { x, y, fp: Object.assign({}, scr[i].fp, { rx: L * .34, ry: L * .36 }) }); /* its name tag sits under its larva pods */ else if (q.k === "swasp") { /* the swarm is as wide as the nest is tall and a little more */
        const rp = b.repOf && b.repOf[i] != null ? b.repOf[i] : i, g = b.geo && b.geo[rp]; if (!b.hvS && g && g.L > 0 && g.f >= (b.gf || 0) - 3 && scr[i].s > 0) { b.hvS = clamp(L * (v ? .62 : .5) / g.L, 1, 2.2); }
        scr[i] = Object.assign({}, scr[i], { x, y: y + L * .02, s: scr[i].s * (b.hvS || 1) }); } }); } catch (e) {} return r; }; }
