import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AcademyState } from '../types/academy';
import { ECON_FLOW_MAP } from '../data/econ_flows';
import { IND_FLOW_MAP } from '../data/ind_flows';
import { MATH_FLOW_MAP } from '../data/math_flows';
import { PHYS_FLOW_MAP } from '../data/phys_flows';
import { STAT_FLOW_MAP } from '../data/stat_flows';
import { LANG_FLOW_MAP } from '../data/lang_flows';
import { computeFlowProgress, resolveLessonFlow, summarizeMiniChecks } from './lessonFlow';
import {
  arithmeticSum,
  arithmeticTerm,
  binomialPMF,
  compoundPercent,
  descriptiveStats,
  evalLogBase,
  evalPoly,
  exactIntegralQuadratic,
  findCubicCriticalPoints,
  geometricInfiniteSum,
  geometricSum,
  geometricTerm,
  kinematicsPosition,
  kinematicsVelocity,
  matrixAdd2x2,
  matrixDet2x2,
  matrixInverse2x2,
  matrixMul2x2,
  mixtureConcentration,
  normalPDF,
  riemannSum,
  solidGeometryMetrics,
  solveAbsoluteLinear,
  solveLinear2x2,
  solveLinearProgram2D,
  solveProportion,
  solveQuadratic,
  standardTimeIE,
  supplyDemandEquilibrium,
  syntheticDivideCubic,
  transformPoint2D,
  trigMetrics,
  vectorMetrics,
} from './mathEval';
import { getDaysUntil, addDays } from './date';
import {
  applyAttemptToMastery,
  classifyMistake,
  computeMasteryScoreAndStatus,
  computeReadinessComponents,
  createEmptyMastery,
  normalizeCheckpointThreshold,
} from './mastery';
import {
  buildTieredCheckpointQuestions,
  DIFFICULTY_RANK,
  summarizeCheckpointByTier,
} from './checkpoint';
import { ALL_QUESTIONS, ALL_TOPICS, createInitialAcademyState, getQuestionsByTopic, getTopicById, getTopicsByWorld } from '../data/curriculum';
import {
  PLANNER_PLAN_VERSION,
  buildStrategicPreliminarySchedule,
  computePlannerMetrics,
  computeTopPreliminaryWeaknesses,
  mergeMissingDefaultSchedule,
  migrateAcademyStateWithPlanner,
  resolveAdaptiveScheduleItem,
} from './studyPlanner';
import {
  cldLoopPolarity,
  costMetrics,
  elasticityCross,
  elasticityIncome,
  elasticityPriceMidpoint,
  gdpMetrics,
  inflationMetrics,
  officialExamScore,
  ppfPointStatus,
  supplyDemandMetrics,
  timeStudyMetrics,
  towsQuadrantClassify,
} from './econIndEval';
import {
  acGeneratorMetrics,
  archimedesBuoyancy,
  bernoulliContinuity,
  bernoulliPMF,
  betaPDF,
  binomialPMF as spBinomialPMF,
  blackCalorimetryEquilibrium,
  collision1D,
  combWithRepetition,
  combination,
  compoundProbabilityBounds,
  compoundProbabilityMetrics,
  conductionRateW,
  convectionRateW,
  dcCircuitSolver,
  descriptiveStatsFull,
  dopplerFrequency,
  exponentialCDF,
  exponentialPDF,
  faradayInducedEmf,
  gammaPDF,
  geometricPMF,
  gravitationalForce,
  groupedDescriptiveStats,
  horizontalFrictionSolver,
  hydrostaticPressure,
  hypergeometricPMF,
  idealTransformer,
  impulseTriangle,
  inclinePlaneSolver,
  integrateSimpsons,
  kinematics1D,
  leverEquilibriumCheck,
  magneticFluxWb,
  measurementScaleCapabilities,
  momentOfInertia,
  multinomialPMF,
  negativeBinomialPMF,
  normalCDF,
  normalPDF as spNormalPDF,
  pascalHydraulic,
  permCircular,
  permMultiset,
  permWithRepetition,
  permutation,
  pieChartMetrics,
  poissonPMF,
  projectileMetrics,
  proportionalStrataAllocation,
  quartileGuidebook,
  quartileLinearInterpolated,
  radiationNetRateW,
  simulateProbabilitySampling,
  soundDecibel,
  standingWaveString,
  torqueAndRotation,
  uniformCDF,
  uniformPDF,
  waterHeatingCurve,
  waveBasicMetrics,
  weibullCDF,
  weibullPDF,
  workByForce,
  workEnergyConservation,
  type PopulationUnit,
} from './statsPhysicsEval';
import {
  ALL_12_TENSES,
  computeEnglishCompetencyProfile,
  ENGLISH_STRAND_META,
  flattenPassageText,
  verifyTextualEvidenceInPassage,
  VOICE_SCENARIOS,
} from './englishEval';
import { DIALOGUE_MAP, DIALOGUE_SCRIPTS, PASSAGE_MAP, READING_PASSAGES } from '../data/english_passages';

const EXPECTED_MATH_VIZ_KEYS = new Set([
  'math_abs',
  'math_matrix',
  'math_log',
  'math_series',
  'math_quadratic',
  'math_composite',
  'math_limit',
  'math_poly',
  'math_derivative',
  'math_transform',
  'math_vector',
  'math_lp',
  'math_trig',
  'math_geometry',
  'math_integral',
  'math_quant',
]);

const EXPECTED_ECON_VIZ_KEYS = new Set([
  'econ_ppf',
  'econ_market',
  'econ_inflation',
  'econ_policy',
  'econ_adas',
  'econ_sd',
  'econ_sustainability',
  'econ_finance',
  'econ_elasticity',
  'econ_cost',
  'econ_gdp',
]);

const EXPECTED_IND_VIZ_KEYS = new Set([
  'ind_cimosa',
  'ind_pioneers',
  'ind_swot',
  'ind_scope',
  'ind_cld',
  'ind_timestudy',
  'ind_bmc',
  'ind_quality',
  'ind_qfd',
  'ind_manage',
  'ind_cluster',
  'ind_erp',
  'ind_support',
]);

test('solveQuadratic handles both quadratic and linear (a = 0) cases accurately', () => {
  const res = solveQuadratic(1, -5, 6);
  assert.equal(res.isLinear, false);
  assert.equal(res.discriminant, 1);
  assert.equal(res.vertexX, 2.5);
  assert.equal(res.vertexY, -0.25);
  assert.deepEqual(res.roots, [2, 3]);

  const lin = solveQuadratic(0, 2, -6);
  assert.equal(lin.isLinear, true);
  assert.equal(lin.discriminant, null);
  assert.deepEqual(lin.roots, [3]);

  const constant = solveQuadratic(0, 0, 5);
  assert.equal(constant.isLinear, true);
  assert.deepEqual(constant.roots, []);
});

test('solveAbsoluteLinear handles =, <, <=, >, >= and negative k cases', () => {
  const le = solveAbsoluteLinear(2, -4, 6, '<=');
  assert.equal(le.kind, 'interval');
  assert.equal(le.left, -1);
  assert.equal(le.right, 5);
  assert.equal(le.inclusive, true);

  const gt = solveAbsoluteLinear(1, 3, 4, '>');
  assert.equal(gt.kind, 'union');
  assert.equal(gt.left, -7);
  assert.equal(gt.right, 1);
  assert.equal(gt.inclusive, false);

  assert.equal(solveAbsoluteLinear(1, -2, -3, '<=').kind, 'empty');
  assert.equal(solveAbsoluteLinear(1, -2, -3, '>=').kind, 'all');
  assert.equal(solveAbsoluteLinear(1, -5, 0, '=').left, 5);
});

test('2x2 matrix algebra, determinant, inverse, singular guard, and AX=B work accurately', () => {
  const A: [[number, number], [number, number]] = [[1, 2], [3, 4]];
  const B: [[number, number], [number, number]] = [[2, 0], [1, 3]];
  assert.deepEqual(matrixAdd2x2(A, B), [[3, 2], [4, 7]]);
  assert.deepEqual(matrixMul2x2(A, B), [[4, 6], [10, 12]]);
  assert.equal(matrixDet2x2([[5, 3], [2, 4]]), 14);
  assert.equal(matrixInverse2x2([[2, 4], [3, 6]]), null);

  const inv = matrixInverse2x2([[4, 2], [3, 2]]);
  assert.ok(inv);
  assert.equal(inv[0][1], -1);

  const sol = solveLinear2x2([[2, 1], [1, 1]], [7, 4]);
  assert.deepEqual(sol, [3, 1]);
});

test('logarithm, sequence/series, and convergence guards are accurate', () => {
  assert.equal(evalLogBase(8, 2), 3);
  assert.equal(evalLogBase(4, 1), null);
  assert.equal(evalLogBase(-2, 2), null);

  assert.equal(arithmeticTerm(5, 4, 7), 29);
  assert.equal(arithmeticSum(2, 3, 10), 155);
  assert.equal(geometricTerm(3, 2, 6), 96);
  assert.ok(Math.abs(geometricSum(1, 2, 4) - 15) < 1e-9);
  assert.ok(Math.abs((geometricInfiniteSum(18, 1 / 3) ?? 0) - 27) < 1e-9);
  assert.equal(geometricInfiniteSum(10, 1), null);
  assert.equal(geometricInfiniteSum(10, -1.2), null);
});

test('polynomial Horner division, cubic critical points, vectors, transforms, LP, trig, geometry, integral & quant', () => {
  const h = syntheticDivideCubic({ a: 1, b: -2, c: 4, d: -1 }, 2);
  assert.equal(h.remainder, 7);
  assert.equal(evalPoly({ a: 1, b: -2, c: 4, d: -1 }, 2), 7);

  const crit = findCubicCriticalPoints(1, -3, -9);
  assert.equal(crit.length, 2);
  assert.equal(crit.find((c) => Math.abs(c.x - 3) < 1e-6)?.kind, 'min');
  assert.equal(crit.find((c) => Math.abs(c.x + 1) < 1e-6)?.kind, 'max');

  assert.deepEqual(transformPoint2D([4, -1], 'reflect_yx'), [-1, 4]);
  assert.deepEqual(transformPoint2D([3, 2], 'rotate_90'), [-2, 3]);
  assert.deepEqual(transformPoint2D([2, -3], 'translate', { dx: -4, dy: 5 }), [-2, 2]);

  const vm = vectorMetrics([2, 5], [3, 1]);
  assert.equal(vm.dot, 11);
  assert.equal(vectorMetrics([2, 4], [6, -3]).dot, 0);

  const lp = solveLinearProgram2D(
    [
      { a: 1, b: 1, rhs: 6 },
      { a: 2, b: 1, rhs: 8 },
    ],
    3,
    2,
    'max'
  );
  assert.ok(lp.optimal);
  assert.equal(lp.optimal.x, 2);
  assert.equal(lp.optimal.y, 4);
  assert.equal(lp.optimal.z, 14);

  const trig90 = trigMetrics(90);
  assert.ok(Math.abs(trig90.sin - 1) < 1e-9);
  assert.equal(trig90.tan, null);

  const cyl = solidGeometryMetrics('cylinder', 3, 5);
  const cyl2x = solidGeometryMetrics('cylinder', 6, 10);
  assert.ok(Math.abs(cyl2x.volume / cyl.volume - 8) < 1e-9);
  assert.ok(Math.abs(cyl2x.surfaceArea / cyl.surfaceArea - 4) < 1e-9);

  // IntegralLab exact formula f(x) = 0.5*x^2 + 1 over [0, 3] => 7.5
  const exact = exactIntegralQuadratic(0.5, 0, 1, 0, 3);
  assert.ok(Math.abs(exact - 7.5) < 1e-9);
  const left = riemannSum((x) => 0.5 * x * x + 1, 0, 3, 10, 'left');
  const right = riemannSum((x) => 0.5 * x * x + 1, 0, 3, 10, 'right');
  const mid = riemannSum((x) => 0.5 * x * x + 1, 0, 3, 200, 'midpoint');
  assert.ok(left < exact && exact < right);
  assert.ok(Math.abs(mid - exact) < 0.01);

  assert.ok(Math.abs(compoundPercent(100, 20, -20).netPct - -4) < 1e-9);
  assert.equal(solveProportion('inverse', 6, 12, 9), 8);
  assert.ok(Math.abs(mixtureConcentration(40, 20, 60, 50).finalPct - 38) < 1e-9);
});

test('other worlds pure helpers remain accurate', () => {
  let sum = 0;
  for (let k = 0; k <= 6; k++) sum += binomialPMF(6, k, 0.4);
  assert.ok(Math.abs(sum - 1) < 1e-9);

  const peak = normalPDF(10, 10, 2);
  assert.ok(Math.abs(peak - 1 / (2 * Math.sqrt(2 * Math.PI))) < 1e-9);

  const stats = descriptiveStats([2, 4, 6, 8, 10]);
  assert.equal(stats.mean, 6);
  assert.equal(stats.median, 6);
  assert.equal(stats.q1, 3);
  assert.equal(stats.q3, 9);

  const eq = supplyDemandEquilibrium(100, 2, 20, 2);
  assert.equal(eq.q, 20);
  assert.equal(eq.p, 60);

  assert.equal(kinematicsPosition(5, 10, 2, 4), 61);
  assert.equal(kinematicsVelocity(10, 2, 4), 18);

  const st = standardTimeIE(20, 110, 15);
  assert.ok(Math.abs(st.standardTime - 25.3) < 1e-9);

  assert.equal(getDaysUntil('2027-01-11', '2026-12-28'), 14);
  assert.equal(addDays('2026-12-28', 14), '2027-01-11');
});

test('mastery engine tracks distinct questions, defers checkpoint pass, and exposes blockers', () => {
  let m = createEmptyMastery('math-09', 'math');
  assert.equal(m.status, 'not_started');

  // Repeating identical question 3 times should NOT master the topic
  for (let i = 0; i < 3; i++) {
    m = applyAttemptToMastery(m, {
      questionId: 'q-math-09-a',
      correct: true,
      difficulty: 'easy',
      questionType: 'multiple_choice',
      responseTimeMs: 30_000,
      isCheckpoint: true,
      deferCheckpointEval: true,
      totalLessonsInTopic: 4,
      now: 1000 + i * 1000,
    });
  }
  assert.equal(m.checkpointPassed, false);
  assert.notEqual(m.status, 'mastered');
  assert.ok((m.masteryBlockers?.length ?? 0) > 0);

  // Answering distinct varied questions + passing checkpoint reaches mastered
  m = applyAttemptToMastery(m, {
    questionId: 'q-math-09-c',
    correct: true,
    difficulty: 'medium',
    questionType: 'numerical',
    responseTimeMs: 40_000,
    totalLessonsInTopic: 4,
    now: 5000,
  });
  m = applyAttemptToMastery(m, {
    questionId: 'q-math-09-b',
    correct: true,
    difficulty: 'hard',
    questionType: 'graph_interpretation',
    responseTimeMs: 45_000,
    isCheckpoint: true,
    totalLessonsInTopic: 4,
    now: 6000,
  });
  m = applyAttemptToMastery(m, {
    questionId: 'qm-09-8',
    correct: true,
    difficulty: 'advanced',
    questionType: 'scenario',
    responseTimeMs: 50_000,
    totalLessonsInTopic: 4,
    now: 7000,
  });
  assert.equal(m.status, 'mastered');
  assert.equal(m.masteryBlockers?.length ?? 0, 0);

  assert.equal(classifyMistake('conceptual', 90_000), 'conceptual');
  assert.equal(classifyMistake('conceptual', 200_000), 'time_management');

  const readiness = computeReadinessComponents({ 'math-09': m }, [], 65, 8000);
  assert.equal(readiness.hasSufficientData, false);
  const re = computeMasteryScoreAndStatus(m, 4);
  assert.equal(re.status, 'mastered');
});

test('curriculum preserves 65 unique topics and Math World Revision 01 integrity (zero duplicates, honest sourceRef, valid questions)', () => {
  assert.equal(ALL_TOPICS.length, 65);
  const topicIds = new Set(ALL_TOPICS.map((t) => t.id));
  assert.equal(topicIds.size, 65);

  const mathTopics = getTopicsByWorld('math');
  assert.equal(mathTopics.length, 16);

  const lessonIds = new Set<string>();
  const questionIds = new Set<string>();

  for (const q of ALL_QUESTIONS) {
    assert.ok(!questionIds.has(q.id), `duplicate question id ${q.id}`);
    questionIds.add(q.id);
    assert.ok(topicIds.has(q.topicId), `question ${q.id} references unknown topic ${q.topicId}`);
    if (
      q.type === 'multiple_choice' ||
      q.type === 'graph_interpretation' ||
      q.type === 'reading'
    ) {
      assert.ok(q.options && q.options.length >= 2, `question ${q.id} missing options`);
      assert.ok(
        q.options.some((o) => o.id === q.correctOptionId),
        `question ${q.id} correctOptionId ${q.correctOptionId} not in options`
      );
    }
    if (q.type === 'scenario' || q.type === 'diagram_interpretation') {
      const hasOptions = Boolean(
        q.options && q.options.length >= 2 && q.options.some((o) => o.id === q.correctOptionId)
      );
      const hasNumeric = typeof q.numericalAnswer === 'number';
      assert.ok(hasOptions || hasNumeric, `question ${q.id} must have valid options or numericalAnswer`);
    }
    if (q.type === 'multiple_select') {
      assert.ok(q.correctOptionIds && q.correctOptionIds.length > 0, `question ${q.id} missing correctOptionIds`);
      for (const cid of q.correctOptionIds) {
        assert.ok(q.options?.some((o) => o.id === cid), `question ${q.id} invalid option id ${cid}`);
      }
    }
    if (q.type === 'numerical') {
      assert.equal(typeof q.numericalAnswer, 'number', `question ${q.id} missing numericalAnswer`);
    }
  }

  for (const t of mathTopics) {
    assert.ok(EXPECTED_MATH_VIZ_KEYS.has(t.vizType), `unknown math vizType ${t.vizType}`);
    assert.equal(t.contentVerified, false, `math topic ${t.id} should NOT falsely claim full guidebook content verification`);
    assert.equal(t.verificationStatus, 'source_matched');
    assert.ok(t.sourceRef?.page?.includes('15'), `math topic ${t.id} missing hlm. 15 sourceRef`);
    assert.ok(t.lessons.length >= 3, `math topic ${t.id} should have >= 3 micro-lessons`);

    const topicQ = getQuestionsByTopic(t.id);
    assert.ok(topicQ.length >= 8, `math topic ${t.id} should have >= 8 questions (got ${topicQ.length})`);

    const seenInTopic = new Set<string>();
    for (const l of t.lessons) {
      assert.ok(!lessonIds.has(l.id), `duplicate lesson id ${l.id}`);
      lessonIds.add(l.id);
      for (const qId of l.questionIds) {
        assert.ok(!seenInTopic.has(qId), `duplicate question ${qId} across lessons of ${t.id}`);
        seenInTopic.add(qId);
        const qObj = topicQ.find((q) => q.id === qId);
        assert.ok(qObj, `lesson ${l.id} references question ${qId} not belonging to ${t.id}`);
      }
    }
  }
});

test('PIE quantitative evaluators and Official Preliminary scoring rules are accurate', () => {
  // PPF: (x/10)^2 + (y/10)^2 = 1
  const h = ppfPointStatus(4, 4, 10, 10);
  assert.equal(h.status, 'inefficient');
  assert.ok(h.slackY > 0);
  const g = ppfPointStatus(6, 8, 10, 10);
  assert.equal(g.status, 'efficient');
  assert.ok(g.opportunityCostNextUnitY > 0);
  const f = ppfPointStatus(8, 8, 10, 10);
  assert.equal(f.status, 'unattainable');

  // Supply & Demand: P = 100 - 2Q, P = 20 + 2Q => eqQ = 20, eqP = 60, CS = 400, PS = 400
  const eq = supplyDemandMetrics(100, 2, 20, 2);
  assert.equal(eq.marketState, 'equilibrium');
  assert.equal(eq.eqQ, 20);
  assert.equal(eq.eqP, 60);
  assert.equal(eq.consumerSurplus, 400);
  assert.equal(eq.producerSurplus, 400);
  assert.equal(eq.totalWelfare, 800);
  assert.equal(supplyDemandMetrics(100, 2, 20, 2, 80).marketState, 'surplus');
  assert.equal(supplyDemandMetrics(100, 2, 20, 2, 40).marketState, 'shortage');

  // Elasticity (price midpoint, cross, income)
  const ed = elasticityPriceMidpoint(10, 100, 12, 80);
  assert.ok(ed.ed < 0);
  assert.equal(ed.category, 'elastic');
  assert.equal(elasticityPriceMidpoint(10, 100, 12, 95).category, 'inelastic');
  assert.equal(elasticityCross(10, 5).relation, 'substitute');
  assert.equal(elasticityCross(-10, 5).relation, 'complement');
  assert.equal(elasticityIncome(15, 10).standardClass, 'normal_luxury');
  assert.equal(elasticityIncome(5, 10).standardClass, 'normal_necessity');
  assert.equal(elasticityIncome(-5, 10).standardClass, 'inferior');

  // Cost structure: FC = 1000, VC/u = 20, P = 50, Q = 40
  const c = costMetrics(1000, 20, 40, 50);
  assert.equal(c.tc, 1800);
  assert.equal(c.tr, 2000);
  assert.equal(c.profit, 200);
  assert.equal(c.mc, 20);
  assert.ok(Math.abs((c.bepUnits ?? 0) - 1000 / 30) < 0.05);

  // Inflation: CPI 100 -> 105 => 5% mild
  const inf = inflationMetrics(100, 105, 1_050_000);
  assert.equal(inf.inflationRatePct, 5);
  assert.equal(inf.realPurchasingPower, 1_000_000);
  assert.equal(inf.regime, 'mild');

  // GDP: positive and negative net exports
  const gPos = gdpMetrics({
    c: 500,
    i: 200,
    g: 150,
    exportsVal: 120,
    importsVal: 70,
    deflatorCurr: 112.5,
    netFactorIncomeAbroad: -20,
  });
  assert.equal(gPos.netExports, 50);
  assert.equal(gPos.nominalGDP, 900);
  assert.equal(gPos.realGDP, 800);
  assert.equal(gPos.gdpDeflator, 112.5);
  assert.equal(gPos.gnp, 880);

  const gNeg = gdpMetrics({
    c: 500,
    i: 200,
    g: 150,
    exportsVal: 60,
    importsVal: 110,
  });
  assert.equal(gNeg.netExports, -50);
  assert.equal(gNeg.nominalGDP, 800);

  // Official Preliminary scoring: Easy +3/-1/0, Medium +5/-3/0, Hard +7/-5/0
  const scoreRes = officialExamScore([
    { difficulty: 'easy', status: 'correct' },
    { difficulty: 'easy', status: 'wrong' },
    { difficulty: 'medium', status: 'correct' },
    { difficulty: 'medium', status: 'wrong' },
    { difficulty: 'hard', status: 'correct' },
    { difficulty: 'hard', status: 'wrong' },
    { difficulty: 'hard', status: 'blank' },
  ]);
  assert.equal(scoreRes.score, 3 - 1 + 5 - 3 + 7 - 5 + 0);
  assert.equal(scoreRes.maxScore, 3 + 3 + 5 + 5 + 7 + 7 + 7);
  assert.equal(scoreRes.correctCount, 3);
  assert.equal(scoreRes.wrongCount, 3);
  assert.equal(scoreRes.blankCount, 1);
});

test('PTSI Time Study dual allowance, CLD polarity, and TOWS classification are accurate', () => {
  const ts = timeStudyMetrics([18, 20, 22], 1.1, 0.2);
  assert.equal(ts.observedTime, 20);
  assert.equal(ts.normalTime, 22);
  assert.equal(ts.allowanceFactorJob, 1.2);
  assert.equal(ts.allowanceFactorDay, 1.25);

  const tsAsym = timeStudyMetrics([20, 20], 1.0, 0.15);
  assert.equal(tsAsym.allowanceFactorJob, 1.15);
  assert.ok(Math.abs(tsAsym.allowanceFactorDay - 1 / 0.85) < 0.001);
  assert.ok(Math.abs(tsAsym.standardTimeJob - 23) < 0.01);
  assert.ok(Math.abs(tsAsym.standardTimeDay - 20 / 0.85) < 0.05);
  assert.ok(tsAsym.unitsPerHourJob > tsAsym.unitsPerHourDay);

  assert.equal(cldLoopPolarity(['+', '+', '+']).polarity, 'R');
  assert.equal(cldLoopPolarity(['-', '-', '+']).polarity, 'R');
  assert.equal(cldLoopPolarity(['-', '+', '+']).polarity, 'B');
  assert.equal(cldLoopPolarity(['-', '-', '-']).polarity, 'B');

  assert.equal(towsQuadrantClassify('S', 'O').code, 'SO');
  assert.equal(towsQuadrantClassify('W', 'O').code, 'WO');
  assert.equal(towsQuadrantClassify('S', 'T').code, 'ST');
  assert.equal(towsQuadrantClassify('W', 'T').code, 'WT');
});

test('PIE (11 topics, 33 lessons, 132 Q) and PTSI (13 topics, 39 lessons, 156 Q) curriculum integrity', () => {
  const econTopics = getTopicsByWorld('economics');
  const indTopics = getTopicsByWorld('industrial');
  assert.equal(econTopics.length, 11);
  assert.equal(indTopics.length, 13);

  const seenLessonIds = new Set<string>();
  let econLessonTotal = 0;
  let indLessonTotal = 0;

  for (const t of econTopics) {
    assert.ok(EXPECTED_ECON_VIZ_KEYS.has(t.vizType), `unknown econ vizType ${t.vizType}`);
    assert.ok(t.sourceRef?.documentName, `econ topic ${t.id} missing sourceRef.documentName`);
    assert.equal(t.lessons.length, 3, `econ topic ${t.id} expected 3 unique lessons`);
    econLessonTotal += t.lessons.length;

    const topicQ = getQuestionsByTopic(t.id);
    assert.ok(topicQ.length >= 8, `econ topic ${t.id} expected >= 8 questions (got ${topicQ.length})`);

    const seenInTopic = new Set<string>();
    for (const l of t.lessons) {
      assert.ok(!seenLessonIds.has(l.id), `duplicate lesson id ${l.id}`);
      seenLessonIds.add(l.id);
      for (const qId of l.questionIds) {
        assert.ok(!seenInTopic.has(qId), `duplicate question ${qId} in econ topic ${t.id}`);
        seenInTopic.add(qId);
        assert.ok(
          topicQ.some((q) => q.id === qId),
          `econ lesson ${l.id} references unknown/foreign question ${qId}`
        );
      }
    }
  }

  for (const t of indTopics) {
    assert.ok(EXPECTED_IND_VIZ_KEYS.has(t.vizType), `unknown ind vizType ${t.vizType}`);
    assert.ok(t.sourceRef?.documentName, `ind topic ${t.id} missing sourceRef.documentName`);
    assert.equal(t.lessons.length, 3, `ind topic ${t.id} expected 3 unique lessons`);
    indLessonTotal += t.lessons.length;

    const topicQ = getQuestionsByTopic(t.id);
    assert.ok(topicQ.length >= 8, `ind topic ${t.id} expected >= 8 questions (got ${topicQ.length})`);

    const seenInTopic = new Set<string>();
    for (const l of t.lessons) {
      assert.ok(!seenLessonIds.has(l.id), `duplicate lesson id ${l.id}`);
      seenLessonIds.add(l.id);
      for (const qId of l.questionIds) {
        assert.ok(!seenInTopic.has(qId), `duplicate question ${qId} in ind topic ${t.id}`);
        seenInTopic.add(qId);
        assert.ok(
          topicQ.some((q) => q.id === qId),
          `ind lesson ${l.id} references unknown/foreign question ${qId}`
        );
      }
    }
  }

  assert.equal(econLessonTotal, 33);
  assert.equal(indLessonTotal, 39);
});

const EXPECTED_STATS_VIZ_KEYS = new Set([
  'stat_intro',
  'stat_data_scale',
  'stat_sampling',
  'stat_properties',
  'stat_probability',
  'stat_distribution',
]);

const EXPECTED_PHYSICS_VIZ_KEYS = new Set([
  'phys_kinematics',
  'phys_newton',
  'phys_energy',
  'phys_fluid',
  'phys_torque',
  'phys_wave',
  'phys_heat',
  'phys_circuit',
  'phys_induction',
  'phys_momentum',
]);

test('Statistical World pure evaluators (pie angles, scales, sampling, Guidebook quartiles, fences, Fréchet bounds, 7 discrete PMFs, 6 continuous PDFs)', () => {
  // 1. Pie chart angles sum to 360°
  const pie = pieChartMetrics([
    { label: 'A', count: 30 },
    { label: 'B', count: 45 },
    { label: 'C', count: 25 },
  ]);
  assert.equal(pie.total, 100);
  const angleSum = pie.slices.reduce((s, sl) => s + sl.angleDeg, 0);
  assert.ok(Math.abs(angleSum - 360) < 1e-9);
  assert.ok(Math.abs(pie.slices[1].angleDeg - 162) < 1e-9);

  // 2. Measurement scales capability matrix
  const nom = measurementScaleCapabilities('nominal');
  assert.deepEqual(nom.allowedStats, ['mode']);
  assert.equal(nom.hasTrueZero, false);
  const ord = measurementScaleCapabilities('ordinal');
  assert.deepEqual(ord.allowedStats, ['mode', 'median']);
  const itv = measurementScaleCapabilities('interval');
  assert.equal(itv.constantInterval, true);
  assert.equal(itv.hasTrueZero, false);
  const rat = measurementScaleCapabilities('ratio');
  assert.equal(rat.hasTrueZero, true);
  assert.ok(rat.allowedStats.includes('cv_ratio'));

  // 3. Sampling: proportional strata allocation + probability methods + frame coverage bias
  const alloc = proportionalStrataAllocation(
    [
      { name: 'Lini A', populationSize: 120 },
      { name: 'Lini B', populationSize: 60 },
      { name: 'Lini C', populationSize: 20 },
    ],
    20
  );
  assert.equal(alloc.totalPopulation, 200);
  assert.equal(alloc.totalSample, 20);
  assert.deepEqual(
    alloc.allocations.map((a) => a.allocatedSample),
    [12, 6, 2]
  );

  const pop: PopulationUnit[] = Array.from({ length: 24 }, (_, idx) => ({
    id: idx + 1,
    stratum: Math.floor(idx / 8),
    cluster: Math.floor(idx / 4),
    value: 50 + idx * 2,
    inFrame: idx < 18,
  }));
  const srsRes = simulateProbabilitySampling({ population: pop, method: 'srs', sampleSize: 6, seed: 42 });
  const sysRes = simulateProbabilitySampling({ population: pop, method: 'systematic', sampleSize: 6, seed: 42 });
  const stratRes = simulateProbabilitySampling({ population: pop, method: 'stratified', sampleSize: 6, seed: 42 });
  const clusRes = simulateProbabilitySampling({
    population: pop,
    method: 'cluster',
    sampleSize: 6,
    clustersToPick: 2,
    seed: 42,
  });
  const biasedRes = simulateProbabilitySampling({
    population: pop,
    method: 'srs',
    sampleSize: 6,
    seed: 42,
    respectCoverageFrame: true,
  });
  assert.equal(srsRes.selectedIds.length, 6);
  assert.equal(sysRes.systematicStepK, 4);
  assert.equal(stratRes.strataBreakdown?.reduce((a, b) => a + b, 0), 6);
  assert.equal(clusRes.selectedClusters?.length, 2);
  assert.equal(biasedRes.excludedFromFrameCount, 6);

  // 4. Guidebook quartile convention pos = i(n+1)/4 (hlm. 134) vs linear interpolation
  const sample5 = [10, 20, 30, 40, 50]; // pos(Q1) = 1.5 -> avg(10,20)=15
  assert.equal(quartileGuidebook(sample5, 1), 15);
  assert.equal(quartileGuidebook(sample5, 3), 45);
  const sample4 = [10, 20, 30, 40]; // pos(Q1) = 1.25 -> Guidebook rounds to index 1 (10), linear = 12.5
  assert.equal(quartileGuidebook(sample4, 1), 10);
  assert.equal(quartileLinearInterpolated(sample4, 1), 12.5);

  // 5. Descriptive stats full (s^2 vs sigma^2, fences, Z outlier, Pearson skewness)
  const full = descriptiveStatsFull([10, 12, 12, 13, 14, 15, 16, 100]);
  assert.ok(full.sampleVariance !== null && full.sampleVariance > full.popVariance);
  assert.equal(full.shapeLabel, 'right_skewed');
  const extremePt = full.points.find((p) => p.value === 100);
  assert.ok(extremePt && (extremePt.boxClass === 'suspect' || extremePt.boxClass === 'highly_suspect'));

  const grouped = groupedDescriptiveStats([
    { lower: 10, upper: 20, freq: 4 },
    { lower: 20, upper: 30, freq: 10 },
    { lower: 30, upper: 40, freq: 6 },
  ]);
  assert.equal(grouped.totalFreq, 20);
  assert.equal(grouped.mean, 26);

  // 6. Counting & Compound probability Fréchet bounds
  assert.equal(combination(6, 2), 15);
  assert.equal(permutation(5, 2), 20);
  assert.equal(permWithRepetition(3, 4), 81);
  assert.equal(permCircular(5), 24);
  assert.equal(permMultiset([2, 2, 1]), 30);
  assert.equal(combWithRepetition(3, 2), 6);

  const bounds = compoundProbabilityBounds(0.7, 0.6);
  assert.ok(Math.abs(bounds.minIntersection - 0.3) < 1e-9);
  assert.ok(Math.abs(bounds.maxIntersection - 0.6) < 1e-9);
  const comp = compoundProbabilityMetrics(0.7, 0.6, 0.9); // clamps to 0.6
  assert.ok(Math.abs(comp.pAandB - 0.6) < 1e-9);
  assert.ok(Math.abs(comp.pAorB - 0.7) < 1e-9);

  // 7. All 7 discrete PMFs sum to 1 (exact or truncated tail >= 0.999)
  assert.ok(Math.abs(bernoulliPMF(0, 0.35) + bernoulliPMF(1, 0.35) - 1) < 1e-9);

  let binomSum = 0;
  for (let k = 0; k <= 8; k++) binomSum += spBinomialPMF(8, k, 0.3);
  assert.ok(Math.abs(binomSum - 1) < 1e-9);

  // Multinomial over n=3 trials, 3 categories => sum of all (x1+x2+x3=3) === 1
  let multiSum = 0;
  for (let x1 = 0; x1 <= 3; x1++) {
    for (let x2 = 0; x2 <= 3 - x1; x2++) {
      multiSum += multinomialPMF([x1, x2, 3 - x1 - x2], [0.2, 0.5, 0.3]);
    }
  }
  assert.ok(Math.abs(multiSum - 1) < 1e-9);

  // Negative Binomial (Guidebook Y >= r = 3, p = 0.5)
  let nbSum = 0;
  for (let y = 3; y <= 40; y++) nbSum += negativeBinomialPMF(y, 3, 0.5);
  assert.ok(Math.abs(nbSum - 1) < 1e-6);

  // Geometric (Y >= 1, p = 0.4)
  let geomSum = 0;
  for (let y = 1; y <= 50; y++) geomSum += geometricPMF(y, 0.4);
  assert.ok(Math.abs(geomSum - 1) < 1e-6);

  // Hypergeometric (N=12, K=5, n=4)
  let hypSum = 0;
  for (let x = 0; x <= 4; x++) hypSum += hypergeometricPMF(12, 5, 4, x);
  assert.ok(Math.abs(hypSum - 1) < 1e-9);

  // Poisson (lambda=2.5, t=1)
  let poisSum = 0;
  for (let k = 0; k <= 30; k++) poisSum += poissonPMF(2.5, k, 1);
  assert.ok(Math.abs(poisSum - 1) < 1e-9);

  // 8. All 6 continuous PDFs integrate to ~1 via Simpson's rule + CDF sanity
  const normInt = integrateSimpsons((x) => spNormalPDF(x, 5, 1.5), -5, 15, 400);
  assert.ok(Math.abs(normInt - 1) < 1e-4);
  assert.ok(Math.abs(normalCDF(5, 5, 1.5) - 0.5) < 1e-4);

  const uniInt = integrateSimpsons((x) => uniformPDF(x, 2, 8), 2, 8, 100);
  assert.ok(Math.abs(uniInt - 1) < 1e-6);
  assert.equal(uniformCDF(5, 2, 8), 0.5);

  const expInt = integrateSimpsons((x) => exponentialPDF(x, 0.8), 0, 25, 400);
  assert.ok(Math.abs(expInt - 1) < 1e-4);
  assert.ok(Math.abs(exponentialCDF(1, 0.8) - (1 - Math.exp(-0.8))) < 1e-9);

  const gamInt = integrateSimpsons((x) => gammaPDF(x, 3, 1.2), 1e-5, 25, 500);
  assert.ok(Math.abs(gamInt - 1) < 1e-3);

  const betInt = integrateSimpsons((x) => betaPDF(x, 2.5, 3.5), 1e-5, 1 - 1e-5, 300);
  assert.ok(Math.abs(betInt - 1) < 1e-3);

  const weiInt = integrateSimpsons((x) => weibullPDF(x, 2, 3), 1e-5, 18, 400);
  assert.ok(Math.abs(weiInt - 1) < 1e-4);
  assert.ok(Math.abs(weibullCDF(3, 2, 3) - (1 - Math.exp(-1))) < 1e-9);
});

test('Physics World pure evaluators (SI mechanics, fluids, rotation, waves, heat, circuits, EM, collisions)', () => {
  // 1. Kinematics: direction reversal causes distance > |displacement|
  const kin = kinematics1D(0, 12, -4, 5);
  assert.equal(kin.turnedAround, true);
  assert.equal(kin.turnTime, 3);
  assert.equal(kin.displacement, 10);
  assert.equal(kin.distanceTraveled, 26);

  const p30 = projectileMetrics(40, 30, 10);
  const p60 = projectileMetrics(40, 60, 10);
  assert.ok(Math.abs(p30.range - p60.range) < 1e-6);
  assert.ok(p60.maxHeight > p30.maxHeight);

  // 2. Newton & Friction (static holds vs kinetic slides) + Gravity 1/r^2
  const statFric = horizontalFrictionSolver(10, 30, 0.5, 0.3, 10); // max static = 50 N
  assert.equal(statFric.regime, 'static');
  assert.equal(statFric.actualFriction, 30);
  assert.equal(statFric.acceleration, 0);

  const kinFric = horizontalFrictionSolver(10, 70, 0.5, 0.3, 10); // kinetic = 30 N => a = 4 m/s^2
  assert.equal(kinFric.regime, 'kinetic');
  assert.equal(kinFric.acceleration, 4);

  const inc = inclinePlaneSolver(5, 30, 0.4, 0.2, 10); // mgsin30=25, f_s,max=0.4*50*cos30=17.32 -> slides
  assert.equal(inc.regime, 'kinetic');
  assert.ok(inc.acceleration > 0);

  const g1 = gravitationalForce(1e10, 1e10, 10);
  const g2 = gravitationalForce(1e10, 1e10, 20);
  assert.ok(Math.abs(g1.forceN / g2.forceN - 4) < 1e-9);

  // 3. Work & Energy conservation
  assert.ok(Math.abs(workByForce(50, 4, 60) - 100) < 1e-9);
  const em = workEnergyConservation({ massKg: 2, h0M: 5, v0Ms: 0, h1M: 0, g: 10 });
  assert.equal(em.ep0, 100);
  assert.equal(em.v1, 10);

  // 4. Fluids (Hydrostatic, Pascal, Archimedes, Bernoulli constriction)
  const hyd = hydrostaticPressure(101325, 1000, 10, 10);
  assert.equal(hyd.gaugePressurePa, 100000);
  assert.equal(pascalHydraulic(200, 0.02, 0.5).force2N, 5000);

  const arch = archimedesBuoyancy(600, 0.1, 1000, 10);
  assert.equal(arch.state, 'float');
  assert.ok(Math.abs(arch.submergedFraction - 0.6) < 1e-9);

  const bern = bernoulliContinuity({
    d1M: 0.2,
    d2M: 0.1,
    v1Ms: 2,
    p1Pa: 200000,
    h1M: 0,
    h2M: 0,
    rhoKgM3: 1000,
    g: 10,
  });
  assert.ok(Math.abs(bern.v2Ms - 8) < 1e-6);
  assert.ok(bern.p2Pa < 200000);
  assert.ok(Math.abs(bern.bernoulliConst1 - bern.bernoulliConst2) < 1e-6);

  // 5. Rotation & Dual Equilibrium (Sigma tau = 0 AND Sigma F_y = 0)
  assert.equal(momentOfInertia('solid_cylinder', 4, 2), 8);
  assert.equal(momentOfInertia('solid_sphere', 5, 2), 8);
  assert.equal(torqueAndRotation({ radiusM: 2, forceN: 10, angleDeg: 90, inertiaKgM2: 4 }).angularAccelRadS2, 5);

  const eqGood = leverEquilibriumCheck(4, 3, 6, 2, 100, 10);
  assert.equal(eqGood.isRotationalEq, true);
  assert.equal(eqGood.isTranslationalEq, true);
  assert.equal(eqGood.isFullEq, true);

  const eqBadForce = leverEquilibriumCheck(4, 3, 6, 2, 80, 10);
  assert.equal(eqBadForce.isRotationalEq, true);
  assert.equal(eqBadForce.isTranslationalEq, false);
  assert.equal(eqBadForce.isFullEq, false);

  // 6. Waves & Sound
  assert.equal(waveBasicMetrics(2, 50).speedMs, 100);
  const sw = standingWaveString(1.2, 40, 0.01, 3);
  assert.equal(sw.nodes, 4);
  assert.equal(sw.antinodes, 3);
  assert.ok(Math.abs(soundDecibel(1e-5) - 70) < 1e-9);
  const dop = dopplerFrequency({
    fSourceHz: 600,
    vSoundMs: 340,
    vObserverMs: 0,
    vSourceMs: 40,
    observerApproaching: false,
    sourceApproaching: true,
  });
  assert.equal(dop, 680);

  // 7. Heat & Thermodynamics (Heating plateau, Black calorimetry, Conduction/Convection/Stefan-Boltzmann)
  assert.equal(waterHeatingCurve(1, 100).phase, 'Melebur (Es+Air)');
  assert.equal(waterHeatingCurve(1, 100).tempC, 0);
  const cal = blackCalorimetryEquilibrium({
    m1Kg: 2,
    c1JPerKgK: 4200,
    t1C: 20,
    m2Kg: 2,
    c2JPerKgK: 4200,
    t2C: 80,
  });
  assert.equal(cal.tEqC, 50);
  assert.equal(conductionRateW(200, 0.5, 40, 0.2), 20000);
  assert.equal(convectionRateW(25, 2, 10), 500);
  const r1 = radiationNetRateW(1, 1, 300, 0);
  const r2 = radiationNetRateW(1, 1, 600, 0);
  assert.ok(Math.abs(r2 / r1 - 16) < 1e-9);

  // 8. DC Circuits (power conservation across topologies)
  for (const topo of ['single', 'series', 'parallel', 'mixed'] as const) {
    const c = dcCircuitSolver(topo, 24, 4, 6, 12);
    assert.ok(Math.abs(c.totalPowerW - c.powerCheckSumW) < 1e-6, `power mismatch on ${topo}`);
  }
  assert.equal(dcCircuitSolver('mixed', 24, 4, 6, 12).rEqOhm, 8);

  // 9. Electromagnetic Induction
  const phi0 = magneticFluxWb(0.5, 0.2, 0);
  assert.ok(Math.abs(phi0 - 0.1) < 1e-9);
  assert.equal(faradayInducedEmf(100, 0.1, 0.1, 0.5), 0);
  assert.ok(Math.abs(faradayInducedEmf(100, 0.1, 0.02, 0.4) - 20) < 1e-9);
  assert.equal(acGeneratorMetrics(50, 0.2, 0.1, 10, 0).maxEmfV, 10);
  const tr = idealTransformer(220, 100, 500, 5);
  assert.equal(tr.vsV, 1100);
  assert.equal(tr.isA, 1);
  assert.equal(tr.kind, 'step_up');

  // 10. Impulse & Momentum (general 1D v1, v2)
  assert.deepEqual(impulseTriangle(400, 0.05), { impulseNs: 10, avgForceN: 200 });
  const col = collision1D({ m1Kg: 2, v1Ms: 6, m2Kg: 4, v2Ms: -3, restitutionE: 1 });
  assert.ok(Math.abs(col.pBeforeKgMs - col.pAfterKgMs) < 1e-9);
  assert.ok(Math.abs(col.keLostJ) < 1e-9);
  assert.equal(col.collisionType, 'elastic');
  const colInel = collision1D({ m1Kg: 2, v1Ms: 6, m2Kg: 4, v2Ms: -3, restitutionE: 0 });
  assert.equal(colInel.v1AfterMs, colInel.v2AfterMs);
  assert.ok(colInel.keLostJ > 0);
});

test('Statistical World (6 topics, 24 lessons, 68 Q) and Physics World (10 topics, 35 lessons, 90 Q) integrity, Arena quotas, and strict viz registries', () => {
  const statsTopics = getTopicsByWorld('stats');
  const physTopics = getTopicsByWorld('physics');
  assert.equal(statsTopics.length, 6);
  assert.equal(physTopics.length, 10);

  const seenLessonIds = new Set<string>();
  let statsLessonTotal = 0;
  let physLessonTotal = 0;

  for (const t of statsTopics) {
    assert.ok(EXPECTED_STATS_VIZ_KEYS.has(t.vizType), `unknown stats vizType ${t.vizType}`);
    assert.equal(t.contentVerified, true, `stats topic ${t.id} should be contentVerified: true`);
    assert.equal(t.verificationStatus, 'verified_against_guidebook');
    assert.ok(t.sourceRef?.page?.includes('hlm.'), `stats topic ${t.id} missing guidebook page ref`);
    statsLessonTotal += t.lessons.length;

    const topicQ = getQuestionsByTopic(t.id);
    assert.ok(topicQ.length >= 10, `stats topic ${t.id} expected >= 10 questions (got ${topicQ.length})`);

    const seenInTopic = new Set<string>();
    for (const l of t.lessons) {
      assert.ok(!seenLessonIds.has(l.id), `duplicate stats lesson id ${l.id}`);
      seenLessonIds.add(l.id);
      for (const qId of l.questionIds) {
        assert.ok(!seenInTopic.has(qId), `duplicate question ${qId} across lessons of ${t.id}`);
        seenInTopic.add(qId);
        assert.ok(topicQ.some((q) => q.id === qId), `stats lesson ${l.id} references unknown question ${qId}`);
      }
    }
  }

  for (const t of physTopics) {
    assert.ok(EXPECTED_PHYSICS_VIZ_KEYS.has(t.vizType), `unknown physics vizType ${t.vizType}`);
    assert.equal(t.contentVerified, false, `physics topic ${t.id} must NOT claim full guidebook content verification`);
    assert.equal(t.verificationStatus, 'source_matched');
    assert.ok(t.sourceRef?.page?.includes('hlm.'), `physics topic ${t.id} missing hlm. 15-16 sourceRef`);
    physLessonTotal += t.lessons.length;

    const topicQ = getQuestionsByTopic(t.id);
    assert.ok(topicQ.length >= 9, `physics topic ${t.id} expected >= 9 questions (got ${topicQ.length})`);

    const seenInTopic = new Set<string>();
    for (const l of t.lessons) {
      assert.ok(!seenLessonIds.has(l.id), `duplicate physics lesson id ${l.id}`);
      seenLessonIds.add(l.id);
      for (const qId of l.questionIds) {
        assert.ok(!seenInTopic.has(qId), `duplicate question ${qId} across lessons of ${t.id}`);
        seenInTopic.add(qId);
        assert.ok(topicQ.some((q) => q.id === qId), `physics lesson ${l.id} references unknown question ${qId}`);
      }
    }
  }

  assert.equal(statsLessonTotal, 24);
  assert.equal(physLessonTotal, 36);

  const statsQuestions = ALL_QUESTIONS.filter((q) => q.worldId === 'stats');
  const physQuestions = ALL_QUESTIONS.filter((q) => q.worldId === 'physics');
  assert.equal(statsQuestions.length, 68);
  assert.equal(physQuestions.length, 90);

  // Arena Official Preliminary quotas: 15 Stats MCQ + 10 Physics MCQ
  const isArenaEligible = (q: (typeof ALL_QUESTIONS)[number]) =>
    (q.type === 'multiple_choice' || q.type === 'graph_interpretation' || q.type === 'reading') &&
    Boolean(q.options && q.options.length >= 2);
  const statsArenaMcq = statsQuestions.filter(isArenaEligible);
  const physArenaMcq = physQuestions.filter(isArenaEligible);
  assert.ok(statsArenaMcq.length >= 15, `expected >= 15 Arena-eligible stats MCQs (got ${statsArenaMcq.length})`);
  assert.ok(physArenaMcq.length >= 10, `expected >= 10 Arena-eligible physics MCQs (got ${physArenaMcq.length})`);

  // Verify strict viz registries in StatsLabs.tsx and PhysicsLabs.tsx contain exact keys & error fallback
  const here = path.dirname(fileURLToPath(import.meta.url));
  const statsLabsSrc = fs.readFileSync(path.resolve(here, '../components/visualizations/StatsLabs.tsx'), 'utf8');
  const physLabsSrc = fs.readFileSync(path.resolve(here, '../components/visualizations/PhysicsLabs.tsx'), 'utf8');
  for (const key of EXPECTED_STATS_VIZ_KEYS) {
    assert.ok(statsLabsSrc.includes(`${key}:`), `StatsLabs registry missing key ${key}`);
  }
  for (const key of EXPECTED_PHYSICS_VIZ_KEYS) {
    assert.ok(physLabsSrc.includes(`${key}:`), `PhysicsLabs registry missing key ${key}`);
  }
  assert.ok(statsLabsSrc.includes('if (!Component)'), 'StatsLabs should guard unknown vizType explicitly');
  assert.ok(physLabsSrc.includes('if (!Component)'), 'PhysicsLabs should guard unknown vizType explicitly');
});

const EXPECTED_LANG_VIZ_KEYS = new Set([
  'lang_paragraph',
  'lang_mainidea',
  'lang_tone',
  'lang_vocab',
  'lang_voice',
  'lang_conversation',
  'lang_tenses',
  'lang_structure',
  'lang_figurative',
]);

test('English World Reconstruction: 9 topics in 3 Strands, honest Guidebook meta, non-templated lessons, and 81 verified questions', () => {
  const langTopics = getTopicsByWorld('language');
  assert.equal(langTopics.length, 9);

  // Strand organization matches Guidebook IE 101 pp. 16-17 architecture
  assert.deepEqual(
    langTopics.filter((t) => t.strand === 'reading_comprehension').map((t) => t.id),
    ENGLISH_STRAND_META.reading_comprehension.topicIds
  );
  assert.deepEqual(
    langTopics.filter((t) => t.strand === 'grammar_architecture').map((t) => t.id),
    ENGLISH_STRAND_META.grammar_architecture.topicIds
  );
  assert.deepEqual(
    langTopics.filter((t) => t.strand === 'conversational_pragmatics').map((t) => t.id),
    ENGLISH_STRAND_META.conversational_pragmatics.topicIds
  );

  // Official Topic 5 preserves exact syllabus label "Active and Passive Word"
  const topic5 = langTopics.find((t) => t.id === 'lang-05');
  assert.ok(topic5);
  assert.equal(topic5.title, 'Active and Passive Word');
  assert.ok(topic5.englishTerm?.toLowerCase().includes('passive voice'));

  const seenLessonIds = new Set<string>();
  let totalEnglishLessons = 0;

  for (const t of langTopics) {
    assert.ok(EXPECTED_LANG_VIZ_KEYS.has(t.vizType), `unknown lang vizType ${t.vizType}`);
    assert.equal(t.contentVerified, false, `lang topic ${t.id} must NOT claim full guidebook content verification`);
    assert.equal(t.verificationStatus, 'source_matched');
    assert.ok(
      t.sourceRef?.page?.includes('16') || t.sourceRef?.page?.includes('17'),
      `lang topic ${t.id} missing Guidebook hlm. 16-17 ref`
    );
    assert.ok(t.lessons.length >= 3, `lang topic ${t.id} expected >= 3 lessons`);
    totalEnglishLessons += t.lessons.length;

    const topicQ = getQuestionsByTopic(t.id);
    assert.ok(topicQ.length >= 8, `lang topic ${t.id} expected >= 8 questions (got ${topicQ.length})`);
    assert.ok(topicQ.some((q) => q.difficulty === 'easy'), `${t.id} missing easy question`);
    assert.ok(topicQ.some((q) => q.difficulty === 'medium'), `${t.id} missing medium question`);
    assert.ok(topicQ.some((q) => q.difficulty === 'hard'), `${t.id} missing hard question`);

    const seenInTopic = new Set<string>();
    const exampleProblems = new Set<string>();
    for (const l of t.lessons) {
      assert.ok(!seenLessonIds.has(l.id), `duplicate lang lesson id ${l.id}`);
      seenLessonIds.add(l.id);
      if (l.workedExample) {
        assert.ok(
          !exampleProblems.has(l.workedExample.problem),
          `repeated workedExample problem detected in ${l.id}`
        );
        exampleProblems.add(l.workedExample.problem);
      }
      for (const qId of l.questionIds) {
        assert.ok(!seenInTopic.has(qId), `duplicate question ${qId} across lessons of ${t.id}`);
        seenInTopic.add(qId);
        assert.ok(topicQ.some((q) => q.id === qId), `lesson ${l.id} references unknown question ${qId}`);
      }
    }
  }
  assert.equal(totalEnglishLessons, 36);

  const langQuestions = ALL_QUESTIONS.filter((q) => q.worldId === 'language');
  assert.equal(langQuestions.length, 81);

  // Arena Official Preliminary quota requires >= 15 MCQ/reading questions for English
  const arenaEligible = langQuestions.filter(
    (q) =>
      (q.type === 'multiple_choice' || q.type === 'graph_interpretation' || q.type === 'reading') &&
      Boolean(q.options && q.options.length >= 2)
  );
  assert.ok(arenaEligible.length >= 15, `expected >= 15 Arena English MCQs (got ${arenaEligible.length})`);

  // Verify every passageId, dialogueId, and verbatim textualEvidence quote matches its passage
  assert.ok(READING_PASSAGES.length >= 5);
  assert.ok(READING_PASSAGES.some((p) => p.difficulty === 'foundation'));
  assert.ok(READING_PASSAGES.some((p) => p.difficulty === 'intermediate'));
  assert.ok(READING_PASSAGES.some((p) => p.difficulty === 'advanced'));
  assert.ok(DIALOGUE_SCRIPTS.length >= 4);

  for (const pas of READING_PASSAGES) {
    assert.ok(pas.questionIds.length >= 4, `passage ${pas.id} expected >= 4 questions`);
    for (const qId of pas.questionIds) {
      assert.ok(langQuestions.some((q) => q.id === qId), `passage ${pas.id} references missing question ${qId}`);
    }
  }
  for (const dlg of DIALOGUE_SCRIPTS) {
    assert.ok(dlg.questionIds.length >= 1);
    for (const qId of dlg.questionIds) {
      assert.ok(langQuestions.some((q) => q.id === qId), `dialogue ${dlg.id} references missing question ${qId}`);
    }
  }

  for (const q of langQuestions) {
    assert.equal(q.verificationStatus, 'source_matched');
    if (q.passageId) {
      const pas = PASSAGE_MAP[q.passageId];
      assert.ok(pas, `question ${q.id} references missing passage ${q.passageId}`);
      if (q.textualEvidence) {
        assert.ok(
          verifyTextualEvidenceInPassage(q.textualEvidence, flattenPassageText(pas)),
          `textualEvidence mismatch against PASSAGE_MAP on ${q.id}`
        );
      }
    }
    if (q.dialogueId) {
      assert.ok(DIALOGUE_MAP[q.dialogueId], `question ${q.id} references missing dialogue ${q.dialogueId}`);
    }
    if (q.textualEvidence && q.passage) {
      assert.ok(
        verifyTextualEvidenceInPassage(q.textualEvidence, q.passage),
        `textualEvidence not verbatim in question.passage on ${q.id}`
      );
    }
  }
});

test('English linguistic engines: 12 tenses, voice intransitive trap, 4-competency diagnostics, and strict LanguageLabs registry', () => {
  assert.equal(ALL_12_TENSES.length, 12);
  assert.equal(new Set(ALL_12_TENSES.map((t) => t.id)).size, 12);
  assert.ok(VOICE_SCENARIOS.some((s) => s.isTransitive));
  assert.ok(VOICE_SCENARIOS.some((s) => !s.isTransitive));

  // Verify 4-competency separation and remedial misconception mapping
  const langQs = ALL_QUESTIONS.filter((q) => q.worldId === 'language');
  const mainIdeaQ = langQs.find((q) => q.id === 'ql-02-1')!;
  const vocabQ = langQs.find((q) => q.id === 'ql-04-1')!;
  const tenseQ = langQs.find((q) => q.id === 'ql-07-1')!;
  const pragmaticQ = langQs.find((q) => q.id === 'ql-06-1')!;

  const sampleAttempts = [
    {
      id: 'a1',
      questionId: mainIdeaQ.id,
      topicId: mainIdeaQ.topicId,
      worldId: 'language' as const,
      correct: false,
      difficulty: mainIdeaQ.difficulty,
      responseTimeMs: 12_000,
      errorCategory: 'interpretation' as const,
      timestamp: 1000,
      source: 'practice' as const,
    },
    {
      id: 'a2',
      questionId: vocabQ.id,
      topicId: vocabQ.topicId,
      worldId: 'language' as const,
      correct: true,
      difficulty: vocabQ.difficulty,
      responseTimeMs: 9_000,
      timestamp: 2000,
      source: 'practice' as const,
    },
    {
      id: 'a3',
      questionId: tenseQ.id,
      topicId: tenseQ.topicId,
      worldId: 'language' as const,
      correct: false,
      difficulty: tenseQ.difficulty,
      responseTimeMs: 15_000,
      errorCategory: 'conceptual' as const,
      timestamp: 3000,
      source: 'practice' as const,
    },
    {
      id: 'a4',
      questionId: pragmaticQ.id,
      topicId: pragmaticQ.topicId,
      worldId: 'language' as const,
      correct: true,
      difficulty: pragmaticQ.difficulty,
      responseTimeMs: 10_000,
      timestamp: 4000,
      source: 'practice' as const,
    },
  ];

  const diag = computeEnglishCompetencyProfile(sampleAttempts, ALL_QUESTIONS, {});
  assert.equal(diag.totalAttempts, 4);
  assert.equal(diag.overallAccuracy, 50);
  assert.equal(diag.competencies.length, 4);
  assert.equal(diag.competencies.find((c) => c.competency === 'vocabulary_in_context')?.accuracy, 100);
  assert.equal(diag.competencies.find((c) => c.competency === 'grammar_accuracy')?.accuracy, 0);
  assert.ok(diag.remedialRecommendations.length >= 2);
  assert.ok(diag.remedialRecommendations.some((r) => r.topicId === 'lang-07' || r.topicId === 'lang-02'));

  // Verify strict LanguageLabs registry keys and unknown fallback guard
  const here = path.dirname(fileURLToPath(import.meta.url));
  const langLabsSrc = fs.readFileSync(path.resolve(here, '../components/visualizations/LanguageLabs.tsx'), 'utf8');
  for (const key of EXPECTED_LANG_VIZ_KEYS) {
    assert.ok(langLabsSrc.includes(`${key}:`), `LanguageLabs registry missing key ${key}`);
  }
  assert.ok(langLabsSrc.includes('if (!Component)'), 'LanguageLabs should guard unknown vizType explicitly');
});

test('Strategic IE ITS 22nd Preliminary Planner: timeline invariants, strict prerequisite chain, 6-world balance, and zero mock after Jan 6', () => {
  const schedule = buildStrategicPreliminarySchedule();
  assert.ok(schedule.length >= 25);

  // Zero duplicate planKeys
  const planKeys = new Set(schedule.map((s) => s.planKey ?? s.id));
  assert.equal(planKeys.size, schedule.length);

  // Dec 29 MUST have 0 study agendas
  assert.equal(schedule.filter((s) => s.date === '2026-12-29').length, 0);

  // Every topicId and lessonId must exist in the official 65-topic curriculum
  for (const item of schedule) {
    const topic = getTopicById(item.topicId);
    assert.ok(topic, `schedule references unknown topicId ${item.topicId}`);
    assert.equal(topic.worldId, item.worldId, `worldId mismatch on ${item.planKey}`);
    if (item.lessonId) {
      assert.ok(
        topic.lessons.some((l) => l.id === item.lessonId),
        `schedule references unknown lessonId ${item.lessonId} on ${item.topicId}`
      );
    }
  }

  // Core + Consolidation (Dec 30 - Jan 5) must strictly satisfy prerequisites on earlier dates
  const learningPhase = schedule.filter((s) => s.date >= '2026-12-30' && s.date <= '2027-01-05');
  const firstScheduledDate = new Map<string, string>();
  for (const item of learningPhase) {
    const prev = firstScheduledDate.get(item.topicId);
    if (!prev || item.date < prev) firstScheduledDate.set(item.topicId, item.date);
  }
  for (const item of learningPhase) {
    const topic = getTopicById(item.topicId)!;
    for (const prereqId of topic.prerequisites) {
      const prereqDate = firstScheduledDate.get(prereqId);
      assert.ok(prereqDate, `prerequisite ${prereqId} for ${item.topicId} missing from Dec 30-Jan 5 schedule`);
      assert.ok(
        prereqDate < item.date,
        `prerequisite ${prereqId} (${prereqDate}) must be earlier than ${item.topicId} (${item.date})`
      );
    }
  }

  // Weight alignment: 15-Q worlds (stats, language, economics, industrial) get 4 sessions; 10-Q worlds (math, physics) get 3
  const countsByWorld = new Map<string, number>();
  for (const item of learningPhase) {
    countsByWorld.set(item.worldId, (countsByWorld.get(item.worldId) ?? 0) + 1);
  }
  assert.equal(countsByWorld.get('math'), 3);
  assert.equal(countsByWorld.get('physics'), 3);
  assert.equal(countsByWorld.get('stats'), 4);
  assert.equal(countsByWorld.get('language'), 4);
  assert.equal(countsByWorld.get('economics'), 4);
  assert.equal(countsByWorld.get('industrial'), 4);

  // Only ONE full mock exam on Jan 6 (150m) and NONE after Jan 6
  const mocks = schedule.filter((s) => s.activityKind === 'mock_exam');
  assert.equal(mocks.length, 1);
  assert.equal(mocks[0].date, '2027-01-06');
  assert.equal(mocks[0].durationMinutes, 150);
  assert.equal(schedule.filter((s) => s.date > '2027-01-06' && s.activityKind === 'mock_exam').length, 0);

  // Jan 7 analysis, Jan 8 three adaptive remediations, Jan 9 light practice, Jan 10 recovery, Jan 11 competition
  assert.ok(schedule.some((s) => s.date === '2027-01-07' && s.activityKind === 'analysis'));
  assert.equal(schedule.filter((s) => s.date === '2027-01-08' && s.activityKind === 'remediation' && s.isAdaptiveSlot).length, 3);
  assert.ok(schedule.some((s) => s.date === '2027-01-09' && s.activityKind === 'light_practice'));
  assert.ok(schedule.some((s) => s.date === '2027-01-10' && s.activityKind === 'recovery'));
  assert.ok(schedule.some((s) => s.date === '2027-01-11' && s.activityKind === 'competition'));
});

test('Safe planner migration, user-edit preservation, and dynamic weakness engine (never fabricates pre-exam data)', () => {
  const fresh = createInitialAcademyState();
  assert.equal(fresh.plannerMeta?.seededPlanVersion, PLANNER_PLAN_VERSION);
  assert.ok(fresh.schedule.length >= 25);

  // 1. Legacy empty schedule (no plannerMeta) gets seeded while preserving mastery & attempts
  const legacyEmpty = {
    ...fresh,
    schedule: [],
    plannerMeta: undefined,
    profile: { ...fresh.profile, xp: 120 },
  };
  const migratedEmpty = migrateAcademyStateWithPlanner(legacyEmpty);
  assert.ok(migratedEmpty.schedule.length >= 25);
  assert.equal(migratedEmpty.profile.xp, 120);
  assert.equal(migratedEmpty.plannerMeta?.seededPlanVersion, PLANNER_PLAN_VERSION);

  // 2. Legacy non-empty user schedule (no plannerMeta) is NEVER overwritten
  const customItem = {
    id: 'user-custom-1',
    date: '2027-01-02',
    worldId: 'math' as const,
    topicId: 'math-02',
    lessonTitle: 'Matriks Custom',
    durationMinutes: 40,
    priority: 'high' as const,
    status: 'in_progress' as const,
    progressPct: 50,
    isUserDefined: true,
  };
  const legacyWithUserSchedule = {
    ...fresh,
    schedule: [customItem],
    plannerMeta: undefined,
  };
  const migratedCustom = migrateAcademyStateWithPlanner(legacyWithUserSchedule);
  assert.equal(migratedCustom.schedule.length, 1);
  assert.equal(migratedCustom.schedule[0].id, 'user-custom-1');

  // 3. Intentionally deleted items stay deleted when plannerMeta already matches
  const userDeletedAll = {
    ...fresh,
    schedule: [],
  };
  assert.equal(migrateAcademyStateWithPlanner(userDeletedAll).schedule.length, 0);

  // mergeMissingDefaultSchedule only restores missing defaults without duplicating custom items
  const merged = mergeMissingDefaultSchedule([customItem]);
  assert.ok(merged.some((s) => s.id === 'user-custom-1'));
  assert.ok(merged.length > 20);
  const mergedTwice = mergeMissingDefaultSchedule(merged);
  assert.equal(mergedTwice.length, merged.length);

  // 4. Before any ExamAttempt exists, weakness report MUST NOT fabricate weaknesses
  const preExamReport = computeTopPreliminaryWeaknesses(fresh, ALL_QUESTIONS);
  assert.equal(preExamReport.hasSimulationData, false);
  assert.equal(preExamReport.weaknesses.length, 0);
  const slot1 = fresh.schedule.find((s) => s.planKey === 'prelim-2027-01-08-remediation-1')!;
  const resolvedWaiting = resolveAdaptiveScheduleItem(slot1, preExamReport);
  assert.ok(resolvedWaiting.lessonTitle.includes('Menunggu Hasil Simulasi'));

  // 5. After real ExamAttempt exists, weakness report ranks Top 3 weakest weighted subjects accurately
  const stateWithExam: AcademyState = {
    ...fresh,
    examAttempts: [
      {
        id: 'exam-sim-1',
        mode: 'mock_exam' as const,
        title: 'Simulasi Preliminary IE Games 22nd Edition',
        startedAt: 1000,
        completedAt: 2000,
        durationLimitSeconds: 9000,
        elapsedSeconds: 8200,
        totalQuestions: 80,
        correctCount: 50,
        accuracy: 63,
        worldIds: ['math', 'physics', 'stats', 'language', 'economics', 'industrial'],
        answers: {},
        flaggedIds: [],
        questionIds: ALL_QUESTIONS.slice(0, 10).map((q) => q.id),
        errorBreakdown: {
          conceptual: 12,
          formula_selection: 8,
          calculation: 5,
          interpretation: 3,
          procedural: 2,
          time_management: 0,
        },
        difficultyBreakdown: {
          easy: { total: 30, correct: 25 },
          medium: { total: 30, correct: 18 },
          hard: { total: 20, correct: 7 },
          advanced: { total: 0, correct: 0 },
        },
        subjectBreakdown: {
          math: { total: 10, correct: 8 },
          physics: { total: 10, correct: 7 },
          stats: { total: 15, correct: 5 }, // lowest 15-Q subject -> #1
          language: { total: 15, correct: 12 },
          economics: { total: 15, correct: 7 }, // 2nd lowest 15-Q -> #2
          industrial: { total: 15, correct: 11 }, // 3rd -> #3 or physics
        },
      },
    ],
  };
  const postExamReport = computeTopPreliminaryWeaknesses(stateWithExam, ALL_QUESTIONS);
  assert.equal(postExamReport.hasSimulationData, true);
  assert.equal(postExamReport.weaknesses.length, 3);
  assert.equal(postExamReport.weaknesses[0].worldId, 'stats');
  assert.equal(postExamReport.weaknesses[1].worldId, 'economics');

  const hydratedSlot1 = resolveAdaptiveScheduleItem(slot1, postExamReport);
  assert.equal(hydratedSlot1.worldId, 'stats');
  assert.ok(hydratedSlot1.lessonTitle.includes('Remediasi #1'));

  const metrics = computePlannerMetrics(fresh.schedule, fresh.mastery);
  assert.equal(metrics.doneSessions, 0);
  assert.equal(metrics.masteredTopicsCount, 0);
});

test('All 65 topics enforce normalized checkpoint thresholds (no 6700%/7500% bug) and 10–15 tiered checkpoint exams', () => {
  // Defensive normalizer
  assert.equal(normalizeCheckpointThreshold(0.75), 0.75);
  assert.equal(normalizeCheckpointThreshold(0.67), 0.67);
  assert.equal(normalizeCheckpointThreshold(75), 0.75);
  assert.equal(normalizeCheckpointThreshold(67), 0.67);
  assert.equal(normalizeCheckpointThreshold(undefined), 0.7);
  assert.equal(normalizeCheckpointThreshold(0), 0.7);
  assert.equal(normalizeCheckpointThreshold(150), 1);

  let checkpointCount = 0;
  for (const topic of ALL_TOPICS) {
    for (const lesson of topic.lessons) {
      if (lesson.checkpointPassThreshold !== undefined) {
        assert.ok(
          lesson.checkpointPassThreshold > 0 && lesson.checkpointPassThreshold <= 1,
          `lesson ${lesson.id} has unnormalized checkpointPassThreshold: ${lesson.checkpointPassThreshold}`
        );
      }

      if (lesson.kind === 'checkpoint') {
        checkpointCount++;
        const exam = buildTieredCheckpointQuestions({
          topic,
          lesson,
          allTopics: ALL_TOPICS,
          allQuestions: ALL_QUESTIONS,
          minCount: 10,
          maxCount: 15,
          targetCount: 12,
        });
        assert.ok(
          exam.length >= 10 && exam.length <= 15,
          `checkpoint ${lesson.id} expected 10–15 questions (got ${exam.length})`
        );
        // Zero duplicate ids
        assert.equal(new Set(exam.map((q) => q.id)).size, exam.length, `duplicate questions in checkpoint ${lesson.id}`);
        // All dedicated checkpoint questions preserved
        for (const qId of lesson.questionIds) {
          assert.ok(exam.some((q) => q.id === qId), `checkpoint ${lesson.id} dropped its own question ${qId}`);
        }
        // Strictly ordered from easiest to hardest
        for (let i = 1; i < exam.length; i++) {
          assert.ok(
            DIFFICULTY_RANK[exam[i - 1].difficulty] <= DIFFICULTY_RANK[exam[i].difficulty],
            `checkpoint ${lesson.id} not sorted easy→advanced at index ${i}`
          );
        }
      }
    }
  }
  assert.ok(checkpointCount >= 65, `expected at least 65 checkpoints across curriculum (got ${checkpointCount})`);

  // Economics specifically: 11 topics × 12 Q = 132 Q, every topic has ALL 4 difficulty tiers + derivationSteps
  const econTopics = getTopicsByWorld('economics');
  const econQs = ALL_QUESTIONS.filter((q) => q.worldId === 'economics');
  assert.equal(econQs.length, 132);
  for (const t of econTopics) {
    const tQs = getQuestionsByTopic(t.id);
    assert.equal(tQs.length, 12, `expected 12 questions in ${t.id} (got ${tQs.length})`);
    for (const diff of ['easy', 'medium', 'hard', 'advanced'] as const) {
      assert.ok(tQs.some((q) => q.difficulty === diff), `econ topic ${t.id} missing difficulty tier '${diff}'`);
    }
    assert.ok(
      t.lessons.some((l) => (l.derivationSteps?.length ?? 0) > 0),
      `econ topic ${t.id} should include logical derivationSteps`
    );
  }

  // PTSI specifically: 13 topics × 12 Q = 156 Q, every topic has ALL 4 difficulty tiers + derivationSteps + clean prose
  const indTopics = getTopicsByWorld('industrial');
  const indQs = ALL_QUESTIONS.filter((q) => q.worldId === 'industrial');
  assert.equal(indQs.length, 156);
  for (const t of indTopics) {
    const tQs = getQuestionsByTopic(t.id);
    assert.equal(tQs.length, 12, `expected 12 questions in ${t.id} (got ${tQs.length})`);
    for (const diff of ['easy', 'medium', 'hard', 'advanced'] as const) {
      assert.ok(tQs.some((q) => q.difficulty === diff), `ind topic ${t.id} missing difficulty tier '${diff}'`);
    }
    assert.ok(
      t.lessons.some((l) => (l.derivationSteps?.length ?? 0) > 0),
      `ind topic ${t.id} should include logical derivationSteps`
    );
    for (const l of t.lessons) {
      assert.ok(!l.intro.includes('CORE (Guidebook'), `ind lesson ${l.id} still has raw CORE (Guidebook prefix`);
    }
  }
  for (const q of indQs) {
    assert.ok(!/\bhlm\./i.test(q.prompt), `ind question ${q.id} prompt still cites hlm.`);
    assert.ok(!/\bhlm\./i.test(q.explanation), `ind question ${q.id} explanation still cites hlm.`);
    assert.ok(!/\bhlm\./i.test(q.competency), `ind question ${q.id} competency still cites hlm.`);
  }

  // Tier summary helper accuracy
  const sampleTopic = getTopicById('econ-01')!;
  const sampleCp = sampleTopic.lessons.find((l) => l.kind === 'checkpoint')!;
  const exam = buildTieredCheckpointQuestions({
    topic: sampleTopic,
    lesson: sampleCp,
    allTopics: ALL_TOPICS,
    allQuestions: ALL_QUESTIONS,
  });
  const answers: Record<string, boolean> = {};
  exam.forEach((q, idx) => {
    answers[q.id] = idx % 2 === 0;
  });
  const summaries = summarizeCheckpointByTier(exam, answers);
  assert.equal(summaries.length, 4);
  assert.equal(summaries.reduce((acc, s) => acc + s.total, 0), exam.length);
});

test('Economics Duolingo-style dynamic flows cover all 33 lessons with zero dropped questions or markdown leaks', () => {
  const econTopics = getTopicsByWorld('economics');
  assert.equal(econTopics.length, 11);

  let lessonCount = 0;
  for (const topic of econTopics) {
    for (const lesson of topic.lessons) {
      lessonCount += 1;
      const custom = ECON_FLOW_MAP[lesson.id];
      assert.ok(custom && custom.length >= 3, `econ lesson ${lesson.id} missing bespoke dynamic flow`);

      const resolved = resolveLessonFlow(topic, lesson, ALL_QUESTIONS, custom);
      const serialized = JSON.stringify(resolved);
      assert.ok(!serialized.includes('**'), `econ flow ${lesson.id} contains raw markdown asterisks`);

      if (lesson.kind === 'checkpoint') {
        assert.ok(
          resolved.some((s) => s.kind === 'checkpoint_exam'),
          `econ checkpoint ${lesson.id} missing checkpoint_exam step`
        );
        assert.ok(
          resolved.some((s) => s.kind === 'mini_check'),
          `econ checkpoint ${lesson.id} missing warm-up mini_check`
        );
      } else {
        assert.ok(
          resolved.some((s) => s.kind === 'mini_check') && resolved.some((s) => s.kind === 'viz'),
          `econ lesson ${lesson.id} should include both mini_check and interactive viz steps`
        );
        const qIds = resolved
          .filter((s) => s.kind === 'question')
          .map((s) => (s.kind === 'question' ? s.questionId : ''));
        for (const expectedQ of lesson.questionIds) {
          assert.ok(
            qIds.includes(expectedQ),
            `econ flow ${lesson.id} dropped question ${expectedQ}`
          );
        }
      }
    }
  }
  assert.equal(lessonCount, 33);

  // Auto-synthesizer keeps non-Economics worlds working cleanly
  const sampleInd = getTopicById('ind-06')!;
  const sampleIndLesson = sampleInd.lessons[1];
  const autoFlow = resolveLessonFlow(sampleInd, sampleIndLesson, ALL_QUESTIONS);
  assert.ok(autoFlow.length >= 5, 'auto-synthesized PTSI flow should split content into bite-sized steps');
  assert.ok(autoFlow.some((s) => s.kind === 'viz'));
  assert.ok(autoFlow.some((s) => s.kind === 'example_walk'));

  // Progress & mini-check helpers
  assert.equal(computeFlowProgress({ stepIndex: 0, totalSteps: 10, isDone: false, isInCheckpointExam: false }), 10);
  assert.equal(computeFlowProgress({ stepIndex: 9, totalSteps: 10, isDone: true, isInCheckpointExam: false }), 100);
  assert.ok(
    computeFlowProgress({
      stepIndex: 2,
      totalSteps: 3,
      isDone: false,
      isInCheckpointExam: true,
      examQuestionIndex: 5,
      examQuestionTotal: 12,
    }) > 70
  );

  const miniSteps = ECON_FLOW_MAP['econ-01-l1'];
  const summary = summarizeMiniChecks(miniSteps, { 'e01l1-mc-oc': true });
  assert.equal(summary.total, 1);
  assert.equal(summary.answered, 1);
  assert.equal(summary.correct, 1);
});

test('PTSI memory-first active-recall flows cover all 39 lessons with valid drills, zero dropped questions or markdown leaks', () => {
  const indTopics = getTopicsByWorld('industrial');
  assert.equal(indTopics.length, 13);

  let lessonCount = 0;
  let flashcardSteps = 0;
  let sorterSteps = 0;
  let sequenceSteps = 0;

  for (const topic of indTopics) {
    for (const lesson of topic.lessons) {
      lessonCount += 1;
      const custom = IND_FLOW_MAP[lesson.id];
      assert.ok(custom && custom.length >= 2, `PTSI lesson ${lesson.id} missing bespoke memory-first flow`);

      const resolved = resolveLessonFlow(topic, lesson, ALL_QUESTIONS, custom);
      const serialized = JSON.stringify(resolved);
      assert.ok(!serialized.includes('**'), `PTSI flow ${lesson.id} contains raw markdown asterisks`);

      // Validate sorter buckets & sequence steps
      for (const s of resolved) {
        if (s.kind === 'flashcard_deck') {
          flashcardSteps += 1;
          assert.ok(s.cards.length >= 3, `flashcard_deck ${s.id} should have >= 3 cards`);
        }
        if (s.kind === 'sorter') {
          sorterSteps += 1;
          const bucketIds = new Set(s.buckets.map((b) => b.id));
          assert.ok(s.buckets.length >= 2 && s.items.length >= 3, `sorter ${s.id} needs >= 2 buckets and >= 3 items`);
          for (const it of s.items) {
            assert.ok(bucketIds.has(it.bucketId), `sorter ${s.id} item references invalid bucket ${it.bucketId}`);
          }
        }
        if (s.kind === 'sequence_order') {
          sequenceSteps += 1;
          assert.ok(s.stepsInOrder.length >= 4, `sequence_order ${s.id} should have >= 4 ordered steps`);
        }
      }

      if (lesson.kind === 'checkpoint') {
        assert.ok(
          resolved.some((s) => s.kind === 'checkpoint_exam'),
          `PTSI checkpoint ${lesson.id} missing checkpoint_exam step`
        );
        assert.ok(
          resolved.some((s) => s.kind === 'trap' || s.kind === 'sequence_order' || s.kind === 'sorter'),
          `PTSI checkpoint ${lesson.id} missing warm-up trap/drill before exam`
        );
      } else {
        assert.ok(
          resolved.some(
            (s) => s.kind === 'flashcard_deck' || s.kind === 'sorter' || s.kind === 'sequence_order'
          ),
          `PTSI lesson ${lesson.id} should include at least one active-recall memory drill`
        );
        assert.ok(
          resolved.some((s) => s.kind === 'viz'),
          `PTSI lesson ${lesson.id} should include an interactive viz step`
        );
        const qIds = resolved
          .filter((s) => s.kind === 'question')
          .map((s) => (s.kind === 'question' ? s.questionId : ''));
        for (const expectedQ of lesson.questionIds) {
          assert.ok(
            qIds.includes(expectedQ),
            `PTSI flow ${lesson.id} dropped question ${expectedQ}`
          );
        }
      }
    }
  }

  assert.equal(lessonCount, 39);
  assert.ok(flashcardSteps >= 12, `expected >= 12 flashcard_deck drills across PTSI (got ${flashcardSteps})`);
  assert.ok(sorterSteps >= 6, `expected >= 6 sorter drills across PTSI (got ${sorterSteps})`);
  assert.ok(sequenceSteps >= 6, `expected >= 6 sequence_order drills across PTSI (got ${sequenceSteps})`);
});

test('Math pattern-first flows cover all 53 lessons with algebra_stepper drills, zero dropped questions or prose leaks', () => {
  const mathTopics = getTopicsByWorld('math');
  assert.equal(mathTopics.length, 16);

  let lessonCount = 0;
  let algebraStepperCount = 0;

  for (const topic of mathTopics) {
    for (const lesson of topic.lessons) {
      lessonCount += 1;
      const custom = MATH_FLOW_MAP[lesson.id];
      assert.ok(custom && custom.length >= 2, `Math lesson ${lesson.id} missing bespoke flow`);

      const resolved = resolveLessonFlow(topic, lesson, ALL_QUESTIONS, custom);
      const serialized = JSON.stringify(resolved);
      assert.ok(!serialized.includes('**'), `Math flow ${lesson.id} contains raw markdown asterisks`);

      for (const s of resolved) {
        if (s.kind === 'hook') {
          assert.ok(!s.story.includes('$'), `Math hook ${s.id} prose should use clean Unicode instead of $ delimiters`);
        }
        if (s.kind === 'concept') {
          assert.ok(!s.body.includes('$'), `Math concept ${s.id} body should not contain raw $ delimiters`);
        }
        if (s.kind === 'algebra_stepper') {
          algebraStepperCount += 1;
          assert.ok(!s.problem.includes('$'), `algebra_stepper ${s.id} problem prose has raw $`);
          assert.ok(s.stages.length >= 2, `algebra_stepper ${s.id} should have >= 2 stages`);
          for (const st of s.stages) {
            assert.ok(st.options.length >= 2, `algebra_stepper ${s.id} stage needs >= 2 options`);
            assert.ok(
              st.correctIndex >= 0 && st.correctIndex < st.options.length,
              `algebra_stepper ${s.id} invalid correctIndex`
            );
            assert.ok(!st.prompt.includes('$') && !st.feedbackCorrect.includes('$') && !st.feedbackWrong.includes('$'), `algebra_stepper ${s.id} stage prose has raw $`);
          }
        }
        if (s.kind === 'sorter') {
          const bucketIds = new Set(s.buckets.map((b) => b.id));
          assert.ok(s.buckets.length >= 2 && s.items.length >= 3, `Math sorter ${s.id} invalid`);
          for (const it of s.items) {
            assert.ok(bucketIds.has(it.bucketId), `Math sorter ${s.id} invalid bucket ${it.bucketId}`);
          }
        }
      }

      if (lesson.kind === 'checkpoint') {
        assert.ok(
          resolved.some((s) => s.kind === 'checkpoint_exam'),
          `Math checkpoint ${lesson.id} missing checkpoint_exam`
        );
        assert.ok(
          resolved.some(
            (s) => s.kind === 'trap' || s.kind === 'algebra_stepper' || s.kind === 'mini_check' || s.kind === 'compare'
          ),
          `Math checkpoint ${lesson.id} missing warm-up step before exam`
        );
      } else {
        assert.ok(
          resolved.some((s) => s.kind === 'viz'),
          `Math lesson ${lesson.id} should include interactive viz step`
        );
        const qIds = resolved
          .filter((s) => s.kind === 'question')
          .map((s) => (s.kind === 'question' ? s.questionId : ''));
        for (const expectedQ of lesson.questionIds) {
          assert.ok(
            qIds.includes(expectedQ),
            `Math flow ${lesson.id} dropped question ${expectedQ}`
          );
        }
        assert.equal(qIds.length, lesson.questionIds.length, `Math flow ${lesson.id} question count mismatch`);
      }
    }
  }

  assert.equal(lessonCount, 53);
  assert.ok(
    algebraStepperCount >= 16,
    `expected >= 16 algebra_stepper drills across Math (got ${algebraStepperCount})`
  );
});

test('Physics IPA inquiry flows cover all 36 lessons with phenomenon_predict drills, zero dropped questions or prose leaks', () => {
  const physTopics = getTopicsByWorld('physics');
  assert.equal(physTopics.length, 10);

  let lessonCount = 0;
  let phenomenonPredictCount = 0;

  for (const topic of physTopics) {
    for (const lesson of topic.lessons) {
      lessonCount += 1;
      const custom = PHYS_FLOW_MAP[lesson.id];
      assert.ok(custom && custom.length >= 2, `Physics lesson ${lesson.id} missing bespoke flow`);

      const resolved = resolveLessonFlow(topic, lesson, ALL_QUESTIONS, custom);
      const serialized = JSON.stringify(resolved);
      assert.ok(!serialized.includes('**'), `Physics flow ${lesson.id} contains raw markdown asterisks`);

      for (const s of resolved) {
        if (s.kind === 'hook') {
          assert.ok(!s.story.includes('$'), `Physics hook ${s.id} prose should use clean Unicode instead of $ delimiters`);
        }
        if (s.kind === 'concept') {
          assert.ok(!s.body.includes('$'), `Physics concept ${s.id} body should not contain raw $ delimiters`);
        }
        if (s.kind === 'phenomenon_predict') {
          phenomenonPredictCount += 1;
          assert.ok(s.options.length >= 2, `phenomenon_predict ${s.id} needs >= 2 options`);
          assert.ok(
            s.correctIndex >= 0 && s.correctIndex < s.options.length,
            `phenomenon_predict ${s.id} invalid correctIndex`
          );
          assert.ok(
            s.phenomenon.trim().length > 20 && s.mechanism.trim().length > 20,
            `phenomenon_predict ${s.id} requires clear phenomenon & mechanism`
          );
          assert.ok(
            !s.phenomenon.includes('$') && !s.mechanism.includes('$') && !s.question.includes('$'),
            `phenomenon_predict ${s.id} prose has raw $`
          );
        }
        if (s.kind === 'sorter') {
          const bucketIds = new Set(s.buckets.map((b) => b.id));
          assert.ok(s.buckets.length >= 2 && s.items.length >= 3, `Physics sorter ${s.id} invalid`);
          for (const it of s.items) {
            assert.ok(bucketIds.has(it.bucketId), `Physics sorter ${s.id} invalid bucket ${it.bucketId}`);
          }
        }
      }

      if (lesson.kind === 'checkpoint') {
        assert.ok(
          resolved.some((s) => s.kind === 'checkpoint_exam'),
          `Physics checkpoint ${lesson.id} missing checkpoint_exam`
        );
        assert.ok(
          resolved.some(
            (s) => s.kind === 'trap' || s.kind === 'sorter' || s.kind === 'phenomenon_predict' || s.kind === 'compare'
          ),
          `Physics checkpoint ${lesson.id} missing warm-up step before exam`
        );
      } else {
        assert.ok(
          resolved.some((s) => s.kind === 'viz'),
          `Physics lesson ${lesson.id} should include interactive viz step`
        );
        const qIds = resolved
          .filter((s) => s.kind === 'question')
          .map((s) => (s.kind === 'question' ? s.questionId : ''));
        for (const expectedQ of lesson.questionIds) {
          assert.ok(
            qIds.includes(expectedQ),
            `Physics flow ${lesson.id} dropped question ${expectedQ}`
          );
        }
        assert.equal(qIds.length, lesson.questionIds.length, `Physics flow ${lesson.id} question count mismatch`);
      }
    }
  }

  assert.equal(lessonCount, 36);
  assert.ok(
    phenomenonPredictCount >= 12,
    `expected >= 12 phenomenon_predict drills across Physics (got ${phenomenonPredictCount})`
  );
});

test('Statistics data-literacy flows cover all 24 lessons with data_detective drills, zero dropped questions or prose leaks', () => {
  const statsTopics = getTopicsByWorld('stats');
  assert.equal(statsTopics.length, 6);

  let lessonCount = 0;
  let dataDetectiveCount = 0;

  for (const topic of statsTopics) {
    for (const lesson of topic.lessons) {
      lessonCount += 1;
      const custom = STAT_FLOW_MAP[lesson.id];
      assert.ok(custom && custom.length >= 2, `Stats lesson ${lesson.id} missing bespoke flow`);

      const resolved = resolveLessonFlow(topic, lesson, ALL_QUESTIONS, custom);
      const serialized = JSON.stringify(resolved);
      assert.ok(!serialized.includes('**'), `Stats flow ${lesson.id} contains raw markdown asterisks`);

      for (const s of resolved) {
        if (s.kind === 'hook') {
          assert.ok(!s.story.includes('$'), `Stats hook ${s.id} prose should use clean Unicode instead of $ delimiters`);
        }
        if (s.kind === 'concept') {
          assert.ok(!s.body.includes('$'), `Stats concept ${s.id} body should not contain raw $ delimiters`);
        }
        if (s.kind === 'data_detective') {
          dataDetectiveCount += 1;
          assert.ok(s.options.length >= 2, `data_detective ${s.id} needs >= 2 options`);
          assert.ok(
            s.correctIndex >= 0 && s.correctIndex < s.options.length,
            `data_detective ${s.id} invalid correctIndex`
          );
          assert.ok(
            s.scenario.trim().length > 15 && s.diagnosis.trim().length > 15,
            `data_detective ${s.id} requires clear scenario & diagnosis`
          );
          assert.ok(
            !s.scenario.includes('$') && !s.diagnosis.includes('$') && !s.question.includes('$'),
            `data_detective ${s.id} prose has raw $`
          );
        }
        if (s.kind === 'sorter') {
          const bucketIds = new Set(s.buckets.map((b) => b.id));
          assert.ok(s.buckets.length >= 2 && s.items.length >= 3, `Stats sorter ${s.id} invalid`);
          for (const it of s.items) {
            assert.ok(bucketIds.has(it.bucketId), `Stats sorter ${s.id} invalid bucket ${it.bucketId}`);
          }
        }
        if (s.kind === 'algebra_stepper') {
          assert.ok(s.stages.length >= 2, `Stats algebra_stepper ${s.id} needs >= 2 stages`);
          for (const st of s.stages) {
            assert.ok(st.options.length >= 2 && st.correctIndex >= 0 && st.correctIndex < st.options.length);
          }
        }
      }

      if (lesson.kind === 'checkpoint') {
        assert.ok(
          resolved.some((s) => s.kind === 'checkpoint_exam'),
          `Stats checkpoint ${lesson.id} missing checkpoint_exam`
        );
        assert.ok(
          resolved.some(
            (s) => s.kind === 'trap' || s.kind === 'data_detective' || s.kind === 'sorter' || s.kind === 'compare'
          ),
          `Stats checkpoint ${lesson.id} missing warm-up step before exam`
        );
      } else {
        assert.ok(
          resolved.some((s) => s.kind === 'viz'),
          `Stats lesson ${lesson.id} should include interactive viz step`
        );
        const qIds = resolved
          .filter((s) => s.kind === 'question')
          .map((s) => (s.kind === 'question' ? s.questionId : ''));
        for (const expectedQ of lesson.questionIds) {
          assert.ok(
            qIds.includes(expectedQ),
            `Stats flow ${lesson.id} dropped question ${expectedQ}`
          );
        }
        assert.equal(qIds.length, lesson.questionIds.length, `Stats flow ${lesson.id} question count mismatch`);
      }
    }
  }

  assert.equal(lessonCount, 24);
  assert.ok(
    dataDetectiveCount >= 6,
    `expected >= 6 data_detective drills across Stats (got ${dataDetectiveCount})`
  );
});

test('English multi-strand flows cover all 36 lessons with evidence_spotter & grammar_repair drills, exact cluePhrase highlights, zero dropped questions', () => {
  const langTopics = getTopicsByWorld('language');
  assert.equal(langTopics.length, 9);

  let lessonCount = 0;
  let evidenceSpotterCount = 0;
  let grammarRepairCount = 0;

  for (const topic of langTopics) {
    for (const lesson of topic.lessons) {
      lessonCount += 1;
      const custom = LANG_FLOW_MAP[lesson.id];
      assert.ok(custom && custom.length >= 2, `English lesson ${lesson.id} missing bespoke flow`);

      const resolved = resolveLessonFlow(topic, lesson, ALL_QUESTIONS, custom);
      const serialized = JSON.stringify(resolved);
      assert.ok(!serialized.includes('**'), `English flow ${lesson.id} contains raw markdown asterisks`);

      for (const s of resolved) {
        if (s.kind === 'hook') {
          assert.ok(!s.story.includes('$'), `English hook ${s.id} prose should use clean Unicode instead of $ delimiters`);
        }
        if (s.kind === 'concept') {
          assert.ok(!s.body.includes('$'), `English concept ${s.id} body should not contain raw $ delimiters`);
        }
        if (s.kind === 'evidence_spotter') {
          evidenceSpotterCount += 1;
          assert.ok(s.options.length >= 2, `evidence_spotter ${s.id} needs >= 2 options`);
          assert.ok(
            s.correctIndex >= 0 && s.correctIndex < s.options.length,
            `evidence_spotter ${s.id} invalid correctIndex`
          );
          assert.ok(
            s.excerpt.trim().length > 15 && s.cluePhrase.trim().length > 1,
            `evidence_spotter ${s.id} requires non-empty excerpt & cluePhrase`
          );
          assert.ok(
            s.excerpt.toLowerCase().includes(s.cluePhrase.toLowerCase()),
            `evidence_spotter ${s.id} cluePhrase "${s.cluePhrase}" not found verbatim in excerpt`
          );
        }
        if (s.kind === 'grammar_repair') {
          grammarRepairCount += 1;
          assert.ok(
            s.originalSentence.trim().length > 5 && s.finalSentence.trim().length > 5,
            `grammar_repair ${s.id} requires originalSentence and finalSentence`
          );
          assert.ok(s.stages.length >= 1, `grammar_repair ${s.id} needs >= 1 stage`);
          for (const st of s.stages) {
            assert.ok(st.options.length >= 2, `grammar_repair ${s.id} stage needs >= 2 options`);
            assert.ok(
              st.correctIndex >= 0 && st.correctIndex < st.options.length,
              `grammar_repair ${s.id} invalid correctIndex`
            );
          }
        }
        if (s.kind === 'sorter') {
          const bucketIds = new Set(s.buckets.map((b) => b.id));
          assert.ok(s.buckets.length >= 2 && s.items.length >= 3, `English sorter ${s.id} invalid`);
          for (const it of s.items) {
            assert.ok(bucketIds.has(it.bucketId), `English sorter ${s.id} invalid bucket ${it.bucketId}`);
          }
        }
      }

      if (lesson.kind === 'checkpoint') {
        assert.ok(
          resolved.some((s) => s.kind === 'checkpoint_exam'),
          `English checkpoint ${lesson.id} missing checkpoint_exam`
        );
        assert.ok(
          resolved.some(
            (s) =>
              s.kind === 'trap' ||
              s.kind === 'evidence_spotter' ||
              s.kind === 'grammar_repair' ||
              s.kind === 'sorter' ||
              s.kind === 'compare'
          ),
          `English checkpoint ${lesson.id} missing warm-up step before exam`
        );
      } else {
        assert.ok(
          resolved.some((s) => s.kind === 'viz'),
          `English lesson ${lesson.id} should include interactive viz step`
        );
        const qIds = resolved
          .filter((s) => s.kind === 'question')
          .map((s) => (s.kind === 'question' ? s.questionId : ''));
        for (const expectedQ of lesson.questionIds) {
          assert.ok(
            qIds.includes(expectedQ),
            `English flow ${lesson.id} dropped question ${expectedQ}`
          );
        }
        assert.equal(qIds.length, lesson.questionIds.length, `English flow ${lesson.id} question count mismatch`);
      }
    }
  }

  assert.equal(lessonCount, 36);
  assert.ok(
    evidenceSpotterCount >= 8,
    `expected >= 8 evidence_spotter drills across English (got ${evidenceSpotterCount})`
  );
  assert.ok(
    grammarRepairCount >= 5,
    `expected >= 5 grammar_repair drills across English (got ${grammarRepairCount})`
  );
});





