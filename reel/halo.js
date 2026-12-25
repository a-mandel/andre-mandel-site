/* What the cube floats in front of: dark brushed metal with a slow bronze light behind it.
   The light travels clockwise around the cube in about forty seconds. It is uneven and never pulses, as in AudioBloom's edge,
   but muted: dark gray, bronze, light gray and a little white.
   const h = haloLight(lightCanvas, grainCanvas);
   h.fit({ w, h, frame: { l, t, r, b }, radius, spread });   window size, where the cube sits, how far the light reaches in pixels
   h.frame(milliseconds);                                    every frame */
function haloLight(light, grain, { still = false } = {}) {
  const TAU = Math.PI * 2, N = 480, LAP = 40, DARK = .24, SMALL = 4;
  const TONES = [[118, 84, 52], [168, 124, 80], [206, 184, 154], [150, 146, 140], [176, 134, 90], [96, 72, 50]];
  const clamp = x => x < 0 ? 0 : x > 1 ? 1 : x, soft = k => k * k * (3 - 2 * k);
  const L = new Float32Array(N), Q = new Float32Array(N), T = new Float32Array(N * 4);
  const sway = (t, k) => .5 * Math.sin(t / (6.3 + k * 1.7) + k * 2.1) + .3 * Math.sin(t / (3.9 + k * 1.13) + k * 4.7) + .2 * Math.sin(t / (9.7 + k * 2.3) + k);
  const g = light.getContext('2d');
  let im = null, spots = [], last = -1e9;

  function fit({ w, h, frame, radius, spread }) {
    const cw = Math.ceil(w / SMALL), chh = Math.ceil(h / SMALL);
    light.width = cw; light.height = chh;
    im = g.createImageData(cw, chh);
    spots = [];
    const { l, t, r, b } = frame, fw = r - l, fh = b - t, round = 2 * (fw + fh);
    for (let y = 0; y < chh; y++) for (let x = 0; x < cw; x++) {
      const px = (x + .5) * SMALL, py = (y + .5) * SMALL;
      const nx = Math.min(r - radius, Math.max(l + radius, px)), ny = Math.min(b - radius, Math.max(t + radius, py));
      const d = Math.max(0, Math.hypot(px - nx, py - ny) - radius);
      /* behind the cube the light falls off toward the middle, so it still glows when the cube turns and steps back */
      const deep = d ? 0 : Math.min(px - l, r - px, py - t, b - py);
      const a = Math.exp(-Math.pow((d || deep * .8) / spread, 1.15));
      if (a < .012) continue;
      /* where around the frame this spot belongs, measured by angle so corners fan smoothly */
      const cx = (l + r) / 2, cy = (t + b) / 2, ex = (px - cx) / fw, ey = (py - cy) / fh, m = Math.max(Math.abs(ex), Math.abs(ey)) * 2;
      const qx = ex / m + .5, qy = ey / m + .5;
      const u = Math.abs(ey) >= Math.abs(ex) ? (ey < 0 ? qx * fw : fw + fh + (1 - qx) * fw) : (ex > 0 ? fw + qy * fh : 2 * fw + fh + (1 - qy) * fh);
      spots.push((y * cw + x) * 4, Math.min(N - 1, Math.floor(u / round * N)) * 4, a * (.95 + .1 * Math.random()));
    }
    metal(w, h);
    last = -1e9;
  }
  /* the brushed grain: long fine scratches, drawn once */
  function metal(w, h) {
    const c = grain.getContext('2d'), dp = Math.min(2, devicePixelRatio || 1);
    grain.width = Math.round(w * dp); grain.height = Math.round(h * dp);
    c.scale(dp, dp);
    let seed = 7;
    const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const many = Math.round(w * h / 420);
    for (let i = 0; i < many; i++) {
      const y = chance() * h, x = chance() * w * 1.2 - w * .2, len = 40 + chance() * 260, dark = chance() < .62;
      c.fillStyle = dark ? `rgba(8,7,6,${(.05 + chance() * .2).toFixed(3)})` : `rgba(236,224,206,${(.012 + chance() * .035).toFixed(3)})`;
      c.fillRect(x, y, len, .5 + chance() * .7);
    }
  }
  function frame(now) {
    if (!im || now - last < 33 || (still && last > 0)) return;
    last = now;
    const t = still ? 8 : now / 1000;
    const m = [0, 1, 2].map(j => 1 + .6 * sway(t, j)), z = [0, 1, 2].map(j => 1.3 * sway(t, j + 4));
    for (let i = 0; i < N; i++) {
      const k = i / N;
      L[i] = m[0] * Math.sin(TAU * (k - t / LAP) + z[0]) + .7 * m[1] * Math.sin(TAU * (2 * k - t / LAP * 1.5) + 1.3 + z[1]) + .4 * m[2] * Math.sin(TAU * (3 * k - t / LAP * 3.1) + 4.1 + z[2]);
    }
    Q.set(L); Q.sort();
    const top = Q[N - 1], floor = Q[Math.floor(N * DARK)];
    for (let i = 0; i < N; i++) {
      const p = (((i / N - t / LAP) % 1) + 1) % 1 * TONES.length, a = TONES[Math.floor(p) % TONES.length], b = TONES[(Math.floor(p) + 1) % TONES.length], f = soft(p % 1);
      for (let j = 0; j < 3; j++) T[i * 4 + j] = a[j] + (b[j] - a[j]) * f;
      T[i * 4 + 3] = 205 * (.1 + .9 * soft(clamp((L[i] - floor) / ((top - floor) * .8))));
    }
    const o = im.data;
    for (let i = 0; i < spots.length; i += 3) {
      const at = spots[i], k = spots[i + 1];
      o[at] = T[k]; o[at + 1] = T[k + 1]; o[at + 2] = T[k + 2]; o[at + 3] = T[k + 3] * spots[i + 2];
    }
    g.putImageData(im, 0, 0);
  }
  return { fit, frame };
}
