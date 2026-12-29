import type { SourceReference, Topic } from '../types/academy';

const SRC_STAT_01: SourceReference = {
  documentName: 'Guidebook IE 101 22nd Edition',
  page: 'hlm. 15 & hlm. 116–120',
  section: 'Statistika A: Pengantar Statistika',
  sectionId: 'stat-01',
  note: 'Seluruh definisi, ciri, klasifikasi deskriptif/inferensial, serta contoh grafik diverifikasi terhadap modul Statistika 1 guidebook.',
};

const SRC_STAT_02: SourceReference = {
  documentName: 'Guidebook IE 101 22nd Edition',
  page: 'hlm. 15 & hlm. 120–123',
  section: 'Statistika B: Data & Skala Pengukuran',
  sectionId: 'stat-02',
  note: 'Klasifikasi data 3 tinjauan (sifat, cara perolehan, waktu) serta 4 skala pengukuran (nominal, ordinal, interval, rasio) sesuai guidebook.',
};

const SRC_STAT_03: SourceReference = {
  documentName: 'Guidebook IE 101 22nd Edition',
  page: 'hlm. 15 & hlm. 123–129',
  section: 'Statistika C: Metode Sampling',
  sectionId: 'stat-03',
  note: 'Mencakup probability sampling (SRS, stratified, systematic, cluster), non-probability sampling (quota, convenience, purposive, saturation, snowball), dan 4 kesalahan survei.',
};

const SRC_STAT_04: SourceReference = {
  documentName: 'Guidebook IE 101 22nd Edition',
  page: 'hlm. 15 & hlm. 129–139',
  section: 'Statistika D: Properti Data Numerik',
  sectionId: 'stat-04',
  note: 'Memuat mean/median/modus tunggal & kelompok, konvensi kuartil guidebook pos=i(n+1)/4, variansi s² vs σ², empirical rule, skewness, Z-score, dan pagar box plot.',
};

const SRC_STAT_05: SourceReference = {
  documentName: 'Guidebook IE 101 22nd Edition',
  page: 'hlm. 15 & hlm. 139–144',
  section: 'Statistika E: Ruang Sampel dan Peluang Kejadian Majemuk',
  sectionId: 'stat-05',
  note: 'Visualisasi ruang sampel, metode pencacahan (multiplikasi, permutasi, kombinasi), tabel kontingensi, aturan aditif, peluang bersyarat, dan multiplikatif.',
};

const SRC_STAT_06: SourceReference = {
  documentName: 'Guidebook IE 101 22nd Edition',
  page: 'hlm. 15 & hlm. 144–156',
  section: 'Statistika F: Distribusi Probabilitas',
  sectionId: 'stat-06',
  note: '7 distribusi diskrit dan 6 distribusi kontinu termasuk Tabel Z beserta contoh kasus industri di guidebook; pengayaan Gamma, Beta, Weibull ditandai jelas sebagai enrichment.',
};

export const STATS_TOPICS: Topic[] = [
  // ==================== 1. Pengantar Statistika ====================
  {
    id: 'stat-01',
    worldId: 'stats',
    order: 1,
    title: 'Pengantar Statistika',
    englishTerm: 'Introduction to Statistics',
    unitName: 'Unit 1: Fondasi & Akuisisi Data',
    unitOrder: 1,
    summary:
      'Membedakan statistik vs statistika, tiga ciri utama statistika, klasifikasi deskriptif vs inferensial, serta pemilihan Histogram, Pie Chart, dan Line Chart.',
    whyItMatters:
      'Di Teknik Sistem dan Industri, statistika menggerakkan Statistical Quality Control (SQC), peramalan permintaan (Demand Forecasting), dan perancangan eksperimen.',
    estimatedMinutes: 35,
    vizType: 'stat_intro',
    vizTitle: 'Workbench Deskriptif & Inferensial',
    vizCaption:
      'Bandingkan Histogram (batang berimpit untuk data kontinu), Pie Chart (sudut juring 360°), Line Chart (tren waktu), serta simulasi estimasi & uji hipotesis.',
    keyConcepts: [
      'Statistik (ukuran ringkasan numerik sampel) vs Statistika (ilmu metode perencanaan hingga interpretasi data)',
      'Tiga ciri statistika: bekerja dengan angka, bersifat objektif, dan bersifat universal',
      'Deskriptif (meringkas data diamati) vs Inferensial (estimasi & uji hipotesis populasi)',
      'Histogram berimpit tanpa celah untuk kontinu vs Bar/Pie untuk kategori vs Line Chart untuk time-series',
    ],
    subtopics: [
      {
        id: 's01-s1',
        title: 'Statistik vs Statistika & Aplikasi TSI',
        description: 'Memahami definisi, tiga ciri utama, dan manfaat pada SQC, forecasting, serta eksperimen.',
        competency: 'Konsep Dasar Statistika',
      },
      {
        id: 's01-s2',
        title: 'Statistika Deskriptif & Trio Grafik',
        description: 'Menafsirkan dan memilih Histogram, Pie Chart, dan Line Chart secara tepat.',
        competency: 'Visualisasi Deskriptif',
      },
      {
        id: 's01-s3',
        title: 'Statistika Inferensial: Estimasi & Uji Hipotesis',
        description: 'Menarik kesimpulan tentang populasi menggunakan estimasi selang dan pengujian klaim.',
        competency: 'Logika Inferensial',
      },
    ],
    keyFormulas: [
      { label: 'Sudut Juring Pie Chart', latex: '\\theta_i = \\frac{f_i}{n} \\times 360^\\circ' },
      { label: 'Proporsi Kategori', latex: 'p_i = \\frac{f_i}{n} \\times 100\\%' },
      { label: 'Frekuensi Relatif Histogram', latex: 'f_{\\text{rel}} = \\frac{f_i}{n}' },
    ],
    workedExample: {
      title: 'Konversi Cacat Produksi Sekrup ke Sudut Pie Chart',
      problem:
        'Dari 200 unit komponen sekrup cacat di pabrik, ditemukan 90 goresan, 70 penyok, dan 40 warna pudar. Hitung persentase dan sudut juring masing-masing kategori.',
      steps: [
        {
          label: 'Hitung proporsi dan persentase',
          explanation: 'Bagi tiap frekuensi kategori dengan total n = 200.',
          math: '90/200 = 45\\%,\\; 70/200 = 35\\%,\\; 40/200 = 20\\%',
        },
        {
          label: 'Konversi ke derajat lingkaran (360°)',
          explanation: 'Kalikan proporsi dengan 360° agar luas juring sebanding dengan proporsi.',
          math: '\\theta_{\\text{gores}} = 0{,}45 \\times 360^\\circ = 162^\\circ,\\; 126^\\circ,\\; 72^\\circ',
        },
      ],
      conclusion: 'Cacat dominan adalah goresan (45% atau 162°), total sudut = 162° + 126° + 72° = 360°.',
    },
    prerequisites: [],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: SRC_STAT_01,
    lessons: [
      {
        id: 'stat-01-l1',
        topicId: 'stat-01',
        subtopicId: 's01-s1',
        order: 1,
        title: 'Statistik vs Statistika & Peran di Teknik Industri',
        kind: 'concept',
        durationMinutes: 10,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan statistik sebagai ukuran ringkasan sampel dan statistika sebagai disiplin metodologi.',
          'Mengidentifikasi tiga ciri utama statistika dan manfaatnya di Teknik Sistem dan Industri.',
        ],
        intro:
          'Saat mengelola produksi susu atau lini manufaktur, Anda tidak menebak keputusan. Statistik memberi angka ringkasannya (misal rata-rata 84,5 atau cacat 1,2%), sedangkan statistika adalah ilmunya.',
        exploration: [
          {
            heading: 'Statistik vs Statistika',
            body: 'Statistik adalah ukuran numerik atau kumpulan angka ringkasan karakteristik sampel pengamatan (Triola, 2022). Statistika adalah ilmu yang mempelajari perencanaan studi, pengumpulan, penyusunan, peringkasan, penyajian, analisis, dan interpretasi data guna mendukung keputusan dalam ketidakpastian (Montgomery & Runger, 2021).',
          },
          {
            heading: 'Ciri dan Aplikasi Industri',
            body: 'Statistika bekerja dengan angka (kuantitatif maupun kuantifikasi data kualitatif), objektif sesuai fakta, dan universal di berbagai disiplin.',
            bullets: [
              'Statistical Quality Control (SQC): memantau proporsi produk cacat harian.',
              'Demand Forecasting: meramalkan permintaan untuk perencanaan produksi dan inventori.',
              'Perancangan Eksperimen: mengoptimalkan parameter performa sistem industri.',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Proporsi Cacat Sampel', latex: '\\hat{p} = \\frac{x_{\\text{cacat}}}{n}' },
        ],
        workedExample: {
          title: 'Membedakan Statistik, Statistika, dan Tujuan Studi',
          problem:
            'Sebuah pabrik mencatat 1,2% kemasan cacat dari 500 sampel harian lalu merancang peta kendali proses. Manakah yang termasuk statistik dan mana yang termasuk statistika?',
          steps: [
            {
              label: 'Identifikasi angka ringkasan',
              explanation: 'Nilai 1,2% menggambarkan karakteristik sampel 500 kemasan.',
              math: '\\hat{p} = 1{,}2\\% \\text{ (statistik sampel)}',
            },
            {
              label: 'Identifikasi metodologi pengumpulan & analisis',
              explanation: 'Perancangan pengambilan sampel, pembuatan peta kendali, dan penarikan keputusan perbaikan mutu adalah proses statistika.',
            },
          ],
          conclusion: '1,2% adalah statistik; sistem pengendalian mutu untuk keputusan adalah praktik statistika.',
        },
        vizType: 'stat_intro',
        vizMode: 'charts',
        questionIds: ['qs-01-1', 'qs-01-2'],
        xpReward: 25,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_01,
      },
      {
        id: 'stat-01-l2',
        topicId: 'stat-01',
        subtopicId: 's01-s2',
        order: 2,
        title: 'Statistika Deskriptif: Histogram, Pie Chart & Line Chart',
        kind: 'exploration',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Menjelaskan tujuan statistika deskriptif tanpa generalisasi melampaui data yang diamati.',
          'Membedakan fungsi Histogram (kontinu, batang berimpit), Pie Chart (proporsi 360°), dan Line Chart (time-series).',
        ],
        intro:
          'Statistika deskriptif merangkum dan menyajikan data secara informatif tanpa menyimpulkan melampaui kelompok yang diamati. Pemilihan grafiknya bergantung langsung pada sifat data.',
        exploration: [
          {
            heading: 'Histogram vs Pie Chart vs Line Chart',
            body: 'Jangan gunakan grafik secara sembarangan—setiap visualisasi memiliki struktur sumbu dan makna matematis tersendiri:',
            bullets: [
              'Histogram: batang vertikal saling berimpit TANPA celah untuk frekuensi data kuantitatif kontinu per kelas interval (misal berat bersih gula 196–206 g).',
              'Pie Chart: lingkaran penuh (360° / 100%) terbagi atas juring yang luasnya sebanding dengan persentase kategori.',
              'Line Chart: menghubungkan titik pengamatan secara berurutan untuk memperlihatkan tren atau fluktuasi antarperiode waktu (time-series).',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Sudut Juring Kategori', latex: '\\theta_i = \\frac{f_i}{N} \\times 360^\\circ' },
        ],
        workedExample: {
          title: 'Membaca Histogram Berat Bersih Kemasan Gula',
          problem:
            'Dari n = 100 kemasan gula pada interval 196–198 (12), 198–200 (25), 200–202 (35), 202–204 (22), dan 204–206 (6), mengapa batang digambar berimpit dan di mana kelas mayoritas?',
          steps: [
            {
              label: 'Analisis sifat kontinu',
              explanation: 'Berat (gram) merupakan data kuantitatif kontinu sehingga batas atas satu kelas bersambung dengan batas bawah kelas berikutnya tanpa celah.',
            },
            {
              label: 'Identifikasi kelas modus',
              explanation: 'Frekuensi tertinggi berada pada interval 200–202 gram sebesar 35 unit (35%).',
            },
          ],
          conclusion: 'Batang berimpit menandai skala kontinu; mayoritas kemasan (35%) ada di 200–202 g.',
        },
        vizType: 'stat_intro',
        vizMode: 'charts',
        questionIds: ['qs-01-3', 'qs-01-4', 'qs-01-5', 'qs-01-6'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_01,
      },
      {
        id: 'stat-01-l3',
        topicId: 'stat-01',
        subtopicId: 's01-s3',
        order: 3,
        title: 'Statistika Inferensial: Estimasi, Uji Hipotesis & Checkpoint',
        kind: 'checkpoint',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan generalisasi populasi pada statistika inferensial dengan deskripsi sampel semata.',
          'Membedakan metode Estimasi (menaksir parameter populasi) dan Uji Hipotesis (menguji klaim parameter).',
        ],
        intro:
          'Karena mengamati seluruh populasi sering tidak mungkin, statistika inferensial memakai teori probabilitas untuk menaksir parameter (Estimasi) atau menguji klaim (Uji Hipotesis) dari data sampel.',
        exploration: [
          {
            heading: 'Estimasi vs Uji Hipotesis',
            body: 'Keduanya merupakan cabang utama statistika inferensial dengan peran keputusan yang berbeda:',
            bullets: [
              'Estimasi: menaksir parameter populasi yang tidak diketahui, misalnya selang rata-rata berat bersih 199,5–200,5 g dari 100 sampel.',
              'Uji Hipotesis: prosedur menerima atau menolak suatu klaim tentang populasi, misalnya klaim rata-rata daya tahan baterai baru ≥ 12 jam.',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Bentuk Selang Estimasi Rata-rata', latex: '\\bar{x} - E \\le \\mu \\le \\bar{x} + E' },
        ],
        workedExample: {
          title: 'Klasifikasi Kasus Deskriptif vs Estimasi vs Uji Hipotesis',
          problem:
            'Tim QA memeriksa 100 kemasan dan melaporkan: (A) rata-rata sampel 200,0 g; (B) taksiran rata-rata seluruh produksi 199,5–200,5 g; (C) menolak klaim bahwa rata-rata < 198 g. Klasifikasikan ketiganya.',
          steps: [
            { label: 'Pernyataan (A)', explanation: 'Hanya merangkum 100 kemasan yang diamati tanpa generalisasi → Statistika Deskriptif.' },
            { label: 'Pernyataan (B)', explanation: 'Menaksir rentang nilai parameter μ seluruh populasi → Inferensial (Estimasi).' },
            { label: 'Pernyataan (C)', explanation: 'Menguji dan memutus klaim tentang parameter populasi → Inferensial (Uji Hipotesis).' },
          ],
          conclusion: '(A) Deskriptif, (B) Estimasi inferensial, (C) Uji hipotesis inferensial.',
        },
        vizType: 'stat_intro',
        vizMode: 'inference',
        questionIds: ['qs-01-7', 'qs-01-8', 'qs-01-9', 'qs-01-10'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_01,
      },
    ],
  },

  // ==================== 2. Tipe Data dan Skala Pengukuran ====================
  {
    id: 'stat-02',
    worldId: 'stats',
    order: 2,
    title: 'Tipe Data dan Skala Pengukuran',
    englishTerm: 'Data Types & Measurement Scales',
    unitName: 'Unit 1: Fondasi & Akuisisi Data',
    unitOrder: 1,
    summary:
      'Transformasi fakta mentah menjadi keputusan, tiga tinjauan klasifikasi data, serta empat skala pengukuran (Nominal, Ordinal, Interval, Rasio) dan metode statistik yang sah.',
    whyItMatters:
      'Menggunakan rata-rata pada kode nominal atau menghitung rasio "2 kali lebih panas" pada suhu °C menghasilkan kesimpulan ilmiah yang keliru.',
    estimatedMinutes: 38,
    vizType: 'stat_data_scale',
    vizTitle: 'Matriks Tipe Data & Uji Skala Pengukuran',
    vizCaption:
      'Uji suatu variabel berdasarkan sifat, cara perolehan, waktu pengumpulan, keberadaan jarak konstan, serta titik nol mutlak untuk melihat statistik yang valid.',
    keyConcepts: [
      'Alur data: Fakta Mentah → Pengolahan Data → Informasi & Keputusan',
      '3 tinjauan: Sifat (Kuantitatif Diskrit/Kontinu vs Kualitatif), Perolehan (Primer vs Sekunder), Waktu (Cross-Sectional vs Time-Series)',
      '4 skala: Nominal (Mode), Ordinal (Mode, Median), Interval (Mode, Median, Mean; tanpa 0 mutlak), Rasio (semua + perbandingan kali; ada 0 mutlak)',
    ],
    subtopics: [
      {
        id: 's02-s1',
        title: 'Definisi Data & Tiga Tinjauan Klasifikasi',
        description: 'Memetakan data ke dimensi sifat, sumber perolehan, dan dimensi waktu.',
        competency: 'Taksonomi Data',
      },
      {
        id: 's02-s2',
        title: 'Empat Skala Pengukuran & Sifat Matematisnya',
        description: 'Membedakan kategori, peringkat, jarak konstan, dan nol mutlak pada Nominal hingga Rasio.',
        competency: 'Skala Pengukuran',
      },
      {
        id: 's02-s3',
        title: 'Audit Statistik Sah per Skala',
        description: 'Memvalidasi apakah Mean, Median, Modus, atau rasio perkalian sah digunakan.',
        competency: 'Validitas Statistik Skala',
      },
    ],
    keyFormulas: [
      { label: 'Hierarki Operasi Skala', latex: '\\text{Nominal } (=) \\subset \\text{Ordinal } (<) \\subset \\text{Interval } (-) \\subset \\text{Rasio } (\\div)' },
      { label: 'Uji Rasio Nol Mutlak', latex: '\\frac{x_2}{x_1} \\text{ bermakna} \\iff \\text{titik } 0 \\text{ menyatakan ketiadaan kuantitas}' },
    ],
    workedExample: {
      title: 'Mengklasifikasikan Variabel Survey Produksi & Kualitas',
      problem:
        'Seorang peneliti mengambil langsung nilai suhu ruang produksi 30 °C dan tingkat kepuasan operator (1–5) pada bulan Januari 2026. Tentukan klasifikasi data dan skala pengukurannya.',
      steps: [
        {
          label: 'Tinjau cara perolehan dan waktu',
          explanation: 'Diambil langsung peneliti (Primer) pada satu periode waktu Januari 2026 (Cross-Sectional).',
        },
        {
          label: 'Tentukan skala suhu (°C)',
          explanation: 'Suhu °C memiliki selisih konstan (selisih 20° ke 30° sama dengan 30° ke 40°), namun 0 °C bukan ketiadaan energi panas → Interval.',
        },
        {
          label: 'Tentukan skala kepuasan (1–5)',
          explanation: 'Menunjukkan jenjang urutan (5 lebih puas daripada 3), tetapi selisih antarangka belum tentu sama → Ordinal.',
        },
      ],
      conclusion: 'Keduanya Primer Cross-Sectional; suhu °C berskala Interval, skor kepuasan berskala Ordinal.',
    },
    prerequisites: ['stat-01'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: SRC_STAT_02,
    lessons: [
      {
        id: 'stat-02-l1',
        topicId: 'stat-02',
        subtopicId: 's02-s1',
        order: 1,
        title: 'Tiga Tinjauan Klasifikasi Data: Sifat, Perolehan & Waktu',
        kind: 'concept',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Memahami transformasi fakta mentah → pengolahan data → informasi & keputusan.',
          'Mengklasifikasikan variabel menurut sifat (diskrit/kontinu/kualitatif), perolehan (primer/sekunder), dan waktu (cross-sectional/time-series).',
        ],
        intro:
          'Data mentah berupa angka, huruf, atau simbol belum dapat menjelaskan apa pun sebelum diolah secara sistematis. Langkah pertama pengolahan adalah mengenali jenis datanya.',
        exploration: [
          {
            heading: 'Tinjauan 1: Sifat (Kuantitatif vs Kualitatif)',
            body: 'Data kualitatif menyatakan label/atribut (jenis kelamin, jenis cacat permukaan). Data kuantitatif berbentuk angka ukuran/jumlah, terbagi atas Diskrit (hasil mencacah bulat, misal jumlah penduduk) dan Kontinu (hasil mengukur pada rentang, misal volume produksi dalam ton).',
          },
          {
            heading: 'Tinjauan 2 & 3: Perolehan & Waktu',
            body: 'Primer dikumpulkan langsung oleh peneliti; Sekunder berasal dari publikasi pihak lain (misal BPS). Cross-Sectional dikumpulkan pada satu titik waktu (nilai 25 SMA di Surabaya semester ganjil), sedangkan Time-Series dikumpulkan berurutan melintasi beberapa periode (kurs IDR/USD bulanan 2025).',
          },
        ],
        keyFormulas: [
          { label: 'Struktur Kuantitatif', latex: '\\text{Diskrit } \\in \\mathbb{Z}_{\\ge 0},\\quad \\text{Kontinu } \\in \\mathbb{R}' },
        ],
        workedExample: {
          title: 'Membedakan Diskrit, Kontinu, Primer, dan Time-Series',
          problem:
            'Klasifikasikan: "Catatan jumlah botol cacat harian selama 30 hari berurutan yang diunduh dari arsip laporan QA pabrik."',
          steps: [
            { label: 'Sifat', explanation: 'Jumlah botol cacat diperoleh dari pencacahan bilangan bulat → Kuantitatif Diskrit.' },
            { label: 'Perolehan & Waktu', explanation: 'Diunduh dari arsip laporan yang sudah dihimpun pihak QA (Sekunder) dan dicatat berurutan per hari selama 30 hari (Time-Series).' },
          ],
          conclusion: 'Kuantitatif Diskrit · Sekunder · Time-Series.',
        },
        vizType: 'stat_data_scale',
        vizMode: 'matrix',
        questionIds: ['qs-02-1', 'qs-02-2', 'qs-02-3'],
        xpReward: 25,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_02,
      },
      {
        id: 'stat-02-l2',
        topicId: 'stat-02',
        subtopicId: 's02-s2',
        order: 2,
        title: 'Empat Skala Pengukuran: Nominal, Ordinal, Interval, Rasio',
        kind: 'reasoning',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Menjelaskan syarat pembeda tiap tingkat skala: label, urutan, range konstan, dan 0 mutlak.',
          'Mengidentifikasi metode pemusatan yang diperbolehkan menurut tabel Groebner/Misbach di guidebook.',
        ],
        intro:
          'Tidak semua angka bisa dijumlahkan atau dibagi! Tingkat pengukuran menentukan operasi matematika mana yang sah secara statistik.',
        exploration: [
          {
            heading: 'Tabel Skala Pengukuran & Statistik Sah',
            body: 'Semakin tinggi tingkat skala, semakin banyak sifat matematis yang dimiliki:',
            bullets: [
              'Nominal: hanya membedakan jenis (status kawin, jenis kelamin, nama bulan). Statistik: Mode.',
              'Ordinal: dapat diurutkan berjenjang, jarak antarjenjang tidak terukur konstan (kepuasan, ranking, ukuran baju S/M/L). Statistik: Mode, Median.',
              'Interval: jarak (range) konstan, TIDAK punya 0 mutlak (suhu °C, skor IQ, skor TOEFL). Statistik: Mode, Median, Mean.',
              'Rasio: jarak konstan DAN memiliki 0 mutlak (berat badan, tinggi badan, nilai, penjualan). Statistik: Mode, Median, Mean (+ rasio perbandingan kali).',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Uji Interval vs Rasio', latex: 'x = 0 \\text{ berarti ketiadaan total} \\implies \\text{Rasio}' },
        ],
        workedExample: {
          title: 'Mengapa Suhu 40 °C Bukan "Dua Kali Lebih Panas" dari 20 °C?',
          problem: 'Buktikan mengapa suhu Celsius termasuk skala Interval, bukan Rasio.',
          steps: [
            { label: 'Periksa titik nol', explanation: 'Suhu 0 °C adalah titik beku air konvensi, bukan ketiadaan panas (0 K = −273,15 °C).' },
            { label: 'Uji perbandingan', explanation: '20 °C = 293,15 K dan 40 °C = 313,15 K; rasionya 1,068, bukan 2.' },
          ],
          conclusion: 'Selisih °C bermakna konstan (40−20 = 20°), tetapi rasionya tidak → Skala Interval.',
        },
        vizType: 'stat_data_scale',
        vizMode: 'scale_rules',
        questionIds: ['qs-02-4', 'qs-02-5', 'qs-02-6', 'qs-02-7'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_02,
      },
      {
        id: 'stat-02-l3',
        topicId: 'stat-02',
        subtopicId: 's02-s3',
        order: 3,
        title: 'Diagnosis Kesesuaian Metode Statistik & Checkpoint',
        kind: 'checkpoint',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Menolak perhitungan Mean pada kode nominal/ordinal dan menemukan ukuran yang tepat.',
          'Menentukan klasifikasi lengkap variabel kasus industri dan riset.',
        ],
        intro:
          'Dalam analitik bisnis maupun industri, kesalahan paling umum adalah menghitung rata-rata dari angka kode kategori atau peringkat Likert tanpa menguji skalanya.',
        exploration: [
          {
            heading: 'Prinsip Pemilihan Ukuran Statistik',
            body: 'Data nominal hanya sah dihitung modusnya (frekuensi terbanyak). Data ordinal dapat memakai modus dan median, sedangkan Mean baru bermakna penuh pada data Interval dan Rasio.',
          },
        ],
        keyFormulas: [
          { label: 'Validitas Pemusatan', latex: '\\text{Nominal} \\to \\text{Mode},\\; \\text{Ordinal} \\to \\text{Mode/Median},\\; \\text{Interval/Rasio} \\to \\text{Mean}' },
        ],
        workedExample: {
          title: 'Audit Pengolahan Kode Shift Kerja',
          problem:
            'Shift produksi dikodekan 1 = Pagi, 2 = Siang, 3 = Malam. Seorang analis menghitung rata-rata = 2,15 dan menyimpulkan rata-rata shift "lebih dari Siang". Evaluasi pernyataan ini.',
          steps: [
            { label: 'Identifikasi skala kode', explanation: 'Angka 1, 2, 3 hanya merupakan label kategori shift tanpa urutan kuantitatif → Skala Nominal.' },
            { label: 'Evaluasi statistik yang tepat', explanation: 'Mean tidak bermakna pada skala nominal. Laporkan Mode atau persentase frekuensi per shift.' },
          ],
          conclusion: 'Penggunaan Mean keliru secara skala; gunakan Mode/distribusi proporsi kategori.',
        },
        vizType: 'stat_data_scale',
        vizMode: 'diagnostic',
        questionIds: ['qs-02-8', 'qs-02-9', 'qs-02-10'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_02,
      },
    ],
  },

  // ==================== 3. Metode Sampling ====================
  {
    id: 'stat-03',
    worldId: 'stats',
    order: 3,
    title: 'Metode Sampling',
    englishTerm: 'Sampling Methods & Survey Errors',
    unitName: 'Unit 1: Fondasi & Akuisisi Data',
    unitOrder: 1,
    summary:
      'Istilah dasar sampling, empat metode probability sampling (SRS, Stratified, Systematic, Cluster), lima metode non-probability sampling, dan empat sumber kesalahan survei.',
    whyItMatters:
      'Pengujian mutu tidak boleh menghancurkan seluruh batch produksi; metode sampling yang tepat menjaga representativitas sekaligus menekan biaya inspeksi.',
    estimatedMinutes: 45,
    vizType: 'stat_sampling',
    vizTitle: 'Simulator Sampling & Kalkulator Alokasi Strata',
    vizCaption:
      'Jalankan penarikan sampel acak ber-seed (SRS, Systematic, Stratified, Cluster), hitung n_h proporsional, serta amati dampak bias cakupan frame survei.',
    keyConcepts: [
      'Populasi (parameter) vs Sampel (statistik) & keunggulan sampling dibanding sensus',
      'Probability sampling: Simple Random, Stratified n_h=(N_h/N)×n, Systematic (k=N/n), Cluster',
      'Perbedaan krusial Stratified (ambil semua strata homogen) vs Cluster (pilih acak sebagian cluster heterogen)',
      'Non-probability sampling: Quota, Convenience/Accidental, Purposive/Judgement, Saturation, Snowball',
      '4 kesalahan survei: Coverage error, Nonresponse error, Sampling error, Measurement error',
    ],
    subtopics: [
      {
        id: 's03-s1',
        title: 'Konsep Dasar & Probability Sampling',
        description: 'Populasi vs sampel serta mekanisme SRS dan Systematic sampling.',
        competency: 'Probability Sampling',
      },
      {
        id: 's03-s2',
        title: 'Stratified Proporsional & Cluster vs Stratified',
        description: 'Menghitung alokasi strata n_h dan membedakan desain strata vs cluster.',
        competency: 'Stratified & Cluster',
      },
      {
        id: 's03-s3',
        title: 'Lima Teknik Non-Probability Sampling',
        description: 'Memilih Quota, Convenience, Purposive, Saturation, atau Snowball secara kontekstual.',
        competency: 'Non-Probability Sampling',
      },
      {
        id: 's03-s4',
        title: 'Kesalahan Survei & Bias Frame',
        description: 'Mendiagnosis Coverage, Nonresponse, Sampling, dan Measurement error.',
        competency: 'Diagnosis Bias Survei',
      },
    ],
    keyFormulas: [
      { label: 'Alokasi Stratified Proporsional', latex: 'n_h = \\left(\\frac{N_h}{N}\\right) \\times n' },
      { label: 'Interval Systematic Sampling', latex: 'k = \\frac{N}{n}' },
    ],
    workedExample: {
      title: 'Alokasi Proporsional & Interval Sistematis',
      problem:
        'Sebuah angkatan berisi 300 mahasiswa: 180 laki-laki dan 120 perempuan. Jika dibutuhkan 50 sampel secara stratified proporsional, berapa sampel tiap strata?',
      steps: [
        {
          label: 'Hitung sampel strata laki-laki',
          explanation: 'Terapkan rumus n_h = (N_h / N) × n.',
          math: 'n_L = \\frac{180}{300} \\times 50 = 30',
        },
        {
          label: 'Hitung sampel strata perempuan',
          explanation: 'Proporsi perempuan 120/300 = 40%.',
          math: 'n_P = \\frac{120}{300} \\times 50 = 20',
        },
      ],
      conclusion: 'Diambil 30 mahasiswa laki-laki dan 20 mahasiswa perempuan secara acak dari masing-masing strata.',
    },
    prerequisites: ['stat-02'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: SRC_STAT_03,
    lessons: [
      {
        id: 'stat-03-l1',
        topicId: 'stat-03',
        subtopicId: 's03-s1',
        order: 1,
        title: 'Populasi, Sampel & Mekanisme SRS / Systematic',
        kind: 'concept',
        durationMinutes: 10,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan Populasi, Sampel, Parameter, Statistik, dan Variabel.',
          'Menentukan interval k = N/n dan deret nomor terpilih pada Systematic Sampling.',
        ],
        intro:
          'Seperti mencicipi sesendok sup dari panci besar yang telah diaduk, sampel mewakili seluruh populasi jauh lebih cepat, murah, dan praktis dibanding sensus.',
        exploration: [
          {
            heading: 'Lima Istilah Inti & Simple Random Sampling',
            body: 'Parameter adalah ukuran populasi (misal rata-rata IPK seluruh mahasiswa), sedangkan statistik adalah ukuran dari sampel. Pada Simple Random Sampling (SRS), tiap anggota populasi punya peluang terpilih yang sama via undian atau random number generator.',
          },
          {
            heading: 'Empat Langkah Systematic Sampling',
            body: 'Cocok untuk populasi berurutan/bernomor urut:',
            bullets: [
              '1. Tentukan ukuran sampel n yang diinginkan.',
              '2. Hitung interval k = N / n.',
              '3. Pilih satu angka awal acak r pada kelompok pertama (1 sampai k).',
              '4. Ambil setiap kelipatan ke-k setelahnya: r, r+k, r+2k, ...',
            ],
            latex: 'x_j = r + (j - 1)k',
          },
        ],
        keyFormulas: [
          { label: 'Interval Sistematis', latex: 'k = \\frac{N}{n}' },
        ],
        workedExample: {
          title: 'Urutan Nomor Pelanggan pada Systematic Sampling',
          problem: 'Terdapat N = 200 pelanggan dan dibutuhkan n = 20 sampel. Jika titik awal acak jatuh pada nomor 4, tentukan 4 nomor pelanggan pertama.',
          steps: [
            { label: 'Hitung interval k', explanation: 'Bagi jumlah populasi dengan ukuran sampel.', math: 'k = \\frac{200}{20} = 10' },
            { label: 'Bangun barisan nomor', explanation: 'Mulai dari 4 lalu tambahkan 10 berulang kali.', math: '4,\\; 14,\\; 24,\\; 34' },
          ],
          conclusion: 'Empat pelanggan pertama yang terpilih bernomor urut 4, 14, 24, dan 34.',
        },
        vizType: 'stat_sampling',
        vizMode: 'probability',
        questionIds: ['qs-03-1', 'qs-03-2', 'qs-03-3'],
        xpReward: 25,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_03,
      },
      {
        id: 'stat-03-l2',
        topicId: 'stat-03',
        subtopicId: 's03-s2',
        order: 2,
        title: 'Stratified Proporsional & Jangan Tertukar vs Cluster',
        kind: 'exploration',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung jumlah sampel per strata n_h = (N_h/N)×n.',
          'Membedakan sifat kelompok homogen pada Stratified (ambil SEMUA strata) vs heterogen pada Cluster (pilih BEBERAPA cluster).',
        ],
        intro:
          'Peserta ujian sering menukar Stratified dengan Cluster karena keduanya membagi populasi ke dalam kelompok. Kunci pembedanya ada pada sifat isi kelompok dan cara memilih kelompoknya.',
        exploration: [
          {
            heading: 'Stratified Sampling vs Cluster Sampling',
            body: 'Perhatikan perbandingan desain dan trade-off keduanya:',
            bullets: [
              'Stratified: kelompok (strata) dibuat SERAGAM secara internal, lalu sampel acak diambil dari SEMUA strata → menjamin tiap subkelompok terwakili.',
              'Cluster: tiap kelompok (cluster) bersifat heterogen ("populasi mini"), lalu hanya BEBERAPA cluster dipilih acak untuk disurvei seluruh atau sebagian isinya → hemat biaya untuk wilayah luas, tetapi butuh sampel lebih besar untuk presisi sama.',
            ],
            latex: 'n_h = \\left(\\frac{N_h}{N}\\right) \\times n',
          },
        ],
        keyFormulas: [
          { label: 'Proporsional Strata', latex: 'n_h = \\left(\\frac{N_h}{N}\\right) \\cdot n' },
        ],
        workedExample: {
          title: 'Survei Wilayah Provinsi vs Divisi Karyawan',
          problem:
            'Kasus A: Indonesia punya 38 provinsi, peneliti memilih acak 10 provinsi lalu mensurvei responden di dalamnya. Kasus B: Pabrik punya 180 staf produksi dan 120 staf gudang, diambil proporsional dari kedua divisi. Identifikasi metodenya.',
          steps: [
            { label: 'Analisis Kasus A', explanation: 'Hanya 10 dari 38 kelompok wilayah yang dipilih acak → Cluster Sampling.' },
            { label: 'Analisis Kasus B', explanation: 'Sampel diambil proporsional dari SEMUA strata divisi → Stratified Sampling.' },
          ],
          conclusion: 'Kasus A adalah Cluster Sampling; Kasus B adalah Stratified Sampling.',
        },
        vizType: 'stat_sampling',
        vizMode: 'stratified_calc',
        questionIds: ['qs-03-4', 'qs-03-5', 'qs-03-6'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_03,
      },
      {
        id: 'stat-03-l3',
        topicId: 'stat-03',
        subtopicId: 's03-s3',
        order: 3,
        title: 'Lima Teknik Non-Probability Sampling',
        kind: 'reasoning',
        durationMinutes: 11,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan Quota, Convenience/Accidental, Purposive/Judgement, Saturation, dan Snowball sampling.',
          'Menilai keterbatasan generalisasi peluang pada non-probability sampling.',
        ],
        intro:
          'Saat daftar lengkap populasi tidak tersedia atau populasi sulit dijangkau, peneliti memakai non-probability sampling yang tidak memberi peluang terpilih yang sama bagi semua anggota.',
        exploration: [
          {
            heading: 'Taksonomi 5 Non-Probability Sampling',
            body: 'Kenali ciri khas masing-masing metode pada tabel guidebook:',
            bullets: [
              'Quota: peneliti bebas memilih asal kuota ciri terpenuhi (misal 5 peneliti × 20 pegawai golongan II).',
              'Convenience / Accidental: siapa saja yang kebetulan ditemui dan cocok (misal mahasiswa di kantin).',
              'Purposive / Judgement: dipilih berdasarkan pertimbangan pakar/kriteria khusus (misal ahli kepegawaian).',
              'Saturation (Sampling Jenuh): seluruh anggota populasi kecil dijadikan sampel (sensus 40 karyawan UMKM).',
              'Snowball: responden awal merekrut/mengajak kenalannya hingga jumlah cukup (komunitas tertutup/sulit dijangkau).',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Syarat Saturation Sampling', latex: 'n = N \\quad (\\text{seluruh populasi diamati})' },
        ],
        workedExample: {
          title: 'Memilih Teknik untuk Komunitas Pengguna Niche & UMKM Kecil',
          problem:
            'Peneliti A meneliti seluruh 35 teknisi di satu bengkel kecil; Peneliti B meneliti pengguna aplikasi keuangan informal yang tidak punya daftar anggota. Metode apa yang tepat?',
          steps: [
            { label: 'Peneliti A (N = 35)', explanation: 'Populasi sangat kecil dan dapat didata seluruhnya → Saturation Sampling (sampling jenuh).' },
            { label: 'Peneliti B (populasi tersembunyi)', explanation: 'Mulai dari sedikit responden awal lalu meminta rujukan ke pengguna lain → Snowball Sampling.' },
          ],
          conclusion: 'Peneliti A menggunakan Saturation; Peneliti B menggunakan Snowball.',
        },
        vizType: 'stat_sampling',
        vizMode: 'non_prob',
        questionIds: ['qs-03-7', 'qs-03-8', 'qs-03-9'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_03,
      },
      {
        id: 'stat-03-l4',
        topicId: 'stat-03',
        subtopicId: 's03-s4',
        order: 4,
        title: 'Kesalahan Survei & Bias Frame Sampling (Checkpoint)',
        kind: 'checkpoint',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan Coverage error, Nonresponse error, Sampling error, dan Measurement error.',
          'Mengidentifikasi solusi mitigasi untuk masing-masing sumber kesalahan survei.',
        ],
        intro:
          'Hasil survei dapat menyimpang dari parameter populasi sejati akibat empat sumber error berbeda. Tidak semuanya bersumber dari ukuran sampel acak!',
        exploration: [
          {
            heading: 'Empat Sumber Kesalahan dalam Survei',
            body: 'Bedakan dengan tegas antara error acak yang wajar dan bias sistematis:',
            bullets: [
              'Coverage error (selection bias): kelompok tertentu tidak masuk daftar/frame sampel sehingga peluang terpilihnya nol.',
              'Nonresponse error: responden yang menolak atau tidak menjawab punya karakteristik berbeda dari yang menjawab (solusi: tindak lanjut/follow-up).',
              'Sampling error: variasi alamiah antarsampel akibat pemilihan acak.',
              'Measurement error: kalimat pertanyaan menggiring, salah baca alat ukur, atau pengaruh pewawancara.',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Sampling Error Absolut', latex: 'e_{\\text{sampling}} = |\\bar{x} - \\mu|' },
        ],
        workedExample: {
          title: 'Audit Kasus Bias Survei Daring',
          problem:
            'Sebuah survei kepuasan warga kota hanya disebar lewat formulir media sosial, dan hanya 18% penerima kuesioner yang mengisi, dengan pertanyaan: "Apakah layanan baru yang sangat bagus ini membantu Anda?" Identifikasi tiga kesalahan survei.',
          steps: [
            { label: 'Media sosial saja', explanation: 'Warga tanpa akses media sosial keluar dari frame → Coverage error.' },
            { label: 'Respon rendah 18%', explanation: '82% yang diam bisa bersikap berbeda → Nonresponse error.' },
            { label: 'Kalimat menggiring', explanation: 'Frasa "sangat bagus" memengaruhi jawaban → Measurement error.' },
          ],
          conclusion: 'Ketiganya secara berurutan adalah Coverage, Nonresponse, dan Measurement error.',
        },
        vizType: 'stat_sampling',
        vizMode: 'survey_errors',
        questionIds: ['qs-03-10', 'qs-03-11', 'qs-03-12'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_03,
      },
    ],
  },

  // ==================== 4. Properti Data Numerik ====================
  {
    id: 'stat-04',
    worldId: 'stats',
    order: 4,
    title: 'Properti Data Numerik',
    englishTerm: 'Numerical Data Properties & Outliers',
    unitName: 'Unit 2: Ringkasan Data & Peluang',
    unitOrder: 2,
    summary:
      'Tiga properti utama data numerik: pemusatan (Mean, Median, Modus), sebaran (Range, Kuartil/IQR, Variansi sampel s² vs populasi σ², Empirical Rule), bentuk (Skewness), deteksi outlier (Z-score & Box Plot), dan data kelompok.',
    whyItMatters:
      'Dalam rekayasa mutu dan analisis sistem, rata-rata yang identik dapat menyembunyikan variabilitas tinggi, kemiringan distribusi, atau pencilan cacat produksi.',
    estimatedMinutes: 55,
    vizType: 'stat_properties',
    vizTitle: 'Laboratorium Properti Data, Box Plot & Data Kelompok',
    vizCaption:
      'Edit titik data atau klik skenario outlier/skewness untuk melihat perubahan Mean vs Median, variansi n−1 vs N, konvensi kuartil guidebook, pagar inner/outer box plot, dan kalkulator data kelompok.',
    keyConcepts: [
      'Pemusatan: Mean sensitif outlier (titik tumpu), Median tahan outlier, Modus dapat kosong/bimodal',
      'Kuartil Guidebook: posisi Q_i = i(n+1)/4; akhir ,5 merata-ratakan dua data apit, selain itu dibulatkan ke bulat terdekat',
      'Variansi Sampel memakai pembagi (n−1) sedangkan Populasi memakai N; Empirical Rule 68%–95%–99,7%',
      'Skewness: Left-skewed (Mean < Median < Mode), Simetris, Right-skewed (Mode < Median < Mean)',
      'Deteksi Outlier: |z| > 3 dan Box Plot (Inner fence ±1,5 IQR, Outer fence ±3 IQR)',
    ],
    subtopics: [
      {
        id: 's04-s1',
        title: 'Pemusatan Data Tunggal (Mean, Median, Modus)',
        description: 'Menghitung mean, median, modus serta memahami pengaruh nilai ekstrem.',
        competency: 'Central Tendency',
      },
      {
        id: 's04-s2',
        title: 'Sebaran: Range, Kuartil-IQR & Variansi (n−1 vs N)',
        description: 'Menghitung IQR sesuai konvensi guidebook dan membedakan s² dengan σ².',
        competency: 'Ukuran Sebaran',
      },
      {
        id: 's04-s3',
        title: 'Empirical Rule 68–95–99,7 & Skewness',
        description: 'Menggunakan pita deviasi lonceng dan membaca arah kemencengan distribusi.',
        competency: 'Bentuk Distribusi',
      },
      {
        id: 's04-s4',
        title: 'Deteksi Outlier (Z-Score & Box Plot Fences)',
        description: 'Mengklasifikasikan suspect vs highly suspect outlier.',
        competency: 'Deteksi Outlier',
      },
      {
        id: 's04-s5',
        title: 'Statistik Data Kelompok',
        description: 'Menghitung mean, median, modus, dan variansi sampel dari tabel frekuensi interval.',
        competency: 'Data Kelompok',
      },
    ],
    keyFormulas: [
      { label: 'Variansi Sampel vs Populasi', latex: 's^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1}, \\qquad \\sigma^2 = \\frac{\\sum (x_i - \\mu)^2}{N}' },
      { label: 'Posisi Kuartil Guidebook', latex: '\\text{Pos } Q_i = \\frac{i(n + 1)}{4}, \\qquad IQR = Q_3 - Q_1' },
      { label: 'Pagar Box Plot & Z-Score', latex: 'Q_1 - 1{,}5\\,IQR,\\; Q_3 + 1{,}5\\,IQR, \\qquad z = \\frac{x - \\bar{x}}{s}' },
      { label: 'Median & Modus Kelompok', latex: 'Me = L_i + \\frac{\\frac{n}{2} - \\sum f_{k-1}}{f_{me}}\\cdot c, \\qquad Mo = L_i + \\frac{\\Delta_1}{\\Delta_1 + \\Delta_2}\\cdot c' },
    ],
    workedExample: {
      title: 'Kuartil, IQR, dan Variansi Sampel Saham (Guidebook)',
      problem:
        'Harga penutupan saham harian (sampel): 17, 16, 21, 18, 13, 16, 12, 11. Hitung mean, variansi sampel s², dan standar deviasi sampel s.',
      steps: [
        { label: 'Hitung mean sampel', explanation: 'Jumlahkan ke-8 data lalu bagi 8.', math: '\\bar{x} = \\frac{124}{8} = 15{,}5' },
        { label: 'Jumlah kuadrat deviasi', explanation: 'Hitung ∑(x_i − 15,5)².', math: '2{,}25 + 0{,}25 + 30{,}25 + 6{,}25 + 6{,}25 + 0{,}25 + 12{,}25 + 20{,}25 = 78' },
        { label: 'Bagi dengan n − 1 = 7', explanation: 'Karena ini data sampel, gunakan pembagi n − 1.', math: 's^2 = \\frac{78}{7} \\approx 11{,}14, \\qquad s = \\sqrt{11{,}14} \\approx 3{,}34' },
      ],
      conclusion: 'Mean = 15,5; variansi sampel s² = 11,14; standar deviasi sampel s = 3,34.',
    },
    prerequisites: ['stat-02'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: SRC_STAT_04,
    lessons: [
      {
        id: 'stat-04-l1',
        topicId: 'stat-04',
        subtopicId: 's04-s1',
        order: 1,
        title: 'Central Tendency: Mean, Median, Modus & Efek Outlier',
        kind: 'concept',
        durationMinutes: 10,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung mean, median (ganjil/genap), dan menentukan ketiadaan atau jamaknya modus.',
          'Menjelaskan mengapa median lebih representatif daripada mean saat terdapat outlier ekstrem.',
        ],
        intro:
          'Bayangkan mean seperti titik tumpu papan jungkat-jungkit: satu angka ekstrem di ujung langsung menarik titik keseimbangan jauh ke arahnya, sementara median berdiri kokoh di posisi tengah.',
        exploration: [
          {
            heading: 'Perbandingan Tiga Ukuran Pemusatan',
            body: 'Mean memakai seluruh nilai (x̄ = ∑x_i/n), Median mengambil nilai urutan tengah pada posisi (n+1)/2 (merata-ratakan data ke-n/2 dan ke-(n/2+1) jika n genap), dan Modus mencari frekuensi terbanyak.',
            bullets: [
              'Data uang saku (ribu Rp): 800, 900, 900, 1.000, 6.000 → Mean = 1.920, sedangkan Median = 900 dan Modus = 900.',
              'Suatu kumpulan data dapat tidak bermodus (semua frekuensi sama) atau bermodus jamak (bimodal/multimodal).',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Mean Sampel', latex: '\\bar{x} = \\frac{\\sum x_i}{n}' },
          { label: 'Posisi Median', latex: '\\text{Pos } Me = \\frac{n + 1}{2}' },
        ],
        workedExample: {
          title: 'Contoh Guidebook: Data 10,3; 4,9; 8,9; 11,7; 6,3; 7,7',
          problem: 'Tentukan Mean, Median, dan Modus dari keenam pengamatan tersebut.',
          steps: [
            { label: 'Urutkan data', explanation: '4,9; 6,3; 7,7; 8,9; 10,3; 11,7 (n = 6).', math: '\\sum x_i = 49{,}8 \\implies \\bar{x} = 49{,}8/6 = 8{,}3' },
            { label: 'Hitung Median', explanation: 'Posisi (6+1)/2 = 3,5 → rata-rata data ke-3 dan ke-4.', math: 'Me = \\frac{7{,}7 + 8{,}9}{2} = 8{,}3' },
            { label: 'Periksa Modus', explanation: 'Setiap nilai hanya muncul satu kali → Tidak memiliki modus.' },
          ],
          conclusion: 'Mean = 8,3; Median = 8,3; tidak ada modus.',
        },
        vizType: 'stat_properties',
        vizMode: 'central',
        questionIds: ['qs-04-1', 'qs-04-2', 'qs-04-3'],
        xpReward: 25,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_04,
      },
      {
        id: 'stat-04-l2',
        topicId: 'stat-04',
        subtopicId: 's04-s2',
        order: 2,
        title: 'Variasi: Range, Kuartil-IQR & Variansi (n−1 vs N)',
        kind: 'exploration',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Menerapkan aturan pembulatan posisi kuartil Guidebook IE 101 pos = i(n+1)/4 dan IQR = Q₃ − Q₁.',
          'Memilih rumus variansi sampel s² (pembagi n−1) vs populasi σ² (pembagi N) secara tepat.',
        ],
        intro:
          'Dua kelas dapat memiliki rata-rata nilai 70 yang sama persis, namun kelas A rapat di 68–72 sedangkan kelas B menyebar dari 30 sampai 100. Ukuran sebaran mengungkap perbedaan ini.',
        exploration: [
          {
            heading: 'Konvensi Kuartil Guidebook IE 101',
            body: 'Untuk data terurut berjumlah n, hitung Posisi Q_i = i(n+1)/4. Jika bukan bilangan bulat, posisinya dibulatkan ke bilangan bulat terdekat (contoh 1,75 → 2; 5,25 → 5). Jika posisi berakhir dengan ,5 (contoh 3,5), nilai kuartil adalah rata-rata dua data yang mengapitnya.',
            latex: '\\text{Pos } Q_1 = \\frac{n+1}{4}, \\quad \\text{Pos } Q_3 = \\frac{3(n+1)}{4}, \\quad IQR = Q_3 - Q_1',
          },
          {
            heading: 'Variansi Sampel vs Populasi',
            body: 'Pembagi n − 1 (derajat kebebasan) pada sampel membuat s² menjadi penaksir tak-bias bagi σ². Standar deviasi adalah akar kuadrat variansi sehingga satuannya kembali sama dengan data asli.',
          },
        ],
        keyFormulas: [
          { label: 'Range & IQR', latex: 'R = X_{\\max} - X_{\\min}, \\qquad IQR = Q_3 - Q_1' },
          { label: 'Variansi Sampel', latex: 's^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1}' },
        ],
        workedExample: {
          title: 'Menghitung Q₁, Q₃, dan IQR pada n = 6 (Guidebook hlm. 134)',
          problem: 'Data terurut: 4,9; 6,3; 7,7; 8,9; 10,3; 11,7. Tentukan Q₁, Q₂, Q₃, dan IQR.',
          steps: [
            { label: 'Posisi Q₁', explanation: '1(6+1)/4 = 1,75 → dibulatkan ke posisi 2.', math: 'Q_1 = 6{,}3' },
            { label: 'Posisi Q₂', explanation: '2(7)/4 = 3,5 → rata-rata data ke-3 dan ke-4.', math: 'Q_2 = (7{,}7 + 8{,}9)/2 = 8{,}3' },
            { label: 'Posisi Q₃ & IQR', explanation: '3(7)/4 = 5,25 → dibulatkan ke posisi 5.', math: 'Q_3 = 10{,}3,\\quad IQR = 10{,}3 - 6{,}3 = 4{,}0' },
          ],
          conclusion: 'Q₁ = 6,3; Q₂ = 8,3; Q₃ = 10,3; IQR = 4,0.',
        },
        vizType: 'stat_properties',
        vizMode: 'spread',
        questionIds: ['qs-04-4', 'qs-04-5', 'qs-04-6'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_04,
      },
      {
        id: 'stat-04-l3',
        topicId: 'stat-04',
        subtopicId: 's04-s3',
        order: 3,
        title: 'Empirical Rule 68–95–99,7 & Kemencengan (Skewness)',
        kind: 'reasoning',
        durationMinutes: 10,
        coreTier: 'core',
        learningObjectives: [
          'Menggunakan aturan empiris 68%, 95%, dan 99,7% pada distribusi berbentuk lonceng.',
          'Menentukan arah skewness (left-skewed vs right-skewed) dari posisi relatif Mean, Median, Modus serta nilai koefisien skewness.',
        ],
        intro:
          'Selain pusat dan sebaran, bentuk distribusi memberi tahu ke mana mayoritas nilai menumpuk dan ke arah mana ekor ekstrem memanjang.',
        exploration: [
          {
            heading: 'Empirical Rule (Kurva Lonceng)',
            body: 'Jika data simetris berbentuk lonceng dengan rata-rata μ dan standar deviasi σ, sekitar 68% data terletak di μ ± 1σ, 95% di μ ± 2σ, dan 99,7% di μ ± 3σ.',
          },
          {
            heading: 'Skewness & Koefisien Kemiringan',
            body: 'Mean selalu "tertarik" ke arah ekor yang panjang:',
            bullets: [
              'Left-skewed (miring negatif): ekor memanjang ke kiri, Mean < Median < Modus, Koefisien skewness < 0.',
              'Simetris: Mean = Median = Modus, Koefisien skewness = 0.',
              'Right-skewed (miring positif): ekor memanjang ke kanan, Modus < Median < Mean, Koefisien skewness > 0.',
            ],
            latex: '\\text{Koefisien Skewness} = \\frac{\\text{Mean} - \\text{Modus}}{s}',
          },
        ],
        keyFormulas: [
          { label: 'Pita Empirical Rule', latex: '\\mu \\pm 1\\sigma \\;(68\\%),\\; \\mu \\pm 2\\sigma \\;(95\\%),\\; \\mu \\pm 3\\sigma \\;(99{,}7\\%)' },
          { label: 'Koefisien Skewness', latex: 'Sk = \\frac{\\bar{x} - Mo}{s}' },
        ],
        workedExample: {
          title: 'Membaca Empirical Rule Nilai Ujian',
          problem: 'Nilai ujian berbentuk lonceng memiliki μ = 70 dan σ = 5. Berapa rentang nilai untuk sekitar 95% mahasiswa?',
          steps: [
            { label: 'Pilih pita 95%', explanation: 'Aturan empiris 95% berada pada μ ± 2σ.', math: '70 - 2(5) = 60,\\quad 70 + 2(5) = 80' },
          ],
          conclusion: 'Sekitar 95% mahasiswa memperoleh nilai antara 60 hingga 80.',
        },
        vizType: 'stat_properties',
        vizMode: 'shape',
        questionIds: ['qs-04-7', 'qs-04-8'],
        xpReward: 25,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_04,
      },
      {
        id: 'stat-04-l4',
        topicId: 'stat-04',
        subtopicId: 's04-s4',
        order: 4,
        title: 'Deteksi Outlier: Z-Score (|z|>3) & Box Plot Inner/Outer Fence',
        kind: 'guided_practice',
        durationMinutes: 11,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung skor-Z suatu observasi dan menguji kriteria |z| > 3.',
          'Menghitung pagar Inner Fence (±1,5 IQR) dan Outer Fence (±3 IQR) untuk membedakan suspect vs highly suspect outlier.',
        ],
        intro:
          'Outlier dapat berasal dari kesalahan entri, populasi yang tercampur, atau kejadian langka yang nyata. Dua metode kuantitatif utama untuk mendeteksinya adalah Z-score dan Box Plot.',
        exploration: [
          {
            heading: 'Z-Score vs Pagar Box Plot (Mendenhall & Sincich, 1995)',
            body: 'Pada metode Z-score, data dicurigai outlier bila |z| > 3. Pada metode Box Plot berbasis five-number summary (Min, Q₁, Q₂, Q₃, Max):',
            bullets: [
              'Inner Fence: Q₁ − 1,5·IQR dan Q₃ + 1,5·IQR.',
              'Outer Fence: Q₁ − 3·IQR dan Q₃ + 3·IQR.',
              'Di antara inner & outer fence → Suspect Outlier.',
              'Di luar outer fence → Highly Suspect Outlier.',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Z-Score', latex: 'z = \\frac{x - \\bar{x}}{s}' },
          { label: 'Pagar Inner & Outer', latex: 'IF = Q_{1,3} \\mp 1{,}5\\,IQR, \\qquad OF = Q_{1,3} \\mp 3\\,IQR' },
        ],
        workedExample: {
          title: 'Klasifikasi Titik x = 30 dengan Q₁ = 12 dan Q₃ = 18',
          problem: 'Diketahui Q₁ = 12 dan Q₃ = 18. Tentukan kategori nilai x = 30 pada Box Plot.',
          steps: [
            { label: 'Hitung IQR', explanation: 'Selisih kuartil ketiga dan pertama.', math: 'IQR = 18 - 12 = 6' },
            { label: 'Hitung batas atas inner & outer fence', explanation: 'Tambahkan 1,5 IQR dan 3 IQR ke Q₃.', math: 'IF_{\\text{atas}} = 18 + 1{,}5(6) = 27,\\quad OF_{\\text{atas}} = 18 + 3(6) = 36' },
            { label: 'Posisikan nilai 30', explanation: '27 < 30 < 36 berarti di antara inner dan outer fence.' },
          ],
          conclusion: 'Nilai 30 tergolong Suspect Outlier.',
        },
        vizType: 'stat_properties',
        vizMode: 'boxplot',
        questionIds: ['qs-04-9', 'qs-04-10'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_04,
      },
      {
        id: 'stat-04-l5',
        topicId: 'stat-04',
        subtopicId: 's04-s5',
        order: 5,
        title: 'Statistik Data Kelompok & Checkpoint',
        kind: 'checkpoint',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung mean, median, modus, dan variansi sampel s² dari tabel distribusi frekuensi interval.',
          'Menghindari kesalahan memakai batas bawah bulat alih-alih tepi kelas L_i dan titik tengah m_i.',
        ],
        intro:
          'Saat data mentah tidak tersedia dan hanya tersaji tabel interval kelas, titik tengah m_i, frekuensi kumulatif ∑f_{k−1}, serta lebar kelas c menjadi kunci perhitungan.',
        exploration: [
          {
            heading: 'Rumus Inti Data Kelompok (Contoh Guidebook n = 200)',
            body: 'Pastikan selalu menjumlahkan frekuensi kumulatif dari atas dan menggunakan selisih frekuensi tetangga Δ₁, Δ₂ dengan benar pada rumus modus:',
            latex: '\\bar{x} = \\frac{\\sum f_i m_i}{n}, \\qquad s^2 = \\frac{\\sum f_i m_i^2 - (\\sum f_i m_i)^2 / n}{n - 1}',
          },
        ],
        keyFormulas: [
          { label: 'Median Kelompok', latex: 'Me = L_i + \\left(\\frac{n/2 - \\sum f_{k-1}}{f_{me}}\\right)\\cdot c' },
          { label: 'Modus Kelompok', latex: 'Mo = L_i + \\left(\\frac{\\Delta_1}{\\Delta_1 + \\Delta_2}\\right)\\cdot c' },
        ],
        workedExample: {
          title: 'Tabel Distribusi Frekuensi n = 200 (Guidebook hlm. 138)',
          problem:
            'Kelas 14,5–19,5 (f=18, m=17), 19,5–24,5 (74, m=22), 24,5–29,5 (62, m=27), 29,5–34,5 (26, m=32), 34,5–39,5 (20, m=37). ∑fm = 5.180, ∑fm² = 140.220. Hitung Mean, Median, Modus, dan s².',
          steps: [
            { label: 'Mean', explanation: 'Bagi ∑fm dengan total n = 200.', math: '\\bar{x} = 5.180 / 200 = 25{,}9' },
            { label: 'Median', explanation: 'n/2 = 100 jatuh di kelas 24,5–29,5 (F_prev = 18+74 = 92, f_me = 62, c = 5).', math: 'Me = 24{,}5 + \\frac{100 - 92}{62} \\times 5 = 25{,}15' },
            { label: 'Modus & Variansi', explanation: 'Kelas modus 19,5–24,5 (Δ₁ = 74−18 = 56, Δ₂ = 74−62 = 12).', math: 'Mo = 19{,}5 + \\frac{56}{68}\\times 5 = 23{,}62,\\quad s^2 = \\frac{140.220 - 5.180^2/200}{199} = 30{,}44' },
          ],
          conclusion: 'Mean = 25,9; Median = 25,15; Modus = 23,62; s² = 30,44.',
        },
        vizType: 'stat_properties',
        vizMode: 'grouped',
        questionIds: ['qs-04-11', 'qs-04-12'],
        checkpointPassThreshold: 0.7,
        xpReward: 45,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_04,
      },
    ],
  },

  // ==================== 5. Ruang Sampel dan Peluang Kejadian Majemuk ====================
  {
    id: 'stat-05',
    worldId: 'stats',
    order: 5,
    title: 'Ruang Sampel dan Peluang Kejadian Majemuk',
    englishTerm: 'Sample Space & Compound Probability',
    unitName: 'Unit 2: Ringkasan Data & Peluang',
    unitOrder: 2,
    summary:
      'Ruang sampel terhitung vs kontinu, 4 visualisasi ruang sampel, 3 metode pencacahan (multiplikasi, 5 variasi permutasi, 2 variasi kombinasi), tabel kontingensi, aturan aditif, peluang bersyarat, dan multiplikatif.',
    whyItMatters:
      'Perhitungan ruang sampel dan peluang bersyarat memodelkan risiko cacat bersamaan, efektivitas skrining inspeksi, dan analisis keandalan komponen paralel-seri.',
    estimatedMinutes: 48,
    vizType: 'stat_probability',
    vizTitle: 'Lab Ruang Sampel, Pencacahan & Tabel Kontingensi Interaktif',
    vizCaption:
      'Bangun Diagram Venn / Tabel Kontingensi dengan penjagaan batas Fréchet [max(0, P(A)+P(B)−1), min(P(A),P(B))], uji independensi, serta hitung permutasi & kombinasi.',
    keyConcepts: [
      'Ruang sampel terhitung (countable) vs kontinu (continuous); 4 visualisasi: Daftar, Venn, Kontingensi, Tree',
      'Multiplikasi, Permutasi (tanpa ulang, dengan ulang n^r, multiset n!/∏n_i!, siklis (n−1)!), Kombinasi (tanpa & dengan ulang)',
      'Joint Probability P(A∩B) vs Marginal Probability P(A), P(B) pada tabel kontingensi',
      'Aturan aditif: normal P(A)+P(B)−P(A∩B) vs mutually exclusive P(A)+P(B)',
      'Peluang bersyarat P(A|B)=P(A∩B)/P(B) dan multiplikatif dependen vs independen P(A)·P(B)',
    ],
    subtopics: [
      {
        id: 's05-s1',
        title: 'Ruang Sampel & Empat Visualisasi',
        description: 'Memetakan hasil eksperimen dengan Daftar, Diagram Venn, Tabel Kontingensi, dan Tree.',
        competency: 'Representasi Ruang Sampel',
      },
      {
        id: 's05-s2',
        title: 'Aturan Multiplikasi, Permutasi & Kombinasi',
        description: 'Memilih rumus pencacahan tepat sesuai urutan dan pengulangan.',
        competency: 'Kombinatorika Pencacahan',
      },
      {
        id: 's05-s3',
        title: 'Tabel Kontingensi, Aturan Aditif & Batas Fréchet',
        description: 'Menghubungkan joint/marginal probability dan batas irisan valid.',
        competency: 'Aturan Aditif Majemuk',
      },
      {
        id: 's05-s4',
        title: 'Peluang Bersyarat & Kejadian Independen vs Mutually Exclusive',
        description: 'Menguji independensi P(A∩B)=P(A)P(B) dan menghitung P(A|B).',
        competency: 'Peluang Bersyarat & Multiplikatif',
      },
    ],
    keyFormulas: [
      { label: 'Permutasi Multiset & Siklis', latex: 'P_{\\text{multiset}} = \\frac{n!}{n_1! n_2! \\cdots n_k!}, \\qquad P_{\\text{siklis}} = (n - 1)!' },
      { label: 'Kombinasi Tanpa & Dengan Pengulangan', latex: '{}_nC_r = \\frac{n!}{r!(n-r)!}, \\qquad {}_nC_r^{\\text{rep}} = \\frac{(n+r-1)!}{r!(n-1)!}' },
      { label: 'Aditif & Bersyarat', latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\qquad P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}' },
      { label: 'Batas Fréchet Irisan', latex: '\\max(0,\\, P(A)+P(B)-1) \\le P(A \\cap B) \\le \\min(P(A),\\, P(B))' },
    ],
    workedExample: {
      title: 'Menguji Peluang Gabungan, Bersyarat, dan Independensi',
      problem:
        'Dalam inspeksi harian, peluang mesin A mengalami panas berlebih P(A) = 0,4, peluang mesin B cacat P(B) = 0,3, dan keduanya terjadi bersama P(A ∩ B) = 0,12. Hitung P(A ∪ B), P(A | B), dan tentukan apakah A dan B independen.',
      steps: [
        { label: 'Aturan aditif gabungan', explanation: 'Kurangi irisan agar tidak dihitung ganda.', math: 'P(A \\cup B) = 0{,}4 + 0{,}3 - 0{,}12 = 0{,}58' },
        { label: 'Peluang bersyarat', explanation: 'Bagi irisan dengan peluang syarat P(B).', math: 'P(A \\mid B) = \\frac{0{,}12}{0{,}3} = 0{,}4' },
        { label: 'Uji independensi', explanation: 'Bandingkan P(A∩B) terhadap P(A)×P(B).', math: 'P(A)\\cdot P(B) = 0{,}4 \\times 0{,}3 = 0{,}12 = P(A \\cap B) \\implies \\text{Independen}' },
      ],
      conclusion: 'P(A ∪ B) = 0,58, P(A | B) = 0,40, dan A–B saling independen (bukan mutually exclusive karena irisan > 0).',
    },
    prerequisites: ['stat-01'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: SRC_STAT_05,
    lessons: [
      {
        id: 'stat-05-l1',
        topicId: 'stat-05',
        subtopicId: 's05-s1',
        order: 1,
        title: 'Ruang Sampel (Terhitung vs Kontinu) & 4 Visualisasi',
        kind: 'concept',
        durationMinutes: 10,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan ruang sampel terhitung dan ruang sampel kontinu.',
          'Memilih Daftar, Diagram Venn, Tabel Kontingensi, atau Tree Diagram sesuai struktur eksperimen.',
        ],
        intro:
          'Sebelum menghitung peluang satu kejadian, Anda harus memetakan seluruh kemungkinan hasil eksperimen dalam himpunan Ruang Sampel S yang tiap anggotanya disebut titik sampel.',
        exploration: [
          {
            heading: 'Countable vs Continuous Sample Space',
            body: 'Ruang sampel terhitung terdiri atas titik sampel yang bisa dicacah (misal 6 sisi dadu atau jumlah barang cacat), sedangkan ruang sampel kontinu tak terhitung (misal rentang waktu tunggu atau berat produk).',
          },
          {
            heading: 'Empat Cara Memvisualisasikan Ruang Sampel',
            body: 'Gunakan bentuk visual sesuai kebutuhan percobaan:',
            bullets: [
              '1. Daftar: menuliskan seluruh elemen di dalam kurung kurawal, misal S = {1,2,3,4,5,6}.',
              '2. Diagram Venn: menonjolkan irisan dan gabungan antarkelompok himpunan.',
              '3. Tabel Kontingensi: matriks baris × kolom untuk dua percobaan/variabel silang.',
              '4. Tree Diagram: mengurutkan cabang hasil percobaan bertahap secara kronologis.',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Peluang Klasik Ruang Sampel Simetris', latex: 'P(A) = \\frac{n(A)}{n(S)}, \\qquad 0 \\le P(A) \\le 1' },
        ],
        workedExample: {
          title: 'Matriks Kontingensi & Tree Diagram 2 Koin',
          problem: 'Petakan ruang sampel pelemparan 2 koin (Angka A, Gambar G) menggunakan tabel kontingensi dan hitung peluang tepat satu Angka.',
          steps: [
            { label: 'Daftar seluruh sel 2×2', explanation: 'Baris Koin 1 (A, G) × Kolom Koin 2 (A, G) menghasilkan {AA, AG, GA, GG} sehingga n(S) = 4.' },
            { label: 'Hitung titik sampel kejadian', explanation: 'Tepat satu Angka = {AG, GA} → n = 2, peluang = 2/4 = 0,5.' },
          ],
          conclusion: 'n(S) = 4 titik sampel dan P(tepat 1 Angka) = 0,5.',
        },
        vizType: 'stat_probability',
        vizMode: 'sample_space',
        questionIds: ['qs-05-1', 'qs-05-2', 'qs-05-3'],
        xpReward: 25,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_05,
      },
      {
        id: 'stat-05-l2',
        topicId: 'stat-05',
        subtopicId: 's05-s2',
        order: 2,
        title: 'Multiplikasi, Permutasi (5 Kasus) & Kombinasi (2 Kasus)',
        kind: 'exploration',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan permutasi (urutan penting) dan kombinasi (urutan diabaikan).',
          'Mengaplikasikan permutasi berulang n^r, multiset n!/(n₁!n₂!...), siklis (n−1)!, dan kombinasi berulang.',
        ],
        intro:
          'Ketika jumlah titik sampel terlalu besar untuk didaftar satu per satu, tiga teknik pencacahan—Multiplikasi, Permutasi, dan Kombinasi—menghitung ukuran ruang sampel secara eksak.',
        exploration: [
          {
            heading: 'Peta 3 Metode Pencacahan Guidebook',
            body: 'Selalu cek dua hal: apakah urutan memengaruhi hasil, dan apakah elemen boleh berulang?',
            bullets: [
              'Aturan Multiplikasi: k tahap dengan n₁ × n₂ × ... × n_k cara.',
              'Permutasi tanpa ulang: nPr = n!/(n−r)!; dengan ulang: n^r; multiset (unsur sama): n!/(n₁!·n₂!...); siklis (melingkar): (n−1)!.',
              'Kombinasi tanpa ulang: nCr = n!/[r!(n−r)!]; kombinasi dengan pengulangan: (n+r−1)! / [r!(n−1)!].',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Permutasi Multiset', latex: '\\frac{n!}{n_1!\\, n_2!\\, \\cdots \\, n_k!}' },
          { label: 'Kombinasi Dengan Pengulangan', latex: '{}_{n+r-1}C_r = \\frac{(n + r - 1)!}{r!(n - 1)!}' },
        ],
        workedExample: {
          title: 'Kombinasi Pengulangan vs Permutasi Siklis',
          problem: 'Sebuah rapat meja bundar diikuti 5 kepala divisi (berapa susunan duduknya?), dan tiap peserta memilih 3 camilan dari 4 jenis yang boleh berulang (berapa kombinasi pilihannya?).',
          steps: [
            { label: 'Susunan meja bundar (permutasi siklis)', explanation: 'n = 5 objek berbeda disusun melingkar.', math: '(5 - 1)! = 4! = 24 \\text{ susunan}' },
            { label: 'Pilihan camilan boleh sama (kombinasi pengulangan)', explanation: 'n = 4 jenis dipilih r = 3 kali tanpa memperhatikan urutan.', math: '\\frac{(4 + 3 - 1)!}{3!\\,(4-1)!} = \\frac{6!}{3!\\,3!} = 20 \\text{ kombinasi}' },
          ],
          conclusion: 'Ada 24 susunan duduk melingkar dan 20 kombinasi pemilihan camilan.',
        },
        vizType: 'stat_probability',
        vizMode: 'counting',
        questionIds: ['qs-05-4', 'qs-05-5', 'qs-05-6'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_05,
      },
      {
        id: 'stat-05-l3',
        topicId: 'stat-05',
        subtopicId: 's05-s3',
        order: 3,
        title: 'Tabel Kontingensi, Aturan Aditif & Batas Fréchet',
        kind: 'reasoning',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Membaca Joint Probability pada sel dalam dan Marginal Probability pada baris/kolom Total.',
          'Menghitung P(A ∪ B) untuk kejadian biasa vs saling lepas (mutually exclusive) dengan menghormati batas Fréchet.',
        ],
        intro:
          'Saat memantau dua kondisi sekaligus—misal suhu kandang naik DAN produksi telur turun—kita berpindah dari kejadian tunggal ke peluang kejadian majemuk pada tabel kontingensi.',
        exploration: [
          {
            heading: 'Aturan Aditif & Konsistensi Batas Fréchet',
            body: 'Untuk sebarang dua kejadian A dan B, gabungan P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Jika P(A) + P(B) > 1, irisan P(A ∩ B) tidak mungkin bernilai 0 (tidak mungkin saling lepas) karena total peluang tidak boleh melampaui 1.',
            latex: '\\max(0,\\, P(A) + P(B) - 1) \\le P(A \\cap B) \\le \\min(P(A),\\, P(B))',
          },
        ],
        keyFormulas: [
          { label: 'Aditif Kejadian Umum', latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)' },
          { label: 'Aditif Mutually Exclusive', latex: 'P(A \\cap B) = 0 \\implies P(A \\cup B) = P(A) + P(B)' },
        ],
        workedExample: {
          title: 'Batas Minimum Irisan P(A ∩ B)',
          problem: 'Diketahui P(A) = 0,7 dan P(B) = 0,6. Mungkinkah A dan B saling lepas (mutually exclusive)? Tentukan rentang nilai P(A ∩ B) yang sah.',
          steps: [
            { label: 'Hitung batas bawah Fréchet', explanation: 'Gunakan max(0, P(A)+P(B)−1).', math: '\\min P(A \\cap B) = \\max(0,\\; 0{,}7 + 0{,}6 - 1) = 0{,}3' },
            { label: 'Hitung batas atas Fréchet', explanation: 'Irisan tidak dapat melebihi peluang kejadian terkecil.', math: '\\max P(A \\cap B) = \\min(0{,}7,\\; 0{,}6) = 0{,}6' },
          ],
          conclusion: 'Mustahil saling lepas karena P(A ∩ B) wajib berada di antara 0,3 dan 0,6.',
        },
        vizType: 'stat_probability',
        vizMode: 'additive',
        questionIds: ['qs-05-7', 'qs-05-8', 'qs-05-9'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_05,
      },
      {
        id: 'stat-05-l4',
        topicId: 'stat-05',
        subtopicId: 's05-s4',
        order: 4,
        title: 'Peluang Bersyarat, Multiplikatif & Independen vs Mutually Exclusive (Checkpoint)',
        kind: 'checkpoint',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung peluang bersyarat P(A | B) = P(A ∩ B) / P(B) untuk P(B) > 0.',
          'Membedakan kejadian independen (P(A ∩ B) = P(A)P(B)) dari kejadian mutually exclusive (P(A ∩ B) = 0).',
        ],
        intro:
          'Peluang bersyarat mempersempit ruang sampel hanya pada kejadian B yang sudah diketahui terjadi. Dari sinilah aturan multiplikatif membedakan peristiwa dependen dan independen.',
        exploration: [
          {
            heading: 'Peluang Bersyarat & Koreksi Rumus Bersih',
            body: 'Secara matematis, P(A dengan syarat B) didefinisikan sebagai P(A | B) = P(A ∩ B) / P(B) selama P(B) > 0. Pada kejadian dependen, P(A ∩ B) = P(A)·P(B | A). Jika A dan B independen, pengetahuan tentang A tidak mengubah peluang B sehingga P(B | A) = P(B) dan P(A ∩ B) = P(A)·P(B).',
            latex: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad \\text{Independen} \\iff P(A \\cap B) = P(A)\\cdot P(B)',
          },
          {
            heading: 'Jangan Tertukar: Mutually Exclusive vs Independen',
            body: 'Untuk dua kejadian dengan peluang > 0, saling lepas berarti irisan = 0; artinya jika satu terjadi, peluang yang lain turun menjadi 0—justru sangat DEPENDEN, bukan independen!',
          },
        ],
        keyFormulas: [
          { label: 'Peluang Bersyarat', latex: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) > 0)' },
          { label: 'Aturan Multiplikatif', latex: 'P(A \\cap B) = P(A)\\cdot P(B \\mid A) \\;\\xrightarrow{\\text{indep.}}\\; P(A)\\cdot P(B)' },
        ],
        workedExample: {
          title: 'Tabel Kontingensi 2×2 Inspeksi Produk',
          problem: 'Dari 100 sampel susu: 60 Organik (45 Tinggi, 15 Standar) dan 40 Pelet (20 Tinggi, 20 Standar). Jika diambil 1 sampel dan diketahui kadar gizinya Tinggi, berapa peluang berasal dari pakan Organik?',
          steps: [
            { label: 'Tentukan peluang marginal Tinggi', explanation: 'Total Tinggi = 45 + 20 = 65 dari 100 → P(Tinggi) = 0,65.' },
            { label: 'Hitung peluang irisan & bersyarat', explanation: 'P(Organik ∩ Tinggi) = 45/100 = 0,45.', math: 'P(\\text{Organik} \\mid \\text{Tinggi}) = \\frac{0{,}45}{0{,}65} = \\frac{9}{13} \\approx 0{,}692' },
          ],
          conclusion: 'Peluang bersyaratnya adalah 9/13 atau sekitar 69,2%.',
        },
        vizType: 'stat_probability',
        vizMode: 'conditional',
        questionIds: ['qs-05-10', 'qs-05-11', 'qs-05-12'],
        checkpointPassThreshold: 0.7,
        xpReward: 45,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_05,
      },
    ],
  },

  // ==================== 6. Distribusi Probabilitas ====================
  {
    id: 'stat-06',
    worldId: 'stats',
    order: 6,
    title: 'Distribusi Probabilitas',
    englishTerm: 'Discrete & Continuous Probability Distributions',
    unitName: 'Unit 2: Ringkasan Data & Peluang',
    unitOrder: 2,
    summary:
      '7 distribusi diskrit (Bernoulli, Binomial, Multinomial, Negatif Binomial, Geometrik, Hipergeometrik, Poisson) dan 6 distribusi kontinu (Uniform, Eksponensial, Normal + Tabel Z, serta pengayaan Gamma, Beta, Weibull).',
    whyItMatters:
      'Seluruh pemodelan kedatangan antrean (Poisson–Eksponensial), sampling penerimaan cacat (Binomial–Hipergeometrik), batas kendali kualitas (Normal), dan keandalan mesin (Weibull) bertumpu di topik ini.',
    estimatedMinutes: 60,
    vizType: 'stat_distribution',
    vizTitle: 'Laboratorium 13 Distribusi Diskrit & Kontinu + Z-Score Shading',
    vizCaption:
      'Bandingkan batang PMF diskrit (jumlah peluang = 1) vs kurva PDF kontinu di mana probabilitas selalu berupa LUAS area P(a ≤ X ≤ b), bukan tinggi f(x).',
    keyConcepts: [
      'Diskrit (PMF jumlah = 1): Bernoulli, Binomial, Multinomial, Binomial Negatif, Geometrik, Hipergeometrik, Poisson',
      'Kontinu (PDF luas total = 1, P(X=c)=0): Uniform, Eksponensial, Normal (Gaussian) + Standardisasi Z',
      'Hipergeometrik digunakan untuk sampling tanpa pengembalian dari populasi kecil (n/N > 0,05)',
      'Poisson memakai rata-rata λ pada segmen t; Eksponensial memodelkan waktu antar-kejadian Poisson',
      'Pengayaan: Gamma, Beta [0,1], dan Weibull untuk waktu tunggu & analisis reliabilitas',
    ],
    subtopics: [
      {
        id: 's06-s1',
        title: 'Bernoulli, Binomial & Multinomial',
        description: 'Percobaan biner tunggal, n ulangan independen, hingga k kategori hasil.',
        competency: 'Distribusi Binomial & Multinomial',
      },
      {
        id: 's06-s2',
        title: 'Binomial Negatif, Geometrik & Hipergeometrik',
        description: 'Menghitung trial hingga r sukses (atau r=1) dan sampling tanpa pengembalian.',
        competency: 'Distribusi Diskrit Lanjutan',
      },
      {
        id: 's06-s3',
        title: 'Distribusi Poisson & Contoh Defect Industri',
        description: 'Memodelkan frekuensi kejadian langka pada segmen interval waktu atau ruang.',
        competency: 'Distribusi Poisson',
      },
      {
        id: 's06-s4',
        title: 'Distribusi Kontinu Inti: Uniform, Eksponensial & Normal (Tabel Z)',
        description: 'Mengintegrasikan area kurva kontinu dan menstandardisasi x ke skor-z.',
        competency: 'Distribusi Kontinu & Tabel Z',
      },
      {
        id: 's06-s5',
        title: 'Pengayaan Gamma, Beta, Weibull & Pemilihan Model',
        description: 'Mengenali kapan memakai Gamma, Beta, atau Weibull di Teknik Industri.',
        competency: 'Pemilihan Distribusi',
      },
    ],
    keyFormulas: [
      { label: 'Binomial & Poisson', latex: 'P(x) = \\binom{n}{x} p^x (1-p)^{n-x}, \\qquad P(x) = \\frac{(\\lambda t)^x e^{-\\lambda t}}{x!}' },
      { label: 'Hipergeometrik', latex: 'P(x) = \\frac{\\binom{X}{x}\\binom{N-X}{n-x}}{\\binom{N}{n}}' },
      { label: 'Binomial Negatif (Trial ke-y untuk r sukses)', latex: 'P(Y=y) = \\binom{y-1}{r-1} p^r (1-p)^{y-r}, \\; y \\ge r' },
      { label: 'Standardisasi Normal & Eksponensial', latex: 'z = \\frac{x - \\mu}{\\sigma}, \\qquad P(X \\le t) = 1 - e^{-\\lambda t}' },
    ],
    workedExample: {
      title: 'Standardisasi Normal Kasus Antrean D(IE)msum (Guidebook hlm. 155–156)',
      problem:
        'Waktu antre di restoran D(IE)msum berdistribusi Normal dengan μ = 15 menit dan σ = 3,5 menit. Tentukan probabilitas waktu perpindahan customer menjadi 22 menit atau lebih.',
      steps: [
        { label: 'Hitung skor-z', explanation: 'Gunakan z = (x − μ) / σ.', math: 'z = \\frac{22 - 15}{3{,}5} = 2{,}00' },
        { label: 'Baca Tabel Z & komplemen ekor kanan', explanation: 'Dari Tabel Z positif, P(Z ≤ 2,00) = 0,97725.', math: 'P(X \\ge 22) = P(Z \\ge 2{,}00) = 1 - 0{,}97725 = 0{,}02275' },
      ],
      conclusion: 'Peluang waktu antre ≥ 22 menit adalah 0,02275 (sekitar 2,28%).',
    },
    prerequisites: ['stat-05'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: SRC_STAT_06,
    lessons: [
      {
        id: 'stat-06-l1',
        topicId: 'stat-06',
        subtopicId: 's06-s1',
        order: 1,
        title: 'Bernoulli Trial, Binomial & Multinomial',
        kind: 'concept',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Mengidentifikasi syarat distribusi Binomial: 2 hasil S/F, n tetap, trial independen, p konstan.',
          'Membedakan Bernoulli (n=1), Binomial (2 kategori), dan Multinomial (k kategori hasil).',
        ],
        intro:
          'Setiap eksperimen dengan peluang sukses p yang konstan dan saling independen membangun keluarga distribusi diskrit mulai dari 1 kali lemparan (Bernoulli), n kali biner (Binomial), hingga k kategori (Multinomial).',
        exploration: [
          {
            heading: 'Syarat Binomial & Contoh IE-Barber',
            body: 'Pada contoh IE-Barber, peluang refund p = 0,20 bersifat konstan dan saling independen antar-customer. Multinomial memperluas Binomial ketika tiap trial punya k kemungkinan hasil dengan p₁ + p₂ + ... + p_k = 1.',
            latex: 'P_{\\text{Bin}}(x) = \\frac{n!}{x!(n-x)!} p^x q^{n-x}',
          },
        ],
        keyFormulas: [
          { label: 'PMF Binomial', latex: 'P(X=x) = \\binom{n}{x} p^x (1-p)^{n-x}' },
          { label: 'PMF Multinomial', latex: 'P(x_1,\\dots,x_k) = \\frac{n!}{x_1!\\cdots x_k!} p_1^{x_1}\\cdots p_k^{x_k}' },
        ],
        workedExample: {
          title: 'Contoh Guidebook: IE-Barber Refund (n = 6, p = 0,2)',
          problem: 'Dari 6 customer acak dengan peluang refund 20%, berapa peluang tepat 4 customer mengajukan refund?',
          steps: [
            { label: 'Identifikasi parameter', explanation: 'n = 6, p = 0,2, q = 0,8, x = 4.' },
            { label: 'Substitusi ke rumus Binomial', explanation: 'C(6,4) = 15.', math: 'P(4) = 15 \\times (0{,}2)^4 \\times (0{,}8)^2 = 15 \\times 0{,}0016 \\times 0{,}64 = 0{,}01536 \\approx 0{,}0154' },
          ],
          conclusion: 'Peluang tepat 4 refund adalah 0,0154.',
        },
        vizType: 'stat_distribution',
        vizMode: 'binomial',
        questionIds: ['qs-06-1', 'qs-06-2', 'qs-06-3'],
        xpReward: 25,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_06,
      },
      {
        id: 'stat-06-l2',
        topicId: 'stat-06',
        subtopicId: 's06-s2',
        order: 2,
        title: 'Binomial Negatif, Geometrik & Hipergeometrik',
        kind: 'exploration',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Memahami variabel acak Y pada Binomial Negatif & Geometrik (r=1) sebagai jumlah trial hingga sukses ke-r.',
          'Menghitung peluang tanpa pengembalian pada populasi kecil (n/N > 0,05) dengan Hipergeometrik.',
        ],
        intro:
          'Berbeda dari Binomial yang mengunci n percobaan lalu menghitung x sukses, Binomial Negatif/Geometrik mengunci jumlah sukses r lalu menghitung berapa trial Y yang dibutuhkan. Sementara itu, Hipergeometrik dipakai saat pengambilan tanpa pengembalian mengubah peluang.',
        exploration: [
          {
            heading: 'Binomial Negatif vs Geometrik vs Hipergeometrik',
            body: 'Perhatikan perbedaan kondisi eksperimennya:',
            bullets: [
              'Binomial Negatif: Y = jumlah trial untuk memperoleh r sukses tetap (trial ke-y harus sukses, r−1 sukses sisanya di y−1 trial sebelumnya).',
              'Geometrik: kasus khusus Binomial Negatif dengan r = 1 (berapa trial hingga sukses pertama).',
              'Hipergeometrik: pengambilan acak n elemen TANPA pengembalian dari populasi N yang memuat X sukses (relevan saat n/N > 0,05).',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Geometrik (r=1)', latex: 'P(Y=y) = (1-p)^{y-1}p, \\quad y=1,2,\\dots' },
          { label: 'Hipergeometrik', latex: 'P(x) = \\frac{\\binom{X}{x}\\binom{N-X}{n-x}}{\\binom{N}{n}}' },
        ],
        workedExample: {
          title: 'Contoh Guidebook: PHK Acak IE-Electronics (Hipergeometrik)',
          problem: 'Dari N = 30 karyawan (X = 12 wanita, 18 pria), dipilih n = 10 orang tanpa pengembalian. Mengapa pakai Hipergeometrik dan berapa P(x ≥ 8) wanita terpilih?',
          steps: [
            { label: 'Cek syarat n/N > 0,05', explanation: '10/30 = 0,333 > 0,05 dan tanpa pengembalian sehingga tiap pengambilan dependen → Hipergeometrik.' },
            { label: 'Jumlahkan P(8)+P(9)+P(10)', explanation: 'Hitung kombinasi untuk x = 8, 9, 10.', math: 'P(x\\ge 8) \\approx 0{,}0025 + 0{,}0001 + 0 = 0{,}0026' },
          ],
          conclusion: 'Peluangnya sangat kecil (0,0026), menandakan proses pemilihan patut dicurigai tidak acak.',
        },
        vizType: 'stat_distribution',
        vizMode: 'discrete_family',
        questionIds: ['qs-06-4', 'qs-06-5', 'qs-06-6'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_06,
      },
      {
        id: 'stat-06-l3',
        topicId: 'stat-06',
        subtopicId: 's06-s3',
        order: 3,
        title: 'Distribusi Poisson untuk Kejadian per Segmen',
        kind: 'guided_practice',
        durationMinutes: 11,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung parameter rata-rata gabungan λ·t ketika interval pengamatan diskalakan t segmen.',
          'Menggunakan aturan komplemen 1 − P(X ≤ k−1) untuk peluang ekor atas P(X ≥ k).',
        ],
        intro:
          'Saat jumlah kemunculan kejadian dapat dicacah tetapi jumlah "kegagalan" tidak terdefinisi—seperti jumlah cacat per meter kain atau panggilan darurat per jam—Distribusi Poisson mengambil peran.',
        exploration: [
          {
            heading: 'Skala Segmen t pada Poisson',
            body: 'Jika λ adalah ekspektasi kejadian pada 1 segmen utuh, maka pada t segmen ekspektasinya menjadi λt. Selalu sesuaikan λt sebelum menghitung e^(−λt).',
            latex: 'P(x) = \\frac{(\\lambda t)^x e^{-\\lambda t}}{x!}',
          },
        ],
        keyFormulas: [
          { label: 'PMF Poisson', latex: 'P(X=x) = \\frac{(\\lambda t)^x e^{-\\lambda t}}{x!}' },
          { label: 'Komplemen P(X ≥ 3)', latex: 'P(X \\ge 3) = 1 - [P(0) + P(1) + P(2)]' },
        ],
        workedExample: {
          title: 'Contoh Guidebook: Cacat Kain Ecoprint IE-Boutique',
          problem: 'Standar maksimum cacat per kain (30 yard) adalah λ = 5. Pada 3 yard pertama (t = 3/30 = 0,1), ditemukan 3 cacat. Hitung P(X ≥ 3).',
          steps: [
            { label: 'Tentukan λt', explanation: 'Kalikan λ = 5 dengan proporsi segmen t = 0,1.', math: '\\lambda t = 5(0{,}1) = 0{,}5' },
            { label: 'Hitung P(0), P(1), P(2)', explanation: 'Substitusi λt = 0,5 ke PMF Poisson.', math: 'P(0)\\approx 0{,}6065,\\; P(1)\\approx 0{,}3033,\\; P(2)\\approx 0{,}0758 \\implies P(X\\le 2) \\approx 0{,}9856' },
            { label: 'Komplemen', explanation: 'Kurangkan dari 1.', math: 'P(X \\ge 3) = 1 - 0{,}986 = 0{,}014' },
          ],
          conclusion: 'Peluang muncul ≥ 3 cacat di 3 yard pertama hanya 0,014 sehingga mutu produksi perlu diaudit.',
        },
        vizType: 'stat_distribution',
        vizMode: 'poisson',
        questionIds: ['qs-06-7', 'qs-06-8'],
        xpReward: 30,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_06,
      },
      {
        id: 'stat-06-l4',
        topicId: 'stat-06',
        subtopicId: 's06-s4',
        order: 4,
        title: 'Distribusi Kontinu: Uniform, Eksponensial & Normal (Tabel Z)',
        kind: 'reasoning',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Memahami bahwa pada distribusi kontinu, P(X = c) = 0 dan probabilitas adalah LUAS interval P(a ≤ X ≤ b).',
          'Menghitung parameter Uniform, waktu tunggu Eksponensial, serta konversi z = (x − μ)/σ pada Tabel Z.',
        ],
        intro:
          'Berbeda dari grafik batang diskrit yang tingginya adalah probabilitas, pada kurva kontinu tinggi f(x) hanyalah kepadatan (density). Peluang sejati adalah LUAS daerah di bawah kurva pada rentang nilai.',
        exploration: [
          {
            heading: 'Tiga Distribusi Kontinu Inti',
            body: 'Kenali peran masing-masing model kontinu:',
            bullets: [
              'Uniform [a, b]: kepadatan konstan f(x) = 1/(b−a) di seluruh rentang (contoh ketebalan steel plate 150 ≤ Y ≤ 200), dengan μ = (a+b)/2 dan σ = (b−a)/√12.',
              'Eksponensial: waktu antar-kejadian dari proses Poisson berparameter laju λ, dengan f(x) = λe^(−λx) untuk x ≥ 0, μ = 1/λ, dan P(X ≤ t) = 1 − e^(−λt).',
              'Normal (Gaussian): kurva lonceng simetris asimtotik dengan total luas = 1; standardisasi z = (x − μ)/σ memetakan ke Normal Baku Z ~ N(0,1).',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Uniform [a,b]', latex: '\\mu = \\frac{a+b}{2}, \\qquad \\sigma = \\frac{b-a}{\\sqrt{12}}' },
          { label: 'Eksponensial CDF', latex: 'P(X \\le t) = 1 - e^{-\\lambda t}, \\qquad E[X] = \\frac{1}{\\lambda}' },
          { label: 'Skor-Z Normal', latex: 'z = \\frac{x - \\mu}{\\sigma}' },
        ],
        workedExample: {
          title: 'Contoh Gempa Berdistribusi Poisson → Waktu Tunggu Eksponensial',
          problem: 'Selama 2003–2026 (24 tahun pengamatan) terjadi 25 gempa M ≥ 6 (λ ≈ 25/24 ≈ 1,0417 per tahun). Berapa peluang terjadi setidaknya satu gempa dalam 4 tahun ke depan (waktu tunggu T ≤ 4)?',
          steps: [
            { label: 'Tentukan laju λ per tahun', explanation: 'λ = 25 / 24 ≈ 1,0417/tahun (atau 25/23 jika rentang selisih tahun).', math: '\\lambda \\approx 1{,}0417 \\text{ /tahun}' },
            { label: 'Gunakan CDF Eksponensial', explanation: 'P(T ≤ 4) = 1 − e^(−λ·4).', math: '1 - e^{-1{,}0417 \\times 4} = 1 - e^{-4{,}167} \\approx 0{,}9845' },
          ],
          conclusion: 'Dengan laju ~1,04 gempa/tahun, peluang muncul gempa dalam 4 tahun ke depan mencapai ~98,5%.',
        },
        vizType: 'stat_distribution',
        vizMode: 'normal',
        questionIds: ['qs-06-9', 'qs-06-10'],
        xpReward: 35,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_06,
      },
      {
        id: 'stat-06-l5',
        topicId: 'stat-06',
        subtopicId: 's06-s5',
        order: 5,
        title: 'Pengayaan Gamma, Beta, Weibull & Checkpoint Pemilihan Model',
        kind: 'checkpoint',
        durationMinutes: 12,
        coreTier: 'enrichment',
        learningObjectives: [
          'Mengenali domain dan peran konseptual distribusi Gamma, Beta ([0,1]), dan Weibull (reliabilitas) yang tercantum di taksonomi guidebook.',
          'Memilih distribusi diskrit atau kontinu yang tepat untuk studi kasus teknik industri.',
        ],
        intro:
          'Guidebook mencantumkan Gamma, Beta, dan Weibull dalam daftar distribusi kontinu. Materi berikut bersifat pengayaan (enrichment) untuk melengkapi peta konsep ketiganya beserta evaluasi akhir topik.',
        exploration: [
          {
            heading: 'Ringkasan Pengayaan Gamma, Beta, dan Weibull (Enrichment)',
            body: 'Ketiganya sangat penting di Teknik Industri lanjutan meskipun penurunan integralnya tidak dituntut pada level Preliminary:',
            bullets: [
              'Gamma (α, β): waktu tunggu total hingga α kejadian Poisson terjadi (untuk α=1 tereduksi menjadi Eksponensial).',
              'Beta (α, β): terdefinisi ketat pada rentang [0, 1], sangat cocok memodelkan proporsi, persentase cacat acak, atau rasio peluang.',
              'Weibull (k, λ): memodelkan umur pakai komponen (reliability engineering); k < 1 mencerminkan kegagalan dini, k = 1 laju konstan (Eksponensial), dan k > 1 keausan.',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Beta Support', latex: 'X \\in [0, 1], \\quad f(x) \\propto x^{\\alpha - 1}(1-x)^{\\beta - 1}' },
          { label: 'Weibull Reliability R(t)', latex: 'R(t) = 1 - F(t) = e^{-(t/\\lambda)^k}' },
        ],
        workedExample: {
          title: 'Pemilihan Distribusi dari Konteks Masalah Industri',
          problem: 'Cocokkan tiga kasus: (1) umur bearing mesin hingga aus dengan laju kerusakan meningkat, (2) variasi proporsi tingkat hasil reaksi kimia 0–100%, (3) waktu tunggu kumulatif 5 paket berturut-turut.',
          steps: [
            { label: 'Kasus (1) keausan meningkat', explanation: 'Weibull dengan parameter bentuk k > 1.' },
            { label: 'Kasus (2) proporsi [0,1]', explanation: 'Distribusi Beta.' },
            { label: 'Kasus (3) waktu tunggu ke-5', explanation: 'Distribusi Gamma (α = 5).' },
          ],
          conclusion: '(1) Weibull, (2) Beta, (3) Gamma.',
        },
        vizType: 'stat_distribution',
        vizMode: 'continuous_enrichment',
        questionIds: ['qs-06-11', 'qs-06-12'],
        checkpointPassThreshold: 0.7,
        xpReward: 45,
        verificationStatus: 'verified_against_guidebook',
        sourceRef: SRC_STAT_06,
      },
    ],
  },
];
