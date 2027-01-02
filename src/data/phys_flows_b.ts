import type { LessonStep } from '../types/academy';

/**
 * Handcrafted IPA inquiry lesson flows for Physics World Topics 6–10 (17 lessons).
 * Philosophy: "Fenomena Nyata → Prediksi & Pilih Hukum → Cek Rasio & Satuan SI"
 * Tailored for SMA grade 11 learners preparing for IE ITS 22nd 2027.
 */
export const PHYS_FLOWS_B: Record<string, LessonStep[]> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 6. GELOMBANG DAN BUNYI (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-06-l1': [
    {
      id: 'p06l1-hook',
      kind: 'hook',
      title: 'Daun Mengapung di Kolam Bergelombang — Ikut Terseret atau Cuma Naik-Turun?',
      story:
        'Saat melempar batu ke kolam tenang, riak air meluas cepat hingga ke tepi kolam. Anehnya, sehelai daun yang mengapung di tengah hanya naik-turun di tempat yang sama! Mengapa? Karena gelombang merambatkan ENERGI, bukan memindahkan massa air ke tepi.',
      highlights: [
        { label: 'Frekuensi f', value: 'Ditentukan SUMBER', note: 'Tetap saat pindah medium' },
        { label: 'Cepat rambat v', value: 'Ditentukan MEDIUM', note: 'v = λ·f mengubah λ saat v berubah' },
      ],
      promptQuestion: 'Dari persamaan y = A sin(ωt − kx), bagaimana tahu cepat rambat dan arah rambatnya?',
    },
    {
      id: 'p06l1-phenom',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Membaca Arah & Cepat Rambat dari Persamaan Gelombang',
      phenomenon:
        'Gelombang tali transversal mengikuti persamaan y(x, t) = 0,04 sin(20π t − 4π x) dalam satuan SI. Seorang pengamat ingin tahu ke mana gelombang merambat dan berapa cepat rambatnya.',
      question: 'Bila di dalam sinus tandanya (ωt − kx) berlawanan tanda antara t dan x, ke mana gelombang merambat dan bagaimana menghitung v?',
      options: [
        'Merambat ke arah +x, dengan cepat rambat v = ω / k = 20π / 4π = 5 m/s',
        'Merambat ke arah −x, dengan cepat rambat v = k / ω = 0,2 m/s',
        'Merambat ke arah +x dengan v = 20π × 4π',
      ],
      correctIndex: 0,
      mechanism:
        'Agar puncak fase (ωt − kx) bernilai tetap saat waktu t bertambah, posisi x wajib ikut BERTAMBAH (+x). Itulah mengapa tanda berbeda (ωt − kx) berarti merambat ke +x, sedangkan tanda sama (ωt + kx) merambat ke −x! Cepat rambatnya selalu v = ω/k = (2πf)/(2π/λ) = λ·f.',
      scalingRule: 'y(x,t) = A\\sin(\\omega t \\mp kx), \\qquad v = \\frac{\\omega}{k} = \\lambda f',
      unitCheck: 'ω dalam rad/s, k dalam rad/m → ω/k = (rad/s)÷(rad/m) = m/s.',
    },
    {
      id: 'p06l1-viz',
      kind: 'viz',
      title: 'Lab Gelombang Berjalan: Eksplorasi λ, f & Superposisi',
      mission: 'Ubah frekuensi sumber dan amati bagaimana panjang gelombang λ serta interferensi dua gelombang berubah.',
      vizType: 'phys_wave',
      vizMode: 'wave',
    },
    { id: 'p06l1-q1', kind: 'question', questionId: 'qp-06-1' },
    { id: 'p06l1-q2', kind: 'question', questionId: 'qp-06-2' },
  ],

  'phys-06-l2': [
    {
      id: 'p06l2-hook',
      kind: 'hook',
      title: 'Dawai Gitar Bergetar: Mengapa Ada Titik yang Diam Total (Simpul)?',
      story:
        'Saat memetik senar gitar, gelombang pantul dari kedua ujung bertemu dengan gelombang datang dan membentuk pola diam: bagian ujung selalu mati tak bergerak (SIMPUL), sedangkan bagian tengah bergetar paling lebar (PERUT). Semakin tegang senar disetel (F naik), nada dasarnya langsung melengking tinggi!',
      promptQuestion: 'Pada harmonik ke-n di dawai ujung terikat, berapa jumlah simpul dan perutnya?',
    },
    {
      id: 'p06l2-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Menyetel Senar Gitar 4 Kali Lebih Tegang (Hukum Melde)',
      phenomenon:
        'Dua senar identik (panjang L sama, massa per satuan panjang μ sama) dipasang di gitar. Senar B ditarik dengan gaya tegangan F_B = 4 × F_A.',
      question: 'Berapa kali lipat cepat rambat gelombang (dan frekuensi nada dasarnya) pada senar B dibanding senar A?',
      options: [
        '2 kali lebih besar karena v = √(F/μ) sebanding dengan √F',
        '4 kali lebih besar karena v sebanding lurus dengan F',
        '½ kali lebih kecil karena makin tegang makin lambat',
      ],
      correctIndex: 0,
      mechanism:
        'Menurut percobaan Melde, v = √(F/μ). Menaikkan tegangan menjadi 4× hanya menaikkan v (dan f₁ = v/(2L)) menjadi √4 = 2 kali lipat (naik tepat satu oktaf!). Setiap lengkungan ½λ memuat 1 perut, dan ujung terikat memaksa jumlah simpul selalu n + 1.',
      scalingRule: 'v = \\sqrt{\\frac{F}{\\mu}}, \\qquad f_n = \\frac{n}{2L}\\sqrt{\\frac{F}{\\mu}}, \\qquad \\text{Perut} = n,\\; \\text{Simpul} = n+1',
      unitCheck: 'F dalam N = kg·m/s² dan μ dalam kg/m → F/μ = m²/s², sehingga √(F/μ) bersatuan m/s.',
    },
    {
      id: 'p06l2-viz',
      kind: 'viz',
      title: 'Lab Gelombang Stasioner: Hitung Simpul & Perut Harmonik ke-n',
      mission: 'Naikkan mode harmonik n = 1, 2, 3, 4 untuk menghitung jumlah simpul (n+1) dan perut (n) secara visual.',
      vizType: 'phys_wave',
      vizMode: 'standing',
    },
    { id: 'p06l2-q1', kind: 'question', questionId: 'qp-06-3' },
    { id: 'p06l2-q2', kind: 'question', questionId: 'qp-06-4' },
  ],

  'phys-06-l3': [
    {
      id: 'p06l3-hook',
      kind: 'hook',
      title: '10 Mesin Pabrik Bising 60 dB: Bukan 600 dB, Cuma Jadi 70 dB!',
      story:
        'Kalau satu mesin gerinda mengeluarkan 60 dB lalu 9 mesin identik lagi ikut menyala, apakah telinga pekerja menerima 600 dB? Tidak! Skala desibel (dB) itu LOGARITMIK agar telinga manusia sanggup menampung rentang intensitas dari bisikan sampai jet lepas landas.',
      highlights: [
        { label: '×10 sumber identik', value: '+10 dB', note: '10 log₁₀(10) = +10 dB' },
        { label: 'Jarak 10× menjauh', value: '−20 dB', note: 'Karena intensitas I ∝ 1/r²' },
      ],
      promptQuestion: 'Dan saat ambulans lewat melintasimu, mengapa nada sirenenya mendadak turun tepat saat menjauh?',
    },
    {
      id: 'p06l3-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Tanda Plus-Minus Efek Doppler Tanpa Menghafal Blind',
      phenomenon:
        'Sebuah mobil patroli membunyikan sirene frekuensi f_s melaju cepat MENDEKATI pengamat yang diam di trotoar.',
      question: 'Mengapa nada terdengar f_p lebih TINGGI dari f_s saat sumber mendekat, dan tanda mana yang dipakai di penyebut?',
      options: [
        'Muka gelombang terkompresi di depan sumber sehingga λ mengecil; penyebut menjadi (v − v_s)',
        'Muka gelombang meregang sehingga penyebut menjadi (v + v_s)',
        'Frekuensi suara dari sumber memang ikut naik saat mobil ngebut',
      ],
      correctIndex: 0,
      mechanism:
        'Saat sumber mengejar muka gelombangnya sendiri, jarak antar puncak (λ′) memendek sehingga telinga menerima lebih banyak puncak per detik. Ingat aturan fisika universal: apa pun yang bikin makin DEKAT memperbesar f_p (pembilang +, penyebut −); makin JAUH memperkecil f_p (pembilang −, penyebut +).',
      scalingRule: 'f_p = \\frac{v \\pm v_p}{v \\mp v_s}\\,f_s, \\qquad \\beta_2 = \\beta_1 + 10\\log_{10}(n) - 20\\log_{10}\\!\\left(\\frac{r_2}{r_1}\\right)',
      unitCheck: 'v, v_p, dan v_s WAJIB bersatuan sama (semua m/s atau semua km/jam). Jika ada angin searah rambat bunyi, v diganti (v ± v_angin).',
    },
    {
      id: 'p06l3-viz',
      kind: 'viz',
      title: 'Lab Efek Doppler & Desibel: Simulasi Sumber Bergerak',
      mission: 'Balikkan arah gerak sumber (mendekat vs menjauh) dan bandingkan pergeseran frekuensi terdengar f_p.',
      vizType: 'phys_wave',
      vizMode: 'doppler',
    },
    { id: 'p06l3-q1', kind: 'question', questionId: 'qp-06-5' },
    { id: 'p06l3-q2', kind: 'question', questionId: 'qp-06-6' },
    { id: 'p06l3-q3', kind: 'question', questionId: 'qp-06-7' },
  ],

  'phys-06-l4': [
    {
      id: 'p06l4-hook',
      kind: 'hook',
      phaseLabel: 'Pengayaan & Pemanasan Ujian',
      title: 'Pipa Organa Terbuka vs Tertutup & Checkpoint Gelombang–Bunyi',
      story:
        'Seruling (ujung terbuka semua) punya deret harmonik lengkap 1 : 2 : 3 : 4, sedangkan pipa tertutup di salah satu ujung (seperti botol ditiup) memaksa ujung tertutup menjadi SIMPUL dan ujung terbuka menjadi PERUT—sehingga hanya harmonik GANJIL (1 : 3 : 5) yang boleh hidup!',
      promptQuestion: 'Siap menguji ketajamanmu soal pipa organa, stasioner, desibel, dan Efek Doppler di ujian bertingkat?',
    },
    {
      id: 'p06l4-compare',
      kind: 'compare',
      title: 'Pipa Organa Terbuka vs Pipa Organa Tertutup',
      left: {
        title: 'Pipa Terbuka (Kedua Ujung Perut)',
        subtitle: 'Sama pola frekuensinya seperti dawai',
        points: [
          'Nada dasar (n=1): L = ½λ → f₁ = v / (2L)',
          'Semua harmonik hadir: f₁ : f₂ : f₃ = 1 : 2 : 3',
          'Nada atas ke-1 bernilai 2× nada dasar (f₂ = 2f₁)',
        ],
        example: 'Panjang L = 0,85 m, v = 340 m/s → f₁ = 200 Hz.',
      },
      right: {
        title: 'Pipa Tertutup (1 Simpul, 1 Perut)',
        subtitle: 'Nada dasar 1 oktaf lebih rendah!',
        points: [
          'Nada dasar (n=1): L = ¼λ → f₁ = v / (4L)',
          'Hanya harmonik GANJIL: f₁ : f₂ : f₃ = 1 : 3 : 5',
          'Nada atas ke-1 bernilai 3× nada dasar (f₂ = 3f₁)',
        ],
        example: 'Panjang sama L = 0,85 m, v = 340 m/s → f₁ = 100 Hz.',
      },
      ruleOfThumb: 'Terbuka dibagi 2L (1, 2, 3...); Tertutup dibagi 4L (1, 3, 5...).',
    },
    {
      id: 'p06l4-viz',
      kind: 'viz',
      title: 'Inspeksi Pola Harmonik Gelombang Berdiri',
      mission: 'Tinjau kembali letak simpul dan perut harmonik sebelum memulai 12 soal checkpoint.',
      vizType: 'phys_wave',
      vizMode: 'standing',
    },
    { id: 'p06l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Gelombang & Bunyi' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 7. KALOR DAN PERPINDAHAN PANAS (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-07-l1': [
    {
      id: 'p07l1-hook',
      kind: 'hook',
      title: 'Kenapa Es 0 °C yang Dipanaskan Tidak Langsung Naik Suhunya?',
      story:
        'Bayangkan panci berisi es batu 0 °C dipanaskan di atas kompor menyala. Kamu menyalurkan energi terus-menerus tiap detik, tetapi termometer tetap menunjuk 0 °C sampai seluruh es cair! Ke mana perginya energi api tadi? Seluruh kalor dipakai untuk memutus ikatan kristal es (Kalor Laten), bukan menaikkan suhu.',
      promptQuestion: 'Di mana bagian kurva Q–T yang miring dan mana yang mendatar?',
    },
    {
      id: 'p07l1-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Membaca Kurva Pemanasan Es ke Air',
      phenomenon:
        'Es bersuhu −10 °C dipanaskan terus hingga menjadi air bersuhu +20 °C. Seorang siswa menghitung total kalor langsung dengan Q = m · c_air · (20 − (−10)).',
      question: 'Mengapa perhitungan siswa tersebut PASTI jauh lebih kecil dari energi sebenarnya?',
      options: [
        'Ia melewatkan dataran perubahan wujud (kalor lebur m·L_es di 0 °C) dan memakai c_air pada fase es (−10 → 0 °C)',
        'Ia lupa mengalikan dengan percepatan gravitasi g',
        'Suhu es tidak pernah bisa berada di bawah 0 °C',
      ],
      correctIndex: 0,
      mechanism:
        'Pemanasan es −10 °C menjadi air +20 °C melewati 3 segmen berbeda: (1) Q₁ = m c_es ΔT₁ (naik −10 → 0 °C), (2) Q₂ = m L_es (melebur di 0 °C, suhu konstan!), dan (3) Q₃ = m c_air ΔT₃ (naik 0 → 20 °C). Dataran melebur Q₂ sering kali menyerap kalor jauh lebih besar daripada menaikkan suhu air puluhan derajat!',
      scalingRule: 'Q_{\\text{total}} = \\sum m\\,c_i\\,\\Delta T_i + \\sum m\\,L_j',
      unitCheck: 'Waspadai pasangan satuan: pakai (kg, J/kg·K, J/kg → Joule) ATAU (gram, kal/g·°C, kal/g → kalori), jangan dicampur!',
    },
    {
      id: 'p07l1-viz',
      kind: 'viz',
      title: 'Lab Kurva Pemanasan: Lacak Segmen Sensibel & Dataran Laten',
      mission: 'Tambahkan energi kalor Q sedikit demi sedikit dan amati kapan suhu naik vs kapan suhu tertahan selama perubahan wujud.',
      vizType: 'phys_heat',
      vizMode: 'heating',
    },
    { id: 'p07l1-q1', kind: 'question', questionId: 'qp-07-1' },
    { id: 'p07l1-q2', kind: 'question', questionId: 'qp-07-2' },
    { id: 'p07l1-q3', kind: 'question', questionId: 'qp-07-3' },
  ],

  'phys-07-l2': [
    {
      id: 'p07l2-hook',
      kind: 'hook',
      title: 'Mencampur Es ke Teh Panas: Siapa Memberi Kalor, Siapa Menerima?',
      story:
        'Saat memasukkan es batu ke gelas teh panas dalam termos terisolasi, tidak ada energi yang lari keluar. Teh melepas kalor hingga suhunya turun; es menerima kalor untuk melebur lalu naik suhunya—sampai keduanya bertemu di satu suhu setimbang T_eq!',
      promptQuestion: 'Bagaimana kalau esnya terlalu banyak dan air panasnya sedikit—apakah semua es pasti mencair?',
    },
    {
      id: 'p07l2-example',
      kind: 'example_walk',
      title: 'Strategi Anti-Jebakan Asas Black (Campuran Zat & Cek Peleburan)',
      scenario:
        '200 g air bersuhu 80 °C dicampur dengan 300 g air bersuhu 30 °C di kalorimeter adiabatik. Lalu bandingkan dengan skenario mencampur es 0 °C.',
      formula: 'Q_{\\text{lepas}} = Q_{\\text{terima}} \\implies m_1 c_1 (T_1 - T_{\\text{eq}}) = m_2 c_2 (T_{\\text{eq}} - T_2)',
      steps: [
        {
          label: 'Langkah 1: Cek apakah ada perubahan wujud lebih dulu',
          explanation: 'Jika kedua benda sama-sama cair (air 80 °C + air 30 °C), c₁ = c₂ sehingga c bisa dicoret langsung.',
          math: 'T_{\\text{eq}} = \\frac{m_1 T_1 + m_2 T_2}{m_1 + m_2}',
        },
        {
          label: 'Langkah 2: Hitung rata-rata berbobot massa',
          explanation: 'Air dingin massanya lebih besar (300 g vs 200 g), jadi suhu setimbang lebih dekat ke 30 °C daripada 80 °C.',
          math: 'T_{\\text{eq}} = \\frac{200(80) + 300(30)}{200 + 300} = \\frac{25.000}{500} = 50\\ ^\\circ\\text{C}',
        },
        {
          label: 'Langkah 3: Aturan cek jika melibatkan es 0 °C',
          explanation: 'Hitung dulu Q_max air turun ke 0 °C vs m_es·L_es. Kalau Q_max < m_es·L_es, sebagian es tersisa dan T_eq terkunci di 0 °C!',
        },
      ],
      conclusion: 'T_eq selalu berada di antara suhu terendah dan tertinggi awal, condong ke benda berkapasitas kalor (m·c) paling besar.',
      tip: 'Di IE ITS, air memiliki c = 4.200 J/kg·K ≈ 4,2× lebih besar dari besi/aluminium—jadi sedikit air sangat dominan menahan perubahan suhu!',
    },
    {
      id: 'p07l2-viz',
      kind: 'viz',
      title: 'Lab Kalorimetri Asas Black: Uji Campuran Dua Zat',
      mission: 'Atur massa, kalor jenis, dan suhu awal benda panas–dingin lalu amati pergeseran suhu setimbang T_eq.',
      vizType: 'phys_heat',
      vizMode: 'calorimetry',
    },
    { id: 'p07l2-q1', kind: 'question', questionId: 'qp-07-4' },
    { id: 'p07l2-q2', kind: 'question', questionId: 'qp-07-5' },
    { id: 'p07l2-q3', kind: 'question', questionId: 'qp-07-6' },
  ],

  'phys-07-l3': [
    {
      id: 'p07l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Konduksi, Konveksi & Jebakan T⁴ Radiasi pada Checkpoint Kalor',
      story:
        'Kalau batang logam suhunya naik dari 20 °C ke 40 °C, laju KONDUKSI-nya H ∝ ΔT tergantung selisih suhu (°C maupun Kelvin hasilnya sama). Tapi bagaimana dengan RADIASI benda panas? Banyak siswa memasukkan 40⁴ / 20⁴ = 16× — padahal hukum Stefan-Boltzmann wajib memakai KELVIN!',
      promptQuestion: 'Berapa rasio sebenarnya antara radiasi pada 313 K (40 °C) vs 293 K (20 °C)?',
    },
    {
      id: 'p07l3-trap',
      kind: 'trap',
      title: 'Jebakan Kelvin Wajib di Hukum Radiasi Stefan-Boltzmann',
      myth: 'Karena rumus radiasi pakai T⁴, membandingkan suhu 200 °C terhadap 100 °C berarti laju radiasinya (200/100)⁴ = 16 kali lipat.',
      fact: 'SALAH BESAR! Radiasi P = e σ A T⁴ WAJIB memakai suhu mutlak KELVIN (T_K = T_C + 273). Jadi 100 °C = 373 K dan 200 °C = 473 K → rasio sebenarnya hanya (473/373)⁴ ≈ 2,59 kali lipat!',
      whyItMatters: 'Untuk ΔT pada konduksi H = kAΔT/d dan konveksi H = hAΔT, selisih °C sama persis dengan selisih K. Tapi pangkat T⁴ pada radiasi BUKAN selisih!',
      quickExample: 'Selalu ubah suhu radiasi ke Kelvin dulu sebelum memangkatempatkan.',
    },
    {
      id: 'p07l3-viz',
      kind: 'viz',
      title: 'Lab 3 Laju Perpindahan Kalor (Konduksi, Konveksi, Radiasi)',
      mission: 'Bandingkan laju energi Watt pada ketebalan dinding konduksi dan suhu mutlak radiasi.',
      vizType: 'phys_heat',
      vizMode: 'transfer',
    },
    { id: 'p07l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Kalor & Perpindahan Panas' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 8. LISTRIK DINAMIS (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-08-l1': [
    {
      id: 'p08l1-hook',
      kind: 'hook',
      title: 'Kawat Ditarik Sampai Panjangnya 2× Lipat — Mengapa Hambatannya Jadi 4×?',
      story:
        'Kalau kamu mengulur sepotong kabel tembaga sampai panjangnya dua kali lipat tanpa memutus atau menambah logam baru, bagian dalamnya pasti ikut MENIPIS menjadi setengah luas penampangnya karena volume tetap! Hasilnya, panjang 2× DAN penampang ½× berpadu menaikkan hambatan R = ρL/A menjadi 4 kali lipat!',
      promptQuestion: 'Dan kalau tegangan dinaikkan pada resistor tetap, siapa yang berubah—I atau R-nya?',
    },
    {
      id: 'p08l1-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Kawat Ditarik Memanjang pada Volume Konstan',
      phenomenon:
        'Sepotong kawat konduktor homogen dengan hambatan awal R₁ = 5 Ω ditarik secara seragam hingga panjangnya menjadi 3 kali panjang semula (L₂ = 3 L₁) tanpa ada massa yang hilang.',
      question: 'Berapa hambatan baru kawat tersebut setelah ditarik menjadi 3 kali panjang awal?',
      options: [
        '45 Ω karena volume V = A·L konstan membuat R ∝ L² sehingga naik 3² = 9 kali',
        '15 Ω karena R = ρL/A naik sebanding L menjadi 3 kali',
        '5/3 Ω karena makin panjang arus makin mudah lewat',
      ],
      correctIndex: 0,
      mechanism:
        'Karena volume kawat V = A·L konstan, memperpanjang kawat 3× otomatis menyempitkan luas penampangnya menjadi A₂ = A₁/3. Akibatnya R₂ = ρ(3L₁)/(A₁/3) = 9 · (ρL₁/A₁) = 9 R₁ = 45 Ω! Sebaliknya, bila kawat dipotong/dipendekkan, luas penampang TIDAK berubah sehingga R baru cukup sebanding lurus L.',
      scalingRule: 'V = A L = \\text{konstan} \\implies R = \\rho\\frac{L}{A} = \\rho\\frac{L^2}{V} \\propto L^2 \\;\\text{(jika ditarik)}',
      unitCheck: 'V = I·R (Volt = Ampere × Ohm); muatan Q = I·t (Coulomb = Ampere × detik).',
    },
    {
      id: 'p08l1-viz',
      kind: 'viz',
      title: 'Lab Hukum Ohm: Ubah Tegangan & Hambatan Kawat',
      mission: 'Geser tegangan V dan hambatan R pada mode tunggal untuk melihat perubahan arus I secara proporsional.',
      vizType: 'phys_circuit',
      vizMode: 'ohm',
    },
    { id: 'p08l1-q1', kind: 'question', questionId: 'qp-08-1' },
    { id: 'p08l1-q2', kind: 'question', questionId: 'qp-08-2' },
  ],

  'phys-08-l2': [
    {
      id: 'p08l2-hook',
      kind: 'hook',
      title: 'Jalan Tol Paralel: Menambah Jalur Baru Justru Mengecilkan Hambatan Total!',
      story:
        'Banyak siswa mengira menambah satu resistor lagi selalu memperbesar hambatan total rangkaian. Itu cuma benar di rangkaian SERI! Kalau kamu menyambungkan cabang PARALEL baru, itu seperti membuka pintu tol tambahan: arus punya jalur ekstra sehingga hambatan total R_eq justru TURUN lebih kecil daripada resistor terkecilnya!',
      promptQuestion: 'Dan pada dua cabang paralel R₂ = 6 Ω dan R₃ = 3 Ω, mana yang dilewati arus lebih deras?',
    },
    {
      id: 'p08l2-compare',
      kind: 'compare',
      title: 'Aturan Besi Rangkaian Seri vs Cabang Paralel',
      left: {
        title: 'Rangkaian Seri (1 Jalur Tunggal)',
        subtitle: 'Semua muatan lewat berurutan',
        points: [
          'Arus SAMA di semua titik: I₁ = I₂ = I_tot',
          'Tegangan terbagi sebanding R: V₁ = I·R₁, V₂ = I·R₂',
          'Hambatan pengganti selalu LEBIH BESAR: R_eq = R₁ + R₂',
        ],
        example: '4 Ω seri 8 Ω dengan 24 V → R_eq = 12 Ω, I = 2 A, V₂ = 16 V.',
      },
      right: {
        title: 'Rangkaian Paralel (Bercabang)',
        subtitle: 'Muatan memilih jalur yang hambatannya kecil',
        points: [
          'Tegangan SAMA di tiap cabang: V₁ = V₂ = V_cabang',
          'Arus terbagi terbalik R: I₁ : I₂ = 1/R₁ : 1/R₂',
          'Hambatan pengganti SELALU LEBIH KECIL dari R terkecil!',
        ],
        example: '6 Ω paralel 3 Ω → R_eq = (6×3)/(6+3) = 2 Ω (< 3 Ω!).',
      },
      ruleOfThumb: 'Pada rangkaian kombinasi, sederhanakan cabang paralel TERDALAM lebih dulu lalu jumlahkan serinya.',
    },
    {
      id: 'p08l2-viz',
      kind: 'viz',
      title: 'Lab Seri vs Paralel: Lacak Arus Cabang & Pembagi Tegangan',
      mission: 'Amati bagaimana arus terpecah di cabang paralel dan mengapa R_eq turun saat cabang paralel ditambah.',
      vizType: 'phys_circuit',
      vizMode: 'series_parallel',
    },
    { id: 'p08l2-q1', kind: 'question', questionId: 'qp-08-3' },
    { id: 'p08l2-q2', kind: 'question', questionId: 'qp-08-4' },
    { id: 'p08l2-q3', kind: 'question', questionId: 'qp-08-5' },
  ],

  'phys-08-l3': [
    {
      id: 'p08l3-hook',
      kind: 'hook',
      title: 'Kenapa Tegangan Aki Turun Saat Starter Mobil Dinyalakan? (Hambatan Dalam r)',
      story:
        'Baterai 12 V tidak selalu memberi 12 V di ujung kutubnya! Di dalam baterai ada hambatan dalam r. Begitu arus besar mengalir keluar, sebagian tegangan "tercecer" di dalam baterai sebesar I·r, sehingga yang keluar ke rangkaian hanyalah tegangan jepit V_jepit = ε − I·r.',
      promptQuestion: 'Dan bagaimana kalau ada dua baterai di satu rangkaian tertutup (loop)?',
    },
    {
      id: 'p08l3-example',
      kind: 'example_walk',
      title: 'Aturan Loop Kirchhoff Tanpa Tertukar Tanda (+/−)',
      scenario:
        'Satu loop tunggal berisi ε₁ = 12 V (r₁ = 1 Ω), ε₂ = 6 V berlawanan kutub (r₂ = 1 Ω), dan beban luar R = 4 Ω. Tentukan arus I dan tegangan jepit baterai 1.',
      formula: '\\sum \\varepsilon + \\sum I R = 0 \\;\\text{(dalam arah putaran loop)}',
      steps: [
        {
          label: 'Langkah 1: Tetapkan arah putaran loop & arus asumsi',
          explanation: 'Karena ε₁ = 12 V lebih kuat daripada ε₂ = 6 V, arah arus searah dorongan +ε₁ (dari − ke + pada ε₁).',
          math: '\\varepsilon_{\\text{netto}} = +12 - 6 = 6\\text{ V}',
        },
        {
          label: 'Langkah 2: Jumlahkan SEMUA hambatan termasuk hambatan dalam r',
          explanation: 'Arus loop melewati beban luar R maupun kedua hambatan dalam r₁ dan r₂.',
          math: 'R_{\\text{total}} = R + r_1 + r_2 = 4 + 1 + 1 = 6\\ \\Omega \\implies I = \\frac{6}{6} = 1\\text{ A}',
        },
        {
          label: 'Langkah 3: Hitung tegangan jepit baterai ε₁ yang sedang menyuplai arus',
          explanation: 'Karena ε₁ melepas arus keluar dari kutub positifnya, V_jepit turun sebesar I·r₁.',
          math: 'V_{\\text{jepit},1} = \\varepsilon_1 - I\\,r_1 = 12 - 1(1) = 11\\text{ V}',
        },
      ],
      conclusion: 'Arus loop = 1 A dan tegangan jepit baterai utama terbaca 11 V (bukan 12 V!).',
      tip: 'Hati-hati: baterai yang DIPAKSA dicas (arus masuk ke kutub +) punya V_jepit = ε + I·r!',
    },
    {
      id: 'p08l3-viz',
      kind: 'viz',
      title: 'Lab Rangkaian Kombinasi & Multi-Komponen',
      mission: 'Uji kombinasi R₁ seri (R₂ ∥ R₃) dan verifikasi bahwa ∑P_resistor tepat sama dengan V_sumber × I_tot.',
      vizType: 'phys_circuit',
      vizMode: 'mixed',
    },
    { id: 'p08l3-q1', kind: 'question', questionId: 'qp-08-6' },
    { id: 'p08l3-q2', kind: 'question', questionId: 'qp-08-7' },
  ],

  'phys-08-l4': [
    {
      id: 'p08l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Lampu 60 W vs 100 W Dipasang Seri — Mana yang Lebih Terang?',
      story:
        'Pertanyaan klasik penyisihan: lampu A (60 W / 220 V) dan lampu B (100 W / 220 V) disambung SERI ke listrik 220 V. Jangan jawab lampu 100 W lebih terang! Karena R = V²/P, lampu 60 W punya hambatan lebih besar—dan pada rangkaian seri (arus SAMA), daya P = I²·R membuat lampu 60 W justru menyala lebih terang!',
      promptQuestion: 'Siap menguji intuisi daya, rangkaian kombinasi, dan Kirchhoff di 12 soal checkpoint?',
    },
    {
      id: 'p08l4-trap',
      kind: 'trap',
      title: 'Pilih Rumus Daya Sesuai Kondisi Rangkaian (I²R vs V²/R)',
      myth: 'Tulisan watt di kemasan lampu selalu berarti daya aktual lampu tersebut di rangkaian mana pun.',
      fact: 'Spesifikasi (P_spec, V_spec) hanya memberi nilai HAMBATAN TETAP R = V_spec² / P_spec. Bila dipasang paralel pada tegangan aktual V_akt, pakai P = V_akt²/R = (V_akt/V_spec)² · P_spec; bila dipasang seri (arus sama), bandingkan dengan P = I²R.',
      quickExample: 'Lampu 100 W / 220 V dipasang pada 110 V → V menjadi ½× → P = (½)² × 100 W = 25 W.',
    },
    {
      id: 'p08l4-viz',
      kind: 'viz',
      title: 'Cek Ulang Distribusi Tegangan & Daya Rangkaian Kombinasi',
      mission: 'Perhatikan bagaimana daya total V·I terbagi ke tiap resistor sebelum memulai ujian checkpoint.',
      vizType: 'phys_circuit',
      vizMode: 'mixed',
    },
    { id: 'p08l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Listrik Dinamis' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 9. INDUKSI ELEKTROMAGNETIK (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-09-l1': [
    {
      id: 'p09l1-hook',
      kind: 'hook',
      title: 'Medan Magnet Raksasa tapi Diam = GGL Induksi TEPAT NOL Volt!',
      story:
        'Banyak siswa mengira makin kuat magnet di dalam kumparan, pasti muncul tegangan listrik besar. Ternyata magnet superkuat 10 Tesla yang DIAM tak bergerak menghasilkan arus induksi 0 Ampere! Listrik hanya lahir kalau ada PERUBAHAN fluks magnetik per satuan waktu (ΔΦ/Δt).',
      promptQuestion: 'Dan saat menghitung Φ = B·A·cosθ, sudut θ itu diukur terhadap bidang kumparan atau garis normalnya?',
    },
    {
      id: 'p09l1-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Syarat Lahirnya GGL & Jebakan Sudut Normal',
      phenomenon:
        'Sebuah kumparan seluas A ditembus medan magnet konstan B yang membentuk sudut 30° terhadap BIDANG kumparan (seperti sinar menembus kaca miring). Di saat lain, B dibuat sangat besar tetapi tidak berubah terhadap waktu.',
      question: 'Berapa sudut θ yang dimasukkan ke rumus Φ = B·A·cosθ, dan bagaimana GGL ketika B sangat besar tapi konstan?',
      options: [
        'θ = 60° (sudut terhadap garis NORMAL bidang), dan GGL = 0 saat B konstan berapa pun besarnya',
        'θ = 30° (sudut terhadap bidang), dan GGL besar saat B besar',
        'θ = 90° dan GGL sebanding lurus dengan nilai B saja',
      ],
      correctIndex: 0,
      mechanism:
        'Vektor luas bidang A selalu tegak lurus terhadap permukaan (searah garis NORMAL). Jika garis medan membentuk 30° terhadap permukaan bidang, sudutnya terhadap normal adalah θ = 90° − 30° = 60° (cos 60° = 0,5). Dan karena hukum Faraday bergantung pada ΔΦ/Δt, fluks yang konstan—sebesar apa pun—menghasilkan GGL = 0!',
      scalingRule: '\\Phi = B\\,A\\cos\\theta_{\\text{normal}}, \\qquad \\varepsilon = 0 \\iff \\frac{d\\Phi}{dt} = 0',
      unitCheck: 'Satuan Fluks Magnetik = Tesla × m² = Weber (Wb).',
    },
    {
      id: 'p09l1-viz',
      kind: 'viz',
      title: 'Lab Fluks Magnetik: Putar Sudut & Amati Perubahan Φ',
      mission: 'Putar sudut bidang terhadap medan magnet B untuk melihat mengapa θ diukur dari garis normal.',
      vizType: 'phys_induction',
      vizMode: 'flux',
    },
    { id: 'p09l1-q1', kind: 'question', questionId: 'qp-09-1' },
    { id: 'p09l1-q2', kind: 'question', questionId: 'qp-09-2' },
    { id: 'p09l1-q3', kind: 'question', questionId: 'qp-09-3' },
  ],

  'phys-09-l2': [
    {
      id: 'p09l2-hook',
      kind: 'hook',
      title: 'Hukum Lenz: Alam Selalu Melawan Perubahan Fluks yang Terjadi!',
      story:
        'Saat kutub Utara magnet kamu dorong mendekati kumparan, kumparan tidak diam menerimanya—ia langsung membangkitkan arus induksi agar sisi depannya ikut menjadi kutub Utara untuk MENOLAK magnet datang! Begitu ditarik menjauh, kumparan berubah menjadi kutub Selatan untuk MENAHANNYA. Itulah makna tanda minus di Hukum Faraday!',
      promptQuestion: 'Bagaimana menghitung besar tegangan saat ΔΦ terjadi sangat cepat atau melalui batang konduktor yang bergerak?',
    },
    {
      id: 'p09l2-concept',
      kind: 'concept',
      title: 'Hukum Faraday (ε = −N dΦ/dt) & GGL Batang Bergerak (Bℓv)',
      body: 'Besarnya tegangan induksi sebanding lurus dengan jumlah lilitan N dan kecepatan perubahan fluks (dΦ/dt). Untuk kawat lurus panjang ℓ yang digerakkan memotong medan B pada laju v, laju sapuan luasnya dA/dt = ℓ·v.',
      latex: '|\\varepsilon| = N\\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right| = N\\left|\\frac{d\\Phi}{dt}\\right|, \\qquad \\varepsilon_{\\text{kawat}} = B\\,\\ell\\,v\\sin\\theta',
      points: [
        { term: 'Membaca arah Hukum Lenz', desc: 'Fluks masuk BERTAMBAH → arus buat medan ke LUAR untuk melawan. Fluks masuk BERKURANG → arus buat medan ke DALAM untuk menopang.' },
        { term: 'Fungsi Φ(t) berupa kurva', desc: 'Jika soal memberi fungsi Φ(t) = 3t² + 2t, GGL sesaat pada t tertentu dihitung lewat turunan pertama ε(t) = −N (dΦ/dt).' },
      ],
    },
    {
      id: 'p09l2-viz',
      kind: 'viz',
      title: 'Lab Hukum Faraday & Lenz: Uji Kecepatan Dorong Magnet',
      mission: 'Ubah kecepatan perubahan ΔB/Δt dan jumlah lilitan N untuk melihat lonjakan GGL serta arah arus induksi.',
      vizType: 'phys_induction',
      vizMode: 'faraday',
    },
    { id: 'p09l2-q1', kind: 'question', questionId: 'qp-09-4' },
    { id: 'p09l2-q2', kind: 'question', questionId: 'qp-09-5' },
    { id: 'p09l2-q3', kind: 'question', questionId: 'qp-09-6' },
  ],

  'phys-09-l3': [
    {
      id: 'p09l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Mengapa Transformator Mati Total Kalau Diberi Baterai DC?',
      story:
        'Trafo di tiang listrik hanya bisa menaikkan/menurunkan tegangan AC (bolak-balik) dan TIDAK BERFUNGSI pada baterai DC stabil! Alasannya kembali ke Hukum Faraday: arus DC konstan menghasilkan fluks tetap di inti besi sehingga ΔΦ/Δt = 0—lilitan sekunder tidak menerima GGL sama sekali!',
      promptQuestion: 'Dan pada trafo step-up (tegangan naik), apakah arusnya ikut naik atau justru turun?',
    },
    {
      id: 'p09l3-trap',
      kind: 'trap',
      title: 'Step-Up Menaikkan Tegangan Tetapi MENURUNKAN Arus!',
      myth: 'Trafo step-up menaikkan daya, sehingga tegangan dan arus di sisi sekunder sama-sama lebih besar dari sisi primer.',
      fact: 'Melanggar kekekalan energi! Daya keluar TIDAK PERNAH lebih besar dari daya masuk (P_s ≤ P_p). Jika N_s > N_p menaikkan V_s, arus I_s wajib TURUN dengan perbandingan terbalik agar V_p I_p ≈ V_s I_s (dikali efisiensi η untuk trafo nyata).',
      whyItMatters: 'Ini sebabnya gardu induk menaikkan tegangan transmisi hingga ratusan kV—arus menjadi sangat kecil sehingga rugi panas kabel I²R turun drastis!',
      quickExample: 'η = (V_s I_s)/(V_p I_p) × 100%.',
    },
    {
      id: 'p09l3-viz',
      kind: 'viz',
      title: 'Lab Transformator & Generator: Uji Rasio Lilitan N_p : N_s',
      mission: 'Ubah rasio lilitan dan efisiensi trafo untuk memverifikasi hubungan V_s, I_s, dan daya primer-sekunder.',
      vizType: 'phys_induction',
      vizMode: 'transformer',
    },
    { id: 'p09l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Induksi Elektromagnetik' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 10. IMPULS DAN MOMENTUM (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-10-l1': [
    {
      id: 'p10l1-hook',
      kind: 'hook',
      title: 'Bola Terpantul Balik: Perubahan Momentumnya BUKAN Nol, Tapi Dua Kali Lipat!',
      story:
        'Bayangkan bola tenis 10 m/s menghantam tembok lalu terpental balik dengan kelajuan persis 10 m/s. Sekilas lajunya tetap 10, tapi arahnya berbalik (+10 menjadi −10 m/s)! Karena momentum itu VEKTOR, perubahan momentumnya Δp = m(−10 − (+10)) = −20m—dua kali lebih besar daripada kalau bola sekadar berhenti menempel di tembok!',
      highlights: [
        { label: 'Bola menempel (v′ = 0)', value: '|Δp| = m v', note: 'Berhenti saja' },
        { label: 'Bola memantul (v′ = −v)', value: '|Δp| = 2 m v', note: 'Impuls 2× lebih besar!' },
      ],
      promptQuestion: 'Lalu mengapa airbag mobil dan kasur lompat tinggi memperkecil risiko cedera padahal Δp tubuh sama?',
    },
    {
      id: 'p10l1-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Fungsi Airbag & Tanda Vektor Pantulan',
      phenomenon:
        'Dua mobil identik melaju dengan kecepatan sama dan berhenti menabrak dinding uji. Mobil A berbenturan kaku selama Δt = 0,02 s, sedangkan Mobil B dilengkapi zona remuk & airbag sehingga proses berhentinya berlangsung Δt = 0,20 s.',
      question: 'Bagaimana perbandingan IMPULS total dan GAYA RATA-RATA benturan antara Mobil B terhadap Mobil A?',
      options: [
        'Impuls totalnya SAMA besar (Δp sama), tapi gaya rata-rata di Mobil B turun menjadi 1/10-nya karena Δt 10× lebih lama',
        'Impuls di Mobil B menjadi 10× lebih besar sehingga makin berbahaya',
        'Airbag menghilangkan momentum mobil menjadi 0 tanpa gaya sama sekali',
      ],
      correctIndex: 0,
      mechanism:
        'Perubahan momentum Δp = m(0 − v₀) kedua mobil identik sehingga IMPULS (J = Δp = ∫F dt) keduanya persis sama! Namun J = F_avg × Δt. Dengan memanjangkan durasi kontak Δt sebesar 10 kali lipat lewat airbag, gaya puncak yang menghantam tubuh pengemudi terpangkas 10 kali lipat!',
      scalingRule: '\\vec{J} = \\text{Luas grafik } F(t) = \\Delta \\vec{p} = m(\\vec{v}\' - \\vec{v}_0), \\qquad F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t}',
      unitCheck: 'Satuan Impuls = N·s = (kg·m/s²)·s = kg·m/s (persis sama dengan satuan Momentum p = mv!).',
    },
    {
      id: 'p10l1-viz',
      kind: 'viz',
      title: 'Lab Impuls & Grafik Gaya–Waktu F(t)',
      mission: 'Ubah durasi tumbukan Δt dan lihat luas kurva F(t) (= impuls J) bertahan konstan sementara gaya puncak turun.',
      vizType: 'phys_momentum',
      vizMode: 'impulse',
    },
    { id: 'p10l1-q1', kind: 'question', questionId: 'qp-10-1' },
    { id: 'p10l1-q2', kind: 'question', questionId: 'qp-10-2' },
    { id: 'p10l1-q3', kind: 'question', questionId: 'qp-10-3' },
  ],

  'phys-10-l2': [
    {
      id: 'p10l2-hook',
      kind: 'hook',
      title: 'Dua Gerobak Saling Tabrak Adu Banteng: Wajib Bawa Tanda + dan −!',
      story:
        'Di kelas, sering kali soal tumbukan memakai satu benda yang diam (v₂ = 0). Di seleksi kompetisi IE ITS, kedua benda sering sama-sama bergerak saling berhadapan! Kuncinya satu: pilih arah kanan sebagai (+) dan arah kiri sebagai (−) sebelum menulis m₁v₁ + m₂v₂.',
      promptQuestion: 'Apakah kekekalan momentum tetap berlaku bila dua gerobak menempel dan banyak energi kinetik hilang jadi panas?',
    },
    {
      id: 'p10l2-example',
      kind: 'example_walk',
      title: 'Menyelesaikan Tumbukan Adu Banteng (Dua Benda Bergerak Berlawanan)',
      scenario:
        'Gerobak 1 (m₁ = 2 kg, v₁ = +6 m/s ke kanan) menumbuk gerobak 2 (m₂ = 4 kg, v₂ = −3 m/s ke kiri) dengan koefisien restitusi e = 0,5. Berapa kecepatan masing-masing setelah tumbukan?',
      formula: 'm_1 v_1 + m_2 v_2 = m_1 v_1\' + m_2 v_2\', \\qquad e = -\\frac{v_1\' - v_2\'}{v_1 - v_2}',
      steps: [
        {
          label: 'Langkah 1: Hitung momentum total awal (wajib pakai tanda − untuk ke kiri!)',
          explanation: 'v₁ = +6 m/s dan v₂ = −3 m/s.',
          math: 'p_{\\text{awal}} = 2(6) + 4(-3) = 12 - 12 = 0\\text{ kg}\\cdot\\text{m/s} \\implies 2v_1\' + 4v_2\' = 0 \\implies v_1\' = -2v_2\'',
        },
        {
          label: 'Langkah 2: Masukkan koefisien restitusi e = 0,5',
          explanation: 'Kecepatan relatif mendekat awal adalah v₁ − v₂ = 6 − (−3) = 9 m/s.',
          math: 'v_2\' - v_1\' = e(v_1 - v_2) = 0{,}5(9) = 4{,}5',
        },
        {
          label: 'Langkah 3: Substitusi v₁′ = −2v₂′',
          explanation: 'v₂′ − (−2v₂′) = 3v₂′ = 4,5.',
          math: 'v_2\' = +1{,}5\\text{ m/s (ke kanan)}, \\qquad v_1\' = -3{,}0\\text{ m/s (terpental ke kiri)}',
        },
      ],
      conclusion: 'Kedua gerobak terpental saling menjauh dengan momentum total tetap nol.',
      tip: 'Cek cepat pasca-hitung: m₁v₁′ + m₂v₂′ = 2(−3) + 4(1,5) = 0 — tepat sama dengan p_awal!',
    },
    {
      id: 'p10l2-viz',
      kind: 'viz',
      title: 'Lab Tumbukan 1D Umum: Atur m₁, m₂, v₁, v₂ Berlawanan Arah',
      mission: 'Pasang kecepatan berlawanan tanda pada simulator tumbukan dan verifikasi kekekalan ∑p sebelum vs sesudah.',
      vizType: 'phys_momentum',
      vizMode: 'collision',
    },
    { id: 'p10l2-q1', kind: 'question', questionId: 'qp-10-4' },
    { id: 'p10l2-q2', kind: 'question', questionId: 'qp-10-5' },
    { id: 'p10l2-q3', kind: 'question', questionId: 'qp-10-6' },
  ],

  'phys-10-l3': [
    {
      id: 'p10l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Koefisien Restitusi e, Tinggi Pantulan Bola & Checkpoint Momentum',
      story:
        'Bola dijatuhkan dari ketinggian h₀ memantul di lantai hingga tinggi h₁ = e² h₀. Karena itu rasio tinggi pantul langsung membuka nilai koefisien restitusi e = √(h₁/h₀) = h₂/h₁! Ingat juga: momentum total kekal di SEMUA nilai e, sedangkan energi kinetik HANYA kekal bila e = 1.',
      promptQuestion: 'Siap menuntaskan topik Fisika ke-10 (Impuls & Momentum) lewat 12 soal ujian bertingkat?',
    },
    {
      id: 'p10l3-sorter',
      kind: 'sorter',
      title: 'Klasifikasi Jenis Tumbukan: Apa yang Kekal?',
      prompt: 'Kelompokkan ciri atau jenis tumbukan ke kategori koefisien restitusi yang tepat!',
      buckets: [
        { id: 'elastik', label: 'Lenting Sempurna (e = 1)', hint: 'Tidak ada energi hilang' },
        { id: 'inelastik', label: 'Lenting Sebagian / Tak Lenting (e < 1)', hint: 'Sebagian Ek jadi panas/bunyi' },
      ],
      items: [
        { text: 'Energi kinetik total tetap (ΔEk = 0) & momentum total tetap', bucketId: 'elastik', why: 'Hanya terjadi pada tumbukan lenting sempurna e = 1.' },
        { text: 'Dua benda menempel menyatu bergerak bersama (e = 0, v′ sama)', bucketId: 'inelastik', why: 'Pada e = 0 terjadi kehilangan energi kinetik maksimum yang diizinkan kekekalan momentum.' },
        { text: 'Bola jatuh dari 4 m dan memantul kembali hanya setinggi 1 m (e = 0,5)', bucketId: 'inelastik', why: 'e = √(1/4) = 0,5 < 1 berarti 75% energi potensial/kinetik hilang saat tumbukan.' },
        { text: 'Benda bermassa sama m₁ = m₂ bertumbukan lenting sempurna → tukar kecepatan', bucketId: 'elastik', why: 'Pada e = 1 dan m₁ = m₂, solusi kekekalan p & Ek persis menukar v₁′ = v₂ dan v₂′ = v₁.' },
      ],
      takeaway: 'Kekekalan MOMENTUM berlaku untuk SEMUA e ∈ [0, 1]; kekekalan ENERGI KINETIK hanya untuk e = 1!',
    },
    {
      id: 'p10l3-viz',
      kind: 'viz',
      title: 'Lab Restitusi e: Amati Energi Kinetik yang Hilang saat e Turun',
      mission: 'Geser nilai e dari 1,0 ke 0,0 untuk membandingkan ΔEk yang terbuang sementara ∑p tetap kekal.',
      vizType: 'phys_momentum',
      vizMode: 'restitution',
    },
    { id: 'p10l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Impuls & Momentum' },
  ],
};
