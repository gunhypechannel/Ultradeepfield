/* ---------- v1022 every boss on its own sharp layer (owner: "can we make sure EVERY boss gets their full resolution layer please"):
   v1021 gave the super bosses (and the world bosses and the Omega Cube, drawn the same way) a layer at the screen's real sharpness. Now
   every other boss goes there too: every Titan, every hunt monster and creature boss, the Carcinid, Mimic, Continuum and Choir bosses,
   Anima. Whatever a boss's drawing does (its body, its glow, its shield, its moves drawn with it) is drawn at the screen's sharpness on
   that layer, under your fleet; the Titans are also rendered that much finer to begin with. (Quetzalcoatl keeps his own layer from v1018.) */
const bossIsHd = (b, q) => { if (!q || !q.k) return false; const k = q.k; if (k === "pn_qtz" || k === "pn_qtzf") return false; if (b.superSide != null && q.side === b.superSide) return false;
  return !!((typeof BOSSK !== "undefined" && BOSSK[k]) || (typeof PN_M !== "undefined" && PN_M[k]) || (typeof MON !== "undefined" && MON[k])); };
function bossHd(ctx, b, q) { try { if (!bossIsHd(b, q)) return ctx; if (WBHD.kfr !== WBHD.fr) { WBHD.kfr = WBHD.fr; WBHD.k = wbHdK(); } const k = WBHD.k; if (k <= 1.05) return ctx;
    const x = wbHdCtx(ctx, 0); if (!x) return ctx;
    return new Proxy(x, { get(t, p) {
        if (p === "canvas") return ctx.canvas;
        if (p === "setTransform") return (a, b2, c, d, e, f) => { if (a && typeof a === "object") { const m = a; t.setTransform(k * m.a, k * m.b, k * m.c, k * m.d, k * m.e, k * m.f); } else t.setTransform(k * a, k * b2, k * c, k * d, k * e, k * f); };
        if (p === "resetTransform") return () => t.setTransform(k, 0, 0, k, 0, 0);
        if (p === "getTransform") return () => { const m = t.getTransform(); return new DOMMatrix([m.a / k, m.b / k, m.c / k, m.d / k, m.e / k, m.f / k]); };
        const v = t[p]; return typeof v === "function" ? v.bind(t) : v; },
      set(t, p, v) { t[p] = v; return true; } }); } catch (e) { return ctx; } }
