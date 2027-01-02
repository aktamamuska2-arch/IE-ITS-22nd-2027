import { useState, useRef, type ReactNode } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import type { ErrorCategory, Question } from '../types/academy';
import { MathFormula } from './MathText';
import { ERROR_CATEGORY_ADVICE, ERROR_CATEGORY_LABELS, classifyMistake } from '../lib/mastery';

interface QuestionCardProps {
  question: Question;
  accentColor?: string;
  onAnswered: (result: {
    questionId: string;
    correct: boolean;
    responseTimeMs: number;
    errorCategory?: ErrorCategory;
    userAnswer: string | string[] | number;
  }) => void;
  showNextButton?: boolean;
  onNext?: () => void;
  nextLabel?: string;
  examMode?: boolean;
  initialValue?: string | string[] | number;
}

export function QuestionCard({
  question,
  accentColor = '#2563EB',
  onAnswered,
  showNextButton = false,
  onNext,
  nextLabel = 'Soal Berikutnya',
  examMode = false,
  initialValue,
}: QuestionCardProps) {
  const startTimeRef = useRef<number>(Date.now());
  const [selected, setSelected] = useState<string>(
    typeof initialValue === 'string' && question.options ? initialValue : ''
  );
  const [multiSelected, setMultiSelected] = useState<string[]>(
    Array.isArray(initialValue) ? initialValue : []
  );
  const [textInput, setTextInput] = useState<string>(
    typeof initialValue === 'number'
      ? String(initialValue)
      : typeof initialValue === 'string' && !question.options
      ? initialValue
      : ''
  );
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [mistakeCat, setMistakeCat] = useState<ErrorCategory | null>(null);
  const [showHint, setShowHint] = useState(false);

  const isMulti = question.type === 'multiple_select';
  const isNumeric =
    question.type === 'numerical' || (question.numericalAnswer !== undefined && !question.options);
  const isBlank = question.type === 'fill_blank';

  const checkCanSubmit = () => {
    if (isMulti) return multiSelected.length > 0;
    if (isNumeric || isBlank) return textInput.trim().length > 0;
    return selected.length > 0;
  };

  const evaluate = (val?: string | string[] | number) => {
    let correct = false;
    let userAnswer: string | string[] | number = '';

    if (isMulti) {
      const picked = Array.isArray(val) ? val : multiSelected;
      userAnswer = picked;
      const target = [...(question.correctOptionIds ?? [])].sort();
      const sortedPicked = [...picked].sort();
      correct =
        target.length === sortedPicked.length &&
        target.every((v, idx) => v === sortedPicked[idx]);
    } else if (isNumeric) {
      const raw = typeof val === 'number' ? val : parseFloat(textInput.replace(',', '.'));
      userAnswer = Number.isNaN(raw) ? textInput : raw;
      const tol = question.numericalTolerance ?? 0.05;
      correct =
        !Number.isNaN(raw) &&
        question.numericalAnswer !== undefined &&
        Math.abs(raw - question.numericalAnswer) <= tol;
    } else if (isBlank) {
      const clean = (typeof val === 'string' ? val : textInput).trim().toLowerCase();
      userAnswer = clean;
      correct = (question.fillBlankAnswer ?? []).some((a) => a.toLowerCase() === clean);
    } else {
      const pick = typeof val === 'string' ? val : selected;
      userAnswer = pick;
      correct = pick === question.correctOptionId;
    }

    const responseTimeMs = Math.max(500, Date.now() - startTimeRef.current);
    const cat = correct ? undefined : classifyMistake(question.errorCategoryOnWrong, responseTimeMs);
    return { correct, userAnswer, responseTimeMs, errorCategory: cat };
  };

  const handleSubmit = () => {
    if (!checkCanSubmit()) return;
    const res = evaluate();
    if (!examMode) {
      setSubmitted(true);
      setIsCorrect(res.correct);
      setMistakeCat(res.errorCategory ?? null);
    }
    onAnswered({
      questionId: question.id,
      correct: res.correct,
      responseTimeMs: res.responseTimeMs,
      errorCategory: res.errorCategory,
      userAnswer: res.userAnswer,
    });
  };

  const toggleMulti = (optId: string) => {
    if (submitted && !examMode) return;
    const next = multiSelected.includes(optId)
      ? multiSelected.filter((x) => x !== optId)
      : [...multiSelected, optId];
    setMultiSelected(next);
    if (examMode) {
      const res = evaluate(next);
      onAnswered({
        questionId: question.id,
        correct: res.correct,
        responseTimeMs: res.responseTimeMs,
        errorCategory: res.errorCategory,
        userAnswer: next,
      });
    }
  };

  const pickSingle = (optId: string) => {
    if (submitted && !examMode) return;
    setSelected(optId);
    if (examMode) {
      const res = evaluate(optId);
      onAnswered({
        questionId: question.id,
        correct: res.correct,
        responseTimeMs: res.responseTimeMs,
        errorCategory: res.errorCategory,
        userAnswer: optId,
      });
    }
  };

  const handleExamText = (value: string) => {
    setTextInput(value);
    if (examMode && value.trim().length > 0) {
      const res = evaluate(isNumeric ? parseFloat(value.replace(',', '.')) : value);
      onAnswered({
        questionId: question.id,
        correct: res.correct,
        responseTimeMs: res.responseTimeMs,
        errorCategory: res.errorCategory,
        userAnswer: res.userAnswer,
      });
    }
  };

  const toggleSign = () => {
    if (submitted && !examMode) return;
    const next = textInput.startsWith('-') ? textInput.slice(1) : `-${textInput}`;
    setTextInput(next);
    if (examMode && next.trim().length > 0 && next !== '-') {
      handleExamText(next);
    }
  };

  const diffLabel = {
    easy: 'Dasar',
    medium: 'Menengah',
    hard: 'Sulit',
    advanced: 'Sangat Susah',
  }[question.difficulty];

  const wrongOptionObj =
    !isCorrect && !isMulti && !isNumeric && !isBlank
      ? question.options?.find((o) => o.id === selected)
      : undefined;

  return (
    <div className="rounded-2xl border border-[#CBD8EC] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.06)] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D4E2F7] bg-[#EEF4FD] px-3.5 py-2 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-slate-900">{question.competency}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-slate-700">{diffLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-slate-700">
            {({
              multiple_choice: 'Pilihan Ganda',
              multiple_select: 'Multi-Pilih',
              numerical: 'Numerik',
              fill_blank: 'Isian Singkat',
              match: 'Menjodohkan',
              graph_interpretation: 'Interpretasi Grafik',
              diagram_interpretation: 'Interpretasi Diagram',
              scenario: 'Studi Kasus',
              reading: 'Pemahaman Bacaan',
            } as Record<Question['type'], string>)[question.type]}
          </span>
        </div>
        {!examMode && question.hint && !submitted && (
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-[#1E40AF] font-bold transition-colors"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            {showHint ? 'Tutup petunjuk' : 'Butuh petunjuk?'}
          </button>
        )}
      </div>

      {question.passage && (() => {
        const evidence = !examMode && submitted ? question.textualEvidence?.trim() : undefined;
        let passageBody: ReactNode = question.passage;
        if (evidence) {
          const lower = question.passage.toLowerCase();
          const idx = lower.indexOf(evidence.toLowerCase());
          if (idx !== -1) {
            const before = question.passage.slice(0, idx);
            const match = question.passage.slice(idx, idx + evidence.length);
            const after = question.passage.slice(idx + evidence.length);
            passageBody = (
              <>
                {before}
                <mark className="rounded bg-amber-200/80 px-1 py-0.5 font-semibold text-slate-900">
                  {match}
                </mark>
                {after}
              </>
            );
          }
        }
        return (
          <div className="rounded-xl border border-[#CBD8EC] bg-[#F8FAFC] p-4 sm:p-5 text-[14px] sm:text-[15px] leading-relaxed text-slate-800 whitespace-pre-line">
            {passageBody}
          </div>
        );
      })()}

      <p className="text-[15px] sm:text-base font-semibold leading-relaxed text-slate-900">
        {question.prompt}
      </p>

      {question.formula && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
          <MathFormula latex={question.formula} display />
        </div>
      )}

      {showHint && !submitted && question.hint && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          <strong className="text-amber-800">Petunjuk:</strong> {question.hint}
        </div>
      )}

      {/* Answer Input Area (Screenshot 6 numeric ± box + tactile white options) */}
      {isNumeric || isBlank ? (
        <div className="flex flex-wrap items-center gap-2.5">
          {isNumeric && (
            <button
              type="button"
              disabled={submitted && !examMode}
              onClick={toggleSign}
              aria-label="Ubah tanda positif/negatif"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 font-mono text-base font-bold text-slate-700 shadow-xs disabled:opacity-50"
            >
              ±
            </button>
          )}
          <input
            type="text"
            inputMode={isNumeric ? 'decimal' : 'text'}
            aria-label="Jawaban Anda"
            value={textInput}
            disabled={submitted && !examMode}
            onChange={(e) =>
              examMode ? handleExamText(e.target.value) : setTextInput(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !examMode && !submitted) handleSubmit();
            }}
            placeholder={isNumeric ? 'Ketik jawabanmu' : 'Ketik kata yang tepat...'}
            className="w-full max-w-xs h-11 rounded-xl border border-slate-300 bg-white px-4 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none disabled:bg-slate-50"
          />
          {question.numericalUnit && (
            <span className="text-sm font-semibold text-slate-600">{question.numericalUnit}</span>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          {question.options?.map((opt) => {
            const active = isMulti ? multiSelected.includes(opt.id) : selected === opt.id;
            let stateClasses = active
              ? 'border-[#2563EB] bg-[#E5EFFD] text-slate-900 ring-1 ring-[#2563EB]'
              : 'border-[#D4E1F4] bg-[#F7FAFE] text-slate-800 hover:bg-[#EDF4FF] hover:border-[#93C5FD]';
            if (submitted && !examMode) {
              const isRightOpt = isMulti
                ? question.correctOptionIds?.includes(opt.id)
                : question.correctOptionId === opt.id;
              if (isRightOpt) {
                stateClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
              } else if (active && !isRightOpt) {
                stateClasses = 'border-rose-400 bg-rose-50 text-rose-950';
              }
            }
            return (
              <button
                key={opt.id}
                type="button"
                disabled={submitted && !examMode}
                onClick={() => (isMulti ? toggleMulti(opt.id) : pickSingle(opt.id))}
                className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${stateClasses}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-current/30 bg-white/70 text-[11px] font-mono font-bold uppercase">
                  {opt.id}
                </span>
                <span className="leading-snug">{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Actions & Instant Feedback */}
      {!examMode && !submitted && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            disabled={!checkCanSubmit()}
            onClick={handleSubmit}
            style={{ backgroundColor: checkCanSubmit() ? '#16A34A' : undefined }}
            className="rounded-xl px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15803D] disabled:cursor-not-allowed disabled:bg-emerald-200 disabled:text-white/90"
          >
            Periksa jawaban
          </button>
        </div>
      )}

      {!examMode && submitted && (
        <div
          className={`rounded-xl border p-4 sm:p-5 text-sm space-y-2.5 ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-amber-200 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Jawaban Tepat</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-amber-600" />
                <span>Belum Tepat — Tinjau Pembahasan</span>
              </>
            )}
          </div>
          {wrongOptionObj?.distractorReason && (
            <p className="text-xs text-amber-900">
              <strong>Mengapa opsi {wrongOptionObj.id.toUpperCase()} kurang tepat:</strong>{' '}
              {wrongOptionObj.distractorReason}
            </p>
          )}
          <p className="text-xs leading-relaxed text-slate-700">
            <strong className="text-slate-900">Pembahasan:</strong> {question.explanation}
          </p>
          {question.textualEvidence && (
            <div className="rounded-lg border border-blue-200 bg-white/80 px-3 py-2 text-xs text-slate-700">
              <strong className="text-[#1D4ED8]">Bukti Teks:</strong> &ldquo;{question.textualEvidence}&rdquo;
            </div>
          )}
          {!isCorrect && mistakeCat && (
            <div className="border-t border-amber-200 pt-2.5 text-xs text-amber-900">
              <strong>Kategori Kesalahan:</strong> {ERROR_CATEGORY_LABELS[mistakeCat]} —{' '}
              {ERROR_CATEGORY_ADVICE[mistakeCat]}
            </div>
          )}
          {showNextButton && onNext && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={onNext}
                style={{ backgroundColor: accentColor }}
                className="rounded-xl px-5 py-2 text-xs font-bold text-white shadow-xs hover:opacity-90 transition-opacity"
              >
                {nextLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
