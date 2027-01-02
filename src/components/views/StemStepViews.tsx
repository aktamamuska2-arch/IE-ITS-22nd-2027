import { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import type { LessonStep } from '../../types/academy';
import { MathFormula } from '../MathText';

export function AlgebraStepperStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'algebra_stepper' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  const [stageIdx, setStageIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [completedStages, setCompletedStages] = useState<number[]>([]);

  const totalStages = step.stages.length;
  const isFinished = completedStages.length === totalStages && pickedOption === null && stageIdx >= totalStages;
  const activeStage = step.stages[Math.min(stageIdx, Math.max(0, totalStages - 1))];
  const isChecked = pickedOption !== null;
  const isRight = activeStage ? pickedOption === activeStage.correctIndex : false;

  const chooseMove = (optIdx: number) => {
    if (isChecked || !activeStage) return;
    setPickedOption(optIdx);
    if (optIdx === activeStage.correctIndex) {
      setCompletedStages((prev) => (prev.includes(stageIdx) ? prev : [...prev, stageIdx]));
    }
  };

  const retryStage = () => {
    setPickedOption(null);
  };

  const nextStage = () => {
    setPickedOption(null);
    setStageIdx((i) => i + 1);
  };

  const resetAll = () => {
    setStageIdx(0);
    setPickedOption(null);
    setCompletedStages([]);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div
            className="inline-flex items-center gap-1.5 text-xs font-bold"
            style={{ color: accentColor }}
          >
            <Calculator className="h-4 w-4 shrink-0" />
            <span>{phaseLabel} · Pilih Langkah Tepat</span>
          </div>
          <span className="font-mono text-xs font-bold text-slate-600 tabular-nums shrink-0 whitespace-nowrap">
            {completedStages.length}/{totalStages} tahap
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          {step.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{step.problem}</p>
      </div>

      {/* Stage progress pips */}
      <div className="flex items-center gap-1.5">
        {step.stages.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              completedStages.includes(i)
                ? 'bg-emerald-500'
                : i === stageIdx
                ? 'bg-[#2563EB]'
                : 'bg-slate-200'
            }`}
          />
        ))}
      </div>

      {/* Given Starting Expression */}
      <div className="rounded-2xl border border-[#CBD8EC] bg-[#F4F8FF] p-4 sm:p-5 space-y-2">
        <div className="text-xs font-bold text-[#1D4ED8]">Bentuk awal</div>
        <div className="min-w-0 rounded-xl border border-[#D8E5F8] bg-white px-4 py-2.5 text-center">
          <MathFormula latex={step.givenExpression} display />
        </div>
        {completedStages.length > 0 && (
          <div className="space-y-1.5 pt-1">
            {completedStages.map((sIdx) => {
              const st = step.stages[sIdx];
              if (!st) return null;
              return (
                <div
                  key={sIdx}
                  className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/75 px-3.5 py-2 text-xs text-emerald-950"
                >
                  <span className="font-mono font-bold text-emerald-700 shrink-0">
                    Tahap {sIdx + 1}:
                  </span>
                  <div className="min-w-0 flex-1 overflow-x-auto">
                    <MathFormula latex={st.resultingExpression} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {isFinished ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-base font-extrabold text-emerald-950">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <span>Rangkaian langkah tuntas!</span>
          </div>
          <div className="min-w-0 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-center">
            <MathFormula latex={step.finalResult} display />
          </div>
          {step.boundaryTip && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/85 px-4 py-3 text-xs sm:text-sm text-amber-950 leading-relaxed">
              <ShieldAlert className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong className="font-bold">Syarat batas wajib cek:</strong> {step.boundaryTip}
              </span>
            </div>
          )}
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Ulangi latihan langkah
          </button>
        </div>
      ) : (
        activeStage && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-4 sm:p-5 space-y-2">
              <div className="font-mono text-xs font-bold text-slate-500">
                Tahap {stageIdx + 1} dari {totalStages}
              </div>
              <div className="text-base font-extrabold text-slate-900 leading-snug">
                {activeStage.prompt}
              </div>
              <div className="min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
                <MathFormula latex={activeStage.currentExpression} display />
              </div>
            </div>

            <div className="grid gap-2.5">
              {activeStage.options.map((opt, optIdx) => {
                const chosen = pickedOption === optIdx;
                const showRight = isChecked && optIdx === activeStage.correctIndex;
                const showWrong = isChecked && chosen && !isRight;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={isChecked}
                    onClick={() => chooseMove(optIdx)}
                    className={`w-full rounded-2xl border px-4 py-3.5 text-left transition-all flex items-start gap-3 ${
                      showRight
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : showWrong
                        ? 'border-amber-500 bg-amber-50 text-amber-950'
                        : 'border-slate-200 bg-white hover:border-[#2563EB] hover:bg-[#F8FAFD] text-slate-900'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                        showRight
                          ? 'bg-emerald-600 text-white'
                          : showWrong
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="text-sm font-semibold leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>

            {isChecked && (
              <div
                className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
                  isRight
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-amber-200 bg-amber-50 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-extrabold">
                  {isRight ? (
                    <>
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                      <span>Langkah tepat!</span>
                    </>
                  ) : (
                    <>
                      <Lightbulb className="h-4.5 w-4.5 text-amber-600 shrink-0" />
                      <span>Belum tepat — hati-hati jebakan aljabar</span>
                    </>
                  )}
                </div>
                <p className="text-sm leading-relaxed">
                  {isRight ? activeStage.feedbackCorrect : activeStage.feedbackWrong}
                </p>
                {isRight && (
                  <div className="min-w-0 rounded-xl border border-emerald-200 bg-white px-4 py-2 text-center">
                    <MathFormula latex={activeStage.resultingExpression} display />
                  </div>
                )}
                <div className="flex justify-end gap-2">
                  {!isRight ? (
                    <button
                      type="button"
                      onClick={retryStage}
                      className="rounded-xl border border-amber-300 bg-white hover:bg-amber-100 px-4 py-2 text-xs font-bold text-amber-900"
                    >
                      Coba pilih langkah lagi
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={nextStage}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs font-bold text-white"
                    >
                      <span>{stageIdx + 1 < totalStages ? 'Lanjut tahap berikut' : 'Lihat hasil akhir'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}

export function PhenomenonPredictStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'phenomenon_predict' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = selected === step.correctIndex;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div
          className="inline-flex items-center gap-1.5 text-xs font-bold"
          style={{ color: accentColor }}
        >
          <FlaskConical className="h-4 w-4 shrink-0" />
          <span>{phaseLabel} · Intuisi Fisika (Tanpa Nilai)</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          {step.title}
        </h2>
      </div>

      {/* Physical Phenomenon Box */}
      <div className="rounded-2xl border border-[#CBD8EC] bg-[#F4F8FF] p-5 space-y-2">
        <div className="text-xs font-bold text-[#1D4ED8]">Amati situasinya dulu</div>
        <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-900">
          {step.phenomenon}
        </p>
      </div>

      <div className="text-base font-bold text-slate-900 leading-snug">{step.question}</div>

      <div className="grid gap-2.5">
        {step.options.map((opt, idx) => {
          const picked = selected === idx;
          const showRight = checked && idx === step.correctIndex;
          const showWrong = checked && picked && !isCorrect;
          return (
            <button
              key={idx}
              type="button"
              disabled={checked}
              onClick={() => setSelected(idx)}
              className={`w-full rounded-2xl border px-4 py-3.5 text-left transition-all flex items-start gap-3 ${
                showRight
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                  : showWrong
                  ? 'border-amber-500 bg-amber-50 text-amber-950'
                  : picked
                  ? 'border-[#2563EB] bg-[#F4F8FF] text-slate-950'
                  : 'border-slate-200 bg-white hover:border-[#2563EB]/60 hover:bg-[#F8FAFD] text-slate-800'
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                  showRight
                    ? 'bg-emerald-600 text-white'
                    : showWrong
                    ? 'bg-amber-600 text-white'
                    : picked
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="text-sm font-semibold leading-snug">{opt}</span>
            </button>
          );
        })}
      </div>

      {!checked ? (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={selected === null}
            onClick={() => setChecked(true)}
            className="rounded-xl bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-45 disabled:cursor-not-allowed px-5 py-2.5 text-sm font-bold text-white transition-colors"
          >
            Uji Prediksi Saya
          </button>
        </div>
      ) : (
        <div
          className={`rounded-2xl border p-5 space-y-3 ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-amber-200 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>Prediksimu tepat secara fisis!</span>
                </>
              ) : (
                <>
                  <Lightbulb className="h-5 w-5 text-amber-600 shrink-0" />
                  <span>Ternyata mekanisme alamnya berbeda</span>
                </>
              )}
            </div>
            {!isCorrect && (
              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  setChecked(false);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold hover:underline shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Tebak ulang
              </button>
            )}
          </div>

          <p className="text-sm leading-relaxed">{step.mechanism}</p>

          {step.scalingRule && (
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 space-y-1">
              <div className="text-xs font-bold text-slate-500">Hubungan proporsi (scaling)</div>
              <MathFormula latex={step.scalingRule} display />
            </div>
          )}

          {step.unitCheck && (
            <div className="rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
              <strong className="font-bold text-slate-900">Cek satuan SI:</strong> {step.unitCheck}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
