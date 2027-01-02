import type { LessonStep } from '../types/academy';

/**
 * Handcrafted Duolingo-Math-style progressive flows for Economics Topics 1–6 (18 lessons).
 * Written specifically for Indonesian 11th-grade high school students preparing for IE ITS 22nd 2027.
 * All competition-level rigor, formulas, derivations, and case studies remain intact inside
 * bite-sized steps and expandable `deepDive` cards.
 */
export const ECON_FLOWS_A: Record<string, LessonStep[]> = {
  // =========================================================================
  // ECON-01: Konsep dan Permasalahan Ekonomi (Kelangkaan, 3 Konsep, PPF)
  // =========================================================================
  'econ-01-l1': [
    {
      id: 'e01l1-hook',
      kind: 'hook',
      title: 'Uang jajan Rp50.000, keinginan Rp200.000',
      story:
        'Bayangkan sepulang sekolah kamu punya Rp50.000 di dompet. Kamu pengen beli kopi susu, makan ayam geprek, top up game, dan menabung buat tiket konser. Semuanya enak — tapi dompetmu cuma cukup untuk sebagian.',
      promptQuestion:
        'Nah, seluruh ilmu ekonomi sebenarnya berangkat dari satu benturan sederhana ini: maunya banyak, sumber dayanya terbatas.',
      highlights: [
        { label: 'Keinginan manusia', value: 'Tak terbatas', note: 'Selalu nambah tiap waktu' },
        { label: 'Sumber daya', value: 'Terbatas', note: 'Uang, waktu, mesin, lahan' },
      ],
    },
    {
      id: 'e01l1-concept-scarcity',
      kind: 'concept',
      phaseLabel: 'Ide Inti',
      title: 'Kelangkaan memaksa kita memilih',
      body: 'Dalam ekonomi, kelangkaan (scarcity) bukan berarti barangnya punah. Artinya, sumber daya yang ada — waktu, tenaga kerja, tanah, modal, dan bahan baku — tidak cukup untuk memenuhi semua keinginan sekaligus.',
      analogy: {
        label: 'Analogi cepat',
        text: 'Jam malam belajar cuma 2 jam. Kalau dipakai main game 2 jam, berarti belajar Fisika malam itu otomatis hilang. Inilah trade-off.',
      },
      deepDive: {
        title: '4 Faktor Produksi (Versi Lomba)',
        body: 'Dalam industri dan lomba IE ITS, sumber daya terbatas biasanya dikelompokkan menjadi empat faktor produksi utama:',
        bullets: [
          'Tanah / Sumber Daya Alam (Land): lahan pabrik, air, tambang, energi.',
          'Tenaga Kerja (Labor): jam kerja manusia, keahlian teknisi, operator.',
          'Modal (Capital): mesin CNC, gedung, komputer, alat produksi (bukan sekadar uang tunai).',
          'Kewirausahaan (Entrepreneurship): kemampuan menggabungkan ketiga faktor di atas dan menanggung risiko.',
        ],
      },
    },
    {
      id: 'e01l1-mc-oc',
      kind: 'mini_check',
      title: 'Tebak dulu sebelum lihat rumus!',
      question:
        'Kamu punya 2 jam bebas. Tiga pilihanmu: (1) Belajar Matematika, (2) Kerja part-time dapat Rp60.000, (3) Tidur siang. Kalau kamu memilih belajar Matematika, apa biaya peluangmu (opportunity cost)?',
      options: [
        'Rp0, karena belajar di rumah gratis',
        'Rp60.000 dari kerja part-time (alternatif terbaik berikutnya)',
        'Rp60.000 ditambah tidur siang sekaligus',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Tepat banget! Kamu hanya bisa memilih SATU alternatif lain dalam 2 jam itu. Jadi yang hilang hanya alternatif terbaik berikutnya.',
      feedbackWrong:
        'Hampir! Walau tidak keluar uang tunai, kamu kehilangan kesempatan terbaik yang tidak jadi diambil: upah Rp60.000 (bukan semuanya dijumlahkan).',
      takeaway: 'Biaya peluang = nilai SATU alternatif terbaik yang dikorbankan.',
    },
    {
      id: 'e01l1-concept-3principles',
      kind: 'concept',
      phaseLabel: '3 Kacamata Ekonom',
      title: 'Tiga prinsip biar keputusanmu selalu masuk akal',
      body: 'Para ekonom dan insinyur industri selalu mengecek keputusan lewat tiga kacamata sederhana ini:',
      points: [
        {
          term: '1. Biaya Oportunitas',
          desc: 'Hitung bukan cuma uang keluar (eksplisit), tapi juga kesempatan terbaik yang hilang (implisit).',
        },
        {
          term: '2. Marginalisme',
          desc: 'Keputusan itu soal "nambah 1 lagi nggak?" — tambah terus selama manfaat tambahan (MB) > biaya tambahan (MC), berhenti tepat saat MB = MC.',
        },
        {
          term: '3. Pasar Efisien (No Free Lunch)',
          desc: 'Kalau ada celah untung mudah tanpa risiko, orang langsung menyerbu sampai harganya kembali wajar.',
        },
      ],
      deepDive: {
        title: 'Penurunan Formal: Biaya Ekonomi & Optimasi Marginal',
        body: 'Laba akuntansi hanya menghitung arus kas keluar, sedangkan laba ekonomi ikut mengurangi biaya implisit. Sementara untuk jumlah output/lembur, manfaat bersih mencapai puncak saat turunannya nol:',
        latex: '\\text{OC} = C_{\\text{eksplisit}} + C_{\\text{implisit}} \\qquad\\text{dan}\\qquad \\Delta NB = MB - MC = 0 \\implies MB = MC',
      },
    },
    {
      id: 'e01l1-example-coffee',
      kind: 'example_walk',
      title: 'Buka kedai kopi sendiri vs kerja kantoran',
      scenario:
        'Raka bergaji Rp8 juta/bulan sebagai engineer. Dia mau keluar kerja dan buka kedai kopi di ruko milik ayahnya (sebelumnya disewakan Rp3 juta/bulan). Biaya bahan & listrik Rp12 juta/bulan. Omzet kedai Rp21 juta/bulan. Untung atau rugi?',
      steps: [
        {
          label: 'Cek uang tunai yang keluar (eksplisit)',
          explanation: 'Raka hanya membayar bahan kopi, cup, dan listrik langsung dari kasnya.',
          math: 'C_{\\text{eksplisit}} = \\text{Rp12 juta}',
        },
        {
          label: 'Cek yang hilang diam-diam (implisit)',
          explanation: 'Karena buka kedai, Raka batal terima gaji Rp8 juta dan batal terima sewa ruko Rp3 juta.',
          math: 'C_{\\text{implisit}} = 8 + 3 = \\text{Rp11 juta}',
        },
        {
          label: 'Hitung laba ekonomi sebenarnya',
          explanation: 'Sekilas di buku kas terlihat untung Rp9 juta (21 − 12), tapi setelah dikurangi biaya peluang Rp11 juta, hasilnya minus!',
          math: '\\pi_{\\text{ekonomi}} = 21 - (12 + 11) = -\\text{Rp2 juta/bulan}',
        },
      ],
      conclusion: 'Secara ekonomi Raka rugi Rp2 juta/bulan. Supaya benar-benar impas, omzet minimal harus Rp23 juta/bulan.',
      tip: 'Di soal lomba, jangan tertipu "gedung milik sendiri = gratis"! Tetap hitung harga sewanya sebagai biaya implisit.',
    },
    {
      id: 'e01l1-compare-micro-macro',
      kind: 'compare',
      title: 'Mikro vs Makro + Absolut vs Komparatif',
      intro: 'Dua pasangan istilah ini paling sering muncul di soal pilihan ganda dasar:',
      left: {
        title: 'Mikroekonomi',
        subtitle: 'Zoom in (1 pelaku / 1 pasar)',
        points: ['Harga beras di pasar induk', 'Tarif ojek online', 'Biaya produksi 1 pabrik'],
        example: 'Analogi: memeriksa 1 pohon di hutan.',
      },
      right: {
        title: 'Makroekonomi',
        subtitle: 'Zoom out (seluruh negara)',
        points: ['Inflasi & pertumbuhan PDB', 'Suku bunga BI-Rate', 'Tingkat pengangguran nasional'],
        example: 'Analogi: melihat hutan secara keseluruhan dari udara.',
      },
      ruleOfThumb: 'Ingat: kalau menyangkut 1 perusahaan/konsumen/produk → Mikro. Kalau menyangkut skala negara → Makro.',
      deepDive: {
        title: 'Studi Kasus Keunggulan Komparatif (Outsourcing Pabrik)',
        body: 'Pabrik X merakit 10 rangka atau 20 baterai/hari; Mitra Y merakit 6 rangka atau 18 baterai/hari. Meski X unggul absolut di keduanya, cek biaya peluangnya: di X, 1 baterai mengorbankan 10/20 = 0,5 rangka; di Y, 1 baterai hanya mengorbankan 6/18 = 0,33 rangka. Karena 0,33 < 0,5, total output terbesar tercapai jika X fokus rangka dan Y fokus baterai (outsourcing)!',
      },
    },
    {
      id: 'e01l1-viz',
      kind: 'viz',
      title: 'Coba lihat trade-off nyata di kurva PPF',
      mission:
        'Geser titik produksi di sepanjang batas kurva untuk merasakan langsung: setiap tambahan satu barang selalu meminta pengorbanan barang lain.',
      watchFor: 'Bandingkan saat titik berada di dalam kurva (masih longgar) vs tepat di garis kurva (harus memilih!).',
      vizType: 'econ_ppf',
      vizMode: 'basics',
    },
    { id: 'e01l1-q1', kind: 'question', questionId: 'eq-01-1' },
    { id: 'e01l1-q2', kind: 'question', questionId: 'eq-01-2' },
    { id: 'e01l1-q3', kind: 'question', questionId: 'eq-01-3' },
  ],

  'econ-01-l2': [
    {
      id: 'e01l2-hook',
      kind: 'hook',
      title: 'Pabrik cuma punya 1 jadwal mesin',
      story:
        'Misalkan ekskulmu jualan dua barang di bazar: es teh dan brownies. Dapur & tenaga terbatas. Makin banyak waktu dipakai bikin brownies, makin sedikit es teh yang bisa dibuat. Kalau kita gambar batas maksimum semua kombinasi keduanya, jadilah kurva PPF.',
      promptQuestion:
        'PPF (Production Possibility Frontier) sebenarnya cuma "peta batas kemampuan maksimal" — bukan grafik yang menakutkan!',
    },
    {
      id: 'e01l2-viz-ppf',
      kind: 'viz',
      title: 'Mainkan titik produksi di dalam, di garis, dan di luar kurva',
      mission:
        'Geser titik produksi ke dalam kurva (H), tepat di garis kurva (G), lalu ke luar kurva (F). Coba juga geser slider teknologi ke kanan.',
      watchFor:
        'Perhatikan kapan pabrik bisa menambah kedua barang sekaligus tanpa pengorbanan, dan kapan harus mengorbankan salah satunya.',
      vizType: 'econ_ppf',
      vizMode: 'shift',
    },
    {
      id: 'e01l2-concept-hgf',
      kind: 'concept',
      phaseLabel: '3 Zona Penting',
      title: 'Arti titik H, G, dan F di peta PPF',
      body: 'Cukup ingat tiga huruf ini seperti status energi baterai HP:',
      points: [
        {
          term: 'Titik H (di dalam kurva)',
          desc: 'Masih ada tenaga/mesin menganggur (inefisien). Pindah dari H ke garis tidak perlu mengorbankan barang apa pun!',
        },
        {
          term: 'Titik G (tepat pada kurva)',
          desc: 'Sudah mentok & efisien! Mau tambah X wajib mengurangi Y.',
        },
        {
          term: 'Titik F (di luar kurva)',
          desc: 'Belum terjangkau dengan mesin & teknologi sekarang. Baru bisa tercapai kalau kurva bergeser keluar atau lewat perdagangan.',
        },
      ],
    },
    {
      id: 'e01l2-mc-concave',
      kind: 'mini_check',
      title: 'Kenapa garis PPF melengkung cembung keluar?',
      question:
        'Daerah punya 50 ha sawah subur datar dan 50 ha lereng berbatu. Kalau awalnya nanam sedikit padi lalu dipaksa nanam padi sampai ke lereng berbatu, apa yang terjadi pada pengorbanan hasil sawit?',
      options: [
        'Pengorbanannya selalu sama rata di setiap hektare',
        'Pengorbanannya makin lama makin besar karena lahan kurang cocok',
        'Pengorbanannya makin kecil karena semua tanah makin subur',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Nah! Karena tanah tidak semua cocok untuk satu tanaman, memaksa memperluas produksi ke lahan kurang cocok membuat pengorbanan makin besar (Increasing Opportunity Cost).',
      feedbackWrong:
        'Coba bayangkan nanam padi di lereng berbatu — hasilnya kecil tapi kamu sudah kehilangan banyak sawit! Jadi pengorbanannya justru membesar.',
      takeaway: 'Increasing Opportunity Cost itulah alasan kurva PPF melengkung keluar (cekung terhadap titik asal).',
    },
    {
      id: 'e01l2-compare-shift',
      kind: 'compare',
      title: 'Mengurangi pengangguran vs Pertumbuhan ekonomi',
      intro: 'Ini jebakan paling sering keluar di soal lomba:',
      left: {
        title: 'Bergerak dari H ke G',
        subtitle: 'Kurva PPF DIAM',
        points: ['Memakai mesin yang tadinya nganggur', 'Mengurangi pengangguran', 'Perbaikan efisiensi (Lean)'],
      },
      right: {
        title: 'Kurva bergeser keluar',
        subtitle: 'Pertumbuhan Ekonomi',
        points: ['Teknologi baru / robot otomatis', 'Tambahan jumlah mesin atau pekerja terdidik', 'Bisa miring 1 sisi jika teknologi hanya untuk 1 barang'],
      },
      ruleOfThumb: 'Beli mesin baru / teknologi baru = geser kurva keluar. Pakai mesin lama lebih rajin = pindah dari dalam ke garis.',
      deepDive: {
        title: 'Rumus Uji Titik & Opportunity Cost Lokal',
        body: 'Pada model PPF elips (X/X_max)² + (Y/Y_max)² = 1, substitusi koordinat (X, Y) langsung menunjukkan posisi H/G/F:',
        latex: 'S = \\left(\\frac{X}{X_{\\max}}\\right)^2 + \\left(\\frac{Y}{Y_{\\max}}\\right)^2 \\quad (S<1:\\text{H},\\; S=1:\\text{G},\\; S>1:\\text{F})',
        bullets: [
          'Kemiringan garis singgung menunjukkan biaya peluang lokal: OC_X = |dY/dX| = (Y_max²/X_max²) · (X/Y).',
          'Saat X membesar, OC_X membesar — bukti matematis increasing opportunity cost.',
        ],
      },
    },
    {
      id: 'e01l2-example',
      kind: 'example_walk',
      title: 'Hitung kapasitas yang terbuang (slack)',
      scenario:
        'Sebuah pabrik memiliki batas produksi (X/100)² + (Y/80)² = 1 (X = motor listrik, Y = panel surya). Sekarang produksi masih (60, 40). Berapa tambahan panel surya gratis yang bisa dibuat tanpa mengurangi motor listrik?',
      steps: [
        {
          label: 'Cek apakah pabrik sudah mentok (nilai S)',
          explanation: 'Masukkan X = 60 dan Y = 40 ke rumus elips.',
          math: 'S = (60/100)^2 + (40/80)^2 = 0{,}36 + 0{,}25 = 0{,}61 < 1',
        },
        {
          label: 'Cari batas maksimal Y saat X tetap 60',
          explanation: 'Karena S < 1 (titik H), kita masih punya ruang sampai S = 1.',
          math: '(Y_{\\max}/80)^2 = 1 - 0{,}36 = 0{,}64 \\implies Y_{\\max} = 80 \\times 0{,}8 = 64',
        },
        {
          label: 'Kurangi dengan produksi sekarang',
          explanation: 'Selisih itulah kapasitas yang tadinya terbuang percuma.',
          math: '64 - 40 = 24 \\text{ panel surya}',
        },
      ],
      conclusion: 'Pabrik bisa menambah 24 panel surya tanpa mengorbankan 1 pun motor listrik karena posisi (60, 40) masih di dalam kurva.',
    },
    { id: 'e01l2-q4', kind: 'question', questionId: 'eq-01-4' },
    { id: 'e01l2-q5', kind: 'question', questionId: 'eq-01-5' },
    { id: 'e01l2-q6', kind: 'question', questionId: 'eq-01-6' },
  ],

  'econ-01-l3': [
    {
      id: 'e01l3-trap',
      kind: 'trap',
      title: '3 jebakan langganan di soal Kelangkaan & PPF',
      myth: 'Kalau pabrik mengurangi pekerja nganggur atau pengangguran turun, kurva PPF pasti bergeser keluar.',
      fact: 'Salah! Pengangguran turun cuma memindahkan titik dari DALAM kurva (H) menuju GARIS kurva (G). Kurva baru bergeser keluar kalau kapasitas/teknologi bertambah.',
      whyItMatters: 'Soal lomba sering menyamakan "naik produksi" dengan "pertumbuhan ekonomi". Selalu tanya dulu: apakah kapasitasnya bertambah, atau cuma mulai dipakai?',
      quickExample: 'Negara A: 10 baju atau 5 sepatu; Negara B: 8 baju atau 2 sepatu. OC 1 sepatu di A = 2 baju, di B = 4 baju → A unggul komparatif sepatu (rentang tukar: 2 < 1 sepatu < 4 baju).',
    },
    {
      id: 'e01l3-mc',
      kind: 'mini_check',
      title: 'Pemanasan cepat sebelum ujian!',
      question:
        'Pabrik A punya mesin baru khusus perakitan baterai listrik (tidak memengaruhi jalur rangka). Bagaimana bentuk perubahan kurva PPF?',
      options: [
        'Seluruh kurva bergeser keluar secara sejajar',
        'Ujung sumbu baterai bergeser keluar, ujung sumbu rangka tetap',
        'Kurva tidak berubah, hanya titik bergeser sepanjang kurva',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Mantap! Teknologi yang spesifik ke satu barang hanya memperlebar ujung sumbu barang tersebut (pergeseran asimetris).',
      feedbackWrong:
        'Ingat: mesin baru hanya mempercepat baterai, bukan rangka. Jadi sumbu baterai melebar keluar sementara titik potong rangka tetap.',
    },
    {
      id: 'e01l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Kelangkaan, PPF & Keunggulan',
      intro: '12 soal dari Dasar hingga Sangat Susah. Kerjakan pelan-pelan, baca setiap angka dengan teliti!',
    },
  ],

  // =========================================================================
  // ECON-02: Struktur Pasar (PP, Monopoli, Oligopoli, Persaingan Monopolistik)
  // =========================================================================
  'econ-02-l1': [
    {
      id: 'e02l1-hook',
      kind: 'hook',
      title: 'Kenapa harga bensin sama, tapi harga kopi beda-beda?',
      story:
        'Di pasar tradisional, puluhan pedagang jual bawang merah yang sama persis — satu naikkan harga sedikit, pembeli langsung pindah. Tapi kalau listrik rumahmu cuma disediakan satu perusahaan (PLN), kamu nggak bisa pindah ke pedagang sebelah!',
      promptQuestion:
        'Cara pedagang menentukan harga tergantung satu hal: seberapa banyak pesaingnya dan seberapa unik barangnya.',
    },
    {
      id: 'e02l1-concept-4factors',
      kind: 'concept',
      phaseLabel: '4 Kunci Penentu',
      title: 'Tebak jenis pasar pakai 4 pertanyaan simpel',
      body: 'Daripada menghafal tabel panjang, cukup tanya 4 hal ini setiap melihat suatu industri:',
      points: [
        { term: '1. Jumlah penjual', desc: 'Ribu-ribu, beberapa raksasa saja, atau cuma 1 pemain tunggal?' },
        { term: '2. Jenis produk', desc: 'Kembar identik (homogen) atau beda rasa/merek (terdiferensiasi)?' },
        { term: '3. Hambatan masuk', desc: 'Gampang buka toko baru, atau butuh modal triliunan & izin negara?' },
        { term: '4. Kekuatan harga', desc: 'Cuma ngikut harga pasar (price taker) atau bisa tentuin sendiri (price maker)?' },
      ],
    },
    {
      id: 'e02l1-mc-coffee',
      kind: 'mini_check',
      title: 'Coba tebak struktur pasarnya!',
      question:
        'Di daerah kampus ada puluhan kedai kopi susu. Masuk bisnisnya relatif mudah, tapi tiap kedai punya resep gula aren, desain gelas, dan suasana berbeda. Ini pasar apa?',
      options: [
        'Persaingan Sempurna',
        'Persaingan Monopolistik',
        'Oligopoli',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Pas sekali! Penjual banyak & gampang masuk, TAPI produknya beda-beda (terdiferensiasi) sehingga tiap kedai punya penggemar setia dan sedikit kendali harga.',
      feedbackWrong:
        'Cek kata kuncinya: banyak penjual + gampang masuk, tapi tiap kedai punya ciri khas berbeda! Persaingan sempurna hanya kalau produknya 100% identik.',
      takeaway: 'Banyak penjual + produk beda-beda = Persaingan Monopolistik.',
    },
    {
      id: 'e02l1-viz-market',
      kind: 'viz',
      title: 'Bandingkan spektrum 4 struktur pasar',
      mission:
        'Klik keempat struktur pasar di simulator dan perhatikan perubahan kurva permintaan, jumlah penjual, dan kekuatan menentukan harga.',
      watchFor:
        'Lihat bagaimana di Persaingan Sempurna penjual cuma menerima harga (garis datar), sedangkan di Monopoli kurvanya menurun.',
      vizType: 'econ_market',
      vizMode: 'tree',
    },
    {
      id: 'e02l1-compare-all',
      kind: 'compare',
      title: 'Dua ekstrem utama: Sempurna vs Monopoli',
      left: {
        title: 'Persaingan Sempurna',
        subtitle: 'Price taker (ikut pasar)',
        points: ['Penjual sangat banyak', 'Barang kembar identik (beras, gandum)', 'Hambatan masuk nyaris nol', 'Kurva permintaan individu datar (P = MR = AR)'],
      },
      right: {
        title: 'Monopoli Murni',
        subtitle: 'Price maker (atur harga)',
        points: ['Hanya 1 penjual tunggal', 'Tidak ada pengganti dekat', 'Hambatan masuk sangat tinggi (izin, paten, modal)', 'Kurva permintaan menurun (P > MR)'],
      },
      ruleOfThumb: 'Di tengah-tengah keduanya: Persaingan Monopolistik (banyak penjual, barang unik) dan Oligopoli (segelintir raksasa yang saling mengintip strategi).',
      deepDive: {
        title: 'Mengapa Monopoli Alami Bisa Terjadi?',
        body: 'Untuk utilitas seperti pipa air PDAM atau jaringan listrik transmisi, biaya tetap awal (FC) luar biasa besar sehingga membangun dua jaringan paralel justru menaikkan biaya rata-rata per rumah. Maka secara teknis paling efisien bila hanya ada satu penyedia — yang diawasi regulasi pemerintah.',
      },
    },
    { id: 'e02l1-q1', kind: 'question', questionId: 'eq-02-1' },
    { id: 'e02l1-q2', kind: 'question', questionId: 'eq-02-2' },
    { id: 'e02l1-q3', kind: 'question', questionId: 'eq-02-3' },
  ],

  'econ-02-l2': [
    {
      id: 'e02l2-hook',
      kind: 'hook',
      title: 'Kenapa maskapai & operator seluler saling lirik?',
      story:
        'Kalau cuma ada 3–4 operator seluler besar di Indonesia, begitu satu operator banting harga kuota, pesaingnya langsung ikut promo besok pagi. Itulah serunya Oligopoli: nasib keuntunganmu tergantung reaksi pesaing!',
      promptQuestion:
        'Yuk pahami bagaimana perusahaan menentukan harga dan kenapa monopoli bisa merugikan masyarakat (Deadweight Loss).',
    },
    {
      id: 'e02l2-formula-mr',
      kind: 'formula_reveal',
      title: 'Aturan emas laba maksimum di semua pasar',
      plainWords:
        'Mau penjualnya cuma satu atau satu juta, perusahaan tetap mencapai laba maksimum pada jumlah barang saat tambahan pendapatan dari 1 unit terakhir (MR) sama dengan tambahan biayanya (MC).',
      latex: 'MR = MC \\quad\\text{dengan}\\quad \\pi(Q) = TR(Q) - TC(Q)',
      symbols: [
        { symbol: 'MR', meaning: 'Tambahan pemasukan dari menjual 1 unit ekstra (dTR/dQ)' },
        { symbol: 'MC', meaning: 'Tambahan biaya untuk membuat 1 unit ekstra (dTC/dQ)' },
        { symbol: 'π', meaning: 'Laba total (TR − TC)' },
      ],
      deepDive: {
        title: 'Mengapa Monopoli Selalu Memiliki MR < P?',
        body: 'Jika permintaan linear P = a − bQ, maka TR = P·Q = aQ − bQ². Turunannya adalah MR = a − 2bQ — kemiringannya DUA KALI lebih curam dari kurva permintaan! Logikanya: untuk menjual 1 unit ekstra, monopolis harus menurunkan harga tidak hanya untuk unit baru itu, tetapi juga untuk seluruh unit sebelumnya.',
        latex: 'P = a - bQ \\implies MR = a - 2bQ < P',
      },
    },
    {
      id: 'e02l2-example-monopoly',
      kind: 'example_walk',
      title: 'Menghitung laba monopoli & Deadweight Loss',
      scenario:
        'Sebuah monopolis menghadapi permintaan P = 100 − Q dan biaya marginal tetap MC = 20 (tanpa biaya tetap). Mari bandingkan harga monopoli dengan pasar bersaing sempurna!',
      steps: [
        {
          label: 'Cari output monopoli (MR = MC)',
          explanation: 'Karena P = 100 − Q, maka MR = 100 − 2Q (gradien 2× lebih curam).',
          math: '100 - 2Q_m = 20 \\implies Q_m = 40,\\; P_m = 100 - 40 = 60',
        },
        {
          label: 'Hitung laba monopoli',
          explanation: 'Tiap unit dijual 60 dengan biaya 20, dikali 40 unit.',
          math: '\\pi_m = (60 - 20) \\times 40 = 1.600',
        },
        {
          label: 'Bandingkan dengan persaingan sempurna (P = MC)',
          explanation: 'Jika pasar bersaing bebas, output naik sampai P = MC = 20.',
          math: '100 - Q_c = 20 \\implies Q_c = 80',
        },
        {
          label: 'Hitung kesejahteraan yang hilang (Deadweight Loss)',
          explanation: 'Luas segitiga antara Q_m (40) sampai Q_c (80) dengan tinggi selisih harga (60 − 20).',
          math: 'DWL = \\tfrac{1}{2} \\times (80 - 40) \\times (60 - 20) = 800',
        },
      ],
      conclusion: 'Monopoli menahan produksi (40 vs 80) demi mengerek harga (60 vs 20), menciptakan hilangnya kesejahteraan masyarakat (DWL) sebesar 800.',
    },
    {
      id: 'e02l2-mc-cartel',
      kind: 'mini_check',
      title: 'Kenapa kartel sering pecah sendiri?',
      question:
        'Dua perusahaan sepakat kompak menjual mahal agar sama-sama untung besar. Kenapa diam-diam keduanya tergoda untuk "berkhianat" menurunkan harga sedikit?',
      options: [
        'Supaya semua pelanggan pindah ke dia dan untungnya makin besar sendiri',
        'Karena menurunkan harga pasti menurunkan jumlah pembeli',
        'Karena pemerintah mewajibkan kartel memberi diskon',
      ],
      correctIndex: 0,
      feedbackCorrect:
        'Benar! Itulah Prisoner\'s Dilemma: masing-masing tergoda curang demi merebut seluruh pasar — tapi kalau keduanya curang, harga jatuh dan keduanya malah rugi bareng.',
      feedbackWrong:
        'Coba posisikan dirimu sebagai salah satu pemiliknya: kalau pesaingmu patuh menjual mahal, kamu bisa diam-diam jual sedikit lebih murah dan mengambil hampir semua pembeli!',
    },
    {
      id: 'e02l2-viz-conduct',
      kind: 'viz',
      title: 'Eksplorasi strategi & keseimbangan harga',
      mission: 'Bandingkan kondisi Persaingan Sempurna dan Monopoli untuk melihat area laba serta segitiga Deadweight Loss.',
      vizType: 'econ_market',
      vizMode: 'conduct',
    },
    { id: 'e02l2-q4', kind: 'question', questionId: 'eq-02-4' },
    { id: 'e02l2-q5', kind: 'question', questionId: 'eq-02-5' },
    { id: 'e02l2-q6', kind: 'question', questionId: 'eq-02-6' },
  ],

  'econ-02-l3': [
    {
      id: 'e02l3-trap',
      kind: 'trap',
      title: 'Jebakan "MR = P" di soal monopoli',
      myth: 'Untuk mencari output laba maksimum monopoli, tinggal samakan harga P dengan MC (P = MC).',
      fact: 'Salah! P = MC hanya berlaku di Persaingan Sempurna. Untuk monopoli, SELALU cari MR = a − 2bQ dulu baru set MR = MC, lalu masukkan Q ke kurva P (bukan ke MR!) untuk mencari harga jual.',
      whyItMatters: 'Dua kesalahan fatal yang paling sering terjadi: memakai MR = P, atau lupa mengembalikan Q_m ke persamaan P untuk dapat harga.',
    },
    {
      id: 'e02l3-mc',
      kind: 'mini_check',
      title: 'Cek cepat sebelum ujian!',
      question: 'Jika monopolis menghadapi P = 120 − 3Q, berapa persamaan MR-nya?',
      options: ['MR = 120 − 3Q', 'MR = 120 − 6Q', 'MR = 60 − 3Q'],
      correctIndex: 1,
      feedbackCorrect: 'Tepat! Titik potong tetap (120), tapi gradiennya dikali dua (3 × 2 = 6).',
      feedbackWrong: 'Ingat trik cepatnya untuk permintaan linear P = a − bQ: cukup kalikan angka depan Q dengan 2 → MR = a − 2bQ.',
    },
    {
      id: 'e02l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Struktur & Strategi Pasar',
    },
  ],

  // =========================================================================
  // ECON-03: Inflasi (3 Syarat, Pemicu, CPI, Daya Beli & Efek Fisher)
  // =========================================================================
  'econ-03-l1': [
    {
      id: 'e03l1-hook',
      kind: 'hook',
      title: 'Dulu Rp10.000 dapat semangkuk bakso + es teh',
      story:
        'Tanya orang tuamu: zaman mereka SMA, uang Rp10.000 bisa dipakai jajan kenyang sampai pulang. Sekarang? Paling dapat setengah porsi. Padahal kertas uang Rp10.000-nya sama persis!',
      promptQuestion:
        'Kenapa nilai belanjanya menyusut? Karena harga barang-barang secara umum naik terus-menerus. Itu namanya inflasi.',
    },
    {
      id: 'e03l1-concept-3conditions',
      kind: 'concept',
      phaseLabel: 'Jangan Asal Sebut Inflasi',
      title: '3 syarat wajib sebelum disebut inflasi',
      body: 'Harga cabai naik pas musim hujan doang? Belum tentu inflasi! Wajib lolos tiga syarat ini:',
      points: [
        { term: '1. Kenaikan harga', desc: 'Harga memang naik dibanding periode sebelumnya.' },
        { term: '2. Bersifat umum', desc: 'Bukan cuma 1 barang (cabai), tapi sebagian besar barang & jasa ikut naik.' },
        { term: '3. Berlangsung terus-menerus', desc: 'Bukan lonjakan sehari dua hari saat lebaran lalu turun lagi.' },
      ],
    },
    {
      id: 'e03l1-mc-trigger',
      kind: 'mini_check',
      title: 'Diagnosis penyebab inflasi!',
      question:
        'Harga solar dan tarif angkutan logistik tiba-tiba melonjak 30%, sehingga pabrik mie instan menaikkan harga jual walau permintaan pembeli biasa saja. Ini pemicu jenis apa?',
      options: [
        'Demand-Pull Inflation (pembeli terlalu ramai)',
        'Cost-Push Inflation (biaya produksi naik)',
        'Deflasi (harga turun merata)',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Betul! Dorongannya berasal dari sisi biaya produksi & distribusi yang membengkak, sehingga kurva penawaran bergeser ke kiri.',
      feedbackWrong:
        'Perhatikan sumber masalahnya: pembeli tidak lagi rebutan, melainkan biaya bahan/solar pabrik yang naik. Ini dorongan biaya (Cost-Push).',
    },
    {
      id: 'e03l1-compare-causes',
      kind: 'compare',
      title: '3 pemicu utama inflasi',
      left: {
        title: 'Demand-Pull (Tarikan Pembeli)',
        subtitle: 'Terlalu banyak uang mengejar sedikit barang',
        points: ['Contoh: belanja liburan & bansos serentak meledak', 'Kurva AD geser ke KANAN', 'Output & harga sama-sama naik'],
      },
      right: {
        title: 'Cost-Push (Dorongan Biaya)',
        subtitle: 'Biaya bahan baku / energi melambung',
        points: ['Contoh: harga BBM, pupuk, atau kurs impor naik', 'Kurva AS geser ke KIRI', 'Harga naik tapi output turun (stagflasi!)'],
      },
      ruleOfThumb: 'Plus pemicu ketiga: Ekspektasi Inflasi — kalau semua orang yakin besok harga naik, buruh minta naik gaji & toko menaikkan harga duluan sehingga benar-benar terjadi!',
    },
    {
      id: 'e03l1-viz',
      kind: 'viz',
      title: 'Lihat efek inflasi terhadap daya beli uangmu',
      mission: 'Geser tingkat inflasi tahunan dan amati berapa sisa daya beli riil uang Rp1.000.000 setelah beberapa tahun.',
      vizType: 'econ_inflation',
      vizMode: 'causes',
    },
    { id: 'e03l1-q1', kind: 'question', questionId: 'eq-03-1' },
    { id: 'e03l1-q2', kind: 'question', questionId: 'eq-03-2' },
    { id: 'e03l1-q3', kind: 'question', questionId: 'eq-03-3' },
  ],

  'econ-03-l2': [
    {
      id: 'e03l2-hook',
      kind: 'hook',
      title: 'Gaji naik 5%, tapi kok malah terasa makin pas-pasan?',
      story:
        'Misalkan uang saku bulananmu naik dari Rp1.000.000 jadi Rp1.050.000 (+5%). Kedengarannya keren! Tapi kalau harga makanan, ongkos, dan kuota ternyata naik 8%, sebenarnya kamu malah "miskin" sekitar 3% dibanding tahun lalu.',
      promptQuestion:
        'Makanya ekonom selalu membedakan angka nominal (tulisan di amplop) vs angka riil (barang yang benar-benar terbeli).',
    },
    {
      id: 'e03l2-formula-cpi',
      kind: 'formula_reveal',
      title: 'Cara negara mengukur inflasi pakai CPI (IHK)',
      plainWords:
        'BPS membayangkan satu "keranjang belanja" rumah tangga (beras, listrik, bensin, pulsa). Inflasi tahun ini adalah berapa persen kenaikan biaya keranjang itu dibanding tahun lalu.',
      latex: '\\pi_t = \\frac{CPI_t - CPI_{t-1}}{CPI_{t-1}} \\times 100\\%',
      symbols: [
        { symbol: 'CPI_t', meaning: 'Indeks harga tahun ini' },
        { symbol: 'CPI_{t-1}', meaning: 'Indeks harga tahun sebelumnya (WAJIB jadi penyebut!)' },
      ],
      quickCheck: 'Hati-hati! Jika CPI berubah dari 120 ke 132, pembaginya 120 (bukan 100): (132−120)/120 = 10%!',
    },
    {
      id: 'e03l2-formula-fisher',
      kind: 'formula_reveal',
      title: 'Persamaan Fisher: Bunga tabungan vs inflasi',
      plainWords:
        'Kalau bunga tabunganmu 4% tapi inflasi 6%, uangmu secara angka bertambah, tapi secara daya beli sebenarnya susut sekitar 2%!',
      latex: 'r \\approx i - \\pi \\qquad\\left(\\text{eksak: } 1+r = \\frac{1+i}{1+\\pi}\\right)',
      symbols: [
        { symbol: 'i', meaning: 'Suku bunga nominal (tertulis di bank)' },
        { symbol: 'π', meaning: 'Tingkat inflasi' },
        { symbol: 'r', meaning: 'Suku bunga riil (pertumbuhan daya beli asli)' },
      ],
      deepDive: {
        title: 'Kapan Pakai Rumus Aproksimasi vs Eksak?',
        body: 'Saat inflasi rendah (<5%), r ≈ i − π sangat akurat. Namun pada inflasi tinggi (misal 20% atau hiperinflasi), wajib gunakan rumus eksak (1+r) = (1+i)/(1+π) karena selisih perkalian silangnya membesar!',
      },
    },
    {
      id: 'e03l2-example-fisher',
      kind: 'example_walk',
      title: 'Nabung deposito Rp10 juta, beneran cuan?',
      scenario:
        'Kamu menaruh Rp10.000.000 di deposito berbunga nominal i = 10%/tahun saat inflasi π = 6%/tahun. Berapa bunga riil eksaknya?',
      steps: [
        {
          label: 'Cek angka nominal akhir tahun',
          explanation: 'Saldo rekening bertambah 10% menjadi Rp11.000.000.',
          math: '10\\text{ jt} \\times 1{,}10 = 11\\text{ jt}',
        },
        {
          label: 'Bagi dengan kenaikan harga (1 + π)',
          explanation: 'Gunakan Persamaan Fisher eksak agar tepat.',
          math: '1 + r = \\frac{1{,}10}{1{,}06} \\approx 1{,}0377 \\implies r \\approx 3{,}77\\%',
        },
        {
          label: 'Bandingkan dengan aproksimasi cepat',
          explanation: 'Perkiraan cepat i − π = 10% − 6% = 4,00% — dekat tapi sedikit terlalu tinggi dari nilai eksak 3,77%.',
        },
      ],
      conclusion: 'Daya beli riil uangmu tumbuh 3,77% (setara Rp10.377.358 dalam nilai uang awal), bukan 10%.',
    },
    {
      id: 'e03l2-viz-cpi',
      kind: 'viz',
      title: 'Uji sendiri simulasi CPI & daya beli',
      mission: 'Ubah nilai CPI awal, CPI akhir, dan nominal gaji untuk langsung melihat apakah daya belimu naik atau tergerus.',
      vizType: 'econ_inflation',
      vizMode: 'cpi',
    },
    {
      id: 'e03l2-mc',
      kind: 'mini_check',
      title: 'Cek cepat daya beli riil!',
      question:
        'Bunga tabunganmu 5% per tahun, sementara inflasi tahun itu ternyata 7%. Apakah daya beli uangmu bertambah?',
      options: [
        'Bertambah 5%, karena saldo angkanya naik',
        'Berkurang sekitar 2%, karena kenaikan harga lebih cepat dari bunga',
        'Tetap sama persis',
      ],
      correctIndex: 1,
      feedbackCorrect: 'Tepat! Bunga riil ≈ 5% − 7% = −2%, jadi barang yang terbeli justru makin sedikit.',
      feedbackWrong: 'Saldo rekening memang naik 5%, tapi harga belanjaan naik 7%! Jadi secara riil kamu kehilangan sekitar 2% daya beli.',
    },
    { id: 'e03l2-q4', kind: 'question', questionId: 'eq-03-4' },
    { id: 'e03l2-q5', kind: 'question', questionId: 'eq-03-5' },
    { id: 'e03l2-q6', kind: 'question', questionId: 'eq-03-6' },
  ],

  'econ-03-l3': [
    {
      id: 'e03l3-trap',
      kind: 'trap',
      title: 'Jebakan klasik: membagi selisih CPI dengan 100!',
      myth: 'Kalau CPI tahun ke-2 adalah 110 dan tahun ke-3 adalah 121, berarti inflasi tahun ke-3 adalah 121 − 110 = 11%.',
      fact: 'Salah besar! Inflasi tahun ke-3 dihitung dari basis tahun ke-2: (121 − 110) / 110 × 100% = 10%, bukan 11%!',
      whyItMatters: 'Penyebut HANYA boleh 100 kalau kita membandingkan dengan tahun dasar (CPI = 100). Selain itu, wajib bagi dengan CPI tahun sebelumnya.',
    },
    {
      id: 'e03l3-mc',
      kind: 'mini_check',
      title: 'Uji cepat anti-jebakan!',
      question: 'Jika inflasi tahun lalu 5% dan tahun ini turun menjadi 2%, apa artinya untuk harga barang?',
      options: [
        'Harga barang turun 3% dari tahun lalu',
        'Harga barang tetap naik 2%, hanya lajunya melambat (disinflasi)',
        'Terjadi deflasi',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Benar! Inflasi melambat (masih positif > 0%) disebut disinflasi. Deflasi baru terjadi kalau angkanya negatif (< 0%).',
      feedbackWrong:
        'Jangan ketuker antara disinflasi dan deflasi! Selama angkanya masih positif (+2%), harga tetap naik — cuma lebih pelan dibanding tahun lalu.',
    },
    {
      id: 'e03l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Inflasi, CPI & Ekspektasi',
    },
  ],

  // =========================================================================
  // ECON-04: Kebijakan Moneter dan Fiskal
  // =========================================================================
  'econ-04-l1': [
    {
      id: 'e04l1-hook',
      kind: 'hook',
      title: 'Siapa "supir" saat ekonomi kepanasan atau lesu?',
      story:
        'Bayangkan ekonomi Indonesia seperti mobil. Kalau melaju terlalu kencang (inflasi tinggi), harus direm. Kalau mogok/melambat (resesi), harus diinjak gasnya. Di negara kita ada dua pedal besar: pedal Bank Sentral (BI) dan pedal Pemerintah (APBN).',
      promptQuestion:
        'Dua pedal inilah yang disebut Kebijakan Moneter dan Kebijakan Fiskal.',
    },
    {
      id: 'e04l1-compare',
      kind: 'compare',
      title: 'Moneter (BI) vs Fiskal (Pemerintah)',
      left: {
        title: 'Kebijakan Moneter',
        subtitle: 'Pengendali: Bank Indonesia (BI)',
        points: [
          'Mengatur jumlah uang beredar & suku bunga',
          'Alat: BI-Rate, OPT (jual/beli SBN), GWM (cadangan wajib bank)',
          'Ekspansi: turunkan suku bunga → kredit murah → ekonomi gerak',
        ],
      },
      right: {
        title: 'Kebijakan Fiskal',
        subtitle: 'Pengendali: Pemerintah & DPR (APBN)',
        points: [
          'Mengatur belanja negara & pajak',
          'Alat: Belanja infrastruktur, subsidi/bansos (G), tarif pajak (T)',
          'Ekspansi: tambah belanja atau potong pajak → daya beli naik',
        ],
      },
      ruleOfThumb: 'Urusan uang & bunga = Moneter (BI). Urusan pajak & APBN = Fiskal (Pemerintah).',
    },
    {
      id: 'e04l1-mc-rem',
      kind: 'mini_check',
      title: 'Injak gas atau injak rem?',
      question:
        'Inflasi sedang melonjak tinggi karena masyarakat terlalu banyak meminjam uang dan belanja berlebihan. Kebijakan moneter apa yang tepat dilakukan Bank Indonesia?',
      options: [
        'Menurunkan BI-Rate dan GWM agar kredit makin murah',
        'Menaikkan BI-Rate dan GWM (kontraktif) agar uang beredar mengerem',
        'Menurunkan tarif pajak penghasilan (PPh)',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Tepat! Menaikkan suku bunga dan cadangan wajib membuat bank menahan kredit & orang lebih suka menabung — tekanan harga pun mereda.',
      feedbackWrong:
        'Hati-hati! Ingat siapa pelakunya (BI = Moneter, bukan pajak/APBN) dan arahnya: inflasi tinggi butuh REM (kontraktif), jadi naikkan suku bunga & GWM.',
    },
    {
      id: 'e04l1-formula-mult',
      kind: 'formula_reveal',
      title: 'Kenapa Rp1 triliun belanja negara lebih kuat dari Rp1 triliun potong pajak?',
      plainWords:
        'Kalau pemerintah bangun jalan Rp1 triliun, seluruh Rp1 triliun langsung berputar di ekonomi (tukang, semen, makan). Tapi kalau pajak dipotong Rp1 triliun, sebagiannya disimpan di tabungan (saving) oleh rumah tangga — jadi putaran pertamanya lebih kecil!',
      latex: 'k_G = \\frac{1}{1 - MPC} \\qquad\\text{vs}\\qquad k_T = \\frac{-MPC}{1 - MPC}',
      symbols: [
        { symbol: 'MPC', meaning: 'Porsi tambahan uang yang dipakai belanja (misal 0,8 = 80% dibelanjakan)' },
        { symbol: 'k_G', meaning: 'Pengganda belanja pemerintah (jika MPC = 0,8 → 5×)' },
        { symbol: 'k_T', meaning: 'Pengganda pajak (jika MPC = 0,8 → −4×, lebih kecil 1 langkah!)' },
      ],
      deepDive: {
        title: 'Balanced Budget Multiplier = 1',
        body: 'Jika pemerintah menaikkan belanja G sebesar Rp100 miliar DAN membiayainya penuh dengan menaikkan pajak T sebesar Rp100 miliar, dampak totalnya tidak nol! Jumlahkan kedua pengganda: k_G + k_T = 1/(1−MPC) − MPC/(1−MPC) = (1−MPC)/(1−MPC) = +1. Artinya PDB tetap naik sebesar Rp100 miliar!',
      },
    },
    {
      id: 'e04l1-viz',
      kind: 'viz',
      title: 'Simulasikan injak gas vs rem kebijakan',
      mission: 'Ubah stance kebijakan Moneter dan Fiskal lalu lihat arah pergerakan suku bunga, uang beredar, dan permintaan agregat.',
      vizType: 'econ_policy',
      vizMode: 'transmission',
    },
    { id: 'e04l1-q1', kind: 'question', questionId: 'eq-04-1' },
    { id: 'e04l1-q2', kind: 'question', questionId: 'eq-04-2' },
    { id: 'e04l1-q3', kind: 'question', questionId: 'eq-04-3' },
  ],

  'econ-04-l2': [
    {
      id: 'e04l2-hook',
      kind: 'hook',
      title: 'Kenapa harga cabai & beras nggak bisa diobati cuma pakai suku bunga?',
      story:
        'Kalau inflasi datang gara-gara gagal panen atau jalan rusak yang bikin truk telat masuk kota, menaikkan BI-Rate saja tidak akan bikin pohon cabai langsung berbuah! Di situlah BI dan Pemerintah harus kompak bekerja sama.',
      promptQuestion: 'Di Indonesia, tim koordinasi ini bernama TPIP (pusat) dan TPID (daerah).',
    },
    {
      id: 'e04l2-concept-4k',
      kind: 'concept',
      phaseLabel: 'Strategi Nyata Indonesia',
      title: 'Resep 4K untuk menjinakkan inflasi pangan',
      body: 'Tim Pengendalian Inflasi (TPIP/TPID) tidak cuma mengatur bunga, tapi membereskan masalah di lapangan lewat 4 langkah:',
      points: [
        { term: 'Keterjangkauan harga', desc: 'Operasi pasar murah saat harga pokok melonjak.' },
        { term: 'Ketersediaan pasokan', desc: 'Menjaga stok gudang & hasil panen daerah.' },
        { term: 'Kelancaran distribusi', desc: 'Perbaikan jalur tol, pelabuhan, dan rantai dingin.' },
        { term: 'Komunikasi efektif', desc: 'Menenangkan ekspektasi publik biar nggak panic buying!' },
      ],
    },
    {
      id: 'e04l2-example-mix',
      kind: 'example_walk',
      title: 'Dilema bauran kebijakan saat stagflasi ringan',
      scenario:
        'Inflasi naik karena harga energi impor melonjak, sementara daya beli masyarakat kelas bawah ikut melemah. Bagaimana BI dan Pemerintah berkolaborasi?',
      steps: [
        {
          label: 'BI jaga stabilitas nilai tukar & ekspektasi',
          explanation: 'Menahan suku bunga cukup ketat agar rupiah tidak melemah tajam (supaya harga impor tidak makin liar).',
        },
        {
          label: 'Pemerintah beri bantuan terarah (bukan boros merata)',
          explanation: 'Alih-alih belanja massal yang memanaskan inflasi lagi, fokus ke subsidi tepat sasaran untuk menjaga daya beli kelompok rentan & lancarkan logistik pangan.',
        },
      ],
      conclusion: 'Dengan bauran kebijakan (policy mix), inflasi diredam tanpa mematikan perlindungan sosial.',
    },
    {
      id: 'e04l2-mc',
      kind: 'mini_check',
      title: 'Tebak mekanisme OPT!',
      question:
        'Saat bank-bank kebanyakan uang tunai dan BI ingin menyerap kelebihan likuiditas (mengurangi uang beredar), apa yang BI lakukan?',
      options: [
        'BI menjual surat berharga (SBN/SRBI) kepada bank & publik',
        'BI membeli surat berharga dari bank',
        'BI menghapus kewajiban giro wajib minimum (GWM)',
      ],
      correctIndex: 0,
      feedbackCorrect:
        'Cerdas! Bayangkan menukar kertas surat dengan uang tunai: BI menyerahkan surat ke bank, lalu uang tunai ditarik masuk ke BI → uang beredar berkurang.',
      feedbackWrong:
        'Coba ikuti aliran uangnya: kalau BI MENJUAL surat, orang/bank harus membayar pakai uang → uang masuk ke BI → uang beredar menyusut.',
    },
    {
      id: 'e04l2-viz',
      kind: 'viz',
      title: 'Uji efek bauran Moneter + Fiskal',
      mission: 'Coba kombinasikan kebijakan Moneter kontraktif dan Fiskal ekspansif lalu amati arah suku bunga serta output.',
      vizType: 'econ_policy',
      vizMode: 'mix',
    },
    { id: 'e04l2-q4', kind: 'question', questionId: 'eq-04-4' },
    { id: 'e04l2-q5', kind: 'question', questionId: 'eq-04-5' },
    { id: 'e04l2-q6', kind: 'question', questionId: 'eq-04-6' },
  ],

  'econ-04-l3': [
    {
      id: 'e04l3-trap',
      kind: 'trap',
      title: 'Awas ketuker arah OPT & GWM!',
      myth: 'Saat BI membeli SBN di pasar terbuka, uang beredar berkurang karena SBN ditarik BI.',
      fact: 'Kebalik! Ketika BI membeli SBN, BI membayar pakai uang tunai → uang mengalir KELUAR ke masyarakat/bank → uang beredar BERTAMBAH (ekspansif).',
      whyItMatters: 'Selalu ikuti arah UANG-nya, bukan arah kertas suratnya.',
    },
    {
      id: 'e04l3-mc',
      kind: 'mini_check',
      title: 'Cek cepat pengganda fiskal!',
      question: 'Jika MPC = 0,75, berapa multiplier belanja pemerintah (k_G) dan multiplier pajak (k_T)?',
      options: ['k_G = 4 dan k_T = −3', 'k_G = 3 dan k_T = −4', 'k_G = 1,33 dan k_T = −1'],
      correctIndex: 0,
      feedbackCorrect: 'Jitu! 1 − MPC = 0,25, jadi k_G = 1/0,25 = 4, dan k_T = −0,75/0,25 = −3.',
      feedbackWrong: 'Hitung dulu 1 − MPC = 1 − 0,75 = 0,25. Maka k_G = 1 / 0,25 = 4, dan k_T selalu lebih kecil 1 (tapi negatif): −3.',
    },
    {
      id: 'e04l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Kebijakan Moneter & Fiskal',
    },
  ],

  // =========================================================================
  // ECON-05: Makroekonomi (Siklus Bisnis, Pengangguran, AD-AS, Stagflasi)
  // =========================================================================
  'econ-05-l1': [
    {
      id: 'e05l1-hook',
      kind: 'hook',
      title: 'Ekonomi juga punya musim ramai & musim sepi',
      story:
        'Pernah lihat mal super ramai dan banyak lowongan kerja, lalu tahun berikutnya banyak toko pasang tulisan "Disewakan"? Ekonomi negara memang naik-turun bergelombang — nggak pernah datar selamanya.',
      promptQuestion:
        'Gelombang naik-turun inilah yang disebut Siklus Bisnis (Business Cycle).',
    },
    {
      id: 'e05l1-concept-cycle',
      kind: 'concept',
      phaseLabel: '4 Fase Gelombang',
      title: 'Kenali 4 fase Siklus Bisnis',
      body: 'Bayangkan naik roller coaster ekonomi:',
      points: [
        { term: '1. Ekspansi (Pemulihan)', desc: 'Produksi naik, toko ramai, perusahaan gencar rekrut pekerja.' },
        { term: '2. Puncak (Peak)', desc: 'Titik tertinggi — pabrik kerja penuh, tapi hati-hati rawan inflasi kepanasan.' },
        { term: '3. Kontraksi (Resesi)', desc: 'Penjualan lesu, output turun 2 kuartal beruntun, PHK meningkat.' },
        { term: '4. Lembah (Trough)', desc: 'Titik terendah sebelum pelan-pelan bangkit kembali.' },
      ],
    },
    {
      id: 'e05l1-concept-unemp',
      kind: 'concept',
      phaseLabel: '3 Jenis Pengangguran',
      title: 'Nggak semua pengangguran itu gara-gara krisis',
      body: 'Penting banget di lomba untuk membedakan kenapa seseorang belum bekerja:',
      points: [
        { term: 'Friksional', desc: 'Baru lulus SMA/kuliah atau lagi pindah kerja mencari kecocokan baru (normal & sehat!).' },
        { term: 'Struktural', desc: 'Keterampilan tidak cocok lagi dengan teknologi/lokasi baru — misal kasir tergeser self-checkout.' },
        { term: 'Siklikal', desc: 'Gara-gara ekonomi sedang resesi/lesu sehingga perusahaan mengurangi produksi.' },
      ],
      deepDive: {
        title: 'Rumus Tingkat Pengangguran (Jangan Salah Penyebut!)',
        body: 'Pengangguran dihitung sebagai persentase dari Angkatan Kerja (bekerja + aktif mencari kerja), BUKAN dari seluruh penduduk! Pelajar penuh waktu, ibu rumah tangga, dan pensiunan tidak masuk angkatan kerja.',
        latex: 'u = \\frac{\\text{Pengangguran}}{\\text{Angkatan Kerja}} \\times 100\\%',
      },
    },
    {
      id: 'e05l1-mc-unemp',
      kind: 'mini_check',
      title: 'Cek cepat klasifikasi!',
      question:
        'Budi adalah lulusan baru yang masih menunggu panggilan wawancara di perusahaan impiannya selama 3 minggu. Termasuk jenis pengangguran apa?',
      options: ['Friksional', 'Struktural', 'Siklikal'],
      correctIndex: 0,
      feedbackCorrect: 'Benar! Transisi wajar saat baru lulus atau pindah kerja disebut pengangguran friksional.',
      feedbackWrong: 'Karena Budi bukan korban PHK resesi dan bukan ketinggalan teknologi, masa transisi mencari kerja ini adalah Friksional.',
    },
    {
      id: 'e05l1-viz',
      kind: 'viz',
      title: 'Jelajahi gelombang siklus bisnis',
      mission: 'Amati posisi fase ekspansi, puncak, resesi, dan lembah terhadap garis tren pertumbuhan jangka panjang.',
      vizType: 'econ_adas',
      vizMode: 'cycle',
    },
    { id: 'e05l1-q1', kind: 'question', questionId: 'eq-05-1' },
    { id: 'e05l1-q2', kind: 'question', questionId: 'eq-05-2' },
    { id: 'e05l1-q3', kind: 'question', questionId: 'eq-05-3' },
  ],

  'econ-05-l2': [
    {
      id: 'e05l2-hook',
      kind: 'hook',
      title: 'Satu grafik buat membaca ekonomi seluruh negara: AD–AS',
      story:
        'Kalau di pasar cabai kita pakai Demand & Supply untuk 1 barang, di skala negara kita jumlahkan semuanya jadi Permintaan Agregat (AD) dan Penawaran Agregat (AS).',
      promptQuestion: 'Pahami dua garis ini, dan kamu bisa langsung membaca berita resesi maupun inflasi dunia!',
    },
    {
      id: 'e05l2-viz',
      kind: 'viz',
      title: 'Geser AD dan AS, lihat apa yang terjadi pada harga & output',
      mission: 'Coba geser AS ke kiri (simulasi guncangan energi/kontainer) dan amati apakah harga naik sementara output malah turun.',
      vizType: 'econ_adas',
      vizMode: 'adas',
    },
    {
      id: 'e05l2-concept-stagflation',
      kind: 'concept',
      phaseLabel: 'Mimpi Buruk Bank Sentral',
      title: 'Apa itu Stagflasi?',
      body: 'Biasanya kalau ekonomi lesu (output turun), harga ikut turun. Tapi saat pasokan terganggu parah (misal krisis kontainer atau perang minyak), kurva AS geser ke KIRI — terjadilah paket dobel paling menyakitkan:',
      points: [
        { term: 'Stagnasi', desc: 'Pertumbuhan melambat / output turun & pengangguran naik.' },
        { term: 'Inflasi tinggi', desc: 'Harga barang-barang malah ikut melambung di saat yang sama!' },
      ],
      deepDive: {
        title: 'Output Gap & Jangka Panjang (LRAS)',
        body: 'LRAS (Long-Run Aggregate Supply) adalah garis vertikal di PDB potensial (Y*). Jika AD mendorong output sementara di atas Y*, terjadi Inflationary Gap (pekerja lembur berlebih → upah naik → AS bergeser kiri kembali ke Y*). Jika output di bawah Y*, terjadi Recessionary Gap.',
      },
    },
    {
      id: 'e05l2-mc-ai',
      kind: 'mini_check',
      title: 'Bagaimana kalau teknologi makin canggih?',
      question:
        'Jika pelabuhan otomatis & teknologi AI membuat biaya kirim turun dan produktivitas nasional melonjak tajam, apa yang terjadi pada kurva AD–AS?',
      options: [
        'AS dan LRAS bergeser ke KANAN → output naik & harga cenderung turun',
        'AS bergeser ke KIRI → terjadi stagflasi',
        'Tidak berpengaruh sama sekali pada harga',
      ],
      correctIndex: 0,
      feedbackCorrect:
        'Sip banget! Produktivitas yang melonjak adalah kabar paling ideal: barang lebih banyak, ekonomi tumbuh, sekaligus tekanan harga lebih terkendali.',
      feedbackWrong:
        'Pikirkan seperti pabrik yang pakai mesin lebih cepat: biaya per barang turun sehingga pasokan bertambah (geser ke kanan) → output naik, harga turun.',
    },
    { id: 'e05l2-q4', kind: 'question', questionId: 'eq-05-4' },
    { id: 'e05l2-q5', kind: 'question', questionId: 'eq-05-5' },
    { id: 'e05l2-q6', kind: 'question', questionId: 'eq-05-6' },
  ],

  'econ-05-l3': [
    {
      id: 'e05l3-trap',
      kind: 'trap',
      title: 'Mahasiswa yang sedang kuliah = pengangguran?',
      myth: 'Semua penduduk usia 18 tahun ke atas yang tidak punya gaji dihitung sebagai pengangguran.',
      fact: 'Salah! Pelajar/mahasiswa penuh waktu, pensiunan, dan orang yang tidak sedang mencari kerja masuk kategori BUKAN angkatan kerja.',
      whyItMatters: 'Salah memasukkan pelajar ke penyebut/pembilang langsung membuat angka tingkat pengangguran meleset jauh.',
    },
    {
      id: 'e05l3-mc',
      kind: 'mini_check',
      title: 'Pemanasan ujian AD–AS!',
      question: 'Ketika terjadi stagflasi (AS geser kiri), mengapa pemerintah dilema memakai kebijakan fiskal ekspansif?',
      options: [
        'Karena membantu output naik tapi malah makin memanaskan inflasi',
        'Karena menurunkan inflasi sekaligus output',
        'Karena belanja negara tidak memengaruhi AD',
      ],
      correctIndex: 0,
      feedbackCorrect: 'Tepat! Mendorong AD ke kanan mengatasi pengangguran, tapi memperparah kenaikan harga. Itulah dilema klasik stagflasi.',
      feedbackWrong: 'Ingat: kebijakan ekspansif menggeser AD ke kanan — bagus untuk output, tapi berisiko menaikkan harga lebih tinggi lagi.',
    },
    {
      id: 'e05l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Siklus Bisnis & AD–AS',
    },
  ],

  // =========================================================================
  // ECON-06: Permintaan dan Penawaran (Kurva, Equilibrium, CS/PS, Pajak)
  // =========================================================================
  'econ-06-l1': [
    {
      id: 'e06l1-hook',
      kind: 'hook',
      title: 'Kenapa harga tiket konser langsung habis & melambung?',
      story:
        'Kalau band favoritmu manggung sekali doang di Jakarta, ribuan orang berebut sementara kursi cuma segitu. Secara alami, harga melambung. Sebaliknya, kalau panen mangga berlimpah ruah, pedagang obral murah biar nggak busuk.',
      promptQuestion: 'Tarik-menarik antara kemauan pembeli (Demand) dan ketersediaan penjual (Supply) inilah jantung ekonomi pasar!',
    },
    {
      id: 'e06l1-compare',
      kind: 'compare',
      title: 'Pergerakan DI sepanjang kurva vs PERGESERAN kurva',
      intro: 'Satu konsep yang membedakan peraih nilai sempurna vs yang ketipu:',
      left: {
        title: 'Bergerak sepanjang kurva',
        subtitle: 'Kurva DIAM',
        points: ['Penyebab HANYA harga barang itu sendiri (P)', 'Istilah: perubahan JUMLAH yang diminta (ΔQd)', 'Contoh: harga es kopi naik → orang beli lebih sedikit'],
      },
      right: {
        title: 'Menggeser seluruh kurva',
        subtitle: 'Kurva PINDAH posisi',
        points: ['Penyebab: faktor NON-harga (pendapatan, selera, harga barang lain, biaya bahan, teknologi)', 'Istilah: perubahan permintaan/penawaran (ΔD / ΔS)', 'Contoh: gaji masyarakat naik → beli lebih banyak di harga yang sama'],
      },
      ruleOfThumb: 'Harga barang ITU SENDIRI → gerak sepanjang garis. Faktor lain di luar harga barang itu → geser seluruh garis!',
    },
    {
      id: 'e06l1-mc-ev',
      kind: 'mini_check',
      title: 'Cek cepat: gerak atau geser?',
      question:
        'Harga baterai lithium turun drastis sehingga biaya produksi mobil listrik jauh lebih murah. Apa efeknya pada pasar mobil listrik?',
      options: [
        'Kurva penawaran (S) bergeser ke KANAN → harga turun, jumlah terjual naik',
        'Kurva permintaan (D) bergeser ke KIRI',
        'Hanya bergerak di sepanjang kurva S tanpa pergeseran',
      ],
      correctIndex: 0,
      feedbackCorrect:
        'Mantap! Biaya komponen turun membuat penjual mau memasok lebih banyak di setiap tingkat harga (S geser kanan) → keseimbangan baru lebih murah & lebih banyak.',
      feedbackWrong:
        'Baterai adalah biaya produksi mobil listrik — bukan harga mobil itu sendiri. Maka kurva Penawaran (S) yang bergeser ke kanan.',
    },
    {
      id: 'e06l1-viz',
      kind: 'viz',
      title: 'Mainkan pergeseran Demand & Supply',
      mission: 'Geser kurva permintaan dan penawaran, lalu perhatikan ke mana titik keseimbangan (E) berpindah dan kapan muncul surplus/shortage.',
      vizType: 'econ_sd',
      vizMode: 'shifters',
    },
    { id: 'e06l1-q1', kind: 'question', questionId: 'eq-06-1' },
    { id: 'e06l1-q2', kind: 'question', questionId: 'eq-06-2' },
    { id: 'e06l1-q3', kind: 'question', questionId: 'eq-06-3' },
  ],

  'econ-06-l2': [
    {
      id: 'e06l2-hook',
      kind: 'hook',
      title: 'Siapa yang sebenarnya "menang" saat jual beli terjadi?',
      story:
        'Kamu rela bayar Rp50.000 buat sepatu futsal diskon, eh ternyata harganya cuma Rp35.000! Rasanya lega banget kan — seperti "hemat" Rp15.000? Di saat yang sama, toko tetap untung karena modalnya cuma Rp20.000.',
      promptQuestion:
        'Dalam ekonomi, "kelegaan ekstra" pembeli disebut Consumer Surplus (CS) dan "ekstra untung" penjual disebut Producer Surplus (PS).',
    },
    {
      id: 'e06l2-formula-welfare',
      kind: 'formula_reveal',
      title: 'Menghitung CS dan PS semudah luas segitiga',
      plainWords:
        'Pada grafik Demand–Supply linear, area manfaat pembeli (CS) adalah segitiga di atas harga pasar sampai garis Demand. Manfaat penjual (PS) adalah segitiga di bawah harga pasar sampai garis Supply.',
      latex: 'CS = \\tfrac{1}{2} \\times Q_e \\times (P_{\\max} - P_e) \\qquad PS = \\tfrac{1}{2} \\times Q_e \\times (P_e - P_{\\min})',
      symbols: [
        { symbol: 'P_e, Q_e', meaning: 'Harga & jumlah titik keseimbangan pasar' },
        { symbol: 'P_max', meaning: 'Titik potong kurva Demand di sumbu harga (Q = 0)' },
        { symbol: 'P_min', meaning: 'Titik potong kurva Supply di sumbu harga (Q = 0)' },
      ],
    },
    {
      id: 'e06l2-example',
      kind: 'example_walk',
      title: 'Hitung total kesejahteraan pasar buku',
      scenario:
        'Pasar buku punya Demand P = 100 − 2Q dan Supply P = 20 + 2Q. Berapa titik keseimbangan, CS, PS, dan total welfare?',
      steps: [
        {
          label: 'Cari titik keseimbangan (Qd = Qs / Pd = Ps)',
          explanation: 'Samakan kedua persamaan P untuk mencari Q_e dan P_e.',
          math: '100 - 2Q = 20 + 2Q \\implies 4Q = 80 \\implies Q_e = 20,\\; P_e = 60',
        },
        {
          label: 'Hitung luas segitiga Consumer Surplus (CS)',
          explanation: 'Puncak Demand di Q = 0 adalah 100, harga pasar 60, alas Q_e = 20.',
          math: 'CS = \\tfrac{1}{2} \\times 20 \\times (100 - 60) = 400',
        },
        {
          label: 'Hitung luas segitiga Producer Surplus (PS)',
          explanation: 'Dasar Supply di Q = 0 adalah 20, harga pasar 60, alas Q_e = 20.',
          math: 'PS = \\tfrac{1}{2} \\times 20 \\times (60 - 20) = 400',
        },
      ],
      conclusion: 'Total Welfare masyarakat = CS + PS = 400 + 400 = 800 (nilai maksimum tanpa campur tangan harga atau pajak).',
    },
    {
      id: 'e06l2-viz',
      kind: 'viz',
      title: 'Lihat segitiga CS, PS, dan efek harga ceiling/floor',
      mission: 'Ubah harga pasar di atas dan di bawah titik keseimbangan untuk langsung melihat surplus atau shortage.',
      vizType: 'econ_sd',
      vizMode: 'welfare',
    },
    {
      id: 'e06l2-mc-ceiling',
      kind: 'mini_check',
      title: 'Tebak dampak batas harga maksimum (Price Ceiling)',
      question:
        'Harga keseimbangan gula adalah Rp15.000/kg. Pemerintah menetapkan harga eceran tertinggi (HET / price ceiling) Rp12.000/kg. Apa yang terjadi?',
      options: [
        'Shortage (kelangkaan / antrean panjang karena permintaan > pasokan)',
        'Surplus (stok gula menumpuk tak terjual)',
        'Tidak berpengaruh apa pun',
      ],
      correctIndex: 0,
      feedbackCorrect:
        'Benar! Karena harga dipaksa lebih murah dari pasar, banyak pembeli menyerbu tapi sebagian penjual enggan memasok → terjadilah shortage.',
      feedbackWrong:
        'Bayangkan gula dijual lebih murah dari harga normal: pembeli makin semangat beli, tapi penjual makin males jual → barang cepat habis (shortage).',
    },
    { id: 'e06l2-q4', kind: 'question', questionId: 'eq-06-4' },
    { id: 'e06l2-q5', kind: 'question', questionId: 'eq-06-5' },
    { id: 'e06l2-q6', kind: 'question', questionId: 'eq-06-6' },
  ],

  'econ-06-l3': [
    {
      id: 'e06l3-trap',
      kind: 'trap',
      title: 'Jebakan "Non-Binding Price Ceiling"',
      myth: 'Setiap kali pemerintah menetapkan price ceiling (batas harga maksimum), pasti terjadi shortage.',
      fact: 'Hati-hati! Jika batas maksimum ditetapkan DI ATAS harga keseimbangan (misal harga pasar Rp15.000 tapi batas maks Rp18.000), maka kebijakan itu TIDAK mengikat (non-binding) — harga tetap Rp15.000 dan tidak ada shortage!',
      whyItMatters: 'Selalu bandingkan angka ceiling/floor dengan harga keseimbangan (P_e) terlebih dulu sebelum menyimpulkan!',
    },
    {
      id: 'e06l3-mc',
      kind: 'mini_check',
      title: 'Pemanasan cepat!',
      question: 'Harga pasar jagung Rp5.000/kg. Pemerintah menetapkan price floor (harga minimum) Rp4.000/kg. Apakah terjadi surplus?',
      options: ['Tidak — non-binding, pasar tetap di Rp5.000', 'Ya — terjadi surplus besar', 'Ya — terjadi shortage'],
      correctIndex: 0,
      feedbackCorrect: 'Pintar! Harga pasar Rp5.000 sudah di atas batas minimum Rp4.000, jadi kebijakan tidak mengikat.',
      feedbackWrong: 'Cek posisinya: penjual memang sudah jual Rp5.000, jadi aturan "minimal Rp4.000" nggak mengubah apa-apa (non-binding)!',
    },
    {
      id: 'e06l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Permintaan, Penawaran & Welfare',
    },
  ],
};
