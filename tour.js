// The automatic tour, cut like a film: every shot is one soft camera movement, the picture dissolves from shot to shot.
// Each stop: seconds to get here, camera x y z, direction (0 = lagoon, 90 = right, 180 = street), tilt, lens; metres and degrees.
export const SHOTS = [
  [[0, -36, -45, 30, 38, -20, 44], [3.6, -26, -36, 23, 34, -18, 45], [3.2, -16.5, -28.5, 16.4, 28, -13, 47], [2.9, -7.6, -24.5, 10.4, 16, -8, 49], [2.9, -.8, -19.8, 5.8, 4, -1, 51],      // park, street, front of the villa
    [2.9, -.2, -15, 3.1, 0, 4, 54], [2.9, -.45, -9.2, 2.2, 0, 5, 58], [2.6, -.47, -4.6, 1.85, 0, 4, 62], [2.4, -.47, -1.2, 1.82, 0, 3, 66], [2.4, -.49, 1.4, 1.80, 0, 3, 72], [2.6, -.51, 2.75, 1.76, -4, 4, 78], [2.8, -.42, 3.7, 1.74, -10, 5, 80]],   // through the gate and the door into the entrance hall
  [[0, -.22, 2.90, 1.80, -20, 16, 80], [3.2, -.20, 2.84, 2.5, -22, 15, 80], [3.2, -.18, 2.80, 3.3, -24, 11, 80]],                                 // up beside the golden ribbons
  [[0, 1.25, 4.45, 1.62, 60, -4, 78], [3.8, 2.2, 4.42, 1.60, 48, -4, 77], [3.6, 3.1, 4.55, 1.58, 28, -4, 76]],                               // living room, onyx and fire
  [[0, 5.6, 5.95, 1.62, -128, -5, 78], [3.6, 4.4, 6.05, 1.62, -146, -5, 78], [3.6, 3.2, 6.0, 1.62, -164, -5, 78]],                           // living room, seats and window
  [[0, -1.2, 6.9, 1.70, 4, -2, 78], [3.4, -1.15, 8.2, 1.70, 2, -2, 78], [3.2, -1.0, 9.5, 1.70, 30, -2, 78], [3.2, -.2, 10.33, 1.68, 78, 0, 78], [3.2, 1.2, 10.33, 1.68, 84, 2, 78]],      // along the hall into the dining room
  [[0, 1.7, 8.55, 1.66, 36, 1, 78], [3.6, 2.2, 8.30, 1.68, 26, 3, 78], [3.6, 3.2, 8.25, 1.70, 12, 4, 78]],                                    // dining room under the copper ceiling
  [[0, -2.9, 9.7, 1.68, -80, -3, 78], [3.6, -2.95, 10.4, 1.64, -92, -2, 77], [3.6, -3.55, 11.95, 1.66, -116, -3, 78]],                          // kitchen
  [[0, -1.2, 6.5, 1.75, -90, 6, 76], [2.4, -2.5, 6.5, 1.85, -90, 8, 76], [2.8, -4.2, 6.42, 2.75, -88, 8, 77], [2.8, -5.9, 6.5, 3.65, -60, 4, 80], [2.6, -6.45, 7.3, 3.85, 20, 4, 80], [2.4, -5.9, 7.72, 3.95, 80, 6, 78], [2.8, -4.2, 7.76, 4.95, 90, 5, 76], [2.8, -2.6, 7.72, 5.72, 88, -1, 76], [2.6, -1.35, 7.9, 5.78, 48, -3, 77], [2.8, -.95, 9.0, 5.78, 14, -4, 78], [3, -.92, 9.7, 5.76, 9, -5, 78]],      // up the stairs into the lounge
  [[0, 3.0, 3.0, 5.72, 26, -5, 74], [3.6, 3.7, 3.15, 5.70, 12, -5, 74], [3.6, 4.7, 3.35, 5.70, -6, -5, 74]],                                  // bedroom
  [[0, 2.3, 8.86, 5.76, 89, -4, 78], [3.2, 3.0, 8.55, 5.76, 86, -5, 78], [3, 3.7, 8.36, 5.76, 80, -6, 78]],                                 // dressing room
  [[0, 2.85, 10.95, 5.72, 36, -5, 80], [3.4, 3.4, 11.4, 5.72, 26, -6, 80], [3.4, 4.0, 11.6, 5.72, 10, -6, 80]],                              // bathroom
  [[0, 8.8, 1.2, 2.0, 8, -1, 63], [3, 8.9, 5.2, 1.95, 20, -4, 62], [2.6, 9.4, 9.8, 1.9, 40, -4, 62], [2.4, 11, 13.6, 1.8, 48, -5, 62], [2.4, 14, 16.6, 1.65, 30, -4, 61], [2.6, 18.4, 17.4, 1.65, -18, 0, 60],      // garden and pool
    [2.6, 22.4, 16.8, 2.2, -66, 4, 59], [2.9, 24.2, 15.8, 4.6, -92, -5, 57], [2.9, 23.4, 15.6, 8.2, -84, -14, 55], [3.2, 19, 18.2, 11.4, -50, -13, 54], [3.2, 13.6, 24.6, 12.4, -14, -9, 53], [3.2, 9.4, 33.5, 12, 6, -6, 52],
    [3.2, 7.4, 43, 9.4, 16, -4, 52], [3.2, 9, 51.6, 5, 32, 0, 52], [3.2, 13, 58.2, 2.9, 50, 2, 52], [2.9, 15.4, 61.8, 2.6, 96, 2, 52], [2.9, 14.2, 63, 2.8, 146, 2, 51], [2.9, 11.4, 60, 3.4, 182, 2, 50],              // lagoon, and back to the villas
    [3.2, 9, 54, 5.6, 188, 0, 50], [3.2, 7.2, 46.4, 9, 186, -4, 49], [3.6, 3.4, 38.4, 13, 178, -9, 48], [3.6, -5.4, 32, 17, 162, -15, 48], [3.6, -16.4, 25.4, 19.6, 136, -19, 48], [3.6, -23.6, 13.6, 20, 102, -20, 48], [3.6, -22.6, 0, 19.2, 66, -19, 50],
    [3.2, -16.6, -6.6, 17.6, 40, -14, 53], [3.2, -10.6, -2.6, 16.2, 22, -11, 56], [2.9, -6.8, 3.4, 15.2, 12, -10, 59], [2.9, -4.6, 9, 13.8, 7, -5, 60], [2.9, -3.2, 13.6, 12.9, 5, -2, 60], [3.4, -2.2, 19.6, 13.6, 5, -3, 57], [3.4, -1.6, 25, 14.6, 4, -5, 55]]];     // roof terrace and its view

// The stops of one shot become a path with even, soft movement: a curve through them in time, then smoothed.
export const course = (S, rate = 20, soft = .8) => {
  const T = []; let t = 0; for (const s of S) T.push(t += s[0]); const m = S.length - 1, n = Math.round(t * rate) + 1, R = Math.round(soft * rate * 2.5), e = 2;                       // e: the movement goes on in a straight line beyond both ends
  const val = (i, k) => i < 0 ? 2 * S[0][k] - S[Math.min(-i, m)][k] : i > m ? 2 * S[m][k] - S[Math.max(2 * m - i, 0)][k] : S[i][k], tim = i => i < 0 ? 2 * T[0] - T[Math.min(-i, m)] : i > m ? 2 * T[m] - T[Math.max(2 * m - i, 0)] : T[i], N = n + 2 * R, raw = new Float64Array(N * 6);
  for (let q = 0; q < N; q++) {
    const u = (q - R) / rate; let i = -e; while (i < m + e - 1 && u >= tim(i + 1)) i++; const h = tim(i + 1) - tim(i) || 1, f = (u - tim(i)) / h, a = f * f, b = a * f;
    for (let k = 1; k < 7; k++) { const p0 = val(i, k), p1 = val(i + 1, k), v0 = (p1 - val(i - 1, k)) / (tim(i + 1) - tim(i - 1) || 1) * h, v1 = (val(i + 2, k) - p0) / (tim(i + 2) - tim(i) || 1) * h; raw[q * 6 + k - 1] = (2 * b - 3 * a + 1) * p0 + (b - 2 * a + f) * v0 + (3 * a - 2 * b) * p1 + (b - a) * v1; }
  }
  const out = new Float32Array(n * 6), w = []; let sum = 0; for (let j = -R; j <= R; j++) { const g = Math.exp(-.5 * (j / (soft * rate)) ** 2); w.push(g); sum += g; }
  for (let q = 0; q < n; q++) for (let k = 0; k < 6; k++) { let s = 0; for (let j = 0; j <= 2 * R; j++) s += w[j] * raw[(q + j) * 6 + k]; out[q * 6 + k] = s / sum * (k === 3 || k === 4 ? Math.PI / 180 : 1); }
  return { n, rate, secs: (n - 1) / rate, out, at(u) { const x = Math.min(Math.max(u, 0), (n - 1) / rate) * rate, i = Math.min(Math.floor(x), n - 2), f = x - i, o = []; for (let k = 0; k < 6; k++) o.push(out[i * 6 + k] + (out[i * 6 + 6 + k] - out[i * 6 + k]) * f); return o; } };      // x y z, turn, tilt (radians), lens at any second
};
export const film = (list = SHOTS) => { const c = list.map(s => course(s)), from = []; let t = 0; for (const q of c) { from.push(t); t += q.secs; } return { shots: c, from, secs: t, shot(u) { u = (u % t + t) % t; let i = c.length - 1; while (from[i] > u) i--; return i; }, at(u) { u = (u % t + t) % t; const i = this.shot(u); return c[i].at(u - from[i]); } }; };
