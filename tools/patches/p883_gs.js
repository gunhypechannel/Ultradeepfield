/* v883 a cloud: a few hundred soft blobs, denser at the middle, with dark lanes cut through it (four variants) */
const GS_CLT = [];
function gsCloudTex(v) { if (GS_CLT[v]) return GS_CLT[v]; let k = 977 + v * 131; const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647;
  return GS_CLT[v] = texCanvas(256, 256, (x, w, h) => { const c = w / 2; for (let q = 0; q < 260; q++) { const a = rnd() * TAU, r = Math.pow(rnd(), .8) * c * .78, px = c + Math.cos(a) * r * (1 + v * .15), py = c + Math.sin(a) * r * (1 - v * .12), s = 6 + rnd() * 30 * (1 - r / c);
      const g = x.createRadialGradient(px, py, 0, px, py, s); g.addColorStop(0, `rgba(255,255,255,${.05 + rnd() * .09})`); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(px - s, py - s, s * 2, s * 2); }
    x.globalCompositeOperation = "destination-out"; for (let q = 0; q < 14; q++) { const px = c + (rnd() - .5) * w * .7, py = c + (rnd() - .5) * h * .7, s = 8 + rnd() * 22, g = x.createRadialGradient(px, py, 0, px, py, s); g.addColorStop(0, "rgba(0,0,0,.5)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(px - s, py - s, s * 2, s * 2); }
    x.globalCompositeOperation = "destination-in"; const e = x.createRadialGradient(c, c, c * .3, c, c, c); e.addColorStop(0, "rgba(0,0,0,1)"); e.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = e; x.fillRect(0, 0, w, h); }); }
