import type { Topic } from '../types/academy';

export const INDUSTRIAL_TOPICS: Topic[] = [
  {
    id: 'ind-01',
    worldId: 'industrial',
    order: 1,
    title: 'Proses Bisnis CIMOSA',
    englishTerm: 'CIMOSA Enterprise Architecture',
    unitName: 'Unit 1: Dasar & Arsitektur Sistem',
    unitOrder: 1,
    summary:
      'Arsitektur proses perusahaan CIMOSA: Manage Process (Set Direction, Set Strategy, Direct Business), Core/Operate Process (Develop Product, Get Order, Fulfill Order, Support Product), dan Support Process (Finance, HR, IT, Maintenance).',
    whyItMatters:
      'Memisahkan proses strategis, rantai penciptaan nilai inti, dan fungsi pendukung agar pemilik proses, biaya overhead, serta KPI pabrik jelas tanpa tumpang tindih.',
    estimatedMinutes: 38,
    vizType: 'ind_cimosa',
    vizTitle: 'Peta Proses Bisnis CIMOSA (Manage / Core / Support)',
    vizCaption:
      'Klik lapisan Manage, Core (Develop/Get/Fulfill/Support Product), atau Support (HR, IT, Finance, Maintenance) untuk melihat alur nilai dan KPI.',
    keyConcepts: [
      'Manage Process menetapkan arah, strategi, dan pengendalian kinerja perusahaan (Set Direction, Set Strategy, Direct Business)',
      'Core / Operate Process adalah rantai langsung penciptaan nilai ke pelanggan: Develop Product, Get Order, Fulfill Order, Support Product',
      'Support Process menyediakan sumber daya internal agar Core berjalan stabil: Finance & Accounting, Human Resources, IT, dan Maintenance',
      'Pembeda kunci: Support Product (garansi/purnajual) adalah Core Process karena menyentuh pelanggan langsung, sedangkan Support Process melayani unit internal',
    ],
    keyFormulas: [
      { label: 'Indikator On-Time In-Full (Fulfill Order)', latex: '\\text{OTIF} = \\frac{\\text{Pesanan Tepat Waktu \\& Lengkap}}{\\text{Total Pesanan Terkirim}} \\times 100\\%' },
      { label: 'Rasio Biaya Support terhadap Nilai Penjualan', latex: '\\text{SCR} = \\frac{C_{\\text{Manage}} + C_{\\text{Support}}}{\\text{Revenue}} \\times 100\\%' },
    ],
    workedExample: {
      title: 'Diagnosis keterlambatan pesanan pada pabrik elektronik Batam',
      problem:
        'Pabrik perakitan papan sirkuit di Batam menerima keluhan OTIF turun dari 96% menjadi 78%. Setelah ditelusuri: (1) Direksi belum menetapkan prioritas segmen OEM vs ritel, (2) Sales menjanjikan lead time 3 hari padahal jadwal lini SMT penuh, (3) Mesin solder reflow sering berhenti karena sensor suhu tidak pernah dikalibrasi. Kelompokkan ketiga akar masalah ke domain CIMOSA.',
      steps: [
        {
          label: 'Uji apakah aktivitas menentukan arah & aturan main',
          explanation:
            'Prioritas segmen OEM vs ritel adalah keputusan jangka panjang manajemen puncak mengenai fokus bisnis.',
          math: '(1) \\rightarrow \\text{Manage Process (Set Strategy)}',
        },
        {
          label: 'Uji apakah aktivitas berada di rantai langsung pesanan pelanggan',
          explanation:
            'Menjanjikan waktu kirim kepada klien B2B berada pada fungsi akuisisi pesanan (Get Order) yang gagal tersinkronisasi dengan eksekusi produksi (Fulfill Order).',
          math: '(2) \\rightarrow \\text{Core Process (Get Order } \\leftrightarrow \\text{ Fulfill Order)}',
        },
        {
          label: 'Uji apakah aktivitas menopang kesiapan aset internal',
          explanation:
            'Kalibrasi sensor suhu mesin solder reflow menjaga ketersediaan fasilitas internal agar Core Process tidak berhenti.',
          math: '(3) \\rightarrow \\text{Support Process (Maintenance)}',
        },
      ],
      conclusion:
        'Kegagalan OTIF hampir selalu bersifat lintas lapisan: strategi kabur di Manage memicu janji berlebih di Get Order, diperparah oleh kelemahan Maintenance di Support.',
    },
    prerequisites: [],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — Arsitektur Proses Bisnis CIMOSA',
      page: '35',
      note: 'Pembagian Core Process (4 sub-proses), Support Process (4 fungsi), dan Manage Process.',
    },
    lessons: [
      {
        id: 'ind-01-l1',
        topicId: 'ind-01',
        order: 1,
        title: '3 Lapisan CIMOSA & 4 Core Processes',
        kind: 'concept',
        durationMinutes: 13,
        learningObjectives: [
          'Menjelaskan alasan strategis pemisahan Manage, Core/Operate, dan Support Processes.',
          'Mengurutkan 4 Core Processes CIMOSA serta peran Order Getters, Order Takers, dan Supporting Sales Force.',
        ],
        intro:
          'Perusahaan manufaktur bukan sekadar kumpulan departemen yang bekerja sendiri-sendiri. Tanpa arsitektur proses seperti CIMOSA, perusahaan sering terjebak "silo": tim pemasaran mengejar volume pesanan, pabrik mengejar biaya murah, dan bagian pemeliharaan hanya menunggu mesin rusak. CIMOSA menata seluruh aktivitas menjadi tiga lapisan dengan peran dan KPI yang berbeda.',
        exploration: [
          {
            heading: 'Empat Sub-Proses Inti (Core / Operate) & Logika Rantai Nilai',
            body: 'Disebut "Core" karena setiap sub-proses berinteraksi langsung dengan produk atau pelanggan dan secara langsung menentukan apakah pelanggan mau membayar:',
            bullets: [
              'Develop Product: menerjemahkan kebutuhan pasar menjadi desain produk dan spesifikasi proses (contoh: merancang baterai motor listrik tahan panas untuk iklim tropis).',
              'Get Order: meyakinkan dan menangkap pesanan pelanggan melalui tiga peran penjualan — Order Getters (aktif mencari klien baru), Order Takers (memproses repeat order rutin), dan Supporting Sales Force (edukasi teknis/presales).',
              'Fulfill Order: merencanakan material, memproduksi, menguji kualitas, mengemas, dan mengirim barang tepat waktu serta lengkap.',
              'Support Product: menjaga nilai produk setelah dibeli melalui garansi, servis berkala, penyediaan suku cadang, dan penanganan keluhan.',
            ],
          },
          {
            heading: 'Studi Kasus: Pabrik Mesin Kopi Komersial di Surabaya',
            body: 'Ketika kafe di Bali membeli 12 unit mesin espresso senilai Rp600 juta, seluruh 4 Core Process aktif berurutan: insinyur R&D merancang boiler hemat daya (Develop Product), Account Executive memenangkan kontrak dari jaringan kafe (Get Order), lantai produksi merakit dan mengirim mesin (Fulfill Order), lalu teknisi lapangan memasang dan menangani garansi 2 tahun (Support Product). Jika salah satu putus—misal garansi lambat 3 minggu—kafe tidak akan melakukan repeat order.',
          },
        ],
        derivationSteps: [
          {
            label: 'Uji Klasifikasi 2 Pertanyaan CIMOSA',
            explanation:
              'Setiap aktivitas bisnis dapat diuji secara sistematis tanpa menebak nama departemennya.',
            latex: '\\text{Menetapkan arah/kebijakan?} \\Rightarrow \\text{Manage} \\quad | \\quad \\text{Sentuh nilai pelanggan langsung?} \\Rightarrow \\text{Core}',
          },
          {
            label: 'Jika Tidak Keduanya',
            explanation:
              'Aktivitas yang menyuplai manusia, dana, sistem informasi, atau keandalan mesin bagi unit internal adalah Support Process.',
            latex: '\\text{Layani kesiapan internal (HR, IT, Finance, Maint.)} \\Rightarrow \\text{Support Process}',
          },
        ],
        keyFormulas: [
          { label: 'Lead Time End-to-End Core', latex: 'LT_{\\text{total}} = LT_{\\text{dev}} + LT_{\\text{order}} + LT_{\\text{fulfill}} + LT_{\\text{support}}' },
        ],
        workedExample: {
          title: 'Membedakan Order Getters vs Supporting Sales Force',
          problem:
            'Sebuah distributor mesin CNC mengirim (1) staf yang menelepon 30 bengkel baru untuk pitching, (2) admin yang menerima PO ulang via WhatsApp, dan (3) engineer aplikasi yang mendemokan akurasi pemotongan di lokasi klien. Kelompokkan ketiganya.',
          steps: [
            { label: 'Aktivitas (1) menciptakan permintaan baru', explanation: 'Memperoleh klien baru yang belum pernah membeli adalah tugas Order Getters.' },
            { label: 'Aktivitas (2) memproses pesanan rutin', explanation: 'Mencatat PO pelanggan lama yang sudah yakin membeli adalah tugas Order Takers.' },
            { label: 'Aktivitas (3) meyakinkan secara teknis tanpa menutup invoice sendiri', explanation: 'Engineer aplikasi memperkuat kredibilitas solusi bagi tim sales — Supporting Sales Force.' },
          ],
          conclusion: 'Ketiganya berada di Core Process — Get Order, tetapi dengan KPI berbeda (konversi prospek, kecepatan proses PO, dan tingkat keberhasilan demo teknis).',
        },
        vizType: 'ind_cimosa',
        vizMode: 'overview',
        vizTitle: 'Diagram 3 Lapisan CIMOSA',
        vizCaption: 'Pilih tiap domain untuk melihat input, output, dan contoh aktivitas.',
        questionIds: ['iq-01-1', 'iq-01-2', 'iq-01-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — CIMOSA', page: '35, 48–50' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-01-l2',
        topicId: 'ind-01',
        order: 2,
        title: 'Integrasi Core, Manage & Support',
        kind: 'exploration',
        durationMinutes: 13,
        learningObjectives: [
          'Melacak propagasi gangguan lintas lapisan ketika kapasitas pabrik naik atau turun.',
          'Menetapkan KPI yang selaras pada lapisan Manage, Core, dan Support.',
        ],
        intro:
          'Dalam dunia nyata, perusahaan tidak bangkrut karena satu sub-proses jelek saja, melainkan karena ketidakseimbangan antar lapisan. Bayangkan lonjakan permintaan musiman Lebaran pada pabrik makanan ringan: jika Fulfill Order menggenjot produksi 2× lipat sementara Support Process tidak bersiap, sistem akan kolaps.',
        exploration: [
          {
            heading: 'Studi Kasus Kuantitatif: Lonjakan Order 2× Lipat di Pabrik Snack Sidoarjo',
            body: 'Biasanya pabrik memproduksi 10.000 karton/minggu. Menjelang Ramadan, pesanan naik menjadi 20.000 karton/minggu:',
            bullets: [
              'Manage Process memutuskan membuka shift ke-3 selama 6 minggu dan menetapkan batas minimum margin 18%.',
              'Support — HR merekrut 40 operator kontrak dan memberi pelatihan GMP kilat agar tingkat cacat tidak melonjak.',
              'Support — Finance menambah fasilitas modal kerja Rp1,2 miliar untuk membeli minyak goreng dan kemasan sebelum kas masuk dari ritel modern (tempo bayar 45 hari).',
              'Support — Maintenance memajukan jadwal perawatan mesin pengemas dan menyiapkan suku cadang pisau potong.',
              'Support — IT meningkatkan kapasitas server ERP agar tidak lambat saat ratusan surat jalan dicetak bersamaan.',
            ],
          },
          {
            heading: 'Logika Penyelarasan KPI (Mencegah Sub-Optimasi)',
            body: 'Jika Maintenance hanya dinilai dari "biaya perawatan serendah mungkin", mereka akan menunda ganti bearing demi menghemat Rp2 juta — akibatnya mesin mati 10 jam dan Fulfill Order rugi Rp150 juta. Karena itu, KPI Support harus ditautkan ke keberhasilan Core (misal: Maintenance diukur dari Uptime mesin, bukan hanya anggaran murah).',
          },
        ],
        derivationSteps: [
          {
            label: 'Dampak Gangguan Support terhadap Kapasitas Core',
            explanation:
              'Jika ketersediaan mesin turun akibat kegagalan Maintenance, kapasitas efektif lini menyusut sebanding.',
            latex: 'C_{\\text{efektif}} = C_{\\text{desain}} \\times A_{\\text{mesin}} \\times \\eta_{\\text{operator}}',
          },
          {
            label: 'Contoh Numerik Efek Bottleneck',
            explanation:
              'Dengan kapasitas desain 500 unit/jam, ketersediaan turun dari 95% ke 76% akibat downtime menghilangkan 95 unit/jam output.',
            latex: '500 \\times (0{,}95 - 0{,}76) = 95 \\text{ unit/jam hilang}',
          },
        ],
        keyFormulas: [
          { label: 'Kapasitas efektif terintegrasi', latex: 'C_{\\text{efektif}} = C_{\\text{desain}} \\times A \\times \\eta' },
        ],
        workedExample: {
          title: 'Membedakan biaya purnajual vs biaya IT internal',
          problem:
            'Pabrik peralatan medis memiliki dua pos pengeluaran: (A) Rp400 juta/tahun untuk teknisi keliling memperbaiki alat yang masih bergaransi di rumah sakit, (B) Rp400 juta/tahun untuk tim helpdesk laptop karyawan kantor pusat. Di mana masing-masing dicatat dalam CIMOSA?',
          steps: [
            { label: 'Identifikasi penerima layanan pos (A)', explanation: 'Rumah sakit adalah pelanggan eksternal. Servis garansi menjaga kepuasan pelanggan pasca-pembelian.' },
            { label: 'Identifikasi penerima layanan pos (B)', explanation: 'Karyawan kantor pusat adalah pengguna internal; helpdesk mendukung kelancaran kerja lintas fungsi.' },
          ],
          conclusion: 'Pos (A) adalah Core Process — Support Product. Pos (B) adalah Support Process — IT. Kesalahan paling klasik adalah mengira semua kata "Support" masuk Support Process.',
        },
        vizType: 'ind_cimosa',
        vizMode: 'core_flow',
        vizTitle: 'Alur End-to-End 4 Core Process',
        vizCaption: 'Telusuri aliran dari ide produk hingga dukungan purnajual.',
        questionIds: ['iq-01-4', 'iq-01-5', 'iq-01-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — CIMOSA', page: '35' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-01-l3',
        topicId: 'ind-01',
        order: 3,
        title: 'Checkpoint: Klasifikasi Arsitektur CIMOSA',
        kind: 'checkpoint',
        durationMinutes: 12,
        learningObjectives: [
          'Mendiagnosis jebakan antara Support Product (Core) vs Support Process (internal).',
          'Menyelesaikan kasus koordinasi lintas domain CIMOSA pada tingkat analisis & sintesis.',
        ],
        intro: 'Ujian bertingkat ini menguji ketajaman Anda memetakan skenario industri nyata, konflik KPI lintas lapisan, dan klasifikasi sub-proses CIMOSA dari tingkat Dasar hingga Sangat Susah.',
        exploration: [
          {
            heading: 'Jebakan Umum yang Wajib Dihindari',
            body: '1) Jangan tertipu kata "Support": Support Product (garansi, instalasi klien, suku cadang purnajual) = CORE Process, sedangkan Support Process = HR, IT, Finance, Maintenance internal. 2) Aktivitas penetapan target margin atau ekspansi pabrik baru bukan Fulfill Order, melainkan Manage Process. 3) Demo teknis pra-penjualan bukan Develop Product, melainkan Supporting Sales Force di Get Order.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Konflik KPI antar divisi saat akhir kuartal',
          problem:
            'Tim Finance membekukan pembelian bahan baku di minggu terakhir kuartal agar kas terlihat tinggi, padahal lini produksi kekurangan komponen untuk memenuhi pesanan berpenalti keterlambatan. Lapisan mana yang seharusnya menyelaraskan keputusan ini?',
          steps: [
            { label: 'Identifikasi benturan domain', explanation: 'Support Process (Finance) mengoptimalkan indikator lokalnya dengan mengorbankan Core Process (Fulfill Order).' },
            { label: 'Tentukan arbiter strategis', explanation: 'Penyeimbangan antara likuiditas jangka pendek dan penalti kontrak pelanggan merupakan kewenangan Manage Process (Direct Business).' },
          ],
          conclusion: 'Manage Process wajib menetapkan prioritas trade-off lintas domain agar tidak terjadi sub-optimasi.',
        },
        vizType: 'ind_cimosa',
        vizMode: 'overview',
        vizTitle: 'Peta Ringkas CIMOSA',
        vizCaption: 'Verifikasi klasifikasi proses.',
        questionIds: ['iq-01-7', 'iq-01-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — CIMOSA', page: '35' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'ind-02',
    worldId: 'industrial',
    order: 2,
    title: 'Tokoh-tokoh Pencetus Teknik Sistem dan Industri',
    englishTerm: '7 Pioneers of Industrial Engineering',
    unitName: 'Unit 1: Dasar & Arsitektur Sistem',
    unitOrder: 1,
    summary:
      '7 tokoh utama (Adam Smith, Charles Babbage, Eli Whitney, Henry Towne, Frederick W. Taylor, Frank Gilbreth, Lillian Gilbreth) serta pengayaan era modern (Henry Ford & W. Edwards Deming).',
    whyItMatters:
      'Menjelaskan asal-usul logis mengapa spesialisasi kerja, standarisasi komponen, ekonomi teknik, studi waktu-gerak, dan psikologi kerja menyatu menjadi Teknik Sistem dan Industri.',
    estimatedMinutes: 34,
    vizType: 'ind_pioneers',
    vizTitle: 'Linimasa 7 Tokoh Pencetus TSI (+ Pengayaan Modern)',
    vizCaption: 'Klik setiap tokoh untuk mempelajari karya, inovasi inti, dan perbedaannya dengan tokoh lain.',
    keyConcepts: [
      '7 tokoh utama: Adam Smith, Charles Babbage, Eli Whitney, Henry Towne, F.W. Taylor, Frank Gilbreth, dan Lillian Gilbreth',
      'Evolusi masalah: dari produktivitas makro (pembagian kerja) → komponen seragam → biaya rekayasa → standar waktu → gerak mikro & psikologi pekerja',
      'Frank Gilbreth fokus pada micro-motion study & 18 Therbligs; Lillian Gilbreth mengintegrasikan psikologi industri dan faktor manusia',
      'Pengayaan era modern: Henry Ford (moving assembly line) & W. Edwards Deming (pengendalian kualitas statistik & siklus perbaikan)',
    ],
    keyFormulas: [
      { label: 'Prinsip penghematan Babbage (upah berbasis skill)', latex: 'C_{\\text{spesialis}} = \\sum_k t_k \\cdot w_k \\; < \\; \\left(\\sum_k t_k\\right) \\cdot w_{\\max}' },
    ],
    workedExample: {
      title: 'Pembuktian angka prinsip spesialisasi Adam Smith & Charles Babbage',
      problem:
        'Seorang perajin serba bisa dibayar Rp40.000/jam dan butuh 10 menit memotong baja (skill tinggi) + 10 menit mengecat (skill sedang) + 10 menit mengepak (skill rendah). Jika dibagi ke 3 pekerja sesuai skill (Rp40.000, Rp25.000, Rp15.000/jam), berapa persen biaya tenaga kerja turun?',
      steps: [
        {
          label: 'Biaya tanpa pembagian kerja (semua dibayar tarif skill tertinggi)',
          explanation: 'Total waktu 30 menit (0,5 jam) × Rp40.000/jam.',
          math: 'C_{\\text{awal}} = 0{,}5 \\times 40.000 = \\text{Rp20.000/unit}',
        },
        {
          label: 'Biaya dengan pembagian tugas ala Babbage',
          explanation: 'Tiap tugas 10 menit (1/6 jam) dikerjakan oleh tarif sesuai keterampilan yang dibutuhkan.',
          math: 'C_{\\text{baru}} = \\frac{1}{6}(40.000 + 25.000 + 15.000) = \\text{Rp13.333/unit}',
        },
        {
          label: 'Hitung persentase penghematan',
          explanation: 'Selisih Rp6.667 dibanding biaya awal Rp20.000.',
          math: '\\frac{20.000 - 13.333}{20.000} \\times 100\\% = 33{,}3\\%',
        },
      ],
      conclusion: 'Itulah logika ekonomi Charles Babbage: selain menaikkan kecepatan (Adam Smith), spesialisasi memangkas biaya karena perusahaan tidak membayar tarif ahli untuk tugas sederhana.',
    },
    prerequisites: [],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — Tokoh-tokoh Pencetus TSI',
      page: '25–26',
      note: '7 tokoh lengkap: Smith, Babbage, Whitney, Towne, Taylor, Frank Gilbreth, Lillian Gilbreth.',
    },
    lessons: [
      {
        id: 'ind-02-l1',
        topicId: 'ind-02',
        order: 1,
        title: 'Pelopor Awal: Smith, Babbage, Whitney & Towne',
        kind: 'concept',
        durationMinutes: 11,
        learningObjectives: [
          'Memahami rantai logika revolusi industri dari spesialisasi kerja hingga ekonomi teknik.',
          'Membedakan kontribusi Adam Smith, Charles Babbage, Eli Whitney, dan Henry Towne pada studi kasus manufaktur.',
        ],
        intro:
          'Sebelum istilah Teknik Industri lahir, empat pelopor menjawab empat masalah besar pabrik awal: bagaimana menaikkan output tanpa menambah pekerja (Smith), bagaimana menekan biaya upah sesuai tingkat keahlian (Babbage), bagaimana membuat ribuan suku cadang identik agar bisa saling tukar (Whitney), dan bagaimana memastikan insinyur peduli pada laba perusahaan (Towne).',
        exploration: [
          {
            heading: 'Empat Fondasi Awal & Contoh Nyata',
            body: 'Perhatikan masalah praktis yang diselesaikan masing-masing tokoh:',
            bullets: [
              'Adam Smith — Pembagian Kerja (Division of Labor): pada contoh pabrik jarum pentul, memecah proses ke tugas kecil membuat seorang pekerja tidak kehilangan waktu berpindah alat dan cepat menjadi mahir.',
              'Charles Babbage — Pemisahan Keterampilan & Analisis Biaya: memperdalam Smith dengan menunjukkan bahwa tugas ringan tak perlu dikerjakan pekerja bergaji mahal; ia juga merintis konsep komputasi (Difference Engine).',
              'Eli Whitney — Interchangeable Parts: suku cadang dibuat dengan toleransi seragam sehingga satu bagian yang patah dapat diganti langsung tanpa membuang seluruh mesin atau mengikir ulang secara manual.',
              'Henry Towne — "The Engineer as Economist": mengingatkan bahwa desain mekanis tercanggih akan gagal jika biaya produksinya melebihi harga pasar; insinyur harus mengelola biaya, akuntansi, dan produktivitas.',
            ],
          },
          {
            heading: 'Studi Kasus: Bengkel Sepeda Motor vs Pabrik Perakitan Modern',
            body: 'Ketika bengkel mengganti kampas rem merek apa pun dengan cepat tanpa mengelas dudukan baru, bengkel itu menikmati warisan Eli Whitney (toleransi komponen standar). Ketika seorang IE menghitung apakah investasi robot las Rp2 miliar sepadan dengan penghematan upah selama 3 tahun, ia mempraktikkan prinsip Henry Towne.',
          },
        ],
        derivationSteps: [
          {
            label: 'Rantai Nilai Historis 4 Pelopor',
            explanation: 'Setiap tokoh menutup celah dari tokoh sebelumnya.',
            latex: '\\text{Smith (kecepatan)} \\rightarrow \\text{Babbage (biaya skill)} \\rightarrow \\text{Whitney (standar)} \\rightarrow \\text{Towne (profitabilitas)}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Dampak ekonomi interchangeable parts',
          problem:
            'Sebuah armada 500 truk logistik memakai baut roda khusus yang dibuat manual sehingga tiap truk harus memesan ke bengkel bubut selama 2 hari saat baut patah. Jika diubah ke baut standar Whitney yang tersedia dalam 15 menit, apa dua dampak langsungnya?',
          steps: [
            { label: 'Dampak biaya produksi', explanation: 'Baut dapat diproduksi massal dengan mesin seragam sehingga biaya per unit turun tajam (economies of scale).' },
            { label: 'Dampak keandalan operasi', explanation: 'Waktu henti (downtime) perbaikan terpangkas dari 48 jam menjadi 15 menit tanpa tenaga pengrajin ahli.' },
          ],
          conclusion: 'Interchangeable parts menurunkan biaya unit sekaligus biaya pemeliharaan serta membuka jalan bagi perakitan massal.',
        },
        vizType: 'ind_pioneers',
        vizMode: 'core',
        vizTitle: 'Linimasa 7 Tokoh Core Guidebook',
        vizCaption: 'Pilih tokoh 1–4 untuk melihat kontribusi historisnya.',
        questionIds: ['iq-02-1', 'iq-02-2', 'iq-02-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Tokoh TSI', page: '25' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-02-l2',
        topicId: 'ind-02',
        order: 2,
        title: 'Taylor, Frank & Lillian Gilbreth (+ Era Modern)',
        kind: 'exploration',
        durationMinutes: 11,
        learningObjectives: [
          'Membedakan pendekatan efisiensi berbasis waktu (Taylor), gerakan mikro/Therbligs (Frank Gilbreth), dan psikologi manusia (Lillian Gilbreth).',
          'Mengaitkan warisan Henry Ford dan W. Edwards Deming pada sistem manufaktur modern.',
        ],
        intro:
          'Jika empat pelopor awal membangun pondasi pabrik, maka Taylor bersama pasangan Gilbreth menjadikan lantai produksi sebagai objek ilmu eksperimen. Mereka berbeda fokus: Taylor membedah waktu dan sistem upah, Frank membedah anatomi gerak tangan, sementara Lillian menekankan bahwa pekerja adalah manusia dengan kebutuhan psikologis dan kelelahan.',
        exploration: [
          {
            heading: 'Trio Pengukuran Kerja & Faktor Manusia',
            body: 'Perhatikan perbedaan tajam yang sering muncul di soal analisis:',
            bullets: [
              'Frederick W. Taylor (Scientific Management): mengganti aturan kira-kira dengan Stopwatch Time Study, memilih metode terbaik secara ilmiah, dan menerapkan upah diferensial berbasis performa.',
              'Frank Gilbreth (Motion Study & Therbligs): meneliti gerakan pekerja dengan kamera lambat dan memecah gerakan tangan menjadi elemen dasar seperti Grasp, Reach, Move, Assemble untuk menghapus gerak mubazir.',
              'Lillian Gilbreth (Psikologi Industri & Ergonomi Awal): memperluas studi gerak-waktu dengan analisis kelelahan, motivasi, desain dapur/ruang kerja ramah tubuh, dan hubungan antarmanusia.',
            ],
          },
          {
            heading: 'Pengayaan Modern: Henry Ford & W. Edwards Deming',
            body: 'Henry Ford menggabungkan interchangeable parts Whitney dan spesialisasi Smith ke dalam jalur perakitan bergerak (moving assembly line) sehingga waktu rakit Model T turun dari 12 jam menjadi ~93 menit. Kemudian W. Edwards Deming menegaskan bahwa efisiensi tanpa kualitas akan menghasilkan cacat massal — ia mempopulerkan pengendalian kualitas statistik (SPC) dan siklus perbaikan berkelanjutan (PDCA).',
          },
        ],
        derivationSteps: [
          {
            label: 'Perbedaan Perspektif Analisis Lini Perakitan',
            explanation: 'Pada stasiun pengemasan yang lambat, tiap tokoh mendiagnosis variabel berbeda.',
            latex: '\\text{Taylor: } t_{\\text{baku}} \\& \\text{ insentif} \\quad | \\quad \\text{Frank: elemen gerak} \\quad | \\quad \\text{Lillian: beban psikologis/ergonomi}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Kasus tukang bata & kelelahan stasiun pengemasan',
          problem:
            'Sebuah pabrik sepatu mendapati produktivitas shift siang turun 22% di 2 jam terakhir karena pencahayaan redup, meja terlalu rendah, dan operator harus membungkuk berulang kali. Perbaikan diusulkan oleh dua insinyur: (A) menata ulang baki agar gerakan "Reach" berkurang dari 60 cm ke 20 cm, (B) merancang tinggi meja sesuai antropometri dan menambah jeda istirahat mikro. Gagasan siapa yang paling cocok?',
          steps: [
            { label: 'Evaluasi usulan (A)', explanation: 'Mengeliminasi jarak dan elemen gerakan dasar tangan tidak produktif adalah inti micro-motion / Therbligs.' },
            { label: 'Evaluasi usulan (B)', explanation: 'Menangani kelelahan, postur tubuh, kenyamanan psikologis, dan lingkungan kerja merupakan ranah Lillian Gilbreth.' },
          ],
          conclusion: 'Usulan (A) selaras dengan Frank Gilbreth; usulan (B) selaras dengan Lillian Gilbreth.',
        },
        vizType: 'ind_pioneers',
        vizMode: 'enrichment',
        vizTitle: 'Era Ilmiah & Pengayaan Modern',
        vizCaption: 'Bandingkan 7 tokoh core guidebook dengan tokoh pengayaan Ford dan Deming.',
        questionIds: ['iq-02-4', 'iq-02-5', 'iq-02-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Tokoh TSI', page: '25–26' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-02-l3',
        topicId: 'ind-02',
        order: 3,
        title: 'Checkpoint: Identifikasi Tokoh Pencetus TSI',
        kind: 'checkpoint',
        durationMinutes: 12,
        learningObjectives: [
          'Menjodohkan 7 tokoh utama dan 2 tokoh pengayaan pada studi kasus pabrik yang kompleks.',
          'Mengkritisi dampak negatif penerapan Scientific Management tanpa faktor manusia.',
        ],
        intro: 'Ujian bertingkat ini tidak sekadar menanyakan hafalan nama tokoh, melainkan menguji ketepatan Anda menerapkan prinsip tiap tokoh pada dilema produktivitas pabrik modern.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Jangan menyamakan Smith dan Babbage: Smith menekankan kenaikan output fisik dari spesialisasi; Babbage menekankan penurunan biaya upah melalui pemisahan tingkat keahlian (skill stratification). 2) Jangan menyamakan Taylor (fokus waktu/output/insentif) dengan Frank Gilbreth (fokus gerak mikro/Therbligs). 3) Jangan lupakan bahwa kritik utama terhadap Taylorisme murni (monotoni & kelelahan) dijawab oleh Lillian Gilbreth dan pendekatan sosio-teknis.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Dilema kecepatan vs kualitas pada jalur perakitan',
          problem:
            'Pabrik meningkatkan laju ban berjalan (Ford) dan menerapkan bonus kuantitas ketat (Taylor), namun tingkat cacat melonjak dari 1% menjadi 9%. Prinsip tokoh era modern mana yang diabaikan?',
          steps: [
            { label: 'Diagnosis akar kegagalan', explanation: 'Insentif murni pada kecepatan tanpa kendali variasi proses membuat produk cacat mengalir cepat ke pelanggan.' },
            { label: 'Hubungkan ke filosofi kualitas', explanation: 'W. Edwards Deming menekankan kualitas dan pengendalian proses statistik harus menjadi prioritas sebelum volume.' },
          ],
          conclusion: 'W. Edwards Deming (pengayaan modern: kualitas sistem & variasi proses).',
        },
        vizType: 'ind_pioneers',
        vizMode: 'core',
        vizTitle: 'Ringkasan 7 Tokoh',
        vizCaption: 'Periksa kembali garis waktu sebelum menjawab.',
        questionIds: ['iq-02-7', 'iq-02-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Tokoh TSI', page: '25–26' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'ind-03',
    worldId: 'industrial',
    order: 3,
    title: 'SWOT dan TOWS Matriks',
    englishTerm: 'SWOT & TOWS Strategy Matrix',
    unitName: 'Unit 2: Strategi & Bisnis',
    unitOrder: 2,
    summary:
      'Audit faktor internal (Strengths, Weaknesses) vs eksternal (Opportunities, Threats), pembobotan matriks IFE/EFE, serta penerjemahannya ke 4 kuadran aksi TOWS Matrix (SO, WO, ST, WT).',
    whyItMatters:
      'Mengubah daftar SWOT yang pasif menjadi strategi kuantitatif dan prioritas aksi yang konsisten dengan posisi kompetitif perusahaan.',
    estimatedMinutes: 34,
    vizType: 'ind_swot',
    vizTitle: 'Matriks Formulasi Strategi SWOT ↔ TOWS',
    vizCaption: 'Pilih kombinasi faktor internal (S/W) dan eksternal (O/T) untuk merancang strategi SO, WO, ST, atau WT.',
    keyConcepts: [
      'Strengths & Weaknesses bersifat internal — berada di bawah kendali langsung manajemen perusahaan',
      'Opportunities & Threats bersifat eksternal — dipicu pasar, regulasi pemerintah, teknologi baru, makroekonomi, atau pesaing',
      'TOWS Matrix memasangkan diagnosis SWOT ke 4 strategi aksi: SO (Maxi-Maxi), WO (Mini-Maxi), ST (Maxi-Mini), dan WT (Mini-Mini)',
      'Pada analisis kuantitatif, skor IFAS/EFAS menentukan posisi kuadran pertumbuhan vs defensif sebelum mengeksekusi strategi',
    ],
    keyFormulas: [
      { label: 'Skor Berbobot Faktor Internal/Eksternal', latex: 'S_{\\text{total}} = \\sum_{i=1}^{n} w_i \\cdot r_i, \\quad \\sum w_i = 1' },
      { label: 'Koordinat Posisi IE/SWOT', latex: 'x = S_{\\text{S}} - S_{\\text{W}}, \\quad y = S_{\\text{O}} - S_{\\text{T}}' },
    ],
    workedExample: {
      title: 'Menentukan strategi utama pabrik kemasan ramah lingkungan',
      problem:
        'Pabrik kemasan di Bekasi punya skor S = 2,1, W = 0,8, O = 1,9, dan T = 2,4 (skala tertimbang). Selain itu, regulasi pelarangan plastik sekali pakai (O) menguntungkan produk kertasnya, namun perang harga impor kertas daur ulang (T) menekan margin. Kuadran TOWS prioritasnya?',
      steps: [
        {
          label: 'Hitung posisi bersih internal (x) dan eksternal (y)',
          explanation: 'Posisi internal bersih positif, sedangkan lingkungan eksternal bersih negatif karena ancaman lebih berat dari peluang.',
          math: 'x = 2{,}1 - 0{,}8 = +1{,}3 \\quad | \\quad y = 1{,}9 - 2{,}4 = -0{,}5',
        },
        {
          label: 'Petakan tanda (x, y) ke kuadran TOWS',
          explanation: 'Internal kuat (+S) bertemu eksternal penuh ancaman (−T) menuntut strategi diversifikasi/pertahanan aktif.',
          math: '(+x, -y) \\rightarrow \\text{Kuadran ST (Maxi-Mini)}',
        },
      ],
      conclusion: 'Prioritas strategi ST: gunakan kekuatan inovasi desain dan sertifikasi food-grade untuk mengunci kontrak jangka panjang dengan jaringan F&B agar kebal dari perang harga impor.',
    },
    prerequisites: [],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — SWOT & TOWS Matrix',
      page: '69–70',
      note: 'Definisi internal/eksternal serta 4 kuadran aksi TOWS (SO, WO, ST, WT).',
    },
    lessons: [
      {
        id: 'ind-03-l1',
        topicId: 'ind-03',
        order: 1,
        title: 'Audit Internal (S/W) vs Eksternal (O/T)',
        kind: 'concept',
        durationMinutes: 11,
        learningObjectives: [
          'Membedakan faktor internal yang terkendali dari faktor eksternal dengan uji kausal yang ketat.',
          'Menghindari kesalahan klasik mencampur gejala strategis dengan penyebab internal.',
        ],
        intro:
          'Banyak analisis SWOT gagal sebelum dimulai karena dua kesalahan fatal: (1) menulis solusi sebagai peluang (misal: "meluncurkan aplikasi baru" padahal itu strategi, bukan Opportunity!), dan (2) menaruh masalah internal (misal: "turn-over operator 30%") sebagai Threat eksternal.',
        exploration: [
          {
            heading: 'Uji Kendali & Uji Fakta Eksternal',
            body: 'Terapkan dua saringan ketat sebelum menulis setiap poin SWOT:',
            bullets: [
              'Apakah kejadian ini tetap terjadi seandainya perusahaan kita tutup besok? Jika YA (misal: suku bunga naik, tren diet sehat, tarif impor baja) → Eksternal (O/T). Jika TIDAK (misal: SOP gudang kacau, mesin hemat energi, kas kuat) → Internal (S/W).',
              'Apakah pernyataan ini berupa "kondisi/fakta" atau "tindakan yang akan kita lakukan"? Strategi ("membuka cabang") dilarang masuk SWOT; strategi adalah OUTPUT dari TOWS.',
            ],
          },
          {
            heading: 'Studi Kasus: Pabrik Furnitur Jepara',
            body: 'Kualitas ukiran pengrajin tinggi = Strength (S). Belum memiliki katalog 3D untuk ekspor B2B = Weakness (W). Meningkatnya permintaan furnitur kayu bersertifikat SVLK di Eropa = Opportunity (O). Melemahnya permintaan properti global akibat suku bunga tinggi = Threat (T).',
          },
        ],
        derivationSteps: [
          {
            label: 'Pembedaan Arah Kausal',
            explanation: 'Faktor eksternal memengaruhi SEMUA pemain dalam industri yang sama, sedangkan faktor internal membedakan satu perusahaan dari pesaingnya.',
            latex: '\\text{Dikendalikan perusahaan} \\Rightarrow \\{S, W\\} \\quad | \\quad \\text{Di luar kendali} \\Rightarrow \\{O, T\\}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Menguji kasus abu-abu: "Karyawan pindah ke kompetitor"',
          problem:
            'Pabrik mencatat 15 engineer senior pindah ke pabrik pesaing baru yang menawarkan gaji 25% lebih tinggi. Faktor mana yang internal dan mana yang eksternal?',
          steps: [
            { label: 'Pisahkan pemicu luar vs kerapuhan dalam', explanation: 'Pesaing baru masuk dengan paket gaji tinggi adalah aksi pasar di luar kendali kita (Threat).' },
            { label: 'Cek respons internal', explanation: 'Sistem kompensasi/jenjang karier internal yang tidak kompetitif adalah kelemahan yang bisa diperbaiki manajemen (Weakness).' },
          ],
          conclusion: 'Masuknya pesaing bergaji tinggi = Threat (T); struktur retensi/gaji internal yang kaku = Weakness (W). Analisis yang tajam memisahkan keduanya.',
        },
        vizType: 'ind_swot',
        vizMode: 'swot',
        vizTitle: 'Klasifikasi Faktor SWOT',
        vizCaption: 'Latih pemisahan S, W, O, dan T pada skenario manufaktur.',
        questionIds: ['iq-03-1', 'iq-03-2', 'iq-03-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — SWOT', page: '69–70' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-03-l2',
        topicId: 'ind-03',
        order: 2,
        title: 'Formulasi 4 Kuadran TOWS Matrix',
        kind: 'exploration',
        durationMinutes: 11,
        learningObjectives: [
          'Menurunkan pasangan faktor menjadi strategi SO, WO, ST, dan WT yang spesifik dan terukur.',
          'Menghitung skor selisih IFAS/EFAS untuk menetapkan prioritas kuadran.',
        ],
        intro:
          'SWOT adalah foto diagnosis; TOWS adalah resep tindakan. Urutannya dibalik secara sengaja dari T/O (luar) ke W/S (dalam) agar strategi perusahaan berangkat dari realitas perubahan pasar, bukan sekadar membanggakan aset internal.',
        exploration: [
          {
            heading: 'Empat Pasangan Strategi & Logika Pengambilan Keputusan',
            body: 'Setiap kuadran memadukan tepat satu unsur internal dengan satu unsur eksternal:',
            bullets: [
              'SO (Maxi-Maxi / Agresif): memanfaatkan kekuatan internal untuk memanen peluang terbesar (contoh: kapasitas mesin menganggur + lonjakan ekspor EV → kontrak OEM baterai).',
              'WO (Mini-Maxi / Turnaround): memakai peluang eksternal untuk menutupi kelemahan internal (contoh: modal R&D tipis + hibah riset kampus → kolaborasi riset produk).',
              'ST (Maxi-Mini / Diversifikasi/Defensif Aktif): mengerahkan kekuatan internal sebagai perisai menghadapi ancaman (contoh: jaringan distribusi luas + perang harga pesaing → bundling layanan purnajual).',
              'WT (Mini-Mini / Bertahan/Retrenchment): meminimalkan kerugian ketika kelemahan bertemu ancaman (contoh: lini produk kuno + bahan impor mahal → likuidasi SKU rugi, divestasi, atau merger).',
            ],
          },
        ],
        derivationSteps: [
          {
            label: 'Aturan Pemilihan Kuadran dari Skor IFAS/EFAS',
            explanation: 'Jumlahkan skor terbobot untuk mengetahui apakah keunggulan internal dan daya tarik eksternal bernilai positif atau negatif.',
            latex: '\\Delta_{\\text{int}} = \\sum w_i r_i (S) - \\sum w_j r_j (W), \\quad \\Delta_{\\text{eks}} = \\sum w_k r_k (O) - \\sum w_m r_m (T)',
          },
        ],
        keyFormulas: [
          { label: 'Skor kuadran SWOT/TOWS', latex: 'x = S - W, \\quad y = O - T' },
        ],
        workedExample: {
          title: 'Prioritas anggaran terbatas pada UMKM minuman botol',
          problem:
            'UMKM memiliki modal terbatas dan tidak bisa menjalankan semua strategi sekaligus. Diketahui S = "resep otentik tanpa pengawet", W = "kapasitas pengemasan manual lambat", O = "jaringan minimarket membuka program rak UMKM lokal", T = "kenaikan harga gula 18%". Rumuskan strategi WO yang langsung operasional.',
          steps: [
            { label: 'Pasangkan W dan O secara langsung', explanation: 'Gunakan kontrak pasokan minimarket (O) sebagai jaminan pembiayaan mesin pengemasan semi-otomatis untuk mengatasi kapasitas lambat (W).' },
            { label: 'Uji apakah menjawab pasangan', explanation: 'Tidak boleh hanya bicara gula (T) atau resep (S) bila yang diminta adalah WO.' },
          ],
          conclusion: 'Strategi WO: memanfaatkan kepastian demand dari program rak minimarket untuk menaikkan investasi otomatisasi pengemasan.',
        },
        vizType: 'ind_swot',
        vizMode: 'tows',
        vizTitle: 'Simulator Kuadran TOWS Matrix',
        vizCaption: 'Pilih kombinasi S/W dan O/T untuk menelaah fokus strategisnya.',
        questionIds: ['iq-03-4', 'iq-03-5', 'iq-03-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — TOWS', page: '70' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-03-l3',
        topicId: 'ind-03',
        order: 3,
        title: 'Checkpoint: Diagnosis SWOT & TOWS',
        kind: 'checkpoint',
        durationMinutes: 12,
        learningObjectives: [
          'Memilih strategi kuadran TOWS paling konsisten dan mengaudit kesalahan pernyataan SWOT.',
          'Menentukan kuadran prioritas berdasarkan perhitungan koordinat (S−W, O−T).',
        ],
        intro: 'Ujian bertingkat ini menguji ketepatan klasifikasi internal/eksternal, kecocokan aksi TOWS, dan interpretasi skor kuantitatif posisi strategis perusahaan.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Memasukkan strategi/rencana kerja ("ekspansi ke Kalimantan") ke dalam daftar Opportunity. 2) Menyebut penurunan penjualan sebagai "Threat" padahal gejala internal–eksternal harus dipisah. 3) Pada soal TOWS, pastikan opsi yang dipilih benar-benar memadukan KEDUA unsur pasangan kuadran (misal ST harus menyebut kekuatan S sekaligus cara meredam ancaman T).',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Mengidentifikasi WT yang benar',
          problem:
            'Sebuah pabrik tekstil menghadapi utang tinggi dan mesin tua (W) sekaligus banjir impor kain murah (T). Manakah tindakan WT: (A) membangun pabrik baru 2× lebih besar, atau (B) menutup lini kain polos yang marginnya negatif dan menyewakan sebagian gudang?',
          steps: [
            { label: 'Bandingkan profil risiko', explanation: 'Ekspansi saat W dan T dominan justru mempercepat kebangkrutan. Strategi WT fokus memutus kerugian dan memangkas eksposur risiko.' },
          ],
          conclusion: '(B) — retrenchment defensif merupakan strategi WT yang konsisten.',
        },
        vizType: 'ind_swot',
        vizMode: 'tows',
        vizTitle: 'Cek Cepat TOWS',
        vizCaption: 'Verifikasi kuadran sebelum memilih jawaban.',
        questionIds: ['iq-03-7', 'iq-03-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — SWOT & TOWS', page: '69–70' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'ind-04',
    worldId: 'industrial',
    order: 4,
    title: 'Ruang Lingkup Teknik Industri',
    englishTerm: 'IE Scope, 4 Roles & 14 BoK Areas',
    unitName: 'Unit 1: Dasar & Arsitektur Sistem',
    unitOrder: 1,
    summary:
      'Definisi sistem terintegrasi (Input Controllable/Uncontrollable → Process → Output Desirable/Undesirable + Control Feedback), 4 peran TSI, 4 elemen konseptual, dan 14 area kerja fungsional.',
    whyItMatters:
      'Menjadi peta besar keilmuan Teknik Sistem dan Industri dari lantai pabrik hingga keputusan keuangan, strategis, dan optimasi multi-faktor.',
    estimatedMinutes: 38,
    vizType: 'ind_scope',
    vizTitle: 'Peta Sistem TSI, 4 Peran & 14 Area Kerja Fungsional',
    vizCaption: 'Jelajahi diagram Input–Process–Output–Feedback serta 4 peran dan area kerja fungsional Teknik Industri.',
    keyConcepts: [
      'Model sistem terintegrasi: Input (Controllable & Uncontrollable) → Observed System → Output (Desirable & Undesirable) + Control Management/Feedback',
      '4 Peran TSI: Engineering Role, Business Role, Financial Role, dan Strategic Role',
      '4 Elemen Konseptual: Comprehensiveness, Mutual Interaction, Multidisciplinary Behavior, dan Anasynthesis Mindset',
      'Produktivitas dapat diukur secara parsial (Output / 1 Input) maupun multifaktor (Output / Σ Input setara uang)',
    ],
    keyFormulas: [
      { label: 'Produktivitas parsial & multifaktor', latex: 'P_{\\text{parsial}} = \\frac{\\text{Output}}{\\text{Input}_i}, \\quad P_{\\text{MF}} = \\frac{\\text{Output}}{L + M + E + K}' },
      { label: 'Perubahan produktivitas', latex: '\\Delta P(\\%) = \\frac{P_2 - P_1}{P_1} \\times 100\\%' },
    ],
    workedExample: {
      title: 'Produktivitas multifaktor vs produktivitas tenaga kerja',
      problem:
        'Pabrik roti menghasilkan 400 kotak/hari (nilai jual Rp40.000/kotak) dengan 20 jam kerja (Rp50.000/jam) dan bahan baku Rp6.000.000. Setelah otomatisasi, output tetap 400 kotak, jam kerja turun jadi 10 jam, namun biaya energi/depresiasi mesin naik Rp800.000/hari. Apakah produktivitas multifaktor benar-benar naik?',
      steps: [
        {
          label: 'Hitung nilai output & input awal',
          explanation: 'Nilai output = 400 × Rp40.000 = Rp16.000.000. Input awal = (20 × 50.000) + 6.000.000 = Rp7.000.000.',
          math: 'P_{\\text{MF,1}} = \\frac{16}{7} \\approx 2{,}29',
        },
        {
          label: 'Hitung input setelah otomatisasi',
          explanation: 'Input baru = (10 × 50.000) + 6.000.000 + 800.000 = Rp7.300.000.',
          math: 'P_{\\text{MF,2}} = \\frac{16}{7{,}3} \\approx 2{,}19',
        },
      ],
      conclusion: 'Jebakan klasik IE! Produktivitas tenaga kerja memang naik 2× lipat (20 → 40 kotak/jam), tetapi produktivitas MULTIFAKTOR justru TURUN (−4,1%) karena biaya mesin ekstra Rp800.000 lebih besar daripada penghematan upah Rp500.000.',
    },
    prerequisites: [],
    contentVerified: true,
    verificationStatus: 'source_matched',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — A. Pengantar TSI & Peran/Area Kerja',
      page: '19–27',
      note: 'Model Input-Process-Output + Feedback, 4 peran, area kerja fungsional.',
    },
    lessons: [
      {
        id: 'ind-04-l1',
        topicId: 'ind-04',
        order: 1,
        title: 'Model Input–Process–Output & 4 Peran TSI',
        kind: 'concept',
        durationMinutes: 13,
        learningObjectives: [
          'Membedakan input controllable/uncontrollable dan output desirable/undesirable pada sistem nyata.',
          'Mengklasifikasikan aktivitas insinyur ke Engineering, Business, Financial, atau Strategic Role.',
        ],
        intro:
          'Berbeda dari teknik mesin yang fokus pada satu mesin atau teknik kimia yang fokus pada reaktor, Teknik Sistem dan Industri memandang keseluruhan sistem terintegrasi: manusia, material, informasi, peralatan, dan energi (5M+I). Tujuannya memaksimalkan output bernilai sekaligus menekan output tak diinginkan lewat mekanisme feedback.',
        exploration: [
          {
            heading: 'Anatomi Model Sistem Terintegrasi',
            body: 'Ambil contoh sebuah rumah sakit tipe B:',
            bullets: [
              'Controllable Input: jumlah dokter jaga, jadwal ruang operasi, stok obat, prosedur triase.',
              'Uncontrollable Input: lonjakan pasien kecelakaan di malam hari, wabah musiman, perubahan regulasi klaim asuransi.',
              'Observed System (Process): alur pendaftaran → pemeriksaan → diagnosis → perawatan.',
              'Desirable Output: pasien sembuh, waktu tunggu singkat, tingkat kepuasan tinggi.',
              'Undesirable Output: limbah medis infeksius, kesalahan resep, pasien menunggu > 4 jam.',
              'Control Feedback: manajemen membandingkan rata-rata waktu tunggu terhadap target 30 menit, lalu menambah jadwal dokter di jam puncak.',
            ],
          },
          {
            heading: 'Empat Peran Disiplin TSI',
            body: 'Engineering Role merancang metode kerja, tata letak, kualitas, & perawatan. Business Role mengelola organisasi, budaya, R&D, & risiko bisnis. Financial Role menyusun estimasi biaya, analisis kelayakan, & keputusan make-or-buy. Strategic Role merancang diversifikasi produk, kemitraan strategis, & arah pengembangan SDM jangka panjang.',
          },
        ],
        derivationSteps: [
          {
            label: 'Rasio Efisiensi vs Efektivitas',
            explanation: 'Efektivitas mengukur ketercapaian target output; efisiensi mengukur seberapa hemat input yang dikorbankan.',
            latex: '\\text{Efektivitas} = \\frac{\\text{Output Aktual}}{\\text{Target Output}}, \\quad \\text{Efisiensi} = \\frac{\\text{Output Aktual}}{\\text{Input Aktual}}',
          },
        ],
        keyFormulas: [{ label: 'Produktivitas', latex: 'P = \\frac{\\text{Output}}{\\text{Input}}' }],
        workedExample: {
          title: 'Keputusan make-or-buy untuk komponen plastik',
          problem:
            'Sebuah pabrik elektronik memproduksi casing plastik sendiri dengan biaya tetap Rp20 juta/bulan + variabel Rp8.000/unit. Pemasok luar menawarkan Rp12.000/unit. Pada volume berapa membeli lebih murah daripada membuat sendiri, dan peran TSI apa yang mengerjakannya?',
          steps: [
            { label: 'Cari titik impas biaya (Q*)', explanation: 'Samakan total biaya buat sendiri dan beli luar.', math: '20.000.000 + 8.000Q = 12.000Q \\implies Q^* = 5.000 \\text{ unit/bln}' },
            { label: 'Interpretasi keputusan', explanation: 'Jika kebutuhan < 5.000 unit/bulan, membeli dari luar lebih hemat; jika > 5.000 unit/bulan, produksi sendiri lebih hemat.' },
          ],
          conclusion: 'Titik impas make-or-buy = 5.000 unit/bulan. Aktivitas ini termasuk Financial Role dalam TSI.',
        },
        vizType: 'ind_scope',
        vizMode: 'system',
        vizTitle: 'Model Sistem & 4 Peran TSI',
        vizCaption: 'Klik elemen input, proses, output, dan feedback untuk melihat mekanisme kendali.',
        questionIds: ['iq-04-1', 'iq-04-2', 'iq-04-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — A', page: '19–26' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-04-l2',
        topicId: 'ind-04',
        order: 2,
        title: 'Area Kerja Fungsional (BoK) & Industri 1.0–4.0',
        kind: 'exploration',
        durationMinutes: 13,
        learningObjectives: [
          'Mengelompokkan cakupan 14 area kerja fungsional TSI (termasuk Metode TI vs Aspek Kualitas).',
          'Menerapkan 4 elemen konseptual sistemik (comprehensiveness, mutual interaction, multidisciplinary, anasynthesis).',
        ],
        intro:
          'Seorang insinyur industri yang hebat memiliki "anasynthesis mindset": mampu membedah masalah menjadi elemen kecil (analisis) lalu merangkainya kembali menjadi solusi sistem utuh yang mempertimbangkan interaksi lintas fungsi (sintesis).',
        exploration: [
          {
            heading: 'Empat Elemen Konseptual Sistemik',
            body: 'Bukan sekadar istilah teoritis — inilah alasan mengapa solusi lokal sering gagal:',
            bullets: [
              'Comprehensiveness: melihat seluruh sistem termasuk dampak lingkungan, sosial, dan pelanggan.',
              'Mutual Interaction: mengubah satu variabel (misal: batch size besar) langsung memengaruhi variabel lain (inventori naik, lead time melambat).',
              'Multidisciplinary Behavior: memadukan matematika, fisika, statistika, ekonomi, ergonomi, dan manajemen.',
              'Anasynthesis Mindset: siklus analisis (memecah gejala) → sintesis (merancang sistem baru yang terpadu).',
            ],
          },
          {
            heading: 'Evolusi Industri 1.0 → 4.0',
            body: '1.0 mekanisasi uap → 2.0 produksi massal & listrik (Ford) → 3.0 otomasi PLC & komputer → 4.0 sistem siber-fisik, IoT, digital twin, dan analitik data real-time.',
          },
        ],
        derivationSteps: [
          {
            label: 'Contoh Interaksi Mutual (Hukum Little)',
            explanation: 'Dalam lantai produksi, mempersingkat waktu tunggu (W) tidak bisa dilakukan dengan sekadar menyuruh pekerja berlari jika barang setengah jadi (WIP) terus ditumpuk.',
            latex: '\\text{WIP} = \\lambda \\times W \\implies W = \\frac{\\text{WIP}}{\\lambda}',
          },
        ],
        keyFormulas: [
          { label: 'Hukum Little (intuisi sistem antrean)', latex: 'L = \\lambda W' },
        ],
        workedExample: {
          title: 'Aspek kualitas vs Metode TI',
          problem:
            'Dua proyek berjalan di pabrik baja: (A) menerapkan peta kendali Statistical Process Control (SPC) dan Six Sigma untuk menekan cacat retak, (B) merancang ulang ketinggian meja las serta prosedur gerakan kerja operator. Masuk area fungsional mana?',
          steps: [
            { label: 'Proyek (A) berbasis variasi proses statistik', explanation: 'SPC, SQC, teori antrean, dan Six Sigma masuk pilar Aspek Kualitas.' },
            { label: 'Proyek (B) berbasis desain stasiun & metode kerja', explanation: 'Tata letak stasiun kerja, ergonomi, dan efisiensi gerakan masuk Metode TI.' },
          ],
          conclusion: 'Proyek (A) = Aspek Kualitas; Proyek (B) = Metode TI.',
        },
        vizType: 'ind_scope',
        vizMode: 'bok',
        vizTitle: 'Peta 14 Area Kerja Fungsional IE BoK',
        vizCaption: 'Pilih tiap area fungsional untuk mempelajari alat dan cakupannya.',
        questionIds: ['iq-04-4', 'iq-04-5', 'iq-04-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — A', page: '26–27' },
        verificationStatus: 'source_matched',
      },
      {
        id: 'ind-04-l3',
        topicId: 'ind-04',
        order: 3,
        title: 'Checkpoint: Ruang Lingkup & Peran TSI',
        kind: 'checkpoint',
        durationMinutes: 12,
        learningObjectives: [
          'Mendiagnosis input/output sistem, peran TSI, dan produktivitas multifaktor pada kasus nyata.',
        ],
        intro: 'Ujian bertingkat ini menguji pemahaman Anda tentang batas sistem, peran strategis TSI, jebakan produktivitas parsial vs multifaktor, dan sintesis keputusan rekayasa.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Kenaikan produktivitas tenaga kerja TIDAK otomatis menaikkan produktivitas total/multifaktor jika biaya mesin atau energi melonjak lebih besar. 2) Jangan tertukar Financial Role (make-or-buy, estimasi biaya, ROI) dengan Engineering Role (metode kerja, layout, SPC). 3) Uncontrollable Input tetap harus diantisipasi lewat buffer atau fleksibilitas, bukan diabaikan.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Dampak tersembunyi optimasi lokal',
          problem:
            'Bagian pembelian mengganti pemasok baut ke harga 15% lebih murah (hemat Rp15 juta/bulan), tetapi tingkat baut macet di jalur perakitan naik sehingga biaya rework dan keterlambatan melonjak Rp45 juta/bulan. Prinsip sistemik apa yang dilanggar?',
          steps: [
            { label: 'Bandingkan efek lokal vs global', explanation: 'Keputusan hemat di satu departemen menghasilkan rugi bersih Rp30 juta/bulan bagi sistem perusahaan.' },
          ],
          conclusion: 'Melanggar prinsip Mutual Interaction dan Comprehensiveness (sub-optimasi lokal).',
        },
        vizType: 'ind_scope',
        vizMode: 'system',
        vizTitle: 'Cek Cepat Model Sistem',
        vizCaption: 'Verifikasi posisi input-output-feedback.',
        questionIds: ['iq-04-7', 'iq-04-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — A', page: '19–27' },
        verificationStatus: 'source_matched',
      },
    ],
  },
  {
    id: 'ind-05',
    worldId: 'industrial',
    order: 5,
    title: 'System Thinking Approach',
    englishTerm: '5 Systems Thinking Tools & CLD',
    unitName: 'Unit 1: Dasar & Arsitektur Sistem',
    unitOrder: 1,
    summary:
      '5 alat resmi: Mind Map, Rich Picture, Causal Loop Diagrams (CLD: Reinforcing R vs Balancing B & delay), Influence Diagrams, dan Fishbone Diagrams (Cause & Effect).',
    whyItMatters:
      'Mencegah "solusi tambal sulam" (fixes that fail) dengan memetakan struktur umpan balik, jeda waktu, dan akar masalah yang saling memengaruhi.',
    estimatedMinutes: 42,
    vizType: 'ind_cld',
    vizTitle: 'Lab 5 Alat System Thinking (Mind Map, Rich Picture, CLD, Influence, Fishbone)',
    vizCaption: 'Berpindah tab untuk mengeksplorasi kelima alat dan mensimulasikan polaritas Reinforcing (R) vs Balancing (B).',
    keyConcepts: [
      '5 alat utama: Mind Map, Rich Picture, Causal Loop Diagram (CLD), Influence Diagram, dan Fishbone Diagram (Ishikawa)',
      'Aturan polaritas CLD: jumlah link negatif (−) genap (0, 2, 4) = Reinforcing (R); ganjil (1, 3, 5) = Balancing (B)',
      'Delay (jeda waktu) dalam Balancing Loop sering memicu overshoot dan osilasi (contoh klasik: Bullwhip Effect pada rantai pasok)',
      'Pola arketipe Fixes that Fail: solusi jangka pendek menekan gejala lewat loop B, tetapi memicu efek samping loop R yang memperparah masalah di kemudian hari',
    ],
    keyFormulas: [
      { label: 'Polaritas loop CLD (perkalian tanda)', latex: 'P_{\\text{loop}} = \\prod_{k=1}^{m} s_k, \\quad s_k \\in \\{+1, -1\\}' },
      { label: 'Interpretasi hasil', latex: 'P_{\\text{loop}} = +1 \\Rightarrow R \\text{ (penguat)}, \\quad P_{\\text{loop}} = -1 \\Rightarrow B \\text{ (penyeimbang)}' },
    ],
    workedExample: {
      title: 'Diagnosis pola "Lembur Berkelanjutan" (Fixes that Fail)',
      problem:
        'Pabrik tertinggal target produksi → manajemen menambah jam lembur → backlog sementara turun. Namun setelah 3 minggu, pekerja kelelahan → tingkat cacat naik → pekerjaan ulang (rework) menumpuk → backlog justru makin tinggi! Bedah dua loop yang bekerja.',
      steps: [
        {
          label: 'Lacak Loop B (solusi cepat)',
          explanation: 'Backlog ↑ → (+) Jam lembur ↑ → (+) Output ↑ → (−) Backlog ↓. Terdapat 1 tanda (−) (ganjil) = Balancing Loop (B).',
        },
        {
          label: 'Lacak Loop R (efek samping tertunda dengan delay)',
          explanation: 'Backlog ↑ → (+) Jam lembur ↑ → (delay) (+) Kelelahan ↑ → (+) Cacat/Rework ↑ → (+) Backlog ↑. Terdapat 0 tanda (−) (genap) = Reinforcing Loop (R).',
        },
      ],
      conclusion: 'Loop B bekerja cepat dan terasa efektif di minggu pertama, namun delay memicu Loop R yang membuat sistem makin memburuk. Solusi sistemik adalah memperbaiki akar kapasitas/kualitas, bukan mengandalkan lembur permanen.',
    },
    prerequisites: ['ind-04'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — B. Introduction to System Thinking',
      page: '27–32',
      note: 'Mind Map, Rich Picture, Causal Loop Diagrams, Influence Diagrams, dan Fishbone Diagrams.',
    },
    lessons: [
      {
        id: 'ind-05-l1',
        topicId: 'ind-05',
        order: 1,
        title: '5 Alat System Thinking: Kapan Memakai Apa?',
        kind: 'concept',
        durationMinutes: 14,
        learningObjectives: [
          'Memilih alat pemetaan masalah yang paling tepat berdasarkan jenis situasi, ketidakpastian, dan stakeholder.',
          'Membedakan Rich Picture, CLD, Influence Diagram, Mind Map, dan Fishbone pada kasus industri.',
        ],
        intro:
          'Salah memilih alat sama seperti memakai obeng untuk memotong besi. Masalah konflik kepentingan antar departemen butuh alat berbeda dari masalah cacat pengelasan atau pemodelan keputusan berbasis risiko.',
        exploration: [
          {
            heading: 'Matriks Keputusan 5 Alat System Thinking',
            body: 'Klik tab masing-masing alat pada lab interaktif untuk membandingkan bentuk visualnya:',
            bullets: [
              'Mind Map: eksplorasi ide awal/brainstorming cabang konsep dari satu tema sentral (struktur pohon, tanpa feedback loop).',
              'Rich Picture: memetakan situasi "berantakan" (messy problem), konflik antar stakeholder, ketegangan sosial, dan persepsi berbeda tanpa simbol formal.',
              'Causal Loop Diagram (CLD): memetakan struktur sebab-akibat melingkar (feedback R/B) dan efek delay untuk memahami perilaku dinamis jangka panjang.',
              'Influence Diagram: memodelkan keputusan (kotak), ketidakpastian/risiko (oval), nilai kinerja (heksagon/diamond), sebelum dikonversi ke model kuantitatif/simulasi.',
              'Fishbone Diagram (Ishikawa): menelusuri akar penyebab statis satu efek masalah tertentu dengan kategori 5M+1E (Man, Machine, Method, Material, Measurement, Environment).',
            ],
          },
        ],
        derivationSteps: [
          {
            label: 'Memilih Antara Fishbone vs CLD',
            explanation: 'Fishbone bersifat satu arah (sebab → akibat) sehingga tidak menangkap efek balik. Jika masalah saling memperkuat (misal: stok langka → panic buying → stok makin langka), wajib gunakan CLD.',
            latex: '\\text{Arah linear} \\Rightarrow \\text{Fishbone} \\quad | \\quad \\text{Umpan balik melingkar} \\Rightarrow \\text{CLD}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Rantai pemilihan alat pada kasus keterlambatan pengiriman e-commerce',
          problem:
            'Sebuah gudang menghadapi keluhan ganda: (1) sopir, CS, dan manajer gudang saling menyalahkan dengan persepsi berbeda; (2) setelah akar konflik dipetakan, tim ingin memodelkan keputusan "tambah armada vs sewa 3PL" di bawah ketidakpastian lonjakan order Ramadan. Urutan dua alat terbaik?',
          steps: [
            { label: 'Tahap 1 — Menangkap konflik & perspektif', explanation: 'Gunakan Rich Picture karena mampu menggambarkan emosi, konflik, dan batas kewenangan manusia secara bebas.' },
            { label: 'Tahap 2 — Menstruktur keputusan di bawah ketidakpastian', explanation: 'Gunakan Influence Diagram karena secara tegas membedakan simpul keputusan, ketidakpastian (demand), dan metrik biaya.' },
          ],
          conclusion: 'Rich Picture terlebih dahulu untuk pemahaman situasi, lalu Influence Diagram untuk pemodelan keputusan.',
        },
        vizType: 'ind_cld',
        vizMode: 'mindmap',
        vizTitle: 'Galeri 5 Alat System Thinking',
        vizCaption: 'Jelajahi Mind Map, Rich Picture, Influence Diagram, dan Fishbone pada tab yang tersedia.',
        questionIds: ['iq-05-1', 'iq-05-2', 'iq-05-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — B', page: '27–32' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-05-l2',
        topicId: 'ind-05',
        order: 2,
        title: 'Causal Loop Diagram: R vs B & Pengaruh Delay',
        kind: 'exploration',
        durationMinutes: 15,
        learningObjectives: [
          'Menghitung polaritas loop kompleks dengan aturan perkalian tanda.',
          'Menjelaskan mengapa delay mengubah kestabilan Balancing Loop menjadi osilasi/overshoot.',
        ],
        intro:
          'Banyak orang mengira tanda positif (+) berarti "sesuatu yang baik". Salah! Dalam CLD, tanda (+) berarti bergerak searah (jika sebab naik, akibat naik; jika sebab turun, akibat turun), sedangkan (−) berarti berlawanan arah. Loop Reinforcing (R) pun bisa menjadi "lingkaran setan" (vicious cycle) atau "lingkaran emas" (virtuous cycle).',
        exploration: [
          {
            heading: 'Efek Delay dalam Kehidupan Nyata (Studi Kasus Shower Air Panas & Bullwhip Effect)',
            body: 'Ketika Anda memutar keran air panas di hotel, butuh delay 10 detik sebelum air hangat tiba. Jika tidak sabar, Anda terus memutar keran penuh — akibatnya air mendidih datang terlambat (overshoot), Anda panik memutar balik ke dingin, lalu kedinginan lagi (osilasi!). Di rantai pasok, hal yang sama terjadi saat ritel memesan berlebih karena delay pengiriman pabrik 2 minggu, menciptakan lonjakan pesanan palsu (Bullwhip Effect) hingga pabrik kewalahan lalu kelebihan stok.',
          },
          {
            heading: 'Arti Double-Hash (||) pada Panah CLD',
            body: 'Simbol dua garis miring (||) di atas panah menandakan delay waktu yang signifikan antara perubahan sebab dan munculnya dampak akibat. Mengabaikan simbol ini membuat pengambil keputusan bereaksi terlalu agresif.',
          },
        ],
        derivationSteps: [
          {
            label: 'Pembuktian Aturan Genap–Ganjil Polaritas',
            explanation: 'Setiap tanda (−) membalik arah perubahan (−1). Mengalikan seluruh tanda sepanjang satu siklus tertutup menghasilkan polaritas total.',
            latex: '(-1)^{\\text{jumlah }(-)} = \\begin{cases} +1 \\implies \\text{Reinforcing (R)} & \\text{jika genap} \\\\ -1 \\implies \\text{Balancing (B)} & \\text{jika ganjil} \\end{cases}',
          },
        ],
        keyFormulas: [
          { label: 'Polaritas loop', latex: 'P = (-1)^{n_-}' },
        ],
        workedExample: {
          title: 'Loop 5 variabel dengan tiga panah negatif',
          problem:
            'Sebuah siklus memiliki pola: Harga ↑ →(−) Permintaan ↓ →(+) Pendapatan ↓ →(−) Anggaran R&D ↑ →(+) Kualitas ↑ →(−) Retur ↓ →(+) Kepercayaan... Tunggu, sederhanakan: A →(−) B →(−) C →(−) D →(+) A. Apa polaritas loop ini?',
          steps: [
            { label: 'Hitung jumlah panah negatif (−)', explanation: 'A→B (−), B→C (−), C→D (−), D→A (+). Total ada 3 tanda (−).' },
            { label: 'Evaluasi dengan rumus (−1)^3', explanation: '(−1)³ = −1 (ganjil).' },
          ],
          conclusion: 'Balancing Loop (B). Setiap gangguan pada A akan dikoreksi berlawanan arah setelah melewati satu putaran penuh.',
        },
        vizType: 'ind_cld',
        vizMode: 'cld',
        vizTitle: 'Simulator Polaritas CLD (R vs B)',
        vizCaption: 'Ubah jenis loop dan stimulasi untuk mengamati trajektori dinamis terhadap waktu.',
        questionIds: ['iq-05-4', 'iq-05-5', 'iq-05-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — B', page: '30–31' },
        verificationStatus: 'mathematically_validated',
      },
      {
        id: 'ind-05-l3',
        topicId: 'ind-05',
        order: 3,
        title: 'Checkpoint: Diagnosis Berpikir Sistemik',
        kind: 'checkpoint',
        durationMinutes: 13,
        learningObjectives: [
          'Mendiagnosis interaksi multi-loop (R + B), delay, dan pemilihan alat System Thinking yang akurat.',
        ],
        intro: 'Ujian bertingkat ini menguji ketajaman Anda membedah pola umpan balik ganda, arketipe Limits to Growth & Fixes that Fail, serta ketepatan memilih salah satu dari 5 alat System Thinking.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Menganggap tanda (+) berarti "berdampak positif/baik". Padahal "Stres ↑ →(+) Kesalahan ↑" bertanda (+) meski dampaknya buruk! 2) Lupa menghitung tanda (−) yang bersembunyi saat melacak kalimat narasi (misal: "semakin tinggi harga, semakin turun permintaan" = panah (−)). 3) Menggunakan Fishbone untuk kasus osilasi waktu/feedback loop yang seharusnya dianalisis dengan CLD.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Limits to Growth pada startup logistik',
          problem:
            'Diskon ongkir menarik pelanggan baru (Loop R). Namun saat pesanan melewati kapasitas gudang, keterlambatan memicu ulasan buruk yang menghentikan pertumbuhan pelanggan (Loop B). Apa intervensi sistemik paling tepat?',
          steps: [
            { label: 'Bandingkan dua tuas', explanation: 'Menambah diskon justru mempercepat Loop R sehingga menabrak batas kapasitas lebih keras. Intervensi efektif ada pada penghambat Loop B.' },
          ],
          conclusion: 'Perluas kapasitas gudang dan otomasi sortir (menghilangkan bottleneck Loop B), bukan menambah anggaran diskon.',
        },
        vizType: 'ind_cld',
        vizMode: 'fishbone',
        vizTitle: 'Referensi Fishbone & CLD',
        vizCaption: 'Tinjau cabang sebab-akibat sebelum menjawab.',
        questionIds: ['iq-05-7', 'iq-05-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — B', page: '27–32' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'ind-06',
    worldId: 'industrial',
    order: 6,
    title: 'Implementasi Time Study',
    englishTerm: 'Stopwatch Time Study & Dual Allowance',
    unitName: 'Unit 3: Rekayasa Kerja & Kualitas',
    unitOrder: 3,
    summary:
      '4 metode pengukuran kerja, 7 langkah Stopwatch Time Study (Select→Determine), penyaringan outlier, serta perhitungan OT, NT, ST (AF_job = 1+A vs AF_day = 1/(1−A)), kapasitas shift, dan kebutuhan operator.',
    whyItMatters:
      'Dasar penentuan target output per jam, jumlah operator lini perakitan, biaya tenaga kerja langsung per unit, dan insentif kerja yang adil secara ilmiah.',
    estimatedMinutes: 44,
    vizType: 'ind_timestudy',
    vizTitle: 'Kalkulator Time Study & Dual Allowance Factor',
    vizCaption: 'Masukkan observasi stopwatch, Performance Rating (%), dan Allowance (%) untuk membandingkan AF_job = 1+A dan AF_day = 1/(1−A).',
    keyConcepts: [
      '4 teknik pengukuran kerja: Historical Time, Stopwatch Time Study (STS), Predetermined Time Standard (PTS), dan Work Sampling',
      '7 langkah STS berurutan: Select → Define → Obtain & Record → Extend → Measure → Compute → Determine',
      'Rantai kalkulasi: OT = Σxi / n → NT = OT × PR → ST = NT × AF',
      'DUA konvensi Allowance Factor yang berbeda makna: AF_job = 1 + A (basis waktu kerja efektif) dan AF_day = 1 / (1 − A) (basis total jam hari kerja)',
    ],
    keyFormulas: [
      { label: 'Waktu pengamatan & normal', latex: 'OT = \\frac{\\sum x_i}{n}, \\quad NT = OT \\times PR' },
      { label: 'AF basis pekerjaan (job time)', latex: 'AF_{\\text{job}} = 1 + A, \\quad ST_{\\text{job}} = NT \\times (1 + A)' },
      { label: 'AF basis hari kerja (workday)', latex: 'AF_{\\text{day}} = \\frac{1}{1 - A}, \\quad ST_{\\text{day}} = \\frac{NT}{1 - A}' },
      { label: 'Kapasitas baku & kebutuhan operator', latex: 'Q/\\text{jam} = \\frac{3.600}{ST\\text{ (dtk)}}, \\quad N_{\\text{op}} = \\left\\lceil \\frac{\\text{Demand} \\times ST}{T_{\\text{tersedia}} \\times \\eta} \\right\\rceil' },
    ],
    workedExample: {
      title: 'Studi kasus penentuan jumlah operator lini pengemasan kosmetik',
      problem:
        'Lima pengamatan elemen pengemasan (detik): 28, 30, 32, 30, 95 (saat pengamatan ke-5 mesin lakban macet!). Performance Rating = 110%, Allowance A = 20% (basis hari kerja, AF_day = 1/(1−A)). Jika target shift 7 jam (25.200 detik) adalah 600 kotak, berapa operator minimum yang dibutuhkan?',
      steps: [
        {
          label: 'Saring pengamatan tidak normal (outlier gangguan mesin)',
          explanation: 'Nilai 95 detik terjadi karena gangguan mesin macet, bukan siklus kerja normal — wajib dibuang sebelum menghitung OT.',
          math: 'OT = \\frac{28 + 30 + 32 + 30}{4} = 30 \\text{ detik/kotak}',
        },
        {
          label: 'Hitung Waktu Normal (NT) dan Waktu Baku (ST_day)',
          explanation: 'PR = 1,10 dan AF_day = 1 / (1 − 0,20) = 1,25.',
          math: 'NT = 30 \\times 1{,}10 = 33 \\text{ dtk}, \\quad ST_{\\text{day}} = \\frac{33}{0{,}80} = 41{,}25 \\text{ dtk/kotak}',
        },
        {
          label: 'Hitung total beban kerja & kebutuhan operator',
          explanation: 'Total waktu baku = 600 × 41,25 = 24.750 detik. Dibagi 25.200 detik/operator ≈ 0,98 operator.',
          math: 'N_{\\text{op}} = \\lceil 0{,}982 \\rceil = 1 \\text{ operator}',
        },
      ],
      conclusion: '1 operator sudah cukup (utilisasi ~98,2%). Andai outlier 95 detik tidak dibuang, OT melambung jadi 43 detik → ST = 59,125 detik → perusahaan salah merekrut 2 operator!',
    },
    prerequisites: ['ind-02', 'stat-04'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — Time Study & Work Measurement',
      page: '60–63',
      note: '4 teknik, 7 langkah STS, rumus OT/NT/ST, dan dua konvensi AF (1+A vs 1/(1−A)).',
    },
    lessons: [
      {
        id: 'ind-06-l1',
        topicId: 'ind-06',
        order: 1,
        title: '4 Metode Pengukuran Kerja & 7 Langkah STS',
        kind: 'concept',
        durationMinutes: 14,
        learningObjectives: [
          'Memilih metode pengukuran kerja paling tepat (Historical, STS, PTS, Work Sampling) berdasarkan jenis tugas.',
          'Mengurutkan 7 langkah Stopwatch Time Study dan menyaring pengamatan anomali.',
        ],
        intro:
          'Tidak semua pekerjaan cocok diukur dengan stopwatch. Pekerjaan berulang 20 detik di lini perakitan sangat ideal dengan STS, namun mengukur kinerja perawat rumah sakit atau staf administrasi yang tugasnya acak jauh lebih akurat dan etis memakai Work Sampling.',
        exploration: [
          {
            heading: 'Perbandingan 4 Metode Pengukuran Kerja',
            body: 'Pilih metode sesuai struktur tugas dan apakah produk sudah berjalan:',
            bullets: [
              'Historical Time: cepat & murah dari catatan masa lalu, tetapi mewarisi inefisiensi lama.',
              'Stopwatch Time Study (STS): pengamatan langsung siklus berulang; akurat jika jumlah siklus memadai dan operator terlatih.',
              'Predetermined Time Standard (PTS, mis. MTM): menyusun waktu standar dari tabel gerak dasar bahkan SEBELUM lini produksi dibangun.',
              'Work Sampling: pengamatan acak berkala untuk mengestimasi proporsi waktu produktif vs menganggur pada tim besar atau tugas tak berulang.',
            ],
          },
          {
            heading: '7 Langkah STS & Koneksi Biaya (PIE)',
            body: 'Select → Define → Obtain & Record → Extend → Measure → Compute → Determine. Semakin akurat Time Study memangkas pemborosan, semakin rendah biaya variabel tenaga kerja per unit (AVC) sehingga titik impas (BEP) pabrik turun.',
          },
        ],
        derivationSteps: [
          {
            label: 'Estimasi Waktu Standar via Work Sampling',
            explanation: 'Pada Work Sampling dengan proporsi waktu produktif p, total waktu observasi T, rating rata-rata PR, dan output N unit:',
            latex: 'NT = \\frac{T \\cdot p \\cdot PR}{N}, \\quad ST = NT \\times AF',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Menetapkan waktu standar lini baru sebelum pabrik beroperasi',
          problem:
            'Pabrik ponsel baru belum punya lini fisik sama sekali, tetapi manajemen sudah harus menghitung estimasi jumlah operator dan biaya tenaga kerja per unit untuk proposal investasi. Metode pengukuran kerja mana yang paling tepat?',
          steps: [
            { label: 'Eliminasi metode yang butuh operasi aktual', explanation: 'Historical, STS, dan Work Sampling membutuhkan pekerja nyata yang sedang bekerja di lini.' },
            { label: 'Pilih metode sintetis berbasis desain gerak', explanation: 'Predetermined Time Standard (PTS) menghitung waktu dari gambar kerja dan tabel gerakan baku.' },
          ],
          conclusion: 'Predetermined Time Standard (PTS).',
        },
        vizType: 'ind_timestudy',
        vizMode: 'steps',
        vizTitle: 'Alur 7 Langkah Stopwatch Time Study',
        vizCaption: 'Pelajari tiap tahap pelaksanaan STS sebelum melakukan perhitungan.',
        questionIds: ['iq-06-1', 'iq-06-2', 'iq-06-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Time Study', page: '60–62' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-06-l2',
        topicId: 'ind-06',
        order: 2,
        title: 'Kalkulasi OT, NT & Dual Allowance (1+A vs 1/(1−A))',
        kind: 'exploration',
        durationMinutes: 15,
        learningObjectives: [
          'Menjelaskan secara matematis mengapa AF_day = 1/(1−A) selalu lebih besar dari AF_job = 1+A.',
          'Menghitung ST, kapasitas unit/jam, jumlah operator, dan upah per unit untuk kedua konvensi.',
        ],
        intro:
          'Mengapa ada DUA rumus Allowance Factor? Perbedaannya terletak pada penyebut persentase kelonggaran (A). Jika perusahaan berkata "tambah 20% dari waktu kerja bersih", gunakan AF_job = 1 + 0,20 = 1,20. Jika perusahaan berkata "20% dari total jam shift 8 jam (96 menit) adalah waktu istirahat/kebutuhan pribadi", artinya waktu kerja efektif hanya 80%, sehingga waktu baku harus dibagi 0,80: AF_day = 1 / (1 − 0,20) = 1,25.',
        exploration: [
          {
            heading: 'Pembuktian Perbedaan Logis 1+A vs 1/(1−A)',
            body: 'Untuk nilai A = 20% dalam 1 shift = 480 menit: jika AF_job dipakai (ST = 1,20 × NT), waktu kerja efektif = 480 / 1,20 = 400 menit (sisa istirahat 80 menit = 16,67% dari shift!). Sebaliknya jika AF_day dipakai (ST = NT / 0,80 = 1,25 × NT), waktu kerja efektif = 480 / 1,25 = 384 menit (sisa istirahat 96 menit = TEPAT 20% dari shift!).',
          },
        ],
        derivationSteps: [
          {
            label: 'Menurunkan AF_day dari Proporsi Hari Kerja',
            explanation: 'Misalkan proporsi waktu istirahat/allowance terhadap total waktu shift (ST) adalah A. Maka ST − NT = A · ST.',
            latex: 'ST - NT = A \\cdot ST \\implies ST(1 - A) = NT \\implies ST = \\frac{NT}{1 - A}',
          },
          {
            label: 'Membandingkan AF_day dan AF_job Secara Aljabar',
            explanation: 'Untuk setiap 0 < A < 1, hasil kali (1+A)(1−A) = 1 − A² < 1 sehingga 1/(1−A) selalu lebih ketat/besar.',
            latex: '\\frac{1}{1 - A} - (1 + A) = \\frac{A^2}{1 - A} > 0',
          },
        ],
        keyFormulas: [
          { label: 'Dual AF', latex: 'ST_{\\text{job}} = NT(1+A), \\quad ST_{\\text{day}} = \\frac{NT}{1-A}' },
          { label: 'Selisih eksak', latex: 'AF_{\\text{day}} - AF_{\\text{job}} = \\frac{A^2}{1-A}' },
        ],
        workedExample: {
          title: 'Dampak pilihan konvensi AF terhadap biaya tenaga kerja tahunan',
          problem:
            'Sebuah elemen perakitan memiliki NT = 40 detik, Allowance A = 20%. Target tahunan pabrik = 1.000.000 unit, tarif upah operator = Rp36.000/jam (Rp10/detik). Berapa selisih total biaya tenaga kerja antara AF_day dan AF_job?',
          steps: [
            { label: 'Hitung ST_job dan ST_day', explanation: 'ST_job = 40 × 1,20 = 48 dtk; ST_day = 40 / 0,80 = 50 dtk.' },
            { label: 'Hitung selisih waktu & biaya per unit', explanation: 'Selisih 2 detik/unit × Rp10/detik = Rp20/unit.' },
            { label: 'Kalikan dengan volume 1 juta unit', explanation: '1.000.000 × Rp20 = Rp20.000.000/tahun.' },
          ],
          conclusion: 'Beda asumsi basis allowance sebesar 2 detik/unit menghasilkan selisih anggaran Rp20 juta/tahun!',
        },
        vizType: 'ind_timestudy',
        vizMode: 'calculator',
        vizTitle: 'Kalkulator Interaktif Dual Allowance',
        vizCaption: 'Masukkan observasi dipisahkan koma dan bandingkan hasil kedua konvensi secara langsung.',
        questionIds: ['iq-06-4', 'iq-06-5', 'iq-06-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Time Study', page: '62–63' },
        verificationStatus: 'mathematically_validated',
      },
      {
        id: 'ind-06-l3',
        topicId: 'ind-06',
        order: 3,
        title: 'Checkpoint: Numerik Time Study',
        kind: 'checkpoint',
        durationMinutes: 15,
        learningObjectives: [
          'Menyelesaikan soal numerik multi-tahap Time Study termasuk penyaringan outlier, dual AF, kebutuhan operator, dan Work Sampling.',
        ],
        intro: 'Ujian bertingkat ini menguji ketelitian hitung Anda mulai dari OT–NT–ST dasar hingga kasus sintesis multi-stasiun, Work Sampling, dan dampak biaya tenaga kerja.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Lupa membuang observasi yang disertai gangguan abnormal (mesin macet, operator berhenti menerima telepon) sebelum menghitung OT. 2) Salah memakai AF_job ketika soal tegas menyatakan "% dari total jam kerja/shift" (seharusnya AF_day = 1/(1−A)). 3) Membulatkan ke bawah jumlah operator (misal 2,1 operator dibulatkan jadi 2 — akibatnya target shift pasti meleset!). 4) Lupa menyamakan satuan detik vs menit.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Multi-elemen dengan rating berbeda per elemen',
          problem:
            'Satu siklus punya 2 elemen: Elemen A (OT = 20 dtk, PR = 120%), Elemen B (OT = 30 dtk, PR = 80%). Jika Allowance A = 10% (basis pekerjaan), berapa ST total siklus?',
          steps: [
            { label: 'Hitung NT per elemen secara terpisah', explanation: 'NT_A = 20 × 1,20 = 24 dtk; NT_B = 30 × 0,80 = 24 dtk. Total NT = 48 dtk.' },
            { label: 'Terapkan AF_job = 1,10', explanation: 'ST = 48 × 1,10 = 52,8 dtk.', math: 'ST = 52{,}8 \\text{ detik}' },
          ],
          conclusion: 'Waktu Baku total siklus = 52,8 detik (jangan merata-ratakan PR sebelum mengalikan OT tiap elemen jika durasi elemen berbeda!).',
        },
        vizType: 'ind_timestudy',
        vizMode: 'calculator',
        vizTitle: 'Verifikasi Perhitungan Time Study',
        vizCaption: 'Cek hasil numerik untuk menguji pemahaman.',
        questionIds: ['iq-06-7', 'iq-06-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Time Study', page: '60–63' },
        verificationStatus: 'mathematically_validated',
      },
    ],
  },
  {
    id: 'ind-07',
    worldId: 'industrial',
    order: 7,
    title: 'Business Model Canvas',
    englishTerm: '9-Block Business Model Canvas',
    unitName: 'Unit 2: Strategi & Bisnis',
    unitOrder: 2,
    summary:
      'Visualisasi 9 blok bangunan BMC (Customer Segments, Value Propositions, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, Cost Structure) dan uji kelayakan unit economics.',
    whyItMatters:
      'Menghubungkan keputusan operasional lantai pabrik (biaya, mitra, sumber daya) langsung dengan nilai yang benar-benar dibayar oleh segmen pelanggan.',
    estimatedMinutes: 34,
    vizType: 'ind_bmc',
    vizTitle: 'Interactive 9-Block Business Model Canvas',
    vizCaption: 'Klik masing-masing blok BMC untuk memahami pertanyaan kunci, hubungan ke blok lain, dan contoh bisnis.',
    keyConcepts: [
      'Sisi kanan (5 blok) berfokus pada penciptaan nilai & pasar: CS, VP, CH, CR, RS',
      'Sisi kiri (4 blok) berfokus pada efisiensi infrastruktur & biaya: KR, KA, KP, Cost Structure',
      'Pembeda kritis: KR = aset/orang/kekayaan intelektual (kata benda); KA = proses/aksi inti (kata kerja); KP = pihak ketiga eksternal',
      'Model bisnis yang sehat menyelaraskan VP dengan CS sekaligus menjaga unit economics (LTV > CAC dan Margin RS > Cost)',
    ],
    keyFormulas: [
      { label: 'Unit Economics dasar (kelayakan BMC)', latex: '\\text{Margin Kontribusi} = P_{\\text{RS}} - C_{\\text{VC}}, \\quad \\frac{\\text{LTV}}{\\text{CAC}} \\ge 3' },
    ],
    workedExample: {
      title: 'Membedah model bisnis katering sehat berbasis langganan',
      problem:
        'Sebuah startup katering sehat di Jakarta menetapkan harga langganan Rp1,5 juta/bulan (margin kontribusi Rp450.000/bulan) dengan rata-rata pelanggan bertahan 5 bulan. Biaya iklan & promo untuk mendapatkan 1 pelanggan baru (CAC) adalah Rp600.000. Klasifikasikan komponen utamanya ke blok BMC dan uji apakah model bisnisnya sehat.',
      steps: [
        { label: 'Klasifikasi blok kunci', explanation: 'Skema langganan bulanan = Revenue Streams; dapur tersertifikasi & ahli gizi = Key Resources; memasak higienis & optimasi rute kurir = Key Activities; pemasok sayur hidroponik = Key Partnerships.' },
        { label: 'Hitung Lifetime Value (LTV) & rasio LTV/CAC', explanation: 'LTV = Rp450.000 × 5 = Rp2.250.000.', math: '\\frac{\\text{LTV}}{\\text{CAC}} = \\frac{2.250.000}{600.000} = 3{,}75' },
      ],
      conclusion: 'Rasio LTV/CAC = 3,75 (sehat, > 3). Jika Customer Relationships memburuk sehingga retensi turun jadi 1 bulan, LTV anjlok ke Rp450.000 < CAC Rp600.000 dan bisnis merugi di tiap pelanggan baru!',
    },
    prerequisites: ['ind-03'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — J. Business Model Canvas',
      page: '67–68',
      note: 'Definisi, pertanyaan kunci, dan contoh ke-9 blok BMC.',
    },
    lessons: [
      {
        id: 'ind-07-l1',
        topicId: 'ind-07',
        order: 1,
        title: 'Sisi Nilai & Pelanggan (5 Blok Kanan)',
        kind: 'concept',
        durationMinutes: 11,
        learningObjectives: [
          'Membedakan CS, VP, CH, CR, dan RS serta mekanisme saling menguncinya.',
          'Menghubungkan kekuatan Value Proposition dengan elastisitas permintaan di Ekonomi.',
        ],
        intro:
          'Lima blok sisi kanan BMC menjawab logika "otak kanan" bisnis: siapa yang mau membayar (CS), masalah apa yang mereka hadapi dan bagaimana produk menyelesaikannya (VP), lewat jalur apa produk diantar (CH), bagaimana menjaga mereka tetap membeli (CR), dan bagaimana uang masuk (RS).',
        exploration: [
          {
            heading: 'Pembeda Tajam 5 Blok Sisi Kanan',
            body: 'Banyak peserta salah menukar Channels dan Customer Relationships:',
            bullets: [
              'Customer Segments (CS): bukan "semua orang", melainkan kelompok spesifik dengan masalah serupa (contoh: B2B jaringan kafe vs konsumen rumah tangga).',
              'Value Propositions (VP): bukan daftar fitur teknis semata, melainkan alasan mengapa pelanggan memilih Anda dibanding pesaing (hemat waktu, lebih tahan lama, lebih murah).',
              'Channels (CH): jembatan distribusi & komunikasi (armada pengiriman, website, marketplace, toko ritel).',
              'Customer Relationships (CR): mekanisme akuisisi, retensi, dan upselling (akun manajer khusus, komunitas, poin loyalitas, layanan otomatis).',
              'Revenue Streams (RS): cara menangkap nilai uang — sekali beli (asset sale), sewa/leasing, langganan (subscription), biaya pemakaian (usage fee), atau lisensi.',
            ],
          },
          {
            heading: 'Koneksi ke Ilmu Ekonomi (PIE)',
            body: 'Value Proposition yang tajam dan sulit ditiru menggeser kurva permintaan ke kanan sekaligus membuat permintaan menjadi lebih inelastis (|Ed| < 1), sehingga perusahaan punya kekuatan penetapan harga lebih baik.',
          },
        ],
        derivationSteps: [
          {
            label: 'Tes Koherensi Sisi Kanan (Value Fit)',
            explanation: 'Setiap VP wajib memiliki minimal satu CS yang jelas dan mekanisme RS yang masuk akal.',
            latex: '\\text{CS} \\xleftarrow{\\text{masalah}} \\text{VP} \\xrightarrow{\\text{CH}} \\text{Transaksi (RS)} \\xrightarrow{\\text{CR}} \\text{Repeat Order}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Multi-sided platform (marketplace logistik)',
          problem:
            'Sebuah aplikasi aggregator ekspedisi mempertemukan UMKM pengirim paket dan perusahaan kurir. Apakah mereka punya satu atau dua Customer Segments, dan di blok mana skema komisi 8% per resi dicatat?',
          steps: [
            { label: 'Identifikasi ketergantungan kedua pihak', explanation: 'Platform tidak bernilai bagi UMKM tanpa adanya kurir, dan tidak bernilai bagi kurir tanpa UMKM. Keduanya adalah CS yang saling bergantung.' },
            { label: 'Identifikasi aliran kas masuk', explanation: 'Komisi transaksi 8% per resi adalah mekanisme monetisasi (brokerage fee).' },
          ],
          conclusion: 'Dua Customer Segments (multi-sided platform); komisi 8% masuk Revenue Streams.',
        },
        vizType: 'ind_bmc',
        vizMode: 'right',
        vizTitle: 'BMC 9 Blok — Sorotan Sisi Pasar',
        vizCaption: 'Klik blok kanan (VP, CS, CH, CR, RS) untuk membaca key questions.',
        questionIds: ['iq-07-1', 'iq-07-2', 'iq-07-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — J (BMC)', page: '67–68' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-07-l2',
        topicId: 'ind-07',
        order: 2,
        title: 'Sisi Infrastruktur & Biaya (4 Blok Kiri)',
        kind: 'exploration',
        durationMinutes: 11,
        learningObjectives: [
          'Membedakan Key Resources, Key Activities, Key Partnerships, dan Cost Structure (Cost-driven vs Value-driven).',
          'Mengevaluasi risiko outsourcing dan ketergantungan mitra kunci.',
        ],
        intro:
          'Sisi kanan adalah "panggung depan" yang dilihat pelanggan; sisi kiri adalah "mesin di belakang layar" yang menentukan apakah janji Value Proposition benar-benar bisa ditepati tanpa membuat perusahaan bangkrut.',
        exploration: [
          {
            heading: 'Aturan Tata Bahasa & Logika 4 Blok Kiri',
            body: 'Gunakan pola ini untuk menghindari salah kamar:',
            bullets: [
              'Key Resources (KR — kata benda): aset fisik (pabrik, mesin CNC), intelektual (paten, resep, data), manusia (insinyur ahli), dan finansial (lini kredit).',
              'Key Activities (KA — kata kerja): proses krusial yang wajib dieksekusi sendiri — produksi, pemecahan masalah (konsultan), atau pemeliharaan platform.',
              'Key Partnerships (KP — pihak ketiga): pemasok strategis, mitra distribusi, atau aliansi riset untuk menghemat modal, menekan risiko, atau mengakses sumber daya langka.',
              'Cost Structure (CStr): biaya tetap & variabel dari menjalankan KR, KA, dan KP. Pilih dominasi Cost-Driven (efisiensi biaya ekstrem, mis. maskapai hemat) atau Value-Driven (layanan & inovasi premium).',
            ],
          },
          {
            heading: 'Studi Kasus: Peternakan Ayam Petelur Modern',
            body: 'Kandang closed-house & izin usaha = KR. Pengendalian biosekuriti, pakan harian, dan grading telur = KA. Distributor pakan, pemasok vaksin/obat unggas, dan koperasi peternak = KP. Pembelian pakan (~65% biaya) dan listrik ventilasi = Cost Structure.',
          },
        ],
        derivationSteps: [
          {
            label: 'Rasio Efisiensi Sisi Kiri terhadap Pendapatan',
            explanation: 'Ketika biaya pakan (KP) naik 10%, dampaknya ke margin kotor langsung terlihat bila proporsi biaya pakan 65%.',
            latex: '\\Delta \\text{Biaya Total} = 0{,}65 \\times 10\\% = +6{,}5\\% \\text{ (menekan margin langsung)}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Keputusan Cost-Driven vs Value-Driven',
          problem:
            'Dua pabrik sepatu menjalankan BMC berbeda: Pabrik A memakai mesin otomatis bervolume besar untuk pasar massal dengan margin tipis (Rp15.000/pasang). Pabrik B mempekerjakan pengrajin kulit handmade untuk sepatu kustom seharga Rp2,5 juta/pasang. Bagaimana perbedaan Cost Structure dan KR keduanya?',
          steps: [
            { label: 'Bandingkan struktur biaya', explanation: 'Pabrik A didominasi Cost-Driven (biaya tetap mesin tinggi, mengejar economies of scale). Pabrik B didominasi Value-Driven (biaya bahan premium dan upah ahli tinggi).' },
            { label: 'Bandingkan Key Resources', explanation: 'Pabrik A bertumpu pada mesin & sistem distribusi; Pabrik B bertumpu pada keterampilan pengrajin & citra merek.' },
          ],
          conclusion: 'Setiap komponen BMC harus konsisten satu arah: tidak bisa menjanjikan sepatu kustom (Value-Driven) namun memotong semua biaya pelatihan pengrajin.',
        },
        vizType: 'ind_bmc',
        vizMode: 'left',
        vizTitle: 'BMC 9 Blok — Sorotan Sisi Operasi',
        vizCaption: 'Klik blok kiri (KP, KA, KR, Cost Structure) untuk menelaah contoh manufaktur.',
        questionIds: ['iq-07-4', 'iq-07-5', 'iq-07-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — J (BMC)', page: '68' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-07-l3',
        topicId: 'ind-07',
        order: 3,
        title: 'Checkpoint: Pemetaan 9 Blok BMC',
        kind: 'checkpoint',
        durationMinutes: 12,
        learningObjectives: [
          'Mengklasifikasikan elemen model bisnis kompleks ke 9 blok BMC secara presisi.',
          'Mendiagnosis ketidakcocokan (misalignment) antar blok BMC dan kelayakan unit economics.',
        ],
        intro: 'Ujian bertingkat ini menguji pemahaman Anda mulai dari klasifikasi 9 blok dasar hingga diagnosis risiko model bisnis dan strategi monetisasi kompleks.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Memasukkan pemasok ke Cost Structure padahal entitas pemasoknya adalah Key Partnerships (hanya TAGIHAN/BIAYA pembeliannya yang masuk Cost Structure!). 2) Menaruh "program poin loyalitas" ke Channels (seharusnya Customer Relationships). 3) Menyebut fitur teknis sebagai Value Proposition tanpa kaitan ke masalah Customer Segment.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Model Freemium & titik impas subsidi silang',
          problem:
            'Aplikasi SaaS menawarkan versi gratis kepada 10.000 pengguna (biaya server Rp5.000/pengguna/bulan) dan versi berbayar Rp100.000/bulan. Minimal berapa persen pengguna harus konversi ke berbayar hanya untuk menutup biaya server gratis?',
          steps: [
            { label: 'Hitung total biaya server semua pengguna', explanation: '10.000 × Rp5.000 = Rp50.000.000/bulan.' },
            { label: 'Bagi dengan harga berbayar per pengguna', explanation: '50.000.000 / 100.000 = 500 pengguna berbayar.' },
          ],
          conclusion: 'Minimal 5% tingkat konversi (500/10.000) hanya untuk BEP server — sebelum menghitung biaya gaji dan pemasaran.',
        },
        vizType: 'ind_bmc',
        vizMode: 'all',
        vizTitle: 'Kanvas BMC Lengkap',
        vizCaption: 'Tinjau seluruh 9 blok secara utuh.',
        questionIds: ['iq-07-7', 'iq-07-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — J (BMC)', page: '67–68' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'ind-08',
    worldId: 'industrial',
    order: 8,
    title: 'Dimensi Kualitas',
    englishTerm: '8 Dimensions of Quality (Garvin)',
    unitName: 'Unit 3: Rekayasa Kerja & Kualitas',
    unitOrder: 3,
    summary:
      '8 Dimensi Kualitas Produk Garvin: Performance, Features, Reliability, Conformance, Durability, Serviceability, Aesthetics, dan Perceived Quality beserta trade-off desain dan biaya kualitas.',
    whyItMatters:
      'Mencegah pemahaman sempit bahwa kualitas hanya berarti "nol cacat di pabrik" — perusahaan pemenang memilih kombinasi dimensi yang paling dihargai segmen pasarnya.',
    estimatedMinutes: 34,
    vizType: 'ind_quality',
    vizTitle: 'Radar Chart 8 Dimensi Kualitas (Data Ilustratif)',
    vizCaption: 'Atur skor tiap dimensi untuk membandingkan profil produk Ekonomis vs Premium (ilustratif).',
    vizIsIllustrative: true,
    keyConcepts: [
      '8 dimensi kualitas: Performance, Features, Reliability, Conformance, Durability, Serviceability, Aesthetics, dan Perceived Quality',
      'Reliability (peluang tidak gagal dalam selang waktu tertentu) berbeda dengan Durability (total umur pakai teknis/ekonomis)',
      'Conformance adalah kesesuaian produk aktual terhadap batas toleransi spesifikasi rekayasa',
      'Trade-off biaya kualitas (Cost of Quality): Prevention & Appraisal Cost lebih murah dibanding Internal/External Failure Cost',
    ],
    keyFormulas: [
      { label: 'Model keandalan eksponensial sederhana', latex: 'R(t) = e^{-\\lambda t} = e^{-t / \\text{MTBF}}' },
      { label: 'Tingkat kesesuaian spesifikasi (yield)', latex: '\\text{Yield} = \\frac{N_{\\text{dalam toleransi}}}{N_{\\text{total produksi}}} \\times 100\\%' },
    ],
    workedExample: {
      title: 'Membedakan Reliability vs Durability pada lampu LED',
      problem:
        'Pabrik menguji dua merek lampu LED. Merek A dirancang menyala 10.000 jam tetapi 18% unitnya mati sebelum 1.000 jam karena sambungan solder buruk. Merek B dirancang menyala 5.000 jam tetapi 99,5% unitnya bertahan mulus melewati 4.500 jam. Bandingkan keduanya pada dimensi Durability dan Reliability.',
      steps: [
        { label: 'Nilai Durability (total umur pakai)', explanation: 'Merek A memiliki umur pakai desain lebih panjang (10.000 jam vs 5.000 jam).' },
        { label: 'Nilai Reliability (konsistensi bebas gagal)', explanation: 'Merek B jauh lebih andal karena peluang kegagalan dini sangat rendah (0,5% vs 18%).' },
      ],
      conclusion: 'Merek A unggul di Durability (umur panjang secara teori), sedangkan Merek B unggul jauh di Reliability (konsisten tanpa gagal saat dipakai).',
    },
    prerequisites: [],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — Dimensi Kualitas',
      page: '46',
      note: 'Seluruh 8 dimensi kualitas cocok tepat dengan daftar Garvin.',
    },
    lessons: [
      {
        id: 'ind-08-l1',
        topicId: 'ind-08',
        order: 1,
        title: 'Memahami 8 Dimensi Kualitas Produk',
        kind: 'concept',
        durationMinutes: 11,
        learningObjectives: [
          'Membedakan kedelapan dimensi kualitas Garvin tanpa tertukar pada pasangan yang mirip.',
          'Mengaitkan tiap dimensi dengan metrik kuantitatif rekayasa atau persepsi pelanggan.',
        ],
        intro:
          'Dua produk bisa sama-sama "berkualitas" namun dengan wajah berbeda. Sebuah mobil keluarga Jepang mungkin menang di Reliability dan Serviceability, sementara mobil sport Eropa menang di Performance, Aesthetics, dan Perceived Quality.',
        exploration: [
          {
            heading: 'Empat Pasangan yang Paling Sering Tertukar',
            body: 'Uji kata kunci pembeda berikut pada setiap kasus:',
            bullets: [
              'Performance (karakteristik fungsi inti: kecepatan, resolusi, konsumsi bahan bakar) vs Features (tambahan opsional: mode pemanas kursi, wireless charging).',
              'Reliability (seberapa jarang produk gagal/berhenti dalam periode operasi tertentu — diukur via MTBF) vs Durability (seberapa lama umur pakai total sebelum harus diganti total).',
              'Conformance (kepatuhan pada batas toleransi gambar teknik/SOP di lantai pabrik) vs Perceived Quality (kesan/reputasi kualitas akibat merek, iklan, atau pengalaman masa lalu).',
              'Serviceability (kecepatan, biaya, dan kemudahan perbaikan/ketersediaan suku cadang — diukur via MTTR) vs Aesthetics (tampilan, suara, bau, rasa, ergonomi sensorik).',
            ],
          },
        ],
        derivationSteps: [
          {
            label: 'Hubungan Reliability, Serviceability & Ketersediaan',
            explanation: 'Pelanggan industri sering menilai produk dari Availability — gabungan langsung Reliability (MTBF) dan Serviceability (MTTR).',
            latex: '\\text{Availability} = \\frac{\\text{MTBF}}{\\text{MTBF} + \\text{MTTR}}',
          },
        ],
        keyFormulas: [
          { label: 'Keandalan sistem seri (2 komponen)', latex: 'R_{\\text{seri}} = R_1 \\times R_2' },
        ],
        workedExample: {
          title: 'Dampak komponen seri terhadap Reliability',
          problem:
            'Sebuah mesin kopi otomatis terdiri atas 2 modul seri: pompa (R = 0,95) dan pemanas (R = 0,90). Jika salah satu rusak maka mesin berhenti. Berapa Reliability total mesin?',
          steps: [
            { label: 'Kalikan peluang tidak gagal tiap komponen independen', explanation: 'Mesin hanya bekerja bila KEDUANYA bekerja.', math: 'R_{\\text{total}} = 0{,}95 \\times 0{,}90 = 0{,}855 = 85{,}5\\%' },
          ],
          conclusion: 'Menambah banyak Features tanpa menjaga Reliability setiap komponen justru menurunkan keandalan total sistem secara drastis!',
        },
        vizType: 'ind_quality',
        vizMode: 'explore',
        vizTitle: 'Profil 8 Dimensi Kualitas',
        vizCaption: 'Pilih dimensi pada panel untuk melihat definisi dan contoh industri.',
        questionIds: ['iq-08-1', 'iq-08-2', 'iq-08-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Dimensi Kualitas', page: '46' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-08-l2',
        topicId: 'ind-08',
        order: 2,
        title: 'Radar Profil Produk Ekonomis vs Premium',
        kind: 'exploration',
        durationMinutes: 11,
        learningObjectives: [
          'Menganalisis trade-off strategis mengapa produk tidak mengejar skor 10/10 di seluruh 8 dimensi.',
          'Menghubungkan Conformance dengan Cost of Quality (Biaya Pencegahan vs Kegagalan).',
        ],
        intro:
          'Mencoba unggul maksimum di ke-8 dimensi sekaligus membuat harga produk meledak dan sulit laku. Keputusan rekayasa kualitas yang cerdas adalah memilih 2–3 dimensi pembeda utama (order winners) sambil menjaga dimensi dasar pada level layak (order qualifiers).',
        exploration: [
          {
            heading: 'Trade-off Posisi Pasar & Biaya Kualitas (Cost of Quality)',
            body: 'Pada segmen alat berat tambang, Reliability, Durability, dan Serviceability adalah harga mati — Aesthetics nomor delapan. Sebaliknya pada botol parfum mewah, Aesthetics dan Perceived Quality mendominasi. Sementara itu di lantai pabrik, kegagalan Conformance sebelum pengiriman (Internal Failure: scrap/rework) jauh lebih murah daripada kegagalan setelah sampai di pelanggan (External Failure: recall & kerusakan reputasi).',
          },
        ],
        derivationSteps: [
          {
            label: 'Komposisi Cost of Quality (COQ)',
            explanation: 'Total biaya kualitas meliputi biaya baik (Conformance Cost) dan biaya buruk (Non-Conformance Cost).',
            latex: '\\text{COQ} = (C_{\\text{prevention}} + C_{\\text{appraisal}}) + (C_{\\text{int. failure}} + C_{\\text{ext. failure}})',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Aturan 1–10–100 dalam kegagalan Conformance',
          problem:
            'Sebuah baut presisi melenceng 0,4 mm dari spesifikasi. Jika dicegah lewat kalibrasi mesin di awal = Rp10.000/batch; jika terdeteksi di inspeksi akhir (rework) = Rp100.000; jika lolos hingga membuat mesin klien rusak di lapangan = Rp1.000.000. Dimensi apa yang gagal dan kategori COQ apa yang melonjak?',
          steps: [
            { label: 'Identifikasi dimensi', explanation: 'Ketidaksesuaian dimensi fisik terhadap gambar teknik = Conformance.' },
            { label: 'Identifikasi kategori biaya kualitas', explanation: 'Klaim garansi dan kerusakan mesin klien di lapangan = External Failure Cost (100× lebih mahal dari pencegahan).' },
          ],
          conclusion: 'Kegagalan Conformance memicu lonjakan External Failure Cost — bukti mengapa investasi pencegahan selalu menghemat biaya total.',
        },
        vizType: 'ind_quality',
        vizMode: 'radar',
        vizTitle: 'Radar Perbandingan (Data Ilustratif)',
        vizCaption: 'Geser skor dimensi untuk membandingkan posisi kualitas dua produk.',
        questionIds: ['iq-08-4', 'iq-08-5', 'iq-08-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Dimensi Kualitas', page: '46' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-08-l3',
        topicId: 'ind-08',
        order: 3,
        title: 'Checkpoint: Identifikasi Dimensi Kualitas',
        kind: 'checkpoint',
        durationMinutes: 12,
        learningObjectives: [
          'Mendiagnosis dimensi kualitas paling akurat dari kasus kompleks & menganalisis trade-off antar dimensi.',
        ],
        intro: 'Ujian bertingkat ini menguji penguasaan 8 dimensi kualitas dari pengenalan konsep hingga analisis keandalan sistem seri/paralel dan dilema strategi kualitas.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Tertukar Conformance vs Reliability: produk bisa 100% sesuai gambar teknik saat keluar pabrik (Conformance tinggi), namun tetap mudah gagal saat dipakai di panas tinggi karena desain awalnya lemah (Reliability rendah). 2) Tertukar Durability vs Reliability: umur desain panjang tidak menjamin bebas gangguan dini. 3) Menyebut biaya servis murah sebagai Reliability — itu adalah Serviceability.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Paradox mobil mewah yang sering masuk bengkel',
          problem:
            'Sebuah mobil sport punya citra sangat prestisius dan tarikan luar biasa, tetapi sensor elektroniknya sering error setiap 3 bulan. Meski begitu, suku cadangnya mahal dan harus inden 2 minggu. Dimensi mana yang kuat vs lemah?',
          steps: [
            { label: 'Pisahkan tiap keluhan', explanation: 'Tarikan = Performance (kuat); citra merek = Perceived Quality (kuat); sensor sering error = Reliability (lemah); inden & biaya servis lama = Serviceability (lemah).' },
          ],
          conclusion: 'Kuat di Performance & Perceived Quality, lemah di Reliability & Serviceability.',
        },
        vizType: 'ind_quality',
        vizMode: 'radar',
        vizTitle: 'Ringkasan 8 Dimensi',
        vizCaption: 'Gunakan radar untuk mengecek ulang nama dimensi.',
        questionIds: ['iq-08-7', 'iq-08-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Dimensi Kualitas', page: '46' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'ind-09',
    worldId: 'industrial',
    order: 9,
    title: 'Introduction to Product Development',
    englishTerm: '7-Stage Product Dev & House of Quality (QFD)',
    unitName: 'Unit 3: Rekayasa Kerja & Kualitas',
    unitOrder: 3,
    summary:
      '7 tahapan pengembangan produk (Idea Generation → Screening → Concept Dev & Testing → Marketing/Business Analysis → Product Dev → Test Marketing → Commercialization) serta House of Quality (QFD).',
    whyItMatters:
      'Menyaring ide berisiko sedini mungkin sebelum biaya mold/pabrik terkunci, serta menerjemahkan suara pelanggan (WHATs) ke spesifikasi rekayasa terukur (HOWs).',
    estimatedMinutes: 40,
    vizType: 'ind_qfd',
    vizTitle: '7 Tahap Pengembangan Produk & House of Quality (QFD)',
    vizCaption: 'Jelajahi 7 tahap pengembangan produk (termasuk Gate Go/Kill) dan klik sel matriks korelasi QFD.',
    keyConcepts: [
      '7 tahap pengembangan produk berurutan dengan gerbang keputusan (Stage-Gate: Go / Kill / Hold / Recycle)',
      'Hukum biaya perubahan desain: biaya revisi di tahap ideasi jauh lebih murah dibanding revisi setelah tooling dan produksi massal',
      'House of Quality (QFD) menghubungkan Voice of Customer (WHATs berbobot wi) ke Engineering Characteristics (HOWs) melalui korelasi rij ∈ {0, 1, 3, 9}',
      'Atap (Roof Matrix) QFD mengungkap korelasi positif (sinergi) maupun negatif (trade-off teknis antar HOWs)',
    ],
    keyFormulas: [
      { label: 'Skor prioritas absolut HOW ke-j', latex: 'S_j = \\sum_{i=1}^{m} (w_i \\times r_{ij})' },
      { label: 'Bobot prioritas relatif HOW ke-j', latex: 'R_j = \\frac{S_j}{\\sum_k S_k} \\times 100\\%' },
    ],
    workedExample: {
      title: 'Prioritas desain termos kopi anti-bocor (QFD)',
      problem:
        'Dua kebutuhan pelanggan (WHATs): "tahan panas lama" (bobot w₁ = 5) dan "ringan dibawa" (w₂ = 4). Dua parameter teknis (HOWs): "tebal insulasi vakum" (korelasi: 9 dengan tahan panas, 1 dengan ringan) dan "paduan aluminium tipis" (korelasi: 3 dengan tahan panas, 9 dengan ringan). HOW mana yang prioritas #1, dan apa tanda di Roof Matrix antara keduanya?',
      steps: [
        {
          label: 'Hitung skor absolut S₁ (Tebal insulasi) dan S₂ (Aluminium tipis)',
          explanation: 'Kalikan bobot tiap kebutuhan dengan kekuatan korelasi (9/3/1) lalu jumlahkan.',
          math: 'S_1 = (5 \\times 9) + (4 \\times 1) = 49 \\quad | \\quad S_2 = (5 \\times 3) + (4 \\times 9) = 51',
        },
        {
          label: 'Hitung bobot relatif & evaluasi Roof Matrix',
          explanation: 'Total skor = 49 + 51 = 100 → Aluminium tipis 51%, Insulasi vakum 49%. Namun menipiskan dinding mengurangi ruang insulasi/ketahanan panas sehingga keduanya bertolak belakang.',
          math: '\\text{Roof Matrix} \\rightarrow \\text{korelasi negatif (trade-off)}',
        },
      ],
      conclusion: 'Paduan aluminium tipis unggul tipis (51% vs 49%), dan tanda negatif di atap memperingatkan tim desain untuk mencari kompromi material agar tetap ringan sekaligus tahan panas.',
    },
    prerequisites: ['ind-08'],
    contentVerified: true,
    verificationStatus: 'source_matched',
    sourceRef: {
      documentName: 'Materi Pengayaan & Kisi-kisi IE 101',
      section: 'PTSI — Product Development & QFD',
      page: 'Kisi-kisi hlm. 17–18 (Enrichment detail 7 tahap & QFD)',
      note: 'Topik tercantum di kisi-kisi resmi; rincian 7 tahap & House of Quality ditandai pengayaan terstruktur.',
    },
    lessons: [
      {
        id: 'ind-09-l1',
        topicId: 'ind-09',
        order: 1,
        title: '7 Tahapan Pengembangan Produk & Gerbang Evaluasi',
        kind: 'concept',
        durationMinutes: 13,
        learningObjectives: [
          'Mengurutkan 7 tahap pengembangan produk dari ideasi hingga komersialisasi.',
          'Menjelaskan fungsi keputusan Go/Kill/Recycle dan biaya keterlambatan revisi desain.',
        ],
        intro:
          'Banyak startup dan pabrik gagal bukan karena kurang ide kreatif, melainkan karena langsung menginvestasikan ratusan juta rupiah untuk cetakan pabrik (mold) tanpa terlebih dahulu menyaring ide dan menguji apakah pelanggan benar-benar bersedia membayar.',
        exploration: [
          {
            heading: 'Urutan 7 Tahap & Fungsi Penyaringannya',
            body: 'Klik tiap tahap pada diagram interaktif:',
            bullets: [
              '1. Idea Generation: mengumpulkan ide sebanyak mungkin (riset pelanggan, kompetitor, karyawan).',
              '2. Idea Screening: menyaring ide yang tidak selaras strategi/kapabilitas sebelum memakan anggaran riset.',
              '3. Concept Dev & Testing: mengubah ide menjadi konsep nyata & mengujinya ke target segmen (survei/mockup).',
              '4. Marketing Strategy & Business Analysis: proyeksi volume jual, biaya produksi, margin, dan BEP.',
              '5. Product Development: membuat prototipe fisik/digital yang teruji secara teknis dan keselamatan.',
              '6. Test Marketing: peluncuran terbatas (mis. hanya di 2 kota) untuk mengukur respons beli aktual.',
              '7. Commercialization: produksi massal, peluncuran nasional, dan rantai pasok penuh.',
            ],
          },
          {
            heading: 'Prinsip Biaya Perubahan 1 : 10 : 100',
            body: 'Merevisi dimensi botol di layar CAD (tahap Konsep) hanya butuh 1 jam kerja insinyur. Merevisinya setelah prototipe diuji memakan biaya 10× lipat. Merevisinya setelah cetakan baja pabrik dibuat dan stok terlanjur dikirim ke supermarket (Komersialisasi) memakan biaya 100× lipat hingga risiko recall.',
          },
        ],
        derivationSteps: [
          {
            label: 'Corong Inovasi (Innovation Funnel)',
            explanation: 'Rata-rata dari puluhan ide mentah, hanya sebagian kecil yang lolos tiap Gate hingga menjadi produk sukses di pasar.',
            latex: '\\text{Idea} \\xrightarrow{\\text{Gate}} \\text{Concept} \\xrightarrow{\\text{Gate}} \\text{Business Analysis} \\xrightarrow{\\text{Gate}} \\text{Launch}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Keputusan di tahap Business Analysis vs Test Marketing',
          problem:
            'Sebuah produk minuman botol fungsional sudah memiliki prototipe sempurna, tetapi hitungan proyeksi biaya menunjukkan HPP Rp14.000/botol padahal harga maksimum konsumen mau membayar hanya Rp12.000/botol. Aksi Stage-Gate apa yang tepat?',
          steps: [
            { label: 'Bandingkan biaya vs kesediaan bayar', explanation: 'Setiap botol terjual menghasilkan rugi Rp2.000 (margin kontribusi negatif).' },
            { label: 'Pilih keputusan Gate', explanation: 'Hentikan proyek (Kill) atau kembalikan ke desain ulang formula/kemasan (Recycle) — jangan diteruskan ke Test Marketing.' },
          ],
          conclusion: 'Kill atau Recycle di Business Analysis menyelamatkan perusahaan dari kerugian peluncuran massal.',
        },
        vizType: 'ind_qfd',
        vizMode: 'stages',
        vizTitle: 'Alur 7 Tahap Pengembangan Produk',
        vizCaption: 'Pilih tahap 1–7 untuk memeriksa output dan gerbang keputusannya.',
        questionIds: ['iq-09-1', 'iq-09-2', 'iq-09-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'Kisi-kisi IE Games 22nd Edition', section: 'PTSI — Product Development', page: '17–18' },
        verificationStatus: 'source_matched',
      },
      {
        id: 'ind-09-l2',
        topicId: 'ind-09',
        order: 2,
        title: 'House of Quality (QFD): WHATs ke HOWs',
        kind: 'exploration',
        durationMinutes: 14,
        learningObjectives: [
          'Menyusun matriks hubungan WHATs (suara pelanggan) × HOWs (parameter rekayasa terukur) dan menghitung prioritas relatif.',
          'Mendiagnosis korelasi negatif di Roof Matrix dan baris kosong (WHAT tanpa HOW).',
        ],
        intro:
          'Kalimat pelanggan sering kabur: "saya mau headset yang nyaman dan awet". Insinyur tidak bisa menggambar kata "nyaman" di pabrik! House of Quality (QFD) memaksa tim menerjemahkan kata kabur itu (WHATs) menjadi angka rekayasa terukur (HOWs): massa < 220 gram, gaya jepit busa < 3 N, daya tahan engsel > 10.000 tekukan.',
        exploration: [
          {
            heading: 'Tiga Sinyal Bahaya yang Langsung Terlihat di HOQ',
            body: 'Selain menghitung skor bobot HOWs, seorang IE membaca anomali matriks:',
            bullets: [
              'Baris kosong (WHAT tidak punya relasi ke HOW mana pun): kebutuhan penting pelanggan terabaikan oleh desain teknis!',
              'Kolom kosong (HOW tidak berhubungan dengan WHAT mana pun): potensi pemborosan rekayasa (over-engineering) yang menaikkan biaya tanpa dirasakan pelanggan.',
              'Korelasi negatif di Roof Matrix: menaikkan performa satu HOW justru merusak HOW lain (misal kapasitas baterai besar menambah bobot).',
            ],
          },
        ],
        derivationSteps: [
          {
            label: 'Perhitungan Prioritas Absolut & Relatif QFD',
            explanation: 'Skor absolut diperoleh dari dot product antara vektor bobot kepentingan pelanggan (w) dan kolom korelasi parameter teknis (r ∈ {0, 1, 3, 9}).',
            latex: 'S_j = \\sum_{i=1}^{m} w_i r_{ij}, \\quad R_j(\\%) = \\frac{S_j}{\\sum_j S_j} \\times 100\\%',
          },
        ],
        keyFormulas: [{ label: 'Skor prioritas HOW', latex: 'S_j = \\sum_i (w_i \\times r_{ij})' }],
        workedExample: {
          title: 'Prioritas 3 HOWs dengan normalisasi persen',
          problem:
            'Diketahui skor absolut 3 parameter rekayasa: Kekuatan Rangka = 80, Efisiensi Motor = 60, Ketebalan Cat = 20. Berapa persen prioritas relatif untuk Efisiensi Motor?',
          steps: [
            { label: 'Jumlahkan seluruh skor absolut', explanation: '80 + 60 + 20 = 160.' },
            { label: 'Bagi skor Efisiensi Motor dengan total', explanation: '60 / 160 = 0,375.', math: 'R_{\\text{motor}} = 37{,}5\\%' },
          ],
          conclusion: 'Efisiensi Motor menempati porsi prioritas 37,5% dari total anggaran fokus desain.',
        },
        vizType: 'ind_qfd',
        vizMode: 'hoq',
        vizTitle: 'House of Quality (QFD) Interaktif',
        vizCaption: 'Ubah kekuatan korelasi (9/3/1/0) untuk melihat pembaruan prioritas parameter rekayasa.',
        questionIds: ['iq-09-4', 'iq-09-5', 'iq-09-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'Materi Pengayaan Rekayasa Produk', section: 'QFD / House of Quality', page: 'Enrichment' },
        verificationStatus: 'mathematically_validated',
      },
      {
        id: 'ind-09-l3',
        topicId: 'ind-09',
        order: 3,
        title: 'Checkpoint: Product Development & QFD',
        kind: 'checkpoint',
        durationMinutes: 13,
        learningObjectives: [
          'Mengevaluasi keputusan Stage-Gate, perhitungan multi-WHAT×HOW, dan anomali matriks House of Quality.',
        ],
        intro: 'Ujian bertingkat ini menguji penguasaan 7 tahap pengembangan produk hingga perhitungan lengkap House of Quality dan interpretasi trade-off desain di Roof Matrix.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Menempatkan "ukuran layar 6,7 inci" sebagai WHAT — itu adalah HOW (spesifikasi teknis), bukan kebutuhan pelanggan! 2) Lupa mengalikan bobot pelanggan saat menjumlah kolom QFD (hanya menjumlah 9+3+1 tanpa w_i). 3) Membiarkan baris kosong pada kebutuhan prioritas tinggi (berarti produk gagal menjawab VoC).',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Mendeteksi over-engineering di matriks HOQ',
          problem:
            'Tim desain menambahkan lapisan karbon eksotis yang mahal pada penutup bawah blender (HOW #4), namun seluruh korelasinya terhadap 5 WHAT pelanggan bernilai 0. Rekomendasi rekayasa?',
          steps: [
            { label: 'Evaluasi nilai tambah pelanggan', explanation: 'Kolom bernilai 0 seluruhnya berarti fitur tersebut menaikkan HPP tanpa meningkatkan persepsi nilai pelanggan.' },
          ],
          conclusion: 'Eliminasi lapisan karbon (hilangkan waste/over-engineering) agar harga jual tetap kompetitif.',
        },
        vizType: 'ind_qfd',
        vizMode: 'hoq',
        vizTitle: 'Referensi HOQ',
        vizCaption: 'Verifikasi bobot WHATs × hubungan ke HOWs.',
        questionIds: ['iq-09-7', 'iq-09-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'Kisi-kisi IE Games 22nd Edition', section: 'PTSI — Product Development', page: '17–18' },
        verificationStatus: 'source_matched',
      },
    ],
  },
  {
    id: 'ind-10',
    worldId: 'industrial',
    order: 10,
    title: 'Implementation of Manage Process in Industry',
    englishTerm: 'Set Direction, Set Strategy & Direct Business',
    unitName: 'Unit 4: Operasi & Sistem Enterprise',
    unitOrder: 4,
    summary:
      'Kerangka Manage Process: 1. Set Direction (Visi & Misi), 2. Set Strategy (Value Proposition: Product Leadership, Operational Excellence, Customer Intimacy), 3. Direct Business (+ 3 hambatan eksekusi Kaplan & Norton), serta siklus PDCA sebagai pengayaan.',
    whyItMatters:
      'Visi tanpa eksekusi hanyalah poster dinding — topik ini menjelaskan mengapa hanya ~10% organisasi berhasil mengeksekusi strateginya dan bagaimana membenahinya.',
    estimatedMinutes: 38,
    vizType: 'ind_manage',
    vizTitle: 'Manage Process: Set Direction / Set Strategy / Direct Business (+ PDCA)',
    vizCaption: 'Jelajahi 3 pilar utama, 3 hambatan eksekusi Kaplan & Norton, serta tab terpisah PDCA sebagai pengayaan.',
    keyConcepts: [
      '1. Set Direction ("Where do we want to go?") — merumuskan Visi (masa depan) dan Misi (alasan eksistensi saat ini)',
      '2. Set Strategy ("How do we get there?") — memilih Value Proposition dominan: Product Leadership, Operational Excellence, atau Customer Intimacy',
      '3. Direct Business ("Are we doing it right?") — memonitor KPI dan mengatasi 3 hambatan eksekusi Kaplan & Norton: Vision (5%), People (25%), dan Management Barrier (85%)',
      'Pengayaan operasional: siklus PDCA (Plan–Do–Check–Act) menjaga perbaikan berkelanjutan di lantai kerja',
    ],
    keyFormulas: [
      { label: 'Model probabilitas keselarasan eksekusi (ilustratif)', latex: 'P_{\\text{selaras}} = P_{\\text{paham}} \\times P_{\\text{insentif}} \\times P_{\\text{review}}' },
    ],
    workedExample: {
      title: 'Mendiagnosis kegagalan strategi pada pabrik farmasi',
      problem:
        'Direksi menetapkan strategi Customer Intimacy untuk rumah sakit besar. Namun hasil audit menemukan: (1) hanya 5% apoteker/operator tahu prioritas strategi baru, (2) bonus sales tetap dihitung dari volume jual produk lama termurah, (3) rapat bulanan direksi habis 90% membahas laporan kas lalu dan 0 menit membahas strategi. Petakan ketiga masalah ke 3 Barriers Kaplan & Norton.',
      steps: [
        { label: 'Temuan (1): karyawan tidak memahami arah', explanation: 'Mirip statistik Vision Barrier (hanya 5% pekerja memahami strategi).' },
        { label: 'Temuan (2): insentif tidak selaras strategi', explanation: 'People Barrier (hanya 25% manajer/staf punya insentif terhubung strategi).' },
        { label: 'Temuan (3): eksekutif tidak rutin mengevaluasi strategi', explanation: 'Management Barrier (85% tim eksekutif membahas strategi < 1 jam/bulan).' },
      ],
      conclusion: 'Ketiga hambatan hadir sekaligus — perubahan paling cepat adalah menyelaraskan ulang KPI/bonus (People) dan mengalokasikan agenda khusus review strategi bulanan (Management).',
    },
    prerequisites: ['ind-01'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — Manage Process in Industry',
      page: '38–42',
      note: 'Set Direction, Set Strategy (3 Value Propositions), Direct Business + 3 Execution Barriers. PDCA = ENRICHMENT.',
    },
    lessons: [
      {
        id: 'ind-10-l1',
        topicId: 'ind-10',
        order: 1,
        title: 'Set Direction, Set Strategy & 3 Value Propositions',
        kind: 'concept',
        durationMinutes: 13,
        learningObjectives: [
          'Membedakan Set Direction, Set Strategy, dan Direct Business secara tegas.',
          'Menganalisis trade-off operasional dari Product Leadership, Operational Excellence, dan Customer Intimacy.',
        ],
        intro:
          'Banyak perusahaan gagal bukan karena strategi mereka jelek, melainkan karena mereka mencoba mengejar segalanya sekaligus: ingin paling murah seperti maskapai budget, paling inovatif seperti perusahaan teknologi top, sekaligus paling kustom seperti butik mewah. Tiga Value Propositions Treacy & Wiersema menuntut sistem operasi yang bertolak belakang.',
        exploration: [
          {
            heading: 'Tiga Value Propositions & Tuntutan Operasionalnya',
            body: 'Perusahaan unggul memilih SATU fokus dominan sambil menjaga dua lainnya pada ambang layak pasar:',
            bullets: [
              'Operational Excellence: unggul biaya total rendah, konsistensi tinggi, delivery cepat tanpa kejutan (contoh: minimarket jaringan besar, pabrik komponen standar). Sistem operasi: otomasi tinggi, variasi SKU ketat, lean.',
              'Product Leadership: unggul inovasi terdepan & kecepatan time-to-market (contoh: produsen chip/smartphone flagship). Sistem operasi: R&D agresif, toleransi eksperimen tinggi, struktur fleksibel.',
              'Customer Intimacy: unggul kustomisasi mendalam & hubungan jangka panjang satu-per-satu (contoh: perusahaan sistem ERP khusus atau bengkel mesin presisi kustom). Sistem operasi: desentralisasi kewenangan ke tim lapangan & analitik CRM.',
            ],
          },
        ],
        derivationSteps: [
          {
            label: 'Rantai Tiga Pertanyaan Inti Manage Process',
            explanation: 'Setiap keputusan manajerial harus menjawab tiga pertanyaan berurutan ini.',
            latex: '\\text{Set Direction (Ke mana?)} \\rightarrow \\text{Set Strategy (Bagaimana?)} \\rightarrow \\text{Direct Business (Sudah benar?)}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Konflik antara Operational Excellence dan kustomisasi penuh',
          problem:
            'Sebuah pabrik keramik lantai mengusung Operational Excellence (biaya unit termurah dengan batch 10.000 m² per warna). Tim sales mendadak menerima 20 pesanan kecil 100 m² warna kustom. Apa dampak operasionalnya?',
          steps: [
            { label: 'Hitung efek changeover/setup', explanation: 'Ganti warna membutuhkan pembersihan mesin berjam-jam sehingga waktu produksi efektif anjlok dan biaya per m² melonjak.' },
          ],
          conclusion: 'Menerima pesanan kecil kustom merusak inti Operational Excellence — jika ingin melayani kustom, harus melalui lini terpisah atau harga premium yang menutup biaya setup.',
        },
        vizType: 'ind_manage',
        vizMode: 'core',
        vizTitle: 'Tiga Pilar Resmi Manage Process',
        vizCaption: 'Klik Set Direction, Set Strategy, atau Direct Business untuk mempelajari komponennya.',
        questionIds: ['iq-10-1', 'iq-10-2', 'iq-10-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Manage Process', page: '38–40' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-10-l2',
        topicId: 'ind-10',
        order: 2,
        title: 'Direct Business, 3 Barriers & PDCA (Enrichment)',
        kind: 'exploration',
        durationMinutes: 13,
        learningObjectives: [
          'Mendiagnosis Vision Barrier (5%), People Barrier (25%), dan Management Barrier (85%) dalam studi kasus.',
          'Menerapkan siklus PDCA (Plan–Do–Check–Act) sebagai pengayaan perbaikan berkelanjutan.',
        ],
        intro:
          'Menurut temuan Kaplan & Norton, hanya sekitar 10% perusahaan yang sukses mengeksekusi strateginya — bukan karena strategi kurang brilian, melainkan karena tiga "jurang eksekusi" di antara ruang rapat direksi dan lantai operasi.',
        exploration: [
          {
            heading: 'Tiga Hambatan Eksekusi (Kaplan & Norton)',
            body: 'Perhatikan ketimpangan angka berikut dan logika mengatasinya:',
            bullets: [
              'Vision Barrier (hanya 5% paham): strategi hanya berbentuk slide jargon. Solusi: terjemahkan strategi menjadi target operasional konkret di tiap lini.',
              'People Barrier (hanya 25% insentif selaras): direksi teriak "tingkatkan kualitas", tapi bonus dibayar murni dari kuantitas unit! Solusi: tautkan evaluasi dan insentif dengan Balanced Scorecard.',
              'Management Barrier (85% eksekutif bahas strategi < 1 jam/bulan): rapat habis memadamkan krisis harian. Solusi: pisahkan rapat taktis mingguan dari rapat evaluasi strategi bulanan.',
            ],
          },
          {
            heading: 'Pengayaan: Siklus PDCA untuk Disiplin Eksekusi',
            body: 'Plan (identifikasi masalah & susun hipotesis akar sebab) → Do (uji coba perubahan skala kecil) → Check (bandingkan data hasil terhadap target) → Act (standarkan ke SOP jika berhasil, atau koreksi/ulangi siklus jika gagal).',
          },
        ],
        derivationSteps: [
          {
            label: 'Mengapa PDCA Wajib Berurutan ke Tahap Act',
            explanation: 'Banyak tim berhenti di Check ("oh, cacatnya turun minggu ini!"). Tanpa Act (pembakuan SOP & pelatihan), hasil akan merosot kembali ke level lama.',
            latex: '\\text{Plan} \\rightarrow \\text{Do (pilot)} \\rightarrow \\text{Check (data)} \\rightarrow \\text{Act (standardisasi SOP)}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'People Barrier pada operator mesin cetak',
          problem:
            'Pabrik menetapkan target "Zero Defect", tetapi skema bonus operator masih berbunyi "Rp500 untuk setiap karton yang selesai dikemas tanpa melihat lolos QC". Apa akar masalah eksekusinya?',
          steps: [
            { label: 'Bandingkan pernyataan visi vs struktur insentif', explanation: 'Pekerja rasional akan mengejar kecepatan dan menyembunyikan cacat demi bonus lebih besar.' },
          ],
          conclusion: 'People Barrier (insentif bertentangan dengan strategi kualitas). Ubah basis bonus ke "karton lolos QC (good output)".',
        },
        vizType: 'ind_manage',
        vizMode: 'pdca',
        vizTitle: 'Hambatan Eksekusi & Tab PDCA (Enrichment)',
        vizCaption: 'Berpindah antara tab Pilar Core, 3 Barriers, dan PDCA Enrichment.',
        questionIds: ['iq-10-4', 'iq-10-5', 'iq-10-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Direct Business', page: '41–42' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-10-l3',
        topicId: 'ind-10',
        order: 3,
        title: 'Checkpoint: Manage Process & Strategi',
        kind: 'checkpoint',
        durationMinutes: 12,
        learningObjectives: [
          'Mendiagnosis kombinasi pilar Manage Process, Value Proposition, 3 Barriers, dan siklus PDCA pada skenario kompleks.',
        ],
        intro: 'Ujian bertingkat ini menguji ketepatan Anda membedakan pilar inti Manage Process, konflik Value Proposition, 3 hambatan eksekusi, serta pengayaan PDCA.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Mengira PDCA adalah salah satu dari 3 pilar inti Manage Process (pilar inti = Set Direction, Set Strategy, Direct Business; PDCA = pengayaan perbaikan berkelanjutan). 2) Tertukar Vision Barrier (pekerja tidak paham) vs People Barrier (insentif tidak selaras) vs Management Barrier (pimpinan jarang membahas strategi). 3) Memaksa strategi biaya murah sambil menjanjikan layanan kustom tinggi tanpa pemisahan proses.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Dilema Resource Barrier & Management Barrier',
          problem:
            'Direksi meluncurkan program transformasi digital namun tidak pernah menyisihkan waktu lebih dari 15 menit per bulan untuk meninjau progresnya, serta memotong anggaran pelatihan. Hambatan mana yang menonjol?',
          steps: [
            { label: 'Periksa waktu agenda pimpinan', explanation: 'Pembahasan strategi < 1 jam/bulan oleh tim eksekutif merupakan ciri langsung Management Barrier (85%).' },
          ],
          conclusion: 'Management Barrier (kegagalan tata kelola waktu dan fokus eksekutif terhadap eksekusi strategi).',
        },
        vizType: 'ind_manage',
        vizMode: 'core',
        vizTitle: 'Ringkasan Manage Process',
        vizCaption: 'Tinjau pilar inti sebelum menjawab.',
        questionIds: ['iq-10-7', 'iq-10-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Manage Process', page: '38–42' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'ind-11',
    worldId: 'industrial',
    order: 11,
    title: 'Cluster Industry',
    englishTerm: 'Industrial Cluster, 9 Actors & Failure Factors',
    unitName: 'Unit 4: Operasi & Sistem Enterprise',
    unitOrder: 4,
    summary:
      'Definisi klaster industri (Roelandt & den Hertog, 1999), 9 aktor ekosistem, 4 aspek kinerja (Sosial, Lingkungan, Proses Bisnis Internal, Ekonomi), serta faktor kegagalan pengembangan klaster.',
    whyItMatters:
      'Menjelaskan mengapa kawasan industri yang sekadar "berdekatan secara fisik" sering mati, sedangkan ekosistem kolaboratif menciptakan efisiensi kolektif dan inovasi berkelanjutan.',
    estimatedMinutes: 34,
    vizType: 'ind_cluster',
    vizTitle: 'Jaringan 9 Aktor Klaster Industri & 4 Aspek Kinerja',
    vizCaption: 'Klik setiap aktor di sekitar Industri Inti untuk memahami perannya serta tinjau faktor kegagalan pengembangan klaster.',
    keyConcepts: [
      '9 aktor ekosistem: Industri Inti, Pemasok Bahan Baku, Pemasok Mesin/Peralatan, Ekspedisi/Logistik, Lembaga Penelitian, Lembaga Pelatihan, Lembaga Pembiayaan, Pemerintah, dan Organizer Pameran Industri',
      '4 aspek kinerja klaster: Sosial, Lingkungan, Proses Bisnis Internal, dan Ekonomi',
      'Pembeda krusial: relasi vertikal (hulu–hilir pemasok ke industri inti) vs relasi horizontal (antar pelaku sejenis / lembaga pendukung)',
      'Aglomerasi fisik saja ≠ klaster sukses: tanpa kepercayaan, transfer pengetahuan, infrastruktur, dan keselarasan insentif, klaster gagal berkembang',
    ],
    keyFormulas: [
      { label: 'Indeks kolaborasi sederhana (kepadatan jejaring)', latex: 'D = \\frac{2E}{n(n-1)}' },
    ],
    workedExample: {
      title: 'Studi kasus klaster otomotif Karawang–Bekasi vs sentra sepatu stagnan',
      problem:
        'Dua kawasan industri sama-sama dihuni 80 pabrik. Kawasan A memiliki pemasok baja dekat lokasi, pusat riset kampus, balai vokasi las, bank pembiayaan modal kerja, dan asosiasi pameran tahunan. Kawasan B hanya berisi pabrik saling banting harga tanpa sekolah vokasi maupun pemasok lokal. Mengapa Kawasan A unggul secara efisiensi kolektif?',
      steps: [
        { label: 'Hitung kelengkapan aktor ekosistem', explanation: 'Kawasan A mengaktifkan relasi vertikal (bahan baku, mesin, logistik) sekaligus dukungan horizontal (riset, pelatihan, keuangan, pemerintah, pameran).' },
        { label: 'Evaluasi dampak biaya & inovasi', explanation: 'Biaya logistik turun (JIT), waktu henti mesin singkat karena pemasok spare part dekat, dan inovasi produk lebih cepat lewat riset kampus.' },
      ],
      conclusion: 'Kawasan A adalah klaster aktif yang menghasilkan efisiensi kolektif dan inovasi; Kawasan B hanya aglomerasi geografis pasif yang rentan gagal akibat perang harga.',
    },
    prerequisites: ['ind-04'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — Cluster Industry',
      page: '75–81',
      note: '9 aktor, 4 aspek kinerja, dan faktor kegagalan.',
    },
    lessons: [
      {
        id: 'ind-11-l1',
        topicId: 'ind-11',
        order: 1,
        title: '9 Aktor Ekosistem Klaster Industri',
        kind: 'concept',
        durationMinutes: 11,
        learningObjectives: [
          'Mengidentifikasi peran spesifik kesembilan aktor ekosistem klaster.',
          'Membedakan relasi vertikal (rantai pasok) dan relasi horizontal (penunjang/kompetisi sehat).',
        ],
        intro:
          'Sebuah pabrik sepatu di Cibaduyut atau pabrik komponen otomotif di Karawang tidak bersaing sendirian — ia bersaing bersama seluruh ekosistem di sekelilingnya. Jika salah satu aktor hilang (misalnya lembaga pelatihan atau pembiayaan ekspor), pertumbuhan seluruh klaster ikut tersendat.',
        exploration: [
          {
            heading: 'Tiga Lapisan Peran 9 Aktor',
            body: 'Klik simpul pada diagram jaringan untuk meninjau fungsi detail:',
            bullets: [
              'Poros Utama (Vertikal): Industri Inti, Pemasok Bahan Baku, Pemasok Mesin & Peralatan, dan Jasa Ekspedisi/Logistik.',
              'Penguatan Kapabilitas: Lembaga Penelitian (R&D/inovasi) dan Lembaga Pelatihan (peningkatan skill operator & teknisi).',
              'Akselerator Pasar & Tata Kelola: Lembaga Pembiayaan (modal kerja/investasi), Pemerintah (regulasi, insentif, infrastruktur), dan Organizer Pameran Industri (promosi, temu bisnis, ekspor).',
            ],
          },
        ],
        derivationSteps: [
          {
            label: 'Logika Keunggulan Relokasi ke Dalam Klaster',
            explanation: 'Total biaya per unit di dalam klaster turun karena penghematan ongkos angkut, penurunan safety stock (lead time pendek), dan biaya pencarian pekerja terampil.',
            latex: 'C_{\\text{klaster}} = C_{\\text{produksi}} + C_{\\text{logistik}} \\downarrow + C_{\\text{inventori}} \\downarrow + C_{\\text{rekrutmen}} \\downarrow',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Peran strategis Organizer Pameran Industri',
          problem:
            'Sebuah klaster mebel rotan di Cirebon sudah punya pengrajin hebat dan pemasok bahan baku lengkap, tetapi 85% produknya hanya dibeli tengkulak dengan harga murah. Aktor mana yang berperan krusial membuka akses buyer internasional?',
          steps: [
            { label: 'Identifikasi celah rantai nilai', explanation: 'Klaster sudah kuat di produksi (hulu–tengah) tetapi lemah di promosi dan jejaring pasar global (hilir).' },
          ],
          conclusion: 'Organizer Pameran Industri (mempertemukan produsen lokal langsung dengan buyer ekspor tanpa perantara berlebihan).',
        },
        vizType: 'ind_cluster',
        vizMode: 'actors',
        vizTitle: 'Diagram 9 Aktor Klaster',
        vizCaption: 'Pilih aktor untuk memeriksa fungsi spesifiknya.',
        questionIds: ['iq-11-1', 'iq-11-2', 'iq-11-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Cluster', page: '75–77' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-11-l2',
        topicId: 'ind-11',
        order: 2,
        title: '4 Aspek Kinerja & Faktor Kegagalan Klaster',
        kind: 'exploration',
        durationMinutes: 11,
        learningObjectives: [
          'Mengevaluasi keberhasilan klaster menggunakan 4 aspek (Sosial, Lingkungan, Proses Bisnis Internal, Ekonomi).',
          'Mendiagnosis akar kegagalan pengembangan klaster industri di Indonesia.',
        ],
        intro:
          'Banyak kawasan industri daerah dibangun megah dengan dana APBD, tetapi berakhir sepi atau penuh pabrik yang saling menjatuhkan harga. Mengapa? Karena indikator keberhasilan hanya diukur dari jumlah bangunan fisik, bukan kesehatan keempat aspek kinerja dan kekuatan kolaborasi.',
        exploration: [
          {
            heading: '4 Aspek Kinerja & Koneksi Ekonomi Sirkular (PIE)',
            body: '1) Ekonomi: produktivitas, ekspor, nilai tambah. 2) Proses Bisnis Internal: ketepatan pengiriman, kecepatan inovasi, efisiensi kolaborasi. 3) Sosial: penyerapan kerja lokal, kenaikan upah & kompetensi masyarakat. 4) Lingkungan: pengelolaan limbah terpadu (IPAL bersama), efisiensi energi, dan simbiosis industri (limbah pabrik A menjadi bahan baku pabrik B).',
          },
          {
            heading: 'Lima Penyebab Utama Kegagalan Klaster',
            body: 'Minimnya rasa saling percaya (enggan berbagi data/pelatihan), lemahnya infrastruktur dasar (jalan, listrik, logistik), kebijakan pemerintah yang berubah-ubah atau tidak tepat sasaran, ketiadaan lembaga riset/vokasi pendukung, dan fokus jangka pendek pada subsidi semata tanpa daya saing produk.',
          },
        ],
        derivationSteps: [
          {
            label: 'Simbiosis Industri (Nilai Tambah Lingkungan + Ekonomi)',
            explanation: 'Ketika limbah panas atau abu terbang satu pabrik dimanfaatkan pabrik lain di klaster yang sama, kedua pihak menghemat biaya pembuangan sekaligus biaya bahan baku.',
            latex: '\\Delta \\text{Laba Klaster} = C_{\\text{buang limbah dihemat}} + C_{\\text{bahan baku disubstitusi}}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Evaluasi kegagalan kawasan sentra keramik',
          problem:
            'Pemerintah meresmikan sentra 50 pengrajin keramik, tetapi tidak ada IPAL bersama, akses truk kontainer sempit, dan tiap pengrajin merahasiakan teknik pembakaran sehingga kualitas tidak seragam untuk pesanan ekspor. Identifikasi 3 aspek/faktor masalahnya.',
          steps: [
            { label: 'Pisahkan masalah fisik, lingkungan, dan kolaborasi', explanation: 'Akses truk sempit = lemahnya infrastruktur; tanpa IPAL = aspek lingkungan terabaikan; saling merahasiakan standar = rendahnya kepercayaan dan kolaborasi.' },
          ],
          conclusion: 'Klaster terhambat pada aspek Lingkungan, Proses Bisnis Internal, dan kolaborasi — solusi harus membangun standar bersama dan fasilitas kolektif, bukan sekadar menambah modal pinjaman.',
        },
        vizType: 'ind_cluster',
        vizMode: 'performance',
        vizTitle: '4 Aspek Kinerja & Risiko Kegagalan',
        vizCaption: 'Bandingkan indikator keberhasilan dan faktor kegagalan klaster.',
        questionIds: ['iq-11-4', 'iq-11-5', 'iq-11-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Cluster', page: '78–81' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-11-l3',
        topicId: 'ind-11',
        order: 3,
        title: 'Checkpoint: Klaster Industri',
        kind: 'checkpoint',
        durationMinutes: 12,
        learningObjectives: [
          'Memetakan 9 aktor, relasi vertikal/horizontal, 4 aspek kinerja, dan strategi penyelamatan klaster yang stagnan.',
        ],
        intro: 'Ujian bertingkat ini menguji kemampuan Anda membedah ekosistem klaster dari identifikasi aktor dasar hingga diagnosis strategis kegagalan dan simbiosis industri.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Mengira "Organizer Pameran Industri" bukan aktor resmi klaster — padahal krusial untuk akses pasar. 2) Mengira banyak pabrik sejenis yang saling perang harga di satu kota otomatis membentuk klaster yang berhasil (itu hanya aglomerasi tanpa kolaborasi). 3) Lupa memisahkan aspek kinerja Ekonomi vs Proses Bisnis Internal vs Sosial vs Lingkungan.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Prioritas aktor untuk klaster komponen kendaraan listrik',
          problem:
            'Indonesia membangun klaster baterai EV. Bahan baku nikel melimpah, tetapi cacat sel baterai tinggi dan tenaga ahli elektrokimia sangat langka. Dua aktor pendukung mana yang paling mendesak diperkuat?',
          steps: [
            { label: 'Cocokkan kebutuhan spesifik', explanation: 'Cacat teknologi baterai butuh transfer riset & pengujian (Lembaga Penelitian). Kelangkaan ahli butuh kurikulum vokasi & sertifikasi (Lembaga Pelatihan).' },
          ],
          conclusion: 'Lembaga Penelitian dan Lembaga Pelatihan merupakan bottleneck utama menuju kemandirian klaster.',
        },
        vizType: 'ind_cluster',
        vizMode: 'actors',
        vizTitle: 'Peta Cepat Klaster',
        vizCaption: 'Tinjau kembali 9 aktor klaster.',
        questionIds: ['iq-11-7', 'iq-11-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Cluster', page: '75–81' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'ind-12',
    worldId: 'industrial',
    order: 12,
    title: 'Studi Kasus Enterprise Resource Planning',
    englishTerm: 'Core & Extended ERP Architecture',
    unitName: 'Unit 4: Operasi & Sistem Enterprise',
    unitOrder: 4,
    summary:
      'Komponen Core ERP (Accounting & Finance, Production & Materials Management, Human Resource) dan Extended ERP (Business Intelligence, CRM, SCM, E-Business) dalam konsep Extended Enterprise.',
    whyItMatters:
      'Menghilangkan silo data antar departemen agar keputusan stok, produksi, pengiriman, dan arus kas bekerja dari satu sumber kebenaran real-time.',
    estimatedMinutes: 38,
    vizType: 'ind_erp',
    vizTitle: 'Arsitektur Core & Extended ERP + Aliran Transaksi',
    vizCaption: 'Pilih skenario Order-to-Cash atau Procure-to-Pay untuk melacak integrasi data di Core ERP dan Extended ERP.',
    keyConcepts: [
      '3 Core ERP (internal): Accounting & Finance, Production & Materials Management, dan Human Resource',
      '4 Extended ERP (eksternal & analitik): Business Intelligence (BI), CRM, SCM, dan E-Business',
      'Single Source of Truth: setiap transaksi hanya dicatat sekali lalu otomatis memperbarui buku besar, stok gudang, jadwal produksi, dan analitik',
      'Alur kritis enterprise: Order-to-Cash (O2C) dan Procure-to-Pay (P2P) — titik rawan kegagalan ERP justru terletak pada manajemen perubahan & kualitas master data',
    ],
    keyFormulas: [
      { label: 'Akurasi stok (Record-to-Physical)', latex: '\\text{IRA} = \\frac{\\text{SKU Cocok (Sistem = Fisik)}}{\\text{Total SKU Dihitung}} \\times 100\\%' },
      { label: 'Dampak data ganda / manual rework', latex: '\\text{Waktu Siklus O2C} = T_{\\text{order}} + T_{\\text{alokasi}} + T_{\\text{kirim}} + T_{\\text{tagih}}' },
    ],
    workedExample: {
      title: 'Mengapa implementasi ERP senilai Rp3 miliar gagal di pabrik distribusi?',
      problem:
        'Sebuah distributor FMCG menginstal ERP lengkap (Core + Extended), tetapi setelah 3 bulan: gudang tetap mencatat stok di Excel karena aplikasi lambat dipakai, nama barang yang sama punya 3 kode SKU berbeda, dan tim sales masih menjual barang kosong. Apa tiga akar penyebabnya?',
      steps: [
        { label: 'Evaluasi disiplin data & proses', explanation: 'Satu barang memiliki 3 kode berbeda adalah kegagalan Master Data Governance ("Garbage In, Garbage Out").' },
        { label: 'Evaluasi perilaku pengguna', explanation: 'Staf kembali ke Excel menunjukkan kegagalan Change Management, pelatihan, dan dukungan pimpinan (bukan bug perangkat lunak).' },
      ],
      conclusion: 'ERP bukan sekadar proyek IT — keberhasilannya ditentukan oleh pembersihan Master Data, penyelarasan SOP lintas divisi, dan manajemen perubahan manusia.',
    },
    prerequisites: ['ind-01'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — Enterprise Resource Planning',
      page: '73',
      note: '3 komponen Core ERP, 4 komponen Extended ERP, serta konsep Extended Enterprise.',
    },
    lessons: [
      {
        id: 'ind-12-l1',
        topicId: 'ind-12',
        order: 1,
        title: '3 Core ERP & 4 Extended ERP',
        kind: 'concept',
        durationMinutes: 13,
        learningObjectives: [
          'Membedakan 3 Core ERP (internal) dan 4 Extended ERP (eksternal/analitik) dengan tepat.',
          'Menjelaskan konsep Single Source of Truth dan Extended Enterprise.',
        ],
        intro:
          'Tanpa ERP, setiap departemen punya "kebenaran versi sendiri": versi Sales bilang pesanan aman, versi Gudang bilang stok habis, versi Keuangan bilang faktur belum dibayar. ERP menyatukan semuanya ke satu basis data terpusat agar keputusan diambil dari angka yang sama pada detik yang sama.',
        exploration: [
          {
            heading: 'Arsitektur Core vs Extended ERP',
            body: 'Perhatikan garis pemisah antara operasi internal dan jejaring eksternal/analitik:',
            bullets: [
              'Core ERP (3 modul tulang punggung internal): (1) Accounting & Finance (buku besar, hutang-piutang, biaya), (2) Production & Materials Management (MRP, jadwal produksi, stok gudang), (3) Human Resource (payroll, absensi, pelatihan).',
              'Extended ERP (4 modul perluasan): (1) CRM (riwayat interaksi & loyalitas pelanggan), (2) SCM (koordinasi pemasok & logistik luar), (3) Business Intelligence/BI (dashboard tren & analitik keputusan strategis), (4) E-Business (portal transaksi B2B/B2C online).',
            ],
          },
        ],
        derivationSteps: [
          {
            label: 'Prinsip Satu Pencatatan Lintas Modul',
            explanation: 'Begitu barang masuk gudang dari pemasok (GRN), stok di Materials Management bertambah dan kewajiban hutang di Finance otomatis terbentuk tanpa input ulang.',
            latex: '\\text{1 Transaksi Fisik} \\Rightarrow \\Delta \\text{Stok (MM)} + \\Delta \\text{Jurnal (FI)} + \\Delta \\text{Dashboard (BI)}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Klasifikasi fitur pada aplikasi pabrik cat',
          problem:
            'Klasifikasikan ke Core atau Extended ERP: (A) perhitungan lembur & BPJS 300 operator, (B) portal bagi distributor memesan cat sendiri 24 jam, (C) dashboard perbandingan margin tiap wilayah oleh direksi, (D) perhitungan kebutuhan resin (BOM) untuk 50 ton produksi.',
          steps: [
            { label: 'Uji fungsi internal vs perluasan eksternal/analitik', explanation: '(A) HR = Core; (D) Production & Materials Mgmt = Core; (B) E-Business = Extended; (C) Business Intelligence = Extended.' },
          ],
          conclusion: 'Core ERP: (A) dan (D). Extended ERP: (B) dan (C).',
        },
        vizType: 'ind_erp',
        vizMode: 'modules',
        vizTitle: 'Arsitektur Core & Extended ERP',
        vizCaption: 'Klik tiap modul untuk mempelajari data yang disimpan dan departemen terkait.',
        questionIds: ['iq-12-1', 'iq-12-2', 'iq-12-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — ERP', page: '73' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-12-l2',
        topicId: 'ind-12',
        order: 2,
        title: 'Simulasi Alur Order-to-Cash & Procure-to-Pay',
        kind: 'exploration',
        durationMinutes: 13,
        learningObjectives: [
          'Melacak urutan modul ERP pada siklus Order-to-Cash (O2C) dan Procure-to-Pay (P2P).',
          'Mendiagnosis titik putusnya aliran data (data break) yang memicu keterlambatan tagihan atau kelebihan bayar.',
        ],
        intro:
          'Kekuatan sejati ERP bukan terlihat saat membuka satu layar saja, melainkan saat sebuah pesanan pelanggan mengalir otomatis dari ujung ke ujung tanpa fotokopi formulir atau mengetik ulang angka di Excel.',
        exploration: [
          {
            heading: 'Dua Aliran Darah Perusahaan di ERP',
            body: 'Bandingkan urutan modul yang aktif:',
            bullets: [
              'Order-to-Cash (O2C): Pesanan masuk (CRM / E-Business) → cek stok & jadwal kirim (Production & Materials Mgmt) → terbitkan invoice & terima pembayaran (Accounting & Finance) → masuk analisis laba (BI).',
              'Procure-to-Pay (P2P): Stok menipis → Purchase Requisition otomatis (Materials Mgmt) → Purchase Order ke pemasok (SCM) → Goods Receipt di gudang (MM) → Three-Way Matching (PO = GRN = Invoice) → pembayaran ke pemasok (Accounting & Finance).',
            ],
          },
          {
            heading: 'Logika Three-Way Matching',
            body: 'Untuk mencegah kecurangan atau salah bayar tagihan pemasok, Finance di ERP menolak membayar invoice jika belum cocok 3 dokumen: Purchase Order (apa yang dipesan), Goods Receipt Note (apa yang benar-benar diterima gudang), dan Invoice (apa yang ditagih pemasok).',
          },
        ],
        derivationSteps: [
          {
            label: 'Kaitan O2C terhadap Siklus Kas (Cash Conversion Cycle)',
            explanation: 'Semakin lambat invoice diterbitkan setelah pengiriman barang, semakin lama kas perusahaan tertahan di piutang.',
            latex: '\\text{CCC} = \\text{DIO} + \\text{DSO} - \\text{DPO}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Dampak memotong selisih data antara gudang dan keuangan',
          problem:
            'Sebelumnya, surat jalan dikirim manual ke kantor pusat tiap 2 minggu sehingga invoice baru terbit terlambat 14 hari. Setelah integrasi ERP otomatis menerbitkan invoice saat scan barcode truk keluar gudang, apa dampaknya pada arus kas?',
          steps: [
            { label: 'Evaluasi perubahan DSO (Days Sales Outstanding)', explanation: 'Waktu tunggu penerbitan tagihan turun 14 hari sehingga pembayaran klien masuk 14 hari lebih cepat.' },
          ],
          conclusion: 'Integrasi O2C memangkas kebutuhan modal kerja secara langsung tanpa menaikkan harga jual atau meminjam ke bank.',
        },
        vizType: 'ind_erp',
        vizMode: 'flow',
        vizTitle: 'Simulator Aliran Transaksi ERP',
        vizCaption: 'Jalankan skenario Order-to-Cash atau Procure-to-Pay langkah demi langkah.',
        questionIds: ['iq-12-4', 'iq-12-5', 'iq-12-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — ERP', page: '73' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-12-l3',
        topicId: 'ind-12',
        order: 3,
        title: 'Checkpoint: Arsitektur & Kasus ERP',
        kind: 'checkpoint',
        durationMinutes: 12,
        learningObjectives: [
          'Mengklasifikasikan Core vs Extended ERP, melacak O2C/P2P, dan mendiagnosis akar kegagalan implementasi ERP.',
        ],
        intro: 'Ujian bertingkat ini menguji pemahaman Anda mulai dari definisi modul dasar hingga analisis Three-Way Matching, CCC, dan manajemen perubahan pada proyek ERP pabrik.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Tertukar CRM/SCM sebagai Core ERP — keduanya adalah Extended ERP; yang Core hanya 3 (Accounting & Finance, Production & Materials Mgmt, HR). 2) Mengira membeli software ERP termahal otomatis memperbaiki proses yang kacau (justru mengotomatisasi kekacauan lebih cepat!). 3) Mengabaikan risiko master data ganda saat migrasi dari spreadsheet lama.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Membedakan Big Bang vs Phased Rollout',
          problem:
            'Pabrik obat dengan regulasi ketat ingin mengganti sistem lama ke ERP baru di 4 cabang tanpa risiko produksi berhenti total jika terjadi bug. Strategi implementasi mana yang lebih aman?',
          steps: [
            { label: 'Bandingkan profil risiko', explanation: 'Big Bang mematikan sistem lama serentak di semua cabang (risiko tinggi). Phased Rollout menerapkan bertahap per modul atau per cabang.' },
          ],
          conclusion: 'Phased Rollout (risiko operasional lebih terkendali dan pelajaran dari cabang 1 dapat memperbaiki cabang berikutnya).',
        },
        vizType: 'ind_erp',
        vizMode: 'modules',
        vizTitle: 'Cek Cepat Modul ERP',
        vizCaption: 'Tinjau pembagian Core vs Extended.',
        questionIds: ['iq-12-7', 'iq-12-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — ERP', page: '73' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
  {
    id: 'ind-13',
    worldId: 'industrial',
    order: 13,
    title: 'Implementation of Support Process in Industry',
    englishTerm: 'HRM, IT, Finance & Maintenance Strategies',
    unitName: 'Unit 4: Operasi & Sistem Enterprise',
    unitOrder: 4,
    summary:
      '4 Support Processes CIMOSA (HRM, IT, Finance & Accounting, Maintenance) beserta 7 strategi perawatan (TBM, FFM, CBM, Predictive Maintenance, RBM, Deferred Corrective, Emergency) dan metrik MTBF, MTTR, serta Availability.',
    whyItMatters:
      'Lini produksi bernilai miliaran rupiah akan lumpuh bila mesin kritis rusak mendadak, arus kas macet, sistem IT padam, atau operator tidak terlatih — strategi maintenance tepat menyeimbangkan biaya inspeksi vs risiko downtime.',
    estimatedMinutes: 40,
    vizType: 'ind_support',
    vizTitle: 'Peta Dependensi 4 Support Process & Strategi Maintenance',
    vizCaption: 'Uji simulasi gangguan layanan pendukung dan bandingkan strategi TBM, FFM, CBM, Predictive, RBM, serta Corrective Maintenance.',
    keyConcepts: [
      '4 Support Processes CIMOSA: Human Resources Management (HRM), IT, Finance & Accounting, dan Maintenance',
      '5 strategi preventif/proaktif: TBM (jadwal waktu tetap), FFM (deteksi kerusakan tersembunyi pada proteksi), CBM (pantau kondisi fisik aktual), Predictive Maintenance (analitik prediksi sisa umur), dan RBM (prioritas risiko = Probabilitas × Konsekuensi)',
      '2 strategi korektif: Deferred Corrective (ditunda terjadwal karena dampak kecil) dan Emergency Maintenance (perbaikan darurat berbiaya & urgensi tinggi)',
      'Metrik keandalan kunci: MTBF (rata-rata waktu antar gagal), MTTR (rata-rata waktu perbaikan), dan Inherent Availability = MTBF / (MTBF + MTTR)',
    ],
    keyFormulas: [
      { label: 'MTBF & MTTR', latex: '\\text{MTBF} = \\frac{\\text{Total Waktu Operasi}}{\\text{Jumlah Kegagalan}}, \\quad \\text{MTTR} = \\frac{\\text{Total Waktu Perbaikan}}{\\text{Jumlah Kegagalan}}' },
      { label: 'Availability & Skor Risiko RBM', latex: 'A = \\frac{\\text{MTBF}}{\\text{MTBF} + \\text{MTTR}}, \\quad \\text{Risk} = P_{\\text{gagal}} \\times C_{\\text{dampak}}' },
    ],
    workedExample: {
      title: 'Perbandingan Availability & pemilihan strategi maintenance',
      problem:
        'Mesin stamping beroperasi 960 jam dalam satu kuartal dan mengalami 4 kali kerusakan dengan total waktu perbaikan 40 jam. Hitung MTBF, MTTR, dan Availability. Jika biaya downtime Rp5 juta/jam, strategi apa yang layak dipertimbangkan?',
      steps: [
        { label: 'Hitung MTBF dan MTTR', explanation: 'MTBF = 960 / 4 = 240 jam; MTTR = 40 / 4 = 10 jam.', math: '\\text{MTBF} = 240 \\text{ jam}, \\quad \\text{MTTR} = 10 \\text{ jam}' },
        { label: 'Hitung Availability & kerugian downtime', explanation: 'A = 240 / (240 + 10) = 96%. Kerugian kuartalan = 40 × Rp5 juta = Rp200 juta.', math: 'A = \\frac{240}{250} = 0{,}96 = 96\\%' },
      ],
      conclusion: 'Dengan kerugian Rp200 juta/kuartal (Rp800 juta/tahun), pemasangan sensor getaran CBM/Predictive atau prioritas RBM jauh lebih hemat dibanding menunggu Emergency Maintenance.',
    },
    prerequisites: ['ind-01'],
    contentVerified: true,
    verificationStatus: 'verified_against_guidebook',
    sourceRef: {
      documentName: 'GUIDEBOOK IE 101 22nd Edition',
      section: 'PTSI — Support Process & Maintenance',
      page: '63–67',
      note: '4 Support Process CIMOSA + jenis maintenance TBM, FFM, CBM, PM, RBM, Deferred & Emergency Corrective.',
    },
    lessons: [
      {
        id: 'ind-13-l1',
        topicId: 'ind-13',
        order: 1,
        title: '4 Support Processes: HRM, IT, Finance & Maintenance',
        kind: 'concept',
        durationMinutes: 13,
        learningObjectives: [
          'Menganalisis efek domino kegagalan HRM, IT, Finance, atau Maintenance terhadap kinerja Core Process.',
          'Menilai prioritas mitigasi risiko gangguan layanan pendukung.',
        ],
        intro:
          'Fungsi pendukung sering disalahartikan sebagai "pusat biaya yang harus dipangkas habis". Padahal satu kegagalan kecil di IT (server mati 4 jam), Finance (kas telat bayar vendor), atau HRM (operator tidak tersertifikasi K3) mampu melumpuhkan ratusan miliar rupiah aset Core Process.',
        exploration: [
          {
            heading: 'Efek Domino 4 Support Processes pada Pabrik Makanan',
            body: 'Uji skenario pada diagram interaktif:',
            bullets: [
              'HRM gagal: operator baru belum dilatih sanitasi & SOP → cacat kontaminasi, recall massal, atau kecelakaan kerja.',
              'IT gagal: sistem barcode/WMS tumbang → pengiriman salah alamat, salah hitung tanggal kedaluwarsa (FEFO gagal).',
              'Finance & Accounting gagal: arus kas macet → pemasok tepung menghentikan pengiriman → lini berhenti meski pesanan membanjir.',
              'Maintenance gagal: chiller pendingin rusak mendadak di malam hari → bahan baku senilai ratusan juta membusuk.',
            ],
          },
        ],
        derivationSteps: [
          {
            label: 'Prinsip Biaya Optimal Support Process',
            explanation: 'Total biaya risiko perusahaan adalah jumlah biaya operasi fungsi pendukung dan ekspektasi kerugian akibat kegagalannya.',
            latex: 'TC_{\\text{support}} = C_{\\text{pencegahan}} + P_{\\text{gangguan}} \\times C_{\\text{dampak}}',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Dampak pemangkasan anggaran pelatihan operator (HRM)',
          problem:
            'Demi hemat Rp30 juta/tahun, pabrik menghentikan program sertifikasi operator forklift baru. Enam bulan kemudian terjadi tabrakan rak yang merusak stok Rp180 juta dan menghentikan pengiriman 2 hari. Lapisan mana yang menjadi akar biaya?',
          steps: [
            { label: 'Bandingkan penghematan vs dampak sistemik', explanation: 'Memangkas biaya preventif HRM Rp30 juta memicu kerugian bersih Rp150 juta+ di rantai Fulfill Order.' },
          ],
          conclusion: 'Kegagalan Support Process — HRM langsung menurunkan keselamatan dan throughput Core Process.',
        },
        vizType: 'ind_support',
        vizMode: 'dependencies',
        vizTitle: 'Simulator Gangguan 4 Support Processes',
        vizCaption: 'Pilih satu layanan pendukung untuk meninjau peran dan dampak risikonya bila terganggu.',
        questionIds: ['iq-13-1', 'iq-13-2', 'iq-13-3'],
        checkpointPassThreshold: 0.67,
        xpReward: 25,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Support Process', page: '63–67' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-13-l2',
        topicId: 'ind-13',
        order: 2,
        title: 'Strategi Maintenance: TBM, FFM, CBM, PM, RBM & Corrective',
        kind: 'exploration',
        durationMinutes: 14,
        learningObjectives: [
          'Memilih strategi maintenance paling tepat (TBM, FFM, CBM, Predictive, RBM, Deferred Corrective, Emergency) berdasarkan pola kegagalan dan konsekuensi.',
          'Menghitung MTBF, MTTR, Availability, dan skor risiko (RBM).',
        ],
        intro:
          'Tidak semua aset pantas dirawat dengan cara yang sama! Memasang sensor AI senilai Rp100 juta pada lampu koridor jelas pemborosan (cukup Deferred Corrective). Sebaliknya, membiarkan turbin uap pembangkit listrik "tunggu rusak baru perbaiki" bisa memicu bencana keselamatan (wajib RBM + CBM/Predictive + FFM pada katup pengaman).',
        exploration: [
          {
            heading: 'Logika Pemilihan 7 Strategi Maintenance',
            body: 'Bandingkan pemicu dan contoh komponen:',
            bullets: [
              'TBM (Time-Based): ganti rutin per interval jam/bulan tetap — cocok untuk komponen aus terprediksi (oli, filter udara).',
              'FFM (Failure Finding): inspeksi berkala khusus perangkat pelindung yang kerusakannya tersembunyi (safety valve, alarm kebakaran, generator cadangan).',
              'CBM (Condition-Based): pantau kondisi fisik aktual (getaran, suhu, oli) — tindakan dilakukan saat indikator melampaui ambang batas.',
              'Predictive Maintenance (PM): gunakan analitik tren/model data historis untuk meramal sisa umur pakai (RUL) sebelum ambang bahaya tercapai.',
              'RBM (Risk-Based): memprioritaskan frekuensi & anggaran inspeksi pada aset berisiko tertinggi (Risk = Probabilitas × Konsekuensi).',
              'Deferred Corrective: perbaikan ditunda terencana sampai jendela jadwal berikutnya karena dampak rendah & tidak darurat (cat terkelupas, pintu gudang seret ringan).',
              'Emergency Maintenance: perbaikan seketika akibat mogok mendadak pada aset kritis dengan biaya lembur & downtime sangat tinggi.',
            ],
          },
        ],
        derivationSteps: [
          {
            label: 'Dampak Mempercepat MTTR vs Memperpanjang MTBF',
            explanation: 'Availability dapat dinaikkan lewat dua tuas: memperpanjang umur antar gagal (MTBF ↑ via TBM/CBM) atau mempercepat perbaikan (MTTR ↓ via ketersediaan suku cadang & Serviceability).',
            latex: 'A = \\frac{\\text{MTBF}}{\\text{MTBF} + \\text{MTTR}} = \\frac{1}{1 + \\text{MTTR}/\\text{MTBF}}',
          },
        ],
        keyFormulas: [
          { label: 'Availability', latex: 'A = \\frac{\\text{MTBF}}{\\text{MTBF} + \\text{MTTR}}' },
          { label: 'Prioritas RBM', latex: '\\text{Risk} = P \\times C' },
        ],
        workedExample: {
          title: 'Prioritas anggaran RBM pada 3 aset pabrik kimia',
          problem:
            'Pabrik punya 3 aset: (X) pompa asam sulfat (P = 0,05/thn, konsekuensi Rp2 miliar), (Y) konveyor kardus (P = 0,40/thn, konsekuensi Rp50 juta), (Z) AC ruang arsip (P = 0,20/thn, konsekuensi Rp10 juta). Urutkan prioritas RBM!',
          steps: [
            { label: 'Hitung Expected Risk = P × C tiap aset', explanation: 'X = 0,05 × 2.000 juta = Rp100 juta; Y = 0,40 × 50 juta = Rp20 juta; Z = 0,20 × 10 juta = Rp2 juta.' },
          ],
          conclusion: 'Prioritas #1: Pompa asam sulfat (X, Rp100 juta) meskipun peluang rusaknya PALING KECIL! Itu inti RBM: bukan frekuensi semata, melainkan hasil kali probabilitas × konsekuensi.',
        },
        vizType: 'ind_support',
        vizMode: 'maintenance',
        vizTitle: 'Perbandingan 7 Jenis Maintenance',
        vizCaption: 'Klik tiap strategi untuk membaca definisi, pemicu, dan profil biaya-risikonya.',
        questionIds: ['iq-13-4', 'iq-13-5', 'iq-13-6'],
        checkpointPassThreshold: 0.67,
        xpReward: 35,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Maintenance', page: '66–67' },
        verificationStatus: 'verified_against_guidebook',
      },
      {
        id: 'ind-13-l3',
        topicId: 'ind-13',
        order: 3,
        title: 'Checkpoint: Support Process & Maintenance',
        kind: 'checkpoint',
        durationMinutes: 13,
        learningObjectives: [
          'Memilih strategi maintenance paling optimal sesuai skenario dan menyelesaikan kalkulasi MTBF, MTTR, Availability, dan RBM.',
        ],
        intro: 'Ujian bertingkat ini menguji penguasaan 4 Support Processes dan taksonomi 7 strategi maintenance hingga analisis risiko kuantitatif dan optimasi Availability.',
        exploration: [
          {
            heading: 'Jebakan Umum',
            body: '1) Tertukar FFM vs CBM: FFM khusus untuk fungsi proteksi yang kerusakannya tidak tampak dalam operasi normal (katup pengaman, sprinkler kebakaran); CBM memantau aset aktif lewat getaran/suhu. 2) Pada RBM, aset berprobabilitas rendah bisa tetap jadi prioritas #1 bila konsekuensi keselamatan/finansialnya masif. 3) Menyebut perbaikan lampu lobi yang dijadwalkan akhir pekan sebagai Emergency — itu Deferred Corrective.',
          },
        ],
        keyFormulas: [],
        workedExample: {
          title: 'Keputusan investasi suku cadang kritis untuk menekan MTTR',
          problem:
            'Mesin pengemas utama punya MTBF = 190 jam dan MTTR = 10 jam (Availability 95%). Jika menyimpan motor cadangan di gudang memangkas MTTR jadi 2 jam, berapa kenaikan Availability?',
          steps: [
            { label: 'Hitung Availability baru', explanation: '190 / (190 + 2) = 190 / 192 ≈ 98,96%.', math: '\\Delta A = 98{,}96\\% - 95{,}00\\% = +3{,}96 \\text{ poin persen}' },
          ],
          conclusion: 'Menekan MTTR dari 10 ke 2 jam mendongkrak ketersediaan lini hampir 4 poin persen tanpa mengubah desain mesinnya.',
        },
        vizType: 'ind_support',
        vizMode: 'maintenance',
        vizTitle: 'Referensi Cepat Maintenance',
        vizCaption: 'Tinjau pemicu tiap strategi perawatan.',
        questionIds: ['iq-13-7', 'iq-13-8'],
        checkpointPassThreshold: 0.75,
        xpReward: 45,
        sourceRef: { documentName: 'GUIDEBOOK IE 101 22nd Edition', section: 'PTSI — Support & Maintenance', page: '63–67' },
        verificationStatus: 'verified_against_guidebook',
      },
    ],
  },
];
