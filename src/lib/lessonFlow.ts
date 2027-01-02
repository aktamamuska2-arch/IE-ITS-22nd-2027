import type { LessonStep, MicroLesson, Question, Topic } from '../types/academy';

export const STEP_PHASE_LABELS: Record<LessonStep['kind'], string> = {
  hook: 'Mulai dari Cerita',
  concept: 'Pahami Pelan-Pelan',
  compare: 'Bandingkan',
  mini_check: 'Tebak Dulu',
  viz: 'Coba & Amati',
  formula_reveal: 'Lihat Rumusnya',
  example_walk: 'Bedah Contoh',
  trap: 'Awas Jebakan',
  flashcard_deck: 'Kartu Hafal',
  sorter: 'Pilah Cepat',
  sequence_order: 'Susun Urutan',
  algebra_stepper: 'Langkah Aljabar',
  phenomenon_predict: 'Prediksi Fenomena',
  data_detective: 'Detektif Data',
  evidence_spotter: 'Pemburu Bukti',
  grammar_repair: 'Bedah Kalimat',
  question: 'Latihan',
  checkpoint_exam: 'Ujian Bertingkat',
};

export function getStepPhaseLabel(step: LessonStep): string {
  return step.phaseLabel ?? STEP_PHASE_LABELS[step.kind];
}

export function isStepRequiredToAdvance(step: LessonStep): boolean {
  // Mini-checks encourage engagement, while graded question/checkpoint steps handle their own Next flow.
  return step.kind === 'question' || step.kind === 'checkpoint_exam';
}

export function computeFlowProgress(params: {
  stepIndex: number;
  totalSteps: number;
  isDone: boolean;
  isInCheckpointExam: boolean;
  examQuestionIndex?: number;
  examQuestionTotal?: number;
}): number {
  const {
    stepIndex,
    totalSteps,
    isDone,
    isInCheckpointExam,
    examQuestionIndex = 0,
    examQuestionTotal = 0,
  } = params;

  if (isDone) return 100;
  const safeTotal = Math.max(1, totalSteps);
  if (isInCheckpointExam && examQuestionTotal > 0) {
    const base = stepIndex / safeTotal;
    const examShare = 1 / safeTotal;
    const inner = (examQuestionIndex + 1) / examQuestionTotal;
    return Math.min(99, Math.max(8, Math.round((base + examShare * inner) * 100)));
  }
  return Math.min(99, Math.max(8, Math.round(((stepIndex + 1) / safeTotal) * 100)));
}

export function summarizeMiniChecks(
  steps: LessonStep[],
  results: Record<string, boolean>
): { total: number; answered: number; correct: number } {
  const checks = steps.filter((s) => s.kind === 'mini_check');
  const answered = checks.filter((s) => results[s.id] !== undefined).length;
  const correct = checks.filter((s) => results[s.id] === true).length;
  return { total: checks.length, answered, correct };
}

/**
 * Resolves the ordered, dynamic sequence of learning steps for any MicroLesson.
 * - If bespoke `customSteps` are provided (e.g. handcrafted SMA-friendly Economics flows),
 *   they are used directly while ensuring every real questionId in `lesson.questionIds`
 *   (or the checkpoint exam) is present exactly once.
 * - Otherwise, synthesizes a lighter bite-sized sequence from the legacy topic/lesson fields
 *   so non-Economics worlds also break free from the single-page wall of text.
 */
export function resolveLessonFlow(
  topic: Topic,
  lesson: MicroLesson,
  allQuestions: Question[],
  customSteps?: LessonStep[]
): LessonStep[] {
  const isCheckpoint = lesson.kind === 'checkpoint';
  const validQuestionIds = lesson.questionIds.filter((id) =>
    allQuestions.some((q) => q.id === id)
  );

  if (customSteps && customSteps.length > 0) {
    const steps: LessonStep[] = [...customSteps];
    if (isCheckpoint) {
      if (!steps.some((s) => s.kind === 'checkpoint_exam')) {
        steps.push({
          id: `${lesson.id}-exam`,
          kind: 'checkpoint_exam',
          title: `Ujian Bertingkat: ${topic.title}`,
        });
      }
      return steps;
    }

    const includedQIds = new Set(
      steps
        .filter((s): s is Extract<LessonStep, { kind: 'question' }> => s.kind === 'question')
        .map((s) => s.questionId)
    );
    const missingFromFlow = validQuestionIds.filter((id) => !includedQIds.has(id));
    for (const qId of missingFromFlow) {
      steps.push({
        id: `${lesson.id}-q-${qId}`,
        kind: 'question',
        questionId: qId,
      });
    }
    return steps;
  }

  // Automatic bite-sized synthesizer for lessons without a bespoke flow yet
  const steps: LessonStep[] = [];

  steps.push({
    id: `${lesson.id}-hook`,
    kind: 'hook',
    phaseLabel: isCheckpoint ? 'Pemanasan Ujian' : 'Pengantar',
    title: lesson.title,
    story: lesson.intro,
    promptQuestion:
      lesson.learningObjectives && lesson.learningObjectives.length > 0
        ? `Target kita: ${lesson.learningObjectives[0]}`
        : 'Yuk pelajari satu langkah demi satu langkah agar langsung nempel!',
  });

  lesson.exploration.forEach((sec, idx) => {
    steps.push({
      id: `${lesson.id}-exp-${idx}`,
      kind: 'concept',
      phaseLabel: `Ide ${idx + 1}`,
      title: sec.heading,
      body: sec.body,
      latex: sec.latex,
      points: sec.bullets?.map((b) => {
        const colonIdx = b.indexOf(':');
        if (colonIdx > 0 && colonIdx < 48) {
          return { term: b.slice(0, colonIdx).trim(), desc: b.slice(colonIdx + 1).trim() };
        }
        return { term: '', desc: b };
      }),
    });
  });

  if (lesson.derivationSteps && lesson.derivationSteps.length > 0) {
    lesson.derivationSteps.forEach((st, idx) => {
      steps.push({
        id: `${lesson.id}-drv-${idx}`,
        kind: 'formula_reveal',
        phaseLabel: `Asal Rumus ${idx + 1}`,
        title: st.label,
        plainWords: st.explanation,
        latex: st.latex ?? '',
      });
    });
  } else if (lesson.keyFormulas.length > 0) {
    const first = lesson.keyFormulas[0];
    steps.push({
      id: `${lesson.id}-frm-0`,
      kind: 'formula_reveal',
      phaseLabel: 'Rumus Inti',
      title: first.label,
      plainWords: first.note ?? 'Pahami makna setiap simbol sebelum menghafal rumusnya.',
      latex: first.latex,
    });
  }

  steps.push({
    id: `${lesson.id}-viz`,
    kind: 'viz',
    title: lesson.vizTitle ?? topic.vizTitle,
    mission: lesson.vizCaption ?? topic.vizCaption,
    vizType: lesson.vizType ?? topic.vizType,
    vizMode: lesson.vizMode,
  });

  const ex = lesson.workedExample ?? topic.workedExample;
  if (ex) {
    steps.push({
      id: `${lesson.id}-ex`,
      kind: 'example_walk',
      title: ex.title,
      scenario: ex.problem,
      formula: ex.formula,
      steps: ex.steps,
      conclusion: ex.conclusion,
    });
  }

  if (isCheckpoint) {
    steps.push({
      id: `${lesson.id}-exam`,
      kind: 'checkpoint_exam',
      title: `Ujian Bertingkat: ${topic.title}`,
    });
  } else {
    validQuestionIds.forEach((qId) => {
      steps.push({
        id: `${lesson.id}-q-${qId}`,
        kind: 'question',
        questionId: qId,
      });
    });
  }

  return steps;
}
