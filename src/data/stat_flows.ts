import type { LessonStep } from '../types/academy';

/**
 * Handcrafted data-literacy & statistical reasoning flows for Statistics World (6 topics, 24 lessons).
 * Philosophy: "Baca Sifat Data → Pilih Alat/Distribusi yang Sah → Hitung & Cek Bias"
 * Tailored for SMA grade 11 learners preparing for IE ITS 22nd 2027.
 */
export const STAT_FLOW_MAP: Record<string, LessonStep[]> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. PENGANTAR STATISTIKA (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'stat-01-l1': [
    {
      id: 's01l1-hook',
      kind: 'hook',
      title: 'Angka 1,2% di Laporan Pabrik vs Ilmu Merancang Kendali Mutu',
      story:
        'Saat memeriksa 500 botol susu, supervisor mencatat tingkat cacat 1,2%. Banyak orang mengira angka "1,2%" itulah statistika. Padahal, 1,2% adalah STATISTIK (angka ringkasan sampel), sedangkan STATISTIKA adalah seluruh metode ilmiah dari cara mengambil 500 botol secara acak sampai memutuskan apakah mesin perlu disetel ulang.',
      highlights: [
        { label: 'Statistik', value: 'Angka ringkasan', note: 'Misal p̂ = 1,2% atau rata-rata x̄ = 84,5' },
        { label: 'Statistika', value: 'Ilmu & metodologi', note: 'Dari desain sampling → keputusan dalam ketidakpastian' },
      ],
      promptQuestion: 'Di Teknik Industri, keputusan apa yang paling bergantung pada statistika?',
    },
    {
      id: 's01l1-detective',
      kind: 'data_detective',
      title: 'Detektif Data: Bedakan Statistik, Statistika & Fungsi Industri',
      scenario:
        'Pabrik minuman mencatat rata-rata isi bersih 250 sampel harian adalah 249,4 mL dengan standar deviasi 0,8 mL, lalu memakai peta kendali SQC untuk menghentikan mesin bila bergeser melebihi batas kontrol.',
      dataSnapshot: [
        { label: 'Ukuran Sampel', value: 'n = 250 botol' },
        { label: 'Rata-rata Sampel', value: 'x̄ = 249,4 mL' },
        { label: 'Metode Kontrol', value: 'Peta Kendali SQC' },
      ],
      question: 'Dari laporan di atas, mana pernyataan yang paling akurat membedakan statistik dan statistika?',
      options: [
        'Nilai 249,4 mL dan 0,8 mL adalah statistik sampel; perancangan sampling + peta kendali SQC adalah proses statistika',
        'Keduanya sama-sama disebut statistika deskriptif tanpa perbedaan istilah',
        'Peta kendali SQC adalah statistik karena menghasilkan grafik angka',
      ],
      correctIndex: 0,
      diagnosis:
        'Statistik (tanpa "-a") merujuk pada nilai numerik ringkasan sampel (x̄, s, p̂). Statistika mencakup seluruh disiplin: perencanaan studi, pengambilan sampel, peringkasan data, hingga inferensi keputusan di lantai produksi (SQC, Demand Forecasting, dan Design of Experiments).',
      ruleOrFormula: '\\hat{p} = \\frac{x_{\\text{cacat}}}{n} \\;(\\text{Statistik Sampel})',
      biasWatch: 'Tiga ciri ilmu statistika: bekerja dengan angka, bersifat objektif sesuai fakta data, dan berlaku universal di lintas disiplin.',
    },
    {
      id: 's01l1-viz',
      kind: 'viz',
      title: 'Workbench Statistika: Kenali Ringkasan Sampel & Grafik',
      mission: 'Eksplorasi perbedaan ringkasan statistik sampel dengan penyajian visual di panel pengantar.',
      vizType: 'stat_intro',
      vizMode: 'charts',
    },
    { id: 's01l1-q1', kind: 'question', questionId: 'qs-01-1' },
    { id: 's01l1-q2', kind: 'question', questionId: 'qs-01-2' },
  ],

  'stat-01-l2': [
    {
      id: 's01l2-hook',
      kind: 'hook',
      title: 'Mengapa Batang Histogram Harus Saling Menempel Tanpa Celah?',
      story:
        'Pernah melihat grafik batang yang saling menempel rapat vs grafik batang yang renggang berjarak? Itu bukan soal selera estetika! Histogram menempel tanpa celah karena sumbu datarnya adalah bilangan KONTINU (berat 196–198 g langsung bersambung ke 198–200 g), berbeda dari Bar Chart kategori yang terpisah!',
      promptQuestion: 'Lalu kapan wajib memakai Pie Chart (360°) atau Line Chart?',
    },
    {
      id: 's01l2-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Pilih Grafik Deskriptif yang Sah untuk Datamu',
      prompt: 'Pasangkan skenario data pabrik dengan jenis visualisasi deskriptif yang tepat!',
      buckets: [
        { id: 'hist', label: 'Histogram (Kontinu)', hint: 'Batang berimpit per kelas interval' },
        { id: 'pie', label: 'Pie Chart (Proporsi)', hint: 'Juring θ = (f/n) × 360°' },
        { id: 'line', label: 'Line Chart (Tren Waktu)', hint: 'Urut periode / time-series' },
      ],
      items: [
        { text: 'Sebaran berat bersih 100 kemasan gula dalam interval 196–206 gram', bucketId: 'hist', why: 'Berat bersifat kuantitatif kontinu sehingga batas atas satu kelas langsung menyambung ke kelas berikutnya.' },
        { text: 'Pangsa jenis cacat pada 200 sekrup: goresan 45%, penyok 35%, pudar 20%', bucketId: 'pie', why: 'Kategori saling lepas yang totalnya 100% (360°) sangat jelas ditunjukkan sudut juring Pie Chart.' },
        { text: 'Fluktuasi output unit produksi per bulan dari Januari hingga Desember', bucketId: 'line', why: 'Garis menghubungkan titik kronologis untuk menampakkan tren naik/turun atau pola musiman.' },
        { text: 'Waktu tunggu antrean pasien (dalam menit) dikelompokkan tiap 5 menit', bucketId: 'hist', why: 'Durasi waktu adalah data kontinu yang disajikan paling jujur lewat interval berimpit Histogram.' },
      ],
      takeaway: 'Histogram = sebaran interval kontinu · Pie Chart = bagian dari 100% · Line Chart = urutan waktu!',
    },
    {
      id: 's01l2-viz',
      kind: 'viz',
      title: 'Workbench Trio Grafik: Histogram, Pie Chart & Line Chart',
      mission: 'Bandingkan langsung tampilan Histogram berimpit, sudut juring Pie 360°, dan tren waktu Line Chart.',
      vizType: 'stat_intro',
      vizMode: 'charts',
    },
    { id: 's01l2-q1', kind: 'question', questionId: 'qs-01-3' },
    { id: 's01l2-q2', kind: 'question', questionId: 'qs-01-4' },
    { id: 's01l2-q3', kind: 'question', questionId: 'qs-01-5' },
    { id: 's01l2-q4', kind: 'question', questionId: 'qs-01-6' },
  ],

  'stat-01-l3': [
    {
      id: 's01l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Statistika Deskriptif vs Inferensial (Estimasi & Uji Hipotesis)',
      story:
        'Kalau kamu menghitung rata-rata nilai 30 siswa di kelasmu saja tanpa mengklaim seluruh sekolah, itu DESKRIPTIF. Begitu kamu mengambil 100 sampel kemasan lalu menyatakan "rata-rata seluruh produksi pabrik berada di antara 199,5 g sampai 200,5 g dengan keyakinan 95%", kamu melangkah masuk ke STATISTIKA INFERENSIAL!',
      promptQuestion: 'Apa beda Estimasi dengan Uji Hipotesis sebelum menghadapi soal ujian topik 1?',
    },
    {
      id: 's01l3-compare',
      kind: 'compare',
      title: 'Dua Pilar Statistika Inferensial: Estimasi vs Uji Hipotesis',
      left: {
        title: 'Estimasi Parameter',
        subtitle: 'Belum punya angka klaim, ingin MENAKSIR',
        points: [
          'Estimasi titik: satu angka dugaan (x̄ atau p̂)',
          'Estimasi selang (CI): rentang nilai wajar populasi beserta tingkat keyakinan (misal 95%)',
        ],
        example: 'Menaksir rata-rata waktu siklus operator berada di selang [18,2 ; 21,4] detik.',
      },
      right: {
        title: 'Uji Hipotesis',
        subtitle: 'Sudah ada KLAIM spesifik yang ingin DIUJI',
        points: [
          'Merumuskan H₀ (klaim awal/status quo) vs H₁ (klaim tandingan)',
          'Menggunakan data sampel untuk memutuskan apakah H₀ ditolak atau gagal ditolak',
        ],
        example: 'Menguji klaim pemasok bahwa proporsi cacat mesin baru < 2%.',
      },
      ruleOfThumb: 'Menaksir nilai tak dikenal = Estimasi; Membuktikan klaim/standar tertentu = Uji Hipotesis.',
    },
    {
      id: 's01l3-viz',
      kind: 'viz',
      title: 'Lab Inferensi Populasi: Simulasi Sampel ke Estimasi & Uji Klaim',
      mission: 'Amati sebaran taksiran sampel ketika ukuran sampel n dinaikkan pada mode inferensial.',
      vizType: 'stat_intro',
      vizMode: 'inference',
    },
    { id: 's01l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Pengantar Statistika' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. TIPE DATA DAN SKALA PENGUKURAN (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'stat-02-l1': [
    {
      id: 's02l1-hook',
      kind: 'hook',
      title: 'Kode Pos "60111" Bentuknya Angka — Tapi Apakah Dia Data Kuantitatif?',
      story:
        'Ini jebakan nomor satu di soal pembuka Statistika! Nomor punggung atlet, NIK, dan kode pos 60111 ditulis memakai digit angka, tapi apakah 60111 + 10000 bermakna lebih besar? Tidak! Itu hanyalah label kategori (data KUALITATIF), bukan kuantitatif.',
      highlights: [
        { label: 'Diskrit (Counting)', value: 'Hasil mencacah', note: '0, 1, 2, ... (jumlah cacat, mesin)' },
        { label: 'Kontinu (Measuring)', value: 'Hasil mengukur', note: 'Desimal tak hingga (suhu, berat, waktu)' },
      ],
      promptQuestion: 'Bagaimana cara cepat mengelompokkan data berdasarkan sifat, sumber perolehan, dan waktunya?',
    },
    {
      id: 's02l1-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Tiga Tinjauan Klasifikasi Data',
      prompt: 'Kelompokkan tiap contoh data ke sifat matematis & dimensi waktunya yang benar!',
      buckets: [
        { id: 'kual', label: 'Kualitatif (Kategori/Label)', hint: 'Tidak bermakna dijumlahkan' },
        { id: 'diskrit', label: 'Kuantitatif Diskrit', hint: 'Bilangan bulat hasil cacah' },
        { id: 'kontinu', label: 'Kuantitatif Kontinu', hint: 'Hasil ukur pada rentang real' },
      ],
      items: [
        { text: 'Nomor seri batch produksi (misal 202704) dan kode pos lokasi gudang', bucketId: 'kual', why: 'Meski berupa digit angka, nilainya murni label identifikasi—tidak bermakna secara aritmatika.' },
        { text: 'Banyaknya unit produk cacat yang ditemukan per shift kerja (0, 3, 7 unit)', bucketId: 'diskrit', why: 'Hasil mencacah/menghitung objek utuh sehingga bernilai bulat tak terpecah.' },
        { text: 'Suhu ruang oven pengering (142,6 °C) dan waktu siklus perakitan (18,35 detik)', bucketId: 'kontinu', why: 'Hasil pengukuran dengan alat ukur sehingga bisa bernilai pecahan hingga ketelitian alatnya.' },
        { text: 'Status kelulusan inspeksi QC ("Lulus" vs "Perlu Rework")', bucketId: 'kual', why: 'Berupa label atribut non-numerik.' },
      ],
      takeaway: 'Cek juga tinjauan waktu: Cross-Section (1 waktu, banyak objek) vs Time-Series (1 objek, banyak waktu) vs Panel (banyak objek × banyak waktu)!',
    },
    {
      id: 's02l1-viz',
      kind: 'viz',
      title: 'Matriks Klasifikasi Data: Sifat, Sumber & Dimensi Waktu',
      mission: 'Eksplorasi kombinasi 3 tinjauan data (Kuantitatif/Kualitatif × Primer/Sekunder × Cross-Section/Time-Series/Panel).',
      vizType: 'stat_data_scale',
      vizMode: 'matrix',
    },
    { id: 's02l1-q1', kind: 'question', questionId: 'qs-02-1' },
    { id: 's02l1-q2', kind: 'question', questionId: 'qs-02-2' },
    { id: 's02l1-q3', kind: 'question', questionId: 'qs-02-3' },
  ],

  'stat-02-l2': [
    {
      id: 's02l2-hook',
      kind: 'hook',
      title: 'Kenapa Suhu 40 °C Tidak "Dua Kali Lebih Panas" dari 20 °C?',
      story:
        'Skala Celsius punya titik 0 °C yang SEWENANG-WENANG (titik beku air, bukan hilangnya energi panas mutlak!). Karena 0-nya bukan nol mutlak, 40 °C ≠ 2 × 20 °C—Celsius cuma punya selisih tetap (skala INTERVAL). Sebaliknya, massa 40 kg vs 20 kg punya 0 kg sebagai ketiadaan massa (skala RASIO), sehingga 40 kg benar-benar 2 kali lebih berat!',
      promptQuestion: 'Bagaimana hierarki lengkap 4 skala: Nominal → Ordinal → Interval → Rasio?',
    },
    {
      id: 's02l2-detective',
      kind: 'data_detective',
      title: 'Detektif Data: Uji Skala Pengukuran dengan Tes "Nol Mutlak & Jarak"',
      scenario:
        'Seorang analis industri mencatat 4 variabel: (1) Shift kerja Pagi/Siang/Malam, (2) Tingkat kepuasan kerja skala 1–5 (Sangat Tidak Puas s.d. Sangat Puas), (3) Suhu mesin dalam °C, dan (4) Waktu henti mesin dalam menit.',
      question: 'Mengapa menghitung "selisih" antara skor kepuasan 4 dan 2 (skala Ordinal) berbeda status matematisnya dengan selisih antara 40 °C dan 20 °C (skala Interval)?',
      options: [
        'Skala Ordinal hanya menjamin URUTAN peringkat tanpa jarak yang seragam, sedangkan Interval punya jarak seragam namun tanpa nol mutlak',
        'Skala Ordinal selalu berbentuk angka bulat sedangkan Interval berbentuk desimal',
        'Skala Interval sudah boleh dibandingkan rasio lipat gandanya (40 °C = 2× lebih panas)',
      ],
      correctIndex: 0,
      diagnosis:
        'Hierarki 4 skala bertambah kekuatannya satu per satu:\n• Nominal: hanya membedakan label (Shift Pagi/Siang).\n• Ordinal: label + urutan (peringkat 1, 2, 3 atau Likert), tapi jarak antar peringkat belum tentu sama.\n• Interval: urutan + jarak seragam, tapi 0 bukan ketiadaan nilai (suhu °C, tahun kalender, skor IQ).\n• Rasio: punya nol mutlak sejati (berat, panjang, waktu durasi, rupiah, Kelvin), sehingga rasio kelipatan sah!',
      biasWatch: 'Skala Likert (1 = Sangat Tidak Setuju ... 5 = Sangat Setuju) secara murni adalah ORDINAL; tidak sah mengklaim skor 4 berarti "dua kali lipat" puas dibanding skor 2.',
    },
    {
      id: 's02l2-viz',
      kind: 'viz',
      title: 'Lab Skala Pengukuran: Tes Operasi yang Sah per Skala',
      mission: 'Klik tiap skala (Nominal, Ordinal, Interval, Rasio) untuk melihat operasi matematika mana yang legal vs terlarang.',
      vizType: 'stat_data_scale',
      vizMode: 'scale_rules',
    },
    { id: 's02l2-q1', kind: 'question', questionId: 'qs-02-4' },
    { id: 's02l2-q2', kind: 'question', questionId: 'qs-02-5' },
    { id: 's02l2-q3', kind: 'question', questionId: 'qs-02-6' },
    { id: 's02l2-q4', kind: 'question', questionId: 'qs-02-7' },
  ],

  'stat-02-l3': [
    {
      id: 's02l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Diagnosis Kesesuaian Metode Statistik & Checkpoint Tipe Data',
      story:
        'Mengambil rata-rata (Mean) dari kode wilayah "1 = Jawa, 2 = Sumatra, 3 = Kalimantan" lalu menyimpulkan rata-ratanya "1,8" adalah dosa besar statistika karena kode wilayah adalah data NOMINAL! Untuk Nominal, ukuran pemusatan yang sah hanyalah MODUS.',
      promptQuestion: 'Siap memastikan skala mana yang boleh pakai Modus, Median, Mean, hingga Standar Deviasi?',
    },
    {
      id: 's02l3-trap',
      kind: 'trap',
      title: 'Jangan Menghitung Rata-Rata (Mean) pada Skala Nominal atau Ordinal!',
      myth: 'Selama data di Excel sudah dikodekan menjadi angka (1, 2, 3), berarti boleh dihitung rata-rata dan standar deviasinya.',
      fact: 'Nominal hanya sah memakai MODUS & persentase frekuensi; Ordinal paling tinggi boleh memakai MEDIAN & persentil/kuartil; barulah Interval dan Rasio sah dihitung MEAN serta standar deviasinya!',
      quickExample: 'Rata-rata dari kode jenis kelamin (0 & 1) boleh menjadi proporsi kategori "1", bukan nilai tengah biologis.',
    },
    {
      id: 's02l3-viz',
      kind: 'viz',
      title: 'Diagnostik Skala ke Metode Statistik',
      mission: 'Uji skenario pengukuran nyata sebelum menuntaskan 12 soal checkpoint topik 2.',
      vizType: 'stat_data_scale',
      vizMode: 'diagnostic',
    },
    { id: 's02l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Tipe Data & Skala Pengukuran' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. METODE SAMPLING (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'stat-03-l1': [
    {
      id: 's03l1-hook',
      kind: 'hook',
      title: 'Kenapa Tidak Sensus Semua Produk Saja? (Destructive Testing!)',
      story:
        'Kalau pabrik lampu menguji ketahanan setiap lampu sampai mati terbakar, lalu apa yang mau dijual ke pelanggan?! Itulah mengapa kita wajib memakai SAMPEL representatif: lebih hemat waktu, hemat biaya, dan wajib untuk uji destruktif.',
      promptQuestion: 'Apa beda cara kerja Simple Random Sampling (SRS) dan Systematic Sampling?',
    },
    {
      id: 's03l1-detective',
      kind: 'data_detective',
      title: 'Detektif Data: Simple Random vs Systematic Sampling di Lini Konveyor',
      scenario:
        'Dari 1.000 kotak komponen bernomor urut 001–1000 di jalur konveyor, QC ingin mengambil 50 sampel dengan interval k = 1000/50 = 20. Titik awal acak terpilih angka r = 7, lalu diambil unit ke-7, 27, 47, 67, ..., 987.',
      dataSnapshot: [
        { label: 'Populasi (N)', value: '1.000 unit' },
        { label: 'Sampel (n)', value: '50 unit' },
        { label: 'Interval (k)', value: 'Setiap ke-20' },
      ],
      question: 'Kapan metode Systematic Sampling di atas menjadi BERBAHAYA (bias parah)?',
      options: [
        'Bila kerusakan mesin berulang secara periodik tepat setiap kelipatan 20 unit (sinkron dengan interval k)',
        'Bila ukuran sampel n lebih kecil dari 10% populasi',
        'Systematic selalu menghasilkan bias meskipun data konveyor murni acak',
      ],
      correctIndex: 0,
      diagnosis:
        'Pada SRS, setiap unit dipilih independen lewat undian/bilangan acak. Pada Systematic Sampling (k = N/n, mulai dari r acak di [1..k]), pelaksanaannya jauh lebih praktis di konveyor pabrik—TETAPI bila proses punya siklus periodik kelipatan k (misal tiap cetakan ke-20 selalu aus), semua sampel bisa terambil cacat atau semuanya bagus!',
      ruleOrFormula: 'k = \\left\\lfloor \\frac{N}{n} \\right\\rfloor, \\qquad r \\in \\{1, 2, \\dots, k\\}',
      biasWatch: 'Syarat Probability Sampling: SETIAP elemen populasi punya peluang terpilih yang diketahui dan bukan nol (> 0).',
    },
    {
      id: 's03l1-viz',
      kind: 'viz',
      title: 'Simulator Probability Sampling: SRS vs Systematic',
      mission: 'Bandingkan titik terpilih SRS dan Systematic pada grid populasi, serta amati jebakan pola periodik.',
      vizType: 'stat_sampling',
      vizMode: 'probability',
    },
    { id: 's03l1-q1', kind: 'question', questionId: 'qs-03-1' },
    { id: 's03l1-q2', kind: 'question', questionId: 'qs-03-2' },
    { id: 's03l1-q3', kind: 'question', questionId: 'qs-03-3' },
  ],

  'stat-03-l2': [
    {
      id: 's03l2-hook',
      kind: 'hook',
      title: 'Stratified vs Cluster Sampling — Dua-duanya Pakai Kelompok, Tapi Terbalik Total!',
      story:
        'Ini pasangan konsep yang paling sering tertukar di soal UTBK maupun IE ITS! Baik Stratified maupun Cluster sama-sama membagi populasi menjadi kelompok-kelompok. Bedanya: di STRATIFIED, kamu ambil wakil dari SEMUA strata; di CLUSTER, kamu pilih BEBERAPA gugus saja lalu ambil seluruh isinya!',
      promptQuestion: 'Kapan populasi harus dibagi menjadi Strata homogen vs Cluster heterogen?',
    },
    {
      id: 's03l2-compare',
      kind: 'compare',
      title: 'Stratified Sampling vs Cluster Sampling',
      left: {
        title: 'Stratified Sampling (Strata)',
        subtitle: 'Dalam kelompok HOMOGEN, antar kelompok BERBEDA',
        points: [
          'Ambil sampel acak dari SETIAP strata (lapisan)',
          'Alokasi proporsional: n_h = (N_h / N) × n',
          'Tujuan: menjamin subkelompok kecil ikut terwakili akurat',
        ],
        example: 'Divisi Produksi (600), Gudang (300), QA (100) → ambil 10% dari MASING-MASING divisi.',
      },
      right: {
        title: 'Cluster Sampling (Gugus)',
        subtitle: 'Dalam kelompok HETEROGEN (miniatur populasi), antar gugus MIRIP',
        points: [
          'Pilih acak HANYA BEBERAPA cluster (gugus)',
          'Satu-stage: seluruh isi cluster terpilih diambil semua',
          'Tujuan: hemat biaya perjalanan/geografis saat daftar individu lengkap tidak ada',
        ],
        example: 'Dari 40 kecamatan di kota, pilih acak 5 kecamatan saja lalu survei warga di 5 kecamatan itu.',
      },
      ruleOfThumb: 'Stratified = Semua kelompok diambil sebagian; Cluster = Sebagian kelompok diambil seluruhnya.',
    },
    {
      id: 's03l2-viz',
      kind: 'viz',
      title: 'Kalkulator Alokasi Stratified Proporsional & Cluster',
      mission: 'Atur ukuran tiap strata untuk melihat pembagian n_h = (N_h/N)·n secara proporsional.',
      vizType: 'stat_sampling',
      vizMode: 'stratified_calc',
    },
    { id: 's03l2-q1', kind: 'question', questionId: 'qs-03-4' },
    { id: 's03l2-q2', kind: 'question', questionId: 'qs-03-5' },
    { id: 's03l2-q3', kind: 'question', questionId: 'qs-03-6' },
  ],

  'stat-03-l3': [
    {
      id: 's03l3-hook',
      kind: 'hook',
      title: 'Mengapa Menanyai Orang Lewat di Lobi Mal (Convenience) Tidak Bisa Mewakili Kota?',
      story:
        'Dalam Non-Probability Sampling, pemilihan sampel didasarkan pada pertimbangan peneliti atau kemudahan akses—bukan peluang acak. Metode ini sangat berguna untuk riset eksploratif atau populasi tersembunyi, tapi hati-hati: tidak sah digeneralisasi ke populasi dengan Margin of Error formal!',
      promptQuestion: 'Apa beda 5 teknik Non-Probability: Convenience, Purposive, Quota, Saturation (Sensus), dan Snowball?',
    },
    {
      id: 's03l3-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Lima Teknik Non-Probability Sampling',
      prompt: 'Cocokkan studi kasus di bawah ini dengan teknik Non-Probability yang tepat!',
      buckets: [
        { id: 'purp', label: 'Purposive / Judgmental', hint: 'Kriteria pakar tertentu' },
        { id: 'quota', label: 'Quota Sampling', hint: 'Penuhi jatah tiap kelompok tanpa acak' },
        { id: 'snow', label: 'Snowball Sampling', hint: 'Rujukan berantai populasi langka' },
        { id: 'conv', label: 'Convenience Sampling', hint: 'Siapa yang paling mudah dijangkau' },
      ],
      items: [
        { text: 'Mewawancarai khusus manajer pabrik yang minimal 10 tahun mengoperasikan ERP', bucketId: 'purp', why: 'Peneliti memilih responden secara sengaja berdasarkan kriteria keahlian spesifik (Purposive).' },
        { text: 'Target 50 pelanggan pria dan 50 wanita di depan gerbang toko sampai kuota penuh', bucketId: 'quota', why: 'Ada target jumlah per kategori seperti stratified, tapi pengambilannya tidak acak (Quota).' },
        { text: 'Mencari bengkel modifikasi ilegal yang sulit terdata lewat rekomendasi satu responden ke responden berikutnya', bucketId: 'snow', why: 'Populasi tersembunyi/langka direkrut secara berantai lewat jaringan rujukan (Snowball).' },
        { text: 'Membagikan kuesioner ke teman satu kelas atau pengunjung yang kebetulan lewat', bucketId: 'conv', why: 'Dipilih murni karena paling mudah, murah, dan cepat diakses (Convenience).' },
      ],
      takeaway: 'Satu lagi: Saturation Sampling (Sampling Jenuh) = seluruh populasi relatif kecil (< 30) dijadikan sampel semua!',
    },
    {
      id: 's03l3-viz',
      kind: 'viz',
      title: 'Eksplorasi Non-Probability & Risiko Bias Seleksi',
      mission: 'Bandingkan karakteristik lima teknik Non-Probability dan cek kapan masing-masing wajar dipakai.',
      vizType: 'stat_sampling',
      vizMode: 'non_prob',
    },
    { id: 's03l3-q1', kind: 'question', questionId: 'qs-03-7' },
    { id: 's03l3-q2', kind: 'question', questionId: 'qs-03-8' },
    { id: 's03l3-q3', kind: 'question', questionId: 'qs-03-9' },
  ],

  'stat-03-l4': [
    {
      id: 's03l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Empat Sumber Kesalahan Survei & Checkpoint Metode Sampling',
      story:
        'Survei dengan 10.000 responden pun bisa melenceng fatal kalau daftar teleponnya hanya memuat pemilik ponsel mahal (Undercoverage Bias) atau 80% undangan kuesioner diabaikan penerima (Non-Response Bias)! Mengerti 4 error survei wajib sebelum ujian topik 3.',
      promptQuestion: 'Apa beda Sampling Error yang alami vs 3 Non-Sampling Error (Undercoverage, Non-Response, Measurement)?',
    },
    {
      id: 's03l4-detective',
      kind: 'data_detective',
      title: 'Detektif Data: Audit Kesalahan Survei Kepuasan Karyawan',
      scenario:
        'HRD mengirim survei anonim lewat email kantor, tapi buruh lini produksi tidak memiliki akun email kantor sehingga tidak satu pun terdata. Selain itu, pertanyaan survei ditulis "Tidakkah Anda setuju kantin baru sangat bagus?".',
      question: 'Dua kesalahan survei apa yang paling menonjol dalam kasus HRD tersebut?',
      options: [
        'Undercoverage Bias (buruh pabrik hilang dari sampling frame email) dan Measurement/Leading Question Bias',
        'Hanya Sampling Error biasa yang otomatis sembuh kalau sampel ditambah',
        'Snowball Bias dan Systematic Periodicity',
      ],
      correctIndex: 0,
      diagnosis:
        'Buruh produksi tidak punya kesempatan terpilih karena frame email tidak mencakup mereka → Undercoverage (Coverage) Error. Ditambah kalimat pertanyaan yang menggiring jawaban ("Tidakkah Anda setuju... sangat bagus?") → Measurement / Response Bias.',
      biasWatch: 'Sampling Error hanyalah fluktuasi acak alami antar sampel (mengecil jika n diperbesar), sedangkan Non-Sampling Error (Undercoverage, Non-Response, Measurement) TIDAK hilang walau n diperbesar!',
    },
    {
      id: 's03l4-viz',
      kind: 'viz',
      title: 'Lab Audit Kesalahan Survei & Sampling Frame',
      mission: 'Simulasikan dampak sampling frame tak lengkap dan non-response pada akurasi taksiran.',
      vizType: 'stat_sampling',
      vizMode: 'survey_errors',
    },
    { id: 's03l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Metode Sampling & Bias Survei' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. PROPERTI DATA NUMERIK (5 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'stat-04-l1': [
    {
      id: 's04l1-hook',
      kind: 'hook',
      title: 'Satu Miliarder Masuk Ruang Kelas → Rata-Rata Gaji Kelas Meledak!',
      story:
        'Bayangkan 9 mahasiswa bergaji magang Rp3 juta, lalu 1 CEO bergaji Rp1 miliar ikut duduk di ruangan yang sama. Mean langsung melesat di atas Rp100 juta—angka yang tidak mewakili siapa pun! Sementara itu, MEDIAN (nilai tengah setelah diurutkan) tetap teguh di Rp3 juta.',
      promptQuestion: 'Kapan Mean, Median, atau Modus menjadi ukuran pemusatan paling jujur?',
    },
    {
      id: 's04l1-detective',
      kind: 'data_detective',
      title: 'Detektif Data: Pilih Pusat Data yang Tahan Outlier',
      scenario:
        'Data waktu tunggu panggilan CS (detik): [12, 14, 15, 16, 18, 20, 185]. Terdapat satu keluhan kompleks selama 185 detik.',
      dataSnapshot: [
        { label: 'Data terurut (n=7)', value: '12, 14, 15, 16, 18, 20, 185' },
        { label: 'Mean (x̄)', value: '40,0 dtk' },
        { label: 'Median (Q₂)', value: '16,0 dtk' },
      ],
      question: 'Mengapa Median = 16 detik lebih tepat melaporkan waktu layanan "tipikal" daripada Mean = 40 detik?',
      options: [
        'Median hanya bergantung pada urutan posisi tengah sehingga kebal (resisten) terhadap satu nilai ekstrem 185',
        'Mean tidak sah dihitung untuk data waktu dalam detik',
        'Median selalu lebih kecil daripada Mean pada setiap dataset apa pun',
      ],
      correctIndex: 0,
      diagnosis:
        'Mean menghitung jumlah seluruh nilai dibagi n, sehingga 1 outlier ekstrem langsung menyeret Mean ke arah ekor. Median hanya melihat peringkat tengah sehingga tetap stabil saat ada outlier atau distribusi menceng (skewed).',
      ruleOrFormula: '\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i, \\qquad \\text{Posisi } Q_2 = \\frac{n+1}{2}',
      biasWatch: 'Jika data berdistribusi simetris tanpa outlier, Mean justru unggul karena memakai informasi seluruh pengamatan.',
    },
    {
      id: 's04l1-viz',
      kind: 'viz',
      title: 'Lab Pemusatan Data: Tarik Outlier & Lihat Reaksi Mean vs Median',
      mission: 'Geser satu titik pengamatan jauh ke kanan dan amati seberapa cepat Mean terseret dibanding Median.',
      vizType: 'stat_properties',
      vizMode: 'central',
    },
    { id: 's04l1-q1', kind: 'question', questionId: 'qs-04-1' },
    { id: 's04l1-q2', kind: 'question', questionId: 'qs-04-2' },
    { id: 's04l1-q3', kind: 'question', questionId: 'qs-04-3' },
  ],

  'stat-04-l2': [
    {
      id: 's04l2-hook',
      kind: 'hook',
      title: 'Dua Mesin Sama-Sama Rata-Rata 100 mm — Tapi Satu Mesin Bikin Cacat Terus!',
      story:
        'Mesin A memotong batang antara 99,8–100,2 mm. Mesin B memotong antara 85–115 mm. Rata-rata keduanya sama persis 100 mm! Di industri, VARIASI (seberapa menyebar datanya) sama krusialnya dengan rata-rata—diukur lewat Range, IQR, Variansi, dan Standar Deviasi.',
      promptQuestion: 'Dan mengapa variansi sampel membagi dengan (n − 1), bukan N?',
    },
    {
      id: 's04l2-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Hitung: Kuartil Konvensi Guidebook & IQR',
      problem: 'Hitung Q₁, Q₃, dan Interquartile Range (IQR) untuk 7 data terurut: [4, 7, 9, 10, 14, 18, 22].',
      givenExpression: 'n = 7: \\quad [4,\\; 7,\\; 9,\\; 10,\\; 14,\\; 18,\\; 22]',
      stages: [
        {
          prompt: 'Gunakan rumus posisi kuartil i(n + 1)/4 untuk menemukan posisi Q₁ (i=1) dan Q₃ (i=3):',
          currentExpression: '\\text{pos}(Q_i) = \\frac{i(n + 1)}{4}, \\quad n = 7',
          options: [
            'pos(Q₁) = 1(8)/4 = 2 (data ke-2) dan pos(Q₃) = 3(8)/4 = 6 (data ke-6)',
            'pos(Q₁) = 7/4 = 1,75 dan pos(Q₃) = 21/4 = 5,25',
            'Q₁ = 4 dan Q₃ = 22',
          ],
          correctIndex: 0,
          resultingExpression: 'Q_1 = x_2 = 7, \\qquad Q_3 = x_6 = 18',
          feedbackCorrect: 'Persis! Dengan konvensi i(n+1)/4, untuk n = 7 diperoleh posisi tepat bulat ke-2 dan ke-6.',
          feedbackWrong: 'Jangan lupa menambahkan +1 pada n terlebih dahulu: (7 + 1)/4 = 2.',
        },
        {
          prompt: 'Hitung Interquartile Range (IQR = Q₃ − Q₁):',
          currentExpression: 'Q_1 = 7, \\qquad Q_3 = 18',
          options: [
            'IQR = 18 − 7 = 11',
            'IQR = 22 − 4 = 18',
            'IQR = (18 + 7)/2 = 12,5',
          ],
          correctIndex: 0,
          resultingExpression: '\\text{IQR} = Q_3 - Q_1 = 18 - 7 = 11',
          feedbackCorrect: 'Benar! IQR = 11 mengukur rentang 50% data bagian tengah yang tahan terhadap outlier.',
          feedbackWrong: '22 − 4 itu Range (jangkauan total), sedangkan IQR adalah Q₃ − Q₁.',
        },
      ],
      finalResult: 'Q_1 = 7,\\; Q_2 = 10,\\; Q_3 = 18 \\implies \\text{IQR} = 11',
      boundaryTip: 'Jika posisi kuartil pecahan (misal 2,25), lakukan interpolasi linear: x₂ + 0,25(x₃ − x₂). Untuk variansi sampel s², pembaginya selalu (n − 1) agar tidak underestimate variansi populasi σ²!',
    },
    {
      id: 's04l2-viz',
      kind: 'viz',
      title: 'Lab Penyebaran Data: Variansi Sampel (n−1) vs Populasi (N) & IQR',
      mission: 'Ubah simpangan titik dari rata-rata untuk membandingkan sensitivitas Range, IQR, dan Standar Deviasi s.',
      vizType: 'stat_properties',
      vizMode: 'spread',
    },
    { id: 's04l2-q1', kind: 'question', questionId: 'qs-04-4' },
    { id: 's04l2-q2', kind: 'question', questionId: 'qs-04-5' },
    { id: 's04l2-q3', kind: 'question', questionId: 'qs-04-6' },
  ],

  'stat-04-l3': [
    {
      id: 's04l3-hook',
      kind: 'hook',
      title: 'Aturan 68–95–99,7 & Cara Membaca Ekor Kemencengan (Skewness)',
      story:
        'Kalau distribusi data berbentuk lonceng simetris (Normal), hampir 100% (tepatnya 99,7%) pengamatan selalu berada dalam ±3 standar deviasi dari rata-rata! Sebaliknya, jika kurva punya ekor panjang ke kanan (Right-Skewed), posisi Mean > Median > Modus.',
      promptQuestion: 'Bagaimana menghafal urutan Mean, Median, Modus pada kurva menceng kiri vs kanan tanpa tertukar?',
    },
    {
      id: 's04l3-compare',
      kind: 'compare',
      title: 'Right-Skewed (Positif) vs Left-Skewed (Negatif)',
      left: {
        title: 'Menceng Kanan (Right-Skewed)',
        subtitle: 'Ekor panjang mengarah ke KANAN (+)',
        points: [
          'Outlier bernilai sangat BESAR menarik Mean ke kanan',
          'Urutan khas: Modus < Median < Mean',
          'Contoh nyata: distribusi pendapatan atau lama waktu gangguan',
        ],
      },
      right: {
        title: 'Menceng Kiri (Left-Skewed)',
        subtitle: 'Ekor panjang mengarah ke KIRI (−)',
        points: [
          'Outlier bernilai sangat KECIL menarik Mean ke kiri',
          'Urutan khas: Mean < Median < Modus',
          'Contoh nyata: nilai ujian mudah di mana hampir semua dapat tinggi',
        ],
      },
      ruleOfThumb: 'Mean selalu terseret menuju ARAH EKOR panjang; simetris artinya Mean = Median = Modus.',
    },
    {
      id: 's04l3-viz',
      kind: 'viz',
      title: 'Lab Bentuk Distribusi: Skewness & Empirical Rule 68–95–99,7%',
      mission: 'Geser kemencengan distribusi dan amati persentase area pada ±1σ, ±2σ, dan ±3σ.',
      vizType: 'stat_properties',
      vizMode: 'shape',
    },
    { id: 's04l3-q1', kind: 'question', questionId: 'qs-04-7' },
    { id: 's04l3-q2', kind: 'question', questionId: 'qs-04-8' },
  ],

  'stat-04-l4': [
    {
      id: 's04l4-hook',
      kind: 'hook',
      title: 'Dua Cara Resmi Mendeteksi Outlier: Z-Score (|z| > 3) & Pagar Box Plot',
      story:
        'Kapan suatu angka disebut "aneh/pencilan" (outlier) dan bukan sekadar variasi normal? Statistika memberi dua aturan objektif: untuk distribusi simetris cek apakah Z-score melewati ±3; sedangkan untuk distribusi bebas pakai pagar Box Plot Q₁ − 1,5·IQR dan Q₃ + 1,5·IQR!',
      promptQuestion: 'Bagaimana langkah cepat menghitung Pagar Dalam (1,5×IQR) dan Pagar Luar (3×IQR) di Box Plot?',
    },
    {
      id: 's04l4-example',
      kind: 'example_walk',
      title: 'Menentukan Pagar Outlier Box Plot & Z-Score',
      scenario: 'Diketahui Q₁ = 20, Q₃ = 40, dan terdapat pengamatan x = 75. Di lain sisi, sebuah distribusi punya μ = 50, σ = 8 dan x = 78.',
      formula: '\\text{Batas Bawah} = Q_1 - 1{,}5\\,\\text{IQR}, \\quad \\text{Batas Atas} = Q_3 + 1{,}5\\,\\text{IQR}, \\quad z = \\frac{x - \\mu}{\\sigma}',
      steps: [
        {
          label: 'Langkah 1: Hitung IQR dan Pagar Dalam (Inner Fence)',
          explanation: 'IQR = 40 − 20 = 20. Maka 1,5 × IQR = 30.',
          math: '\\text{Pagar Atas} = 40 + 30 = 70, \\qquad \\text{Pagar Luar} = 40 + 3(20) = 100',
        },
        {
          label: 'Langkah 2: Klasifikasikan x = 75',
          explanation: 'Karena 70 < 75 < 100, nilai 75 melewati pagar dalam tapi belum melewati pagar luar → Mild Outlier (pencilan ringan).',
        },
        {
          label: 'Langkah 3: Cek Z-score untuk x = 78 (μ = 50, σ = 8)',
          explanation: 'z = (78 − 50) / 8 = 28 / 8 = +3,5.',
          math: '|z| = 3{,}5 > 3 \\implies \\text{Outlier ekstrem}',
        },
      ],
      conclusion: 'x = 75 masuk kategori mild outlier pada box plot; x = 78 adalah outlier menurut kriteria |z| > 3.',
      tip: 'Ingat juga posisi whisker Box Plot: garis kumis berhenti di data nyata terakhir di dalam pagar, BUKAN digambar persis di angka pagarnya!',
    },
    {
      id: 's04l4-viz',
      kind: 'viz',
      title: 'Lab Box Plot & Pagar Outlier: Uji Data Ekstrem',
      mission: 'Tambahkan pengamatan ekstrem pada mode Box Plot dan lihat titik outlier muncul di luar pagar 1,5×IQR.',
      vizType: 'stat_properties',
      vizMode: 'boxplot',
    },
    { id: 's04l4-q1', kind: 'question', questionId: 'qs-04-9' },
    { id: 's04l4-q2', kind: 'question', questionId: 'qs-04-10' },
  ],

  'stat-04-l5': [
    {
      id: 's04l5-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Data Berkelompok (Interval Kelas) & Checkpoint Properti Numerik',
      story:
        'Bila data sudah diringkas dalam tabel distribusi frekuensi (misal 60–69, 70–79, 80–89), kita tidak lagi punya angka individu. Cara menghitung Mean memakai titik tengah kelas x_i, sedangkan Median dan Modus memakai tepi bawah L₀ (batas bawah − 0,5 untuk data bulat) dan panjang kelas c!',
      promptQuestion: 'Jangan lupa cek cara menghitung tepi bawah L₀ dan panjang kelas c sebelum ujian topik 4!',
    },
    {
      id: 's04l5-trap',
      kind: 'trap',
      title: 'Jebakan Tepi Bawah L₀ vs Batas Bawah pada Data Kelompok',
      myth: 'Untuk kelas 61–70, nilai L₀ pada rumus Median dan Modus data kelompok adalah 61, dan panjang kelasnya c = 70 − 61 = 9.',
      fact: 'KELIRU! Untuk kelas bilangan bulat 61–70, tepi bawahnya adalah L₀ = 61 − 0,5 = 60,5, dan panjang kelasnya c = 70,5 − 60,5 = 10 (cacah angka 61 s.d. 70 ada 10 bilangan!).',
      quickExample: 'Me = L₀ + c · ((n/2 − F_k) / f_m); Mo = L₀ + c · (d₁ / (d₁ + d₂)).',
    },
    {
      id: 's04l5-viz',
      kind: 'viz',
      title: 'Lab Statistik Data Kelompok: Titik Tengah, Median & Modus Kelas',
      mission: 'Inspeksi distribusi frekuensi berkelompok dan lokasi kelas median/modus sebelum checkpoint.',
      vizType: 'stat_properties',
      vizMode: 'grouped',
    },
    { id: 's04l5-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Properti Data Numerik' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 5. RUANG SAMPEL DAN PELUANG KEJADIAN MAJEMUK (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'stat-05-l1': [
    {
      id: 's05l1-hook',
      kind: 'hook',
      title: 'Memetakan Semua Kemungkinan Sebelum Menghitung Peluang',
      story:
        'Kesalahan terbesar saat menghitung peluang adalah langsung menebak pembilang tanpa tahu ruang sampel S-nya! Dua dadu dilempar punya 36 pasangan terurut, bukan 11 jumlah mata dadu! Empat alat visual—List, Diagram Pohon, Tabel 2D, dan Venn—memastikan tidak ada hasil yang terlewat atau terhitung ganda.',
      promptQuestion: 'Kapan ruang sampel disebut diskrit (terhitung) vs kontinu (tak terhitung)?',
    },
    {
      id: 's05l1-detective',
      kind: 'data_detective',
      title: 'Detektif Data: Pilih Visualisasi Ruang Sampel & Cek Ruang Kontinu',
      scenario:
        'Tim QC ingin mendaftar semua hasil dari (1) 3 kali inspeksi berurutan produk Lulus/Cacat, (2) jumlah skor lemparan 2 dadu, dan (3) berat aktual sachet kopi antara 9,8 g sampai 10,2 g.',
      question: 'Pernyataan mana yang benar tentang sifat ruang sampel dan alat bantu terbaiknya?',
      options: [
        '(1) dan (2) ruang sampel diskrit (bisa dihitung dengan Diagram Pohon & Tabel 2D); (3) ruang sampel kontinu berbentuk interval [9,8 ; 10,2]',
        'Ketiganya memiliki jumlah elemen terbatas yang bisa didaftar satu per satu',
        'Peluang berat sachet tepat sama dengan 10,0000... g pada ruang kontinu bernilai besar',
      ],
      correctIndex: 0,
      diagnosis:
        'Diagram Pohon unggul untuk kejadian bertahap (3 inspeksi → 2³ = 8 cabang); Tabel 2D rapi untuk kombinasi 2 faktor; Diagram Venn memetakan irisan himpunan. Untuk peubah kontinu seperti berat di [9,8 ; 10,2], jumlah titiknya tak hingga—peluang hanya bermakna dalam interval, bukan satu titik eksak (P(X = x) = 0).',
      ruleOrFormula: 'P(A) = \\frac{n(A)}{n(S)}, \\qquad 0 \\le P(A) \\le 1, \\qquad P(A^c) = 1 - P(A)',
      biasWatch: 'Waspadai dadu (1, 2) vs (2, 1) — pada ruang sampel terurut, keduanya adalah DUA kejadian berbeda!',
    },
    {
      id: 's05l1-viz',
      kind: 'viz',
      title: 'Lab Ruang Sampel: List, Pohon, Tabel 2D & Diagram Venn',
      mission: 'Ganti bentuk visualisasi ruang sampel untuk melihat bagaimana elemen S dan himpunan A tersusun.',
      vizType: 'stat_probability',
      vizMode: 'sample_space',
    },
    { id: 's05l1-q1', kind: 'question', questionId: 'qs-05-1' },
    { id: 's05l1-q2', kind: 'question', questionId: 'qs-05-2' },
    { id: 's05l1-q3', kind: 'question', questionId: 'qs-05-3' },
  ],

  'stat-05-l2': [
    {
      id: 's05l2-hook',
      kind: 'hook',
      title: 'Urutan Penting (Permutasi) vs Urutan Tidak Penting (Kombinasi)',
      story:
        'Memilih Ketua & Sekretaris dari 10 calon membuat posisi "Ani-Budi" berbeda dari "Budi-Ani" → PERMUTASI P(10,2) = 90. Sebaliknya, memilih 2 anggota tim proyek tanpa jabatan membuat "Ani-Budi" sama saja dengan "Budi-Ani" → KOMBINASI C(10,2) = 45!',
      promptQuestion: 'Dan ingatkah kamu variasi khusus Permutasi Unsur Sama serta Permutasi Siklik (n−1)! ?',
    },
    {
      id: 's05l2-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: 5 Kasus Permutasi vs 2 Kasus Kombinasi',
      prompt: 'Tentukan model pencacahan yang tepat sebelum menghitung angkanya!',
      buckets: [
        { id: 'perm', label: 'Permutasi (Urutan Penting)', hint: 'P(n,r), unsur sama, siklik (n−1)!' },
        { id: 'komb', label: 'Kombinasi (Urutan Bebas)', hint: 'C(n,r), atau C dengan pengulangan' },
      ],
      items: [
        { text: 'Banyaknya susunan huruf berbeda dari kata "STATISTIKA" (ada huruf berulang)', bucketId: 'perm', why: 'Urutan huruf membedakan kata, pakai Permutasi dengan Unsur Sama: n! / (n₁! n₂! ...).' },
        { text: 'Cara 6 manajer duduk melingkar mengelilingi meja rapat bundar', bucketId: 'perm', why: 'Posisi relatif melingkar tidak punya ujung awal → Permutasi Siklik (6 − 1)! = 5! = 120.' },
        { text: 'Memilih 3 komponen dari 12 kotak tanpa memedulikan kotak mana diambil duluan', bucketId: 'komb', why: 'Hanya keanggotaan himpunan yang penting → Kombinasi C(12, 3) = 220.' },
        { text: 'Memilih 5 minuman dari 3 varian rasa yang boleh dipilih berulang (Kombinasi Pengulangan)', bucketId: 'komb', why: 'Urutan beli tidak peduli dan stok boleh berulang → Stars & Bars: C(n + r − 1, r).' },
      ],
      takeaway: 'Cek dua pertanyaan wajib: (1) Urutan ngaruh? (2) Boleh diulang / ada unsur kembar?',
    },
    {
      id: 's05l2-viz',
      kind: 'viz',
      title: 'Lab Pencacahan: Aturan Perkalian, Permutasi & Kombinasi',
      mission: 'Ubah nilai n dan r untuk membandingkan pertumbuhan faktorial P(n,r) dibanding C(n,r).',
      vizType: 'stat_probability',
      vizMode: 'counting',
    },
    { id: 's05l2-q1', kind: 'question', questionId: 'qs-05-4' },
    { id: 's05l2-q2', kind: 'question', questionId: 'qs-05-5' },
    { id: 's05l2-q3', kind: 'question', questionId: 'qs-05-6' },
  ],

  'stat-05-l3': [
    {
      id: 's05l3-hook',
      kind: 'hook',
      title: 'Mengapa P(A ∪ B) Tidak Selalu P(A) + P(B)?',
      story:
        'Jika 60% mahasiswa suka kopi dan 50% suka teh, apakah 110% suka kopi atau teh?! Tentu bukan! Karena mereka yang suka KEDUANYA terhitung dua kali! Aturan aditif P(A ∪ B) = P(A) + P(B) − P(A ∩ B) membuang irisan ganda itu.',
      promptQuestion: 'Dan jika soal tidak memberi P(A ∩ B), bagaimana mencari rentang nilai minimum & maksimumnya (Batas Fréchet)?',
    },
    {
      id: 's05l3-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Aturan Aditif & Batas Fréchet P(A ∩ B)',
      problem: 'Diketahui P(A) = 0,7 dan P(B) = 0,6 tanpa info irisan. Tentukan rentang sah (Batas Fréchet) untuk P(A ∩ B)!',
      givenExpression: 'P(A) = 0{,}7, \\qquad P(B) = 0{,}6',
      stages: [
        {
          prompt: 'Berapa nilai MINIMUM P(A ∩ B) agar P(A ∪ B) tidak melampaui 1?',
          currentExpression: 'P(A \\cup B) = 0{,}7 + 0{,}6 - P(A \\cap B) \\le 1',
          options: [
            'P(A ∩ B)_min = max(0, 0,7 + 0,6 − 1) = 0,3',
            'P(A ∩ B)_min = 0 karena selalu bisa saling lepas',
            'P(A ∩ B)_min = 0,7 × 0,6 = 0,42',
          ],
          correctIndex: 0,
          resultingExpression: 'P(A \\cap B)_{\\min} = 0{,}3',
          feedbackCorrect: 'Tepat! Karena 0,7 + 0,6 = 1,3 melebihi 1, minimal harus ada irisan sebesar 0,3.',
          feedbackWrong: 'Jika irisannya 0, maka P(A ∪ B) = 1,3 — mustahil karena peluang maksimal 1!',
        },
        {
          prompt: 'Berapa nilai MAKSIMUM yang mungkin bagi P(A ∩ B)?',
          currentExpression: 'P(A \\cap B) \\le P(A) \\;\\text{dan}\\; P(A \\cap B) \\le P(B)',
          options: [
            'min(0,7 ; 0,6) = 0,6 (saat B seluruhnya berada di dalam A)',
            '0,7 (seluruh A masuk ke B)',
            '1,0',
          ],
          correctIndex: 0,
          resultingExpression: '0{,}3 \\le P(A \\cap B) \\le 0{,}6',
          feedbackCorrect: 'Mantap! Irisan tidak pernah lebih besar daripada himpunan yang lebih kecil.',
          feedbackWrong: 'Karena B hanya 0,6, bagian bersama A dan B mustahil melebihi 0,6.',
        },
      ],
      finalResult: '\\max(0, P(A)+P(B)-1) \\le P(A \\cap B) \\le \\min(P(A), P(B))',
      boundaryTip: 'Di tabel kontingensi, cek selalu apakah pembaginya total keseluruhan (peluang gabungan) atau hanya total 1 baris/kolom (peluang bersyarat)!',
    },
    {
      id: 's05l3-viz',
      kind: 'viz',
      title: 'Lab Tabel Kontingensi, Aditif & Batas Fréchet',
      mission: 'Ubah nilai P(A), P(B), dan irisan untuk melihat P(A ∪ B) serta batas Fréchet secara visual.',
      vizType: 'stat_probability',
      vizMode: 'additive',
    },
    { id: 's05l3-q1', kind: 'question', questionId: 'qs-05-7' },
    { id: 's05l3-q2', kind: 'question', questionId: 'qs-05-8' },
    { id: 's05l3-q3', kind: 'question', questionId: 'qs-05-9' },
  ],

  'stat-05-l4': [
    {
      id: 's05l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Peluang Bersyarat & Miskonsepsi "Independen = Mutually Exclusive"',
      story:
        'Kalau tahu sebuah produk berasal dari Shift Malam (kejadian B sudah terjadi), ruang sampel kita MENYEMPIT menjadi hanya Shift Malam! Inilah peluang bersyarat P(A|B) = P(A ∩ B)/P(B). Dan hati-hati: Independen dan Saling Lepas (Mutually Exclusive) adalah dua konsep yang hampir berlawanan!',
      promptQuestion: 'Mengapa dua kejadian berpeluang > 0 yang saling lepas justru PASTI saling bergantung (tidak independen)?',
    },
    {
      id: 's05l4-trap',
      kind: 'trap',
      title: 'Jebakan Besar: Independen ≠ Mutually Exclusive!',
      myth: 'Dua kejadian yang saling lepas (tidak punya irisan) berarti kedua kejadian itu independen karena tidak saling bercampur.',
      fact: 'JUSTU KEBALIKANNYA! Jika A dan B saling lepas (P(A ∩ B) = 0) dengan P(A) > 0 dan P(B) > 0, mengetahui A terjadi langsung memaksa P(B|A) = 0 ≠ P(B) — artinya sangat bergantung! Untuk INDEPENDEN sejati, wajib berlaku P(A ∩ B) = P(A)·P(B).',
      whyItMatters: 'Jangan pernah mengganti syarat independen dengan A ∩ B = ∅ pada soal peluang majemuk.',
      quickExample: 'Cek cepat independen: uji apakah P(A|B) tepat sama dengan P(A).',
    },
    {
      id: 's05l4-viz',
      kind: 'viz',
      title: 'Lab Peluang Bersyarat P(A|B) & Uji Independensi',
      mission: 'Perkecil ruang sampel ke kondisi B dan uji apakah P(A|B) = P(A) sebelum memulai checkpoint.',
      vizType: 'stat_probability',
      vizMode: 'conditional',
    },
    { id: 's05l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Ruang Sampel & Peluang Majemuk' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 6. DISTRIBUSI PROBABILITAS (5 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'stat-06-l1': [
    {
      id: 's06l1-hook',
      kind: 'hook',
      title: 'Dari 1 Uji Coba Bernoulli ke N Kali Uji Coba Binomial & Multinomial',
      story:
        'Setiap satu barang yang lewat sensor QC hanya punya 2 hasil: Cacat atau Baik (Bernoulli). Saat kita menguji n = 20 barang secara independen dengan peluang cacat tetap p dan menghitung "berapa kali sukses/cacat x", lahirlah Distribusi Binomial! Jika kategorinya > 2 (Baik, Rework, Scrap), namanya Multinomial.',
      promptQuestion: 'Empat syarat mutlak apa agar sebuah kasus sah dimodelkan Binomial?',
    },
    {
      id: 's06l1-detective',
      kind: 'data_detective',
      title: 'Detektif Data: Cek 4 Syarat Model Binomial (BINS)',
      scenario:
        'Dalam 1 lot berisi 12 komponen (3 cacat, 9 baik), inspektur mengambil 4 komponen satu per satu TANPA pengembalian lalu menghitung banyaknya komponen cacat yang terambil.',
      question: 'Bolehkah kasus ini langsung dihitung memakai rumus Binomial C(4,x) · (3/12)^x · (9/12)^(4−x)?',
      options: [
        'Tidak boleh! Tanpa pengembalian pada populasi kecil membuat p berubah-ubah tiap tarikan (tidak independen) → wajib Hipergeometrik',
        'Boleh, karena hasilnya tetap hanya Cacat atau Baik',
        'Harus memakai distribusi Poisson karena jumlahnya 4 komponen',
      ],
      correctIndex: 0,
      diagnosis:
        'Ingat checklist BINS untuk Binomial: (B) Binary — 2 hasil, (I) Independent — peluang p harus TETAP antar percobaan, (N) Number fixed — jumlah n tetap di muka, (S) Same probability p. Pengambilan tanpa pengembalian dari populasi kecil N = 12 merusak syarat I & S (peluang berubah dari 3/12 ke 2/11 atau 3/11), sehingga model eksaknya adalah HIPERGEOMETRIK!',
      ruleOrFormula: 'P(X=x) = \\binom{n}{x} p^x (1-p)^{n-x}, \\qquad \\mu = np, \\; \\sigma^2 = np(1-p)',
      biasWatch: 'Jika populasi N sangat besar dibanding sampel (n ≤ 5% N), Hipergeometrik boleh didekati dengan Binomial.',
    },
    {
      id: 's06l1-viz',
      kind: 'viz',
      title: 'Lab Distribusi Binomial: Geser n dan p, Amati Bentuk PMF',
      mission: 'Ubah jumlah percobaan n dan probabilitas p untuk melihat pergeseran rata-rata μ = np dan simetri histogram peluang.',
      vizType: 'stat_distribution',
      vizMode: 'binomial',
    },
    { id: 's06l1-q1', kind: 'question', questionId: 'qs-06-1' },
    { id: 's06l1-q2', kind: 'question', questionId: 'qs-06-2' },
    { id: 's06l1-q3', kind: 'question', questionId: 'qs-06-3' },
  ],

  'stat-06-l2': [
    {
      id: 's06l2-hook',
      kind: 'hook',
      title: 'Menghitung Jumlah Sukses (Binomial) vs Menunggu Sukses Pertama (Geometrik)!',
      story:
        'Pada Binomial, kita sudah mematok n = 10 kali uji lalu bertanya "berapa yang sukses?". Terkadang pertanyaan industri terbalik: kita tidak tahu kapan berhentinya, kita terus menguji sampai menemukan cacat PERTAMA (Geometrik) atau cacat KE-k (Binomial Negatif)!',
      promptQuestion: 'Bagaimana pohon keputusan membedakan Binomial, Geometrik, Binomial Negatif, dan Hipergeometrik?',
    },
    {
      id: 's06l2-sorter',
      kind: 'sorter',
      title: 'Pohon Keputusan Diskrit: Pilih Distribusi yang Tepat!',
      prompt: 'Pasangkan skenario soal industri dengan keluarga distribusi diskrit yang tepat!',
      buckets: [
        { id: 'geom', label: 'Geometrik (1st Success)', hint: 'Berapa percobaan sampai sukses ke-1?' },
        { id: 'negbin', label: 'Binomial Negatif (k-th)', hint: 'Berapa percobaan sampai sukses ke-k?' },
        { id: 'hyper', label: 'Hipergeometrik', hint: 'Tanpa pengembalian dari N kecil' },
      ],
      items: [
        { text: 'Peluang teknisi baru menemukan komponen cacat PERTAMA pada pengecekan ke-5 (p tetap = 0,1)', bucketId: 'geom', why: 'Hanya menunggu sukses ke-1 dengan p tetap → P(X=x) = (1−p)^(x−1) p.' },
        { text: 'Mesin bor terus menggali hingga menemukan sumur produktif KE-3 pada percobaan ke-8', bucketId: 'negbin', why: 'Menunggu sukses ke-k (k > 1) sehingga suku sukses terakhir pasti di percobaan ke-x → Binomial Negatif.' },
        { text: 'Dari kotak isi 20 baut (5 aus), diambil 4 baut sekaligus tanpa dikembalikan; cari peluang tepat 2 aus', bucketId: 'hyper', why: 'Populasi terbatas N = 20 dan diambil tanpa pengembalian → Hipergeometrik.' },
        { text: 'Rata-rata percobaan tunggu E[X] = 1/p hingga menemukan satu barang lulus seleksi', bucketId: 'geom', why: 'Nilai harapan waktu tunggu sukses pertama = 1/p adalah ciri khas Geometrik.' },
      ],
      takeaway: 'Binomial = fiks n, hitung sukses · Geometrik/NegBin = fiks k sukses, hitung percobaan x · Hipergeometrik = tanpa pengembalian!',
    },
    {
      id: 's06l2-viz',
      kind: 'viz',
      title: 'Lab Keluarga Diskrit: Geometrik, Binomial Negatif & Hipergeometrik',
      mission: 'Bandingkan kurva ekor Geometrik dengan Hipergeometrik pada mode keluarga diskrit.',
      vizType: 'stat_distribution',
      vizMode: 'discrete_family',
    },
    { id: 's06l2-q1', kind: 'question', questionId: 'qs-06-4' },
    { id: 's06l2-q2', kind: 'question', questionId: 'qs-06-5' },
    { id: 's06l2-q3', kind: 'question', questionId: 'qs-06-6' },
  ],

  'stat-06-l3': [
    {
      id: 's06l3-hook',
      kind: 'hook',
      title: 'Kejadian Langka per Jam, per Kilometer, atau per Meter Kain → Poisson!',
      story:
        'Kalau kedatangan pelanggan ke loket rata-rata 4 orang per jam, berapa nilai n (jumlah percobaan maksimalnya)? Tidak terdefinisi! Saat kita menghitung jumlah kejadian acak dalam SEGMEN waktu/ruang dengan laju rata-rata λ konstan, itulah wilayah Distribusi POISSON.',
      promptQuestion: 'Dan apa yang wajib dilakukan jika soal memberi rata-rata per JAM tapi bertanya peluang per 30 MENIT?',
    },
    {
      id: 's06l3-detective',
      kind: 'data_detective',
      title: 'Detektif Data: Skala Laju λ Poisson Sesuai Segmen Waktu/Luas',
      scenario:
        'Rata-rata ada 6 panggilan darurat masuk ke call center per JAM (λ = 6/jam). Seorang analis diminta menghitung peluang tepat 2 panggilan masuk dalam selang 20 MENIT.',
      dataSnapshot: [
        { label: 'Laju awal', value: 'λ = 6 / 60 mnt' },
        { label: 'Segmen tanya', value: '20 menit' },
        { label: 'Sifat khas Poisson', value: 'E[X] = Var(X) = λ' },
      ],
      question: 'Berapa nilai parameter λ yang sah dimasukkan ke rumus Poisson P(X = 2) = (e^(−λ) λ²) / 2! ?',
      options: [
        'Skalakan λ mengikuti panjang segmen: 20/60 × 6 = 2 panggilan per 20 menit',
        'Tetap pakai λ = 6 karena laju tidak boleh diubah',
        'Ubah menjadi λ = 18 karena 60 ÷ 20 = 3 dikali 6',
      ],
      correctIndex: 0,
      diagnosis:
        'Parameter λ = r·t adalah rata-rata kejadian DALAM SEGMEN YANG DITANYAKAN. Karena 20 menit = 1/3 jam, maka λ_baru = 6 × (1/3) = 2. Di Poisson berlaku sifat unik: rata-rata dan variansinya bernilai SAMA (μ = σ² = λ)!',
      ruleOrFormula: 'P(X=x) = \\frac{e^{-\\lambda} \\lambda^x}{x!}, \\qquad \\mu = \\sigma^2 = \\lambda',
      biasWatch: 'Jika soal menyebut "jumlah cacat per m²" atau "kedatangan per menit" tanpa batas atas n, itu sinyal kuat Poisson—bukan Binomial!',
    },
    {
      id: 's06l3-viz',
      kind: 'viz',
      title: 'Lab Poisson: Ubah Laju λ & Amati Sifat Mean = Variansi',
      mission: 'Geser λ dari kecil (menceng kanan tajam) ke besar (mendekati bentuk lonceng simetris).',
      vizType: 'stat_distribution',
      vizMode: 'poisson',
    },
    { id: 's06l3-q1', kind: 'question', questionId: 'qs-06-7' },
    { id: 's06l3-q2', kind: 'question', questionId: 'qs-06-8' },
  ],

  'stat-06-l4': [
    {
      id: 's06l4-hook',
      kind: 'hook',
      title: 'Standarisasi ke Kurva Normal Baku Z agar Semua Pengukuran Bisa Dibaca Tabel!',
      story:
        'Setiap variabel kontinu (tinggi, berat, diameter poros) punya μ dan σ berbeda-beda. Daripada mencetak jutaan tabel berbeda, Statistika menstandarkan SEMUA kurva Normal menjadi satu Kurva Normal Baku N(0, 1) lewat transformasi Z = (x − μ)/σ!',
      promptQuestion: 'Dan kapan kita memakai Uniform vs Eksponensial vs Normal?',
    },
    {
      id: 's06l4-stepper',
      kind: 'algebra_stepper',
      title: 'Langkah Aljabar: Standarisasi Normal Baku Z & Simetri P(Z > z)',
      problem: 'Diameter poros mesin berdistribusi Normal dengan μ = 50 mm dan σ = 2 mm. Tentukan nilai Z untuk batas 53 mm dan cara membaca P(X > 53) dari tabel kumulatif P(Z ≤ z)!',
      givenExpression: 'X \\sim N(\\mu = 50,\\; \\sigma^2 = 2^2), \\quad P(X > 53) = ?',
      stages: [
        {
          prompt: 'Ubah nilai x = 53 ke skor standar Z = (x − μ)/σ:',
          currentExpression: 'z = \\frac{x - \\mu}{\\sigma} = \\frac{53 - 50}{2}',
          options: [
            'z = +1,5 (berada 1,5 standar deviasi di kanan rata-rata)',
            'z = −1,5',
            'z = +0,75 karena dibagi σ² = 4',
          ],
          correctIndex: 0,
          resultingExpression: 'z = \\frac{3}{2} = +1{,}5',
          feedbackCorrect: 'Benar! Pembaginya selalu σ (simpangan baku), BUKAN variansi σ²!',
          feedbackWrong: 'Hati-hati: di penyebut memakai simpangan baku σ = 2, bukan variansi σ² = 4.',
        },
        {
          prompt: 'Jika Tabel Z memberi P(Z ≤ 1,5) = 0,9332, bagaimana menghitung P(Z > 1,5)?',
          currentExpression: 'P(Z \\le 1{,}5) = 0{,}9332',
          options: [
            '1 − 0,9332 = 0,0668 (komplemen luas di bawah kurva = 1)',
            'Langsung 0,9332',
            '0,9332 − 0,5 = 0,4332',
          ],
          correctIndex: 0,
          resultingExpression: 'P(X > 53) = P(Z > 1{,}5) = 1 - 0{,}9332 = 0{,}0668',
          feedbackCorrect: 'Tepat! Total luas di bawah kurva PDF = 1, sehingga ekor kanan selalu 1 − P(Z ≤ z).',
          feedbackWrong: 'Tabel Z standar biasanya mencatat luas dari −∞ sampai z (ekor kiri), jadi luas di kanan z = 1 − F(z).',
        },
      ],
      finalResult: 'P(X > 53) = 6{,}68\\%',
      boundaryTip: 'Ingat distribusi kontinu lain: Uniform (peluang rata di [a,b], PDF = 1/(b−a)), dan Eksponensial (waktu tunggu antar kejadian Poisson, punya sifat memoryless!).',
    },
    {
      id: 's06l4-viz',
      kind: 'viz',
      title: 'Lab Kurva Normal, Uniform & Eksponensial (Tabel Z Interaktif)',
      mission: 'Arsir area P(Z ≤ z) atau P(a ≤ X ≤ b) untuk memahami hubungan Z-score dengan luas di bawah kurva.',
      vizType: 'stat_distribution',
      vizMode: 'normal',
    },
    { id: 's06l4-q1', kind: 'question', questionId: 'qs-06-9' },
    { id: 's06l4-q2', kind: 'question', questionId: 'qs-06-10' },
  ],

  'stat-06-l5': [
    {
      id: 's06l5-hook',
      kind: 'hook',
      phaseLabel: 'Pengayaan & Pemanasan Ujian',
      title: 'Pengayaan Gamma, Beta, Weibull & Checkpoint Pemilihan Model',
      story:
        'Sebagai pengayaan teknik industri: Eksponensial mengukur waktu tunggu 1 kejadian, GAMMA memperluasnya untuk waktu tunggu k kejadian, BETA memodelkan proporsi acak pada selang ketat [0, 1], dan WEIBULL adalah standar industri memodelkan keandalan (reliability) komponen mesin!',
      promptQuestion: 'Siap menguji ketajamanmu memilih model diskrit maupun kontinu pada 12 soal ujian bertingkat?',
    },
    {
      id: 's06l5-compare',
      kind: 'compare',
      title: 'Ringkasan Pengayaan Kontinu: Gamma, Beta & Weibull',
      left: {
        title: 'Gamma & Weibull (Waktu / Reliabilitas)',
        subtitle: 'Rentang nilai x > 0',
        points: [
          'Gamma(α, β): waktu tunggu sampai kejadian Poisson ke-α (jika α=1 menjadi Eksponensial)',
          'Weibull(k, λ): memodelkan umur pakai mesin dengan laju gagal meningkat (k > 1), konstan (k = 1), atau menurun (k < 1)',
        ],
      },
      right: {
        title: 'Distribusi Beta (Proporsi pada [0, 1])',
        subtitle: 'Selang terbatas tepat 0 ≤ x ≤ 1',
        points: [
          'Memodelkan peubah acak berbentuk persentase/proporsi (misal persentase cacat batch atau estimasi PERT proyek)',
          'Bentuknya sangat fleksibel dikendalikan dua parameter bentuk α dan β',
        ],
      },
      ruleOfThumb: 'Di [0, 1] pakai Beta; waktu tunggu ke-α pakai Gamma; laju kegagalan/keandalan mesin pakai Weibull.',
    },
    {
      id: 's06l5-viz',
      kind: 'viz',
      title: 'Lab Pengayaan Distribusi Kontinu (Gamma, Beta, Weibull)',
      mission: 'Amati perubahan kurva bentuk pada distribusi Beta dan Weibull sebelum menuntaskan checkpoint akhir Statistika.',
      vizType: 'stat_distribution',
      vizMode: 'continuous_enrichment',
    },
    { id: 's06l5-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Distribusi Probabilitas' },
  ],
};
