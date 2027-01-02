import type { LessonStep } from '../types/academy';

/**
 * Handcrafted Duolingo-Math dynamic lesson flows for Mathematical World Topics 1–8 (28 lessons).
 * Philosophy: "Visual Pattern → Langkah Aljabar → Jebakan Syarat"
 * Tailored for SMA grade 11 learners preparing for IE ITS 22nd 2027.
 */
export const MATH_FLOWS_A: Record<string, LessonStep[]> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. PERSAMAAN DAN PERTIDAKSAMAAN MUTLAK (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-01-l1': [
    {
      id: 'm01l1-hook',
      kind: 'hook',
      title: 'Berapa jauh kamu dari angka 5?',
      story:
        'Bayangkan rumahmu berada di titik angka 5 pada jalan lurus. Jika kamu berjalan ke kanan ke titik 8 (selisih +3) atau ke kiri ke titik 2 (selisih −3), jarak tempuhmu tetap positif, yaitu 3 langkah. Di Matematika, "jarak tanpa peduli arah" itulah arti nilai mutlak |x − 5|.',
      highlights: [
        { label: '|x − c|', value: 'Jarak ke titik c', note: 'Selalu ≥ 0 (tidak pernah minus)' },
        { label: '|x − 5| = 0', value: 'Tepat di x = 5', note: 'Satu-satunya titik berjarak nol' },
      ],
      promptQuestion: 'Kalau ada soal menulis |2x − 6| = −4, tanpa menghitung x pun kita sudah tahu jawabannya apa, kan?',
    },
    {
      id: 'm01l1-concept',
      kind: 'concept',
      title: 'Definisi Cabang Nilai Mutlak & Kasus Negatif',
      body: 'Secara aljabar, tanda mutlak menjaga isi di dalamnya tetap non-negatif. Jika isi di dalam tanda mutlak sudah ≥ 0, tanda kurung mutlaknya langsung dibuka. Jika isinya negatif, ia dikali −1 supaya berbalik positif.',
      latex: '|u| = \\begin{cases} u, & u \\ge 0 \\\\ -u, & u < 0 \\end{cases}',
      points: [
        { term: '|x − c| = 0', desc: 'Hanya punya satu penyelesaian: x = c.' },
        { term: '|x − c| = −k (k > 0)', desc: 'Mustahil! Himpunan penyelesaian kosong (∅) karena jarak tidak pernah negatif.' },
      ],
    },
    {
      id: 'm01l1-viz',
      kind: 'viz',
      title: 'Lab Nilai Mutlak: Lihat Jarak di Garis Bilangan',
      mission: 'Geser nilai pusat c dan jari-jari r, lalu amati bagaimana kurva-V memantul di sumbu x (tidak pernah turun di bawah nol).',
      vizType: 'math_abs',
    },
    {
      id: 'm01l1-trap',
      kind: 'trap',
      title: 'Jangan Tergoda Mengkuadratkan Kalau Ruas Kanan Negatif!',
      myth: 'Kalau |3x + 1| = −5, tinggal kuadratkan kedua ruas supaya minusnya hilang.',
      fact: 'Kuadratkan dua ruas hanya sah jika kedua ruas non-negatif. Untuk |u| = −5, langsung stop dan simpulkan tidak ada solusi real (∅)!',
      quickExample: '|x − 5| = −2 → Himpunan penyelesaian = ∅.',
    },
    { id: 'm01l1-q1', kind: 'question', questionId: 'qm-01-2' },
  ],

  'math-01-l2': [
    {
      id: 'm01l2-hook',
      kind: 'hook',
      title: 'Dua Jalan Menuju Ketinggian yang Sama',
      story:
        'Lihat grafik y = |2x − 6|: bentuknya seperti huruf V dengan ujung runcing menempel di y = 0. Ketika kita tarik garis mendatar setinggi y = 8, garis itu memotong dua lengan V di sebelah kiri dan kanan secara simetris.',
      promptQuestion: 'Bagaimana cara sistematis memecah persamaan |u| = k atau |u| = |v| tanpa kehilangan salah satu akarnya?',
    },
    {
      id: 'm01l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Pecah Persamaan |2x − 6| = 8',
      problem: 'Latih refleks memecah persamaan nilai mutlak langkah demi langkah tanpa melewatkan cabang negatif.',
      givenExpression: '|2x - 6| = 8',
      stages: [
        {
          prompt: 'Langkah pertama apa yang paling aman sebelum memindahkan angka?',
          currentExpression: '|2x - 6| = 8',
          options: [
            'Pecah jadi dua cabang: 2x − 6 = 8 ATAU 2x − 6 = −8',
            'Langsung hapus tanda mutlak jadi 2x − 6 = 8 saja',
            'Pindah −6 ke kanan menjadi |2x| = 14',
          ],
          correctIndex: 0,
          resultingExpression: '2x - 6 = 8 \\quad\\text{atau}\\quad 2x - 6 = -8',
          feedbackCorrect: 'Tepat! Karena kedua cabang sama-sama punya jarak 8 dari nol.',
          feedbackWrong: 'Hati-hati! Angka −6 terkurung di dalam mutlak, tidak boleh keluar begitu saja, dan cabang minus tidak boleh hilang.',
        },
        {
          prompt: 'Selesaikan masing-masing cabang secara terpisah:',
          currentExpression: '2x - 6 = 8 \\quad\\text{atau}\\quad 2x - 6 = -8',
          options: [
            '2x = 14 (x = 7) atau 2x = −2 (x = −1)',
            '2x = 2 (x = 1) atau 2x = −14 (x = −7)',
            'x = 7 saja karena panjang harus positif',
          ],
          correctIndex: 0,
          resultingExpression: 'x_1 = 7, \\qquad x_2 = -1',
          feedbackCorrect: 'Mantap! x boleh negatif selama nilai mutlak |2x − 6| tetap menghasilkan 8.',
          feedbackWrong: 'Cek pindah ruas: −6 pindah ke kanan menjadi +6, sehingga 8 + 6 = 14 dan −8 + 6 = −2.',
        },
      ],
      finalResult: 'x \\in \\{-1, 7\\} \\implies x_1 + x_2 = 6',
      boundaryTip: 'Saat memecah |u| = |v| menjadi u = v atau u = −v, selalu uji balik ke soal jika ada variabel di luar mutlak (misal |x − 1| = 2x − 4).',
    },
    {
      id: 'm01l2-viz',
      kind: 'viz',
      title: 'Cek Titik Potong Kurva-V di Visual Lab',
      mission: 'Amati bagaimana ketinggian garis horizontal memotong tepat dua titik pada grafik nilai mutlak.',
      vizType: 'math_abs',
    },
    { id: 'm01l2-q1', kind: 'question', questionId: 'qm-01-4' },
  ],

  'math-01-l3': [
    {
      id: 'm01l3-hook',
      kind: 'hook',
      title: 'Di Dalam Pagar vs Di Luar Pagar',
      story:
        'Pertidaksamaan mutlak bukan sekadar hafalan tanda: |x − c| < r artinya "jarak dari titik c harus KURANG dari r" (terkurung DI DALAM daerah tengah). Sebaliknya, |x − c| > r artinya "harus menjauh LEBIH dari r" (terlempar ke DUA SAYAP luar).',
      promptQuestion: 'Pola apa yang membedakan penyelesaian tanda < dan tanda > ?',
    },
    {
      id: 'm01l3-compare',
      kind: 'compare',
      title: 'Kurang Dari (<) vs Lebih Dari (>)',
      left: {
        title: '|u| < r atau |u| ≤ r (DI APIT / DAN)',
        subtitle: 'Berada di dalam radius r',
        points: [
          'Membentuk satu interval nyambung: −r < u < r',
          'Pada garis bilangan tampak sebagai 1 ruas tengah.',
        ],
        example: '|x − 1| < 3  ⇔  −3 < x − 1 < 3  ⇔  −2 < x < 4',
      },
      right: {
        title: '|u| > r atau |u| ≥ r (TERPISAH / ATAU)',
        subtitle: 'Menjauh ke luar radius r',
        points: [
          'Terpecah dua sayap: u < −r ATAU u > r',
          'Pada garis bilangan tampak 2 sinar ke kiri dan kanan.',
        ],
        example: '|x + 3| > 4  ⇔  x + 3 < −4 atau x + 3 > 4  ⇔  x < −7 atau x > 1',
      },
      ruleOfThumb: 'Ingat singkatan "Kurang = diKuRung (diapit), Lebih = meLebar ke dua arah".',
    },
    {
      id: 'm01l3-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Selesaikan |2x − 4| ≤ 6',
      problem: 'Susun pertidaksamaan ganda dengan benar sampai tersisa x sendirian di tengah.',
      givenExpression: '|2x - 4| \\le 6',
      stages: [
        {
          prompt: 'Ubah |2x − 4| ≤ 6 ke bentuk pertidaksamaan tanpa mutlak:',
          currentExpression: '|2x - 4| \\le 6',
          options: [
            '−6 ≤ 2x − 4 ≤ 6',
            '2x − 4 ≤ −6 atau 2x − 4 ≥ 6',
            '0 ≤ 2x − 4 ≤ 6',
          ],
          correctIndex: 0,
          resultingExpression: '-6 \\le 2x - 4 \\le 6',
          feedbackCorrect: 'Benar! Karena tandanya ≤, ekspresi di dalam mutlak diapit oleh −6 dan +6.',
          feedbackWrong: 'Karena tandanya ≤ (kurang dari), daerahnya berada di dalam batas, bukan di sayap luar.',
        },
        {
          prompt: 'Tambah 4 ke ketiga ruas, lalu bagi 2:',
          currentExpression: '-6 \\le 2x - 4 \\le 6',
          options: [
            '−2 ≤ 2x ≤ 10  →  −1 ≤ x ≤ 5',
            '−10 ≤ 2x ≤ 2  →  −5 ≤ x ≤ 1',
            '−2 ≤ 2x ≤ 6  →  −1 ≤ x ≤ 3',
          ],
          correctIndex: 0,
          resultingExpression: '-1 \\le x \\le 5',
          feedbackCorrect: 'Tepat! Operasi +4 dan :2 diterapkan merata ke kiri, tengah, dan kanan.',
          feedbackWrong: 'Pastikan ketiga bagian (kiri, tengah, dan kanan) sama-sama ditambah +4.',
        },
      ],
      finalResult: '\\{x \\in \\mathbb{R} \\mid -1 \\le x \\le 5\\}',
      boundaryTip: 'Kalau koefisien x negatif (misal −2x), saat membagi dengan bilangan negatif kedua tanda pertidaksamaan wajib dibalik!',
    },
    {
      id: 'm01l3-viz',
      kind: 'viz',
      title: 'Cek Daerah Interval Mutlak di Visual Lab',
      mission: 'Bandingkan interval hasil ≤ (di dalam kurung) dengan > (sayap luar) secara interaktif.',
      vizType: 'math_abs',
    },
    { id: 'm01l3-q1', kind: 'question', questionId: 'q-math-01-a' },
    { id: 'm01l3-q2', kind: 'question', questionId: 'qm-01-3' },
    { id: 'm01l3-q3', kind: 'question', questionId: 'qm-01-5' },
  ],

  'math-01-l4': [
    {
      id: 'm01l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Nilai Mutlak: Dari Garis Bilangan ke Toleransi Teknik',
      story:
        'Di teknik industri, spesifikasi mesin seperti "diameter poros 20 ± 0,05 mm" ditulis persis sebagai |d − 20| ≤ 0,05. Sebentar lagi kamu menghadapi 12 soal bertingkat dari mudah hingga tingkat lomba.',
      promptQuestion: 'Siap menguji ketelitian tanda < vs >, dua mutlak, dan aplikasi toleransi?',
    },
    {
      id: 'm01l4-trap',
      kind: 'trap',
      title: 'Cek Ulang 3 Jebakan Klasik Sebelum Mulai Ujian',
      myth: '√(x²) selalu sama dengan x, dan |d − 20| ≤ 0,05 berarti rentang totalnya 0,05.',
      fact: 'Secara umum √(x²) = |x| (kalau x = −3, hasilnya +3, bukan −3!). Lalu pada |d − 20| ≤ 0,05, batasnya 19,95 sampai 20,05 sehingga lebar total toleransinya 2 × 0,05 = 0,10.',
      quickExample: 'Selalu cek apakah ruas kanan bertanda negatif dan apakah pertidaksamaan termasuk uji balik akar.',
    },
    { id: 'm01l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Persamaan & Pertidaksamaan Mutlak' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. MATRIKS (5 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-02-l1': [
    {
      id: 'm02l1-hook',
      kind: 'hook',
      title: 'Tabel Excel yang Bisa Dihitung Sebagai Satu Objek',
      story:
        'Bayangkan dua tabel stok gudang: baris menyatakan jenis barang, kolom menyatakan cabang toko. Agar bisa menjumlahkan stok bulan Januari dan Februari dalam satu operasi rapi, bentuk tabel dua dimensi itulah yang dinamakan matriks berordo m × n.',
      highlights: [
        { label: 'Ordo m × n', value: 'Baris × Kolom', note: 'Urutan baris dulu, baru kolom!' },
        { label: 'Penjumlahan A + B', value: 'Ordo HARUS sama', note: 'Jumlahkan elemen seposisi' },
      ],
      promptQuestion: 'Kalau matriks 2×3 dicoba dijumlahkan dengan matriks 3×2, bisa atau tidak?',
    },
    {
      id: 'm02l1-concept',
      kind: 'concept',
      title: 'Aturan Penjumlahan, Pengurangan & Perkalian Skalar',
      body: 'Penjumlahan dan pengurangan matriks bekerja elemen demi elemen di alamat baris-kolom yang sama. Perkalian skalar k·A mengalikan seluruh elemen matriks A dengan bilangan k.',
      latex: '(A + B)_{ij} = a_{ij} + b_{ij}, \\qquad (kA)_{ij} = k\\,a_{ij}',
      points: [
        { term: 'Indeks aᵢⱼ', desc: 'i = baris ke-i (mendatar), j = kolom ke-j (tegak).' },
        { term: 'Transpos Aᵀ', desc: 'Menukar baris menjadi kolom; ordo m × n berubah menjadi n × m.' },
      ],
    },
    {
      id: 'm02l1-viz',
      kind: 'viz',
      title: 'Lab Aljabar Matriks: Cek Ordo & Penjumlahan',
      mission: 'Pilih mode operasi aljabar pada lab dan amati elemen mana yang berpasangan saat A + B atau k·A dihitung.',
      vizType: 'math_matrix',
      vizMode: 'algebra',
    },
    { id: 'm02l1-q1', kind: 'question', questionId: 'qm-02-2' },
  ],

  'math-02-l2': [
    {
      id: 'm02l2-hook',
      kind: 'hook',
      title: 'Kenapa Perkalian Matriks Tidak Elemen-per-Elemen?',
      story:
        'Misal baris matriks A berisi jumlah pesanan (2 burger, 1 kentang) dan kolom matriks B berisi harga tiap item. Total tagihannya bukan [2×harga_burger, 1×harga_kentang] terpisah, melainkan DIJUMLAHKAN: 2·harga_burger + 1·harga_kentang! Itulah aturan Baris × Kolom.',
      promptQuestion: 'Mengapa pada matriks A·B hampir selalu TIDAK sama dengan B·A?',
    },
    {
      id: 'm02l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Kalikan Matriks Baris × Kolom',
      problem: 'Cek syarat kecocokan ordo lalu hitung satu elemen hasil kali A × B.',
      givenExpression: 'A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}, \\quad B = \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}',
      stages: [
        {
          prompt: 'Untuk menghitung elemen c₁₂ (baris 1, kolom 2) dari A × B, pasangan mana yang dikalikan?',
          currentExpression: 'c_{12} = (\\text{Baris 1 } A) \\cdot (\\text{Kolom 2 } B)',
          options: [
            '(1)(0) + (2)(3) = 6',
            '(1)(2) + (2)(1) = 4',
            '(2)(3) = 6 langsung tanpa dijumlahkan',
          ],
          correctIndex: 0,
          resultingExpression: 'c_{12} = 1\\cdot 0 + 2\\cdot 3 = 6',
          feedbackCorrect: 'Tepat! Ambil baris 1 dari A [1, 2] dan pasangkan dengan kolom 2 dari B [0, 3] lalu jumlahkan.',
          feedbackWrong: 'Ingat patokan "Baris dari Kiri (A) × Kolom dari Kanan (B)". Indeks c₁₂ berarti baris 1 milik A dan kolom 2 milik B.',
        },
        {
          prompt: 'Sekarang hitung elemen c₂₁ (baris 2 A × kolom 1 B):',
          currentExpression: 'c_{21} = [3,\\; 4] \\cdot \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}',
          options: [
            '3(2) + 4(1) = 10',
            '3(0) + 4(3) = 12',
            '3(1) + 4(2) = 11',
          ],
          correctIndex: 0,
          resultingExpression: 'A\\cdot B = \\begin{pmatrix} 4 & 6 \\\\ 10 & 12 \\end{pmatrix}',
          feedbackCorrect: 'Sempurna! Semua empat elemen terhitung presisi.',
          feedbackWrong: 'Pasangkan urutan ke-1 dengan ke-1 (3×2) dan ke-2 dengan ke-2 (4×1).',
        },
      ],
      finalResult: 'A_{m\\times p}\\cdot B_{p\\times n} = C_{m\\times n}, \\quad \\text{syarat dalam } p = p',
      boundaryTip: 'Cek dua angka tengah ordo (m×p dan p×n): harus sama! Hasilnya berordo ujung luar (m×n), dan umum berlaku AB ≠ BA.',
    },
    {
      id: 'm02l2-viz',
      kind: 'viz',
      title: 'Visual Lab Perkalian Baris × Kolom',
      mission: 'Sorot baris matriks pertama dan kolom matriks kedua di Lab Matriks untuk melihat perkalian dot product terbentuk.',
      vizType: 'math_matrix',
      vizMode: 'algebra',
    },
    { id: 'm02l2-q1', kind: 'question', questionId: 'qm-02-3' },
  ],

  'math-02-l3': [
    {
      id: 'm02l3-hook',
      kind: 'hook',
      title: 'Kapan Mesin Matriks Punya Tombol "Undo"?',
      story:
        'Kalau fungsi punya invers f⁻¹ untuk membalikkan output ke input, matriks persegi punya invers A⁻¹. Tapi ada kondisi fatal ketika dua baris saling berkelipatan sehingga seluruh data tertekan gepeng menjadi garis—saat itu matriks menjadi SINGULAR dan tidak bisa di-undo!',
      promptQuestion: 'Angka penentu apakah sebuah matriks 2×2 bisa dibalik atau macet (singular)?',
    },
    {
      id: 'm02l3-formula',
      kind: 'formula_reveal',
      title: 'Determinan & Rumus Invers Matriks 2×2',
      plainWords: 'Hitung determinan dulu dengan kali silang "diagonal utama minus diagonal samping". Jika det(A) ≠ 0, tukar posisi a & d, lalu beri tanda minus pada b & c!',
      latex: '\\det(A) = ad - bc, \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      symbols: [
        { symbol: 'ad − bc = 0', meaning: 'Matriks singular → tidak punya invers' },
        { symbol: '1 / det(A)', meaning: 'Skalar pembagi seluruh elemen adjoin' },
      ],
      quickCheck: 'Untuk [[4, 2], [3, 2]], det = 4·2 − 2·3 = 2 ≠ 0, sehingga A⁻¹ ada dan dibagi 2.',
    },
    {
      id: 'm02l3-viz',
      kind: 'viz',
      title: 'Lab Determinan & Invers: Amati Saat det(A) = 0',
      mission: 'Ubah angka matriks di lab hingga ad − bc = 0 dan lihat kenapa invers langsung menghilang.',
      vizType: 'math_matrix',
      vizMode: 'det_inv',
    },
    {
      id: 'm02l3-trap',
      kind: 'trap',
      title: 'Salah Tukar Diagonal Saat Mencari Adjoin 2×2',
      myth: 'Keempat elemen tinggal dikasih minus atau semuanya ditukar.',
      fact: 'Diagonal utama (a dan d) DITUKAR tempatnya (tanda tetap). Diagonal samping (b dan c) POSISINYA TETAP, tetapi tandanya DIBALIK (−b dan −c).',
      quickExample: 'Jangan lupa faktor pembagi 1 / det(A)!',
    },
    { id: 'm02l3-q1', kind: 'question', questionId: 'q-math-02-a' },
    { id: 'm02l3-q2', kind: 'question', questionId: 'qm-02-4' },
    { id: 'm02l3-q3', kind: 'question', questionId: 'qm-02-5' },
  ],

  'math-02-l4': [
    {
      id: 'm02l4-hook',
      kind: 'hook',
      title: 'Makna Rahasia Determinan: Pengali Luas Bangun',
      story:
        'Selama ini determinan cuma terasa seperti hitungan "ad − bc" tanpa arti. Padahal di bidang koordinat, kolom pertama dan kedua matriks 2×2 adalah panah basis baru yang meregangkan persegi satuan menjadi jajar genjang dengan luas persis sebesar |det(A)|!',
      promptQuestion: 'Lalu kalau det(A) = 0, ke mana perginya luas jajar genjang itu?',
    },
    {
      id: 'm02l4-concept',
      kind: 'concept',
      title: 'Transformasi Bidang & Orientasi Luas',
      body: 'Matriks A mengubah setiap bangun berluas L menjadi bangun baru berluas L′ = |det(A)| · L. Jika det(A) bernilai negatif, artinya orientasi bangun terbalik (tercermin). Jika det(A) = 0, bangun 2D tertekan menjadi garis 1D yang luasnya 0—karena itu informasinya hilang dan tidak bisa di-invers!',
      latex: "L' = |\\det(A)| \\cdot L",
      points: [
        { term: '|det(A)| > 1', desc: 'Bangun membesar (ekspansi luas).' },
        { term: '|det(A)| = 1', desc: 'Luas tetap (misal rotasi atau refleksi).' },
        { term: 'det(A) = 0', desc: 'Bangun gepeng menjadi garis/titik → singular (invers mustahil).' },
      ],
    },
    {
      id: 'm02l4-viz',
      kind: 'viz',
      title: 'Lab Geometri Matriks: Geser Vektor Kolom & Amati Luasnya',
      mission: 'Ubah vektor kolom matriks hingga keduanya sejajar (berimpit), lalu buktikan luas jajar genjangnya menyusut menjadi 0!',
      vizType: 'math_matrix',
      vizMode: 'transform',
    },
    {
      id: 'm02l4-example',
      kind: 'example_walk',
      title: 'Menghitung Luas Bayangan Tanpa Menggambar Ulang',
      scenario: 'Sebuah segitiga di bidang koordinat memiliki luas awal L = 12 cm² lalu ditransformasikan oleh matriks M = [[3, 1], [1, 2]]. Berapa luas bayangannya?',
      formula: "L' = |\\det(M)| \\cdot L",
      steps: [
        { label: 'Langkah 1', explanation: 'Hitung determinan matriks M.', math: '\\det(M) = 3(2) - 1(1) = 5' },
        { label: 'Langkah 2', explanation: 'Kalikan nilai mutlak determinan dengan luas awal.', math: "L' = |5| \\times 12 = 60\\text{ cm}^2" },
      ],
      conclusion: 'Luas segitiga bayangan menjadi 60 cm² tanpa perlu mencari koordinat ketiga titik sudut baru.',
    },
  ],

  'math-02-l5': [
    {
      id: 'm02l5-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Matriks: Sifat Determinan, AX = B & Aljabar Non-Komutatif',
      story:
        'Soal lomba IE ITS jarang menyuruh menghitung matriks besar secara manual—mereka menguji sifat det(AB), det(kA) untuk ordo n×n, urutan (AB)⁻¹ = B⁻¹A⁻¹, dan solusi sistem AX = B.',
      promptQuestion: 'Sudah hafal kenapa det(kA) pada matriks 2×2 menjadi k²·det(A), bukan k·det(A)?',
    },
    {
      id: 'm02l5-trap',
      kind: 'trap',
      title: 'Jebakan Klasik: det(kA) & Urutan Invers (AB)⁻¹',
      myth: 'det(2A) = 2·det(A), dan (AB)⁻¹ = A⁻¹B⁻¹.',
      fact: 'Untuk matriks n×n, setiap dari n baris dikali k, jadi det(kA) = kⁿ·det(A) (untuk 2×2 jadi k²). Untuk invers perkalian, berlaku aturan kaus kaki–sepatu: (AB)⁻¹ = B⁻¹A⁻¹!',
      quickExample: 'Jika det(A) = 3 untuk matriks 2×2, maka det(2A) = 2² × 3 = 12.',
    },
    { id: 'm02l5-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Matriks & Sistem Persamaan' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. LOGARITMA (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-03-l1': [
    {
      id: 'm03l1-hook',
      kind: 'hook',
      title: 'Logaritma = Pertanyaan "Pangkat Berapa?"',
      story:
        'Kalau eksponen bertanya "2 pangkat 5 berapa?" (jawabannya 32), maka logaritma membalik pertanyaannya menjadi "2 harus dipangkatkan BERAPA supaya jadi 32?" → jawabannya 5, ditulis ²log(32) = 5. Sesederhana itu!',
      highlights: [
        { label: 'Bentuk Pangkat', value: 'bᶜ = x', note: 'Basis b dipangkat c hasilnya x' },
        { label: 'Bentuk Logaritma', value: 'ᵇlog(x) = c', note: 'Mencari nilai pangkat c' },
      ],
      promptQuestion: 'Kenapa logaritma angka 0 atau angka negatif (seperti ²log(−8)) tidak punya nilai real?',
    },
    {
      id: 'm03l1-concept',
      kind: 'concept',
      title: 'Tiga Syarat Mutlak Logaritma Sah',
      body: 'Karena bilangan pokok positif dipangkatkan bilangan real apa pun hasilnya SELALU positif, ada tiga pagar pembatas yang tidak boleh dilanggar dalam logaritma:',
      latex: '{}^b\\log(x) = c \\iff b^c = x, \\quad \\text{syarat: } x > 0,\\; b > 0,\\; b \\ne 1',
      points: [
        { term: 'Numerus x > 0', desc: 'Angka di dalam log harus positif murni (bukan nol, bukan negatif).' },
        { term: 'Basis b > 0 dan b ≠ 1', desc: 'Basis tidak boleh 1 karena 1 pangkat berapa pun tetap 1 (tidak unik).' },
      ],
    },
    {
      id: 'm03l1-viz',
      kind: 'viz',
      title: 'Lab Logaritma: Bandingkan Kurva b > 1 vs 0 < b < 1',
      mission: 'Ubah basis b antara 2 dan 1/2, lalu amati arah kurva dan garis asimtot x = 0 yang tidak pernah disentuh.',
      vizType: 'math_log',
    },
    { id: 'm03l1-q1', kind: 'question', questionId: 'qm-03-2' },
  ],

  'math-03-l2': [
    {
      id: 'm03l2-hook',
      kind: 'hook',
      title: 'Kenapa Perkalian Berubah Jadi Penjumlahan di Logaritma?',
      story:
        'Ingat sifat pangkat bᵐ · bⁿ = bᵐ⁺ⁿ? Karena logaritma adalah nilai PANGKAT-nya, mengalikan dua angka di dalam log sama dengan menjumlahkan pangkatnya! Dan saat mengali dua logaritma berantai ᵃlog(b) · ᵇlog(c), basis perantaranya saling mencoret.',
      promptQuestion: 'Bagaimana cara mengubah pecahan log atau rantai perkalian log dalam hitungan detik?',
    },
    {
      id: 'm03l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Rantai Ubah Basis & Sifat Log',
      problem: 'Sederhanakan ekspresi perkalian logaritma berantai menggunakan aturan ubah basis.',
      givenExpression: '{}^2\\log(3) \\times {}^3\\log(8)',
      stages: [
        {
          prompt: 'Kenali pola rantai ᵃlog(b) × ᵇlog(c):',
          currentExpression: '{}^2\\log(3) \\times {}^3\\log(8)',
          options: [
            'Numerus 3 bertemu basis 3 → coret menjadi ²log(8)',
            'Kalikan 3 × 8 menjadi ²log(24)',
            'Jumlahkan 3 + 8 menjadi ⁵log(11)',
          ],
          correctIndex: 0,
          resultingExpression: '{}^2\\log(8)',
          feedbackCorrect: 'Tepat! Secara formal (log 3 / log 2) × (log 8 / log 3) menyisakan log 8 / log 2 = ²log(8).',
          feedbackWrong: 'Perkalian antar logaritma yang berbeda basis disambungkan lewat aturan ubah basis, bukan mengali numerus 3 × 8.',
        },
        {
          prompt: 'Hitung nilai akhir ²log(8):',
          currentExpression: '{}^2\\log(2^3)',
          options: [
            '3',
            '4',
            '16',
          ],
          correctIndex: 0,
          resultingExpression: '3',
          feedbackCorrect: 'Mantap! Karena 2³ = 8.',
          feedbackWrong: 'Tanya diri sendiri: 2 pangkat berapa yang hasilnya 8?',
        },
      ],
      finalResult: '{}^2\\log(3) \\times {}^3\\log(8) = 3',
      boundaryTip: 'Jangan tertukar: log(M + N) TIDAK SAMA DENGAN log M + log N! Yang menjadi penjumlahan adalah log(M × N).',
    },
    {
      id: 'm03l2-viz',
      kind: 'viz',
      title: 'Lab Sifat Logaritma',
      mission: 'Eksplorasi hubungan antara nilai eksponen dan logaritma pada kurva interaktif.',
      vizType: 'math_log',
    },
    { id: 'm03l2-q1', kind: 'question', questionId: 'qm-03-3' },
    { id: 'm03l2-q2', kind: 'question', questionId: 'qm-03-5' },
  ],

  'math-03-l3': [
    {
      id: 'm03l3-hook',
      kind: 'hook',
      title: 'Akar Palsu yang Gugur Saat Dicek Domain',
      story:
        'Dalam persamaan logaritma seperti ²log(x) + ²log(x − 2) = 3, aljabar kuadrat sering menghasilkan DUA angka kandidat jawaban. Namun begitu dimasukkan kembali ke dalam tanda log, salah satunya menghasilkan log dari bilangan negatif — dan itu HARUS dibuang!',
      promptQuestion: 'Kapan tepatnya kita harus mengecek syarat numerus > 0?',
    },
    {
      id: 'm03l3-example',
      kind: 'example_walk',
      title: 'Menyaring Solusi Palsu pada Persamaan Logaritma',
      scenario: 'Carilah nilai x yang memenuhi ²log(x) + ²log(x − 2) = 3.',
      formula: '{}^b\\log M + {}^b\\log N = {}^b\\log(MN), \\quad M > 0,\\; N > 0',
      steps: [
        { label: 'Langkah 1: Catat syarat domain', explanation: 'Kedua numerus wajib positif murni.', math: 'x > 0 \\text{ dan } x - 2 > 0 \\implies x > 2' },
        { label: 'Langkah 2: Gabung & ubah ke eksponen', explanation: 'Gunakan sifat penjumlahan log lalu bentuk pangkat.', math: '{}^2\\log(x(x - 2)) = 3 \\implies x^2 - 2x = 2^3 = 8' },
        { label: 'Langkah 3: Faktorkan & saring domain', explanation: 'Cari akar kuadrat lalu cocokkan dengan x > 2.', math: '(x - 4)(x + 2) = 0 \\implies x = 4 \\text{ (sah)},\\; x = -2 \\text{ (ditolak!)}' },
      ],
      conclusion: 'Hanya x = 4 yang sah karena x = −2 membuat numerus menjadi negatif.',
      tip: 'Selalu cek syarat domain pada bentuk AWAL soal sebelum tanda log digabungkan.',
    },
    {
      id: 'm03l3-viz',
      kind: 'viz',
      title: 'Amati Domain x > 0 pada Grafik Logaritma',
      mission: 'Perhatikan kurva berhenti di sebelah kanan garis vertikal batas domain (numerus > 0).',
      vizType: 'math_log',
    },
    { id: 'm03l3-q1', kind: 'question', questionId: 'q-math-03-a' },
    { id: 'm03l3-q2', kind: 'question', questionId: 'qm-03-4' },
  ],

  'math-03-l4': [
    {
      id: 'm03l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Logaritma: Pertidaksamaan Pecahan & Skala Desibel',
      story:
        'Di babak Preliminary, jebakan nomor satu di bab Logaritma adalah basis pecahan (0 < b < 1) seperti ¹/²log(x) ≥ −2! Ketika melepas log berbasis pecahan, tanda pertidaksamaan WAJIB dibalik karena kurvanya menurun.',
      promptQuestion: 'Sudah ingat aturan balik tanda untuk basis 0 < b < 1 serta batas x > 0?',
    },
    {
      id: 'm03l4-trap',
      kind: 'trap',
      title: 'Jebakan Basis 0 < b < 1 pada Pertidaksamaan Log',
      myth: 'Pada ¹/²log(x) ≥ −2, tinggal ubah jadi x ≥ (1/2)⁻² = 4.',
      fact: 'Karena basis 1/2 berada di antara 0 dan 1, fungsinya MENURUN sehingga tanda ≥ HARUS DIBALIK menjadi ≤: 0 < x ≤ 4! Jangan lupa pagar bawah x > 0.',
      quickExample: '¹/²log(x) ≥ −2  ⇔  0 < x ≤ (1/2)⁻² = 4.',
    },
    { id: 'm03l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Logaritma & Aplikasi' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. BARISAN DAN DERET BILANGAN (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-04-l1': [
    {
      id: 'm04l1-hook',
      kind: 'hook',
      title: 'Trik Bocah SD Gauss Menjumlahkan 1 + 2 + … + 100',
      story:
        'Ketika masih SD, matematikawan Gauss menjumlahkan 1 + 2 + … + 100 dalam hitungan detik bukan dengan menghitung urut, tapi memasangkan ujung kiri dan ujung kanan: (1+100), (2+99), (3+98) — semuanya berjumlah 101 dan ada 50 pasang!',
      highlights: [
        { label: 'Beda konstan d', value: 'Uₙ = a + (n−1)d', note: 'Tambah langkah sama tiap suku' },
        { label: 'Jumlah Gauss Sₙ', value: '(n/2)·(U₁ + Uₙ)', note: 'Banyak pasangan × nilai pasangan' },
      ],
      promptQuestion: 'Kenapa rumus Uₙ memakai (n − 1)d dan bukan n·d?',
    },
    {
      id: 'm04l1-concept',
      kind: 'concept',
      title: 'Pola Linear Aritmetika: Lompatan Tetap',
      body: 'Dari suku ke-1 ke suku ke-n kita hanya melompat sebanyak (n − 1) kali selisih d. Itulah alasan munculnya (n − 1)d. Untuk mencari jumlah Sₙ, kita cukup ambil rata-rata ujung (U₁ + Uₙ)/2 lalu dikalikan banyaknya suku n.',
      latex: 'U_n = a + (n - 1)d, \\qquad S_n = \\frac{n}{2}\\left(2a + (n - 1)d\\right)',
      points: [
        { term: 'Trik cepat selisih dua suku', desc: 'Jika diketahui U₇ dan U₃, langsung hitung 4d = U₇ − U₃ tanpa harus mencari a dulu!' },
        { term: 'Hubungan Sₙ ke Uₙ', desc: 'Uₙ = Sₙ − Sₙ₋₁ berlaku untuk semua jenis barisan.' },
      ],
    },
    {
      id: 'm04l1-viz',
      kind: 'viz',
      title: 'Lab Barisan: Bandingkan Tangga Linear Aritmetika',
      mission: 'Atur a dan d pada Visual Lab dan lihat tinggi batang bertumbuh secara garis lurus.',
      vizType: 'math_series',
    },
    { id: 'm04l1-q1', kind: 'question', questionId: 'qm-04-2' },
    { id: 'm04l1-q2', kind: 'question', questionId: 'qm-04-3' },
  ],

  'math-04-l2': [
    {
      id: 'm04l2-hook',
      kind: 'hook',
      title: 'Lipat Kertas 42 Kali & Bola Memantul Tanpa Berhenti',
      story:
        'Berbeda dengan aritmetika yang naik bertahap konstan, barisan geometri mengali suku sebelumnya dengan rasio tetap r. Kalau r > 1 nilainya meledak eksponensial; tapi kalau |r| < 1 (misal pantulan bola 3/4), jumlah total semua suku tak hingganya justru KONVERGEN ke angka terbatas!',
      promptQuestion: 'Boleh tidak memakai rumus S∞ = a/(1 − r) saat r = 2 atau r = −1?',
    },
    {
      id: 'm04l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Analisis Konvergensi & Nilai S∞',
      problem: 'Periksa syarat konvergensi dulu sebelum memakai rumus deret geometri tak hingga.',
      givenExpression: '18 + 6 + 2 + \\dots',
      stages: [
        {
          prompt: 'Tentukan rasio r dan periksa syarat konvergensi:',
          currentExpression: 'r = \\frac{U_2}{U_1} = \\frac{6}{18}',
          options: [
            'r = 1/3, karena |r| < 1 maka deret konvergen (punya jumlah S∞)',
            'r = 3, deret konvergen',
            'r = −12, barisan aritmetika',
          ],
          correctIndex: 0,
          resultingExpression: 'r = \\frac{1}{3}, \\quad -1 < r < 1 \\text{ (Konvergen)}',
          feedbackCorrect: 'Benar! Rasio r = 1/3 terletak di (−1, 1), sehingga suku makin mengecil mendekati nol.',
          feedbackWrong: 'Rasio adalah suku kedua dibagi suku pertama (U₂ / U₁ = 6/18 = 1/3), bukan dikurangi.',
        },
        {
          prompt: 'Hitung S∞ = a / (1 − r):',
          currentExpression: 'S_\\infty = \\frac{18}{1 - \\frac{1}{3}}',
          options: [
            '18 / (2/3) = 27',
            '18 × (2/3) = 12',
            '18 / (4/3) = 13,5',
          ],
          correctIndex: 0,
          resultingExpression: 'S_\\infty = 27',
          feedbackCorrect: 'Tepat! 18 dibagi 2/3 sama dengan 18 × 3/2 = 27.',
          feedbackWrong: 'Hitung penyebut 1 − 1/3 = 2/3 dulu, lalu balik pecahannya saat membagi.',
        },
      ],
      finalResult: 'S_\\infty = \\frac{a}{1 - r} \\iff -1 < r < 1',
      boundaryTip: 'Jika r = −1 (misal 5 − 5 + 5 − 5 + …) atau |r| ≥ 1, deret DIVERGEN sehingga rumus a/(1−r) memberi hasil salah!',
    },
    {
      id: 'm04l2-viz',
      kind: 'viz',
      title: 'Lab Konvergensi Geometri: Uji Batas |r| < 1',
      mission: 'Ubah nilai r menjadi negatif (−0,6) atau ≥ 1 pada Visual Lab untuk melihat suku berosilasi dan konvergen vs divergen.',
      vizType: 'math_series',
    },
    { id: 'm04l2-q1', kind: 'question', questionId: 'qm-04-4' },
    { id: 'm04l2-q2', kind: 'question', questionId: 'qm-04-5' },
  ],

  'math-04-l3': [
    {
      id: 'm04l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Barisan & Deret: Bola Memantul & Output Lini Produksi',
      story:
        'Di lomba teknik industri, soal deret hampir selalu disamarkan menjadi jadwal kenaikan produksi pabrik (aritmetika) atau lintasan bola memantul (geometri tak hingga dua arah: turun lalu naik).',
      promptQuestion: 'Jangan lupa faktor 2× pada pantulan bola yang naik-turun, ya!',
    },
    {
      id: 'm04l3-trap',
      kind: 'trap',
      title: 'Jebakan Bola Memantul: Jatuh Pertama Cuma 1× Turun!',
      myth: 'Total lintasan bola dijatuhkan dari tinggi h₀ tinggal pakai 2·h₀/(1−r) atau h₀/(1−r).',
      fact: 'Saat pertama kali dijatuhkan dari h₀, bola hanya TURUN sekali. Mulai pantulan ke-1, ke-2, dst bola NAIK dan TURUN dengan jarak sama! Jadi L = h₀ + 2·(h₁/(1−r)) = h₀·(1+r)/(1−r).',
      quickExample: 'h₀ = 10 m dan r = 3/5 → L = 10 × (1 + 3/5)/(1 − 3/5) = 10 × (8/5)/(2/5) = 40 m.',
    },
    { id: 'm04l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Barisan & Deret' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 5. PERSAMAAN DAN PERTIDAKSAMAAN KUADRAT (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-05-l1': [
    {
      id: 'm05l1-hook',
      kind: 'hook',
      title: 'Satu Huruf a Menentukan Kurva Tersenyum atau Cemberut',
      story:
        'Parabola f(x) = ax² + bx + c adalah bentuk dasar banyak kurva laba dan lintasan lemparan. Koefisien a mengendalikan arah bukaan (a > 0 tersenyum membuka ke atas, a < 0 cemberut ke bawah), sedangkan b² − 4ac menentukan apakah kurva sempat memotong lantai sumbu-x!',
      promptQuestion: 'Apa yang terjadi kalau suatu soal berparameter menulis (k−2)x² + 4x + 1 = 0 lalu k bernilai 2?',
    },
    {
      id: 'm05l1-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Nasib Akar Berdasarkan Diskriminan D',
      prompt: 'Tentukan kondisi akar persamaan kuadrat ax² + bx + c = 0 (dengan a ≠ 0) dari nilai diskriminannya!',
      buckets: [
        { id: 'two', label: 'D > 0 (Dua Akar Berbeda)', hint: 'Memotong sumbu x di 2 titik' },
        { id: 'one', label: 'D = 0 (Akar Kembar)', hint: 'Menyinggung sumbu x di puncak' },
        { id: 'none', label: 'D < 0 (Akar Imajiner)', hint: 'Melayang / tidak sentuh sumbu x' },
      ],
      items: [
        { text: 'x² − 5x + 6 = 0  (D = 25 − 24 = 1)', bucketId: 'two', why: 'D = 1 > 0, kurva memotong sumbu x di x = 2 dan x = 3.' },
        { text: 'x² − 6x + 9 = 0  (D = 36 − 36 = 0)', bucketId: 'one', why: 'D = 0, bentuk kuadrat sempurna (x − 3)² = 0 sehingga hanya menyinggung di x = 3.' },
        { text: '2x² − 4x + 5 = 0  (D = 16 − 40 = −24)', bucketId: 'none', why: 'D < 0 dan a > 0 membuat kurva melayang penuh di atas sumbu x (definit positif).' },
      ],
      takeaway: 'Selalu cek syarat a ≠ 0 sebelum memakai rumus D = b² − 4ac agar tidak tertipu degenerasi linear.',
    },
    {
      id: 'm05l1-viz',
      kind: 'viz',
      title: 'Lab Parabola: Geser a, b, c hingga Menjadi Garis Lurus',
      mission: 'Tarik slider a ke 0 untuk melihat degenerasi linear, lalu atur b dan c agar D = 0.',
      vizType: 'math_quadratic',
    },
    { id: 'm05l1-q1', kind: 'question', questionId: 'qm-05-2' },
    { id: 'm05l1-q2', kind: 'question', questionId: 'qm-05-3' },
  ],

  'math-05-l2': [
    {
      id: 'm05l2-hook',
      kind: 'hook',
      title: 'Mencari Nilai Maksimum/Minimum Tanpa Turunan',
      story:
        'Parabola selalu simetris sempurna! Artinya sumbu simetri x_p = −b/(2a) terletak tepat di tengah-tengah dua akarnya. Di titik tengah inilah kurva mencapai lembah terdalam (kalau a > 0) atau puncak tertinggi (kalau a < 0).',
      promptQuestion: 'Lebih cepat substitusikan x_p = −b/(2a) ke f(x) atau menghafal −D/(4a)?',
    },
    {
      id: 'm05l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Cari Nilai Minimum & Rumus Vieta',
      problem: 'Latih langkah cepat mencari titik puncak f(x) = x² − 6x + 11 tanpa salah tanda minus.',
      givenExpression: 'f(x) = x^2 - 6x + 11',
      stages: [
        {
          prompt: 'Hitung absis sumbu simetri x_p = −b / (2a):',
          currentExpression: 'a = 1, \\quad b = -6, \\quad c = 11',
          options: [
            'x_p = −(−6) / (2·1) = +3',
            'x_p = −6 / 2 = −3',
            'x_p = 11 / 2 = 5,5',
          ],
          correctIndex: 0,
          resultingExpression: 'x_p = 3',
          feedbackCorrect: 'Tepat! Dua tanda minus bertemu menjadi positif (+3).',
          feedbackWrong: 'Hati-hati tanda: b bernilai −6, sehingga −b bernilai −(−6) = +6.',
        },
        {
          prompt: 'Substitusikan x_p = 3 ke f(x) untuk memperoleh nilai minimum y_p:',
          currentExpression: 'y_p = f(3) = (3)^2 - 6(3) + 11',
          options: [
            '9 − 18 + 11 = 2',
            '9 + 18 + 11 = 38',
            '9 − 18 − 11 = −20',
          ],
          correctIndex: 0,
          resultingExpression: 'y_{\\min} = 2 \\text{ di } (3, 2)',
          feedbackCorrect: 'Benar! Bentuk lengkap kuadratnya adalah (x − 3)² + 2, jelas minimumnya 2.',
          feedbackWrong: 'Hitung pelan-pelan: 3² = 9, −6(3) = −18, +11 memberi 9 − 18 + 11 = 2.',
        },
      ],
      finalResult: '\\text{Titik balik minimum: } (3, 2)',
      boundaryTip: 'Untuk jumlah dan kali akar (Teorema Vieta), berlaku x₁ + x₂ = −b/a dan x₁·x₂ = c/a — tanpa perlu mencari akar satu per satu!',
    },
    {
      id: 'm05l2-viz',
      kind: 'viz',
      title: 'Amati Puncak Parabola & Arsen Pertidaksamaan',
      mission: 'Sesuaikan parabola f(x) = x² − 6x + 11 di Visual Lab dan konfirmasi koordinat puncaknya di (3, 2).',
      vizType: 'math_quadratic',
    },
    { id: 'm05l2-q1', kind: 'question', questionId: 'qm-05-4' },
    { id: 'm05l2-q2', kind: 'question', questionId: 'qm-05-5' },
  ],

  'math-05-l3': [
    {
      id: 'm05l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Fungsi Kuadrat: Garis Bilangan Uji Tanda & Laba Maksimum',
      story:
        'Kesalahan tersering di pertidaksamaan kuadrat seperti x² − 2x − 8 ≥ 0 adalah langsung menebak x ≥ 4 dan x ≥ −2. Padahal akar-akarnya hanyalah pembuat nol yang membagi garis bilangan menjadi 3 wilayah (+ | − | +)!',
      promptQuestion: 'Sudah siap menguji wilayah tanda dan kasus degenerasi pada 12 soal ujian?',
    },
    {
      id: 'm05l3-trap',
      kind: 'trap',
      title: 'Jangan Langsung Pecah (x − 4)(x + 2) ≥ 0 Menjadi x ≥ 4 dan x ≥ −2!',
      myth: 'Kalau (x − 4)(x + 2) ≥ 0, berarti x − 4 ≥ 0 dan x + 2 ≥ 0.',
      fact: 'Perkalian dua bilangan bisa positif jika (+)(+) ATAU (−)(−)! Gunakan garis bilangan akar (−2 dan 4) lalu uji titik x = 0 → tanda negatif di tengah, sehingga area ≥ 0 adalah x ≤ −2 atau x ≥ 4.',
      quickExample: 'Faktorisasi benar dulu, lalu cek tanda wilayah dengan uji titik x = 0.',
    },
    { id: 'm05l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Persamaan & Pertidaksamaan Kuadrat' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 6. FUNGSI KOMPOSISI DAN INVERS (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-06-l1': [
    {
      id: 'm06l1-hook',
      kind: 'hook',
      title: 'Pakai Kaus Kaki Dulu Baru Sepatu — Tidak Bisa Dibalik!',
      story:
        'Dalam komposisi fungsi (f ∘ g)(x) = f(g(x)), kerja mesin dimulai dari KANAN ke KIRI: angka x masuk ke mesin dalam g dulu, baru hasilnya masuk ke mesin luar f. Seperti memakai kaus kaki (g) dulu lalu sepatu (f)—urutan terbalik memberi hasil yang sama sekali berbeda.',
      promptQuestion: 'Mana yang dikerjakan pertama kali pada (f ∘ g)(5): f(5) atau g(5)?',
    },
    {
      id: 'm06l1-compare',
      kind: 'compare',
      title: 'Urutan (f ∘ g)(x) vs (g ∘ f)(x)',
      left: {
        title: '(f ∘ g)(x) = f(g(x))',
        subtitle: 'Mesin g bekerja pertama (dalam)',
        points: [
          'Hitung y = g(x) terlebih dahulu.',
          'Masukkan hasil y ke fungsi f.',
        ],
        example: 'Untuk f(x)=2x+3, g(x)=x−1: (f∘g)(5) = f(4) = 11',
      },
      right: {
        title: '(g ∘ f)(x) = g(f(x))',
        subtitle: 'Mesin f bekerja pertama (dalam)',
        points: [
          'Hitung z = f(x) terlebih dahulu.',
          'Masukkan hasil z ke fungsi g.',
        ],
        example: 'Untuk fungsi sama: (g∘f)(5) = g(13) = 12 (Beda hasil!)',
      },
      ruleOfThumb: 'Baca bundaran "∘" dari kanan ke kiri menuju x: yang paling dekat dengan x bekerja duluan.',
    },
    {
      id: 'm06l1-viz',
      kind: 'viz',
      title: 'Lab Komposisi & Invers: Alirkan Input x Lewat Dua Mesin',
      mission: 'Ubah nilai input x dan bandingkan lintasan mesin f∘g dengan g∘f.',
      vizType: 'math_composite',
    },
    { id: 'm06l1-q1', kind: 'question', questionId: 'q-math-06-a' },
    { id: 'm06l1-q2', kind: 'question', questionId: 'qm-06-2' },
  ],

  'math-06-l2': [
    {
      id: 'm06l2-hook',
      kind: 'hook',
      title: 'Menukar Peran Input & Output di Cermin y = x',
      story:
        'Jika fungsi f mengirim titik (2, 7), maka fungsi kebalikannya f⁻¹ bertugas memulangkan titik (7, 2) kembali ke asal! Secara grafik, menukar posisi x dan y persis sama dengan mencerminkan kurva terhadap garis diagonal y = x.',
      promptQuestion: 'Kalau kita cuma butuh angka f⁻¹(2), apakah harus mencari rumus f⁻¹(x) dulu?',
    },
    {
      id: 'm06l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Cara Kilat Mencari f⁻¹(2) untuk Fungsi Pecahan',
      problem: 'Gunakan sifat tukar input-output agar tidak perlu memanipulasi pecahan berulang-ulang.',
      givenExpression: 'f(x) = \\frac{x + 2}{x - 1}, \\quad \\text{cari } f^{-1}(2)',
      stages: [
        {
          prompt: 'Ubah pertanyaan f⁻¹(2) = a menjadi persamaan f tanpa tanda pangkat −1:',
          currentExpression: 'f^{-1}(2) = a',
          options: [
            'f(a) = 2 (output fungsi f harus bernilai 2)',
            'f(2) = a (masukkan x = 2)',
            'a = 1 / f(2)',
          ],
          correctIndex: 0,
          resultingExpression: '\\frac{a + 2}{a - 1} = 2',
          feedbackCorrect: 'Cerdas! Ini memotong separuh waktu kerja di soal lomba.',
          feedbackWrong: 'Ingat f⁻¹(y) = x sama artinya dengan f(x) = y, BUKAN 1/f(x)!',
        },
        {
          prompt: 'Selesaikan (a + 2)/(a − 1) = 2:',
          currentExpression: 'a + 2 = 2(a - 1)',
          options: [
            'a + 2 = 2a − 2  →  a = 4',
            'a + 2 = 2a − 1  →  a = 3',
            'a = 0',
          ],
          correctIndex: 0,
          resultingExpression: 'f^{-1}(2) = 4',
          feedbackCorrect: 'Benar! Cek balik: f(4) = (4+2)/(4−1) = 6/3 = 2.',
          feedbackWrong: 'Kalikan 2 ke seluruh (a − 1) menghasilkan 2a − 2.',
        },
      ],
      finalResult: 'f^{-1}(2) = 4',
      boundaryTip: 'Ingat: f⁻¹(x) bukan pangkat eksponen 1/f(x), dan tidak semua fungsi punya invers—syaratnya harus bijektif (satu-satu / lulus uji garis mendatar).',
    },
    {
      id: 'm06l2-viz',
      kind: 'viz',
      title: 'Lab Simetri Invers Terhadap Garis y = x',
      mission: 'Aktifkan pencerminan y = x dan perhatikan titik (a, b) selalu berpasangan dengan (b, a).',
      vizType: 'math_composite',
    },
    { id: 'm06l2-q1', kind: 'question', questionId: 'qm-06-3' },
    { id: 'm06l2-q2', kind: 'question', questionId: 'qm-06-4' },
    { id: 'm06l2-q3', kind: 'question', questionId: 'qm-06-5' },
  ],

  'math-06-l3': [
    {
      id: 'm06l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Komposisi & Invers: Aturan Sepatu–Kaus Kaki',
      story:
        'Saat melepas sepatu dan kaus kaki (membalikkan komposisi f ∘ g), mana yang harus dilepas lebih dulu? Tentu sepatu (f) baru kaus kaki (g)! Jadi (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹.',
      promptQuestion: 'Jangan sampai urutannya tertukar saat ujian bertingkat sebentar lagi!',
    },
    {
      id: 'm06l3-trap',
      kind: 'trap',
      title: 'Jebakan Urutan Balik (f ∘ g)⁻¹ dan Mencari Fungsi Dalam g(x)',
      myth: '(f ∘ g)⁻¹ = f⁻¹ ∘ g⁻¹.',
      fact: 'Saat komposisi dibalik, urutannya ikut berbalik menjadi (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹. Dan jika diketahui f dan (f ∘ g)(x) untuk mencari g(x), cukup substitusikan g(x) ke rumus f atau gunakan g = f⁻¹ ∘ (f ∘ g).',
      quickExample: 'f(x) = 2x + 1 dan f(g(x)) = 6x − 5 → 2g(x) + 1 = 6x − 5 → g(x) = 3x − 3.',
    },
    { id: 'm06l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Komposisi & Invers' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 7. LIMIT (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-07-l1': [
    {
      id: 'm07l1-hook',
      kind: 'hook',
      title: 'Jembatan Berlubang Satu Titik — Ke Mana Jalan Menuju?',
      story:
        'Bayangkan jembatan lurus setinggi 4 meter yang di tengahnya persis di x = 2 hilang satu buah papan (bolong / tak terdefinisi). Kalau orang berjalan mendekati x = 2 dari kiri maupun dari kanan, tetap mudah ditebak ketinggian yang dituju adalah 4. Itulah gagasan Limit: bukan apa yang ada di titik c, tapi ke mana arah mendekat dari kiri & kanan!',
      promptQuestion: 'Apakah sebuah fungsi harus terdefinisi di titik x = c supaya limitnya ada?',
    },
    {
      id: 'm07l1-concept',
      kind: 'concept',
      title: 'Syarat Limit Ada: Kiri & Kanan Harus Sepakat',
      body: 'Limit di x → c hanya ada jika penelusuran dari kiri (x → c⁻) dan dari kanan (x → c⁺) mendarat di ketinggian L yang SAMA persis. Bila satu dari kiri menuju 3 dan dari kanan melompat ke 5, limit di x = 2 TIDAK ADA!',
      latex: '\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L',
      points: [
        { term: 'Langkah paling awal hitung limit', desc: 'Coba substitusi langsung x = c. Jika hasilnya angka biasa (bukan 0/0), langsung selesai!' },
        { term: 'Lubang pada grafik (0/0)', desc: 'Fungsi boleh kosong f(c) tidak ada, namun limitnya tetap ada.' },
      ],
    },
    {
      id: 'm07l1-viz',
      kind: 'viz',
      title: 'Lab Limit: Dekati Titik Lubang dari Kiri & Kanan',
      mission: 'Geser penanda mendekati x = c dari sisi kiri dan kanan untuk melihat nilai y mendekati ketinggian lubang.',
      vizType: 'math_limit',
    },
    { id: 'm07l1-q1', kind: 'question', questionId: 'qm-07-2' },
    { id: 'm07l1-q2', kind: 'question', questionId: 'qm-07-5' },
  ],

  'math-07-l2': [
    {
      id: 'm07l2-hook',
      kind: 'hook',
      title: 'Ketemu 0/0? Itu Sinyal "Ada Faktor Pembatal Tersembunyi!"',
      story:
        'Bentuk 0/0 bukan berarti jawabannya 0, dan bukan berarti tak terdefinisi! Di Matematika, munculnya 0/0 saat substitusi x = c berarti pembilang dan penyebut diam-diam sama-sama menyimpan faktor pembuat nol (x − c) yang menunggu untuk difaktorkan dan dicoret.',
      promptQuestion: 'Lalu bagaimana kalau bentuknya mengandung akar sehingga tidak bisa langsung difaktorkan?',
    },
    {
      id: 'm07l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Menyelesaikan Bentuk Tak Tentu 0/0 & x → ∞',
      problem: 'Latih urutan strategi menangani bentuk 0/0 pada pecahan polinomial.',
      givenExpression: '\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x - 2}',
      stages: [
        {
          prompt: 'Saat x = 2 disubstitusi, hasilnya 0/0. Apa langkah berikutnya?',
          currentExpression: '\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x - 2}',
          options: [
            'Faktorkan pembilang supaya faktor (x − 2) muncul dan bisa dicoret',
            'Langsung tulis hasilnya 0 karena 0 dibagi berapa pun 0',
            'Simpulkan limit tidak ada karena penyebut jadi 0',
          ],
          correctIndex: 0,
          resultingExpression: '\\lim_{x \\to 2} \\frac{(x - 2)(x - 3)}{x - 2}',
          feedbackCorrect: 'Tepat! Karena x mendekati 2 (bukan tepat sama dengan 2), (x − 2) ≠ 0 dan sah dicoret.',
          feedbackWrong: 'Hati-hati! 0/0 adalah bentuk tak tentu — harus dibersihkan faktor pembuat nolnya dulu.',
        },
        {
          prompt: 'Setelah (x − 2) dicoret, substitusikan kembali x = 2:',
          currentExpression: '\\lim_{x \\to 2} (x - 3)',
          options: [
            '2 − 3 = −1',
            '2 + 3 = 5',
            '0',
          ],
          correctIndex: 0,
          resultingExpression: '-1',
          feedbackCorrect: 'Benar sekali! Lubangnya berada di ketinggian y = −1.',
          feedbackWrong: 'Substitusikan x = 2 ke bentuk yang tersisa (x − 3).',
        },
      ],
      finalResult: '\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x - 2} = -1',
      boundaryTip: 'Untuk x → ∞ pecahan polinomial, cukup bandingkan pangkat tertinggi: jika derajat pembilang = penyebut, hasilnya rasio koefisien pangkat tertinggi!',
    },
    {
      id: 'm07l2-viz',
      kind: 'viz',
      title: 'Amati Penghapusan Faktor (x − c) di Lab Limit',
      mission: 'Perhatikan bagaimana bentuk faktorisasi menutup lubang di grafik dan menuju satu angka pasti.',
      vizType: 'math_limit',
    },
    { id: 'm07l2-q1', kind: 'question', questionId: 'q-math-07-a' },
    { id: 'm07l2-q2', kind: 'question', questionId: 'qm-07-3' },
    { id: 'm07l2-q3', kind: 'question', questionId: 'qm-07-4' },
  ],

  'math-07-l3': [
    {
      id: 'm07l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Limit: Kali Sekawan Akar & 3 Syarat Kontinu',
      story:
        'Bentuk (√x − 2)/(x − 4) muncul sangat sering di soal Preliminary. Kuncinya cuma dua: kali sekawan (√x + 2)/(√x + 2) ATAU anggap (x − 4) sebagai selisih kuadrat (√x − 2)(√x + 2)!',
      promptQuestion: 'Siap memastikan ketiga syarat kekontinuan dan limit akar?',
    },
    {
      id: 'm07l3-trap',
      kind: 'trap',
      title: 'Limit Ada ≠ Fungsi Pasti Kontinu!',
      myth: 'Kalau lim(x→c) f(x) ada nilainya, berarti f(x) otomatis kontinu di x = c.',
      fact: 'Kontinu di x = c butuh TIGA syarat serentak: (1) f(c) ada, (2) limit kiri = limit kanan ada, dan (3) nilai limitnya sama persis dengan f(c) (lubang harus terisi di ketinggian yang sama!).',
      quickExample: 'lim(x→4) (√x − 2)/(x − 4) = lim 1/(√x + 2) = 1/4 = 0,25.',
    },
    { id: 'm07l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Limit & Kekontinuan' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 8. SUKU BANYAK / POLINOMIAL (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'math-08-l1': [
    {
      id: 'm08l1-hook',
      kind: 'hook',
      title: 'Kenali Pangkat Tertinggi Sebelum Menghitung Apa Pun',
      story:
        'Polinomial seperti (2x³ + x)(x² − 5) tampak panjang kalau dikalikan semua suku. Padahal untuk mencari DERAJATnya atau nilai P(1), kita tidak perlu bongkar semua! Untuk derajat cukup kalikan suku pangkat tertinggi (x³ · x² = x⁵), dan untuk P(1) cukup jumlahkan semua koefisiennya!',
      promptQuestion: 'Kenapa P(1) selalu sama dengan jumlah seluruh koefisien polinomial?',
    },
    {
      id: 'm08l1-concept',
      kind: 'concept',
      title: 'Anatomi Polinomial & Trik Nilai Khusus',
      body: 'Bentuk umum polinomial berderajat n berisi kombinasi pangkat bulat non-negatif dari x. Saat n dikalikan dengan polinomial berderajat m, derajat hasilnya dijumlahkan (n + m).',
      latex: 'P(x) = a_n x^n + a_{n-1} x^{n-1} + \\dots + a_1 x + a_0, \\quad (a_n \\ne 0)',
      points: [
        { term: 'Trik P(1) & P(0)', desc: 'P(0) langsung sama dengan suku konstanta a₀, sedangkan P(1) sama dengan jumlah seluruh koefisien.' },
        { term: 'Syarat bukan polinomial', desc: 'Pangkat pecahan (√x) atau negatif (1/x) BUKAN suku banyak.' },
      ],
    },
    {
      id: 'm08l1-viz',
      kind: 'viz',
      title: 'Lab Polinomial: Cek Bentuk Kurva & Sisa Horner',
      mission: 'Ubah koefisien suku banyak dan perhatikan bagaimana suku pangkat tertinggi mendominasi ujung kiri dan kanan grafik.',
      vizType: 'math_poly',
    },
    { id: 'm08l1-q1', kind: 'question', questionId: 'qm-08-2' },
    { id: 'm08l1-q2', kind: 'question', questionId: 'qm-08-3' },
  ],

  'math-08-l2': [
    {
      id: 'm08l2-hook',
      kind: 'hook',
      title: 'Cari Sisa Pembagian Panjang Tanpa Membagi Bersusun!',
      story:
        'Membagi x³ − 2x² + 4x − 1 dengan (x − 2) pakai pembagian bersusun memakan satu halaman kertas. Teorema Sisa memotong jalan itu jadi satu baris: sisa pembagian oleh (x − k) selalu persis sama dengan nilai P(k)!',
      promptQuestion: 'Lalu kalau sisa pembagiannya tepat 0, artinya apa?',
    },
    {
      id: 'm08l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Teorema Sisa & Faktor dengan Skema Horner',
      problem: 'Gunakan k pembuat nol pembagi untuk mencari sisa P(x) atau nilai parameter k.',
      givenExpression: 'P(x) = x^3 - 2x^2 + 4x - 1 \\div (x - 2)',
      stages: [
        {
          prompt: 'Tentukan nilai k penguji untuk pembagi (x − 2):',
          currentExpression: 'x - 2 = 0',
          options: [
            'k = +2',
            'k = −2',
            'k = 1/2',
          ],
          correctIndex: 0,
          resultingExpression: '\\text{Sisa } = P(2)',
          feedbackCorrect: 'Tepat! Pembuat nol dari (x − 2) adalah x = 2.',
          feedbackWrong: 'Hati-hati tanda! Selalu samakan pembagi dengan nol: x − 2 = 0 → x = +2.',
        },
        {
          prompt: 'Hitung nilai P(2) (atau jalankan baris koefisien Horner [1, −2, 4, −1] dengan k = 2):',
          currentExpression: 'P(2) = 2^3 - 2(2)^2 + 4(2) - 1',
          options: [
            '8 − 8 + 8 − 1 = 7',
            '8 − 8 − 8 − 1 = −9',
            '8 + 8 + 8 − 1 = 23',
          ],
          correctIndex: 0,
          resultingExpression: '\\text{Sisa} = 7',
          feedbackCorrect: 'Benar! Kalau pembaginya (x − k) menghasilkan sisa 0, barulah ia disebut FAKTOR.',
          feedbackWrong: 'Cek tanda di suku ketiga: +4(2) = +8, bukan −8.',
        },
      ],
      finalResult: 'P(k) = \\text{Sisa}; \\quad P(k) = 0 \\iff (x - k) \\text{ adalah faktor}',
      boundaryTip: 'Di Skema Horner, kalau ada pangkat yang lompat (misal dari x³ langsung ke x tanpa x²), WAJIB tulis koefisien 0 untuk x²!',
    },
    {
      id: 'm08l2-viz',
      kind: 'viz',
      title: 'Lab Horner & Akar Polinomial',
      mission: 'Geser pembagi k pada Visual Lab hingga sisa = 0 dan amati titik potong sumbu-x.',
      vizType: 'math_poly',
    },
    { id: 'm08l2-q1', kind: 'question', questionId: 'q-math-08-a' },
    { id: 'm08l2-q2', kind: 'question', questionId: 'qm-08-4' },
    { id: 'm08l2-q3', kind: 'question', questionId: 'qm-08-5' },
  ],

  'math-08-l3': [
    {
      id: 'm08l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Polinomial: Vieta Kubik & Pembagi Kuadrat S(x) = px + q',
      story:
        'Untuk pembagi kuadrat seperti (x − 1)(x − 2), sisanya bisa berupa garis miring px + q (berderajat paling tinggi 1 di bawah pembagi). Cukup bentuk dua persamaan dari S(1) = P(1) dan S(2) = P(2)!',
      promptQuestion: 'Ingat juga tanda selang-seling Vieta kubik: −b/a, +c/a, −d/a?',
    },
    {
      id: 'm08l3-trap',
      kind: 'trap',
      title: 'Jebakan Tanda Vieta Kubik ax³ + bx² + cx + d = 0',
      myth: 'Hasil kali ketiga akar x₁·x₂·x₃ = d/a.',
      fact: 'Polanya selalu bergantian tanda: x₁ + x₂ + x₃ = −b/a, pasangan dua = +c/a, dan kali ketiga akar x₁·x₂·x₃ = −d/a (pakai MINUS!).',
      quickExample: 'Pada x³ − 4x² + x + 6 = 0, nilai x₁·x₂·x₃ = −6/1 = −6.',
    },
    { id: 'm08l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Suku Banyak (Polinomial)' },
  ],
};
