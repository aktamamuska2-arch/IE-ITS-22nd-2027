import type { LessonStep } from '../types/academy';

/**
 * Handcrafted Duolingo-Math-style progressive flows for Economics Topics 7–11 (15 lessons).
 * Written specifically for Indonesian 11th-grade high school students preparing for IE ITS 22nd 2027.
 */
export const ECON_FLOWS_B: Record<string, LessonStep[]> = {
  // =========================================================================
  // ECON-07: Pertumbuhan Ekonomi dan Keberlanjutan
  // =========================================================================
  'econ-07-l1': [
    {
      id: 'e07l1-hook',
      kind: 'hook',
      title: 'Tumbuh 7% vs 3,5% per tahun — bedanya tipis? Ternyata jauh banget!',
      story:
        'Sekilas 7% dan 3,5% cuma selisih setengahnya. Tapi berkat efek bunga majemuk, ekonomi yang tumbuh 7%/tahun jadi DUA KALI LIPAT dalam 10 tahun! Sedangkan yang tumbuh 3,5%/tahun butuh 20 tahun — dua kali lebih lambat.',
      promptQuestion:
        'Itulah trik sakti "Rule of 70": cukup bagi angka 70 dengan persen pertumbuhan tahunannya!',
      highlights: [
        { label: 'Tumbuh 7%/tahun', value: '≈ 10 tahun', note: 'Ekonomi jadi 2× lipat' },
        { label: 'Tumbuh 3,5%/tahun', value: '≈ 20 tahun', note: 'Ekonomi jadi 2× lipat' },
      ],
    },
    {
      id: 'e07l1-compare',
      kind: 'compare',
      title: 'Pertumbuhan Ekonomi vs Pembangunan Ekonomi',
      intro: 'Satu cuma hitung angka, satu lagi hitung kualitas hidup manusia!',
      left: {
        title: 'Pertumbuhan Ekonomi',
        subtitle: 'Fokus kuantitatif (angka)',
        points: ['Output / PDB naik dibanding tahun lalu', 'Belum peduli apakah hasil dinikmati merata atau tidak', 'Belum melihat kualitas pendidikan/lingkungan'],
      },
      right: {
        title: 'Pembangunan Ekonomi',
        subtitle: 'Fokus kualitatif + merata',
        points: ['PDB naik disertai perbaikan kesehatan & pendidikan', 'Ketimpangan pendapatan mengecil (Rasio Gini turun)', 'Pembangunan berkelanjutan (SDGs) tanpa merusak alam'],
      },
      ruleOfThumb: 'Pertumbuhan = "kue makin besar". Pembangunan = "kue makin besar DAN semua orang kebagian lebih adil".',
      deepDive: {
        title: 'Cara Membaca Rasio Gini (0 sampai 1)',
        body: 'Rasio Gini mengukur ketimpangan distribusi pendapatan dari Kurva Lorenz. Gini = 0 artinya pemerataan sempurna (semua orang berpenghasilan sama persis). Gini = 1 artinya ketimpangan sempurna (1 orang menguasai seluruh kekayaan). Semakin KECIL angkanya, semakin merata!',
      },
    },
    {
      id: 'e07l1-mc-gini',
      kind: 'mini_check',
      title: 'Cek cepat Rasio Gini!',
      question:
        'Rasio Gini suatu negara naik dari 0,34 menjadi 0,46 dalam 5 tahun meskipun PDB naik pesat. Apa artinya?',
      options: [
        'Pendapatan makin merata di semua lapisan',
        'Ketimpangan makin melebar (pertumbuhan belum inklusif)',
        'Negara sedang mengalami deflasi',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Benar! Makin dekat ke 1 berarti jurang kaya–miskin makin lebar. Artinya kue membesar, tapi yang menikmati belum merata.',
      feedbackWrong:
        'Ingat arahnya: 0 = merata sempurna, 1 = timpang sempurna. Jadi angka naik dari 0,34 ke 0,46 artinya ketimpangan justru makin lebar.',
    },
    {
      id: 'e07l1-viz',
      kind: 'viz',
      title: 'Eksplorasi laju pertumbuhan & Rule of 70',
      mission: 'Ubah persentase pertumbuhan tahunan dan lihat seberapa cepat output negara berlipat ganda dalam 10–30 tahun.',
      vizType: 'econ_sustainability',
      vizMode: 'growth',
    },
    { id: 'e07l1-q1', kind: 'question', questionId: 'eq-07-1' },
    { id: 'e07l1-q2', kind: 'question', questionId: 'eq-07-2' },
    { id: 'e07l1-q3', kind: 'question', questionId: 'eq-07-3' },
  ],

  'econ-07-l2': [
    {
      id: 'e07l2-hook',
      kind: 'hook',
      title: 'Kalau pabrik untung tapi sungai warga tercemar, siapa yang bayar?',
      story:
        'Misalkan pabrik kertas menjual barang murah karena langsung membuang limbah ke sungai tanpa diolah. Pembeli senang dapat kertas murah, pabrik senang untung — tapi warga hilir yang nggak ikut transaksi malah kena penyakit dan gagal panen!',
      promptQuestion:
        'Dampak sampingan ke pihak ketiga yang tidak ikut transaksi ini disebut Eksternalitas.',
    },
    {
      id: 'e07l2-concept',
      kind: 'concept',
      phaseLabel: 'Biaya Tersembunyi',
      title: 'Eksternalitas negatif bikin pasar salah hitung harga',
      body: 'Ketika pabrik tidak membayar biaya polusi, harga barang terlihat lebih murah dari biaya asli bagi masyarakat (Social Cost > Private Cost). Akibatnya pasar memproduksi TERLALU BANYAK barang berpolusi.',
      points: [
        { term: 'Eksternalitas negatif', desc: 'Asap pabrik, limbah sungai, macet → butuh Pajak Karbon / Pigouvian Tax atau regulasi.' },
        { term: 'Eksternalitas positif', desc: 'Vaksinasi, pendidikan, taman kota → butuh subsidi karena manfaatnya meluber ke orang lain.' },
        { term: 'Ekonomi sirkular', desc: 'Ubah pola "ambil–pakai–buang" jadi "kurangi–pakai ulang–daur ulang" agar limbah jadi bahan baku lagi!' },
      ],
      deepDive: {
        title: 'Internalisasi dengan Pajak Pigouvian',
        body: 'Agar jumlah produksi kembali efisien secara sosial, pemerintah mengenakan pajak sebesar kerusakan marginal eksternal (MEC). Dengan begitu kurva biaya pabrik bergeser naik hingga biaya pribadi (MPC) menyamai biaya sosial (MSC):',
        latex: 'MSC = MPC + MEC \\implies \\text{Pajak optimal } t^* = MEC',
      },
    },
    {
      id: 'e07l2-mc-carbon',
      kind: 'mini_check',
      title: 'Apa efek pajak karbon bagi pabrik?',
      question:
        'Kenapa pajak karbon mendorong pabrik berinovasi memakai mesin bersih & energi surya?',
      options: [
        'Supaya pabrik bebas membuang asap tanpa batas',
        'Karena makin besar emisinya makin mahal pajaknya, jadi teknologi bersih justru menghemat biaya',
        'Karena pajak karbon menghapus seluruh biaya listrik',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Cerdas banget! Pajak karbon "menempelkan harga" pada polusi, sehingga perusahaan langsung punya insentif finansial untuk berinovasi lebih bersih.',
      feedbackWrong:
        'Pikirkan seperti pemilik pabrik: kalau tiap ton asap kena denda pajak, pasti kita segera mencari cara memangkas asap agar biaya turun!',
    },
    {
      id: 'e07l2-viz',
      kind: 'viz',
      title: 'Simulasi ekonomi linear vs ekonomi sirkular',
      mission: 'Bandingkan tingkat polusi dan efisiensi sumber daya saat tingkat daur ulang dan pajak karbon dinaikkan.',
      vizType: 'econ_sustainability',
      vizMode: 'circular',
    },
    { id: 'e07l2-q4', kind: 'question', questionId: 'eq-07-4' },
    { id: 'e07l2-q5', kind: 'question', questionId: 'eq-07-5' },
    { id: 'e07l2-q6', kind: 'question', questionId: 'eq-07-6' },
  ],

  'econ-07-l3': [
    {
      id: 'e07l3-trap',
      kind: 'trap',
      title: 'Jebakan "PDB naik = penduduk otomatis makmur"',
      myth: 'Kalau PDB total sebuah negara naik 6%, berarti rata-rata penduduknya pasti makin kaya 6%.',
      fact: 'Cek jumlah penduduknya dulu! Pertumbuhan per kapita ≈ pertumbuhan PDB − pertumbuhan penduduk. Jika penduduk juga naik 6%, kesejahteraan per orang jalan di tempat (0%).',
    },
    {
      id: 'e07l3-mc',
      kind: 'mini_check',
      title: 'Cek cepat sebelum ujian!',
      question: 'Dengan Rule of 70, ekonomi yang tumbuh 5% per tahun akan berlipat ganda dalam waktu sekitar...',
      options: ['10 tahun', '14 tahun', '20 tahun'],
      correctIndex: 1,
      feedbackCorrect: 'Tepat! 70 / 5 = 14 tahun.',
      feedbackWrong: 'Gunakan Rule of 70: cukup bagi 70 dengan 5 → 70 ÷ 5 = 14 tahun.',
    },
    {
      id: 'e07l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Pertumbuhan & Keberlanjutan',
    },
  ],

  // =========================================================================
  // ECON-08: Bank Sentral dan Lembaga Keuangan
  // =========================================================================
  'econ-08-l1': [
    {
      id: 'e08l1-hook',
      kind: 'hook',
      title: 'Bagaimana uang tabunganmu bisa jadi pabrik roti?',
      story:
        'Kamu menabung Rp500.000 di bank. Bank nggak menumpuk uang itu di brankas sampai berdebu! Bank meminjamkannya ke UMKM roti yang butuh oven baru. Kamu dapat bunga tabungan, UMKM dapat modal usaha, dan bank dapat selisih bunga (spread).',
      promptQuestion:
        'Peran mempertemukan orang yang kelebihan uang dan yang butuh uang ini disebut Intermediasi Keuangan.',
    },
    {
      id: 'e08l1-compare',
      kind: 'compare',
      title: 'Lembaga Keuangan Bank vs Nonbank (IKNB)',
      left: {
        title: 'Perbankan (Bank Umum & BPR)',
        subtitle: 'Bisa menghimpun simpanan langsung',
        points: ['Giro, tabungan, deposito', 'Menyalurkan kredit & sistem pembayaran', 'Ikut menciptakan uang giral lewat money multiplier'],
      },
      right: {
        title: 'Nonbank (Asuransi, Leasing, Dana Pensiun, Pasar Modal)',
        subtitle: 'Tidak menghimpun giro/tabungan bank',
        points: ['Asuransi: perlindungan risiko', 'Leasing/multifinance: pembiayaan kendaraan/mesin', 'Pasar modal: saham & obligasi jangka panjang'],
      },
    },
    {
      id: 'e08l1-formula-mm',
      kind: 'formula_reveal',
      title: 'Ajaibnya uang di bank: Money Multiplier',
      plainWords:
        'Kalau orang menaruh Rp100 juta di bank dan cadangan wajib (GWM / r) adalah 20%, bank menyimpan Rp20 juta lalu meminjamkan Rp80 juta. Uang Rp80 juta itu dibelanjakan, lalu masuk ke bank lain lagi, dipinjamkan lagi — terus berputar sampai total uang beredar membesar 5 kali lipat!',
      latex: 'm = \\frac{1}{r} \\qquad\\text{dan}\\qquad \\Delta M_{\\max} = \\frac{1}{r} \\times \\Delta D',
      symbols: [
        { symbol: 'r', meaning: 'Rasio cadangan wajib / reserve requirement (desimal, misal 20% = 0,2)' },
        { symbol: 'm', meaning: 'Pengganda uang sederhana (money multiplier)' },
        { symbol: 'ΔD', meaning: 'Tambahan simpanan awal / uang inti' },
      ],
      deepDive: {
        title: 'Kapan Angka Aslinya Lebih Kecil dari 1/r?',
        body: 'Rumus 1/r adalah batas MAKSIMUM ideal. Di dunia nyata, uang beredar bisa lebih kecil karena dua kebocoran: (1) masyarakat menyimpan sebagian uang di dompet (currency drain), dan (2) bank sengaja menahan cadangan berlebih (excess reserves) saat takut kredit macet.',
      },
    },
    {
      id: 'e08l1-mc',
      kind: 'mini_check',
      title: 'Hitung cepat pengganda uang!',
      question: 'Jika rasio cadangan wajib bank adalah 10% (0,1) dan tidak ada kebocoran tunai, berapa total maksimal uang tercipta dari setoran baru Rp500 juta?',
      options: ['Rp500 juta', 'Rp2,5 miliar', 'Rp5 miliar'],
      correctIndex: 2,
      feedbackCorrect: 'Mantap! Multiplier = 1/0,1 = 10×, jadi 10 × Rp500 juta = Rp5 miliar.',
      feedbackWrong: 'Hitung dulu multiplier-nya: m = 1 / 0,10 = 10. Kalikan dengan setoran awal Rp500 juta → Rp5 miliar!',
    },
    {
      id: 'e08l1-viz',
      kind: 'viz',
      title: 'Lihat efek domino penciptaan uang di bank',
      mission: 'Ubah rasio cadangan wajib (r) dan setoran awal untuk melihat seberapa besar total uang beredar maksimal.',
      vizType: 'econ_finance',
      vizMode: 'structure',
    },
    { id: 'e08l1-q1', kind: 'question', questionId: 'eq-08-1' },
    { id: 'e08l1-q2', kind: 'question', questionId: 'eq-08-2' },
    { id: 'e08l1-q3', kind: 'question', questionId: 'eq-08-3' },
  ],

  'econ-08-l2': [
    {
      id: 'e08l2-hook',
      kind: 'hook',
      title: 'Tiga "penjaga gawang" keuangan Indonesia',
      story:
        'Biar uang di rekeningmu aman, bank nggak nakal, dan rupiah nggak goyang, Indonesia punya tiga lembaga berbeda yang masing-masing punya tugas spesifik: BI, OJK, dan LPS.',
      promptQuestion: 'Jangan sampai ketuker di soal lomba — cara mengingatnya gampang banget!',
    },
    {
      id: 'e08l2-concept-tri',
      kind: 'concept',
      phaseLabel: 'Hafalan Cepat Anti-Ketuker',
      title: 'Pembagian tugas BI, OJK, dan LPS',
      body: 'Cukup ingat satu kata kunci untuk setiap lembaga:',
      points: [
        { term: 'BI (Bank Indonesia) → RUPIAH & MONETER', desc: 'Menjaga stabilitas nilai rupiah, menetapkan BI-Rate, dan kelancaran sistem pembayaran (QRIS, BI-FAST).' },
        { term: 'OJK (Otoritas Jasa Keuangan) → WASIT LEMBAGA', desc: 'Mengatur & mengawasi bank, asuransi, pasar modal, leasing, fintech, serta melindungi konsumen dari investasi bodong.' },
        { term: 'LPS (Lembaga Penjamin Simpanan) → PENJAMIN NASABAH', desc: 'Menjamin uang simpanan nasabah di bank (hingga batas tertentu & memenuhi syarat 3T) serta menangani bank gagal.' },
      ],
    },
    {
      id: 'e08l2-mc-reg',
      kind: 'mini_check',
      title: 'Lapor ke siapa nih?',
      question:
        'Sebuah bank lokal dinyatakan ditutup/gagal, lalu nasabah cemas apakah tabungan mereka Rp150 juta akan hilang. Lembaga mana yang menjamin & membayar simpanan itu?',
      options: ['Bank Indonesia (BI)', 'OJK', 'LPS (Lembaga Penjamin Simpanan)'],
      correctIndex: 2,
      feedbackCorrect: 'Tepat! Selama memenuhi syarat penjaminan 3T, LPS yang menjamin simpanan nasabah.',
      feedbackWrong: 'Ingat: BI urus rupiah & moneter, OJK jadi wasit pengawas, dan LPS yang menjamin uang tabungan nasabah saat bank ditutup!',
    },
    {
      id: 'e08l2-viz',
      kind: 'viz',
      title: 'Peta peran Tri-Regulator Keuangan',
      mission: 'Klik BI, OJK, dan LPS pada diagram untuk membandingkan fungsi inti dan batas kewenangannya.',
      vizType: 'econ_finance',
      vizMode: 'regulators',
    },
    { id: 'e08l2-q4', kind: 'question', questionId: 'eq-08-4' },
    { id: 'e08l2-q5', kind: 'question', questionId: 'eq-08-5' },
    { id: 'e08l2-q6', kind: 'question', questionId: 'eq-08-6' },
  ],

  'econ-08-l3': [
    {
      id: 'e08l3-trap',
      kind: 'trap',
      title: 'Jebakan "kebocoran tunai" pada Money Multiplier',
      myth: 'Kalau rasio cadangan wajib 20%, uang beredar di kehidupan nyata pasti membesar tepat 5× lipat.',
      fact: '5× lipat adalah angka MAKSIMUM teoritis. Begitu orang menahan uang tunai di dompet atau bank menyimpan cadangan lebih (excess reserve), putaran pinjaman mengecil sehingga multiplier riil < 1/r.',
    },
    {
      id: 'e08l3-mc',
      kind: 'mini_check',
      title: 'Cek cepat sebelum ujian!',
      question: 'Masyarakat melaporkan aplikasi pinjaman online ilegal dan penipuan investasi. Lembaga utama yang berwenang mengawasi sektor jasa keuangan adalah...',
      options: ['OJK (dan Satgas PASTI)', 'LPS', 'DPR'],
      correctIndex: 0,
      feedbackCorrect: 'Betul! OJK mengawasi seluruh lembaga jasa keuangan dan perlindungan konsumen.',
      feedbackWrong: 'LPS fokus menjamin simpanan di bank, sedangkan pengawasan lembaga keuangan & perlindungan konsumen adalah mandat OJK.',
    },
    {
      id: 'e08l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Bank Sentral & Sistem Keuangan',
    },
  ],

  // =========================================================================
  // ECON-09: Elastisitas Permintaan (Harga, Total Revenue, Silang, Pendapatan)
  // =========================================================================
  'econ-09-l1': [
    {
      id: 'e09l1-hook',
      kind: 'hook',
      title: 'Kalau harga naik 10%, pembeli kabur berapa persen?',
      story:
        'Coba bandingkan dua barang: (1) garam dapur & obat insulin, vs (2) satu merek minuman boba kekinian. Kalau garam naik 10%, orang tetap beli. Tapi kalau boba satu merek naik 10%, banyak yang langsung pindah ke merek sebelah!',
      promptQuestion:
        'Ukuran "seberapa sensitif" pembeli terhadap perubahan harga itulah yang disebut Elastisitas Harga.',
    },
    {
      id: 'e09l1-formula',
      kind: 'formula_reveal',
      title: 'Elastisitas = % perubahan jumlah ÷ % perubahan harga',
      plainWords:
        'Simpelnya: kalau harga berubah sedikit tapi jumlah pembeli berubah drastis → ELASTIS (|Ed| > 1). Kalau harga berubah drastis tapi pembeli cuek saja → INELASTIS (|Ed| < 1).',
      latex: 'E_d = \\frac{\\%\\Delta Q}{\\%\\Delta P} \\qquad\\text{(titik tengah: } \\frac{Q_2-Q_1}{(Q_2+Q_1)/2} \\div \\frac{P_2-P_1}{(P_2+P_1)/2}\\text{)}',
      symbols: [
        { symbol: '|Ed| > 1', meaning: 'Elastis (pembeli sangat sensitif, banyak substitusi)' },
        { symbol: '|Ed| = 1', meaning: 'Uniter (omzet / Total Revenue tepat maksimal!)' },
        { symbol: '|Ed| < 1', meaning: 'Inelastis (kebutuhan pokok, pembeli sulit menghindar)' },
      ],
    },
    {
      id: 'e09l1-mc-tr',
      kind: 'mini_check',
      title: 'Tebak trik omzet pedagang!',
      question:
        'Penjualan tiket konser bersifat ELASTIS (|Ed| = 2,5). Kalau panitia ingin MENAIKKAN total omzet (Total Revenue = P × Q), sebaiknya harga tiket diapakan?',
      options: [
        'Dinaikkan, supaya untung per tiket lebih besar',
        'Diturunkan, karena lonjakan pembeli jauh lebih besar dari penurunan harga',
        'Tidak berpengaruh',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Jagoan! Saat permintaan elastis, diskon harga memicu lonjakan jumlah pembeli yang jauh lebih besar — sehingga P × Q (omzet) justru naik!',
      feedbackWrong:
        'Bayangkan pembeli sangat sensitif (|Ed| = 2,5): kalau harga naik 10%, pembeli kabur 25% — omzet malah anjlok! Sebaliknya turunkan harga → omzet naik.',
      takeaway: 'Elastis → Turunkan harga biar TR naik. Inelastis → Naikkan harga biar TR naik.',
    },
    {
      id: 'e09l1-viz',
      kind: 'viz',
      title: 'Cari harga yang bikin omzet (TR) paling tinggi!',
      mission: 'Geser harga sepanjang kurva permintaan dan amati kapan Total Revenue memuncak tepat di titik elastisitas uniter (|Ed| = 1).',
      vizType: 'econ_elasticity',
      vizMode: 'price',
    },
    {
      id: 'e09l1-example',
      kind: 'example_walk',
      title: 'Harga tiket konser yang memaksimalkan omzet',
      scenario: 'Permintaan tiket konser mengikuti Q = 1.000 − 5P (harga P dalam ribuan rupiah). Di harga berapa omzet (TR) mencapai puncak?',
      steps: [
        {
          label: 'Bentuk fungsi Total Revenue (TR = P × Q)',
          explanation: 'Kalikan Q dengan P.',
          math: 'TR(P) = 1.000P - 5P^2',
        },
        {
          label: 'Cari titik puncak parabola (turunan = 0 atau −b/2a)',
          explanation: 'Pada TR maksimum, MR = 0 dan |Ed| tepat bernilai 1.',
          math: '1.000 - 10P^* = 0 \\implies P^* = 100 \\text{ (Rp100.000)}',
        },
        {
          label: 'Hitung jumlah tiket & omzet puncak',
          explanation: 'Masukkan P* = 100 kembali ke persamaan Q.',
          math: 'Q^* = 500 \\text{ tiket},\\quad TR_{\\max} = 50.000 \\text{ ribu (Rp50 juta)}',
        },
      ],
      conclusion: 'Harga optimal adalah Rp100.000. Di atas Rp100.000 (area elastis), menaikkan harga justru menurunkan omzet!',
    },
    { id: 'e09l1-q1', kind: 'question', questionId: 'eq-09-1' },
    { id: 'e09l1-q2', kind: 'question', questionId: 'eq-09-2' },
    { id: 'e09l1-q3', kind: 'question', questionId: 'eq-09-3' },
  ],

  'econ-09-l2': [
    {
      id: 'e09l2-hook',
      kind: 'hook',
      title: 'Selain harga barang itu sendiri, dua hal ini ikut menggeser belanja!',
      story:
        'Pertama: kalau harga kopi naik, apakah penjualan teh naik? Kedua: kalau gaji orang naik (atau turun saat resesi), barang apa yang malah makin laku dan mana yang ditinggalkan?',
      promptQuestion: 'Inilah gunanya Elastisitas Silang (Exy) dan Elastisitas Pendapatan (Ei)!',
    },
    {
      id: 'e09l2-compare',
      kind: 'compare',
      title: 'Cara cepat membaca TANDA (+ / −)',
      left: {
        title: 'Elastisitas Silang (Exy)',
        subtitle: '%ΔQx ÷ %ΔPy (dua barang)',
        points: ['Exy > 0 → Substitusi (kopi vs teh)', 'Exy < 0 → Komplementer (printer vs tinta)', 'Exy = 0 → Tidak berhubungan'],
      },
      right: {
        title: 'Elastisitas Pendapatan (Ei)',
        subtitle: '%ΔQ ÷ %ΔPendapatan',
        points: ['Ei < 0 → Barang inferior (mie instan curah)', '0 < Ei < 1 → Kebutuhan pokok (beras)', 'Ei > 1 → Barang mewah (liburan luar negeri)'],
      },
      ruleOfThumb: 'Di Exy dan Ei, TANDA positif/negatif itu super penting — jangan dibuang seperti nilai mutlak |Ed|!',
    },
    {
      id: 'e09l2-mc',
      kind: 'mini_check',
      title: 'Cek tanda + / −!',
      question:
        'Ketika harga bensin naik 20%, penjualan sepeda motor bensin turun 15%. Apa hubungan antara bensin dan motor bensin menurut Exy?',
      options: ['Substitusi (Exy positif)', 'Komplementer (Exy negatif = −0,75)', 'Tidak berhubungan'],
      correctIndex: 1,
      feedbackCorrect: 'Pas! −15% ÷ +20% = −0,75 (negatif) → keduanya saling melengkapi (komplementer).',
      feedbackWrong: 'Hitung tandanya: bensin NAIK (+20%), motor TURUN (−15%) → arah berlawanan artinya negatif → komplementer!',
    },
    {
      id: 'e09l2-viz',
      kind: 'viz',
      title: 'Uji perubahan stok saat resesi vs booming',
      mission: 'Ubah elastisitas silang dan pendapatan untuk melihat pergeseran permintaan berbagai kategori barang.',
      vizType: 'econ_elasticity',
      vizMode: 'cross_income',
    },
    { id: 'e09l2-q4', kind: 'question', questionId: 'eq-09-4' },
    { id: 'e09l2-q5', kind: 'question', questionId: 'eq-09-5' },
    { id: 'e09l2-q6', kind: 'question', questionId: 'eq-09-6' },
  ],

  'econ-09-l3': [
    {
      id: 'e09l3-trap',
      kind: 'trap',
      title: 'Siapa yang lebih banyak menanggung pajak?',
      myth: 'Kalau pemerintah menagih pajak ke penjual, berarti 100% beban pajak dibayar penjual.',
      fact: 'Salah! Beban pajak (Tax Incidence) selalu jatuh lebih berat pada sisi yang LEBIH INELASTIS (yang paling sulit menghindar). Pembeli obat/rokok yang inelastis tetap menanggung porsi terbesar meski pajak dipungut di kasir penjual!',
    },
    {
      id: 'e09l3-mc',
      kind: 'mini_check',
      title: 'Cek cepat Tax Incidence!',
      question: 'Jika permintaan sangat inelastis (seperti BBM/obat wajib) dan penawaran elastis, siapa yang menanggung bagian pajak lebih besar?',
      options: ['Konsumen (pembeli)', 'Produsen (penjual)', 'Pasti tepat 50–50'],
      correctIndex: 0,
      feedbackCorrect: 'Tepat! Sisi yang lebih inelastis (sulit pindah/menolak) selalu menanggung beban lebih besar.',
      feedbackWrong: 'Ingat aturannya: siapa yang nggak punya pilihan lain (lebih inelastis), dialah yang menanggung porsi pajak lebih besar → Konsumen.',
    },
    {
      id: 'e09l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Elastisitas & Revenue',
    },
  ],

  // =========================================================================
  // ECON-10: Struktur Biaya (FC, VC, TC, MC, ATC, BEP & Shutdown Point)
  // =========================================================================
  'econ-10-l1': [
    {
      id: 'e10l1-hook',
      kind: 'hook',
      title: 'Warung tutup sehari pun, sewa ruko tetap jalan!',
      story:
        'Misalkan kamu punya bisnis minuman. Bulan ini toko libur karena banjir (jual 0 gelas), tapi uang sewa ruko tetap wajib dibayar Rp3 juta. Sebaliknya, biaya gelas, susu, dan es batu cuma keluar kalau ada pesanan.',
      promptQuestion:
        'Memisahkan biaya tetap (Fixed Cost) dan biaya variabel (Variable Cost) adalah rahasia menghitung titik impas (BEP) dan laba pabrik!',
    },
    {
      id: 'e10l1-formula',
      kind: 'formula_reveal',
      title: '4 istilah biaya wajib + Titik Impas (BEP)',
      plainWords:
        'Margin per unit adalah sisa harga jual setelah dikurangi biaya bahan per unit (P − AVC). Untuk balik modal (BEP), cukup hitung berapa unit yang harus terjual supaya total marginnya menutup sewa & biaya tetap (FC).',
      latex: 'TC = FC + VC \\qquad MC = \\frac{dTC}{dQ} \\qquad Q_{\\text{BEP}} = \\frac{FC}{P - VC/u}',
      symbols: [
        { symbol: 'FC', meaning: 'Biaya tetap (sewa gedung, gaji tetap, penyusutan mesin)' },
        { symbol: 'VC/u', meaning: 'Biaya variabel per unit (bahan baku, kemasan, listrik mesin)' },
        { symbol: 'MC', meaning: 'Biaya membuat 1 unit ekstra terakhir' },
      ],
    },
    {
      id: 'e10l1-mc-special',
      kind: 'mini_check',
      title: 'Keputusan bisnis seru!',
      question:
        'Pabrik masih punya kapasitas mesin kosong. Harga jual normal Rp50.000, biaya tetap (FC) sudah dibayar, dan biaya variabel (VC/u) Rp20.000. Ada pesanan khusus dari sekolah menawar Rp30.000/unit. Terima atau tolak?',
      options: [
        'Tolak, karena di bawah harga normal Rp50.000',
        'Terima! Karena Rp30.000 masih di atas biaya variabel Rp20.000 (nambah untung Rp10.000/unit)',
        'Sama saja, tidak untung tidak rugi',
      ],
      correctIndex: 1,
      feedbackCorrect:
        'Cerdas banget! Biaya tetap sudah telanjur dibayar (sunk). Selama harga pesanan > VC/u (dan tidak merusak pasar reguler), setiap unit menyumbang Rp10.000 margin kontribusi ekstra!',
      feedbackWrong:
        'Cek biaya tambahannya saja: sewa pabrik sudah dibayar mau terima pesanan atau tidak. Membuat 1 unit tambahan cuma butuh Rp20.000, tapi dibayar Rp30.000 → nambah kas Rp10.000/unit!',
    },
    {
      id: 'e10l1-viz',
      kind: 'viz',
      title: 'Cari titik impas (BEP) dari grafik biaya & pendapatan',
      mission: 'Geser jumlah produksi Q, biaya tetap FC, dan harga jual P untuk melihat kapan garis pendapatan (TR) menyalip biaya total (TC).',
      vizType: 'econ_cost',
      vizMode: 'total',
    },
    { id: 'e10l1-q1', kind: 'question', questionId: 'eq-10-1' },
    { id: 'e10l1-q2', kind: 'question', questionId: 'eq-10-2' },
    { id: 'e10l1-q3', kind: 'question', questionId: 'eq-10-3' },
  ],

  'econ-10-l2': [
    {
      id: 'e10l2-hook',
      kind: 'hook',
      title: 'Kapan pabrik yang lagi rugi tetap harus BUKA, dan kapan harus TUTUP?',
      story:
        'Bayangkan restoranmu sewa Rp10 juta/bulan (FC). Bulan ini omzet cuma Rp8 juta, sementara biaya bahan makanan Rp5 juta (VC). Total biaya Rp15 juta jadi kamu rugi Rp7 juta. Tunggu — kalau langsung tutup permanen hari itu juga, rugimu berapa? Rp10 juta (tetap bayar sewa)!',
      promptQuestion:
        'Ternyata selama harga menutup biaya variabel (P ≥ AVC), TETAP BUKA justru memperkecil kerugian!',
    },
    {
      id: 'e10l2-concept-avg',
      kind: 'concept',
      phaseLabel: '4 Kurva Rata-Rata',
      title: 'Mengapa kurva MC selalu memotong AVC dan ATC di titik terendah?',
      body: 'Analogi gampang banget: bayangkan nilai rata-rata rapormu!',
      analogy: {
        label: 'Analogi nilai rapor',
        text: 'Kalau nilai ujian terbaru (MC) lebih RENDAH dari rata-rata rapormu (ATC), rata-rata pasti turun. Kalau nilai terbarumu lebih TINGGI, rata-rata pasti naik. Maka MC wajib memotong rata-rata tepat di titik paling bawah!',
      },
      points: [
        { term: 'AFC = FC / Q', desc: 'Terus mengecil saat produksi makin banyak (efek bagi beban sewa).' },
        { term: 'ATC = AFC + AVC', desc: 'Biaya total per unit (berbentuk huruf U).' },
        { term: 'Shutdown Point', desc: 'Terjadi tepat saat P < AVC_min (tidak mampu bayar bahan baku lagi → tutup sementara!).' },
      ],
    },
    {
      id: 'e10l2-example-atc',
      kind: 'example_walk',
      title: 'Cari skala produksi paling efisien (ATC_min)',
      scenario: 'Sebuah pabrik punya biaya total TC = 100 + 20Q + Q². Berapa output Q yang menghasilkan biaya per unit (ATC) terendah?',
      steps: [
        {
          label: 'Bagi TC dengan Q untuk mendapatkan ATC',
          explanation: 'ATC adalah biaya rata-rata per 1 unit barang.',
          math: 'ATC = \\frac{TC}{Q} = \\frac{100}{Q} + 20 + Q',
        },
        {
          label: 'Cari turunan MC = dTC/dQ, lalu samakan MC = ATC',
          explanation: 'Titik terendah ATC selalu terjadi saat MC memotong ATC.',
          math: 'MC = 20 + 2Q \\implies 20 + 2Q = \\frac{100}{Q} + 20 + Q',
        },
        {
          label: 'Selesaikan persamaan untuk Q',
          explanation: 'Coret angka 20 di kedua sisi, lalu pindah Q ke kiri.',
          math: 'Q = \\frac{100}{Q} \\implies Q^2 = 100 \\implies Q^* = 10',
        },
      ],
      conclusion: 'Pabrik paling efisien pada Q = 10 unit (dengan ATC_min = 10 + 20 + 10 = 40 per unit).',
    },
    {
      id: 'e10l2-viz',
      kind: 'viz',
      title: 'Amati titik potong MC dengan AVC dan ATC',
      mission: 'Perhatikan area di antara AVC_min dan ATC_min: di sini perusahaan memang rugi, tetapi tetap rasional untuk beroperasi sementara!',
      vizType: 'econ_cost',
      vizMode: 'unit',
    },
    {
      id: 'e10l2-mc',
      kind: 'mini_check',
      title: 'Cek cepat hubungan MC & ATC!',
      question:
        'Saat biaya membuat 1 unit ekstra (MC) berada DI BAWAH biaya rata-rata sekarang (ATC), ke mana arah kurva ATC?',
      options: [
        'Menurun (karena unit baru yang murah menarik rata-rata ke bawah)',
        'Menaik',
        'Selalu datar',
      ],
      correctIndex: 0,
      feedbackCorrect: 'Sip! Sama seperti nilai ujian baru yang di bawah rata-rata rapor — rata-ratanya ikut turun.',
      feedbackWrong: 'Bayangkan nilai rapor: kalau nilai terbarumu lebih rendah dari rata-rata, rata-ratamu pasti turun!',
    },
    { id: 'e10l2-q4', kind: 'question', questionId: 'eq-10-4' },
    { id: 'e10l2-q5', kind: 'question', questionId: 'eq-10-5' },
    { id: 'e10l2-q6', kind: 'question', questionId: 'eq-10-6' },
  ],

  'econ-10-l3': [
    {
      id: 'e10l3-trap',
      kind: 'trap',
      title: 'Jebakan "rugi = langsung tutup pabrik"',
      myth: 'Kalau P < ATC (perusahaan merugi), pabrik harus langsung ditutup hari itu juga.',
      fact: 'Cek dulu posisi P terhadap AVC! Selama P ≥ AVC (walau masih di bawah ATC), pabrik tetap harus beroperasi jangka pendek karena masih mampu menutup seluruh biaya variabel PLUS membantu membayar sebagian biaya tetap.',
    },
    {
      id: 'e10l3-mc',
      kind: 'mini_check',
      title: 'Cek cepat keputusan shutdown!',
      question: 'Jika harga jual P = Rp35, ATC = Rp42, dan AVC = Rp30, keputusan jangka pendek terbaik adalah...',
      options: ['Tutup total sekarang juga', 'Tetap beroperasi sementara (rugi Rp7/u lebih kecil daripada tutup rugi Rp12/u)', 'Naikkan kapasitas dua kali lipat tanpa cek permintaan'],
      correctIndex: 1,
      feedbackCorrect: 'Jitu! Karena P (35) > AVC (30), masih ada sisa Rp5/unit untuk membantu membayar biaya tetap (12).',
      feedbackWrong: 'Bandingkan P dengan AVC: 35 > 30! Artinya masih nutup biaya bahan baku + bantu bayar sewa Rp5/unit.',
    },
    {
      id: 'e10l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Struktur Biaya & BEP',
    },
  ],

  // =========================================================================
  // ECON-11: Pendapatan Nasional (GDP, GNP, Value Added, Nominal vs Riil)
  // =========================================================================
  'econ-11-l1': [
    {
      id: 'e11l1-hook',
      kind: 'hook',
      title: 'Biar nggak salah hitung dua kali saat bikin roti!',
      story:
        'Petani jual gandum Rp5.000 → pabrik tepung jual tepung Rp8.000 → toko roti jual roti Rp15.000. Kalau kamu jumlahkan semua (5 + 8 + 15 = Rp28.000), itu SALAH (double counting) karena harga roti Rp15.000 sudah termasuk harga gandum dan tepung!',
      promptQuestion: 'Inilah alasan GDP cuma menghitung nilai BARANG AKHIR — atau jumlah nilai tambahnya saja (5 + 3 + 7 = Rp15.000)!',
    },
    {
      id: 'e11l1-formula-gdp',
      kind: 'formula_reveal',
      title: 'Rumus paling terkenal di seluruh makroekonomi: GDP',
      plainWords:
        'Total produksi barang dan jasa akhir di dalam batas wilayah suatu negara dihitung dengan menjumlahkan belanja semua pelaku ekonomi: rumah tangga, bisnis, pemerintah, dan selisih ekspor–impor.',
      latex: 'GDP = C + I + G + (X - M)',
      symbols: [
        { symbol: 'C', meaning: 'Konsumsi rumah tangga (makan, listrik, sekolah, HP)' },
        { symbol: 'I', meaning: 'Investasi fisik (pabrik, mesin, stok barang baru — bukan beli saham bekas!)' },
        { symbol: 'G', meaning: 'Belanja pemerintah untuk barang/jasa (bukan bansos/transfer!)' },
        { symbol: 'X − M', meaning: 'Ekspor neto (ekspor dikurangi impor)' },
      ],
    },
    {
      id: 'e11l1-compare',
      kind: 'compare',
      title: 'GDP vs GNP: bedakan "DI MANA" vs "SIAPA"',
      left: {
        title: 'GDP (Domestik)',
        subtitle: 'Basis: WILAYAH geografis',
        points: ['Semua yang dibuat DI Indonesia', 'Pabrik Jepang di Karawang? MASUK GDP Indonesia', 'WNI kerja di Singapura? TIDAK masuk GDP Indonesia'],
      },
      right: {
        title: 'GNP (Nasional)',
        subtitle: 'Basis: KEWARGANEGARAAN',
        points: ['Semua yang dibuat oleh WNI (di mana pun)', 'WNI kerja di Singapura? MASUK GNP Indonesia', 'GNP = GDP + Pendapatan Netto Luar Negeri (NFIA)'],
      },
      ruleOfThumb: 'GDP = batas peta (Di Dalam Negeri). GNP = paspor (Warga Negara).',
    },
    {
      id: 'e11l1-mc',
      kind: 'mini_check',
      title: 'Masuk GDP atau nggak nih?',
      question:
        'Kamu membeli motor bekas dari tetangga seharga Rp12 juta, lalu membeli bensin baru Rp50.000 di SPBU. Berapa tambahan pada GDP tahun ini?',
      options: ['Rp12.050.000', 'Rp50.000 (hanya barang baru!)', 'Rp12.000.000'],
      correctIndex: 1,
      feedbackCorrect: 'Pintar banget! Motor bekas sudah pernah dihitung saat pertama kali dijual dulu. Jadi cuma bensin barunya (Rp50.000) yang masuk GDP tahun ini.',
      feedbackWrong: 'Ingat syarat GDP: hanya barang & jasa BARU yang diproduksi pada tahun tersebut! Transaksi barang bekas tidak menambah produksi baru.',
    },
    {
      id: 'e11l1-viz',
      kind: 'viz',
      title: 'Rakit komposisi GDP Indonesia (C + I + G + NX)',
      mission: 'Ubah nilai konsumsi, investasi, belanja pemerintah, ekspor, dan impor untuk melihat dampaknya terhadap GDP dan GNP.',
      vizType: 'econ_gdp',
      vizMode: 'expenditure',
    },
    { id: 'e11l1-q1', kind: 'question', questionId: 'eq-11-1' },
    { id: 'e11l1-q2', kind: 'question', questionId: 'eq-11-2' },
    { id: 'e11l1-q3', kind: 'question', questionId: 'eq-11-3' },
  ],

  'econ-11-l2': [
    {
      id: 'e11l2-hook',
      kind: 'hook',
      title: 'Omzet negara naik 10% — benar makin banyak barang, atau cuma harga naik?',
      story:
        'Sebuah toko bakso tahun lalu jual 100 mangkuk seharga Rp10.000 (omzet Rp1 juta). Tahun ini tetap jual 100 mangkuk, tapi harganya naik jadi Rp15.000 (omzet Rp1,5 juta). Kelihatannya "tumbuh 50%" — padahal jumlah baksonya SAMA!',
      promptQuestion: 'Makanya kita wajib pakai GDP RIIL (harga tahun dasar) untuk mengukur pertumbuhan produksi asli!',
    },
    {
      id: 'e11l2-formula',
      kind: 'formula_reveal',
      title: 'GDP Deflator: memisahkan inflasi dari pertumbuhan asli',
      plainWords:
        'GDP Deflator membandingkan total nilai produksi dengan harga sekarang (Nominal) terhadap harga tahun dasar (Riil). Kalau angkanya 112, berarti rata-rata harga barang produksi dalam negeri naik 12% dari tahun dasar.',
      latex: '\\text{GDP Deflator} = \\frac{\\text{GDP Nominal}}{\\text{GDP Riil}} \\times 100',
      symbols: [
        { symbol: 'GDP Nominal', meaning: 'Jumlah × harga TAHUN INI (P_t × Q_t)' },
        { symbol: 'GDP Riil', meaning: 'Jumlah tahun ini × harga TAHUN DASAR (P_0 × Q_t)' },
      ],
    },
    {
      id: 'e11l2-example',
      kind: 'example_walk',
      title: 'Memisahkan pertumbuhan fisik vs efek inflasi',
      scenario: 'Tahun dasar 2020: harga kopi Rp20.000. Tahun 2025: harga kopi Rp25.000, jumlah naik dari 100 jadi 120 gelas.',
      steps: [
        {
          label: 'Hitung GDP Nominal 2025 (pakai harga 2025)',
          explanation: 'Jumlah 2025 × harga 2025.',
          math: '120 \\times 25.000 = \\text{Rp3.000.000}',
        },
        {
          label: 'Hitung GDP Riil 2025 (pakai harga 2020)',
          explanation: 'Jumlah 2025 × harga dasar 2020.',
          math: '120 \\times 20.000 = \\text{Rp2.400.000}',
        },
        {
          label: 'Hitung GDP Deflator',
          explanation: 'Nominal dibagi Riil × 100.',
          math: '\\frac{3.000.000}{2.400.000} \\times 100 = 125',
        },
      ],
      conclusion: 'Pertumbuhan produksi fisik asli adalah +20% (dari Rp2,0 juta ke Rp2,4 juta), sementara inflasi barang tersebut adalah +25% (deflator 100 → 125).',
    },
    {
      id: 'e11l2-viz',
      kind: 'viz',
      title: 'Eksplorasi GDP Nominal, Riil, dan Deflator',
      mission: 'Naikkan tingkat harga tanpa menambah output fisik dan amati perbedaan garis GDP Nominal vs GDP Riil.',
      vizType: 'econ_gdp',
      vizMode: 'deflator',
    },
    {
      id: 'e11l2-mc',
      kind: 'mini_check',
      title: 'Cek cepat Nominal vs Riil!',
      question:
        'Jika GDP Nominal naik 12% tahun ini, sementara GDP Riil hanya naik 4%, kira-kira berapa inflasi barang domestik menurut GDP Deflator?',
      options: ['Sekitar 4%', 'Sekitar 8%', 'Sekitar 16%'],
      correctIndex: 1,
      feedbackCorrect: 'Mantap! Selisih 12% − 4% ≈ 8% itu adalah murni kenaikan harga, bukan tambahan jumlah barang.',
      feedbackWrong: 'Pertumbuhan nominal ≈ pertumbuhan fisik (riil) + inflasi. Jadi 12% − 4% ≈ 8% berasal dari kenaikan harga!',
    },
    { id: 'e11l2-q4', kind: 'question', questionId: 'eq-11-4' },
    { id: 'e11l2-q5', kind: 'question', questionId: 'eq-11-5' },
    { id: 'e11l2-q6', kind: 'question', questionId: 'eq-11-6' },
  ],

  'econ-11-l3': [
    {
      id: 'e11l3-trap',
      kind: 'trap',
      title: 'Jebakan "Smartphone Impor": CPI vs GDP Deflator',
      myth: 'Saat harga smartphone impor naik drastis di Indonesia, GDP Deflator Indonesia pasti ikut melonjak.',
      fact: 'Salah! GDP Deflator hanya mengukur harga barang yang DIPRODUKSI di dalam negeri. Sebaliknya, CPI (IHK) ikut naik karena smartphone impor ada di keranjang belanja konsumen Indonesia!',
    },
    {
      id: 'e11l3-mc',
      kind: 'mini_check',
      title: 'Pemanasan ujian terakhir Ekonomi!',
      question: 'Bantuan sosial tunai (transfer payment) dari pemerintah ke warga miskin apakah masuk komponen G dalam GDP?',
      options: ['Ya, masuk ke G', 'Tidak, karena tidak ada barang/jasa baru yang dihasilkan dari transfer tersebut', 'Masuk ke X − M'],
      correctIndex: 1,
      feedbackCorrect: 'Mantap! Transfer payment hanya memindahkan uang (baru akan terhitung sebagai C saat warga membelanjakannya).',
      feedbackWrong: 'Hati-hati! Bansos/pensiun tidak masuk G karena belum terjadi produksi barang/jasa baru (nanti baru terhitung di C saat dibelanjakan!).',
    },
    {
      id: 'e11l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Pendapatan Nasional & Deflator',
    },
  ],
};
