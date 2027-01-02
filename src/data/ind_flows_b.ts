import type { LessonStep } from '../types/academy';

/**
 * Memory-first, active-recall PTSI flows — Topics 7 to 13 (21 lessons).
 * Focuses on active recall (flashcard_deck + Indonesian mnemonics),
 * high-confusion taxonomy sorting (sorter), and ordered workflows (sequence_order)
 * tailored specifically to Industrial Systems & Engineering.
 */
export const IND_FLOWS_B: Record<string, LessonStep[]> = {
  // ═══════════════════════════════════════════════════════════
  // IND-07: Business Model Canvas
  // ═══════════════════════════════════════════════════════════
  'ind-07-l1': [
    {
      id: 'i07l1-hook',
      kind: 'hook',
      title: 'Peta satu lembar untuk melihat cara bisnis menghasilkan uang',
      story:
        'Daripada menulis proposal bisnis 50 halaman yang bikin ngantuk, Business Model Canvas (BMC) meringkas seluruh model bisnis jadi 9 kotak. Anggap saja seperti otak: sisi kanan (5 kotak) mengurus hati & pelanggan, sisi kiri (4 kotak) mengurus dapur & biaya!',
      highlights: [
        { label: 'Sisi Kanan', value: '5 Blok Nilai', note: 'CS, VP, CH, CR, RS' },
        { label: 'Sisi Kiri', value: '4 Blok Dapur', note: 'KR, KA, KP, Cost' },
      ],
      promptQuestion: 'Tahu bedanya Channels (CH) dengan Customer Relationships (CR)? Yuk cek di kartu hafal!',
    },
    {
      id: 'i07l1-fc',
      kind: 'flashcard_deck',
      title: 'Hafalkan 5 Blok Sisi Kanan BMC (Pelanggan & Nilai)',
      mnemonic: {
        code: 'CS · VP · CH · CR · RS',
        expansion: 'Siapa (CS) · Apa nilainya (VP) · Lewat jalur apa (CH) · Dijaga hubungannya gimana (CR) · Dapat uang dari mana (RS)',
      },
      cards: [
        { front: 'Customer Segments (CS)', cue: 'Siapa pembelinya?', back: 'Kelompok pelanggan spesifik yang dilayani (mis. mahasiswa kos, UMKM kuliner, pabrik otomotif).' },
        { front: 'Value Propositions (VP)', cue: 'Kenapa mereka pilih kita?', back: 'Manfaat unik atau solusi masalah yang membuat produk lebih unggul (harga murah, super cepat, ramah lingkungan).' },
        { front: 'Channels (CH)', cue: 'Jembatan kirim & komunikasi', back: 'Cara produk & informasi sampai ke pelanggan: aplikasi, toko fisik, marketplace, kurir, iklan.' },
        { front: 'Customer Relationships (CR)', cue: 'Cara bikin mereka balik lagi', back: 'Jenis interaksi untuk menarik & mempertahankan pelanggan: poin loyalti, komunitas, personal assistant, self-service.' },
        { front: 'Revenue Streams (RS)', cue: 'Cara kas masuk', back: 'Sumber pemasukan dari tiap segmen: jual putus, langganan bulanan, sewa, komisi, iklan.' },
      ],
    },
    {
      id: 'i07l1-viz',
      kind: 'viz',
      title: 'Eksplorasi 5 Blok Kanan BMC',
      mission: 'Klik kelima blok kanan pada kanvas BMC dan bayangkan contoh nyata bisnis kopi susu kekinian.',
      vizType: 'ind_bmc',
      vizMode: 'right',
    },
    { id: 'i07l1-q1', kind: 'question', questionId: 'iq-07-1' },
    { id: 'i07l1-q2', kind: 'question', questionId: 'iq-07-2' },
    { id: 'i07l1-q3', kind: 'question', questionId: 'iq-07-3' },
  ],

  'ind-07-l2': [
    {
      id: 'i07l2-hook',
      kind: 'hook',
      title: 'Trik kata benda vs kata kerja di sisi kiri BMC!',
      story:
        'Soal PTSI paling hobi menjebak di tiga kotak kiri: Key Resources (KR), Key Activities (KA), dan Key Partnerships (KP). Padahal trik membedakannya cuma butuh grammar bahasa Indonesia kelas SD!',
      promptQuestion: 'Bisa menebak "Kurir Gojek" vs "Pengiriman paket" vs "Kemitraan dengan vendor logistik" masuk kotak mana?',
    },
    {
      id: 'i07l2-sort',
      kind: 'sorter',
      title: 'Pilah cepat: KR (Benda), KA (Aksi), KP (Pihak Luar), atau Cost?',
      prompt: 'Cek apakah item ini aset milik sendiri, aktivitas kerja, mitra eksternal, atau pos pengeluaran.',
      buckets: [
        { id: 'kr', label: 'Key Resources (KR)', hint: 'Kata benda / aset milik sendiri' },
        { id: 'ka', label: 'Key Activities (KA)', hint: 'Kata kerja / proses inti' },
        { id: 'kp', label: 'Key Partnerships (KP)', hint: 'Pihak ketiga / mitra luar' },
        { id: 'cs', label: 'Cost Structure', hint: 'Pengeluaran tetap / variabel' },
      ],
      items: [
        { text: 'Resep rahasia bumbu dan mesin oven pabrik', bucketId: 'kr', why: 'Ini aset fisik dan kekayaan intelektual (kata benda) → Key Resources.' },
        { text: 'Memanggang adonan dan menguji mutu tiap batch', bucketId: 'ka', why: 'Ini kata kerja / aktivitas operasional inti → Key Activities.' },
        { text: 'Pemasok tepung impor dan bank penyedia cicilan mesin', bucketId: 'kp', why: 'Pihak ketiga eksternal yang bekerja sama dengan kita → Key Partnerships.' },
        { text: 'Biaya sewa gudang bulanan dan tagihan listrik pabrik', bucketId: 'cs', why: 'Pengeluaran tetap dan variabel untuk menjalankan operasi → Cost Structure.' },
        { text: 'Tim programmer inti dan server aplikasi milik perusahaan', bucketId: 'kr', why: 'SDM internal dan infrastruktur teknologi adalah aset → Key Resources.' },
      ],
      takeaway: 'KR = Kata benda milik kita | KA = Kata kerja yang kita lakukan | KP = Pihak luar yang diajak kerja sama.',
    },
    {
      id: 'i07l2-viz',
      kind: 'viz',
      title: 'Eksplorasi 4 Blok Kiri BMC',
      mission: 'Bandingkan keseimbangan Revenue Streams (kanan) dengan Cost Structure (kiri) agar model bisnis tetap sehat (LTV > CAC).',
      vizType: 'ind_bmc',
      vizMode: 'left',
    },
    { id: 'i07l2-q4', kind: 'question', questionId: 'iq-07-4' },
    { id: 'i07l2-q5', kind: 'question', questionId: 'iq-07-5' },
    { id: 'i07l2-q6', kind: 'question', questionId: 'iq-07-6' },
  ],

  'ind-07-l3': [
    {
      id: 'i07l3-trap',
      kind: 'trap',
      title: 'Jebakan BMC: menukar mitra dengan aset sendiri',
      myth: 'Semua orang atau alat yang membantu bisnis pasti masuk Key Resources.',
      fact: 'Kalau dikuasai/dimiliki sendiri (karyawan tetap, paten, pabrik) = Key Resources. Kalau dimiliki pihak luar yang bekerja sama dengan kita (supplier, payment gateway) = Key Partnerships.',
    },
    {
      id: 'i07l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Pemetaan 9 Blok BMC',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-08: Dimensi Kualitas (Garvin 8 Dimensi)
  // ═══════════════════════════════════════════════════════════
  'ind-08-l1': [
    {
      id: 'i08l1-hook',
      kind: 'hook',
      title: 'Kualitas bukan cuma soal "awet" atau "mahal"',
      story:
        'Dua HP punya harga beda. Yang satu tahan dibanting 5 tahun, yang satu lagi gampang diperbaiki dan warna bodinya elegan. David Garvin memecah kata "kualitas" menjadi 8 dimensi yang sering tertukar di soal lomba!',
      promptQuestion: 'Apa bedanya Reliability (keandalan) dengan Durability (daya tahan)? Yuk hafalkan lewat 8 kartu ini!',
    },
    {
      id: 'i08l1-fc',
      kind: 'flashcard_deck',
      title: 'Hafalkan 8 Dimensi Kualitas Produk (Garvin)',
      mnemonic: {
        code: 'P-F-R-C · D-S-A-P',
        expansion: 'Performance · Features · Reliability · Conformance | Durability · Serviceability · Aesthetics · Perceived Quality',
      },
      cards: [
        { front: 'Performance', cue: 'Fungsi utama', back: 'Kinerja pokok produk (mis. kecepatan prosesor laptop, daya dingin AC).' },
        { front: 'Features', cue: 'Bonus tambahan', back: 'Fitur pelengkap di luar fungsi inti (mis. kamera malam, sunroof mobil).' },
        { front: 'Reliability', cue: 'Jarang mogok (peluang!)', back: 'Peluang produk beroperasi tanpa gagal selama selang waktu tertentu.' },
        { front: 'Conformance', cue: 'Sesuai gambar/toleransi', back: 'Seberapa tepat ukuran & mutu aktual cocok dengan standar desain rekayasa.' },
        { front: 'Durability', cue: 'Total umur pakai', back: 'Lama umur teknis/ekonomis produk sampai benar-benar rusak atau harus diganti.' },
        { front: 'Serviceability', cue: 'Gampang diservis', back: 'Kecepatan, kemudahan, dan murahnya perbaikan atau penggantian suku cadang.' },
        { front: 'Aesthetics', cue: 'Indra manusia', back: 'Tampilan visual, warna, rasa, suara, atau bau yang subjektif dan menarik.' },
        { front: 'Perceived Quality', cue: 'Reputasi / citra merek', back: 'Kesan kualitas di benak konsumen akibat merek, iklan, atau cerita orang.' },
      ],
      deepDive: {
        title: 'Rumus Keandalan Sistem Seri (2 Komponen)',
        body: 'Jika dua komponen terhubung seri (satu rusak → semua mati), keandalan sistem turun menjadi hasil kali keduanya.',
        latex: 'R_{\\text{seri}} = R_1 \\times R_2',
        bullets: ['Contoh: R₁ = 0,90 dan R₂ = 0,80 → R_seri = 0,72 (lebih kecil dari masing-masing!).'],
      },
    },
    {
      id: 'i08l1-viz',
      kind: 'viz',
      title: 'Jelajahi 8 Dimensi Kualitas Garvin',
      mission: 'Klik tiap dimensi kualitas untuk membaca contoh produk nyata dan membedakan Conformance vs Reliability vs Durability.',
      vizType: 'ind_quality',
      vizMode: 'explore',
    },
    { id: 'i08l1-q1', kind: 'question', questionId: 'iq-08-1' },
    { id: 'i08l1-q2', kind: 'question', questionId: 'iq-08-2' },
    { id: 'i08l1-q3', kind: 'question', questionId: 'iq-08-3' },
  ],

  'ind-08-l2': [
    {
      id: 'i08l2-hook',
      kind: 'hook',
      title: 'Tak ada produk yang harus skor 100 di semua dimensi!',
      story:
        'Maskapai hemat tidak perlu kursi kulit mewah (Aesthetics) — mereka fokus pada Reliability (tepat waktu & aman) serta biaya rendah. Inilah mengapa profil kualitas produk ekonomis vs premium terlihat beda di grafik radar!',
      promptQuestion: 'Cocokkan 4 keluhan pembeli ini dengan dimensi kualitas yang sebenarnya bermasalah!',
    },
    {
      id: 'i08l2-sort',
      kind: 'sorter',
      title: 'Diagnosis cepat: dimensi mana yang dikeluhkan?',
      prompt: 'Arahkan setiap keluhan pelanggan ke dimensi Garvin yang paling akurat.',
      buckets: [
        { id: 'rel', label: 'Reliability', hint: 'Peluang gagal / sering error' },
        { id: 'dur', label: 'Durability', hint: 'Umur pakai total' },
        { id: 'conf', label: 'Conformance', hint: 'Toleransi spesifikasi pabrik' },
        { id: 'serv', label: 'Serviceability', hint: 'Servis & suku cadang' },
      ],
      items: [
        { text: 'Diameter baut yang dikirim pabrik selisih 2 mm dari gambar teknik', bucketId: 'conf', why: 'Menyimpang dari spesifikasi/toleransi desain → Conformance.' },
        { text: 'Mesin cetak sering tiba-tiba macet dua kali setiap minggu', bucketId: 'rel', why: 'Sering gagal di tengah masa pakai adalah masalah keandalan → Reliability.' },
        { text: 'Sepatu lari aus total setelah dipakai rutin selama 4 tahun', bucketId: 'dur', why: 'Membahas total umur pakai sampai harus diganti → Durability.' },
        { text: 'Suku cadang laptop harus indent 3 bulan dan teknisi sulit ditemui', bucketId: 'serv', why: 'Kesulitan dan lama waktu perbaikan → Serviceability.' },
      ],
      takeaway: 'Cek kata kuncinya: "sering macet" = Reliability | "total umur" = Durability | "beda ukuran desain" = Conformance | "susah diperbaiki" = Serviceability.',
    },
    {
      id: 'i08l2-viz',
      kind: 'viz',
      title: 'Radar Profil Produk Ekonomis vs Premium',
      mission: 'Bandingkan bentuk poligon radar produk ekonomis dengan premium untuk melihat trade-off desain dan Cost of Quality.',
      vizType: 'ind_quality',
      vizMode: 'radar',
    },
    { id: 'i08l2-q4', kind: 'question', questionId: 'iq-08-4' },
    { id: 'i08l2-q5', kind: 'question', questionId: 'iq-08-5' },
    { id: 'i08l2-q6', kind: 'question', questionId: 'iq-08-6' },
  ],

  'ind-08-l3': [
    {
      id: 'i08l3-trap',
      kind: 'trap',
      title: 'Jebakan biaya kualitas (Cost of Quality)',
      myth: 'Cara paling hemat menekan biaya kualitas adalah menghapus inspeksi dan tes pencegahan.',
      fact: 'Biaya Prevention & Appraisal justru jauh lebih murah dibanding Internal/External Failure Cost (produk recall, garansi, rusaknya reputasi merek).',
    },
    {
      id: 'i08l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Dimensi Kualitas',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-09: Product Development & QFD
  // ═══════════════════════════════════════════════════════════
  'ind-09-l1': [
    {
      id: 'i09l1-hook',
      kind: 'hook',
      title: 'Jangan bikin cetakan pabrik sebelum ide diuji!',
      story:
        'Mengganti desain casing HP saat masih berupa sketsa kertas cuma butuh 5 menit dan gratis. Menggantinya saat cetakan baja sudah terpasang di pabrik bisa rugi miliaran! Karena itulah pengembangan produk melewati 7 tahap berurutan dengan gerbang keputusan (Stage-Gate).',
      promptQuestion: 'Yuk susun 7 tahap resmi pengembangan produk dari paling awal sampai peluncuran nasional!',
    },
    {
      id: 'i09l1-seq',
      kind: 'sequence_order',
      title: 'Susun 7 Tahapan Pengembangan Produk',
      prompt: 'Urutkan dari ide pertama kali lahir sampai produk dijual massal ke seluruh pasar.',
      mnemonic: 'I · S · C · B · P · T · C: Ide → Saring → Concept → Bisnis → Prototype/Produk → Test Market → Commercialization.',
      stepsInOrder: [
        { label: 'Idea Generation', detail: 'Mengumpulkan sebanyak mungkin ide produk baru.' },
        { label: 'Idea Screening', detail: 'Menyaring ide lemah lebih awal sebelum buang biaya.' },
        { label: 'Concept Dev & Testing', detail: 'Menyusun konsep dan mengujinya ke calon pengguna.' },
        { label: 'Marketing / Business Analysis', detail: 'Menghitung proyeksi penjualan, biaya, dan profit.' },
        { label: 'Product Development', detail: 'Merakit prototipe fisik dan menguji fungsi teknis.' },
        { label: 'Test Marketing', detail: 'Uji jual terbatas di kota/segmen kecil nyata.' },
        { label: 'Commercialization', detail: 'Produksi massal dan peluncuran resmi ke pasar penuh.' },
      ],
      whyOrderMatters: 'Tiap perpindahan tahap dijaga gerbang Go / Kill / Hold / Recycle agar proyek rugi cepat dihentikan.',
    },
    {
      id: 'i09l1-viz',
      kind: 'viz',
      title: 'Eksplorasi 7 Gerbang Pengembangan Produk',
      mission: 'Klik tiap tahap untuk melihat kenaikan biaya revisi jika kesalahan baru terdeteksi di tahap akhir.',
      vizType: 'ind_qfd',
      vizMode: 'stages',
    },
    { id: 'i09l1-q1', kind: 'question', questionId: 'iq-09-1' },
    { id: 'i09l1-q2', kind: 'question', questionId: 'iq-09-2' },
    { id: 'i09l1-q3', kind: 'question', questionId: 'iq-09-3' },
  ],

  'ind-09-l2': [
    {
      id: 'i09l2-hook',
      kind: 'hook',
      title: 'Menerjemahkan bahasa pembeli ke bahasa insinyur!',
      story:
        'Pembeli bilang: "Aku mau termos yang tidak gampang panas di tangan." Insinyur tidak bisa bikin cetakan dari kalimat umum itu! House of Quality (QFD) menerjemahkan Voice of Customer (WHATs) menjadi spesifikasi teknis terukur (HOWs) pakai skor korelasi 0, 1, 3, atau 9.',
      promptQuestion: 'Tahukah kamu kenapa bagian "Atap Rumah" (Roof Matrix) QFD sangat penting bagi insinyur?',
    },
    {
      id: 'i09l2-fc',
      kind: 'flashcard_deck',
      title: 'Anatomi House of Quality (QFD)',
      mnemonic: {
        code: '0 · 1 · 3 · 9',
        expansion: '0 = tak ada hubungan · 1 = lemah · 3 = sedang · 9 = kuat (eksponensial biar prioritas langsung mencolok!)',
      },
      cards: [
        { front: 'WHATs (Dinding Kiri)', cue: 'Voice of Customer (VoC)', back: 'Keinginan pelanggan dalam bahasa sehari-hari beserta bobot kepentingannya (wᵢ).' },
        { front: 'HOWs (Lantai Atas)', cue: 'Engineering Characteristics', back: 'Parameter teknis yang bisa diukur dan diatur insinyur (mis. tebal insulasi, berat gram, daya watt).' },
        { front: 'Skor Korelasi rᵢⱼ ∈ {0, 1, 3, 9}', cue: 'Ruang tengah matriks', back: 'Mengukur seberapa kuat satu HOW memengaruhi pemenuhan satu WHAT.' },
        { front: 'Roof Matrix (Atap Rumah)', cue: 'Korelasi antar HOWs', back: 'Mendeteksi sinergi positif (saling membantu) atau trade-off negatif (memperbaiki satu bikin yang lain memburuk, mis. baterai besar vs bodi ringan).' },
      ],
    },
    {
      id: 'i09l2-formula',
      kind: 'formula_reveal',
      title: 'Menghitung Skor Prioritas HOW di QFD',
      plainWords:
        'Kalikan bobot keinginan pelanggan dengan angka hubungan (0/1/3/9) pada kolom HOW tersebut, lalu jumlahkan semuanya ke bawah. Skor tertinggi = prioritas rekayasa nomor 1!',
      latex: '\\text{Skor HOW}_j = \\sum_{i} w_i \\cdot r_{ij}',
      symbols: [
        { symbol: 'wᵢ', meaning: 'Bobot kepentingan pelanggan (WHAT ke-i)' },
        { symbol: 'rᵢⱼ', meaning: 'Nilai hubungan ∈ {0, 1, 3, 9}' },
      ],
    },
    {
      id: 'i09l2-viz',
      kind: 'viz',
      title: 'Simulasi Matriks House of Quality (QFD)',
      mission: 'Ubah bobot keinginan pelanggan pada simulator dan lihat HOW mana yang melompat ke prioritas teknis pertama.',
      vizType: 'ind_qfd',
      vizMode: 'hoq',
    },
    { id: 'i09l2-q4', kind: 'question', questionId: 'iq-09-4' },
    { id: 'i09l2-q5', kind: 'question', questionId: 'iq-09-5' },
    { id: 'i09l2-q6', kind: 'question', questionId: 'iq-09-6' },
  ],

  'ind-09-l3': [
    {
      id: 'i09l3-trap',
      kind: 'trap',
      title: 'Jebakan QFD: salah baca skala korelasi & atap',
      myth: 'Atap rumah QFD dipakai untuk menghitung ulang hubungan antara WHATs dan HOWs.',
      fact: 'Hubungan WHAT ↔ HOW ada di matriks TENGAH (0/1/3/9). Atap rumah (Roof Matrix) hanya membandingkan sesama HOW ↔ HOW untuk menemukan sinergi atau trade-off teknis.',
    },
    {
      id: 'i09l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Product Dev & QFD',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-10: Manage Process in Industry
  // ═══════════════════════════════════════════════════════════
  'ind-10-l1': [
    {
      id: 'i10l1-hook',
      kind: 'hook',
      title: 'Tiga pertanyaan besar seorang bos pabrik',
      story:
        'Setiap pemimpin perusahaan sebenarnya selalu menjawab tiga pertanyaan berurutan: "Kita mau ke mana?" (Set Direction), "Gimana cara ke sana?" (Set Strategy), dan "Apakah kita sudah di jalur yang benar?" (Direct Business).',
      promptQuestion: 'Tahukah kamu tiga pilihan Value Proposition dominan di tahap Set Strategy?',
    },
    {
      id: 'i10l1-fc',
      kind: 'flashcard_deck',
      title: 'Hafalkan 3 Manage Process & 3 Value Propositions',
      mnemonic: {
        code: 'D-S-D · P-O-C',
        expansion: 'Set Direction → Set Strategy → Direct Business | Product Leadership · Operational Excellence · Customer Intimacy',
      },
      cards: [
        { front: 'Set Direction', cue: '"Where do we want to go?"', back: 'Menetapkan Visi (mimpi masa depan jangka panjang) dan Misi (alasan eksistensi perusahaan hari ini).' },
        { front: 'Product Leadership', cue: 'Strategi inovasi', back: 'Unggul lewat produk tercanggih, tercepat, dan selalu jadi pelopor (contoh gaya Apple).' },
        { front: 'Operational Excellence', cue: 'Strategi harga & efisiensi', back: 'Unggul lewat biaya terendah, proses super rapi, dan pengiriman andal (contoh gaya Walmart/Toyota).' },
        { front: 'Customer Intimacy', cue: 'Strategi solusi personal', back: 'Unggul lewat pelayanan ekstra dekat dan solusi yang dirancang khusus per pelanggan.' },
      ],
    },
    {
      id: 'i10l1-viz',
      kind: 'viz',
      title: 'Jelajahi Kerangka 3 Lapis Manage Process',
      mission: 'Klik ketiga tahapan Manage Process dan hubungkan Visi/Misi ke pilihan Value Proposition yang selaras.',
      vizType: 'ind_manage',
      vizMode: 'core',
    },
    { id: 'i10l1-q1', kind: 'question', questionId: 'iq-10-1' },
    { id: 'i10l1-q2', kind: 'question', questionId: 'iq-10-2' },
    { id: 'i10l1-q3', kind: 'question', questionId: 'iq-10-3' },
  ],

  'ind-10-l2': [
    {
      id: 'i10l2-hook',
      kind: 'hook',
      title: 'Kenapa banyak strategi keren cuma berakhir di PDF?',
      story:
        'Kaplan & Norton menemukan fakta mengejutkan: bukan idenya yang jelek, tapi cara eksekusinya yang tersangkut! Ada 3 hambatan utama eksekusi strategi dengan angka persentase yang sering sekali ditanyakan di PTSI.',
      highlights: [
        { label: 'Vision Barrier', value: '5%', note: 'Karyawan paham strategi' },
        { label: 'Management Barrier', value: '85%', note: 'Tim kurang bahas strategi' },
      ],
      promptQuestion: 'Jangan sampai ketukar antara angka 5%, 25%, dan 85%!',
    },
    {
      id: 'i10l2-fc',
      kind: 'flashcard_deck',
      title: 'Angka Wajib Hafal: 3 Barriers Kaplan & Norton',
      mnemonic: {
        code: 'V 5% · P 25% · M 85%',
        expansion: 'Vision (hanya 5% paham) · People (hanya 25% insentif terhubung) · Management (85% habiskan <1 jam/bulan bahas strategi)',
      },
      cards: [
        { front: 'Vision Barrier (5%)', cue: 'Salah paham arah', back: 'Hanya sekitar 5% karyawan di lapangan yang benar-benar memahami strategi perusahaan.' },
        { front: 'People Barrier (25%)', cue: 'Bonus tak nyambung', back: 'Hanya sekitar 25% manajer yang insentif/bonusnya terhubung langsung dengan eksekusi strategi.' },
        { front: 'Management Barrier (85%)', cue: 'Rapat cuma bahas rutin', back: 'Sekitar 85% tim eksekutif menghabiskan kurang dari 1 jam per bulan untuk membahas strategi.' },
        { front: 'Siklus PDCA (Pengayaan)', cue: 'Perbaikan harian', back: 'Plan (rencanakan perbaikan) → Do (uji skala kecil) → Check (evaluasi data) → Act (standarkan atau ulangi).' },
      ],
    },
    {
      id: 'i10l2-seq',
      kind: 'sequence_order',
      title: 'Susun urutan siklus perbaikan berkelanjutan PDCA',
      prompt: 'Urutkan empat langkah Deming Cycle (PDCA) dari perencanaan sampai standardisasi.',
      stepsInOrder: [
        { label: 'Plan', detail: 'Tetapkan target dan rencana perbaikan berdasarkan akar masalah.' },
        { label: 'Do', detail: 'Jalankan rencana perbaikan secara terkendali.' },
        { label: 'Check', detail: 'Bandingkan hasil aktual terhadap target rencana.' },
        { label: 'Act', detail: 'Standarkan jika berhasil, atau koreksi jika belum tercapai.' },
      ],
    },
    {
      id: 'i10l2-viz',
      kind: 'viz',
      title: 'Eksplorasi Siklus Direct Business & PDCA',
      mission: 'Putar tiap kuadran PDCA dan perhatikan bagaimana evaluasi (Check) wajib dilakukan sebelum standardisasi (Act).',
      vizType: 'ind_manage',
      vizMode: 'pdca',
    },
    { id: 'i10l2-q4', kind: 'question', questionId: 'iq-10-4' },
    { id: 'i10l2-q5', kind: 'question', questionId: 'iq-10-5' },
    { id: 'i10l2-q6', kind: 'question', questionId: 'iq-10-6' },
  ],

  'ind-10-l3': [
    {
      id: 'i10l3-trap',
      kind: 'trap',
      title: 'Jebakan klasik: membedakan Visi vs Misi',
      myth: 'Visi dan Misi artinya sama-sama target masa depan perusahaan.',
      fact: 'Visi = "Mau jadi apa di masa depan?" (aspirasi). Misi = "Apa alasan kita ada dan apa yang kita lakukan sekarang?" (mandat harian).',
    },
    {
      id: 'i10l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Manage Process & Strategi',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-11: Cluster Industry
  // ═══════════════════════════════════════════════════════════
  'ind-11-l1': [
    {
      id: 'i11l1-hook',
      kind: 'hook',
      title: 'Kenapa pabrik batik atau sepatu suka ngumpul di satu kota?',
      story:
        'Bukan kebetulan! Ketika pabrik inti berkumpul dekat pemasok bahan, tukang mesin, ekspedisi, kampus riset, dan bank dalam satu ekosistem yang saling percaya, semuanya jadi lebih murah, cepat, dan inovatif. Itulah Klaster Industri!',
      promptQuestion: 'Total ada 9 aktor ekosistem klaster industri — jangan ada yang tertinggal saat menghafal!',
    },
    {
      id: 'i11l1-fc',
      kind: 'flashcard_deck',
      title: 'Kelompokkan 9 Aktor Klaster Industri (3 × 3)',
      intro: 'Biar gampang dihafal, pecah 9 aktor menjadi 3 kelompok kecil isi 3!',
      mnemonic: {
        code: '3 Rantai + 3 Ilmu/Uang + 3 Penunjang',
        expansion: '(Inti, Bahan Baku, Mesin) + (Riset, Pelatihan, Pembiayaan) + (Logistik, Pemerintah, Pameran)',
      },
      cards: [
        { front: 'Grup 1: Inti & Pasokan (3 aktor)', cue: 'Yang bikin barang', back: '1) Industri Inti, 2) Pemasok Bahan Baku, 3) Pemasok Mesin/Peralatan.' },
        { front: 'Grup 2: Ilmu & Modal (3 aktor)', cue: 'Yang bikin pintar & kuat dana', back: '4) Lembaga Penelitian, 5) Lembaga Pelatihan, 6) Lembaga Pembiayaan.' },
        { front: 'Grup 3: Jaringan & Regulasi (3 aktor)', cue: 'Yang menggerakkan & memasarkan', back: '7) Ekspedisi/Logistik, 8) Pemerintah, 9) Organizer Pameran Industri.' },
      ],
    },
    {
      id: 'i11l1-sort',
      kind: 'sorter',
      title: 'Relasi Vertikal vs Horizontal di klaster industri',
      prompt: 'Tentukan apakah interaksi antaraktor ini bersifat vertikal (hulu–hilir rantai pasok) atau horizontal (sejenis/pendukung).',
      buckets: [
        { id: 'vert', label: 'Relasi Vertikal', hint: 'Hulu ke hilir (pemasok ↔ inti ↔ pembeli)' },
        { id: 'horiz', label: 'Relasi Horizontal', hint: 'Sesama produsen / lembaga pendukung' },
      ],
      items: [
        { text: 'Pemasok kain katun mengirim bahan ke pabrik garmen inti', bucketId: 'vert', why: 'Mengalir dari hulu (pemasok bahan) ke hilir (industri inti) → Vertikal.' },
        { text: 'Dua pabrik sepatu sejenis berbagi stan di pameran ekspor', bucketId: 'horiz', why: 'Interaksi antar pelaku di level yang sama / lewat pameran → Horizontal.' },
        { text: 'Kampus riset melatih pengrajin lokal soal pewarna alami baru', bucketId: 'horiz', why: 'Kolaborasi industri dengan lembaga riset/pelatihan pendukung → Horizontal.' },
        { text: 'Pabrik inti mengirim produk jadi melalui distributor ke toko ritel', bucketId: 'vert', why: 'Rantai distribusi hulu ke hilir menuju pasar → Vertikal.' },
      ],
      takeaway: 'Vertikal = naik-turun rantai pasok (bahan → pabrik → pasar). Horizontal = menyamping (rekan, kampus, bank, pemerintah).',
    },
    {
      id: 'i11l1-viz',
      kind: 'viz',
      title: 'Peta 9 Aktor Ekosistem Klaster Industri',
      mission: 'Klik tiap node aktor pada peta ekosistem untuk melihat peran uniknya serta garis hubungan vertikal vs horizontal.',
      vizType: 'ind_cluster',
      vizMode: 'actors',
    },
    { id: 'i11l1-q1', kind: 'question', questionId: 'iq-11-1' },
    { id: 'i11l1-q2', kind: 'question', questionId: 'iq-11-2' },
    { id: 'i11l1-q3', kind: 'question', questionId: 'iq-11-3' },
  ],

  'ind-11-l2': [
    {
      id: 'i11l2-hook',
      kind: 'hook',
      title: 'Dekat secara lokasi saja belum tentu sukses!',
      story:
        'Banyak kawasan industri penuh gedung pabrik berdempetan, tapi tetap sepi inovasi karena tidak ada rasa saling percaya dan tidak mau berbagi pengetahuan. Ini beda antara sekadar "kumpulan pabrik" (aglomerasi fisik) vs klaster yang sehat.',
      promptQuestion: 'Hafalkan 4 aspek penilaian kinerja klaster industri: S-L-P-E!',
    },
    {
      id: 'i11l2-fc',
      kind: 'flashcard_deck',
      title: '4 Aspek Kinerja & Faktor Kegagalan Klaster',
      mnemonic: {
        code: 'S · L · P · E',
        expansion: 'Sosial · Lingkungan · Proses Bisnis Internal · Ekonomi',
      },
      cards: [
        { front: 'Aspek Sosial', cue: 'Manusia & komunitas', back: 'Penciptaan lapangan kerja, kesejahteraan pekerja, dan kepercayaan antar pelaku lokal.' },
        { front: 'Aspek Lingkungan', cue: 'Keberlanjutan alam', back: 'Pengelolaan limbah bersama, efisiensi energi, dan minimnya pencemaran kawasan.' },
        { front: 'Aspek Proses Bisnis Internal', cue: 'Kolaborasi & inovasi', back: 'Transfer pengetahuan, standar mutu bersama, serta efisiensi rantai pasok.' },
        { front: 'Aspek Ekonomi', cue: 'Nilai uang & daya saing', back: 'Pertumbuhan omzet, nilai tambah, ekspor, dan daya tarik investasi.' },
      ],
    },
    {
      id: 'i11l2-viz',
      kind: 'viz',
      title: 'Simulasi Kinerja 4 Aspek Klaster Industri',
      mission: 'Buka tab kinerja klaster dan amati dampak ketika faktor kepercayaan atau riset turun drastis.',
      vizType: 'ind_cluster',
      vizMode: 'performance',
    },
    { id: 'i11l2-q4', kind: 'question', questionId: 'iq-11-4' },
    { id: 'i11l2-q5', kind: 'question', questionId: 'iq-11-5' },
    { id: 'i11l2-q6', kind: 'question', questionId: 'iq-11-6' },
  ],

  'ind-11-l3': [
    {
      id: 'i11l3-trap',
      kind: 'trap',
      title: 'Jebakan klaster: gedung berdempetan ≠ klaster sukses',
      myth: 'Kalau 50 pabrik sejenis dikumpulkan di satu kawasan industri, klaster otomatis berkembang pesat.',
      fact: 'Aglomerasi fisik saja tidak cukup! Tanpa kepercayaan, transfer pengetahuan, infrastruktur bersama, dan insentif yang selaras, klaster justru rawan gagal.',
    },
    {
      id: 'i11l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Klaster Industri',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-12: Enterprise Resource Planning (ERP)
  // ═══════════════════════════════════════════════════════════
  'ind-12-l1': [
    {
      id: 'i12l1-hook',
      kind: 'hook',
      title: 'Satu klik di kasir, semua divisi langsung tahu!',
      story:
        'Sebelum ada ERP, tim penjualan pakai Excel sendiri, gudang pakai buku tulis, keuangan pakai software lain. Akibatnya data sering beda! ERP menyatukan semuanya dalam satu basis data pusat (Single Source of Truth).',
      highlights: [
        { label: 'Core ERP', value: '3 Modul', note: 'Dapur dalam pabrik' },
        { label: 'Extended ERP', value: '4 Modul', note: 'Luar & analitik data' },
      ],
      promptQuestion: 'Jangan sampai ketukar: mana 3 Core ERP dan mana 4 Extended ERP!',
    },
    {
      id: 'i12l1-sort',
      kind: 'sorter',
      title: 'Pilah cepat: 3 Core ERP vs 4 Extended ERP',
      prompt: 'Tentukan apakah modul ini bagian dalam inti perusahaan (Core) atau menjembatani pihak luar & analitik (Extended).',
      buckets: [
        { id: 'core', label: 'Core ERP (3 modul)', hint: 'Operasi internal dasar' },
        { id: 'ext', label: 'Extended ERP (4 modul)', hint: 'Eksternal & analitik cerdas' },
      ],
      items: [
        { text: 'Accounting & Finance (buku besar, utang, piutang)', bucketId: 'core', why: 'Keuangan & akuntansi adalah satu dari 3 tulang punggung Core ERP.' },
        { text: 'CRM — Customer Relationship Management', bucketId: 'ext', why: 'Berhubungan langsung dengan pelanggan eksternal → Extended ERP.' },
        { text: 'Production & Materials Management (MRP, stok, produksi)', bucketId: 'core', why: 'Pengelolaan lantai produksi dan material internal → Core ERP.' },
        { text: 'Business Intelligence (dashboard analitik manajemen)', bucketId: 'ext', why: 'Lapisan analitik lanjutan di atas data operasional → Extended ERP.' },
        { text: 'Human Resource (data karyawan & penggajian)', bucketId: 'core', why: 'SDM internal adalah salah satu dari 3 Core ERP.' },
        { text: 'SCM & E-Business (kolaborasi pemasok & portal online)', bucketId: 'ext', why: 'Menghubungkan perusahaan ke mitra eksternal → Extended ERP.' },
      ],
      takeaway: 'Core (3): A-P-H (Accounting, Production/Materials, HR). Extended (4): B-C-S-E (BI, CRM, SCM, E-Business).',
    },
    {
      id: 'i12l1-viz',
      kind: 'viz',
      title: 'Peta Modul 3 Core & 4 Extended ERP',
      mission: 'Klik tiap modul ERP untuk melihat bagaimana satu transaksi otomatis memperbarui buku besar, stok gudang, dan analitik BI sekaligus.',
      vizType: 'ind_erp',
      vizMode: 'modules',
    },
    { id: 'i12l1-q1', kind: 'question', questionId: 'iq-12-1' },
    { id: 'i12l1-q2', kind: 'question', questionId: 'iq-12-2' },
    { id: 'i12l1-q3', kind: 'question', questionId: 'iq-12-3' },
  ],

  'ind-12-l2': [
    {
      id: 'i12l2-hook',
      kind: 'hook',
      title: 'Dua urat nadi ERP: uang masuk (O2C) & belanja bahan (P2P)',
      story:
        'Saat pelanggan memesan barang, alur Order-to-Cash (O2C) berjalan sampai uang masuk ke kas. Saat pabrik butuh beli bahan baku, alur Procure-to-Pay (P2P) berjalan sampai pemasok dibayar. Yuk susun urutannya biar anti-terbalik!',
      promptQuestion: 'Dan ingat: penyebab nomor 1 proyek ERP gagal bukan coding software-nya, melainkan manusia & data!',
    },
    {
      id: 'i12l2-seq',
      kind: 'sequence_order',
      title: 'Susun alur Order-to-Cash (O2C) di sistem ERP',
      prompt: 'Urutkan transaksi penjualan dari pesan masuk sampai uang diterima perusahaan.',
      stepsInOrder: [
        { label: 'Sales Order (terima pesanan pelanggan)' },
        { label: 'Cek & alokasi stok gudang' },
        { label: 'Pengiriman barang (Delivery / Goods Issue)' },
        { label: 'Terbitkan faktur tagihan (Billing / Invoice)' },
        { label: 'Terima pembayaran masuk (Payment / Cash)' },
      ],
      whyOrderMatters: 'Di ERP, setiap langkah otomatis membentuk jurnal akuntansi dan mengupdate stok tanpa input dua kali!',
    },
    {
      id: 'i12l2-viz',
      kind: 'viz',
      title: 'Simulasi Alur O2C & P2P Terintegrasi',
      mission: 'Jalankan simulasi aliran dokumen pada kedua alur untuk melihat efek Single Source of Truth lintas modul.',
      vizType: 'ind_erp',
      vizMode: 'flow',
    },
    { id: 'i12l2-q4', kind: 'question', questionId: 'iq-12-4' },
    { id: 'i12l2-q5', kind: 'question', questionId: 'iq-12-5' },
    { id: 'i12l2-q6', kind: 'question', questionId: 'iq-12-6' },
  ],

  'ind-12-l3': [
    {
      id: 'i12l3-trap',
      kind: 'trap',
      title: 'Jebakan ERP: salah sangka penyebab kegagalan proyek',
      myth: 'Implementasi ERP paling sering gagal karena server kurang cepat atau tampilan aplikasinya kurang keren.',
      fact: 'Titik rawan terbesar justru ada pada manajemen perubahan manusia (change management), pelatihan pengguna, dan kualitas master data yang berantakan (garbage in, garbage out).',
    },
    {
      id: 'i12l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Arsitektur & Kasus ERP',
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // IND-13: Support Process & Maintenance
  // ═══════════════════════════════════════════════════════════
  'ind-13-l1': [
    {
      id: 'i13l1-hook',
      kind: 'hook',
      title: 'Empat penjaga gawang diam-diam di balik layar pabrik',
      story:
        'Pelanggan tidak pernah melihat meja HR atau ruang server IT secara langsung. Tapi kalau gaji terlambat, jaringan ERP mati, atau mesin rusak di jam sibuk, seluruh produksi langsung lumpuh! Itulah 4 Support Processes CIMOSA.',
      promptQuestion: 'Yuk pastikan keempat penjaga gawang ini hafal luar kepala!',
    },
    {
      id: 'i13l1-fc',
      kind: 'flashcard_deck',
      title: 'Hafalkan 4 Support Processes CIMOSA',
      mnemonic: {
        code: 'H · I · F · M',
        expansion: 'HRM (Orang) · IT (Sistem & Data) · Finance & Accounting (Uang) · Maintenance (Mesin)',
      },
      cards: [
        { front: 'HRM (Human Resources)', cue: 'Urusan pekerja', back: 'Rekrutmen, pelatihan, penilaian kinerja, keselamatan kerja, dan pengembangan SDM.' },
        { front: 'IT (Information Technology)', cue: 'Urusan sistem & data', back: 'Menjaga jaringan, server, keamanan siber, ERP, dan kelancaran arus informasi internal.' },
        { front: 'Finance & Accounting', cue: 'Urusan kas & laporan', back: 'Anggaran, arus kas, pembukuan, pajak, penggajian, dan laporan keuangan.' },
        { front: 'Maintenance', cue: 'Urusan mesin & fasilitas', back: 'Menjaga mesin dan utilitas tetap siap beroperasi dengan downtime dan biaya serendah mungkin.' },
      ],
    },
    {
      id: 'i13l1-viz',
      kind: 'viz',
      title: 'Peta Ketergantungan 4 Support Processes',
      mission: 'Amati garis ketergantungan pada diagram: jika satu Support Process terganggu, Core Process mana yang paling cepat terdampak?',
      vizType: 'ind_support',
      vizMode: 'dependencies',
    },
    { id: 'i13l1-q1', kind: 'question', questionId: 'iq-13-1' },
    { id: 'i13l1-q2', kind: 'question', questionId: 'iq-13-2' },
    { id: 'i13l1-q3', kind: 'question', questionId: 'iq-13-3' },
  ],

  'ind-13-l2': [
    {
      id: 'i13l2-hook',
      kind: 'hook',
      title: '7 cara merawat mesin: dari ganti oli rutin sampai darurat!',
      story:
        'Tidak semua mesin di pabrik harus dirawat dengan cara yang sama. Lampu gudang boleh diganti saat putus (korektif), tapi turbin pesawat wajib dicek dengan sensor AI sebelum rusak (predictive)! Mari bedakan 7 strategi maintenance secara cepat.',
      promptQuestion: 'Perhatikan beda tipis antara TBM, FFM, CBM, Predictive, dan RBM — sering banget keluar di ujian PTSI!',
    },
    {
      id: 'i13l2-fc',
      kind: 'flashcard_deck',
      title: 'Hafalkan 7 Strategi Maintenance (5 Proaktif + 2 Korektif)',
      mnemonic: {
        code: 'T-F-C-P-R · D-E',
        expansion: 'Proaktif: TBM, FFM, CBM, Predictive, RBM | Korektif: Deferred, Emergency',
      },
      cards: [
        { front: 'TBM (Time-Based)', cue: 'Ikut kalender / jam jalan', back: 'Servis atau ganti komponen terjadwal secara berkala (mis. ganti oli tiap 5.000 km).' },
        { front: 'FFM (Failure-Finding)', cue: 'Cek alat pelindung tersembunyi', back: 'Uji berkala pada alat proteksi yang jarang aktif (mis. tes alarm kebakaran, katup darurat).' },
        { front: 'CBM (Condition-Based)', cue: 'Lihat kondisi aktual sekarang', back: 'Memantau getaran, suhu, atau ketebalan pelumas; servis dilakukan saat gejala menyimpang.' },
        { front: 'Predictive Maintenance', cue: 'Analitik prediksi sisa umur', back: 'Memakai sensor + analitik data untuk memprediksi kapan komponen akan rusak (RUL).' },
        { front: 'RBM (Risk-Based)', cue: 'Prioritas Probabilitas × Dampak', back: 'Memfokuskan sumber daya perawatan paling besar pada aset yang skor risikonya paling tinggi.' },
        { front: 'Deferred Corrective', cue: 'Rusak kecil, tunda terjadwal', back: 'Kerusakan non-kritis yang dibiarkan dulu lalu diperbaiki saat jadwal perawatan berikutnya.' },
        { front: 'Emergency Maintenance', cue: 'Darurat mendadak!', back: 'Mesin kritis mati mendadak sehingga harus diperbaiki detik itu juga dengan biaya & urgensi tinggi.' },
      ],
    },
    {
      id: 'i13l2-formula',
      kind: 'formula_reveal',
      title: 'Inherent Availability (Kesiapan Mesin)',
      plainWords:
        'Persentase waktu mesin siap dipakai adalah perbandingan antara rata-rata waktu mesin nyala (MTBF) dibagi total satu siklus nyala + waktu perbaikan (MTBF + MTTR).',
      latex: 'A_i = \\frac{MTBF}{MTBF + MTTR}',
      symbols: [
        { symbol: 'MTBF', meaning: 'Mean Time Between Failures (rata-rata waktu antar gagal)' },
        { symbol: 'MTTR', meaning: 'Mean Time To Repair (rata-rata lama perbaikan)' },
        { symbol: 'Risiko RBM', meaning: 'Probabilitas Kegagalan × Konsekuensi Dampak' },
      ],
      quickCheck: 'Kalau MTBF = 95 jam dan MTTR = 5 jam, maka Availability = 95 / (95 + 5) = 95%.',
    },
    {
      id: 'i13l2-viz',
      kind: 'viz',
      title: 'Simulasi 7 Strategi Maintenance & Availability',
      mission: 'Geser MTBF dan MTTR pada simulator untuk melihat strategi perawatan mana yang paling cocok dan bagaimana Availability berubah.',
      vizType: 'ind_support',
      vizMode: 'maintenance',
    },
    { id: 'i13l2-q4', kind: 'question', questionId: 'iq-13-4' },
    { id: 'i13l2-q5', kind: 'question', questionId: 'iq-13-5' },
    { id: 'i13l2-q6', kind: 'question', questionId: 'iq-13-6' },
  ],

  'ind-13-l3': [
    {
      id: 'i13l3-trap',
      kind: 'trap',
      title: 'Jebakan Maintenance: TBM vs FFM vs CBM',
      myth: 'Semua pemeriksaan rutin per bulan pasti masuk Time-Based Maintenance (TBM).',
      fact: 'Kalau yang dites adalah alat proteksi/cadangan untuk mencari kerusakan tersembunyi (alarm, sprinkler, fuse) → FFM. Kalau memeriksa getaran/suhu mesin aktif → CBM. Kalau langsung mengganti komponen sesuai umur jam/kalender → TBM.',
    },
    {
      id: 'i13l3-exam',
      kind: 'checkpoint_exam',
      title: 'Ujian Bertingkat: Support Process & Maintenance',
    },
  ],
};
