import type { LessonStep } from '../types/academy';

/**
 * Memory-first, active-recall PTSI flows — Topics 1 to 6 (18 lessons).
 * Philosophy differs intentionally from Economics: PTSI blends frameworks,
 * taxonomies, ordered procedures, and pioneer facts with real-factory diagnosis,
 * so every lesson leans on mnemonics (flashcard_deck), classification drills
 * (sorter), and chain builders (sequence_order) before graded practice.
 */
export const IND_FLOWS_A: Record<string, LessonStep[]> = {
  // ═══════════════════════════════════════════════════════════
  // IND-01: Proses Bisnis CIMOSA
  // ═══════════════════════════════════════════════════════════
  'ind-01-l1': [
    {
      id: 'i01l1-hook',
      kind: 'hook',
      title: 'Bayangkan pabrik sepatu tanpa peta kerja',
      story:
        'Tim marketing obral sepatu besar-besaran, tapi gudang belum beli kulit dan teknisi mesin lagi libur panjang. Akibatnya pesanan telat berminggu-minggu! Nah, CIMOSA adalah "peta besar" yang merapikan semua kerjaan perusahaan menjadi tiga lapisan jelas supaya tidak saling tabrakan.',
      highlights: [
        { label: 'Lapisan Atas', value: 'Manage', note: 'Bos & arah strategi' },
        { label: 'Lapisan Inti', value: 'Core / Operate', note: 'Langsung ke pelanggan' },
      ],
      promptQuestion:
        'Kira-kira kalau ada layanan garansi sepatu robek buat pelanggan, itu masuk kelompok "bantu-bantu" (Support) atau kelompok "inti" (Core)? Yuk cek lewat kartu hafal!',
    },
    {
      id: 'i01l1-fc',
      kind: 'flashcard_deck',
      title: 'Hafalkan 3 Lapisan + 4 Core Processes CIMOSA',
      intro: 'Ketuk tiap kartu untuk mengecek ingatanmu. Di lomba, urutan 4 Core Process sering muncul!',
      mnemonic: {
        code: 'M-C-S · D-G-F-S',
        expansion: 'Manage – Core – Support | Develop Product → Get Order → Fulfill Order → Support Product',
        hint: 'Ingat cerita: Bikin desainnya → Cari pembelinya → Kirim barangnya → Rawat purnajualnya.',
      },
      cards: [
        {
          front: 'Manage Process',
          cue: 'Lapisan pengarah dari atas',
          back: 'Menetapkan arah, strategi, dan mengendalikan kinerja perusahaan (Set Direction, Set Strategy, Direct Business).',
          example: 'Rapat direksi menetapkan target ekspansi ke luar negeri 2028.',
        },
        {
          front: 'Core / Operate Process',
          cue: 'Alur uang & nilai langsung ke pelanggan',
          back: 'Rantai utama dari riset produk sampai layanan purnajual: Develop Product, Get Order, Fulfill Order, Support Product.',
          example: 'Pabrik merakit motor listrik lalu mengirimnya ke dealer pembeli.',
        },
        {
          front: 'Support Process',
          cue: 'Melayani tim internal (bukan pelanggan luar)',
          back: 'Menyediakan sumber daya internal agar Core berjalan stabil: Finance & Accounting, HR, IT, dan Maintenance.',
          example: 'Tim IT memperbaiki jaringan Wi-Fi pabrik dan tim HR merekrut operator baru.',
        },
        {
          front: 'Support Product (awas ketukar!)',
          cue: 'Ada kata "Support", tapi masuk mana?',
          back: 'Masuk CORE PROCESS! Karena Support Product adalah garansi, servis, dan bantuan teknis yang langsung dirasakan pelanggan.',
          example: 'Customer service memproses klaim garansi laptop konsumen.',
        },
      ],
      deepDive: {
        title: 'Metrik Lead Time End-to-End Core Process',
        body: 'Dalam soal hitungan lomba, total waktu siklus rantai inti (end-to-end lead time) dihitung dengan menjumlahkan durasi keempat proses inti berurutan.',
        latex: '\\text{LT}_{\\text{core}} = t_{\\text{Develop}} + t_{\\text{Get}} + t_{\\text{Fulfill}} + t_{\\text{SupportProd}}',
      },
    },
    {
      id: 'i01l1-seq',
      kind: 'sequence_order',
      title: 'Susun rantai 4 Core Processes CIMOSA',
      prompt: 'Urutkan keempat proses inti ini dari paling awal (sebelum barang ada) sampai setelah barang di tangan pelanggan.',
      mnemonic: 'D-G-F-S: Desain → Gali pesanan → Fulfill/kirim → Servis pelanggan.',
      stepsInOrder: [
        { label: 'Develop Product', detail: 'Merancang dan menguji produk baru dari kebutuhan pasar.' },
        { label: 'Get Order', detail: 'Promosi, negosiasi, dan menerima pesanan resmi dari pelanggan.' },
        { label: 'Fulfill Order', detail: 'Memproduksi, mengemas, dan mengirim barang tepat waktu.' },
        { label: 'Support Product', detail: 'Memberi garansi, perbaikan, dan layanan purnajual ke pelanggan.' },
      ],
      whyOrderMatters: 'Urutan ini menunjukkan aliran penciptaan nilai langsung dari ide sampai kepuasan pelanggan akhir.',
    },
    {
      id: 'i01l1-viz',
      kind: 'viz',
      title: 'Jelajahi Peta 3 Lapisan CIMOSA',
      mission: 'Klik tiap blok pada diagram CIMOSA dan bedakan blok mana yang langsung menyentuh pelanggan luar versus melayani tim dalam pabrik.',
      watchFor: 'Pastikan matamu menangkap letak Support Product yang duduk sejajar di baris Core, terpisah dari baris Support bawah.',
      vizType: 'ind_cimosa',
      vizMode: 'overview',
    },
    { id: 'i01l1-q1', kind: 'question', questionId: 'iq-01-1' },
    { id: 'i01l1-q2', kind: 'question', questionId: 'iq-01-2' },
    { id: 'i01l1-q3', kind: 'question', questionId: 'iq-01-3' },
  ],

  'ind-01-l2': [
    {
      id: 'i01l2-hook',
      kind: 'hook',
      title: 'Satu pabrik macet gara-gara tim pendukung',
      story:
        'Pabrik roti punya mesin panggang canggih dan pesanan membludak. Tapi tiba-tiba oven utama rusak 3 hari karena teknisi belum melakukan maintenance rutin. Pesanan batal, bos panik! Ini bukti bahwa Core, Manage, dan Support saling mengunci.',
      promptQuestion:
        'Kalau satu aktivitas pabrik disebut di soal lomba, seberapa cepat kamu bisa memilahnya ke Manage, Core, atau Support?',
    },
    {
      id: 'i01l2-sort',
      kind: 'sorter',
      title: 'Pilah 6 aktivitas pabrik ke lapisan CIMOSA',
      prompt: 'Tanya satu hal di kepala: apakah ini mengatur arah (Manage), menyentuh pelanggan langsung (Core), atau menopang dapur internal (Support)?',
      buckets: [
        { id: 'manage', label: 'Manage Process', hint: 'Arah, visi, KPI & kebijakan' },
        { id: 'core', label: 'Core / Operate', hint: 'D-G-F-S langsung ke pelanggan' },
        { id: 'support', label: 'Support Process', hint: 'HR, IT, Finance, Maintenance' },
      ],
      items: [
        {
          text: 'Call center memproses klaim garansi baterai motor listrik',
          bucketId: 'core',
          why: 'Ini Support Product — langsung menyentuh pelanggan akhir sehingga tetap masuk Core Process!',
        },
        {
          text: 'Tim HR mengadakan pelatihan K3 untuk operator baru',
          bucketId: 'support',
          why: 'Melatih karyawan internal adalah tugas Human Resource Management (Support Process).',
        },
        {
          text: 'Direksi menetapkan strategi masuk pasar ekspor tahun depan',
          bucketId: 'manage',
          why: 'Menetapkan arah jangka panjang adalah bagian Set Direction / Set Strategy pada Manage Process.',
        },
        {
          text: 'Tim gudang memindai barcode lalu mengirim paket ke kurir',
          bucketId: 'core',
          why: 'Aktivitas pengemasan & pengiriman pesanan pelanggan termasuk Fulfill Order (Core).',
        },
        {
          text: 'Teknisi mengganti oli mesin CNC sebelum jadwal produksi',
          bucketId: 'support',
          why: 'Perawatan mesin internal menjaga Core tetap jalan, jadi ini Maintenance (Support Process).',
        },
        {
          text: 'Bagian keuangan mencairkan gaji bulanan karyawan pabrik',
          bucketId: 'support',
          why: 'Payroll dan akuntansi internal termasuk Finance & Accounting (Support Process).',
        },
      ],
      takeaway: 'Cek kata kuncinya: menyentuh pelanggan = Core; mengarahkan perusahaan = Manage; melayani tim internal = Support.',
    },
    {
      id: 'i01l2-formula',
      kind: 'formula_reveal',
      title: 'Kapasitas efektif saat rantai inti terintegrasi',
      plainWords:
        'Kecepatan pabrik tidak ditentukan oleh mesin paling cepat, tapi oleh stasiun paling lambat (bottleneck) dan seberapa sering mesin siap dipakai (availability dari Maintenance).',
      latex: 'C_{\\text{eff}} = \\min(C_1, C_2, \\dots, C_k) \\times A_{\\text{support}}',
      symbols: [
        { symbol: 'min(C₁..Cₖ)', meaning: 'Kapasitas stasiun paling lambat (bottleneck)' },
        { symbol: 'A_support', meaning: 'Proporsi waktu mesin/IT/SDM siap beroperasi' },
      ],
      quickCheck: 'Kalau mesin cetak kuat 100 unit/jam tapi pengepakan cuma 60 unit/jam, output sistem maksimum tetap 60 unit/jam!',
    },
    {
      id: 'i01l2-viz',
      kind: 'viz',
      title: 'Simulasi Alur Integrasi Core, Manage & Support',
      mission: 'Aktifkan mode alur inti dan amati bagaimana satu gangguan di Support Process langsung memperlambat output Fulfill Order.',
      vizType: 'ind_cimosa',
      vizMode: 'core_flow',
    },
    { id: 'i01l2-q4', kind: 'question', questionId: 'iq-01-4' },
    { id: 'i01l2-q5', kind: 'question', questionId: 'iq-01-5' },
    { id: 'i01l2-q6', kind: 'question', questionId: 'iq-01-6' },
  ],

  'ind-01-l3': [
    {
      id: 'i01l3-trap',
      kind: 'trap',
      title: 'Jebakan klasik CIMOSA: dua kata "Support"',
      myth: 'Semua aktivitas yang ada kata "Support"-nya pasti masuk Support Process.',
      fact: 'Support Product (servis, garansi, bantuan teknis pelanggan) adalah CORE PROCESS. Support Process hanya untuk 4 layanan internal: Finance, HR, IT, dan Maintenance.',
      quickExample: 'Memperbaiki laptop milik karyawan HR = Support Process (IT). Memperbaiki laptop pelanggan bergaransi = Core Process (Support Product).',
    },
    {
      id: 'i01l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Arsitektur CIMOSA',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-02: Tokoh-tokoh Pencetus TSI
  // ═══════════════════════════════════════════════════════════
  'ind-02-l1': [
    {
      id: 'i02l1-hook',
      kind: 'hook',
      title: 'Dari pabrik peniti sampai suku cadang seragam',
      story:
        'Dulu, satu pengrajin bikin sepatu dari nol sampai jadi — lama dan mahal! Lalu datang empat pelopor awal yang mengubah cara manusia bekerja: membagi tugas, menghitung biaya, menyeragamkan komponen, dan melihat teknik sebagai bisnis.',
      highlights: [
        { label: '7 Tokoh Utama', value: 'S-B-W-T-T-F-L', note: 'Wajib hafal ciri khasnya' },
        { label: 'Era Modern (+2)', value: 'Ford & Deming', note: 'Pengayaan lomba' },
      ],
      promptQuestion: 'Biar tidak tertukar nama saat ujian, kita pasangkan tiap tokoh dengan SATU "ikon benda" di kepala!',
    },
    {
      id: 'i02l1-fc',
      kind: 'flashcard_deck',
      title: 'Kartu Hafal 4 Pelopor Awal TSI',
      intro: 'Kuncinya bukan menghafal tahun lahir, tapi langsung menebak "temuan khas" begitu melihat namanya.',
      mnemonic: {
        code: 'S · B · W · T',
        expansion: 'Smith (Bagi kerja) → Babbage (Biaya & spesialisasi) → Whitney (Suku cadang identik) → Towne (Engineer = Manajer)',
        hint: 'Cerita pendek: Bagi tugas (Smith), hitung upah (Babbage), seragamkan baut (Whitney), lalu kelola pabriknya (Towne).',
      },
      cards: [
        {
          front: 'Adam Smith',
          cue: 'Ikon: Pabrik peniti (1776)',
          back: 'Division of Labor (pembagian kerja). Satu orang fokus satu tugas kecil membuat output naik berlipat ganda.',
          example: 'Di lini burger: satu orang panggang roti, satu susun sayur, satu kasir.',
        },
        {
          front: 'Charles Babbage',
          cue: 'Ikon: Kalkulator biaya & upah',
          back: 'Melanjutkan pembagian kerja dengan analisis biaya, penentuan upah berbasis keterampilan (Babbage Principle), dan efisiensi mesin.',
          example: 'Pekerjaan sederhana cukup dikerjakan pekerja berupah lebih rendah, tak perlu ahli senior.',
        },
        {
          front: 'Eli Whitney',
          cue: 'Ikon: Baut & senapan identik',
          back: 'Interchangeable Parts (komponen yang bisa saling dipertukarkan). Memungkinkan perakitan massal dan perbaikan cepat.',
          example: 'Layar HP rusak tinggal diganti satu modul baru tanpa membuang seluruh HP.',
        },
        {
          front: 'Henry R. Towne',
          cue: 'Ikon: Esai "The Engineer as an Economist"',
          back: 'Mendorong teknik industri menyatukan rekayasa teknis dengan manajemen biaya & keuntungan (Management Science).',
          example: 'Insinyur pabrik tak cukup bikin mesin bagus, tapi juga wajib menghitung ROI dan biaya.',
        },
      ],
    },
    {
      id: 'i02l1-viz',
      kind: 'viz',
      title: 'Telusuri Linimasa 7 Pelopor Utama TSI',
      mission: 'Buka tab tokoh inti dan bandingkan lompatan ide dari Adam Smith hingga Henry Towne dalam urutan kronologis.',
      vizType: 'ind_pioneers',
      vizMode: 'core',
    },
    { id: 'i02l1-q1', kind: 'question', questionId: 'iq-02-1' },
    { id: 'i02l1-q2', kind: 'question', questionId: 'iq-02-2' },
    { id: 'i02l1-q3', kind: 'question', questionId: 'iq-02-3' },
  ],

  'ind-02-l2': [
    {
      id: 'i02l2-hook',
      kind: 'hook',
      title: 'Mengapa gerakan tangan tukang batu ikut dihitung?',
      story:
        'Masuk abad ke-20, masalah pabrik bukan cuma "siapa mengerjakan apa", tapi juga "berapa detik waktu standarnya?" dan "apakah pekerjanya kelelahan atau stres?". Di sinilah Taylor dan pasangan Gilbreth naik panggung!',
      promptQuestion: 'Perhatikan beda halus antara Frank Gilbreth dan istrinya Lillian Gilbreth — soal lomba sering menukar keduanya!',
    },
    {
      id: 'i02l2-fc',
      kind: 'flashcard_deck',
      title: 'Kartu Hafal Taylor, Duo Gilbreth & Era Modern',
      mnemonic: {
        code: 'T · F · L + F-D',
        expansion: 'Taylor (Stopwatch/Ilmiah) · Frank (18 Therbligs/Gerak) · Lillian (Psikologi manusia) + Ford (Ban berjalan) · Deming (Kualitas statistik)',
      },
      cards: [
        {
          front: 'Frederick W. Taylor',
          cue: 'Julukan: Bapak Manajemen Ilmiah',
          back: 'Scientific Management & Stopwatch Time Study: mencari "one best way", standar waktu kerja, seleksi pekerja ilmiah, dan sistem upah diferensial.',
          example: 'Mengukur waktu tiap gerakan menyekop batu bara untuk menentukan standar kerja.',
        },
        {
          front: 'Frank Gilbreth',
          cue: 'Fokus: GERAK mikro (Motion)',
          back: 'Micro-motion study & 18 Therbligs (elemen gerak tangan seperti Reach, Grasp, Move). Membangun metode kerja lebih hemat gerak.',
          example: 'Memangkas gerakan membungkuk tukang batu dari 18 gerakan jadi sekitar 5 gerakan.',
        },
        {
          front: 'Lillian Gilbreth',
          cue: 'Fokus: MANUSIA & psikologi',
          back: 'First Lady of Engineering: memadukan manajemen ilmiah dengan psikologi industri, kelelahan kerja, ergonomi, dan motivasi pekerja.',
          example: 'Menata dapur modern agar nyaman dipakai tanpa sakit pinggang (ergonomis).',
        },
        {
          front: 'Henry Ford (Pengayaan)',
          cue: 'Ikon: Mobil Model T',
          back: 'Moving Assembly Line (lini perakitan berjalan) yang memotong waktu rakit mobil secara drastis untuk produksi massal.',
        },
        {
          front: 'W. Edwards Deming (Pengayaan)',
          cue: 'Ikon: Kualitas Jepang & PDCA',
          back: 'Statistical Quality Control (SQC) dan siklus perbaikan berkelanjutan Plan-Do-Check-Act.',
        },
      ],
    },
    {
      id: 'i02l2-sort',
      kind: 'sorter',
      title: 'Tebak siapa pelopornya dari kasus pabrik',
      prompt: 'Baca kata kunci di tiap kartu kasus, lalu arahkan ke tokoh yang paling tepat.',
      buckets: [
        { id: 'taylor', label: 'F.W. Taylor', hint: 'Stopwatch, standar waktu, upah' },
        { id: 'frank', label: 'Frank Gilbreth', hint: '18 Therbligs, hemat gerak' },
        { id: 'lillian', label: 'Lillian Gilbreth', hint: 'Psikologi, motivasi, kelelahan' },
        { id: 'modern', label: 'Ford / Deming', hint: 'Ban berjalan / SQC kualitas' },
      ],
      items: [
        { text: 'Menganalisis rekaman kamera untuk memangkas gerak tangan menjangkau baut', bucketId: 'frank', why: 'Analisis gerak mikro dan 18 Therbligs adalah ciri khas Frank Gilbreth.' },
        { text: 'Merancang survei kenyamanan shift malam dan stres kerja operator', bucketId: 'lillian', why: 'Faktor manusia, kelelahan, dan psikologi industri adalah warisan Lillian Gilbreth.' },
        { text: 'Menetapkan standar output harian memakai stopwatch dan bonus upah', bucketId: 'taylor', why: 'Time study dan scientific management identik dengan F.W. Taylor.' },
        { text: 'Mengendalikan cacat produk menggunakan grafik kontrol statistik & siklus PDCA', bucketId: 'modern', why: 'Kontrol kualitas statistik dan perbaikan berkelanjutan dipelopori W. Edwards Deming.' },
      ],
      takeaway: 'Ingat pasangan Gilbreth: Frank = Fisik/Gerak (F = Fisik), Lillian = Lelah/Psikologi (L = Lelah & Lingkungan kerja).',
    },
    {
      id: 'i02l2-viz',
      kind: 'viz',
      title: 'Bandingkan Evolusi Tokoh Inti & Era Modern',
      mission: 'Buka mode pengayaan di linimasa dan perhatikan bagaimana fokus TSI bergeser dari otot mesin → gerak mikro → manusia → sistem kualitas.',
      vizType: 'ind_pioneers',
      vizMode: 'enrichment',
    },
    { id: 'i02l2-q4', kind: 'question', questionId: 'iq-02-4' },
    { id: 'i02l2-q5', kind: 'question', questionId: 'iq-02-5' },
    { id: 'i02l2-q6', kind: 'question', questionId: 'iq-02-6' },
  ],

  'ind-02-l3': [
    {
      id: 'i02l3-seq',
      kind: 'sequence_order',
      title: 'Pemanasan: Urutkan evolusi fokus Teknik Industri',
      prompt: 'Susun pergeseran masalah dari yang paling klasik (1776) sampai era kualitas modern.',
      stepsInOrder: [
        { label: 'Pembagian kerja (Adam Smith)' },
        { label: 'Komponen saling tukar (Eli Whitney)' },
        { label: 'Standar waktu ilmiah (F.W. Taylor)' },
        { label: 'Gerak mikro & psikologi pekerja (Duo Gilbreth)' },
        { label: 'Lini perakitan massal & SQC (Ford & Deming)' },
      ],
      whyOrderMatters: 'Kalau hafal urutannya, kamu tidak akan pernah tertukar siapa yang datang duluan di soal sejarah TSI.',
    },
    {
      id: 'i02l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Tokoh Pencetus TSI',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-03: SWOT dan TOWS Matriks
  // ═══════════════════════════════════════════════════════════
  'ind-03-l1': [
    {
      id: 'i03l1-hook',
      kind: 'hook',
      title: 'Bisa dikendalikan atau datang dari luar?',
      story:
        'Kafe sekolahmu punya racikan es kopi super enak (keunggulan), tapi mesin blendernya cuma satu (kelemahan). Sementara itu, bulan depan sekolah menggelar pentas seni 1.000 pengunjung, tapi ada kafe besar baru buka di seberang jalan. Sebelum bikin strategi, pisahkan dulu: mana yang "di dalam pagar" dan mana yang "di luar pagar"!',
      highlights: [
        { label: 'S & W (Internal)', value: 'Dalam Pagar', note: 'Bisa diubah manajemen' },
        { label: 'O & T (Eksternal)', value: 'Luar Pagar', note: 'Pasar, regulasi, pesaing' },
      ],
      promptQuestion: 'Jangan sampai ketukar! "Kenaikan kurs dolar" itu Weakness atau Threat?',
    },
    {
      id: 'i03l1-sort',
      kind: 'sorter',
      title: 'Pilah cepat: Internal (S/W) atau Eksternal (O/T)?',
      prompt: 'Tentukan kuadran SWOT yang paling tepat untuk 6 situasi pabrik berikut.',
      buckets: [
        { id: 'S', label: 'Strengths (S)', hint: 'Internal · Positif' },
        { id: 'W', label: 'Weaknesses (W)', hint: 'Internal · Negatif' },
        { id: 'O', label: 'Opportunities (O)', hint: 'Eksternal · Positif' },
        { id: 'T', label: 'Threats (T)', hint: 'Eksternal · Negatif' },
      ],
      items: [
        { text: 'Tingkat cacat produksi pabrik sendiri masih 8%', bucketId: 'W', why: 'Ini kondisi di dalam pabrik sendiri yang merugikan dan bisa diperbaiki manajemen.' },
        { text: 'Pemerintah memberi insentif pajak untuk mobil listrik', bucketId: 'O', why: 'Kebijakan pemerintah datang dari luar (eksternal) dan menguntungkan industri.' },
        { text: 'Kenaikan harga impor bahan baku akibat pelemahan kurs', bucketId: 'T', why: 'Kurs dan harga dunia di luar kendali langsung perusahaan, dan merugikan → Threat!' },
        { text: 'Memiliki paten desain baterai hemat daya', bucketId: 'S', why: 'Aset teknologi milik sendiri yang menjadi keunggulan bersaing → Strength.' },
        { text: 'Pesaing asing meluncurkan produk serupa 20% lebih murah', bucketId: 'T', why: 'Langkah kompetitor berada di luar pagar perusahaan dan menekan pangsa pasar.' },
        { text: 'Tren generasi muda beralih ke kemasan ramah lingkungan', bucketId: 'O', why: 'Perubahan selera pasar adalah peluang eksternal yang bisa dimanfaatkan.' },
      ],
      takeaway: 'Cek dua pertanyaan berurutan: (1) Dalam atau luar pagar perusahaan? (2) Membantu atau menghambat?',
    },
    {
      id: 'i03l1-viz',
      kind: 'viz',
      title: 'Eksplorasi Audit SWOT',
      mission: 'Tambahkan atau klik contoh faktor di matriks SWOT dan pastikan setiap item internal/eksternal berada di sisi yang benar.',
      vizType: 'ind_swot',
      vizMode: 'swot',
    },
    { id: 'i03l1-q1', kind: 'question', questionId: 'iq-03-1' },
    { id: 'i03l1-q2', kind: 'question', questionId: 'iq-03-2' },
    { id: 'i03l1-q3', kind: 'question', questionId: 'iq-03-3' },
  ],

  'ind-03-l2': [
    {
      id: 'i03l2-hook',
      kind: 'hook',
      title: 'SWOT baru daftar belanja, TOWS adalah rencana aksinya!',
      story:
        'Menulis daftar S-W-O-T saja belum membuat pabrik berubah. Supaya jadi strategi nyata, TOWS Matriks memasangkan faktor dalam (S/W) dengan faktor luar (O/T) menjadi 4 kuadran tindakan!',
      promptQuestion: 'Apa bedanya strategi "Agresif" (SO) dengan strategi "Turnaround" (WO)? Yuk balik kartunya!',
    },
    {
      id: 'i03l2-fc',
      kind: 'flashcard_deck',
      title: 'Hafalkan 4 Kuadran Aksi TOWS Matrix',
      mnemonic: {
        code: 'SO · WO · ST · WT',
        expansion: 'SO = Maxi-Maxi (Agresif) · WO = Mini-Maxi (Benahi diri) · ST = Maxi-Mini (Tahan serangan) · WT = Mini-Mini (Bertahan/Efisiensi)',
        hint: 'Huruf pertama selalu kondisi internal kita (S atau W), huruf kedua kondisi luar (O atau T).',
      },
      cards: [
        {
          front: 'SO — Maxi-Maxi (Agresif)',
          cue: 'Modal kuat + Peluang terbuka',
          back: 'Pakai kekuatan internal untuk menyerbu peluang eksternal sebesar-besarnya.',
          example: 'Punya jaringan distribusi nasional (S) + tren belanja online naik (O) → bangun layanan kirim same-day.',
        },
        {
          front: 'WO — Mini-Maxi (Turnaround)',
          cue: 'Kita lemah + Ada peluang bagus',
          back: 'Memanfaatkan peluang eksternal untuk menutupi atau memperbaiki kelemahan internal.',
          example: 'Tim belum mahir analitik (W) + ada program pelatihan bersubsidi pemerintah (O) → kirim staf ikut bootcamp.',
        },
        {
          front: 'ST — Maxi-Mini (Diversifikasi)',
          cue: 'Kita kuat + Ada ancaman luar',
          back: 'Gunakan kekuatan internal untuk meredam atau membelokkan ancaman eksternal.',
          example: 'Merek sangat dipercaya (S) + muncul pesaing murah (T) → fokus ke jaminan kualitas & garansi panjang.',
        },
        {
          front: 'WT — Mini-Mini (Defensif)',
          cue: 'Kita lemah + Ada ancaman besar',
          back: 'Minimalkan kelemahan dan hindari benturan ancaman agar perusahaan tetap selamat.',
          example: 'Kas tipis (W) + resesi pasar (T) → pangkas produk tak laku dan konsolidasi pabrik.',
        },
      ],
      deepDive: {
        title: 'Koordinat Kuantitatif IFAS / EFAS',
        body: 'Saat soal memakai bobot dan rating, posisi kuadran ditentukan dari sumbu X (Kekuatan − Kelemahan) dan sumbu Y (Peluang − Ancaman).',
        latex: 'X = \\sum S - \\sum W, \\qquad Y = \\sum O - \\sum T',
        bullets: [
          'Kuadran I (X > 0, Y > 0) → Strategi SO (Pertumbuhan agresif).',
          'Kuadran II (X < 0, Y > 0) → Strategi WO (Perbaikan/Turnaround).',
          'Kuadran III (X < 0, Y < 0) → Strategi WT (Bertahan/Defensif).',
          'Kuadran IV (X > 0, Y < 0) → Strategi ST (Diversifikasi).',
        ],
      },
    },
    {
      id: 'i03l2-viz',
      kind: 'viz',
      title: 'Simulasi Kuadran TOWS Matrix',
      mission: 'Ubah skor bobot internal dan eksternal pada simulator untuk melihat kapan perusahaan berpindah dari strategi agresif (SO) ke defensif (WT).',
      vizType: 'ind_swot',
      vizMode: 'tows',
    },
    { id: 'i03l2-q4', kind: 'question', questionId: 'iq-03-4' },
    { id: 'i03l2-q5', kind: 'question', questionId: 'iq-03-5' },
    { id: 'i03l2-q6', kind: 'question', questionId: 'iq-03-6' },
  ],

  'ind-03-l3': [
    {
      id: 'i03l3-trap',
      kind: 'trap',
      title: 'Jebakan klasik SWOT: menukar W dengan T',
      myth: 'Semua hal buruk yang membuat rugi adalah Threat (Ancaman).',
      fact: 'Cek siapa penyebabnya! Masalah dari dalam (mesin tua, SOP berantakan, SDM kurang terlatih) adalah WEAKNESS. Masalah dari luar (resesi, pesaing, cuaca ekstrem) baru THREAT.',
    },
    {
      id: 'i03l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: SWOT & TOWS',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-04: Ruang Lingkup Teknik Industri
  // ═══════════════════════════════════════════════════════════
  'ind-04-l1': [
    {
      id: 'i04l1-hook',
      kind: 'hook',
      title: 'Apa sebenarnya kerja Teknik Industri itu?',
      story:
        'Beda dengan Teknik Mesin yang fokus mendesain satu mesin, Teknik Industri mendesain "seluruh sistem terintegrasi" — manusia, material, mesin, informasi, dan uang — supaya bekerja harmonis dan menguntungkan!',
      highlights: [
        { label: '4 Peran TSI', value: 'E-B-F-S', note: 'Engineering, Business, Financial, Strategic' },
        { label: 'Model Inti', value: 'I → P → O', note: '+ Control Feedback' },
      ],
      promptQuestion: 'Di dalam satu sistem pabrik, tahu nggak kalau ada input yang bisa diatur dan ada yang tidak bisa diatur?',
    },
    {
      id: 'i04l1-fc',
      kind: 'flashcard_deck',
      title: 'Hafalkan Model Sistem I–P–O & 4 Peran TSI',
      mnemonic: {
        code: 'E-B-F-S · C-M-M-A',
        expansion: 'Peran: Engineering, Business, Financial, Strategic | Elemen: Comprehensiveness, Mutual Interaction, Multidisciplinary, Anasynthesis',
      },
      cards: [
        {
          front: 'Input: Controllable vs Uncontrollable',
          cue: 'Masuk ke Observed System',
          back: 'Controllable: bahan baku, jumlah operator, jadwal kerja. Uncontrollable: cuaca, harga pasar dunia, regulasi baru.',
        },
        {
          front: 'Output: Desirable vs Undesirable',
          cue: 'Hasil keluar dari pabrik',
          back: 'Desirable: produk bagus, laba, kepuasan pelanggan. Undesirable: produk cacat, limbah, polusi, kecelakaan kerja.',
        },
        {
          front: '4 Peran TSI (E-B-F-S)',
          cue: 'Kacamata lengkap seorang IE',
          back: 'Engineering (optimasi teknis), Business (daya saing pasar), Financial (efisiensi biaya & profit), Strategic (visi jangka panjang).',
        },
        {
          front: 'Anasynthesis Mindset',
          cue: 'Gabungan 2 kata',
          back: 'Analysis (memecah masalah rumit jadi bagian kecil) + Synthesis (merakit kembali menjadi solusi sistem yang utuh).',
        },
      ],
    },
    {
      id: 'i04l1-formula',
      kind: 'formula_reveal',
      title: 'Rumus dasar Produktivitas (Parsial vs Multifaktor)',
      plainWords:
        'Produktivitas bukan sekadar "seberapa banyak barang jadi", melainkan seberapa banyak hasil yang keluar dibandingkan sumber daya yang masuk.',
      latex: '\\text{Produktivitas} = \\frac{\\text{Output}}{\\text{Input}}',
      symbols: [
        { symbol: 'Parsial', meaning: 'Output dibagi 1 jenis input saja (mis. unit / jam kerja).' },
        { symbol: 'Multifaktor', meaning: 'Output dibagi total biaya gabungan tenaga kerja + mesin + energi.' },
      ],
    },
    {
      id: 'i04l1-viz',
      kind: 'viz',
      title: 'Bedah Diagram Sistem Terintegrasi I–P–O',
      mission: 'Aktifkan umpan balik kontrol (feedback) di diagram dan amati komponen mana yang bertugas mengoreksi penyimpangan output.',
      vizType: 'ind_scope',
      vizMode: 'system',
    },
    { id: 'i04l1-q1', kind: 'question', questionId: 'iq-04-1' },
    { id: 'i04l1-q2', kind: 'question', questionId: 'iq-04-2' },
    { id: 'i04l1-q3', kind: 'question', questionId: 'iq-04-3' },
  ],

  'ind-04-l2': [
    {
      id: 'i04l2-hook',
      kind: 'hook',
      title: 'Dari uap air ke pabrik pintar 4.0',
      story:
        'Dunia industri terus berevolusi dari mesin uap (1.0), listrik & produksi massal (2.0), komputer & otomasi (3.0), sampai sensor IoT & AI (4.0). Tapi ada satu hukum antrean sederhana yang tetap berlaku di semua zaman!',
      promptQuestion: 'Pernah antre boba panjang? Tahu cara menghitung rata-rata waktu tunggumu tanpa stopwatch?',
    },
    {
      id: 'i04l2-seq',
      kind: 'sequence_order',
      title: 'Susun revolusi Industri 1.0 sampai 4.0',
      prompt: 'Urutkan penggerak teknologi utama dari era paling awal hingga era pabrik pintar.',
      stepsInOrder: [
        { label: 'Industri 1.0 — Mesin uap & mekanisasi' },
        { label: 'Industri 2.0 — Listrik & lini perakitan massal' },
        { label: 'Industri 3.0 — Elektronik, komputer & otomasi' },
        { label: 'Industri 4.0 — IoT, AI & sistem siber-fisik' },
      ],
      whyOrderMatters: 'Soal pengantar sering menanyakan pasangan teknologi utama tiap gelombang revolusi industri.',
    },
    {
      id: 'i04l2-formula',
      kind: 'formula_reveal',
      title: 'Hukum Little (Rahasia Antrean Pabrik & Kasir)',
      plainWords:
        'Jumlah barang yang sedang antre di dalam pabrik (L) sama dengan rata-rata barang yang masuk per jam (λ) dikali berapa jam tiap barang berada di dalam sistem (W).',
      latex: 'L = \\lambda \\times W',
      symbols: [
        { symbol: 'L (WIP)', meaning: 'Rata-rata jumlah barang/orang di dalam sistem' },
        { symbol: 'λ', meaning: 'Laju kedatangan atau throughput (unit/jam)' },
        { symbol: 'W', meaning: 'Rata-rata waktu tinggal/tunggu di sistem (jam)' },
      ],
      quickCheck: 'Kalau 10 pelanggan datang per jam dan rata-rata menunggu 0,5 jam, berarti ada sekitar 5 orang di dalam toko setiap saat!',
    },
    {
      id: 'i04l2-viz',
      kind: 'viz',
      title: 'Jelajahi Area Kerja Fungsional (BoK) Teknik Industri',
      mission: 'Klik beberapa area fungsional pada peta BoK untuk melihat mengapa satu masalah industri butuh pendekatan lintas disiplin.',
      vizType: 'ind_scope',
      vizMode: 'bok',
    },
    { id: 'i04l2-q4', kind: 'question', questionId: 'iq-04-4' },
    { id: 'i04l2-q5', kind: 'question', questionId: 'iq-04-5' },
    { id: 'i04l2-q6', kind: 'question', questionId: 'iq-04-6' },
  ],

  'ind-04-l3': [
    {
      id: 'i04l3-trap',
      kind: 'trap',
      title: 'Jebakan klasik: Output naik ≠ Produktivitas naik',
      myth: 'Kalau produksi pabrik naik dari 100 ke 120 unit, produktivitas pasti naik.',
      fact: 'Cek dulu inputnya! Kalau untuk naik 20% ternyata pabrik harus menambah pekerja dan listrik 50%, rasio Output/Input justru TURUN.',
    },
    {
      id: 'i04l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Ruang Lingkup TSI',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-05: System Thinking Approach
  // ═══════════════════════════════════════════════════════════
  'ind-05-l1': [
    {
      id: 'i05l1-hook',
      kind: 'hook',
      title: 'Satu masalah pabrik, lima "kacamata" berbeda',
      story:
        'Keterlambatan pengiriman jarang punya satu penyebab tunggal. Kadang kamu butuh peta curah pendapat cepat, kadang diagram tulang ikan buat mencari akar masalah, kadang loop sebab-akibat buat melihat efek domino jangka panjang!',
      promptQuestion: 'Kapan harus pakai Fishbone, kapan Rich Picture, kapan CLD? Yuk hafalkan pasangan fungsinya!',
    },
    {
      id: 'i05l1-fc',
      kind: 'flashcard_deck',
      title: 'Kartu Hafal 5 Alat System Thinking',
      mnemonic: {
        code: 'M · R · C · I · F',
        expansion: 'Mind Map · Rich Picture · CLD · Influence Diagram · Fishbone (Ishikawa)',
      },
      cards: [
        {
          front: 'Mind Map',
          cue: 'Cabang dari 1 ide pusat',
          back: 'Brainstorming hierarkis untuk memetakan ide, kategori, atau subtopik secara cepat dan bebas.',
        },
        {
          front: 'Rich Picture',
          cue: 'Sketsa cerita dengan aktor & konflik',
          back: 'Gambar bebas yang menunjukkan pelaku, proses, hubungan, serta titik masalah/konflik emosional dalam sistem nyata.',
        },
        {
          front: 'Causal Loop Diagram (CLD)',
          cue: 'Panah + / − membentuk lingkaran',
          back: 'Menunjukkan hubungan sebab-akibat melingkar (feedback loop Reinforcing R dan Balancing B) serta efek jeda waktu (delay).',
        },
        {
          front: 'Influence Diagram',
          cue: 'Jembatan ke model angka/keputusan',
          back: 'Menunjukkan variabel keputusan, ketidakpastian, dan ukuran kinerja sebelum diterjemahkan ke rumus matematis.',
        },
        {
          front: 'Fishbone (Ishikawa)',
          cue: 'Tulang ikan 6M',
          back: 'Analisis akar masalah (Root Cause Analysis) dengan kategori Man, Machine, Method, Material, Measurement, Mother Nature.',
        },
      ],
    },
    {
      id: 'i05l1-viz',
      kind: 'viz',
      title: 'Bandingkan 5 Alat Berpikir Sistemik',
      mission: 'Jelajahi mode Mind Map lalu perhatikan kapan diagram non-formal berubah menjadi diagram sebab-akibat terstruktur.',
      vizType: 'ind_cld',
      vizMode: 'mindmap',
    },
    { id: 'i05l1-q1', kind: 'question', questionId: 'iq-05-1' },
    { id: 'i05l1-q2', kind: 'question', questionId: 'iq-05-2' },
    { id: 'i05l1-q3', kind: 'question', questionId: 'iq-05-3' },
  ],

  'ind-05-l2': [
    {
      id: 'i05l2-hook',
      kind: 'hook',
      title: 'Trik hitung tanda minus paling anti-salah di CLD',
      story:
        'Loop di Causal Loop Diagram cuma punya dua sifat: Reinforcing (R — efek bola salju makin besar) atau Balancing (B — rem penyeimbang menuju target). Kuncinya super simpel: cukup hitung jumlah tanda minus (−) di sepanjang satu putaran!',
      highlights: [
        { label: 'Jumlah (−) GENAP', value: 'Reinforcing (R)', note: '0, 2, 4 minus → efek membesar' },
        { label: 'Jumlah (−) GANJIL', value: 'Balancing (B)', note: '1, 3, 5 minus → rem penyeimbang' },
      ],
      promptQuestion: 'Kalau ada loop berisi 2 tanda positif (+) dan 2 tanda negatif (−), loop itu R atau B?',
    },
    {
      id: 'i05l2-mc',
      kind: 'mini_check',
      title: 'Cek cepat polaritas loop CLD!',
      question: 'Sebuah putaran feedback punya 3 panah negatif (−) dan 2 panah positif (+). Sifat loop tersebut adalah...',
      options: [
        'Reinforcing (R), karena ada lebih banyak panah negatif',
        'Balancing (B), karena jumlah panah negatifnya GANJIL (3)',
        'Netral, karena tanda positif dan negatif saling menghilangkan',
      ],
      correctIndex: 1,
      feedbackCorrect: 'Tepat! Perkalian tanda: (−) × (−) × (−) = (−). Jumlah minus ganjil selalu berarti Balancing (B).',
      feedbackWrong: 'Jangan lihat selisihnya, kalikan tandanya! Tiga tanda minus dikalikan menghasilkan minus → Balancing (B).',
      takeaway: 'GENAP (0, 2, 4) = R (bola salju) | GANJIL (1, 3, 5) = B (penyeimbang).',
    },
    {
      id: 'i05l2-sort',
      kind: 'sorter',
      title: 'Pilah cepat: Loop Reinforcing (R) atau Balancing (B)?',
      prompt: 'Hitung jumlah tanda negatif (−) di setiap cerita feedback loop pabrik berikut.',
      buckets: [
        { id: 'R', label: 'Reinforcing (R)', hint: 'Jumlah (−) genap: 0, 2, 4' },
        { id: 'B', label: 'Balancing (B)', hint: 'Jumlah (−) ganjil: 1, 3, 5' },
      ],
      items: [
        { text: 'Pelanggan puas (+) → rekomendasi teman (+) → pelanggan baru makin banyak (+)', bucketId: 'R', why: '0 tanda negatif (genap) → efek bola salju Reinforcing (R).' },
        { text: 'Stok gudang kurang → pesan bahan baku (+) → stok naik (+) → kekurangan berkurang (−)', bucketId: 'B', why: '1 tanda negatif (ganjil) → mengembalikan stok ke target Balancing (B).' },
        { text: 'Cacat naik → lembur naik (+) → kelelahan naik (+) → cacat makin naik (+)', bucketId: 'R', why: '0 tanda negatif → lingkaran setan yang makin membesar (R).' },
        { text: 'Panas mesin naik → sensor pendingin aktif (+) → suhu turun (−)', bucketId: 'B', why: '1 tanda negatif (ganjil) → rem penstabil suhu (B).' },
      ],
      takeaway: 'Kalau efeknya balik memperbesar perubahan awal = R. Kalau balik mengerem ke target = B.',
    },
    {
      id: 'i05l2-concept',
      kind: 'concept',
      title: 'Kenapa Delay & Fixes that Fail bikin pabrik pusing?',
      body: 'Dalam sistem nyata, tindakan kita tidak langsung bereaksi detik itu juga — ada jeda waktu (delay). Kalau operator tidak sabar dan terus menaikkan pesanan saat barang masih di jalan, stok akhirnya membludak (overshoot / Bullwhip Effect).',
      points: [
        { term: 'Delay (Jeda waktu)', desc: 'Ditandai garis ganda (||) pada panah CLD; memicu osilasi dan overshoot.' },
        { term: 'Fixes that Fail', desc: 'Solusi tambal sulam menekan gejala cepat lewat loop B, tetapi diam-diam memicu efek samping loop R yang memperparah masalah nanti.' },
      ],
      deepDive: {
        title: 'Rumus Polaritas Loop CLD',
        body: 'Secara matematis, polaritas sebuah siklus tertutup ditentukan oleh tanda hasil kali seluruh link di sepanjang loop tersebut.',
        latex: '\\text{Polaritas} = (-1)^{n_-} \\implies n_- \\text{ genap} \\Rightarrow R,\\quad n_- \\text{ ganjil} \\Rightarrow B',
      },
    },
    {
      id: 'i05l2-viz',
      kind: 'viz',
      title: 'Uji Polaritas & Efek Delay di Lab CLD',
      mission: 'Ubah tanda (+) atau (−) pada panah loop dan naikkan delay untuk melihat perubahan dari Balancing stabil menjadi osilasi.',
      vizType: 'ind_cld',
      vizMode: 'cld',
    },
    { id: 'i05l2-q4', kind: 'question', questionId: 'iq-05-4' },
    { id: 'i05l2-q5', kind: 'question', questionId: 'iq-05-5' },
    { id: 'i05l2-q6', kind: 'question', questionId: 'iq-05-6' },
  ],

  'ind-05-l3': [
    {
      id: 'i05l3-trap',
      kind: 'trap',
      title: 'Jebakan CLD: banyak tanda (−) belum tentu Balancing!',
      myth: 'Kalau ada 2 atau 4 panah negatif (−), loop itu pasti Balancing karena banyak minusnya.',
      fact: 'Dua minus dikalikan jadi POSITIF! (−1)² = +1. Jadi 0, 2, 4 tanda minus semuanya Reinforcing (R). Hanya jumlah GANJIL (1, 3, 5) yang Balancing (B).',
    },
    {
      id: 'i05l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Berpikir Sistemik',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-06: Implementasi Time Study
  // ═══════════════════════════════════════════════════════════
  'ind-06-l1': [
    {
      id: 'i06l1-hook',
      kind: 'hook',
      title: 'Berapa detik sih waktu "normal" merakit satu kipas?',
      story:
        'Kalau manajer menargetkan 100 kipas per hari tanpa mengukur dulu, bisa-bisa targetnya kemustahilan atau malah terlalu santai! Time Study memberi 4 cara mengukur kerja dan 7 langkah baku pakai stopwatch.',
      promptQuestion: 'Jangan sampai urutannya kebalik: sebelum menghitung rata-rata, apa yang harus dilakukan dulu?',
    },
    {
      id: 'i06l1-fc',
      kind: 'flashcard_deck',
      title: 'Hafalkan 4 Metode Pengukuran Kerja',
      mnemonic: {
        code: 'H · S · P · W',
        expansion: 'Historical Time · Stopwatch Time Study (STS) · Predetermined Time Standard (PTS) · Work Sampling',
      },
      cards: [
        {
          front: 'Historical Time',
          cue: 'Lihat arsip lama',
          back: 'Memakai catatan waktu produksi masa lalu. Cepat dan murah, tapi bisa ikut membawa kebiasaan kerja yang tidak efisien.',
        },
        {
          front: 'Stopwatch Time Study (STS)',
          cue: 'Langsung pegang stopwatch',
          back: 'Mengamati dan mencatat waktu aktual operator yang sedang bekerja di lantai pabrik secara langsung.',
        },
        {
          front: 'Predetermined Time Standard (PTS)',
          cue: 'Tabel waktu gerak baku (mis. MTM)',
          back: 'Menjumlahkan waktu baku tiap gerakan mikro sebelum proses produksi fisik bahkan dimulai.',
        },
        {
          front: 'Work Sampling',
          cue: 'Observasi acak tanpa stopwatch',
          back: 'Mencatat secara acak apakah pekerja sedang "bekerja" atau "menganggur" untuk menghitung proporsi waktu produktif.',
        },
      ],
    },
    {
      id: 'i06l1-seq',
      kind: 'sequence_order',
      title: 'Susun 7 langkah baku Stopwatch Time Study (STS)',
      prompt: 'Urutkan dari tahap persiapan pertama hingga lahirnya waktu baku (Standard Time).',
      mnemonic: 'S-D-O-E-M-C-D: Select → Define → Obtain → Extend → Measure → Compute → Determine.',
      stepsInOrder: [
        { label: 'Select', detail: 'Memilih pekerjaan yang akan diukur.' },
        { label: 'Define', detail: 'Mendefinisikan metode baku dan memecah elemen kerja.' },
        { label: 'Obtain & Record', detail: 'Mengamati dan mencatat waktu siklus dari sampel.' },
        { label: 'Extend', detail: 'Memeriksa kelengkapan data, membuang outlier, dan menghitung rata-rata.' },
        { label: 'Measure', detail: 'Menilai Performance Rating (kecepatan kerja operator).' },
        { label: 'Compute', detail: 'Menghitung Normal Time (NT = OT × PR).' },
        { label: 'Determine', detail: 'Menetapkan Allowance lalu menghitung Standard Time (ST).' },
      ],
      whyOrderMatters: 'Kamu tidak boleh langsung menilai Performance Rating atau menambah Allowance sebelum elemen kerja jelas dan outlier dibuang!',
    },
    {
      id: 'i06l1-viz',
      kind: 'viz',
      title: 'Telusuri Alur 7 Langkah STS',
      mission: 'Buka tiap langkah di diagram Time Study untuk memeriksa kapan outlier disaring dan di mana rating masuk.',
      vizType: 'ind_timestudy',
      vizMode: 'steps',
    },
    { id: 'i06l1-q1', kind: 'question', questionId: 'iq-06-1' },
    { id: 'i06l1-q2', kind: 'question', questionId: 'iq-06-2' },
    { id: 'i06l1-q3', kind: 'question', questionId: 'iq-06-3' },
  ],

  'ind-06-l2': [
    {
      id: 'i06l2-hook',
      kind: 'hook',
      title: 'Satu persen allowance, dua rumus yang beda tipis!',
      story:
        'Ini soal hitungan paling sering jadi jebakan di PTSI! Setelah dapat Observed Time (OT) dan Normal Time (NT), kita wajib memberi kelonggaran (allowance) untuk kelelahan dan ke toilet. Tapi hati-hati: ada DUA rumus Allowance Factor!',
      promptQuestion: 'Lebih besar mana: 1 + 0,20 atau 1 / (1 − 0,20)? Yuk kita cek pelan-pelan!',
    },
    {
      id: 'i06l2-formula',
      kind: 'formula_reveal',
      title: 'Rantai OT → NT → ST dan Dual Allowance Factor',
      plainWords:
        'Pertama rata-ratakan hasil stopwatch (OT). Kedua kalikan dengan rating kecepatan operator agar setara pekerja normal (NT). Ketiga kalikan dengan faktor kelonggaran (AF) sesuai basis waktunya.',
      latex: 'NT = OT \\times PR, \\qquad ST = NT \\times AF',
      symbols: [
        { symbol: 'AF_job = 1 + A', meaning: 'Basis waktu kerja efektif (mis. A=20% → 1,20).' },
        { symbol: 'AF_day = 1 / (1 − A)', meaning: 'Basis total jam hari kerja (mis. A=20% → 1,25).' },
      ],
      quickCheck: 'Selisih eksaknya selalu lebih besar di AF_day! Untuk A=20%, 1,25 lebih besar dari 1,20 sebesar 0,05 (≈ 4,17%).',
      deepDive: {
        title: 'Mengapa AF_day Selalu Lebih Besar dari AF_job?',
        body: 'Jika 20% dari total hari kerja hilang untuk istirahat, waktu kerja tersisa hanya 80%. Maka setiap 1 menit kerja efektif membutuhkan 1/0,80 = 1,25 menit jadwal hari kerja.',
        latex: '\\frac{1}{1 - A} - (1 + A) = \\frac{A^2}{1 - A} > 0 \\quad (0 < A < 1)',
      },
    },
    {
      id: 'i06l2-seq',
      kind: 'sequence_order',
      title: 'Rantai hitung Time Study anti-lompat',
      prompt: 'Susun urutan perhitungan dari data mentah stopwatch sampai jumlah operator yang dibutuhkan.',
      stepsInOrder: [
        { label: 'Buang data outlier yang janggal' },
        { label: 'Hitung Observed Time (OT = rata-rata siklus)' },
        { label: 'Hitung Normal Time (NT = OT × PR)' },
        { label: 'Kalikan Allowance Factor untuk Standard Time (ST)' },
        { label: 'Hitung output shift & kebutuhan jumlah operator' },
      ],
    },
    {
      id: 'i06l2-viz',
      kind: 'viz',
      title: 'Kalkulator Interaktif OT, NT, ST & Dual AF',
      mission: 'Coba ubah nilai Allowance A dari 10% sampai 30% dan amati selisih antara rumus AF_job = 1+A dan AF_day = 1/(1−A) semakin melebar!',
      vizType: 'ind_timestudy',
      vizMode: 'calculator',
    },
    { id: 'i06l2-q4', kind: 'question', questionId: 'iq-06-4' },
    { id: 'i06l2-q5', kind: 'question', questionId: 'iq-06-5' },
    { id: 'i06l2-q6', kind: 'question', questionId: 'iq-06-6' },
  ],

  'ind-06-l3': [
    {
      id: 'i06l3-trap',
      kind: 'trap',
      title: 'Jebakan angka Time Study: salah basis Allowance!',
      myth: 'Rumus ST = NT × (1 + A) dan ST = NT / (1 − A) selalu memberi hasil sama.',
      fact: 'TIDAK sama! Selalu lebih besar 1/(1−A) dengan selisih A²/(1−A). Baca teliti apakah soal menyebut persentase dari "waktu kerja efektif" atau dari "total hari kerja".',
      quickExample: 'Dengan NT = 10 mnt dan A = 20%: versi (1+A) = 12,0 mnt; versi 1/(1−A) = 12,5 mnt.',
    },
    {
      id: 'i06l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Numerik Time Study',
    },
  ],
};
