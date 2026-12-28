import test from 'node:test';
import assert from 'node:assert/strict';
import {
  binomialPMF,
  descriptiveStats,
  kinematicsPosition,
  kinematicsVelocity,
  normalPDF,
  riemannSum,
  solveQuadratic,
  standardTimeIE,
  supplyDemandEquilibrium,
} from './mathEval';
import { getDaysUntil, addDays } from './date';
import {
  applyAttemptToMastery,
  computeMasteryScoreAndStatus,
  computeReadinessComponents,
  createEmptyMastery,
} from './mastery';
import { ALL_QUESTIONS, ALL_TOPICS } from '../data/curriculum';

test('solveQuadratic calculates discriminant, vertex, and roots accurately', () => {
  const res = solveQuadratic(1, -5, 6);
  assert.equal(res.discriminant, 1);
  assert.equal(res.vertexX, 2.5);
  assert.equal(res.vertexY, -0.25);
  assert.deepEqual(res.roots, [2, 3]);
});

test('riemannSum approximates integral of x^2 from 0 to 3 close to 9', () => {
  const approx = riemannSum((x) => x * x, 0, 3, 200, 'midpoint');
  assert.ok(Math.abs(approx - 9) < 0.01, `expected ~9, got ${approx}`);
});

test('binomialPMF sums to 1 over all outcomes', () => {
  let sum = 0;
  for (let k = 0; k <= 6; k++) sum += binomialPMF(6, k, 0.4);
  assert.ok(Math.abs(sum - 1) < 1e-9);
});

test('normalPDF peak matches 1/(sigma*sqrt(2*pi))', () => {
  const peak = normalPDF(10, 10, 2);
  const expected = 1 / (2 * Math.sqrt(2 * Math.PI));
  assert.ok(Math.abs(peak - expected) < 1e-9);
});

test('descriptiveStats computes mean, median, quartiles, and stdDev accurately', () => {
  const stats = descriptiveStats([2, 4, 6, 8, 10]);
  assert.equal(stats.mean, 6);
  assert.equal(stats.median, 6);
  assert.equal(stats.q1, 3);
  assert.equal(stats.q3, 9);
  assert.ok(Math.abs(stats.stdDev - Math.sqrt(8)) < 1e-9);
});

test('supplyDemandEquilibrium solves linear intersection correctly', () => {
  const eq = supplyDemandEquilibrium(100, 2, 20, 2);
  assert.equal(eq.q, 20);
  assert.equal(eq.p, 60);
});

test('kinematics equations follow s = s0 + v0*t + 0.5*a*t^2 and v = v0 + a*t', () => {
  assert.equal(kinematicsPosition(5, 10, 2, 4), 61);
  assert.equal(kinematicsVelocity(10, 2, 4), 18);
});

test('standardTimeIE computes normal time and standard time with allowance', () => {
  const st = standardTimeIE(20, 110, 15);
  assert.ok(Math.abs(st.normalTime - 22) < 1e-9);
  assert.ok(Math.abs(st.standardTime - 25.3) < 1e-9);
});

test('date helpers compute countdown accurately', () => {
  assert.equal(getDaysUntil('2027-01-11', '2026-12-28'), 14);
  assert.equal(addDays('2026-12-28', 14), '2027-01-11');
});

test('mastery engine progresses status based on multi-evidence attempts', () => {
  let m = createEmptyMastery('math-09', 'math');
  assert.equal(m.status, 'not_started');

  m = applyAttemptToMastery(m, {
    correct: true,
    difficulty: 'easy',
    questionType: 'multiple_choice',
    responseTimeMs: 30_000,
    totalLessonsInTopic: 4,
    now: 1000,
  });
  assert.equal(m.attempts, 1);
  assert.equal(m.correct, 1);
  assert.equal(m.status, 'practicing');

  m = applyAttemptToMastery(m, {
    correct: true,
    difficulty: 'medium',
    questionType: 'numerical',
    responseTimeMs: 45_000,
    totalLessonsInTopic: 4,
    now: 2000,
  });
  m = applyAttemptToMastery(m, {
    correct: true,
    difficulty: 'hard',
    questionType: 'graph_interpretation',
    responseTimeMs: 50_000,
    isCheckpoint: true,
    totalLessonsInTopic: 4,
    now: 3000,
  });
  assert.ok(m.score >= 80, `expected high score, got ${m.score}`);
  const re = computeMasteryScoreAndStatus(m, 4);
  assert.equal(re.status, 'mastered');

  const readiness = computeReadinessComponents({ 'math-09': m }, [], 65, 4000);
  assert.equal(readiness.hasSufficientData, false);
});

test('curriculum contains exactly 65 unique topics across 6 worlds with valid visualizations', () => {
  assert.equal(ALL_TOPICS.length, 65);
  const ids = new Set(ALL_TOPICS.map((t) => t.id));
  assert.equal(ids.size, 65, 'topic IDs must be unique');

  const countByWorld = (w: string) => ALL_TOPICS.filter((t) => t.worldId === w).length;
  assert.equal(countByWorld('math'), 16);
  assert.equal(countByWorld('physics'), 10);
  assert.equal(countByWorld('stats'), 6);
  assert.equal(countByWorld('language'), 9);
  assert.equal(countByWorld('economics'), 11);
  assert.equal(countByWorld('industrial'), 13);

  for (const t of ALL_TOPICS) {
    assert.ok(t.vizType.length > 0, `topic ${t.id} missing vizType`);
    assert.ok(t.lessons.length >= 3, `topic ${t.id} should have >= 3 micro-lessons`);
  }

  for (const q of ALL_QUESTIONS) {
    assert.ok(ids.has(q.topicId), `question ${q.id} references unknown topic ${q.topicId}`);
  }
});
