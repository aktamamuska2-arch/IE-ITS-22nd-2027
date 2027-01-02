import type { LessonStep } from '../types/academy';

/**
 * Handcrafted Grammar Architecture & Conversational Pragmatics flows for English World
 * Topics 5–8 (17 lessons).
 * Philosophy: "Bedah & Ubah Kalimat (Grammar Repair) + Tebak Maksud Tersirat (Evidence Spotter)"
 */
export const LANG_FLOWS_B: Record<string, LessonStep[]> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 5. ACTIVE AND PASSIVE WORD (4 lessons)
  // ═══════════════════════════════════════════════════════════════════════════
  'lang-05-l1': [
    {
      id: 'l05l1-hook',
      kind: 'hook',
      title: 'Aktif vs Pasif Bukan Mengubah "Waktu Kejadian" — Cuma Mengubah Siapa yang Disorot!',
      story:
        'Dalam kalimat "The technician calibrated the sensor", sorotan kamera ada pada pelaku (Technician). Begitu dijadikan pasif "The sensor was calibrated by the technician", pelaku dan objek bertukar kursi, tapi waktu kejadian (lampau) dan maknanya TETAP SAMA persis!',
      promptQuestion: 'Dua komponen wajib apa yang tidak boleh hilang saat membentuk verba pasif?',
    },
    {
      id: 'l05l1-repair',
      kind: 'grammar_repair',
      title: 'Bedah Kalimat: Ubah Aktif ke Pasif Tanpa Salah Tense',
      instruction: 'Lakukan transformasi aktif → pasif langkah demi langkah sambil menjaga tense Past Simple tetap utuh.',
      originalSentence: 'The quality team inspected fifty turbine blades yesterday.',
      stages: [
        {
          prompt: 'Langkah 1: Siapa yang pindah menjadi Subjek kalimat pasif?',
          currentSentence: '[Subjek Baru] + [Verba Pasif] ... (by the quality team) yesterday.',
          options: [
            'Fifty turbine blades (objek langsung di kalimat aktif)',
            'The quality team',
            'Yesterday',
          ],
          correctIndex: 0,
          repairedSentence: 'Fifty turbine blades + [Verba Pasif] by the quality team yesterday.',
          feedbackCorrect: 'Tepat! Objek langsung kalimat aktif maju menjadi subjek kalimat pasif.',
          feedbackWrong: 'Subjek pasif diambil dari objek yang dikenai tindakan ("fifty turbine blades"), bukan pelakunya.',
        },
        {
          prompt: 'Langkah 2: Karena subjeknya jamak ("blades") dan waktunya lampau ("inspected / yesterday"), pilih bentuk BE + V3 yang benar:',
          currentSentence: 'Fifty turbine blades + ___ by the quality team yesterday.',
          options: [
            'were inspected (be jamak lampau + past participle V3)',
            'was inspected',
            'were inspecting',
          ],
          correctIndex: 0,
          repairedSentence: 'Fifty turbine blades were inspected by the quality team yesterday.',
          feedbackCorrect: 'Sempurna! Past Simple → was/were + V3; karena "blades" jamak, wajib "were inspected".',
          feedbackWrong: 'Cek dua hal: "blades" jamak (butuh were, bukan was) dan bentuk pasif wajib memakai V3, bukan V-ing.',
        },
      ],
      finalSentence: 'Fifty turbine blades were inspected by the quality team yesterday.',
      grammarRule: 'Rumus Universal Pasif = BE (mengikuti tense & jumlah subjek baru) + Past Participle (V3).',
    },
    {
      id: 'l05l1-viz',
      kind: 'viz',
      title: 'Voice Transformation Lab: Active ↔ Passive',
      mission: 'Putar peran Subject dan Object di lab suara kalimat untuk mengamati pergeseran BE + V3.',
      vizType: 'lang_voice',
      vizMode: 'past_simple',
    },
    { id: 'l05l1-q1', kind: 'question', questionId: 'ql-05-1' },
    { id: 'l05l1-q2', kind: 'question', questionId: 'ql-05-2' },
  ],

  'lang-05-l2': [
    {
      id: 'l05l2-hook',
      kind: 'hook',
      title: 'Continuous, Perfect, dan Modal Pasif — Jangan Sampai Hilang "being" atau "been"!',
      story:
        'Kalau mengubah kalimat sederhana sudah lancar, jebakan ujian ada di aspek majemuk: banyak siswa lupa memasukkan "being" pada Continuous Pasif ("is being tested") atau lupa "been" pada Perfect Pasif ("has been completed")!',
      promptQuestion: 'Bagaimana menghafal bentuk pasif untuk Continuous, Perfect, dan Modal tanpa tertukar?',
    },
    {
      id: 'l05l2-repair',
      kind: 'grammar_repair',
      title: 'Bedah Kalimat: Pasif pada Present Perfect & Continuous',
      instruction: 'Ubah kalimat Present Perfect aktif berikut menjadi pasif tanpa menghilangkan penanda aspeknya.',
      originalSentence: 'The engineers have already calibrated all pressure valves.',
      stages: [
        {
          prompt: 'Majukan objek jamak "all pressure valves" dan pilih kata bantu Perfect yang cocok:',
          currentSentence: 'All pressure valves + ___ already [pasif] by the engineers.',
          options: [
            'have (mengikuti subjek jamak "valves")',
            'has',
            'are',
          ],
          correctIndex: 0,
          repairedSentence: 'All pressure valves have already [pasif] by the engineers.',
          feedbackCorrect: 'Benar! "All pressure valves" adalah jamak sehingga tetap memakai "have".',
          feedbackWrong: 'Karena subjek baru berbentuk jamak ("valves"), kata bantu perfect harus "have", bukan "has".',
        },
        {
          prompt: 'Sisipkan kata kunci pasif untuk aspek Perfect sebelum V3 "calibrated":',
          currentSentence: 'All pressure valves have already ___ calibrated by the engineers.',
          options: [
            'been (has/have + been + V3)',
            'being',
            'be',
          ],
          correctIndex: 0,
          repairedSentence: 'All pressure valves have already been calibrated by the engineers.',
          feedbackCorrect: 'Mantap! Perfect selalu mengunci "been + V3", sedangkan Continuous memakai "being + V3", dan Modal memakai "be + V3".',
          feedbackWrong: '"being" hanya untuk Continuous (is/was + being + V3) dan "be" hanya untuk Modal (will/must/can + be + V3).',
        },
      ],
      finalSentence: 'All pressure valves have already been calibrated by the engineers.',
      grammarRule: 'Continuous = am/is/are/was/were + BEING + V3 · Perfect = has/have/had + BEEN + V3 · Modal = modal + BE + V3.',
    },
    {
      id: 'l05l2-viz',
      kind: 'viz',
      title: 'Voice Lab: Continuous, Perfect & Modal Passive',
      mission: 'Bandingkan langsung perubahan auxiliary verb saat tense berganti dari Past Simple ke Present Perfect dan Modals.',
      vizType: 'lang_voice',
      vizMode: 'present_perfect',
    },
    { id: 'l05l2-q1', kind: 'question', questionId: 'ql-05-3' },
    { id: 'l05l2-q2', kind: 'question', questionId: 'ql-05-4' },
    { id: 'l05l2-q3', kind: 'question', questionId: 'ql-05-6' },
    { id: 'l05l2-q4', kind: 'question', questionId: 'ql-05-8' },
  ],

  'lang-05-l3': [
    {
      id: 'l05l3-hook',
      kind: 'hook',
      title: 'Jebakan Intransitive Verb: "The delay was occurred" Itu SALAH BESAR!',
      story:
        'Tidak semua kata kerja boleh dipasifkan! Kata kerja seperti "occur", "happen", "arrive", "exist", "consist", dan "emerge" adalah INTRANSITIVE VERB (tidak punya objek langsung). Karena tidak ada objek yang bisa ditarik ke depan jadi subjek, kata kerja itu MUSTAHIL berbentukan pasif!',
      promptQuestion: 'Dan dalam tulisan teknis formal, kapan frasa "by ..." justru wajib dibuang?',
    },
    {
      id: 'l05l3-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Boleh Dipasifkan (Transitive) vs Haram Dipasifkan (Intransitive)',
      prompt: 'Uji apakah kata kerja pada kalimat berikut sah berbentuk pasif atau termasuk intransitif!',
      buckets: [
        { id: 'trans', label: 'Transitive (Bisa Pasif)', hint: 'Punya objek langsung' },
        { id: 'intrans', label: 'Intransitive (Haram Pasif!)', hint: 'Tak punya objek — jangan pakai BE + V3' },
      ],
      items: [
        { text: 'The power outage OCCURRED / HAPPENED at midnight.', bucketId: 'intrans', why: 'SALAH kalau ditulis "was occurred" atau "was happened"! Terjadi (occur/happen) tidak mengenakan aksi ke objek.' },
        { text: 'The shipment ARRIVED / EMERGED on schedule.', bucketId: 'intrans', why: 'Arrive dan emerge adalah intransitif; bentuk aktif "arrived" sudah tepat (bukan "was arrived").' },
        { text: 'The supervisor APPROVED the revised layout.', bucketId: 'trans', why: 'Punya objek "the revised layout" → sah menjadi "The revised layout was approved."' },
        { text: 'Automated sensors DETECT thermal spikes.', bucketId: 'trans', why: 'Punya objek "thermal spikes" → sah menjadi "Thermal spikes are detected by automated sensors."' },
      ],
      takeaway: 'Daftar hitam pasif wajib hafal: happen, occur, arrive, rise, fall, exist, remain, appear, seem!',
    },
    {
      id: 'l05l3-viz',
      kind: 'viz',
      title: 'Voice Lab: Intransitive Trap & Formal By-Phrase Omission',
      mission: 'Uji kalimat dengan verb intransitif di lab untuk melihat mengapa transformasi pasif tertolak secara gramatikal.',
      vizType: 'lang_voice',
      vizMode: 'intransitive_trap',
    },
    { id: 'l05l3-q1', kind: 'question', questionId: 'ql-05-5' },
    { id: 'l05l3-q2', kind: 'question', questionId: 'ql-05-7' },
  ],

  'lang-05-l4': [
    {
      id: 'l05l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint: Active–Passive Voice & Well-Formedness',
      story:
        'Sebelum masuk ujian 12 soal topik Active & Passive Voice, pastikan kamu siap memeriksa tiga hal sekaligus: (1) apakah kata kerjanya transitif? (2) apakah BE cocok dengan subjek baru (tunggal/jamak) dan tense-nya? (3) apakah V3 yang dipilih akurat?',
      promptQuestion: 'Siap menguji ketelitian voice transformation di 12 soal bertingkat?',
    },
    {
      id: 'l05l4-trap',
      kind: 'trap',
      title: 'Cek Ulang Jebakan Subjek Jamak–Tunggal Saat Dibalik ke Pasif!',
      myth: 'Kalimat aktif "The manager signs all safety permits" menjadi "All safety permits IS signed by the manager."',
      fact: 'Saat "all safety permits" (jamak) maju menjadi subjek, BE wajib ikut berubah mengikuti subjek baru menjadi "ARE signed"!',
      quickExample: 'Modal pasif: "Operators must wear helmets" → "Helmets must BE worn" (jangan "must been worn").',
    },
    {
      id: 'l05l4-viz',
      kind: 'viz',
      title: 'Voice Lab: Modal Passive Check',
      mission: 'Tinjau pola modal + be + V3 pada lab sebelum memulai ujian checkpoint.',
      vizType: 'lang_voice',
      vizMode: 'modal_can',
    },
    { id: 'l05l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Active & Passive Voice' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 6. IDENTIFYING CONVERSATIONS (4 lessons — Conversational Pragmatics)
  // ═══════════════════════════════════════════════════════════════════════════
  'lang-06-l1': [
    {
      id: 'l06l1-hook',
      kind: 'hook',
      title: 'Dalam Percakapan Bahasa Inggris, Jarang Orang Menolak Pakai Kata "No!" Keras-Keras',
      story:
        'Kalau teman kerja berkata "I would, but the final data has not arrived yet", arti literalnya ia mau membantu—tetapi maksud pragmatis (implied meaning) sebenarnya adalah PENOLAKAN SEMENTARA secara sopan karena kendala di luar kuasanya!',
      promptQuestion: 'Sinyal bahasa apa yang dipakai penutur untuk meminta dengan sopan vs menolak halus?',
    },
    {
      id: 'l06l1-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Baca Maksud Tersirat Penolakan Halus',
      skillTag: 'Pragmatics · Requests & Polite Refusal',
      excerpt:
        'Nadia: "Could you possibly send me the revised report before the afternoon briefing?"\nRafi: "I would, but the final quality data from the Semarang warehouse has not arrived yet."',
      cluePhrase: 'I would, but the final quality data from the Semarang warehouse has not arrived yet',
      question: 'Apa kesimpulan paling akurat mengenai respons Rafi dalam dialog di atas?',
      options: [
        'Ia menolak permintaan pengiriman laporan untuk saat ini secara sopan karena terhambat data gudang yang belum masuk',
        'Ia menolak karena malas bekerja sama dengan Nadia',
        'Ia berjanji mengirimkan seluruh laporan akhir dalam lima menit ke depan',
      ],
      correctIndex: 0,
      reasoning:
        'Pola "I would, but [alasan objektif]..." adalah penanda klasik Polite Refusal: ia menunjukkan itikad baik ("I would") sebelum menjelaskan penghalang di luar kendalinya.',
      distractorTip: 'Jangan mengira frasa "I would..." berarti Rafi pasti bisa mengirimkannya—kata "but" setelahnya membatalkan kemampuan saat ini!',
    },
    {
      id: 'l06l1-viz',
      kind: 'viz',
      title: 'Conversation Analyzer: Revised Report Request',
      mission: 'Klik tiap giliran dialog (Request → Polite Refusal → Suggestion → Agreement) untuk membandingkan makna literal vs tersirat.',
      vizType: 'lang_conversation',
      vizMode: 'dlg-report-delay',
    },
    { id: 'l06l1-q1', kind: 'question', questionId: 'ql-06-1' },
    { id: 'l06l1-q2', kind: 'question', questionId: 'ql-06-2' },
  ],

  'lang-06-l2': [
    {
      id: 'l06l2-hook',
      kind: 'hook',
      title: 'Menolak Undangan dengan Menyebut Tenggat ("I’d love to, except...")',
      story:
        'Dalam dialog "Simulation Lab Invitation", saat Bima mengajak ke lokakarya jam 1 siang, Tara menjawab: "I’d love to, except my optimization report is due right at noon." Tanpa pernah mengucap kata "I cannot come", pendengar tahu Tara kemungkinan besar berhalangan hadir!',
      promptQuestion: 'Dan tanggapan apa yang menunjukkan empati sekaligus tawaran solusi ("responsive offer")?',
    },
    {
      id: 'l06l2-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Undangan, Penolakan Tak Langsung & Tawaran Bantuan',
      skillTag: 'Pragmatics · Indirect Refusal & Offers',
      excerpt:
        'Bima: "Are you joining the simulation workshop at one o’clock today?"\nTara: "I’d love to, except my optimization report is due right at noon and I still have two charts left."\nBima: "No worries at all. Would you like me to share my workshop notes afterward?"',
      cluePhrase: 'I’d love to, except my optimization report is due right at noon',
      question: 'Apa yang dapat disimpulkan secara pragmatis dari ucapan Tara?',
      options: [
        'Tara harus memprioritaskan laporan yang jatuh tempo jam 12 sehingga kemungkinan tidak ikut lokakarya jam 1',
        'Tara pasti hadir lebih awal di ruang lokakarya pada pukul 12 tepat',
        'Tara meminta Bima mengerjakan dua grafik laporannya',
      ],
      correctIndex: 0,
      reasoning:
        'Ekspresi "I’d love to, except..." + alasan tenggat mendesak ("due right at noon and still have two charts left") adalah penolakan tak langsung (Indirect Refusal), yang langsung dimengerti Bima lewat tawaran catatan ("Would you like me to share...").',
      distractorTip: 'Hati-hati menyimpulkan hal yang tidak diminta (misal Tara minta dikerjakan grafiknya—padahal Bima sukarela menawarkan catatan sesudah acara).',
    },
    {
      id: 'l06l2-viz',
      kind: 'viz',
      title: 'Conversation Analyzer: Lab Invitation & Responsive Offer',
      mission: 'Periksa petunjuk pragmatis pada dialog antar-teman sekelas ini (register kasual).',
      vizType: 'lang_conversation',
      vizMode: 'dlg-lab-invitation',
    },
    { id: 'l06l2-q1', kind: 'question', questionId: 'ql-06-3' },
    { id: 'l06l2-q2', kind: 'question', questionId: 'ql-06-4' },
    { id: 'l06l2-q3', kind: 'question', questionId: 'ql-06-9' },
  ],

  'lang-06-l3': [
    {
      id: 'l06l3-hook',
      kind: 'hook',
      title: 'Membaca Hubungan Penutur & Ketidaksetujuan Diplomatis ("Looks promising, though...")',
      story:
        'Dari pilihan kata saja kamu bisa menebak hubungan kedua penutur dan tingkat formalitasnya! Ketika Dr. Sinta berkata "Your projection looks promising, though I am not entirely convinced...", itu bahasa formal-diplomatis seorang mentor yang menyarankan revisi tanpa menjatuhkan semangat.',
      promptQuestion: 'Apa fungsi pertanyaan Bagus: "Do you mean we should include a battery-replacement allowance?"',
    },
    {
      id: 'l06l3-spotter',
      kind: 'evidence_spotter',
      title: 'Pemburu Bukti: Ketidaksetujuan Halus & Permintaan Klarifikasi',
      skillTag: 'Pragmatics · Diplomatic Disagreement & Register',
      excerpt:
        'Dr. Sinta: "Your energy-saving projection looks promising, though I am not entirely convinced the maintenance cost will stay flat in year three."\nBagus: "Do you mean we should include a battery-replacement allowance after twenty-four months?"',
      cluePhrase: 'not entirely convinced',
      question: 'Apa fungsi kalimat Dr. Sinta dan tindak lanjut Bagus dalam percakapan formal ini?',
      options: [
        'Dr. Sinta meragukan asumsi biaya datar secara diplomatis; Bagus meminta klarifikasi teknis agar revisinya akurat',
        'Dr. Sinta menyetujui seluruh angka proyeksi tanpa perlu revisi apa pun',
        'Bagus menolak mentah-mentah saran mentornya dengan nada marah',
      ],
      correctIndex: 0,
      reasoning:
        'Pujian pembuka ("looks promising") yang disambung konsesi hati-hati ("though I am not entirely convinced...") adalah kritik konstruktif khas mentor senior; "Do you mean..." dipakai bawahan/mahasiswa untuk memverifikasi langkah revisi yang tepat.',
      distractorTip: 'Jangan terkecoh kata pujian di depan ("looks promising") sehingga lupa membaca klausa keberatan sesudah kata "though"!',
    },
    {
      id: 'l06l3-viz',
      kind: 'viz',
      title: 'Conversation Analyzer: Mentor Clarification (Formal Register)',
      mission: 'Pelajari ciri register formal dan pola klarifikasi antara mentor dan junior engineer.',
      vizType: 'lang_conversation',
      vizMode: 'dlg-mentor-clarification',
    },
    { id: 'l06l3-q1', kind: 'question', questionId: 'ql-06-5' },
    { id: 'l06l3-q2', kind: 'question', questionId: 'ql-06-6' },
  ],

  'lang-06-l4': [
    {
      id: 'l06l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint: Actionable Inference & Logistics Dialogue',
      story:
        'Di skenario percakapan profesional (seperti koordinasi pintu bongkar gudang), soal sering menanyakan keputusan tindakan konkret yang harus terjadi setelah percakapan selesai—misalnya jam berapa sopir datang dan di gerbang mana ia harus melapor.',
      promptQuestion: 'Siap menuntaskan 12 soal ujian bertingkat topik Identifying Conversations?',
    },
    {
      id: 'l06l4-trap',
      kind: 'trap',
      title: 'Jebakan Angka Lama vs Kesepakatan Akhir di Dialog!',
      myth: 'Jika di awal dialog disebut "until ten" dan "Gate A", itulah waktu dan lokasi kedatangan sopir.',
      fact: 'Dalam dialog negosiasi/koordinasi, informasi awal sering DIREVISI! Pantau kesepakatan final di giliran akhir: sopir tiba pukul 10:45 dan melapor di Gate B (bukan Gate A).',
      quickExample: 'Fokus pada kalimat pengubah: "actually suits 10:45" dan "Gate B rather than Gate A".',
    },
    {
      id: 'l06l4-viz',
      kind: 'viz',
      title: 'Conversation Analyzer: Receiving Dock Schedule',
      mission: 'Cek ulang alur negosiasi jadwal pengiriman sebelum memasuki ujian checkpoint.',
      vizType: 'lang_conversation',
      vizMode: 'dlg-vendor-schedule',
    },
    { id: 'l06l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Identifying Conversations' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 7. TENSES (5 lessons — Grammar Architecture)
  // ═══════════════════════════════════════════════════════════════════════════
  'lang-07-l1': [
    {
      id: 'l07l1-hook',
      kind: 'hook',
      title: '12 Tenses Itu Bukan 12 Hafalan Acak — Cuma Matriks 3 Waktu × 4 Aspek!',
      story:
        'Rahasia menguasai seluruh 12 Tenses tanpa pusing: cukup kalikan 3 sumbu WAKTU (Past, Present, Future) dengan 4 ASPEK (Simple = fakta/rutin, Continuous = sedang berjalan, Perfect = sudah tuntas sebelum titik acuan, Perfect Continuous = durasi berlangsung hingga titik acuan)!',
      highlights: [
        { label: 'Simple', value: 'Fakta / kebiasaan / satu titik', note: 'V1(s) / V2 / will V1' },
        { label: 'Perfect', value: 'Selesai SEBELUM acuan', note: 'have/has/had/will have + V3' },
      ],
      promptQuestion: 'Dan mengapa kata kerja keadaan seperti "know" atau "belong" tidak dipakai dalam Continuous?',
    },
    {
      id: 'l07l1-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Pilih Aspek Berdasarkan Garis Waktu (Time Signal)',
      prompt: 'Cocokkan petunjuk waktu/konteks berikut ke aspek tense yang paling sesuai!',
      buckets: [
        { id: 'simple', label: 'Simple (Rutin / Fakta / Selesai Lampau)', hint: 'every shift, yesterday, always' },
        { id: 'perf', label: 'Perfect (Sudah Tuntas Hingga Acuan)', hint: 'already, since 2020, by the time' },
        { id: 'perfcont', label: 'Perfect Continuous (Durasi Berlangsung)', hint: 'for three hours up to now / then' },
      ],
      items: [
        { text: 'The automated conveyor runs a diagnostic check every morning at 06:00.', bucketId: 'simple', why: 'Rutinitas terjadwal yang berulang memakai Present Simple ("runs").' },
        { text: 'The quality team has audited twelve warehouses since January.', bucketId: 'perf', why: 'Penekanan pada hasil jumlah selesai dari Januari hingga sekarang → Present Perfect.' },
        { text: 'Operators have been monitoring the furnace continuously for four hours.', bucketId: 'perfcont', why: 'Menekankan DURASI proses yang dimulai di masa lalu dan masih terus berlangsung sekarang.' },
        { text: 'By next Friday, the contractor will have installed the new turbines.', bucketId: 'perf', why: 'Tuntas sebelum batas waktu acuan di masa depan ("by next Friday") → Future Perfect.' },
      ],
      takeaway: 'Stative verbs (know, believe, own, cost, consist) hindari bentuk -ing meskipun ada "for years" — gunakan Perfect biasa!',
    },
    {
      id: 'l07l1-viz',
      kind: 'viz',
      title: '12-Tense Matrix Explorer: Time × Aspect',
      mission: 'Klik sel pada matriks 3×4 untuk melihat garis waktu dan struktur verba tiap tense.',
      vizType: 'lang_tenses',
      vizMode: 'present_simple',
    },
    { id: 'l07l1-q1', kind: 'question', questionId: 'ql-07-1' },
    { id: 'l07l1-q2', kind: 'question', questionId: 'ql-07-7' },
  ],

  'lang-07-l2': [
    {
      id: 'l07l2-hook',
      kind: 'hook',
      title: 'Sistem Present: "Already Done" (Present Perfect) vs "Still Running for X Hours"',
      story:
        'Keduanya menghubungkan masa lalu ke saat ini! Bedanya: Present Perfect (have/has + V3) memotret HASIL atau PENGALAMAN yang efeknya terasa sekarang ("We have shipped 200 units"); sedangkan Present Perfect Continuous (have/has been + V-ing) memotret DURASI aktivitas yang masih berlanjut ("We have been shipping since dawn").',
      promptQuestion: 'Bagaimana memperbaiki kesalahan umum pencampuran Simple Past dengan "since 2022"?',
    },
    {
      id: 'l07l2-repair',
      kind: 'grammar_repair',
      title: 'Bedah Kalimat: Perbaiki Tense Saat Ada Penanda "since 2022"',
      instruction: 'Ubah kalimat lampau putus berikut agar sesuai untuk aktivitas yang dimulai pada 2022 dan masih berlangsung hingga sekarang.',
      originalSentence: 'Our logistics hub uses this solar tracking system since 2022.',
      stages: [
        {
          prompt: 'Kenapa "uses" (Present Simple) salah di sini, dan aspek mana yang wajib dipakai bersama "since 2022"?',
          currentSentence: 'Our logistics hub ___ this solar tracking system since 2022.',
          options: [
            'has been using / has used (aksi dimulai di 2022 dan berlanjut hingga kini)',
            'used (sudah selesai putus di 2022)',
            'is using (tanpa keterkaitan sejak 2022)',
          ],
          correctIndex: 0,
          repairedSentence: 'Our logistics hub has been using this solar tracking system since 2022.',
          feedbackCorrect: 'Tepat! Penanda "since + titik awal lampau" wajib menarik Perfect / Perfect Continuous, tidak boleh Present Simple atau Past Simple.',
          feedbackWrong: 'Simple Present ("uses") tidak boleh dipasangkan dengan "since 2022", dan Past Simple hanya untuk kejadian yang sudah selesai putus di masa lalu.',
        },
      ],
      finalSentence: 'Our logistics hub has been using this solar tracking system since 2022.',
      grammarRule: 'For + durasi berlanjut sampai sekarang / Since + titik awal lampau → wajib Present Perfect atau Present Perfect Continuous (bukan V1 atau V2!).',
    },
    {
      id: 'l07l2-viz',
      kind: 'viz',
      title: '12-Tense Explorer: Present Perfect Continuous',
      mission: 'Bandingkan garis waktu Present Simple, Present Continuous, Present Perfect, dan Present Perfect Continuous.',
      vizType: 'lang_tenses',
      vizMode: 'present_perfect_continuous',
    },
    { id: 'l07l2-q1', kind: 'question', questionId: 'ql-07-2' },
  ],

  'lang-07-l3': [
    {
      id: 'l07l3-hook',
      kind: 'hook',
      title: 'Dua Kejadian di Masa Lalu: Yang Lebih Dulu Terjadi Pakai "had + V3" (Past Perfect)!',
      story:
        'Saat dua kejadian sama-sama terjadi kemarin, bahasa Inggris memberi penanda urutan yang sangat rapi: kejadian PERTAMA (lebih awal selesai) memakai Past Perfect (had + V3), sedangkan kejadian KEDUA (yang menyusul atau memotong) memakai Simple Past (V2)!',
      promptQuestion: 'Dan bagaimana kalau satu kejadian sedang berlangsung lama lalu dipotong kejadian singkat?',
    },
    {
      id: 'l07l3-repair',
      kind: 'grammar_repair',
      title: 'Bedah Kalimat: Urutan Kejadian Lampau & Interupsi "When"',
      instruction: 'Lengkapi dua skenario masa lalu agar urutan "lebih dulu" vs "sedang berlangsung saat terpotong" terbaca eksak.',
      originalSentence: 'Before the auditor arrived, the staff already archived the old invoices.',
      stages: [
        {
          prompt: 'Pengarsipan faktur terjadi LEBIH DULU sebelum auditor datang ("arrived" = V2). Bentuk verba mana yang benar untuk aksi yang lebih dulu tuntas?',
          currentSentence: 'Before the auditor arrived, the staff ___ already ___ the old invoices.',
          options: [
            'had already archived (Past Perfect = aksi lebih awal di masa lalu)',
            'have already archived (Present Perfect)',
            'were already archiving',
          ],
          correctIndex: 0,
          repairedSentence: 'Before the auditor arrived, the staff had already archived the old invoices.',
          feedbackCorrect: 'Persis! "Before + Simple Past" menuntut aksi pendahulunya memakai Past Perfect (had + V3).',
          feedbackWrong: '"have archived" itu Present Perfect (mengacu ke masa kini), padahal keduanya terjadi di masa lalu sebelum auditor datang.',
        },
        {
          prompt: 'Sekarang bandingkan dengan aksi yang SEDANG BERLANGSUNG ketika listrik mati mendadak ("when the power went out"):',
          currentSentence: 'The machine ___ smoothly when the power suddenly went out.',
          options: [
            'was running (Past Continuous — terpotong di tengah jalan)',
            'had run',
            'runs',
          ],
          correctIndex: 0,
          repairedSentence: 'The machine was running smoothly when the power suddenly went out.',
          feedbackCorrect: 'Mantap! Aksi latar belakang yang sedang berlangsung saat dipotong kejadian singkat memakai Past Continuous (was/were + V-ing).',
          feedbackWrong: 'Karena mesin sedang berjalan tepat saat kejadian mendadak memotongnya, gunakan Past Continuous ("was running").',
        },
      ],
      finalSentence: 'Before the auditor arrived, the staff had already archived the old invoices.',
      grammarRule: '2 kejadian lampau berurutan: Lebih Dulu = had + V3; Menyusul/Memotong = V2; Sedang berjalan lalu terpotong = was/were + V-ing.',
    },
    {
      id: 'l07l3-viz',
      kind: 'viz',
      title: '12-Tense Explorer: Past Perfect Timeline',
      mission: 'Lihat jarak waktu antara titik "had + V3" dengan titik "Simple Past" di garis masa lalu.',
      vizType: 'lang_tenses',
      vizMode: 'past_perfect',
    },
    { id: 'l07l3-q1', kind: 'question', questionId: 'ql-07-3' },
    { id: 'l07l3-q2', kind: 'question', questionId: 'ql-07-4' },
    { id: 'l07l3-q3', kind: 'question', questionId: 'ql-07-8' },
  ],

  'lang-07-l4': [
    {
      id: 'l07l4-hook',
      kind: 'hook',
      title: 'Penanda Ajaib Masa Depan: "By + Waktu Depan" Hampir Selalu Memanggil Future Perfect!',
      story:
        'Begitu melihat penanda batas waktu di masa depan seperti "By next month", "By 5 PM tomorrow", atau "By the time the ship docks", maksudnya "SEBELUM batas waktu itu tiba, pekerjaan sudah selesai". Struktur yang wajib dipasang adalah Future Perfect: will have + V3!',
      promptQuestion: 'Dan ingatkah aturan terlarang dalam klausa waktu "by the time / when / if" untuk masa depan?',
    },
    {
      id: 'l07l4-trap',
      kind: 'trap',
      title: 'Jangan Pernah Memakai "will" di Dalam Klausa Waktu ("by the time / when / after")!',
      myth: '"By the time the shipment WILL ARRIVE tomorrow, we will have cleared the warehouse."',
      fact: 'Dalam adverbial time clauses (diawali when, while, before, after, until, as soon as, by the time), bahasa Inggris mewajibkan PRESENT SIMPLE (V1/Vs), BUKAN "will"! Jadi tulis: "By the time the shipment ARRIVES tomorrow, we will have cleared..."!',
      quickExample: 'Klausa waktu = Present Simple ("arrives"); Klausa induk = Future Perfect ("will have cleared").',
    },
    {
      id: 'l07l4-viz',
      kind: 'viz',
      title: '12-Tense Explorer: Future Perfect',
      mission: 'Amati titik batas masa depan ("By ...") dan posisi aksi yang telah rampung sebelum titik tersebut.',
      vizType: 'lang_tenses',
      vizMode: 'future_perfect',
    },
    { id: 'l07l4-q1', kind: 'question', questionId: 'ql-07-5' },
    { id: 'l07l4-q2', kind: 'question', questionId: 'ql-07-6' },
  ],

  'lang-07-l5': [
    {
      id: 'l07l5-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Checkpoint: Konsistensi Tense dalam Satu Paragraf',
      story:
        'Pada level ujian lanjut, tense diuji bukan hanya dalam 1 kalimat tunggal, melainkan konsistensi antar kalimat dalam sebuah paragraf laporan! Jangan tiba-tiba loncat dari Past ke Present tanpa alasan fakta umum atau pergeseran waktu.',
      promptQuestion: 'Siap menuntaskan 12 soal checkpoint 12-Tenses dari dasar hingga konsistensi paragraf?',
    },
    {
      id: 'l07l5-trap',
      kind: 'trap',
      title: 'Cek Kapan Shift Tense Dibolehkan vs Salah!',
      myth: 'Semua kalimat dalam satu paragraf wajib memakai satu tense yang sama persis tanpa pengecualian.',
      fact: 'Shift tense SALAH jika menceritakan urutan aksi di waktu sama lalu tiba-tiba pindah tanpa sebab. Namun shift tense SAH (dan wajib!) jika beralih dari laporan proyek lampau ("Tested in 2025") ke fakta ilmiah/kesimpulan umum sekarang ("Demonstrates that...").',
      quickExample: 'Periksa selalu penanda waktu eksplisit (yesterday, since 2023, by 2028) di setiap kalimat.',
    },
    {
      id: 'l07l5-viz',
      kind: 'viz',
      title: '12-Tense Explorer: Past Simple & Konsistensi Paragraf',
      mission: 'Tinjau ulang kerangka waktu sebelum masuk ujian bertingkat Tenses.',
      vizType: 'lang_tenses',
      vizMode: 'past_simple',
    },
    { id: 'l07l5-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Tenses & Aspect Consistency' },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 8. STRUCTURE OF SENTENCE ON PARAGRAPHS (4 lessons — Grammar Architecture)
  // ═══════════════════════════════════════════════════════════════════════════
  'lang-08-l1': [
    {
      id: 'l08l1-hook',
      kind: 'hook',
      title: 'Satu Kalimat Wajib Punya 1 Head Subject + 1 Finite Verb — Bukan Kumpulan Frasa Panjang!',
      story:
        'Sering kali soal memberi kalimat super panjang: "The batch of recycled aluminum pellets tested by our senior technicians yesterday..." lalu berhenti! Apakah itu sudah kalimat utuh? BELUM! Karena "tested by..." cuma frasa partisipial (modifier), belum ada FINITE VERB utamanya!',
      promptQuestion: 'Bagaimana membedakan Head Subject dan Finite Verb dari frasa preposisi atau participle yang menjebak?',
    },
    {
      id: 'l08l1-repair',
      kind: 'grammar_repair',
      title: 'Bedah Kalimat: Temukan Head Subject & Lengkapi Finite Verb',
      instruction: 'Hindari jebakan objek preposisi ("of...") dan participle modifier ("shipped...") untuk melengkapi kalimat agar utuh dan sesuai Subject-Verb Agreement.',
      originalSentence: 'A shipment of delicate optical sensors from Munich [ ... ] at dawn.',
      stages: [
        {
          prompt: 'Mana kata inti yang menjadi HEAD SUBJECT penentu tunggal/jamak verba?',
          currentSentence: 'A shipment (of delicate optical sensors) (from Munich) + [Finite Verb]',
          options: [
            'A shipment (tunggal — mengabaikan "sensors" karena terkurung preposisi "of")',
            'delicate optical sensors (jamak)',
            'Munich',
          ],
          correctIndex: 0,
          repairedSentence: '[Head Subject Tunggal: A shipment] of delicate optical sensors from Munich + [Finite Verb]',
          feedbackCorrect: 'Tepat! Kata benda sesudah preposisi ("of ...", "from ...") TIDAK PERNAH menjadi subjek utama kalimat.',
          feedbackWrong: 'Hati-hati jebakan klasik: coret dulu semua frasa preposisi ("of delicate optical sensors", "from Munich") — tersisa "A shipment" (tunggal)!',
        },
        {
          prompt: 'Sekarang pilih FINITE VERB yang utuh dan cocok dengan subjek tunggal "A shipment":',
          currentSentence: 'A shipment of delicate optical sensors from Munich ___ at dawn.',
          options: [
            'arrives / arrived (finite verb yang sesuai dengan subjek tunggal)',
            'arriving',
            'which arrived (ini klausa subordinatif, tetap tanpa verba utama!)',
          ],
          correctIndex: 0,
          repairedSentence: 'A shipment of delicate optical sensors from Munich arrived at dawn.',
          feedbackCorrect: 'Sempurna! V-ing tanpa auxiliary ("arriving") dan relative clause ("which arrived") tidak bisa berdiri sebagai verba utama.',
          feedbackWrong: '"arriving" tanpa is/was dan "which arrived" hanya membentuk fragment kalimat (tidak punya finite main verb).',
        },
      ],
      finalSentence: 'A shipment of delicate optical sensors from Munich arrived at dawn.',
      grammarRule: 'Rumus anti-jebakan: coret frasa preposisi (of/in/with/from + noun) di antara Subjek dan Verba untuk cek Agreement dan kelengkapan Finite Verb!',
    },
    {
      id: 'l08l1-viz',
      kind: 'viz',
      title: 'Sentence Architect Lab: Head Subject & Finite Verb',
      mission: 'Periksa pemetaan frasa vs klausa pada kalimat tunggal (Simple Sentence) di Sentence Architect.',
      vizType: 'lang_structure',
      vizMode: 'simple',
    },
    { id: 'l08l1-q1', kind: 'question', questionId: 'ql-08-3' },
    { id: 'l08l1-q2', kind: 'question', questionId: 'ql-08-5' },
  ],

  'lang-08-l2': [
    {
      id: 'l08l2-hook',
      kind: 'hook',
      title: 'Simple, Compound, Complex & Compound-Complex — Kunci Memakai Penghubung yang Sah!',
      story:
        'Dua klausa independen tidak boleh sembarangan digabung cuma dengan koma! Kamu butuh FANBOYS (", and / , but / , so"), titik koma (";"), atau mengubah salah satunya menjadi klausa bergantung memakai subordinators ("because / although / whereas").',
      promptQuestion: 'Bagaimana membedakan penghubung Compound (FANBOYS) dengan Complex (Subordinator)?',
    },
    {
      id: 'l08l2-sorter',
      kind: 'sorter',
      title: 'Pilah Cepat: Arsitektur 4 Jenis Kalimat & Penghubungnya',
      prompt: 'Kelompokkan struktur kalimat dan konjungsi ke kategori yang benar!',
      buckets: [
        { id: 'compound', label: 'Compound (2 Klausa Setara)', hint: 'FANBOYS atau titik koma (;)' },
        { id: 'complex', label: 'Complex (Induk + Anak Klausa)', hint: 'although, because, while, which' },
        { id: 'compcomplex', label: 'Compound-Complex (≥2 Induk + ≥1 Anak)', hint: 'Gabungan keduanya' },
      ],
      items: [
        { text: 'The conveyor stopped, so operators switched to manual sorting.', bucketId: 'compound', why: 'Dua klausa independen setara digabung dengan koma + koordinatif ", so" (FANBOYS).' },
        { text: 'Although demand surged in Q4, inventory costs remained stable.', bucketId: 'complex', why: 'Satu dependent clause ("Although...") + satu independent clause ("inventory costs...").' },
        { text: 'Because the sensor drifted, the alarm triggered, and the line paused automatically.', bucketId: 'compcomplex', why: 'Ada 1 anak kalimat ("Because...") + 2 induk kalimat yang digabung ", and".' },
        { text: 'The pump overheated; consequently, the backup valve opened.', bucketId: 'compound', why: 'Titik koma (;) + conjunctive adverb ("consequently,") menggabungkan 2 induk kalimat secara sah!' },
      ],
      takeaway: 'Awas! Kata "however", "therefore", dan "consequently" BUKAN FANBOYS — jika di antara dua kalimat utuh, depannya WAJIB titik koma (;) atau titik (.)!',
    },
    {
      id: 'l08l2-viz',
      kind: 'viz',
      title: 'Sentence Architect Lab: Four Sentence Structures',
      mission: 'Bongkar gabungan klausa independen + dependen pada model Compound-Complex.',
      vizType: 'lang_structure',
      vizMode: 'compound_complex',
    },
    { id: 'l08l2-q1', kind: 'question', questionId: 'ql-08-4' },
    { id: 'l08l2-q2', kind: 'question', questionId: 'ql-08-8' },
  ],

  'lang-08-l3': [
    {
      id: 'l08l3-hook',
      kind: 'hook',
      title: 'Dua Penyakit Kalimat Paling Sering di Soal Grammar: Fragment & Comma Splice!',
      story:
        'FRAGMENT adalah kalimat pincang yang kehilangan subjek atau finite verb (misal: "Because the battery failed during peak load."). Sebaliknya, COMMA SPLICE / RUN-ON adalah menabrakkan dua kalimat lengkap menjadi satu hanya dengan koma tanpa kata sambung ("The pump stalled, the floor flooded")!',
      promptQuestion: 'Bagaimana cara menyembuhkan Comma Splice yang memakai kata ", however," di tengah?',
    },
    {
      id: 'l08l3-repair',
      kind: 'grammar_repair',
      title: 'Bedah Kalimat: Sembuhkan Fragment & Comma Splice',
      instruction: 'Perbaiki kedua error struktur paling sering muncul di soal koreksi kalimat.',
      originalSentence: 'The warehouse expanded its dock capacity, however, delivery delays persisted.',
      stages: [
        {
          prompt: 'Mengapa kalimat awal di atas disebut Comma Splice (salah tanda baca)?',
          currentSentence: 'The warehouse expanded its dock capacity, however, delivery delays persisted.',
          options: [
            'Karena "however" adalah adverb transisi (bukan FANBOYS), maka koma tidak cukup memisahkan dua klausa independen',
            'Karena "expanded" seharusnya berbentuk Future Tense',
            'Karena tidak boleh ada koma sesudah "however"',
          ],
          correctIndex: 0,
          repairedSentence: 'Terdeteksi Comma Splice pada ", however," yang menghubungkan 2 induk kalimat.',
          feedbackCorrect: 'Tepat sekali! Koma sebelum "however" pada dua klausa utuh menghasilkan Comma Splice.',
          feedbackWrong: 'Di sini ada dua kalimat lengkap ("The warehouse expanded..." dan "delivery delays persisted") yang hanya dipisah koma + "however".',
        },
        {
          prompt: 'Pilih perbaikan tanda baca atau konjungsi yang SAH secara tata bahasa Inggris:',
          currentSentence: 'The warehouse expanded its dock capacity [perbaikan] delivery delays persisted.',
          options: [
            '... capacity; however, delivery delays persisted. (atau pakai ", but" / "Although ...,")',
            '... capacity, therefore, delivery delays persisted.',
            '... capacity delivery delays persisted.',
          ],
          correctIndex: 0,
          repairedSentence: 'The warehouse expanded its dock capacity; however, delivery delays persisted.',
          feedbackCorrect: 'Sempurna! Pakai titik koma (; however,) ATAU ubah menjadi koma + FANBOYS (", but") ATAU subordinator ("Although ...,").',
          feedbackWrong: 'Mengganti ke ", therefore," tetap Comma Splice, dan menghilangkan tanda baca sama sekali menciptakan Fused Sentence (Run-on).',
        },
      ],
      finalSentence: 'The warehouse expanded its dock capacity; however, delivery delays persisted.',
      grammarRule: 'Obat Comma Splice (Klausa 1, Klausa 2): (1) Titik (.), (2) Titik koma (; atau ; however,), (3) Koma + FANBOYS (, but/, so), atau (4) Subordinator (Although K1, K2).',
    },
    {
      id: 'l08l3-viz',
      kind: 'viz',
      title: 'Sentence Repair Lab: Fragment & Comma Splice Fixer',
      mission: 'Uji perbaikan error kalimat secara langsung pada Repair Lab di Sentence Architect.',
      vizType: 'lang_structure',
      vizMode: 'repair_lab',
    },
    { id: 'l08l3-q1', kind: 'question', questionId: 'ql-08-1' },
    { id: 'l08l3-q2', kind: 'question', questionId: 'ql-08-2' },
    { id: 'l08l3-q3', kind: 'question', questionId: 'ql-08-9' },
  ],

  'lang-08-l4': [
    {
      id: 'l08l4-hook',
      kind: 'hook',
      phaseLabel: 'Pemanasan Ujian',
      title: 'Parallelism, Dangling Modifier & Checkpoint Struktur Kalimat',
      story:
        'Dua jebakan tingkat mahir sebelum kamu menuntaskan Dunia Bahasa Inggris: (1) PARALLELISM ("efficient, safe, and LOW-COST", bukan "... and cutting costs") dan (2) DANGLING MODIFIER ("Walking into the lab, THE MACHINE hummed" — memangnya mesin yang berjalan masuk?! Subjek tepat sesudah koma harus si pelaku!).',
      promptQuestion: 'Siap menguji ketelitian struktur kalimat dari Head Subject sampai Parallelism & Modifier di 12 soal checkpoint?',
    },
    {
      id: 'l08l4-trap',
      kind: 'trap',
      title: 'Awas Dangling Modifier di Awal Kalimat!',
      myth: '"After calibrating the thermal sensor, the production line resumed immediately." sudah benar gramatikalnya.',
      fact: 'Dangling Modifier! Subjek tepat sesudah koma adalah "the production line"—artinya kalimat itu secara harfiah mengklaim lini produksi yang mengkalibrasi sensornya sendiri! Perbaiki menjadi: "After calibrating the thermal sensor, THE ENGINEER restarted the production line."',
      quickExample: 'Selalu cek Parallelism: A, B, and C wajib sekelas kata (Noun–Noun–Noun atau Adj–Adj–Adj).',
    },
    {
      id: 'l08l4-viz',
      kind: 'viz',
      title: 'Sentence Architect Lab: Complex Clauses & Modifiers',
      mission: 'Periksa penempatan klausa subordinatif dan modifier sebelum memulai ujian akhir Bahasa Inggris.',
      vizType: 'lang_structure',
      vizMode: 'complex',
    },
    { id: 'l08l4-exam', kind: 'checkpoint_exam', title: 'Ujian Bertingkat: Sentence Structure in Paragraphs' },
  ],
};
