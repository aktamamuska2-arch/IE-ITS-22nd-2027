import type { LessonStep } from '../types/academy';

/**
 * Handcrafted Duolingo-Math dynamic lesson flows for Mathematical World Topics 9–16 (25 lessons).
 * Philosophy: "Visual Pattern → Langkah Aljabar → Jebakan Syarat"
 */
export const MATH_FLOWS_B: Record<string, LessonStep[]> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 9. DIFERENSIAL / TURUNAN (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-09-l1': [
    {
      id: 'm09l1-hook',
      kind: 'hook',
      title: 'Speedometer Mobil vs Kecepatan Rata-Rata',
      story:
        'Jika kamu menempuh 60 km dalam 1 jam, kecepatan rata-ratamu 60 km/jam. Tapi jarum speedometer saat melewati lampu merah berbeda dengan saat melaju di jalan tol! Turunan f′(x) mengukur "kecepatan sesaat" tepat di satu detik itu — secara geometri, itulah kemiringan garis singgung kurva di satu titik.',
      highlights: [
        { label: 'Aturan Pangkat', value: 'd/dx(a·xⁿ) = n·a·xⁿ⁻¹', note: 'Turunkan pangkat, kurangi pangkatnya 1' },
        { label: 'Gradien singgung', value: 'm = f′(x₀)', note: 'Miring naik (+), datar (0), turun (−)' },
      ],
      promptQuestion: 'Kenapa turunan dari angka konstanta seperti −7 selalu nol?',
    },
    {
      id: 'm09l1-concept',
      kind: 'concept',
      title: 'Makna Geometris f′(x) & Aturan Pangkat Dasar',
      body: 'Angka konstanta grafiknya datar mendatar (laju perubahan = 0), jadi turunannya nol. Untuk suku xⁿ, pangkat n maju ke depan sebagai pengali lalu pangkat berkurang 1.',
      latex: "\\frac{d}{dx}(x^n) = n x^{n-1}, \\qquad m_{\\text{singgung}} = f'(x_0)",
      points: [
        { term: 'Turunan suku linear kx', desc: 'Langsung koefisiennya k saja karena x¹ berubah jadi x⁰ = 1.' },
        { term: 'Garis singgung di x = x₀', desc: 'Hitung turunannya f′(x) dulu, BARU masukkan angka x₀!' },
      ],
    },
    {
      id: 'm09l1-viz',
      kind: 'viz',
      title: 'Lab Turunan: Geser Titik x₀ & Lihat Garis Singgungnya',
      mission: 'Tarik titik sepanjang parabola di Visual Lab dan amati kapan gradien f′(x) positif, nol (puncak/lembah), dan negatif.',
      vizType: 'math_derivative',
    },
    { id: 'm09l1-q1', kind: 'question', questionId: 'q-math-09-a' },
    { id: 'm09l1-q2', kind: 'question', questionId: 'q-math-09-c' },
  ],

  'math-09-l2': [
    {
      id: 'm09l2-hook',
      kind: 'hook',
      title: 'Mengupas Bawang Berlapislah yang Disebut Aturan Rantai!',
      story:
        'Kalau bertemu fungsi komposisi f(x) = (2x − 1)³, jangan buru-buru jabarkan pangkat 3! Anggap fungsi sebagai dua lapisan: pangkat 3 di luar, lalu isi (2x − 1) di dalam. Turunkan kulit luarnya dulu, lalu KALI turunan isinya!',
      promptQuestion: 'Dan bagaimana kalau dua fungsi saling dikalikan u·v: boleh langsung u′·v′ atau tidak?',
    },
    {
      id: 'm09l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Aturan Rantai (2x − 1)³ & Perkalian u·v',
      problem: 'Latih menurunkan fungsi komposisi tanpa lupa mengalikan turunan bagian dalamnya.',
      givenExpression: 'f(x) = (2x - 1)^3',
      stages: [
        {
          prompt: 'Terapkan turunan kulit luar u³ → 3u², lalu kalikan turunan bagian dalam (2x − 1):',
          currentExpression: "f'(x) = \\frac{d}{dx}\\left[(2x - 1)^3\\right]",
          options: [
            '3(2x − 1)² · 2 = 6(2x − 1)²',
            '3(2x − 1)² saja',
            '3(2)² = 12',
          ],
          correctIndex: 0,
          resultingExpression: "f'(x) = 6(2x - 1)^2",
          feedbackCorrect: 'Tepat! Turunan dalam (2x − 1) adalah 2, sehingga pengali depannya 3 × 2 = 6.',
          feedbackWrong: 'Jangan lupa faktor ×2 dari turunan (2x − 1)! Kalau lupa ×2, hasil selalu meleset separuh.',
        },
        {
          prompt: 'Sekarang hitung f′(1):',
          currentExpression: "f'(1) = 6(2(1) - 1)^2",
          options: [
            '6(1)² = 6',
            '3(1)² = 3',
            '12',
          ],
          correctIndex: 0,
          resultingExpression: "f'(1) = 6",
          feedbackCorrect: 'Benar! Cepat, bersih, dan jauh lebih hemat waktu dibanding menjabarkan pangkat tiga.',
          feedbackWrong: 'Evaluasi 2(1) − 1 = 1, lalu 6 × 1² = 6.',
        },
      ],
      finalResult: "(u\\cdot v)' = u'v + uv', \\qquad [g(h(x))]' = g'(h(x))\\cdot h'(x)",
      boundaryTip: 'Turunan perkalian (u·v)′ adalah u′v + uv′ — BUKAN u′·v′!',
    },
    {
      id: 'm09l2-viz',
      kind: 'viz',
      title: 'Amati Laju Perubahan Pada Grafik f(x) & f′(x)',
      mission: 'Perhatikan bagaimana kecuraman grafik f(x) selalu tercemin sebagai nilai vertikal pada kurva f′(x).',
      vizType: 'math_derivative',
    },
    { id: 'm09l2-q1', kind: 'question', questionId: 'qm-09-3' },
    { id: 'm09l2-q2', kind: 'question', questionId: 'qm-09-4' },
  ],

  'math-09-l3': [
    {
      id: 'm09l3-hook',
      kind: 'hook',
      title: 'Puncak Gunung & Lembah Selalu Datar Sesaat (f′(x) = 0)',
      story:
        'Sebelum sebuah kurva berbalik dari naik menjadi turun (maksimum lokal) atau dari turun menjadi naik (minimum lokal), kemiringannya pasti mendatar sesaat di f′(x) = 0! Lalu bagaimana membedakan puncak dengan lembah? Uji perubahan tanda f′ atau cek turunan kedua f″(x)!',
      promptQuestion: 'Kalau f′(x) > 0, kurva sedang bergerak ke arah mana?',
    },
    {
      id: 'm09l3-compare',
      kind: 'compare',
      title: 'Maksimum Lokal vs Minimum Lokal di Titik Stasioner f′(x) = 0',
      left: {
        title: 'Maksimum Lokal (Puncak)',
        subtitle: 'Kurva cembung ke atas (∩)',
        points: [
          'Tanda f′(x) berubah dari + (naik) ke − (turun).',
          'Atau pakai turunan kedua: f″(x) < 0.',
        ],
        example: 'Pada parabola laba L(q) = −q² + 8q, L″ = −2 < 0 → puncak.',
      },
      right: {
        title: 'Minimum Lokal (Lembah)',
        subtitle: 'Kurva cekung ke atas (∪)',
        points: [
          'Tanda f′(x) berubah dari − (turun) ke + (naik).',
          'Atau pakai turunan kedua: f″(x) > 0.',
        ],
        example: 'Untuk f(x)=x³−3x²−9x+5, f′(x)=0 di x=−1 & x=3; f″(3)=12 > 0 → minimum lokal!',
      },
      ruleOfThumb: 'Ingat kebalikannya: f″ > 0 (positif/tersenyum ∪) justru MINIMUM; f″ < 0 (negatif/cemberut ∩) justru MAKSIMUM!',
    },
    {
      id: 'm09l3-viz',
      kind: 'viz',
      title: 'Lab Turunan: Cari Titik Datar f′(x) = 0',
      mission: 'Amati titik ketika garis singgung tepat mendatar di Visual Lab.',
      vizType: 'math_derivative',
    },
    { id: 'm09l3-q1', kind: 'question', questionId: 'qm-09-5' },
    { id: 'm09l3-q2', kind: 'question', questionId: 'q-math-09-b' },
  ],

  'math-09-l4': [
    {
      id: 'm09l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Turunan: Kinematika s → v → a & Optimasi Luas Maksimum',
      story:
        'Di teknik industri & fisika, posisi s(t) diturunkan sekali menjadi kecepatan v(t) = s′(t), dan diturunkan lagi menjadi percepatan a(t) = s″(t). Sementara untuk optimasi pagar/kawat, nyatakan luas dalam 1 variabel dulu sebelum mencari L′ = 0!',
      promptQuestion: 'Siap menyelesaikan 12 soal turunan dari dasar hingga optimasi lomba?',
    },
    {
      id: 'm09l4-trap',
      kind: 'trap',
      title: 'Jebakan Optimasi: Pastikan Menyelesaikan Variabel yang Ditanya!',
      myth: 'Begitu dapat x pembuat f′(x) = 0, angka x itu langsung jawabannya.',
      fact: 'Baca ulang kalimat tanya: apakah soal menanyakan UKURAN x, atau NILAI MAKSIMUM/MINIMUM f(x)? Kawat 40 m menghasilkan persegi 10 m × 10 m sehingga x = 10 m, tapi luas maksimumnya 100 m²!',
      quickExample: 'Keliling 2p + 2l = 40 → p + l = 20 → L = p(20−p) maks di p = 10 → L_maks = 100 m².',
    },
    { id: 'm09l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Diferensial (Turunan)' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 10. TRANSFORMASI GEOMETRI (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-10-l1': [
    {
      id: 'm10l1-hook',
      kind: 'hook',
      title: 'Menggeser & Mencerminkan Objek Tanpa Merusak Ukurannya',
      story:
        'Saat kamu menggeser foto di layar HP (translasi) atau mencerminkannya di kaca (refleksi), ukuran dan bentuk foto tetap sama persis — sifat menjaga panjang & luas ini disebut ISOMETRI. Hanya koordinat (x, y) saja yang berpindah aturan!',
      promptQuestion: 'Apa yang terjadi pada koordinat (x, y) saat dicerminkan terhadap garis cermin diagonal y = x?',
    },
    {
      id: 'm10l1-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Aturan Refleksi & Translasi Titik (x, y)',
      prompt: 'Pasangkan setiap transformasi dengan koordinat bayangan (x′, y′)-nya!',
      buckets: [
        { id: 'swap', label: 'Tukar Posisi: (y, x)', hint: 'Refleksi garis y = x' },
        { id: 'flipy', label: 'Balik Tanda y: (x, −y)', hint: 'Refleksi sumbu x' },
        { id: 'shift', label: 'Geser Tambah: (x + Δx, y + Δy)', hint: 'Translasi T(Δx, Δy)' },
      ],
      items: [
        { text: 'Pencerminan titik P(4, −1) terhadap garis y = x', bucketId: 'swap', why: 'Karena cerminnya y = x, koordinat x dan y bertukar tempat menjadi (−1, 4).' },
        { text: 'Pencerminan titik (1, 2) terhadap sumbu x', bucketId: 'flipy', why: 'Menyeberangi sumbu x mendatar hanya membalik tinggi y menjadi −y → (1, −2).' },
        { text: 'Menggeser A(2, −3) dengan vektor T = (−4, 5)', bucketId: 'shift', why: 'Translasi tinggal menjumlahkan komponen seposisi: (2−4, −3+5) = (−2, 2).' },
      ],
      takeaway: 'Translasi, refleksi, dan rotasi adalah ISOMETRI (ukuran bangun tidak berubah).',
    },
    {
      id: 'm10l1-viz',
      kind: 'viz',
      title: 'Lab Transformasi: Geser & Cerminkan Segitiga',
      mission: 'Aktifkan translasi dan refleksi di lab untuk mengecek orientasi sudut serta luas bangun tetap konstan.',
      vizType: 'math_transform',
    },
    { id: 'm10l1-q1', kind: 'question', questionId: 'qm-10-2' },
    { id: 'm10l1-q2', kind: 'question', questionId: 'qm-10-3' },
  ],

  'math-10-l2': [
    {
      id: 'm10l2-hook',
      kind: 'hook',
      title: 'Perbesar Panjang 2 Kali → Luas Melompat 4 Kali Lipat!',
      story:
        'Kalau fotokopi diperbesar skala k = 2 pada panjang dan lebarnya sekaligus, luas kertasnya bukan membesar 2 kali, melainkan 2 × 2 = 4 kali lipat (k²)! Di sisi lain, rotasi +90° berlawanan jarum jam memutar (x, y) ke kuadran berikutnya menjadi (−y, x).',
      promptQuestion: 'Bagaimana urutan substitusi jika ada DUA transformasi berturut-turut: A lalu B?',
    },
    {
      id: 'm10l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Komposisi Refleksi Sumbu-x lalu Translasi',
      problem: 'Lacak koordinat titik (1, 2) melewati dua transformasi berurutan tanpa tertukar arah.',
      givenExpression: '(1, 2) \\xrightarrow{M_{y=0}} (x_1, y_1) \\xrightarrow{T(3,1)} (x\', y\')',
      stages: [
        {
          prompt: 'Tahap 1: Cerminkan (1, 2) terhadap sumbu x:',
          currentExpression: '(1, 2) \\xrightarrow{\\text{Refleksi sumbu } x} ?',
          options: [
            '(1, −2) karena y berubah tanda',
            '(−1, 2) karena x berubah tanda',
            '(2, 1) karena ditukar',
          ],
          correctIndex: 0,
          resultingExpression: '(1, -2)',
          feedbackCorrect: 'Tepat! Cermin sumbu x membalik koordinat y.',
          feedbackWrong: 'Bayangkan titik (1, 2) di atas lantai sumbu x, cerminkan ke bawah → (1, −2).',
        },
        {
          prompt: 'Tahap 2: Geser hasil (1, −2) oleh T = (3, 1):',
          currentExpression: '(1, -2) + (3, 1)',
          options: [
            '(4, −1)',
            '(−2, −3)',
            '(4, 3)',
          ],
          correctIndex: 0,
          resultingExpression: '(4, -1)',
          feedbackCorrect: 'Benar! 1 + 3 = 4 dan −2 + 1 = −1.',
          feedbackWrong: 'Jumlahkan komponen seletak: x = 1 + 3, y = −2 + 1.',
        },
      ],
      finalResult: '(1, 2) \\mapsto (4, -1); \\qquad L_{\\text{dilatasi}} = k^2\\cdot L',
      boundaryTip: 'Rotasi +90° (berlawanan jarum jam / CCW) mengubah (x, y) → (−y, x), sedangkan −90° (searah jarum jam / CW) → (y, −x).',
    },
    {
      id: 'm10l2-viz',
      kind: 'viz',
      title: 'Lab Rotasi & Dilatasi: Uji Perubahan Luas k²',
      mission: 'Ubah faktor skala k dan sudut rotasi 90° di Visual Lab untuk memverifikasi rumus luas k²·L.',
      vizType: 'math_transform',
    },
    { id: 'm10l2-q1', kind: 'question', questionId: 'q-math-10-a' },
    { id: 'm10l2-q2', kind: 'question', questionId: 'qm-10-4' },
    { id: 'm10l2-q3', kind: 'question', questionId: 'qm-10-5' },
  ],

  'math-10-l3': [
    {
      id: 'm10l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Transformasi: Mentransformasi Persamaan Garis/Kurva',
      story:
        'Hati-hati saat soal menanyakan bayangan GARIS (misal y = 2x + 1 ditranslasi T = (1, 3)): banyak siswa salah menambahkan langsung pada persamaan! Cara aman anti-salah adalah menyatakan x dan y lama dalam x′ dan y′, baru disubstitusikan ke kurva.',
      promptQuestion: 'Siap membalik substitusi x = x′ − Δx saat mencari bayangan kurva?',
    },
    {
      id: 'm10l3-trap',
      kind: 'trap',
      title: 'Jebakan Tanda Translasi Pada Persamaan Garis!',
      myth: 'Jika y = 2x + 1 digeser ke kanan Δx = +1 dan ke atas Δy = +3, garisnya jadi y + 3 = 2(x + 1) + 1.',
      fact: 'TERBALIK! Karena x′ = x + 1 dan y′ = y + 3, maka x = x′ − 1 dan y = y′ − 3. Jadi substitusinya: (y′ − 3) = 2(x′ − 1) + 1 → y = 2x + 2!',
      quickExample: 'Selalu tulis hubungan (x′, y′) dulu, lalu balik menjadi x = …, y = … sebelum dimasukkan ke persamaan kurva.',
    },
    { id: 'm10l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Transformasi Geometri' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 11. VEKTOR (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-11-l1': [
    {
      id: 'm11l1-hook',
      kind: 'hook',
      title: 'Panah yang Punya Besar Sekaligus Arah',
      story:
        'Berjalan 3 meter ke timur dan 4 meter ke utara berbeda dengan sekadar "7 meter" — secara garis lurus, jarakmu dari titik awal adalah √(3² + 4²) = 5 meter ke arah timur laut! Vektor menyimpan komponen mendatar dan tegak sekaligus.',
      highlights: [
        { label: 'Magnitudo |a|', value: '√(a₁² + a₂²)', note: 'Panjang panah (Pythagoras)' },
        { label: 'Vektor satuan û', value: 'u / |u|', note: 'Arah sama, panjang tepat = 1' },
      ],
      promptQuestion: 'Bagaimana cara mengubah vektor berpanjang 5 menjadi vektor berpanjang tepat 1 ke arah yang sama?',
    },
    {
      id: 'm11l1-concept',
      kind: 'concept',
      title: 'Operasi Komponen, Panjang & Vektor Satuan',
      body: 'Penjumlahan, pengurangan, dan perkalian skalar vektor bekerja komponen demi komponen. Untuk mendapatkan vektor satuan û, bagi setiap komponen vektor u dengan panjangnya |u|.',
      latex: '|\\vec{a}| = \\sqrt{a_x^2 + a_y^2}, \\qquad \\hat{u} = \\frac{\\vec{u}}{|\\vec{u}|}',
      points: [
        { term: 'Kombinasi linear', desc: 'c·u − d·v dihitung pada sumbu x dan sumbu y secara terpisah.' },
        { term: 'Tripel Pythagoras populer', desc: '(3, 4) → panjang 5; (6, 8) → panjang 10; (5, 12) → panjang 13.' },
      ],
    },
    {
      id: 'm11l1-viz',
      kind: 'viz',
      title: 'Lab Vektor: Tarik Ujung Panah & Amati Penjumlahan Segitiga',
      mission: 'Ubah komponen vektor u dan v pada Visual Lab, lalu cek panjang |u| dan resultannya.',
      vizType: 'math_vector',
    },
    { id: 'm11l1-q1', kind: 'question', questionId: 'qm-11-2' },
    { id: 'm11l1-q2', kind: 'question', questionId: 'qm-11-3' },
  ],

  'math-11-l2': [
    {
      id: 'm11l2-hook',
      kind: 'hook',
      title: 'Satu Perkalian yang Langsung Mendeteksi Tegak Lurus (90°)',
      story:
        'Ingin tahu dua gaya atau dua dinding di gedung membentuk sudut tepat 90° tanpa memakai busur derajat? Hitung dot product u · v = u₁v₁ + u₂v₂. Jika hasilnya NOL, keduanya pasti tegak lurus (ortogonal)!',
      promptQuestion: 'Dan bagaimana kalau hasil dot product-nya bernilai negatif?',
    },
    {
      id: 'm11l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Syarat Tegak Lurus p ⊥ q & Proyeksi Skalar',
      problem: 'Cari nilai parameter k supaya p = (2, k) dan q = (6, −3) saling tegak lurus.',
      givenExpression: '\\vec{p} = (2, k), \\quad \\vec{q} = (6, -3), \\quad \\vec{p} \\perp \\vec{q}',
      stages: [
        {
          prompt: 'Ubah syarat tegak lurus (ortogonal) menjadi persamaan aljabar:',
          currentExpression: '\\vec{p} \\perp \\vec{q}',
          options: [
            'p · q = 0  →  2(6) + k(−3) = 0',
            'p = q  →  k = −3',
            '|p| = |q|',
          ],
          correctIndex: 0,
          resultingExpression: '12 - 3k = 0',
          feedbackCorrect: 'Tepat! Karena cos 90° = 0, dot product dua vektor tegak lurus pasti 0.',
          feedbackWrong: 'Tegak lurus bukan berarti panjangnya sama, melainkan sudutnya 90° sehingga u·v = 0.',
        },
        {
          prompt: 'Selesaikan 12 − 3k = 0:',
          currentExpression: '12 - 3k = 0',
          options: [
            'k = 4',
            'k = −4',
            'k = 9',
          ],
          correctIndex: 0,
          resultingExpression: 'k = 4',
          feedbackCorrect: 'Benar! Vektor (2, 4) tegak lurus dengan (6, −3) karena 12 − 12 = 0.',
          feedbackWrong: 'Pindahkan −3k ke kanan: 12 = 3k → k = 4.',
        },
      ],
      finalResult: '\\vec{u}\\perp\\vec{v} \\iff \\vec{u}\\cdot\\vec{v}=0; \\qquad \\text{proyeksi } \\vec{u} \\text{ pada } \\vec{v} = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{v}|}',
      boundaryTip: 'Hati-hati rumus proyeksi skalar u pada v: pembaginya adalah panjang vektor TUJUAN (|v|), bukan |u|!',
    },
    {
      id: 'm11l2-viz',
      kind: 'viz',
      title: 'Lab Dot Product & Proyeksi Ortogonal',
      mission: 'Putar salah satu vektor di lab hingga membentuk sudut 90° dan amati nilai dot product menjadi 0, lalu putar menjadi tumpul (>90°) hingga negatif.',
      vizType: 'math_vector',
    },
    { id: 'm11l2-q1', kind: 'question', questionId: 'q-math-11-a' },
    { id: 'm11l2-q2', kind: 'question', questionId: 'qm-11-4' },
    { id: 'm11l2-q3', kind: 'question', questionId: 'qm-11-5' },
  ],

  'math-11-l3': [
    {
      id: 'm11l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Vektor: Tanda Dot Product, Vektor Satuan & Resultan Gaya',
      story:
        'Tanda hasil u · v langsung bercerita sudut di antara dua vektor tak nol: positif (+) artinya lancip (< 90°), nol (0) artinya siku-siku (90°), dan negatif (−) artinya tumpul (> 90°)!',
      promptQuestion: 'Siap hadapi ujian vektor sekaligus resultan dua gaya?',
    },
    {
      id: 'm11l3-trap',
      kind: 'trap',
      title: 'Jangan Salah Menyimpulkan u · v = |u||v|cosθ sebagai Perkalian Panjang Saja',
      myth: 'Kalau u · v < 0, salah satu vektornya pasti bernilai negatif panjangnya.',
      fact: 'Panjang |u| dan |v| SELALU positif. Nilai dot product negatif muncul murni karena cos θ negatif — yaitu ketika sudut θ di antara kedua vektor TUMPUL (90° < θ ≤ 180°)!',
      quickExample: 'F₁ = (8, 0) N dan F₂ = (0, 6) N tegak lurus → resultan |R| = √(8² + 6²) = 10 N.',
    },
    { id: 'm11l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Vektor' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 12. PROGRAM LINIER (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-12-l1': [
    {
      id: 'm12l1-hook',
      kind: 'hook',
      title: 'Matematika Andalan Teknik Industri: Mengatur Produksi di Bawah Kendala',
      story:
        'Inilah bab paling "Teknik Industri" di Matematika SMA! Pabrik ingin untung maksimal, tapi kapasitas gudang terbatas, jam mesin terbatas, dan bahan baku terbatas. Setiap batas sumber daya diterjemahkan menjadi garis pertidaksamaan yang membentuk wilayah aman bernama DAERAH LAYAK (feasible region).',
      promptQuestion: 'Kata "paling banyak 50 unit" pakai tanda ≤ atau ≥ ?',
    },
    {
      id: 'm12l1-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Terjemahkan Bahasa Cerita Pabrik ke Tanda Pertidaksamaan',
      prompt: 'Tentukan tanda pertidaksamaan yang tepat dari kalimat kendala produksi:',
      buckets: [
        { id: 'le', label: 'Kurang dari / Maksimal (≤)', hint: 'Tidak boleh melebihi kapasitas' },
        { id: 'ge', label: 'Lebih dari / Minimal (≥)', hint: 'Wajib memenuhi kuota/syarat' },
      ],
      items: [
        { text: 'Kapasitas gudang hanya cukup menampung paling banyak 50 unit A dan B', bucketId: 'le', why: '"Paling banyak 50" berarti boleh 50 atau kurang → x + y ≤ 50.' },
        { text: 'Kontrak mensyaratkan total produksi minimal 4 ton per hari', bucketId: 'ge', why: '"Minimal 4" berarti boleh 4 atau lebih → x + y ≥ 4.' },
        { text: 'Jumlah barang yang diproduksi tidak mungkin bernilai negatif', bucketId: 'ge', why: 'Syarat non-negatif wajib: x ≥ 0, y ≥ 0 (berada di kuadran I).' },
      ],
      takeaway: 'Cek titik uji (0, 0): jika (0, 0) memenuhi pertidaksamaan, arsir/pilih sisi yang memuat (0, 0).',
    },
    {
      id: 'm12l1-viz',
      kind: 'viz',
      title: 'Lab Program Linier: Lihat Terbentuknya Daerah Layak',
      mission: 'Amati bagaimana perpotongan garis kendala membentuk poligon daerah layak di kuadran I.',
      vizType: 'math_lp',
    },
    { id: 'm12l1-q1', kind: 'question', questionId: 'qm-12-2' },
    { id: 'm12l1-q2', kind: 'question', questionId: 'qm-12-3' },
  ],

  'math-12-l2': [
    {
      id: 'm12l2-hook',
      kind: 'hook',
      title: 'Kenapa Solusi Terbaik Pasti Sembunyi di Pojok?',
      story:
        'Ada jutaan titik (x, y) di dalam daerah layak, tapi untungnya kita TIDAK perlu menguji semuanya! Karena fungsi tujuan Z = c₁x + c₂y dan semua kendalanya berupa garis lurus, nilai maksimum atau minimum selalu jatuh tepat di salah satu TITIK POJOK (sudut) poligon!',
      promptQuestion: 'Bagaimana cara mencari koordinat titik pojok tempat dua garis kendala berpotongan?',
    },
    {
      id: 'm12l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Temukan Titik Pojok & Laba Maksimum Z = 3x + 2y',
      problem: 'Selesaikan kendala x + y ≤ 6, 2x + y ≤ 8, x ≥ 0, y ≥ 0 hingga ketemu laba puncak Z*.',
      givenExpression: 'Z = 3x + 2y, \\quad x + y \\le 6, \\quad 2x + y \\le 8',
      stages: [
        {
          prompt: 'Cari titik potong kedua garis kendala dengan eliminasi:',
          currentExpression: '\\begin{cases} 2x + y = 8 \\\\ x + y = 6 \\end{cases}',
          options: [
            'Kurangkan persamaan atas dan bawah → x = 2, y = 4',
            'Jumlahkan → 3x = 14',
            'x = 4, y = 2',
          ],
          correctIndex: 0,
          resultingExpression: '\\text{Titik potong } B(2, 4)',
          feedbackCorrect: 'Tepat! (2 + 4 = 6 dan 2(2) + 4 = 8). Jadi semua titik pojoknya (0,0), (4,0), (2,4), dan (0,6).',
          feedbackWrong: 'Karena koefisien y sama-sama 1, kurangkan (2x + y) − (x + y) = 8 − 6 memberi x = 2.',
        },
        {
          prompt: 'Bandingkan nilai Z = 3x + 2y di (4, 0), (2, 4), dan (0, 6):',
          currentExpression: 'Z(4,0)=12, \\quad Z(2,4)=3(2)+2(4), \\quad Z(0,6)=12',
          options: [
            'Maksimum Z* = 14 di titik (2, 4)',
            'Maksimum Z* = 12 di titik (4, 0)',
            'Maksimum Z* = 18 di titik (0, 6)',
          ],
          correctIndex: 0,
          resultingExpression: 'Z^* = 14 \\text{ pada } (x^*, y^*) = (2, 4)',
          feedbackCorrect: 'Sempurna! Kombinasi 2 unit X dan 4 unit Y menghasilkan laba maksimum 14.',
          feedbackWrong: 'Hitung Z(2, 4) = 3(2) + 2(4) = 6 + 8 = 14, lebih besar dari 12.',
        },
      ],
      finalResult: 'Z^* = 14 \\text{ di titik pojok } (2, 4)',
      boundaryTip: 'Hati-hati memilih titik potong sumbu saat mencari pojok: ambil titik yang tidak melanggar garis kendala lain (misal (6, 0) melanggar 2x + y ≤ 8!).',
    },
    {
      id: 'm12l2-viz',
      kind: 'viz',
      title: 'Lab Garis Selidik (Iso-Profit): Geser Garis Z Hingga Menyentuh Pojok Terakhir',
      mission: 'Geser nilai fungsi tujuan Z pada Visual Lab dan amati titik sudut mana yang paling akhir dilewati garis selidik.',
      vizType: 'math_lp',
    },
    { id: 'm12l2-q1', kind: 'question', questionId: 'qm-12-4' },
    { id: 'm12l2-q2', kind: 'question', questionId: 'qm-12-5' },
    { id: 'm12l2-q3', kind: 'question', questionId: 'q-math-12-a' },
  ],

  'math-12-l3': [
    {
      id: 'm12l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Program Linier: Masalah Minimasi & Solusi Optimal Ganda',
      story:
        'Apa jadinya jika gradien garis selidik fungsi tujuan Z = c₁x + c₂y kebetulan SAMA PERSIS dengan salah satu sisi batas daerah layak? Saat digeser, garis itu menyentuh SELURUH RUAS GARIS sekaligus—itulah kondisi solusi optimal ganda (tak hingga banyaknya)!',
      promptQuestion: 'Dan pada masalah MINIMASI dengan kendala ≥, titik pojoknya di sebelah mana?',
    },
    {
      id: 'm12l3-trap',
      kind: 'trap',
      title: 'Jebakan Wilayah Daerah Layak Pada Masalah Minimasi (≥)',
      myth: 'Titik (0, 0) selalu termasuk ke dalam daerah layak.',
      fact: 'Untuk kendala ≥ (misal x + y ≥ 4), titik (0, 0) TIDAK layak karena 0 + 0 < 4. Daerah layaknya terbuka ke luar (kanan-atas), jadi nilai minimum muncul di pojok-pojok batas dalam yang paling dekat ke (0, 0)!',
      quickExample: 'Selalu uji setiap pojok terhadap SEMUA kendala sebelum memasukkannya ke tabel evaluasi Z.',
    },
    { id: 'm12l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Program Linier' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 13. TRIGONOMETRI (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-13-l1': [
    {
      id: 'm13l1-hook',
      kind: 'hook',
      title: 'Lingkaran Berjari-Jari 1: x adalah cos θ, y adalah sin θ',
      story:
        'Lupakan dulu hafalan buta tabel sudut: bayangkan sebuah roda berjari-jari 1 berputar berlawanan jarum jam dari sebelah kanan (0°). Posisi mendatar titik ujung jari-jarinya adalah cos θ dan ketinggiannya adalah sin θ! Di kuadran mana titik itu berada langsung menentukan tanda + atau −.',
      highlights: [
        { label: 'Derajat → Radian', value: 'θ° × (π / 180°)', note: '180° = π rad, 360° = 2π rad' },
        { label: 'Tanda Kuadran', value: 'All – Sin – Tan – Cos', note: 'Yang positif di K-I, II, III, IV' },
      ],
      promptQuestion: 'Kenapa sin(30°) = 1/2 sama persis dengan cos(60°)?',
    },
    {
      id: 'm13l1-concept',
      kind: 'concept',
      title: 'Lingkaran Satuan, Sudut Istimewa & Konversi Radian',
      body: 'Satu putaran penuh 360° setara dengan keliling lingkaran satuan 2π radian, sehingga patokan konversi utamanya adalah 180° = π radian. Sudut komplementer (θ dan 90° − θ) saling menukar nilai sin dan cos.',
      latex: '\\theta_{\\text{rad}} = \\theta^\\circ \\cdot \\frac{\\pi}{180^\\circ}, \\qquad \\sin(90^\\circ - \\theta) = \\cos\\theta',
      points: [
        { term: 'Sudut istimewa dasar', desc: 'sin 0°=0, sin 30°=1/2, sin 45°=1/2√2, sin 60°=1/2√3, sin 90°=1.' },
        { term: 'Kuadran I–IV (ASTC)', desc: 'K-I semua (+); K-II hanya sin/csc (+); K-III hanya tan/cot (+); K-IV hanya cos/sec (+).' },
      ],
    },
    {
      id: 'm13l1-viz',
      kind: 'viz',
      title: 'Lab Trigonometri: Putar Sudut pada Lingkaran Satuan',
      mission: 'Putar sudut θ ke kuadran II, III, dan IV pada Visual Lab untuk melihat tanda sin (tinggi) dan cos (mendatar) berubah.',
      vizType: 'math_trig',
    },
    { id: 'm13l1-q1', kind: 'question', questionId: 'qm-13-2' },
    { id: 'm13l1-q2', kind: 'question', questionId: 'qm-13-3' },
  ],

  'math-13-l2': [
    {
      id: 'm13l2-hook',
      kind: 'hook',
      title: 'Membaca Amplitudo & Periode Gelombang y = A sin(Bx)',
      story:
        'Dari arus listrik AC sampai getaran mesin pabrik, semuanya memakai gelombang sinus! Pada persamaan y = 3 sin(2x), angka 3 di depan mengatur TINGGI puncak gelombang (amplitudo), sedangkan angka 2 di dalam sudut mempercepat putaran sehingga periodenya memendek jadi separuh!',
      promptQuestion: 'Dan bagaimana mencari cos(α) dengan cepat bila diketahui sin(α) = 0,6 di Kuadran I?',
    },
    {
      id: 'm13l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Identitas Pythagoras sin²α + cos²α = 1',
      problem: 'Temukan nilai cos(α) dari sin(α) = 0,6 tanpa perlu mencari sudut α terlebih dahulu.',
      givenExpression: '\\sin(\\alpha) = 0{,}6 = \\frac{3}{5}, \\quad \\alpha \\in \\text{Kuadran I}',
      stages: [
        {
          prompt: 'Masukkan sin(α) = 0,6 ke identitas Pythagoras sin²α + cos²α = 1:',
          currentExpression: '(0{,}6)^2 + \\cos^2(\\alpha) = 1',
          options: [
            'cos²(α) = 1 − 0,36 = 0,64',
            'cos²(α) = 1 − 0,6 = 0,4',
            'cos(α) = 1 − 0,6 = 0,4',
          ],
          correctIndex: 0,
          resultingExpression: '\\cos^2(\\alpha) = 0{,}64',
          feedbackCorrect: 'Tepat! Jangan lupa mengkuadratkan 0,6 → 0,36 sebelum dikurangkan dari 1.',
          feedbackWrong: 'Identitasnya memakai KUADRAT (sin² + cos² = 1), bukan pangkat satu.',
        },
        {
          prompt: 'Tarik akar kuadrat dan cek tanda kuadran I:',
          currentExpression: '\\cos(\\alpha) = \\pm\\sqrt{0{,}64}',
          options: [
            '+0,8 (positif karena di Kuadran I)',
            '−0,8',
            '±0,8 keduanya dipilih',
          ],
          correctIndex: 0,
          resultingExpression: '\\cos(\\alpha) = 0{,}8',
          feedbackCorrect: 'Benar! Tripel 3–4–5 langsung muncul (sin 3/5, cos 4/5).',
          feedbackWrong: 'Di Kuadran I (0° < α < 90°), semua fungsi trigonometri bernilai positif.',
        },
      ],
      finalResult: 'y = A\\sin(Bx) \\implies \\text{Amplitudo}=|A|,\\; T = \\frac{2\\pi}{|B|}; \\quad \\sin^2\\alpha+\\cos^2\\alpha=1',
      boundaryTip: 'Kalau soal menyebut Kuadran II atau III, cos(α) menjadi NEGATIF (−0,8)! Selalu cek kuadran sudut sebelum memilih tanda ±.',
    },
    {
      id: 'm13l2-viz',
      kind: 'viz',
      title: 'Lab Gelombang Sinus & Kosinus',
      mission: 'Ubah amplitudo A dan frekuensi B pada Visual Lab untuk melihat gelombang merenggang atau merapat.',
      vizType: 'math_trig',
    },
    { id: 'm13l2-q1', kind: 'question', questionId: 'q-math-13-a' },
    { id: 'm13l2-q2', kind: 'question', questionId: 'qm-13-4' },
    { id: 'm13l2-q3', kind: 'question', questionId: 'qm-13-5' },
  ],

  'math-13-l3': [
    {
      id: 'm13l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Trigonometri: Sudut Rangkap, Aturan Kosinus & Elevasi',
      story:
        'Untuk soal segitiga miring (bukan siku-siku) dengan dua sisi dan satu sudut apit diketahui, gunakan Aturan Kosinus: a² = b² + c² − 2bc cos A. Ini persis Pythagoras versi umum dengan faktor koreksi −2bc cos A!',
      promptQuestion: 'Siap hadapi sin(2α) = 2 sin α cos α dan soal tinggi menara?',
    },
    {
      id: 'm13l3-trap',
      kind: 'trap',
      title: 'Jebakan Klasik: sin(2α) ≠ 2·sin(α)!',
      myth: 'Kalau sin(α) = 3/5, maka sin(2α) tinggal dikali 2 menjadi 6/5.',
      fact: 'Nilai sin tidak pernah melebihi 1! Rumus sudut rangkap yang benar adalah sin(2α) = 2·sin(α)·cos(α). Untuk sin = 3/5 di Kuadran I (cos = 4/5), sin(2α) = 2 × (3/5) × (4/5) = 24/25 = 0,96.',
      quickExample: 'Juga pada soal elevasi menara: periksa apakah ada tinggi mata pengamat yang perlu ditambahkan!',
    },
    { id: 'm13l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Trigonometri' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 14. GEOMETRI (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-14-l1': [
    {
      id: 'm14l1-hook',
      kind: 'hook',
      title: 'Pythagoras 2D yang Naik Tingkat ke Ruang 3D',
      story:
        'Untuk mengukur tiang lurus di ruang kelas (diagonal ruang balok), kamu cukup menerapkan Pythagoras dua kali—atau digabung sekaligus dalam satu akar kuadrat tiga dimensi: d_ruang = √(p² + l² + t²)!',
      highlights: [
        { label: 'Diagonal Bidang Kubus', value: 's√2', note: 'Sisi miring pada alas persegi' },
        { label: 'Diagonal Ruang Kubus/Balok', value: 's√3 / √(p²+l²+t²)', note: 'Menembus ujung berseberangan 3D' },
      ],
      promptQuestion: 'Tebak cepat: berapa diagonal ruang balok berukuran 3 × 4 × 12 cm?',
    },
    {
      id: 'm14l1-concept',
      kind: 'concept',
      title: 'Pythagoras Berantai & Tripel Istimewa Pembuka Jalan',
      body: 'Menghafal beberapa tripel Pythagoras dasar membuatmu tidak perlu menghitung kuadrat besar: (3, 4, 5), (5, 12, 13), (8, 15, 17), serta kelipatannya seperti (6, 8, 10). Untuk diagonal ruang balok 3 × 4 × 12, alas 3 & 4 membentuk diagonal alas 5, lalu 5 & 12 langsung menghasilkan 13!',
      latex: 'd_{\\text{ruang}} = \\sqrt{p^2 + l^2 + t^2}',
      points: [
        { term: 'Diagonal alas → diagonal ruang', desc: 'Pertama √(3² + 4²) = 5, lalu √(5² + 12²) = 13.' },
        { term: 'Jarak terpendek di permukaan kubus (semut)', desc: 'BUKA jaring-jaring dua sisi yang dilewati menjadi persegi panjang 2D, lalu tarik garis lurus Pythagoras!' },
      ],
    },
    {
      id: 'm14l1-viz',
      kind: 'viz',
      title: 'Lab Geometri 3D: Amati Diagonal Ruang & Jaring-Jaring',
      mission: 'Putar dan ubah dimensi panjang–lebar–tinggi pada Visual Lab untuk melihat diagonal bidang dan ruang.',
      vizType: 'math_geometry',
    },
    { id: 'm14l1-q1', kind: 'question', questionId: 'qm-14-2' },
    { id: 'm14l1-q2', kind: 'question', questionId: 'qm-14-3' },
  ],

  'math-14-l2': [
    {
      id: 'm14l2-hook',
      kind: 'hook',
      title: 'Hukum Skala k – k² – k³: Rahasia Membesar Tanpa Menghitung Ulang',
      story:
        'Jika sebuah miniatur mobil diperbesar tepat 3 kali pada semua ukurannya (skala panjang k = 3), berapa kali lipat bahan catnya dan berapa kali lipat volume tangkinya? Cat melapisi LUAS (naik k² = 9×), sedangkan isi mengikuti VOLUME (naik k³ = 27×)!',
      promptQuestion: 'Bagaimana kalau hanya JARI-JARI tabung yang digandakan 2× sementara tingginya tetap?',
    },
    {
      id: 'm14l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Analisis Rasio Volume Tabung & Garis Pelukis Kerucut',
      problem: 'Gunakan proporsi pangkat untuk menghitung dampak perubahan jari-jari tabung tanpa angka π rumit.',
      givenExpression: 'V_{\\text{tabung}} = \\pi r^2 t, \\quad r_{\\text{baru}} = 2r,\\; t_{\\text{baru}} = t',
      stages: [
        {
          prompt: 'Masukkan r_baru = 2r dan t_baru = t ke rumus volume tabung:',
          currentExpression: 'V_{\\text{baru}} = \\pi (2r)^2 t',
          options: [
            'π (4r²) t = 4 · (π r² t) = 4 V_lama',
            '2 · π r² t = 2 V_lama',
            '8 · π r² t = 8 V_lama',
          ],
          correctIndex: 0,
          resultingExpression: 'V_{\\text{baru}} = 4 V_{\\text{lama}}',
          feedbackCorrect: 'Tepat! Karena r berpangkat 2 di rumus tabung, menggandakan r melipatkan volume 2² = 4 kali.',
          feedbackWrong: 'Perhatikan tanda kurung: (2r)² = 4r², bukan 2r². Sementara tingginya tetap (tidak ikut dikali 2).',
        },
        {
          prompt: 'Untuk bangun sebangun 2D berbanding sisi a : b = 2 : 3, berapa rasio luasnya?',
          currentExpression: '\\frac{L_1}{L_2} = \\left(\\frac{a}{b}\\right)^2',
          options: [
            '(2/3)² = 4 : 9',
            '2 : 3',
            '(2/3)³ = 8 : 27',
          ],
          correctIndex: 0,
          resultingExpression: 'L_1 : L_2 = 4 : 9',
          feedbackCorrect: 'Benar! Panjang → k, Luas → k², Volume → k³.',
          feedbackWrong: 'Luas adalah besaran 2 dimensi (berbanding kuadrat dari skala sisi).',
        },
      ],
      finalResult: '\\text{Panjang } \\propto k,\\quad \\text{Luas } \\propto k^2,\\quad \\text{Volume } \\propto k^3',
      boundaryTip: 'Untuk kerucut: garis pelukis s adalah sisi miring (s = √(r² + t²)), jadi s selalu LEBIH PANJANG daripada tinggi t maupun jari-jari r.',
    },
    {
      id: 'm14l2-viz',
      kind: 'viz',
      title: 'Lab Skala & Bangun Ruang',
      mission: 'Ubah skala k atau jari-jari bangun pada Visual Lab dan bandingkan lonjakan luas (k²) vs volume (k³).',
      vizType: 'math_geometry',
    },
    { id: 'm14l2-q1', kind: 'question', questionId: 'q-math-14-a' },
    { id: 'm14l2-q2', kind: 'question', questionId: 'qm-14-4' },
    { id: 'm14l2-q3', kind: 'question', questionId: 'qm-14-5' },
  ],

  'math-14-l3': [
    {
      id: 'm14l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Geometri: Tabung vs Kerucut & Lintasan Semut di Kubus',
      story:
        'Soal favorit olimpiade/lomba: semut merayap di PERMUKAAN kubus menuju sudut seberang atas (bukan terbang menembus udara!). Dengan membuka dua dinding kubus menjadi satu bidang datar 2s × s, jarak terpendeknya menjadi √((2s)² + s²) = s√5 — lebih panjang daripada diagonal ruang s√3 karena wajib menempel kulit kubus!',
      promptQuestion: 'Ingat juga volume kerucut = tepat 1/3 volume tabung beralas dan bertinggi sama!',
    },
    {
      id: 'm14l3-trap',
      kind: 'trap',
      title: 'Jangan Gunakan Diagonal Ruang (s√3) untuk Semut yang Merayap di Permukaan!',
      myth: 'Jarak terpendek dari sudut bawah ke sudut berlawanan atas selalu s√3.',
      fact: 's√3 menembus ruang udara di DALAM kubus (hanya bisa untuk lalat terbang!). Semut yang merayap di kulit kubus melewati bentangan 2 sisi persegi datar berukuran 2s × s, jadi lintasannya √(4s² + s²) = s√5.',
      quickExample: 'Untuk kubus sisi 6 m: lintasan semut = √(12² + 6²) = √180 = 6√5 m.',
    },
    { id: 'm14l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Geometri' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 15. INTEGRAL (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-15-l1': [
    {
      id: 'm15l1-hook',
      kind: 'hook',
      title: 'Memutar Film ke Belakang: Dari Kecepatan Kembali ke Jarak',
      story:
        'Kalau turunan mengubah grafik jarak s(t) menjadi kecepatan v(t), bagaimana cara mengembalikan kecepatan v(t) menjadi total jarak yang ditempuh? Dengan INTEGRAL (antiturunan)! Secara visual, nilai integral tentu ∫ f(x) dx adalah LUAS BERTANDA di bawah kurva.',
      highlights: [
        { label: 'Aturan Pangkat Balik', value: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C', note: 'Tambah pangkat 1, lalu bagi pangkat baru' },
        { label: 'Integral Tentu', value: 'F(b) − F(a)', note: 'Batas atas dikurangi batas bawah' },
      ],
      promptQuestion: 'Kenapa integral tak tentu wajib pakai "+ C", sedangkan integral tentu tidak?',
    },
    {
      id: 'm15l1-concept',
      kind: 'concept',
      title: 'Antiturunan & Teorema Dasar Kalkulus',
      body: 'Untuk mencari ∫ₐᵇ f(x) dx, temukan antiturunan F(x) terlebih dahulu, lalu hitung selisih F(b) − F(a). Pada integral tentu, konstanta C saling menghilangkan: (F(b) + C) − (F(a) + C) = F(b) − F(a).',
      latex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\;(n \\ne -1), \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      points: [
        { term: 'Langkah anti-salah', desc: 'Sesudah mengintegralkan, turunkan balik hasilmu di kepala untuk mengecek apakah kembali ke soal asal!' },
        { term: 'Konstanta + C', desc: 'Wajib ada pada integral tak tentu karena turunan konstanta berapa pun adalah 0.' },
      ],
    },
    {
      id: 'm15l1-viz',
      kind: 'viz',
      title: 'Lab Integral: Lihat Antiturunan & Luas Area di Bawah Kurva',
      mission: 'Ubah batas bawah a dan batas atas b untuk melihat akumulasi luas daerah F(b) − F(a).',
      vizType: 'math_integral',
    },
    { id: 'm15l1-q1', kind: 'question', questionId: 'qm-15-2' },
    { id: 'm15l1-q2', kind: 'question', questionId: 'qm-15-3' },
  ],

  'math-15-l2': [
    {
      id: 'm15l2-hook',
      kind: 'hook',
      title: 'Mengukur Luas Kurva Lengkung Pakai Balok-Balok Persegi Panjang',
      story:
        'Sebelum punya rumus antiturunan, orang menghitung luas di bawah kurva dengan membaginya menjadi n buah kotak tipis berlebar Δx = (b − a)/n — disebut Jumlah Riemann! Makin banyak kotaknya (n → ∞), galatnya makin hilang dan nilainya konvergen persis ke integral tentu.',
      promptQuestion: 'Kalau kurvanya menanjak ke atas, apakah kotak Riemann KIRI menaksir lebih kecil atau lebih besar dari luas eksak?',
    },
    {
      id: 'm15l2-compare',
      kind: 'compare',
      title: 'Jumlah Riemann Kiri vs Kanan pada Kurva Menanjak Positif',
      left: {
        title: 'Riemann Kiri (Left Sum)',
        subtitle: 'Tinggi kotak pakai ujung kiri xᵢ₋₁',
        points: [
          'Pada kurva yang terus naik, tinggi ujung kiri lebih rendah daripada sisa kurva.',
          'Kotak-kotak berada di bawah kurva → hasil UNDERESTIMATE (lebih kecil dari luas eksak).',
        ],
      },
      right: {
        title: 'Riemann Kanan (Right Sum)',
        subtitle: 'Tinggi kotak pakai ujung kanan xᵢ',
        points: [
          'Pada kurva yang terus naik, tinggi ujung kanan lebih tinggi daripada bagian kiri.',
          'Kotak menjulang melewati kurva → hasil OVERESTIMATE (lebih besar dari luas eksak).',
        ],
      },
      ruleOfThumb: 'Pada kurva naik: Left < Eksak < Right. Sebaliknya, pada kurva turun: Right < Eksak < Left.',
    },
    {
      id: 'm15l2-viz',
      kind: 'viz',
      title: 'Lab Riemann: Tambah Jumlah Pias n dan Bandingkan Kiri vs Kanan',
      mission: 'Pilih jumlah pias n dari kecil ke besar pada fungsi ½x² + 1 di [0, 3], lalu bandingkan hasil Kiri, Kanan, dan Eksaknya.',
      vizType: 'math_integral',
    },
    { id: 'm15l2-q1', kind: 'question', questionId: 'q-math-15-a' },
    { id: 'm15l2-q2', kind: 'question', questionId: 'qm-15-4' },
    { id: 'm15l2-q3', kind: 'question', questionId: 'qm-15-5' },
  ],

  'math-15-l3': [
    {
      id: 'm15l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Integral: Substitusi-u, Luas Antara Dua Kurva & Jarak Konveyor',
      story:
        'Bila bertemu ∫ 2x(x² + 1)² dx, lihat pasangan turunan di dalamnya: turunan dari (x² + 1) adalah tepat 2x dx! Dengan substitusi u = x² + 1 dan JANGAN LUPA mengganti batas x ∈ [0, 1] menjadi batas u ∈ [1, 2], hitungan langsung beres dalam 2 baris.',
      promptQuestion: 'Pada luas antara dua kurva, mana yang dikurangkan lebih dulu: fungsi di atas atau di bawah?',
    },
    {
      id: 'm15l3-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Substitusi-u dengan Perubahan Batas',
      problem: 'Latih menyelesaikan integral tentu substitusi tanpa terjebak memakai batas x pada variabel u.',
      givenExpression: '\\int_0^1 2x(x^2 + 1)^2\\,dx',
      stages: [
        {
          prompt: 'Pilih substitusi u = x² + 1 (sehingga du = 2x dx) dan ubah batas bawah-atas:',
          currentExpression: 'x = 0 \\text{ sampai } x = 1',
          options: [
            '∫₁² u² du (karena u(0) = 1 dan u(1) = 2)',
            '∫₀¹ u² du (batas tetap 0 sampai 1)',
            '∫₀² 2u² du',
          ],
          correctIndex: 0,
          resultingExpression: '\\int_1^2 u^2\\,du',
          feedbackCorrect: 'Tepat! Begitu batasnya ikut diubah ke u = 1 dan u = 2, kamu tidak perlu mengembalikan u ke x lagi!',
          feedbackWrong: 'Jika sudah berpindah ke du, batas bawah x=0 → u=0²+1=1 dan batas atas x=1 → u=1²+1=2.',
        },
        {
          prompt: 'Evaluasi [u³/3] dari u = 1 sampai u = 2:',
          currentExpression: '\\left[\\frac{u^3}{3}\\right]_1^2',
          options: [
            '8/3 − 1/3 = 7/3',
            '8/3 − 0 = 8/3',
            '2/3 − 1/3 = 1/3',
          ],
          correctIndex: 0,
          resultingExpression: '\\frac{7}{3}',
          feedbackCorrect: 'Sempurna! Bersih, cepat, bebas lupa batas.',
          feedbackWrong: '2³ = 8 dan 1³ = 1, jadi (8 − 1)/3 = 7/3.',
        },
      ],
      finalResult: '\\int_0^1 2x(x^2 + 1)^2\\,dx = \\frac{7}{3}; \\qquad L = \\int_a^b (y_{\\text{atas}} - y_{\\text{bawah}})\\,dx',
      boundaryTip: 'Untuk luas di antara dua kurva seperti y = x dan y = x², cari titik potong dulu (x = 0 dan x = 1), lalu cek mana yang lebih besar di interval (0, 1): x > x², sehingga y_atas − y_bawah = x − x²!',
    },
    { id: 'm15l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Integral & Luas Daerah' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 16. PENALARAN KUANTITATIF DAN MATEMATIKA (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-16-l1': [
    {
      id: 'm16l1-hook',
      kind: 'hook',
      title: 'Naik 20% lalu Turun 20% — Kok Tidak Kembali ke Harga Awal?',
      story:
        'Ini jebakan nomor satu di soal Penalaran Kuantitatif! Harga awal Rp100.000 naik 20% menjadi Rp120.000. Saat didiskon 20%, pemotongannya diambil dari basis BARU Rp120.000 (potong Rp24.000), bukan dari Rp100.000 — alhasil harga akhirnya Rp96.000 (turun 4%), bukan impas!',
      highlights: [
        { label: '+20% lalu −20%', value: '1,2 × 0,8 = 0,96', note: 'Turun netto −4%' },
        { label: 'Pemulihan dari −p', value: 'p / (1 − p)', note: 'Turun 20% butuh naik 25% untuk balik!' },
      ],
      promptQuestion: 'Berapa persen kenaikan yang dibutuhkan untuk memulihkan harga setelah turun 20%?',
    },
    {
      id: 'm16l1-concept',
      kind: 'concept',
      title: 'Faktor Pengali Beruntun & Asimetri Perubahan Basis',
      body: 'Daripada menjumlah atau mengurang persen secara naif, ubah setiap perubahan persen menjadi PENGALI DESIMAL: naik p% berarti kali (1 + p/100), turun q% berarti kali (1 − q/100).',
      latex: 'P_{\\text{akhir}} = P_0 (1 + p_1)(1 - p_2), \\qquad p_{\\text{balik}} = \\frac{p}{1 - p}',
      points: [
        { term: 'Turun 20% (jadi 80%)', desc: 'Untuk balik ke 100%, harus naik 20 dari basis 80 → 20/80 = 25%!' },
        { term: 'Turun 50% (jadi 50%)', desc: 'Untuk balik ke 100%, harus naik 50 dari basis 50 → 100%!' },
      ],
    },
    {
      id: 'm16l1-viz',
      kind: 'viz',
      title: 'Lab Penalaran Kuantitatif: Simulasi Persentase Beruntun',
      mission: 'Ubah persentase naik & diskon di Visual Lab untuk melihat kenapa urutan faktor pengali meninggalkan selisih −p².',
      vizType: 'math_quant',
    },
    { id: 'm16l1-q1', kind: 'question', questionId: 'q-math-16-a' },
    { id: 'm16l1-q2', kind: 'question', questionId: 'qm-16-8' },
  ],

  'math-16-l2': [
    {
      id: 'm16l2-hook',
      kind: 'hook',
      title: 'Lebih Banyak Pekerja = Hari Makin Sedikit (Awas Proporsi Terbalik!)',
      story:
        'Kalau 4 liter cat menutup 28 m², 8 liter cat menutup 56 m² (SENILAI). Tapi kalau 6 pekerja selesai 12 hari, 9 pekerja BUKAN selesai 18 hari, melainkan lebih cepat 8 hari (BERBALIK NILAI)! Kesalahan memasang perbandingan langsung berujung nilai minus di sistem poin kompetisi.',
      promptQuestion: 'Dan bagaimana kalau 40 liter larutan 20% dicampur dengan 60 liter larutan 50%: rata-rata kadarnya apakah tepat (20+50)/2 = 35%?',
    },
    {
      id: 'm16l2-compare',
      kind: 'compare',
      title: 'Perbandingan Senilai vs Berbalik Nilai (+ Campuran Berbobot)',
      left: {
        title: 'Proporsi Senilai (y₁/x₁ = y₂/x₂)',
        subtitle: 'Satu naik → satunya ikut naik sebanding',
        points: [
          'Contoh: liter cat vs luas dinding, harga vs jumlah barang.',
          'Rumus: bagi sejajar atau kali silang biasa.',
        ],
        example: '4 L → 28 m² (7 m²/L), maka 10 L → 70 m².',
      },
      right: {
        title: 'Berbalik Nilai (x₁·y₁ = x₂·y₂)',
        subtitle: 'Satu naik → satunya justru turun',
        points: [
          'Contoh: jumlah pekerja vs waktu kerja, kecepatan vs durasi perjalanan.',
          'Rumus: hasil kali total pekerjaan konstan (pekerja × hari = konstan).',
        ],
        example: '6 pekerja × 12 hari = 72 orang-hari. Untuk 9 pekerja → 72/9 = 8 hari!',
      },
      ruleOfThumb: 'Untuk campuran larutan, pakai rata-rata BERBOBOT: (V₁·C₁ + V₂·C₂) / (V₁ + V₂) — jangan pernah dirata-rata polos!',
    },
    {
      id: 'm16l2-viz',
      kind: 'viz',
      title: 'Lab Proporsi & Campuran',
      mission: 'Uji skenario pekerja–waktu dan campuran kadar berbeda di Visual Lab.',
      vizType: 'math_quant',
    },
    { id: 'm16l2-q1', kind: 'question', questionId: 'qm-16-2' },
    { id: 'm16l2-q2', kind: 'question', questionId: 'qm-16-3' },
    { id: 'm16l2-q3', kind: 'question', questionId: 'qm-16-4' },
  ],

  'math-16-l3': [
    {
      id: 'm16l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Kuantitatif: Jebakan Pecahan 0 < x < 1 & Strategi Poin IE ITS',
      story:
        'Di soal perbandingan P vs Q seperti "0 < x < 1, bandingkan P = x² vs Q = x", insting awam bilang kuadrat selalu lebih besar! Padahal pecahan antara 0 dan 1 jika dikuadratkan justru MENGECIL (0,5² = 0,25 < 0,5)! Selain itu, kamu juga akan menghitung kapan layak menebak di sistem penalti IE ITS.',
      promptQuestion: 'Kapan nilai harapan menebak di soal Medium (+5 / −3) bernilai positif?',
    },
    {
      id: 'm16l3-trap',
      kind: 'trap',
      title: 'Dua Jebakan Besar Kuantitatif: 0 < x < 1 dan Nilai Harapan Penalti',
      myth: 'x² selalu lebih besar dari x, dan menebak acak 1 dari 5 opsi selalu untung.',
      fact: 'Untuk 0 < x < 1 berlaku x² < x (justru lebih kecil!). Untuk menebak acak 5 opsi (p = 0,2) di level Medium (+5 benar, −3 salah): E = 0,2(5) + 0,8(−3) = 1 − 2,4 = −1,4 (RUGI!). Kamu harus bisa mengeliminasi opsi hingga peluang benar p > 3/8 = 37,5% baru impas!',
      quickExample: 'Syarat impas skor: p·B + (1−p)·(−S) = 0  ⇔  p_impas = S / (B + S).',
    },
    { id: 'm16l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Penalaran Kuantitatif' },
  ],
};
