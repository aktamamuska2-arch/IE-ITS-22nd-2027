import { useMemo, useState, type ReactNode } from 'react';
import { BookOpen, CheckCircle2, Eye, RotateCcw, Sparkles } from 'lucide-react';
import type {
  ErrorCategory,
  PassageDifficulty,
  Question,
  ReadingPassage,
  VocabAnnotation,
  WorldId,
} from '../../types/academy';
import { READING_PASSAGES } from '../../data/english_passages';
import { ALL_QUESTIONS } from '../../data/curriculum';
import { ENGLISH_COMPETENCY_META, normalizeEvidenceText } from '../../lib/englishEval';
import { QuestionCard } from '../QuestionCard';

interface ReadingMissionPanelProps {
  onRecordAttempt?: (payload: {
    questionId: string;
    topicId: string;
    worldId: WorldId;
    correct: boolean;
    responseTimeMs: number;
    errorCategory?: ErrorCategory;
    source?: 'lesson' | 'practice';
  }) => void;
  onOpenTopicLesson?: (topicId: string) => void;
}

const DIFF_LABELS: Record<'all' | PassageDifficulty, string> = {
  all: 'Semua Level',
  foundation: 'Foundation',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const DIFF_BADGE: Record<PassageDifficulty, string> = {
  foundation: 'border-emerald-300 bg-emerald-50 text-emerald-800',
  intermediate: 'border-blue-300 bg-blue-50 text-blue-800',
  advanced: 'border-violet-300 bg-violet-50 text-violet-800',
};

function renderInteractiveSentenceText(
  text: string,
  vocabList: VocabAnnotation[],
  highlightVocab: boolean,
  activeVocabWord: string | null,
  onPickVocab: (word: string) => void,
  activeEvidence?: string
): ReactNode {
  const hasEvidence =
    Boolean(activeEvidence && activeEvidence.trim().length > 0) &&
    normalizeEvidenceText(text).includes(normalizeEvidenceText(activeEvidence!));

  if (!highlightVocab || vocabList.length === 0) {
    return hasEvidence ? (
      <mark className="rounded bg-amber-200/80 px-1 py-0.5 text-slate-900 font-medium">
        {text}
      </mark>
    ) : (
      text
    );
  }

  const escapedWords = vocabList
    .map((v) => v.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  const regex = new RegExp(`\\b(${escapedWords})\\b`, 'gi');
  const parts = text.split(regex);

  const nodes = parts.map((part, idx) => {
    const matched = vocabList.find((v) => v.word.toLowerCase() === part.toLowerCase());
    if (!matched) return <span key={idx}>{part}</span>;
    const isActive = activeVocabWord?.toLowerCase() === matched.word.toLowerCase();
    return (
      <button
        key={idx}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPickVocab(matched.word);
        }}
        className={`inline rounded px-1 font-semibold underline decoration-dotted underline-offset-4 transition-colors ${
          isActive
            ? 'bg-[#2563EB] text-white'
            : 'bg-blue-50 text-[#1D4ED8] hover:bg-blue-100'
        }`}
      >
        {part}
      </button>
    );
  });

  if (hasEvidence) {
    return (
      <span className="rounded bg-amber-100/90 px-1 py-0.5 ring-1 ring-amber-300">{nodes}</span>
    );
  }
  return nodes;
}

export function ReadingMissionPanel({
  onRecordAttempt,
  onOpenTopicLesson,
}: ReadingMissionPanelProps) {
  const [diffFilter, setDiffFilter] = useState<'all' | PassageDifficulty>('all');
  const [selectedPassageId, setSelectedPassageId] = useState<string>(READING_PASSAGES[0].id);
  const [highlightVocab, setHighlightVocab] = useState(true);
  const [showSentenceRoles, setShowSentenceRoles] = useState(false);
  const [selectedVocabWord, setSelectedVocabWord] = useState<string | null>(
    READING_PASSAGES[0].vocabAnnotations[0]?.word ?? null
  );
  const [selectedSentenceId, setSelectedSentenceId] = useState<string | null>(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answeredMap, setAnsweredMap] = useState<Record<string, boolean>>({});
  const [latestEvidence, setLatestEvidence] = useState<string | undefined>(undefined);
  const [missionDone, setMissionDone] = useState(false);

  const filteredPassages = useMemo(
    () =>
      diffFilter === 'all'
        ? READING_PASSAGES
        : READING_PASSAGES.filter((p) => p.difficulty === diffFilter),
    [diffFilter]
  );

  const passage: ReadingPassage =
    filteredPassages.find((p) => p.id === selectedPassageId) ??
    filteredPassages[0] ??
    READING_PASSAGES[0];

  const missionQuestions: Question[] = useMemo(
    () =>
      passage.questionIds
        .map((id) => ALL_QUESTIONS.find((q) => q.id === id))
        .filter((q): q is Question => Boolean(q)),
    [passage]
  );

  const activeQuestion = missionQuestions[questionIdx];
  const activeVocab = passage.vocabAnnotations.find(
    (v) => v.word.toLowerCase() === (selectedVocabWord ?? '').toLowerCase()
  );
  const activeSentence = passage.paragraphs
    .flat()
    .find((s) => s.id === selectedSentenceId);

  const handleSelectPassage = (nextPassage: ReadingPassage) => {
    setSelectedPassageId(nextPassage.id);
    setSelectedVocabWord(nextPassage.vocabAnnotations[0]?.word ?? null);
    setSelectedSentenceId(null);
    setQuestionIdx(0);
    setAnsweredMap({});
    setLatestEvidence(undefined);
    setMissionDone(false);
  };

  const resetMission = () => {
    setQuestionIdx(0);
    setAnsweredMap({});
    setLatestEvidence(undefined);
    setMissionDone(false);
  };

  const totalAnswered = Object.keys(answeredMap).length;
  const totalCorrect = Object.values(answeredMap).filter(Boolean).length;

  return (
    <section
      aria-label="Reading Missions Interaktif"
      className="rounded-2xl border border-[#BFDBFE] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.06)] overflow-hidden"
    >
      {/* Top Header & Level Filter */}
      <div className="border-b border-[#D5E3F7] bg-gradient-to-r from-[#EAF2FF] via-[#F4F8FF] to-[#ECFDF5] px-5 py-4 sm:px-6 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
              <BookOpen className="h-4 w-4" />
              Integrated Reading Missions · 5 Teks Bertingkat
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Latihan Membaca Aktif Berbasis Bukti Teks
            </h3>
            <p className="text-xs text-slate-600 max-w-2xl">
              Klik kata kosakata bertanda biru untuk melihat arti kontekstual, atau uji pemahamanmu lewat beberapa kompetensi pada teks yang sama.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'foundation', 'intermediate', 'advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setDiffFilter(lvl);
                  const nextPool =
                    lvl === 'all'
                      ? READING_PASSAGES
                      : READING_PASSAGES.filter((p) => p.difficulty === lvl);
                  if (nextPool.length > 0 && !nextPool.some((p) => p.id === passage.id)) {
                    handleSelectPassage(nextPool[0]);
                  }
                }}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  diffFilter === lvl
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-[#CBD8EC] bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {DIFF_LABELS[lvl]}
              </button>
            ))}
          </div>
        </div>

        {/* Passage Selector Pills */}
        <div className="flex flex-wrap gap-2">
          {filteredPassages.map((p, idx) => {
            const selected = p.id === passage.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPassage(p)}
                className={`rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                  selected
                    ? 'border-[#0D9488] bg-[#0D9488] text-white shadow-xs'
                    : 'border-[#CBD8EC] bg-white text-slate-800 hover:border-[#93C5FD]'
                }`}
              >
                <div className="font-bold">
                  Misi {idx + 1}: {p.title}
                </div>
                <div
                  className={`mt-0.5 text-[11px] ${
                    selected ? 'text-white/90' : 'text-slate-500'
                  }`}
                >
                  {DIFF_LABELS[p.difficulty]} · {p.theme} · {p.questionIds.length} soal
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace: Reading Sheet Left, Interactive Mission Questions Right */}
      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.15fr_0.95fr]">
        {/* Left: Interactive Reading Sheet + Vocab Popup */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold ${
                  DIFF_BADGE[passage.difficulty]
                }`}
              >
                {DIFF_LABELS[passage.difficulty]}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {passage.theme} · ~{passage.estimatedReadingMinutes} menit baca
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setHighlightVocab((v) => !v)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  highlightVocab
                    ? 'border-blue-300 bg-blue-50 text-blue-900'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                Kosakata {highlightVocab ? 'Aktif' : 'Nonaktif'}
              </button>
              <button
                type="button"
                onClick={() => setShowSentenceRoles((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  showSentenceRoles
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                <Eye className="h-3 w-3" />
                Bedah Kalimat
              </button>
            </div>
          </div>

          {/* Reading Passage Surface */}
          <div className="rounded-2xl border border-[#CBD8EC] bg-[#F8FAFC] p-5 space-y-4">
            <h4 className="text-lg font-extrabold text-slate-900">{passage.title}</h4>
            <div className="space-y-4 text-[14.5px] leading-7 text-slate-800">
              {passage.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="space-x-1">
                  {para.map((sent) => (
                    <span
                      key={sent.id}
                      onClick={() => showSentenceRoles && setSelectedSentenceId(sent.id)}
                      className={
                        showSentenceRoles
                          ? `cursor-pointer rounded px-0.5 transition-colors ${
                              selectedSentenceId === sent.id
                                ? 'bg-emerald-100 ring-1 ring-emerald-400'
                                : 'hover:bg-slate-200/70'
                            }`
                          : undefined
                      }
                    >
                      {renderInteractiveSentenceText(
                        sent.text,
                        passage.vocabAnnotations,
                        highlightVocab,
                        selectedVocabWord,
                        (word) => setSelectedVocabWord(word),
                        latestEvidence
                      )}{' '}
                    </span>
                  ))}
                </p>
              ))}
            </div>
            {latestEvidence && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                <strong>Bukti Teks Tersorot:</strong> &ldquo;{latestEvidence}&rdquo;
              </div>
            )}
          </div>

          {/* Contextual Sentence Inspector */}
          {showSentenceRoles && activeSentence && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs space-y-1.5">
              <div className="font-bold text-emerald-950">
                Peran Kalimat: {activeSentence.role}
              </div>
              <p className="text-emerald-900">{activeSentence.noteId}</p>
            </div>
          )}

          {/* Contextual Vocabulary Drawer */}
          {activeVocab && (
            <div className="rounded-xl border border-[#BFDBFE] bg-[#F1F6FE] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#2563EB]" />
                  <span className="text-sm font-extrabold text-slate-900">{activeVocab.word}</span>
                  <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 border border-[#CBD8EC]">
                    {activeVocab.partOfSpeech}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-[#1D4ED8]">
                  Petunjuk konteks: {activeVocab.clueType}
                </span>
              </div>
              <p className="text-xs text-slate-800 leading-relaxed">
                <strong>Arti Kontekstual:</strong> {activeVocab.contextualMeaning}
              </p>
              <div className="grid gap-1.5 sm:grid-cols-2 text-[11px] text-slate-700">
                <div>
                  <strong>Sinonim:</strong> {activeVocab.synonyms.join(', ')}
                </div>
                <div>
                  <strong>Antonim:</strong> {activeVocab.antonyms.join(', ')}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Multi-Competency Question Sequence */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {passage.testedCompetencies.map((comp) => (
                <span
                  key={comp}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                >
                  {ENGLISH_COMPETENCY_META[comp].label}
                </span>
              ))}
            </div>
            <span className="font-mono text-xs font-bold text-slate-700 tabular-nums">
              {missionDone
                ? `Selesai ${totalCorrect}/${missionQuestions.length}`
                : `Soal ${questionIdx + 1}/${missionQuestions.length}`}
            </span>
          </div>

          {!missionDone && activeQuestion ? (
            <QuestionCard
              key={`${passage.id}-${activeQuestion.id}`}
              question={{ ...activeQuestion, passage: undefined }}
              accentColor="#0D9488"
              showNextButton
              nextLabel={
                questionIdx + 1 < missionQuestions.length
                  ? 'Soal Misi Berikutnya'
                  : 'Lihat Ringkasan Misi'
              }
              onAnswered={(res) => {
                setAnsweredMap((prev) => ({ ...prev, [res.questionId]: res.correct }));
                setLatestEvidence(activeQuestion.textualEvidence);
                onRecordAttempt?.({
                  questionId: res.questionId,
                  topicId: activeQuestion.topicId,
                  worldId: 'language',
                  correct: res.correct,
                  responseTimeMs: res.responseTimeMs,
                  errorCategory: res.errorCategory,
                  source: 'practice',
                });
              }}
              onNext={() => {
                setLatestEvidence(undefined);
                if (questionIdx + 1 < missionQuestions.length) {
                  setQuestionIdx((i) => i + 1);
                } else {
                  setMissionDone(true);
                }
              }}
            />
          ) : (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-900 font-extrabold text-lg">
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                Misi Membaca Tuntas!
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Skor pada teks <strong>{passage.title}</strong>:{' '}
                <strong className="font-mono text-slate-900">
                  {totalCorrect}/{missionQuestions.length}
                </strong>{' '}
                ({totalAnswered > 0 ? Math.round((totalCorrect / missionQuestions.length) * 100) : 0}%).
              </p>
              <div className="rounded-xl border border-emerald-200 bg-white p-4 space-y-2 text-xs">
                <div className="font-bold text-slate-900">Ringkasan Teks (Main Idea &amp; Tone)</div>
                <p className="text-slate-700">
                  <strong>Main Idea ({passage.mainIdea.statedOrImplied}):</strong>{' '}
                  {passage.mainIdea.statement}
                </p>
                <p className="text-slate-700">
                  <strong>Sikap Penulis:</strong> {passage.attitude.toneLabel} —{' '}
                  {passage.attitude.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={resetMission}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Ulangi Misi Ini
                </button>
                {onOpenTopicLesson && (
                  <button
                    type="button"
                    onClick={() => onOpenTopicLesson('lang-02')}
                    className="rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-bold text-white hover:opacity-95"
                  >
                    Pelajari Teknik Main Idea
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
