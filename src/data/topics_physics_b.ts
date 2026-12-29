import type { SourceReference, Topic } from '../types/academy';

const SRC_PHYS_6_10: SourceReference = {
  documentName: 'Guidebook IE 101 22nd Edition & Referensi Fisika Dasar (Halliday, Resnick, Walker; Young & Freedman)',
  page: 'hlm. 16 (Kisi-kisi Resmi)',
  section: 'Kisi-kisi Babak Preliminary: Fisika 6–10',
  sectionId: 'prelim-phys-6-10',
  note: 'Judul topik cocok dengan kisi-kisi guidebook (hlm. 16). Guidebook tidak memuat bab pembahasan Fisika; materi disusun berbasis referensi akademik tervalidasi secara dimensi dan hukum fisika.',
};

export const PHYSICS_TOPICS_B: Topic[] = [
  // ==================== 6. Gelombang dan Bunyi ====================
  {
    id: 'phys-06',
    worldId: 'physics',
    order: 6,
    title: 'Gelombang dan Bunyi',
    englishTerm: 'Waves, Standing Waves & Acoustics',
    unitName: 'Unit 3: Gelombang & Termodinamika',
    unitOrder: 3,
    summary:
      'Besaran gelombang mekanik (v = λf, f = 1/T), superposisi, gelombang stasioner dawai (simpul dan perut), intensitas bunyi & taraf intensitas (desibel), Efek Doppler, serta pengayaan pipa organa.',
    whyItMatters:
      'Pengendalian kebisingan lantai pabrik (desibel OSHA), sensor jarak ultrasonik pada otomasi, dan analisis getaran resonansi struktur mesin.',
    estimatedMinutes: 50,
    vizType: 'phys_wave',
    vizTitle: 'Simulator Gelombang Berjalan, Stasioner (Simpul/Perut) & Efek Doppler',
    vizCaption:
      'Eksplorasi λ, f, dan superposisi dua gelombang; inspeksi jumlah simpul dan perut pada harmonik dawai ke-n; atau uji pergeseran frekuensi Efek Doppler dan skala logaritmik desibel.',
    keyConcepts: [
      'Cepat rambat gelombang v = λf ditentukan medium (pada dawai v = √(F/μ)), sedangkan frekuensi f ditentukan sumber',
      'Gelombang stasioner dawai berujung terikat ke-n memiliki λ_n = 2L/n, dengan (n+1) simpul dan n perut',
      'Taraf intensitas bunyi bersifat logaritmik β = 10 log₁₀(I/I₀): 10× sumber identik menaikkan +10 dB',
      'Efek Doppler f_p = ((v ± v_p)/(v ∓ v_s)) f_s: mendekat memperbesar f_p',
    ],
    subtopics: [
      { id: 'p06-s1', title: 'Besaran Dasar Gelombang & Superposisi', description: 'Menghubungkan panjang gelombang, frekuensi, periode, dan interferensi.', competency: 'Gelombang Mekanik' },
      { id: 'p06-s2', title: 'Gelombang Stasioner Dawai (Simpul & Perut)', description: 'Menghitung frekuensi harmonik f_n dan letak simpul/perut.', competency: 'Gelombang Stasioner' },
      { id: 'p06-s3', title: 'Intensitas Bunyi, Desibel & Efek Doppler', description: 'Menghitung taraf intensitas gabungan sumber dan pergeseran frekuensi relatif.', competency: 'Akustik & Doppler' },
      { id: 'p06-s4', title: 'Resonansi Pipa Organa Terbuka vs Tertutup (Enrichment)', description: 'Membedakan pola harmonik genap-ganjil vs ganjil saja.', competency: 'Pipa Organa' },
    ],
    keyFormulas: [
      { label: 'Cepat Rambat & Melde', latex: 'v = \\lambda f, \\qquad v_{\\text{dawai}} = \\sqrt{\\frac{F}{\\mu}}' },
      { label: 'Harmonik Dawai Ujung Tetap', latex: 'f_n = \\frac{n v}{2L}, \\qquad \\text{Simpul} = n + 1,\\; \\text{Perut} = n' },
      { label: 'Taraf Intensitas & Doppler', latex: '\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right), \\qquad f_p = \\frac{v \\pm v_p}{v \\mp v_s} f_s' },
    ],
    workedExample: {
      title: 'Kenaikan Taraf Intensitas & Efek Doppler Sirene',
      problem:
        'Sebuah mesin menghasilkan taraf intensitas 60 dB di jarak tertentu. Jika 10 mesin identik dinyalakan serentak di jarak yang sama, berapa taraf intensitas totalnya?',
      steps: [
        { label: 'Gunakan sifat logaritmik β₂ = β₁ + 10 log₁₀(n)', explanation: 'Jumlah sumber identik n = 10 melipatgandakan intensitas total menjadi 10 I₁.', math: '\\beta_2 = 60 + 10\\log_{10}(10) = 60 + 10(1) = 70\\text{ dB}' },
      ],
      conclusion: '10 mesin identik menaikkan taraf intensitas menjadi 70 dB (bukan 600 dB!).',
    },
    prerequisites: ['phys-01'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_6_10,
    lessons: [
      {
        id: 'phys-06-l1',
        topicId: 'phys-06',
        subtopicId: 'p06-s1',
        order: 1,
        title: 'Besaran Gelombang (λ, f, T, v = λf) & Superposisi',
        kind: 'concept',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Membaca panjang gelombang λ dan amplitudo dari persamaan atau grafik gelombang sinusoidal.',
          'Menjelaskan interferensi konstruktif dan destruktif pada superposisi dua gelombang.',
        ],
        intro:
          'Gelombang merambatkan energi tanpa memindahkan materi medium secara permanen. Dari persamaan y(x,t) = A sin(ωt − kx), seluruh parameter gelombang langsung terbaca.',
        exploration: [
          {
            heading: 'Persamaan Gelombang Berjalan',
            body: 'Bilangan gelombang k = 2π/λ dan frekuensi sudut ω = 2πf sehingga cepat rambat v = ω/k = λf. Ketika dua gelombang sefase bertemu, amplitudo menjumlah (konstruktif); jika berlawanan fase 180°, saling melemahkan (destruktif).',
          },
        ],
        keyFormulas: [
          { label: 'Fase & Cepat Rambat', latex: 'y(x,t) = A\\sin(2\\pi f t \\mp \\frac{2\\pi}{\\lambda}x), \\qquad v = \\frac{\\omega}{k} = \\lambda f' },
        ],
        workedExample: {
          title: 'Ekstrak λ dan f dari Persamaan y(x,t)',
          problem: 'Gelombang transversal mengikuti y = 0,04 sin(20π t − 4π x) dalam SI. Hitung frekuensi f, panjang gelombang λ, dan cepat rambat v.',
          steps: [
            { label: 'Cocokkan ω = 2πf dan k = 2π/λ', explanation: 'ω = 20π → f = 10 Hz; k = 4π → λ = 2π/(4π) = 0,5 m.', math: 'v = \\lambda f = 0{,}5 \\times 10 = 5\\text{ m/s}' },
          ],
          conclusion: 'f = 10 Hz, λ = 0,5 m, dan v = 5 m/s ke arah +x.',
        },
        vizType: 'phys_wave',
        vizMode: 'wave',
        questionIds: ['qp-06-1', 'qp-06-2'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-06-l2',
        topicId: 'phys-06',
        subtopicId: 'p06-s2',
        order: 2,
        title: 'Gelombang Stasioner Dawai, Simpul & Perut',
        kind: 'exploration',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung cepat rambat dawai lewat Hukum Melde v = √(F/μ).',
          'Menentukan frekuensi nada dasar hingga harmonik ke-n serta jumlah simpul dan perutnya.',
        ],
        intro:
          'Saat gelombang datang dan gelombang pantul berujung terikat bertemu pada dawai sepanjang L, terbentuk gelombang berdiri dengan titik diam (simpul/node) dan titik simpangan maksimal (perut/antinode).',
        exploration: [
          {
            heading: 'Pola Harmonik Dawai Terikat Dua Ujung',
            body: 'Nada dasar (n = 1) memuat ½λ sepanjang dawai (2 simpul di ujung, 1 perut di tengah). Harmonik ke-n memiliki n perut, n + 1 simpul, dan frekuensi f_n = n·f₁.',
          },
        ],
        keyFormulas: [
          { label: 'Hukum Melde & Harmonik ke-n', latex: 'v = \\sqrt{\\frac{F L}{m}}, \\qquad f_n = \\frac{n}{2L}\\sqrt{\\frac{F}{\\mu}}' },
        ],
        workedExample: {
          title: 'Nada Atas Pertama (Harmonik ke-2) Dawai',
          problem: 'Dawai sepanjang L = 1 m bermassa 10 gram (μ = 0,01 kg/m) ditegangkan gaya F = 100 N. Hitung kecepatan gelombang dan frekuensi nada atas pertama (n = 2).',
          steps: [
            { label: 'Hitung v dari Melde', explanation: '√(100 / 0,01) = √10.000 = 100 m/s.' },
            { label: 'Hitung f₂', explanation: 'n = 2 pada L = 1 m.', math: 'f_2 = \\frac{2(100)}{2(1)} = 100\\text{ Hz}' },
          ],
          conclusion: 'Cepat rambat v = 100 m/s, f₂ = 100 Hz (3 simpul dan 2 perut).',
        },
        vizType: 'phys_wave',
        vizMode: 'standing',
        questionIds: ['qp-06-3', 'qp-06-4'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-06-l3',
        topicId: 'phys-06',
        subtopicId: 'p06-s3',
        order: 3,
        title: 'Intensitas Bunyi (Desibel) & Efek Doppler',
        kind: 'guided_practice',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Mengonversi intensitas bunyi W/m² ke skala dB dan menghitung efek jarak β₂ = β₁ − 20 log(r₂/r₁).',
          'Menentukan tanda ± pembilang dan penyebut Efek Doppler berdasarkan arah gerak pengamat dan sumber.',
        ],
        intro:
          'Bunyi melemah menurut hukum kuadrat terbalik I = P/(4πr²) dan dirasakan telinga secara logaritmik (dB). Bila sumber atau pendengar bergerak relatif, frekuensi yang terdengar bergeser mengikuti Efek Doppler.',
        exploration: [
          {
            heading: 'Aturan Tanda Efek Doppler',
            body: 'Selalu ingat prinsip fisiknya: bila jarak makin DEKAT frekuensi naik (pembilang +, penyebut −). Bila menjauh frekuensi turun (pembilang −, penyebut +).',
          },
        ],
        keyFormulas: [
          { label: 'Perubahan Jarak Desibel', latex: '\\beta_2 = \\beta_1 - 20\\log_{10}\\left(\\frac{r_2}{r_1}\\right)' },
          { label: 'Efek Doppler Umum', latex: 'f_p = \\frac{v \\pm v_p}{v \\mp v_s} f_s' },
        ],
        workedExample: {
          title: 'Ambulans Mendekati Pengamat Diam',
          problem: 'Ambulans berbunyi f_s = 640 Hz melaju mendekati pengamat diam (v_p = 0) dengan v_s = 20 m/s. Cepat rambat bunyi di udara v = 340 m/s. Hitung frekuensi terdengar f_p.',
          steps: [
            { label: 'Sumber mendekat → penyebut dikurangi', explanation: 'v − v_s = 340 − 20 = 320 m/s.', math: 'f_p = \\frac{340}{320} \\times 640 = 680\\text{ Hz}' },
          ],
          conclusion: 'Pengamat mendengar frekuensi lebih tinggi sebesar 680 Hz.',
        },
        vizType: 'phys_wave',
        vizMode: 'doppler',
        questionIds: ['qp-06-5', 'qp-06-6', 'qp-06-7'],
        xpReward: 35,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-06-l4',
        topicId: 'phys-06',
        subtopicId: 'p06-s4',
        order: 4,
        title: 'Pipa Organa (Enrichment) & Checkpoint Gelombang–Bunyi',
        kind: 'checkpoint',
        durationMinutes: 12,
        coreTier: 'enrichment',
        learningObjectives: [
          'Membedakan perbandingan frekuensi harmonik pipa organa terbuka (1:2:3) vs tertutup (1:3:5).',
          'Menuntaskan evaluasi menyeluruh gelombang, stasioner, dB, dan Doppler.',
        ],
        intro:
          'Pipa organa terbuka membentuk perut di kedua ujung sehingga pola panjangnya sama seperti dawai (f_n = n·v/(2L)), sedangkan pipa tertutup membentuk simpul di ujung tertutup dan hanya memunculkan harmonik ganjil!',
        exploration: [
          {
            heading: 'Pipa Terbuka vs Pipa Tertutup',
            body: 'Pada pipa terbuka nada dasar L = ½λ; pada pipa tertutup nada dasar L = ¼λ sehingga nada dasarnya bernada satu oktaf lebih rendah untuk panjang L yang sama.',
          },
        ],
        keyFormulas: [
          { label: 'Pipa Terbuka vs Tertutup', latex: 'f_{n,\\text{terbuka}} = \\frac{nv}{2L}, \\qquad f_{n,\\text{tertutup}} = \\frac{(2n-1)v}{4L}' },
        ],
        workedExample: {
          title: 'Nada Dasar Pipa Tertutup L = 0,85 m',
          problem: 'Pipa organa tertutup panjang 0,85 m beresonansi pada nada dasar (v = 340 m/s). Hitung f₁.',
          steps: [
            { label: 'Terapkan f₁ = v / (4L)', explanation: '4L = 3,4 m.', math: 'f_1 = \\frac{340}{4(0{,}85)} = 100\\text{ Hz}' },
          ],
          conclusion: 'Frekuensi nada dasar pipa tertutup adalah 100 Hz (harmonik berikutnya 300 Hz, 500 Hz).',
        },
        vizType: 'phys_wave',
        vizMode: 'standing',
        questionIds: ['qp-06-8', 'qp-06-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
    ],
  },

  // ==================== 7. Kalor dan Perpindahan Panas ====================
  {
    id: 'phys-07',
    worldId: 'physics',
    order: 7,
    title: 'Kalor dan Perpindahan Panas',
    englishTerm: 'Heat, Calorimetry & Heat Transfer',
    unitName: 'Unit 3: Gelombang & Termodinamika',
    unitOrder: 3,
    summary:
      'Suhu & pemuaian, kalor sensibel Q = mcΔT, kalor laten Q = mL pada kurva pemanasan, Asas Black pada kalorimetri, serta tiga mekanisme perpindahan panas (Konduksi, Konveksi, Radiasi Stefan-Boltzmann).',
    whyItMatters:
      'Perancangan penukar kalor (heat exchanger), isolasi dinding tungku, pendinginan komponen elektronik, dan neraca energi proses termal industri.',
    estimatedMinutes: 44,
    vizType: 'phys_heat',
    vizTitle: 'Simulator Kurva Pemanasan, Kalorimetri Asas Black & 3 Laju Perpindahan Kalor',
    vizCaption:
      'Tambahkan energi Q untuk melacak dataran perubahan wujud (Q = mL), campurkan dua zat untuk mencari suhu setimbang Asas Black, serta bandingkan laju Konduksi, Konveksi, dan Radiasi T⁴.',
    keyConcepts: [
      'Kalor mengubah suhu (Q = mcΔT) ATAU mengubah wujud pada suhu tetap (Q = mL)',
      'Asas Black (sistem terisolasi): Q_lepas = Q_terima menghasilkan suhu campuran setimbang T_eq',
      'Konduksi zat padat: H = k A ΔT / d (hukum Fourier)',
      'Konveksi fluida: H = h A ΔT; Radiasi benda hitam/kelabu: H = e σ A (T⁴ − T₀⁴) dalam Kelvin mutlak!',
    ],
    subtopics: [
      { id: 'p07-s1', title: 'Kalor Sensibel, Kalor Laten & Kurva Pemanasan', description: 'Menghitung total kalor pemanasan es–air–uap lintas fase.', competency: 'Kalor & Perubahan Wujud' },
      { id: 'p07-s2', title: 'Asas Black & Kalorimetri Campuran', description: 'Menentukan suhu akhir setimbang dua atau lebih zat tercampur.', competency: 'Kalorimetri Asas Black' },
      { id: 'p07-s3', title: 'Konduksi, Konveksi & Radiasi Termal', description: 'Membedakan hukum laju kalor H (Watt) pada ketiga mekanisme.', competency: 'Perpindahan Panas' },
    ],
    keyFormulas: [
      { label: 'Kalor Sensibel & Laten', latex: 'Q = m c \\Delta T, \\qquad Q = m L' },
      { label: 'Asas Black', latex: 'm_1 c_1 (T_1 - T_{\\text{eq}}) = m_2 c_2 (T_{\\text{eq}} - T_2)' },
      { label: 'Konduksi, Konveksi & Radiasi', latex: 'H_{\\text{kond}} = \\frac{kA\\Delta T}{d},\\; H_{\\text{konv}} = hA\\Delta T,\\; H_{\\text{rad}} = e\\sigma A (T^4 - T_0^4)' },
    ],
    workedExample: {
      title: 'Asas Black Campuran Logam Panas dan Air',
      problem:
        'Sepotong besi bermassa 2 kg (c_besi = 450 J/kg·K) bersuhu 100 °C dicelupkan ke dalam 1 kg air (c_air = 4.200 J/kg·K) bersuhu 25 °C dalam wadah terisolasi. Hitung suhu setimbang T_eq.',
      steps: [
        { label: 'Tuliskan Q_lepas = Q_terima', explanation: 'Besi melepas kalor dari 100 °C ke T_eq; air menyerap dari 25 °C ke T_eq.', math: '2(450)(100 - T_{\\text{eq}}) = 1(4.200)(T_{\\text{eq}} - 25)' },
        { label: 'Selesaikan persamaan linear', explanation: '900(100 − T) = 4.200(T − 25) → bagi 300 menjadi 3(100−T) = 14(T−25).', math: '300 - 3T = 14T - 350 \\implies 17T = 650 \\implies T_{\\text{eq}} \\approx 38{,}24\\ ^\\circ\\text{C}' },
      ],
      conclusion: 'Suhu campuran setimbang mencapai sekitar 38,24 °C.',
    },
    prerequisites: ['phys-03'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_6_10,
    lessons: [
      {
        id: 'phys-07-l1',
        topicId: 'phys-07',
        subtopicId: 'p07-s1',
        order: 1,
        title: 'Kalor Jenis, Kalor Laten & Kurva Pemanasan Air',
        kind: 'concept',
        durationMinutes: 14,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan bagian miring kurva pemanasan (suhu naik, Q = mcΔT) dan dataran mendatar (ubah wujud, Q = mL).',
          'Menjaga konsistensi satuan gram–kalori vs kilogram–Joule.',
        ],
        intro:
          'Saat es dipanaskan hingga menjadi uap, suhunya TIDAK terus naik. Di 0 °C dan 100 °C seluruh kalor terserap untuk memutus ikatan fase (kalor laten) pada suhu konstan.',
        exploration: [
          {
            heading: 'Lima Tahap Es (−20 °C) Menjadi Uap (> 100 °C)',
            body: 'Pastikan menjumlahkan Q tiap segmen yang dilewati; jangan pernah mengalikan langsung suhu awal ke suhu akhir apabila melewati titik lebur atau titik didih!',
          },
        ],
        keyFormulas: [
          { label: 'Kalor Total Lintas Fase', latex: 'Q_{\\text{total}} = \\sum m c_i \\Delta T_i + \\sum m L_j' },
        ],
        workedExample: {
          title: 'Meleburkan Es 0 °C Hingga Jadi Air 20 °C',
          problem: 'Berapa kalor total untuk mengubah 0,5 kg es pada 0 °C menjadi air bersuhu 20 °C? (L_es = 336.000 J/kg, c_air = 4.200 J/kg·K)',
          steps: [
            { label: 'Kalor lebur es di 0 °C', explanation: 'Q₁ = m L.', math: 'Q_1 = 0{,}5 \\times 336.000 = 168.000\\text{ J}' },
            { label: 'Kalor menaikkan air 0 → 20 °C', explanation: 'Q₂ = m c ΔT.', math: 'Q_2 = 0{,}5 \\times 4.200 \\times 20 = 42.000\\text{ J}' },
          ],
          conclusion: 'Total kalor yang diperlukan = 168.000 + 42.000 = 210.000 J (210 kJ).',
        },
        vizType: 'phys_heat',
        vizMode: 'heating',
        questionIds: ['qp-07-1', 'qp-07-2', 'qp-07-3'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-07-l2',
        topicId: 'phys-07',
        subtopicId: 'p07-s2',
        order: 2,
        title: 'Asas Black & Kalorimetri Kesetimbangan Termal',
        kind: 'exploration',
        durationMinutes: 14,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung suhu campuran T_eq antara dua benda berbeda massa dan kalor jenis.',
          'Memeriksa kasus es tidak seluruhnya melebur (suhu akhir tertahan di 0 °C).',
        ],
        intro:
          'Dalam sistem terisolasi (kalorimeter ideal), kalor yang dilepas zat bersuhu lebih tinggi tepat sama dengan kalor yang diserap zat bersuhu lebih rendah hingga keduanya mencapai suhu setimbang yang sama.',
        exploration: [
          {
            heading: 'Waspadai Campuran Es + Air Hangat',
            body: 'Bila mencampur es 0 °C dengan air hangat, hitung dulu energi maksimum yang bisa dilepas air sampai turun ke 0 °C, lalu bandingkan dengan m_es·L. Jika lebih kecil, sebagian es belum melebur dan T_eq = 0 °C!',
          },
        ],
        keyFormulas: [
          { label: 'Suhu Setimbang Tanpa Ubah Fase', latex: 'T_{\\text{eq}} = \\frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}' },
        ],
        workedExample: {
          title: 'Mencampur Air Panas dan Air Dingin',
          problem: '200 g air bersuhu 80 °C dicampur dengan 300 g air bersuhu 30 °C dalam wadah adiabatik. Tentukan suhu akhir campuran.',
          steps: [
            { label: 'Karena c sama, bobot cukup pakai massa', explanation: '(200×80 + 300×30) / (200 + 300).', math: 'T_{\\text{eq}} = \\frac{16.000 + 9.000}{500} = 50\\ ^\\circ\\text{C}' },
          ],
          conclusion: 'Suhu akhir campuran tepat 50 °C.',
        },
        vizType: 'phys_heat',
        vizMode: 'calorimetry',
        questionIds: ['qp-07-4', 'qp-07-5', 'qp-07-6'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-07-l3',
        topicId: 'phys-07',
        subtopicId: 'p07-s3',
        order: 3,
        title: 'Konduksi, Konveksi, Radiasi & Checkpoint Kalor',
        kind: 'checkpoint',
        durationMinutes: 16,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan konduksi (H ∝ kAΔT/d), konveksi (H = hAΔT), dan radiasi (H ∝ T⁴ dalam Kelvin).',
          'Menuntaskan uji evaluasi kalor, kalorimetri, dan laju perpindahan panas.',
        ],
        intro:
          'Panas berpindah dari suhu tinggi ke rendah melalui tiga jalur fisik berbeda: getaran partikel tanpa aliran massa (konduksi), sirkulasi fluida (konveksi), dan gelombang elektromagnetik tanpa medium (radiasi).',
        exploration: [
          {
            heading: 'Aturan Kelvin Wajib pada Hukum Stefan-Boltzmann',
            body: 'Berbeda dengan konduksi/konveksi yang hanya memakai ΔT (°C maupun K sama nilainya), radiasi memakai PANGKAT EMPAT suhu mutlak T⁴. Wajib konversi °C → K (+273,15 atau +273)!',
          },
        ],
        keyFormulas: [
          { label: 'Laju Radiasi Bersih', latex: 'H_{\\text{rad}} = e\\sigma A \\left(T_{\\text{K}}^4 - T_{0,\\text{K}}^4\\right), \\quad \\sigma \\approx 5{,}67\\times 10^{-8}\\text{ W}\\cdot\\text{m}^{-2}\\text{K}^{-4}' },
        ],
        workedExample: {
          title: 'Konduksi Batang Logam & Skala Radiasi',
          problem: 'Pelat kaca luas A = 2 m² tebal d = 0,01 m (k = 0,8 W/m·K) memisahkan suhu 30 °C dan 20 °C. Hitung laju hantaran konduksi H.',
          steps: [
            { label: 'Hitung H = k A ΔT / d', explanation: 'ΔT = 30 − 20 = 10 K.', math: 'H = \\frac{0{,}8 \\times 2 \\times 10}{0{,}01} = 1.600\\text{ W}' },
          ],
          conclusion: 'Laju konduksi panas menembus kaca adalah 1.600 Watt.',
        },
        vizType: 'phys_heat',
        vizMode: 'transfer',
        questionIds: ['qp-07-7', 'qp-07-8', 'qp-07-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
    ],
  },

  // ==================== 8. Listrik Dinamis ====================
  {
    id: 'phys-08',
    worldId: 'physics',
    order: 8,
    title: 'Listrik Dinamis',
    englishTerm: 'DC Circuits, Ohm & Kirchhoff Laws',
    unitName: 'Unit 4: Kelistrikan & Momentum',
    unitOrder: 4,
    summary:
      'Arus listrik & hambatan kawat R = ρL/A, Hukum Ohm (V = IR), rangkaian seri–paralel–kombinasi (arus tiap cabang & tegangan jepit tiap resistor), Hukum I & II Kirchhoff, serta energi & daya listrik.',
    whyItMatters:
      'Analisis distribusi daya panel kontrol otomasi, penentuan pengaman sekering terhadap arus lebih, dan optimasi efisiensi sistem kelistrikan pabrik.',
    estimatedMinutes: 50,
    vizType: 'phys_circuit',
    vizTitle: 'Simulator Rangkaian DC (Tunggal, Seri, Paralel & Kombinasi R₁ + R₂∥R₃)',
    vizCaption:
      'Ubah topologi rangkaian, tegangan V, serta nilai R₁, R₂, R₃ untuk mengamati arus tiap cabang (I₁, I₂, I₃), penurunan tegangan (V₁, V₂, V₃), dan kekekalan daya ∑P = VI.',
    keyConcepts: [
      'Hambatan kawat R = ρ L / A sebanding panjang dan berbanding terbalik luas penampang',
      'Seri: arus sama I₁ = I₂ = I_tot, tegangan terbagi V = V₁ + V₂, R_eq = R₁ + R₂',
      'Paralel: tegangan sama V₁ = V₂ = V, arus terbagi I_tot = I₁ + I₂, 1/R_eq = 1/R₁ + 1/R₂',
      'Kirchhoff: ∑I_masuk = ∑I_keluar (KCL) dan ∑ε + ∑IR = 0 dalam loop tertutup (KVL); Daya P = VI = I²R = V²/R',
    ],
    subtopics: [
      { id: 'p08-s1', title: 'Arus Listrik, Hambatan Kawat & Hukum Ohm', description: 'Menghitung Q = It, R = ρL/A, dan hubungan linear V = IR.', competency: 'Hukum Ohm & Hambatan' },
      { id: 'p08-s2', title: 'Rangkaian Seri, Paralel & Kombinasi', description: 'Menyelesaikan R_eq, arus cabang, dan pembagi tegangan.', competency: 'Analisis Seri–Paralel' },
      { id: 'p08-s3', title: 'Hukum I & II Kirchhoff & Tegangan Jepit', description: 'Menyelesaikan rangkaian loop dengan hambatan dalam r dan dua sumber GGL.', competency: 'Hukum Kirchhoff' },
      { id: 'p08-s4', title: 'Energi, Daya Listrik & Biaya Pemakaian', description: 'Membandingkan P = I²R pada seri vs P = V²/R pada paralel serta kWh.', competency: 'Daya & Energi Listrik' },
    ],
    keyFormulas: [
      { label: 'Ohm & Hambatan Jenis', latex: 'V = I R, \\qquad R = \\rho\\frac{L}{A}' },
      { label: 'Seri & Paralel', latex: 'R_{\\text{seri}} = \\sum R_i, \\qquad \\frac{1}{R_{\\text{par}}} = \\sum \\frac{1}{R_i}' },
      { label: 'Kirchhoff & Daya', latex: '\\sum I_{\\text{masuk}} = \\sum I_{\\text{keluar}}, \\quad \\sum \\varepsilon - \\sum IR = 0, \\quad P = VI = I^2R = \\frac{V^2}{R}' },
    ],
    workedExample: {
      title: 'Rangkaian Kombinasi R₁ = 2 Ω Seri dengan (R₂ = 6 Ω ∥ R₃ = 3 Ω)',
      problem:
        'Sumber DC V = 12 V dihubungkan dengan R₁ = 2 Ω yang tersusun seri terhadap cabang paralel R₂ = 6 Ω dan R₃ = 3 Ω. Hitung arus total dan arus yang melewati R₂.',
      steps: [
        { label: 'Hitung hambatan paralel R₂₃', explanation: '1/R₂₃ = 1/6 + 1/3 = 3/6 = 1/2.', math: 'R_{23} = 2\\ \\Omega, \\qquad R_{\\text{eq}} = R_1 + R_{23} = 2 + 2 = 4\\ \\Omega' },
        { label: 'Hitung arus total & tegangan paralel V₂₃', explanation: 'I_tot = 12 / 4 = 3 A; V₂₃ = I_tot · R₂₃.', math: 'V_{23} = 3 \\times 2 = 6\\text{ V}, \\qquad I_2 = \\frac{V_{23}}{R_2} = \\frac{6}{6} = 1\\text{ A}' },
      ],
      conclusion: 'Arus total = 3 A (terpecah menjadi I₂ = 1 A di 6 Ω dan I₃ = 2 A di 3 Ω).',
    },
    prerequisites: ['phys-03'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_6_10,
    lessons: [
      {
        id: 'phys-08-l1',
        topicId: 'phys-08',
        subtopicId: 'p08-s1',
        order: 1,
        title: 'Arus, Hambatan Kawat (R = ρL/A) & Hukum Ohm',
        kind: 'concept',
        durationMinutes: 11,
        coreTier: 'core',
        learningObjectives: [
          'Menghubungkan muatan total Q = I·t dan arus listrik.',
          'Menghitung perubahan hambatan kawat ketika ditarik memanjang (volume tetap!).',
        ],
        intro:
          'Bila sebuah kawat bervolume tetap ditarik hingga panjangnya menjadi 2L, luas penampangnya otomatis menyusut menjadi ½A—sehingga hambatannya melonjak menjadi 4 kali lipat!',
        exploration: [
          {
            heading: 'Hati-hati Soal Kawat Ditarik Memanjang',
            body: 'Karena volume V = A·L konstan, R = ρL/A = ρL²/V ∝ L². Panjang 2× membuat hambatan 4×.',
          },
        ],
        keyFormulas: [
          { label: 'Volume Konstan', latex: 'R = \\rho\\frac{L}{A} \\implies \\frac{R_2}{R_1} = \\left(\\frac{L_2}{L_1}\\right)^2 \\text{ (jika ditarik)}' },
        ],
        workedExample: {
          title: 'Hukum Ohm & Muatan Mengalir',
          problem: 'Resistor 15 Ω diberi beda potensial 30 V selama 10 detik. Hitung arus listrik dan total muatan yang mengalir.',
          steps: [
            { label: 'Hitung arus dan muatan', explanation: 'I = V/R dan Q = I·t.', math: 'I = \\frac{30}{15} = 2\\text{ A}, \\qquad Q = 2 \\times 10 = 20\\text{ C}' },
          ],
          conclusion: 'Arus = 2 A dan muatan mengalir = 20 Coulomb.',
        },
        vizType: 'phys_circuit',
        vizMode: 'ohm',
        questionIds: ['qp-08-1', 'qp-08-2'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-08-l2',
        topicId: 'phys-08',
        subtopicId: 'p08-s2',
        order: 2,
        title: 'Rangkaian Seri, Paralel & Kombinasi',
        kind: 'exploration',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Menyederhanakan rangkaian kombinasi langkah demi langkah dari bagian terdalam.',
          'Menghitung arus cabang (current divider) dan pembagi tegangan (voltage divider).',
        ],
        intro:
          'Pada cabang paralel, arus selalu lebih banyak mengalir ke hambatan yang lebih kecil (I₁ : I₂ = 1/R₁ : 1/R₂), sementara tegangan kedua cabang identik.',
        exploration: [
          {
            heading: 'Aturan Emas Seri vs Paralel',
            body: 'Menambah resistor baru secara SERI selalu memperbesar R_eq dan mengecilkan arus sumber. Menambah resistor baru secara PARALEL selalu memperkecil R_eq dan memperbesar arus sumber.',
          },
        ],
        keyFormulas: [
          { label: 'Dua Resistor Paralel', latex: 'R_{\\text{par}} = \\frac{R_1 R_2}{R_1 + R_2}' },
        ],
        workedExample: {
          title: 'Pembagi Tegangan Seri',
          problem: 'Sumber 24 V mengalir ke R₁ = 4 Ω dan R₂ = 8 Ω seri. Hitung tegangan pada R₂.',
          steps: [
            { label: 'Hitung arus seri & V₂', explanation: 'R_eq = 12 Ω → I = 24/12 = 2 A.', math: 'V_2 = I R_2 = 2 \\times 8 = 16\\text{ V}' },
          ],
          conclusion: 'Tegangan pada R₂ adalah 16 V (dan pada R₁ sebesar 8 V).',
        },
        vizType: 'phys_circuit',
        vizMode: 'series_parallel',
        questionIds: ['qp-08-3', 'qp-08-4', 'qp-08-5'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-08-l3',
        topicId: 'phys-08',
        subtopicId: 'p08-s3',
        order: 3,
        title: 'Hukum Kirchhoff (KCL & KVL) serta Hambatan Dalam',
        kind: 'reasoning',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Menulis persamaan Hukum II Kirchhoff (∑ε + ∑IR = 0) dengan tanda GGL yang konsisten.',
          'Membedakan GGL baterai (ε) dan tegangan jepit (V_jepit = ε − I r).',
        ],
        intro:
          'Saat rangkaian memuat lebih dari satu sumber GGL atau baterai memiliki hambatan dalam r, Hukum I (konservasi muatan di simpul) dan Hukum II Kirchhoff (konservasi energi di loop) menyelesaikan arus secara eksak.',
        exploration: [
          {
            heading: 'Konvensi Arah Loop KVL',
            body: 'Ikuti satu arah putaran loop: saat melewati baterai dari kutub − ke +, catat +ε (sebaliknya −ε). Saat searah arus asumsi melintasi resistor R, catat penurunan −I·R.',
          },
        ],
        keyFormulas: [
          { label: 'Tegangan Jepit Baterai', latex: 'I = \\frac{\\varepsilon}{R + r}, \\qquad V_{\\text{jepit}} = \\varepsilon - I r = I R' },
        ],
        workedExample: {
          title: 'Loop Tunggal Dua Baterai Saling Berlawanan',
          problem: 'Sebuah loop berisi ε₁ = 12 V (r₁ = 1 Ω), ε₂ = 6 V berlawanan kutub (r₂ = 1 Ω), dan resistor luar R = 4 Ω. Hitung besar arus loop.',
          steps: [
            { label: 'Jumlahkan GGL netto dan R total', explanation: 'Karena saling berlawanan, ε_netto = 12 − 6 = 6 V; R_total = 4 + 1 + 1 = 6 Ω.', math: 'I = \\frac{12 - 6}{4 + 1 + 1} = 1\\text{ A}' },
          ],
          conclusion: 'Arus mengalir sebesar 1 A sesuai arah GGL yang lebih besar (12 V).',
        },
        vizType: 'phys_circuit',
        vizMode: 'mixed',
        questionIds: ['qp-08-6', 'qp-08-7'],
        xpReward: 35,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-08-l4',
        topicId: 'phys-08',
        subtopicId: 'p08-s4',
        order: 4,
        title: 'Daya, Energi Listrik & Checkpoint Listrik Dinamis',
        kind: 'checkpoint',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Memilih bentuk rumus daya tepat (I²R saat arus sama di seri; V²/R saat tegangan sama di paralel).',
          'Menuntaskan uji evaluasi kelistrikan DC secara menyeluruh.',
        ],
        intro:
          'Lampu 60 W dan 100 W bertanda 220 V tidak selalu lebih terang yang 100 W! Bila dipasang SERI (arus sama), yang berhambatan R = V²/P paling besar (yaitu lampu 60 W!) justru menyerap daya I²R lebih besar.',
        exploration: [
          {
            heading: 'Energi Listrik & Konversi kWh',
            body: '1 kWh = 1.000 W × 3.600 s = 3,6 × 10⁶ Joule. Selalu periksa apakah beban beroperasi pada tegangan rating penuh atau terbagi pada rangkaian seri.',
          },
        ],
        keyFormulas: [
          { label: 'Daya Pada Rating Lampu', latex: 'R = \\frac{V_{\\text{spec}}^2}{P_{\\text{spec}}}, \\qquad P_{\\text{aktual}} = \\left(\\frac{V_{\\text{aktual}}}{V_{\\text{spec}}}\\right)^2 P_{\\text{spec}}' },
        ],
        workedExample: {
          title: 'Lampu 100 W / 220 V Dipasang pada 110 V',
          problem: 'Sebuah lampu tertulis 100 W, 220 V dihubungkan ke sumber 110 V. Hitung daya aktual lampu.',
          steps: [
            { label: 'Gunakan penskalaan kuadrat tegangan', explanation: 'Hambatan R lampu dianggap tetap; tegangan menjadi ½ kali.', math: 'P_{\\text{aktual}} = \\left(\\frac{110}{220}\\right)^2 \\times 100 = \\frac{1}{4} \\times 100 = 25\\text{ W}' },
          ],
          conclusion: 'Daya aktual lampu turun menjadi 25 W.',
        },
        vizType: 'phys_circuit',
        vizMode: 'mixed',
        questionIds: ['qp-08-8', 'qp-08-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
    ],
  },

  // ==================== 9. Induksi Elektromagnetik ====================
  {
    id: 'phys-09',
    worldId: 'physics',
    order: 9,
    title: 'Induksi Elektromagnetik',
    englishTerm: 'Electromagnetic Induction (Faraday, Lenz, Transformer)',
    unitName: 'Unit 4: Kelistrikan & Momentum',
    unitOrder: 4,
    summary:
      'Fluks magnetik Φ = B·A·cosθ, Hukum Faraday (GGL induksi timbul HANYA akibat PERUBAHAN fluks ΔΦ/Δt), Hukum Lenz untuk menentukan arah arus induksi, generator AC, dan transformator ideal.',
    whyItMatters:
      'Seluruh pembangkitan tenaga listrik (generator), penurunan tegangan gardu induk (trafo), kompor induksi, dan sensor kecepatan berbasis GGL bekerja atas prinsip induksi Faraday.',
    estimatedMinutes: 42,
    vizType: 'phys_induction',
    vizTitle: 'Lab Fluks Magnetik, Hukum Faraday-Lenz & Transformator',
    vizCaption:
      'Uji bahwa fluks magnetik BESAR tetapi KONSTAN menghasilkan GGL = 0 V, amati perubahan ΔΦ/Δt & arah arus Hukum Lenz, atau simulasi rasio lilitan transformator step-up/step-down.',
    keyConcepts: [
      'Fluks magnetik Φ = B A cosθ dengan θ adalah sudut antara vektor B dan garis NORMAL bidang kumparan',
      'Syarat mutlak GGL induksi: HARUS ada laju perubahan fluks (dΦ/dt ≠ 0). Fluks konstan sebesar apa pun → ε = 0!',
      'Hukum Lenz (tanda negatif): arus induksi selalu membangkitkan medan magnet baru yang MENENTANG perubahan fluks penyebabnya',
      'Transformator ideal hanya bekerja pada arus AC (karena butuh ΔΦ/Δt) dengan V_p/V_s = N_p/N_s dan daya konstan V_p I_p = V_s I_s',
    ],
    subtopics: [
      { id: 'p09-s1', title: 'Fluks Magnetik & Syarat Perubahan Fluks', description: 'Menghitung Φ = BA cosθ dan membedakan fluks konstan vs fluks berubah.', competency: 'Fluks Magnetik' },
      { id: 'p09-s2', title: 'Hukum Faraday & Arah Arus Hukum Lenz', description: 'Menghitung ε = −N ΔΦ/Δt dan menentukan arah arus induksi melawan ΔΦ.', competency: 'Hukum Faraday & Lenz' },
      { id: 'p09-s3', title: 'Generator AC & Transformator Ideal', description: 'Menghitung ε_max = NBAω serta rasio lilitan V_s, I_s, dan efisiensi trafo.', competency: 'Generator & Transformator' },
    ],
    keyFormulas: [
      { label: 'Fluks Magnetik', latex: '\\Phi = B A \\cos\\theta \\quad (\\text{Weber, Wb})' },
      { label: 'Hukum Faraday–Lenz', latex: '\\varepsilon = -N \\frac{\\Delta \\Phi}{\\Delta t} = -N \\frac{d\\Phi}{dt}' },
      { label: 'Generator & Trafo Ideal', latex: '\\varepsilon_{\\max} = N B A \\omega, \\qquad \\frac{V_p}{V_s} = \\frac{N_p}{N_s} = \\frac{I_s}{I_p}' },
    ],
    workedExample: {
      title: 'GGL Induksi pada Kumparan Saat Medan Berubah vs Konstan',
      problem:
        'Sebuah kumparan N = 200 lilitan luas A = 0,02 m² berada tegak lurus medan magnet (θ = 0°). Medan magnet B naik linear dari 0,1 T menjadi 0,5 T dalam waktu Δt = 0,4 s, lalu dipertahankan tetap 0,5 T. Hitung magnitudo GGL saat Δt = 0,4 s dan saat medan konstan.',
      steps: [
        { label: 'Hitung ΔΦ saat B berubah', explanation: 'ΔΦ = (B₂ − B₁) A cos 0°.', math: '\\Delta\\Phi = (0{,}5 - 0{,}1)(0{,}02)(1) = 0{,}008\\text{ Wb}' },
        { label: 'Hitung |ε| dengan Hukum Faraday', explanation: 'Kalikan N dan bagi Δt = 0,4 s.', math: '|\\varepsilon| = 200 \\times \\frac{0{,}008}{0{,}4} = 4\\text{ V}' },
        { label: 'Saat B konstan 0,5 T', explanation: 'ΔΦ = 0 sehingga tidak ada perubahan fluks → ε = 0 V.' },
      ],
      conclusion: 'GGL induksi = 4 V selama B berubah, dan menjadi 0 V begitu medan konstan.',
    },
    prerequisites: ['phys-08'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_6_10,
    lessons: [
      {
        id: 'phys-09-l1',
        topicId: 'phys-09',
        subtopicId: 'p09-s1',
        order: 1,
        title: 'Fluks Magnetik Φ = BA cosθ & Syarat Perubahan Fluks',
        kind: 'concept',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Menggunakan sudut θ terhadap garis NORMAL bidang (bukan sudut terhadap permukaan kumparan!).',
          'Mengenali bahwa fluks yang besar tetapi tidak berubah tidak menimbulkan GGL.',
        ],
        intro:
          'Fluks magnetik mengukur banyaknya garis medan magnet yang menembus luas penampang kumparan. Perhatian ekstra: sudut θ selalu diukur terhadap garis NORMAL (tegak lurus) bidang!',
        exploration: [
          {
            heading: 'Tiga Cara Mengubah Fluks Magnetik',
            body: 'Karena Φ = B A cosθ, GGL induksi dapat dibangkitkan dengan mengubah salah satu dari: (1) kuat medan B, (2) luas penampang A yang ditembus medan, atau (3) sudut putar θ (prinsip generator).',
          },
        ],
        keyFormulas: [
          { label: 'Sudut vs Permukaan α', latex: '\\Phi = B A \\cos\\theta = B A \\sin\\alpha_{\\text{bidang}}' },
        ],
        workedExample: {
          title: 'Fluks Pada Bidang Membentuk Sudut 30° Terhadap B',
          problem: 'Kumparan luas 0,1 m² diletakkan sehingga bidang kumparan membentuk sudut 30° terhadap medan B = 0,4 T. Hitung fluks magnetiknya.',
          steps: [
            { label: 'Tentukan sudut terhadap NORMAL', explanation: 'θ = 90° − 30° = 60°.', math: '\\Phi = 0{,}4 \\times 0{,}1 \\times \\cos 60^\\circ = 0{,}02\\text{ Wb}' },
          ],
          conclusion: 'Fluks magnetik menembus kumparan sebesar 0,02 Wb.',
        },
        vizType: 'phys_induction',
        vizMode: 'flux',
        questionIds: ['qp-09-1', 'qp-09-2', 'qp-09-3'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-09-l2',
        topicId: 'phys-09',
        subtopicId: 'p09-s2',
        order: 2,
        title: 'Hukum Faraday & Arah Arus Hukum Lenz',
        kind: 'exploration',
        durationMinutes: 15,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung GGL induksi rata-rata dan GGL sesaat dengan turunan −N dΦ/dt.',
          'Menentukan arah arus induksi menggunakan Hukum Lenz dan kaidah tangan kanan.',
        ],
        intro:
          'Alam semesta menolak perubahan mendadak pada fluks magnetik. Hukum Lenz menjamin arah arus induksi selalu menciptakan medan magnet tandingan yang melawan perubahan asalnya—ini wujud kekekalan energi.',
        exploration: [
          {
            heading: 'Membaca Tanda Negatif Hukum Lenz',
            body: 'Bila fluks ke dalam bidang BERTAMBAH, arus induksi mengalir menciptakan medan ke LUAR untuk menahan pertambahan. Bila fluks ke dalam BERKURANG, arus induksi mengalir menciptakan medan ke DALAM untuk menopangnya.',
          },
        ],
        keyFormulas: [
          { label: 'GGL Kawat Bergerak (Motional)', latex: '\\varepsilon = B \\ell v \\sin\\theta' },
        ],
        workedExample: {
          title: 'Batang Penghantar Memotong Medan B',
          problem: 'Batang penghantar sepanjang ℓ = 0,5 m digerakkan tegak lurus medan B = 0,4 T dengan laju v = 6 m/s. Hitung GGL induksi ujung batang.',
          steps: [
            { label: 'Gunakan ε = B ℓ v', explanation: 'Karena gerak tegak lurus medan, sin 90° = 1.', math: '\\varepsilon = 0{,}4 \\times 0{,}5 \\times 6 = 1{,}2\\text{ V}' },
          ],
          conclusion: 'GGL terinduksi pada ujung batang sebesar 1,2 V.',
        },
        vizType: 'phys_induction',
        vizMode: 'faraday',
        questionIds: ['qp-09-4', 'qp-09-5', 'qp-09-6'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-09-l3',
        topicId: 'phys-09',
        subtopicId: 'p09-s3',
        order: 3,
        title: 'Generator AC, Transformator & Checkpoint Induksi',
        kind: 'checkpoint',
        durationMinutes: 15,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung tegangan maksimum generator ε_max = NBAω.',
          'Menghitung rasio tegangan, arus, dan efisiensi transformator η = (V_s I_s)/(V_p I_p).',
        ],
        intro:
          'Generator memutar kumparan dengan kecepatan sudut ω menghasilkan tegangan bolak-balik sinusoidal, sedangkan transformator menaikkan atau menurunkan tegangan AC melalui induksi bersama dua kumparan.',
        exploration: [
          {
            heading: 'Step-Up vs Step-Down & Arus Berbalik',
            body: 'Trafo step-up (N_s > N_p) menaikkan tegangan sekaligus MENURUNKAN arus agar daya tidak melampaui daya masuk—inilah alasan jaringan transmisi memakai tegangan ekstra tinggi untuk menekan rugi panas I²R.',
          },
        ],
        keyFormulas: [
          { label: 'Efisiensi Transformator', latex: '\\eta = \\frac{P_s}{P_p} \\times 100\\% = \\frac{V_s I_s}{V_p I_p} \\times 100\\%' },
        ],
        workedExample: {
          title: 'Trafo Step-Down Efisiensi 80%',
          problem: 'Trafo berjumlah lilitan N_p = 1.000 dan N_s = 200 dihubungkan ke V_p = 220 V. Jika arus sekunder I_s = 2 A dan efisiensi trafo 80%, hitung V_s dan arus primer I_p.',
          steps: [
            { label: 'Hitung V_s dari rasio lilitan', explanation: 'Rasio lilitan N_s/N_p = 200/1.000 = 0,2.', math: 'V_s = 220 \\times 0{,}2 = 44\\text{ V}' },
            { label: 'Hitung P_s lalu I_p melalui η', explanation: 'P_s = 44 × 2 = 88 W = 0,80 · (220 · I_p).', math: 'P_p = \\frac{88}{0{,}8} = 110\\text{ W} \\implies I_p = \\frac{110}{220} = 0{,}5\\text{ A}' },
          ],
          conclusion: 'V_s = 44 V dan arus primer I_p = 0,5 A.',
        },
        vizType: 'phys_induction',
        vizMode: 'transformer',
        questionIds: ['qp-09-7', 'qp-09-8', 'qp-09-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
    ],
  },

  // ==================== 10. Impuls dan Momentum ====================
  {
    id: 'phys-10',
    worldId: 'physics',
    order: 10,
    title: 'Impuls dan Momentum',
    englishTerm: 'Impulse, Momentum & 1D Collisions',
    unitName: 'Unit 4: Kelistrikan & Momentum',
    unitOrder: 4,
    summary:
      'Momentum linear p = mv, Impuls sebagai luas kurva F(t) dan perubahan momentum J = Δp, Hukum Kekekalan Momentum (dua benda v₁, v₂ bebas bergerak), serta koefisien restitusi e untuk tumbukan lenting hingga tidak lenting sama sekali.',
    whyItMatters:
      'Perancangan zona remuk (crumple zone) & airbag kendaraan untuk memperpanjang Δt benturan, serta simulasi tumbukan paket di jalur sortir otomatis.',
    estimatedMinutes: 44,
    vizType: 'phys_momentum',
    vizTitle: 'Simulator Tumbukan Umum (v₁, v₂, e) & Grafik Impuls F(t)',
    vizCaption:
      'Atur massa m₁/m₂, kecepatan awal v₁ dan v₂ (termasuk saling berhadapan), serta koefisien restitusi e ∈ [0,1] untuk mengamati kekekalan ∑p, kehilangan ΔEk, dan luas impuls pada grafik Gaya–Waktu F(t).',
    keyConcepts: [
      'Impuls I = ∫ F(t) dt (luas kurva F terhadap t) selalu sama dengan perubahan momentum Δp = m(v_akhir − v_awal) berarah vektor',
      'Memperpanjang selang waktu kontak Δt pada Δp yang sama menurunkan gaya puncak benturan (prinsip airbag)',
      'Momentum total sistem terisolasi m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′ SELALU kekal di semua jenis tumbukan (e berapa pun)',
      'Energi kinetik hanya kekal jika lenting sempurna (e = 1); jika e < 1 sebagian energi kinetik hilang menjadi panas/bunyi/deformasi',
    ],
    subtopics: [
      { id: 'p10-s1', title: 'Momentum Linear, Impuls & Grafik F(t)', description: 'Menghitung luas kurva gaya–waktu serta menjaga tanda vektor v saat memantul.', competency: 'Impuls & Grafik F(t)' },
      { id: 'p10-s2', title: 'Kekekalan Momentum Umum (v₁, v₂ ≠ 0)', description: 'Menghitung kecepatan pasca-tumbukan tanpa asumsi benda kedua diam.', competency: 'Kekekalan Momentum' },
      { id: 'p10-s3', title: 'Koefisien Restitusi e & Perubahan Energi Kinetik', description: 'Membedakan tumbukan lenting sempurna (e=1), sebagian (0<e<1), dan tak lenting (e=0).', competency: 'Koefisien Restitusi' },
    ],
    keyFormulas: [
      { label: 'Teorema Impuls–Momentum', latex: '\\vec{J} = \\int F(t)\\,dt = \\Delta \\vec{p} = m(\\vec{v}\' - \\vec{v})' },
      { label: 'Kekekalan Momentum & Restitusi', latex: 'm_1 v_1 + m_2 v_2 = m_1 v_1\' + m_2 v_2\', \\qquad e = -\\frac{v_1\' - v_2\'}{v_1 - v_2}' },
      { label: 'Tidak Lenting Sama Sekali (e = 0)', latex: 'v\' = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}' },
    ],
    workedExample: {
      title: 'Tumbukan Dua Gerobak Saling Mendekat dengan e = 0,5',
      problem:
        'Gerobak 1 (m₁ = 2 kg, v₁ = +6 m/s) menumbuk gerobak 2 yang bergerak berlawanan (m₂ = 4 kg, v₂ = −3 m/s) dengan koefisien restitusi e = 0,5. Hitung v₁′ dan v₂′ setelah tumbukan.',
      steps: [
        { label: 'Hitung momentum awal total', explanation: 'Perhatikan tanda negatif v₂.', math: 'p_{\\text{awal}} = 2(6) + 4(-3) = 12 - 12 = 0\\text{ kg}\\cdot\\text{m/s}' },
        { label: 'Gunakan persamaan restitusi e = 0,5', explanation: 'v₂′ − v₁′ = e(v₁ − v₂) = 0,5(6 − (−3)) = 4,5.', math: '2v_1\' + 4v_2\' = 0 \\implies v_1\' = -2v_2\'' },
        { label: 'Substitusi ke v₂′ − v₁′ = 4,5', explanation: 'v₂′ − (−2v₂′) = 3v₂′ = 4,5.', math: 'v_2\' = +1{,}5\\text{ m/s}, \\qquad v_1\' = -3{,}0\\text{ m/s}' },
      ],
      conclusion: 'Gerobak 1 terpental balik v₁′ = −3,0 m/s dan gerobak 2 berbalik arah menjadi v₂′ = +1,5 m/s (momentum total tetap 0).',
    },
    prerequisites: ['phys-02', 'phys-03'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_6_10,
    lessons: [
      {
        id: 'phys-10-l1',
        topicId: 'phys-10',
        subtopicId: 'p10-s1',
        order: 1,
        title: 'Momentum, Impuls & Luas Grafik Gaya–Waktu F(t)',
        kind: 'concept',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung impuls sebagai luas area di bawah kurva F(t) (persegi, segitiga, trapesium).',
          'Menghindari kesalahan fatal tidak membalik tanda kecepatan saat benda memantul berbalik arah.',
        ],
        intro:
          'Saat bola bermassa m menghantam dinding dengan laju +v lalu memantul dengan laju −v, perubahan momentumnya BUKAN nol melainkan −2mv! Impuls bekerja secara vektor dan dapat dibaca langsung sebagai luas kurva F(t).',
        exploration: [
          {
            heading: 'Aplikasi Prinsip Impuls–Momentum',
            body: 'Untuk menghentikan penumpang dengan Δp tertentu, airbag memperbesar waktu tumbukan Δt sehingga gaya rata-rata F_avg = Δp / Δt turun drastis.',
          },
        ],
        keyFormulas: [
          { label: 'Impuls Pulsa Segitiga', latex: 'J = \\frac{1}{2} F_{\\text{puncak}} \\Delta t = m(v\' - v)' },
        ],
        workedExample: {
          title: 'Bola Memantul Tegak Lurus Dinding',
          problem: 'Bola 0,5 kg datang dengan v = +10 m/s lalu memantul balik dengan v′ = −8 m/s setelah menyentuh dinding selama 0,02 s. Hitung besar impuls dan gaya rata-rata dinding.',
          steps: [
            { label: 'Hitung Δp dengan tanda vektor', explanation: 'v′ = −8 m/s.', math: 'J = 0{,}5(-8 - 10) = -9\\text{ N}\\cdot\\text{s}' },
            { label: 'Hitung gaya rata-rata', explanation: 'Bagi magnitudo impuls dengan 0,02 s.', math: '|F_{\\text{avg}}| = \\frac{9}{0{,}02} = 450\\text{ N}' },
          ],
          conclusion: 'Besar impuls = 9 N·s ke arah pantulan dan gaya rata-rata = 450 N.',
        },
        vizType: 'phys_momentum',
        vizMode: 'impulse',
        questionIds: ['qp-10-1', 'qp-10-2', 'qp-10-3'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-10-l2',
        topicId: 'phys-10',
        subtopicId: 'p10-s2',
        order: 2,
        title: 'Kekekalan Momentum Umum (Dua Benda Bergerak)',
        kind: 'exploration',
        durationMinutes: 15,
        coreTier: 'core',
        learningObjectives: [
          'Menyusun persamaan kekekalan momentum satu dimensi dengan tanda positif/negatif arah gerak.',
          'Menyelesaikan kasus benda kedua turut bergerak (v₂ ≠ 0) maupun kasus recoil/ledakan (v₁ = v₂ = 0).',
        ],
        intro:
          'Selama tidak ada gaya eksternal netto pada sistem dua benda saat tumbukan berlangsung, jumlah momentum sebelum dan sesudah tumbukan selalu identik—berapapun energi kinetik yang terbuang.',
        exploration: [
          {
            heading: 'Tumbukan vs Ledakan / Pelontaran (Recoil)',
            body: 'Pada sistem yang awalnya diam bersama (misal senapan dan peluru atau dua gerobak terdorong pegas), momentum total awal adalah 0 sehingga m₁v₁′ + m₂v₂′ = 0.',
          },
        ],
        keyFormulas: [
          { label: 'Recoil Dari Keadaan Diam', latex: 'm_1 v_1\' = -m_2 v_2\'' },
        ],
        workedExample: {
          title: 'Tumbukan Tidak Lenting Sama Sekali Dua Kereta',
          problem: 'Kereta 4 kg (v₁ = +5 m/s) menumbuk dan menempel pada kereta 6 kg yang bergerak berlawanan (v₂ = −2,5 m/s). Berapa kecepatan gabungan v′?',
          steps: [
            { label: 'Samakan momentum sebelum dan sesudah', explanation: 'Karena menempel, v₁′ = v₂′ = v′.', math: '4(5) + 6(-2{,}5) = (4 + 6)v\' \\implies 20 - 15 = 10v\' \\implies v\' = +0{,}5\\text{ m/s}' },
          ],
          conclusion: 'Kedua kereta bergerak bersama dengan kecepatan +0,5 m/s.',
        },
        vizType: 'phys_momentum',
        vizMode: 'collision',
        questionIds: ['qp-10-4', 'qp-10-5', 'qp-10-6'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
      {
        id: 'phys-10-l3',
        topicId: 'phys-10',
        subtopicId: 'p10-s3',
        order: 3,
        title: 'Koefisien Restitusi e, Rugi Energi & Checkpoint Momentum',
        kind: 'checkpoint',
        durationMinutes: 16,
        coreTier: 'core',
        learningObjectives: [
          'Menghubungkan nilai e ∈ [0, 1] dengan kekekalan atau hilangnya energi kinetik ΔEk.',
          'Menghitung tinggi pantulan bola jatuh bebas h_n = e^(2n) h₀ dan menuntaskan checkpoint topik.',
        ],
        intro:
          'Koefisien restitusi e mengukur tingkat kelentingan tumbukan: e = 1 (lenting sempurna, ΔEk = 0), 0 < e < 1 (lenting sebagian), hingga e = 0 (tidak lenting sama sekali, kedua benda menyatu).',
        exploration: [
          {
            heading: 'Bola Jatuh Memantul dari Lantai Diam',
            body: 'Karena lantai bermassa tak hingga (v₂ = v₂′ = 0), kecepatan tepat sesudah pantulan ke-1 adalah v₁′ = e·v₁, sehingga tinggi pantulan h₁ = e² h₀.',
          },
        ],
        keyFormulas: [
          { label: 'Pantulan Bola Terhadap Lantai', latex: 'e = \\sqrt{\\frac{h_1}{h_0}} = \\frac{h_2}{h_1}' },
        ],
        workedExample: {
          title: 'Hitung ΔEk yang Hilang saat Tumbukan Tak Lenting',
          problem: 'Benda 2 kg (v = 4 m/s) menabrak dan menempel pada benda diam 2 kg (e = 0). Berapa persen energi kinetik yang hilang?',
          steps: [
            { label: 'Hitung v′ gabungan & bandingkan Ek', explanation: 'v′ = (2×4)/4 = 2 m/s.', math: 'E_{k,\\text{awal}} = \\frac{1}{2}(2)(16) = 16\\text{ J},\\quad E_{k,\\text{akhir}} = \\frac{1}{2}(4)(4) = 8\\text{ J}' },
            { label: 'Persentase energi hilang', explanation: '(16 − 8)/16 = 50%.', math: '\\Delta E_k = -8\\text{ J } (50\\%\\text{ hilang})' },
          ],
          conclusion: 'Sebesar 50% energi kinetik awal hilang berubah menjadi deformasi dan panas.',
        },
        vizType: 'phys_momentum',
        vizMode: 'restitution',
        questionIds: ['qp-10-7', 'qp-10-8', 'qp-10-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_6_10,
      },
    ],
  },
];
