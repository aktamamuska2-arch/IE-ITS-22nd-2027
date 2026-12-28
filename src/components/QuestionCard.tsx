import { useState, useRef } from 'react';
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
  accentColor = '#1D4ED8',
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
  const isNumeric = question.type === 'numerical' || (question.numericalAnswer !== undefined && !question.options);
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

  const diffLabel = {
    easy: 'Dasar',
    medium: 'Menengah',
    hard: 'Sulit',
    advanced: 'Lanjut',
  }[question.difficulty];

  const wrongOptionObj =
    !isCorrect && !isMulti && !isNumeric && !isBlank
      ? question.options?.find((o) => o.id === selected)
      : undefined;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-700">{question.competency}</span>
          <span aria-hidden="true">·</span>
          <span>{diffLabel}</span>
          <span aria-hidden="true">·</span>
          <span>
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
            className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 font-medium"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            {showHint ? 'Tutup Petunjuk' : 'Petunjuk'}
          </button>
        )}
      </div>

      {question.passage && (
        <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed text-slate-700 italic">
          {question.passage}
        </div>
      )}

      <p className="text-base font-medium leading-relaxed text-slate-900">{question.prompt}</p>

      {question.formula && (
        <div className="rounded-lg bg-slate-50 px-4 py-3 text-center">
          <MathFormula latex={question.formula} display />
        </div>
      )}

      {showHint && !submitted && question.hint && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-950">
          <strong>Petunjuk:</strong> {question.hint}
        </div>
      )}

      {/* Answer Input Area */}
      {isNumeric || isBlank ? (
        <div className="flex flex-wrap items-center gap-3">
          <input
            type={isNumeric ? 'text' : 'text'}
            inputMode={isNumeric ? 'decimal' : 'text'}
            aria-label="Jawaban Anda"
            value={textInput}
            disabled={submitted && !examMode}
            onChange={(e) => (examMode ? handleExamText(e.target.value) : setTextInput(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !examMode && !submitted) handleSubmit();
            }}
            placeholder={isNumeric ? 'Masukkan angka jawaban...' : 'Ketik kata yang tepat...'}
            className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm text-slate-900 focus:border-blue-600 focus:outline-none disabled:bg-slate-50"
          />
          {question.numericalUnit && (
            <span className="text-sm font-medium text-slate-600">{question.numericalUnit}</span>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          {question.options?.map((opt) => {
            const active = isMulti ? multiSelected.includes(opt.id) : selected === opt.id;
            let stateClasses = active
              ? 'border-slate-900 bg-slate-900/5 text-slate-900'
              : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
            if (submitted && !examMode) {
              const isRightOpt = isMulti
                ? question.correctOptionIds?.includes(opt.id)
                : question.correctOptionId === opt.id;
              if (isRightOpt) {
                stateClasses = 'border-emerald-600 bg-emerald-50 text-emerald-950';
              } else if (active && !isRightOpt) {
                stateClasses = 'border-red-500 bg-red-50 text-red-950';
              }
            }
            return (
              <button
                key={opt.id}
                type="button"
                disabled={submitted && !examMode}
                onClick={() => (isMulti ? toggleMulti(opt.id) : pickSingle(opt.id))}
                className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${stateClasses}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current text-[11px] font-mono font-semibold uppercase">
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
        <div className="pt-2">
          <button
            type="button"
            disabled={!checkCanSubmit()}
            onClick={handleSubmit}
            style={{ backgroundColor: checkCanSubmit() ? accentColor : undefined }}
            className="rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Periksa Jawaban
          </button>
        </div>
      )}

      {!examMode && submitted && (
        <div
          className={`rounded-lg border p-4 text-sm space-y-2 ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
              : 'border-amber-200 bg-amber-50/70 text-amber-950'
          }`}
        >
          <div className="flex items-center gap-2 font-semibold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                <span>Jawaban Tepat</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-amber-700" />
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
          <p className="text-xs leading-relaxed text-slate-800">
            <strong>Pembahasan:</strong> {question.explanation}
          </p>
          {!isCorrect && mistakeCat && (
            <div className="border-t border-amber-200/80 pt-2 text-xs text-amber-900">
              <strong>Kategori Kesalahan:</strong> {ERROR_CATEGORY_LABELS[mistakeCat]} —{' '}
              {ERROR_CATEGORY_ADVICE[mistakeCat]}
            </div>
          )}
          {showNextButton && onNext && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onNext}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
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
