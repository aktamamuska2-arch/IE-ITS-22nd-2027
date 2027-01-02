import type { LessonStep } from '../types/academy';

/**
 * Handcrafted IPA inquiry lesson flows for Physics World Topics 1–5 (19 lessons).
 * Philosophy: "Fenomena Nyata → Prediksi & Pilih Hukum → Cek Rasio & Satuan SI"
 * Tailored for SMA grade 11 learners preparing for IE ITS 22nd 2027.
 */
export const PHYS_FLOWS_A: Record<string, LessonStep[]> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. KINEMATIKA (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-01-l1': [
    {
      id: 'p01l1-hook',
      kind: 'hook',
      title: 'Lari Mutar Lapangan 400 m — Kembali ke Start, Perpindahanmu Nol!',
      story:
        'Kalau kamu berlari mengelilingi lapangan stadion 1 putaran penuh (400 m) lalu berhenti persis di garis start, smartwatch mencatat JARAK tempuh 400 m, tapi Fisika mencatat PERPINDAHAN kamu tepat 0 meter! Dari grafik v(t), apakah kecepatan v(t) bisa membaca luas sekaligus kemiringan?',
      highlights: [
        { label: 'Gradien grafik v(t)', value: 'Percepatan a(t)', note: 'Kemiringan = dv/dt' },
        { label: 'Luas grafik v(t)', value: 'Perpindahan Δx', note: 'Luas di atas (+) dan bawah (−)' },
      ],
      promptQuestion: 'Kalau mobil direm sampai berhenti lalu mundur di grafik v(t), di mana letak kurvanya?',
    },
    {
      id: 'p01l1-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Membaca Grafik Kecepatan v(t)',
      phenomenon:
        'Sebuah robot troli bergerak lurus: 4 detik pertama kecepatannya naik dari 0 ke +8 m/s, lalu 2 detik berikutnya melambat hingga menyentuh 0 m/s, dan 2 detik terakhir kecepatannya menjadi negatif (−4 m/s).',
      question: 'Untuk mencari PERPINDAHAN total Δx selama 8 detik dari grafik v(t), bagaimana cara menghitung bagian yang di bawah sumbu t?',
      options: [
        'Luas di atas sumbu t dikurangi luas di bawah sumbu t',
        'Semua luas dijumlahkan positif semuanya',
        'Cukup baca nilai v di detik ke-8 saja',
      ],
      correctIndex: 0,
      mechanism:
        'Kecepatan negatif berarti robot berbalik arah mundur. Karena Δx = ∫ v(t) dt, luas di atas sumbu waktu adalah perpindahan maju (+), sedangkan luas di bawah sumbu waktu adalah perpindahan mundur (−)! (Kalau ditanya JARAK tempuh total, barulah kedua luas dijumlahkan positif).',
      scalingRule: '\\Delta x = \\int v(t)\\,dt = \\text{Luas}_{\\text{atas}} - \\text{Luas}_{\\text{bawah}}, \\qquad a(t) = \\frac{dv}{dt}',
      unitCheck: 'Luas = (m/s) × s = meter (m). Gradien = (m/s) ÷ s = m/s².',
    },
    {
      id: 'p01l1-viz',
      kind: 'viz',
      title: 'Lab Kinematika: Hubungan Grafik x(t), v(t) & a(t)',
      mission: 'Ubah kecepatan awal dan percepatan pada mode grafik, lalu amati gradien x(t) = v(t) dan luas v(t) = Δx.',
      vizType: 'phys_kinematics',
      vizMode: 'graphs',
    },
    { id: 'p01l1-q1', kind: 'question', questionId: 'qp-01-1' },
    { id: 'p01l1-q2', kind: 'question', questionId: 'qp-01-2' },
  ],

  'phys-01-l2': [
    {
      id: 'p01l2-hook',
      kind: 'hook',
      title: 'Mengerem AGV: Dua Kali Lebih Cepat = Jarak Pengereman 4 Kali Lebih Panjang!',
      story:
        'Banyak pengemudi kaget saat melaju 2 kali lebih kencang: mereka menyangka jarak mengeremnya cuma bertambah 2 kali. Padahal berdasarkan kekekalan energi dan GLBB (v² = v₀² + 2aΔx), jarak henti sebanding dengan KUADRAT kecepatan!',
      promptQuestion: 'Dan apa yang terjadi kalau benda dilempar/meluncur maju (+v₀) sambil terus ditarik mundur oleh percepatan negatif (−a)?',
    },
    {
      id: 'p01l2-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Jarak Henti & Momen Balik Arah',
      phenomenon:
        'Sebuah kereta uji melaju ke kanan dengan kecepatan awal v₀ = +12 m/s sambil ditarik percepatan tetap ke kiri a = −4 m/s². Pada detik ke-3 kereta berhenti sesaat lalu terus berakselerasi ke kiri.',
      question: 'Jika ada soal menanyakan JARAK TOTAL selama 5 detik pertama (melewati detik ke-3), bolehkah langsung memakai Δx = v₀t + ½at² dengan t = 5?',
      options: [
        'Tidak boleh langsung untuk jarak — harus dipecah di t_balik = 3 s karena benda berbalik arah!',
        'Boleh, hasil Δx selalu sama dengan jarak total',
        'Kecepatannya tetap 0 setelah t = 3 s',
      ],
      correctIndex: 0,
      mechanism:
        'Rumus x(t) = x₀ + v₀t + ½at² menghitung POSISI (perpindahan bersih), bukan jarak tempuh! Karena v₀ dan a berlawanan tanda, benda berhenti sesaat di t_balik = −v₀/a = 3 s. Selama 0→3 s benda maju sejauh +18 m, lalu 3→5 s mundur sejauh 8 m. Posisinya +10 m, tapi JARAK totalnya 18 + 8 = 26 m!',
      scalingRule: 't_{\\text{balik}} = -\\frac{v_0}{a} \\;(v_0\\cdot a < 0), \\qquad v^2 = v_0^2 + 2a\\Delta x \\implies d_{\\text{henti}} \\propto v_0^2',
      unitCheck: 'Pastikan kecepatan dalam m/s (bukan km/jam: bagi 3,6 untuk ke m/s) sebelum masuk ke v² = v₀² + 2aΔx.',
    },
    {
      id: 'p01l2-viz',
      kind: 'viz',
      title: 'Lab GLBB: Amati Benda Berbalik Arah Saat v = 0',
      mission: 'Set v₀ positif dan a negatif di lab GLBB, lalu lihat kapan kurva posisi memuncak dan kurva v(t) memotong nol.',
      vizType: 'phys_kinematics',
      vizMode: 'glbb',
    },
    { id: 'p01l2-q1', kind: 'question', questionId: 'qp-01-3' },
    { id: 'p01l2-q2', kind: 'question', questionId: 'qp-01-4' },
  ],

  'phys-01-l3': [
    {
      id: 'p01l3-hook',
      kind: 'hook',
      title: 'Gerak Parabola = Dua Film yang Diputar Bersamaan di Sumbu X dan Y',
      story:
        'Rahasia menaklukkan gerak peluru (parabola) bukan menghafal 6 rumus terpisah! Cukup pisahkan geraknya menjadi dua gerakan mandiri yang tidak saling mengganggu: ke samping (sumbu x) selalu GLB berkecepatan konstan v₀ cos θ; ke atas-bawah (sumbu y) selalu jatuh bebas dengan gravitasi −g!',
      promptQuestion: 'Saat peluru berada di titik TERTINGGI lintasannya, benarkah kecepatannya nol total?',
    },
    {
      id: 'p01l3-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Kecepatan di Puncak & Sudut Jarak Maksimum',
      phenomenon:
        'Dua bola identik ditendang dari tanah datar dengan kelajuan awal v₀ sama persis: bola A bersudut 30°, bola B bersudut 60° (tanpa hambatan udara).',
      question: 'Bandingkan jarak mendatar (jangkauan X) ketika kedua bola kembali menyentuh tanah:',
      options: [
        'Jangkauan keduanya SAMA PERSIS karena sudutnya saling melengkapi (30° + 60° = 90°)',
        'Bola 60° jatuh jauh lebih dekat daripada 30°',
        'Bola 30° mencapai titik tertinggi lebih tinggi daripada 60°',
      ],
      correctIndex: 0,
      mechanism:
        'Jangkauan datar R = (v₀² sin 2θ)/g bergantung pada sin(2θ). Untuk 30° → sin(60°), untuk 60° → sin(120°) yang nilainya SAMA PERSIS (½√3)! Bola 60° terbang lebih tinggi & lebih lama, tapi kecepatan mendatarnya lebih kecil sehingga hasil kalinya persis sama.',
      scalingRule: 'v_{\\text{puncak}} = v_x = v_0\\cos\\theta \\ne 0, \\qquad R = \\frac{v_0^2 \\sin(2\\theta)}{g}',
      unitCheck: 'Di puncak lintasan hanya v_y = 0, sedangkan v_x tetap ada (kecuali sudut tembak 90° lurus ke atas).',
    },
    {
      id: 'p01l3-viz',
      kind: 'viz',
      title: 'Lab Gerak Parabola: Uji Sudut 30° vs 45° vs 60°',
      mission: 'Tembakkan proyektil pada sudut 30° dan 60° dengan kelajuan awal sama di lab untuk memverifikasi titik jatuhnya bertemu tepat sama.',
      vizType: 'phys_kinematics',
      vizMode: 'projectile',
    },
    { id: 'p01l3-q1', kind: 'question', questionId: 'qp-01-5' },
    { id: 'p01l3-q2', kind: 'question', questionId: 'qp-01-6' },
    { id: 'p01l3-q3', kind: 'question', questionId: 'qp-01-7' },
  ],

  'phys-01-l4': [
    {
      id: 'p01l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Gerak Melingkar & Checkpoint Kinematika',
      story:
        'Saat benda bergerak melingkar dengan laju KONSTAN sekalipun (GMB), ia TETAP mengalami percepatan! Kenapa? Karena kecepatan adalah vektor—arahnya terus berbelok ke pusat lingkaran sehingga muncul percepatan sentripetal a_c = v²/r = ω²r yang tegak lurus lintasan.',
      promptQuestion: 'Kalau roda juga dipercepat menaikkan lajunya (GMBB), bagaimana menggabungkan a_c dan a_t?',
    },
    {
      id: 'p01l4-viz',
      kind: 'viz',
      title: 'Lab Gerak Melingkar: Amati Vektor v dan a_c ke Pusat',
      mission: 'Ubah kecepatan sudut ω dan jari-jari r di lab untuk melihat besar a_c = ω²r.',
      vizType: 'phys_kinematics',
      vizMode: 'circular',
    },
    {
      id: 'p01l4-trap',
      kind: 'trap',
      title: 'Jebakan Sentripetal vs Tangensial & Satuan RPM',
      myth: 'Pada gerak melingkar beraturan (kelajuan tetap), percepatannya nol.',
      fact: 'Percepatan tangensial a_t yang mengubah laju memang nol, tapi percepatan sentripetal a_c = ω²r SELALU ada menunjuk ke pusat! Dan ingat mengubah rpm (putaran/menit) ke rad/s dengan ω = 2π·rpm / 60.',
      quickExample: 'Jika ada a_c dan a_t serentak (saling tegak lurus), a_total = √(a_c² + a_t²).',
    },
    { id: 'p01l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Kinematika' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. GAYA, HUKUM NEWTON, DAN HUKUM GRAVITASI (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-02-l1': [
    {
      id: 'p02l1-hook',
      kind: 'hook',
      title: 'Gaya Normal & Berat pada Kotak Diam BUKAN Pasangan Aksi–Reaksi!',
      story:
        'Ini miskonsepsi Fisika paling klasik sejagat! Peti diam di lantai ditarik berat W ke bawah dan ditahan gaya normal N ke atas (besarnya sama, arah berlawanan). Tapi keduanya bekerja pada BENDA YANG SAMA (peti), bukan dua benda berbeda — jadi itu keseimbangan Hukum I/II Newton, BUKAN Aksi–Reaksi Hukum III!',
      promptQuestion: 'Lalu di mana sebenarnya pasangan reaksi dari gaya berat Bumi yang menarik peti?',
    },
    {
      id: 'p02l1-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Timbangan di Dalam Lift yang Bergerak',
      phenomenon:
        'Seorang teknisi bermassa m = 60 kg berdiri di atas timbangan pegas di dalam lift (g = 10 m/s²). Timbangan selalu membaca besar GAYA NORMAL N dari lantai ke kaki teknisi.',
      question: 'Ketika lift mulai bergerak NAIK dipercepat ke atas dengan percepatan a = 2 m/s², angka berapa yang terbaca di timbangan?',
      options: [
        'Lebih besar dari berat asli: N = m(g + a) = 720 N (setara 72 kg)',
        'Tetap 600 N karena massa teknisi tidak berubah',
        'Lebih kecil: N = m(g − a) = 480 N',
      ],
      correctIndex: 0,
      mechanism:
        'Gambar Diagram Benda Bebas (FBD) teknisi: ke atas ada N, ke bawah ada mg. Agar teknisi ikut dipercepat ke atas (+a), gaya ke atas harus MENANG atas beratnya: N − mg = ma → N = m(g + a) = 60 × 12 = 720 N! Itulah sensasi tubuh terasa lebih berat saat lift mulai melaju ke atas.',
      scalingRule: 'N = m(g \\pm a_y) \\quad (+ \\text{ jika } \\vec{a} \\text{ ke atas},\\; - \\text{ jika } \\vec{a} \\text{ ke bawah})',
      unitCheck: '1 Newton = 1 kg·m/s². Jika timbangan menampilkan kg, bagi N dengan g (720/10 = 72 kg semu).',
    },
    {
      id: 'p02l1-viz',
      kind: 'viz',
      title: 'Lab Newton: Gambar & Uji Diagram Benda Bebas (FBD)',
      mission: 'Aktifkan mode FBD pada Lab Newton dan amati vektor gaya berat, gaya normal, dan percepatan netto.',
      vizType: 'phys_newton',
      vizMode: 'fbd',
    },
    { id: 'p02l1-q1', kind: 'question', questionId: 'qp-02-1' },
    { id: 'p02l1-q2', kind: 'question', questionId: 'qp-02-2' },
  ],

  'phys-02-l2': [
    {
      id: 'p02l2-hook',
      kind: 'hook',
      title: 'Gesekan Statis itu "Bunglon": Tidak Selalu Sama dengan μ_s · N!',
      story:
        'Banyak pelajar otomatis menembak gaya gesek = μ_s · N padahal peti hanya didorong pelan 5 N! Bayangkan lemari berat (batas maksimal gesek statis f_s,maks = 200 N) kamu dorong pelan 10 N — apakah lemari meluncur mundur? Tentu tidak! Gesek statis menyesuaikan diri tepat 10 N sampai dorongan menembus batas 200 N.',
      promptQuestion: 'Dan pada bidang miring sudut θ, ke mana komponen gaya berat menarik balok?',
    },
    {
      id: 'p02l2-compare',
      kind: 'compare',
      title: 'Gesekan Statis (f_s) vs Gesekan Kinetis (f_k)',
      left: {
        title: 'Gesekan Statis f_s ≤ μ_s · N',
        subtitle: 'Saat benda MASIH DIAM relatif terhadap lantai',
        points: [
          'μ_s·N hanyalah BATAS MAKSIMUM sebelum slip!',
          'Jika gaya dorong F ≤ μ_s·N, benda tetap diam dan besar gesek = F (bukan μ_s·N).',
        ],
        example: 'Pada bidang miring, balok tepat akan meluncur saat tan θ_kritis = μ_s.',
      },
      right: {
        title: 'Gesekan Kinetis f_k = μ_k · N',
        subtitle: 'Saat benda SUDAH BERGERAK meluncur',
        points: [
          'Besarnya konstan sebesar μ_k · N (selalu melawan arah gerak).',
          'Umumnya μ_k < μ_s — lebih enteng menjaga barang terus jalan daripada mulai menggerakkannya.',
        ],
        example: 'Di bidang miring sudut θ: N = mg cos θ, gaya turun = mg sin θ, gesek = μ_k mg cos θ.',
      },
      ruleOfThumb: 'Langkah wajib soal gaya gesek: SELALU cek apakah gaya dorong sanggup mengalahkan μ_s·N sebelum memakai μ_k!',
    },
    {
      id: 'p02l2-viz',
      kind: 'viz',
      title: 'Lab Bidang Miring: Naikkan Sudut θ Hingga Balok Mulai Tergelincir',
      mission: 'Ubah sudut miring θ dan μ_s hingga komponen mg sin θ melampaui gesek statis maksimum.',
      vizType: 'phys_newton',
      vizMode: 'incline',
    },
    { id: 'p02l2-q1', kind: 'question', questionId: 'qp-02-3' },
    { id: 'p02l2-q2', kind: 'question', questionId: 'qp-02-4' },
    { id: 'p02l2-q3', kind: 'question', questionId: 'qp-02-5' },
  ],

  'phys-02-l3': [
    {
      id: 'p02l3-hook',
      kind: 'hook',
      title: 'Gravitasi di Ketinggian R dari Permukaan: Rasionya Kuadrat Terbalik Terhadap Pusat!',
      story:
        'Jika satelit mengorbit pada ketinggian h = R di atas permukaan Bumi (jari-jari Bumi R), jaraknya dari PUSAT Bumi bukan R, melainkan R + h = 2R! Karena gravitasi mematuhi hukum kuadrat terbalik 1/r², percepatan gravitasi g di ketinggian itu menyusut menjadi (1/2)² = 1/4 kali di permukaan.',
      promptQuestion: 'Kenapa jarak r di rumus gravitasi harus diukur dari pusat planet, bukan permukaan tanah?',
    },
    {
      id: 'p02l3-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Hukum Kuadrat Terbalik Gravitasi',
      phenomenon:
        'Dua benda bermassa saling tarik-menarik dengan gaya gravitasi F ketika terpisah sejauh d. Sekarang jarak keduanya dijauhkan menjadi 3d, sementara salah satu massanya digandakan 2 kali lipat.',
      question: 'Bagaimana besar gaya gravitasi barunya dibandingkan F awal?',
      options: [
        'Menjadi (2 / 3²) F = 2/9 F',
        'Menjadi (2 / 3) F = 2/3 F',
        'Menjadi (2 × 9) F = 18 F',
      ],
      correctIndex: 0,
      mechanism:
        'Hukum Gravitasi Newton berbunyi F = G·m₁·m₂ / r². Pembilang (massa) dikali 2, sedangkan penyebut (jarak r) dikali 3 dan DIKUADRATKAN menjadi 3² = 9. Hasil akhirnya langsung F_baru = (2/9)F tanpa perlu tahu nilai G = 6,67×10⁻¹¹!',
      scalingRule: '\\frac{F_2}{F_1} = \\frac{m_{1,2}\\cdot m_{2,2}}{m_{1,1}\\cdot m_{2,1}} \\left(\\frac{r_1}{r_2}\\right)^2, \\qquad g(h) = g_0 \\left(\\frac{R}{R + h}\\right)^2',
      unitCheck: 'Di soal perbandingan, satuan massa & jarak cukup konsisten di pembilang-penyebut agar saling mencoret.',
    },
    {
      id: 'p02l3-viz',
      kind: 'viz',
      title: 'Lab Gravitasi Newton: Geser Ketinggian Satelit h & Amati g(r)',
      mission: 'Atur rasio jarak pada mode gravitasi untuk melihat kurva 1/r² meluruh tajam.',
      vizType: 'phys_newton',
      vizMode: 'gravity',
    },
    { id: 'p02l3-q1', kind: 'question', questionId: 'qp-02-6' },
    { id: 'p02l3-q2', kind: 'question', questionId: 'qp-02-7' },
  ],

  'phys-02-l4': [
    {
      id: 'p02l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Sistem Benda Terhubung (Katrol Atwood) & Checkpoint Hukum Newton',
      story:
        'Dua balok m₁ = 2 kg dan m₂ = 3 kg dihubungkan tali lewat katrol licin tak bermassa. Trik cepat menyelesaikannya adalah memandang kedua benda sebagai SATU SISTEM gerak: gaya penggerak netto = (m₂ − m₁)g, sedangkan massa total yang ikut dipercepat adalah (m₁ + m₂)!',
      promptQuestion: 'Setelah percepatan a ketemu, bagaimana mencari tegangan tali T?',
    },
    {
      id: 'p02l4-trap',
      kind: 'trap',
      title: 'Jebakan Tegangan Tali Katrol: T BUKAN m₂·g atau m₁·g!',
      myth: 'Saat m₂ turun dan m₁ naik di katrol Atwood, tegangan tali T sama dengan berat beban m₂·g.',
      fact: 'Kalau T = m₂g, maka m₂ akan diam melayang (tidak turun!). Agar m₂ turun dipercepat a, beratnya harus lebih besar daripada T (T = m₂(g−a)), dan agar m₁ naik, T harus lebih besar dari m₁g (T = m₁(g+a)). Jadi T selalu DI ANTARA m₁g dan m₂g!',
      quickExample: 'Dengan m₁ = 2 kg, m₂ = 3 kg, g = 10: a = (3−2)10/(3+2) = 2 m/s², dan T = 2(10 + 2) = 24 N (antara 20 N dan 30 N!).',
    },
    { id: 'p02l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Hukum Newton & Gravitasi' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. USAHA DAN ENERGI (3 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-03-l1': [
    {
      id: 'p03l1-hook',
      kind: 'hook',
      title: 'Mengangkat Barbel Diam 1 Jam — Capek Otot, tapi Usaha Fisika = Nol!',
      story:
        'Di Fisika, usaha W tidak mengukur seberapa pegal ototmu, melainkan berapa energi yang dipindahkan gaya SEPANJANG arah perpindahan (W = F·d·cos θ). Jika gaya tegak lurus gerak (cos 90° = 0)—seperti gaya normal di bidang miring atau tali sentripetal pada bandul—usaha gaya itu tepat NOL!',
      highlights: [
        { label: 'W_netto = ΔE_k', value: '½m(v² − v₀²)', note: 'Jalan pintas tanpa mencari percepatan a dan waktu t!' },
        { label: 'θ = 90° (tegak lurus)', value: 'W = 0 J', note: 'Gaya normal bidang licin tidak menyumbang usaha' },
      ],
      promptQuestion: 'Kenapa teorema W_netto = ΔE_k jauh lebih cepat daripada Hukum Newton saat lintasan melengkung?',
    },
    {
      id: 'p03l1-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Gaya Normal & Kecepatan via Usaha–Energi',
      phenomenon:
        'Sebuah paket logistik bermassa 2 kg meluncur di konveyor datar: mula-mula kecepatannya 2 m/s, lalu didorong usaha total sebesar +21 J.',
      question: 'Berapa kelajuan akhirnya dan mengapa kita tidak perlu menghitung jarak tempuh atau waktunya?',
      options: [
        'E_k akhir = ½(2)(2²) + 21 = 4 + 21 = 25 J → v = 5 m/s (karena ΔE_k hanya bergantung pada W_netto)',
        'E_k akhir = 21 J sehingga v = √21 m/s',
        'Tidak bisa dihitung tanpa mengetahui gaya F',
      ],
      correctIndex: 0,
      mechanism:
        'Teorema Usaha–Energi langsung menghubungkan keadaan awal dan akhir lewat skalar energi: E_k,awal = ½·2·4 = 4 J. Tambah usaha +21 J memberi E_k,akhir = 25 J = ½(2)v² → v = 5 m/s!',
      scalingRule: 'W_{\\text{netto}} = F\\,d\\cos\\theta_{\\text{netto}} = \\frac{1}{2}m v^2 - \\frac{1}{2}m v_0^2',
      unitCheck: '1 Joule (J) = 1 N·m = 1 kg·m²/s².',
    },
    {
      id: 'p03l1-viz',
      kind: 'viz',
      title: 'Lab Usaha & Energi: Tarik Sudut Gaya θ & Amati Komponen F cos θ',
      mission: 'Putar sudut tarikan θ dari 0° ke 60° lalu 90° untuk melihat usaha W menyusut ke nol.',
      vizType: 'phys_energy',
      vizMode: 'work',
    },
    { id: 'p03l1-q1', kind: 'question', questionId: 'qp-03-1' },
    { id: 'p03l1-q2', kind: 'question', questionId: 'qp-03-2' },
    { id: 'p03l1-q3', kind: 'question', questionId: 'qp-03-3' },
  ],

  'phys-03-l2': [
    {
      id: 'p03l2-hook',
      kind: 'hook',
      title: 'Dua Seluncuran Berbeda Bentuk dari Tinggi Sama — Mana Tiba Paling Kencang?',
      story:
        'Satu bola meluncur di perosotan lurus miring, bola identik lain meluncur di perosotan melengkung curam lalu landai dari ketinggian h yang sama (keduanya licin). Tanpa gaya gesek, energi mekanik kekal: perubahan ketinggian mgh semuanya berubah menjadi ½mv², sehingga kelajuan di dasar SAMA PERSIS tanpa bergantung bentuk lintasan atau massa bola!',
      promptQuestion: 'Lalu ke mana energi mekanik hilang jika lintasan menjadi kasar (ada gesekan)?',
    },
    {
      id: 'p03l2-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Kekal Mekanik vs Hilang oleh Gaya Non-Konservatif',
      prompt: 'Pilih hukum energi yang tepat untuk tiap kondisi lintasan berikut:',
      buckets: [
        { id: 'conserved', label: 'Energi Mekanik Kekal (Em₁ = Em₀)', hint: 'Hanya gaya gravitasi / pegas' },
        { id: 'loss', label: 'Ada Usaha Non-Konservatif (Em₁ = Em₀ − f_k·d)', hint: 'Ada gesekan yang jadi panas' },
      ],
      items: [
        { text: 'Balok meluncur di lintasan lengkung licin dari ketinggian h', bucketId: 'conserved', why: 'Gaya normal selalu tegak lurus gerak (W_N = 0) dan tanpa gesekan → v = √(2gh).' },
        { text: 'Benda meluncur 6 m/s di lantai kasar lalu berhenti terseret gesekan', bucketId: 'loss', why: 'Energi kinetik awal ½mv² habis dibakar menjadi panas oleh gaya gesek f_k·d.' },
        { text: 'Dua bola berbeda massa dilepas dari ketinggian h sama (tanpa udara)', bucketId: 'conserved', why: 'm di mgh = ½mv² saling mencoret sehingga kelajuan di dasar sama!' },
      ],
      takeaway: 'Kalau ada gesekan, tulis Em_akhir = Em_awal − f_k·d (jangan tambah, karena gesekan mengurangi energi mekanik!).',
    },
    {
      id: 'p03l2-viz',
      kind: 'viz',
      title: 'Lab Kekekalan Energi: Pantau Bar E_p, E_k & Panas Gesekan',
      mission: 'Aktifkan lalu matikan gesekan pada lintasan di Visual Lab untuk menyaksikan bagaimana tinggi total bar Em berkurang menjadi panas.',
      vizType: 'phys_energy',
      vizMode: 'conservation',
    },
    { id: 'p03l2-q1', kind: 'question', questionId: 'qp-03-4' },
    { id: 'p03l2-q2', kind: 'question', questionId: 'qp-03-5' },
    { id: 'p03l2-q3', kind: 'question', questionId: 'qp-03-6' },
  ],

  'phys-03-l3': [
    {
      id: 'p03l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Energi Pegas, Daya Pompa & Checkpoint Usaha–Energi',
      story:
        'Pegas yang ditekan sejauh x menyimpan energi potensial ½kx² — mirip melontarkan panah! Sementara Daya (Power) bukan energi, melainkan KECEPATAN menyalurkan energi per detik (P = W/t = F·v). Jangan lupa faktor efisiensi η jika pompa listrik tidak 100% efisien!',
      promptQuestion: 'Siap menghadapi ujian bertingkat Usaha, Energi & Daya?',
    },
    {
      id: 'p03l3-viz',
      kind: 'viz',
      title: 'Lab Daya & Pegas: Uji Efisiensi Mesin Angkat',
      mission: 'Atur daya masukan, efisiensi η, dan laju angkat beban pada lab daya.',
      vizType: 'phys_energy',
      vizMode: 'power',
    },
    {
      id: 'p03l3-trap',
      kind: 'trap',
      title: 'Jebakan Efisiensi Daya: P_out = η · P_in!',
      myth: 'Kalau pompa butuh daya keluaran air 500 W dengan efisiensi 50%, daya listrik yang masuk lebih kecil yaitu 250 W.',
      fact: 'TERBALIK! Daya masukan listrik P_in selalu LEBIH BESAR daripada daya keluaran berguna P_out. Karena P_out = η·P_in, maka P_in = P_out / η = 500 / 0,5 = 1.000 W!',
      quickExample: 'Selalu ingat hukum alam: mesin nyata selalu punya keluaran ≤ masukan.',
    },
    { id: 'p03l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Usaha, Energi & Daya' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. FLUIDA STATIS DAN DINAMIS (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-04-l1': [
    {
      id: 'p04l1-hook',
      kind: 'hook',
      title: 'Dongkrak Hidrolik Mengangkat Mobil Truk dengan Tekanan Satu Jari',
      story:
        'Kok bisa tekanan dorongan ringan di piston sempit sanggup mengangkat mobil 2 ton di piston lebar? Hukum Pascal membocorkan rahasianya: fluida dalam ruang tertutup meneruskan TEKANAN P = F/A sama besar ke segala arah! Bila luas piston output 100× lebih luas (diameter 10× lebih besar), gaya angkatnya melonjak 100×!',
      promptQuestion: 'Kalau diameter piston kedua diperbesar 3 kali lipat, faktor pengali gayanya naik 3× atau 9×?',
    },
    {
      id: 'p04l1-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Kedalaman Danau & Skala Diameter Pascal',
      phenomenon:
        'Sebuah dongkrak hidrolik diisi oli tak termampatkan. Piston kecil berdiameter d₁ = 0,1 m ditekan gaya F₁ = 50 N untuk mengangkat beban di piston besar berdiameter d₂ = 0,5 m.',
      question: 'Berapa gaya angkat maksimum F₂ yang dihasilkan di piston besar?',
      options: [
        'F₂ = 50 × (0,5 / 0,1)² = 50 × 25 = 1.250 N',
        'F₂ = 50 × (0,5 / 0,1) = 250 N',
        'F₂ = 50 / 25 = 2 N',
      ],
      correctIndex: 0,
      mechanism:
        'Luas lingkaran penampang piston adalah A = ¼πd², sehingga rasio luas sebanding dengan KUADRAT diameter: A₂/A₁ = (d₂/d₁)² = (5)² = 25! Karena F₂/A₂ = F₁/A₁, gaya di piston besar naik 25 kali lipat menjadi 1.250 N.',
      scalingRule: 'F_2 = F_1 \\left(\\frac{d_2}{d_1}\\right)^2, \\qquad P_{\\text{total}} = P_{\\text{atm}} + \\rho g h',
      unitCheck: 'Untuk tekanan total di bawah danau/laut terbuka, cek apakah soal menanyakan tekanan hidrostatis saja (ρgh) atau tekanan MUTLAK (+ P_atm ≈ 10⁵ Pa)!',
    },
    {
      id: 'p04l1-viz',
      kind: 'viz',
      title: 'Lab Hukum Pascal & Tekanan Hidrostatis',
      mission: 'Ubah diameter piston kiri dan kanan pada Visual Lab untuk melihat gaya angkat melonjak secara kuadrat.',
      vizType: 'phys_fluid',
      vizMode: 'pascal',
    },
    { id: 'p04l1-q1', kind: 'question', questionId: 'qp-04-1' },
    { id: 'p04l1-q2', kind: 'question', questionId: 'qp-04-2' },
  ],

  'phys-04-l2': [
    {
      id: 'p04l2-hook',
      kind: 'hook',
      title: 'Kenapa Besi Tenggelam tapi Kayu Mengapung Sebagian — dan Berapa Persen yang Terendam?',
      story:
        'Saat benda masuk ke air, air memberi gaya dorong ke atas (gaya Archimedes F_A = ρ_fluida · V_tercelup · g) sebesar berat air yang didesaknya! Pada balok kayu bermassa jenis 750 kg/m³ di air 1.000 kg/m³, supaya berat kayu sama dengan gaya apung, cukup 750/1000 = 75% volumenya yang tenggelam!',
      promptQuestion: 'Dan kalau sebongkah logam tenggelam penuh ke dasar danau, apakah gaya apungnya ikut nol?',
    },
    {
      id: 'p04l2-compare',
      kind: 'compare',
      title: 'Mengapung (ρ_benda < ρ_f) vs Tenggelam (ρ_benda > ρ_f)',
      left: {
        title: 'Mengapung Setimbang (Sebagian Tercelup)',
        subtitle: 'W_benda = F_A → ρ_b·V_total = ρ_f·V_celup',
        points: [
          'Fraksi volume yang terendam air = ρ_benda / ρ_fluida.',
          'Fraksi yang muncul di atas air = 1 − (ρ_benda / ρ_fluida).',
        ],
        example: 'Es batu ρ = 900 di air laut ρ = 1.000 → 90% tenggelam di bawah permukaan!',
      },
      right: {
        title: 'Tenggelam Penuh (V_celup = V_total)',
        subtitle: 'F_A tetap ada: W_semu = W_udara − ρ_f·V·g',
        points: [
          'Logam di dalam air terasa lebih ringan karena dibantu gaya apung penuh F_A.',
          'Berat berkurang persis sebesar berat air bervolume V tersebut!',
        ],
        example: 'Logam 4 kg (40 N) bervolume 0,001 m³ → F_A = 1000×0,001×10 = 10 N → berat di air = 30 N!',
      },
      ruleOfThumb: 'Di F_A = ρ_fluida · V_celup · g, SELALU pakai massa jenis FLUIDA (air/minyak), BUKAN massa jenis bendanya!',
    },
    {
      id: 'p04l2-viz',
      kind: 'viz',
      title: 'Lab Archimedes: Ubah Massa Jenis Benda & Amati Garis Air',
      mission: 'Tarik ρ_benda dari 400 ke 750 lalu 1.500 kg/m³ di Visual Lab dan ukur fraksi terendam.',
      vizType: 'phys_fluid',
      vizMode: 'archimedes',
    },
    { id: 'p04l2-q1', kind: 'question', questionId: 'qp-04-3' },
    { id: 'p04l2-q2', kind: 'question', questionId: 'qp-04-4' },
  ],

  'phys-04-l3': [
    {
      id: 'p04l3-hook',
      kind: 'hook',
      title: 'Pipa Menyempit: Air Mengalir Lebih Cepat, Tekanannya Justru TURUN!',
      story:
        'Kalau kita memencet ujung selang air, air menyembur lebih kencang karena debit A₁v₁ = A₂v₂ harus tetap sama! Efek kejutnya dijelaskan oleh Hukum Bernoulli: karena energi fluida kekal, saat air melaju LEBIH CEPAT di bagian sempit (energi kinetik ½ρv² naik), TEKANAN statisnya P justru TURUN! Itulah juga rahasia sayap pesawat bisa terangkat ke atas.',
      promptQuestion: 'Kalau diameter pipa diperkecil menjadi setengahnya, kelajuan air naik 2× atau 4×?',
    },
    {
      id: 'p04l3-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Pipa Menyempit & Tekanan Bernoulli',
      phenomenon:
        'Air mengalir di pipa mendatar dari bagian berdiameter d₁ = 0,20 m dengan kelajuan v₁ = 1 m/s menuju penyempitan berdiameter d₂ = 0,10 m.',
      question: 'Berapa kelajuan air v₂ di bagian sempit dan bagaimana perbandingan tekanan P₂ terhadap P₁?',
      options: [
        'v₂ = 4 m/s (naik (0,2/0,1)² = 4 kali) dan P₂ < P₁',
        'v₂ = 2 m/s dan P₂ > P₁',
        'v₂ = 4 m/s dan P₂ > P₁ karena air terdorong cepat',
      ],
      correctIndex: 0,
      mechanism:
        'Kontinuitas A₁v₁ = A₂v₂ menggunakan luas A ∝ d², sehingga mengecilkan diameter menjadi ½ membuat luas turun menjadi ¼, memaksa air melesat 4× lebih cepat (v₂ = 4 m/s)! Sesuai Bernoulli P + ½ρv² = konstan pada pipa datar, naiknya ½ρv² harus dibayar dengan TURUN-nya tekanan P₂.',
      scalingRule: 'v_2 = v_1 \\left(\\frac{d_1}{d_2}\\right)^2, \\qquad P_1 + \\frac{1}{2}\\rho v_1^2 = P_2 + \\frac{1}{2}\\rho v_2^2',
      unitCheck: 'Satuan setiap suku Bernoulli adalah Pascal (Pa = N/m² = kg/(m·s²)). Pastikan P dalam Pa (1 kPa = 1.000 Pa), bukan atm!',
    },
    {
      id: 'p04l3-viz',
      kind: 'viz',
      title: 'Lab Bernoulli: Cek Kecepatan vs Manometer Tekanan Pipa Venturi',
      mission: 'Perkecil leher pipa pada Visual Lab dan saksikan kolom tekanan di atas pipa menyempit turun drastis.',
      vizType: 'phys_fluid',
      vizMode: 'bernoulli',
    },
    { id: 'p04l3-q1', kind: 'question', questionId: 'qp-04-5' },
    { id: 'p04l3-q2', kind: 'question', questionId: 'qp-04-6' },
    { id: 'p04l3-q3', kind: 'question', questionId: 'qp-04-7' },
  ],

  'phys-04-l4': [
    {
      id: 'p04l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Tangki Bocor Torricelli & Checkpoint Fluida',
      story:
        'Lubang kecil di dinding tangki berisi air tingginya h di bawah permukaan menyembur keluar persis secepat benda jatuh bebas: v = √(2gh)! Lalu semburan itu meluncur horizontal bak gerak parabola menempuh jarak x = 2√(h · h_bawah) — maksimum ketika lubang berada tepat di tengah tinggi tangki!',
      promptQuestion: 'Jangan tertukar antara h (kedalaman lubang DARI PERMUKAAN AIR) dengan h_bawah (tinggi lubang DARI LANTAI)!',
    },
    {
      id: 'p04l4-trap',
      kind: 'trap',
      title: 'Jebakan Torricelli: h di √(2gh) Diukur dari Permukaan Atas Air, BUKAN dari Dasar!',
      myth: 'Kalau tangki setinggi 5 m punya lubang 1 m dari lantai, v = √(2·g·1).',
      fact: 'Tekanan pendorong air berasal dari kolom air DI ATAS lubang! Jadi h = 5 − 1 = 4 m → v = √(2·10·4) = √80 m/s. Sedangkan h_bawah = 1 m hanya dipakai untuk waktu jatuh ke tanah sehingga x = 2√(4 × 1) = 4 m.',
      quickExample: 'Selalu gambar tangki + beri label h dari permukaan atas dan h_bawah dari tanah.',
    },
    { id: 'p04l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Fluida Statis & Dinamis' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 5. DINAMIKA ROTASI DAN KESETIMBANGAN (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'phys-05-l1': [
    {
      id: 'p05l1-hook',
      kind: 'hook',
      title: 'Kenapa Gagang Pintu Selalu Dipasang Jauh dari Engsel — dan Roda Pejal Mengalahkan Cincin?',
      story:
        'Di gerak lurus, kemalasan benda hanyalah massa m. Di gerak berputar, kemalasan disebut MOMEN INERSIA (I = Σ m·r²) yang sangat sensitif terhadap jarak massa dari poros! Semakin jauh massa mengumpul ke tepi (seperti cincin I = MR² dibanding silinder pejal I = ½MR²), semakin berat diputar!',
      promptQuestion: 'Dan mengapa mendorong pintu tepat di dekat engsel terasa berat sekali?',
    },
    {
      id: 'p05l1-predict',
      kind: 'phenomenon_predict',
      title: 'Prediksi Fenomena: Lomba Gelinding Silinder Pejal vs Cincin Berongga',
      phenomenon:
        'Sebuah silinder pejal (I = ½MR²) dan sebuah cincin berongga (I = MR²) bermassa M dan berjari-jari R sama persis dilepaskan serentak dari diam di puncak bidang miring kasar.',
      question: 'Mana yang lebih dulu mencapai dasar bidang miring?',
      options: [
        'Silinder pejal menang karena momen inersianya lebih kecil (lebih sedikit energi "terpakai" untuk berputar)',
        'Keduanya tiba bersamaan karena massanya sama',
        'Cincin berongga menang karena lebih ringan di tengah',
      ],
      correctIndex: 0,
      mechanism:
        'Energi potensial mgh harus dibagi dua: untuk gerak maju (½mv²) dan gerak putar (½Iω²). Karena massa cincin semuanya mengumpul di tepi (k = I/(MR²) = 1), separuh energinya habis untuk berputar! Silinder pejal hanya punya k = ½ sehingga energi geraknya lebih besar dan laju di dasar v = √(2gh/(1+k)) lebih cepat.',
      scalingRule: '\\tau = r\\,F\\sin\\theta, \\qquad I_{\\text{pejal}} = \\frac{1}{2}MR^2 < I_{\\text{cincin}} = MR^2',
      unitCheck: 'Satuan SI Torsi = N·m, Momen Inersia = kg·m². Cek: pada batang berporos ujung, I = (1/3)ML² (lebih besar daripada di tengah (1/12)ML²!).',
    },
    {
      id: 'p05l1-viz',
      kind: 'viz',
      title: 'Lab Torsi & Inersia: Uji Lengan Gaya r & Bentuk Benda',
      mission: 'Ubah sudut gaya terhadap batang dan bandingkan percepatan sudut silinder pejal vs cincin berongga.',
      vizType: 'phys_torque',
      vizMode: 'inertia',
    },
    { id: 'p05l1-q1', kind: 'question', questionId: 'qp-05-1' },
    { id: 'p05l1-q2', kind: 'question', questionId: 'qp-05-2' },
  ],

  'phys-05-l2': [
    {
      id: 'p05l2-hook',
      kind: 'hook',
      title: 'Penari Es Melipat Tangan → Putarannya Melesat Cepat!',
      story:
        'Kamu sudah pasti sering melihat penari es atau atlet loncat indah berputar lebih kencang begitu merapatkan tangan ke tubuh. Tanpa ada dorongan dari luar, mengapa putarannya bisa makin cepat? Karena MOMENTUM SUDUT L = I·ω kekal: begitu jari-jari tangan mengecil (inersia I turun), kecepatan sudut ω wajib melonjak naik!',
      promptQuestion: 'Dan pada katrol bermassa M, apakah tegangan tali kiri dan kanan tetap sama seperti katrol licin?',
    },
    {
      id: 'p05l2-concept',
      kind: 'concept',
      title: 'Hukum II Rotasi (τ = Iα), Energi Kinetik Rotasi & Kekekalan L',
      body: 'Semua rumus gerak lurus punya kembaran langsung di gerak rotasi: F → τ, m → I, a → α, v → ω, dan p → L!',
      latex: '\\tau = I\\alpha, \\qquad E_{k,\\text{rot}} = \\frac{1}{2}I\\omega^2, \\qquad I_1\\omega_1 = I_2\\omega_2',
      points: [
        { term: 'Katrol bermassa M', desc: 'Tali menarik katrol lewat selisih torsi (T₂ − T₁)R = I·α = ½MR²·(a/R) → muncul massa inersia efektif ½M!' },
        { term: 'Awas energi saat L kekal', desc: 'Saat penari melipat tangan, L = Iω TETAP, tetapi E_k,rot = ½Iω² justru NAIK karena usaha otot menarik tangan ke dalam!' },
      ],
    },
    {
      id: 'p05l2-viz',
      kind: 'viz',
      title: 'Lab Dinamika Rotasi: Amati Hubungan τ = Iα & I₁ω₁ = I₂ω₂',
      mission: 'Perkecil jari-jari distribusi massa pada lab untuk melihat kecepatan sudut ω melonjak otomatis.',
      vizType: 'phys_torque',
      vizMode: 'inertia',
    },
    { id: 'p05l2-q1', kind: 'question', questionId: 'qp-05-3' },
    { id: 'p05l2-q2', kind: 'question', questionId: 'qp-05-4' },
    { id: 'p05l2-q3', kind: 'question', questionId: 'qp-05-5' },
  ],

  'phys-05-l3': [
    {
      id: 'p05l3-hook',
      kind: 'hook',
      title: 'Dua Syarat Benda Tegar Setimbang Sempurna: Tidak Geser & Tidak Jomplang',
      story:
        'Kalau dua orang menarik ujung penggaris sama kuat tapi berlawanan arah (+10 N ke atas di kanan, −10 N ke bawah di kiri), jumlah gayanya ΣF = 0 (penggaris tidak terbang kemana-mana), tapi apakah penggarisnya diam? TIDAK—ia BERPUTAR karena membentuk kopel torsi searah! Jadi setimbang total butuh DUA syarat sekaligus: ΣF = 0 DAN Στ = 0.',
      promptQuestion: 'Di titik mana paling enak meletakkan titik poros saat menghitung Στ = 0?',
    },
    {
      id: 'p05l3-example',
      kind: 'example_walk',
      title: 'Menyeimbangkan Jungkat-Jungkit / Batang dengan Memilih Poros Pintar',
      scenario: 'Batang ringan tak bermassa bertumpu di titik O. Massa m₁ = 6 kg digantung 2 m di kiri O. Di mana massa m₂ = 4 kg harus digantung di kanan O agar setimbang?',
      formula: '\\sum \\tau_O = 0 \\implies m_1 g d_1 = m_2 g d_2',
      steps: [
        { label: 'Langkah 1: Pilih tumpuan O sebagai poros', explanation: 'Gaya reaksi tumpuan tepat melewati poros O sehingga lengannya 0 (otomatis hilang dari persamaan torsi!).', math: 'r_{\\text{tumpuan}} = 0' },
        { label: 'Langkah 2: Seimbangkan torsi berlawanan vs searah jarum jam', explanation: 'Torsi kiri = torsi kanan.', math: '(6\\cdot 10)(2) = (4\\cdot 10)(d_2) \\implies 120 = 40\\,d_2 \\implies d_2 = 3\\text{ m}' },
      ],
      conclusion: 'Massa 4 kg harus digantung 3 m di kanan tumpuan O (ΣF_y = 0 dan Στ = 0 terpenuhi).',
      tip: 'Selalu pilih titik poros di engsel/tumpuan agar gaya yang tidak diketahui lenyap!',
    },
    {
      id: 'p05l3-viz',
      kind: 'viz',
      title: 'Lab Kesetimbangan Torsi: Geser Beban Hingga Batang Datar',
      mission: 'Atur massa dan jarak lengan kanan-kiri pada mode kesetimbangan untuk mengunci Στ = 0.',
      vizType: 'phys_torque',
      vizMode: 'equilibrium',
    },
    { id: 'p05l3-q1', kind: 'question', questionId: 'qp-05-6' },
    { id: 'p05l3-q2', kind: 'question', questionId: 'qp-05-7' },
  ],

  'phys-05-l4': [
    {
      id: 'p05l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Gelinding Murni & Checkpoint Dinamika Rotasi',
      story:
        'Pada gerak menggelinding tanpa slip (v = ωr), sebuah bola pejal atau silinder punya DUA energi kinetik sekaligus: ½mv² (translasi) + ½Iω² (rotasi). Jangan sampai lupa faktor I/mr² saat menghitung lajunya menuruni lereng!',
      promptQuestion: 'Siap mengecek satuan SI Momentum Sudut L = I·ω dan mengerjakan 12 soal bertingkat?',
    },
    {
      id: 'p05l4-trap',
      kind: 'trap',
      title: 'Cek Satuan SI Momentum Sudut & Energi Rotasi',
      myth: 'Satuan momentum sudut L sama dengan torsi (N·m) atau momentum linear (kg·m/s).',
      fact: 'Dari L = I·ω = (kg·m²)·(rad/s), satuan SI momentum sudut adalah kg·m²/s = J·s (Joule·detik, sama seperti konstanta Planck!), BUKAN N·m.',
      quickExample: 'Gelinding murni di dasar lereng: v = √(2gh / (1 + k)) dengan k = I/(mr²).',
    },
    { id: 'p05l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Dinamika Rotasi & Kesetimbangan' },
  ],
};
