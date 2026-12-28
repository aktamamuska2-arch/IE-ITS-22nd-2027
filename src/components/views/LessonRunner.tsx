import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2 } from 'lucide-react';
import type { ErrorCategory, MicroLesson, Topic } from '../../types/academy';
import { WORLD_MAP } from '../../data/worlds';
import { ALL_QUESTIONS } from '../../data/curriculum';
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
  }) => void;
  onCompleteLesson: (payload: {
    topicId: string;
    lessonId: string;
    worldId: Topic['worldId'];
    xpReward: number;
    studyMinutes: number;
  }) => void;
  onNextLesson?: () => void;
}

type StageId = 'intro' | 'lab' | 'example' | 'practice' | 'done';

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
  const fallbackTopicQuestions = ALL_QUESTIONS.filter((q) => q.topicId === topic.id);
  const activeQuestions = lessonQuestions.length > 0 ? lessonQuestions : fallbackTopicQuestions.slice(0, 1);

  const [stage, setStage] = useState<StageId>('intro');
  const [qIdx, setQIdx] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [didComplete, setDidComplete] = useState(false);

  const stages: { id: StageId; label: string }[] = [
    { id: 'intro', label: 'Konsep' },
    { id: 'lab', label: 'Visualisasi' },
    { id: 'example', label: 'Contoh' },
    ...(activeQuestions.length > 0 ? [{ id: 'practice' as StageId, label: 'Latihan' }] : []),
  ];

  const finishLesson = () => {
    if (!didComplete) {
      setDidComplete(true);
      onCompleteLesson({
        topicId: topic.id,
        lessonId: lesson.id,
        worldId: topic.worldId,
        xpReward: lesson.xpReward,
        studyMinutes: lesson.durationMinutes,
      });
    }
    setStage('done');
  };

  const stepIndex = stages.findIndex((s) => s.id === stage);

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-12">
      {/* Focused Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke {world.shortLabel}
        </button>
        <div className="text-xs text-slate-500 font-mono tabular-nums">
          +{lesson.xpReward} XP · ~{lesson.durationMinutes} mnt
        </div>
      </div>

      {/* Stage Stepper */}
      {stage !== 'done' && (
        <div className="flex flex-wrap items-center gap-2">
          {stages.map((s, idx) => {
            const active = s.id === stage;
            const passed = stepIndex > idx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStage(s.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'text-white'
                    : passed
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
                style={active ? { backgroundColor: world.color } : undefined}
              >
                {idx + 1}. {s.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Title */}
      {stage !== 'done' && (
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            {world.name} · {topic.title}
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{lesson.title}</h2>
        </div>
      )}

      {/* Stage Content */}
      {stage === 'intro' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <p className="text-base leading-relaxed text-slate-800">{lesson.intro}</p>
            {lesson.exploration.map((sec) => (
              <div key={sec.heading} className="space-y-2 border-t border-slate-100 pt-4">
                <h3 className="text-sm font-bold text-slate-900">{sec.heading}</h3>
                <p className="text-sm leading-relaxed text-slate-700">{sec.body}</p>
                {sec.latex && (
                  <div className="rounded-lg bg-slate-50 px-4 py-3 text-center">
                    <MathFormula latex={sec.latex} display />
                  </div>
                )}
                {sec.bullets && (
                  <ul className="space-y-1.5 pl-5 text-sm text-slate-700 list-disc">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {topic.keyFormulas.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
              <div className="text-xs font-semibold text-slate-700">Rumus Kunci</div>
              <div className="grid gap-3 sm:grid-cols-2">
                {topic.keyFormulas.map((f) => (
                  <div key={f.label} className="rounded-lg border border-slate-200 bg-white p-3">
                    <div className="text-[11px] text-slate-500 mb-1">{f.label}</div>
                    <MathFormula latex={f.latex} display />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage('lab')}
              style={{ backgroundColor: world.color }}
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Lanjut ke Visualisasi Interaktif
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {stage === 'lab' && (
        <div className="space-y-5">
          <TopicVisualizer topic={topic} />
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStage('intro')}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => setStage('example')}
              style={{ backgroundColor: world.color }}
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Lihat Contoh Bertahap
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {stage === 'example' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <BookOpen className="h-4 w-4" />
              <span>Worked Example · {topic.workedExample.title}</span>
            </div>
            <p className="text-base font-medium text-slate-900">{topic.workedExample.problem}</p>
            {topic.workedExample.formula && (
              <div className="rounded-lg bg-slate-50 p-3 text-center">
                <MathFormula latex={topic.workedExample.formula} display />
              </div>
            )}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              {topic.workedExample.steps.map((st, idx) => (
                <div key={st.label} className="rounded-lg bg-slate-50 p-4 space-y-1.5">
                  <div className="text-xs font-semibold text-slate-900">
                    Langkah {idx + 1}: {st.label}
                  </div>
                  <p className="text-xs text-slate-700">{st.explanation}</p>
                  {st.math && <MathFormula latex={st.math} display />}
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs font-medium text-emerald-950">
              Kesimpulan: {topic.workedExample.conclusion}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStage('lab')}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => (activeQuestions.length > 0 ? setStage('practice') : finishLesson())}
              style={{ backgroundColor: world.color }}
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              {activeQuestions.length > 0 ? 'Mulai Latihan / Checkpoint' : 'Selesaikan Lesson'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {stage === 'practice' && activeQuestions[qIdx] && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>
              Soal {qIdx + 1} dari {activeQuestions.length}
            </span>
            <span className="font-mono tabular-nums">
              Benar: {correctCount}/{answeredCount}
            </span>
          </div>
          <QuestionCard
            key={activeQuestions[qIdx].id}
            question={activeQuestions[qIdx]}
            accentColor={world.color}
            showNextButton
            nextLabel={qIdx + 1 < activeQuestions.length ? 'Soal Berikutnya' : 'Selesaikan Lesson'}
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
                isCheckpoint: lesson.kind === 'checkpoint',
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

      {stage === 'done' && (
        <div className="rounded-xl border border-emerald-200 bg-white p-8 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <Award className="h-7 w-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-slate-900">Lesson Selesai</h3>
            <p className="text-sm text-slate-600">
              Anda telah menuntaskan <strong>{lesson.title}</strong>.
            </p>
          </div>
          <div className="mx-auto flex max-w-sm justify-around border-y border-slate-100 py-4 text-center">
            <div>
              <div className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                +{lesson.xpReward}
              </div>
              <div className="text-xs text-slate-500">XP Diperoleh</div>
            </div>
            {answeredCount > 0 && (
              <div>
                <div className="font-mono text-xl font-bold text-emerald-700 tabular-nums">
                  {Math.round((correctCount / answeredCount) * 100)}%
                </div>
                <div className="text-xs text-slate-500">Akurasi</div>
              </div>
            )}
            <div>
              <div className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                ~{lesson.durationMinutes}m
              </div>
              <div className="text-xs text-slate-500">Durasi</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Kembali ke Learning Path
            </button>
            {onNextLesson && (
              <button
                type="button"
                onClick={onNextLesson}
                style={{ backgroundColor: world.color }}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
              >
                <CheckCircle2 className="h-4 w-4" />
                Lesson Berikutnya
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
