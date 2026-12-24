// The automatic tour, cut like a film: every shot is one soft camera movement, the picture dissolves from shot to shot. The shots are in project.py.
import { SHOTS } from './plan.js';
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
