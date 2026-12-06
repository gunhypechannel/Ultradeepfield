/* ---------- v1039 ships never go invisible (owner: "all ships are invisible in aexion fight", "nevermind its all battles").
   Every hull picture is drawn once by the studio's 3D context and kept. After a long session of heavy battles the browser can reset
   that context; every picture drawn after the reset came out empty and was kept anyway, so every later battle drew nothing. Now an empty
   picture is never kept: the studio is rebuilt when its context was lost and the picture is drawn again (up to three tries each), and
   each battle clears any empty pictures still in the cache before it starts. ---------- */
const ART_EMPTY = c => { try { if (!c || !c.getContext || !c.width) return false; const x = c.getContext("2d"), W = c.width, H = c.height; for (let j = 1; j < 8; j++) for (let i = 1; i < 16; i++) if (x.getImageData(Math.floor(W * i / 16), Math.floor(H * j / 8), 1, 1).data[3] > 8) return false; return true; } catch (e) { return false; } };
{ const cp0 = cachePut; cachePut = function (S, key, val) {
    if (val && val.getContext && /\|(side|hero|card)$/.test(key) && ART_EMPTY(val)) { const R = S.artRetry || (S.artRetry = {}); R[key] = (R[key] || 0) + 1;
      if (R[key] <= 3) { try { crumb("empty hull picture, redrawing: " + key); } catch (e) {} try { ART_PEND.delete(key); } catch (e) {}
        try { const gl = S.renderer && S.renderer.getContext && S.renderer.getContext(); if (gl && gl.isContextLost && gl.isContextLost() && STU === S) { const keep = {}; for (const k in S.cache) if (!(S.cache[k] && S.cache[k].getContext && ART_EMPTY(S.cache[k]))) keep[k] = S.cache[k]; G.stuCache = keep; STU = null; try { glFree(S.renderer); } catch (e) {} } } catch (e) {}
        return null; } }
    return cp0(S, key, val); }; }
{ const pb0 = playBattle; playBattle = function (r) { try { const S = STU; if (S && S.cache) { for (const k in S.cache) { const v = S.cache[k]; if (v && v.getContext && /\|side$/.test(k) && ART_EMPTY(v)) { delete S.cache[k]; try { ART_PEND.delete(k); } catch (e) {} } }
      const gl = S.renderer && S.renderer.getContext && S.renderer.getContext(); if (gl && gl.isContextLost && gl.isContextLost()) { const keep = {}; for (const k in S.cache) keep[k] = S.cache[k]; G.stuCache = keep; STU = null; try { glFree(S.renderer); } catch (e) {} } } } catch (e) {}
    return pb0.apply(this, arguments); }; }
