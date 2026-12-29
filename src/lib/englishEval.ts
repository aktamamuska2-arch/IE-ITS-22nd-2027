import type {
  AttemptRecord,
  EnglishCompetencyArea,
  EnglishStrand,
  MasteryRecord,
  Question,
  ReadingPassage,
} from '../types/academy';

export const ENGLISH_STRAND_META: Record<
  EnglishStrand,
  {
    id: EnglishStrand;
    label: string;
    englishTitle: string;
    description: string;
    topicIds: string[];
    badgeClass: string;
  }
> = {
  reading_comprehension: {
    id: 'reading_comprehension',
    label: 'Strand A · Pemahaman Bacaan & Interpretasi',
    englishTitle: 'Reading Comprehension & Interpretation',
    description:
      'Memahami kohesi paragraf, gagasan utama, sikap penulis, kosakata kontekstual, dan bahasa figuratif berbasis bukti teks.',
    topicIds: ['lang-01', 'lang-02', 'lang-03', 'lang-04', 'lang-09'],
    badgeClass: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  },
  grammar_architecture: {
    id: 'grammar_architecture',
    label: 'Strand B · Tata Bahasa & Arsitektur Kalimat',
    englishTitle: 'Grammar & Sentence Architecture',
    description:
      'Menganalisis transformasi aktif-pasif (Voice), kronologi dan aspek 12 Tenses, serta struktur frasa dan klausa dalam paragraf.',
    topicIds: ['lang-05', 'lang-07', 'lang-08'],
    badgeClass: 'border-blue-300 bg-blue-50 text-blue-900',
  },
  conversational_pragmatics: {
    id: 'conversational_pragmatics',
    label: 'Strand C · Pragmatik Percakapan',
    englishTitle: 'Conversational Pragmatics',
    description:
      'Menafsirkan intensi pembicara, makna tersirat (indirect refusal/offer), relasi sosial, dan alur giliran bicara.',
    topicIds: ['lang-06'],
    badgeClass: 'border-amber-300 bg-amber-50 text-amber-900',
  },
};

export const ENGLISH_COMPETENCY_META: Record<
  EnglishCompetencyArea,
  {
    id: EnglishCompetencyArea;
    label: string;
    description: string;
    defaultTopicId: string;
    defaultVizType: string;
  }
> = {
  reading_comprehension: {
    id: 'reading_comprehension',
    label: 'Reading Comprehension',
    description: 'Memahami isi, struktur paragraf, kohesi, rujukan pronomina, detail, dan gagasan utama.',
    defaultTopicId: 'lang-02',
    defaultVizType: 'lang_mainidea',
  },
  vocabulary_in_context: {
    id: 'vocabulary_in_context',
    label: 'Vocabulary in Context',
    description: 'Menyimpulkan sinonim, antonim, kelas kata, dan makna istilah dari petunjuk konteks.',
    defaultTopicId: 'lang-04',
    defaultVizType: 'lang_vocab',
  },
  grammar_accuracy: {
    id: 'grammar_accuracy',
    label: 'Grammar Accuracy',
    description: 'Ketepatan Active & Passive Voice, pemilihan 12 Tenses, serta struktur klausa dan kalimat.',
    defaultTopicId: 'lang-07',
    defaultVizType: 'lang_tenses',
  },
  interpretation_pragmatics: {
    id: 'interpretation_pragmatics',
    label: 'Interpretation & Pragmatics',
    description: "Menafsirkan implied meaning, Author's Attitude, intensi percakapan, dan majas/figurative speech.",
    defaultTopicId: 'lang-03',
    defaultVizType: 'lang_tone',
  },
};

export interface MisconceptionRemedialRule {
  tag: string;
  patternLabel: string;
  remedialLabel: string;
  topicId: string;
  vizType: string;
  advice: string;
}

export const ENGLISH_MISCONCEPTION_RULES: Record<string, MisconceptionRemedialRule> = {
  detail_as_main_idea: {
    tag: 'detail_as_main_idea',
    patternLabel: 'Memilih detail pendukung atau contoh sempit sebagai Main Idea',
    remedialLabel: 'Main Idea Evidence Map',
    topicId: 'lang-02',
    vizType: 'lang_mainidea',
    advice: 'Uji cakupan pernyataan pada Peta Ide Utama: pastikan gagasan merangkum seluruh paragraf, bukan satu bukti spesifik.',
  },
  too_broad_main_idea: {
    tag: 'too_broad_main_idea',
    patternLabel: 'Memilih klaim terlalu luas yang melampaui cakupan teks',
    remedialLabel: 'Main Idea Evidence Map',
    topicId: 'lang-02',
    vizType: 'lang_mainidea',
    advice: 'Bandingkan batas ruang lingkup opsi dengan kalimat pembatas dan bukti yang benar-benar ada di teks.',
  },
  pronoun_reference_error: {
    tag: 'pronoun_reference_error',
    patternLabel: 'Salah menentukan rujukan pronomina (pronoun reference) atau penanda wacana',
    remedialLabel: 'Paragraph Annotation Studio',
    topicId: 'lang-01',
    vizType: 'lang_paragraph',
    advice: 'Cocokkan jumlah (singular/plural) dan peran semantis pada klausa sebelumnya lewat Paragraph Annotation Studio.',
  },
  discourse_marker_confusion: {
    tag: 'discourse_marker_confusion',
    patternLabel: 'Tertukar fungsi discourse marker (kontras, konsesi, sebab-akibat)',
    remedialLabel: 'Paragraph Annotation Studio',
    topicId: 'lang-01',
    vizType: 'lang_paragraph',
    advice: 'Petakan apakah kata hubung menyambungkan sebab-akibat (therefore) atau membalik arah argumen (however/although).',
  },
  synonym_context_mismatch: {
    tag: 'synonym_context_mismatch',
    patternLabel: 'Salah memilih sinonim/antonim atau mengabaikan kelas kata dalam konteks',
    remedialLabel: 'Contextual Vocabulary Explorer',
    topicId: 'lang-04',
    vizType: 'lang_vocab',
    advice: 'Gunakan petunjuk kontras/definisi pada paragraf dan periksa kesesuaian Part of Speech sebelum memilih sinonim.',
  },
  tense_aspect_confusion: {
    tag: 'tense_aspect_confusion',
    patternLabel: 'Salah memilih tense atau mengabaikan urutan kejadian / titik acuan waktu',
    remedialLabel: 'Tense Timeline Laboratory',
    topicId: 'lang-07',
    vizType: 'lang_tenses',
    advice: 'Plot titik waktu mulai, durasi, dan waktu acuan di Tense Timeline Laboratory untuk membedakan Past, Perfect, dan Future.',
  },
  voice_transformation_error: {
    tag: 'voice_transformation_error',
    patternLabel: 'Salah mengubah Active ↔ Passive Voice (tense bergeser, hilang auxiliary, atau intransitif)',
    remedialLabel: 'Sentence Transformation Studio',
    topicId: 'lang-05',
    vizType: 'lang_voice',
    advice: 'Pertahankan tense kalimat asal, pastikan kata kerja transitif memiliki objek, dan gunakan be + V3 dengan benar.',
  },
  clause_structure_error: {
    tag: 'clause_structure_error',
    patternLabel: 'Salah mengenali klausa utama, fragment, run-on, atau subject-verb agreement',
    remedialLabel: 'Sentence Architecture Explorer',
    topicId: 'lang-08',
    vizType: 'lang_structure',
    advice: 'Pisahkan frasa preposisi dan identifikasi pasangan Subject + Finite Verb pada Sentence Architecture Explorer.',
  },
  indirect_refusal_misread: {
    tag: 'indirect_refusal_misread',
    patternLabel: 'Salah menafsirkan indirect refusal, polite request, atau implied meaning dalam dialog',
    remedialLabel: 'Conversation Intent Analyzer',
    topicId: 'lang-06',
    vizType: 'lang_conversation',
    advice: 'Perhatikan alasan yang dikemukakan pembicara kedua dan hubungan sosialnya di Conversation Intent Analyzer.',
  },
  figurative_literal_confusion: {
    tag: 'figurative_literal_confusion',
    patternLabel: 'Salah mengenali jenis majas atau menafsirkan ungkapan figuratif secara literal',
    remedialLabel: 'Figure of Speech Decoder',
    topicId: 'lang-09',
    vizType: 'lang_figurative',
    advice: 'Bandingkan makna literal dengan efek retoris di Figure of Speech Decoder serta periksa penanda like/as atau kontras situasi.',
  },
  attitude_evidence_error: {
    tag: 'attitude_evidence_error',
    patternLabel: "Salah menafsirkan Author's Attitude karena mengabaikan hedging, modality, atau diksi evaluatif",
    remedialLabel: 'Author Attitude Analyzer',
    topicId: 'lang-03',
    vizType: 'lang_tone',
    advice: 'Cari kombinasi hedging (may, appears to), modality, dan diksi evaluatif di Author Attitude Analyzer.',
  },
};

export interface EnglishCompetencyStat {
  competency: EnglishCompetencyArea;
  label: string;
  description: string;
  attempts: number;
  correct: number;
  accuracy: number | null;
  statusLabel: string;
  recommendedTopicId: string;
  recommendedVizType: string;
}

export interface EnglishRemedialRecommendation {
  misconceptionTag: string;
  patternLabel: string;
  count: number;
  remedialLabel: string;
  topicId: string;
  vizType: string;
  advice: string;
}

export interface EnglishDiagnosticProfile {
  totalAttempts: number;
  overallAccuracy: number | null;
  avgResponseTimeSec: number | null;
  competencies: EnglishCompetencyStat[];
  weakestCompetency: EnglishCompetencyStat | null;
  remedialRecommendations: EnglishRemedialRecommendation[];
  topicMasteryAvg: number;
}

const TOPIC_TO_DEFAULT_COMPETENCY: Record<string, EnglishCompetencyArea> = {
  'lang-01': 'reading_comprehension',
  'lang-02': 'reading_comprehension',
  'lang-03': 'interpretation_pragmatics',
  'lang-04': 'vocabulary_in_context',
  'lang-05': 'grammar_accuracy',
  'lang-06': 'interpretation_pragmatics',
  'lang-07': 'grammar_accuracy',
  'lang-08': 'grammar_accuracy',
  'lang-09': 'interpretation_pragmatics',
};

export function resolveQuestionEnglishCompetency(q: Question): EnglishCompetencyArea {
  if (q.englishCompetency) return q.englishCompetency;
  return TOPIC_TO_DEFAULT_COMPETENCY[q.topicId] ?? 'reading_comprehension';
}

export function computeEnglishCompetencyProfile(
  attempts: AttemptRecord[],
  questions: Question[],
  masteryMap: Record<string, MasteryRecord>
): EnglishDiagnosticProfile {
  const questionMap = new Map(questions.map((q) => [q.id, q]));
  const langAttempts = attempts.filter((a) => a.worldId === 'language');

  const buckets: Record<EnglishCompetencyArea, { total: number; correct: number }> = {
    reading_comprehension: { total: 0, correct: 0 },
    vocabulary_in_context: { total: 0, correct: 0 },
    grammar_accuracy: { total: 0, correct: 0 },
    interpretation_pragmatics: { total: 0, correct: 0 },
  };

  const misconceptionCounts: Record<string, number> = {};

  for (const att of langAttempts) {
    const q = questionMap.get(att.questionId);
    const comp: EnglishCompetencyArea = q
      ? resolveQuestionEnglishCompetency(q)
      : TOPIC_TO_DEFAULT_COMPETENCY[att.topicId] ?? 'reading_comprehension';
    buckets[comp].total += 1;
    if (att.correct) {
      buckets[comp].correct += 1;
    } else if (q?.misconceptionTag) {
      misconceptionCounts[q.misconceptionTag] = (misconceptionCounts[q.misconceptionTag] ?? 0) + 1;
    }
  }

  const competencies: EnglishCompetencyStat[] = (
    Object.keys(ENGLISH_COMPETENCY_META) as EnglishCompetencyArea[]
  ).map((key) => {
    const meta = ENGLISH_COMPETENCY_META[key];
    const b = buckets[key];
    const accuracy = b.total > 0 ? Math.round((b.correct / b.total) * 100) : null;
    const statusLabel =
      accuracy === null
        ? 'Belum diuji'
        : accuracy >= 80 && b.total >= 3
        ? 'Kuat'
        : accuracy >= 60
        ? 'Berkembang'
        : 'Perlu Remedial';
    return {
      competency: key,
      label: meta.label,
      description: meta.description,
      attempts: b.total,
      correct: b.correct,
      accuracy,
      statusLabel,
      recommendedTopicId: meta.defaultTopicId,
      recommendedVizType: meta.defaultVizType,
    };
  });

  const tested = competencies.filter((c) => c.accuracy !== null);
  const weakestCompetency =
    tested.length > 0
      ? [...tested].sort((a, b) => (a.accuracy ?? 100) - (b.accuracy ?? 100))[0]
      : null;

  const remedialRecommendations: EnglishRemedialRecommendation[] = Object.entries(misconceptionCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count]) => {
      const rule = ENGLISH_MISCONCEPTION_RULES[tag];
      if (!rule) {
        return {
          misconceptionTag: tag,
          patternLabel: tag,
          count,
          remedialLabel: 'Language Lab Review',
          topicId: 'lang-01',
          vizType: 'lang_paragraph',
          advice: 'Tinjau kembali contoh bertahap dan latihan terkait di English World.',
        };
      }
      return {
        misconceptionTag: tag,
        patternLabel: rule.patternLabel,
        count,
        remedialLabel: rule.remedialLabel,
        topicId: rule.topicId,
        vizType: rule.vizType,
        advice: rule.advice,
      };
    });

  const totalAttempts = langAttempts.length;
  const totalCorrect = langAttempts.filter((a) => a.correct).length;
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;
  const avgResponseTimeSec =
    totalAttempts > 0
      ? Math.round(
          langAttempts.reduce((sum, a) => sum + a.responseTimeMs / 1000, 0) / totalAttempts
        )
      : null;

  const langMastery = Object.values(masteryMap).filter((m) => m.worldId === 'language');
  const topicMasteryAvg =
    langMastery.length > 0
      ? Math.round(langMastery.reduce((sum, m) => sum + m.score, 0) / langMastery.length)
      : 0;

  return {
    totalAttempts,
    overallAccuracy,
    avgResponseTimeSec,
    competencies,
    weakestCompetency,
    remedialRecommendations,
    topicMasteryAvg,
  };
}

// ==================== PURE LINGUISTIC & TENSE REFERENCE ENGINE ====================

export interface TenseSpec {
  id:
    | 'present_simple'
    | 'present_continuous'
    | 'present_perfect'
    | 'present_perfect_continuous'
    | 'past_simple'
    | 'past_continuous'
    | 'past_perfect'
    | 'past_perfect_continuous'
    | 'future_simple'
    | 'future_continuous'
    | 'future_perfect'
    | 'future_perfect_continuous';
  label: string;
  timeGroup: 'Present' | 'Past' | 'Future';
  aspect: 'Simple' | 'Continuous' | 'Perfect' | 'Perfect Continuous';
  formula: string;
  timelineStartPct: number;
  timelineEndPct: number;
  isOngoing: boolean;
  referencePct: number;
  timeMarkers: string[];
  example: string;
  indonesianNote: string;
}

export const ALL_12_TENSES: TenseSpec[] = [
  {
    id: 'past_perfect_continuous',
    label: 'Past Perfect Continuous',
    timeGroup: 'Past',
    aspect: 'Perfect Continuous',
    formula: 'S + had + been + V-ing',
    timelineStartPct: 8,
    timelineEndPct: 30,
    isOngoing: true,
    referencePct: 30,
    timeMarkers: ['for two hours before...', 'since morning when...'],
    example: 'The researchers had been calibrating the sensors for two hours before the blackout occurred.',
    indonesianNote: 'Menekankan durasi aktivitas yang berlangsung sebelum titik kejadian lampau lain.',
  },
  {
    id: 'past_perfect',
    label: 'Past Perfect',
    timeGroup: 'Past',
    aspect: 'Perfect',
    formula: 'S + had + V3',
    timelineStartPct: 14,
    timelineEndPct: 28,
    isOngoing: false,
    referencePct: 34,
    timeMarkers: ['before', 'after', 'by the time', 'already'],
    example: 'By the time the inspector arrived, the technicians had sealed the valve.',
    indonesianNote: 'Kejadian lampau yang lebih dahulu selesai sebelum kejadian lampau kedua.',
  },
  {
    id: 'past_continuous',
    label: 'Past Continuous',
    timeGroup: 'Past',
    aspect: 'Continuous',
    formula: 'S + was/were + V-ing',
    timelineStartPct: 18,
    timelineEndPct: 34,
    isOngoing: true,
    referencePct: 26,
    timeMarkers: ['while', 'when', 'at 9 PM yesterday'],
    example: 'The committee was reviewing budget drafts when the power grid flickered.',
    indonesianNote: 'Aktivitas sedang berlangsung di masa lampau saat peristiwa lain menyela atau pada jam spesifik.',
  },
  {
    id: 'past_simple',
    label: 'Past Simple',
    timeGroup: 'Past',
    aspect: 'Simple',
    formula: 'S + V2 / did + V1',
    timelineStartPct: 26,
    timelineEndPct: 26,
    isOngoing: false,
    referencePct: 26,
    timeMarkers: ['yesterday', 'last quarter', 'in 2023', 'two days ago'],
    example: 'The coastal city installed permeable pavements in 2023.',
    indonesianNote: 'Kejadian tunggal atau kebiasaan lampau yang selesai pada waktu spesifik dan terputus dari sekarang.',
  },
  {
    id: 'present_perfect_continuous',
    label: 'Present Perfect Continuous',
    timeGroup: 'Present',
    aspect: 'Perfect Continuous',
    formula: 'S + have/has + been + V-ing',
    timelineStartPct: 34,
    timelineEndPct: 50,
    isOngoing: true,
    referencePct: 50,
    timeMarkers: ['since 2021', 'for three months', 'lately'],
    example: 'Hydrologists have been tracking groundwater levels across the basin since 2021.',
    indonesianNote: 'Dimulai di masa lampau dan masih terus berlangsung hingga saat ini dengan fokus pada durasinya.',
  },
  {
    id: 'present_perfect',
    label: 'Present Perfect',
    timeGroup: 'Present',
    aspect: 'Perfect',
    formula: 'S + have/has + V3',
    timelineStartPct: 36,
    timelineEndPct: 50,
    isOngoing: false,
    referencePct: 50,
    timeMarkers: ['already', 'yet', 'recently', 'so far', 'since'],
    example: 'Electric ferries have reduced harbor emissions by 18% since their launch.',
    indonesianNote: 'Kejadian pada waktu tak spesifik di masa lampau yang hasilnya masih terasa atau relevan saat ini.',
  },
  {
    id: 'present_simple',
    label: 'Present Simple',
    timeGroup: 'Present',
    aspect: 'Simple',
    formula: 'S + V1 (s/es)',
    timelineStartPct: 42,
    timelineEndPct: 58,
    isOngoing: false,
    referencePct: 50,
    timeMarkers: ['always', 'usually', 'every day', 'generally'],
    example: 'Wetlands absorb storm surges naturally during tropical cyclones.',
    indonesianNote: 'Fakta ilmiah, kebenaran umum, jadwal tetap, atau kebiasaan rutin.',
  },
  {
    id: 'present_continuous',
    label: 'Present Continuous',
    timeGroup: 'Present',
    aspect: 'Continuous',
    formula: 'S + am/is/are + V-ing',
    timelineStartPct: 47,
    timelineEndPct: 53,
    isOngoing: true,
    referencePct: 50,
    timeMarkers: ['now', 'currently', 'at the moment', 'this week'],
    example: 'Municipal planners are currently testing solar-powered microgrids.',
    indonesianNote: 'Tindakan yang sedang berlangsung tepat saat ini atau tren sementara pada periode sekarang.',
  },
  {
    id: 'future_simple',
    label: 'Future Simple',
    timeGroup: 'Future',
    aspect: 'Simple',
    formula: 'S + will + V1',
    timelineStartPct: 72,
    timelineEndPct: 72,
    isOngoing: false,
    referencePct: 72,
    timeMarkers: ['tomorrow', 'next year', 'soon'],
    example: 'The transit authority will open two suburban rail stations next autumn.',
    indonesianNote: 'Prediksi, keputusan spontan, atau rencana umum yang terjadi di masa depan.',
  },
  {
    id: 'future_continuous',
    label: 'Future Continuous',
    timeGroup: 'Future',
    aspect: 'Continuous',
    formula: 'S + will + be + V-ing',
    timelineStartPct: 68,
    timelineEndPct: 80,
    isOngoing: true,
    referencePct: 74,
    timeMarkers: ['this time tomorrow', 'at 10 AM next Monday'],
    example: 'At 10 AM tomorrow, the panel will be interviewing the finalists.',
    indonesianNote: 'Aktivitas yang sedang berlangsung tepat pada suatu titik waktu di masa depan.',
  },
  {
    id: 'future_perfect',
    label: 'Future Perfect',
    timeGroup: 'Future',
    aspect: 'Perfect',
    formula: 'S + will + have + V3',
    timelineStartPct: 58,
    timelineEndPct: 84,
    isOngoing: false,
    referencePct: 84,
    timeMarkers: ['by next month', 'by 2030', 'before the deadline'],
    example: 'By 2030, the district will have replaced all diesel buses with electric fleets.',
    indonesianNote: 'Menyatakan suatu pekerjaan akan sudah tuntas sebelum batas waktu tertentu di masa depan.',
  },
  {
    id: 'future_perfect_continuous',
    label: 'Future Perfect Continuous',
    timeGroup: 'Future',
    aspect: 'Perfect Continuous',
    formula: 'S + will + have + been + V-ing',
    timelineStartPct: 52,
    timelineEndPct: 92,
    isOngoing: true,
    referencePct: 92,
    timeMarkers: ['for five years by next June', 'for two hours by noon'],
    example: 'By December, Dr. Lin will have been leading the climate lab for ten years.',
    indonesianNote: 'Menekankan total durasi suatu aktivitas ketika mencapai sebuah titik acuan di masa depan.',
  },
];

export interface VoiceTransformationScenario {
  id: string;
  tenseLabel: string;
  isTransitive: boolean;
  subjectActive: string;
  verbActive: string;
  objectActive: string;
  passiveAuxAndV3: string;
  byAgent: string;
  activeSentence: string;
  passiveSentence: string;
  explanation: string;
  trapNote: string;
}

export const VOICE_SCENARIOS: VoiceTransformationScenario[] = [
  {
    id: 'present_simple',
    tenseLabel: 'Present Simple',
    isTransitive: true,
    subjectActive: 'Solar batteries',
    verbActive: 'store',
    objectActive: 'excess daytime electricity',
    passiveAuxAndV3: 'is stored',
    byAgent: 'by solar batteries',
    activeSentence: 'Solar batteries store excess daytime electricity.',
    passiveSentence: 'Excess daytime electricity is stored by solar batteries.',
    explanation: 'Objek tunggal uncountable ("excess daytime electricity") menjadi subjek baru, sehingga memakai auxiliary "is" + V3 "stored". Tense tetap Present Simple.',
    trapNote: 'Kesalahan umum: memakai "was stored" (mengubah tense menjadi lampau) atau "are stored" (tidak cocok dengan noun tak terhitung).',
  },
  {
    id: 'past_simple',
    tenseLabel: 'Past Simple',
    isTransitive: true,
    subjectActive: 'The engineers',
    verbActive: 'tested',
    objectActive: 'the water filtration prototype',
    passiveAuxAndV3: 'was tested',
    byAgent: 'by the engineers',
    activeSentence: 'The engineers tested the water filtration prototype.',
    passiveSentence: 'The water filtration prototype was tested by the engineers.',
    explanation: 'Past Simple aktif ("tested") membutuhkan "was/were + V3". Karena subjek baru tunggal ("prototype"), dipilih "was tested".',
    trapNote: 'Kesalahan umum: menulis "The prototype tested by the engineers" (hilang auxiliary "was").',
  },
  {
    id: 'present_perfect',
    tenseLabel: 'Present Perfect',
    isTransitive: true,
    subjectActive: 'Municipal planners',
    verbActive: 'have redesigned',
    objectActive: 'three busy intersections',
    passiveAuxAndV3: 'have been redesigned',
    byAgent: 'by municipal planners',
    activeSentence: 'Municipal planners have redesigned three busy intersections.',
    passiveSentence: 'Three busy intersections have been redesigned by municipal planners.',
    explanation: 'Pada Present Perfect pasif, sisipkan "been" di antara have/has dan V3: have/has + been + redesigned.',
    trapNote: 'Kesalahan umum: melupakan "been" sehingga tertulis "have redesigned" (masih aktif secara gramatikal!).',
  },
  {
    id: 'modal_can',
    tenseLabel: 'Modal (Must / Can)',
    isTransitive: true,
    subjectActive: 'Auditors',
    verbActive: 'must verify',
    objectActive: 'every safety log',
    passiveAuxAndV3: 'must be verified',
    byAgent: 'by auditors',
    activeSentence: 'Auditors must verify every safety log.',
    passiveSentence: 'Every safety log must be verified by auditors.',
    explanation: 'Modal verbs (can, must, should, will) diikuti bentuk dasar "be" + V3 dalam bentuk pasif.',
    trapNote: 'Kesalahan umum: menulis "must verified" tanpa kata "be".',
  },
  {
    id: 'intransitive_trap',
    tenseLabel: 'Intransitive Trap (Cannot Passivize)',
    isTransitive: false,
    subjectActive: 'The morning train',
    verbActive: 'arrived',
    objectActive: '(no direct object — "at the station" is a prepositional phrase)',
    passiveAuxAndV3: 'Tidak valid dipasifkan',
    byAgent: 'N/A',
    activeSentence: 'The morning train arrived at the station on time.',
    passiveSentence: 'No passive form exists (intransitive verb "arrive").',
    explanation: 'Kata kerja intransitif seperti arrive, happen, sleep, occur tidak memiliki direct object yang dapat dipindahkan menjadi subjek kalimat pasif.',
    trapNote: 'Jebakan klasik ujian: "*Was arrived at the station" selalu salah secara tata bahasa.',
  },
];

export function flattenPassageText(passage: ReadingPassage): string {
  return passage.paragraphs
    .map((para) => para.map((s) => s.text).join(' '))
    .join('\n\n');
}

export function normalizeEvidenceText(str: string): string {
  return str.replace(/\s+/g, ' ').trim().toLowerCase();
}

export function verifyTextualEvidenceInPassage(
  evidence: string,
  passageText: string
): boolean {
  if (!evidence.trim() || !passageText.trim()) return false;
  return normalizeEvidenceText(passageText).includes(normalizeEvidenceText(evidence));
}
