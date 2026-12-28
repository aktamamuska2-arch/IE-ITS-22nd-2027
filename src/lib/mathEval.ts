/**
 * Pure scientific computation helpers for visualizations and unit tests.
 */

export function solveQuadratic(a: number, b: number, c: number) {
  const safeA = Math.abs(a) < 1e-6 ? 0.001 : a;
  const discriminant = b * b - 4 * safeA * c;
  const vertexX = -b / (2 * safeA);
  const vertexY = safeA * vertexX * vertexX + b * vertexX + c;
  let roots: number[] = [];
  if (Math.abs(discriminant) < 1e-9) {
    roots = [vertexX];
  } else if (discriminant > 0) {
    const sqrtD = Math.sqrt(discriminant);
    const r1 = (-b - sqrtD) / (2 * safeA);
    const r2 = (-b + sqrtD) / (2 * safeA);
    roots = r1 < r2 ? [r1, r2] : [r2, r1];
  }
  return { discriminant, vertexX, vertexY, roots };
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
