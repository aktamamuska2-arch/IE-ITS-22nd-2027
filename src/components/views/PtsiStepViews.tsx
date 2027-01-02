import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
  Lightbulb,
  ListOrdered,
  RotateCcw,
  Sparkles,
  Tag,
} from 'lucide-react';
import type { LessonDeepDive, LessonStep } from '../../types/academy';
import { MathFormula } from '../MathText';

function InlineDeepDive({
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

/**
 * Deterministic shuffle based on string seed so chips appear scrambled
 * yet remain stable across renders (and testable).
 */
function deterministicShuffle<T>(items: T[], seedStr: string): { item: T; originalIdx: number }[] {
  const arr = items.map((item, originalIdx) => ({ item, originalIdx }));
  if (arr.length <= 1) return arr;
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const nextRand = () => {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    return ((hash >>> 0) % 10000) / 10000;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure order is actually scrambled when length >= 2
  const isSame = arr.every((entry, idx) => entry.originalIdx === idx);
  if (isSame) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export function FlashcardDeckStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'flashcard_deck' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState<Record<number, boolean>>({});
  const [reviewOnly, setReviewOnly] = useState(false);

  const visibleIndices = useMemo(() => {
    if (!reviewOnly) return step.cards.map((_, i) => i);
    const pending = step.cards.map((_, i) => i).filter((i) => !mastered[i]);
    return pending.length > 0 ? pending : step.cards.map((_, i) => i);
  }, [step.cards, mastered, reviewOnly]);

  const safePos = Math.min(idx, Math.max(0, visibleIndices.length - 1));
  const cardIdx = visibleIndices[safePos] ?? 0;
  const card = step.cards[cardIdx];
  const masteredCount = step.cards.filter((_, i) => mastered[i]).length;
  const allMastered = masteredCount === step.cards.length;

  const goToPos = (nextPos: number) => {
    setIdx(Math.max(0, Math.min(visibleIndices.length - 1, nextPos)));
    setFlipped(false);
  };

  const markCard = (known: boolean) => {
    setMastered((prev) => ({ ...prev, [cardIdx]: known }));
    setFlipped(false);
    if (safePos < visibleIndices.length - 1) {
      setIdx(safePos + 1);
    } else if (known && !allMastered) {
      const firstUnmastered = visibleIndices.findIndex((cIdx) => cIdx !== cardIdx && !mastered[cIdx]);
      if (firstUnmastered >= 0) setIdx(firstUnmastered);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: accentColor }}>
            <Layers className="h-4 w-4" />
            <span>{phaseLabel}</span>
          </div>
          <span className="font-mono text-xs font-bold text-slate-600 tabular-nums shrink-0 whitespace-nowrap">
            {masteredCount}/{step.cards.length} hafal
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          {step.title}
        </h2>
        {step.intro && <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{step.intro}</p>}
      </div>

      {/* Jembatan Keledai / Mnemonic Strip */}
      {step.mnemonic && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/75 px-4 py-3.5 space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-800">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>Jembatan keledai:</span>
            <span className="font-mono text-sm tracking-wide text-amber-950 bg-white border border-amber-200 px-2 py-0.5 rounded-lg">
              {step.mnemonic.code}
            </span>
          </div>
          <p className="text-sm font-medium text-amber-950 leading-relaxed">
            {step.mnemonic.expansion}
          </p>
          {step.mnemonic.hint && (
            <p className="text-xs text-amber-800">{step.mnemonic.hint}</p>
          )}
        </div>
      )}

      {/* Interactive Single Flip Card */}
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? 'Tutup jawaban kartu' : 'Balik kartu untuk melihat jawaban'}
        className={`w-full min-h-[210px] rounded-2xl border-2 p-6 sm:p-8 text-left flex flex-col justify-between transition-all cursor-pointer ${
          flipped
            ? 'border-emerald-300 bg-emerald-50/70'
            : 'border-[#CBD8EC] bg-[#F8FAFD] hover:border-[#2563EB]/60 hover:bg-[#F4F8FF]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-xs font-bold">
          <span className={flipped ? 'text-emerald-700' : 'text-slate-500'}>
            {flipped ? 'JAWABAN' : `KARTU ${cardIdx + 1} DARI ${step.cards.length}`}
          </span>
          <span className="text-slate-400 font-medium">
            {flipped ? 'Ketuk untuk kembali' : 'Ketuk untuk balik'}
          </span>
        </div>

        <div className="my-5 space-y-2.5">
          {!flipped ? (
            <>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                {card.front}
              </div>
              {card.cue && (
                <div className="text-sm text-slate-600 leading-relaxed">
                  Petunjuk: {card.cue}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="text-base sm:text-lg font-bold text-emerald-950 leading-relaxed">
                {card.back}
              </div>
              {card.example && (
                <div className="pt-2 border-t border-emerald-200/80 text-sm text-emerald-900 leading-relaxed">
                  Contoh nyata: {card.example}
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className={mastered[cardIdx] ? 'font-bold text-emerald-700' : 'text-slate-500'}>
            {mastered[cardIdx]
              ? 'Sudah ditandai hafal'
              : flipped
              ? 'Tandai apakah ingatanmu sudah mantap'
              : 'Coba jawab di kepala dulu sebelum dibalik'}
          </span>
        </div>
      </button>

      {/* Self-check buttons when flipped */}
      {flipped && (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => markCard(false)}
            className="rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 px-4 py-2.5 text-sm font-bold text-amber-900 transition-colors"
          >
            Masih Ragu, Ulangi
          </button>
          <button
            type="button"
            onClick={() => markCard(true)}
            className="rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2.5 text-sm font-bold text-white transition-colors"
          >
            Oke, Sudah Hafal
          </button>
        </div>
      )}

      {/* Dot navigation + review toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => goToPos(safePos - 1)}
            disabled={safePos === 0}
            aria-label="Kartu sebelumnya"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-1.5 px-1">
            {visibleIndices.map((cIdx, pos) => (
              <button
                key={cIdx}
                type="button"
                onClick={() => goToPos(pos)}
                aria-label={`Buka kartu ${cIdx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  pos === safePos
                    ? 'w-6 bg-[#2563EB]'
                    : mastered[cIdx]
                    ? 'w-2.5 bg-emerald-500'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goToPos(safePos + 1)}
            disabled={safePos >= visibleIndices.length - 1}
            aria-label="Kartu berikutnya"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {allMastered ? (
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            <span>Semua kartu hafal!</span>
          </div>
        ) : masteredCount > 0 ? (
          <button
            type="button"
            onClick={() => {
              setReviewOnly((v) => !v);
              setIdx(0);
              setFlipped(false);
            }}
            className="text-xs font-bold text-[#2563EB] hover:underline whitespace-nowrap"
          >
            {reviewOnly ? 'Tampilkan semua kartu' : `Ulangi ${step.cards.length - masteredCount} yang belum`}
          </button>
        ) : null}
      </div>

      {step.deepDive && <InlineDeepDive deepDive={step.deepDive} accentColor={accentColor} />}
    </div>
  );
}

export function SorterStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'sorter' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  const [idx, setIdx] = useState(0);
  const [pickedBucket, setPickedBucket] = useState<string | null>(null);
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [firstTryWrong, setFirstTryWrong] = useState<number[]>([]);

  const done = Object.keys(results).length === step.items.length && results[idx] === true && idx >= step.items.length - 1;
  const activeItem = step.items[idx];
  const isChecked = pickedBucket !== null;
  const isRight = pickedBucket === activeItem?.bucketId;
  const correctBucketLabel = step.buckets.find((b) => b.id === activeItem?.bucketId)?.label ?? '';

  const chooseBucket = (bucketId: string) => {
    if (isChecked || !activeItem) return;
    setPickedBucket(bucketId);
    const ok = bucketId === activeItem.bucketId;
    if (!ok && results[idx] === undefined) {
      setFirstTryWrong((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
    }
    setResults((prev) => ({ ...prev, [idx]: ok }));
  };

  const nextItem = () => {
    setPickedBucket(null);
    setIdx((i) => Math.min(step.items.length - 1, i + 1));
  };

  const retryThis = () => {
    setPickedBucket(null);
  };

  const resetAll = () => {
    setIdx(0);
    setPickedBucket(null);
    setResults({});
    setFirstTryWrong([]);
  };

  const allRight = step.items.every((_, i) => results[i] === true);
  const bucketGridCols =
    step.buckets.length === 2
      ? 'sm:grid-cols-2'
      : step.buckets.length === 3
      ? 'sm:grid-cols-3'
      : 'sm:grid-cols-2';

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: accentColor }}>
            <Tag className="h-4 w-4" />
            <span>{phaseLabel} · Latihan Pilah (Tanpa Nilai)</span>
          </div>
          <span className="font-mono text-xs font-bold text-slate-600 tabular-nums shrink-0 whitespace-nowrap">
            {step.items.filter((_, i) => results[i] === true).length}/{step.items.length} benar
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          {step.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{step.prompt}</p>
      </div>

      {/* Item progress pips */}
      <div className="flex items-center gap-1.5">
        {step.items.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              results[i] === true
                ? 'bg-emerald-500'
                : i === idx
                ? 'bg-[#2563EB]'
                : results[i] === false
                ? 'bg-amber-400'
                : 'bg-slate-200'
            }`}
          />
        ))}
      </div>

      {allRight && done ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-base font-extrabold text-emerald-950">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <span>
              Semua {step.items.length} contoh terpilah tepat!
              {firstTryWrong.length === 0 ? ' Sekali jalan mulus.' : ''}
            </span>
          </div>
          {step.takeaway && (
            <p className="text-sm text-emerald-900 leading-relaxed">
              Kunci yang diingat: {step.takeaway}
            </p>
          )}
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Ulangi pilah dari awal
          </button>
        </div>
      ) : (
        activeItem && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#CBD8EC] bg-[#F4F8FF] p-5 sm:p-6 space-y-1.5">
              <div className="font-mono text-xs font-bold text-[#1D4ED8]">
                Contoh {idx + 1} dari {step.items.length}
              </div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                {activeItem.text}
              </div>
              <div className="text-xs text-slate-600">Pilih kategori yang paling tepat di bawah:</div>
            </div>

            <div className={`grid gap-2.5 ${bucketGridCols}`}>
              {step.buckets.map((bucket) => {
                const chosen = pickedBucket === bucket.id;
                const showRight = isChecked && bucket.id === activeItem.bucketId;
                const showWrong = isChecked && chosen && !isRight;
                return (
                  <button
                    key={bucket.id}
                    type="button"
                    disabled={isChecked}
                    onClick={() => chooseBucket(bucket.id)}
                    className={`rounded-2xl border px-4 py-3.5 text-left transition-all ${
                      showRight
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : showWrong
                        ? 'border-amber-500 bg-amber-50 text-amber-950'
                        : 'border-slate-200 bg-white hover:border-[#2563EB] hover:bg-[#F8FAFD] text-slate-900'
                    }`}
                  >
                    <div className="text-sm font-extrabold">{bucket.label}</div>
                    {bucket.hint && (
                      <div className="text-xs text-slate-500 mt-0.5 leading-snug">{bucket.hint}</div>
                    )}
                  </button>
                );
              })}
            </div>

            {isChecked && (
              <div
                className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${
                  isRight
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-amber-200 bg-amber-50 text-amber-950'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold">
                    {isRight ? (
                      <>
                        <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                        <span>Tepat! Masuk ke {correctBucketLabel}</span>
                      </>
                    ) : (
                      <>
                        <Lightbulb className="h-4.5 w-4.5 text-amber-600 shrink-0" />
                        <span>Belum pas — harusnya {correctBucketLabel}</span>
                      </>
                    )}
                  </div>
                </div>
                <p className="text-sm leading-relaxed">{activeItem.why}</p>
                <div className="flex justify-end gap-2 pt-1">
                  {!isRight && (
                    <button
                      type="button"
                      onClick={retryThis}
                      className="rounded-xl border border-amber-300 bg-white hover:bg-amber-100 px-4 py-2 text-xs font-bold text-amber-900"
                    >
                      Pilih ulang
                    </button>
                  )}
                  {idx < step.items.length - 1 && (
                    <button
                      type="button"
                      onClick={nextItem}
                      className="rounded-xl bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs font-bold text-white"
                    >
                      Contoh berikutnya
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

export function SequenceOrderStepCard({
  step,
  phaseLabel,
  accentColor,
}: {
  step: Extract<LessonStep, { kind: 'sequence_order' }>;
  phaseLabel: string;
  accentColor: string;
}) {
  const shuffledPool = useMemo(
    () => deterministicShuffle(step.stepsInOrder, step.id),
    [step.id, step.stepsInOrder]
  );

  const [placed, setPlaced] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const total = step.stepsInOrder.length;
  const allFilled = placed.length === total;
  const allCorrect = checked && placed.every((origIdx, slotIdx) => origIdx === slotIdx);

  const pickChip = (origIdx: number) => {
    if (checked || placed.includes(origIdx)) return;
    setPlaced((prev) => [...prev, origIdx]);
  };

  const removeSlot = (slotIdx: number) => {
    if (checked) return;
    setPlaced((prev) => prev.filter((_, i) => i !== slotIdx));
  };

  const reset = () => {
    setPlaced([]);
    setChecked(false);
  };

  const showSolution = () => {
    setPlaced(step.stepsInOrder.map((_, i) => i));
    setChecked(true);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-5">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: accentColor }}>
          <ListOrdered className="h-4 w-4" />
          <span>{phaseLabel} · Latihan Rantai (Tanpa Nilai)</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          {step.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{step.prompt}</p>
      </div>

      {step.mnemonic && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs sm:text-sm font-medium text-amber-950">
          <span className="font-bold text-amber-800">Jembatan urutan: </span>
          {step.mnemonic}
        </div>
      )}

      {/* Numbered slots */}
      <div className="space-y-2">
        {step.stepsInOrder.map((_, slotIdx) => {
          const origIdx = placed[slotIdx];
          const filled = origIdx !== undefined;
          const entry = filled ? step.stepsInOrder[origIdx] : null;
          const slotRight = checked && origIdx === slotIdx;
          const slotWrong = checked && origIdx !== slotIdx;
          return (
            <button
              key={slotIdx}
              type="button"
              disabled={!filled || checked}
              onClick={() => removeSlot(slotIdx)}
              className={`w-full flex items-start gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                slotRight
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                  : slotWrong
                  ? 'border-amber-400 bg-amber-50 text-amber-950'
                  : filled
                  ? 'border-[#BFDBFE] bg-[#F4F8FF] text-slate-900 hover:bg-[#EFF6FF]'
                  : 'border-dashed border-slate-300 bg-slate-50/70 text-slate-400'
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                  slotRight
                    ? 'bg-emerald-600 text-white'
                    : slotWrong
                    ? 'bg-amber-600 text-white'
                    : filled
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {slotIdx + 1}
              </span>
              <div className="min-w-0 flex-1">
                {entry ? (
                  <>
                    <div className="text-sm font-bold leading-snug">{entry.label}</div>
                    {checked && entry.detail && (
                      <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">{entry.detail}</div>
                    )}
                    {slotWrong && (
                      <div className="text-xs font-semibold text-amber-800 mt-1">
                        Harusnya posisi ini: {step.stepsInOrder[slotIdx].label}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-sm">Ketuk pilihan di bawah untuk slot {slotIdx + 1}</div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Shuffled choice chips */}
      {!allFilled && (
        <div className="space-y-2 pt-1">
          <div className="text-xs font-semibold text-slate-500">Pilihan tersedia (acak):</div>
          <div className="flex flex-wrap gap-2">
            {shuffledPool.map(({ item, originalIdx }) => {
              const used = placed.includes(originalIdx);
              if (used) return null;
              return (
                <button
                  key={originalIdx}
                  type="button"
                  onClick={() => pickChip(originalIdx)}
                  className="rounded-xl border border-slate-200 bg-white hover:border-[#2563EB] hover:bg-[#F4F8FF] px-3.5 py-2 text-sm font-semibold text-slate-800 transition-colors"
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Actions & feedback */}
      {!checked ? (
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={reset}
            disabled={placed.length === 0}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 disabled:opacity-40"
          >
            Kosongkan
          </button>
          <button
            type="button"
            disabled={!allFilled}
            onClick={() => setChecked(true)}
            className="rounded-xl bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-45 disabled:cursor-not-allowed px-5 py-2.5 text-sm font-bold text-white transition-colors whitespace-nowrap"
          >
            Cek Urutan
          </button>
        </div>
      ) : (
        <div
          className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${
            allCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-amber-200 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              {allCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>Urutan tepat semua!</span>
                </>
              ) : (
                <>
                  <Lightbulb className="h-5 w-5 text-amber-600 shrink-0" />
                  <span>Ada yang tertukar — lihat catatan tiap baris</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-3">
              {!allCorrect && (
                <button
                  type="button"
                  onClick={showSolution}
                  className="text-xs font-bold text-amber-900 hover:underline whitespace-nowrap"
                >
                  Lihat urutan benar
                </button>
              )}
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:underline whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Susun ulang
              </button>
            </div>
          </div>
          {step.whyOrderMatters && (
            <p className="text-sm leading-relaxed">{step.whyOrderMatters}</p>
          )}
        </div>
      )}
    </div>
  );
}
