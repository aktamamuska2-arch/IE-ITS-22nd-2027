import { useState, type ReactNode } from 'react';
import { READING_PASSAGES, DIALOGUE_SCRIPTS } from '../../data/english_passages';
import { ALL_12_TENSES, VOICE_SCENARIOS } from '../../lib/englishEval';

interface LabProps {
  initialMode?: string;
}

const ROLE_STYLES: Record<string, string> = {
  'Topic Sentence': 'bg-emerald-100 text-emerald-950 border-emerald-400',
  'Supporting Evidence': 'bg-blue-100 text-blue-950 border-blue-400',
  Example: 'bg-teal-100 text-teal-950 border-teal-400',
  Contrast: 'bg-amber-100 text-amber-950 border-amber-400',
  Concession: 'bg-orange-100 text-orange-950 border-orange-400',
  'Cause-Effect': 'bg-indigo-100 text-indigo-950 border-indigo-400',
  Addition: 'bg-sky-100 text-sky-950 border-sky-400',
  Sequence: 'bg-violet-100 text-violet-950 border-violet-400',
  Conclusion: 'bg-emerald-200 text-emerald-950 border-emerald-600',
};

function highlightMarkersInline(text: string, markers?: string[], active?: boolean): ReactNode {
  if (!active || !markers || markers.length === 0) return text;
  const escaped = markers.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    markers.some((m) => m.toLowerCase() === part.toLowerCase()) ? (
      <mark key={idx} className="rounded bg-amber-200/90 px-1 font-bold text-slate-900">
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

// 1. PARAGRAPH ANNOTATION STUDIO
function ParagraphAnnotationLab({ initialMode }: LabProps) {
  const startId = READING_PASSAGES.some((p) => p.id === initialMode)
    ? (initialMode as string)
    : READING_PASSAGES[0].id;
  const [passageId, setPassageId] = useState(startId);
  const [selectedSentId, setSelectedSentId] = useState<string>(
    () => (READING_PASSAGES.find((p) => p.id === startId) ?? READING_PASSAGES[0]).paragraphs[0][0].id
  );
  const [showMarkers, setShowMarkers] = useState(true);
  const [showPronouns, setShowPronouns] = useState(true);

  const passage = READING_PASSAGES.find((p) => p.id === passageId) ?? READING_PASSAGES[0];
  const allSents = passage.paragraphs.flat();
  const activeSent = allSents.find((s) => s.id === selectedSentId) ?? allSents[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {READING_PASSAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPassageId(p.id);
                setSelectedSentId(p.paragraphs[0][0].id);
              }}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                p.id === passage.id
                  ? 'border-[#16A34A] bg-[#16A34A] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {p.title.split(' ').slice(0, 3).join(' ')}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => setShowMarkers((v) => !v)}
            className={`rounded-lg border px-2.5 py-1 font-semibold ${
              showMarkers
                ? 'border-amber-400 bg-amber-50 text-amber-900'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {showMarkers ? '✓ ' : ''}Discourse Markers
          </button>
          <button
            type="button"
            onClick={() => setShowPronouns((v) => !v)}
            className={`rounded-lg border px-2.5 py-1 font-semibold ${
              showPronouns
                ? 'border-blue-400 bg-blue-50 text-blue-900'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {showPronouns ? '✓ ' : ''}Pronoun Refs
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#CBD8EC] bg-[#F8FAFC] p-4 sm:p-5 space-y-3 text-sm leading-relaxed text-slate-800">
        {passage.paragraphs.map((para, pIdx) => (
          <p key={pIdx} className="space-x-1">
            {para.map((s) => {
              const selected = s.id === activeSent.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSentId(s.id)}
                  className={`inline rounded-md border px-1.5 py-0.5 text-left transition-all ${
                    selected
                      ? `${ROLE_STYLES[s.role] ?? 'bg-emerald-100 border-emerald-400'} font-medium shadow-2xs`
                      : 'border-transparent hover:bg-slate-200/60'
                  }`}
                >
                  {highlightMarkersInline(s.text, s.discourseMarkers, showMarkers)}
                </button>
              );
            })}
          </p>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 space-y-1.5">
          <div className="font-bold text-emerald-950">
            Peran Kalimat: <span className="underline">{activeSent.role}</span>
          </div>
          <p className="text-emerald-900 leading-relaxed">{activeSent.noteId}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
          <div className="font-bold text-slate-900">Jejak Kohesi Kalimat Ini</div>
          {showMarkers && activeSent.discourseMarkers && activeSent.discourseMarkers.length > 0 ? (
            <p className="text-slate-700">
              <strong>Discourse marker:</strong> {activeSent.discourseMarkers.join(', ')}
            </p>
          ) : (
            <p className="text-slate-500">Tidak memakai transition marker eksplisit (ikatan leksikal/tematik).</p>
          )}
          {showPronouns && activeSent.pronounRefs && activeSent.pronounRefs.length > 0 && (
            <div className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-blue-950">
              {activeSent.pronounRefs.map((r) => (
                <div key={r.pronoun}>
                  <strong>“{r.pronoun}”</strong> → {r.referent}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 2. MAIN IDEA EVIDENCE MAP
const DISTRACTOR_EXAMPLES: Record<
  string,
  Array<{ label: string; category: string; correct: boolean; explanation: string }>
> = {
  'pas-urban-cooling': [
    {
      label: 'Urban tree canopies reduce summer heat cost-effectively when species and irrigation are sustained.',
      category: 'Best Main Idea',
      correct: true,
      explanation: 'Merangkum klaim Topic Sentence dan syarat perawatan pada kalimat penutup sekaligus.',
    },
    {
      label: 'Leaf transpiration releases water vapor into the surrounding air.',
      category: 'Too Narrow (Detail)',
      correct: false,
      explanation: 'Hanya menyebut satu mekanisme di kalimat 2—mengabaikan naungan aspal, biaya listrik, dan syarat irigasi.',
    },
    {
      label: 'Every city globally must ban concrete highways immediately.',
      category: 'Too Broad & Unsupported',
      correct: false,
      explanation: 'Melampaui isi teks dan mengarang rekomendasi kebijakan yang tidak ada di paragraf.',
    },
    {
      label: 'Planting street trees alone always prevents urban heatwaves without maintenance.',
      category: 'Partly True / Contradicts Exception',
      correct: false,
      explanation: 'Bagian awal benar tentang manfaat pohon, tetapi menyangkal peringatan di kalimat 4 soal kekeringan.',
    },
  ],
  'pas-microgrids': [
    {
      label: 'Community microgrids improve local energy resilience, though high upfront costs and staffing needs still constrain adoption.',
      category: 'Best Main Idea',
      correct: true,
      explanation: 'Memayungi keunggulan operasional (kalimat 1–2) serta dua kendala nyata (kalimat 3–4).',
    },
    {
      label: 'Automated inverters balance electrical loads across local circuits.',
      category: 'Too Narrow (Detail)',
      correct: false,
      explanation: 'Detail teknis tunggal dari kalimat kedua.',
    },
    {
      label: 'National power grids will become completely obsolete in every country.',
      category: 'Too Broad & Unsupported',
      correct: false,
      explanation: 'Melebih-lebihkan teks yang hanya membahas proyek percontohan bertenaga cadangan lokal.',
    },
    {
      label: 'Community solar microgrids provide backup energy and carry zero upfront installation cost.',
      category: 'Partly True (Flawed Second Half)',
      correct: false,
      explanation: 'Separuh pertama benar, tetapi biaya awal justru disebut "prohibitive" di kalimat 3.',
    },
  ],
};

function MainIdeaMapLab({ initialMode }: LabProps) {
  const defaultId = DISTRACTOR_EXAMPLES[initialMode ?? '']
    ? (initialMode as string)
    : 'pas-urban-cooling';
  const [passageId, setPassageId] = useState(defaultId);
  const [pickedIdx, setPickedIdx] = useState(0);

  const passage = READING_PASSAGES.find((p) => p.id === passageId) ?? READING_PASSAGES[0];
  const candidates = DISTRACTOR_EXAMPLES[passage.id] ?? DISTRACTOR_EXAMPLES['pas-urban-cooling'];
  const picked = candidates[pickedIdx] ?? candidates[0];
  const details = passage.paragraphs.flat().slice(1, 4);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.keys(DISTRACTOR_EXAMPLES).map((id) => {
          const p = READING_PASSAGES.find((x) => x.id === id);
          if (!p) return null;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setPassageId(id);
                setPickedIdx(0);
              }}
              className={`rounded-lg border px-3 py-1 text-xs font-semibold ${
                passage.id === id
                  ? 'border-[#16A34A] bg-[#16A34A] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {p.title}
            </button>
          );
        })}
      </div>

      {/* Central Main Idea Node + Supporting Evidence Tree */}
      <div className="rounded-xl border border-[#86EFAC] bg-[#E7F9EE]/50 p-4 space-y-3">
        <div className="rounded-xl border border-emerald-400 bg-white p-3.5 shadow-2xs space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-emerald-700">
            <span>CENTRAL MAIN IDEA ({passage.mainIdea.statedOrImplied.toUpperCase()})</span>
            <span>Topic: {passage.mainIdea.topic}</span>
          </div>
          <p className="text-sm font-bold text-slate-900">{passage.mainIdea.statement}</p>
          <p className="text-xs text-slate-600">
            <strong>Author Purpose:</strong> {passage.mainIdea.purpose}
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          {details.map((d) => (
            <div key={d.id} className="rounded-xl border border-slate-200 bg-white p-3 text-xs space-y-1">
              <div className="font-bold text-[#2563EB]">{d.role}</div>
              <p className="text-slate-700 leading-snug">{d.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 4-Distractor Tester */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-slate-800">Uji Kandidat Pernyataan (Filter 4 Distraktor):</div>
        <div className="grid gap-2">
          {candidates.map((c, idx) => (
            <button
              key={c.label}
              type="button"
              onClick={() => setPickedIdx(idx)}
              className={`rounded-xl border p-3 text-left text-xs transition-colors ${
                pickedIdx === idx
                  ? c.correct
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold'
                    : 'border-amber-400 bg-amber-50 text-amber-950 font-semibold'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div
          className={`rounded-xl border p-3.5 text-xs ${
            picked.correct
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
              : 'border-amber-300 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="font-bold">{picked.category}</div>
          <p className="mt-1 leading-relaxed">{picked.explanation}</p>
        </div>
      </div>
    </div>
  );
}

// 3. AUTHOR ATTITUDE ANALYZER
function AuthorAttitudeLab({ initialMode }: LabProps) {
  const startId = READING_PASSAGES.some((p) => p.id === initialMode)
    ? (initialMode as string)
    : 'pas-microgrids';
  const [passageId, setPassageId] = useState(startId);
  const [selectedPhraseIdx, setSelectedPhraseIdx] = useState(0);

  const passage = READING_PASSAGES.find((p) => p.id === passageId) ?? READING_PASSAGES[0];
  const phrases = passage.attitude.evidencePhrases;
  const activePhrase = phrases[selectedPhraseIdx] ?? phrases[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {READING_PASSAGES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPassageId(p.id);
              setSelectedPhraseIdx(0);
            }}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              passage.id === p.id
                ? 'border-[#16A34A] bg-[#16A34A] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {p.title.split(' ').slice(0, 3).join(' ')}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-900">
            Sikap Penulis: <span className="text-emerald-700">{passage.attitude.toneLabel}</span>
          </span>
          <span className="font-mono font-semibold text-slate-700">
            Tingkat Kepastian: {passage.attitude.certaintyLevel}%
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 via-blue-500 to-emerald-600 transition-all"
            style={{ width: `${passage.attitude.certaintyLevel}%` }}
          />
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">{passage.attitude.summary}</p>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-bold text-slate-800">Klik Frasa Bukti Sikap pada Teks:</div>
        <div className="flex flex-wrap gap-2">
          {phrases.map((ph, idx) => (
            <button
              key={ph.phrase}
              type="button"
              onClick={() => setSelectedPhraseIdx(idx)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedPhraseIdx === idx
                  ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              “{ph.phrase}”
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs text-slate-800 space-y-1">
          <div className="font-bold text-[#1D4ED8]">Kategori Bukti: {activePhrase.category}</div>
          <p className="leading-relaxed">
            {activePhrase.category === 'Evaluative Diction'
              ? 'Pemilihan kata sifat atau frasa bernilai menunjukkan penilaian positif/kritis penulis terhadap objek bahasan.'
              : activePhrase.category === 'Hedging'
              ? 'Hedging menahan klaim agar tidak absolut—menandai kehati-hatian ilmiah atau keraguan terukur.'
              : 'Modality (could, does not guarantee, only if) menetapkan batas syarat dan derajat kemungkinan kesimpulan.'}
          </p>
        </div>
      </div>
    </div>
  );
}

// 4. CONTEXTUAL VOCABULARY EXPLORER
function ContextualVocabLab({ initialMode }: LabProps) {
  const startId = READING_PASSAGES.some((p) => p.id === initialMode)
    ? (initialMode as string)
    : READING_PASSAGES[0].id;
  const [passageId, setPassageId] = useState(startId);
  const passage = READING_PASSAGES.find((p) => p.id === passageId) ?? READING_PASSAGES[0];
  const [wordIdx, setWordIdx] = useState(0);
  const activeWord = passage.vocabAnnotations[wordIdx] ?? passage.vocabAnnotations[0];

  const renderInteractiveParagraph = (text: string) => {
    const words = passage.vocabAnnotations.map((v) => v.word);
    const regex = new RegExp(`\\b(${words.join('|')})\\b`, 'gi');
    const tokens = text.split(regex);
    return tokens.map((tok, i) => {
      const matchIdx = passage.vocabAnnotations.findIndex(
        (v) => v.word.toLowerCase() === tok.toLowerCase()
      );
      if (matchIdx === -1) return <span key={i}>{tok}</span>;
      const isSelected = matchIdx === wordIdx;
      return (
        <button
          key={i}
          type="button"
          onClick={() => setWordIdx(matchIdx)}
          className={`inline rounded px-1 font-bold underline decoration-2 transition-colors ${
            isSelected
              ? 'bg-[#16A34A] text-white decoration-white'
              : 'bg-emerald-100 text-emerald-950 decoration-emerald-600 hover:bg-emerald-200'
          }`}
        >
          {tok}
        </button>
      );
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {READING_PASSAGES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPassageId(p.id);
              setWordIdx(0);
            }}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              passage.id === p.id
                ? 'border-[#16A34A] bg-[#16A34A] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {p.title.split(' ').slice(0, 3).join(' ')}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-800 space-y-2">
        {passage.paragraphs.map((para, pIdx) => (
          <p key={pIdx}>{renderInteractiveParagraph(para.map((s) => s.text).join(' '))}</p>
        ))}
      </div>

      {activeWord && (
        <div className="rounded-xl border border-emerald-200 bg-white p-4 space-y-3 text-xs shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <div>
              <span className="text-base font-extrabold text-slate-900">{activeWord.word}</span>
              <span className="ml-2 font-mono text-emerald-700 font-semibold">
                ({activeWord.partOfSpeech})
              </span>
            </div>
            <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-semibold text-blue-800">
              Clue: {activeWord.clueType}
            </span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5">
              <div className="font-bold text-emerald-950">Contextual Meaning</div>
              <p className="mt-0.5 text-emerald-900">{activeWord.contextualMeaning}</p>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="font-bold text-slate-900">Dictionary Definition</div>
              <p className="mt-0.5 text-slate-700">{activeWord.definition}</p>
            </div>
            <div className="rounded-lg bg-white border border-slate-200 p-2.5">
              <div className="font-bold text-slate-900">Synonyms &amp; Antonyms</div>
              <p className="mt-0.5 text-emerald-800">
                <strong>Sinonim:</strong> {activeWord.synonyms.join(', ')}
              </p>
              <p className="mt-0.5 text-amber-800">
                <strong>Antonim:</strong> {activeWord.antonyms.join(', ')}
              </p>
            </div>
            <div className="rounded-lg bg-white border border-slate-200 p-2.5">
              <div className="font-bold text-slate-900">Word Family &amp; Collocations</div>
              <p className="mt-0.5 text-slate-700">
                <strong>Keluarga Kata:</strong> {activeWord.wordFamily.join(' · ')}
              </p>
              <p className="mt-0.5 text-slate-700">
                <strong>Kolokasi:</strong> {activeWord.collocations.join(', ')}
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 italic text-slate-800">
            <strong className="not-italic text-slate-900">Contoh Kalimat: </strong>
            {activeWord.exampleSentence}
          </div>
        </div>
      )}
    </div>
  );
}

// 5. SENTENCE TRANSFORMATION STUDIO (ACTIVE <-> PASSIVE)
function SentenceTransformationLab({ initialMode }: LabProps) {
  const startId = VOICE_SCENARIOS.some((v) => v.id === initialMode)
    ? (initialMode as string)
    : VOICE_SCENARIOS[0].id;
  const [scenarioId, setScenarioId] = useState(startId);
  const [voiceMode, setVoiceMode] = useState<'active' | 'passive'>('active');
  const [omitAgent, setOmitAgent] = useState(false);

  const sc = VOICE_SCENARIOS.find((v) => v.id === scenarioId) ?? VOICE_SCENARIOS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {VOICE_SCENARIOS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setScenarioId(v.id)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              sc.id === v.id
                ? 'border-[#16A34A] bg-[#16A34A] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {v.tenseLabel}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setVoiceMode('active')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
              voiceMode === 'active' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Active Voice
          </button>
          <button
            type="button"
            onClick={() => setVoiceMode('passive')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
              voiceMode === 'passive' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Passive Voice
          </button>
        </div>
        {sc.isTransitive && voiceMode === 'passive' && (
          <button
            type="button"
            onClick={() => setOmitAgent((v) => !v)}
            className={`rounded-lg border px-3 py-1 text-xs font-semibold ${
              omitAgent
                ? 'border-blue-400 bg-blue-50 text-blue-900'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {omitAgent ? '✓ Formal (Sembunyikan by-Agent)' : 'Sertakan by-Agent'}
          </button>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
        {voiceMode === 'active' ? (
          <div className="flex flex-wrap gap-2.5 text-sm">
            <div className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2">
              <div className="text-[10px] font-bold text-blue-700">Subject (Agent / Pelaku)</div>
              <div className="font-bold text-slate-900">{sc.subjectActive}</div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
              <div className="text-[10px] font-bold text-emerald-700">Verb ({sc.tenseLabel})</div>
              <div className="font-bold text-slate-900">{sc.verbActive}</div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
              <div className="text-[10px] font-bold text-amber-700">
                {sc.isTransitive ? 'Direct Object (Patient)' : 'Prepositional Modifier'}
              </div>
              <div className="font-bold text-slate-900">{sc.objectActive}</div>
            </div>
          </div>
        ) : sc.isTransitive ? (
          <div className="flex flex-wrap gap-2.5 text-sm">
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
              <div className="text-[10px] font-bold text-amber-700">New Subject (ex-Object)</div>
              <div className="font-bold text-slate-900">{sc.objectActive}</div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
              <div className="text-[10px] font-bold text-emerald-700">be + Past Participle (V3)</div>
              <div className="font-bold text-slate-900">{sc.passiveAuxAndV3}</div>
            </div>
            {!omitAgent && (
              <div className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2">
                <div className="text-[10px] font-bold text-blue-700">by-Phrase (Agent)</div>
                <div className="font-bold text-slate-900">{sc.byAgent}</div>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-rose-300 bg-rose-50 p-3.5 text-xs text-rose-950 font-semibold">
            {sc.passiveSentence}
          </div>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs space-y-1">
          <div className="font-bold text-slate-900">
            Hasil Kalimat:{' '}
            <span className="font-normal text-slate-800 italic">
              {voiceMode === 'active'
                ? sc.activeSentence
                : !sc.isTransitive
                ? sc.passiveSentence
                : omitAgent
                ? `${sc.objectActive.charAt(0).toUpperCase() + sc.objectActive.slice(1)} ${sc.passiveAuxAndV3}.`
                : sc.passiveSentence}
            </span>
          </div>
          <p className="text-slate-700">{sc.explanation}</p>
          <p className="text-amber-800">
            <strong>Jebakan Ujian:</strong> {sc.trapNote}
          </p>
        </div>
      </div>
    </div>
  );
}

// 6. TENSE TIMELINE LABORATORY (ALL 12 TENSES + CONFUSING PAIRS)
const CONFUSING_PAIRS = [
  {
    id: 'past_vs_perf',
    title: 'Past Simple vs Present Perfect',
    leftId: 'past_simple',
    rightId: 'present_perfect',
    contrast:
      'Past Simple ("in 2023") mengunci kejadian selesai di titik lampau tertutup; Present Perfect ("since launch") menghubungkan hasil lampau yang masih relevan saat ini.',
  },
  {
    id: 'past_cont_vs_simple',
    title: 'Past Continuous vs Past Simple',
    leftId: 'past_continuous',
    rightId: 'past_simple',
    contrast:
      'Past Continuous ("was reviewing") adalah latar aktivitas berdurasi yang sedang berjalan saat aksi singkat Past Simple ("flickered") menyela.',
  },
  {
    id: 'past_perf_vs_simple',
    title: 'Past Perfect vs Past Simple',
    leftId: 'past_perfect',
    rightId: 'past_simple',
    contrast:
      'Past Perfect ("had sealed") selalu terjadi lebih dahulu sebelum kejadian acuan kedua di Past Simple ("arrived").',
  },
  {
    id: 'fut_perf_vs_cont',
    title: 'Future Perfect vs Future Perfect Continuous',
    leftId: 'future_perfect',
    rightId: 'future_perfect_continuous',
    contrast:
      'Future Perfect menandai target tuntas sebelum batas masa depan ("By 2030"); Future Perfect Continuous menekankan akumulasi durasi ("for ten years by December").',
  },
];

function TenseTimelineLab({ initialMode }: LabProps) {
  const startId = ALL_12_TENSES.some((t) => t.id === initialMode)
    ? (initialMode as string)
    : 'present_perfect';
  const [viewMode, setViewMode] = useState<'matrix' | 'pairs'>('matrix');
  const [selectedId, setSelectedId] = useState(startId);
  const [pairId, setPairId] = useState(CONFUSING_PAIRS[0].id);

  const active = ALL_12_TENSES.find((t) => t.id === selectedId) ?? ALL_12_TENSES[0];
  const pair = CONFUSING_PAIRS.find((p) => p.id === pairId) ?? CONFUSING_PAIRS[0];
  const leftTense = ALL_12_TENSES.find((t) => t.id === pair.leftId)!;
  const rightTense = ALL_12_TENSES.find((t) => t.id === pair.rightId)!;

  return (
    <div className="space-y-4">
      <div className="inline-flex gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200">
        <button
          type="button"
          onClick={() => setViewMode('matrix')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            viewMode === 'matrix' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          12 Tenses Matrix
        </button>
        <button
          type="button"
          onClick={() => setViewMode('pairs')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            viewMode === 'pairs' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          Perbandingan Pasangan Memusingkan
        </button>
      </div>

      {viewMode === 'matrix' ? (
        <div className="space-y-4">
          <div className="grid gap-1.5 sm:grid-cols-3">
            {(['Past', 'Present', 'Future'] as const).map((grp) => (
              <div key={grp} className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 px-1">
                  {grp}
                </div>
                <div className="grid gap-1">
                  {ALL_12_TENSES.filter((t) => t.timeGroup === grp).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedId(t.id)}
                      className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${
                        active.id === t.id
                          ? 'border-[#16A34A] bg-[#16A34A] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="relative h-5 rounded-full bg-slate-100 border border-slate-200">
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-500" title="NOW" />
              <div
                className={`absolute top-1 bottom-1 rounded-full ${
                  active.isOngoing ? 'bg-amber-400/80 border border-amber-600' : 'bg-[#16A34A]'
                }`}
                style={{
                  left: `${active.timelineStartPct}%`,
                  width: `${Math.max(4, active.timelineEndPct - active.timelineStartPct)}%`,
                }}
              />
              <div
                className="absolute top-0 bottom-0 w-1 rounded bg-slate-900"
                style={{ left: `${active.referencePct}%` }}
                title="Reference Time"
              />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-500">
              <span>PAST</span>
              <span>NOW (Titik Kini)</span>
              <span>FUTURE</span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="font-mono font-bold text-emerald-700">{active.formula}</div>
              <p className="text-sm font-medium italic text-slate-900">{active.example}</p>
              <p className="text-slate-700">{active.indonesianNote}</p>
              <p className="text-slate-500">
                <strong>Penanda waktu khas:</strong> {active.timeMarkers.join(', ')}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {CONFUSING_PAIRS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPairId(p.id)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                  pair.id === p.id
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            {[leftTense, rightTense].map((item) => (
              <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
                <div className="font-bold text-slate-900">{item.label}</div>
                <div className="font-mono text-emerald-700 font-semibold">{item.formula}</div>
                <p className="italic text-slate-800">{item.example}</p>
                <p className="text-slate-600">{item.indonesianNote}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-3.5 text-xs text-blue-950">
            <strong>Kunci Pembeda:</strong> {pair.contrast}
          </div>
        </div>
      )}
    </div>
  );
}

// 7. SENTENCE ARCHITECTURE EXPLORER
const SENTENCE_MODES = {
  simple: {
    label: 'Simple Sentence',
    formula: '1 Independent Clause (Phrases + Subject + Finite Predicate)',
    parts: [
      { role: 'Introductory Phrase (no finite verb)', text: 'After reviewing the quarterly report,', cls: 'bg-slate-100 border-slate-300 text-slate-800' },
      { role: 'Head Subject (Singular)', text: 'the manager of the three plants', cls: 'bg-blue-50 border-blue-300 text-blue-950' },
      { role: 'Finite Predicate + Object', text: 'supervises every safety audit.', cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
    ],
    note: 'Frasa preposisi "of the three plants" adalah modifier penjelas, sehingga head subject tetap tunggal ("manager" → "supervises").',
  },
  compound: {
    label: 'Compound Sentence',
    formula: 'Independent Clause + (, + FANBOYS / ;) + Independent Clause',
    parts: [
      { role: 'Independent Clause 1', text: 'Freight demand rose sharply', cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
      { role: 'Coordinator (FANBOYS)', text: ', so', cls: 'bg-amber-50 border-amber-300 text-amber-950' },
      { role: 'Independent Clause 2', text: 'the factory added a weekend shift.', cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
    ],
    note: 'Dua klausa mandiri setara dihubungkan oleh koma + coordinating conjunction (for, and, nor, but, or, yet, so).',
  },
  complex: {
    label: 'Complex Sentence',
    formula: 'Dependent Clause (Subordinator) + Independent Clause',
    parts: [
      { role: 'Subordinator', text: 'Because', cls: 'bg-amber-50 border-amber-300 text-amber-950' },
      { role: 'Dependent Clause', text: 'telemetry alerts fire early,', cls: 'bg-blue-50 border-blue-300 text-blue-950' },
      { role: 'Main Independent Clause', text: 'technicians repair worn valves before leaks occur.', cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
    ],
    note: 'Klausa dependen memberi latar sebab/waktu/syarat dan wajib bersandar pada Independent Clause.',
  },
  compound_complex: {
    label: 'Compound-Complex Sentence',
    formula: '≥1 Dependent Clause + ≥2 Independent Clauses',
    parts: [
      { role: 'Dependent Clause', text: 'Although material prices rose,', cls: 'bg-blue-50 border-blue-300 text-blue-950' },
      { role: 'Independent Clause 1', text: 'the plant stabilized unit costs,', cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
      { role: 'FANBOYS + Independent Clause 2', text: 'and deliveries stayed on schedule.', cls: 'bg-emerald-100 border-emerald-400 text-emerald-950' },
    ],
    note: 'Pola favorit artikel akademik karena memadukan konsesi sekaligus dua hasil operasional yang setara.',
  },
  repair_lab: {
    label: 'Fragment & Run-On Repair',
    formula: 'Diagnostic: Fix Incomplete Clauses & Comma Splices',
    parts: [
      { role: 'SALAH (Fragment)', text: 'Although the warehouse reduced errors by 30%.', cls: 'bg-rose-50 border-rose-300 text-rose-950' },
      { role: 'SALAH (Comma Splice)', text: 'Demand rose, therefore the plant expanded.', cls: 'bg-rose-50 border-rose-300 text-rose-950' },
      { role: 'BENAR (; + Adverb)', text: 'Demand rose; therefore, the plant expanded.', cls: 'bg-emerald-50 border-emerald-400 text-emerald-950' },
    ],
    note: 'Subordinator menggantung melahirkan Fragment; kata seperti "therefore/however" di antara dua klausa mandiri wajib didahului titik koma (;) bukan koma (,).',
  },
};

function SentenceArchitectureLab({ initialMode }: LabProps) {
  type StructKey = keyof typeof SENTENCE_MODES;
  const startKey: StructKey =
    initialMode && initialMode in SENTENCE_MODES ? (initialMode as StructKey) : 'compound_complex';
  const [mode, setMode] = useState<StructKey>(startKey);

  const active = SENTENCE_MODES[mode];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(SENTENCE_MODES) as StructKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setMode(k)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              mode === k
                ? 'border-[#16A34A] bg-[#16A34A] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {SENTENCE_MODES[k].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-900">{active.label}</span>
          <span className="font-mono text-[#1D4ED8] font-semibold">{active.formula}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {active.parts.map((p) => (
            <div key={p.role} className={`rounded-xl border px-3 py-2 text-xs ${p.cls}`}>
              <div className="text-[10px] font-bold opacity-80">{p.role}</div>
              <div className="font-semibold text-sm mt-0.5">{p.text}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">{active.note}</p>
      </div>
    </div>
  );
}

// 8. CONVERSATION INTENT ANALYZER
function ConversationIntentLab({ initialMode }: LabProps) {
  const startId = DIALOGUE_SCRIPTS.some((d) => d.id === initialMode)
    ? (initialMode as string)
    : DIALOGUE_SCRIPTS[0].id;
  const [dlgId, setDlgId] = useState(startId);
  const [turnIdx, setTurnIdx] = useState(1);

  const dlg = DIALOGUE_SCRIPTS.find((d) => d.id === dlgId) ?? DIALOGUE_SCRIPTS[0];
  const activeTurn = dlg.turns[turnIdx] ?? dlg.turns[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {DIALOGUE_SCRIPTS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              setDlgId(d.id);
              setTurnIdx(1);
            }}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              dlg.id === d.id
                ? 'border-[#16A34A] bg-[#16A34A] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-700">
        <span><strong>Setting:</strong> {dlg.setting}</span>
        <span>·</span>
        <span><strong>Relasi:</strong> {dlg.relationship}</span>
        <span>·</span>
        <span><strong>Register:</strong> {dlg.socialRegister}</span>
      </div>

      <div className="space-y-2">
        {dlg.turns.map((t, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setTurnIdx(idx)}
            className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
              turnIdx === idx
                ? 'border-emerald-400 bg-emerald-50/70'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
              <span className="text-emerald-800">{t.speaker}</span>
              <span className="rounded bg-white border border-slate-200 px-2 py-0.5 text-slate-700">
                {t.functionLabel}
              </span>
            </div>
            <div className="text-sm font-medium text-slate-900 mt-1">“{t.line}”</div>
          </button>
        ))}
      </div>

      {activeTurn && (
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs space-y-1.5">
          <div className="font-bold text-[#1D4ED8]">
            Analisis Pragmatik Giliran: {activeTurn.functionLabel}
          </div>
          <p className="text-slate-700">
            <strong>Makna Literal:</strong> {activeTurn.literalMeaning}
          </p>
          <p className="text-slate-900">
            <strong>Makna Tersirat / Intensi:</strong> {activeTurn.impliedMeaning}
          </p>
          <p className="text-slate-600">
            <strong>Penanda Kunci:</strong> {activeTurn.clues.join(' · ')}
          </p>
        </div>
      )}
    </div>
  );
}

// 9. FIGURE OF SPEECH DECODER
const FIGURE_CASES = {
  simile: {
    name: 'Simile',
    expr: '“A well-coordinated factory floor operates like a finely tuned orchestra.”',
    signal: 'Explicit word "like" (or "as")',
    literalTrap: 'Mengira para teknisi pabrik sedang memainkan biola dan instrumen musik.',
    figurativeMeaning: 'Tim lintas bagian bekerja selaras dengan ketepatan waktu tinggi tanpa benturan.',
    rhetoricalEffect: 'Membangkitkan citra harmoni dan sinkronisasi presisi dalam sistem kerja.',
  },
  metaphor: {
    name: 'Metaphor',
    expr: '“Outdated spreadsheets became an anchor dragging down our response speed.”',
    signal: 'Direct equation without "like" or "as"',
    literalTrap: 'Menganggap perusahaan memakai software perkapalan atau jangkar besi berat.',
    figurativeMeaning: 'Alat kerja manual usang menjadi penghambat berat yang memperlambat respons tim.',
    rhetoricalEffect: 'Membuat hambatan abstrak terasa berat, nyata, dan mendesak untuk diganti.',
  },
  personification: {
    name: 'Personification',
    expr: '“The aging freight elevator groaned in protest before opening its doors.”',
    signal: 'Human verb/trait ("groaned in protest") applied to a machine',
    literalTrap: 'Mengira lift memiliki emosi atau kesadaran pribadi untuk mengeluh.',
    figurativeMeaning: 'Lift tua berbunyi keras akibat komponen aus dan tersendat sebelum pintu terbuka.',
    rhetoricalEffect: 'Menghidupkan suasana narasi dan menggarisbawahi urgensi perawatan mekanis.',
  },
  hyperbole: {
    name: 'Hyperbole',
    expr: '“We have revised this safety checklist a thousand times this morning.”',
    signal: 'Intentional impossibility ("a thousand times this morning")',
    literalTrap: 'Menghitung secara harfiah adanya 1.000 versi dokumen tercetak.',
    figurativeMeaning: 'Daftar periksa telah direvisi berulang kali dalam waktu singkat hingga terasa melelahkan.',
    rhetoricalEffect: 'Menekankan intensitas frustrasi atau ketergesaan menjelang audit.',
  },
  irony: {
    name: 'Irony (Situational & Verbal)',
    expr: '“The company launched a $3M paperless portal—then mailed clients a 40-page printed manual.”',
    signal: 'Sharp reversal between stated aim ("paperless") and actual result (printed manual)',
    literalTrap: 'Mengira pencetakan manual tebal adalah bukti suksesnya proyek digitalisasi tanpa kertas.',
    figurativeMeaning: 'Tindakan pengiriman manual kertas justru menggugurkan klaim efisiensi "paperless".',
    rhetoricalEffect: 'Menyoroti kontradiksi kebijakan secara tajam sekaligus kritis.',
  },
};

function FigureOfSpeechLab({ initialMode }: LabProps) {
  type FigKey = keyof typeof FIGURE_CASES;
  const startKey: FigKey =
    initialMode && initialMode in FIGURE_CASES ? (initialMode as FigKey) : 'metaphor';
  const [figKey, setFigKey] = useState<FigKey>(startKey);
  const [showLiteralTrap, setShowLiteralTrap] = useState(false);

  const f = FIGURE_CASES[figKey];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(FIGURE_CASES) as FigKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFigKey(k)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold capitalize ${
                figKey === k
                  ? 'border-[#16A34A] bg-[#16A34A] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {FIGURE_CASES[k].name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowLiteralTrap((v) => !v)}
          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
            showLiteralTrap
              ? 'border-amber-400 bg-amber-50 text-amber-900'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showLiteralTrap ? 'Lihat Makna Figuratif' : 'Bandingkan Jebakan Literal'}
        </button>
      </div>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
          {f.name} · Sinyal: {f.signal}
        </div>
        <div className="text-sm sm:text-base italic font-semibold text-slate-900">{f.expr}</div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <div
          className={`rounded-xl border p-4 space-y-1 ${
            showLiteralTrap
              ? 'border-rose-300 bg-rose-50 text-rose-950'
              : 'border-blue-200 bg-blue-50 text-blue-950'
          }`}
        >
          <div className="font-bold">
            {showLiteralTrap ? 'Jebakan Tafsir Literal (Salah)' : 'Makna Sebenarnya (Kontekstual)'}
          </div>
          <p className="leading-relaxed">
            {showLiteralTrap ? f.literalTrap : f.figurativeMeaning}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
          <div className="font-bold text-slate-900">Efek Retoris (Rhetorical Effect)</div>
          <p className="text-slate-700 leading-relaxed">{f.rhetoricalEffect}</p>
        </div>
      </div>
    </div>
  );
}

const LANGUAGE_LAB_REGISTRY: Record<string, (props: LabProps) => ReactNode> = {
  lang_paragraph: (p) => <ParagraphAnnotationLab {...p} />,
  lang_mainidea: (p) => <MainIdeaMapLab {...p} />,
  lang_tone: (p) => <AuthorAttitudeLab {...p} />,
  lang_vocab: (p) => <ContextualVocabLab {...p} />,
  lang_voice: (p) => <SentenceTransformationLab {...p} />,
  lang_conversation: (p) => <ConversationIntentLab {...p} />,
  lang_tenses: (p) => <TenseTimelineLab {...p} />,
  lang_structure: (p) => <SentenceArchitectureLab {...p} />,
  lang_figurative: (p) => <FigureOfSpeechLab {...p} />,
};

export function LanguageVisualizer({
  vizType,
  initialMode,
}: {
  vizType: string;
  initialMode?: string;
}) {
  const Component = LANGUAGE_LAB_REGISTRY[vizType];
  if (!Component) {
    return (
      <div className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-xs font-semibold text-rose-900">
        Laboratorium linguistik belum terdaftar untuk kunci visualisasi: <code>{vizType}</code>
      </div>
    );
  }
  return <Component initialMode={initialMode} />;
}
