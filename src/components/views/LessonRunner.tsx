import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Info,
  RotateCcw,
  X,
} from 'lucide-react';
import type { ErrorCategory, MicroLesson, Topic } from '../../types/academy';
import { WORLD_MAP } from '../../data/worlds';
import { ALL_QUESTIONS } from '../../data/curriculum';
import { DIALOGUE_MAP, PASSAGE_MAP } from '../../data/english_passages';
import { flattenPassageText } from '../../lib/englishEval';
import { TopicVisualizer } from '../visualizations/TopicVisualizer';
import { MathFormula } from '../MathText';
import { QuestionCard } from '../QuestionCard';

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

type StageId = 'intro' | 'lab' | 'example' | 'practice' | 'done';

const KIND_LABELS: Record<MicroLesson['kind'], string> = {
  concept: 'Temukan',
  exploration: 'Visualisasikan',
  reasoning: 'Penalaran',
  guided_practice: 'Latihan Terpandu',
  practice: 'Latihan Mandiri',
  challenge: 'Tantangan Kompetisi',
  checkpoint: 'Checkpoint',
  review: 'Tinjauan Ulang',
};

export function LessonRunner({
  topic,
  lesson,
  onExit,
  onRecordAttempt,
  onCompleteLesson,
  onNextLesson,
}: LessonRunnerProps) {
  const world = WORLD_MAP[topic.worldId];
  const lessonQuestions = ALL_QUESTIONS.filter((q) => lesson.questionIds.includes(q.id));
  const activeQuestions = lessonQuestions;
  const missingQuestionIds = lesson.questionIds.filter(
    (id) => !lessonQuestions.some((q) => q.id === id)
  );
  const linkedPassage = lesson.passageId ? PASSAGE_MAP[lesson.passageId] : undefined;
  const linkedDialogue = lesson.dialogueId ? DIALOGUE_MAP[lesson.dialogueId] : undefined;

  const isCheckpoint = lesson.kind === 'checkpoint';
  const passThreshold = lesson.checkpointPassThreshold ?? 0.7;
  const activeExample = lesson.workedExample ?? topic.workedExample;
  const activeFormulas = lesson.keyFormulas.length > 0 ? lesson.keyFormulas : topic.keyFormulas;
  const sourceRef = lesson.sourceRef ?? topic.sourceRef;

  const [stage, setStage] = useState<StageId>('intro');
  const [qIdx, setQIdx] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [didComplete, setDidComplete] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showLinkedText, setShowLinkedText] = useState(false);

  const stages: { id: StageId; label: string }[] = [
    { id: 'intro', label: 'Konsep' },
    { id: 'lab', label: 'Visualisasi' },
    { id: 'example', label: 'Contoh' },
    ...(activeQuestions.length > 0
      ? [{ id: 'practice' as StageId, label: isCheckpoint ? 'Checkpoint' : 'Latihan' }]
      : []),
  ];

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
    setStage('done');
  };

  const resetCheckpoint = () => {
    setQIdx(0);
    setAnsweredCount(0);
    setCorrectCount(0);
    setDidComplete(false);
    setStage('practice');
  };

  const stepIndex = stages.findIndex((s) => s.id === stage);
  const totalSteps = stages.length + Math.max(0, activeQuestions.length - 1);
  const currentStepProgress =
    stage === 'done'
      ? 100
      : stage === 'practice'
      ? Math.round(((3 + qIdx + 1) / Math.max(1, totalSteps)) * 100)
      : Math.round(((stepIndex + 1) / Math.max(1, totalSteps)) * 100);

  const sessionAccuracy = answeredCount > 0 ? correctCount / answeredCount : 0;
  const checkpointFailed = isCheckpoint && answeredCount > 0 && sessionAccuracy < passThreshold;

  const goBack = () => {
    if (stage === 'lab') setStage('intro');
    else if (stage === 'example') setStage('lab');
    else if (stage === 'practice') {
      if (qIdx > 0) setQIdx((i) => i - 1);
      else setStage('example');
    } else {
      onExit();
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Top Distraction-Free Progress Header (Screenshots 4-6) */}
      <header className="sticky top-0 z-20 border-b border-[#C5D5EC] bg-[#EEF3FB]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onExit}
            aria-label="Keluar dari lesson"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#CBD8EC] bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Animated Green Progress Track */}
          <div className="flex-1 max-w-md h-2.5 rounded-full bg-[#D4E0F2] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
              style={{ width: `${Math.max(8, currentStepProgress)}%` }}
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                showNotes
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-[#CBD8EC] bg-white text-[#1D4ED8] hover:bg-[#EFF6FF]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              Catatan
            </button>
          </div>
        </div>

        {/* Quick Reference Notes Drawer */}
        {showNotes && (
          <div className="border-t border-[#C5D5EC] bg-[#E5EDF8] px-4 py-4 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  {world.name} · {topic.title} · +{lesson.xpReward} XP
                </span>
                {sourceRef && (
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Info className="h-3.5 w-3.5" />
                    {sourceRef.documentName}
                    {sourceRef.page ? ` (${sourceRef.page})` : ''}
                  </span>
                )}
              </div>
              {activeFormulas.length > 0 && (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {activeFormulas.map((f) => (
                    <div
                      key={f.label}
                      className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
                    >
                      <div className="text-[11px] font-semibold text-slate-500 mb-1">
                        {f.label}
                      </div>
                      <MathFormula latex={f.latex} display />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Centered Learning Card Stage */}
      <main className="flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <div
          className={`mx-auto w-full space-y-5 ${
            stage === 'lab' ? 'max-w-4xl' : 'max-w-2xl'
          }`}
        >
          {/* Quiet Stage Switcher Pills above card */}
          {stage !== 'done' && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {stages.map((s, idx) => {
                  const active = s.id === stage;
                  const passed = stepIndex > idx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStage(s.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'text-white shadow-xs'
                          : passed
                          ? 'bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]'
                          : 'bg-white/90 border border-[#C5D5EC] text-slate-700 hover:bg-white'
                      }`}
                      style={active ? { backgroundColor: world.color } : undefined}
                    >
                      {idx + 1}. {s.label}
                    </button>
                  );
                })}
              </div>
              <span className="rounded-lg border border-[#C5D5EC] bg-[#EEF3FB] px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 tabular-nums">
                +{lesson.xpReward} XP · ~{lesson.durationMinutes} mnt
              </span>
            </div>
          )}

          {missingQuestionIds.length > 0 && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
              <strong>Peringatan Bank Soal:</strong> {missingQuestionIds.length} soal latihan (
              <span className="font-mono">{missingQuestionIds.join(', ')}</span>) tidak ditemukan pada bank soal aktif.
            </div>
          )}

          {stage !== 'done' && stage !== 'practice' && (linkedPassage || linkedDialogue) && (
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
                  className="text-xs font-bold text-[#1D4ED8] hover:underline"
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

          {/* STAGE 1: KONSEP (Screenshot 4 card style) */}
          {stage === 'intro' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_6px_24px_rgba(15,23,42,0.06)] space-y-5">
                <div className="space-y-2">
                  <div className="text-xs font-bold" style={{ color: world.color }}>
                    {KIND_LABELS[lesson.kind]} · {world.shortLabel}
                  </div>
                  <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-slate-900 leading-tight">
                    {lesson.title}
                  </h1>
                  {sourceRef && (
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Info className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span>
                        Acuan: {sourceRef.documentName}
                        {sourceRef.page ? ` (${sourceRef.page})` : ''}
                      </span>
                    </p>
                  )}
                </div>

                {lesson.learningObjectives && lesson.learningObjectives.length > 0 && (
                  <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-4 space-y-1.5">
                    <div className="text-xs font-bold text-[#1D4ED8]">Tujuan Belajar</div>
                    <ul className="space-y-1 pl-4 list-disc text-sm text-slate-700">
                      {lesson.learningObjectives.map((obj) => (
                        <li key={obj}>{obj}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
                  {lesson.intro}
                </p>

                {lesson.exploration.map((sec) => (
                  <div key={sec.heading} className="space-y-2.5 border-t border-slate-100 pt-5">
                    <h2 className="text-lg font-bold text-slate-900">{sec.heading}</h2>
                    <p className="text-sm leading-relaxed text-slate-600">{sec.body}</p>
                    {sec.latex && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
                        <MathFormula latex={sec.latex} display />
                      </div>
                    )}
                    {sec.bullets && (
                      <ul className="space-y-1.5 pl-5 text-sm text-slate-600 list-disc">
                        {sec.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {lesson.derivationSteps && lesson.derivationSteps.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
                  <div className="text-sm font-bold text-slate-900">
                    Penalaran &amp; Penurunan Rumus
                  </div>
                  <div className="divide-y divide-slate-100">
                    {lesson.derivationSteps.map((st, idx) => (
                      <div key={st.label} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                        <div className="text-xs font-bold text-[#2563EB]">
                          Langkah {idx + 1} · {st.label}
                        </div>
                        <p className="text-sm text-slate-600">{st.explanation}</p>
                        {st.latex && (
                          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                            <MathFormula latex={st.latex} display />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeFormulas.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3.5">
                  <div className="text-sm font-bold text-slate-900">Rumus Kunci</div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {activeFormulas.map((f) => (
                      <div key={f.label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="text-xs font-semibold text-slate-500 mb-2">{f.label}</div>
                        <MathFormula latex={f.latex} display />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STAGE 2: VISUALISASI (Screenshot 5 card style) */}
          {stage === 'lab' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-[0_6px_24px_rgba(15,23,42,0.06)] space-y-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#2563EB]">Visualisasikan</div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {lesson.vizTitle ?? topic.vizTitle}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lesson.vizCaption ?? topic.vizCaption}
                </p>
              </div>
              <TopicVisualizer
                embedded
                topic={topic}
                override={{
                  vizType: lesson.vizType,
                  vizMode: lesson.vizMode,
                  vizTitle: lesson.vizTitle,
                  vizCaption: lesson.vizCaption,
                }}
              />
            </div>
          )}

          {/* STAGE 3: CONTOH BERTAHAP */}
          {stage === 'example' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_6px_24px_rgba(15,23,42,0.06)] space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB]">
                <BookOpen className="h-4 w-4" />
                <span>Contoh Bertahap · {activeExample.title}</span>
              </div>
              <p className="text-base font-semibold leading-relaxed text-slate-900">
                {activeExample.problem}
              </p>
              {activeExample.formula && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                  <MathFormula latex={activeExample.formula} display />
                </div>
              )}
              <div className="divide-y divide-slate-100 border-t border-slate-100">
                {activeExample.steps.map((st, idx) => (
                  <div key={st.label} className="py-4 space-y-2">
                    <div className="text-xs font-bold text-[#2563EB]">
                      Langkah {idx + 1} · {st.label}
                    </div>
                    <p className="text-sm text-slate-600">{st.explanation}</p>
                    {st.math && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                        <MathFormula latex={st.math} display />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900">
                Kesimpulan: {activeExample.conclusion}
              </div>
            </div>
          )}

          {/* STAGE 4: LATIHAN / CHECKPOINT (Screenshot 6) */}
          {stage === 'practice' && activeQuestions[qIdx] && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
                <span>
                  {isCheckpoint ? 'Checkpoint' : 'Soal'} {qIdx + 1} dari {activeQuestions.length}
                </span>
                <span className="font-mono tabular-nums text-slate-800">
                  Benar: {correctCount}/{answeredCount}
                </span>
              </div>
              <QuestionCard
                key={activeQuestions[qIdx].id}
                question={activeQuestions[qIdx]}
                accentColor={world.color}
                showNextButton
                nextLabel={
                  qIdx + 1 < activeQuestions.length
                    ? 'Soal Berikutnya'
                    : isCheckpoint
                    ? 'Evaluasi Checkpoint'
                    : 'Selesaikan Lesson'
                }
                onAnswered={(res) => {
                  setAnsweredCount((n) => n + 1);
                  if (res.correct) setCorrectCount((n) => n + 1);
                  onRecordAttempt({
                    questionId: res.questionId,
                    topicId: topic.id,
                    worldId: topic.worldId,
                    correct: res.correct,
                    responseTimeMs: res.responseTimeMs,
                    errorCategory: res.errorCategory,
                    isCheckpoint,
                    deferCheckpointEval: isCheckpoint,
                  });
                }}
                onNext={() => {
                  if (qIdx + 1 < activeQuestions.length) {
                    setQIdx((i) => i + 1);
                  } else {
                    finishLesson();
                  }
                }}
              />
            </div>
          )}

          {/* STAGE 5: SELESAI */}
          {stage === 'done' && (
            <div
              className={`rounded-2xl border bg-white p-8 sm:p-10 text-center shadow-[0_6px_24px_rgba(15,23,42,0.06)] space-y-6 ${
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
                    ? 'Checkpoint Belum Lulus'
                    : isCheckpoint
                    ? 'Checkpoint Lulus!'
                    : 'Lesson Selesai!'}
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  {checkpointFailed
                    ? `Skor Anda ${Math.round(sessionAccuracy * 100)}%, sedangkan batas lulus checkpoint adalah ${Math.round(
                        passThreshold * 100
                      )}%. Tinjau pembahasan dan coba kembali.`
                    : `Anda telah menuntaskan ${lesson.title}.`}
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
                      Akurasi ({correctCount}/{answeredCount})
                    </div>
                  </div>
                )}
                <div>
                  <div className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                    ~{lesson.durationMinutes}m
                  </div>
                  <div className="text-xs font-medium text-slate-500">Durasi</div>
                </div>
              </div>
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

      {/* Bottom Sticky Action Dock (Screenshots 4, 5, 6) */}
      {stage !== 'done' && stage !== 'practice' && (
        <footer className="sticky bottom-0 z-20 border-t border-[#C5D5EC] bg-[#EEF3FB]/95 backdrop-blur-sm px-4 py-3.5 sm:px-6">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD8EC] bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {stage === 'intro' ? 'Keluar' : 'Mundur'}
            </button>

            <button
              type="button"
              onClick={() => {
                if (stage === 'intro') setStage('lab');
                else if (stage === 'lab') setStage('example');
                else if (stage === 'example') {
                  if (activeQuestions.length > 0) setStage('practice');
                  else finishLesson();
                }
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-7 py-2.5 text-sm font-bold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              {stage === 'intro'
                ? 'Lanjut ke Visualisasi'
                : stage === 'lab'
                ? 'Lihat Contoh'
                : activeQuestions.length > 0
                ? isCheckpoint
                  ? `Mulai Checkpoint (≥${Math.round(passThreshold * 100)}%)`
                  : 'Lanjut ke Latihan'
                : 'Selesaikan Lesson'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
