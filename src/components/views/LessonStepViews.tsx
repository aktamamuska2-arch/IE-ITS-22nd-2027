import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Lightbulb,
  RotateCcw,
} from 'lucide-react';
import type { LessonDeepDive, LessonStep, Topic } from '../../types/academy';
import { MathFormula } from '../MathText';
import { TopicVisualizer } from '../visualizations/TopicVisualizer';

function DeepDivePanel({
  deepDive,
  accentColor,
}: {
  deepDive: LessonDeepDive;
  accentColor: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="pt-2 border-t border-slate-100">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 hover:bg-slate-100/80 px-4 py-3 text-left transition-colors"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Lightbulb className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
          <span className="text-sm font-semibold text-slate-800 truncate">
            {open ? 'Tutup pembahasan mendalam' : `Mau lihat lebih dalam? ${deepDive.title}`}
          </span>
        </div>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
        )}
      </button>

      {open && (
        <div className="mt-3 rounded-xl border border-slate-200 bg-[#F8FAFD] p-4 sm:p-5 space-y-3">
          <div className="text-sm font-bold text-slate-900">{deepDive.title}</div>
          <p className="text-sm leading-relaxed text-slate-700">{deepDive.body}</p>
          {deepDive.latex && (
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3">
              <MathFormula latex={deepDive.latex} display />
            </div>
          )}
          {deepDive.bullets && deepDive.bullets.length > 0 && (
            <ul className="space-y-1.5 pl-4 list-disc text-sm leading-relaxed text-slate-700">
              {deepDive.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function HookStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'hook' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-6">
      <div className="space-y-2.5">
        <div className="text-xs font-bold tracking-wide" style={{ color: accentColor }}>
          {phaseLabel}
        </div>
        <h1 className="text-2xl sm:text-[32px] font-extrabold tracking-tight text-slate-900 leading-[1.18]">
          {step.title}
        </h1>
      </div>

      <p className="text-base sm:text-[17px] leading-[1.7] text-slate-700">{step.story}</p>

      {step.highlights && step.highlights.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {step.highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFD] px-5 py-4 space-y-1"
            >
              <div className="text-xs font-semibold text-slate-500">{h.label}</div>
              <div
                className="font-mono text-xl font-extrabold tabular-nums"
                style={{ color: accentColor }}
              >
                {h.value}
              </div>
              {h.note && <div className="text-xs text-slate-600">{h.note}</div>}
            </div>
          ))}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-[#F4F8FF] px-5 py-4 text-sm sm:text-[15px] font-medium leading-relaxed text-slate-800">
        {step.promptQuestion}
      </div>
    </div>
  );
}

export function ConceptStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'concept' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="text-xs font-bold tracking-wide" style={{ color: accentColor }}>
          {phaseLabel}
        </div>
        <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 leading-snug">
          {step.title}
        </h2>
      </div>

      <p className="text-base leading-[1.7] text-slate-700">{step.body}</p>

      {step.analogy && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 space-y-1">
          <div className="text-xs font-bold text-amber-800">{step.analogy.label}</div>
          <p className="text-sm leading-relaxed text-amber-950">{step.analogy.text}</p>
        </div>
      )}

      {step.latex && (
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-center">
          <MathFormula latex={step.latex} display />
        </div>
      )}

      {step.points && step.points.length > 0 && (
        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-[#F8FAFD] px-5">
          {step.points.map((pt, i) => (
            <div key={`${pt.term}-${i}`} className="py-3.5 space-y-0.5">
              {pt.term && <div className="text-sm font-bold text-slate-900">{pt.term}</div>}
              <p className="text-sm leading-relaxed text-slate-700">{pt.desc}</p>
            </div>
          ))}
        </div>
      )}

      {step.deepDive && <DeepDivePanel deepDive={step.deepDive} accentColor={accentColor} />}
    </div>
  );
}

export function CompareStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'compare' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="text-xs font-bold tracking-wide" style={{ color: accentColor }}>
          {phaseLabel}
        </div>
        <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 leading-snug">
          {step.title}
        </h2>
        {step.intro && <p className="text-sm sm:text-base text-slate-600">{step.intro}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {[step.left, step.right].map((col, idx) => (
          <div
            key={col.title}
            className={`rounded-2xl border p-5 space-y-3 ${
              idx === 0
                ? 'border-blue-200 bg-[#F4F8FF]'
                : 'border-amber-200 bg-[#FFFBF2]'
            }`}
          >
            <div className="space-y-0.5">
              <div className="text-base font-extrabold text-slate-900">{col.title}</div>
              {col.subtitle && (
                <div className="text-xs font-semibold text-slate-600">{col.subtitle}</div>
              )}
            </div>
            <ul className="space-y-1.5 pl-4 list-disc text-sm leading-relaxed text-slate-700">
              {col.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {col.example && (
              <div className="pt-2 border-t border-slate-200/70 text-xs font-medium text-slate-600">
                {col.example}
              </div>
            )}
          </div>
        ))}
      </div>

      {step.ruleOfThumb && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 px-5 py-3.5 text-sm font-semibold text-emerald-950">
          Patokan cepat: {step.ruleOfThumb}
        </div>
      )}

      {step.deepDive && <DeepDivePanel deepDive={step.deepDive} accentColor={accentColor} />}
    </div>
  );
}

export function MiniCheckStepCard({
  step,
  phaseLabel,
  accentColor,
  onResult,
  savedCorrect,
}: {
  step: Extract<LessonStep, { kind: 'mini_check' }>;
  phaseLabel: string;
  accentColor: string;
  onResult: (correct: boolean) => void;
  savedCorrect?: boolean;
}) {
  const [selected, setSelected] = useState<number | null>(
    savedCorrect === true ? step.correctIndex : null
  );
  const [checked, setChecked] = useState(savedCorrect !== undefined);
  const isCorrect = selected === step.correctIndex;

  const handleCheck = () => {
    if (selected === null) return;
    setChecked(true);
    onResult(selected === step.correctIndex);
  };

  const handleRetry = () => {
    setSelected(null);
    setChecked(false);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="text-xs font-bold tracking-wide" style={{ color: accentColor }}>
          {phaseLabel} · Cek Intuisi Cepat (Tanpa Nilai)
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          {step.title}
        </h2>
        <p className="text-base leading-relaxed text-slate-800">{step.question}</p>
      </div>

      <div className="space-y-2.5">
        {step.options.map((opt, idx) => {
          const picked = selected === idx;
          const showAsRight = checked && idx === step.correctIndex;
          const showAsWrong = checked && picked && idx !== step.correctIndex;
          return (
            <button
              key={opt}
              type="button"
              disabled={checked}
              onClick={() => setSelected(idx)}
              className={`w-full flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm sm:text-[15px] font-medium transition-all ${
                showAsRight
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                  : showAsWrong
                  ? 'border-amber-500 bg-amber-50 text-amber-950'
                  : picked
                  ? 'border-[#2563EB] bg-[#EFF6FF] text-slate-900 ring-1 ring-[#2563EB]/30'
                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${
                  showAsRight
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : showAsWrong
                    ? 'border-amber-600 bg-amber-600 text-white'
                    : picked
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-slate-300 bg-slate-50 text-slate-600'
                }`}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {!checked ? (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            disabled={selected === null}
            onClick={handleCheck}
            className="rounded-xl bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-45 disabled:cursor-not-allowed px-6 py-2.5 text-sm font-bold text-white transition-colors whitespace-nowrap"
          >
            Cek Tebakan
          </button>
        </div>
      ) : (
        <div
          className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${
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
                  <span>Benar sekali!</span>
                </>
              ) : (
                <>
                  <Lightbulb className="h-5 w-5 text-amber-600 shrink-0" />
                  <span>Hampir tepat — ini intinya</span>
                </>
              )}
            </div>
            {!isCorrect && (
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 hover:underline whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Coba lagi
              </button>
            )}
          </div>
          <p className="text-sm leading-relaxed">
            {isCorrect ? step.feedbackCorrect : step.feedbackWrong}
          </p>
          {step.takeaway && (
            <div className="pt-2 border-t border-black/10 text-xs font-bold">
              Inti yang diingat: {step.takeaway}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function FormulaRevealStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'formula_reveal' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="text-xs font-bold tracking-wide" style={{ color: accentColor }}>
          {phaseLabel}
        </div>
        <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 leading-snug">
          {step.title}
        </h2>
      </div>

      <div className="space-y-1.5">
        <div className="text-xs font-bold text-slate-500">Dalam bahasa sehari-hari:</div>
        <p className="text-base leading-[1.7] text-slate-800">{step.plainWords}</p>
      </div>

      {!revealed && step.latex ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#2563EB] bg-slate-50 hover:bg-[#F4F8FF] px-5 py-6 text-sm font-bold text-slate-700 hover:text-[#1D4ED8] transition-colors"
        >
          <Eye className="h-4 w-4" />
          Siap lihat versi rumusnya? Ketuk untuk membuka
        </button>
      ) : (
        step.latex && (
          <div className="space-y-4">
            <div className="min-w-0 rounded-2xl border border-[#BFDBFE] bg-[#F4F8FF] px-5 py-4 text-center">
              <MathFormula latex={step.latex} display />
            </div>

            {step.symbols && step.symbols.length > 0 && (
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-[#F8FAFD] px-5">
                {step.symbols.map((s) => (
                  <div
                    key={s.symbol}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm"
                  >
                    <span className="font-mono font-bold text-slate-900 sm:min-w-[110px]">
                      {s.symbol}
                    </span>
                    <span className="text-slate-700">{s.meaning}</span>
                  </div>
                ))}
              </div>
            )}

            {step.quickCheck && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-950">
                {step.quickCheck}
              </div>
            )}
          </div>
        )
      )}

      {step.deepDive && <DeepDivePanel deepDive={step.deepDive} accentColor={accentColor} />}
    </div>
  );
}

export function ExampleWalkStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'example_walk' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  const [shownCount, setShownCount] = useState(1);
  const allShown = shownCount >= step.steps.length;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="text-xs font-bold tracking-wide" style={{ color: accentColor }}>
          {phaseLabel}
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          {step.title}
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-slate-800">{step.scenario}</p>
      </div>

      {step.formula && (
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
          <MathFormula latex={step.formula} display />
        </div>
      )}

      <div className="space-y-3">
        {step.steps.slice(0, shownCount).map((st, idx) => (
          <div
            key={st.label}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-4 space-y-2"
          >
            <div className="text-xs font-bold text-[#2563EB]">
              Langkah {idx + 1} · {st.label}
            </div>
            <p className="text-sm leading-relaxed text-slate-700">{st.explanation}</p>
            {st.math && (
              <div className="min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5">
                <MathFormula latex={st.math} display />
              </div>
            )}
          </div>
        ))}
      </div>

      {!allShown ? (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => setShownCount((c) => Math.min(step.steps.length, c + 1))}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white transition-colors whitespace-nowrap"
          >
            Buka Langkah {shownCount + 1} dari {step.steps.length}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setShownCount(step.steps.length)}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 whitespace-nowrap"
          >
            Tampilkan semua
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold leading-relaxed text-emerald-950">
            Kesimpulan: {step.conclusion}
          </div>
          {step.tip && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs sm:text-sm text-amber-950">
              Tips lomba: {step.tip}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function TrapStepCard({
  step,
  phaseLabel,
}: {
  step: Extract<LessonStep, { kind: 'trap' }>;
  phaseLabel: string;
}) {
  return (
    <div className="rounded-3xl border border-amber-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700">
          <AlertTriangle className="h-4 w-4" />
          <span>{phaseLabel}</span>
        </div>
        <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900">
          {step.title}
        </h2>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="rounded-2xl border border-rose-200 bg-rose-50/80 p-4 sm:p-5 space-y-1.5">
          <div className="text-xs font-bold text-rose-700">Anggapan yang sering salah</div>
          <p className="text-sm leading-relaxed text-rose-950">{step.myth}</p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 sm:p-5 space-y-1.5">
          <div className="text-xs font-bold text-emerald-700">Yang benar</div>
          <p className="text-sm leading-relaxed text-emerald-950">{step.fact}</p>
        </div>
      </div>

      {step.whyItMatters && (
        <p className="text-sm leading-relaxed text-slate-700">{step.whyItMatters}</p>
      )}
      {step.quickExample && (
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFD] px-4 py-3.5 text-sm leading-relaxed text-slate-800">
          Contoh singkat: {step.quickExample}
        </div>
      )}
    </div>
  );
}

export function VizMissionStepCard({
  step,
  phaseLabel,
  topic,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'viz' }>;
  phaseLabel: string;
  topic: Topic;
  accentColor: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-4">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: accentColor }}>
          <Compass className="h-4 w-4" />
          <span>{phaseLabel}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{step.title}</h2>
        <div className="rounded-2xl border border-[#BFDBFE] bg-[#F4F8FF] px-4 py-3 space-y-1">
          <div className="text-xs font-bold text-[#1D4ED8]">Coba lakukan ini:</div>
          <p className="text-sm leading-relaxed text-slate-800">{step.mission}</p>
          {step.watchFor && (
            <p className="text-xs text-slate-600 pt-1">Perhatikan: {step.watchFor}</p>
          )}
        </div>
      </div>

      <TopicVisualizer
        embedded
        topic={topic}
        override={{
          vizType: step.vizType,
          vizMode: step.vizMode,
          vizTitle: step.title,
          vizCaption: step.mission,
        }}
      />
    </div>
  );
}
