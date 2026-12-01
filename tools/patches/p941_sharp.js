/* ---------- v941 the Titans drawn sharp (owner: "how can we make him not pixelated, i want him sharp and crisp like void warden, what did
   we do differently to refine it?") ----------
   Void Warden is drawn live at the size it appears on screen. The Titans were drawn into a fixed small picture (760 px wide on a
   phone, the Titan filling only part of it) and then stretched three or four times over to fill the screen (more again when the battle
   camera leans in). Now each frame the picture is drawn at the size it will really be shown, in real screen pixels (the battle camera's
   zoom and the phone's pixel density included), up to 1600 px wide on an iPhone, 1800 on other phones and 2600 on a computer; it only
   changes size when the need moves by a fifth, so it never resizes every frame. */
function pnPupW() { const w = PNR.want || 1000, cap = MOBILE ? (IOS ? 1600 : 1800) : 2600; let W2 = clamp(Math.ceil(w / 128) * 128, 640, cap); if (PNR.w && Math.abs(W2 - PNR.w) / PNR.w < .2) W2 = PNR.w; return W2; }
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { let sc = 1; try { const m = ctx.getTransform(); sc = Math.hypot(m.a, m.b); } catch (e) {} PNR.want = Lr * MBF_Z * 2.1 * sc; const sm = ctx.imageSmoothingQuality; try { ctx.imageSmoothingQuality = "high"; } catch (e) {}
    const r = s0(ctx, b, q, i, cx, cy, Lr, T, real); try { ctx.imageSmoothingQuality = sm; } catch (e) {} return r; }; }
