/**
 * Pure scientific computation helpers for visualizations and unit tests.
 */

export interface QuadraticResult {
  isLinear: boolean;
  discriminant: number | null;
  vertexX: number | null;
  vertexY: number | null;
  roots: number[];
  axisOfSymmetry: number | null;
  opensUp: boolean | null;
}

export function solveQuadratic(a: number, b: number, c: number): QuadraticResult {
  if (Math.abs(a) < 1e-9) {
    // True linear equation: bx + c = 0
    if (Math.abs(b) < 1e-9) {
      return {
        isLinear: true,
        discriminant: null,
        vertexX: null,
        vertexY: null,
        roots: [],
        axisOfSymmetry: null,
        opensUp: null,
      };
    }
    return {
      isLinear: true,
      discriminant: null,
      vertexX: null,
      vertexY: null,
      roots: [-c / b],
      axisOfSymmetry: null,
      opensUp: null,
    };
  }
  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  let roots: number[] = [];
  if (Math.abs(discriminant) < 1e-9) {
    roots = [vertexX];
  } else if (discriminant > 0) {
    const sqrtD = Math.sqrt(discriminant);
    const r1 = (-b - sqrtD) / (2 * a);
    const r2 = (-b + sqrtD) / (2 * a);
    roots = r1 < r2 ? [r1, r2] : [r2, r1];
  }
  return {
    isLinear: false,
    discriminant,
    vertexX,
    vertexY,
    roots,
    axisOfSymmetry: vertexX,
    opensUp: a > 0,
  };
}

export type AbsOperator = '=' | '<' | '<=' | '>' | '>=';

export interface AbsSolution {
  kind: 'empty' | 'all' | 'points' | 'interval' | 'union';
  center?: number;
  left?: number;
  right?: number;
  inclusive: boolean;
  label: string;
}

/**
 * Solves |ax + b| (op) k for real x.
 */
export function solveAbsoluteLinear(
  a: number,
  b: number,
  k: number,
  op: AbsOperator
): AbsSolution {
  if (Math.abs(a) < 1e-9) {
    const lhs = Math.abs(b);
    const ok =
      (op === '=' && Math.abs(lhs - k) < 1e-9) ||
      (op === '<' && lhs < k) ||
      (op === '<=' && lhs <= k) ||
      (op === '>' && lhs > k) ||
      (op === '>=' && lhs >= k);
    return {
      kind: ok ? 'all' : 'empty',
      inclusive: op === '<=' || op === '>=' || op === '=',
      label: ok ? 'Semua bilangan real (x ∈ ℝ)' : 'Himpunan kosong (∅)',
    };
  }
  const inclusive = op === '<=' || op === '>=' || op === '=';
  const center = -b / a;

  if (k < 0) {
    if (op === '>' || op === '>=') {
      return { kind: 'all', center, inclusive, label: 'Semua bilangan real (x ∈ ℝ)' };
    }
    return { kind: 'empty', center, inclusive, label: 'Tidak ada solusi real (∅)' };
  }

  const r1 = (-k - b) / a;
  const r2 = (k - b) / a;
  const left = Math.min(r1, r2);
  const right = Math.max(r1, r2);
  const fmt = (n: number) => Number(n.toFixed(2)).toString();

  if (Math.abs(k) < 1e-9) {
    if (op === '=') return { kind: 'points', center, left: center, right: center, inclusive: true, label: `x = ${fmt(center)}` };
    if (op === '<=') return { kind: 'points', center, left: center, right: center, inclusive: true, label: `x = ${fmt(center)}` };
    if (op === '<') return { kind: 'empty', center, inclusive: false, label: 'Himpunan kosong (∅)' };
    if (op === '>=') return { kind: 'all', center, inclusive: true, label: 'Semua bilangan real (x ∈ ℝ)' };
    return { kind: 'union', center, left: center, right: center, inclusive: false, label: `x ≠ ${fmt(center)}` };
  }

  if (op === '=') {
    return { kind: 'points', center, left, right, inclusive: true, label: `x = ${fmt(left)} atau x = ${fmt(right)}` };
  }
  if (op === '<' || op === '<=') {
    const sym = op === '<' ? '<' : '≤';
    return { kind: 'interval', center, left, right, inclusive, label: `${fmt(left)} ${sym} x ${sym} ${fmt(right)}` };
  }
  const sym = op === '>' ? '>' : '≥';
  const lSym = op === '>' ? '<' : '≤';
  return { kind: 'union', center, left, right, inclusive, label: `x ${lSym} ${fmt(left)} atau x ${sym} ${fmt(right)}` };
}

export type Mat2x2 = [[number, number], [number, number]];

export function matrixAdd2x2(A: Mat2x2, B: Mat2x2): Mat2x2 {
  return [
    [A[0][0] + B[0][0], A[0][1] + B[0][1]],
    [A[1][0] + B[1][0], A[1][1] + B[1][1]],
  ];
}

export function matrixSub2x2(A: Mat2x2, B: Mat2x2): Mat2x2 {
  return [
    [A[0][0] - B[0][0], A[0][1] - B[0][1]],
    [A[1][0] - B[1][0], A[1][1] - B[1][1]],
  ];
}

export function matrixScalar2x2(A: Mat2x2, k: number): Mat2x2 {
  return [
    [A[0][0] * k, A[0][1] * k],
    [A[1][0] * k, A[1][1] * k],
  ];
}

export function matrixMul2x2(A: Mat2x2, B: Mat2x2): Mat2x2 {
  return [
    [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
    [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]],
  ];
}

export function matrixDet2x2(A: Mat2x2): number {
  return A[0][0] * A[1][1] - A[0][1] * A[1][0];
}

export function matrixInverse2x2(A: Mat2x2): Mat2x2 | null {
  const det = matrixDet2x2(A);
  if (Math.abs(det) < 1e-9) return null;
  return [
    [A[1][1] / det, -A[0][1] / det],
    [-A[1][0] / det, A[0][0] / det],
  ];
}

export function solveLinear2x2(A: Mat2x2, rhs: [number, number]): [number, number] | null {
  const inv = matrixInverse2x2(A);
  if (!inv) return null;
  return [
    inv[0][0] * rhs[0] + inv[0][1] * rhs[1],
    inv[1][0] * rhs[0] + inv[1][1] * rhs[1],
  ];
}

export function evalLogBase(x: number, base: number): number | null {
  if (x <= 0 || base <= 0 || Math.abs(base - 1) < 1e-9) return null;
  return Math.log(x) / Math.log(base);
}

export function arithmeticTerm(a: number, d: number, n: number): number {
  return a + (n - 1) * d;
}

export function arithmeticSum(a: number, d: number, n: number): number {
  return (n / 2) * (2 * a + (n - 1) * d);
}

export function geometricTerm(a: number, r: number, n: number): number {
  return a * Math.pow(r, n - 1);
}

export function geometricSum(a: number, r: number, n: number): number {
  if (Math.abs(r - 1) < 1e-9) return a * n;
  return (a * (1 - Math.pow(r, n))) / (1 - r);
}

export function geometricInfiniteSum(a: number, r: number): number | null {
  if (Math.abs(r) >= 1) return null;
  return a / (1 - r);
}

export function evalPoly(coeffs: { a: number; b: number; c: number; d: number }, x: number): number {
  return coeffs.a * x * x * x + coeffs.b * x * x + coeffs.c * x + coeffs.d;
}

export function evalPolyDeriv(coeffs: { a: number; b: number; c: number }, x: number): number {
  return 3 * coeffs.a * x * x + 2 * coeffs.b * x + coeffs.c;
}

export function evalPolySecondDeriv(coeffs: { a: number; b: number }, x: number): number {
  return 6 * coeffs.a * x + 2 * coeffs.b;
}

export function syntheticDivideCubic(
  coeffs: { a: number; b: number; c: number; d: number },
  root: number
): { quotient: [number, number, number]; remainder: number } {
  const q0 = coeffs.a;
  const q1 = coeffs.b + q0 * root;
  const q2 = coeffs.c + q1 * root;
  const remainder = coeffs.d + q2 * root;
  return { quotient: [q0, q1, q2], remainder };
}

export function findCubicCriticalPoints(a: number, b: number, c: number) {
  const derivRoots = solveQuadratic(3 * a, 2 * b, c).roots;
  return derivRoots.map((x) => {
    const second = evalPolySecondDeriv({ a, b }, x);
    const kind: 'min' | 'max' | 'inflection' =
      Math.abs(second) < 1e-6 ? 'inflection' : second > 0 ? 'min' : 'max';
    return { x, secondDeriv: second, kind };
  });
}

export function transformPoint2D(
  p: [number, number],
  mode: 'translate' | 'reflect_x' | 'reflect_y' | 'reflect_yx' | 'rotate_90' | 'rotate_angle' | 'dilate',
  params: { dx?: number; dy?: number; k?: number; angleDeg?: number } = {}
): [number, number] {
  const [x, y] = p;
  switch (mode) {
    case 'translate':
      return [x + (params.dx ?? 0), y + (params.dy ?? 0)];
    case 'reflect_x':
      return [x, -y];
    case 'reflect_y':
      return [-x, y];
    case 'reflect_yx':
      return [y, x];
    case 'rotate_90':
      return [-y, x];
    case 'rotate_angle': {
      const rad = ((params.angleDeg ?? 0) * Math.PI) / 180;
      return [x * Math.cos(rad) - y * Math.sin(rad), x * Math.sin(rad) + y * Math.cos(rad)];
    }
    case 'dilate': {
      const k = params.k ?? 1;
      return [x * k, y * k];
    }
  }
}

export function vectorMetrics(u: [number, number], v: [number, number]) {
  const sum: [number, number] = [u[0] + v[0], u[1] + v[1]];
  const diff: [number, number] = [u[0] - v[0], u[1] - v[1]];
  const dot = u[0] * v[0] + u[1] * v[1];
  const magU = Math.hypot(u[0], u[1]);
  const magV = Math.hypot(v[0], v[1]);
  const cosTheta = magU > 1e-9 && magV > 1e-9 ? Math.max(-1, Math.min(1, dot / (magU * magV))) : 1;
  const angleRad = Math.acos(cosTheta);
  const angleDeg = (angleRad * 180) / Math.PI;
  const projScalar = magV > 1e-9 ? dot / magV : 0;
  const projVector: [number, number] =
    magV > 1e-9 ? [(dot / (magV * magV)) * v[0], (dot / (magV * magV)) * v[1]] : [0, 0];
  return { sum, diff, dot, magU, magV, cosTheta, angleRad, angleDeg, projScalar, projVector };
}

export interface LinearConstraint {
  a: number;
  b: number;
  rhs: number;
  label?: string;
}

/**
 * Computes feasible polygon vertices for ax + by <= rhs, x >= 0, y >= 0
 * and finds the point maximizing Z = c1*x + c2*y.
 */
export function solveLinearProgram2D(
  constraints: LinearConstraint[],
  c1: number,
  c2: number,
  objective: 'max' | 'min' = 'max'
) {
  const all: { a: number; b: number; rhs: number }[] = [
    ...constraints,
    { a: -1, b: 0, rhs: 0 }, // x >= 0
    { a: 0, b: -1, rhs: 0 }, // y >= 0
  ];
  const pts: { x: number; y: number; z: number }[] = [];
  const eps = 1e-6;

  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      const det = all[i].a * all[j].b - all[j].a * all[i].b;
      if (Math.abs(det) < 1e-9) continue;
      const x = (all[i].rhs * all[j].b - all[j].rhs * all[i].b) / det;
      const y = (all[i].a * all[j].rhs - all[j].a * all[i].rhs) / det;
      if (x < -eps || y < -eps) continue;
      const feasible = all.every((con) => con.a * x + con.b * y <= con.rhs + eps);
      if (!feasible) continue;
      const cx = Math.abs(x) < eps ? 0 : x;
      const cy = Math.abs(y) < eps ? 0 : y;
      if (!pts.some((p) => Math.abs(p.x - cx) < 1e-4 && Math.abs(p.y - cy) < 1e-4)) {
        pts.push({ x: cx, y: cy, z: c1 * cx + c2 * cy });
      }
    }
  }

  // Sort counterclockwise around centroid for SVG polygon drawing
  if (pts.length >= 3) {
    const mx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
    const my = pts.reduce((s, p) => s + p.y, 0) / pts.length;
    pts.sort((p1, p2) => Math.atan2(p1.y - my, p1.x - mx) - Math.atan2(p2.y - my, p2.x - mx));
  }

  const optimal =
    pts.length > 0
      ? pts.reduce((best, p) => (objective === 'max' ? (p.z > best.z ? p : best) : p.z < best.z ? p : best))
      : null;

  return { vertices: pts, optimal };
}

export function trigMetrics(deg: number) {
  const norm = ((deg % 360) + 360) % 360;
  const rad = (deg * Math.PI) / 180;
  const sin = Math.sin(rad);
  const cos = Math.cos(rad);
  const tan = Math.abs(cos) < 1e-6 ? null : sin / cos;
  const quadrant =
    norm === 0 || norm === 90 || norm === 180 || norm === 270
      ? 'Sumbu Koordinat'
      : norm < 90
      ? 'Kuadran I (+, +)'
      : norm < 180
      ? 'Kuadran II (-, +)'
      : norm < 270
      ? 'Kuadran III (-, -)'
      : 'Kuadran IV (+, -)';
  return { normDeg: norm, rad, sin, cos, tan, quadrant };
}

export function solidGeometryMetrics(
  shape: 'cylinder' | 'cone' | 'sphere' | 'box',
  rOrL: number,
  hOrW: number,
  depth: number = 4
) {
  const pi = Math.PI;
  if (shape === 'cylinder') {
    const volume = pi * rOrL * rOrL * hOrW;
    const surfaceArea = 2 * pi * rOrL * (rOrL + hOrW);
    return { volume, surfaceArea, slantHeight: null as number | null };
  }
  if (shape === 'cone') {
    const slantHeight = Math.hypot(rOrL, hOrW);
    const volume = (1 / 3) * pi * rOrL * rOrL * hOrW;
    const surfaceArea = pi * rOrL * (rOrL + slantHeight);
    return { volume, surfaceArea, slantHeight };
  }
  if (shape === 'sphere') {
    const volume = (4 / 3) * pi * Math.pow(rOrL, 3);
    const surfaceArea = 4 * pi * rOrL * rOrL;
    return { volume, surfaceArea, slantHeight: null as number | null };
  }
  const volume = rOrL * hOrW * depth;
  const surfaceArea = 2 * (rOrL * hOrW + rOrL * depth + hOrW * depth);
  const spaceDiag = Math.sqrt(rOrL * rOrL + hOrW * hOrW + depth * depth);
  return { volume, surfaceArea, slantHeight: spaceDiag };
}

export function riemannSum(
  fn: (x: number) => number,
  a: number,
  b: number,
  n: number,
  mode: 'left' | 'right' | 'midpoint' = 'midpoint'
): number {
  const safeN = Math.max(1, Math.floor(n));
  const dx = (b - a) / safeN;
  let total = 0;
  for (let i = 0; i < safeN; i++) {
    let x = a + i * dx;
    if (mode === 'right') x = a + (i + 1) * dx;
    else if (mode === 'midpoint') x = a + (i + 0.5) * dx;
    total += fn(x) * dx;
  }
  return total;
}

/**
 * Exact definite integral of f(x) = a*x^2 + b*x + c from lower to upper.
 */
export function exactIntegralQuadratic(
  a: number,
  b: number,
  c: number,
  lower: number,
  upper: number
): number {
  const F = (x: number) => (a / 3) * x * x * x + (b / 2) * x * x + c * x;
  return F(upper) - F(lower);
}

export function compoundPercent(base: number, pct1: number, pct2: number) {
  const after1 = base * (1 + pct1 / 100);
  const after2 = after1 * (1 + pct2 / 100);
  const netPct = ((after2 - base) / base) * 100;
  return { after1, after2, netPct };
}

export function solveProportion(
  mode: 'direct' | 'inverse',
  x1: number,
  y1: number,
  x2: number
): number | null {
  if (Math.abs(x1) < 1e-9 || (mode === 'inverse' && Math.abs(x2) < 1e-9)) return null;
  return mode === 'direct' ? (y1 * x2) / x1 : (x1 * y1) / x2;
}

export function mixtureConcentration(vol1: number, pct1: number, vol2: number, pct2: number) {
  const totalVol = vol1 + vol2;
  if (totalVol <= 0) return { totalVol: 0, finalPct: 0, soluteTotal: 0 };
  const soluteTotal = vol1 * (pct1 / 100) + vol2 * (pct2 / 100);
  return { totalVol, finalPct: (soluteTotal / totalVol) * 100, soluteTotal };
}

export function factorial(n: number): number {
  if (n <= 1) return 1;
  let res = 1;
  for (let i = 2; i <= Math.floor(n); i++) res *= i;
  return res;
}

export function combination(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  return factorial(n) / (factorial(k) * factorial(n - k));
}

export function binomialPMF(n: number, k: number, p: number): number {
  const safeP = Math.max(0, Math.min(1, p));
  return combination(n, k) * Math.pow(safeP, k) * Math.pow(1 - safeP, n - k);
}

export function normalPDF(x: number, mu: number, sigma: number): number {
  const s = Math.max(0.05, sigma);
  const z = (x - mu) / s;
  return (1 / (s * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
}

export function descriptiveStats(values: number[]) {
  if (values.length === 0) {
    return { mean: 0, median: 0, min: 0, max: 0, q1: 0, q3: 0, variance: 0, stdDev: 0 };
  }
  const sorted = [...values].sort((x, y) => x - y);
  const n = sorted.length;
  const mean = sorted.reduce((a, b) => a + b, 0) / n;
  const medianOf = (arr: number[]) => {
    const m = Math.floor(arr.length / 2);
    return arr.length % 2 === 0 ? (arr[m - 1] + arr[m]) / 2 : arr[m];
  };
  const median = medianOf(sorted);
  const lower = sorted.slice(0, Math.floor(n / 2));
  const upper = sorted.slice(Math.ceil(n / 2));
  const q1 = lower.length > 0 ? medianOf(lower) : sorted[0];
  const q3 = upper.length > 0 ? medianOf(upper) : sorted[n - 1];
  const variance = sorted.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) / n;
  const stdDev = Math.sqrt(variance);
  return {
    mean,
    median,
    min: sorted[0],
    max: sorted[n - 1],
    q1,
    q3,
    variance,
    stdDev,
  };
}

export function supplyDemandEquilibrium(
  dIntercept: number,
  dSlope: number,
  sIntercept: number,
  sSlope: number
) {
  // Demand: P = dIntercept - dSlope * Q
  // Supply: P = sIntercept + sSlope * Q
  const denom = dSlope + sSlope;
  if (Math.abs(denom) < 1e-6) return { q: 0, p: 0 };
  const q = Math.max(0, (dIntercept - sIntercept) / denom);
  const p = Math.max(0, dIntercept - dSlope * q);
  return { q, p };
}

export function kinematicsPosition(x0: number, v0: number, a: number, t: number): number {
  return x0 + v0 * t + 0.5 * a * t * t;
}

export function kinematicsVelocity(v0: number, a: number, t: number): number {
  return v0 + a * t;
}

export function standardTimeIE(
  avgObservedSec: number,
  performanceRatingPct: number,
  allowancePct: number
): { normalTime: number; standardTime: number } {
  const normalTime = avgObservedSec * (performanceRatingPct / 100);
  const standardTime = normalTime * (1 + allowancePct / 100);
  return { normalTime, standardTime };
}
