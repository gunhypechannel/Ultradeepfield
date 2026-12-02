/* ---------- v958 every Titan crisp like the Void Warden (owner: "How do we make them all look like sharper cleaner finished texture like
   void warden? I want to address all the grainy and pixelated models", "How do we remaster and refine them to be sharper and even more
   visually finished?") ----------
   The Void Warden is built from swept hard-surface profiles whose every face keeps its own normal, so its edges stay razor sharp and
   catch the light. The Titans are sculpted as smooth fields and meshed, and their shading blended across every corner: plates, blades
   and horns read melted, not machined. Now each Titan's shading is rebuilt when it loads with creases: where two faces meet at more than
   about 34 degrees each keeps its own normal (a sharp, light-catching edge), while gently curved surfaces stay smooth. And the engine's
   generated shimmer and veins of light (v950), which read as grain on the surfaces, are calmed to a faint living glow; the last stand's
   cracks stay as an event. */
function pnCrease(g, deg) { if (!g || !g.index || g.userData.creased) return g;
  try { const I = g.index.array, P = g.attributes.position.array, nT = I.length / 3, FN = new Float32Array(nT * 3), FU = new Float32Array(nT * 3), cs = Math.cos(deg * Math.PI / 180), nV = P.length / 3;
    for (let t = 0; t < nT; t++) { const a = I[t * 3] * 3, b = I[t * 3 + 1] * 3, c = I[t * 3 + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1e-12; FN[t * 3] = nx; FN[t * 3 + 1] = ny; FN[t * 3 + 2] = nz; FU[t * 3] = nx / l; FU[t * 3 + 1] = ny / l; FU[t * 3 + 2] = nz / l; }
    const cnt = new Uint32Array(nV + 1); for (let i = 0; i < I.length; i++) cnt[I[i] + 1]++; for (let v = 0; v < nV; v++) cnt[v + 1] += cnt[v]; const at = cnt.slice(), adj = new Uint32Array(I.length);
    for (let i = 0; i < I.length; i++) adj[at[I[i]]++] = (i / 3) | 0;
    const N = new Float32Array(I.length * 3), Ed = new Float32Array(I.length);
    for (let i = 0; i < I.length; i++) { const v = I[i], t = (i / 3) | 0, ux = FU[t * 3], uy = FU[t * 3 + 1], uz = FU[t * 3 + 2]; let sx = 0, sy = 0, sz = 0, ax = 0, ay = 0, az = 0;
      for (let k = cnt[v]; k < cnt[v + 1]; k++) { const f = adj[k]; ax += FN[f * 3]; ay += FN[f * 3 + 1]; az += FN[f * 3 + 2]; if (FU[f * 3] * ux + FU[f * 3 + 1] * uy + FU[f * 3 + 2] * uz >= cs) { sx += FN[f * 3]; sy += FN[f * 3 + 1]; sz += FN[f * 3 + 2]; } }
      const l = Math.hypot(sx, sy, sz) || 1, la = Math.hypot(ax, ay, az) || 1; N[i * 3] = sx / l; N[i * 3 + 1] = sy / l; N[i * 3 + 2] = sz / l;
      Ed[i] = Math.min(1, Math.max(0, (1 - (sx * ax + sy * ay + sz * az) / (l * la)) * 7)); }          /* how near this corner is to an edge */
    const g2 = g.toNonIndexed(); g2.setAttribute("normal", new TH.BufferAttribute(N, 3));
    /* the edges catch the light, as the Void Warden's chamfers do: a little lighter and glossier */
    const C = g2.attributes.color, RM = g2.attributes.aRM;
    if (C) for (let i = 0; i < Ed.length; i++) { const e = 1 + .45 * Ed[i]; C.setXYZ(i, Math.min(1, C.getX(i) * e + .03 * Ed[i]), Math.min(1, C.getY(i) * e + .03 * Ed[i]), Math.min(1, C.getZ(i) * e + .03 * Ed[i])); }
    if (RM) for (let i = 0; i < Ed.length; i++) RM.setX(i, RM.getX(i) * (1 - .45 * Ed[i]));
    g2.userData.creased = 1; return g2; } catch (e) { return g; } }
{ const b0 = pnPupBuild; pnPupBuild = k => { const D = PN_PUPD[PN_PUP[k]]; if (D && !D.creased) { D.creased = 1; for (const p of D) if (p.geo) p.geo = pnCrease(p.geo, 34); } return b0(k); }; }
