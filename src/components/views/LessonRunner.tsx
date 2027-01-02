import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Info,
  List,
  RotateCcw,
  X,
} from 'lucide-react';
import type { ErrorCategory, MicroLesson, Topic } from '../../types/academy';
import { WORLD_MAP } from '../../data/worlds';
import { ALL_QUESTIONS, ALL_TOPICS } from '../../data/curriculum';
import { ECON_FLOW_MAP } from '../../data/econ_flows';
import { IND_FLOW_MAP } from '../../data/ind_flows';
import { MATH_FLOW_MAP } from '../../data/math_flows';
import { PHYS_FLOW_MAP } from '../../data/phys_flows';
import { STAT_FLOW_MAP } from '../../data/stat_flows';
import { LANG_FLOW_MAP } from '../../data/lang_flows';
import { DIALOGUE_MAP, PASSAGE_MAP } from '../../data/english_passages';
import { flattenPassageText } from '../../lib/englishEval';
import { normalizeCheckpointThreshold } from '../../lib/mastery';
import {
  buildTieredCheckpointQuestions,
  CHECKPOINT_TIER_MAP,
  CHECKPOINT_TIERS,
  summarizeCheckpointByTier,
} from '../../lib/checkpoint';
import {
  computeFlowProgress,
  getStepPhaseLabel,
  resolveLessonFlow,
  summarizeMiniChecks,
} from '../../lib/lessonFlow';
import { MathFormula } from '../MathText';
import { QuestionCard } from '../QuestionCard';
import {
  CompareStepCard,
  ConceptStepCard,
  ExampleWalkStepCard,
  FormulaRevealStepCard,
  HookStepCard,
  MiniCheckStepCard,
  TrapStepCard,
  VizMissionStepCard,
} from './LessonStepViews';
import {
  FlashcardDeckStepCard,
  SequenceOrderStepCard,
  SorterStepCard,
} from './PtsiStepViews';
import {
  AlgebraStepperStepCard,
  PhenomenonPredictStepCard,
} from './StemStepViews';
import {
  DataDetectiveStepCard,
  EvidenceSpotterStepCard,
  GrammarRepairStepCard,
} from './StatLangStepViews';

interface LessonRunnerProps {
  topic: Topic;
  lesson: MicroLesson;
  onExit: () => void;
  onRecordAttempt: (payload: {
    questionId: string;
    topicId: string;
    worldId: Topic['worldId'];
    correct: boolean;
    responseTimeMs: number;
    errorCategory?: ErrorCategory;
    isCheckpoint: boolean;
    deferCheckpointEval?: boolean;
  }) => void;
  onCompleteLesson: (payload: {
    topicId: string;
    lessonId: string;
    worldId: Topic['worldId'];
    xpReward: number;
    studyMinutes: number;
    isCheckpoint?: boolean;
    checkpointPassed?: boolean;
    checkpointAccuracy?: number;
    checkpointAttemptCount?: number;
  }) => void;
  onNextLesson?: () => void;
}

export function LessonRunner({
  topic,
  lesson,
  onExit,
  onRecordAttempt,
  onCompleteLesson,
  onNextLesson,
}: LessonRunnerProps) {
  const world = WORLD_MAP[topic.worldId];
  const isCheckpoint = lesson.kind === 'checkpoint';
  const passThreshold = normalizeCheckpointThreshold(lesson.checkpointPassThreshold, 0.7);
  const directLessonQuestions = ALL_QUESTIONS.filter((q) => lesson.questionIds.includes(q.id));

  const [examQuestions] = useState(() =>
    isCheckpoint
      ? buildTieredCheckpointQuestions({
          topic,
          lesson,
          allTopics: ALL_TOPICS,
          allQuestions: ALL_QUESTIONS,
          minCount: 10,
          maxCount: 15,
          targetCount: 12,
        })
      : directLessonQuestions
  );

  const flowSteps = useMemo(
    () =>
      resolveLessonFlow(
        topic,
        lesson,
        ALL_QUESTIONS,
        lesson.flowSteps ??
          ECON_FLOW_MAP[lesson.id] ??
          IND_FLOW_MAP[lesson.id] ??
          MATH_FLOW_MAP[lesson.id] ??
          PHYS_FLOW_MAP[lesson.id] ??
          STAT_FLOW_MAP[lesson.id] ??
          LANG_FLOW_MAP[lesson.id]
      ),
    [topic, lesson]
  );

  const missingQuestionIds = lesson.questionIds.filter(
    (id) => !directLessonQuestions.some((q) => q.id === id)
  );
  const linkedPassage = lesson.passageId ? PASSAGE_MAP[lesson.passageId] : undefined;
  const linkedDialogue = lesson.dialogueId ? DIALOGUE_MAP[lesson.dialogueId] : undefined;
  const activeFormulas = lesson.keyFormulas.length > 0 ? lesson.keyFormulas : topic.keyFormulas;
  const sourceRef = lesson.sourceRef ?? topic.sourceRef;

  const [stepIdx, setStepIdx] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [examQIdx, setExamQIdx] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answersById, setAnswersById] = useState<Record<string, boolean>>({});
  const [miniCheckResults, setMiniCheckResults] = useState<Record<string, boolean>>({});
  const [didComplete, setDidComplete] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showStepMap, setShowStepMap] = useState(false);
  const [showLinkedText, setShowLinkedText] = useState(false);

  const currentStep = flowSteps[Math.min(stepIdx, Math.max(0, flowSteps.length - 1))];
  const isInCheckpointExam = !isDone && currentStep?.kind === 'checkpoint_exam';
  const isInGradedQuestion = !isDone && currentStep?.kind === 'question';
  const isLastStep = stepIdx >= flowSteps.length - 1;

  const currentGradedQuestion = useMemo(() => {
    if (isInCheckpointExam) return examQuestions[examQIdx];
    if (currentStep?.kind === 'question') {
      return ALL_QUESTIONS.find((q) => q.id === currentStep.questionId);
    }
    return undefined;
  }, [isInCheckpointExam, examQuestions, examQIdx, currentStep]);

  const finishLesson = (finalCorrect?: number, finalAnswered?: number) => {
    const c = finalCorrect ?? correctCount;
    const a = finalAnswered ?? answeredCount;
    const acc = a > 0 ? c / a : undefined;
    const passed = isCheckpoint ? (acc !== undefined ? acc >= passThreshold : false) : undefined;

    if (!didComplete) {
      setDidComplete(true);
      onCompleteLesson({
        topicId: topic.id,
        lessonId: lesson.id,
        worldId: topic.worldId,
        xpReward: lesson.xpReward,
        studyMinutes: lesson.durationMinutes,
        isCheckpoint,
        checkpointPassed: passed,
        checkpointAccuracy: acc,
        checkpointAttemptCount: a,
      });
    }
    setIsDone(true);
  };

  const resetCheckpoint = () => {
    const examIdx = flowSteps.findIndex((s) => s.kind === 'checkpoint_exam');
    setExamQIdx(0);
    setAnsweredCount(0);
    setCorrectCount(0);
    setAnswersById({});
    setDidComplete(false);
    setIsDone(false);
    setStepIdx(examIdx >= 0 ? examIdx : 0);
  };

  const advanceStep = () => {
    if (stepIdx + 1 < flowSteps.length) {
      setStepIdx((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      finishLesson();
    }
  };

  const goBack = () => {
    if (isInCheckpointExam && examQIdx > 0) {
      setExamQIdx((i) => i - 1);
      return;
    }
    if (stepIdx > 0) {
      setStepIdx((i) => i - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onExit();
    }
  };

  const tierSummaries = isCheckpoint
    ? summarizeCheckpointByTier(examQuestions, answersById)
    : [];
  const currentTier =
    isInCheckpointExam && currentGradedQuestion
      ? CHECKPOINT_TIER_MAP[currentGradedQuestion.difficulty]
      : undefined;
  const miniStats = summarizeMiniChecks(flowSteps, miniCheckResults);

  const progressPct = computeFlowProgress({
    stepIndex: stepIdx,
    totalSteps: flowSteps.length,
    isDone,
    isInCheckpointExam,
    examQuestionIndex: examQIdx,
    examQuestionTotal: examQuestions.length,
  });

  const sessionAccuracy = answeredCount > 0 ? correctCount / answeredCount : 0;
  const checkpointFailed = isCheckpoint && answeredCount > 0 && sessionAccuracy < passThreshold;

  const isWideStep = currentStep?.kind === 'viz';

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Top Distraction-Free Duolingo-style Progress Bar */}
      <header className="sticky top-0 z-20 border-b border-[#C5D5EC] bg-[#EEF3FB]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onExit}
            aria-label="Keluar dari lesson"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#CBD8EC] bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Smooth Green Progress Track */}
          <div
            className="flex-1 max-w-md h-3 rounded-full bg-[#D4E0F2] overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres belajar"
          >
            <div
              className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
              style={{ width: `${Math.max(8, progressPct)}%` }}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isDone && (
              <button
                type="button"
                onClick={() => {
                  setShowStepMap((v) => !v);
                  setShowNotes(false);
                }}
                aria-expanded={showStepMap}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  showStepMap
                    ? 'border-[#0F172A] bg-[#0F172A] text-white'
                    : 'border-[#CBD8EC] bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Peta</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setShowNotes((v) => !v);
                setShowStepMap(false);
              }}
              aria-expanded={showNotes}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                showNotes
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-[#CBD8EC] bg-white text-[#1D4ED8] hover:bg-[#EFF6FF]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Catatan</span>
            </button>
          </div>
        </div>

        {/* Expandable Dynamic Step Map (jump anywhere freely!) */}
        {showStepMap && !isDone && (
          <div className="border-t border-[#C5D5EC] bg-[#E5EDF8] px-4 py-3.5 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="font-bold text-slate-800">{lesson.title}</span>
                <span className="font-mono tabular-nums">
                  {stepIdx + 1}/{flowSteps.length} langkah
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {flowSteps.map((s, idx) => {
                  const active = idx === stepIdx;
                  const passed = idx < stepIdx;
                  const label = getStepPhaseLabel(s);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setStepIdx(idx);
                        setShowStepMap(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'border-transparent text-white'
                          : passed
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : 'border-[#CBD8EC] bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                      style={active ? { backgroundColor: world.color } : undefined}
                    >
                      {idx + 1}. {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Complete Reference Notes Drawer — guarantees ZERO substance is ever hidden away */}
        {showNotes && (
          <div className="border-t border-[#C5D5EC] bg-[#E5EDF8] px-4 py-4 sm:px-6 max-h-[65vh] overflow-y-auto">
            <div className="mx-auto max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">
                  Catatan Lengkap · {world.name} · {topic.title}
                </span>
                {sourceRef && (
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Info className="h-3.5 w-3.5" />
                    {sourceRef.documentName}
                    {sourceRef.page ? ` (${sourceRef.page})` : ''}
                  </span>
                )}
              </div>

              {lesson.learningObjectives && lesson.learningObjectives.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
                  <div className="text-xs font-bold text-[#1D4ED8]">Tujuan Belajar</div>
                  <ul className="space-y-1 pl-4 list-disc text-xs sm:text-sm text-slate-700">
                    {lesson.learningObjectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeFormulas.length > 0 && (() => {
                const stackSingleCol =
                  activeFormulas.length <= 2 &&
                  activeFormulas.some((f) => f.latex.length > 38);
                return (
                  <div className={`grid gap-2.5 ${stackSingleCol ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                    {activeFormulas.map((f) => {
                      const isWide = !stackSingleCol && f.latex.length > 38;
                      return (
                        <div
                          key={f.label}
                          className={`min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 ${
                            isWide ? 'sm:col-span-2' : ''
                          }`}
                        >
                          <div className="text-[11px] font-semibold text-slate-500 mb-1">
                            {f.label}
                          </div>
                          <MathFormula latex={f.latex} display />
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {lesson.derivationSteps && lesson.derivationSteps.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <div className="text-xs font-bold text-slate-900">Ringkasan Penurunan Rumus</div>
                  {lesson.derivationSteps.map((st, idx) => (
                    <div key={st.label} className="space-y-1 pt-2 first:pt-0 border-t first:border-t-0 border-slate-100">
                      <div className="text-xs font-bold text-[#2563EB]">
                        {idx + 1}. {st.label}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{st.explanation}</p>
                      {st.latex && (
                        <div className="min-w-0 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2">
                          <MathFormula latex={st.latex} display />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Single-Focus Dynamic Card Stage */}
      <main className="flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <div
          className={`mx-auto w-full space-y-4 ${isWideStep ? 'max-w-4xl' : 'max-w-2xl'}`}
        >
          {/* Quiet unboxed step metadata line (zero pill clutter) */}
          {!isDone && currentStep && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-semibold text-slate-600">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono tabular-nums text-slate-800">
                  Langkah {stepIdx + 1} dari {flowSteps.length}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="truncate">{getStepPhaseLabel(currentStep)}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0 font-mono tabular-nums text-slate-500">
                <span>+{lesson.xpReward} XP</span>
                <span aria-hidden="true">·</span>
                <span>~{lesson.durationMinutes} mnt</span>
              </div>
            </div>
          )}

          {missingQuestionIds.length > 0 && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
              <strong>Peringatan Bank Soal:</strong> {missingQuestionIds.length} soal latihan (
              <span className="font-mono">{missingQuestionIds.join(', ')}</span>) tidak ditemukan.
            </div>
          )}

          {!isDone &&
            !isInGradedQuestion &&
            !isInCheckpointExam &&
            (linkedPassage || linkedDialogue) && (
              <div className="rounded-xl border border-[#BFDBFE] bg-[#F4F8FF] px-4 py-3 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-[#1D4ED8]">
                    {linkedPassage
                      ? `Teks Bacaan Acuan: ${linkedPassage.title} (${linkedPassage.difficulty})`
                      : `Dialog Acuan: ${linkedDialogue?.title}`}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowLinkedText((v) => !v)}
                    className="text-xs font-bold text-[#1D4ED8] hover:underline whitespace-nowrap"
                  >
                    {showLinkedText ? 'Sembunyikan Teks' : 'Tampilkan Teks Lengkap'}
                  </button>
                </div>
                {showLinkedText && linkedPassage && (
                  <div className="rounded-lg border border-[#CBD8EC] bg-white p-3.5 text-xs sm:text-sm leading-relaxed text-slate-800 whitespace-pre-line">
                    {flattenPassageText(linkedPassage)}
                  </div>
                )}
                {showLinkedText && linkedDialogue && (
                  <div className="rounded-lg border border-[#CBD8EC] bg-white p-3.5 text-xs sm:text-sm space-y-1.5 text-slate-800">
                    {linkedDialogue.turns.map((turn, i) => (
                      <div key={i}>
                        <strong className="text-[#1D4ED8]">{turn.speaker}:</strong> {turn.line}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          {/* Render Active Dynamic Step */}
          {!isDone && currentStep?.kind === 'hook' && (
            <HookStepCard
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'concept' && (
            <ConceptStepCard
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'compare' && (
            <CompareStepCard
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'mini_check' && (
            <MiniCheckStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
              savedCorrect={miniCheckResults[currentStep.id]}
              onResult={(correct) =>
                setMiniCheckResults((prev) => ({ ...prev, [currentStep.id]: correct }))
              }
            />
          )}

          {!isDone && currentStep?.kind === 'viz' && (
            <VizMissionStepCard
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              topic={topic}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'formula_reveal' && (
            <FormulaRevealStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'example_walk' && (
            <ExampleWalkStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'trap' && (
            <TrapStepCard
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
            />
          )}

          {!isDone && currentStep?.kind === 'flashcard_deck' && (
            <FlashcardDeckStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'sorter' && (
            <SorterStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'sequence_order' && (
            <SequenceOrderStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'algebra_stepper' && (
            <AlgebraStepperStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'phenomenon_predict' && (
            <PhenomenonPredictStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'data_detective' && (
            <DataDetectiveStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'evidence_spotter' && (
            <EvidenceSpotterStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {!isDone && currentStep?.kind === 'grammar_repair' && (
            <GrammarRepairStepCard
              key={currentStep.id}
              step={currentStep}
              phaseLabel={getStepPhaseLabel(currentStep)}
              accentColor={world.color}
            />
          )}

          {/* Real Graded Practice Question Step */}
          {!isDone && isInGradedQuestion && currentGradedQuestion && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 px-1">
                <span>Latihan Dinilai · {topic.title}</span>
                <span className="font-mono tabular-nums text-slate-800">
                  Benar: {correctCount}/{answeredCount}
                </span>
              </div>
              <QuestionCard
                key={currentGradedQuestion.id}
                question={currentGradedQuestion}
                accentColor={world.color}
                showNextButton
                nextLabel={isLastStep ? 'Selesaikan Lesson' : 'Lanjut ke Langkah Berikutnya'}
                onAnswered={(res) => {
                  setAnsweredCount((n) => n + 1);
                  if (res.correct) setCorrectCount((n) => n + 1);
                  setAnswersById((prev) => ({ ...prev, [res.questionId]: res.correct }));
                  onRecordAttempt({
                    questionId: res.questionId,
                    topicId: topic.id,
                    worldId: topic.worldId,
                    correct: res.correct,
                    responseTimeMs: res.responseTimeMs,
                    errorCategory: res.errorCategory,
                    isCheckpoint: false,
                    deferCheckpointEval: false,
                  });
                }}
                onNext={advanceStep}
              />
            </div>
          )}

          {/* 12-Question 4-Tier Progressive Checkpoint Exam Step */}
          {!isDone && isInCheckpointExam && currentGradedQuestion && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#CBD8EC] bg-white p-4 shadow-xs space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-800">
                    Ujian Bertingkat ({examQuestions.length} soal · Lulus ≥
                    {Math.round(passThreshold * 100)}%)
                  </span>
                  {currentTier && (
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${currentTier.badgeClass}`}
                    >
                      {currentTier.label}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {CHECKPOINT_TIERS.map((tier) => {
                    const tierQs = examQuestions.filter((q) => q.difficulty === tier.difficulty);
                    if (tierQs.length === 0) return null;
                    const isCurrent = currentGradedQuestion.difficulty === tier.difficulty;
                    const tierAnswered = tierQs.filter(
                      (q) => answersById[q.id] !== undefined
                    ).length;
                    const tierCorrect = tierQs.filter((q) => answersById[q.id] === true).length;
                    return (
                      <div
                        key={tier.difficulty}
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] transition-colors ${
                          isCurrent
                            ? tier.badgeClass + ' ring-1 ring-current/30'
                            : 'border-slate-200 bg-slate-50 text-slate-600'
                        }`}
                      >
                        <div className="font-bold truncate">
                          {tier.level}. {tier.shortLabel}
                        </div>
                        <div className="font-mono text-[10px] tabular-nums opacity-85">
                          {tierAnswered}/{tierQs.length} dijawab · {tierCorrect} benar
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 px-1">
                <span>
                  Soal Ujian {examQIdx + 1} dari {examQuestions.length}
                </span>
                <span className="font-mono tabular-nums text-slate-800">
                  Benar: {correctCount}/{answeredCount}
                </span>
              </div>

              <QuestionCard
                key={currentGradedQuestion.id}
                question={currentGradedQuestion}
                accentColor={world.color}
                showNextButton
                nextLabel={
                  examQIdx + 1 < examQuestions.length
                    ? 'Soal Berikutnya'
                    : 'Evaluasi Ujian Checkpoint'
                }
                onAnswered={(res) => {
                  setAnsweredCount((n) => n + 1);
                  if (res.correct) setCorrectCount((n) => n + 1);
                  setAnswersById((prev) => ({ ...prev, [res.questionId]: res.correct }));
                  onRecordAttempt({
                    questionId: res.questionId,
                    topicId: topic.id,
                    worldId: topic.worldId,
                    correct: res.correct,
                    responseTimeMs: res.responseTimeMs,
                    errorCategory: res.errorCategory,
                    isCheckpoint: true,
                    deferCheckpointEval: true,
                  });
                }}
                onNext={() => {
                  if (examQIdx + 1 < examQuestions.length) {
                    setExamQIdx((i) => i + 1);
                  } else {
                    finishLesson();
                  }
                }}
              />
            </div>
          )}

          {/* Completion Summary Screen */}
          {isDone && (
            <div
              className={`rounded-3xl border bg-white p-8 sm:p-10 text-center shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-6 ${
                checkpointFailed ? 'border-amber-300' : 'border-emerald-200'
              }`}
            >
              <div
                className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
                  checkpointFailed
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {checkpointFailed ? (
                  <RotateCcw className="h-8 w-8" />
                ) : (
                  <Award className="h-8 w-8" />
                )}
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {checkpointFailed
                    ? 'Hampir Lulus — Coba Lagi Yuk!'
                    : isCheckpoint
                    ? 'Checkpoint Lulus!'
                    : 'Keren, Lesson Selesai!'}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                  {checkpointFailed
                    ? `Skor kamu ${Math.round(sessionAccuracy * 100)}%, sedangkan batas lulusnya ${Math.round(
                        passThreshold * 100
                      )}%. Cek bagian yang masih keliru lalu ulangi!`
                    : `Kamu baru saja menuntaskan ${lesson.title} langkah demi langkah.`}
                </p>
              </div>

              <div className="mx-auto flex max-w-md justify-around border-y border-slate-200 py-5 text-center">
                <div>
                  <div className="font-mono text-2xl font-extrabold text-amber-600 tabular-nums">
                    +{lesson.xpReward}
                  </div>
                  <div className="text-xs font-medium text-slate-500">XP Diperoleh</div>
                </div>
                {answeredCount > 0 && (
                  <div>
                    <div
                      className={`font-mono text-2xl font-extrabold tabular-nums ${
                        checkpointFailed ? 'text-amber-600' : 'text-[#16A34A]'
                      }`}
                    >
                      {Math.round(sessionAccuracy * 100)}%
                    </div>
                    <div className="text-xs font-medium text-slate-500">
                      Latihan ({correctCount}/{answeredCount})
                    </div>
                  </div>
                )}
                {miniStats.answered > 0 && (
                  <div>
                    <div className="font-mono text-2xl font-extrabold text-[#2563EB] tabular-nums">
                      {miniStats.correct}/{miniStats.total}
                    </div>
                    <div className="text-xs font-medium text-slate-500">Cek Intuisi</div>
                  </div>
                )}
              </div>

              {isCheckpoint && tierSummaries.length > 0 && (
                <div className="mx-auto max-w-lg text-left space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold text-slate-800">
                    Hasil per Tingkat Kesulitan
                  </div>
                  <div className="space-y-2">
                    {tierSummaries.map((s) => (
                      <div key={s.tier.difficulty} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-700">{s.tier.label}</span>
                          <span className="font-mono font-bold text-slate-900 tabular-nums">
                            {s.correct}/{s.total} ({s.accuracyPct}%)
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${s.tier.barClass}`}
                            style={{ width: `${s.accuracyPct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onExit}
                  className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors"
                >
                  Kembali ke Jalur Belajar
                </button>
                {checkpointFailed && (
                  <button
                    type="button"
                    onClick={resetCheckpoint}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 px-5 py-2.5 text-sm font-bold text-white transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Ulangi Checkpoint
                  </button>
                )}
                {!checkpointFailed && onNextLesson && (
                  <button
                    type="button"
                    onClick={onNextLesson}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Lesson Berikutnya
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Compact Sticky Bottom Action Dock */}
      {!isDone && !isInGradedQuestion && !isInCheckpointExam && (
        <footer className="sticky bottom-0 z-20 border-t border-[#C5D5EC] bg-[#EEF3FB]/95 backdrop-blur-sm px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD8EC] bg-white hover:bg-slate-50 px-4 sm:px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" />
              {stepIdx === 0 ? 'Keluar' : 'Mundur'}
            </button>

            <button
              type="button"
              onClick={advanceStep}
              className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-6 sm:px-7 py-2.5 text-sm font-bold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              {isLastStep
                ? 'Selesaikan Lesson'
                : flowSteps[stepIdx + 1]?.kind === 'checkpoint_exam'
                ? `Mulai Ujian (${examQuestions.length} soal · ≥${Math.round(passThreshold * 100)}%)`
                : 'Lanjut'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
