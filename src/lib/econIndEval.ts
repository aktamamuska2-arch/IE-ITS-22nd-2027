import type { Difficulty } from '../types/academy';

// ============================================================
// ECONOMIC WORLD (PIE) — Pure Quantitative Evaluators
// ============================================================

export interface PPFStatusResult {
  yMaxAtX: number;
  status: 'efficient' | 'inefficient' | 'unattainable';
  opportunityCostNextUnitY: number;
  slackY: number;
}

/**
 * Concave Production Possibility Frontier: (x/xMax)^p + (y/yMax)^p = 1
 * Default p = 2 yields smooth increasing opportunity cost.
 */
export function ppfPointStatus(
  x: number,
  y: number,
  xMax: number,
  yMax: number,
  p = 2,
  tolerance = 0.04
): PPFStatusResult {
  const safeXMax = Math.max(1e-6, xMax);
  const safeYMax = Math.max(1e-6, yMax);
  const nx = Math.max(0, x) / safeXMax;
  const ny = Math.max(0, y) / safeYMax;
  const radial = Math.pow(nx, p) + Math.pow(ny, p);

  const clampedNx = Math.min(1, nx);
  const yOnCurve =
    clampedNx >= 1 ? 0 : safeYMax * Math.pow(Math.max(0, 1 - Math.pow(clampedNx, p)), 1 / p);

  // Numerical slope magnitude |dy/dx| for 1 additional unit of X
  const dx = Math.min(1, safeXMax * 0.02);
  const nextNx = Math.min(1, (Math.max(0, x) + dx) / safeXMax);
  const yNext =
    nextNx >= 1 ? 0 : safeYMax * Math.pow(Math.max(0, 1 - Math.pow(nextNx, p)), 1 / p);
  const oppCost = dx > 0 ? Math.max(0, (yOnCurve - yNext) / dx) : 0;

  let status: PPFStatusResult['status'];
  if (radial > 1 + tolerance || x > safeXMax + 1e-6 || y > safeYMax + 1e-6) {
    status = 'unattainable';
  } else if (Math.abs(radial - 1) <= tolerance) {
    status = 'efficient';
  } else {
    status = 'inefficient';
  }

  return {
    yMaxAtX: Number(yOnCurve.toFixed(2)),
    status,
    opportunityCostNextUnitY: Number(oppCost.toFixed(2)),
    slackY: Number((yOnCurve - y).toFixed(2)),
  };
}

export interface SupplyDemandResult {
  eqQ: number;
  eqP: number;
  qdAtPrice: number;
  qsAtPrice: number;
  gap: number;
  marketState: 'equilibrium' | 'surplus' | 'shortage';
  consumerSurplus: number;
  producerSurplus: number;
  totalWelfare: number;
}

/**
 * Linear Demand: P = dIntercept - dSlope * Q
 * Linear Supply: P = sIntercept + sSlope * Q
 */
export function supplyDemandMetrics(
  dIntercept: number,
  dSlope: number,
  sIntercept: number,
  sSlope: number,
  currentPrice?: number
): SupplyDemandResult {
  const safeDSlope = Math.max(0.01, dSlope);
  const safeSSlope = Math.max(0.01, sSlope);
  const eqQ = Math.max(0, (dIntercept - sIntercept) / (safeDSlope + safeSSlope));
  const eqP = Math.max(0, dIntercept - safeDSlope * eqQ);
  const testP = currentPrice ?? eqP;

  const qdAtPrice = Math.max(0, (dIntercept - testP) / safeDSlope);
  const qsAtPrice = Math.max(0, (testP - sIntercept) / safeSSlope);
  const gap = qsAtPrice - qdAtPrice;

  const marketState: SupplyDemandResult['marketState'] =
    Math.abs(gap) < 0.5 ? 'equilibrium' : gap > 0 ? 'surplus' : 'shortage';

  // At equilibrium, CS = 0.5 * eqQ * (dIntercept - eqP), PS = 0.5 * eqQ * (eqP - sIntercept)
  const consumerSurplus = Math.max(0, 0.5 * eqQ * (dIntercept - eqP));
  const producerSurplus = Math.max(0, 0.5 * eqQ * (eqP - sIntercept));

  return {
    eqQ: Number(eqQ.toFixed(2)),
    eqP: Number(eqP.toFixed(2)),
    qdAtPrice: Number(qdAtPrice.toFixed(2)),
    qsAtPrice: Number(qsAtPrice.toFixed(2)),
    gap: Number(gap.toFixed(2)),
    marketState,
    consumerSurplus: Number(consumerSurplus.toFixed(2)),
    producerSurplus: Number(producerSurplus.toFixed(2)),
    totalWelfare: Number((consumerSurplus + producerSurplus).toFixed(2)),
  };
}

export type ElasticityCategory =
  | 'perfectly_inelastic'
  | 'inelastic'
  | 'unit_elastic'
  | 'elastic'
  | 'perfectly_elastic';

export function classifyPriceElasticity(absEd: number): ElasticityCategory {
  if (!Number.isFinite(absEd)) return 'perfectly_elastic';
  if (absEd < 0.01) return 'perfectly_inelastic';
  if (Math.abs(absEd - 1) <= 0.05) return 'unit_elastic';
  if (absEd < 1) return 'inelastic';
  return 'elastic';
}

export function elasticityPriceMidpoint(p1: number, q1: number, p2: number, q2: number) {
  const avgQ = (q1 + q2) / 2;
  const avgP = (p1 + p2) / 2;
  const dQ = q2 - q1;
  const dP = p2 - p1;
  const pctQ = avgQ > 0 ? dQ / avgQ : 0;
  const pctP = avgP > 0 ? dP / avgP : 0;
  const ed = pctP === 0 ? (dQ === 0 ? 0 : Infinity) : pctQ / pctP;
  const absEd = Number.isFinite(ed) ? Math.abs(ed) : Infinity;
  return {
    ed: Number.isFinite(ed) ? Number(ed.toFixed(2)) : Infinity,
    absEd: Number.isFinite(absEd) ? Number(absEd.toFixed(2)) : Infinity,
    category: classifyPriceElasticity(absEd),
    tr1: Number((p1 * q1).toFixed(2)),
    tr2: Number((p2 * q2).toFixed(2)),
    trChange: Number((p2 * q2 - p1 * q1).toFixed(2)),
  };
}

export function elasticityCross(pctChangeQa: number, pctChangePb: number) {
  if (pctChangePb === 0) {
    return { exy: 0, relation: 'neutral' as const };
  }
  const exy = pctChangeQa / pctChangePb;
  const relation = exy > 0.01 ? 'substitute' : exy < -0.01 ? 'complement' : 'neutral';
  return { exy: Number(exy.toFixed(2)), relation };
}

export function elasticityIncome(pctChangeQ: number, pctChangeY: number) {
  if (pctChangeY === 0) {
    return { ei: 0, standardClass: 'normal_necessity' as const };
  }
  const ei = pctChangeQ / pctChangeY;
  const standardClass =
    ei < 0 ? 'inferior' : ei > 1 ? 'normal_luxury' : 'normal_necessity';
  return { ei: Number(ei.toFixed(2)), standardClass };
}

export function costMetrics(
  fixedCost: number,
  variablePerUnit: number,
  quantity: number,
  pricePerUnit: number,
  quadraticCoeff = 0
) {
  const q = Math.max(0, quantity);
  const fc = Math.max(0, fixedCost);
  const vc = variablePerUnit * q + quadraticCoeff * q * q;
  const tc = fc + vc;
  const tr = pricePerUnit * q;
  const profit = tr - tc;
  const afc = q > 0 ? fc / q : Infinity;
  const avc = q > 0 ? vc / q : 0;
  const atc = q > 0 ? tc / q : Infinity;
  const mc = variablePerUnit + 2 * quadraticCoeff * q;
  const contributionMargin = pricePerUnit - variablePerUnit;
  const bepUnits =
    quadraticCoeff === 0 && contributionMargin > 0 ? fc / contributionMargin : null;

  return {
    fc: Number(fc.toFixed(2)),
    vc: Number(vc.toFixed(2)),
    tc: Number(tc.toFixed(2)),
    tr: Number(tr.toFixed(2)),
    profit: Number(profit.toFixed(2)),
    afc: Number.isFinite(afc) ? Number(afc.toFixed(2)) : null,
    avc: Number(avc.toFixed(2)),
    atc: Number.isFinite(atc) ? Number(atc.toFixed(2)) : null,
    mc: Number(mc.toFixed(2)),
    bepUnits: bepUnits !== null ? Number(bepUnits.toFixed(2)) : null,
  };
}

export function inflationMetrics(cpiPrev: number, cpiCurr: number, nominalValue = 1000000) {
  const safePrev = Math.max(1e-6, cpiPrev);
  const ratePct = ((cpiCurr - safePrev) / safePrev) * 100;
  const realPurchasingPower = nominalValue * (safePrev / Math.max(1e-6, cpiCurr));
  const regime =
    ratePct < 0
      ? 'deflation'
      : ratePct < 10
      ? 'mild'
      : ratePct < 30
      ? 'moderate'
      : ratePct < 100
      ? 'severe'
      : 'hyperinflation';

  return {
    inflationRatePct: Number(ratePct.toFixed(2)),
    realPurchasingPower: Number(realPurchasingPower.toFixed(0)),
    erosionValue: Number((nominalValue - realPurchasingPower).toFixed(0)),
    regime,
  };
}

export interface GDPMetricsInput {
  c: number;
  i: number;
  g: number;
  exportsVal: number;
  importsVal: number;
  deflatorPrev?: number;
  deflatorCurr?: number;
  netFactorIncomeAbroad?: number;
}

export function gdpMetrics(input: GDPMetricsInput) {
  const netExports = input.exportsVal - input.importsVal;
  const nominalGDP = input.c + input.i + input.g + netExports;
  const deflatorCurr = input.deflatorCurr ?? 100;
  const realGDP = (nominalGDP / Math.max(1e-6, deflatorCurr)) * 100;
  const deflatorCheck = realGDP > 0 ? (nominalGDP / realGDP) * 100 : 100;
  const netFactor = input.netFactorIncomeAbroad ?? 0;
  const gnp = nominalGDP + netFactor;

  return {
    netExports: Number(netExports.toFixed(2)),
    nominalGDP: Number(nominalGDP.toFixed(2)),
    realGDP: Number(realGDP.toFixed(2)),
    gdpDeflator: Number(deflatorCheck.toFixed(2)),
    gnp: Number(gnp.toFixed(2)),
  };
}

// ============================================================
// OFFICIAL PRELIMINARY SCORING — IE GAMES 22nd EDITION (PDF p.8)
// Easy: +3 / -1 / 0 | Medium: +5 / -3 / 0 | Hard: +7 / -5 / 0
// ============================================================

export const OFFICIAL_SCORING_RULES: Record<
  Exclude<Difficulty, 'advanced'>,
  { correct: number; wrong: number; blank: number; label: string }
> = {
  easy: { correct: 3, wrong: -1, blank: 0, label: 'Easy (+3 / −1 / 0)' },
  medium: { correct: 5, wrong: -3, blank: 0, label: 'Medium (+5 / −3 / 0)' },
  hard: { correct: 7, wrong: -5, blank: 0, label: 'Hard (+7 / −5 / 0)' },
};

export interface OfficialScoreInputItem {
  difficulty: Difficulty;
  status: 'correct' | 'wrong' | 'blank';
}

export function officialExamScore(items: OfficialScoreInputItem[]) {
  let score = 0;
  let maxScore = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  for (const item of items) {
    // Map 'advanced' to 'hard' only as a scoring fallback for non-official items
    const tier = item.difficulty === 'advanced' ? 'hard' : item.difficulty;
    const rule = OFFICIAL_SCORING_RULES[tier];
    maxScore += rule.correct;
    if (item.status === 'correct') {
      score += rule.correct;
      correctCount++;
    } else if (item.status === 'wrong') {
      score += rule.wrong;
      wrongCount++;
    } else {
      score += rule.blank;
      blankCount++;
    }
  }

  return { score, maxScore, correctCount, wrongCount, blankCount };
}

// ============================================================
// INDUSTRIAL WORLD (PTSI) — Pure Evaluators
// ============================================================

export interface TimeStudyResult {
  n: number;
  sumObserved: number;
  observedTime: number;
  minObserved: number;
  maxObserved: number;
  rangeObserved: number;
  stdDev: number;
  normalTime: number;
  allowanceFactorJob: number;
  allowanceFactorDay: number;
  standardTimeJob: number;
  standardTimeDay: number;
  unitsPerHourJob: number;
  unitsPerHourDay: number;
}

/**
 * Dual Allowance Factor conventions verified from Guidebook IE 101 p.62–63:
 * - AF_job = 1 + A  (allowance based on job / normal time)
 * - AF_day = 1 / (1 - A)  (allowance based on total workday time)
 */
export function timeStudyMetrics(
  observations: number[],
  performanceRating: number,
  allowanceFraction: number
): TimeStudyResult {
  const valid = observations.filter((v) => Number.isFinite(v) && v >= 0);
  const n = valid.length;
  const sum = valid.reduce((acc, v) => acc + v, 0);
  const ot = n > 0 ? sum / n : 0;
  const minVal = n > 0 ? Math.min(...valid) : 0;
  const maxVal = n > 0 ? Math.max(...valid) : 0;
  const variance =
    n > 1 ? valid.reduce((acc, v) => acc + Math.pow(v - ot, 2), 0) / (n - 1) : 0;
  const stdDev = Math.sqrt(variance);

  const pr = Math.max(0.1, performanceRating);
  const a = Math.min(0.85, Math.max(0, allowanceFraction));
  const nt = ot * pr;
  const afJob = 1 + a;
  const afDay = 1 / (1 - a);
  const stJob = nt * afJob;
  const stDay = nt * afDay;

  return {
    n,
    sumObserved: Number(sum.toFixed(2)),
    observedTime: Number(ot.toFixed(2)),
    minObserved: Number(minVal.toFixed(2)),
    maxObserved: Number(maxVal.toFixed(2)),
    rangeObserved: Number((maxVal - minVal).toFixed(2)),
    stdDev: Number(stdDev.toFixed(2)),
    normalTime: Number(nt.toFixed(2)),
    allowanceFactorJob: Number(afJob.toFixed(4)),
    allowanceFactorDay: Number(afDay.toFixed(4)),
    standardTimeJob: Number(stJob.toFixed(2)),
    standardTimeDay: Number(stDay.toFixed(2)),
    unitsPerHourJob: stJob > 0 ? Number((3600 / stJob).toFixed(2)) : 0,
    unitsPerHourDay: stDay > 0 ? Number((3600 / stDay).toFixed(2)) : 0,
  };
}

export function cldLoopPolarity(linkSigns: Array<'+' | '-'>): {
  negativeCount: number;
  polarity: 'R' | 'B';
  label: string;
} {
  const negativeCount = linkSigns.filter((s) => s === '-').length;
  const isReinforcing = negativeCount % 2 === 0;
  return {
    negativeCount,
    polarity: isReinforcing ? 'R' : 'B',
    label: isReinforcing ? 'Reinforcing Loop (R)' : 'Balancing Loop (B)',
  };
}

export function towsQuadrantClassify(
  internal: 'S' | 'W',
  external: 'O' | 'T'
): { code: 'SO' | 'WO' | 'ST' | 'WT'; name: string; focus: string } {
  const code = `${internal}${external}` as 'SO' | 'WO' | 'ST' | 'WT';
  switch (code) {
    case 'SO':
      return {
        code,
        name: 'Maxi-Maxi (Agresif / Growth)',
        focus: 'Gunakan kekuatan internal untuk memanfaatkan peluang eksternal.',
      };
    case 'WO':
      return {
        code,
        name: 'Mini-Maxi (Turnaround)',
        focus: 'Atasi kelemahan internal dengan memanfaatkan peluang eksternal.',
      };
    case 'ST':
      return {
        code,
        name: 'Maxi-Mini (Diversifikasi / Pertahanan)',
        focus: 'Kerahkan kekuatan internal untuk meredam ancaman eksternal.',
      };
    case 'WT':
      return {
        code,
        name: 'Mini-Mini (Defensif / Retrenchment)',
        focus: 'Minimalkan kelemahan internal dan hindari ancaman eksternal.',
      };
  }
}
