import type { Topic } from '../types/academy';

export const ECONOMICS_TOPICS: Topic[] = [
  {
    id: 'econ-01',
    worldId: 'economics',
    order: 1,
    title: 'Konsep dan Permasalahan Ekonomi',
    englishTerm: 'Scarcity, Trade-off & PPF',
    unitName: 'Unit 1: Mikroekonomi Dasar',
    unitOrder: 1,
    summary:
      'Kelangkaan (scarcity), tiga konsep fundamental ekonomi (biaya peluang, marginalisme, pasar efisien), keunggulan absolut vs komparatif, serta kurva Batas Kemungkinan Produksi (PPF).',
    whyItMatters:
      'Fondasi pengambilan keputusan trade-off kapasitas, alokasi mesin, dan prioritas produksi di lantai pabrik Teknik Industri.',
    estimatedMinutes: 35,
    vizType: 'econ_ppf',
    vizTitle: 'Kurva Batas Kemungkinan Produksi (PPF)',
    vizCaption:
      'Eksplorasi titik H (inefisien), G (efisien pada kurva), dan F (belum terjangkau) serta pergeseran pertumbuhan ekonomi akibat teknologi.',
    keyConcepts: [
      '3 konsep fundamental: biaya oportunitas, marginalisme, dan pasar efisien',
      'Ruang lingkup Mikroekonomi (unit individu/pasar) vs Makroekonomi (agregat nasional)',
      'Titik di dalam PPF inefisien, di sepanjang kurva efisien, di luar kurva belum terjangkau',
      'Keunggulan absolut vs komparatif sebagai dasar spesialisasi dan perdagangan',
    ],
    keyFormulas: [
      { label: 'Biaya peluang per unit X', latex: '\\text{OC}_X = \\frac{\\Delta Y_{\\text{dikorbankan}}}{\\Delta X_{\\text{diperoleh}}}' },
      { label: 'PPF cekung (ilustratif)', latex: '\\left(\\frac{X}{X_{\\max}}\\right)^2 + \\left(\\frac{Y}{Y_{\\max}}\\right)^2 = 1' },
    ],
    workedExample: {
      title: 'Trade-off kapasitas pabrik garmen & alas kaki',
      problem:
        'Sebuah pabrik di Bandung hanya punya 1.000 jam mesin jahit/minggu. Ketika mengalihkan jadwal untuk menambah 200 pasang sepatu (X), produksi jaket (Y) turun dari 1.500 menjadi 900 potong. Berapa opportunity cost 1 pasang sepatu dan apa logikanya?',
      steps: [
        {
          label: 'Hitung pengorbanan riil (ΔY) dan tambahan output (ΔX)',
          explanation:
            'Tambahan sepatu ΔX = +200 pasang. Jaket yang tidak jadi diproduksi karena jam mesin dialihkan: ΔY = 1.500 − 900 = 600 potong.',
        },
        {
          label: 'Bagi pengorbanan dengan tambahan output',
          explanation:
            'Artinya setiap 1 pasang sepatu tambahan menyerap sumber daya setara dengan 3 potong jaket yang seharusnya bisa dibuat.',
          math: '\\text{OC}_{\\text{sepatu}} = \\frac{600}{200} = 3 \\text{ potong jaket/pasang sepatu}',
        },
      ],
      conclusion:
        'Biaya peluang 1 pasang sepatu adalah 3 potong jaket. Keputusan memproduksi sepatu hanya menguntungkan bila margin kontribusi 1 pasang sepatu > margin 3 potong jaket.',
    },
    prerequisites: [],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — A. Permasalahan & Konsep Ekonomi',
      page: '82–84',
      note: 'Tiga konsep fundamental, Mikro vs Makro, keunggulan absolut/komparatif, PPF (titik H/G/F), dan pergeseran pertumbuhan ekonomi.',
    },
    lessons: [
      {
        id: 'econ-01-l1',
        topicId: 'econ-01',
        order: 1,
        title: 'Kelangkaan, 3 Konsep Inti & Mikro–Makro',
        kind: 'concept',
        durationMinutes: 14,
        learningObjectives: [
          'Menjelaskan hubungan kelangkaan, pilihan, dan alokasi faktor produksi dengan contoh industri nyata.',
          'Menerapkan logika biaya oportunitas (eksplisit + implisit), marginalisme (MB vs MC), dan pasar efisien.',
          'Membedakan keunggulan absolut vs komparatif untuk keputusan outsourcing dan perdagangan.',
        ],
        intro:
          'Ilmu ekonomi ada karena satu benturan realitas: kebutuhan manusia tidak terbatas, sedangkan sumber daya produksi (tanah, tenaga kerja, modal, kewirausahaan) jumlahnya terbatas. Karena setiap sumber daya hanya bisa dipakai untuk satu keperluan pada satu waktu, setiap keputusan pasti menciptakan trade-off.',
        exploration: [
          {
            heading: 'Tiga Konsep Fundamental & Logika di Baliknya',
            body: 'Tiga prinsip ini adalah "kacamata" untuk menilai apakah suatu keputusan bisnis atau kebijakan publik masuk akal secara ekonomi:',
            bullets: [
              'Biaya Oportunitas (Opportunity Cost): Jangan hanya hitung uang keluar (biaya eksplisit), tetapi hitung juga nilai alternatif terbaik yang hilang (biaya implisit). Logikanya: jika mesin dipakai mencetak produk A, potensi laba produk B otomatis hilang.',
              'Marginalisme (MB vs MC): Keputusan rasional jarang bersifat "semua atau tidak sama sekali", melainkan "tambah 1 unit lagi atau berhenti?". Jika tambahan manfaat (MB) dari lembur 1 jam melebihi tambahan upah + listrik (MC), lanjutkan. Berhenti tepat saat MB = MC karena di luar titik itu setiap unit ekstra justru menggerus laba.',
              'Pasar Efisien (No Free Lunch): Ketika sebuah peluang untung tanpa risiko muncul—misalnya harga komponen murah di satu kota dan mahal di kota sebelah—pelaku pasar segera masuk membeli dan menjualnya sampai selisih harga menyempit dan mencerminkan biaya riil.',
            ],
          },
          {
            heading: 'Studi Kasus: Keunggulan Komparatif dalam Outsourcing Pabrik',
            body: 'Misalkan Pabrik X (produsen sepeda listrik di Surabaya) mampu merakit 10 rangka atau 20 baterai per hari, sedangkan Bengkel Mitra Y mampu merakit 6 rangka atau 18 baterai per hari. Secara absolut, Pabrik X lebih cepat di keduanya. Namun secara komparatif: biaya peluang 1 rangka di X adalah 20/10 = 2 baterai, sedangkan di Y adalah 18/6 = 3 baterai. Sebaliknya, biaya peluang 1 baterai di X adalah 0,5 rangka, sedangkan di Y hanya 1/3 (0,33) rangka. Jadi total output gabungan justru PALING BESAR jika X fokus pada rangka dan melakukan outsourcing baterai ke Mitra Y!',
          },
          {
            heading: 'Mikroekonomi vs Makroekonomi & Jebakan Umum',
            body: 'Mikro membedah perilaku unit individual (harga beras di pasar induk, keputusan tarif ojek online, struktur biaya satu pabrik). Makro membedah keseluruhan perekonomian (pertumbuhan PDB, inflasi nasional, suku bunga BI-Rate, pengangguran). Jebakan umum: menganggap "biaya peluang = semua pilihan yang ditolak". SALAH—biaya peluang hanya menghitung SATU alternatif terbaik berikutnya, bukan menjumlahkan seluruh alternatif.',
          },
        ],
        derivationSteps: [
          {
            label: 'Membedah Biaya Ekonomi Total',
            explanation:
              'Laba akuntansi hanya mengurangkan biaya kas (eksplisit) dari pendapatan. Ekonom juga mengurangkan biaya peluang sumber daya milik sendiri (implisit), seperti gaji yang hilang saat pemilik berhenti bekerja.',
            latex: '\\text{OC}_{\\text{ekonomi}} = \\text{Biaya Eksplisit} + \\text{Biaya Implisit (alternatif terbaik)}',
          },
          {
            label: 'Aturan Optimasi Marginal',
            explanation:
              'Selama tambahan manfaat melebihi tambahan biaya (MB > MC), menambah 1 unit akan menaikkan manfaat bersih. Saat MB < MC, menambah 1 unit justru mengurangi manfaat bersih. Maka titik optimum tercapai saat MB = MC.',
            latex: '\\Delta NB = MB - MC = 0 \\implies MB = MC',
          },
        ],
        keyFormulas: [
          { label: 'Prinsip marginal', latex: '\\text{Optimal saat } MB = MC' },
          { label: 'Biaya ekonomi', latex: '\\text{OC} = C_{\\text{eksplisit}} + C_{\\text{implisit}}' },
        ],
        workedExample: {
          title: 'Keputusan membuka usaha kopi vs bekerja sebagai engineer',
          problem:
            'Raka bergaji Rp8 juta/bulan sebagai IE engineer. Ia ingin membuka kedai kopi sendiri memakai ruko milik ayahnya yang sebelumnya disewakan Rp3 juta/bulan, ditambah modal bahan & listrik Rp12 juta/bulan. Jika omzet kedai Rp21 juta/bulan, apakah secara ekonomi Raka untung?',
          steps: [
            {
              label: 'Hitung biaya eksplisit (arus kas keluar)',
              explanation: 'Uang tunai yang benar-benar dibayar Raka tiap bulan untuk operasional hanya bahan & listrik.',
              math: 'C_{\\text{eksplisit}} = \\text{Rp12 juta}',
            },
            {
              label: 'Hitung biaya implisit (alternatif terbaik yang dikorbankan)',
              explanation: 'Dengan menjalankan kedai, Raka kehilangan gaji Rp8 juta dan sewa ruko Rp3 juta per bulan.',
              math: 'C_{\\text{implisit}} = 8 + 3 = \\text{Rp11 juta}',
            },
            {
              label: 'Bandingkan omzet dengan total biaya peluang',
              explanation: 'Secara akuntansi Raka terlihat untung Rp21 juta − Rp12 juta = Rp9 juta, tetapi secara ekonomi ia rugi karena total pengorbanan Rp23 juta.',
              math: '\\pi_{\\text{ekonomi}} = 21 - (12 + 11) = -\\text{Rp2 juta/bulan}',
            },
          ],
          conclusion:
            'Secara ekonomi Raka rugi Rp2 juta/bulan. Agar impas secara ekonomi, omzet kedai harus mencapai minimal Rp23 juta/bulan.',
        },
        vizType: 'econ_ppf',
        vizMode: 'basics',
        vizTitle: 'Eksplorasi Trade-off & Biaya Peluang',
        vizCaption: 'Amati bagaimana setiap tambahan unit barang modal memaksa pengurangan barang konsumsi.',
        questionIds: ['eq-01-1', 'eq-01-2', 'eq-01-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — A', page: '82–83' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-01-l2',
        topicId: 'econ-01',
        order: 2,
        title: 'Analisis Kurva PPF & Pertumbuhan Ekonomi',
        kind: 'exploration',
        durationMinutes: 14,
        learningObjectives: [
          'Mengidentifikasi status titik H (inefisien), G (efisien), dan F (belum terjangkau) secara geometris dan matematis.',
          'Menjelaskan logika mengapa PPF berbentuk cekung (increasing opportunity cost).',
          'Membedakan pergerakan di sepanjang kurva vs pergeseran seluruh kurva PPF keluar atau miring satu sisi.',
        ],
        intro:
          'Kurva Batas Kemungkinan Produksi (Production Possibility Frontier / PPF) adalah peta visual kelangkaan: ia menunjukkan kombinasi maksimum dua barang yang bisa dihasilkan ekonomi/pabrik jika seluruh sumber daya dipakai penuh dan efisien.',
        exploration: [
          {
            heading: 'Mengapa Kurva PPF Cekung ke Luar (Bowed Out)?',
            body: 'Bentuk cekung bukan gambar asal-asalan—ia muncul akibat Hukum Biaya Peluang yang Meningkat (Law of Increasing Opportunity Cost). Bayangkan sebuah daerah punya 100 hektare lahan: 50 hektare lahan subur datar (cocok untuk padi) dan 50 hektare lereng berbatu (cocok untuk sawit/panel surya). Jika ingin menaikkan output padi pertama, kita memakai lahan datar sehingga hanya mengorbankan sedikit output sawit. Namun ketika memaksa memperluas padi sampai ke lereng berbatu, kita harus mengorbankan jauh lebih banyak sawit demi tambahan padi yang sangat kecil! Itulah mengapa kemiringan kurva makin curam saat bergerak ke kanan.',
          },
          {
            heading: 'Membaca Posisi Titik H, G, dan F serta Implikasi Industri',
            body: 'Gunakan aturan posisi berikut saat mendiagnosis kapasitas pabrik atau perekonomian nasional:',
            bullets: [
              'Titik H (di dalam kurva): Feasible tetapi inefisien. Contoh nyata: pabrik beroperasi 1 shift padahal mesin mampu 2 shift, atau pengangguran tinggi saat resesi. Menuju kurva dari H ke G tidak membutuhkan pengorbanan—keduanya bisa naik bersamaan!',
              'Titik G (tepat pada kurva): Efisien secara produktif. Semua mesin dan tenaga kerja terpakai optimal; menambah barang X wajib mengurangi barang Y.',
              'Titik F (di luar kurva): Belum terjangkau (unattainable) dalam jangka pendek dengan teknologi dan jumlah mesin saat ini. Titik F hanya bisa dicapai melalui pertumbuhan ekonomi (geser kurva keluar) atau perdagangan internasional (konsumsi di luar PPF produksi).',
            ],
          },
          {
            heading: 'Pergeseran Simetris vs Asimetris (Studi Kasus Otomasi)',
            body: 'Jika Indonesia menambah jumlah tenaga kerja terdidik atau infrastruktur listrik nasional, seluruh kurva PPF bergeser keluar secara merata (simetris). Namun jika teknologi robot pengelasan hanya mempercepat perakitan mobil listrik (sumbu X) tanpa mengubah produktivitas pertanian beras (sumbu Y), maka PPF hanya berputar/melebar pada sumbu X sementara titik potong sumbu Y tetap. Dalam Teknik Industri, eliminasi pemborosan (Lean Manufacturing) memindahkan operasi dari H ke G, sedangkan investasi mesin CNC baru menggeser kurva PPF keluar.',
          },
        ],
        derivationSteps: [
          {
            label: 'Uji Posisi Titik terhadap PPF Elips',
            explanation:
              'Substitusikan koordinat rencana produksi (X, Y) ke persamaan batas. Nilai di bawah 1 berarti masih ada kapasitas menganggur (slack).',
            latex: 'S = \\left(\\frac{X}{X_{\\max}}\\right)^2 + \\left(\\frac{Y}{Y_{\\max}}\\right)^2 \\quad (S < 1:\\text{ H},\\; S = 1:\\text{ G},\\; S > 1:\\text{ F})',
          },
          {
            label: 'Biaya Peluang Lokal = Kemiringan Garis Singgung',
            explanation:
              'Dengan diferensiasi implisit persamaan PPF, kemiringan |dY/dX| membesar ketika X membesar—bukti matematis increasing opportunity cost.',
            latex: '\\text{OC}_X = \\left|\\frac{dY}{dX}\\right| = \\frac{Y_{\\max}^2}{X_{\\max}^2} \\cdot \\frac{X}{Y}',
          },
        ],
        keyFormulas: [
          { label: 'Opportunity Cost', latex: '\\text{OC} = \\left|\\frac{\\Delta Y}{\\Delta X}\\right|' },
          { label: 'Indikator status titik', latex: 'S = (X/X_{\\max})^2 + (Y/Y_{\\max})^2' },
        ],
        workedExample: {
          title: 'Evaluasi efisiensi & kalkulasi slack kapasitas pabrik',
          problem:
            'Sebuah lini manufaktur memiliki PPF (X/100)² + (Y/80)² = 1 (X = motor listrik, Y = panel surya). Saat ini pabrik menghasilkan (X = 60, Y = 40). Tentukan status efisiensi dan berapa tambahan maksimum panel surya (Y) tanpa mengurangi 1 unit pun motor listrik!',
          steps: [
            {
              label: 'Cek indeks radial S',
              explanation: 'Substitusi X = 60 dan Y = 40 ke persamaan PPF.',
              math: 'S = (60/100)^2 + (40/80)^2 = 0{,}36 + 0{,}25 = 0{,}61 < 1',
            },
            {
              label: 'Tentukan batas maksimum Y saat X = 60',
              explanation: 'Karena titik berada di dalam kurva (H / inefisien), kita masih bisa menambah Y hingga S = 1.',
              math: '(Y_{\\text{maks}}/80)^2 = 1 - 0{,}36 = 0{,}64 \\implies Y_{\\text{maks}} = 80 \\times 0{,}8 = 64',
            },
            {
              label: 'Hitung slack (kapasitas Y yang terbuang)',
              explanation: 'Selisih antara batas efisien dan produksi aktual.',
              math: '\\Delta Y_{\\text{slack}} = 64 - 40 = 24 \\text{ unit panel surya}',
            },
          ],
          conclusion:
            'Kombinasi (60, 40) berstatus inefisien (titik H). Pabrik bisa menaikkan output panel surya sebanyak 24 unit gratis (tanpa mengorbankan motor listrik) cukup dengan memperbaiki pemanfaatan kapasitas.',
        },
        vizType: 'econ_ppf',
        vizMode: 'shift',
        vizTitle: 'Simulator Titik H/G/F & Pergeseran PPF',
        vizCaption: 'Ubah koordinat (X, Y) dan faktor teknologi untuk melihat perubahan status efisiensi serta opportunity cost lokal.',
        questionIds: ['eq-01-4', 'eq-01-5', 'eq-01-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — A (PPF)', page: '84' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-01-l3',
        topicId: 'econ-01',
        order: 3,
        title: 'Checkpoint: Kelangkaan, PPF & Keunggulan',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menyelesaikan soal bertingkat dari konsep dasar kelangkaan hingga sintesis PPF dan keunggulan komparatif.',
          'Mendiagnosis pergeseran PPF vs pergerakan sepanjang kurva pada kasus industri nyata.',
        ],
        intro: 'Ujian checkpoint bertingkat (Level Dasar → Menengah → Sulit → Sangat Susah) untuk menguji ketajaman logika kelangkaan, biaya peluang, keunggulan komparatif, dan kurva PPF.',
        exploration: [
          {
            heading: 'Strategi Logika Sebelum Memulai Ujian',
            body: 'Bedakan dengan cermat tiga jebakan tersering: (1) bergerak dari dalam ke batas kurva (mengurangi pengangguran/inefisiensi) BUKAN pertumbuhan ekonomi, (2) menggeser kurva keluar membutuhkan tambahan faktor produksi atau teknologi, dan (3) keunggulan komparatif SELALU ditentukan dari opportunity cost terkecil, bukan output terbesar.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Keunggulan komparatif & rentang nilai tukar',
          problem:
            'Negara A membuat 10 baju atau 5 sepatu/jam; Negara B membuat 8 baju atau 2 sepatu/jam. Siapa unggul komparatif pada sepatu, dan di kisaran harga berapa perdagangan menguntungkan kedua negara?',
          steps: [
            {
              label: 'Bandingkan biaya peluang 1 sepatu',
              explanation:
                'Di Negara A: 1 sepatu mengorbankan 10/5 = 2 baju. Di Negara B: 1 sepatu mengorbankan 8/2 = 4 baju. Karena 2 < 4, A punya opportunity cost sepatu lebih rendah.',
            },
            {
              label: 'Tentukan rentang nilai tukar saling menguntungkan',
              explanation:
                'A mau menjual 1 sepatu jika dibayar > 2 baju; B mau membeli 1 sepatu jika harganya < 4 baju.',
              math: '2 \\text{ baju} < 1 \\text{ sepatu} < 4 \\text{ baju}',
            },
          ],
          conclusion:
            'Negara A unggul komparatif pada sepatu (dan B pada baju). Perdagangan menguntungkan keduanya jika 1 sepatu ditukar di antara 2 hingga 4 baju (misal 3 baju).',
        },
        vizType: 'econ_ppf',
        vizMode: 'basics',
        vizTitle: 'Referensi Cepat PPF',
        vizCaption: 'Gunakan grafik untuk memverifikasi intuisi sebelum memulai ujian checkpoint.',
        questionIds: ['eq-01-7', 'eq-01-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — A', page: '82–84' },
        verificationStatus: 'mathematically_validated',
      },
    ],
  },
  {
    id: 'econ-02',
    worldId: 'economics',
    order: 2,
    title: 'Struktur Pasar',
    englishTerm: 'Market Structures',
    unitName: 'Unit 2: Pasar & Biaya',
    unitOrder: 2,
    summary:
      'Pohon keputusan 4 struktur pasar (Persaingan Sempurna, Monopoli, Oligopoli, Monopolistik), 4 unsur penentu, market conduct, duopoli, dan oligopoli homogen vs terdiferensiasi.',
    whyItMatters:
      'Menentukan daya tawar harga (pricing power), strategi diferensiasi produk, dan hambatan masuk kompetitor bagi perusahaan.',
    estimatedMinutes: 35,
    vizType: 'econ_market',
    vizTitle: 'Pohon Keputusan & Matriks Struktur Pasar',
    vizCaption: 'Bandingkan 4 struktur pasar menurut jumlah penjual, diferensiasi produk, barrier to entry, market power, dan informasi.',
    keyConcepts: [
      'Pohon keputusan: Jumlah Perusahaan? → Jenis Produk (Homogen / Terdiferensiasi)?',
      '4 unsur penentu: Diferensiasi, Barrier to Entry, Market Power, dan Informasi',
      'Oligopoli terdiferensiasi (mobil, kamera, smartphone) vs Oligopoli homogen (kertas, baja, semen)',
      'Duopoli sebagai kasus khusus oligopoli dua pemain dominan (mis. Gojek/Grab)',
    ],
    keyFormulas: [
      { label: 'Laba maksimum umum', latex: 'MR = MC' },
      { label: 'Persaingan sempurna', latex: 'P = MR = MC' },
    ],
    workedExample: {
      title: 'Membedah industri baja vs smartphone di Indonesia',
      problem:
        'Industri baja nasional dikuasai segelintir produsen besar dengan spesifikasi SNI seragam, sedangkan pasar smartphone juga dikuasai beberapa merek besar tetapi tiap merek punya kamera, OS, dan ekosistem berbeda. Klasifikasikan keduanya dan jelaskan perbedaan strateginya!',
      steps: [
        {
          label: 'Terapkan pohon keputusan dua tahap',
          explanation:
            'Keduanya punya sedikit perusahaan dominan → masuk cabang Oligopoli. Lalu cek produk: baja bersifat terstandar (homogen), smartphone unik per merek (terdiferensiasi).',
        },
        {
          label: 'Hubungkan dengan perilaku persaingan (market conduct)',
          explanation:
            'Oligopoli homogen cenderung bersaing lewat efisiensi biaya & harga karena pembeli mudah pindah ke pemasok lain. Oligopoli terdiferensiasi bersaing lewat inovasi fitur, branding, dan loyalitas ekosistem.',
        },
      ],
      conclusion: 'Baja = Oligopoli Homogen (fokus biaya); Smartphone = Oligopoli Terdiferensiasi (fokus merek & inovasi).',
    },
    prerequisites: ['econ-06'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — D. Struktur Pasar',
      page: '95–97',
      note: 'Pohon keputusan, 4 unsur penentu, market conduct, duopoli, serta contoh oligopoli homogen vs terdiferensiasi.',
    },
    lessons: [
      {
        id: 'econ-02-l1',
        topicId: 'econ-02',
        order: 1,
        title: 'Pohon Keputusan & 4 Unsur Penentu Pasar',
        kind: 'concept',
        durationMinutes: 14,
        learningObjectives: [
          'Mengklasifikasikan 4 struktur pasar secara cepat dan akurat menggunakan pohon keputusan.',
          'Menjelaskan hubungan sebab-akibat antara barrier to entry, diferensiasi, dan market power.',
        ],
        intro:
          'Mengapa penjual beras di pasar tradisional tidak bisa menaikkan harga sesuka hati, sementara PLN atau perusahaan obat paten mampu menentukan tarif? Jawabannya terletak pada struktur pasar—arsitektur persaingan yang menentukan siapa pemegang kendali harga.',
        exploration: [
          {
            heading: 'Alur Pohon Keputusan & Logika Klasifikasi',
            body: 'Ajukan dua pertanyaan berurutan untuk menentukan struktur pasar apa pun:',
            bullets: [
              '1 penjual tunggal (tanpa substitusi dekat) → Monopoli (contoh: distribusi listrik rumah tangga PLN, obat baru dengan hak paten aktif).',
              'Beberapa penjual besar (saling memengaruhi keputusan) → Oligopoli. Produk seragam = Oligopoli Homogen (baja, semen curah, kertas HVS). Produk beragam merek = Oligopoli Terdiferensiasi (mobil, kamera, operator seluler). Jika hanya 2 raksasa = Duopoli (mis. ekosistem ride-hailing besar atau Airbus vs Boeing).',
              'Banyak penjual dengan produk berbeda/bermerek → Persaingan Monopolistik (kedai kopi lokal, rumah makan, clothing brand distro).',
              'Banyak penjual dengan produk identik → Persaingan Sempurna (beras curah, sayur tanpa merek di pasar induk).',
            ],
          },
          {
            heading: 'Empat Unsur Penentu & Rantai Kausalitasnya',
            body: 'Keempat unsur ini saling mengunci: semakin tinggi barrier to entry (modal awal triliunan, lisensi pemerintah, hak paten, atau efek jaringan), semakin sedikit pesaing yang masuk → semakin tinggi market power (kemampuan memasang harga di atas biaya marginal, P > MC). Sementara itu, diferensiasi membuat konsumen bersedia membayar lebih untuk merek favorit (kurva permintaan lebih inelastis). Terakhir, informasi asimetris (pembeli tidak tahu kualitas sebenarnya) juga memperkuat daya tawar penjual.',
          },
        ],
        derivationSteps: [
          {
            label: 'Mengapa Monopolis Memiliki MR < P?',
            explanation:
              'Di persaingan sempurna, penjual bebas menjual berapa pun di harga pasar, jadi tambahan pendapatan 1 unit selalu sama dengan P (MR = P). Namun monopolis menghadapi kurva permintaan menurun: untuk menjual 1 unit tambahan, ia harus menurunkan harga bagi SEMUA unit sebelumnya. Akibatnya pendapatan marginal (MR) selalu lebih kecil daripada harga jual (P).',
            latex: 'P = a - bQ \\implies TR = aQ - bQ^2 \\implies MR = a - 2bQ < P',
          },
          {
            label: 'Mengapa Laba Ekonomi Persaingan Sempurna = 0 di Jangka Panjang?',
            explanation:
              'Jika ada laba di atas normal, karena barrier to entry = 0, penjual baru membanjiri pasar → pasokan naik → harga turun sampai tepat menyentuh biaya rata-rata minimum (P = ATC_min).',
            latex: '\\pi_{\\text{jangka panjang}} = 0 \\iff P = MC = ATC_{\\min}',
          },
        ],
        keyFormulas: [
          { label: 'Syarat laba maksimum', latex: 'MR = MC' },
          { label: 'Daya monopoli (Lerner)', latex: 'L = \\frac{P - MC}{P} = \\frac{1}{|E_d|}' },
        ],
        workedExample: {
          title: 'Studi kasus persaingan kedai kopi vs PLN',
          problem:
            'Dua usaha baru mencatatkan laba bersih tinggi: (1) sebuah kedai kopi susu kekinian di dekat kampus, dan (2) operator listrik berizin tunggal. Apa yang terjadi 2 tahun kemudian?',
          steps: [
            {
              label: 'Identifikasi struktur & barrier to entry',
              explanation:
                'Kedai kopi berada di Persaingan Monopolistik (hambatan masuk sangat rendah, siapa pun bisa menyewa kios). Operator listrik adalah Monopoli (hambatan masuk hukum & infrastruktur kabel raksasa).',
            },
            {
              label: 'Prediksi reaksi pesaing',
              explanation:
                'Melihat kedai kopi ramai, puluhan pesaing baru masuk menawarkan varian rasa serupa sehingga pangsa pasar terpecah dan laba ekonomi terdorong mendekati nol. Sebaliknya, monopoli listrik tetap terlindungi barrier to entry sehingga perlu regulasi tarif pemerintah.',
            },
          ],
          conclusion:
            'Tingginya laba jangka panjang ditentukan oleh kuatnya barrier to entry, bukan sekadar ramainya permintaan awal.',
        },
        vizType: 'econ_market',
        vizMode: 'tree',
        vizTitle: 'Pohon Keputusan Struktur Pasar',
        vizCaption: 'Telusuri jumlah perusahaan, sifat produk, dan hambatan masuk untuk menemukan klasifikasi pasar.',
        questionIds: ['eq-02-1', 'eq-02-2', 'eq-02-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — D', page: '95–96' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-02-l2',
        topicId: 'econ-02',
        order: 2,
        title: 'Market Conduct, Strategi Harga & Interdependensi',
        kind: 'exploration',
        durationMinutes: 14,
        learningObjectives: [
          'Menganalisis bagaimana perusahaan di setiap struktur menetapkan harga (price taker vs price maker).',
          'Memahami logika saling ketergantungan (interdependence) dan dilema perang harga pada oligopoli.',
          'Mendeteksi jebakan Deadweight Loss akibat pembatasan output pada monopoli.',
        ],
        intro:
          'Struktur pasar membentuk perilaku perusahaan (market conduct). Di pasar dengan sedikit pemain seperti telekomunikasi Indonesia (Telkomsel, Indosat, XL), satu merek tidak bisa menurunkan harga paket data tanpa memperhitungkan apakah pesaing akan ikut memotong harga besok pagi.',
        exploration: [
          {
            heading: 'Logika Perang Harga & Kurva Permintaan Patah (Kinked Demand)',
            body: 'Pada oligopoli, jika Perusahaan A menaikkan harga sendirian, pesaing diam saja agar merebut pelanggan A → permintaan terasa elastis di atas harga pasar. Sebaliknya, jika A membanting harga, pesaing langsung ikut membanting harga agar tidak kehilangan pelanggan → permintaan terasa inelastis di bawah harga pasar. Hasilnya: harga pasar cenderung kaku (price rigidity), sehingga oligopolis lebih suka bersaing lewat iklan, cashback, atau fitur tambahan daripada perang harga permanen.',
          },
          {
            heading: 'Monopoli & Kerugian Kesejahteraan (Deadweight Loss)',
            body: 'Untuk memaksimalkan laba, monopolis membatasi produksi di titik MR = MC (lebih sedikit dari output persaingan sempurna P = MC) lalu memasang harga setinggi kurva permintaan. Konsumen yang sebenarnya rela membayar di atas biaya produksi gagal membeli barang tersebut. Transaksi yang "hilang" inilah yang disebut Deadweight Loss (DWL)—alasan ekonomi utama mengapa pemerintah membuat hukum antimonopoli (KPPU di Indonesia) dan melarang kartel harga.',
          },
          {
            heading: 'Strategi Persaingan Monopolistik',
            body: 'Karena banyak pesaing bermerek, satu-satunya cara bertahan adalah diferensiasi non-harga: kemasan ramah lingkungan, lokasi strategis, layanan purna jual cepat, atau cerita merek. Jika berhasil, perusahaan memperoleh sedikit market power meski dalam jangka panjang tidak kebal dari masuknya pemain baru.',
          },
        ],
        derivationSteps: [
          {
            label: 'Bandingkan Output Monopoli vs Persaingan Sempurna',
            explanation:
              'Ambil contoh pasar P = 100 − Q dan biaya marginal konstan MC = 20.',
            latex: '\\text{Kompetitif: } 100 - Q = 20 \\implies Q_c = 80,\\; P_c = 20',
          },
          {
            label: 'Cari Titik Optimum Monopolis',
            explanation:
              'Karena MR = 100 − 2Q, menyamakan MR = MC menghasilkan output setengahnya dan harga jauh lebih tinggi.',
            latex: '\\text{Monopoli: } 100 - 2Q = 20 \\implies Q_m = 40,\\; P_m = 60',
          },
        ],
        keyFormulas: [
          { label: 'Monopoli (linear)', latex: 'MR = a - 2bQ = MC' },
          { label: 'Deadweight Loss monopoli', latex: 'DWL = \\frac{1}{2}(P_m - MC)(Q_c - Q_m)' },
        ],
        workedExample: {
          title: 'Menghitung laba monopoli & Deadweight Loss',
          problem:
            'Sebuah perusahaan obat paten menghadapi permintaan P = 100 − Q dengan MC konstan = Rp20 (biaya tetap = 0). Bandingkan harga, output, dan besarnya Deadweight Loss dibanding pasar kompetitif!',
          steps: [
            {
              label: 'Hitung equilibrium kompetitif',
              explanation: 'Syarat efisiensi sosial adalah P = MC → 100 − Q = 20 → Q_c = 80 unit, P_c = Rp20.',
            },
            {
              label: 'Hitung equilibrium monopoli',
              explanation: 'TR = 100Q − Q² → MR = 100 − 2Q. Set MR = MC: 100 − 2Q = 20 → Q_m = 40 unit. Substitusi ke P: P_m = 100 − 40 = Rp60.',
            },
            {
              label: 'Hitung laba monopoli & DWL',
              explanation: 'Laba = (P_m − MC) × Q_m = (60 − 20) × 40 = Rp1.600. DWL = segitiga transaksi yang hilang antara Q=40 sampai Q=80.',
              math: 'DWL = \\frac{1}{2}(60 - 20)(80 - 40) = \\text{Rp800}',
            },
          ],
          conclusion:
            'Monopolis meraih laba Rp1.600 dengan memangkas output separuhnya dan menaikkan harga 3× lipat, namun menimbulkan kerugian kesejahteraan masyarakat (DWL) sebesar Rp800.',
        },
        vizType: 'econ_market',
        vizMode: 'matrix',
        vizTitle: 'Matriks Karakteristik & Perilaku Pasar',
        vizCaption: 'Bandingkan market conduct, pricing power, dan dampak kesejahteraan di keempat struktur pasar.',
        questionIds: ['eq-02-4', 'eq-02-5', 'eq-02-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — D', page: '96–97' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-02-l3',
        topicId: 'econ-02',
        order: 3,
        title: 'Checkpoint: Struktur & Strategi Pasar',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Mengklasifikasikan kasus industri nyata dan menghitung titik MR = MC serta DWL.',
          'Menganalisis efek interdependensi oligopoli dan regulasi antimonopoli.',
        ],
        intro: 'Ujian checkpoint bertingkat untuk menguji penguasaan pohon keputusan struktur pasar, daya harga, perilaku oligopoli, hingga perhitungan kuantitatif monopoli vs kompetisi.',
        exploration: [
          {
            heading: 'Jebakan Klasifikasi yang Sering Muncul',
            body: 'Bedakan Oligopoli Terdiferensiasi vs Persaingan Monopolistik dari JUMLAH pemain dan hambatan masuk (modal besar, sedikit pemain = oligopoli seperti mobil; banyak pemain, modal relatif kecil = monopolistik seperti restoran). Dan ingat: syarat MR = MC berlaku di SEMUA struktur pasar, bukan hanya monopoli!',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Dilema kartel & insentif berkhianat',
          problem:
            'Dua pabrik semen (duopoli) sepakat menahan produksi agar harga tinggi. Mengapa kesepakatan kartel seperti ini secara ekonomi sering runtuh?',
          steps: [
            {
              label: 'Analisis insentif individu',
              explanation:
                'Pada harga tinggi hasil kartel, harga (P) jauh melampaui biaya marginal (MC). Tiap pabrik sadar: jika diam-diam menambah sedikit output dan memberi diskon kecil, seluruh pelanggan akan pindah ke dirinya dan labanya melonjak.',
            },
          ],
          conclusion:
            'Kartel tidak stabil karena tiap anggota punya insentif pribadi untuk berkhianat (mencerminkan Prisoner’s Dilemma dalam teori permainan).',
        },
        vizType: 'econ_market',
        vizMode: 'matrix',
        vizTitle: 'Referensi Cepat Struktur Pasar',
        vizCaption: 'Gunakan matriks untuk memeriksa karakteristik sebelum mengerjakan ujian.',
        questionIds: ['eq-02-7', 'eq-02-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — D', page: '95–97' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'econ-03',
    worldId: 'economics',
    order: 3,
    title: 'Inflasi',
    englishTerm: 'Inflation, CPI & Expectations',
    unitName: 'Unit 3: Makroekonomi',
    unitOrder: 3,
    summary:
      'Tiga syarat inflasi, tiga penyebab (demand-pull, cost-push, ekspektasi), perhitungan CPI & daya beli riil, persamaan Fisher, serta siapa yang diuntungkan/dirugikan.',
    whyItMatters:
      'Menentukan risiko biaya bahan baku, upah riil pekerja, strategi penyesuaian harga jual, dan suku bunga pinjaman industri.',
    estimatedMinutes: 30,
    vizType: 'econ_inflation',
    vizTitle: 'Simulator Inflasi, CPI & Daya Beli Riil',
    vizCaption: 'Ubah tingkat inflasi dan kenaikan gaji nominal untuk mengamati apakah daya beli riil benar-benar naik atau justru tergerus.',
    keyConcepts: [
      '3 syarat inflasi: kenaikan harga, bersifat umum (mayoritas barang), dan berlangsung terus-menerus',
      '3 penyebab: Demand-Pull, Cost-Push, dan Ekspektasi Inflasi (self-fulfilling prophecy)',
      'Daya beli riil = Nilai Nominal / (1 + π); Inflasi tinggi memindahkan kekayaan dari kreditur ke debitur berbunga tetap',
      'Persamaan Fisher: Suku bunga riil r ≈ i − π',
    ],
    keyFormulas: [
      { label: 'Laju inflasi (IHK / CPI)', latex: '\\pi = \\frac{CPI_t - CPI_{t-1}}{CPI_{t-1}} \\times 100\\%' },
      { label: 'Persamaan Fisher', latex: 'r \\approx i - \\pi' },
    ],
    workedExample: {
      title: 'Kenaikan gaji nominal vs daya beli riil',
      problem:
        'Pada 2026 gaji Andi naik 4% dari Rp5.000.000 menjadi Rp5.200.000/bulan. Namun IHK (CPI) naik dari 120 menjadi 129,6. Apakah kesejahteraan riil Andi membaik?',
      steps: [
        {
          label: 'Hitung laju inflasi dari CPI',
          explanation: 'Inflasi adalah persentase perubahan CPI, bukan selisih poin absolutnya.',
          math: '\\pi = \\frac{129{,}6 - 120}{120} \\times 100\\% = 8\\%',
        },
        {
          label: 'Bandingkan pertumbuhan upah nominal vs inflasi',
          explanation: 'Upah nominal hanya naik 4%, sedangkan harga keranjang belanja naik 8%. Nilai riil gaji Andi terhadap daya beli tahun dasar:',
          math: 'W_{\\text{riil}} = \\frac{5.200.000}{1{,}08} \\approx \\text{Rp4.814.815}',
        },
      ],
      conclusion:
        'Meski angka di slip gaji naik Rp200.000, daya beli riil Andi justru TURUN sekitar 3,7% (setara kehilangan Rp185.185 daya beli dibanding tahun sebelumnya).',
    },
    prerequisites: ['econ-05'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — F. Permasalahan Makroekonomi (Inflasi)',
      page: '98–100',
      note: 'Tiga syarat inflasi dan tiga penyebab termasuk inflasi yang diharapkan.',
    },
    lessons: [
      {
        id: 'econ-03-l1',
        topicId: 'econ-03',
        order: 1,
        title: '3 Syarat Inflasi & Logika 3 Pemicu Utama',
        kind: 'concept',
        durationMinutes: 12,
        learningObjectives: [
          'Membedakan kenaikan harga satu komoditas sesaat vs inflasi sejati.',
          'Mendiagnosis apakah suatu kasus termasuk Demand-Pull, Cost-Push, atau Ekspektasi Inflasi.',
        ],
        intro:
          'Harga cabai rawit melonjak 60% selama 3 hari menjelang Lebaran lalu turun lagi. Apakah itu inflasi? BUKAN! Inflasi adalah fenomena makro yang harus memenuhi 3 syarat sekaligus: (1) kenaikan harga, (2) bersifat umum (mencakup keranjang luas barang & jasa), dan (3) berlangsung terus-menerus.',
        exploration: [
          {
            heading: 'Tiga Pemicu Inflasi & Studi Kasus Nyata di Indonesia',
            body: 'Mendiagnosis penyebab inflasi sangat penting karena obat kebijakannya berbeda drastis:',
            bullets: [
              'Demand-Pull Inflation ("too much money chasing too few goods"): Terjadi saat belanja konsumen, investasi, atau anggaran pemerintah melonjak lebih cepat daripada kemampuan pabrik memproduksi barang. Kasus: ledakan belanja akhir tahun & kredit konsumtif murah mendorong harga properti, restoran, dan tiket pesawat naik sementara output riil ikut naik.',
              'Cost-Push Inflation (Supply Shock): Terjadi saat biaya input melonjak sehingga produsen menaikkan harga sekaligus memangkas output. Kasus: kenaikan harga minyak dunia dan solar bersubsidi membuat ongkos truk logistik Jawa–Sumatra melonjak, sehingga biaya distribusi beras, mie instan, dan semen serentak naik—berisiko memicu stagflasi (harga naik + ekonomi melambat).',
              'Inflasi yang Diharapkan (Expectation / Inertial): Jika pekerja dan pengusaha YAKIN inflasi tahun depan 8%, serikat pekerja otomatis menuntut kenaikan upah 8% hari ini, dan pengusaha menaikkan harga jual 8% untuk menutup upah. Keyakinan bersama ini menciptakan inflasi nyata (self-fulfilling prophecy) meski belum ada guncangan baru!',
            ],
          },
          {
            heading: 'Siapa yang Diuntungkan vs Dirugikan saat Inflasi Tak Terduga?',
            body: 'Inflasi tak terduga memindahkan kekayaan secara diam-diam. Debitur dengan bunga tetap (misalnya cicilan KPR fixed-rate Rp3 juta/bulan) DIUNTUNGKAN karena nilai riil uang Rp3 juta yang ia bayar makin ringan tiap tahun seiring kenaikan gaji nominal. Sebaliknya, kreditur/bank dan penerima pendapatan tetap (pensiunan) DIRUGIKAN karena uang yang diterima kembali tidak lagi mampu membeli barang sebanyak dulu.',
          },
        ],
        derivationSteps: [
          {
            label: 'Rantai Kausalitas Cost-Push vs Demand-Pull',
            explanation:
              'Perhatikan arah pergerakan OUTPUT (GDP Riil): Demand-pull menaikkan harga sekaligus menaikkan output sementara (AD geser kanan). Cost-push menaikkan harga sambil MENEKAN output (SRAS geser kiri).',
            latex: '\\text{Demand-Pull: } P\\uparrow, Y\\uparrow \\qquad \\text{Cost-Push: } P\\uparrow, Y\\downarrow \\text{ (Stagflasi)}',
          },
        ],
        keyFormulas: [
          { label: 'Laju inflasi', latex: '\\pi = \\frac{CPI_t - CPI_{t-1}}{CPI_{t-1}} \\times 100\\%' },
        ],
        workedExample: {
          title: 'Mendiagnosis guncangan harga solar terhadap industri makanan',
          problem:
            'Harga solar industri naik 35% akibat gangguan pasokan energi global. Biaya angkut pabrik biskuit melonjak sehingga harga biskuit naik 12% sementara volume penjualan turun 5%. Jenis inflasi apa ini?',
          steps: [
            {
              label: 'Cek arah harga dan output',
              explanation:
                'Harga naik (+12%) namun output/penjualan turun (−5%) karena biaya input (energi & logistik) melonjak.',
            },
            {
              label: 'Hubungkan dengan kurva AD–AS',
              explanation:
                'Guncangan biaya menggeser penawaran agregat jangka pendek (SRAS) ke kiri, bukan mendorong permintaan.',
            },
          ],
          conclusion: 'Ini adalah Cost-Push Inflation. Kebijakan yang tepat bukan sekadar memotong permintaan, melainkan memulihkan pasokan dan efisiensi logistik.',
        },
        vizType: 'econ_inflation',
        vizMode: 'causes',
        vizTitle: 'Klasifikasi Pemicu Inflasi',
        vizCaption: 'Bandingkan efek demand-pull, cost-push, dan ekspektasi terhadap harga dan output ekonomi.',
        questionIds: ['eq-03-1', 'eq-03-2', 'eq-03-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — F', page: '98–100' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-03-l2',
        topicId: 'econ-03',
        order: 2,
        title: 'Simulator CPI, Daya Beli Riil & Efek Fisher',
        kind: 'exploration',
        durationMinutes: 12,
        learningObjectives: [
          'Menghitung indeks CPI dari keranjang barang tetap dan laju inflasi tahunan.',
          'Menghitung suku bunga riil (Persamaan Fisher) dan memahami ilusi uang (money illusion).',
          'Membedakan disinflasi (inflasi melambat) vs deflasi (harga turun negatif).',
        ],
        intro:
          'Banyak orang terkecoh "ilusi uang" (money illusion): merasa kaya karena bunga deposito 5%, padahal inflasi sedang 6%. Alat analisis seperti CPI dan Persamaan Fisher menyingkirkan kabut angka nominal agar kita melihat perubahan daya beli yang sebenarnya.',
        exploration: [
          {
            heading: 'Logika Disinflasi vs Deflasi (Jebakan Ujian!)',
            body: 'Disinflasi berarti laju inflasi masih POSITIF tetapi melambat—misalnya dari 6% turun ke 3%. Harga barang MASIH NAIK, hanya kenaikannya lebih pelan! Deflasi berarti inflasi NEGATIF (misal −1%), yaitu tingkat harga umum benar-benar turun. Mengapa deflasi justru berbahaya? Karena konsumen menunda belanja ("tunggu bulan depan lebih murah"), pabrik memotong produksi dan merumahkan pekerja, dan beban riil utang makin berat!',
          },
          {
            heading: 'Klasifikasi Tingkat Inflasi',
            body: 'Inflasi ringan (<10%/tahun) umumnya masih dapat ditoleransi dan memberi insentif produksi; inflasi sedang (10–30%) mulai menggerus tabungan dan membuat kontrak panjang sulit; inflasi berat (30–100%) mengacaukan sinyal harga; hiperinflasi (>100%/tahun) menghancurkan fungsi uang sebagai penyimpan nilai.',
          },
        ],
        derivationSteps: [
          {
            label: 'Menghitung Suku Bunga Riil Eksak vs Pendekatan',
            explanation:
              'Jika tabungan tumbuh dengan faktor (1+i) namun harga keranjang belanja naik dengan faktor (1+π), maka daya beli tumbuh sebesar (1+i)/(1+π). Untuk inflasi kecil, rumus ini mendekati i − π.',
            latex: '1 + r = \\frac{1 + i}{1 + \\pi} \\implies r \\approx i - \\pi',
          },
        ],
        keyFormulas: [
          { label: 'Daya beli riil', latex: 'Y_{\\text{riil}} = \\frac{Y_{\\text{nominal}}}{1 + \\pi}' },
          { label: 'Fisher eksak', latex: 'r = \\frac{1 + i}{1 + \\pi} - 1' },
        ],
        workedExample: {
          title: 'Evaluasi deposito vs inflasi dengan Persamaan Fisher',
          problem:
            'Bank menawarkan bunga deposito nominal i = 5,5%/tahun. Sementara itu biaya hidup naik dari CPI = 100 menjadi CPI = 107. Berapa bunga riil eksak dan pendekatan yang diterima penabung?',
          steps: [
            {
              label: 'Tentukan laju inflasi π',
              explanation: 'Perubahan CPI dari 100 ke 107 berarti π = 7% (0,07).',
            },
            {
              label: 'Gunakan rumus Fisher pendekatan & eksak',
              explanation: 'Pendekatan: r ≈ 5,5% − 7% = −1,5%. Eksak: (1,055 / 1,07) − 1.',
              math: 'r_{\\text{eksak}} = \\frac{1{,}055}{1{,}07} - 1 \\approx -1{,}40\\%',
            },
          ],
          conclusion:
            'Bunga riil negatif (−1,4%): uang di deposito memang bertambah angka rupiahnya, tetapi barang yang bisa dibeli setahun lagi berkurang 1,4%.',
        },
        vizType: 'econ_inflation',
        vizMode: 'simulator',
        vizTitle: 'Simulator CPI & Daya Beli Riil',
        vizCaption: 'Ubah angka CPI dan bunga/gaji nominal untuk menguji batas ilusi uang.',
        questionIds: ['eq-03-4', 'eq-03-5', 'eq-03-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — F', page: '98–100' },
        verificationStatus: 'mathematically_validated',
      },
      {
        id: 'econ-03-l3',
        topicId: 'econ-03',
        order: 3,
        title: 'Checkpoint: Inflasi, CPI & Ekspektasi',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menyelesaikan soal bertingkat CPI, efek Fisher, redistribusi utang, dan diagnosis jenis inflasi.',
        ],
        intro: 'Ujian checkpoint bertingkat untuk menguji ketepatan perhitungan CPI, perbedaan disinflasi vs deflasi, serta logika transmisi inflasi ke ekonomi riil.',
        exploration: [
          {
            heading: 'Pengingat Cepat Sebelum Ujian',
            body: 'Selalu pakai CPI TAHUN SEBELUMNYA sebagai penyebut (bukan tahun berjalan!), dan jangan pernah menyamakan turunnya laju inflasi (disinflasi) dengan turunnya tingkat harga (deflasi).',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Jebakan basis CPI dari tahun ke-2 ke tahun ke-3',
          problem:
            'CPI berturut-turut: Tahun 1 = 100, Tahun 2 = 110, Tahun 3 = 121. Berapa inflasi Tahun 3?',
          steps: [
            {
              label: 'Pakai penyebut Tahun 2 (bukan 100!)',
              explanation: 'Banyak peserta langsung mengurangkan 121 − 110 = 11% (SALAH!). Pembaginya adalah 110.',
              math: '\\pi_3 = \\frac{121 - 110}{110} \\times 100\\% = 10\\%',
            },
          ],
          conclusion: 'Inflasi Tahun 3 tetap 10%, sama seperti Tahun 2 (efek bunga majemuk/base effect).',
        },
        vizType: 'econ_inflation',
        vizMode: 'simulator',
        vizTitle: 'Referensi Cepat Inflasi',
        vizCaption: 'Gunakan simulator CPI untuk memeriksa intuisi sebelum mengerjakan soal.',
        questionIds: ['eq-03-7', 'eq-03-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — F', page: '98–100' },
        verificationStatus: 'mathematically_validated',
      },
    ],
  },
  {
    id: 'econ-04',
    worldId: 'economics',
    order: 4,
    title: 'Kebijakan Moneter dan Fiskal',
    englishTerm: 'Monetary, Fiscal & Stability Policy',
    unitName: 'Unit 3: Makroekonomi',
    unitOrder: 3,
    summary:
      'Instrumen moneter Bank Indonesia (BI-Rate, OPT/SBN, GWM, LTV), kebijakan fiskal Kemenkeu/DJP (pajak, belanja, subsidi, Tax Amnesty), HET, TPIP/TPID, dan jaring pengaman sosial.',
    whyItMatters:
      'Mengubah langsung biaya bunga kredit investasi pabrik, insentif pajak, daya beli konsumen, serta stabilitas inflasi nasional.',
    estimatedMinutes: 35,
    vizType: 'econ_policy',
    vizTitle: 'Simulasi Transmisi Moneter & Fiskal',
    vizCaption: 'Uji skenario kebijakan ekspansif vs kontraktif dan lihat dampaknya terhadap suku bunga, permintaan agregat, inflasi, dan GDP.',
    keyConcepts: [
      'Moneter (BI): Suku bunga acuan (BI-Rate), Operasi Pasar Terbuka (SBN), Giro Wajib Minimum (GWM), dan LTV',
      'Fiskal (Kemenkeu/DJP): Belanja pemerintah (G), pajak (T), subsidi tepat sasaran, Tax Amnesty',
      'Stabilitas harga Indonesia: koordinasi TPIP/TPID, operasi pasar, dan HET',
      'Efek multiplier fiskal vs crowding out investasi swasta',
    ],
    keyFormulas: [
      { label: 'Multiplier belanja pemerintah', latex: 'k_G = \\frac{1}{1 - MPC}' },
      { label: 'Multiplier pajak lump-sum', latex: 'k_T = -\\frac{MPC}{1 - MPC}' },
    ],
    workedExample: {
      title: 'Mengapa Rp1 triliun belanja negara lebih kuat dari Rp1 triliun potong pajak',
      problem:
        'Jika kecenderungan mengonsumsi marjinal (MPC) masyarakat = 0,8, bandingkan tambahan PDB akibat (a) belanja infrastruktur +Rp10 triliun vs (b) pemotongan pajak −Rp10 triliun!',
      steps: [
        {
          label: 'Hitung multiplier belanja (k_G)',
          explanation: '100% dari belanja pemerintah langsung menjadi pendapatan tahap pertama, lalu 80%-nya dibelanjakan lagi secara berantai.',
          math: 'k_G = \\frac{1}{1 - 0{,}8} = 5 \\implies \\Delta Y_G = 5 \\times 10 = +\\text{Rp50 triliun}',
        },
        {
          label: 'Hitung multiplier pajak (k_T)',
          explanation: 'Dari potongan pajak Rp10 triliun, rumah tangga menabung 20% (Rp2 triliun) dan hanya membelanjakan 80% (Rp8 triliun) di putaran pertama.',
          math: 'k_T = \\frac{-0{,}8}{1 - 0{,}8} = -4 \\implies \\Delta Y_T = (-4) \\times (-10) = +\\text{Rp40 triliun}',
        },
      ],
      conclusion:
        'Belanja pemerintah memberi dampak +Rp50 triliun, Rp10 triliun lebih besar daripada pemotongan pajak karena tidak ada kebocoran tabungan pada putaran pertama.',
    },
    prerequisites: ['econ-05', 'econ-08'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — H. Kebijakan Moneter, Fiskal & Stabilitas',
      page: '109–113',
      note: 'BI (suku bunga, SBN, LTV), Kemenkeu/DJP (subsidi, Tax Amnesty, HET), TPIP/TPID, Dana Desa/PKH/BPNT.',
    },
    lessons: [
      {
        id: 'econ-04-l1',
        topicId: 'econ-04',
        order: 1,
        title: 'Transmisi Kebijakan Moneter (BI) vs Fiskal (APBN)',
        kind: 'concept',
        durationMinutes: 14,
        learningObjectives: [
          'Membedakan otoritas, instrumen, dan mekanisme transmisi kebijakan moneter vs fiskal.',
          'Menjelaskan kapan pemerintah harus memakai kebijakan ekspansif (dovish/stimulus) vs kontraktif (hawkish/pengetatan).',
        ],
        intro:
          'Saat ekonomi melambat seperti pandemi atau saat inflasi memanas akibat lonjakan permintaan, negara memiliki dua tuas kemudi utama: tuas MONETER di tangan Bank Indonesia (mengatur jumlah uang & biaya kredit) dan tuas FISKAL di tangan Pemerintah/Kemenkeu (mengatur pajak & belanja APBN).',
        exploration: [
          {
            heading: 'Mekanisme Transmisi Moneter Bank Indonesia',
            body: 'Bank Indonesia tidak langsung menyuruh masyarakat berhenti belanja—BI bekerja lewat sistem perbankan:',
            bullets: [
              'Suku Bunga (BI-Rate): Saat inflasi terlalu tinggi, BI menaikkan BI-Rate → bunga deposito & kredit bank naik → perusahaan menunda pinjaman ekspansi pabrik dan masyarakat lebih suka menabung → AD melandai → inflasi turun.',
              'Operasi Pasar Terbuka (OPT / SBN): Untuk menyerap uang berlebih, BI MENJUAL SBN (Surat Berharga Negara) ke bank → uang tunai berpindah dari bank ke BI → likuiditas menyusut. Sebaliknya, saat resesi, BI MEMBELI SBN agar uang segar mengalir ke perbankan.',
              'Giro Wajib Minimum (GWM): Menaikkan GWM memaksa bank mengunci porsi dana lebih besar di BI sehingga kapasitas menyalurkan kredit menyusut.',
              'Kebijakan Makroprudensial (LTV / DP Kredit): Menurunkan batas Loan-to-Value (menaikkan uang muka rumah/kendaraan) mengerem gelembung kredit properti tanpa harus menaikkan bunga ke semua sektor.',
            ],
          },
          {
            heading: 'Instrumen Fiskal Kemenkeu/DJP & Jaring Pengaman Sosial',
            body: 'Di sisi fiskal, stimulus dilakukan dengan menaikkan belanja produktif (jalan tol, pelabuhan, subsidi tepat sasaran), memperluas bantuan sosial terarah (PKH, BPNT, Dana Desa), atau memangkas tarif pajak agar daya beli masyarakat dan investasi naik. Sebaliknya, saat defisit APBN melebar atau ekonomi overheat, fiskal kontraktif dilakukan dengan efisiensi belanja dan penguatan basis pajak (seperti program pengungkapan sukarela / Tax Amnesty).',
          },
          {
            heading: 'Jebakan Klasik: Crowding Out & Time Lag',
            body: 'Saat pemerintah membiayai defisit APBN besar dengan menerbitkan banyak obligasi (SBN), pemerintah bersaing merebut dana masyarakat dengan dunia usaha swasta. Akibatnya suku bunga pasar terdorong naik sehingga investasi swasta menyusut—fenomena ini disebut Crowding Out Effect. Selain itu, kebijakan fiskal sering terkendala lag legislasi (diskusi APBN di DPR), sedangkan kebijakan moneter cepat diputuskan tetapi butuh 6–18 bulan hingga terasa penuh di sektor riil.',
          },
        ],
        derivationSteps: [
          {
            label: 'Mengapa Multiplier Seimbang (ΔG = ΔT) Tetap Positif (= 1)?',
            explanation:
              'Jika pemerintah menambah belanja Rp10 triliun DAN membiayainya penuh dengan pajak baru Rp10 triliun, jumlahkan kedua multiplier:',
            latex: 'k_{BB} = k_G + k_T = \\frac{1}{1 - MPC} - \\frac{MPC}{1 - MPC} = \\frac{1 - MPC}{1 - MPC} = 1',
          },
        ],
        keyFormulas: [
          { label: 'Multiplier belanja', latex: 'k_G = \\frac{1}{1 - MPC}' },
          { label: 'Multiplier uang', latex: 'm = \\frac{1}{rr}' },
        ],
        workedExample: {
          title: 'Studi kasus kontraksi moneter saat inflasi tinggi',
          problem:
            'Inflasi inti melonjak melampaui target karena lonjakan kredit konsumsi. Kombinasi instrumen BI mana yang paling konsisten untuk mendinginkan ekonomi?',
          steps: [
            {
              label: 'Tentukan arah kebijakan',
              explanation: 'Overheating akibat permintaan berlebih membutuhkan kebijakan moneter kontraktif (tight money policy).',
            },
            {
              label: 'Pilih instrumen yang sama-sama menyerap likuiditas',
              explanation: 'Menaikkan BI-Rate, MENJUAL SBN di pasar terbuka, menaikkan GWM, dan memperketat LTV (memperbesar DP).',
            },
          ],
          conclusion:
            'Keempat instrumen bekerja serempak mengurangi uang beredar dan memperlambat laju kredit sehingga tekanan inflasi mereda.',
        },
        vizType: 'econ_policy',
        vizMode: 'transmission',
        vizTitle: 'Simulator Transmisi Moneter & Fiskal',
        vizCaption: 'Amati bagaimana perubahan BI-Rate, GWM, pajak, dan belanja negara memengaruhi AD, output, dan inflasi.',
        questionIds: ['eq-04-1', 'eq-04-2', 'eq-04-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — H', page: '109–111' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-04-l2',
        topicId: 'econ-04',
        order: 2,
        title: 'Koordinasi Stabilitas Harga & Pengendalian Inflasi (TPIP/TPID)',
        kind: 'exploration',
        durationMinutes: 14,
        learningObjectives: [
          'Memahami strategi 4K pengendalian inflasi pangan dan peran koordinasi TPIP/TPID.',
          'Menganalisis efek samping Harga Eceran Tertinggi (HET) di bawah harga keseimbangan.',
        ],
        intro:
          'Di Indonesia, inflasi sering kali bukan cuma dipicu jumlah uang beredar, melainkan masalah pasokan pangan dan logistik antar-pulau (volatile food). Menaikkan BI-Rate tidak akan langsung memanen beras lebih cepat! Karena itu Bank Indonesia berkoordinasi dengan pemerintah pusat dan daerah melalui TPIP dan TPID.',
        exploration: [
          {
            heading: 'Kerangka 4K Pengendalian Inflasi Daerah',
            body: 'Tim Pengendalian Inflasi Pusat & Daerah (TPIP/TPID) menjalankan empat strategi terintegrasi:',
            bullets: [
              'Keterjangkauan Harga: operasi pasar murah dan stabilisasi stok Bulog saat gejolak hari raya.',
              'Ketersediaan Pasokan: kerja sama antar-daerah (daerah surplus beras/cabai memasok daerah defisit) dan cadangan pangan.',
              'Kelancaran Distribusi: perbaikan infrastruktur jalan, kapal logistik, dan cold storage untuk menekan biaya angkut.',
              'Komunikasi Efektif: menjaga ekspektasi inflasi masyarakat agar tidak terjadi panic buying.',
            ],
          },
          {
            heading: 'Logika & Efek Samping HET (Price Ceiling)',
            body: 'Harga Eceran Tertinggi (HET) seperti minyak goreng atau LPG 3 kg dimaksudkan menjaga daya beli. Namun jika HET ditetapkan DI BAWAH harga keseimbangan pasar tanpa subsidi selisih biaya, maka kuantitas yang diminta melampaui kuantitas yang ditawarkan (shortage), memicu antrean panjang, penimbunan, atau pasar gelap (black market). Itulah mengapa kebijakan harga harus disertai pengamanan pasokan atau subsidi tepat sasaran.',
          },
        ],
        derivationSteps: [
          {
            label: 'Menghitung Dampak Ekspansi Multiplier Uang',
            explanation:
              'Jika rasio cadangan wajib bank (GWM/rr) = 10% (0,10), pembelian SBN Rp2 triliun oleh BI berpotensi menambah uang beredar maksimum sebesar 10 kali lipat (dengan asumsi bank menyalurkan seluruh kelebihan cadangan dan tidak ada penimbunan tunai).',
            latex: '\\Delta M_{\\max} = \\frac{1}{0{,}10} \\times 2 = \\text{Rp20 triliun}',
          },
        ],
        keyFormulas: [
          { label: 'Batas multiplier uang', latex: 'm = \\frac{1}{rr}' },
        ],
        workedExample: {
          title: 'Dilema bauran kebijakan (policy mix) saat stagflasi ringan',
          problem:
            'Kenaikan harga pangan & energi mendorong inflasi naik sementara pertumbuhan daya beli rumah tangga melemah. Mengapa pemerintah & BI tidak cukup hanya memakai satu instrumen?',
          steps: [
            {
              label: 'Evaluasi jika hanya menaikkan BI-Rate',
              explanation: 'Inflasi mungkin turun, tetapi kredit usaha & lapangan kerja ikut tertekan tajam.',
            },
            {
              label: 'Terapkan bauran kebijakan (Policy Mix)',
              explanation: 'BI menjaga stabilitas ekspektasi & kurs lewat suku bunga terukur; pemerintah memperkuat distribusi pangan (TPIP/TPID) sekaligus menyalurkan bansos terarah (PKH/BPNT) kepada rumah tangga miskin.',
            },
          ],
          conclusion:
            'Bauran moneter–fiskal–sektor riil menjaga inflasi terkendali tanpa mematikan pertumbuhan dan melindungi kelompok rentan.',
        },
        vizType: 'econ_policy',
        vizMode: 'inflation_control',
        vizTitle: 'Panel Stabilitas Harga & Bauran Kebijakan',
        vizCaption: 'Simulasikan koordinasi moneter, fiskal, dan perbaikan distribusi pasokan pangan.',
        questionIds: ['eq-04-4', 'eq-04-5', 'eq-04-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — H', page: '111–113' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-04-l3',
        topicId: 'econ-04',
        order: 3,
        title: 'Checkpoint: Kebijakan Moneter & Fiskal',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menyelesaikan analisis bauran kebijakan, arah transaksi SBN, serta perhitungan multiplier fiskal & moneter.',
        ],
        intro: 'Ujian checkpoint bertingkat untuk menguji ketepatan diagnosis instrumen BI vs Kemenkeu, multiplier, crowding out, dan efek samping kebijakan harga.',
        exploration: [
          {
            heading: 'Trik Cepat Mengingat Arah OPT (SBN)',
            body: 'Ingat saja arus UANG di masyarakat: jika BI MENJUAL surat berharga → publik menyerahkan uang ke BI → uang beredar TURUN (kontraktif). Jika BI MEMBELI surat berharga → BI membayar uang ke bank/publik → uang beredar NAIK (ekspansif).',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Cek arah OPT & GWM secara bersamaan',
          problem:
            'Pada masa resesi tajam, bank sentral menurunkan GWM dari 8% ke 5% dan membeli SBN Rp50 triliun. Apa dampak gabungannya?',
          steps: [
            {
              label: 'Amati perubahan basis moneter dan multiplier',
              explanation:
                'Pembelian SBN menambah basis moneter (+Rp50 T), sedangkan penurunan GWM memperbesar multiplier uang dari 1/0,08 = 12,5 menjadi 1/0,05 = 20.',
            },
          ],
          conclusion: 'Keduanya bekerja ekspansif untuk mendorong ketersediaan kredit dan memulihkan permintaan agregat.',
        },
        vizType: 'econ_policy',
        vizMode: 'transmission',
        vizTitle: 'Referensi Cepat Kebijakan',
        vizCaption: 'Verifikasi arah kebijakan sebelum mengerjakan soal checkpoint.',
        questionIds: ['eq-04-7', 'eq-04-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — H', page: '109–113' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'econ-05',
    worldId: 'economics',
    order: 5,
    title: 'Makroekonomi',
    englishTerm: 'Macroeconomics, Business Cycle & AD–AS',
    unitName: 'Unit 3: Makroekonomi',
    unitOrder: 3,
    summary:
      'Indikator kesehatan makro (PDB, inflasi, pengangguran), 4 fase siklus bisnis (ekspansi, puncak, resesi/kontraksi, palung), jenis pengangguran, serta model AD–AS dan stagflasi.',
    whyItMatters:
      'Membantu perusahaan Teknik Industri membaca gelombang pesanan, risiko kelebihan kapasitas pabrik, dan keputusan rekrutmen lintas siklus ekonomi.',
    estimatedMinutes: 35,
    vizType: 'econ_adas',
    vizTitle: 'Siklus Bisnis & Model AD–AS Interaktif',
    vizCaption: 'Geser kurva AD (permintaan) dan SRAS (penawaran jangka pendek) untuk melihat inflasi tarikan permintaan vs stagflasi.',
    keyConcepts: [
      '4 fase siklus bisnis: Expansion, Peak, Contraction/Recession, Trough',
      '3 jenis pengangguran utama: Friksional, Struktural, dan Siklikal',
      'Model AD–AS: AD = C + I + G + (X − M); guncangan SRAS kiri memicu stagflasi',
      'Output gap: recessionary gap (Y < Y*) vs inflationary gap (Y > Y*)',
    ],
    keyFormulas: [
      { label: 'Identitas permintaan agregat', latex: 'AD = C + I + G + (X - M)' },
      { label: 'Hukum Okun (aproksimasi)', latex: '\\Delta u \\approx -0{,}5 \\times (g_Y - g_{Y^*})' },
    ],
    workedExample: {
      title: 'Membedah stagflasi akibat krisis rantai pasok kontainer',
      problem:
        'Lonjakan tarif pengapalan kontainer global menaikkan biaya komponen impor pabrik elektronik di Batam sebesar 25%. Jelaskan dengan model AD–AS mengapa pengangguran naik sementara harga produk juga ikut naik!',
      steps: [
        {
          label: 'Tentukan kurva mana yang bergeser',
          explanation:
            'Kenaikan biaya impor adalah guncangan sisi penawaran (supply shock), sehingga SRAS bergeser ke KIRI (atas), sementara AD tidak otomatis bergeser.',
        },
        {
          label: 'Baca titik keseimbangan baru',
          explanation:
            'Titik potong AD dengan SRAS baru bergerak ke kiri atas: tingkat harga umum (P) NAIK dan output riil (Y) TURUN di bawah potensi Y*.',
        },
        {
          label: 'Tarik implikasi tenaga kerja',
          explanation:
            'Output pabrik yang turun membuat kebutuhan lembur dan pekerja baru menyusut sehingga pengangguran siklikal meningkat.',
        },
      ],
      conclusion:
        'Kombinasi harga naik + pertumbuhan turun + pengangguran naik disebut STAGFLASI—situasi paling dilematis karena stimulus AD justru memperburuk inflasi.',
    },
    prerequisites: ['econ-11'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — F. Permasalahan Makroekonomi & Siklus Bisnis',
      page: '98–103',
      note: 'Inflasi, pengangguran, dan siklus bisnis 4 fase. Pengayaan: Kurva AD–AS & stagflasi.',
    },
    lessons: [
      {
        id: 'econ-05-l1',
        topicId: 'econ-05',
        order: 1,
        title: 'Siklus Bisnis 4 Fase & 3 Jenis Pengangguran',
        kind: 'concept',
        durationMinutes: 14,
        learningObjectives: [
          'Mengidentifikasi posisi suatu ekonomi pada 4 fase siklus bisnis berdasarkan sinyal produksi, inflasi, dan tenaga kerja.',
          'Membedakan pengangguran friksional, struktural, dan siklikal beserta solusinya.',
        ],
        intro:
          'Perekonomian tidak tumbuh lurus seperti garis penggaris, melainkan naik-turun dalam gelombang yang disebut siklus bisnis (business cycle). Seorang manajer industri yang salah membaca fase siklus bisa membangun pabrik baru tepat sebelum resesi datang—atau kehabisan stok saat permintaan meledak.',
        exploration: [
          {
            heading: 'Empat Fase Siklus Bisnis & Strategi Pabrik',
            body: 'Kenali ciri khas dan reaksi bisnis pada setiap fase:',
            bullets: [
              'Ekspansi (Expansion): Pesanan pabrik meningkat, utilisasi mesin naik, rekrutmen tumbuh, kepercayaan konsumen tinggi.',
              'Puncak (Peak): Ekonomi berjalan di kapasitas maksimum (Y ≥ Y*), tenaga kerja terampil sulit dicari, upah dan inflasi mulai memanas (overheating).',
              'Kontraksi / Resesi (Recession): Penjualan melandai 2 kuartal berturut-turut, persediaan barang menumpuk di gudang, perusahaan menunda belanja modal (capex), pengangguran siklikal meningkat.',
              'Palung (Trough): Titik terendah sebelum pemulihan; suku bunga biasanya sudah rendah sehingga investasi baru mulai tampak menarik.',
            ],
          },
          {
            heading: 'Tiga Jenis Pengangguran (Natural vs Siklikal)',
            body: 'Mengapa tingkat pengangguran 0% mustahil tercapai? Karena bahkan saat ekonomi sangat sehat (full employment), tetap ada pengangguran alamiah yang terdiri dari: (1) Friksional — lulusan baru atau pekerja yang sedang berpindah ke pekerjaan lebih baik (waktu pencarian kerja), dan (2) Struktural — ketidakcocokan keterampilan (skill mismatch), misal operator mesin manual tergantikan robot las otomatis atau pekerja tambang batu bara beralih ke energi terbarukan. Sebaliknya, (3) Siklikal muncul akibat lesunya permintaan agregat saat resesi dan hanya turun saat ekonomi berekspansi kembali.',
          },
        ],
        derivationSteps: [
          {
            label: 'Pengangguran Alamiah vs Tingkat Aktual',
            explanation:
              'Selisih antara tingkat pengangguran aktual dan tingkat alamiah mencerminkan komponen siklikal akibat siklus bisnis.',
            latex: 'u_{\\text{aktual}} = u_{\\text{friksional}} + u_{\\text{struktural}} + u_{\\text{siklikal}}',
          },
        ],
        keyFormulas: [
          { label: 'Tingkat pengangguran', latex: 'u = \\frac{\\text{Penganggur}}{\\text{Angkatan Kerja}} \\times 100\\%' },
        ],
        workedExample: {
          title: 'Menghitung tingkat pengangguran & klasifikasi angkatan kerja',
          problem:
            'Sebuah kota memiliki 1.000.000 penduduk usia kerja: 560.000 bekerja, 40.000 aktif melamar kerja, dan 400.000 adalah mahasiswa/ibu rumah tangga/pensiunan yang tidak mencari kerja. Berapa tingkat pengangguran (u) dan partisipasi angkatan kerja (TPAK)?',
          steps: [
            {
              label: 'Tentukan Angkatan Kerja (Labor Force)',
              explanation:
                'Mahasiswa dan pensiunan yang tidak mencari kerja BUKAN pengangguran dan bukan bagian dari angkatan kerja.',
              math: '\\text{LF} = 560.000 + 40.000 = 600.000',
            },
            {
              label: 'Hitung u dan TPAK',
              explanation: 'Bagi pengangguran dengan LF (bukan dengan total penduduk 1 juta!).',
              math: 'u = \\frac{40.000}{600.000} = 6{,}67\\%, \\quad \\text{TPAK} = \\frac{600.000}{1.000.000} = 60\\%',
            },
          ],
          conclusion:
            'Tingkat pengangguran kota tersebut adalah 6,67% (bukan 4%!). Jebakan paling umum adalah memakai total penduduk sebagai penyebut.',
        },
        vizType: 'econ_adas',
        vizMode: 'cycle',
        vizTitle: 'Eksplorasi Siklus Bisnis 4 Fase',
        vizCaption: 'Amati bagaimana output, pengangguran, dan inflasi bergerak berurutan sepanjang siklus.',
        questionIds: ['eq-05-1', 'eq-05-2', 'eq-05-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — F', page: '100–103' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-05-l2',
        topicId: 'econ-05',
        order: 2,
        title: 'Model AD–AS, Output Gap & Stagflasi',
        kind: 'exploration',
        durationMinutes: 14,
        learningObjectives: [
          'Memahami mengapa kurva AD miring ke bawah (efek kekayaan, suku bunga, nilai tukar).',
          'Membedakan SRAS (miring ke atas karena upah/harga kaku) vs LRAS (vertikal pada output potensial Y*).',
          'Mendiagnosis penyesuaian jangka panjang dari recessionary/inflationary gap.',
        ],
        intro:
          'Kurva permintaan-penawaran mikro hanya membahas satu barang (misal kopi). Model AD–AS mengangkat prinsip itu ke tingkat satu negara: sumbu mendatar adalah total produksi riil nasional (PDB Riil, Y) dan sumbu tegak adalah tingkat harga rata-rata seluruh barang (P).',
        exploration: [
          {
            heading: 'Mengapa Kurva AD Miring ke Bawah?',
            body: 'Bukan karena "barang substitusi" seperti di mikro! Ada 3 alasan makro: (1) Efek Kekayaan — saat harga umum turun, nilai riil uang tabungan naik sehingga orang merasa lebih kaya dan lebih banyak berbelanja; (2) Efek Suku Bunga — saat harga turun, masyarakat butuh uang tunai lebih sedikit sehingga suku bunga turun dan investasi pabrik naik; (3) Efek Nilai Tukar — saat harga domestik lebih murah, barang ekspor Indonesia makin kompetitif sehingga (X − M) naik.',
          },
          {
            heading: 'SRAS Miring ke Atas vs LRAS Vertikal',
            body: 'Dalam jangka pendek (SRAS), banyak upah pekerja dan harga sewa pabrik terikat kontrak tetap (sticky wages/prices). Maka jika harga jual produk naik sementara upah masih lama, margin perusahaan membesar sehingga pabrik rela menambah produksi! Namun dalam jangka panjang (LRAS), upah dan harga menyesuaikan penuh, sehingga kapasitas nasional hanya ditentukan oleh teknologi, modal fisik, dan jumlah/kualitas tenaga kerja (Y*)—tegak lurus tidak peduli berapa pun tingkat harga.',
          },
          {
            heading: 'Mengapa Pergeseran ke Kanan pada AD dalam Jangka Panjang Hanya Menaikkan Harga?',
            body: 'Jika ekonomi sudah berada di kapasitas penuh (Y = Y*), stimulus pemerintah menggeser AD ke kanan menciptakan inflationary gap (Y > Y*). Pekerja menuntut upah lebih tinggi karena biaya hidup naik → SRAS bergeser ke kiri sampai Y kembali ke Y*, tetapi tingkat harga menetap lebih tinggi secara permanen. Pertumbuhan permanen sejati hanya tercapai jika LRAS ikut bergeser ke kanan (misalnya melalui pendidikan, riset, dan infrastruktur)!',
          },
        ],
        derivationSteps: [
          {
            label: 'Kondisi Keseimbangan Jangka Pendek vs Panjang',
            explanation:
              'Jangka pendek terjadi di perpotongan AD = SRAS. Keseimbangan jangka panjang menuntut AD = SRAS = LRAS pada tingkat output potensial Y*.',
            latex: 'Y_{\\text{SR}} = Y^* \\text{ (Full Employment)}',
          },
        ],
        keyFormulas: [
          { label: 'Komponen AD', latex: 'AD = C + I + G + (X - M)' },
          { label: 'Output gap', latex: '\\text{Gap} = Y - Y^*' },
        ],
        workedExample: {
          title: 'Dampak peningkatan produktivitas AI & infrastruktur pelabuhan',
          problem:
            'Indonesia merampungkan pelabuhan otomatis dan pelatihan digital tenaga kerja yang menurunkan biaya logistik nasional serta menaikkan kapasitas output. Bagaimana dampaknya pada AD–AS jangka panjang?',
          steps: [
            {
              label: 'Identifikasi kurva yang bergeser',
              explanation:
                'Penurunan biaya logistik permanen dan kenaikan kapasitas tenaga kerja menggeser SRAS dan LRAS ke kanan.',
            },
            {
              label: 'Amati dampak terhadap harga dan output',
              explanation:
                'Output potensial Y* naik (pertumbuhan riil berkelanjutan) sementara tekanan harga (P) cenderung melandai.',
            },
          ],
          conclusion:
            'Ini adalah "pertumbuhan sehat tanpa inflasi" karena sisi penawaran (kapasitas produktif) ikut meluas.',
        },
        vizType: 'econ_adas',
        vizMode: 'adas',
        vizTitle: 'Simulator Pergeseran Kurva AD–SRAS–LRAS',
        vizCaption: 'Uji guncangan permintaan positif vs guncangan pasokan negatif (stagflasi) dan lihat posisi output gap.',
        questionIds: ['eq-05-4', 'eq-05-5', 'eq-05-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'Materi Pengayaan Makroekonomi', section: 'Model AD–AS', page: 'Enrichment' },
        verificationStatus: 'mathematically_validated',
      },
      {
        id: 'econ-05-l3',
        topicId: 'econ-05',
        order: 3,
        title: 'Checkpoint: Siklus Bisnis & AD–AS',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Mendiagnosis fase siklus bisnis, menghitung pengangguran dengan benar, dan menyelesaikan analisis AD–AS multi-langkah.',
        ],
        intro: 'Ujian checkpoint bertingkat dari klasifikasi siklus bisnis dasar hingga sintesis kebijakan makro menghadapi stagflasi dan output gap.',
        exploration: [
          {
            heading: 'Peta Cepat Diagnosis Soal Makro',
            body: 'Tanyakan 2 hal: (1) Apakah guncangan berasal dari BELANJA (AD) atau BIAYA/TEKNOLOGI (AS)? (2) Apakah soal bertanya dampak JANGKA PENDEK (SRAS ikut bergerak outputnya) atau JANGKA PANJANG (kembali ke Y* di LRAS)?',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Dilema kebijakan saat terjadi stagflasi',
          problem:
            'Jika pemerintah memaksa menstimulus AD untuk menghapus pengangguran akibat shock harga minyak, apa konsekuensinya?',
          steps: [
            {
              label: 'Lacak pergeseran kurva',
              explanation: 'Output mungkin pulih lebih cepat, tetapi AD geser kanan bertemu SRAS yang sudah tinggi membuat tingkat harga melonjak makin parah.',
            },
          ],
          conclusion: 'Solusi terbaik untuk supply shock adalah mempercepat pemulihan sisi penawaran (efisiensi energi & logistik).',
        },
        vizType: 'econ_adas',
        vizMode: 'adas',
        vizTitle: 'Referensi Cepat AD–AS',
        vizCaption: 'Gunakan grafik AD–AS untuk memeriksa analisis sebelum menjawab.',
        questionIds: ['eq-05-7', 'eq-05-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — F', page: '98–103' },
        verificationStatus: 'source_matched',
      },
    ],
  },
  {
    id: 'econ-06',
    worldId: 'economics',
    order: 6,
    title: 'Permintaan dan Penawaran',
    englishTerm: 'Supply, Demand & Welfare Surplus',
    unitName: 'Unit 1: Mikroekonomi Dasar',
    unitOrder: 1,
    summary:
      'Hukum permintaan & penawaran, pergerakan di sepanjang kurva vs pergeseran kurva (shifters), keseimbangan pasar, surplus/shortage, serta surplus konsumen & produsen.',
    whyItMatters:
      'Menentukan harga jual ekuilibrium, dampak subsidi/pajak terhadap volume pasar, dan ukuran manfaat ekonomi bagi konsumen serta produsen.',
    estimatedMinutes: 35,
    vizType: 'econ_sd',
    vizTitle: 'Simulator Supply, Demand & Welfare Surplus',
    vizCaption: 'Ubah harga pasar, geser kurva D atau S, dan ukur langsung perubahan CS, PS, shortage/surplus, serta DWL.',
    keyConcepts: [
      'Harga barang itu sendiri → pergerakan DI SEPANJANG kurva (ceteris paribus)',
      'Faktor non-harga (pendapatan, selera, harga input, teknologi, ekspektasi) → PERGESERAN seluruh kurva',
      'Keseimbangan pasar (Qd = Qs) memaksimalkan Total Surplus = CS + PS',
      'Price ceiling di bawah P* → shortage; Price floor di atas P* → surplus',
    ],
    keyFormulas: [
      { label: 'Syarat ekuilibrium', latex: 'Q_d(P^*) = Q_s(P^*)' },
      { label: 'Surplus konsumen & produsen', latex: 'CS = \\tfrac{1}{2}(P_{\\max} - P^*)Q^*, \\quad PS = \\tfrac{1}{2}(P^* - P_{\\min})Q^*' },
    ],
    workedExample: {
      title: 'Keseimbangan pasar gula & dampak lonjakan harga tebu',
      problem:
        'Pasar gula memiliki Qd = 120 − 2P dan Qs = 20 + 3P (P dalam ribu Rp/kg, Q dalam ton). Hitung harga dan kuantitas ekuilibrium, serta jelaskan secara logis kondisi jika pemerintah mematok harga Rp15.000/kg!',
      steps: [
        {
          label: 'Cari titik ekuilibrium (Qd = Qs)',
          explanation: 'Di titik ini tidak ada pembeli yang pulang dengan tangan kosong maupun penjual yang stoknya menumpuk.',
          math: '120 - 2P = 20 + 3P \\implies 5P = 100 \\implies P^* = 20,\\; Q^* = 80 \\text{ ton}',
        },
        {
          label: 'Evaluasi harga patokan P = 15 (di bawah P*)',
          explanation: 'Substitusi P = 15: Qd = 120 − 30 = 90 ton; Qs = 20 + 45 = 65 ton.',
          math: '\\text{Shortage} = Q_d - Q_s = 90 - 65 = 25 \\text{ ton}',
        },
      ],
      conclusion:
        'Harga ekuilibrium Rp20.000/kg (80 ton). Mematok harga Rp15.000/kg tanpa tambahan pasokan memicu kelangkaan (shortage) 25 ton karena permintaan naik sementara petani mengurangi pasokan.',
    },
    prerequisites: ['econ-01'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — B. Permintaan, Penawaran & Keseimbangan Pasar',
      page: '85–92',
      note: 'Hukum permintaan/penawaran, faktor penggeser, titik keseimbangan W, serta surplus konsumen & produsen.',
    },
    lessons: [
      {
        id: 'econ-06-l1',
        topicId: 'econ-06',
        order: 1,
        title: 'Pergerakan vs Pergeseran Kurva Permintaan & Penawaran',
        kind: 'concept',
        durationMinutes: 14,
        learningObjectives: [
          'Membedakan dengan tepat perubahan kuantitas yang diminta (bergerak sepanjang kurva) vs perubahan permintaan (menggeser kurva).',
          'Menganalisis dampak pergeseran tunggal maupun ganda (double shift) terhadap P* dan Q*.',
        ],
        intro:
          'Kesalahan paling klasik di soal ekonomi adalah mengacaukan kalimat "permintaan naik" dengan "jumlah yang diminta naik". Kuncinya hanya satu pertanyaan: apakah yang berubah adalah HARGA barang itu sendiri, atau faktor di luar harga barang itu?',
        exploration: [
          {
            heading: 'Daftar Faktor Penggeser (Shifters) & Logikanya',
            body: 'Hanya harga barang itu sendiri yang menggerakkan titik di sepanjang kurva. Faktor-faktor di bawah ini menggeser SELURUH kurva:',
            bullets: [
              'Penggeser Permintaan (D): pendapatan (barang normal naik saat pendapatan naik, barang inferior turun), harga barang terkait (kopi naik → permintaan teh/substitusi naik; harga BBM naik → permintaan mobil bensin/komplementer turun), selera/tren, ekspektasi harga masa depan, jumlah pembeli.',
              'Penggeser Penawaran (S): harga input (kenaikan harga tepung menggeser penawaran roti ke kiri), teknologi (mesin pemotong laser menggeser S ke kanan), pajak & subsidi produksi (pajak menggeser S ke kiri/atas, subsidi ke kanan/bawah), ekspektasi harga, jumlah penjual, cuaca/bencana.',
            ],
          },
          {
            heading: 'Studi Kasus Double Shift: Tren Kopi Susu & Gagal Panen Kopi',
            body: 'Bayangkan dua peristiwa terjadi bersamaan: (1) tren gaya hidup membuat permintaan kopi susu melonjak (D geser kanan: P↑, Q↑), DAN (2) kemarau panjang menurunkan panen biji kopi (S geser kiri: P↑, Q↓). Arah harga (P) PASTI NAIK karena kedua peristiwa mendorong harga naik! Namun arah kuantitas (Q) menjadi TIDAK PASTI (ambiguous) karena D mendorong Q naik sedangkan S mendorong Q turun—tergantung pergeseran mana yang lebih kuat!',
          },
        ],
        derivationSteps: [
          {
            label: 'Aturan Emas Double Shift',
            explanation:
              'Ketika dua kurva bergeser bersamaan, tepat SATU variabel (P atau Q) selalu pasti arahnya, dan SATU variabel lainnya selalu tidak pasti (tergantung magnitudo).',
            latex: 'D\\uparrow + S\\downarrow \\implies P\\uparrow \\text{ (pasti)},\\; Q \\text{ (tidak pasti)}',
          },
        ],
        keyFormulas: [
          { label: 'Bentuk linear permintaan', latex: 'Q_d = a - bP' },
          { label: 'Bentuk linear penawaran', latex: 'Q_s = c + dP' },
        ],
        workedExample: {
          title: 'Dampak penurunan harga baterai terhadap pasar mobil listrik',
          problem:
            'Inovasi baterai LFP menurunkan biaya produksi mobil listrik sebesar 20%. Di saat yang sama, harga bensin melonjak tajam. Analisis dampaknya pada pasar mobil listrik!',
          steps: [
            {
              label: 'Tentukan pergeseran masing-masing kurva',
              explanation:
                'Biaya baterai turun → kurva penawaran (S) mobil listrik geser KANAN. Harga bensin (substitusi BBM) naik → permintaan (D) mobil listrik geser KANAN.',
            },
            {
              label: 'Gabungkan efek pada P* dan Q*',
              explanation:
                'S kanan menurunkan P dan menaikkan Q. D kanan menaikkan P dan menaikkan Q.',
            },
          ],
          conclusion:
            'Kuantitas mobil listrik (Q*) PASTI NAIK, sedangkan perubahan harga akhir (P*) bersifat tidak pasti (bergantung apakah dorongan permintaan atau penurunan biaya baterai yang lebih dominan).',
        },
        vizType: 'econ_sd',
        vizMode: 'shifters',
        vizTitle: 'Eksplorasi Pergeseran Kurva D & S',
        vizCaption: 'Geser kurva permintaan dan penawaran untuk melihat perpindahan titik ekuilibrium baru.',
        questionIds: ['eq-06-1', 'eq-06-2', 'eq-06-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — B', page: '85–89' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-06-l2',
        topicId: 'econ-06',
        order: 2,
        title: 'Surplus Konsumen, Produsen & Beban Pajak',
        kind: 'exploration',
        durationMinutes: 14,
        learningObjectives: [
          'Menghitung luas segitiga Consumer Surplus (CS), Producer Surplus (PS), dan Deadweight Loss (DWL).',
          'Menjelaskan mengapa beban pajak selalu dibagi antara pembeli dan penjual menurut elastisitas relatif.',
        ],
        intro:
          'Saat Anda rela membayar Rp45.000 untuk secangkir kopi spesialti tetapi harganya hanya Rp25.000, Anda merasa "untung" Rp20.000 secara psikologis/ekonomi. Akumulasi seluruh keuntungan itu bagi semua pembeli disebut Consumer Surplus—alat ukur nyata kesejahteraan di dalam suatu pasar.',
        exploration: [
          {
            heading: 'Geometri Kesejahteraan Pasar',
            body: 'Pada diagram harga (P) vs kuantitas (Q):',
            bullets: [
              'Consumer Surplus (CS): luas segitiga di BAWAH kurva permintaan dan di ATAS garis harga P*. Mengukur selisih kesediaan membayar (willingness to pay) dengan harga aktual.',
              'Producer Surplus (PS): luas segitiga di ATAS kurva penawaran dan di BAWAH garis harga P*. Mengukur selisih harga jual dengan biaya marginal terendah penjual.',
              'Total Surplus = CS + PS dimaksimalkan tepat pada titik ekuilibrium kompetitif (tanpa eksternalitas).',
            ],
          },
          {
            heading: 'Siapa yang Menanggung Beban Pajak (Tax Incidence)?',
            body: 'Pajak per unit (misal cukai minuman berpemanis) menggeser kurva S ke atas sebesar t. Siapa yang paling menderita: pembeli atau penjual? Jawabannya bukan ditentukan siapa yang secara hukum menyetor ke negara, melainkan siapa yang lebih INELASTIS (paling sulit menghindar)! Contoh: pajak rokok atau BBM hampir seluruhnya ditanggung pembeli karena permintaan konsumen inelastis (tetap membeli meski harga naik).',
          },
        ],
        derivationSteps: [
          {
            label: 'Menghitung DWL Pajak Spesifik t per Unit',
            explanation:
              'Pajak menciptakan jurang harga antara yang dibayar pembeli (Pb) dan yang diterima penjual (Ps = Pb − t), sehingga volume transaksi turun dari Q* ke Qt. Luas segitiga yang hilang adalah DWL.',
            latex: 'DWL = \\frac{1}{2} \\times t \\times (Q^* - Q_t)',
          },
        ],
        keyFormulas: [
          { label: 'Total welfare', latex: 'W = CS + PS' },
          { label: 'DWL pajak', latex: 'DWL = \\tfrac{1}{2} t \\Delta Q' },
        ],
        workedExample: {
          title: 'Menghitung CS, PS, dan total welfare pasar buku',
          problem:
            'Diketahui fungsi permintaan invers P = 100 − 2Q dan penawaran invers P = 20 + 2Q. Hitung CS, PS, dan Total Surplus pada titik ekuilibrium!',
          steps: [
            {
              label: 'Tentukan titik ekuilibrium (P*, Q*)',
              explanation: '100 − 2Q = 20 + 2Q → 4Q = 80 → Q* = 20 unit, P* = 100 − 40 = 60.',
            },
            {
              label: 'Cari titik potong sumbu P',
              explanation: 'Harga maksimum pembeli (Q=0 di D): P_max = 100. Harga minimum penjual (Q=0 di S): P_min = 20.',
            },
            {
              label: 'Hitung luas segitiga CS dan PS',
              explanation: 'Tinggi CS = 100 − 60 = 40; tinggi PS = 60 − 20 = 40; alas = Q* = 20.',
              math: 'CS = \\tfrac{1}{2}(40)(20) = 400, \\quad PS = \\tfrac{1}{2}(40)(20) = 400, \\quad W = 800',
            },
          ],
          conclusion:
            'Consumer Surplus = 400, Producer Surplus = 400, dan Total Kesejahteraan Pasar = 800.',
        },
        vizType: 'econ_sd',
        vizMode: 'welfare',
        vizTitle: 'Simulator Surplus Konsumen & Produsen',
        vizCaption: 'Amati perubahan area CS, PS, serta munculnya DWL saat harga menyimpang dari ekuilibrium.',
        questionIds: ['eq-06-4', 'eq-06-5', 'eq-06-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — B', page: '90–92' },
        verificationStatus: 'mathematically_validated',
      },
      {
        id: 'econ-06-l3',
        topicId: 'econ-06',
        order: 3,
        title: 'Checkpoint: Permintaan, Penawaran & Welfare',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menyelesaikan soal bertingkat dari pergeseran kurva hingga perhitungan CS, PS, pajak, dan price ceiling.',
        ],
        intro: 'Ujian checkpoint bertingkat untuk menguji ketajaman analisis supply-demand, double shift, kontrol harga, dan kesejahteraan pasar.',
        exploration: [
          {
            heading: 'Tiga Cek Cepat Sebelum Menjawab',
            body: '(1) Pastikan apakah P di sumbu vertikal sudah berbentuk P = a − bQ atau masih Q = c − dP sebelum menghitung segitiga CS/PS. (2) Price ceiling hanya mengikat (binding) bila DI BAWAH P*. (3) Pada double shift, gambar dua panah cepat di kertas coretan agar arah tidak tertukar.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Jebakan non-binding price ceiling',
          problem:
            'Harga keseimbangan beras medium adalah Rp12.500/kg. Pemerintah menetapkan HET Rp14.000/kg. Apakah timbul kelangkaan?',
          steps: [
            {
              label: 'Bandingkan HET dengan P*',
              explanation:
                'Karena batas maksimum Rp14.000 berada DI ATAS harga pasar Rp12.500, harga pasar tetap legal dan tidak terdorong turun.',
            },
          ],
          conclusion: 'Tidak timbul kelangkaan karena price ceiling bersifat non-binding (tidak mengikat).',
        },
        vizType: 'econ_sd',
        vizMode: 'welfare',
        vizTitle: 'Referensi Cepat Supply & Demand',
        vizCaption: 'Gunakan simulator untuk memeriksa posisi P* dan CS/PS.',
        questionIds: ['eq-06-7', 'eq-06-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — B', page: '85–92' },
        verificationStatus: 'mathematically_validated',
      },
    ],
  },
  {
    id: 'econ-07',
    worldId: 'economics',
    order: 7,
    title: 'Pertumbuhan Ekonomi dan Keberlanjutan',
    englishTerm: 'Economic Growth & Sustainability',
    unitName: 'Unit 3: Makroekonomi',
    unitOrder: 3,
    summary:
      'Pertumbuhan ekonomi (PDB riil & produktivitas), pembangunan inklusif (IPM & rasio Gini), serta pengayaan ekonomi sirkular, eksternalitas negatif, dan kerangka ESG industri.',
    whyItMatters:
      'Menghubungkan strategi industrialisasi dengan efisiensi energi, pengendalian emisi karbon, dan daya saing hijau jangka panjang.',
    estimatedMinutes: 30,
    vizType: 'econ_sustainability',
    vizTitle: 'Model Pertumbuhan & Ekonomi Sirkular',
    vizCaption: 'Bandingkan pertumbuhan berbasis konsumsi linear vs model ekonomi sirkular dengan efisiensi sumber daya dan penurunan limbah.',
    keyConcepts: [
      'Pertumbuhan ekonomi = kenaikan kuantitatif PDB riil per kapita (bukan sekadar PDB nominal)',
      'Pembangunan ekonomi mencakup pertumbuhan + pemerataan (Gini), kualitas SDM (IPM), & keberlanjutan',
      'Eksternalitas negatif (polusi) menciptakan market failure: biaya sosial > biaya privat',
      'Ekonomi sirkular & ESG: redesign, reuse, remanufacture, recycle untuk menutup loop limbah',
    ],
    keyFormulas: [
      { label: 'Pertumbuhan PDB riil', latex: 'g = \\frac{Y_{\\text{riil},t} - Y_{\\text{riil},t-1}}{Y_{\\text{riil},t-1}} \\times 100\\%' },
      { label: 'Aturan 70 (waktu berlipat ganda)', latex: 't_{\\text{ganda}} \\approx \\frac{70}{g(\\%)}' },
    ],
    workedExample: {
      title: 'Mengapa pertumbuhan 7% vs 3,5% sangat berbeda dalam 20 tahun',
      problem:
        'Negara A tumbuh stabil 7%/tahun sementara Negara B tumbuh 3,5%/tahun. Dengan Rule of 70, bandingkan ukuran PDB riil keduanya setelah 20 tahun!',
      steps: [
        {
          label: 'Hitung waktu penggandaan masing-masing',
          explanation: 'Negara A: 70 / 7 = 10 tahun. Negara B: 70 / 3,5 = 20 tahun.',
        },
        {
          label: 'Bandingkan setelah 20 tahun',
          explanation:
            'Negara A mengalami 2 kali penggandaan (2² = 4× lipat), sedangkan Negara B baru 1 kali penggandaan (2× lipat).',
        },
      ],
      conclusion:
        'Selisih laju pertumbuhan 3,5% tampak kecil dalam setahun, namun dalam 20 tahun melipatgandakan PDB riil Negara A menjadi dua kali lebih besar daripada Negara B!',
    },
    prerequisites: ['econ-11'],
    contentVerified: false,
    verificationStatus: 'source_matched',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — H & I (Pembangunan, Pemerataan & Pertumbuhan)',
      page: '112–115',
      note: 'CORE: Pertumbuhan GDP riil dan pemerataan. ENRICHMENT: Model ekonomi sirkular dan ESG.',
    },
    lessons: [
      {
        id: 'econ-07-l1',
        topicId: 'econ-07',
        order: 1,
        title: 'Pertumbuhan vs Pembangunan Inklusif & Rasio Gini',
        kind: 'concept',
        durationMinutes: 12,
        learningObjectives: [
          'Membedakan pertumbuhan ekonomi (kuantitatif) dan pembangunan ekonomi (kualitatif + pemerataan).',
          'Menafsirkan Kurva Lorenz, rasio Gini, dan faktor penggerak produktivitas jangka panjang.',
        ],
        intro:
          'Jika sebuah negara menaikkan PDB 6% tetapi hanya dinikmati segelintir konglomerat sementara sungai tercemar dan kualitas sekolah tidak membaik, apakah rakyat lebih sejahtera? Di sinilah perbedaan penting antara pertumbuhan ekonomi dan pembangunan ekonomi.',
        exploration: [
          {
            heading: 'Pertumbuhan Riil vs Pertumbuhan Semu & Rule of 70',
            body: 'Pertumbuhan ekonomi diukur dari kenaikan PDB RIIL (menyingkirkan inflasi), bukan PDB nominal. Selain itu, untuk mengukur rata-rata kemakmuran warga, kita wajib melihat PDB riil PER KAPITA: jika ekonomi tumbuh 5% tetapi populasi tumbuh 5%, kesejahteraan rata-rata warga sebenarnya stagnan! Dalam jangka panjang, mesin utama pertumbuhan berkelanjutan adalah produktivitas tenaga kerja (Y/L)—dipicu modal fisik, kualitas SDM (human capital), riset & inovasi, dan kelembagaan hukum yang stabil.',
          },
          {
            heading: 'Membaca Rasio Gini & Evaluasi Pemerataan',
            body: 'Rasio Gini berkisar antara 0 (pemerataan sempurna—semua warga berpendapatan sama) sampai 1 (ketimpangan sempurna—1 orang menguasai seluruh pendapatan nasional). Secara geometris, Gini adalah rasio luas antara garis diagonal 45° dan Kurva Lorenz dibagi total segitiga di bawah diagonal. Semakin jauh Kurva Lorenz melengkung ke bawah kanan, semakin tinggi ketimpangan.',
          },
        ],
        derivationSteps: [
          {
            label: 'Dekomposisi Pertumbuhan Per Kapita',
            explanation:
              'Pertumbuhan PDB riil per kapita kira-kira sama dengan pertumbuhan PDB riil dikurangi pertumbuhan populasi.',
            latex: 'g_{Y/N} \\approx g_Y - g_N',
          },
        ],
        keyFormulas: [
          { label: 'Aturan 70', latex: 't_{\\text{ganda}} \\approx \\frac{70}{g(\\%)}' },
          { label: 'Rasio Gini', latex: 'G = \\frac{A}{A + B} \\in [0, 1]' },
        ],
        workedExample: {
          title: 'Studi kasus hilirisasi & pertumbuhan per kapita',
          problem:
            'PDB nominal suatu provinsi naik 11%, inflasi daerah 4%, dan pertumbuhan penduduk 2%. Berapa kira-kira kenaikan pendapatan riil per kapita?',
          steps: [
            {
              label: 'Keluarkan unsur inflasi (nominal → riil)',
              explanation: 'Pertumbuhan riil ≈ 11% − 4% = 7%.',
            },
            {
              label: 'Keluarkan pertumbuhan penduduk',
              explanation: 'Pertumbuhan riil per kapita ≈ 7% − 2% = 5%.',
            },
          ],
          conclusion:
            'Rata-rata pendapatan riil tiap warga tumbuh sekitar 5% (bukan 11%). Mengabaikan inflasi dan populasi membesar-besarkan kesejahteraan sejati.',
        },
        vizType: 'econ_sustainability',
        vizMode: 'growth',
        vizTitle: 'Simulator Pertumbuhan Riil & Pemerataan',
        vizCaption: 'Ubah laju pertumbuhan, inflasi, dan distribusi untuk melihat pergeseran output per kapita jangka panjang.',
        questionIds: ['eq-07-1', 'eq-07-2', 'eq-07-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — I', page: '113–115' },
        verificationStatus: 'source_matched',
      },
      {
        id: 'econ-07-l2',
        topicId: 'econ-07',
        order: 2,
        title: 'Eksternalitas, Pajak Karbon & Ekonomi Sirkular Industri',
        kind: 'exploration',
        durationMinutes: 12,
        learningObjectives: [
          'Menjelaskan mengapa eksternalitas negatif menimbulkan overproduksi dan DWL terhadap masyarakat.',
          'Menerapkan prinsip ekonomi sirkular dan ESG pada kasus manufaktur dan klaster industri.',
        ],
        intro:
          'Dalam model linear tradisional ("ambil bahan baku → produksi → pakai → buang"), pabrik sering tidak membayar biaya polusi sungai atau emisi karbon. Akibatnya pasar gagal mencerminkan biaya sebenarnya—dan generasi mendatang yang menanggung tagihannya.',
        exploration: [
          {
            heading: 'Logika Eksternalitas Negatif & Pajak Pigouvian',
            body: 'Saat pabrik tekstil membuang limbah tanpa pengolahan, biaya privat pabrik (MPC) lebih rendah daripada biaya sosial sesungguhnya (MSC = MPC + biaya kerusakan sungai). Karena pabrik hanya melihat MPC, ia memproduksi TERLALU BANYAK pada harga terlalu murah. Solusi ekonomi klasik adalah Pajak Pigouvian (misalnya pajak karbon/cukai limbah) sebesar biaya kerusakan eksternal (MEC) agar produsen menginternalisasi biaya tersebut (MPC + t = MSC).',
          },
          {
            heading: 'Ekonomi Sirkular & Kinerja Klaster Industri (ESG)',
            body: 'Alih-alih membuang sisa bahan baku, ekonomi sirkular mendesain ulang siklus produk: redesign (mudah dibongkar), reuse, remanufacture, dan recycle. Contoh nyata di Indonesia: pabrik daur ulang botol PET menjadi benang tekstil ekspor, atau klaster smelter yang menangkap panas buangan untuk pembangkit listrik mandiri. Penilaian kinerja berkelanjutan menimbang 4 dimensi: ekonomi, sosial, lingkungan (ESG), dan efisiensi proses bisnis internal.',
          },
        ],
        derivationSteps: [
          {
            label: 'Kondisi Efisiensi Sosial dengan Eksternalitas',
            explanation:
              'Output optimum sosial lebih rendah dibanding output pasar bebas karena biaya polusi per unit (MEC) wajib dihitung.',
            latex: 'MSC = MPC + MEC = MSB',
          },
        ],
        keyFormulas: [
          { label: 'Pajak Pigouvian ideal', latex: 't^* = MEC(Q_{\\text{sosial}})' },
        ],
        workedExample: {
          title: 'Internalisasi limbah pabrik kertas',
          problem:
            'Pabrik kertas memproduksi 1.000 ton/bulan dengan biaya privat Rp6 juta/ton. Limbah cair menimbulkan kerugian irigasi masyarakat sekitar sebesar Rp1 juta/ton. Bagaimana solusi kebijakan ekonomi yang tepat?',
          steps: [
            {
              label: 'Bandingkan MPC dan MSC',
              explanation: 'MPC = Rp6 juta/ton, tetapi MSC = Rp6 juta + Rp1 juta = Rp7 juta/ton.',
            },
            {
              label: 'Hitung pajak Pigouvian atau insentif instalasi IPAL',
              explanation: 'Dengan pungutan lingkungan Rp1 juta/ton limbah (atau insentif investasi IPAL), biaya pabrik mencerminkan biaya riil sehingga ia terdorong memotong limbah.',
            },
          ],
          conclusion:
            'Menginternalisasi biaya eksternal Rp1 juta/ton menyelaraskan laba pabrik dengan kesejahteraan masyarakat sekaligus mendorong inovasi teknologi bersih.',
        },
        vizType: 'econ_sustainability',
        vizMode: 'circular',
        vizTitle: 'Simulator Ekonomi Sirkular vs Linear',
        vizCaption: 'Tingkatkan rasio daur ulang dan efisiensi energi untuk mengamati penurunan limbah serta jejak karbon.',
        questionIds: ['eq-07-4', 'eq-07-5', 'eq-07-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'Materi Pengayaan Keberlanjutan', section: 'Circular Economy', page: 'Enrichment' },
        verificationStatus: 'source_matched',
      },
      {
        id: 'econ-07-l3',
        topicId: 'econ-07',
        order: 3,
        title: 'Checkpoint: Pertumbuhan & Keberlanjutan',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menganalisis pertumbuhan riil per kapita, ketimpangan Gini, eksternalitas negatif, dan model ekonomi sirkular secara bertingkat.',
        ],
        intro: 'Ujian checkpoint bertingkat untuk menguji penguasaan indikator pertumbuhan berkelanjutan, Rule of 70, eksternalitas, dan strategi ESG industri.',
        exploration: [
          {
            heading: 'Fokus Penalaran Sebelum Ujian',
            body: 'Pastikan selalu membedakan pertumbuhan PDB nominal vs riil per kapita, dan ingat bahwa pada eksternalitas negatif pasar bebas memproduksi Q_pasar > Q_sosial (overproduksi).',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Efek pajak karbon terhadap inovasi pabrik',
          problem:
            'Mengapa banyak industri lebih memilih berinvestasi pada panel surya dan motor listrik hemat energi begitu tarif pajak karbon diterapkan secara pasti?',
          steps: [
            {
              label: 'Bandingkan biaya masa depan',
              explanation:
                'Dengan kepastian harga karbon, biaya energi kotor naik permanen sehingga teknologi bersih berubah menjadi opsi paling murah (cost-minimizing).',
            },
          ],
          conclusion: 'Sinyal harga lingkungan mengarahkan modal swasta menuju inovasi rendah karbon secara otomatis.',
        },
        vizType: 'econ_sustainability',
        vizMode: 'circular',
        vizTitle: 'Referensi Cepat Keberlanjutan',
        vizCaption: 'Gunakan model sirkular sebagai pengingat visual sebelum ujian.',
        questionIds: ['eq-07-7', 'eq-07-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — H & I', page: '112–115' },
        verificationStatus: 'source_matched',
      },
    ],
  },
  {
    id: 'econ-08',
    worldId: 'economics',
    order: 8,
    title: 'Bank Sentral dan Lembaga Keuangan',
    englishTerm: 'Central Bank, Financial Institutions & Regulators',
    unitName: 'Unit 3: Makroekonomi',
    unitOrder: 3,
    summary:
      'Hierarki lembaga keuangan Bank (Bank Sentral, Umum, BPR) & Nonbank (Pasar Modal, Asuransi, Leasing, Pegadaian), 3 pilar tugas BI, serta pembagian peran BI, OJK, dan LPS.',
    whyItMatters:
      'Menentukan bagaimana pabrik memperoleh modal investasi jangka panjang, melindungi risiko aset, dan menjaga stabilitas likuiditas sistem pembayaran.',
    estimatedMinutes: 30,
    vizType: 'econ_finance',
    vizTitle: 'Arsitektur Sistem Keuangan & Tri-Regulator',
    vizCaption: 'Telusuri aliran dana dari unit surplus ke industri defisit serta pembagian mandat antara BI, OJK, dan LPS.',
    keyConcepts: [
      'Fungsi intermediasi: mempertemukan unit surplus dana (penabung) dengan unit defisit dana (industri)',
      'Lembaga Bank (Bank Sentral, Bank Umum, BPR) vs IKNB / Nonbank (Asuransi, Dana Pensiun, Leasing, Pegadaian, Pasar Modal)',
      '3 pilar tugas Bank Indonesia: Moneter, Sistem Pembayaran, dan Stabilitas Sistem Keuangan (makroprudensial)',
      'Pembagian mandat: BI (makro & moneter), OJK (pengawasan mikroprudensial bank & IKNB), LPS (penjaminan simpanan)',
    ],
    keyFormulas: [
      { label: 'Batas uang beredar (deposito)', latex: '\\Delta M_{\\max} = \\frac{1}{rr} \\times \\Delta R' },
    ],
    workedExample: {
      title: 'Strategi pembiayaan mesin produksi Rp2 miliar',
      problem:
        'Sebuah UKM komponen otomotif membutuhkan Rp2 miliar untuk membeli mesin CNC baru (umur pakai 8 tahun) sekaligus perlindungan risiko kebakaran pabrik. Lembaga keuangan mana yang paling tepat untuk tiap kebutuhan?',
      steps: [
        {
          label: 'Pisahkan kebutuhan pembiayaan modal vs proteksi risiko',
          explanation:
            'Pembelian mesin jangka panjang membutuhkan pendanaan berjangka menengah–panjang (kredit investasi Bank Umum, pembiayaan sewa guna usaha/leasing, atau penerbitan obligasi/saham bila skala besar).',
        },
        {
          label: 'Tutup risiko operasional aset',
          explanation:
            'Risiko kebakaran atau kerusakan tak terduga dialihkan melalui polis asuransi properti/mesin (lembaga nonbank) agar arus kas perusahaan tidak bangkrut saat musibah terjadi.',
        },
      ],
      conclusion:
        'Pembiayaan jangka panjang memakai bank/leasing/pasar modal (bukan kartu kredit/dana jangka pendek), sedangkan mitigasi risiko aset memakai asuransi.',
    },
    prerequisites: [],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — G. Bank Sentral & Lembaga Keuangan',
      page: '104–109',
      note: 'Hierarki Bank/Nonbank, 3 tugas BI, OJK, LPS, dan contoh peran pembiayaan industri Rp2 miliar.',
    },
    lessons: [
      {
        id: 'econ-08-l1',
        topicId: 'econ-08',
        order: 1,
        title: 'Peran Intermediasi, Lembaga Bank vs Nonbank',
        kind: 'concept',
        durationMinutes: 12,
        learningObjectives: [
          'Menjelaskan mengapa sistem keuangan mengurangi biaya pencarian dan asimetri informasi.',
          'Membedakan fungsi spesifik Bank Umum, BPR, Pasar Modal, Asuransi, Leasing, dan Pegadaian.',
        ],
        intro:
          'Bayangkan seorang petani ingin menabung Rp5 juta, sementara pabrik minuman butuh pinjaman Rp2 miliar untuk membeli mesin pengemas. Tanpa lembaga keuangan, keduanya sulit bertemu dan saling percaya. Inilah peran intermediasi: mengumpulkan tabungan kecil (surplus dana) dan menyalurkannya ke proyek produktif (defisit dana).',
        exploration: [
          {
            heading: 'Hierarki Lembaga Bank vs Nonbank (IKNB)',
            body: 'Kenali batas kewenangan masing-masing agar tidak tertukar saat mengerjakan studi kasus:',
            bullets: [
              'Bank Umum: menghimpun giro/tabungan/deposito, menyalurkan kredit, serta memberikan jasa lalu lintas pembayaran (transfer, kliring, valas).',
              'BPR (Bank Perekonomian Rakyat): fokus melayani UMKM lokal; TIDAK melayani simpanan giro maupun lalu lintas pembayaran valas.',
              'Pasar Modal (BEI): pembiayaan jangka panjang langsung lewat saham (kepemilikan) dan obligasi (surat utang) tanpa perantara kredit bank.',
              'Asuransi & Dana Pensiun: menghimpun premi/iuran untuk proteksi risiko kecelakaan/kematian/aset dan tabungan hari tua.',
              'Leasing (Sewa Guna Usaha): membiayai pengadaan mesin/kendaraan operasional dengan cicilan sambil aset menjadi jaminan utama.',
            ],
          },
          {
            heading: 'Bagaimana Bank Menciptakan Uang Giral (Fractional Reserve Banking)?',
            body: 'Bank tidak menyimpan 100% uang nasabah di brankas! Jika nasabah menaruh Rp100 juta dan rasio cadangan wajib (rr) = 10%, bank menahan Rp10 juta lalu meminjamkan Rp90 juta ke pabrik. Uang Rp90 juta itu dibayarkan ke pemasok yang kembali menyimpannya di bank lain, lalu 90%-nya dipinjamkan lagi. Siklus ini memperbesar jumlah uang beredar hingga 1/rr = 10 kali lipat dari setoran awal!',
          },
        ],
        derivationSteps: [
          {
            label: 'Proses Deret Geometri Penciptaan Uang',
            explanation:
              'Total simpanan dari tambahan cadangan R adalah deret geometri tak hingga dengan rasio (1 − rr).',
            latex: '\\Delta D = R + R(1 - rr) + R(1 - rr)^2 + \\dots = \\frac{R}{1 - (1 - rr)} = \\frac{R}{rr}',
          },
        ],
        keyFormulas: [
          { label: 'Multiplier simpanan', latex: 'm = \\frac{1}{rr}' },
        ],
        workedExample: {
          title: 'Dampak setoran awal Rp500 juta terhadap uang beredar',
          problem:
            'Seseorang menyetor uang tunai Rp500 juta ke Bank A. Jika rasio cadangan wajib (GWM) = 20% dan seluruh bank meminjamkan semua kelebihan cadangan serta tidak ada kebocoran uang tunai di tangan masyarakat, berapa tambahan maksimum uang giral baru yang tercipta?',
          steps: [
            {
              label: 'Hitung multiplier uang',
              explanation: 'm = 1 / 0,20 = 5.',
            },
            {
              label: 'Hitung total simpanan & tambahan bersih',
              explanation:
                'Total simpanan maksimum = 5 × Rp500 juta = Rp2.500 juta. Dari jumlah itu Rp500 juta adalah setoran awal, sehingga tambahan uang giral baru dari kredit = Rp2.500 − Rp500 = Rp2.000 juta.',
              math: '\\Delta D_{\\text{baru}} = 2{,}5 - 0{,}5 = \\text{Rp2 miliar}',
            },
          ],
          conclusion:
            'Total simpanan menjadi Rp2,5 miliar (termasuk setoran awal Rp500 juta), di mana Rp2 miliar merupakan uang giral baru hasil intermediasi kredit.',
        },
        vizType: 'econ_finance',
        vizMode: 'structure',
        vizTitle: 'Diagram Aliran Dana & Penciptaan Uang',
        vizCaption: 'Amati bagaimana Bank dan Nonbank menghubungkan penabung dengan kebutuhan modal industri.',
        questionIds: ['eq-08-1', 'eq-08-2', 'eq-08-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — G', page: '104–107' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-08-l2',
        topicId: 'econ-08',
        order: 2,
        title: 'Tri-Regulator Keuangan Indonesia: BI, OJK & LPS',
        kind: 'exploration',
        durationMinutes: 12,
        learningObjectives: [
          'Memetakan secara akurat perbedaan mandat BI (makroprudensial/moneter), OJK (mikroprudensial), dan LPS (penjaminan simpanan).',
          'Menjelaskan pencegahan bank run (penarikan dana massal) lewat jaring pengaman keuangan.',
        ],
        intro:
          'Sistem perbankan berjalan di atas satu fondasi rapuh: KEPERCAYAAN. Karena bank hanya menyimpan sebagian kecil uang tunai (fractional reserve), rumor kebangkrutan bisa memicu penarikan dana massal (bank run) bahkan pada bank yang sehat! Karena itu Indonesia membagi penjagaan sistem keuangan kepada 3 institusi utama.',
        exploration: [
          {
            heading: 'Pembagian Peran Tegas: BI vs OJK vs LPS',
            body: 'Bedakan kata kunci masing-masing regulator agar tidak terjebak di soal kasus:',
            bullets: [
              'Bank Indonesia (BI): menjaga stabilitas NILAI RUPIAH (inflasi & kurs), kelancaran sistem pembayaran (QRIS, BI-FAST, uang kartal), serta pengawasan MAKROPRUDENSIAL (risiko sistemik seluruh sistem keuangan).',
              'Otoritas Jasa Keuangan (OJK): mengatur dan mengawasi kesehatan TIAP LEMBAGA secara individual (mikroprudensial)—mulai dari Bank Umum, BPR, perusahaan asuransi, multifinance/leasing, pinjaman online legal, hingga Pasar Modal, sekaligus perlindungan konsumen.',
              'Lembaga Penjamin Simpanan (LPS): menjamin simpanan nasabah perbankan (sesuai batas nominal dan syarat bunga penjaminan) serta melakukan resolusi/penanganan bank gagal agar kepanikan tidak menjalar ke seluruh sistem.',
            ],
          },
          {
            heading: 'Risiko Moral Hazard Akibat Penjaminan Simpanan',
            body: 'Jaminan simpanan mencegah bank run, namun punya efek samping moral hazard: bank bisa tergoda memberi bunga terlalu tinggi untuk menarik nasabah lalu menyalurkan kredit berisiko tinggi karena merasa "toh nasabah dijamin". Itulah mengapa LPS menerapkan 3T (Tercatat, Tingkat bunga tidak melebihi bunga penjaminan, Tidak merugikan bank) dan OJK mengawasi ketat kecukupan modal bank.',
          },
        ],
        derivationSteps: [
          {
            label: 'Rantai Pengawasan Kasus Bank Bermasalah',
            explanation:
              'Masalah kesehatan satu bank dimulai dari pengawasan mikro (OJK) → jika sistemik/mengganggu likuiditas antarbank dikoordinasikan bersama BI → bila izin dicabut dan bank dilikuidasi, LPS menjamin simpanan layak bayar.',
            latex: '\\text{OJK (Pengawasan Mikro)} \\rightarrow \\text{BI (Stabilitas Likuiditas)} \\rightarrow \\text{LPS (Penjaminan/Resolusi)}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Diagnosis laporan pelanggaran di dunia keuangan',
          problem:
            'Seorang investor melaporkan (a) dugaan manipulasi harga saham di bursa, (b) gangguan layanan QRIS nasional, dan (c) klaim simpanan nasabah saat izin sebuah BPR dicabut. Instansi mana yang berwenang untuk tiap kasus?',
          steps: [
            {
              label: 'Cocokkan tiap kasus ke mandat resminya',
              explanation:
                '(a) Pasar modal & integritas emiten diawasi OJK. (b) Sistem pembayaran nasional dikelola BI. (c) Pembayaran klaim simpanan nasabah bank gagal dilakukan LPS.',
            },
          ],
          conclusion: '(a) OJK, (b) Bank Indonesia, (c) LPS.',
        },
        vizType: 'econ_finance',
        vizMode: 'regulators',
        vizTitle: 'Peta Mandat BI, OJK & LPS',
        vizCaption: 'Bandingkan fokus makro, mikroprudensial, dan penjaminan simpanan dalam menjaga kepercayaan publik.',
        questionIds: ['eq-08-4', 'eq-08-5', 'eq-08-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — G', page: '108–109' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-08-l3',
        topicId: 'econ-08',
        order: 3,
        title: 'Checkpoint: Bank Sentral & Sistem Keuangan',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menyelesaikan klasifikasi lembaga keuangan, peran BI/OJK/LPS, risiko bank run/moral hazard, dan perhitungan money multiplier.',
        ],
        intro: 'Ujian checkpoint bertingkat untuk menguji pemahaman fungsi intermediasi, penciptaan uang giral, serta koordinasi BI, OJK, dan LPS.',
        exploration: [
          {
            heading: 'Pembeda Kunci dalam 10 Detik',
            body: 'Bila kata kuncinya "rupiah, BI-Rate, QRIS, makroprudensial" → BI. Bila "kesehatan bank/asuransi/saham/fintech" → OJK. Bila "jaminan simpanan/likuidasi bank gagal" → LPS.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Jebakan kebocoran tunai (currency drain) pada money multiplier',
          problem:
            'Mengapa di dunia nyata tambahan uang beredar selalu LEBIH KECIL daripada rumus ideal 1/rr?',
          steps: [
            {
              label: 'Identifikasi kebocoran siklus kredit',
              explanation:
                'Masyarakat selalu menahan sebagian uang tunai di dompet (tidak 100% disetor kembali ke bank), dan bank sering menahan excess reserves untuk berjaga-jaga.',
            },
          ],
          conclusion: 'Dua kebocoran itu memperkecil multiplier uang aktual dibanding angka teoretis 1/rr.',
        },
        vizType: 'econ_finance',
        vizMode: 'structure',
        vizTitle: 'Referensi Cepat Sistem Keuangan',
        vizCaption: 'Tinjau kembali hierarki bank & regulator sebelum ujian.',
        questionIds: ['eq-08-7', 'eq-08-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — G', page: '104–109' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'econ-09',
    worldId: 'economics',
    order: 9,
    title: 'Elastisitas Permintaan',
    englishTerm: 'Price, Cross & Income Elasticity',
    unitName: 'Unit 1: Mikroekonomi Dasar',
    unitOrder: 1,
    summary:
      'Elastisitas harga (5 kategori & metode midpoint), hubungan elastisitas terhadap Total Revenue (TR), elastisitas silang (substitusi/komplementer/netral), dan elastisitas pendapatan.',
    whyItMatters:
      'Menentukan apakah menaikkan harga jual akan menambah omzet pabrik atau justru membuat pelanggan lari ke pesaing.',
    estimatedMinutes: 35,
    vizType: 'econ_elasticity',
    vizTitle: 'Laboratorium Elastisitas & Total Revenue',
    vizCaption: 'Geser harga untuk mengamati langsung perubahan |Ed| dan apakah Total Revenue (P × Q) naik, maksimum, atau turun.',
    keyConcepts: [
      'Elastisitas harga (Ed): |Ed|>1 elastis, |Ed|=1 uniter, |Ed|<1 inelastis, =0 inelastis sempurna, =∞ elastis sempurna',
      'Aturan Total Revenue: inelastis → P naik membuat TR naik; elastis → P naik membuat TR turun',
      'Elastisitas silang (Exy): >0 substitusi, <0 komplementer, =0 netral',
      'Elastisitas pendapatan (Ei): konvensi standar Ei<0 inferior, 0<Ei<1 pokok, Ei>1 mewah (waspadai variasi batas Ei=1 pada beberapa ringkasan)',
    ],
    keyFormulas: [
      { label: 'Metode Midpoint (Busur)', latex: 'E_d = \\frac{(Q_2-Q_1)/\\bar{Q}}{(P_2-P_1)/\\bar{P}}' },
      { label: 'Uji Total Revenue', latex: 'TR = P \\times Q' },
    ],
    workedExample: {
      title: 'Strategi tarif aplikasi transportasi & uji Total Revenue',
      problem:
        'Sebuah operator ojek online menaikkan tarif rata-rata dari Rp10.000 menjadi Rp12.000 per perjalanan. Jumlah order harian turun dari 100.000 menjadi 80.000. Hitung |Ed| dengan metode midpoint dan evaluasi apakah keputusan menaikkan tarif menambah pendapatan (TR)!',
      steps: [
        {
          label: 'Hitung % perubahan kuantitas & harga (basis rata-rata)',
          explanation: 'Rata-rata Q = 90.000; rata-rata P = 11.000.',
          math: '\\%\\Delta Q = \\frac{-20.000}{90.000} \\approx -22{,}2\\%, \\quad \\%\\Delta P = \\frac{+2.000}{11.000} \\approx +18{,}2\\%',
        },
        {
          label: 'Hitung nilai elastisitas Ed',
          explanation: 'Rasio keduanya lebih besar dari 1 secara mutlak sehingga tergolong elastis.',
          math: '|E_d| = \\frac{22{,}2\\%}{18{,}2\\%} \\approx 1{,}22 > 1',
        },
        {
          label: 'Verifikasi dengan Total Revenue (TR = P × Q)',
          explanation: 'TR awal = Rp10.000 × 100.000 = Rp1,00 miliar. TR baru = Rp12.000 × 80.000 = Rp0,96 miliar.',
        },
      ],
      conclusion:
        'Karena permintaan elastis (|Ed| ≈ 1,22), menaikkan tarif justru MENURUNKAN omzet Rp40 juta/hari karena kehilangan pelanggan jauh lebih besar daripada tambahan tarif per order.',
    },
    prerequisites: ['econ-06'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — C. Elastisitas Permintaan & Penawaran',
      page: '92–94',
      note: 'Tiga jenis elastisitas, 5 kategori, TR, dan variasi konvensi Ei dibanding mikroekonomi standar.',
    },
    lessons: [
      {
        id: 'econ-09-l1',
        topicId: 'econ-09',
        order: 1,
        title: 'Elastisitas Harga, 5 Kategori & Logika Total Revenue',
        kind: 'concept',
        durationMinutes: 14,
        learningObjectives: [
          'Menghitung elastisitas harga dengan rumus titik maupun metode midpoint (busur).',
          'Menjelaskan hubungan kausal antara jumlah substitusi/urgensi dan besarnya |Ed|.',
          'Memprediksi arah Total Revenue (TR) ketika harga naik atau turun.',
        ],
        intro:
          'Setiap pengusaha selalu tergoda menaikkan harga agar laba naik. Tetapi tidak semua barang merespons sama: menaikkan harga insulin 20% hampir tidak menurunkan pembelian (orang butuh untuk hidup), sedangkan menaikkan harga air mineral merek A 20% membuat pelanggan langsung pindah ke merek B. Seberapa sensitif kuantitas terhadap harga inilah inti ELASTISITAS.',
        exploration: [
          {
            heading: 'Empat Penentu Kepekaan Konsumen (Mengapa Barang Bisa Inelastis?)',
            body: 'Makin sedikit pilihan pengganti, makin tinggi kekuatan harga penjual:',
            bullets: [
              'Ketersediaan substitusi dekat: obat generik dengan banyak merek → sangat elastis; garam dapur atau insulin → inelastis.',
              'Proporsi terhadap pendapatan: korek api Rp3.000 (proporsi kecil) → inelastis; mobil atau tiket pesawat jarak jauh → elastis.',
              'Kebutuhan pokok vs mewah: beras dan listrik dasar → inelastis; tas desainer dan liburan → elastis.',
              'Horizon waktu: jangka pendek (sulit langsung ganti kendaraan listrik saat BBM naik) → lebih inelastis; jangka panjang (konsumen sempat beli EV) → jauh lebih elastis.',
            ],
          },
          {
            heading: 'Logika Hubungan |Ed| dengan Total Revenue (TR = P × Q)',
            body: 'Saat harga naik, terjadi tarik-menarik: efek harga (P↑ mendorong TR naik) vs efek volume (Q↓ mendorong TR turun). Jika permintaan inelastis (|Ed| < 1), %ΔQ lebih kecil dari %ΔP sehingga efek harga menang → TR NAIK! Jika elastis (|Ed| > 1), pelanggan kabur lebih kencang dari kenaikan harga → efek volume menang → TR TURUN! Di titik |Ed| = 1 (uniter), kedua efek imbang → TR mencapai PUNCAK MAKSIMUM!',
          },
        ],
        derivationSteps: [
          {
            label: 'Mengapa Kemiringan (Slope) BUKAN Elastisitas?',
            explanation:
              'Pada garis lurus P = 100 − 2Q, kemiringan selalu tetap (−2), TETAPI elastisitas berubah di setiap titik! Di ujung atas (harga mahal, Q kecil) kurva bersifat ELASTIS; tepat di tengah (Q = 25, P = 50) bersifat UNITER (TR maks); dan di ujung bawah (harga murah, Q besar) bersifat INELASTIS.',
            latex: 'E_d = \\frac{dQ}{dP} \\cdot \\frac{P}{Q}',
          },
        ],
        keyFormulas: [
          { label: 'Elastisitas busur (midpoint)', latex: 'E_d = \\frac{Q_2-Q_1}{(Q_1+Q_2)/2} \\div \\frac{P_2-P_1}{(P_1+P_2)/2}' },
          { label: 'Elastisitas titik', latex: 'E_d = \\frac{dQ}{dP}\\cdot\\frac{P}{Q}' },
        ],
        workedExample: {
          title: 'Menemukan harga tiket konser yang memaksimalkan omzet',
          problem:
            'Penjualan tiket teater mengikuti fungsi Q = 400 − 2P (P dalam ribu rupiah). Pada harga berapa Total Revenue mencapai maksimum, dan berapa omzet maksimumnya?',
          steps: [
            {
              label: 'Temukan titik |Ed| = 1',
              explanation:
                'Total revenue maksimum selalu tepat di tengah kurva permintaan linear, yaitu saat |Ed| = 1 (atau MR = 0). Dengan turunan: dQ/dP = −2.',
              math: '|-2| \\cdot \\frac{P}{400 - 2P} = 1 \\implies 2P = 400 - 2P \\implies P^* = 100',
            },
            {
              label: 'Hitung Q dan TR maksimum',
              explanation: 'Substitusi P = 100 ke fungsi Q.',
              math: 'Q^* = 400 - 2(100) = 200, \\quad TR_{\\max} = 100 \\times 200 = \\text{Rp20 juta}',
            },
          ],
          conclusion:
            'Omzet maksimum Rp20 juta tercapai tepat pada tarif Rp100.000 (200 tiket). Memasang harga di atas Rp100.000 justru masuk zona elastis dan menurunkan omzet.',
        },
        vizType: 'econ_elasticity',
        vizMode: 'price',
        vizTitle: 'Simulator Elastisitas Harga & Kurva TR',
        vizCaption: 'Geser harga sepanjang kurva permintaan linear dan amati puncak TR tepat saat |Ed| = 1.',
        questionIds: ['eq-09-1', 'eq-09-2', 'eq-09-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — C', page: '92–94' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-09-l2',
        topicId: 'econ-09',
        order: 2,
        title: 'Elastisitas Silang (Exy) & Elastisitas Pendapatan (Ei)',
        kind: 'exploration',
        durationMinutes: 14,
        learningObjectives: [
          'Menafsirkan tanda positif/negatif elastisitas silang untuk mengidentifikasi substitusi, komplementer, atau netral.',
          'Mengklasifikasikan barang inferior, kebutuhan pokok, dan mewah berdasarkan elastisitas pendapatan serta mewaspadai konvensi definisi.',
        ],
        intro:
          'Permintaan produk Anda tidak hanya berubah saat harga produk Anda sendiri berubah—ia juga ikut bergerak saat pesaing mengubah harga (elastisitas silang) atau saat ekonomi booming sehingga gaji konsumen naik (elastisitas pendapatan).',
        exploration: [
          {
            heading: 'Elastisitas Silang (Exy) — Tanda Positif vs Negatif adalah Kunci!',
            body: 'Berbeda dengan elastisitas harga sendiri yang nilainya sering dimutlakkan, pada Exy dan Ei TANDA (+/−) SANGAT PENTING dan tidak boleh dibuang!',
            bullets: [
              'Exy > 0 (Positif) → Barang Substitusi: Contoh, harga tiket pesawat naik 15% membuat permintaan tiket kereta cepat naik 12% → Exy = +0,8. Semakin besar angkanya, semakin ketat persaingannya.',
              'Exy < 0 (Negatif) → Barang Komplementer: Contoh, harga printer turun 20% mendorong pembelian kartrid tinta naik 16% → Exy = −0,8.',
              'Exy ≈ 0 → Barang Tidak Berkaitan (Netral): perubahan harga sepatu tidak memengaruhi permintaan beras.',
            ],
          },
          {
            heading: 'Elastisitas Pendapatan (Ei) & Catatan Akademik Konvensi',
            body: 'Dalam standar mikroekonomi internasional: Ei < 0 adalah barang INFERIOR (saat gaji naik, orang mengurangi konsumsi mi instan curah atau angkot untuk pindah ke opsi lebih baik); 0 < Ei < 1 adalah barang NORMAL–KEBUTUHAN POKOK (permintaan naik tapi lebih lambat dari kenaikan gaji, mis. beras); dan Ei > 1 adalah barang MEWAH (permintaan melesat lebih cepat dari kenaikan gaji, mis. wisata luar negeri). Catatan penting: beberapa ringkasan kuliah/modul kompetisi kadang menyingkat batas barang normal sebagai Ei > 1 dan inferior sebagai Ei < 1—selalu baca konteks pilihan jawaban dan definisi soal secara cermat!',
          },
        ],
        derivationSteps: [
          {
            label: 'Rumus Persentase Respons Pendapatan & Harga Barang Lain',
            explanation: 'Perhatikan urutan pembilang (kuantitas barang X) dan penyebut (harga barang Y atau pendapatan I).',
            latex: 'E_{xy} = \\frac{\\%\\Delta Q_x}{\\%\\Delta P_y}, \\qquad E_i = \\frac{\\%\\Delta Q_x}{\\%\\Delta I}',
          },
        ],
        keyFormulas: [
          { label: 'Elastisitas silang', latex: 'E_{xy} = \\frac{\\%\\Delta Q_x}{\\%\\Delta P_y}' },
          { label: 'Elastisitas pendapatan', latex: 'E_i = \\frac{\\%\\Delta Q_x}{\\%\\Delta I}' },
        ],
        workedExample: {
          title: 'Perencanaan stok pabrik saat resesi vs booming',
          problem:
            'Saat pendapatan masyarakat turun 10%, penjualan kopi premium (X) turun 18% sementara penjualan kopi saset ekonomis (Y) naik 5%. Hitung Ei keduanya dan tafsirkan strategi stok!',
          steps: [
            {
              label: 'Hitung Ei kopi premium (X)',
              explanation: 'Penurunan ÷ penurunan menghasilkan nilai positif > 1.',
              math: 'E_{i,X} = \\frac{-18\\%}{-10\\%} = +1{,}8 \\text{ (Normal / Mewah)}',
            },
            {
              label: 'Hitung Ei kopi saset (Y)',
              explanation: 'Kenaikan ÷ penurunan menghasilkan nilai negatif.',
              math: 'E_{i,Y} = \\frac{+5\\%}{-10\\%} = -0{,}5 \\text{ (Inferior)}',
            },
          ],
          conclusion:
            'Saat ekonomi melemah, produsen perlu memangkas risiko stok kopi premium (sensitif negatif saat resesi) dan memperbesar porsi kemasan ekonomis yang justru dicari konsumen.',
        },
        vizType: 'econ_elasticity',
        vizMode: 'cross_income',
        vizTitle: 'Klasifikator Exy & Ei Interaktif',
        vizCaption: 'Ubah persentase perubahan harga barang terkait dan pendapatan untuk melihat pergeseran kategori.',
        questionIds: ['eq-09-4', 'eq-09-5', 'eq-09-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — C', page: '93–94' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-09-l3',
        topicId: 'econ-09',
        order: 3,
        title: 'Checkpoint: Elastisitas & Revenue',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menyelesaikan soal bertingkat metode midpoint, elastisitas titik, Exy, Ei, dan optimasi Total Revenue.',
        ],
        intro: 'Ujian checkpoint bertingkat untuk menguji ketepatan rumus elastisitas, tanda positif/negatif, dan dampak strategisnya terhadap pendapatan perusahaan.',
        exploration: [
          {
            heading: 'Tiga Jebakan Klasik Elastisitas',
            body: '(1) Membuang tanda negatif pada Exy atau Ei — padahal tanda itulah penentu substitusi/komplementer/inferior! (2) Menganggap slope konstan = elastisitas konstan. (3) Memakai basis awal alih-alih rata-rata ketika soal meminta metode midpoint/busur.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Siapa yang menanggung pajak? Kaitan elastisitas & Tax Incidence',
          problem:
            'Mengapa cukai Rp5.000/bungkus pada barang sangat inelastis (seperti rokok) menyebabkan kenaikan harga di kasir hampir sebesar Rp4.500?',
          steps: [
            {
              label: 'Analisis daya tahan pihak inelastis',
              explanation:
                'Pembeli sangat sulit berhenti membeli dalam jangka pendek, sehingga produsen bisa melimpahkan sebagian besar beban pajak ke harga jual tanpa kehilangan volume besar.',
            },
          ],
          conclusion: 'Semakin inelastis suatu sisi pasar dibanding lawannya, semakin besar porsi pajak yang ia tanggung.',
        },
        vizType: 'econ_elasticity',
        vizMode: 'price',
        vizTitle: 'Referensi Cepat Elastisitas',
        vizCaption: 'Gunakan grafik TR dan |Ed| sebagai pengingat visual sebelum ujian.',
        questionIds: ['eq-09-7', 'eq-09-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — C', page: '92–94' },
        verificationStatus: 'mathematically_validated',
      },
    ],
  },
  {
    id: 'econ-10',
    worldId: 'economics',
    order: 10,
    title: 'Struktur Biaya',
    englishTerm: 'Production Cost Curves & BEP',
    unitName: 'Unit 2: Pasar & Biaya',
    unitOrder: 2,
    summary:
      'Biaya tetap (FC), variabel (VC), total (TC), marginal (MC), kurva rata-rata (AFC, AVC, ATC), logika hubungan MC–ATC, titik impas (BEP), serta keputusan tutup sementara (shutdown point).',
    whyItMatters:
      'Dasar penentuan harga pokok produksi, volume minimum pabrik agar tidak rugi, dan efisiensi skala ekonomi dalam Teknik Industri.',
    estimatedMinutes: 35,
    vizType: 'econ_cost',
    vizTitle: 'Simulator Kurva Biaya & Break-Even Point',
    vizCaption: 'Ubah FC, VC/unit, dan harga jual untuk melihat pergeseran TC, TR, margin kontribusi, dan titik BEP.',
    keyConcepts: [
      'FC tidak berubah terhadap output Q; VC naik seiring Q; TC = FC + VC',
      'MC = ΔTC/ΔQ (hanya dipengaruhi biaya variabel karena ΔFC = 0!)',
      'MC selalu memotong kurva AVC dan ATC tepat di titik MINIMUM masing-masing',
      'BEP (unit) = FC / (P − VC/unit); Shutdown point jangka pendek saat P < AVC_min',
    ],
    keyFormulas: [
      { label: 'Biaya total & marginal', latex: 'TC = FC + VC, \\quad MC = \\frac{\\Delta TC}{\\Delta Q} = \\frac{dTC}{dQ}' },
      { label: 'Titik impas (BEP)', latex: 'Q_{BEP} = \\frac{FC}{P - AVC}' },
    ],
    workedExample: {
      title: 'Evaluasi BEP & keputusan menerima pesanan khusus pabrik AMDK',
      problem:
        'Pabrik air minum kemasan (AMDK) menanggung biaya tetap FC = Rp60 juta/bulan (sewa gudang, penyusutan mesin). Biaya variabel per dus = Rp12.000, harga jual normal = Rp20.000/dus. Hitung BEP bulanan! Selain itu, bila kapasitas masih longgar, haruskah pabrik menerima pesanan ekspor khusus 2.000 dus di harga Rp15.000/dus?',
      steps: [
        {
          label: 'Hitung margin kontribusi & BEP normal',
          explanation: 'Tiap dus terjual menyumbang Rp8.000 untuk menutup biaya tetap.',
          math: 'Q_{BEP} = \\frac{60.000.000}{20.000 - 12.000} = 7.500 \\text{ dus/bulan}',
        },
        {
          label: 'Evaluasi pesanan khusus dengan logika marginal',
          explanation:
            'Harga pesanan khusus Rp15.000 memang di bawah ATC, TETAPI biaya tetap Rp60 juta sudah harus dibayar ada atau tidaknya pesanan ini (sunk cost jangka pendek). Karena P = Rp15.000 > VC = Rp12.000, tiap dus tetap memberi tambahan kontribusi Rp3.000!',
          math: '\\Delta\\pi = (15.000 - 12.000) \\times 2.000 = +\\text{Rp6.000.000}',
        },
      ],
      conclusion:
        'BEP normal = 7.500 dus/bulan. Selama tidak mengganggu pelanggan reguler dan kapasitas masih tersedia, menerima pesanan khusus Rp15.000/dus MENINGKATKAN laba (atau mengurangi rugi) sebesar Rp6 juta!',
    },
    prerequisites: ['math-09'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — E. Struktur Biaya',
      page: '98',
      note: 'FC, VC, TC, MC = ΔTC/ΔQ. Pengayaan: kurva AFC, AVC, ATC dan BEP.',
    },
    lessons: [
      {
        id: 'econ-10-l1',
        topicId: 'econ-10',
        order: 1,
        title: 'Biaya Tetap, Variabel, Total & Logika Biaya Marginal',
        kind: 'concept',
        durationMinutes: 14,
        learningObjectives: [
          'Membedakan FC, VC, dan semi-variabel pada operasi manufaktur nyata.',
          'Membuktikan secara aljabar mengapa MC tidak pernah bergantung pada biaya tetap (FC).',
          'Menghitung Break-Even Point (unit & rupiah) serta Margin of Safety.',
        ],
        intro:
          'Banyak bisnis UMKM bangkrut bukan karena produknya tidak laku, tetapi karena salah membaca biaya. Mereka hanya menghitung modal bahan baku per cup kopi, lupa bahwa sewa ruko Rp10 juta/bulan tetap ditagih bahkan saat hujan lebat dan nol pelanggan datang!',
        exploration: [
          {
            heading: 'Anatomi Biaya Manufaktur',
            body: 'Pisahkan biaya menurut perilakunya terhadap jumlah output Q:',
            bullets: [
              'Fixed Cost (FC): tetap harus dibayar meski Q = 0 (sewa pabrik, penyusutan mesin, gaji manajer tetap, bunga pinjaman bank).',
              'Variable Cost (VC): bernilai 0 saat Q = 0 dan naik saat produksi bertambah (bahan baku plastik, kemasan dus, listrik operasional mesin, upah borongan).',
              'Total Cost (TC = FC + VC): karena FC konstan, perubahan biaya total dari memproduksi 1 unit ekstra (MC = ΔTC/ΔQ) HANYA ditentukan oleh perubahan biaya variabel (ΔVC/ΔQ)!',
            ],
          },
          {
            heading: 'Logika Margin Kontribusi & Operating Leverage',
            body: 'Selisih (P − VC/unit) disebut Margin Kontribusi (CM). Ia tidak langsung menjadi laba—tugas pertamanya adalah melunasi FC. Baru setelah melewati BEP, setiap unit tambahan menghasilkan laba sebesar CM! Pabrik otomatis (FC sangat besar, VC/unit sangat kecil) memiliki Operating Leverage tinggi: sangat merugi saat permintaan sepi, tetapi labanya meledak kencang begitu melewati titik BEP.',
          },
        ],
        derivationSteps: [
          {
            label: 'Menurunkan Rumus BEP dari Syarat Laba = 0',
            explanation: 'Titik impas terjadi tepat saat Total Revenue sama dengan Total Cost.',
            latex: 'P \\cdot Q = FC + (AVC \\cdot Q) \\implies Q(P - AVC) = FC \\implies Q_{BEP} = \\frac{FC}{P - AVC}',
          },
        ],
        keyFormulas: [
          { label: 'Marginal Cost', latex: 'MC = \\frac{\\Delta TC}{\\Delta Q} = \\frac{\\Delta VC}{\\Delta Q}' },
          { label: 'BEP dalam rupiah', latex: 'TR_{BEP} = \\frac{FC}{1 - (AVC/P)}' },
        ],
        workedExample: {
          title: 'Biaya marginal dari fungsi kubik TC',
          problem:
            'Fungsi biaya total pabrik adalah TC(Q) = 500 + 20Q + 2Q². Tentukan FC, VC, MC saat Q = 10, dan cek apakah biaya tetap memengaruhi MC!',
          steps: [
            {
              label: 'Pisahkan suku konstan (FC) dan suku mengandung Q (VC)',
              explanation: 'Saat Q = 0, TC(0) = 500 → FC = 500 dan VC(Q) = 20Q + 2Q².',
            },
            {
              label: 'Turunkan TC terhadap Q',
              explanation: 'Turunan konstanta 500 adalah 0 sehingga FC hilang dari MC.',
              math: 'MC(Q) = \\frac{dTC}{dQ} = 20 + 4Q \\implies MC(10) = 60',
            },
          ],
          conclusion:
            'MC pada unit ke-10 adalah 60. Berapa pun besarnya FC (500 atau 50.000), ia TIDAK mengubah nilai MC maupun keputusan volume optimum MR = MC.',
        },
        vizType: 'econ_cost',
        vizMode: 'total',
        vizTitle: 'Simulator Total Cost, Revenue & BEP',
        vizCaption: 'Amati titik potong garis TR dan TC saat FC, VC/unit, dan harga jual berubah.',
        questionIds: ['eq-10-1', 'eq-10-2', 'eq-10-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — E', page: '98' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-10-l2',
        topicId: 'econ-10',
        order: 2,
        title: 'Kurva Biaya Rata-rata (AFC, AVC, ATC) & Shutdown Point',
        kind: 'exploration',
        durationMinutes: 14,
        learningObjectives: [
          'Menjelaskan analogi IPK untuk memahami mengapa MC selalu memotong AVC dan ATC tepat di titik minimum.',
          'Membedakan titik impas (ATC_min) vs titik tutup sementara (AVC_min) dalam jangka pendek.',
        ],
        intro:
          'Mengapa kurva biaya rata-rata per unit (ATC) berbentuk seperti huruf U? Awalnya ia turun karena biaya tetap dibagi ke makin banyak produk (spreading effect), tetapi pada titik tertentu pabrik menjadi terlalu padat dan mesin antre (diminishing marginal returns), membuat biaya per unit kembali meroket!',
        exploration: [
          {
            heading: 'Analogi IPK: Mengapa MC Selalu Memotong ATC di Titik Terendah?',
            body: 'Anggap ATC sebagai IPK kumulatif Anda dan MC sebagai nilai IPS semester ini. Jika nilai semester baru (MC) LEBIH RENDAH dari IPK (ATC), IPK pasti ditarik TURUN. Jika nilai semester baru (MC) LEBIH TINGGI dari IPK (ATC), IPK pasti ditarik NAIK. Maka satu-satunya titik di mana IPK berhenti turun dan bersiap naik (titik MINIMUM!) adalah tepat saat MC = ATC! Logika yang sama berlaku untuk hubungan MC dan AVC.',
          },
          {
            heading: 'Keputusan Shutdown Jangka Pendek (Mengapa Pabrik Rugi Kadang Tetap Jalan?)',
            body: 'Misalkan harga pasar turun hingga P < ATC (perusahaan merugi!). Apakah harus langsung tutup hari itu juga? TIDAK SELALU! Jika harga masih di atas AVC (AVC < P < ATC), setiap unit yang dijual masih membayar penuh biaya variabel DAN menyisakan sedikit uang untuk mencicil biaya tetap (sewa pabrik). Menutup pabrik justru membuat kerugian = 100% FC! Pabrik baru wajib SHUTDOWN sementara saat P < AVC_min (karena menjual malah memperbesar rugi di atas FC).',
          },
        ],
        derivationSteps: [
          {
            label: 'Pembuktian Kalkulus MC = ATC di Minimum ATC',
            explanation:
              'Gunakan aturan hasil bagi untuk mencari turunan ATC(Q) = TC(Q)/Q = 0:',
            latex: '\\frac{d(TC/Q)}{dQ} = \\frac{MC \\cdot Q - TC}{Q^2} = 0 \\implies MC = \\frac{TC}{Q} = ATC',
          },
        ],
        keyFormulas: [
          { label: 'Identitas biaya rata-rata', latex: 'ATC = AFC + AVC = \\frac{FC}{Q} + \\frac{VC}{Q}' },
          { label: 'Aturan shutdown jangka pendek', latex: 'P < AVC_{\\min} \\implies \\text{Shutdown}' },
        ],
        workedExample: {
          title: 'Menemukan titik efisien skala minimum (ATC_min)',
          problem:
            'Diketahui TC(Q) = 100 + 10Q + Q². Tentukan pada volume output Q berapa biaya rata-rata per unit (ATC) mencapai minimum!',
          steps: [
            {
              label: 'Tulis persamaan ATC dan MC',
              explanation: 'ATC(Q) = TC/Q = 100/Q + 10 + Q. MC(Q) = dTC/dQ = 10 + 2Q.',
            },
            {
              label: 'Samakan MC = ATC (syarat minimum ATC)',
              explanation: 'Kurva MC memotong ATC tepat di titik paling bawah.',
              math: '10 + 2Q = \\frac{100}{Q} + 10 + Q \\implies Q = \\frac{100}{Q} \\implies Q^2 = 100 \\implies Q^* = 10',
            },
            {
              label: 'Hitung ATC minimum',
              explanation: 'Substitusi Q = 10: ATC(10) = 10 + 10 + 10 = 30 (dan MC(10) = 30!).',
            },
          ],
          conclusion:
            'Skala paling efisien tercapai pada Q = 10 unit dengan biaya rata-rata minimum 30/unit (tepat saat MC = ATC = 30).',
        },
        vizType: 'econ_cost',
        vizMode: 'unit',
        vizTitle: 'Kurva AFC, AVC, ATC & MC',
        vizCaption: 'Amati jarak vertikal (ATC − AVC = AFC) yang makin menyempit seiring kenaikan output Q.',
        questionIds: ['eq-10-4', 'eq-10-5', 'eq-10-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'Materi Pengayaan Mikroekonomi', section: 'Unit Cost Curves & BEP', page: 'Enrichment' },
        verificationStatus: 'mathematically_validated',
      },
      {
        id: 'econ-10-l3',
        topicId: 'econ-10',
        order: 3,
        title: 'Checkpoint: Struktur Biaya & BEP',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menyelesaikan soal bertingkat dari klasifikasi biaya hingga optimasi ATC_min, keputusan pesanan khusus, dan aturan shutdown.',
        ],
        intro: 'Ujian checkpoint bertingkat untuk menguji analisis FC/VC/MC, titik BEP, leverage operasi, serta keputusan tutup sementara jangka pendek.',
        exploration: [
          {
            heading: 'Tiga Aturan Sakti di Ujian Biaya',
            body: '(1) Jarak antara kurva ATC dan AVC selalu = AFC (mengecil seiring Q naik, tidak pernah berpotongan). (2) Mengubah FC tidak mengubah MC maupun Q optimum MR = MC, tetapi MENGUBAH BEP dan laba. (3) Keputusan tutup sementara jangka pendek melihat P vs AVC, BUKAN P vs ATC!',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Jebakan "rugi akuntansi tapi tetap beroperasi"',
          problem:
            'Sebuah hotel memiliki FC = Rp400 juta/bulan dan VC = Rp200 ribu/kamar. Saat sepi, tarif pasar turun jadi Rp300 ribu/kamar (sehingga ATC Rp450 ribu > P Rp300 ribu). Haruskah hotel tutup bulan ini?',
          steps: [
            {
              label: 'Bandingkan P dengan AVC',
              explanation:
                'P = Rp300 ribu > AVC = Rp200 ribu → tiap kamar terjual masih menyumbang Rp100 ribu untuk membayar sebagian FC Rp400 juta.',
            },
          ],
          conclusion:
            'Tetap beroperasi dalam jangka pendek karena menutup hotel berarti menanggung rugi penuh Rp400 juta tanpa pemasukan sama sekali.',
        },
        vizType: 'econ_cost',
        vizMode: 'total',
        vizTitle: 'Referensi Cepat Struktur Biaya',
        vizCaption: 'Tinjau kembali kurva biaya sebelum mengerjakan checkpoint.',
        questionIds: ['eq-10-7', 'eq-10-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — E', page: '98' },
        verificationStatus: 'mathematically_validated',
      },
    ],
  },
  {
    id: 'econ-11',
    worldId: 'economics',
    order: 11,
    title: 'Pendapatan Nasional',
    englishTerm: 'GDP, GNP & GDP Deflator',
    unitName: 'Unit 3: Makroekonomi',
    unitOrder: 3,
    summary:
      'Tiga pendekatan perhitungan PDB (pengeluaran, produksi/nilai tambah, pendapatan), GDP vs GNP, Nominal vs Riil, GDP Deflator, serta keterbatasan PDB sebagai ukuran kesejahteraan.',
    whyItMatters:
      'Tolok ukur utama ukuran pasar nasional, laju ekspansi ekonomi, serta perhitungan pertumbuhan riil bebas ilusi inflasi.',
    estimatedMinutes: 30,
    vizType: 'econ_gdp',
    vizTitle: 'Kalkulator PDB, GNP & GDP Deflator',
    vizCaption: 'Ubah komponen C, I, G, X, M dan tingkat harga untuk membedakan pertumbuhan output riil dari kenaikan harga.',
    keyConcepts: [
      'GDP = nilai pasar barang/jasa AKHIR yang diproduksi di dalam batas geografis suatu negara selama 1 periode',
      'Nilai tambah (value added) mencegah double counting barang antara (gandum → tepung → roti)',
      'Pendekatan Pengeluaran: GDP = C + I + G + (X − M); barang bekas, transfer pemerintah, & saham tidak dihitung',
      'GDP Deflator = (GDP Nominal / GDP Riil) × 100; GNP = GDP + Pendapatan Faktor Netto Luar Negeri',
    ],
    keyFormulas: [
      { label: 'Pendekatan pengeluaran', latex: 'GDP = C + I + G + (X - M)' },
      { label: 'GDP Deflator', latex: '\\text{Deflator} = \\frac{GDP_{\\text{nominal}}}{GDP_{\\text{riil}}} \\times 100' },
    ],
    workedExample: {
      title: 'Rantai nilai tambah roti untuk mencegah double counting',
      problem:
        'Petani menjual gandum ke penggilingan seharga Rp2.000; penggilingan menjual tepung ke pabrik roti Rp5.000; pabrik roti menjual roti ke konsumen akhir Rp9.000. Berapa kontribusi rantai ini terhadap PDB?',
      steps: [
        {
          label: 'Metode 1: Hitung barang akhir saja',
          explanation: 'Satu-satunya barang akhir yang dikonsumsi konsumen adalah roti jadi seharga Rp9.000.',
        },
        {
          label: 'Metode 2: Jumlahkan nilai tambah (Value Added) tiap tahap',
          explanation: 'Petani: Rp2.000; Penggilingan: Rp5.000 − Rp2.000 = Rp3.000; Pabrik roti: Rp9.000 − Rp5.000 = Rp4.000.',
          math: '\\text{Total VA} = 2.000 + 3.000 + 4.000 = \\text{Rp9.000}',
        },
      ],
      conclusion:
        'Kontribusi terhadap PDB adalah Rp9.000 (BUKAN Rp16.000!). Menjumlahkan ketiga transaksi langsung menyebabkan penghitungan ganda (double counting).',
    },
    prerequisites: ['econ-01'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PIE — I. Pertumbuhan Ekonomi & Pendapatan Nasional',
      page: '113–115',
      note: 'Pendekatan pengeluaran, produksi Σ(Pi×Qi), nominal vs riil, GDP Deflator, dan GNP.',
    },
    lessons: [
      {
        id: 'econ-11-l1',
        topicId: 'econ-11',
        order: 1,
        title: 'Pendekatan Pengeluaran, Nilai Tambah & GDP vs GNP',
        kind: 'concept',
        durationMinutes: 12,
        learningObjectives: [
          'Mengidentifikasi komponen yang MASUK dan TIDAK MASUK dalam PDB (anti-jebakan ujian).',
          'Membedakan batas geografis (GDP) vs batas kewarganegaraan (GNP).',
        ],
        intro:
          'Setiap berita ekonomi selalu menyebut "ekonomi Indonesia tumbuh 5,1%". Angka itu lahir dari perhitungan Produk Domestik Bruto (PDB / GDP). Memahami definisi pastinya membuat Anda kebal terhadap jebakan klasik seperti memasukkan penjualan mobil bekas, bansos tunai, atau jual-beli saham ke dalam PDB!',
        exploration: [
          {
            heading: 'Apa yang MASUK vs TIDAK MASUK ke dalam PDB?',
            body: 'Uji setiap transaksi dengan definisi resmi: "nilai pasar barang & jasa AKHIR yang BARU diproduksi di dalam negeri pada tahun berjalan":',
            bullets: [
              'MASUK: pembelian rumah BARU (masuk Investasi I, bukan C!), tambahan persediaan barang jadi pabrik tahun ini, gaji ASN/guru, ekspor nikel/sawit.',
              'TIDAK MASUK: penjualan rumah/mobil BEKAS (sudah dihitung saat dulu baru diproduksi — namun komisi makelar transaksi baru tetap masuk sebagai jasa baru!), pembelian saham/obligasi (hanya perpindahan kepemilikan finansial), transfer payment pemerintah seperti PKH/beasiswa (tidak ada imbalan produksi barang/jasa baru), kerja domestik tak berbayar, dan transaksi pasar gelap.',
            ],
          },
          {
            heading: 'Logika GDP vs GNP (Studi Kasus Perusahaan Asing di Indonesia)',
            body: 'GDP berpatokan pada LOKASI (Di Mana diproduksi?): seluruh produksi pabrik perakitan mobil Jepang di Karawang masuk GDP Indonesia karena pabriknya ada di Indonesia! Sebaliknya, GNP berpatokan pada KEWARGANEGARAAN (Siapa pemilik faktor produksinya?): laba yang dikirim kembali ke Jepang dikurangkan dari GNP Indonesia, sementara pendapatan tenaga kerja migran/perusahaan Indonesia di luar negeri ditambahkan. Maka: GNP = GDP + Net Factor Income from Abroad (NFI).',
          },
        ],
        derivationSteps: [
          {
            label: 'Mengapa Impor (M) Dikurangkan di Rumus C + I + G + (X − M)?',
            explanation:
              'Saat Anda membeli laptop impor Rp15 juta, transaksi itu SUDAH tercatat di komponen Konsumsi (C). Karena laptop itu bukan buatan dalam negeri, kita harus menguranginya di (−M) agar efek bersih terhadap GDP Indonesia tepat = 0 (tidak menggelembungkan produksi domestik).',
            latex: '\\Delta C = +15,\\; \\Delta M = +15 \\implies \\Delta GDP = 15 - 15 = 0',
          },
        ],
        keyFormulas: [
          { label: 'GDP Pengeluaran', latex: 'GDP = C + I + G + (X - M)' },
          { label: 'GNP dari GDP', latex: 'GNP = GDP + NFI' },
        ],
        workedExample: {
          title: 'Menghitung GDP & GNP Indonesia pada simulasi data',
          problem:
            'Diketahui C = 600, I = 250, G = 180, Ekspor (X) = 150, Impor (M) = 180, dan pendapatan faktor neto dari luar negeri (NFI) = −30 (semua dalam triliun Rp). Hitung GDP dan GNP!',
          steps: [
            {
              label: 'Hitung ekspor neto (NX = X − M)',
              explanation: 'Karena impor lebih besar dari ekspor, terjadi defisit perdagangan.',
              math: 'NX = 150 - 180 = -30',
            },
            {
              label: 'Jumlahkan komponen GDP lalu hitung GNP',
              explanation: 'GDP = 600 + 250 + 180 − 30 = 1.000. Karena NFI = −30 (lebih banyak laba modal asing keluar daripada masuk), GNP lebih kecil daripada GDP.',
              math: 'GDP = 1.000, \\quad GNP = 1.000 + (-30) = 970',
            },
          ],
          conclusion: 'GDP = Rp1.000 triliun dan GNP = Rp970 triliun (pola umum negara tujuan investasi asing).',
        },
        vizType: 'econ_gdp',
        vizMode: 'expenditure',
        vizTitle: 'Kalkulator Pengeluaran GDP & GNP',
        vizCaption: 'Ubah nilai ekspor, impor, dan NFI untuk mengamati pergerakan ekspor neto dan selisih GDP vs GNP.',
        questionIds: ['eq-11-1', 'eq-11-2', 'eq-11-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — I', page: '113–114' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'econ-11-l2',
        topicId: 'econ-11',
        order: 2,
        title: 'GDP Nominal vs Riil & GDP Deflator',
        kind: 'exploration',
        durationMinutes: 12,
        learningObjectives: [
          'Menghitung GDP Nominal (harga berlaku) dan GDP Riil (harga tahun dasar) dari tabel barang & harga.',
          'Membedakan cakupan harga pada GDP Deflator vs IHK/CPI.',
        ],
        intro:
          'Bayangkan sebuah negara hanya memproduksi beras. Tahun 2025 menghasilkan 100 ton seharga Rp10 juta/ton (PDB = Rp1.000 juta). Tahun 2026 panennya tetap 100 ton, tetapi harga beras melonjak jadi Rp15 juta/ton (PDB nominal = Rp1.500 juta). Apakah rakyat makan lebih banyak? TIDAK! Karena itu ekonom memakai PDB Riil agar inflasi tidak menipu kita.',
        exploration: [
          {
            heading: 'Cara Kerja Tahun Dasar & GDP Deflator',
            body: 'GDP Nominal = Σ(P_tahun_berjalan × Q_tahun_berjalan). GDP Riil = Σ(P_tahun_dasar × Q_tahun_berjalan). Karena harga dikunci pada tahun dasar, GDP Riil HANYA naik apabila jumlah fisik barang/jasa (Q) benar-benar bertambah! Rasio keduanya menghasilkan GDP Deflator—ukuran rata-rata inflasi seluruh output domestik.',
          },
          {
            heading: 'Perbedaan Penting: GDP Deflator vs CPI (IHK)',
            body: 'Dua jebakan populer di ujian: (1) Barang impor yang dibeli rumah tangga (misal smartphone impor) MASUK dalam CPI tetapi TIDAK MASUK dalam GDP Deflator; (2) Mesin pabrik/truk tambang buatan dalam negeri MASUK dalam GDP Deflator tetapi TIDAK MASUK dalam CPI; (3) CPI memakai keranjang barang tetap, sedangkan GDP Deflator bobotnya berubah otomatis mengikuti komposisi output terkini.',
          },
        ],
        derivationSteps: [
          {
            label: 'Menghitung Inflasi Menggunakan GDP Deflator',
            explanation:
              'Pertama hitung deflator tiap tahun, lalu hitung persentase perubahannya persis seperti menghitung inflasi CPI.',
            latex: '\\pi = \\frac{\\text{Deflator}_t - \\text{Deflator}_{t-1}}{\\text{Deflator}_{t-1}} \\times 100\\%',
          },
        ],
        keyFormulas: [
          { label: 'GDP Nominal', latex: 'GDP_N = \\sum P_t Q_t' },
          { label: 'GDP Riil', latex: 'GDP_R = \\sum P_0 Q_t' },
          { label: 'GDP Deflator', latex: '\\text{Deflator} = \\frac{GDP_N}{GDP_R} \\times 100' },
        ],
        workedExample: {
          title: 'Memisahkan pertumbuhan fisik vs efek inflasi',
          problem:
            'Tahun dasar 2024: 10 motor (harga 20) & 50 baju (harga 2). Tahun 2026: 12 motor (harga 25) & 60 baju (harga 3). Hitung GDP Nominal 2026, GDP Riil 2026, dan GDP Deflator 2026!',
          steps: [
            {
              label: 'Hitung GDP Nominal 2026 (harga 2026)',
              explanation: 'Kalikan kuantitas 2026 dengan harga 2026.',
              math: 'GDP_{N,2026} = (12 \\times 25) + (60 \\times 3) = 300 + 180 = 480',
            },
            {
              label: 'Hitung GDP Riil 2026 (harga tahun dasar 2024)',
              explanation: 'Kalikan kuantitas 2026 dengan harga 2024 (20 dan 2).',
              math: 'GDP_{R,2026} = (12 \\times 20) + (60 \\times 2) = 240 + 120 = 360',
            },
            {
              label: 'Hitung GDP Deflator 2026',
              explanation: 'Bandingkan GDP Nominal terhadap GDP Riil.',
              math: '\\text{Deflator}_{2026} = \\frac{480}{360} \\times 100 = 133{,}33',
            },
          ],
          conclusion:
            'GDP Riil tumbuh dari 300 ke 360 (+20% output fisik sejati), sementara GDP Deflator 133,33 menunjukkan harga output domestik naik 33,33% dibanding tahun dasar 2024.',
        },
        vizType: 'econ_gdp',
        vizMode: 'deflator',
        vizTitle: 'Simulator Nominal, Riil & GDP Deflator',
        vizCaption: 'Ubah harga dan volume output untuk melihat terpisahnya pertumbuhan riil dan kenaikan harga.',
        questionIds: ['eq-11-4', 'eq-11-5', 'eq-11-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — I', page: '114–115' },
        verificationStatus: 'mathematically_validated',
      },
      {
        id: 'econ-11-l3',
        topicId: 'econ-11',
        order: 3,
        title: 'Checkpoint: Pendapatan Nasional & Deflator',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menyelesaikan soal bertingkat komponen PDB, nilai tambah, GDP vs GNP, Nominal/Riil, serta perbandingan CPI vs Deflator.',
        ],
        intro: 'Ujian checkpoint bertingkat untuk menguji penguasaan menyeluruh konsep dan perhitungan pendapatan nasional.',
        exploration: [
          {
            heading: 'Daftar Periksa Anti-Jebakan PDB',
            body: '(1) Cegah double counting dengan value added. (2) Keluarkan transfer payment, barang bekas, & saham. (3) Rumah baru = Investasi (I), bukan Konsumsi (C)! (4) Barang impor yang naik harganya menaikkan CPI, bukan GDP Deflator.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Dampak kenaikan harga smartphone impor pada CPI vs Deflator',
          problem:
            'Jika harga smartphone impor merek luar negeri naik 20% sementara harga semua barang buatan Indonesia tetap, mana yang naik: CPI atau GDP Deflator?',
          steps: [
            {
              label: 'Cek cakupan masing-masing indeks',
              explanation:
                'Smartphone impor dikonsumsi rumah tangga lokal → masuk keranjang CPI. Karena diproduksi di luar negeri → TIDAK masuk GDP Deflator Indonesia.',
            },
          ],
          conclusion: 'CPI Indonesia naik, sedangkan GDP Deflator Indonesia tidak berubah.',
        },
        vizType: 'econ_gdp',
        vizMode: 'expenditure',
        vizTitle: 'Referensi Cepat Pendapatan Nasional',
        vizCaption: 'Tinjau komponen GDP/GNP sebelum memulai ujian checkpoint.',
        questionIds: ['eq-11-7', 'eq-11-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PIE — I', page: '113–115' },
        verificationStatus: 'mathematically_validated',
      },
    ],
  },
];
