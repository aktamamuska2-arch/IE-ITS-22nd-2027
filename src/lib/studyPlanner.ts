import type {
  AcademyState,
  ErrorCategory,
  ExamAttempt,
  MasteryRecord,
  Question,
  ScheduleActivityKind,
  ScheduleItem,
  SchedulePhaseId,
  WorldId,
} from '../types/academy';
import { WORLD_MAP } from '../data/worlds';
import { ALL_TOPICS, getTopicById } from '../data/curriculum';

export const PLANNER_PLAN_VERSION = 'prelim-2027-v1';

export const OFFICIAL_PRELIM_COMPOSITION: ReadonlyArray<{
  worldId: WorldId;
  label: string;
  questionCount: number;
  weightPct: number;
}> = [
  { worldId: 'math', label: 'Matematika', questionCount: 10, weightPct: 12.5 },
  { worldId: 'physics', label: 'Fisika', questionCount: 10, weightPct: 12.5 },
  { worldId: 'stats', label: 'Statistika', questionCount: 15, weightPct: 18.75 },
  { worldId: 'language', label: 'Bahasa Inggris', questionCount: 15, weightPct: 18.75 },
  { worldId: 'economics', label: 'Ilmu Ekonomi (PIE)', questionCount: 15, weightPct: 18.75 },
  { worldId: 'industrial', label: 'PTSI', questionCount: 15, weightPct: 18.75 },
];

export const OFFICIAL_PRELIM_TOTAL_QUESTIONS = 80;
export const OFFICIAL_PRELIM_DURATION_MINUTES = 150;

export interface PhaseMeta {
  id: SchedulePhaseId;
  shortLabel: string;
  title: string;
  dateRangeLabel: string;
  dates: string[];
  accentColor: string;
  softBg: string;
  borderColor: string;
  description: string;
}

export const PREP_PHASES: PhaseMeta[] = [
  {
    id: 'rest_day',
    shortLabel: 'Hari Bebas',
    title: 'Hari Bebas & Persiapan Mental',
    dateRangeLabel: '29 Des 2026',
    dates: ['2026-12-29'],
    accentColor: '#64748B',
    softBg: '#F1F5F9',
    borderColor: '#CBD5E1',
    description: 'Tanpa agenda belajar. Istirahat dan tata ruang belajar sebelum fase utama dimulai.',
  },
  {
    id: 'core_learning',
    shortLabel: 'Core Learning',
    title: 'Pembelajaran Utama Lintas 6 Bidang',
    dateRangeLabel: '30 Des – 3 Jan',
    dates: ['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03'],
    accentColor: '#2563EB',
    softBg: '#EFF6FF',
    borderColor: '#BFDBFE',
    description: 'Membangun fondasi konsep utama, visualisasi interaktif, contoh soal, dan latihan awal.',
  },
  {
    id: 'consolidation',
    shortLabel: 'Konsolidasi',
    title: 'Konsolidasi, Spaced Repetition & Retrieval',
    dateRangeLabel: '4 – 5 Jan 2027',
    dates: ['2027-01-04', '2027-01-05'],
    accentColor: '#0D9488',
    softBg: '#F0FDFA',
    borderColor: '#99F6E4',
    description: 'Menghubungkan konsep lanjutan dengan prasyarat awal serta latihan retrieval lintas bidang.',
  },
  {
    id: 'final_mock',
    shortLabel: 'Simulasi Penuh',
    title: 'Simulasi Preliminary Penuh Terakhir',
    dateRangeLabel: '6 Jan 2027',
    dates: ['2027-01-06'],
    accentColor: '#16A34A',
    softBg: '#F0FDF4',
    borderColor: '#BBF7D0',
    description: 'Satu simulasi resmi penuh: 80 soal, 150 menit, 6 bidang dengan penalti skor bertingkat.',
  },
  {
    id: 'analysis',
    shortLabel: 'Analisis Hasil',
    title: 'Analisis Diagnostik Pasca-Simulasi',
    dateRangeLabel: '7 Jan 2027',
    dates: ['2027-01-07'],
    accentColor: '#7C3AED',
    softBg: '#F5F3FF',
    borderColor: '#DDD6FE',
    description: 'Evaluasi akurasi per bidang, kesulitan, kecepatan pengerjaan, dan kategori kesalahan.',
  },
  {
    id: 'remediation',
    shortLabel: 'Remediasi',
    title: 'Remediasi & Latihan Intensif Terakhir',
    dateRangeLabel: '8 Jan 2027',
    dates: ['2027-01-08'],
    accentColor: '#D97706',
    softBg: '#FFFBEB',
    borderColor: '#FDE68A',
    description: 'Fokus tajam pada 3 kelemahan aktual terbesar berdasarkan hasil simulasi & latihan.',
  },
  {
    id: 'light_practice',
    shortLabel: 'Latihan Ringan',
    title: 'Latihan Ringan Terakhir (15–25 Soal)',
    dateRangeLabel: '9 Jan 2027',
    dates: ['2027-01-09'],
    accentColor: '#0284C7',
    softBg: '#F0F9FF',
    borderColor: '#BAE6FD',
    description: 'Menjaga ketajaman recall, akurasi, dan ritme waktu dengan beban kognitif ringan.',
  },
  {
    id: 'recovery',
    shortLabel: 'Recovery Day',
    title: 'Hari Pemulihan & Tinjauan Ringkas',
    dateRangeLabel: '10 Jan 2027',
    dates: ['2027-01-10'],
    accentColor: '#4F46E5',
    softBg: '#EEF2FF',
    borderColor: '#C7D2FE',
    description: 'Tanpa belajar berat. Hanya ringkasan rumus inti, catatan kesalahan, dan pemulihan fisik.',
  },
  {
    id: 'competition',
    shortLabel: 'Hari Kompetisi',
    title: 'Preliminary Round IE ITS 22nd 2027',
    dateRangeLabel: '11 Jan 2027',
    dates: ['2027-01-11'],
    accentColor: '#B45309',
    softBg: '#FEF3C7',
    borderColor: '#FCD34D',
    description: 'Hari pelaksanaan Preliminary IE ITS 22nd 2027 (80 soal / 150 menit).',
  },
];

export interface DayBlueprint {
  date: string;
  phaseId: SchedulePhaseId;
  dayTitle: string;
  missionSummary: string;
  strategyRationale: string;
  targetMinutes: number;
}

export const COMPETITION_TIMELINE_DATES: string[] = [
  '2026-12-29',
  '2026-12-30',
  '2026-12-31',
  '2027-01-01',
  '2027-01-02',
  '2027-01-03',
  '2027-01-04',
  '2027-01-05',
  '2027-01-06',
  '2027-01-07',
  '2027-01-08',
  '2027-01-09',
  '2027-01-10',
  '2027-01-11',
];

export const DAY_BLUEPRINTS: Record<string, DayBlueprint> = {
  '2026-12-29': {
    date: '2026-12-29',
    phaseId: 'rest_day',
    dayTitle: 'Hari Bebas (Zero Agenda)',
    missionSummary: 'Hari tenang sebelum memulai rencana intensif 13 hari menuju Preliminary.',
    strategyRationale: 'Menjaga kesegaran mental dengan mengosongkan agenda belajar penuh pada 29 Des 2026.',
    targetMinutes: 0,
  },
  '2026-12-30': {
    date: '2026-12-30',
    phaseId: 'core_learning',
    dayTitle: 'Core 1 · Fondasi Aljabar, Kinematika & Struktur Teks',
    missionSummary: 'Membuka konsep akar di 3 bidang berbeda karakter: kuantitatif, gerak fisik, dan analisis teks.',
    strategyRationale: 'Mengombinasikan 1 bidang berhitung, 1 bidang fisis, dan 1 bidang bahasa menjaga beban kognitif seimbang sekaligus memenuhi prasyarat untuk hari berikutnya.',
    targetMinutes: 90,
  },
  '2026-12-31': {
    date: '2026-12-31',
    phaseId: 'core_learning',
    dayTitle: 'Core 2 · Inti Statistika, Ekonomi & Sistem Industri',
    missionSummary: 'Menguasai fondasi tiga bidang berbobot tertinggi di Preliminary (masing-masing 15 soal).',
    strategyRationale: 'Statistika, PIE, dan PTSI menyumbang 45/80 soal (56,25%). Memulai konsep dasar ketiganya lebih awal memberi ruang pengulangan sebelum simulasi.',
    targetMinutes: 90,
  },
  '2027-01-01': {
    date: '2027-01-01',
    phaseId: 'core_learning',
    dayTitle: 'Core 3 · Rantai Prasyarat Statistika, Pasar & Main Idea',
    missionSummary: 'Melanjutkan rantai konsep dari hari ke-1 & ke-2: skala pengukuran, ekuilibrium pasar, dan ide pokok.',
    strategyRationale: 'Prasyarat stat-01, econ-01, dan lang-01 sudah tuntas sehingga pemahaman skala data, kurva S-D, dan main idea jauh lebih cepat melekat.',
    targetMinutes: 95,
  },
  '2027-01-02': {
    date: '2027-01-02',
    phaseId: 'core_learning',
    dayTitle: 'Core 4 · Kuadratik, Dinamika Newton & Akurasi Tenses',
    missionSummary: 'Menghubungkan pertidaksamaan mutlak ke kuadrat, kinematika ke gaya Newton, dan tata bahasa.',
    strategyRationale: 'Menyandingkan dua topik analitik berantai prasyarat dengan 12 Tenses Matrix agar tidak jenuh pada kalkulasi simbolik.',
    targetMinutes: 95,
  },
  '2027-01-03': {
    date: '2027-01-03',
    phaseId: 'core_learning',
    dayTitle: 'Core 5 · Properti Numerik, PDB & Arsitektur CIMOSA',
    missionSummary: 'Menutup fase Core Learning dengan tiga pilar utama berhitung statistika, makroekonomi, dan proses bisnis.',
    strategyRationale: 'Ketiganya merupakan topik kunci yang sering muncul dalam bentuk studi kasus maupun interpretasi data numerik.',
    targetMinutes: 95,
  },
  '2027-01-04': {
    date: '2027-01-04',
    phaseId: 'consolidation',
    dayTitle: 'Konsolidasi 1 · Peluang, Elastisitas, System Thinking & Voice',
    missionSummary: 'Spaced repetition atas dasar hari ke-1–3 melalui topik lanjutan lintas 4 bidang berbobot 15 soal.',
    strategyRationale: 'Mengaktifkan retrieval konsep awal (stat-01, econ-06, ind-04) sambil melatih transformasi Active-Passive Bahasa Inggris.',
    targetMinutes: 95,
  },
  '2027-01-05': {
    date: '2027-01-05',
    phaseId: 'consolidation',
    dayTitle: 'Konsolidasi 2 · Penalaran Kuantitatif, Energi & TOWS Strategi',
    missionSummary: 'Menyelaraskan ketangkasan kuantitatif, hukum kekekalan energi, dan analisis matriks strategis sebelum simulasi.',
    strategyRationale: 'Durasi per sesi lebih ringkas (25–35 mnt) untuk retrieval cepat sehingga peserta siap menghadapi simulasi penuh esok hari.',
    targetMinutes: 95,
  },
  '2027-01-06': {
    date: '2027-01-06',
    phaseId: 'final_mock',
    dayTitle: 'Simulasi Preliminary Penuh Terakhir',
    missionSummary: 'Satu kali simulasi ujian penuh 80 soal dalam 150 menit dengan komposisi dan aturan penalti resmi.',
    strategyRationale: 'Melatih manajemen waktu 1,875 menit/soal dan keputusan mengosongkan soal ragu (penalti -1/-3/-5 vs 0) tanpa melakukan simulasi penuh tambahan setelah hari ini.',
    targetMinutes: 150,
  },
  '2027-01-07': {
    date: '2027-01-07',
    phaseId: 'analysis',
    dayTitle: 'Analisis Diagnostik Hasil Simulasi',
    missionSummary: 'Membaca akurasi per bidang, kesulitan, pacing, dan kategori error dari simulasi aktual.',
    strategyRationale: 'Keputusan remediasi besok wajib berbasis bukti nyata dari ExamAttempt & riwayat latihan, bukan tebakan.',
    targetMinutes: 60,
  },
  '2027-01-08': {
    date: '2027-01-08',
    phaseId: 'remediation',
    dayTitle: 'Remediasi & Latihan Intensif Terakhir (Top 3 Kelemahan)',
    missionSummary: 'Tiga sesi terfokus untuk menambal 3 celah performa terbesar hasil analisis simulasi.',
    strategyRationale: 'Sesi intensif terakhir sebelum volume latihan diturunkan pada H-2 agar energi kognitif tidak terkuras mendekati hari H.',
    targetMinutes: 90,
  },
  '2027-01-09': {
    date: '2027-01-09',
    phaseId: 'light_practice',
    dayTitle: 'Latihan Ringan Terakhir (15–25 Soal Campuran)',
    missionSummary: 'Menjaga kelenturan recall, ketelitian, dan ritme baca cepat dengan 20 soal campuran tanpa beban berat.',
    strategyRationale: 'Cukup 15–25 soal untuk mempertahankan ketajaman tanpa kelelahan atau kecemasan menjelang kompetisi.',
    targetMinutes: 45,
  },
  '2027-01-10': {
    date: '2027-01-10',
    phaseId: 'recovery',
    dayTitle: 'Recovery Day · Ringkasan Rumus & Istirahat',
    missionSummary: 'Tidak ada latihan soal berat. Tinjau ringkasan rumus inti dan catatan jebakan umum, lalu istirahat cukup.',
    strategyRationale: 'Konsolidasi memori jangka panjang optimal terjadi saat tidur cukup dan pikiran tenang pada H-1.',
    targetMinutes: 25,
  },
  '2027-01-11': {
    date: '2027-01-11',
    phaseId: 'competition',
    dayTitle: 'Hari Kompetisi · IE ITS 22nd 2027 Preliminary',
    missionSummary: 'Eksekusi strategi pengerjaan 80 soal dalam 150 menit dengan fokus pada poin bersih maksimal.',
    strategyRationale: 'Mulai dari bidang terkuat untuk mengamankan momentum, jaga alokasi waktu, dan hindari tebakan berisiko tinggi pada soal Hard (-5).',
    targetMinutes: 150,
  },
};

export function getPhaseMeta(phaseId: SchedulePhaseId): PhaseMeta {
  return PREP_PHASES.find((p) => p.id === phaseId) ?? PREP_PHASES[1];
}

export function getDayBlueprint(date: string): DayBlueprint | undefined {
  return DAY_BLUEPRINTS[date];
}

export function getPhaseForDate(date: string): PhaseMeta | undefined {
  const bp = DAY_BLUEPRINTS[date];
  if (bp) return getPhaseMeta(bp.phaseId);
  return PREP_PHASES.find((p) => p.dates.includes(date));
}

export const ACTIVITY_KIND_LABELS: Record<ScheduleActivityKind, string> = {
  learning: 'Pembelajaran Konsep',
  practice: 'Latihan Terstruktur',
  mock_exam: 'Simulasi Penuh',
  analysis: 'Analisis Hasil',
  remediation: 'Remediasi Terarah',
  light_practice: 'Latihan Ringan',
  recovery: 'Recovery & Ringkasan',
  competition: 'Hari Kompetisi',
};

interface SeedSpec {
  planKey: string;
  date: string;
  worldId: WorldId;
  topicId: string;
  lessonId?: string;
  lessonTitle: string;
  durationMinutes: number;
  priority: 'high' | 'medium' | 'low';
  activityKind: ScheduleActivityKind;
  phaseId: SchedulePhaseId;
  competencyGoal: string;
  practiceActivity: string;
  notes?: string;
  targetWorlds?: WorldId[];
  isAdaptiveSlot?: boolean;
  remediationRank?: 1 | 2 | 3;
}

const STRATEGIC_SEED_SPECS: SeedSpec[] = [
  // ================= 2026-12-29: HARI BEBAS (0 AGENDA) =================

  // ================= 2026-12-30: CORE LEARNING 1 (90 mnt) =================
  {
    planKey: 'prelim-2026-12-30-math-01',
    date: '2026-12-30',
    worldId: 'math',
    topicId: 'math-01',
    lessonId: 'math-01-l2',
    lessonTitle: 'Persamaan & Pertidaksamaan Nilai Mutlak',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Menguasai definisi jarak nilai mutlak dan analisis garis bilangan untuk pertidaksamaan tanpa terjebak pengkuadratan buta.',
    practiceActivity: 'Eksplorasi Lab Garis Bilangan + 3 soal latihan terbimbing math-01.',
    notes: 'Prasyarat langsung untuk math-05 (Kuadratik) pada 2 Jan.',
  },
  {
    planKey: 'prelim-2026-12-30-phys-01',
    date: '2026-12-30',
    worldId: 'physics',
    topicId: 'phys-01',
    lessonId: 'phys-01-l2',
    lessonTitle: 'Kinematika & Grafik Gerak 1D/Parabola',
    durationMinutes: 30,
    priority: 'medium',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Membedakan jarak vs perpindahan saat berbalik arah serta membaca kemiringan & luas grafik v-t.',
    practiceActivity: 'Simulasi Lab Kinematika + 3 soal grafik GLBB/parabola.',
    notes: 'Prasyarat langsung untuk phys-02 (Hukum Newton) pada 2 Jan.',
  },
  {
    planKey: 'prelim-2026-12-30-lang-01',
    date: '2026-12-30',
    worldId: 'language',
    topicId: 'lang-01',
    lessonId: 'lang-01-l2',
    lessonTitle: 'Reading/Understanding Paragraphs & Cohesion',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Mengidentifikasi peran kalimat (topic, contrast, concession, cause-effect) dan rujukan pronomina dalam wacana.',
    practiceActivity: 'Lab Anatomi Paragraf + 4 soal reading berbasis bukti tekstual.',
    notes: 'Prasyarat langsung untuk lang-02 (Main Idea) pada 1 Jan.',
  },

  // ================= 2026-12-31: CORE LEARNING 2 (90 mnt) =================
  {
    planKey: 'prelim-2026-12-31-stat-01',
    date: '2026-12-31',
    worldId: 'stats',
    topicId: 'stat-01',
    lessonId: 'stat-01-l2',
    lessonTitle: 'Pengantar Statistika: Populasi, Sampel & Diagram',
    durationMinutes: 25,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Membedakan parameter populasi vs statistik sampel serta mengonversi frekuensi menjadi sudut derajat pie chart.',
    practiceActivity: 'Lab Pengantar Statistika + 3 soal interpretasi proporsi data.',
    notes: 'Prasyarat untuk stat-02 (1 Jan) dan stat-05 (4 Jan).',
  },
  {
    planKey: 'prelim-2026-12-31-econ-01',
    date: '2026-12-31',
    worldId: 'economics',
    topicId: 'econ-01',
    lessonId: 'econ-01-l2',
    lessonTitle: 'Konsep Ekonomi, Opportunity Cost & Kurva PPF',
    durationMinutes: 35,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Menilai titik efisien, tidak efisien, dan tidak terjangkau pada kurva PPF beserta opportunity cost marjinal.',
    practiceActivity: 'Simulasi Kurva PPF + 3 soal konsep kelangkaan & biaya peluang.',
    notes: 'Prasyarat untuk econ-06 (Permintaan & Penawaran) pada 1 Jan.',
  },
  {
    planKey: 'prelim-2026-12-31-ind-04',
    date: '2026-12-31',
    worldId: 'industrial',
    topicId: 'ind-04',
    lessonId: 'ind-04-l2',
    lessonTitle: 'Ruang Lingkup & Integrasi Sistem Teknik Industri',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Memetakan 5M+E (Man, Machine, Material, Method, Money, Environment) dan masalah optimasi sistem industri.',
    practiceActivity: 'Lab Scope TI + 3 soal kasus efisiensi sistem terintegrasi.',
    notes: 'Prasyarat untuk ind-05 (System Thinking) pada 4 Jan.',
  },

  // ================= 2027-01-01: CORE LEARNING 3 (95 mnt) =================
  {
    planKey: 'prelim-2027-01-01-stat-02',
    date: '2027-01-01',
    worldId: 'stats',
    topicId: 'stat-02',
    lessonId: 'stat-02-l2',
    lessonTitle: 'Tipe Data & Skala Pengukuran (NOIR)',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Menentukan operasi statistik yang sah pada skala Nominal, Ordinal, Interval (nol semu), dan Ratio (nol mutlak).',
    practiceActivity: 'Lab Matriks Skala NOIR + 4 soal klasifikasi variabel & uji sahih.',
    notes: 'Prasyarat stat-01 terpenuhi. Membuka akses ke stat-04 (3 Jan).',
  },
  {
    planKey: 'prelim-2027-01-01-econ-06',
    date: '2027-01-01',
    worldId: 'economics',
    topicId: 'econ-06',
    lessonId: 'econ-06-l2',
    lessonTitle: 'Permintaan, Penawaran & Surplus Pasar',
    durationMinutes: 35,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Menghitung keseimbangan pasar, surplus konsumen/produsen, serta dampak pergeseran kurva vs pergerakan sepanjang kurva.',
    practiceActivity: 'Lab Keseimbangan Pasar + 3 soal numerik ekuilibrium & pajak/subsidi.',
    notes: 'Prasyarat econ-01 terpenuhi. Membuka akses ke econ-09 (4 Jan).',
  },
  {
    planKey: 'prelim-2027-01-01-lang-02',
    date: '2027-01-01',
    worldId: 'language',
    topicId: 'lang-02',
    lessonId: 'lang-02-l2',
    lessonTitle: 'Main Idea of Text/Paragraph (Stated & Implied)',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Membedakan gagasan utama dari detail pendukung atau klaim terlalu sempit/terlalu luas pada teks akademik.',
    practiceActivity: 'Lab Main Idea Extractor + 4 soal reading comprehension.',
    notes: 'Prasyarat lang-01 terpenuhi.',
  },

  // ================= 2027-01-02: CORE LEARNING 4 (95 mnt) =================
  {
    planKey: 'prelim-2027-01-02-math-05',
    date: '2027-01-02',
    worldId: 'math',
    topicId: 'math-05',
    lessonId: 'math-05-l2',
    lessonTitle: 'Persamaan, Fungsi & Pertidaksamaan Kuadrat',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Menggunakan diskriminan, relasi Vieta (x1+x2, x1·x2), titik puncak, dan syarat definit positif/negatif.',
    practiceActivity: 'Lab Grafik Parabola + 4 soal akar dan pertidaksamaan kuadrat.',
    notes: 'Prasyarat math-01 terpenuhi.',
  },
  {
    planKey: 'prelim-2027-01-02-phys-02',
    date: '2027-01-02',
    worldId: 'physics',
    topicId: 'phys-02',
    lessonId: 'phys-02-l2',
    lessonTitle: 'Gaya, Hukum Newton, Gesekan & Bidang Miring',
    durationMinutes: 35,
    priority: 'medium',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Menggambar diagram benda bebas, mengecek ambang gesek statis vs kinetis, dan percepatan sistem bidang miring.',
    practiceActivity: 'Lab Bidang Miring & Gesekan + 3 soal dinamika partikel.',
    notes: 'Prasyarat phys-01 terpenuhi. Membuka akses ke phys-03 (5 Jan).',
  },
  {
    planKey: 'prelim-2027-01-02-lang-07',
    date: '2027-01-02',
    worldId: 'language',
    topicId: 'lang-07',
    lessonId: 'lang-07-l2',
    lessonTitle: '12 Tenses & Time-Anchor Precision',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Menyelaraskan aspek waktu (simple, continuous, perfect, perfect continuous) dengan penanda kronologi kalimat.',
    practiceActivity: 'Lab Matriks 12 Tenses + 4 soal error identification & tense choice.',
  },

  // ================= 2027-01-03: CORE LEARNING 5 (95 mnt) =================
  {
    planKey: 'prelim-2027-01-03-stat-04',
    date: '2027-01-03',
    worldId: 'stats',
    topicId: 'stat-04',
    lessonId: 'stat-04-l2',
    lessonTitle: 'Properti Data Numerik: Kuartil, Variansi & Outlier',
    durationMinutes: 35,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Menerapkan aturan kuartil Guidebook (i(n+1)/4), membedakan s² vs σ², serta mendeteksi pencilan (IQR & Z-score).',
    practiceActivity: 'Lab Distribusi & Boxplot + 4 soal kalkulasi statistika deskriptif.',
    notes: 'Prasyarat stat-02 terpenuhi.',
  },
  {
    planKey: 'prelim-2027-01-03-econ-11',
    date: '2027-01-03',
    worldId: 'economics',
    topicId: 'econ-11',
    lessonId: 'econ-11-l2',
    lessonTitle: 'Pendapatan Nasional (PDB Nominal, Riil & PNB)',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Menghitung PDB pendekatan pengeluaran (C+I+G+NX), PDB deflator, dan selisih pendapatan neto luar negeri.',
    practiceActivity: 'Lab Agregat PDB + 3 soal perhitungan pendapatan nasional.',
  },
  {
    planKey: 'prelim-2027-01-03-ind-01',
    date: '2027-01-03',
    worldId: 'industrial',
    topicId: 'ind-01',
    lessonId: 'ind-01-l2',
    lessonTitle: 'Arsitektur Proses Bisnis CIMOSA',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'learning',
    phaseId: 'core_learning',
    competencyGoal: 'Mengklasifikasikan Manage, Operate, dan Support Process serta mengidentifikasi aliran nilai pelanggan.',
    practiceActivity: 'Lab Klasifikasi Proses CIMOSA + 3 soal studi proses industri.',
  },

  // ================= 2027-01-04: CONSOLIDATION 1 (95 mnt) =================
  {
    planKey: 'prelim-2027-01-04-stat-05',
    date: '2027-01-04',
    worldId: 'stats',
    topicId: 'stat-05',
    lessonId: 'stat-05-l2',
    lessonTitle: 'Kaidah Pencacahan & Peluang Kejadian Majemuk',
    durationMinutes: 25,
    priority: 'high',
    activityKind: 'practice',
    phaseId: 'consolidation',
    competencyGoal: 'Membedakan permutasi/kombinasi serta mengevaluasi peluang gabungan, irisan, dan peluang bersyarat.',
    practiceActivity: 'Lab Ruang Sampel & Batas Fréchet + retrieval 4 soal peluang.',
    notes: 'Konsolidasi dari stat-01 (31 Des).',
  },
  {
    planKey: 'prelim-2027-01-04-econ-09',
    date: '2027-01-04',
    worldId: 'economics',
    topicId: 'econ-09',
    lessonId: 'econ-09-l2',
    lessonTitle: 'Elastisitas Harga, Silang & Pendapatan',
    durationMinutes: 25,
    priority: 'high',
    activityKind: 'practice',
    phaseId: 'consolidation',
    competencyGoal: 'Menghitung koefisien elastisitas titik tengah (midpoint), implikasi penerimaan total (TR), dan klasifikasi barang.',
    practiceActivity: 'Lab Elastisitas & TR + 4 soal aplikasi kurva permintaan.',
    notes: 'Konsolidasi dari econ-06 (1 Jan).',
  },
  {
    planKey: 'prelim-2027-01-04-ind-05',
    date: '2027-01-04',
    worldId: 'industrial',
    topicId: 'ind-05',
    lessonId: 'ind-05-l2',
    lessonTitle: 'System Thinking & Causal Loop Diagram (CLD)',
    durationMinutes: 25,
    priority: 'high',
    activityKind: 'practice',
    phaseId: 'consolidation',
    competencyGoal: 'Menentukan polaritas tautan (+/-) dan mengidentifikasi loop Reinforcing (R) vs Balancing (B) secara tepat.',
    practiceActivity: 'Lab Causal Loop Diagram + 3 soal analisis umpan balik sistem.',
    notes: 'Konsolidasi dari ind-04 (31 Des).',
  },
  {
    planKey: 'prelim-2027-01-04-lang-05',
    date: '2027-01-04',
    worldId: 'language',
    topicId: 'lang-05',
    lessonId: 'lang-05-l2',
    lessonTitle: 'Active and Passive Word (Transitive Traps)',
    durationMinutes: 20,
    priority: 'medium',
    activityKind: 'practice',
    phaseId: 'consolidation',
    competencyGoal: 'Mengubah struktur kalimat aktif-pasif sesuai tense sekaligus menghindari jebakan kata kerja intransitif.',
    practiceActivity: 'Lab Transformasi Voice + 4 soal latihan retrieval.',
  },

  // ================= 2027-01-05: CONSOLIDATION 2 (95 mnt) =================
  {
    planKey: 'prelim-2027-01-05-math-16',
    date: '2027-01-05',
    worldId: 'math',
    topicId: 'math-16',
    lessonId: 'math-16-l2',
    lessonTitle: 'Penalaran Kuantitatif, Persentase & Perbandingan',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'practice',
    phaseId: 'consolidation',
    competencyGoal: 'Menghitung perubahan persentase majemuk, perbandingan berbalik nilai, dan soal kecukupan data secara cepat.',
    practiceActivity: 'Lab Rasio & Campuran + 5 soal kecepatan kuantitatif.',
  },
  {
    planKey: 'prelim-2027-01-05-phys-03',
    date: '2027-01-05',
    worldId: 'physics',
    topicId: 'phys-03',
    lessonId: 'phys-03-l2',
    lessonTitle: 'Usaha, Energi Mekanik & Daya',
    durationMinutes: 30,
    priority: 'medium',
    activityKind: 'practice',
    phaseId: 'consolidation',
    competencyGoal: 'Menerapkan teorema usaha-energi kinetik dan kekekalan energi mekanik pada lintasan licin maupun kasar.',
    practiceActivity: 'Lab Kekekalan Energi + 3 soal latihan lintas konsep phys-01/02.',
    notes: 'Konsolidasi dari phys-02 (2 Jan).',
  },
  {
    planKey: 'prelim-2027-01-05-ind-03',
    date: '2027-01-05',
    worldId: 'industrial',
    topicId: 'ind-03',
    lessonId: 'ind-03-l2',
    lessonTitle: 'Analisis SWOT & Matriks Strategi TOWS',
    durationMinutes: 35,
    priority: 'high',
    activityKind: 'practice',
    phaseId: 'consolidation',
    competencyGoal: 'Memetakan faktor internal (S/W) dan eksternal (O/T) ke kuadran strategi SO, WO, ST, dan WT secara akurat.',
    practiceActivity: 'Lab Matriks TOWS + 4 soal studi kasus strategi bisnis industri.',
  },

  // ================= 2027-01-06: FINAL FULL SIMULATION (150 mnt) =================
  {
    planKey: 'prelim-2027-01-06-mock-exam',
    date: '2027-01-06',
    worldId: 'industrial',
    topicId: 'ind-04',
    lessonTitle: 'Simulasi Preliminary IE ITS 22nd Penuh (80 Soal · 150 Menit)',
    durationMinutes: 150,
    priority: 'high',
    activityKind: 'mock_exam',
    phaseId: 'final_mock',
    targetWorlds: ['math', 'physics', 'stats', 'language', 'economics', 'industrial'],
    competencyGoal: 'Menuntaskan 80 soal sesuai komposisi resmi (Mat 10, Fis 10, Stat 15, Eng 15, PIE 15, PTSI 15) dengan strategi risiko penalti.',
    practiceActivity: 'Buka Arena Mode Resmi Preliminary (150 menit, penalti +3/-1, +5/-3, +7/-5, kosong 0).',
    notes: 'Satu-satunya simulasi penuh terakhir sebelum hari kompetisi 11 Jan 2027.',
  },

  // ================= 2027-01-07: PERFORMANCE ANALYSIS (60 mnt) =================
  {
    planKey: 'prelim-2027-01-07-analysis',
    date: '2027-01-07',
    worldId: 'stats',
    topicId: 'stat-04',
    lessonTitle: 'Analisis Hasil Simulasi Preliminary (Akurasi, Pacing & Error)',
    durationMinutes: 60,
    priority: 'high',
    activityKind: 'analysis',
    phaseId: 'analysis',
    targetWorlds: ['math', 'physics', 'stats', 'language', 'economics', 'industrial'],
    competencyGoal: 'Mengidentifikasi 3 kelemahan terbesar berdasarkan akurasi per bidang, tingkat kesulitan, pacing per soal, dan jenis error.',
    practiceActivity: 'Buka Statistik & Diagnostik untuk membedah ExamAttempt tanggal 6 Jan dan mencatat error berulang.',
    notes: 'Menggunakan data simulasi & latihan aktual tanpa asumsi buatan.',
  },

  // ================= 2027-01-08: TARGETED REMEDIATION (3 SLOT x 30 mnt = 90 mnt) =================
  {
    planKey: 'prelim-2027-01-08-remediation-1',
    date: '2027-01-08',
    worldId: 'stats',
    topicId: 'stat-04',
    lessonTitle: 'Remediasi Prioritas #1 (Otomatis dari Hasil Simulasi)',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'remediation',
    phaseId: 'remediation',
    isAdaptiveSlot: true,
    remediationRank: 1,
    competencyGoal: 'Menutup celah kelemahan peringkat #1 yang terdeteksi dari simulasi Preliminary & riwayat kesalahan aktual.',
    practiceActivity: 'Ulangi micro-lesson konsep inti terkait lalu kerjakan minimal 5 soal terfokus hingga akurasi >= 80%.',
  },
  {
    planKey: 'prelim-2027-01-08-remediation-2',
    date: '2027-01-08',
    worldId: 'economics',
    topicId: 'econ-06',
    lessonTitle: 'Remediasi Prioritas #2 (Otomatis dari Hasil Simulasi)',
    durationMinutes: 30,
    priority: 'high',
    activityKind: 'remediation',
    phaseId: 'remediation',
    isAdaptiveSlot: true,
    remediationRank: 2,
    competencyGoal: 'Menutup celah kelemahan peringkat #2 dengan perbaikan kesalahan konseptual atau pemilihan rumus.',
    practiceActivity: 'Review visualisasi interaktif topik terkait dan latih soal menengah-sulit.',
  },
  {
    planKey: 'prelim-2027-01-08-remediation-3',
    date: '2027-01-08',
    worldId: 'language',
    topicId: 'lang-02',
    lessonTitle: 'Remediasi Prioritas #3 (Otomatis dari Hasil Simulasi)',
    durationMinutes: 30,
    priority: 'medium',
    activityKind: 'remediation',
    phaseId: 'remediation',
    isAdaptiveSlot: true,
    remediationRank: 3,
    competencyGoal: 'Menstabilkan kelemahan peringkat #3 dan memperbaiki ketelitian waktu pengerjaan.',
    practiceActivity: 'Latihan intensif terakhir pada topik peringkat #3 sebelum menurunkan intensitas besok.',
  },

  // ================= 2027-01-09: LIGHT PRACTICE (45 mnt, 15-25 soal) =================
  {
    planKey: 'prelim-2027-01-09-light-practice',
    date: '2027-01-09',
    worldId: 'math',
    topicId: 'math-16',
    lessonTitle: 'Latihan Ringan Terakhir · 20 Soal Campuran 6 Bidang',
    durationMinutes: 45,
    priority: 'medium',
    activityKind: 'light_practice',
    phaseId: 'light_practice',
    targetWorlds: ['math', 'physics', 'stats', 'language', 'economics', 'industrial'],
    competencyGoal: 'Menjaga ketajaman recall, kecepatan baca soal, dan akurasi dalam rentang 15–25 soal tanpa menambah materi baru.',
    practiceActivity: 'Kerjakan 20 soal campuran di Latihan Fokus dengan target <= 1,8 menit/soal.',
  },

  // ================= 2027-01-10: RECOVERY DAY (25 mnt ringan) =================
  {
    planKey: 'prelim-2027-01-10-recovery',
    date: '2027-01-10',
    worldId: 'industrial',
    topicId: 'ind-04',
    lessonTitle: 'Recovery Day · Tinjau Ringkasan Rumus & Catatan Kesalahan',
    durationMinutes: 25,
    priority: 'low',
    activityKind: 'recovery',
    phaseId: 'recovery',
    competencyGoal: 'Meninjau kartu rumus kunci & daftar jebakan umum secara santai tanpa latihan soal berat, lalu istirahat penuh.',
    practiceActivity: 'Baca ringkasan rumus inti 6 bidang (tanpa timer/simulasi) dan siapkan perlengkapan hari kompetisi.',
  },

  // ================= 2027-01-11: COMPETITION DAY =================
  {
    planKey: 'prelim-2027-01-11-competition',
    date: '2027-01-11',
    worldId: 'industrial',
    topicId: 'ind-04',
    lessonTitle: 'Hari Kompetisi · IE ITS 22nd 2027 Preliminary Round',
    durationMinutes: 150,
    priority: 'high',
    activityKind: 'competition',
    phaseId: 'competition',
    targetWorlds: ['math', 'physics', 'stats', 'language', 'economics', 'industrial'],
    competencyGoal: 'Menjalankan Preliminary Round (80 soal / 150 menit) dengan strategi manajemen risiko penalti (-1 / -3 / -5 / 0).',
    practiceActivity: 'Cek kesiapan teknis, aturan skor bertingkat, dan urutan pengerjaan bidang sebelum mulai.',
  },
];

function specToScheduleItem(spec: SeedSpec): ScheduleItem {
  return {
    id: spec.planKey,
    planKey: spec.planKey,
    date: spec.date,
    worldId: spec.worldId,
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    lessonTitle: spec.lessonTitle,
    durationMinutes: spec.durationMinutes,
    priority: spec.priority,
    status: 'pending',
    progressPct: 0,
    notes: spec.notes,
    isUserDefined: false,
    activityKind: spec.activityKind,
    phaseId: spec.phaseId,
    competencyGoal: spec.competencyGoal,
    practiceActivity: spec.practiceActivity,
    targetWorlds: spec.targetWorlds,
    isAdaptiveSlot: spec.isAdaptiveSlot,
    remediationRank: spec.remediationRank,
  };
}

export function buildStrategicPreliminarySchedule(): ScheduleItem[] {
  return STRATEGIC_SEED_SPECS.map(specToScheduleItem);
}

/**
 * Safe one-time migration for persisted states:
 * - Never overwrites user schedules, mastery, attempts, or examAttempts.
 * - Only seeds when no plannerMeta exists AND the schedule is currently empty.
 * - If plannerMeta.seededPlanVersion already matches, intentionally deleted items stay deleted.
 */
export function migrateAcademyStateWithPlanner(state: AcademyState): AcademyState {
  if (state.plannerMeta?.seededPlanVersion === PLANNER_PLAN_VERSION) {
    return state;
  }

  const hasExistingSchedule = Array.isArray(state.schedule) && state.schedule.length > 0;
  if (hasExistingSchedule) {
    return {
      ...state,
      plannerMeta: {
        seededPlanVersion: PLANNER_PLAN_VERSION,
        seededAt: Date.now(),
      },
    };
  }

  return {
    ...state,
    schedule: buildStrategicPreliminarySchedule(),
    plannerMeta: {
      seededPlanVersion: PLANNER_PLAN_VERSION,
      seededAt: Date.now(),
    },
  };
}

/**
 * Explicit user-triggered helper that restores missing strategic plan items
 * without creating duplicates or removing user-defined agendas.
 */
export function mergeMissingDefaultSchedule(existing: ScheduleItem[]): ScheduleItem[] {
  const existingKeys = new Set(
    existing.map((item) => item.planKey ?? item.id)
  );
  const defaults = buildStrategicPreliminarySchedule();
  const additions = defaults.filter(
    (item) => !existingKeys.has(item.planKey ?? item.id)
  );
  if (additions.length === 0) return existing;
  return [...existing, ...additions].sort((a, b) => a.date.localeCompare(b.date));
}

export interface DiagnosedWeakness {
  rank: 1 | 2 | 3;
  worldId: WorldId;
  worldName: string;
  topicId: string;
  topicTitle: string;
  lessonId: string;
  accuracyPct: number;
  questionCount: number;
  prelimQuota: number;
  dominantErrorCategory: ErrorCategory | null;
  reasonSummary: string;
  actionSuggestion: string;
}

export interface PreliminaryWeaknessReport {
  hasSimulationData: boolean;
  latestExamTitle: string | null;
  latestExamCompletedAt: number | null;
  latestExamAccuracy: number | null;
  totalExamAttempts: number;
  weaknesses: DiagnosedWeakness[];
  waitingMessage: string;
}

const ERROR_LABELS: Record<ErrorCategory, string> = {
  conceptual: 'pemahaman konsep',
  formula_selection: 'pemilihan rumus',
  calculation: 'ketelitian hitung',
  interpretation: 'interpretasi soal/grafik',
  procedural: 'langkah prosedural',
  time_management: 'manajemen waktu',
};

/**
 * Dynamically derives up to Top 3 weaknesses strictly from actual ExamAttempt
 * and recorded AttemptRecord / Mastery evidence. Never fabricates weaknesses before
 * a real simulation exists.
 */
export function computeTopPreliminaryWeaknesses(
  state: AcademyState,
  questions: Question[]
): PreliminaryWeaknessReport {
  const sortedExams = [...state.examAttempts].sort((a, b) => b.completedAt - a.completedAt);
  const latestExam: ExamAttempt | undefined =
    sortedExams.find((e) => e.mode === 'mock_exam') ?? sortedExams[0];

  if (!latestExam) {
    return {
      hasSimulationData: false,
      latestExamTitle: null,
      latestExamCompletedAt: null,
      latestExamAccuracy: null,
      totalExamAttempts: 0,
      weaknesses: [],
      waitingMessage:
        'Belum ada hasil simulasi di Arena. Selesaikan simulasi Preliminary 6 Januari terlebih dahulu agar 3 slot remediasi 8 Januari terisi dari kelemahan aktualmu.',
    };
  }

  const quotaMap = new Map<WorldId, number>(
    OFFICIAL_PRELIM_COMPOSITION.map((c) => [c.worldId, c.questionCount])
  );

  // Build question lookup for fast topic-level attribution inside exam
  const qMap = new Map<string, Question>(questions.map((q) => [q.id, q]));

  // Collect per-world and per-topic error statistics from actual exams & attempts
  const worldStats = new Map<
    WorldId,
    { total: number; correct: number; errors: Partial<Record<ErrorCategory, number>> }
  >();

  for (const wId of Object.keys(WORLD_MAP) as WorldId[]) {
    const sb = latestExam.subjectBreakdown[wId];
    worldStats.set(wId, {
      total: sb?.total ?? 0,
      correct: sb?.correct ?? 0,
      errors: {},
    });
  }

  // Attribute actual wrong questions inside latestExam + recent attempts
  const topicPerf = new Map<
    string,
    { worldId: WorldId; total: number; wrong: number; errors: Partial<Record<ErrorCategory, number>> }
  >();

  for (const qId of latestExam.questionIds) {
    const q = qMap.get(qId);
    if (!q) continue;
    const ans = latestExam.answers[qId];
    const matchedAttempt = state.attempts.find(
      (a) => a.questionId === qId && Math.abs(a.timestamp - latestExam.completedAt) < 10_000
    );
    const isCorrect = matchedAttempt
      ? matchedAttempt.correct
      : ans !== undefined && q.correctOptionId !== undefined && String(ans) === q.correctOptionId;

    const entry = topicPerf.get(q.topicId) ?? {
      worldId: q.worldId,
      total: 0,
      wrong: 0,
      errors: {},
    };
    entry.total += 1;
    if (!isCorrect) {
      entry.wrong += 1;
      const cat = matchedAttempt?.errorCategory ?? (ans === undefined ? 'time_management' : q.errorCategoryOnWrong);
      entry.errors[cat] = (entry.errors[cat] ?? 0) + 1;
      const ws = worldStats.get(q.worldId);
      if (ws) {
        ws.errors[cat] = (ws.errors[cat] ?? 0) + 1;
      }
    }
    topicPerf.set(q.topicId, entry);
  }

  // Also enrich with historical practice attempts if latestExam had sparse topic coverage
  for (const att of state.attempts.slice(0, 120)) {
    const entry = topicPerf.get(att.topicId) ?? {
      worldId: att.worldId,
      total: 0,
      wrong: 0,
      errors: {},
    };
    entry.total += 1;
    if (!att.correct) {
      entry.wrong += 1;
      const cat = att.errorCategory ?? 'conceptual';
      entry.errors[cat] = (entry.errors[cat] ?? 0) + 1;
    }
    topicPerf.set(att.topicId, entry);
  }

  // Rank worlds by weakness priority: (1 - accuracy) * examQuotaWeight + wrongCount
  const rankedWorlds = Array.from(worldStats.entries())
    .filter(([, s]) => s.total > 0)
    .map(([worldId, s]) => {
      const acc = s.total > 0 ? s.correct / s.total : 1;
      const quota = quotaMap.get(worldId) ?? 10;
      const wrongCount = s.total - s.correct;
      const impactScore = (1 - acc) * quota + wrongCount * 0.4;
      const dominantError = (Object.entries(s.errors).sort((a, b) => b[1] - a[1])[0]?.[0] ??
        null) as ErrorCategory | null;
      return {
        worldId,
        total: s.total,
        correct: s.correct,
        accuracyPct: Math.round(acc * 100),
        prelimQuota: quota,
        impactScore,
        dominantError,
      };
    })
    .sort((a, b) => b.impactScore - a.impactScore);

  const weaknesses: DiagnosedWeakness[] = [];
  const usedTopicIds = new Set<string>();

  for (let i = 0; i < Math.min(3, rankedWorlds.length); i++) {
    const rw = rankedWorlds[i];
    // Pick worst topic inside this world based on actual mistakes or lowest mastery
    const candidateTopics = ALL_TOPICS.filter((t) => t.worldId === rw.worldId && !usedTopicIds.has(t.id));
    const pickedTopic =
      candidateTopics.sort((a, b) => {
        const pa = topicPerf.get(a.id);
        const pb = topicPerf.get(b.id);
        const wrongA = pa ? pa.wrong / Math.max(1, pa.total) : 0;
        const wrongB = pb ? pb.wrong / Math.max(1, pb.total) : 0;
        if (Math.abs(wrongB - wrongA) > 0.05) return wrongB - wrongA;
        const scoreA = state.mastery[a.id]?.score ?? 0;
        const scoreB = state.mastery[b.id]?.score ?? 0;
        return scoreA - scoreB;
      })[0] ?? candidateTopics[0];

    if (!pickedTopic) continue;
    usedTopicIds.add(pickedTopic.id);

    const dominantErr = rw.dominantError;
    const errText = dominantErr
      ? `Dominan kesalahan pada ${ERROR_LABELS[dominantErr]}.`
      : 'Perlu penguatan kecepatan dan akurasi soal.';

    weaknesses.push({
      rank: (weaknesses.length + 1) as 1 | 2 | 3,
      worldId: rw.worldId,
      worldName: WORLD_MAP[rw.worldId].shortLabel,
      topicId: pickedTopic.id,
      topicTitle: pickedTopic.title,
      lessonId: pickedTopic.lessons[0]?.id ?? '',
      accuracyPct: rw.accuracyPct,
      questionCount: rw.total,
      prelimQuota: rw.prelimQuota,
      dominantErrorCategory: dominantErr,
      reasonSummary: `Akurasi simulasi ${rw.correct}/${rw.total} (${rw.accuracyPct}%) · Bobot ${rw.prelimQuota}/80 soal. ${errText}`,
      actionSuggestion: `Buka topik ${pickedTopic.title}, tinjau visualisasi/rumus inti, lalu kerjakan 5–8 soal di Latihan Fokus.`,
    });
  }

  return {
    hasSimulationData: true,
    latestExamTitle: latestExam.title,
    latestExamCompletedAt: latestExam.completedAt,
    latestExamAccuracy: latestExam.accuracy,
    totalExamAttempts: sortedExams.length,
    weaknesses,
    waitingMessage: '',
  };
}

/**
 * Projects dynamic weakness diagnosis onto adaptive Jan 8 remediation slots at render time
 * without mutating user-edited non-adaptive schedule records.
 */
export function resolveAdaptiveScheduleItem(
  item: ScheduleItem,
  report: PreliminaryWeaknessReport
): ScheduleItem {
  if (!item.isAdaptiveSlot || !item.remediationRank) return item;
  if (!report.hasSimulationData) {
    return {
      ...item,
      lessonTitle: `Slot Remediasi #${item.remediationRank} — Menunggu Hasil Simulasi`,
      competencyGoal: report.waitingMessage,
      practiceActivity: 'Jalankan Simulasi Preliminary (6 Jan) agar slot ini otomatis menargetkan kelemahan aktualmu.',
    };
  }
  const match = report.weaknesses.find((w) => w.rank === item.remediationRank);
  if (!match) return item;

  const topic = getTopicById(match.topicId);
  return {
    ...item,
    worldId: match.worldId,
    topicId: match.topicId,
    lessonId: match.lessonId || topic?.lessons[0]?.id,
    lessonTitle: `Remediasi #${match.rank}: ${match.worldName} — ${match.topicTitle}`,
    competencyGoal: match.reasonSummary,
    practiceActivity: match.actionSuggestion,
  };
}

export interface PlannerMetrics {
  totalSessions: number;
  doneSessions: number;
  inProgressSessions: number;
  totalMinutesPlanned: number;
  masteredTopicsCount: number;
  totalTopicsCount: number;
  dailySeries: Array<{
    date: string;
    shortDate: string;
    phaseLabel: string;
    plannedMinutes: number;
    sessionCount: number;
    doneCount: number;
  }>;
  worldDistribution: Array<{
    worldId: WorldId;
    name: string;
    color: string;
    sessions: number;
    minutes: number;
    prelimQuota: number;
  }>;
}

export function computePlannerMetrics(
  schedule: ScheduleItem[],
  mastery: Record<string, MasteryRecord>
): PlannerMetrics {
  const studyItems = schedule.filter(
    (s) => s.activityKind !== 'competition'
  );
  const doneSessions = studyItems.filter((s) => s.status === 'done').length;
  const inProgressSessions = studyItems.filter((s) => s.status === 'in_progress').length;
  const totalMinutesPlanned = studyItems.reduce((acc, s) => acc + s.durationMinutes, 0);

  const masteryValues = Object.values(mastery);
  const masteredTopicsCount = masteryValues.filter((m) => m.status === 'mastered').length;

  const dailySeries = COMPETITION_TIMELINE_DATES.map((date) => {
    const items = schedule.filter((s) => s.date === date);
    const bp = DAY_BLUEPRINTS[date];
    const phase = bp ? getPhaseMeta(bp.phaseId) : undefined;
    const [, m, d] = date.split('-');
    const shortDate = `${Number(d)}/${Number(m)}`;
    return {
      date,
      shortDate,
      phaseLabel: phase?.shortLabel ?? '',
      plannedMinutes: items.reduce((acc, s) => acc + s.durationMinutes, 0),
      sessionCount: items.length,
      doneCount: items.filter((s) => s.status === 'done').length,
    };
  });

  // Subject distribution focuses on focused learning/practice/remediation sessions
  const worldDistribution = OFFICIAL_PRELIM_COMPOSITION.map((comp) => {
    const wMeta = WORLD_MAP[comp.worldId];
    const focused = schedule.filter(
      (s) =>
        s.worldId === comp.worldId &&
        s.activityKind !== 'mock_exam' &&
        s.activityKind !== 'competition' &&
        s.activityKind !== 'analysis' &&
        s.activityKind !== 'recovery' &&
        s.activityKind !== 'light_practice'
    );
    return {
      worldId: comp.worldId,
      name: wMeta.shortLabel,
      color: wMeta.color,
      sessions: focused.length,
      minutes: focused.reduce((acc, s) => acc + s.durationMinutes, 0),
      prelimQuota: comp.questionCount,
    };
  });

  return {
    totalSessions: studyItems.length,
    doneSessions,
    inProgressSessions,
    totalMinutesPlanned,
    masteredTopicsCount,
    totalTopicsCount: ALL_TOPICS.length,
    dailySeries,
    worldDistribution,
  };
}

/**
 * Lightweight curated recovery-day formulas across all 6 worlds for Jan 10 Recovery Day.
 */
export const RECOVERY_DAY_SUMMARY_CARDS: ReadonlyArray<{
  worldId: WorldId;
  title: string;
  keyRules: string[];
  trapWarning: string;
}> = [
  {
    worldId: 'math',
    title: 'Matematika · Aturan Inti',
    keyRules: [
      'Nilai mutlak: |x - a| < k <=> a - k < x < a + k (hanya jika k > 0).',
      'Kuadratik: x₁ + x₂ = -b/a, x₁·x₂ = c/a; cek syarat definit (a > 0 & D < 0).',
    ],
    trapWarning: 'Jangan langsung mengkuadratkan pertidaksamaan mutlak jika kedua ruas bisa bertanda negatif.',
  },
  {
    worldId: 'physics',
    title: 'Fisika · Mekanika & Usaha-Energi',
    keyRules: [
      'Jarak >= |perpindahan|; cek apakah kecepatan berbalik arah (v(t) = 0).',
      'Cek gesek statis maks (μs·N) sebelum memakai gaya gesek kinetis (μk·N).',
    ],
    trapWarning: 'Gunakan satuan SI konsisten dan pastikan arah komponen gaya pada bidang miring.',
  },
  {
    worldId: 'stats',
    title: 'Statistika · Konvensi Guidebook & Peluang',
    keyRules: [
      'Posisi kuartil Guidebook: i(n+1)/4; pencilan suspect: [Q1 - 1,5 IQR, Q3 + 1,5 IQR].',
      'Variansi sampel membagi (n - 1); skala interval tidak memiliki rasio nol mutlak.',
    ],
    trapWarning: 'Bedakan antara probabilitas bersyarat P(A|B) dan irisan P(A ∩ B).',
  },
  {
    worldId: 'language',
    title: 'Bahasa Inggris · Reading & Grammar Precision',
    keyRules: [
      'Main idea mencakup keseluruhan paragraf, bukan satu contoh/detail sempit.',
      'Kata kerja intransitif (happen, arrive, sleep) tidak bisa diubah ke bentuk pasif.',
    ],
    trapWarning: 'Waspadai distractor ekstrem (always, never, only) yang tidak didukung bukti bacaan.',
  },
  {
    worldId: 'economics',
    title: 'Ilmu Ekonomi (PIE) · Pasar & Makro',
    keyRules: [
      'Titik di bawah kurva PPF = tidak efisien; di luar = belum terjangkau.',
      'PDB pengeluaran: C + I + G + (X - M); nilai tukar deflator = (PDB Nominal / PDB Riil) × 100.',
    ],
    trapWarning: 'Bedakan pergeseran kurva (faktor non-harga) dengan pergerakan di sepanjang kurva (harga).',
  },
  {
    worldId: 'industrial',
    title: 'PTSI · Sistem, Proses & Strategi',
    keyRules: [
      'Causal Loop Diagram: tanda negatif (-) genap => Reinforcing (R); ganjil => Balancing (B).',
      'CIMOSA memisahkan proses Manage (arah), Operate (nilai inti), dan Support (penunjang).',
    ],
    trapWarning: 'Pada matriks TOWS, jangan mencampur faktor internal (S/W) sebagai peluang/ancaman eksternal (O/T).',
  },
];
