// Removes the neutral studio backdrop from a frame: flood-fills from the borders
// through low-saturation pixels close to that row's edge colour, then feathers.
window.HHKey = (function () {
  function mask(data, W, H, tol) {
    tol = tol || 30;
    const bg = new Uint8Array(W * H), rowL = new Float32Array(H);
    for (let y = 0; y < H; y++) {
      let s = 0, n = 0;
      for (const x of [0, 1, 2, W - 3, W - 2, W - 1]) { const i = (y * W + x) * 4; s += (data[i] + data[i + 1] + data[i + 2]) / 3; n++; }
      rowL[y] = s / n;
    }
    const ok = k => {
      const i = k * 4, r = data[i], g = data[i + 1], b = data[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (mx - mn > 20) return false;
      const y = (k / W) | 0;
      return Math.abs((r + g + b) / 3 - rowL[y]) < tol + (y > H * 0.78 ? 34 : 0);
    };
    const st = [];
    for (let x = 0; x < W; x++) st.push(x, (H - 1) * W + x);
    for (let y = 0; y < H; y++) st.push(y * W, y * W + W - 1);
    while (st.length) {
      const k = st.pop();
      if (bg[k] || !ok(k)) continue;
      bg[k] = 1;
      const x = k % W;
      if (x > 0) st.push(k - 1);
      if (x < W - 1) st.push(k + 1);
      if (k >= W) st.push(k - W);
      if (k < W * (H - 1)) st.push(k + W);
    }
    return bg;
  }
  function apply(img, W, H, tol) {
    const d = img.data, bg = mask(d, W, H, tol);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const k = y * W + x;
      let s = 0, n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        n++; if (!bg[yy * W + xx]) s++;
      }
      d[k * 4 + 3] = (bg[k] || x < 2 || y < 2 || x > W - 3 || y > H - 3) ? 0 : Math.round(255 * s / n);
    }
    return img;
  }
  // Live: draws `video` onto `out` canvas with the backdrop removed.
  function live(video, out) {
    const st = live.s || (live.s = { mc: document.createElement('canvas'), sc: document.createElement('canvas') });
    const vw = video.videoWidth, vh = video.videoHeight;
    if (!vw) return false;
    const MW = 240, MH = Math.round(MW * vh / vw);
    if (st.sc.width !== MW) { st.sc.width = st.mc.width = MW; st.sc.height = st.mc.height = MH; st.sx = st.sc.getContext('2d', { willReadFrequently: true }); st.mx = st.mc.getContext('2d'); }
    st.sx.drawImage(video, 0, 0, MW, MH);
    const img = st.sx.getImageData(0, 0, MW, MH);
    apply(img, MW, MH);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) { d[i] = d[i + 1] = d[i + 2] = 255; }
    st.mx.putImageData(img, 0, 0);
    const r = out.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const OW = Math.max(1, Math.round(r.width * dpr)), OH = Math.max(1, Math.round(r.height * dpr));
    if (out.width !== OW || out.height !== OH) { out.width = OW; out.height = OH; }
    const o = out.getContext('2d');
    o.globalCompositeOperation = 'source-over';
    o.clearRect(0, 0, OW, OH);
    o.drawImage(video, 0, 0, OW, OH);
    o.globalCompositeOperation = 'destination-in';
    o.imageSmoothingEnabled = true; o.imageSmoothingQuality = 'high';
    o.drawImage(st.mc, 0, 0, OW, OH);
    o.globalCompositeOperation = 'source-over';
    return true;
  }
  return { mask, apply, live };
})();
