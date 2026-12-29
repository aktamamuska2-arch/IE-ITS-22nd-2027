/**
 * Pure, framework-free mathematical, statistical, and physical evaluation engine
 * for Statistical World (6 topics) and Physics World (10 topics).
 * Every formula avoids UI dependencies and supports deterministic unit testing.
 */

export const STEFAN_BOLTZMANN = 5.670374419e-8; // W / (m^2 * K^4)
export const GRAVITATIONAL_CONSTANT = 6.6743e-11; // N * m^2 / kg^2

// ============================================================================
// SECTION 1: STATISTICAL WORLD PURE EVALUATORS
// ============================================================================

export function factorial(n: number): number {
  const k = Math.floor(n);
  if (k < 0) return 0;
  let res = 1;
  for (let i = 2; i <= k; i++) res *= i;
  return res;
}

export function combination(n: number, r: number): number {
  const nn = Math.floor(n);
  const rr = Math.floor(r);
  if (rr < 0 || rr > nn || nn < 0) return 0;
  const k = Math.min(rr, nn - rr);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (nn - k + i)) / i;
  }
  return Math.round(res);
}

export function permutation(n: number, r: number): number {
  const nn = Math.floor(n);
  const rr = Math.floor(r);
  if (rr < 0 || rr > nn || nn < 0) return 0;
  let res = 1;
  for (let i = 0; i < rr; i++) res *= nn - i;
  return res;
}

export function permWithRepetition(n: number, r: number): number {
  if (n < 0 || r < 0) return 0;
  return Math.pow(n, r);
}

export function permCircular(n: number): number {
  if (n <= 0) return 0;
  return factorial(n - 1);
}

export function permMultiset(counts: number[]): number {
  const valid = counts.map((c) => Math.max(0, Math.floor(c)));
  const total = valid.reduce((a, b) => a + b, 0);
  if (total === 0) return 1;
  let denom = 1;
  for (const c of valid) denom *= factorial(c);
  return Math.round(factorial(total) / denom);
}

export function combWithRepetition(n: number, r: number): number {
  if (n <= 0 || r < 0) return 0;
  return combination(n + r - 1, r);
}

export interface PieSliceMetric {
  label: string;
  count: number;
  proportion: number;
  percent: number;
  angleDeg: number;
}

export function pieChartMetrics(items: { label: string; count: number }[]): {
  total: number;
  slices: PieSliceMetric[];
} {
  const total = items.reduce((s, it) => s + Math.max(0, it.count), 0);
  if (total <= 0) {
    return {
      total: 0,
      slices: items.map((it) => ({
        label: it.label,
        count: 0,
        proportion: 0,
        percent: 0,
        angleDeg: 0,
      })),
    };
  }
  return {
    total,
    slices: items.map((it) => {
      const c = Math.max(0, it.count);
      const proportion = c / total;
      return {
        label: it.label,
        count: c,
        proportion,
        percent: proportion * 100,
        angleDeg: proportion * 360,
      };
    }),
  };
}

export type MeasurementScale = 'nominal' | 'ordinal' | 'interval' | 'ratio';

export interface ScaleCapability {
  scale: MeasurementScale;
  allowedOperations: ('classify' | 'order' | 'difference' | 'ratio')[];
  allowedStats: ('mode' | 'median' | 'mean' | 'cv_ratio')[];
  hasTrueZero: boolean;
  constantInterval: boolean;
}

export function measurementScaleCapabilities(scale: MeasurementScale): ScaleCapability {
  switch (scale) {
    case 'nominal':
      return {
        scale,
        allowedOperations: ['classify'],
        allowedStats: ['mode'],
        hasTrueZero: false,
        constantInterval: false,
      };
    case 'ordinal':
      return {
        scale,
        allowedOperations: ['classify', 'order'],
        allowedStats: ['mode', 'median'],
        hasTrueZero: false,
        constantInterval: false,
      };
    case 'interval':
      return {
        scale,
        allowedOperations: ['classify', 'order', 'difference'],
        allowedStats: ['mode', 'median', 'mean'],
        hasTrueZero: false,
        constantInterval: true,
      };
    case 'ratio':
      return {
        scale,
        allowedOperations: ['classify', 'order', 'difference', 'ratio'],
        allowedStats: ['mode', 'median', 'mean', 'cv_ratio'],
        hasTrueZero: true,
        constantInterval: true,
      };
  }
}

export function createSeededRng(seed: number): () => number {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface StratumAllocationInput {
  name: string;
  populationSize: number;
}

export interface StratumAllocationResult {
  name: string;
  populationSize: number;
  exactQuota: number;
  allocatedSample: number;
}

export function proportionalStrataAllocation(
  strata: StratumAllocationInput[],
  totalSampleSize: number
): { totalPopulation: number; totalSample: number; allocations: StratumAllocationResult[] } {
  const cleanStrata = strata.map((s) => ({
    name: s.name,
    populationSize: Math.max(0, Math.floor(s.populationSize)),
  }));
  const N = cleanStrata.reduce((acc, s) => acc + s.populationSize, 0);
  const n = Math.max(0, Math.min(N, Math.floor(totalSampleSize)));
  if (N === 0 || n === 0) {
    return {
      totalPopulation: N,
      totalSample: 0,
      allocations: cleanStrata.map((s) => ({
        name: s.name,
        populationSize: s.populationSize,
        exactQuota: 0,
        allocatedSample: 0,
      })),
    };
  }

  const raw = cleanStrata.map((s) => (s.populationSize / N) * n);
  const floors = raw.map((r) => Math.floor(r));
  let remainder = n - floors.reduce((a, b) => a + b, 0);
  const order = raw
    .map((r, idx) => ({ idx, frac: r - floors[idx] }))
    .sort((a, b) => b.frac - a.frac);

  for (let i = 0; i < order.length && remainder > 0; i++) {
    const idx = order[i].idx;
    if (floors[idx] < cleanStrata[idx].populationSize) {
      floors[idx] += 1;
      remainder -= 1;
    }
  }

  return {
    totalPopulation: N,
    totalSample: n,
    allocations: cleanStrata.map((s, idx) => ({
      name: s.name,
      populationSize: s.populationSize,
      exactQuota: raw[idx],
      allocatedSample: floors[idx],
    })),
  };
}

export type ProbabilitySamplingMethod = 'srs' | 'systematic' | 'stratified' | 'cluster';

export interface PopulationUnit {
  id: number;
  stratum: number;
  cluster: number;
  value: number;
  inFrame: boolean;
}

export interface SamplingSimulationResult {
  method: ProbabilitySamplingMethod;
  populationMean: number;
  sampleMean: number;
  samplingError: number;
  selectedIds: number[];
  systematicStepK?: number;
  systematicStart?: number;
  selectedClusters?: number[];
  strataBreakdown?: number[];
  excludedFromFrameCount: number;
}

export function simulateProbabilitySampling(params: {
  population: PopulationUnit[];
  method: ProbabilitySamplingMethod;
  sampleSize: number;
  clustersToPick?: number;
  seed: number;
  respectCoverageFrame?: boolean;
}): SamplingSimulationResult {
  const {
    population,
    method,
    sampleSize,
    clustersToPick = 2,
    seed,
    respectCoverageFrame = false,
  } = params;
  const rng = createSeededRng(seed);
  const popMean =
    population.length > 0
      ? population.reduce((s, u) => s + u.value, 0) / population.length
      : 0;
  const frameUnits = respectCoverageFrame
    ? population.filter((u) => u.inFrame)
    : population;
  const excludedFromFrameCount = population.length - frameUnits.length;

  let selected: PopulationUnit[] = [];
  let systematicStepK: number | undefined;
  let systematicStart: number | undefined;
  let selectedClusters: number[] | undefined;
  let strataBreakdown: number[] | undefined;

  const targetN = Math.max(1, Math.min(frameUnits.length, Math.floor(sampleSize)));

  if (frameUnits.length > 0) {
    if (method === 'srs') {
      const pool = [...frameUnits];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      selected = pool.slice(0, targetN);
    } else if (method === 'systematic') {
      const k = Math.max(1, Math.floor(frameUnits.length / targetN));
      const startIdx = Math.floor(rng() * k);
      systematicStepK = k;
      systematicStart = startIdx + 1;
      for (let idx = startIdx; idx < frameUnits.length && selected.length < targetN; idx += k) {
        selected.push(frameUnits[idx]);
      }
    } else if (method === 'stratified') {
      const strataMap = new Map<number, PopulationUnit[]>();
      for (const u of frameUnits) {
        const arr = strataMap.get(u.stratum) ?? [];
        arr.push(u);
        strataMap.set(u.stratum, arr);
      }
      const stratumKeys = Array.from(strataMap.keys()).sort((a, b) => a - b);
      const alloc = proportionalStrataAllocation(
        stratumKeys.map((k) => ({
          name: `Strata ${k + 1}`,
          populationSize: strataMap.get(k)!.length,
        })),
        targetN
      );
      strataBreakdown = alloc.allocations.map((a) => a.allocatedSample);
      stratumKeys.forEach((key, idx) => {
        const pool = [...strataMap.get(key)!];
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        selected.push(...pool.slice(0, alloc.allocations[idx].allocatedSample));
      });
    } else if (method === 'cluster') {
      const clusterIds = Array.from(new Set(frameUnits.map((u) => u.cluster))).sort((a, b) => a - b);
      const pool = [...clusterIds];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const pickC = Math.max(1, Math.min(pool.length, Math.floor(clustersToPick)));
      selectedClusters = pool.slice(0, pickC).sort((a, b) => a - b);
      const clusterSet = new Set(selectedClusters);
      selected = frameUnits.filter((u) => clusterSet.has(u.cluster));
    }
  }

  const sampleMean =
    selected.length > 0
      ? selected.reduce((s, u) => s + u.value, 0) / selected.length
      : 0;

  return {
    method,
    populationMean: popMean,
    sampleMean,
    samplingError: Math.abs(sampleMean - popMean),
    selectedIds: selected.map((u) => u.id),
    systematicStepK,
    systematicStart,
    selectedClusters,
    strataBreakdown,
    excludedFromFrameCount,
  };
}

/**
 * Exact Guidebook IE 101 (hlm. 134) quartile convention:
 * - pos = i * (n + 1) / 4
 * - If fractional part is exactly 0.5 -> average two adjacent values
 * - Otherwise round pos to nearest integer (1-indexed)
 */
export function quartileGuidebook(sortedValues: number[], quarter: 1 | 2 | 3): number {
  const n = sortedValues.length;
  if (n === 0) return 0;
  if (n === 1) return sortedValues[0];
  const pos = (quarter * (n + 1)) / 4;
  const frac = pos - Math.floor(pos);
  if (Math.abs(frac - 0.5) < 1e-9) {
    const lo = Math.max(0, Math.floor(pos) - 1);
    const hi = Math.min(n - 1, Math.ceil(pos) - 1);
    return (sortedValues[lo] + sortedValues[hi]) / 2;
  }
  const idx = Math.max(0, Math.min(n - 1, Math.round(pos) - 1));
  return sortedValues[idx];
}

export function quartileLinearInterpolated(sortedValues: number[], quarter: 1 | 2 | 3): number {
  const n = sortedValues.length;
  if (n === 0) return 0;
  if (n === 1) return sortedValues[0];
  const pos = (quarter * (n + 1)) / 4;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  const frac = pos - lo;
  const loIdx = Math.max(0, Math.min(n - 1, lo - 1));
  const hiIdx = Math.max(0, Math.min(n - 1, hi - 1));
  return sortedValues[loIdx] + frac * (sortedValues[hiIdx] - sortedValues[loIdx]);
}

export type OutlierClassification = 'normal' | 'suspect' | 'highly_suspect';

export interface OutlierPointReport {
  value: number;
  zScore: number | null;
  zOutlier: boolean;
  boxClass: OutlierClassification;
}

export interface FullDescriptiveStats {
  count: number;
  sorted: number[];
  min: number;
  max: number;
  range: number;
  mean: number;
  median: number;
  modes: number[];
  sampleVariance: number | null;
  sampleStdDev: number | null;
  popVariance: number;
  popStdDev: number;
  q1: number;
  q2: number;
  q3: number;
  iqr: number;
  innerLowerFence: number;
  innerUpperFence: number;
  outerLowerFence: number;
  outerUpperFence: number;
  pearsonModeSkewness: number | null;
  pearsonMedianSkewness: number | null;
  shapeLabel: 'left_skewed' | 'symmetric' | 'right_skewed';
  points: OutlierPointReport[];
}

export function descriptiveStatsFull(values: number[]): FullDescriptiveStats {
  if (values.length === 0) {
    return {
      count: 0,
      sorted: [],
      min: 0,
      max: 0,
      range: 0,
      mean: 0,
      median: 0,
      modes: [],
      sampleVariance: null,
      sampleStdDev: null,
      popVariance: 0,
      popStdDev: 0,
      q1: 0,
      q2: 0,
      q3: 0,
      iqr: 0,
      innerLowerFence: 0,
      innerUpperFence: 0,
      outerLowerFence: 0,
      outerUpperFence: 0,
      pearsonModeSkewness: null,
      pearsonMedianSkewness: null,
      shapeLabel: 'symmetric',
      points: [],
    };
  }

  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  const mean = sorted.reduce((a, b) => a + b, 0) / n;
  const q1 = quartileGuidebook(sorted, 1);
  const q2 =
    n % 2 === 1
      ? sorted[(n - 1) / 2]
      : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const q3 = quartileGuidebook(sorted, 3);
  const iqr = q3 - q1;

  const freqMap = new Map<number, number>();
  for (const v of sorted) freqMap.set(v, (freqMap.get(v) ?? 0) + 1);
  const maxFreq = Math.max(...Array.from(freqMap.values()));
  const modes =
    maxFreq > 1
      ? Array.from(freqMap.entries())
          .filter(([, f]) => f === maxFreq)
          .map(([v]) => v)
      : [];

  const sumSq = sorted.reduce((acc, v) => acc + (v - mean) * (v - mean), 0);
  const popVariance = sumSq / n;
  const popStdDev = Math.sqrt(popVariance);
  const sampleVariance = n > 1 ? sumSq / (n - 1) : null;
  const sampleStdDev = sampleVariance !== null ? Math.sqrt(sampleVariance) : null;

  const innerLowerFence = q1 - 1.5 * iqr;
  const innerUpperFence = q3 + 1.5 * iqr;
  const outerLowerFence = q1 - 3 * iqr;
  const outerUpperFence = q3 + 3 * iqr;

  const pearsonModeSkewness =
    modes.length === 1 && sampleStdDev && sampleStdDev > 0
      ? (mean - modes[0]) / sampleStdDev
      : null;
  const pearsonMedianSkewness =
    sampleStdDev && sampleStdDev > 0 ? (3 * (mean - q2)) / sampleStdDev : null;

  const skewRef = pearsonModeSkewness ?? pearsonMedianSkewness ?? 0;
  const shapeLabel =
    Math.abs(mean - q2) < 1e-6 && (modes.length !== 1 || Math.abs(mean - modes[0]) < 1e-6)
      ? 'symmetric'
      : skewRef < -0.05
      ? 'left_skewed'
      : skewRef > 0.05
      ? 'right_skewed'
      : 'symmetric';

  const points: OutlierPointReport[] = sorted.map((value) => {
    const zScore =
      sampleStdDev && sampleStdDev > 0 ? (value - mean) / sampleStdDev : null;
    const zOutlier = zScore !== null && Math.abs(zScore) > 3;
    let boxClass: OutlierClassification = 'normal';
    if (value < outerLowerFence || value > outerUpperFence) {
      boxClass = 'highly_suspect';
    } else if (value < innerLowerFence || value > innerUpperFence) {
      boxClass = 'suspect';
    }
    return { value, zScore, zOutlier, boxClass };
  });

  return {
    count: n,
    sorted,
    min: sorted[0],
    max: sorted[n - 1],
    range: sorted[n - 1] - sorted[0],
    mean,
    median: q2,
    modes,
    sampleVariance,
    sampleStdDev,
    popVariance,
    popStdDev,
    q1,
    q2,
    q3,
    iqr,
    innerLowerFence,
    innerUpperFence,
    outerLowerFence,
    outerUpperFence,
    pearsonModeSkewness,
    pearsonMedianSkewness,
    shapeLabel,
    points,
  };
}

export interface GroupedClassInput {
  lower: number;
  upper: number;
  freq: number;
}

export interface GroupedStatsResult {
  totalFreq: number;
  mean: number;
  median: number;
  mode: number | null;
  sampleVariance: number | null;
  sampleStdDev: number | null;
  popVariance: number;
  popStdDev: number;
  sumFm: number;
  sumFm2: number;
}

export function groupedDescriptiveStats(classes: GroupedClassInput[]): GroupedStatsResult {
  const clean = classes.map((c) => ({ ...c, freq: Math.max(0, c.freq) }));
  const n = clean.reduce((s, c) => s + c.freq, 0);
  if (n === 0 || clean.length === 0) {
    return {
      totalFreq: 0,
      mean: 0,
      median: 0,
      mode: null,
      sampleVariance: null,
      sampleStdDev: null,
      popVariance: 0,
      popStdDev: 0,
      sumFm: 0,
      sumFm2: 0,
    };
  }

  let sumFm = 0;
  let sumFm2 = 0;
  const cumFreqs: number[] = [];
  let running = 0;
  for (const c of clean) {
    const m = (c.lower + c.upper) / 2;
    sumFm += c.freq * m;
    sumFm2 += c.freq * m * m;
    running += c.freq;
    cumFreqs.push(running);
  }
  const mean = sumFm / n;
  const popVariance = Math.max(0, sumFm2 / n - mean * mean);
  const popStdDev = Math.sqrt(popVariance);
  const sampleVariance =
    n > 1 ? Math.max(0, (sumFm2 - (sumFm * sumFm) / n) / (n - 1)) : null;
  const sampleStdDev = sampleVariance !== null ? Math.sqrt(sampleVariance) : null;

  // Median class
  const half = n / 2;
  let medIdx = cumFreqs.findIndex((cf) => cf >= half);
  if (medIdx < 0) medIdx = clean.length - 1;
  const prevCum = medIdx > 0 ? cumFreqs[medIdx - 1] : 0;
  const medClass = clean[medIdx];
  const medWidth = medClass.upper - medClass.lower;
  const median =
    medClass.freq > 0
      ? medClass.lower + ((half - prevCum) / medClass.freq) * medWidth
      : (medClass.lower + medClass.upper) / 2;

  // Modal class
  let modalIdx = 0;
  for (let i = 1; i < clean.length; i++) {
    if (clean[i].freq > clean[modalIdx].freq) modalIdx = i;
  }
  const modClass = clean[modalIdx];
  const d1 = modClass.freq - (modalIdx > 0 ? clean[modalIdx - 1].freq : 0);
  const d2 = modClass.freq - (modalIdx < clean.length - 1 ? clean[modalIdx + 1].freq : 0);
  const modWidth = modClass.upper - modClass.lower;
  const mode =
    d1 + d2 > 0 ? modClass.lower + (d1 / (d1 + d2)) * modWidth : null;

  return {
    totalFreq: n,
    mean,
    median,
    mode,
    sampleVariance,
    sampleStdDev,
    popVariance,
    popStdDev,
    sumFm,
    sumFm2,
  };
}

export function compoundProbabilityBounds(pA: number, pB: number): {
  minIntersection: number;
  maxIntersection: number;
} {
  const a = Math.max(0, Math.min(1, pA));
  const b = Math.max(0, Math.min(1, pB));
  return {
    minIntersection: Math.max(0, a + b - 1),
    maxIntersection: Math.min(a, b),
  };
}

export interface CompoundProbabilityResult {
  pA: number;
  pB: number;
  pAandB: number;
  minIntersection: number;
  maxIntersection: number;
  pAorB: number;
  pAGivenB: number | null;
  pBGivenA: number | null;
  isMutuallyExclusive: boolean;
  isIndependent: boolean;
  contingency: {
    aAndB: number;
    aAndNotB: number;
    notAAndB: number;
    notAAndNotB: number;
  };
}

export function compoundProbabilityMetrics(
  pA: number,
  pB: number,
  pAandBRaw: number
): CompoundProbabilityResult {
  const a = Math.max(0, Math.min(1, pA));
  const b = Math.max(0, Math.min(1, pB));
  const { minIntersection, maxIntersection } = compoundProbabilityBounds(a, b);
  const pAandB = Math.max(minIntersection, Math.min(maxIntersection, pAandBRaw));
  const pAorB = Math.max(0, Math.min(1, a + b - pAandB));
  const pAGivenB = b > 1e-9 ? pAandB / b : null;
  const pBGivenA = a > 1e-9 ? pAandB / a : null;
  const isMutuallyExclusive = pAandB <= 1e-6;
  const isIndependent = Math.abs(pAandB - a * b) <= 1e-4;

  const aAndNotB = Math.max(0, a - pAandB);
  const notAAndB = Math.max(0, b - pAandB);
  const notAAndNotB = Math.max(0, 1 - a - b + pAandB);

  return {
    pA: a,
    pB: b,
    pAandB,
    minIntersection,
    maxIntersection,
    pAorB,
    pAGivenB,
    pBGivenA,
    isMutuallyExclusive,
    isIndependent,
    contingency: {
      aAndB: pAandB,
      aAndNotB,
      notAAndB,
      notAAndNotB,
    },
  };
}

// ---------- Probability Distributions (Discrete PMF & Continuous PDF/CDF) ----------

export function bernoulliPMF(k: 0 | 1, p: number): number {
  const clamped = Math.max(0, Math.min(1, p));
  return k === 1 ? clamped : 1 - clamped;
}

export function binomialPMF(n: number, k: number, p: number): number {
  if (k < 0 || k > n || n < 0) return 0;
  const clamped = Math.max(0, Math.min(1, p));
  return combination(n, k) * Math.pow(clamped, k) * Math.pow(1 - clamped, n - k);
}

export function multinomialPMF(counts: number[], probs: number[]): number {
  if (counts.length !== probs.length || counts.length === 0) return 0;
  const n = counts.reduce((a, b) => a + Math.floor(b), 0);
  const probSum = probs.reduce((a, b) => a + b, 0);
  if (Math.abs(probSum - 1) > 1e-4) return 0;
  let coeff = factorial(n);
  let term = 1;
  for (let i = 0; i < counts.length; i++) {
    const xi = Math.floor(counts[i]);
    if (xi < 0) return 0;
    coeff /= factorial(xi);
    term *= Math.pow(probs[i], xi);
  }
  return coeff * term;
}

/**
 * Guidebook definition (hlm. 146):
 * Y = total trials needed to observe r fixed successes (Y >= r).
 * P(Y = y) = C(y - 1, r - 1) * p^r * (1 - p)^(y - r)
 */
export function negativeBinomialPMF(trialsY: number, successesR: number, p: number): number {
  const y = Math.floor(trialsY);
  const r = Math.floor(successesR);
  if (r <= 0 || y < r) return 0;
  const clamped = Math.max(0, Math.min(1, p));
  return combination(y - 1, r - 1) * Math.pow(clamped, r) * Math.pow(1 - clamped, y - r);
}

/**
 * Guidebook definition: Geometric is Negative Binomial with r = 1
 * Y = trial number of the first success (Y >= 1).
 */
export function geometricPMF(trialsY: number, p: number): number {
  return negativeBinomialPMF(trialsY, 1, p);
}

export function hypergeometricPMF(
  popN: number,
  successInPopK: number,
  sampleN: number,
  successInSampleX: number
): number {
  const N = Math.floor(popN);
  const K = Math.floor(successInPopK);
  const n = Math.floor(sampleN);
  const x = Math.floor(successInSampleX);
  if (N <= 0 || K < 0 || K > N || n < 0 || n > N) return 0;
  if (x < Math.max(0, n - (N - K)) || x > Math.min(n, K)) return 0;
  const denom = combination(N, n);
  if (denom === 0) return 0;
  return (combination(K, x) * combination(N - K, n - x)) / denom;
}

export function poissonPMF(lambdaRate: number, k: number, segmentsT = 1): number {
  const kk = Math.floor(k);
  const mu = lambdaRate * segmentsT;
  if (kk < 0 || mu < 0) return 0;
  if (mu === 0) return kk === 0 ? 1 : 0;
  return (Math.pow(mu, kk) * Math.exp(-mu)) / factorial(kk);
}

export function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalPDF(x: number, mu: number, sigma: number): number {
  if (sigma <= 0) return 0;
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

export function normalCDF(x: number, mu: number, sigma: number): number {
  if (sigma <= 0) return x >= mu ? 1 : 0;
  return 0.5 * (1 + erfApprox((x - mu) / (sigma * Math.SQRT2)));
}

export function uniformPDF(x: number, a: number, b: number): number {
  if (b <= a) return 0;
  return x >= a && x <= b ? 1 / (b - a) : 0;
}

export function uniformCDF(x: number, a: number, b: number): number {
  if (b <= a) return 0;
  if (x <= a) return 0;
  if (x >= b) return 1;
  return (x - a) / (b - a);
}

export function exponentialPDF(x: number, lambda: number): number {
  if (lambda <= 0 || x < 0) return 0;
  return lambda * Math.exp(-lambda * x);
}

export function exponentialCDF(x: number, lambda: number): number {
  if (lambda <= 0 || x <= 0) return 0;
  return 1 - Math.exp(-lambda * x);
}

export function logGamma(z: number): number {
  const p = [
    676.5203681218851,
    -1259.1392167224028,
    771.3234287776531,
    -176.6150291621406,
    12.507343278686905,
    -0.13857109526572012,
    9.984369578019572e-6,
    1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const zm = z - 1;
  let x = 0.9999999999998099;
  for (let i = 0; i < p.length; i++) x += p[i] / (zm + i + 1);
  const t = zm + p.length - 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm + 0.5) * Math.log(t) - t + Math.log(x);
}

/**
 * Gamma PDF using rate parameter beta > 0 (or scale theta = 1 / beta):
 * f(x) = (beta^alpha / Gamma(alpha)) * x^(alpha - 1) * e^(-beta * x)
 */
export function gammaPDF(x: number, alpha: number, rateBeta: number): number {
  if (alpha <= 0 || rateBeta <= 0 || x <= 0) return 0;
  const logVal =
    alpha * Math.log(rateBeta) -
    logGamma(alpha) +
    (alpha - 1) * Math.log(x) -
    rateBeta * x;
  return Math.exp(logVal);
}

export function betaPDF(x: number, alpha: number, beta: number): number {
  if (alpha <= 0 || beta <= 0 || x <= 0 || x >= 1) return 0;
  const logB = logGamma(alpha) + logGamma(beta) - logGamma(alpha + beta);
  const logVal = (alpha - 1) * Math.log(x) + (beta - 1) * Math.log(1 - x) - logB;
  return Math.exp(logVal);
}

export function weibullPDF(x: number, shapeK: number, scaleLambda: number): number {
  if (shapeK <= 0 || scaleLambda <= 0 || x < 0) return 0;
  if (x === 0) return shapeK === 1 ? 1 / scaleLambda : shapeK > 1 ? 0 : Infinity;
  const ratio = x / scaleLambda;
  return (shapeK / scaleLambda) * Math.pow(ratio, shapeK - 1) * Math.exp(-Math.pow(ratio, shapeK));
}

export function weibullCDF(x: number, shapeK: number, scaleLambda: number): number {
  if (shapeK <= 0 || scaleLambda <= 0 || x <= 0) return 0;
  return 1 - Math.exp(-Math.pow(x / scaleLambda, shapeK));
}

export function integrateSimpsons(
  fn: (x: number) => number,
  a: number,
  b: number,
  steps = 200
): number {
  if (b <= a) return 0;
  const n = steps % 2 === 0 ? steps : steps + 1;
  const h = (b - a) / n;
  let sum = fn(a) + fn(b);
  for (let i = 1; i < n; i++) {
    const val = fn(a + i * h);
    sum += (i % 2 === 0 ? 2 : 4) * (Number.isFinite(val) ? val : 0);
  }
  return (h / 3) * sum;
}

// ============================================================================
// SECTION 2: PHYSICS WORLD PURE EVALUATORS (STRICT SI UNITS)
// ============================================================================

export function kinematics1D(x0: number, v0: number, a: number, t: number): {
  position: number;
  displacement: number;
  velocity: number;
  acceleration: number;
  distanceTraveled: number;
  turnedAround: boolean;
  turnTime: number | null;
} {
  const tt = Math.max(0, t);
  const displacement = v0 * tt + 0.5 * a * tt * tt;
  const position = x0 + displacement;
  const velocity = v0 + a * tt;

  let distanceTraveled = Math.abs(displacement);
  let turnedAround = false;
  let turnTime: number | null = null;

  if (Math.abs(a) > 1e-12 && v0 * a < 0) {
    const tTurn = -v0 / a;
    if (tTurn > 0 && tTurn < tt) {
      turnedAround = true;
      turnTime = tTurn;
      const dispToTurn = v0 * tTurn + 0.5 * a * tTurn * tTurn;
      const dispFromTurn = displacement - dispToTurn;
      distanceTraveled = Math.abs(dispToTurn) + Math.abs(dispFromTurn);
    }
  }

  return {
    position,
    displacement,
    velocity,
    acceleration: a,
    distanceTraveled,
    turnedAround,
    turnTime,
  };
}

export function projectileMetrics(
  v0: number,
  angleDeg: number,
  g = 9.8,
  y0 = 0
): {
  vx: number;
  vy0: number;
  timeOfFlight: number;
  maxHeight: number;
  range: number;
} {
  const rad = (angleDeg * Math.PI) / 180;
  const vx = v0 * Math.cos(rad);
  const vy0 = v0 * Math.sin(rad);
  const disc = vy0 * vy0 + 2 * g * y0;
  const timeOfFlight = g > 0 && disc >= 0 ? (vy0 + Math.sqrt(disc)) / g : 0;
  const maxHeight = g > 0 ? y0 + Math.max(0, vy0) ** 2 / (2 * g) : y0;
  const range = vx * timeOfFlight;
  return { vx, vy0, timeOfFlight, maxHeight, range };
}

export interface FrictionMotionResult {
  normalForce: number;
  maxStaticFriction: number;
  kineticFriction: number;
  actualFriction: number;
  regime: 'static' | 'kinetic';
  netForce: number;
  acceleration: number;
}

export function horizontalFrictionSolver(
  massKg: number,
  appliedForceN: number,
  muS: number,
  muK: number,
  g = 9.8
): FrictionMotionResult {
  const m = Math.max(0.01, massKg);
  const N = m * g;
  const maxStaticFriction = Math.max(0, muS) * N;
  const kineticFriction = Math.max(0, Math.min(muS, muK)) * N;
  const absF = Math.abs(appliedForceN);

  if (absF <= maxStaticFriction + 1e-9) {
    return {
      normalForce: N,
      maxStaticFriction,
      kineticFriction,
      actualFriction: absF,
      regime: 'static',
      netForce: 0,
      acceleration: 0,
    };
  }

  const sign = appliedForceN >= 0 ? 1 : -1;
  const netMag = absF - kineticFriction;
  const netForce = sign * netMag;
  return {
    normalForce: N,
    maxStaticFriction,
    kineticFriction,
    actualFriction: kineticFriction,
    regime: 'kinetic',
    netForce,
    acceleration: netForce / m,
  };
}

export function inclinePlaneSolver(
  massKg: number,
  angleDeg: number,
  muS: number,
  muK: number,
  g = 9.8
): FrictionMotionResult & { gravityParallel: number } {
  const m = Math.max(0.01, massKg);
  const rad = (angleDeg * Math.PI) / 180;
  const N = m * g * Math.cos(rad);
  const gravityParallel = m * g * Math.sin(rad);
  const maxStaticFriction = Math.max(0, muS) * N;
  const kineticFriction = Math.max(0, Math.min(muS, muK)) * N;

  if (gravityParallel <= maxStaticFriction + 1e-9) {
    return {
      normalForce: N,
      gravityParallel,
      maxStaticFriction,
      kineticFriction,
      actualFriction: gravityParallel,
      regime: 'static',
      netForce: 0,
      acceleration: 0,
    };
  }

  const netForce = gravityParallel - kineticFriction;
  return {
    normalForce: N,
    gravityParallel,
    maxStaticFriction,
    kineticFriction,
    actualFriction: kineticFriction,
    regime: 'kinetic',
    netForce,
    acceleration: netForce / m,
  };
}

export function gravitationalForce(
  m1Kg: number,
  m2Kg: number,
  distanceM: number
): { forceN: number; fieldAtRFromM1: number } {
  if (distanceM <= 0) return { forceN: 0, fieldAtRFromM1: 0 };
  const r2 = distanceM * distanceM;
  return {
    forceN: (GRAVITATIONAL_CONSTANT * m1Kg * m2Kg) / r2,
    fieldAtRFromM1: (GRAVITATIONAL_CONSTANT * m1Kg) / r2,
  };
}

export function workByForce(
  forceN: number,
  displacementM: number,
  angleDeg: number
): number {
  return forceN * displacementM * Math.cos((angleDeg * Math.PI) / 180);
}

export function workEnergyConservation(params: {
  massKg: number;
  h0M: number;
  v0Ms: number;
  h1M: number;
  frictionLossJ?: number;
  g?: number;
}): {
  ep0: number;
  ek0: number;
  em0: number;
  ep1: number;
  ek1: number;
  em1: number;
  v1: number;
  canReachHeight: boolean;
} {
  const { massKg, h0M, v0Ms, h1M, frictionLossJ = 0, g = 9.8 } = params;
  const ep0 = massKg * g * h0M;
  const ek0 = 0.5 * massKg * v0Ms * v0Ms;
  const em0 = ep0 + ek0;
  const em1 = Math.max(0, em0 - Math.max(0, frictionLossJ));
  const ep1 = massKg * g * h1M;
  const canReachHeight = em1 >= ep1 - 1e-9;
  const ek1 = Math.max(0, em1 - ep1);
  const v1 = massKg > 0 ? Math.sqrt((2 * ek1) / massKg) : 0;
  return { ep0, ek0, em0, ep1, ek1, em1, v1, canReachHeight };
}

export function hydrostaticPressure(
  p0Pa: number,
  rhoKgM3: number,
  depthM: number,
  g = 9.8
): { gaugePressurePa: number; absolutePressurePa: number } {
  const gaugePressurePa = rhoKgM3 * g * Math.max(0, depthM);
  return { gaugePressurePa, absolutePressurePa: p0Pa + gaugePressurePa };
}

export function pascalHydraulic(
  f1N: number,
  area1M2: number,
  area2M2: number
): { force2N: number; mechanicalAdvantage: number } {
  if (area1M2 <= 0) return { force2N: 0, mechanicalAdvantage: 0 };
  const ma = area2M2 / area1M2;
  return { force2N: f1N * ma, mechanicalAdvantage: ma };
}

export function archimedesBuoyancy(
  rhoObj: number,
  volumeM3: number,
  rhoFluid: number,
  g = 9.8
): {
  weightN: number;
  maxBuoyantN: number;
  submergedFraction: number;
  actualBuoyantN: number;
  apparentWeightN: number;
  state: 'float' | 'neutral' | 'sink';
} {
  const weightN = rhoObj * volumeM3 * g;
  const maxBuoyantN = rhoFluid * volumeM3 * g;
  const submergedFraction = rhoFluid > 0 ? Math.min(1, Math.max(0, rhoObj / rhoFluid)) : 1;
  const state =
    Math.abs(rhoObj - rhoFluid) < 1e-6
      ? 'neutral'
      : rhoObj < rhoFluid
      ? 'float'
      : 'sink';
  const actualBuoyantN = state === 'float' ? weightN : maxBuoyantN;
  const apparentWeightN = Math.max(0, weightN - actualBuoyantN);
  return {
    weightN,
    maxBuoyantN,
    submergedFraction,
    actualBuoyantN,
    apparentWeightN,
    state,
  };
}

export function bernoulliContinuity(params: {
  d1M: number;
  d2M: number;
  v1Ms: number;
  p1Pa: number;
  h1M: number;
  h2M: number;
  rhoKgM3: number;
  g?: number;
}): {
  area1: number;
  area2: number;
  flowRateQ: number;
  v2Ms: number;
  p2Pa: number;
  bernoulliConst1: number;
  bernoulliConst2: number;
} {
  const { d1M, d2M, v1Ms, p1Pa, h1M, h2M, rhoKgM3, g = 9.8 } = params;
  const area1 = Math.PI * Math.pow(d1M / 2, 2);
  const area2 = Math.PI * Math.pow(d2M / 2, 2);
  const flowRateQ = area1 * v1Ms;
  const v2Ms = area2 > 0 ? flowRateQ / area2 : 0;
  const p2Pa =
    p1Pa + 0.5 * rhoKgM3 * (v1Ms * v1Ms - v2Ms * v2Ms) + rhoKgM3 * g * (h1M - h2M);
  const bernoulliConst1 = p1Pa + 0.5 * rhoKgM3 * v1Ms * v1Ms + rhoKgM3 * g * h1M;
  const bernoulliConst2 = p2Pa + 0.5 * rhoKgM3 * v2Ms * v2Ms + rhoKgM3 * g * h2M;
  return {
    area1,
    area2,
    flowRateQ,
    v2Ms,
    p2Pa,
    bernoulliConst1,
    bernoulliConst2,
  };
}

export type InertiaShape =
  | 'point'
  | 'solid_cylinder'
  | 'hollow_cylinder'
  | 'solid_sphere'
  | 'rod_center'
  | 'rod_end';

export function momentOfInertia(
  shape: InertiaShape,
  massKg: number,
  sizeM: number
): number {
  const m = Math.max(0, massKg);
  const r2 = sizeM * sizeM;
  switch (shape) {
    case 'point':
    case 'hollow_cylinder':
      return m * r2;
    case 'solid_cylinder':
      return 0.5 * m * r2;
    case 'solid_sphere':
      return 0.4 * m * r2;
    case 'rod_center':
      return (1 / 12) * m * r2;
    case 'rod_end':
      return (1 / 3) * m * r2;
  }
}

export function torqueAndRotation(params: {
  radiusM: number;
  forceN: number;
  angleDeg: number;
  inertiaKgM2: number;
  omegaRadS?: number;
}): {
  torqueNm: number;
  angularAccelRadS2: number;
  rotationalKE: number;
  angularMomentum: number;
} {
  const { radiusM, forceN, angleDeg, inertiaKgM2, omegaRadS = 0 } = params;
  const torqueNm = radiusM * forceN * Math.sin((angleDeg * Math.PI) / 180);
  const angularAccelRadS2 = inertiaKgM2 > 0 ? torqueNm / inertiaKgM2 : 0;
  return {
    torqueNm,
    angularAccelRadS2,
    rotationalKE: 0.5 * inertiaKgM2 * omegaRadS * omegaRadS,
    angularMomentum: inertiaKgM2 * omegaRadS,
  };
}

export function leverEquilibriumCheck(
  leftMassKg: number,
  leftDistM: number,
  rightMassKg: number,
  rightDistM: number,
  supportForceN?: number,
  g = 9.8
): {
  tauCCW: number;
  tauCW: number;
  netTorque: number;
  netForceY: number;
  requiredSupportN: number;
  isRotationalEq: boolean;
  isTranslationalEq: boolean;
  isFullEq: boolean;
} {
  const tauCCW = leftMassKg * g * leftDistM;
  const tauCW = rightMassKg * g * rightDistM;
  const netTorque = tauCCW - tauCW;
  const requiredSupportN = (leftMassKg + rightMassKg) * g;
  const actualSupport = supportForceN ?? requiredSupportN;
  const netForceY = actualSupport - requiredSupportN;
  const isRotationalEq = Math.abs(netTorque) < 1e-4;
  const isTranslationalEq = Math.abs(netForceY) < 1e-4;
  return {
    tauCCW,
    tauCW,
    netTorque,
    netForceY,
    requiredSupportN,
    isRotationalEq,
    isTranslationalEq,
    isFullEq: isRotationalEq && isTranslationalEq,
  };
}

export function waveBasicMetrics(
  wavelengthM: number,
  freqHz: number
): { speedMs: number; periodS: number; omegaRadS: number; waveNumberK: number } {
  return {
    speedMs: wavelengthM * freqHz,
    periodS: freqHz > 0 ? 1 / freqHz : 0,
    omegaRadS: 2 * Math.PI * freqHz,
    waveNumberK: wavelengthM > 0 ? (2 * Math.PI) / wavelengthM : 0,
  };
}

export function standingWaveString(
  lengthM: number,
  tensionN: number,
  linearDensityKgM: number,
  harmonicN: number
): {
  waveSpeedMs: number;
  wavelengthM: number;
  frequencyHz: number;
  nodes: number;
  antinodes: number;
} {
  const n = Math.max(1, Math.floor(harmonicN));
  const waveSpeedMs = linearDensityKgM > 0 ? Math.sqrt(tensionN / linearDensityKgM) : 0;
  const wavelengthM = (2 * lengthM) / n;
  const frequencyHz = lengthM > 0 ? (n * waveSpeedMs) / (2 * lengthM) : 0;
  return {
    waveSpeedMs,
    wavelengthM,
    frequencyHz,
    nodes: n + 1,
    antinodes: n,
  };
}

export function soundDecibel(intensityWPerM2: number, i0 = 1e-12): number {
  if (intensityWPerM2 <= 0 || i0 <= 0) return 0;
  return 10 * Math.log10(intensityWPerM2 / i0);
}

export function dopplerFrequency(params: {
  fSourceHz: number;
  vSoundMs: number;
  vObserverMs: number;
  vSourceMs: number;
  observerApproaching: boolean;
  sourceApproaching: boolean;
}): number {
  const { fSourceHz, vSoundMs, vObserverMs, vSourceMs, observerApproaching, sourceApproaching } =
    params;
  const num = observerApproaching ? vSoundMs + vObserverMs : vSoundMs - vObserverMs;
  const den = sourceApproaching ? vSoundMs - vSourceMs : vSoundMs + vSourceMs;
  if (den <= 0) return 0;
  return fSourceHz * (num / den);
}

export function waterHeatingCurve(
  massKg: number,
  heatAddedKJ: number
): { tempC: number; phase: 'Es' | 'Melebur (Es+Air)' | 'Air' | 'Menguap (Air+Uap)' | 'Uap' } {
  const m = Math.max(0.01, massKg);
  const cIce = 2.1; // kJ/(kg.C)
  const lMelt = 334; // kJ/kg
  const cWater = 4.186; // kJ/(kg.C)
  const lBoil = 2260; // kJ/kg
  const cSteam = 2.01; // kJ/(kg.C)

  const q1 = m * cIce * 20; // -20 -> 0
  const q2 = q1 + m * lMelt;
  const q3 = q2 + m * cWater * 100; // 0 -> 100
  const q4 = q3 + m * lBoil;

  const q = Math.max(0, heatAddedKJ);
  if (q <= q1) {
    return { tempC: -20 + q / (m * cIce), phase: 'Es' };
  }
  if (q <= q2) {
    return { tempC: 0, phase: 'Melebur (Es+Air)' };
  }
  if (q <= q3) {
    return { tempC: (q - q2) / (m * cWater), phase: 'Air' };
  }
  if (q <= q4) {
    return { tempC: 100, phase: 'Menguap (Air+Uap)' };
  }
  return { tempC: 100 + (q - q4) / (m * cSteam), phase: 'Uap' };
}

export function blackCalorimetryEquilibrium(params: {
  m1Kg: number;
  c1JPerKgK: number;
  t1C: number;
  m2Kg: number;
  c2JPerKgK: number;
  t2C: number;
}): { tEqC: number; heatTransferredJ: number } {
  const { m1Kg, c1JPerKgK, t1C, m2Kg, c2JPerKgK, t2C } = params;
  const cap1 = m1Kg * c1JPerKgK;
  const cap2 = m2Kg * c2JPerKgK;
  if (cap1 + cap2 <= 0) return { tEqC: 0, heatTransferredJ: 0 };
  const tEqC = (cap1 * t1C + cap2 * t2C) / (cap1 + cap2);
  const heatTransferredJ = Math.abs(cap1 * (tEqC - t1C));
  return { tEqC, heatTransferredJ };
}

export function conductionRateW(
  kWPerMK: number,
  areaM2: number,
  deltaTK: number,
  thicknessM: number
): number {
  if (thicknessM <= 0) return 0;
  return (kWPerMK * areaM2 * deltaTK) / thicknessM;
}

export function convectionRateW(
  hWPerM2K: number,
  areaM2: number,
  deltaTK: number
): number {
  return hWPerM2K * areaM2 * deltaTK;
}

export function radiationNetRateW(
  emissivity: number,
  areaM2: number,
  tempHotK: number,
  tempEnvK: number
): number {
  const e = Math.max(0, Math.min(1, emissivity));
  return e * STEFAN_BOLTZMANN * areaM2 * (Math.pow(tempHotK, 4) - Math.pow(tempEnvK, 4));
}

export type CircuitTopology = 'single' | 'series' | 'parallel' | 'mixed';

export interface CircuitResult {
  topology: CircuitTopology;
  voltageV: number;
  rEqOhm: number;
  totalCurrentA: number;
  i1A: number;
  i2A: number;
  i3A: number;
  v1V: number;
  v2V: number;
  v3V: number;
  totalPowerW: number;
  powerCheckSumW: number;
}

export function dcCircuitSolver(
  topology: CircuitTopology,
  voltageV: number,
  r1Ohm: number,
  r2Ohm: number,
  r3Ohm = 4
): CircuitResult {
  const r1 = Math.max(0.1, r1Ohm);
  const r2 = Math.max(0.1, r2Ohm);
  const r3 = Math.max(0.1, r3Ohm);

  if (topology === 'single') {
    const i1 = voltageV / r1;
    return {
      topology,
      voltageV,
      rEqOhm: r1,
      totalCurrentA: i1,
      i1A: i1,
      i2A: 0,
      i3A: 0,
      v1V: voltageV,
      v2V: 0,
      v3V: 0,
      totalPowerW: voltageV * i1,
      powerCheckSumW: i1 * i1 * r1,
    };
  }

  if (topology === 'series') {
    const rEq = r1 + r2;
    const iTot = voltageV / rEq;
    const v1 = iTot * r1;
    const v2 = iTot * r2;
    return {
      topology,
      voltageV,
      rEqOhm: rEq,
      totalCurrentA: iTot,
      i1A: iTot,
      i2A: iTot,
      i3A: 0,
      v1V: v1,
      v2V: v2,
      v3V: 0,
      totalPowerW: voltageV * iTot,
      powerCheckSumW: v1 * iTot + v2 * iTot,
    };
  }

  if (topology === 'parallel') {
    const rEq = (r1 * r2) / (r1 + r2);
    const i1 = voltageV / r1;
    const i2 = voltageV / r2;
    const iTot = i1 + i2;
    return {
      topology,
      voltageV,
      rEqOhm: rEq,
      totalCurrentA: iTot,
      i1A: i1,
      i2A: i2,
      i3A: 0,
      v1V: voltageV,
      v2V: voltageV,
      v3V: 0,
      totalPowerW: voltageV * iTot,
      powerCheckSumW: voltageV * i1 + voltageV * i2,
    };
  }

  // mixed: R1 in series with (R2 || R3)
  const r23 = (r2 * r3) / (r2 + r3);
  const rEq = r1 + r23;
  const iTot = voltageV / rEq;
  const v1 = iTot * r1;
  const v23 = voltageV - v1;
  const i2 = v23 / r2;
  const i3 = v23 / r3;
  return {
    topology,
    voltageV,
    rEqOhm: rEq,
    totalCurrentA: iTot,
    i1A: iTot,
    i2A: i2,
    i3A: i3,
    v1V: v1,
    v2V: v23,
    v3V: v23,
    totalPowerW: voltageV * iTot,
    powerCheckSumW: v1 * iTot + v23 * i2 + v23 * i3,
  };
}

export function magneticFluxWb(bTesla: number, areaM2: number, angleDeg: number): number {
  return bTesla * areaM2 * Math.cos((angleDeg * Math.PI) / 180);
}

export function faradayInducedEmf(
  turnsN: number,
  fluxInitialWb: number,
  fluxFinalWb: number,
  deltaTS: number
): number {
  if (deltaTS <= 0) return 0;
  const emf = -turnsN * ((fluxFinalWb - fluxInitialWb) / deltaTS);
  return emf === 0 ? 0 : emf;
}

export function acGeneratorMetrics(
  turnsN: number,
  bTesla: number,
  areaM2: number,
  omegaRadS: number,
  tS: number
): { maxEmfV: number; emfAtTV: number; fluxAtTWb: number } {
  const maxEmfV = turnsN * bTesla * areaM2 * omegaRadS;
  const theta = omegaRadS * tS;
  return {
    maxEmfV,
    emfAtTV: maxEmfV * Math.sin(theta),
    fluxAtTWb: bTesla * areaM2 * Math.cos(theta),
  };
}

export function idealTransformer(
  vpV: number,
  npTurns: number,
  nsTurns: number,
  ipA: number
): { vsV: number; isA: number; powerW: number; kind: 'step_up' | 'step_down' | 'isolation' } {
  if (npTurns <= 0 || nsTurns <= 0) {
    return { vsV: 0, isA: 0, powerW: 0, kind: 'isolation' };
  }
  const vsV = vpV * (nsTurns / npTurns);
  const isA = ipA * (npTurns / nsTurns);
  const kind = nsTurns > npTurns ? 'step_up' : nsTurns < npTurns ? 'step_down' : 'isolation';
  return { vsV, isA, powerW: vpV * ipA, kind };
}

export function impulseTriangle(
  fPeakN: number,
  durationS: number
): { impulseNs: number; avgForceN: number } {
  const dt = Math.max(0, durationS);
  const impulseNs = 0.5 * fPeakN * dt;
  const avgForceN = dt > 0 ? impulseNs / dt : 0;
  return { impulseNs, avgForceN };
}

export function collision1D(params: {
  m1Kg: number;
  v1Ms: number;
  m2Kg: number;
  v2Ms: number;
  restitutionE: number;
}): {
  v1AfterMs: number;
  v2AfterMs: number;
  pBeforeKgMs: number;
  pAfterKgMs: number;
  keBeforeJ: number;
  keAfterJ: number;
  keLostJ: number;
  impulseOn1Ns: number;
  impulseOn2Ns: number;
  collisionType: 'elastic' | 'partial_inelastic' | 'perfectly_inelastic';
} {
  const m1 = Math.max(0.05, params.m1Kg);
  const m2 = Math.max(0.05, params.m2Kg);
  const { v1Ms, v2Ms } = params;
  const e = Math.max(0, Math.min(1, params.restitutionE));

  const pBeforeKgMs = m1 * v1Ms + m2 * v2Ms;
  const v1AfterMs = (pBeforeKgMs + m2 * e * (v2Ms - v1Ms)) / (m1 + m2);
  const v2AfterMs = (pBeforeKgMs + m1 * e * (v1Ms - v2Ms)) / (m1 + m2);
  const pAfterKgMs = m1 * v1AfterMs + m2 * v2AfterMs;

  const keBeforeJ = 0.5 * m1 * v1Ms * v1Ms + 0.5 * m2 * v2Ms * v2Ms;
  const keAfterJ = 0.5 * m1 * v1AfterMs * v1AfterMs + 0.5 * m2 * v2AfterMs * v2AfterMs;
  const keLostJ = keBeforeJ - keAfterJ;

  const impulseOn1Ns = m1 * (v1AfterMs - v1Ms);
  const impulseOn2Ns = m2 * (v2AfterMs - v2Ms);

  const collisionType =
    e >= 0.999 ? 'elastic' : e <= 0.001 ? 'perfectly_inelastic' : 'partial_inelastic';

  return {
    v1AfterMs,
    v2AfterMs,
    pBeforeKgMs,
    pAfterKgMs,
    keBeforeJ,
    keAfterJ,
    keLostJ,
    impulseOn1Ns,
    impulseOn2Ns,
    collisionType,
  };
}
