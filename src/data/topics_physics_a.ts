import type { SourceReference, Topic } from '../types/academy';

const SRC_PHYS_1_2: SourceReference = {
  documentName: 'Guidebook IE 101 22nd Edition & Referensi Fisika Dasar (Halliday, Resnick, Walker; Young & Freedman)',
  page: 'hlm. 15 (Kisi-kisi Resmi)',
  section: 'Kisi-kisi Babak Preliminary: Fisika 1–2',
  sectionId: 'prelim-phys-1-2',
  note: 'Judul topik cocok dengan kisi-kisi guidebook. Karena guidebook tidak memuat modul Fisika, materi disusun mengikuti prinsip Fisika Dasar standar internasional dengan validasi dimensi dan hukum konservasi.',
};

const SRC_PHYS_3_5: SourceReference = {
  documentName: 'Guidebook IE 101 22nd Edition & Referensi Fisika Dasar (Halliday, Resnick, Walker; Serway & Jewett)',
  page: 'hlm. 16 (Kisi-kisi Resmi)',
  section: 'Kisi-kisi Babak Preliminary: Fisika 3–5',
  sectionId: 'prelim-phys-3-5',
  note: 'Judul topik cocok dengan kisi-kisi guidebook (hlm. 16). Pembahasan mencakup inti SMA/SNBT hingga pengayaan kompetisi dengan pemeriksaan konsistensi satuan SI.',
};

export const PHYSICS_TOPICS_A: Topic[] = [
  // ==================== 1. Kinematika ====================
  {
    id: 'phys-01',
    worldId: 'physics',
    order: 1,
    title: 'Kinematika',
    englishTerm: 'Kinematics (1D, Graphs, Projectile & Circular)',
    unitName: 'Unit 1: Mekanika Partikel',
    unitOrder: 1,
    summary:
      'Posisi, perpindahan vs jarak tempuh (termasuk kasus berbalik arah), grafik x(t)–v(t)–a(t), GLB vs GLBB, gerak jatuh bebas/vertikal, gerak parabola, dan pengayaan gerak melingkar.',
    whyItMatters:
      'Perencanaan lintasan AGV (Automated Guided Vehicle), waktu siklus konveyor, serta profil percepatan lengan robot pabrik bertumpu langsung pada analisis x(t), v(t), dan a(t).',
    estimatedMinutes: 50,
    vizType: 'phys_kinematics',
    vizTitle: 'Laboratorium Kinematika x(t), v(t), a(t) & Parabola',
    vizCaption:
      'Ubah x₀, v₀, dan a untuk membandingkan posisi/perpindahan vs jarak tempuh saat berbalik arah, amati tiga grafik x–v–a serentak, atau uji lintasan gerak parabola dan melingkar.',
    keyConcepts: [
      'Perpindahan Δx = x − x₀ (vektor) vs Jarak tempuh (skalar total, berbeda bila kecepatan berbalik tanda di t = −v₀/a)',
      'Gradien kurva x(t) adalah kecepatan v(t); gradien kurva v(t) adalah percepatan a(t); luas di bawah kurva v(t) adalah perpindahan Δx',
      'GLBB: v = v₀ + at, x = x₀ + v₀t + ½at², v² = v₀² + 2aΔx',
      'Gerak parabola memisahkan sumbu-x (GLB: v_x = v₀ cosθ) dan sumbu-y (GLBB: a_y = −g)',
    ],
    subtopics: [
      { id: 'p01-s1', title: 'Posisi, Jarak vs Perpindahan & Grafik x-v-a', description: 'Membaca turunan dan integral grafis pada x(t), v(t), dan a(t).', competency: 'Grafik Kinematika' },
      { id: 'p01-s2', title: 'GLB, GLBB & Kasus Pembalikan Arah', description: 'Menghitung jarak tempuh total ketika benda berhenti sejenak lalu berbalik.', competency: 'Persamaan GLBB' },
      { id: 'p01-s3', title: 'Gerak Vertikal & Gerak Parabola', description: 'Superposisi gerak horizontal konstan dan vertikal dipercepat gravitasi.', competency: 'Gerak Parabola' },
      { id: 'p01-s4', title: 'Kinematika Gerak Melingkar (Enrichment)', description: 'Kecepatan sudut ω, percepatan sentripetal a_c = v²/r, dan GMBB.', competency: 'Gerak Melingkar' },
    ],
    keyFormulas: [
      { label: 'Posisi & Kecepatan GLBB', latex: 'x(t) = x_0 + v_0 t + \\frac{1}{2}at^2, \\qquad v(t) = v_0 + at' },
      { label: 'Persamaan Tanpa Waktu', latex: 'v^2 = v_0^2 + 2a\\Delta x' },
      { label: 'Jangkauan & Tinggi Maks Parabola', latex: 'H_{\\max} = \\frac{v_0^2 \\sin^2\\theta}{2g}, \\qquad R = \\frac{v_0^2 \\sin(2\\theta)}{g}' },
      { label: 'Percepatan Sentripetal', latex: 'a_c = \\frac{v^2}{r} = \\omega^2 r' },
    ],
    workedExample: {
      title: 'Membedakan Perpindahan vs Jarak Tempuh Saat Berbalik Arah',
      problem:
        'Sebuah kereta uji bergerak dari x₀ = 0 m dengan kecepatan awal v₀ = +12 m/s dan perlambatan konstan a = −4 m/s² selama t = 5 s (SI). Tentukan perpindahan dan jarak total yang ditempuh.',
      steps: [
        { label: 'Cari waktu berhenti sesaat (v = 0)', explanation: 'Kecepatan berbalik tanda saat v₀ + at = 0.', math: 't_{\\text{balik}} = -\\frac{12}{-4} = 3\\text{ s}' },
        { label: 'Hitung perpindahan netto di t = 5 s', explanation: 'Gunakan x = v₀t + ½at².', math: '\\Delta x(5) = 12(5) + \\frac{1}{2}(-4)(25) = 60 - 50 = +10\\text{ m}' },
        { label: 'Hitung jarak tempuh total (0→3 s + 3→5 s)', explanation: 'Maju hingga x(3) = 18 m lalu mundur kembali ke x(5) = 10 m sejauh 8 m.', math: 'd_{\\text{total}} = |18 - 0| + |10 - 18| = 18 + 8 = 26\\text{ m}' },
      ],
      conclusion: 'Perpindahan netto = +10 m ke kanan, sedangkan jarak tempuh total = 26 m.',
    },
    prerequisites: [],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_1_2,
    lessons: [
      {
        id: 'phys-01-l1',
        topicId: 'phys-01',
        subtopicId: 'p01-s1',
        order: 1,
        title: 'Posisi, Perpindahan vs Jarak & Grafik x(t)–v(t)–a(t)',
        kind: 'concept',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan perpindahan (vektor posisi akhir − awal) dan jarak tempuh (panjang lintasan aktual).',
          'Menafsirkan kemiringan (slope) dan luas di bawah kurva pada grafik x(t), v(t), dan a(t).',
        ],
        intro:
          'Kinematika menggambarkan gerak benda tanpa meninjau penyebab gayanya. Memahami hubungan antara grafik posisi x(t), kecepatan v(t), dan percepatan a(t) mencegah kesalahan umum membaca kurva.',
        exploration: [
          {
            heading: 'Tiga Lapisan Grafik Kinematika',
            body: 'Turunan menghubungkan x(t) → v(t) → a(t), sedangkan integral (luas di bawah kurva) menghubungkan arah sebaliknya: a(t) → Δv dan v(t) → Δx.',
            bullets: [
              'Grafik x(t) melengkung parabola berarti percepatan a ≠ 0.',
              'Saat grafik v(t) memotong sumbu waktu (v = 0), posisi x(t) mencapai titik balik ekstremum.',
              'Grafik a(t) datar horizontal menunjukkan gerak lurus berubah beraturan (GLBB).',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Kecepatan & Percepatan Sesaat', latex: 'v = \\frac{dx}{dt}, \\qquad a = \\frac{dv}{dt}' },
        ],
        workedExample: {
          title: 'Menghitung Perpindahan dari Grafik v(t) Trapesium–Segitiga',
          problem: 'Benda bergerak dengan v(0)=0, naik linear ke v(4)=8 m/s, lalu konstan v=8 m/s hingga t=7 s. Berapa perpindahannya?',
          steps: [
            { label: 'Luas segitiga (0–4 s)', explanation: 'Δx₁ = ½ × alas × tinggi.', math: '\\Delta x_1 = \\frac{1}{2}(4)(8) = 16\\text{ m}' },
            { label: 'Luas persegi panjang (4–7 s)', explanation: 'Δx₂ = alas × tinggi.', math: '\\Delta x_2 = (7 - 4)(8) = 24\\text{ m}' },
          ],
          conclusion: 'Total perpindahan = 16 + 24 = 40 m.',
        },
        vizType: 'phys_kinematics',
        vizMode: 'graphs',
        questionIds: ['qp-01-1', 'qp-01-2'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_1_2,
      },
      {
        id: 'phys-01-l2',
        topicId: 'phys-01',
        subtopicId: 'p01-s2',
        order: 2,
        title: 'GLB vs GLBB & Pembalikan Arah',
        kind: 'exploration',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Memilih salah satu dari tiga persamaan GLBB secara efisien berdasarkan variabel yang diketahui.',
          'Menghitung jarak tempuh total secara terpisah sebelum dan sesudah benda berhenti sesaat.',
        ],
        intro:
          'Pada GLB kecepatan konstan (a = 0), sedangkan pada GLBB percepatan a konstan. Hati-hati: rumus Δx = v₀t + ½at² selalu menghasilkan PERPINDAHAN, bukan otomatis jarak tempuh jika benda sempat berbalik arah.',
        exploration: [
          {
            heading: 'Pemilihan Persamaan & Uji Pembalikan',
            body: 'Bila v₀ dan a berlawanan tanda, benda melambat hingga berhenti sesaat di t_balik = −v₀/a lalu berbalik. Jika waktu pengamatan t > t_balik, pisahkan perhitungan menjadi dua segmen untuk memperoleh jarak total.',
          },
        ],
        keyFormulas: [
          { label: 'Waktu Balik Arah', latex: 't_{\\text{balik}} = -\\frac{v_0}{a} \\quad (\\text{jika } v_0 \\cdot a < 0)' },
        ],
        workedExample: {
          title: 'Jarak Pengereman Tanpa Nilai Waktu',
          problem: 'Mobil melaju v₀ = 20 m/s direm konstan hingga berhenti dengan a = −5 m/s². Berapa jarak pengeremannya?',
          steps: [
            { label: 'Gunakan v² = v₀² + 2aΔx', explanation: 'Kecepatan akhir v = 0 m/s.', math: '0 = 20^2 + 2(-5)\\Delta x \\implies 10\\Delta x = 400 \\implies \\Delta x = 40\\text{ m}' },
          ],
          conclusion: 'Jarak pengereman adalah 40 m.',
        },
        vizType: 'phys_kinematics',
        vizMode: 'glbb',
        questionIds: ['qp-01-3', 'qp-01-4'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_1_2,
      },
      {
        id: 'phys-01-l3',
        topicId: 'phys-01',
        subtopicId: 'p01-s3',
        order: 3,
        title: 'Gerak Vertikal & Gerak Parabola (2D)',
        kind: 'guided_practice',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Menguraikan kecepatan awal v₀ menjadi komponen horizontal v₀ cosθ (konstan) dan vertikal v₀ sinθ (GLBB −g).',
          'Menghitung waktu puncak, tinggi maksimum, dan jangkauan horizontal.',
        ],
        intro:
          'Gerak parabola adalah gabungan independen antara GLB di sumbu horizontal dan GLBB di sumbu vertikal. Di titik puncak lintasan, komponen v_y = 0 tetapi v_x tetap v₀ cosθ dan percepatan tetap g ke bawah.',
        exploration: [
          {
            heading: 'Independensi Sumbu x dan y',
            body: 'Waktu tempuh ditentukan sepenuhnya oleh sumbu vertikal. Pada ketinggian awal dan akhir sama (y₀ = 0), jangkauan maksimum dicapai pada sudut elevasi 45°, dan sudut komplementer (misal 30° & 60°) menghasilkan jarak jatuh yang sama.',
          },
        ],
        keyFormulas: [
          { label: 'Komponen Kecepatan', latex: 'v_x = v_0 \\cos\\theta, \\qquad v_y(t) = v_0 \\sin\\theta - gt' },
          { label: 'Waktu Capai Puncak', latex: 't_{\\text{puncak}} = \\frac{v_0 \\sin\\theta}{g}' },
        ],
        workedExample: {
          title: 'Proyektil dari Tanah (g = 10 m/s²)',
          problem: 'Peluru ditembakkan dengan v₀ = 20 m/s pada sudut 30° terhadap horizontal (g = 10 m/s²). Hitung tinggi maksimum dan jangkauan horizontalnya.',
          steps: [
            { label: 'Urai komponen awal', explanation: 'sin 30° = 0,5; cos 30° = 0,5√3.', math: 'v_{x0} = 10\\sqrt{3}\\text{ m/s},\\; v_{y0} = 10\\text{ m/s}' },
            { label: 'Hitung H_max & R', explanation: 't_puncak = 10/10 = 1 s → t_total = 2 s.', math: 'H_{\\max} = \\frac{10^2}{2(10)} = 5\\text{ m}, \\quad R = 10\\sqrt{3} \\times 2 = 20\\sqrt{3} \\approx 34{,}64\\text{ m}' },
          ],
          conclusion: 'Tinggi maksimum = 5 m dan jangkauan = 20√3 m (≈ 34,64 m).',
        },
        vizType: 'phys_kinematics',
        vizMode: 'projectile',
        questionIds: ['qp-01-5', 'qp-01-6', 'qp-01-7'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_1_2,
      },
      {
        id: 'phys-01-l4',
        topicId: 'phys-01',
        subtopicId: 'p01-s4',
        order: 4,
        title: 'Gerak Melingkar (Enrichment) & Checkpoint Kinematika',
        kind: 'checkpoint',
        durationMinutes: 12,
        coreTier: 'enrichment',
        learningObjectives: [
          'Menghubungkan kecepatan linear v = ωr dan percepatan sentripetal a_c = v²/r.',
          'Menuntaskan evaluasi menyeluruh grafik, GLBB, dan gerak parabola.',
        ],
        intro:
          'Sebagai pengayaan kinematika dua dimensi, benda yang bergerak melingkar beraturan tetap mengalami percepatan meskipun lajunya konstan, karena arah vektor kecepatannya terus membelok menuju pusat.',
        exploration: [
          {
            heading: 'Hubungan Besaran Linear dan Sudut',
            body: 'Untuk jari-jari lintasan r: v = ωr, percepatan sentripetal mengarah ke pusat a_c = ω²r = v²/r, dan bila laju berubah terdapat pula percepatan tangensial a_t = αr yang tegak lurus terhadap a_c.',
          },
        ],
        keyFormulas: [
          { label: 'Hubungan Linear–Sudut', latex: 'v = \\omega r, \\qquad a_{\\text{total}} = \\sqrt{a_c^2 + a_t^2}' },
        ],
        workedExample: {
          title: 'Percepatan Sentripetal Roda Berputar',
          problem: 'Titik pada tepi roda berjari-jari r = 0,5 m berputar konstan dengan kecepatan sudut ω = 4 rad/s. Hitung laju tangensial dan percepatan sentripetalnya.',
          steps: [
            { label: 'Hitung v dan a_c', explanation: 'Terapkan v = ωr dan a_c = ω²r.', math: 'v = 4(0{,}5) = 2\\text{ m/s}, \\qquad a_c = 4^2(0{,}5) = 8\\text{ m/s}^2' },
          ],
          conclusion: 'v = 2 m/s dan a_c = 8 m/s² menuju pusat lingkaran.',
        },
        vizType: 'phys_kinematics',
        vizMode: 'circular',
        questionIds: ['qp-01-8', 'qp-01-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_1_2,
      },
    ],
  },

  // ==================== 2. Gaya, Hukum Newton, dan Hukum Gravitasi ====================
  {
    id: 'phys-02',
    worldId: 'physics',
    order: 2,
    title: 'Gaya, Hukum Newton, dan Hukum Gravitasi',
    englishTerm: 'Forces, Newton Laws & Universal Gravitation',
    unitName: 'Unit 1: Mekanika Partikel',
    unitOrder: 1,
    summary:
      'Hukum I–III Newton, diagram benda bebas (FBD), pemisahan tegas gesekan statis (μ_s, f_s ≤ μ_s N) vs kinetis (μ_k), bidang miring, sistem katrol, serta Hukum Gravitasi Universal Newton.',
    whyItMatters:
      'Menentukan torsi konveyor penarik beban di bidang miring, batas selip ban AGV di lantai pabrik, dan analisis tegangan tali katrol sistem pengangkat.',
    estimatedMinutes: 52,
    vizType: 'phys_newton',
    vizTitle: 'Simulator FBD: Gesekan Statis vs Kinetis, Bidang Miring & Gravitasi',
    vizCaption:
      'Uji gaya dorong terhadap ambang gesekan statis maksimum f_s,max = μ_s N (benda diam jika F ≤ f_s,max), amati bidang miring, atau cek hukum kuadrat terbalik gravitasi.',
    keyConcepts: [
      'Hukum I (inersia ∑F = 0), Hukum II (∑F = ma), Hukum III (pasangan aksi–reaksi pada DUA benda berbeda)',
      'Gesekan statis bersifat adaptif f_s = F_dorong selama F_dorong ≤ μ_s N (percepatan a = 0!); setelah bergerak barulah berlaku f_k = μ_k N',
      'Pada bidang miring sudut θ tanpa gaya dorong luar, komponen berat sejajar bidang mg sinθ dilawan gaya normal tegak lurus N = mg cosθ',
      'Gravitasi Universal F = G m₁m₂ / r² berbanding terbalik kuadrat jarak',
    ],
    subtopics: [
      { id: 'p02-s1', title: 'Hukum I–III Newton & Diagram Benda Bebas', description: 'Memetakan gaya berat, normal, tegangan tali, dan pasangan aksi–reaksi.', competency: 'Hukum Newton & FBD' },
      { id: 'p02-s2', title: 'Gesekan Statis (μ_s) vs Kinetis (μ_k) & Bidang Miring', description: 'Menguji kondisi ambang gerak dan percepatan saat meluncur.', competency: 'Dinamika Gesekan' },
      { id: 'p02-s3', title: 'Hukum Gravitasi Universal & Medan Gravitasi', description: 'Menghitung gaya tarik antarmassa dan perubahan percepatan gravitasi g(r).', competency: 'Gravitasi Universal' },
      { id: 'p02-s4', title: 'Sistem Katrol-Benda & Evaluasi Dinamika', description: 'Menghitung percepatan sistem dan tegangan tali katrol ideal.', competency: 'Sistem Benda Terhubung' },
    ],
    keyFormulas: [
      { label: 'Hukum II Newton & Gesekan', latex: '\\sum \\vec{F} = m\\vec{a}, \\qquad f_{s,\\max} = \\mu_s N, \\qquad f_k = \\mu_k N' },
      { label: 'Komponen Bidang Miring', latex: 'N = mg\\cos\\theta, \\qquad W_{\\parallel} = mg\\sin\\theta' },
      { label: 'Gravitasi Universal Newton', latex: 'F_G = G\\frac{m_1 m_2}{r^2}, \\qquad g(r) = G\\frac{M}{r^2}' },
    ],
    workedExample: {
      title: 'Menguji Rezim Gesekan Statis vs Kinetis pada Balok 5 kg',
      problem:
        'Balok m = 5 kg diam di lantai datar dengan μ_s = 0,4, μ_k = 0,25, dan g = 10 m/s². Hitung percepatan dan gaya gesek ketika ditarik gaya horizontal: (a) F = 15 N dan (b) F = 25 N.',
      steps: [
        { label: 'Hitung gaya normal & ambang statis maksimum', explanation: 'Di lantai datar tanpa komponen vertikal lain, N = mg.', math: 'N = 5(10) = 50\\text{ N}, \\quad f_{s,\\max} = 0{,}4(50) = 20\\text{ N}' },
        { label: 'Kasus (a) F = 15 N ≤ 20 N', explanation: 'Gaya dorong belum melampaui f_s,max sehingga balok tetap DIAM; gaya gesek statis menyesuaikan gaya tarik.', math: 'a = 0\\text{ m/s}^2, \\quad f_s = 15\\text{ N}' },
        { label: 'Kasus (b) F = 25 N > 20 N', explanation: 'Balok mulai bergerak dan memakai koefisien kinetis μ_k.', math: 'f_k = 0{,}25(50) = 12{,}5\\text{ N}, \\quad a = \\frac{25 - 12{,}5}{5} = 2{,}5\\text{ m/s}^2' },
      ],
      conclusion: 'Pada F = 15 N: diam (f_s = 15 N, a = 0); pada F = 25 N: meluncur (f_k = 12,5 N, a = 2,5 m/s²).',
    },
    prerequisites: ['phys-01'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_1_2,
    lessons: [
      {
        id: 'phys-02-l1',
        topicId: 'phys-02',
        subtopicId: 'p02-s1',
        order: 1,
        title: 'Hukum I–III Newton & Diagram Benda Bebas (FBD)',
        kind: 'concept',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Menggambar dan membaca Diagram Benda Bebas sebelum menulis persamaan ∑F = ma.',
          'Membedakan gaya normal + berat (bekerja pada benda yang sama) dengan pasangan aksi–reaksi Hukum III.',
        ],
        intro:
          'Kesalahan paling sering pada soal gaya adalah mengira gaya normal N dan gaya berat W merupakan pasangan aksi–reaksi Hukum III. Padahal keduanya bekerja pada satu benda yang sama!',
        exploration: [
          {
            heading: 'Aturan Aksi–Reaksi & Gaya Normal',
            body: 'Pasangan aksi–reaksi selalu berlawanan arah, sama besar, DAN bekerja pada dua benda berbeda (Bumi menarik balok ↔ balok menarik Bumi). Gaya normal N selalu tegak lurus permukaan kontak, besarnya tidak selalu sama dengan mg jika ada lift dipercepat atau tarikan miring.',
          },
        ],
        keyFormulas: [
          { label: 'Aksi–Reaksi', latex: '\\vec{F}_{AB} = -\\vec{F}_{BA}' },
        ],
        workedExample: {
          title: 'Gaya Normal Penumpang di Dalam Lift Bergerak',
          problem: 'Penumpang bermassa 60 kg berdiri di lift yang dipercepat ke atas a = 2 m/s² (g = 10 m/s²). Hitung bacaan timbangan (gaya normal N).',
          steps: [
            { label: 'Tulis ∑F_y = ma_y', explanation: 'N mengarah ke atas (+), W = mg mengarah ke bawah (−).', math: 'N - mg = ma \\implies N = m(g + a) = 60(10 + 2) = 720\\text{ N}' },
          ],
          conclusion: 'Gaya normal lantai lift adalah 720 N (lebih besar dari berat 600 N).',
        },
        vizType: 'phys_newton',
        vizMode: 'fbd',
        questionIds: ['qp-02-1', 'qp-02-2'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_1_2,
      },
      {
        id: 'phys-02-l2',
        topicId: 'phys-02',
        subtopicId: 'p02-s2',
        order: 2,
        title: 'Gesekan Statis (μ_s) vs Kinetis (μ_k) & Bidang Miring',
        kind: 'exploration',
        durationMinutes: 14,
        coreTier: 'core',
        learningObjectives: [
          'Selalu memeriksa syarat F ≤ f_s,max sebelum menerapkan f_k.',
          'Menguraikan gaya berat pada bidang miring menjadi mg sinθ dan mg cosθ.',
        ],
        intro:
          'Koefisien gesek statis umumnya lebih besar daripada kinetis (μ_s ≥ μ_k). Gesekan statis selalu tepat menandingi gaya penggerak hingga mencapai batas maksimum μ_s N.',
        exploration: [
          {
            heading: 'Algoritma 2-Langkah Gesekan & Bidang Miring',
            body: 'Langkah 1: Hitung N lalu cek apakah gaya penggerak melampaui f_s,max = μ_s N. Jika belum, benda diam (a = 0, f_s = gaya penggerak). Langkah 2: Jika melampaui, pakai f_k = μ_k N untuk mencari a.',
          },
        ],
        keyFormulas: [
          { label: 'Sudut Kritis Mulai Meluncur', latex: '\\tan\\theta_{\\text{kritis}} = \\mu_s' },
        ],
        workedExample: {
          title: 'Balok di Bidang Miring 37°',
          problem: 'Balok 10 kg diletakkan di bidang miring θ = 37° (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²) dengan μ_s = 0,5 dan μ_k = 0,4. Apakah balok meluncur? Jika ya, hitung a.',
          steps: [
            { label: 'Hitung N, W_∥, dan f_s,max', explanation: 'Gunakan proyeksi bidang miring.', math: 'N = 10(10)(0{,}8) = 80\\text{ N},\\; W_{\\parallel} = 60\\text{ N},\\; f_{s,\\max} = 0{,}5(80) = 40\\text{ N}' },
            { label: 'Bandingkan lalu hitung a', explanation: 'Karena 60 N > 40 N, balok meluncur dan memakai f_k = 0,4(80) = 32 N.', math: 'a = \\frac{60 - 32}{10} = 2{,}8\\text{ m/s}^2' },
          ],
          conclusion: 'Balok meluncur turun dengan percepatan 2,8 m/s².',
        },
        vizType: 'phys_newton',
        vizMode: 'incline',
        questionIds: ['qp-02-3', 'qp-02-4', 'qp-02-5'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_1_2,
      },
      {
        id: 'phys-02-l3',
        topicId: 'phys-02',
        subtopicId: 'p02-s3',
        order: 3,
        title: 'Hukum Gravitasi Universal Newton & Medan g(r)',
        kind: 'reasoning',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Menerapkan hukum kuadrat terbalik 1/r² pada gaya tarik gravitasi dan percepatan gravitasi pada ketinggian h.',
          'Menghitung rasio gaya atau medan tanpa perlu mengalikan konstanta G berulang kali.',
        ],
        intro:
          'Dua benda bermassa selalu saling tarik dengan gaya sebanding hasil kali massanya dan berbanding terbalik kuadrat jarak antar-pusat massanya.',
        exploration: [
          {
            heading: 'Hukum Kuadrat Terbalik & Rasio Ketinggian',
            body: 'Jika satelit berada pada ketinggian h di atas permukaan planet berjari-jari R, jarak ke pusat planet adalah r = R + h, sehingga g(h)/g₀ = (R / (R + h))².',
          },
        ],
        keyFormulas: [
          { label: 'Rasio Medan Gravitasi', latex: '\\frac{g_2}{g_1} = \\left(\\frac{r_1}{r_2}\\right)^2 = \\left(\\frac{R}{R + h}\\right)^2' },
        ],
        workedExample: {
          title: 'Percepatan Gravitasi pada Ketinggian h = R',
          problem: 'Jika percepatan gravitasi di permukaan Bumi adalah g = 9,8 m/s², berapa percepatan gravitasi pada ketinggian h = R di atas permukaan?',
          steps: [
            { label: 'Tentukan jarak dari pusat Bumi', explanation: 'r₂ = R + h = 2R.', math: 'g(h) = g \\left(\\frac{R}{2R}\\right)^2 = \\frac{9{,}8}{4} = 2{,}45\\text{ m/s}^2' },
          ],
          conclusion: 'Pada ketinggian R di atas permukaan, g turun menjadi 1/4 g₀ = 2,45 m/s².',
        },
        vizType: 'phys_newton',
        vizMode: 'gravity',
        questionIds: ['qp-02-6', 'qp-02-7'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_1_2,
      },
      {
        id: 'phys-02-l4',
        topicId: 'phys-02',
        subtopicId: 'p02-s4',
        order: 4,
        title: 'Dinamika Sistem Benda Terhubung & Checkpoint Newton',
        kind: 'checkpoint',
        durationMinutes: 14,
        coreTier: 'enrichment',
        learningObjectives: [
          'Menganalisis sistem dua benda dihubungkan tali melalui katrol licin tak bermassa.',
          'Menuntaskan evaluasi komprehensif Hukum Newton, gesekan, dan gravitasi.',
        ],
        intro:
          'Pada sistem katrol licin tak bermassa, tegangan tali di kedua sisi bernilai sama besar T dan percepatan kedua massa memiliki magnitudo yang sama.',
        exploration: [
          {
            heading: 'Metode Sistem vs Pemisahan FBD',
            body: 'Untuk mencari percepatan sistem dengan cepat, tinjau total gaya penggerak eksternal dibagi massa total (m₁ + m₂). Setelah a ditemukan, pisahkan FBD satu benda saja untuk mencari tegangan tali T.',
          },
        ],
        keyFormulas: [
          { label: 'Mesin Atwood Ideal', latex: 'a = \\frac{(m_2 - m_1)g}{m_1 + m_2}, \\qquad T = \\frac{2m_1 m_2 g}{m_1 + m_2}' },
        ],
        workedExample: {
          title: 'Katrol Vertikal (Atwood) m₁ = 2 kg dan m₂ = 3 kg',
          problem: 'Dua massa 2 kg dan 3 kg dihubungkan tali melalui katrol licin (g = 10 m/s²). Hitung percepatan a dan tegangan tali T.',
          steps: [
            { label: 'Hitung percepatan sistem', explanation: 'Gaya penggerak netto = (3 − 2)(10) = 10 N; massa total = 5 kg.', math: 'a = \\frac{10}{5} = 2\\text{ m/s}^2' },
            { label: 'Tinjau benda 1 (naik)', explanation: 'T − m₁g = m₁a.', math: 'T = 2(10 + 2) = 24\\text{ N}' },
          ],
          conclusion: 'a = 2 m/s² dan T = 24 N.',
        },
        vizType: 'phys_newton',
        vizMode: 'fbd',
        questionIds: ['qp-02-8', 'qp-02-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 45,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_1_2,
      },
    ],
  },

  // ==================== 3. Usaha dan Energi ====================
  {
    id: 'phys-03',
    worldId: 'physics',
    order: 3,
    title: 'Usaha dan Energi',
    englishTerm: 'Work, Energy & Conservation',
    unitName: 'Unit 2: Usaha, Energi, Fluida & Rotasi',
    unitOrder: 2,
    summary:
      'Usaha oleh gaya konstan W = F·d·cosθ (positif, nol, negatif), Teorema Usaha–Energi Kinetik, Kekekalan Energi Mekanik dengan gaya non-konservatif (gesekan), energi potensial pegas, dan Daya.',
    whyItMatters:
      'Menghitung kebutuhan daya motor pengangkat, kehilangan energi akibat gesekan bantalan mesin, serta penyerapan energi pada sistem pegas/peredam.',
    estimatedMinutes: 42,
    vizType: 'phys_energy',
    vizTitle: 'Workbench Usaha W=Fd cosθ & Neraca Energi Mekanik (Ek, Ep, Rugi Gesek)',
    vizCaption:
      'Sesuaikan sudut gaya θ, massa, tinggi awal/akhir, serta kehilangan gesekan untuk melihat keseimbangan Ep + Ek + W_loss = Em_awal dan kebutuhan daya.',
    keyConcepts: [
      'Usaha skalar W = F·d·cosθ bernilai nol bila F ⊥ perpindahan (θ = 90°)',
      'Teorema Usaha–Energi Kinetik: W_total = ΔEk = ½mv₂² − ½mv₁² (selalu berlaku)',
      'Kekekalan Energi Mekanik berlaku jika hanya gaya konservatif bekerja; dengan gesekan berlaku Em_awal + W_nc = Em_akhir',
      'Daya P = W/t = F·v (dalam Watt = J/s)',
    ],
    subtopics: [
      { id: 'p03-s1', title: 'Usaha W = Fd cosθ & Teorema Usaha–EK', description: 'Menentukan tanda usaha serta kaitan usaha netto dengan perubahan kelajuan.', competency: 'Usaha & Energi Kinetik' },
      { id: 'p03-s2', title: 'Kekekalan Energi Mekanik & Rugi Gesekan', description: 'Menghitung laju di posisi baru dan kerja gaya disipatif.', competency: 'Kekekalan Energi' },
      { id: 'p03-s3', title: 'Energi Potensial Pegas & Daya Mekanis', description: 'Menggunakan ½kx² dan P = W/t = F·v.', competency: 'Pegas & Daya' },
    ],
    keyFormulas: [
      { label: 'Usaha & Teorema W–EK', latex: 'W = F d \\cos\\theta, \\qquad W_{\\text{total}} = \\frac{1}{2}mv^2 - \\frac{1}{2}mv_0^2' },
      { label: 'Energi Mekanik & Pegas', latex: 'E_m = mgh + \\frac{1}{2}mv^2 + \\frac{1}{2}kx^2' },
      { label: 'Daya Sesaat & Rata-rata', latex: 'P = \\frac{W}{t} = F v \\cos\\theta' },
    ],
    workedExample: {
      title: 'Lintasan Lengkung dengan Rugi Gesekan',
      problem:
        'Balok m = 2 kg meluncur dari keadaan diam di puncak ketinggian h₀ = 5 m menuju dasar h₁ = 0 m. Akibat gesekan, energi sebesar 36 J berubah menjadi panas. Hitung kelajuan balok di dasar (g = 10 m/s²).',
      steps: [
        { label: 'Hitung energi mekanik awal', explanation: 'Diam di puncak → Ek₀ = 0.', math: 'E_{m0} = mgh_0 = 2(10)(5) = 100\\text{ J}' },
        { label: 'Kurangi rugi gesek untuk mendapat Ek₁', explanation: 'Ep₁ = 0 di dasar.', math: 'E_{k1} = 100 - 36 = 64\\text{ J}' },
        { label: 'Tentukan kelajuan akhir v₁', explanation: '½ m v₁² = 64.', math: '\\frac{1}{2}(2)v_1^2 = 64 \\implies v_1 = 8\\text{ m/s}' },
      ],
      conclusion: 'Kelajuan balok di dasar lintasan adalah 8 m/s.',
    },
    prerequisites: ['phys-02'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_3_5,
    lessons: [
      {
        id: 'phys-03-l1',
        topicId: 'phys-03',
        subtopicId: 'p03-s1',
        order: 1,
        title: 'Usaha W = Fd cosθ & Teorema Usaha–Energi Kinetik',
        kind: 'concept',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung usaha positif, nol (θ = 90°), dan negatif (θ = 180°, misal gaya gesek).',
          'Menggunakan W_total = ΔEk tanpa harus mencari percepatan atau waktu.',
        ],
        intro:
          'Dalam Fisika, usaha hanya terjadi bila gaya memiliki komponen sejajar perpindahan. Gaya sentripetal yang tegak lurus arah gerak selalu melakukan usaha nol.',
        exploration: [
          {
            heading: 'Tanda Usaha & Luas Grafik F(x)',
            body: 'Bila gaya berubah terhadap posisi F(x), usaha adalah luas daerah di bawah grafik F terhadap x. Total usaha oleh semua gaya selalu sama dengan perubahan energi kinetik ΔEk.',
          },
        ],
        keyFormulas: [
          { label: 'Teorema Usaha–EK', latex: 'W_{\\text{netto}} = \\Delta E_k = \\frac{1}{2}m(v^2 - v_0^2)' },
        ],
        workedExample: {
          title: 'Tarikan Menyudut 60°',
          problem: 'Peti ditarik gaya F = 40 N membentuk sudut 60° terhadap lantai mendatar sejauh d = 5 m. Hitung usaha gaya F.',
          steps: [
            { label: 'Terapkan W = F d cosθ', explanation: 'cos 60° = 0,5.', math: 'W = 40 \\times 5 \\times 0{,}5 = 100\\text{ J}' },
          ],
          conclusion: 'Usaha oleh gaya tarik sebesar 100 J.',
        },
        vizType: 'phys_energy',
        vizMode: 'work',
        questionIds: ['qp-03-1', 'qp-03-2', 'qp-03-3'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
      {
        id: 'phys-03-l2',
        topicId: 'phys-03',
        subtopicId: 'p03-s2',
        order: 2,
        title: 'Kekekalan Energi Mekanik & Gaya Non-Konservatif',
        kind: 'exploration',
        durationMinutes: 14,
        coreTier: 'core',
        learningObjectives: [
          'Menerapkan kekekalan energi mekanik pada lintasan licin tak beraturan.',
          'Memasukkan kerja negatif gaya gesek W_gesek = −f_k·d ke dalam neraca energi.',
        ],
        intro:
          'Energi mekanik Em = Ek + Ep kekal jika hanya gaya konservatif (gravitasi, pegas) yang bekerja. Ketika ada gesekan, sebagian Em berubah menjadi kalor sehingga Em_akhir < Em_awal.',
        exploration: [
          {
            heading: 'Persamaan Umum Kerja–Energi',
            body: 'Gunakan formulasi universal: Ep₀ + Ek₀ + W_non-konservatif = Ep₁ + Ek₁. Jika benda berhenti setelah meluncur di lantai kasar sejauh d, maka Ek₀ = f_k · d.',
          },
        ],
        keyFormulas: [
          { label: 'Neraca dengan Gesekan', latex: 'E_{m1} - E_{m0} = W_{nc} = -f_k d' },
        ],
        workedExample: {
          title: 'Jarak Henti di Permukaan Kasar',
          problem: 'Benda 4 kg bergerak dengan laju 6 m/s memasuki lantai kasar dengan μ_k = 0,3 (g = 10 m/s²). Seberapa jauh ia meluncur sebelum berhenti?',
          steps: [
            { label: 'Hitung gaya gesek & Ek awal', explanation: 'f_k = μ_k m g = 0,3(4)(10) = 12 N.', math: 'E_{k0} = \\frac{1}{2}(4)(6^2) = 72\\text{ J}' },
            { label: 'Samakan Ek₀ dengan usaha gesek', explanation: 'f_k · d = Ek₀.', math: 'd = \\frac{72}{12} = 6\\text{ m}' },
          ],
          conclusion: 'Benda berhenti setelah menempuh 6 m.',
        },
        vizType: 'phys_energy',
        vizMode: 'conservation',
        questionIds: ['qp-03-4', 'qp-03-5', 'qp-03-6'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
      {
        id: 'phys-03-l3',
        topicId: 'phys-03',
        subtopicId: 'p03-s3',
        order: 3,
        title: 'Energi Pegas, Daya (Power) & Checkpoint Usaha–Energi',
        kind: 'checkpoint',
        durationMinutes: 15,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung energi potensial elastis pegas Ep = ½kx².',
          'Menghitung daya rata-rata dan efisiensi motor pengangkat P = ΔE / t.',
        ],
        intro:
          'Dua mesin bisa melakukan usaha yang sama, namun mesin berdaya lebih besar menyelesaikannya dalam waktu lebih singkat. Sementara itu, pegas menyimpan energi secara kuadratik terhadap simpangan x.',
        exploration: [
          {
            heading: 'Energi Pegas & Daya Mekanis',
            body: 'Usaha memampatkan pegas dari x = 0 ke x adalah ½kx². Pada mesin pompa atau derek dengan efisiensi η, daya keluaran mekanis P_out = η·P_in.',
          },
        ],
        keyFormulas: [
          { label: 'Potensial Pegas & Daya', latex: 'E_{p,\\text{pegas}} = \\frac{1}{2}kx^2, \\qquad P_{\\text{out}} = \\eta P_{\\text{in}} = \\frac{mgh}{t}' },
        ],
        workedExample: {
          title: 'Pompa Air & Pegas Pelontar',
          problem: 'Sebuah balok 0,5 kg menekan pegas berkekakuan k = 400 N/m sejauh x = 0,1 m di lantai licin lalu dilepas. Berapa laju lepas balok?',
          steps: [
            { label: 'Konversi Ep pegas → Ek balok', explanation: '½ k x² = ½ m v².', math: '\\frac{1}{2}(400)(0{,}1)^2 = 2\\text{ J} \\implies \\frac{1}{2}(0{,}5)v^2 = 2 \\implies v = \\sqrt{8} \\approx 2{,}83\\text{ m/s}' },
          ],
          conclusion: 'Laju balok saat lepas dari pegas adalah √8 m/s (≈ 2,83 m/s).',
        },
        vizType: 'phys_energy',
        vizMode: 'power',
        questionIds: ['qp-03-7', 'qp-03-8', 'qp-03-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
    ],
  },

  // ==================== 4. Fluida Statis dan Dinamis ====================
  {
    id: 'phys-04',
    worldId: 'physics',
    order: 4,
    title: 'Fluida Statis dan Dinamis',
    englishTerm: 'Fluid Statics & Dynamics (Bernoulli)',
    unitName: 'Unit 2: Usaha, Energi, Fluida & Rotasi',
    unitOrder: 2,
    summary:
      'Tekanan hidrostatis, Hukum Pascal pada dongkrak hidrolik, Hukum Archimedes (gaya apung & fraksi tercelup), persamaan kontinuitas A₁v₁ = A₂v₂, serta Hukum Bernoulli (ΔP, Venturimeter, Torricelli).',
    whyItMatters:
      'Desain sistem perpipaan pabrik kimia, aktuator hidrolik tekan, pengukuran laju alir venturimeter, dan perhitungan daya angkat aerodinamika.',
    estimatedMinutes: 50,
    vizType: 'phys_fluid',
    vizTitle: 'Laboratorium Fluida: Pascal, Archimedes, Kontinuitas & Bernoulli ΔP',
    vizCaption:
      'Uji dongkrak hidrolik Pascal, amati fraksi tercelup benda di Hukum Archimedes, serta ubah diameter pipa d₁/d₂ dan ketinggian h₁/h₂ untuk membaca v₂ serta tekanan P₂ (Pa) secara konsisten.',
    keyConcepts: [
      'Tekanan hidrostatis P = P₀ + ρgh hanya bergantung pada kedalaman vertikal h, massa jenis ρ, dan gravitasi g',
      'Hukum Pascal: tekanan diteruskan merata P₁ = P₂ ⇒ F₂ = F₁(A₂/A₁)',
      'Hukum Archimedes: F_B = ρ_fluida · V_tercelup · g; saat mengapung V_tercelup/V_total = ρ_benda / ρ_fluida',
      'Kontinuitas Q = A₁v₁ = A₂v₂ dan Bernoulli P₁ + ½ρv₁² + ρgh₁ = P₂ + ½ρv₂² + ρgh₂',
    ],
    subtopics: [
      { id: 'p04-s1', title: 'Tekanan Hidrostatis & Hukum Pascal', description: 'Menghitung tekanan mutlak/gauge dan penguatan gaya hidrolik.', competency: 'Hidrostatis & Pascal' },
      { id: 'p04-s2', title: 'Hukum Archimedes & Fraksi Terendam', description: 'Menentukan gaya apung, berat semu, serta kondisi terapung/melayang/tenggelam.', competency: 'Gaya Apung Archimedes' },
      { id: 'p04-s3', title: 'Kontinuitas & Hukum Bernoulli (P₁, v₁ → P₂, v₂)', description: 'Menghubungkan penyempitan penampang dengan kenaikan laju dan penurunan tekanan.', competency: 'Persamaan Bernoulli' },
      { id: 'p04-s4', title: 'Teorema Torricelli & Venturimeter (Enrichment)', description: 'Menghitung kecepatan semburan lubang tangki dan beda tekanan pipa venturi.', competency: 'Aplikasi Fluida Dinamis' },
    ],
    keyFormulas: [
      { label: 'Hidrostatis & Pascal', latex: 'P = P_0 + \\rho g h, \\qquad \\frac{F_1}{A_1} = \\frac{F_2}{A_2}' },
      { label: 'Archimedes (Mengapung)', latex: 'F_B = \\rho_f V_{\\text{celup}} g, \\qquad \\frac{V_{\\text{celup}}}{V_{\\text{benda}}} = \\frac{\\rho_{\\text{benda}}}{\\rho_f}' },
      { label: 'Kontinuitas & Bernoulli', latex: 'A_1 v_1 = A_2 v_2, \\qquad P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g h_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g h_2' },
    ],
    workedExample: {
      title: 'Hitung Kecepatan & Tekanan Pipa Menyempit (Bernoulli)',
      problem:
        'Air (ρ = 1.000 kg/m³) mengalir di pipa mendatar (h₁ = h₂). Di penampang lebar berdiameter d₁ = 0,20 m, kelajuan v₁ = 2 m/s dan tekanan P₁ = 150.000 Pa. Pipa menyempit menjadi d₂ = 0,10 m. Hitung v₂ dan P₂.',
      steps: [
        { label: 'Gunakan persamaan kontinuitas', explanation: 'Luas A ∝ d², sehingga A₁/A₂ = (0,20/0,10)² = 4.', math: 'v_2 = v_1 \\left(\\frac{d_1}{d_2}\\right)^2 = 2 \\times 4 = 8\\text{ m/s}' },
        { label: 'Terapkan Bernoulli mendatar (Δh = 0)', explanation: 'P₂ = P₁ + ½ρ(v₁² − v₂²).', math: 'P_2 = 150.000 + 500(4 - 64) = 150.000 - 30.000 = 120.000\\text{ Pa}' },
      ],
      conclusion: 'Kelajuan naik 4× menjadi 8 m/s dan tekanan turun menjadi 120 kPa.',
    },
    prerequisites: ['phys-03'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_3_5,
    lessons: [
      {
        id: 'phys-04-l1',
        topicId: 'phys-04',
        subtopicId: 'p04-s1',
        order: 1,
        title: 'Tekanan Hidrostatis & Hukum Pascal',
        kind: 'concept',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung tekanan gauge ρgh dan tekanan mutlak P₀ + ρgh.',
          'Menghitung gaya angkat dongkrak hidrolik dengan rasio luas penampang (atau kuadrat diameter).',
        ],
        intro:
          'Pada fluida diam, tekanan meningkat secara linear terhadap kedalaman vertikal h saja, tidak tergantung bentuk wadah. Prinsip Pascal memanfaatkan sifat fluida tak termampatkan untuk melipatgandakan gaya.',
        exploration: [
          {
            heading: 'Skala Luas vs Diameter pada Piston Pascal',
            body: 'Karena luas penampang lingkaran A = ¼πd², menggandakan diameter piston besar menjadi 3 kali lipat memperbesar rasio gaya menjadi 3² = 9 kali lipat!',
          },
        ],
        keyFormulas: [
          { label: 'Dongkrak Hidrolik Diameter', latex: 'F_2 = F_1 \\left(\\frac{d_2}{d_1}\\right)^2' },
        ],
        workedExample: {
          title: 'Tekanan pada Kedalaman 10 m di Air Tawar',
          problem: 'Hitung tekanan gauge dan mutlak di kedalaman 10 m danau air tawar (ρ = 1.000 kg/m³, g = 10 m/s², P₀ = 10⁵ Pa).',
          steps: [
            { label: 'Hitung P_gauge & P_mutlak', explanation: 'Kalikan ρ g h lalu tambah P₀.', math: 'P_{\\text{gauge}} = 1.000(10)(10) = 10^5\\text{ Pa}, \\quad P_{\\text{abs}} = 2 \\times 10^5\\text{ Pa}' },
          ],
          conclusion: 'Tekanan gauge = 100 kPa dan tekanan mutlak = 200 kPa.',
        },
        vizType: 'phys_fluid',
        vizMode: 'pascal',
        questionIds: ['qp-04-1', 'qp-04-2'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
      {
        id: 'phys-04-l2',
        topicId: 'phys-04',
        subtopicId: 'p04-s2',
        order: 2,
        title: 'Hukum Archimedes, Gaya Apung & Fraksi Terendam',
        kind: 'exploration',
        durationMinutes: 12,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung volume yang tercelup saat benda mengapung di permukaan fluida.',
          'Menghitung berat semu benda yang tenggelam penuh (W − F_B).',
        ],
        intro:
          'Setiap benda yang dicelupkan sebagian atau seluruhnya ke dalam fluida mendapat gaya angkat ke atas sebesar berat fluida yang dipindahkannya.',
        exploration: [
          {
            heading: 'Tiga Kondisi Apung',
            body: 'Bandingkan massa jenis rata-rata benda terhadap fluida:',
            bullets: [
              'Terapung (ρ_benda < ρ_f): gaya apung tepat sama dengan berat benda W, dan fraksi volume terendam = ρ_benda / ρ_f.',
              'Melayang (ρ_benda = ρ_f): setimbang di sembarang kedalaman.',
              'Tenggelam (ρ_benda > ρ_f): V_tercelup = V_benda, berat semu = W − ρ_f V g.',
            ],
          },
        ],
        keyFormulas: [
          { label: 'Fraksi Volume Terendam', latex: 'f_{\\text{celup}} = \\min\\left(1,\\, \\frac{\\rho_{\\text{benda}}}{\\rho_f}\\right)' },
        ],
        workedExample: {
          title: 'Balok Kayu di Air',
          problem: 'Sebuah balok kayu berdensitas ρ = 750 kg/m³ mengapung di air (1.000 kg/m³). Berapa persen volume kayu yang muncul di atas permukaan air?',
          steps: [
            { label: 'Hitung fraksi tercelup', explanation: 'f_celup = 750 / 1.000 = 75%.', math: 'f_{\\text{muncul}} = 100\\% - 75\\% = 25\\%' },
          ],
          conclusion: 'Sebanyak 75% terendam dan 25% volume balok berada di atas air.',
        },
        vizType: 'phys_fluid',
        vizMode: 'archimedes',
        questionIds: ['qp-04-3', 'qp-04-4'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
      {
        id: 'phys-04-l3',
        topicId: 'phys-04',
        subtopicId: 'p04-s3',
        order: 3,
        title: 'Kontinuitas & Hukum Bernoulli (ΔP pada Pipa)',
        kind: 'reasoning',
        durationMinutes: 14,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung perubahan kecepatan v₂ saat diameter pipa berubah.',
          'Menghitung tekanan P₂ menggunakan neraca energi Bernoulli per satuan volume.',
        ],
        intro:
          'Persamaan Bernoulli sejatinya adalah hukum kekekalan energi per satuan volume fluida ideal: energi tekanan P + energi kinetik ½ρv² + energi potensial ρgh bernilai konstan sepanjang garis arus.',
        exploration: [
          {
            heading: 'Mengapa Tekanan Turun di Bagian Sempit?',
            body: 'Ketika penampang menyempit, kontinuitas memaksa laju v₂ membesar. Karena energi mekanik fluida tetap pada ketinggian sama, kenaikan ½ρv² harus dibayar dengan penurunan tekanan statis P.',
          },
        ],
        keyFormulas: [
          { label: 'Selisih Tekanan Bernoulli', latex: 'P_2 = P_1 + \\frac{1}{2}\\rho(v_1^2 - v_2^2) + \\rho g(h_1 - h_2)' },
        ],
        workedExample: {
          title: 'Pipa Miring Naik Δh = 2 m dengan Penampang Sama',
          problem: 'Air (ρ = 1.000 kg/m³) mengalir di pipa berpenampang seragam naik Δh = h₂ − h₁ = 2 m dengan v₁ = v₂ = 3 m/s (g = 10 m/s²). Jika P₁ = 200 kPa, berapa P₂?',
          steps: [
            { label: 'Sederhanakan suku kinetik (v₁ = v₂)', explanation: '½ρ(v₁² − v₂²) = 0.', math: 'P_2 = 200.000 - 1.000(10)(2) = 180.000\\text{ Pa}' },
          ],
          conclusion: 'Tekanan di ketinggian lebih tinggi turun sebesar ρgΔh menjadi 180 kPa.',
        },
        vizType: 'phys_fluid',
        vizMode: 'bernoulli',
        questionIds: ['qp-04-5', 'qp-04-6', 'qp-04-7'],
        xpReward: 35,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
      {
        id: 'phys-04-l4',
        topicId: 'phys-04',
        subtopicId: 'p04-s4',
        order: 4,
        title: 'Aplikasi Tangki Bocor (Torricelli) & Checkpoint Fluida',
        kind: 'checkpoint',
        durationMinutes: 12,
        coreTier: 'enrichment',
        learningObjectives: [
          'Menurunkan kelajuan semburan v = √(2gh) dari persamaan Bernoulli untuk tangki terbuka.',
          'Menuntaskan uji evaluasi fluida statis dan dinamis.',
        ],
        intro:
          'Sebagai aplikasi langsung Hukum Bernoulli, kebocoran di dinding tangki besar berjarak h di bawah permukaan air terbuka menghasilkan kelajuan semburan persis sama seperti benda jatuh bebas sejauh h.',
        exploration: [
          {
            heading: 'Teorema Torricelli & Jarak Pancar',
            body: 'Karena luas permukaan tangki sangat besar dibanding lubang (v₁ ≈ 0) dan keduanya terbuka ke atmosfer (P₁ = P₂ = P₀), maka ½ρv₂² = ρgh → v₂ = √(2gh).',
          },
        ],
        keyFormulas: [
          { label: 'Laju Semburan & Jangkauan Pancar', latex: 'v = \\sqrt{2gh}, \\qquad x_{\\text{pancar}} = 2\\sqrt{h \\cdot h_{\\text{bawah}}}' },
        ],
        workedExample: {
          title: 'Tangki Air Berlubang',
          problem: 'Sebuah lubang kecil berada 1,8 m di bawah permukaan air tangki terbuka (g = 10 m/s²). Hitung kelajuan pancaran air.',
          steps: [
            { label: 'Substitusi ke v = √(2gh)', explanation: 'h = 1,8 m dari permukaan atas.', math: 'v = \\sqrt{2(10)(1{,}8)} = \\sqrt{36} = 6\\text{ m/s}' },
          ],
          conclusion: 'Air memancar keluar dengan laju 6 m/s.',
        },
        vizType: 'phys_fluid',
        vizMode: 'bernoulli',
        questionIds: ['qp-04-8', 'qp-04-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 40,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
    ],
  },

  // ==================== 5. Dinamika Rotasi dan Kesetimbangan ====================
  {
    id: 'phys-05',
    worldId: 'physics',
    order: 5,
    title: 'Dinamika Rotasi dan Kesetimbangan',
    englishTerm: 'Rotational Dynamics & Rigid Body Equilibrium',
    unitName: 'Unit 2: Usaha, Energi, Fluida & Rotasi',
    unitOrder: 2,
    summary:
      'Momen gaya (torsi τ = rF sinθ), momen inersia berbagai geometri benda tegar, Hukum II Newton rotasi τ = Iα, energi & momentum sudut, syarat kesetimbangan statis ∑F = 0 & ∑τ = 0, serta gelinding murni.',
    whyItMatters:
      'Analisis kestabilan crane pengangkat beban berat, keseimbangan batang penumpu, dan desain flywheel/roda gila penyimpan energi mekanis pada mesin industri.',
    estimatedMinutes: 52,
    vizType: 'phys_torque',
    vizTitle: 'Lab Momen Inersia, Torsi (τ = Iα) & Kesetimbangan ∑F=0, ∑τ=0',
    vizCaption:
      'Bandingkan momen inersia (I) beragam geometri terhadap percepatan sudut α = τ/I, serta uji kesetimbangan jungkat-jungkit dengan verifikasi ganda ∑F_y = 0 dan ∑τ = 0.',
    keyConcepts: [
      'Torsi τ = r F sinθ bergantung pada lengan gaya r, besar gaya F, dan sudut sinθ terhadap vektor r',
      'Momen inersia I mengukur kelembaman rotasi dan bergantung pada distribusi massa (misal silinder pejal ½mr² vs berongga mr²)',
      'Kesetimbangan benda tegar menuntut DUA syarat serentak: ∑F = 0 (translasi) DAN ∑τ = 0 (rotasi)',
      'Gelinding murni memiliki dua energi kinetik: ½mv² + ½Iω² dengan ω = v/r',
    ],
    subtopics: [
      { id: 'p05-s1', title: 'Torsi & Momen Inersia Berbagai Bentuk', description: 'Menghitung τ = rF sinθ dan membandingkan I partikel, silinder, bola, serta batang.', competency: 'Torsi & Momen Inersia' },
      { id: 'p05-s2', title: 'Hukum II Rotasi, Energi Rotasi & Momentum Sudut', description: 'Menerapkan τ = Iα, Ek_rot = ½Iω², dan L = Iω.', competency: 'Dinamika Rotasi' },
      { id: 'p05-s3', title: 'Syarat Kesetimbangan Benda Tegar (∑F=0 & ∑τ=0)', description: 'Menghitung gaya tumpu engsel/poros serta posisi beban seimbang.', competency: 'Kesetimbangan Statis' },
      { id: 'p05-s4', title: 'Energi Gelinding Murni (Enrichment)', description: 'Balap benda menuruni bidang miring berdasarkan faktor inersia k pada I = k m r².', competency: 'Gelinding Murni' },
    ],
    keyFormulas: [
      { label: 'Torsi & Hukum II Rotasi', latex: '\\tau = r F \\sin\\theta, \\qquad \\sum \\tau = I\\alpha' },
      { label: 'Momen Inersia Umum', latex: 'I_{\\text{sil. pejal}} = \\frac{1}{2}mr^2,\\; I_{\\text{bola pejal}} = \\frac{2}{5}mr^2,\\; I_{\\text{batang pusat}} = \\frac{1}{12}mL^2' },
      { label: 'Syarat Kesetimbangan & Gelinding', latex: '\\sum \\vec{F} = 0 \\;\\land\\; \\sum \\vec{\\tau} = 0, \\qquad E_k = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2' },
    ],
    workedExample: {
      title: 'Kesetimbangan Batang Ringan dengan Gaya Tumpu (∑F = 0 & ∑τ = 0)',
      problem:
        'Sebuah papan ringan ditumpu di poros O. Di kiri pada jarak 2 m diletakkan massa m₁ = 6 kg, dan di kanan pada jarak 3 m diletakkan massa m₂ = 4 kg (g = 10 m/s²). Periksa apakah seimbang dan hitung gaya normal poros N_O.',
      steps: [
        { label: 'Periksa kesetimbangan rotasi ∑τ = 0 terhadap O', explanation: 'Torsi berlawanan jarum jam (+) dari kiri vs searah (−) dari kanan.', math: '\\tau_{\\text{CCW}} = 60(2) = 120\\text{ N}\\cdot\\text{m},\\; \\tau_{\\text{CW}} = 40(3) = 120\\text{ N}\\cdot\\text{m} \\implies \\sum\\tau = 0' },
        { label: 'Terapkan kesetimbangan translasi ∑F_y = 0', explanation: 'Poros harus menahan berat total kedua beban agar papan tidak jatuh.', math: 'N_O = W_1 + W_2 = 60 + 40 = 100\\text{ N}' },
      ],
      conclusion: 'Batang dalam kesetimbangan penuh (∑τ = 0 dan ∑F_y = 0) dengan gaya tumpu poros 100 N.',
    },
    prerequisites: ['phys-02', 'phys-03'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: SRC_PHYS_3_5,
    lessons: [
      {
        id: 'phys-05-l1',
        topicId: 'phys-05',
        subtopicId: 'p05-s1',
        order: 1,
        title: 'Torsi τ = rF sinθ & Momen Inersia Beragam Geometri',
        kind: 'concept',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Membedakan pengaruh besar gaya, jarak lengan momen r, dan sudut θ pada torsi.',
          'Mengurutkan momen inersia benda bermassa dan jari-jari sama (cincin > silinder pejal > bola pejal).',
        ],
        intro:
          'Jika gaya mendorong gerak lurus, torsi memutar benda. Namun mudah tidaknya benda diputar tidak hanya ditentukan oleh massanya—melainkan seberapa jauh massa tersebar dari sumbu putar (Momen Inersia I).',
        exploration: [
          {
            heading: 'Mengapa Distribusi Massa Menentukan I?',
            body: 'Karena I = ∑ m_i r_i², massa yang terkonsentrasi jauh di pinggir (silinder berongga mr²) jauh lebih sukar dipercepat sudutnya dibanding bola pejal (2/5 mr²) bermassa sama.',
          },
        ],
        keyFormulas: [
          { label: 'Torsi & Inersia Cincin vs Silinder', latex: '\\tau = r F \\sin\\theta, \\qquad I_{\\text{cincin}} = mr^2 > I_{\\text{sil. pejal}} = \\frac{1}{2}mr^2' },
        ],
        workedExample: {
          title: 'Torsi Maksimum vs Torsi Membentuk Sudut 30°',
          problem: 'Kunci pas sepanjang r = 0,4 m ditarik gaya F = 50 N membentuk sudut 30° terhadap tangkai kunci. Hitung torsinya.',
          steps: [
            { label: 'Substitusi τ = r F sinθ', explanation: 'sin 30° = 0,5.', math: '\\tau = 0{,}4 \\times 50 \\times 0{,}5 = 10\\text{ N}\\cdot\\text{m}' },
          ],
          conclusion: 'Torsi yang dihasilkan sebesar 10 N·m.',
        },
        vizType: 'phys_torque',
        vizMode: 'inertia',
        questionIds: ['qp-05-1', 'qp-05-2'],
        xpReward: 25,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
      {
        id: 'phys-05-l2',
        topicId: 'phys-05',
        subtopicId: 'p05-s2',
        order: 2,
        title: 'Hukum II Rotasi (τ = Iα), Energi Rotasi & Momentum Sudut',
        kind: 'exploration',
        durationMinutes: 14,
        coreTier: 'core',
        learningObjectives: [
          'Menghitung percepatan sudut α = τ / I dan hubungan α = a / r.',
          'Menerapkan kekekalan momentum sudut L = I₁ω₁ = I₂ω₂ saat momen inersia berubah.',
        ],
        intro:
          'Setiap besaran gerak lurus memiliki padanan langsung di gerak rotasi: x ↔ θ, v ↔ ω, a ↔ α, m ↔ I, F ↔ τ, dan p ↔ L.',
        exploration: [
          {
            heading: 'Kekekalan Momentum Sudut L = Iω',
            body: 'Bila tidak ada torsi luar total (∑τ = 0), momentum sudut sistem tetap konstan. Jika penari es menarik tangannya ke dalam sehingga I mengecil menjadi separuh, kecepatan sudut ω berlipat dua!',
          },
        ],
        keyFormulas: [
          { label: 'Kekekalan Momentum Sudut', latex: 'I_1 \\omega_1 = I_2 \\omega_2, \\qquad E_{k,\\text{rot}} = \\frac{1}{2} I \\omega^2' },
        ],
        workedExample: {
          title: 'Percepatan Sudut Katrol Silinder Pejal',
          problem: 'Katrol silinder pejal bermassa M = 4 kg dan jari-jari R = 0,2 m diberi torsi konstan τ = 1,6 N·m. Hitung percepatan sudutnya.',
          steps: [
            { label: 'Hitung momen inersia katrol', explanation: 'I = ½ M R².', math: 'I = \\frac{1}{2}(4)(0{,}2)^2 = 0{,}08\\text{ kg}\\cdot\\text{m}^2' },
            { label: 'Hitung α = τ / I', explanation: 'Bagi torsi dengan I.', math: '\\alpha = \\frac{1{,}6}{0{,}08} = 20\\text{ rad/s}^2' },
          ],
          conclusion: 'Percepatan sudut katrol adalah 20 rad/s².',
        },
        vizType: 'phys_torque',
        vizMode: 'inertia',
        questionIds: ['qp-05-3', 'qp-05-4', 'qp-05-5'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
      {
        id: 'phys-05-l3',
        topicId: 'phys-05',
        subtopicId: 'p05-s3',
        order: 3,
        title: 'Syarat Kesetimbangan Benda Tegar (∑F = 0 & ∑τ = 0)',
        kind: 'guided_practice',
        durationMinutes: 13,
        coreTier: 'core',
        learningObjectives: [
          'Memilih titik poros strategis saat menulis ∑τ = 0 untuk mengeliminasi gaya reaksi yang belum diketahui.',
          'Memverifikasi syarat translasi ∑F_x = 0 dan ∑F_y = 0 bersama syarat rotasi.',
        ],
        intro:
          'Benda bisa saja punya ∑F = 0 namun tetap berputar (kopel), atau ∑τ = 0 di satu titik namun jatuh lurus. Kesetimbangan sejati menuntut ∑F = 0 DAN ∑τ = 0.',
        exploration: [
          {
            heading: 'Trik Memilih Titik Poros',
            body: 'Karena dalam keadaan setimbang ∑τ = 0 di SEMUA titik, letakkan poros tepat di titik kerja gaya tumpuan yang belum diketahui sehingga lengannya r = 0 dan gaya tersebut langsung hilang dari persamaan torsi.',
          },
        ],
        keyFormulas: [
          { label: 'Kesetimbangan Bidang', latex: '\\sum F_x = 0,\\; \\sum F_y = 0,\\; \\sum \\tau = 0' },
        ],
        workedExample: {
          title: 'Batang Homogen Ditumpu di Dua Ujung',
          problem: 'Papan homogen bermassa M = 10 kg panjang L = 4 m ditumpu penyangga A di ujung kiri dan B di ujung kanan. Sebuah beban m = 20 kg diletakkan 1 m dari A (g = 10 m/s²). Hitung gaya tumpu N_B.',
          steps: [
            { label: 'Ambil poros di A untuk hilangkan N_A', explanation: 'Berat papan W_p = 100 N bekerja di pusat L/2 = 2 m; beban W_b = 200 N di 1 m.', math: 'N_B(4) - 200(1) - 100(2) = 0 \\implies 4 N_B = 400 \\implies N_B = 100\\text{ N}' },
          ],
          conclusion: 'Gaya tumpu di B sebesar 100 N (dan dari ∑F_y = 0 diperoleh N_A = 200 N).',
        },
        vizType: 'phys_torque',
        vizMode: 'equilibrium',
        questionIds: ['qp-05-6', 'qp-05-7'],
        xpReward: 30,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
      {
        id: 'phys-05-l4',
        topicId: 'phys-05',
        subtopicId: 'p05-s4',
        order: 4,
        title: 'Gelinding Murni (Enrichment) & Checkpoint Rotasi',
        kind: 'checkpoint',
        durationMinutes: 12,
        coreTier: 'enrichment',
        learningObjectives: [
          'Memprediksi pemenang balap bidang miring berdasarkan faktor konstanta k pada I = k m r².',
          'Menuntaskan uji evaluasi torsi, momen inersia, dan kesetimbangan.',
        ],
        intro:
          'Saat bola pejal, silinder pejal, dan cincin menggelinding tanpa slip menuruni bidang miring yang sama, massa dan jari-jari saling meniadakan—hanya faktor bentuk k = I/(mr²) yang menentukan pemenang!',
        exploration: [
          {
            heading: 'Kecepatan Dasar Gelinding Murni',
            body: 'Dari kekekalan energi mgh = ½mv² + ½(kmr²)(v/r)² = ½mv²(1 + k), diperoleh v = √(2gh / (1 + k)). Semakin kecil k (bola pejal k = 2/5 < silinder 1/2 < cincin 1), semakin besar porsi energi translasi dan semakin cepat tiba di bawah.',
          },
        ],
        keyFormulas: [
          { label: 'Laju Gelinding di Dasar', latex: 'v = \\sqrt{\\frac{2gh}{1 + k}}, \\qquad k = \\frac{I}{mr^2}' },
        ],
        workedExample: {
          title: 'Silinder Pejal Menggelinding dari Tinggi h = 3 m',
          problem: 'Sebuah silinder pejal (k = 1/2) menggelinding murni dari diam di ketinggian h = 3 m (g = 10 m/s²). Hitung laju pusat massanya di dasar.',
          steps: [
            { label: 'Substitusi k = 0,5', explanation: '1 + k = 1,5.', math: 'v = \\sqrt{\\frac{2(10)(3)}{1{,}5}} = \\sqrt{40} \\approx 6{,}32\\text{ m/s}' },
          ],
          conclusion: 'Kelajuan pusat massa di dasar adalah √40 m/s (≈ 6,32 m/s).',
        },
        vizType: 'phys_torque',
        vizMode: 'equilibrium',
        questionIds: ['qp-05-8', 'qp-05-9'],
        checkpointPassThreshold: 0.7,
        xpReward: 45,
        verificationStatus: 'source_matched',
        sourceRef: SRC_PHYS_3_5,
      },
    ],
  },
];
