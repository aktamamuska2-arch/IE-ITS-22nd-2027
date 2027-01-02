import type { LessonStep } from '../types/academy';

/**
 * Handcrafted Reading Comprehension & Rhetorical Analysis flows for English World
 * Topics 1–4 and Topic 9 (19 lessons).
 * Philosophy: "Tangkap Bukti Teks (Evidence Spotter) → Analisis Hubungan → Uji Distraktor"
 */
export const LANG_FLOWS_A: Record<string, LessonStep[]> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. READING / UNDERSTANDING PARAGRAPHS (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'lang-01-l1': [
    {
      id: 'l01l1-hook',
      kind: 'hook',
      title: 'Paragraf Akademik Itu Punya Blueprint — Bukan Tumpukan Kalimat Acak!',
      story:
        'Saat membaca teks Bahasa Inggris panjang di ujian, siswa sering menerjemahkan kata demi kata hingga habis waktu. Padahal tiap kalimat punya "jabatan" jelas: satu kalimat jadi Topic Sentence (klaim induk), kalimat tengah jadi Evidence atau Example, lalu penutupnya Conclusion!',
      promptQuestion: 'Dari kutipan wacana Urban Tree Canopies, kalimat mana yang membuktikan klaim awalnya?',
    },
    {
      id: 'l01l1-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Peta Peran Kalimat di Paragraf',
      skillTag: 'Reading · Paragraph Structure',
      excerpt:
        'Expanding urban tree canopies offers cities one of the most cost-effective defenses against extreme summer heat. Broad leaves shade dark asphalt roads, while transpiration releases moisture that cools the surrounding air. For example, neighborhoods with dense street trees often record lower afternoon cooling bills.',
      cluePhrase: 'For example, neighborhoods with dense street trees often record lower afternoon cooling bills',
      question: 'Apa peran retoris kalimat ketiga dalam kutipan di atas terhadap klaim kalimat pertama?',
      options: [
        'Contoh konkret (Example) yang membuktikan efisiensi biaya dari kanopi pohon kota',
        'Kalimat sanggahan yang membatalkan klaim pertama',
        'Kesimpulan akhir kebijakan pemerintah kota',
      ],
      correctIndex: 0,
      reasoning:
        'Kalimat pertama adalah Topic Sentence (klaim luas tentang "cost-effective defenses"). Kalimat kedua memberi mekanisme biologis (Supporting Evidence: naungan & transpirasi), sedangkan penanda "For example" memperkenalkan bukti terukur berupa tagihan listrik pendingin yang lebih rendah!',
      distractorTip: 'Jangan samakan Supporting Evidence (penjelasan mekanisme umum) dengan Example (ilustrasi spesifik yang sering diawali "For example" atau "For instance").',
    },
    {
      id: 'l01l1-viz',
      kind: 'viz',
      title: 'Paragraph Annotation Studio: Urban Tree Canopies',
      mission: 'Klik tiap kalimat di studio anotasi untuk mengecek label Topic Sentence, Evidence, Example, Contrast, dan Conclusion.',
      vizType: 'lang_paragraph',
      vizMode: 'pas-urban-cooling',
    },
    { id: 'l01l1-q1', kind: 'question', questionId: 'ql-01-1' },
  ],

  'lang-01-l2': [
    {
      id: 'l01l2-hook',
      kind: 'hook',
      title: 'Discourse Markers: Rambu Lalu Lintas Arah Logika Paragraf',
      story:
        'Begitu matamu melihat kata "However", "Nevertheless", atau "Even so", bersiaplah: kalimat setelahnya PASTI membelokkan arah argumen! Sebaliknya, kata "First ... subsequently" menata urutan teknis, sedangkan "Therefore / Consequently" menarik garis kesimpulan sebab-akibat.',
      promptQuestion: 'Mana bedanya Contrast murni dengan Concession (konsesi)?',
    },
    {
      id: 'l01l2-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Keluarga Discourse Markers',
      prompt: 'Kelompokkan penanda wacana berikut sesuai fungsi logisnya di dalam paragraf!',
      buckets: [
        { id: 'cause', label: 'Cause-Effect (Sebab–Akibat)', hint: 'Hasil / konsekuensi logis' },
        { id: 'contrast', label: 'Contrast / Concession', hint: 'Berbalik arah / pengecualian' },
        { id: 'sequence', label: 'Sequence / Addition', hint: 'Urutan proses atau tambahan' },
      ],
      items: [
        { text: 'therefore · consequently · as a result', bucketId: 'cause', why: 'Menyatakan bahwa klausa kedua adalah dampak atau kesimpulan dari klausa pertama.' },
        { text: 'nevertheless · even so · in contrast', bucketId: 'contrast', why: 'Memunculkan fakta tandingan, batasan biaya, atau pengakuan pengecualian.' },
        { text: 'first ... subsequently · furthermore', bucketId: 'sequence', why: 'Menunjukkan langkah kronologis proses atau poin pendukung tambahan searah.' },
        { text: 'although · while (kontras) · yet', bucketId: 'contrast', why: 'Membuka konsesi ("meskipun") sebelum menghadirkan kondisi pembatas.' },
      ],
      takeaway: 'Cek hubungan makna dua klausa kanan–kiri sebelum memilih kata sambung di soal rumpang!',
    },
    {
      id: 'l01l2-viz',
      kind: 'viz',
      title: 'Studio Anotasi: Sequence & Contrast pada Microgrids',
      mission: 'Amati bagaimana "First ... subsequently" menata langkah teknis lalu "Nevertheless" membalik fokus ke kendala biaya.',
      vizType: 'lang_paragraph',
      vizMode: 'pas-microgrids',
    },
    { id: 'l01l2-q1', kind: 'question', questionId: 'ql-01-4' },
    { id: 'l01l2-q2', kind: 'question', questionId: 'ql-01-5' },
    { id: 'l01l2-q3', kind: 'question', questionId: 'ql-01-8' },
  ],

  'lang-01-l3': [
    {
      id: 'l01l3-hook',
      kind: 'hook',
      title: 'Jebakan Pronoun Reference: "It", "They", atau "This Familiarity" Merujuk Ke Mana?',
      story:
        'Soal "What does the word X refer to?" hampir selalu hadir di Preliminary! Kesalahan tersering adalah memilih kata benda yang paling dekat jaraknya tanpa mengecek kecocokan jumlah (tunggal vs jamak) dan kecocokan makna jika disubstitusikan ulang.',
      promptQuestion: 'Pada paragraf Spacing Effect, ke gagasan mana frasa "this familiarity" merujuk?',
    },
    {
      id: 'l01l3-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Lacak Anteseden "this familiarity"',
      skillTag: 'Reading · Pronoun & Lexical Reference',
      excerpt:
        'Students frequently rely on intensive overnight cramming because massed study creates a deceptive sense of fluency. Although re-reading highlighted notes repeatedly feels effortless, cognitive psychologists warn that this familiarity rarely survives beyond forty-eight hours.',
      cluePhrase: 'a deceptive sense of fluency',
      question: 'Mengacu ke paragraf di atas, apa yang dirujuk oleh frasa "this familiarity"?',
      options: [
        'Rasa akrab dan kelancaran semu akibat membaca ulang catatan (a deceptive sense of fluency / feels effortless)',
        'Empat puluh delapan jam setelah ujian selesai',
        'Para psikolog kognitif yang meneliti memori',
      ],
      correctIndex: 0,
      reasoning:
        'Frasa demonstratif "this + abstract noun" merangkum keadaan dari klausa tepat sebelumnya: rasa lancar yang menipu dan terasa ringan saat membaca ulang catatan ("deceptive sense of fluency" / "feels effortless").',
      distractorTip: 'Uji substitusi: ganti "this familiarity" dengan kandidat jawabanmu—hanya "rasa akrab semu" yang masuk akal bersama predikat "rarely survives beyond 48 hours".',
    },
    {
      id: 'l01l3-viz',
      kind: 'viz',
      title: 'Studio Anotasi: Pronoun Reference pada Spacing Effect',
      mission: 'Aktifkan sorotan Pronoun Reference untuk melihat rantai rujukan antarkalimat.',
      vizType: 'lang_paragraph',
      vizMode: 'pas-spacing-effect',
    },
    { id: 'l01l3-q1', kind: 'question', questionId: 'ql-01-2' },
    { id: 'l01l3-q2', kind: 'question', questionId: 'ql-01-3' },
  ],

  'lang-01-l4': [
    {
      id: 'l01l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Kohesi Paragraf & Inferensi Kontekstual',
      story:
        'Pada teks akademik tingkat lanjut (seperti The Paradox of Over-Automation), penulis sering menyembunyikan kesimpulan sebenarnya sesudah kata "Yet" atau "Consequently". Mari uji kemampuan memburu bukti kohesi sebelum masuk 12 soal checkpoint!',
      promptQuestion: 'Siap menguji pemahaman struktur paragraf, discourse markers, dan referensi pronomina?',
    },
    {
      id: 'l01l4-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Rujukan Pronomina & Konsesi di Teks Padat',
      skillTag: 'Reading · Cohesion Check',
      excerpt:
        'Because passive observers gradually lose situational awareness—a cognitive erosion known as skill atrophy—they struggle to diagnose cascading sensor alarms within seconds. Consequently, replacing human judgment altogether can backfire unless interfaces keep operators engaged.',
      cluePhrase: 'passive observers',
      question: 'Kata ganti "they" dalam kalimat pertama merujuk tepat pada siapa?',
      options: [
        'Passive observers (para pengawas/operator pasif yang memantau sistem otomatis)',
        'Cascading sensor alarms',
        'Real-time diagnostics interfaces',
      ],
      correctIndex: 0,
      reasoning:
        'Subjek jamak "passive observers" memerlukan verba kemampuan kognitif ("struggle to diagnose"). Benda mati seperti "sensor alarms" tidak dapat mendiagnosis alarm secara sadar!',
      distractorTip: 'Selalu cek Agreement (tunggal/jamak) + Semantic Agency (bisa/tidaknya subjek melakukan kata kerja sesudahnya).',
    },
    {
      id: 'l01l4-viz',
      kind: 'viz',
      title: 'Studio Anotasi: Complex Academic Paragraph',
      mission: 'Periksa interaksi sebab-akibat ("Because", "Consequently") pada teks Automation Paradox sebelum ujian.',
      vizType: 'lang_paragraph',
      vizMode: 'pas-automation-paradox',
    },
    { id: 'l01l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Reading & Understanding Paragraphs' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. MAIN IDEA OF TEXT / PARAGRAPH (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'lang-02-l1': [
    {
      id: 'l02l1-hook',
      kind: 'hook',
      title: 'Topic vs Main Idea: Frasa Benda vs Klaim Lengkap Penulis!',
      story:
        'Banyak siswa memilih opsi Main Idea cuma karena topiknya cocok! Padahal "Community microgrids" hanyalah TOPIC (subjek umum), belum punya klaim! MAIN IDEA wajib menjawab dua hal sekaligus: (1) Apa topiknya? + (2) Apa argumen/poin utamanya tentang topik itu?',
      promptQuestion: 'Dan apakah Main Idea selalu tertulis di kalimat pertama (Stated), atau sering harus disimpulkan (Implied)?',
    },
    {
      id: 'l02l1-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Merangkum Implied Main Idea (Tidak Tertulis Eksplisit)',
      skillTag: 'Reading · Stated vs Implied Main Idea',
      excerpt:
        'Community microgrids enable local hospitals and neighborhoods to generate solar electricity independently when transmission lines fail. Nevertheless, upfront installation expenses remain prohibitive for many municipalities. Critics also caution that isolated grids can falter without trained technicians.',
      cluePhrase: 'upfront installation expenses remain prohibitive',
      question: 'Kalimat mana yang merupakan IMPLIED MAIN IDEA paling utuh dari paragraf di atas?',
      options: [
        'Meskipun microgrid memperkuat ketahanan listrik saat padam, biaya awal tinggi dan kebutuhan teknisi membatasi adopsinya',
        'Rumah sakit lokal selalu memproduksi listrik surya lebih murah daripada jaringan nasional',
        'Semua jaringan listrik nasional pasti gagal tanpa baterai litium',
      ],
      correctIndex: 0,
      reasoning:
        'Tidak ada satu kalimat pun yang merangkum keduanya sekaligus! Paragraf memaparkan manfaat ketahanan ("generate independently when lines fail") LALU menyeimbangkannya dengan hambatan ("prohibitive expenses" + "trained technicians"). Main idea tersirat wajib merangkum kedua sisi tersebut.',
      distractorTip: 'Hati-hati pada teks bertipe "Keunggulan + Namun/Nevertheless + Kendala": Main Idea sejatinya hampir selalu memuat KEDUA sisi (pro dan kendala), bukan salah satu saja!',
    },
    {
      id: 'l02l1-viz',
      kind: 'viz',
      title: 'Main Idea Builder: Uji Stated vs Implied pada Microgrids',
      mission: 'Periksa bagaimana topik, poin pembatas, dan kesimpulan digabung menjadi satu kalimat Main Idea.',
      vizType: 'lang_mainidea',
      vizMode: 'pas-microgrids',
    },
    { id: 'l02l1-q1', kind: 'question', questionId: 'ql-02-1' },
    { id: 'l02l1-q2', kind: 'question', questionId: 'ql-02-3' },
  ],

  'lang-02-l2': [
    {
      id: 'l02l2-hook',
      kind: 'hook',
      title: 'Bedakan Gagasan Utama (Payung) vs Detail Pendukung (Tiangnya) + Tujuan Penulis',
      story:
        'Bayangkan Main Idea sebagai ATAP PAYUNG yang menaungi seluruh paragraf, sedangkan fakta seperti "tagihan AC turun di siang hari" hanyalah salah satu TIANG pendukung di bawahnya. Selain itu, Author Purpose bertanya "UNTUK APA penulis menyusun paragraf ini?" (to explain, to contrast, to critique, atau to evaluate).',
      promptQuestion: 'Bagaimana memastikan satu pilihan bukan sekadar Supporting Detail yang diangkat jadi Main Idea?',
    },
    {
      id: 'l02l2-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Menentukan Author Purpose (Tujuan Penulis)',
      skillTag: 'Reading · Author Purpose & Scope',
      excerpt:
        'Expanding urban tree canopies offers cities one of the most cost-effective defenses against extreme summer heat. Broad leaves shade dark asphalt roads, while transpiration cools the air. However, planting saplings alone does not guarantee benefits without regular irrigation. Therefore, durable urban forestry requires both thoughtful species selection and maintenance.',
      cluePhrase: 'requires both thoughtful species selection and maintenance',
      question: 'Apa tujuan utama (Author Purpose) penulis menyusun paragraf ini?',
      options: [
        'Menjelaskan cara pohon kota mendinginkan lingkungan sekaligus mengidentifikasi syarat perawatan agar manfaatnya bertahan lama',
        'Menjual sistem irigasi tetes otomatis kepada perusahaan konstruksi jalan',
        'Membuktikan bahwa menanam pohon tidak punya pengaruh apa pun terhadap suhu aspal',
      ],
      correctIndex: 0,
      reasoning:
        'Paragraf menggabungkan penjelasan mekanisme ("shade", "transpiration") dengan syarat keberhasilan ("regular irrigation", "thoughtful species selection and maintenance")—cocok tepat dengan tujuan informatif + syarat kebijakan ("To explain ... and identify conditions").',
      distractorTip: 'Perhatikan kata kerja tujuan: "to critique/challenge" jika banyak sanggahan; "to explain/illustrate" jika menjelaskan mekanisme; "to weigh/evaluate" jika menimbang pro-kontra.',
    },
    {
      id: 'l02l2-viz',
      kind: 'viz',
      title: 'Main Idea & Supporting Details: Urban Tree Canopies',
      mission: 'Bandingkan pernyataan Main Idea yang memayungi paragraf dengan detail pendukung spesifik.',
      vizType: 'lang_mainidea',
      vizMode: 'pas-urban-cooling',
    },
    { id: 'l02l2-q1', kind: 'question', questionId: 'ql-02-5' },
    { id: 'l02l2-q2', kind: 'question', questionId: 'ql-02-9' },
  ],

  'lang-02-l3': [
    {
      id: 'l02l3-hook',
      kind: 'hook',
      title: 'Mengenal 4 Pengecoh Klasik Soal Main Idea agar Tak Pernah Terkecoh Lagi!',
      story:
        'Pembuat soal bahasa Inggris profesional hampir selalu memakai 4 cetakan jebakan yang sama: (1) Too Broad (terlalu umum/melebar), (2) Too Narrow (hanya mengutip 1 detail kecil), (3) Partly True / One-Sided (benar separuh, melupakan kalimat "However"), dan (4) Unsupported (mengarang klaim yang tak ada di teks)!',
      promptQuestion: 'Bisa tidak mendiagnosis jenis jebakan tiap opsi salah secara sadar?',
    },
    {
      id: 'l02l3-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Diagnosis 4 Pengecoh Main Idea (Teks Spacing Effect)',
      prompt: 'Untuk teks tentang "Distributed practice beats overnight cramming for retention", diagnosis jenis jebakan tiap opsi salah berikut!',
      buckets: [
        { id: 'broad', label: 'Too Broad (Terlalu Luas)', hint: 'Melampaui topik teks' },
        { id: 'narrow', label: 'Too Narrow (Terlalu Sempit)', hint: 'Cuma ambil 1 detail angka/contoh' },
        { id: 'unsupported', label: 'Unsupported / Contradicts', hint: 'Tidak didukung teks / bertentangan' },
      ],
      items: [
        { text: '"All school systems worldwide should abolish final exams immediately."', bucketId: 'unsupported', why: 'Teks hanya membandingkan cramming vs spaced practice, tidak pernah menyerukan penghapusan ujian!' },
        { text: '"Human memory and every cognitive process in the brain are fascinating topics."', bucketId: 'broad', why: 'Terlalu umum—tidak menyebut cramming maupun jeda belajar.' },
        { text: '"Re-reading notes creates familiarity that fades after forty-eight hours."', bucketId: 'narrow', why: 'Memang benar di teks, tapi hanya potongan dari kalimat 2; mengabaikan solusi distributed practice di paragraf 2.' },
        { text: '"Highlighting notes is the most reliable method for long-term memory."', bucketId: 'unsupported', why: 'Justru berkebalikan dari peringatan teks bahwa re-reading memberi rasa lancar semu.' },
      ],
      takeaway: 'Gunakan teknik eliminasi 4 jebakan ini saat ragu memilih antara dua opsi Main Idea!',
    },
    {
      id: 'l02l3-viz',
      kind: 'viz',
      title: 'Lab Diagnosis Distraktor Main Idea: Spacing Effect',
      mission: 'Uji kandidat pernyataan Main Idea terhadap paragraf lengkap Why Cramming Fails.',
      vizType: 'lang_mainidea',
      vizMode: 'pas-spacing-effect',
    },
    { id: 'l02l3-q1', kind: 'question', questionId: 'ql-02-2' },
    { id: 'l02l3-q2', kind: 'question', questionId: 'ql-02-4' },
    { id: 'l02l3-q3', kind: 'question', questionId: 'ql-02-8' },
  ],

  'lang-02-l4': [
    {
      id: 'l02l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Sintesis Main Idea Lintas Paragraf',
      story:
        'Ketika sebuah bacaan terdiri dari dua atau lebih paragraf, Main Idea keseluruhan harus menyatukan benang merah SEMUA paragraf—bukan cuma paragraf pertama! Pada Automation Paradox, paragraf 1 mengkritik masalah hilangnya kesiagaan manusia, sedangkan paragraf 2 menawarkan solusi desain kolaboratif.',
      promptQuestion: 'Siap menguji ketajaman sintesis Main Idea dan eliminasi distraktor di 12 soal ujian bertingkat?',
    },
    {
      id: 'l02l4-trap',
      kind: 'trap',
      title: 'Jangan Memilih Jawaban Main Idea Hanya dari Paragraf Pertama!',
      myth: 'Cukup baca kalimat pertama paragraf 1 saja, pasti itu langsung Main Idea seluruh bacaan.',
      fact: 'Banyak teks akademik membuka paragraf 1 dengan "Mitos / Asumsi Populer" (contoh: "Proponents often assume...") lalu MEMBANTAHNYA habis-habisan di kalimat "Yet ..." dan paragraf 2!',
      quickExample: 'Selalu cek kalimat transisi kontras ("Yet", "However", "In contrast") sebelum mengunci jawaban Main Idea.',
    },
    {
      id: 'l02l4-viz',
      kind: 'viz',
      title: 'Sintesis Gagasan Utama: The Automation Paradox',
      mission: 'Bandingkan klaim pembuka vs tesis nyata penulis di kedua paragraf sebelum ujian checkpoint.',
      vizType: 'lang_mainidea',
      vizMode: 'pas-automation-paradox',
    },
    { id: 'l02l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Main Idea of Text & Paragraph' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. AUTHOR'S ATTITUDE (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'lang-03-l1': [
    {
      id: 'l03l1-hook',
      kind: 'hook',
      title: 'Nada Penulis Itu Bukan Cuma "Positif vs Negatif" — Lihat Spektrum Sikapnya!',
      story:
        'Di soal "What is the author’s attitude toward X?", jarang jawabannya ekstrem seperti "furious" (murka) atau "ecstatic" (kegirangan). Penulis akademik hampir selalu berada di spektrum halus: Pragmatic, Cautiously Optimistic, Skeptical, Critical, atau Objective-Analytical!',
      promptQuestion: 'Dari mana bukti nada (tone) itu bisa dilacak tanpa menebak-nebak?',
    },
    {
      id: 'l03l1-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Baca Sikap Pragmatis dari Pilihan Diksi Penulis',
      skillTag: 'Reading · Author Attitude Spectrum',
      excerpt:
        'Expanding urban tree canopies offers cities one of the most cost-effective defenses against extreme summer heat. However, planting saplings alone does not guarantee cooling benefits if municipal crews neglect regular irrigation during prolonged droughts.',
      cluePhrase: 'does not guarantee',
      question: 'Melihat kata "most cost-effective defenses" sekaligus pembatas "does not guarantee", sikap mana yang paling tepat menggambarkan penulis?',
      options: [
        'Pragmatic & conditionally supportive (mendukung kuat, tapi bersyarat atas perawatan nyata)',
        'Completely cynical and dismissive (sinis dan menolak seluruh proyek pohon kota)',
        'Indifferent (masa bodoh tanpa posisi jelas)',
      ],
      correctIndex: 0,
      reasoning:
        'Frasa evaluatif positif ("most cost-effective") menunjukkan dukungan, sedangkan modalitas pembatas ("does not guarantee ... if neglect irrigation") menunjukkan sikap pragmatis yang sadar syarat teknis—bukan fanatik buta atau sinis.',
      distractorTip: 'Waspadai opsi nada terlalu ekstrem seperti "outraged", "hostile", atau "unconditionally enthusiastic" dalam teks ilmiah/kebijakan.',
    },
    {
      id: 'l03l1-viz',
      kind: 'viz',
      title: 'Tone & Attitude Meter: Urban Tree Canopies',
      mission: 'Periksa spektrum sikap penulis serta bukti diksi evaluatif dan modalitas di panel Tone.',
      vizType: 'lang_tone',
      vizMode: 'pas-urban-cooling',
    },
    { id: 'l03l1-q1', kind: 'question', questionId: 'ql-03-1' },
    { id: 'l03l1-q2', kind: 'question', questionId: 'ql-03-8' },
  ],

  'lang-03-l2': [
    {
      id: 'l03l2-hook',
      kind: 'hook',
      title: 'Tiga Sidik Jari Sikap Penulis: Evaluative Diction, Hedging & Modality',
      story:
        'Penulis menunjukkan perasaannya lewat tiga senjata bahasa: (1) Evaluative Diction — kata sifat bermuatan nilai ("prohibitive", "unsettling", "promising"); (2) Hedging — pelunak klaim ("often", "rarely", "critics caution"); dan (3) Modality — tingkat kepastian ("could make viable" vs "must").',
      promptQuestion: 'Pada teks Microgrids, kata mana yang membuktikan penulis bersikap "Cautiously Optimistic"?',
    },
    {
      id: 'l03l2-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Evaluative Diction & Modality di Teks Microgrids',
      skillTag: 'Reading · Hedging & Modality Clues',
      excerpt:
        'Nevertheless, upfront installation expenses remain prohibitive for many low-income municipalities. Even so, engineers maintain that hybrid financing models could make resilient local power viable within a decade.',
      cluePhrase: 'could make resilient local power viable',
      question: 'Mengapa pemakaian kata "could make ... viable" bersama pengakuan biaya "prohibitive" menandakan sikap "Cautiously Optimistic"?',
      options: [
        'Modal "could" memberi harapan bersyarat yang terukur, bukan jaminan mutlak bahwa masalah biaya otomatis selesai',
        'Kata "prohibitive" berarti penulis benci terhadap energi surya',
        'Modal "could" menandakan masa lalu yang sudah mustahil terwujud',
      ],
      correctIndex: 0,
      reasoning:
        'Penulis jujur menyebut hambatan mahal ("remain prohibitive"), lalu menutup dengan "Even so ... could make viable within a decade"—harapan hati-hati (cautious optimism), jauh lebih realistis daripada klaim "will definitely solve overnight".',
      distractorTip: 'Lihat selalu apakah penulis pakai "will certainly" (yakin tinggi) atau "could / might / may" (optimisme hati-hati).',
    },
    {
      id: 'l03l2-viz',
      kind: 'viz',
      title: 'Tone & Attitude Analyzer: Microgrids Trade-offs',
      mission: 'Soroti diksi evaluatif, hedging, dan modalitas untuk mengukur tingkat kepastian (certainty level) penulis.',
      vizType: 'lang_tone',
      vizMode: 'pas-microgrids',
    },
    { id: 'l03l2-q1', kind: 'question', questionId: 'ql-03-2' },
    { id: 'l03l2-q2', kind: 'question', questionId: 'ql-03-3' },
    { id: 'l03l2-q3', kind: 'question', questionId: 'ql-03-9' },
  ],

  'lang-03-l3': [
    {
      id: 'l03l3-hook',
      kind: 'hook',
      title: 'Jebakan Terklasik di Soal Attitude: Sikap Pihak Lain vs Sikap Penulis Sendiri!',
      story:
        'Hampir setiap teks debat diawali kalimat seperti "Proponents of hyper-automation often assume that..." ("Para pendukung hiper-otomasi sering berasumsi bahwa..."). Awas! Itu BUKAN pendapat penulis—itu asumsi lawan yang sedang dikutip untuk dibongkar kelemahannya di kalimat berikutnya!',
      promptQuestion: 'Frasa apa yang membocorkan bahwa penulis sedang mengkritisi asumsi pihak tersebut?',
    },
    {
      id: 'l03l3-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Membedakan Klaim Penulis vs Klaim yang Dikritik',
      skillTag: 'Reading · Counterargument & Stance',
      excerpt:
        'Proponents of hyper-automation often assume that removing human operators eliminates operational error. Yet decades of aviation audits reveal an unsettling paradox: the more reliable automated software becomes, the harder it is for standby supervisors to intervene during rare anomalies.',
      cluePhrase: 'an unsettling paradox',
      question: 'Apa sikap penulis terhadap keyakinan para pendukung hiper-otomasi ("Proponents ... often assume")?',
      options: [
        'Kritis dan skeptis, karena asumsi tersebut justru menciptakan "unsettling paradox" yang dapat menjadi bumerang',
        'Sepakat penuh bahwa operator manusia memang seharusnya dihapus total',
        'Bingung karena tidak punya data audit penerbangan sama sekali',
      ],
      correctIndex: 0,
      reasoning:
        'Kata kerja jarak "often assume" + penanda balik "Yet" + diksi bermuatan tajam "unsettling paradox" langsung memisahkan suara penulis (kritis-analitis) dari asumsi naif "proponents".',
      distractorTip: 'Hati-hati pada penanda atribusi seperti "Critics argue", "Advocates claim", "Often assume": pastikan kamu tahu apakah penulis SETUJU atau justru MENYANGGAH atribusi itu!',
    },
    {
      id: 'l03l3-viz',
      kind: 'viz',
      title: 'Tone & Counterargument Lab: The Automation Paradox',
      mission: 'Periksa frasa jarak dan evaluasi kritis penulis terhadap asumsi hiper-otomasi.',
      vizType: 'lang_tone',
      vizMode: 'pas-automation-paradox',
    },
    { id: 'l03l3-q1', kind: 'question', questionId: 'ql-03-4' },
    { id: 'l03l3-q2', kind: 'question', questionId: 'ql-03-5' },
  ],

  'lang-03-l4': [
    {
      id: 'l03l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint: Complex Author’s Attitude & Value Judgment',
      story:
        'Pada wacana bisnis seperti Circular Packaging, penulis menilai dua pilihan berdasarkan angka biaya siklus hidup dan syarat batas ("only if at least ninety percent"). Nada seperti ini bersifat Objective & Cost-Analytical—tidak emosional, tapi tegas pada syarat kalkulasi.',
      promptQuestion: 'Siap menghadapi 12 soal checkpoint Author’s Attitude lintas tingkat kesulitan?',
    },
    {
      id: 'l03l4-trap',
      kind: 'trap',
      title: 'Jangan Campur Adukkan "Kritis" (Critical) dengan "Kasihan/Marah"!',
      myth: 'Kalau nada penulis disebut "critical", berarti teksnya pasti penuh kata emosional dan marah.',
      fact: 'Dalam Bahasa Inggris akademik, "Critical & Analytical" berarti mengevaluasi secara tajam berdasarkan bukti, kontradiksi, atau analisis biaya-manfaat—bukan marah emosional!',
      quickExample: '"Appears cheaper ... true lifecycle expense ... viable only if" = Objective & Cost-Analytical.',
    },
    {
      id: 'l03l4-viz',
      kind: 'viz',
      title: 'Tone & Attitude Lab: Circular Packaging',
      mission: 'Cek tiga bukti bahasa pada Circular Packaging sebelum memulai ujian topik 3.',
      vizType: 'lang_tone',
      vizMode: 'pas-circular-packaging',
    },
    { id: 'l03l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Author’s Attitude' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. SYNONYM, ANTONYM, OR DEFINITION OF A WORD (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'lang-04-l1': [
    {
      id: 'l04l1-hook',
      kind: 'hook',
      title: 'Ketemu Kata Inggris Asing? Kamu Bisa Menguak Maknanya dari 4 Context Clues!',
      story:
        'Mustahil menghafal kamus sebelum ujian, dan sebenarnya pembuat soal sengaja menguji kemampuan menebak arti kata dari KONTEKS! Biasanya kalimat di sekitarnya menyisipkan petunjuk berupa Definition (tanda strip/koma), Example, Restatement, atau Contrast.',
      promptQuestion: 'Dari kutipan Urban Cooling, bagaimana cara tahu arti kata "barren" tanpa buka kamus?',
    },
    {
      id: 'l04l1-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Pecahkan Makna "barren" Lewat Contrast Clue',
      skillTag: 'Vocabulary · Context Clues',
      excerpt:
        'Neighborhoods with dense street trees often record lower afternoon cooling bills than barren commercial districts.',
      cluePhrase: 'dense street trees',
      question: 'Melalui kata pembanding "than" terhadap "dense street trees", apa arti kata "barren" yang paling tepat?',
      options: [
        'Tandus / gersang tanpa pepohonan (treeless / bare)',
        'Penuh taman kota yang rimbun dan sejuk',
        'Sangat padat penduduknya',
      ],
      correctIndex: 0,
      reasoning:
        'Kata hubung komparatif "than" mengontraskan dua jenis distrik: lingkungan dengan "dense street trees" (pepohonan lebat) vs "barren commercial districts" → maka "barren" bermakna gundul/tanpa pepohonan (antonim dari dense/lush)!',
      distractorTip: 'Selalu cek apakah ada penanda kontras (than, unlike, whereas, however) atau penanda definisi (— / known as / i.e.) tepat di samping kata target.',
    },
    {
      id: 'l04l1-viz',
      kind: 'viz',
      title: 'Vocab Clue Inspector: Urban Tree Canopies',
      mission: 'Klik kata bertarget ("transpiration", "barren", "prolonged") untuk memeriksa petunjuk konteks, sinonim, dan antonimnya.',
      vizType: 'lang_vocab',
      vizMode: 'pas-urban-cooling',
    },
    { id: 'l04l1-q1', kind: 'question', questionId: 'ql-04-1' },
    { id: 'l04l1-q2', kind: 'question', questionId: 'ql-04-3' },
  ],

  'lang-04-l2': [
    {
      id: 'l04l2-hook',
      kind: 'hook',
      title: 'Bongkar Kata Sulit Pakai Prefiks–Sufiks & Cek Jenis Kata (Part of Speech)!',
      story:
        'Selain konteks, bongkar komponen katanya! Misalnya kata "unaffordable" = un- (tidak) + afford (mampu) + -able (bisa) = kata sifat "tak terjangkau". Dan ingat aturan emas soal sinonim: kalau kata soalnya Adjective ("prohibitive"), jawabannya WAJIB Adjective juga, bukan Noun!',
      promptQuestion: 'Bagaimana cara menyamakan arti sekaligus Part of Speech pada kata "prohibitive" dan "falter"?',
    },
    {
      id: 'l04l2-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Cocokkan Jenis Kata & Makna di Teks Microgrids',
      prompt: 'Pasangkan kata target dengan padanan yang tepat baik secara makna maupun Part of Speech!',
      buckets: [
        { id: 'adj', label: 'Adjective (Kata Sifat)', hint: 'Menerangkan benda/biaya' },
        { id: 'verb', label: 'Verb (Kata Kerja)', hint: 'Menyatakan aksi/kondisi' },
      ],
      items: [
        { text: 'prohibitive (expenses remain prohibitive) ≈ unaffordable / excessive', bucketId: 'adj', why: 'Adjective berakhiran -ive menjelaskan expenses sebagai terlalu mahal hingga menghalangi pembelian.' },
        { text: 'viable (make local power viable) ≈ feasible / workable', bucketId: 'adj', why: 'Adjective berakhiran -able berarti layak dijalankan secara praktis dan ekonomis.' },
        { text: 'falter (isolated grids can still falter) ≈ stumble / fail', bucketId: 'verb', why: 'Mengikuti modal "can still ..." → harus berkelas kata Verb (melemah/terhenti operasinya).' },
      ],
      takeaway: 'Cek akhiran umum: -tion/-ment/-ity = Noun; -ive/-able/-ous = Adjective; -ize/-ate/-en = Verb; -ly = Adverb.',
    },
    {
      id: 'l04l2-viz',
      kind: 'viz',
      title: 'Vocab Clue & Word Family Lab: Microgrids',
      mission: 'Bandingkan word family (prohibit / prohibition / prohibitive) dan kolokasi akademiknya.',
      vizType: 'lang_vocab',
      vizMode: 'pas-microgrids',
    },
    { id: 'l04l2-q1', kind: 'question', questionId: 'ql-04-2' },
    { id: 'l04l2-q2', kind: 'question', questionId: 'ql-04-4' },
    { id: 'l04l2-q3', kind: 'question', questionId: 'ql-04-8' },
  ],

  'lang-04-l3': [
    {
      id: 'l04l3-hook',
      kind: 'hook',
      title: 'Satu Kata Punya Banyak Arti (Polysemy) — Arti Kamus Umum Bisa Menipu!',
      story:
        'Kata "address" sehari-hari berarti "alamat", tapi di jurnal teknik "address a bottleneck" artinya "mengatasi/menangani masalah"! Begitu juga "critical" atau "obsolete". Karena itu kamu wajib mengganti kata di kalimat asli dengan kandidat jawaban untuk menguji kecocokan kolokasinya!',
      promptQuestion: 'Bagaimana cara membaca definition clue dengan tanda strip (—) pada kata "erosion" / "atrophy"?',
    },
    {
      id: 'l04l3-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Mengartikan "erosion" Lewat Restatement Clue',
      skillTag: 'Vocabulary · Polysemy & Restatement Clue',
      excerpt:
        'Because passive observers gradually lose situational awareness—a cognitive erosion known as skill atrophy—they struggle to diagnose cascading sensor alarms within seconds.',
      cluePhrase: 'gradually lose situational awareness',
      question: 'Berdasar kutipan di atas, makna kontekstual "erosion" paling tepat digantikan oleh kata mana?',
      options: [
        'Gradual degradation / decline (pengikisan/penurunan bertahap)',
        'Soil washing away by heavy rainfall (pengikisan tanah oleh air hujan)',
        'Sudden explosion of equipment',
      ],
      correctIndex: 0,
      reasoning:
        'Dalam ilmu bumi "erosion" berarti erosi tanah, namun di konteks kognitif di atas frasa "gradually lose situational awareness—a cognitive erosion" memaknainya secara metaforis sebagai penurunan/pengikisan kemampuan secara bertahap!',
      distractorTip: 'Selalu curigai opsi yang hanya menerjemahkan arti harfiah paling terkenal tanpa membaca pasangan kalimatnya.',
    },
    {
      id: 'l04l3-viz',
      kind: 'viz',
      title: 'Vocab Polysemy & Collocation Lab: Automation Paradox',
      mission: 'Tinjau kolokasi ("cognitive erosion", "rare anomalies", "render obsolete") pada teks Automation Paradox.',
      vizType: 'lang_vocab',
      vizMode: 'pas-automation-paradox',
    },
    { id: 'l04l3-q1', kind: 'question', questionId: 'ql-04-5' },
    { id: 'l04l3-q2', kind: 'question', questionId: 'ql-04-7' },
    { id: 'l04l3-q3', kind: 'question', questionId: 'ql-04-9' },
  ],

  'lang-04-l4': [
    {
      id: 'l04l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint Antonim & Kosakata Industri (Amortize, Tallied)',
      story:
        'Jebakan paling menyebalkan saat buru-buru: soal menanyakan "OPPOSITE in meaning" (Antonim), tetapi kamu malah mengklik sinonimnya karena terbiasa mencari arti yang sama! Di ujian nanti, baca ulang instruksi soal: SYNONYM, ANTONYM, atau DEFINITION.',
      promptQuestion: 'Siap menuntaskan ujian bertingkat kosakata dalam konteks?',
    },
    {
      id: 'l04l4-trap',
      kind: 'trap',
      title: 'Jebakan Klasik: Mengklik Sinonim Padahal Soal Meminta Antonim!',
      myth: 'Semua soal "closest in meaning to the word X" pasti menanyakan persamaan kata.',
      fact: 'Periksa kata kunci perintah soal dengan teliti: "closest / synonymous" = cari makna SAMA; "opposite / antonym / contrasts most sharply" = cari makna BERLAWANAN!',
      quickExample: '"Amortize" (menyebar biaya bertahap sepanjang masa pakai) ↔ antonimnya "incur all at once".',
    },
    {
      id: 'l04l4-viz',
      kind: 'viz',
      title: 'Vocab Lab: Circular Packaging (Amortize & Tallied)',
      mission: 'Periksa antonim dan definisi "amortize" serta "tallied" sebelum memulai ujian topik 4.',
      vizType: 'lang_vocab',
      vizMode: 'pas-circular-packaging',
    },
    { id: 'l04l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Vocabulary in Context' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 9. FIGURE OF SPEECH (3 lessons — Reading/Rhetoric Strand)
  // ═══════════════════════════════════════════════════════════════════════════
  'lang-09-l1': [
    {
      id: 'l09l1-hook',
      kind: 'hook',
      title: 'Simile vs Metaphor vs Personification — Cara Membedakannya dalam 3 Detik!',
      story:
        'Penulis sering memakai gaya bahasa (Figure of Speech) agar ide teknis terasa hidup. SIMILE membandingkan dua hal berbeda secara eksplisit memakai "like" atau "as"; METAPHOR menyamakannya langsung ("X is Y"); sedangkan PERSONIFICATION memberi sifat makhluk hidup/manusia pada benda mati!',
      promptQuestion: 'Kalau ada kalimat "The aging conveyor groaned under the midnight load", majas apa itu?',
    },
    {
      id: 'l09l1-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Identifikasi Gaya Bahasa di Kalimat Teknis',
      skillTag: 'Rhetoric · Simile, Metaphor & Personification',
      excerpt:
        'Without clear documentation, a messy codebase becomes a labyrinth of dead ends, and even the calm warning light seemed to whisper patiently for an engineer’s attention.',
      cluePhrase: 'seemed to whisper patiently',
      question: 'Majas apa yang ditunjukkan berturut-turut oleh "a messy codebase becomes a labyrinth" dan "the warning light seemed to whisper patiently"?',
      options: [
        'Metaphor (tanpa "like/as") lalu Personification (lampu peringatan "berbisik dengan sabar")',
        'Simile lalu Hyperbole',
        'Verbal Irony lalu Metaphor',
      ],
      correctIndex: 0,
      reasoning:
        'Frasa "codebase becomes a labyrinth" langsung menyamakan kode dengan labirin tanpa kata pembanding → Metaphor. Sementara "warning light ... whisper patiently" memberi tindakan manusia ("berbisik dengan sabar") pada benda mati lampu → Personification!',
      distractorTip: 'Hati-hati: jangan mengira setiap kata "like" adalah Simile ("I like coffee" adalah kata kerja suka, bukan perbandingan!).',
    },
    {
      id: 'l09l1-viz',
      kind: 'viz',
      title: 'Lab Figure of Speech: Simile, Metaphor & Personification',
      mission: 'Eksplorasi perbedaan mekanisme perbandingan langsung vs tersirat dan personifikasi pada panel majas.',
      vizType: 'lang_figurative',
      vizMode: 'metaphor',
    },
    { id: 'l09l1-q1', kind: 'question', questionId: 'ql-09-1' },
    { id: 'l09l1-q2', kind: 'question', questionId: 'ql-09-2' },
    { id: 'l09l1-q3', kind: 'question', questionId: 'ql-09-3' },
  ],

  'lang-09-l2': [
    {
      id: 'l09l2-hook',
      kind: 'hook',
      title: 'Ironi Bukan Sekadar "Kebetulan Menyebalkan" — Pahami Verbal vs Situational Irony!',
      story:
        'Ketika sebuah perusahaan perangkat lunak keamanan siber justru mengalami pembobolan data terbesar lewat kata sandi "admin123", itulah SITUATIONAL IRONY (hasil nyata bertolak belakang tajam dari ekspektasi wajar). Sementara jika rekanmu berkata "Fantastic! Another server crash right before the demo!", itulah VERBAL IRONY!',
      promptQuestion: 'Apa bedanya Irony dengan Hyperbole (melebih-lebihkan untuk penekanan)?',
    },
    {
      id: 'l09l2-compare',
      kind: 'compare',
      title: 'Verbal Irony vs Situational Irony vs Hyperbole',
      left: {
        title: 'Verbal & Situational Irony',
        subtitle: 'Kontras tajam antara ucapan/harapan vs kenyataan',
        points: [
          'Verbal Irony: pembicara mengatakan kebalikan dari maksud sebenarnya untuk menyindir',
          'Situational Irony: kejadian aktual berlawanan total dari apa yang semestinya terjadi',
        ],
        example: 'Pabrik alarm kebakaran terbakar habis karena tidak memasang alarm kebakaran.',
      },
      right: {
        title: 'Hyperbole (Melebih-lebihkan)',
        subtitle: 'Ekspresi ekstrem yang tidak dimaksudkan secara harfiah',
        points: [
          'Membesar-besarkan ukuran, waktu, atau kesulitan demi penekanan emosi atau retorika',
          'Tidak membalik makna kebalikan seperti ironi',
        ],
        example: '"We have revised this spreadsheet a million times since Monday."',
      },
      ruleOfThumb: 'Makna kebalikan/kontras ekspektasi = Irony; dibesar-besarkan ekstrem = Hyperbole.',
    },
    {
      id: 'l09l2-viz',
      kind: 'viz',
      title: 'Lab Ironi & Kontras Retoris',
      mission: 'Uji berbagai kutipan untuk membedakan Verbal Irony, Situational Irony, dan kebetulan biasa.',
      vizType: 'lang_figurative',
      vizMode: 'irony',
    },
    { id: 'l09l2-q1', kind: 'question', questionId: 'ql-09-4' },
    { id: 'l09l2-q2', kind: 'question', questionId: 'ql-09-5' },
    { id: 'l09l2-q3', kind: 'question', questionId: 'ql-09-6' },
  ],

  'lang-09-l3': [
    {
      id: 'l09l3-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Efek Retoris, Idiom Kontekstual & Checkpoint Figure of Speech',
      story:
        'Soal tingkat kompetisi tidak cuma bertanya "Apa nama majas ini?", melainkan "Efek retoris apa yang dicapai penulis dengan memakai majas tersebut?". Misalnya, hyperbole menekankan urgensi/kelelahan, sedangkan metaphor menyederhanakan sistem rumit menjadi citra visual.',
      promptQuestion: 'Siap menguji kepekaan menangkap maksud figuratif dan idiom di 12 soal checkpoint?',
    },
    {
      id: 'l09l3-trap',
      kind: 'trap',
      title: 'Jangan Menerjemahkan Idiom atau Hyperbole Secara Harfiah!',
      myth: 'Kalimat "The new sorting belt is a double-edged sword" berarti mesin itu memiliki pisau tajam di kedua sisinya.',
      fact: 'Idiom "double-edged sword" adalah metafora konvensional yang berarti sesuatu yang memberi keuntungan sekaligus membawa risiko/masalah baru—bukan pisau fisik!',
      quickExample: 'Selalu tanyakan: "Pesan emosional atau makna praktis apa yang ingin ditekankan penulis?"',
    },
    {
      id: 'l09l3-viz',
      kind: 'viz',
      title: 'Lab Efek Retoris & Hyperbole',
      mission: 'Tinjau efek komunikatif dari Hyperbole dan Idiom sebelum memulai ujian topik 9.',
      vizType: 'lang_figurative',
      vizMode: 'hyperbole',
    },
    { id: 'l09l3-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Figure of Speech & Rhetoric' },
  ],
};
