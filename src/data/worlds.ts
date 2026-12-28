import type { AchievementDef, WorldId, WorldMeta } from '../types/academy';

export const WORLDS: WorldMeta[] = [
  {
    id: 'math',
    name: 'Mathematical World',
    subjectId: 'matematika',
    shortLabel: 'Matematika',
    tagline: 'Fondasi logika, kalkulus, dan optimasi kuantitatif',
    description:
      '16 topik inti mulai dari aljabar nilai mutlak, matriks, limit, turunan, integral, hingga program linier dan penalaran kuantitatif.',
    color: '#1D4ED8',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-700',
    accentBorder: 'border-blue-200',
    topicCount: 16,
    visualCharacter: 'Geometris, presisi, koordinat & manipulasi kurva',
  },
  {
    id: 'physics',
    name: 'Physical World',
    subjectId: 'fisika',
    shortLabel: 'Fisika',
    tagline: 'Eksperimen mekanika, fluida, gelombang, dan listrik',
    description:
      '10 topik fisika berbasis simulasi gaya, kinematika, energi, dinamika rotasi, kalor, rangkaian listrik, hingga induksi elektromagnetik.',
    color: '#0F766E',
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-700',
    accentBorder: 'border-teal-200',
    topicCount: 10,
    visualCharacter: 'Eksperimental, diagram vektor & simulasi hukum alam',
  },
  {
    id: 'stats',
    name: 'Statistical World',
    subjectId: 'statistika',
    shortLabel: 'Statistika',
    tagline: 'Analisis data, peluang majemuk, dan distribusi',
    description:
      '6 topik statistika dari skala pengukuran, metode sampling, properti numerik (histogram/box plot), hingga distribusi binomial dan normal.',
    color: '#6D28D9',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-700',
    accentBorder: 'border-violet-200',
    topicCount: 6,
    visualCharacter: 'Eksplorasi data, grafik distribusi & probabilitas',
  },
  {
    id: 'language',
    name: 'Language World',
    subjectId: 'bahasa-inggris',
    shortLabel: 'Bahasa Inggris',
    tagline: 'Pemahaman bacaan, tata bahasa, dan konteks wacana',
    description:
      '9 topik pemahaman bahasa Inggris akademik dengan anotasi paragraf, peta ide utama, spektrum nada penulis, timeline tenses, dan struktur kalimat.',
    color: '#15803D',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    accentBorder: 'border-emerald-200',
    topicCount: 9,
    visualCharacter: 'Anotasi wacana, timeline waktu & peta relasi makna',
  },
  {
    id: 'economics',
    name: 'Economic World',
    subjectId: 'ekonomi',
    shortLabel: 'Ilmu Ekonomi',
    tagline: 'Keseimbangan pasar, elastisitas, dan makroekonomi',
    description:
      '11 topik pengantar ilmu ekonomi meliputi PPF, permintaan-penawaran, elastisitas, struktur biaya, struktur pasar, inflasi, kebijakan moneter-fiskal, dan GDP.',
    color: '#B45309',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200',
    topicCount: 11,
    visualCharacter: 'Kurva ekuilibrium, aliran sirkular & indikator makro',
  },
  {
    id: 'industrial',
    name: 'Industrial World',
    subjectId: 'ptsi',
    shortLabel: 'PTSI',
    tagline: 'Sistem industri, proses bisnis, dan rekayasa kerja',
    description:
      '13 topik Pengantar Teknik Sistem dan Industri: CIMOSA, tokoh TSI, SWOT-TOWS, system thinking, time study, BMC, dimensi kualitas, QFD, dan ERP.',
    color: '#334155',
    accentBg: 'bg-slate-100',
    accentText: 'text-slate-700',
    accentBorder: 'border-slate-300',
    topicCount: 13,
    visualCharacter: 'Diagram proses, causal loop, matriks & arsitektur sistem',
  },
];

export const WORLD_MAP: Record<WorldId, WorldMeta> = WORLDS.reduce(
  (acc, w) => {
    acc[w.id] = w;
    return acc;
  },
  {} as Record<WorldId, WorldMeta>
);

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_lesson',
    title: 'Langkah Pertama',
    description: 'Menyelesaikan micro-lesson pertama di dunia mana pun.',
    criteria: '1 lesson selesai',
  },
  {
    id: 'ten_questions',
    title: 'Pemecah Masalah',
    description: 'Menjawab minimal 10 soal latihan atau evaluasi.',
    criteria: '10 soal dikerjakan',
  },
  {
    id: 'first_mastery',
    title: 'Penguasaan Perdana',
    description: 'Mencapai status Dikuasai (Mastered) pada satu topik.',
    criteria: '1 topik mastered',
  },
  {
    id: 'explorer_six',
    title: 'Penjelajah Enam Dunia',
    description: 'Mencoba minimal satu topik di keenam dunia pembelajaran.',
    criteria: '6 dunia disentuh',
  },
  {
    id: 'mock_finisher',
    title: 'Uji Mental Ujian',
    description: 'Menyelesaikan satu sesi Mock Examination penuh di Competitive Arena.',
    criteria: '1 mock exam selesai',
  },
  {
    id: 'streak_3',
    title: 'Ritme Konsisten',
    description: 'Belajar aktif selama 3 hari berturut-turut.',
    criteria: 'Streak 3 hari',
  },
];
