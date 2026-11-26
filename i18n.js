/**
 * HaramainTravel — Bilingual Internationalization (EN / ID)
 * Persists selected language in localStorage and updates static + dynamic UI immediately.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'haramain_lang_v1';

  const PAGE_TITLES_ID = {
    home: 'HaramainTravel — Perjalanan Iman, Perjalanan Seumur Hidup',
    packages: 'Semua Paket Sampel | HaramainTravel',
    umrah: 'Paket Umrah (Sampel) | HaramainTravel',
    hajj: 'Paket Haji (Sampel) | HaramainTravel',
    detail: 'Detail Paket | HaramainTravel',
    guide: 'Panduan Perjalanan & Checklist Persiapan | HaramainTravel',
    gallery: 'Galeri Tanah Suci | HaramainTravel',
    testimonials: 'Testimoni Jamaah (Sampel) | HaramainTravel',
    about: 'Tentang Kami | HaramainTravel',
    contact: 'Hubungi & Konsultasi (Demo) | HaramainTravel'
  };

  const ID_TEXT = {
    // Shared Shell
    skip_link: 'Langsung ke konten utama',
    demo_banner: '<strong>Prototipe UI/UX &amp; UAT Akademik:</strong> HaramainTravel adalah merek fiktif. Harga sampel, jadwal, hotel, dan izin bersifat ilustratif semata.',
    demo_banner_guide: '<strong>Prototipe UI/UX &amp; UAT Akademik:</strong> HaramainTravel adalah agen fiktif. Konten panduan bersifat edukatif dan perlu diverifikasi dengan otoritas resmi sebelum perjalanan nyata.',
    demo_banner_gallery: '<strong>Prototipe UI/UX &amp; UAT Akademik:</strong> HaramainTravel adalah agen fiktif. Visual galeri menggunakan ilustrasi arsitektur kustom agar tampil andal saat offline/UAT.',
    demo_banner_testi: '<strong>Prototipe UI/UX &amp; UAT Akademik:</strong> HaramainTravel adalah agen fiktif. Testimoni di bawah ini merupakan cerita sampel ilustratif untuk pengujian prototipe.',
    demo_banner_about: '<strong>Prototipe UI/UX &amp; UAT Akademik:</strong> HaramainTravel adalah merek agen perjalanan fiktif yang dirancang untuk evaluasi UI/UX dan UAT akademik.',
    demo_banner_contact: '<strong>Prototipe UI/UX &amp; UAT Akademik:</strong> Formulir kontak dan tombol WhatsApp ini hanya untuk demo. Tidak ada pesan atau pendaftaran nyata yang dikirim.',
    brand_sub: 'Perjalanan Ibadah Haji &amp; Umrah',
    nav_home: 'Beranda',
    nav_umrah: 'Umrah',
    nav_hajj: 'Haji',
    nav_packages: 'Paket',
    nav_guide: 'Panduan',
    nav_gallery: 'Galeri',
    nav_testimonials: 'Testimoni',
    nav_about: 'Tentang',
    nav_contact: 'Kontak',
    nav_consult: 'Konsultasi',

    footer_tagline: '“Perjalanan Iman, Perjalanan Seumur Hidup.”',
    footer_desc: 'Prototipe agen perjalanan Haji &amp; Umrah fiktif yang dirancang untuk evaluasi UI/UX akademik dan User Acceptance Testing (UAT).',
    footer_col_packages: 'Paket',
    footer_col_explore: 'Jelajahi',
    footer_col_contact: 'Kontak Demo',
    footer_link_all_pkg: 'Semua Paket',
    footer_link_umrah: 'Paket Umrah',
    footer_link_hajj: 'Paket Haji',
    footer_link_detail: 'Detail Paket',
    footer_link_guide: 'Panduan Perjalanan',
    footer_link_gallery: 'Galeri',
    footer_link_testi: 'Testimoni',
    footer_link_about: 'Tentang Kami',
    footer_office: 'Jl. Kemang Raya No. 48 (Kantor Demo)',
    footer_phone_note: '<a href="tel:+6285773887136">0857-7388-7136</a> (WhatsApp / Telepon)',
    footer_contact_form: 'Formulir Kontak &amp; Konsultasi',
    footer_copy: '&copy; 2026 HaramainTravel — Prototipe UI/UX &amp; UAT Akademik.',
    footer_disclaimer: 'Seluruh harga sampel, jadwal, hotel, dan detail izin bersifat fiktif untuk keperluan demonstrasi.',

    // Home
    hero_badge: 'Perjalanan Iman, Perjalanan Seumur Hidup',
    hero_title: 'Perjalanan Haji &amp; Umrah yang Tenang, Terbimbing, dan Penuh Khidmat',
    hero_subtitle: 'Rasakan ibadah yang damai sejak persiapan manasik sebelum keberangkatan hingga pelataran suci Makkah dan Madinah, didampingi pembimbing ibadah yang ramah dan tata kelola yang transparan.',
    hero_cta_explore: 'Jelajahi Paket',
    hero_cta_guide: 'Baca Panduan Ibadah',
    hero_stat_1_val: '6 Sampel',
    hero_stat_1_lbl: 'Program Umrah &amp; Haji Pilihan',
    hero_stat_2_val: 'Sesuai Sunnah',
    hero_stat_2_lbl: 'Manasik &amp; Pendampingan Mutawif',
    hero_stat_3_val: 'Siap UAT',
    hero_stat_3_lbl: 'Data Sampel Akademik Transparan',

    why_eyebrow: 'Mengapa Memilih HaramainTravel',
    why_title: 'Dirancang untuk Kekhusyukan &amp; Ketenangan Hati',
    why_subtitle: 'Setiap tahapan perjalanan ditata dengan rapi agar jamaah dapat memfokuskan energi untuk shalat, dzikir, dan perenungan di Dua Tanah Suci.',
    why_1_title: 'Manasik Sesuai Sunnah',
    why_1_desc: 'Bimbingan manasik sebelum berangkat serta pendampingan Mutawif langkah demi langkah berlandaskan fiqih ibadah yang jelas.',
    why_2_title: 'Dekat Pelataran Masjid',
    why_2_desc: 'Akomodasi sampel dipilih dengan akses jalan kaki yang nyaman menuju Masjid al-Haram dan Masjid Nabawi.',
    why_3_title: 'Dokumen Jelas &amp; Rapi',
    why_3_desc: 'Rincian rencana perjalanan sampel, fasilitas termasuk/tidak termasuk, serta panduan checklist dokumen yang transparan.',
    why_4_title: 'Ramah Lansia &amp; Keluarga',
    why_4_desc: 'Ritme perjalanan yang tenang, perangkat audio nirkabel saat thawaf, dan koordinator yang sigap mendampingi jamaah senior.',

    home_umrah_eyebrow: 'Program Umrah Unggulan',
    home_umrah_title: 'Paket Umrah Sampel',
    home_umrah_sub: 'Rencana perjalanan 9 hingga 14 hari yang tenang untuk keluarga, profesional, dan ibadah awal Ramadan.',
    home_umrah_btn: 'Lihat Semua Paket Umrah',
    sample_notice_home: '<strong>Pemberitahuan Data Sampel Fiktif:</strong> Seluruh harga IDR, tanggal keberangkatan, nama hotel, dan rute penerbangan di bawah ini merupakan data simulasi untuk evaluasi UI/UX dan UAT akademik—bukan penawaran komersial resmi.',

    home_hajj_eyebrow: 'Program Haji Unggulan',
    home_hajj_title: 'Paket Haji Sampel',
    home_hajj_sub: 'Program Haji sampel berdurasi 21 hingga 35 hari dengan fokus kesiapan manasik, logistik Masyair, dan pembimbing ibadah khusus.',
    home_hajj_btn: 'Lihat Semua Paket Haji',

    proc_eyebrow: 'Alur Perjalanan Anda',
    proc_title: 'Tahapan Ibadah yang Tenang &amp; Terarah',
    proc_subtitle: 'Mulai dari konsultasi awal hingga kembali ke tanah air dengan hati yang penuh syukur, setiap langkah dibimbing dengan jelas.',
    proc_1_title: 'Konsultasi &amp; Rencana',
    proc_1_desc: 'Telusuri program sampel Umrah atau Haji, bandingkan durasi, dan diskusikan kebutuhan keluarga atau lansia.',
    proc_2_title: 'Dokumen &amp; Persiapan',
    proc_2_desc: 'Siapkan masa berlaku paspor, catatan vaksinasi kesehatan, dan perlengkapan menggunakan checklist interaktif.',
    proc_3_title: 'Manasik &amp; Orientasi',
    proc_3_desc: 'Ikuti sesi praktik manasik yang membahas ihram, thawaf, sa’i, dan adab beribadah di Tanah Suci.',
    proc_4_title: 'Ibadah &amp; Pulang Aman',
    proc_4_desc: 'Jalani ibadah dengan damai bersama Mutawif dan tim kesehatan di Makkah, Madinah, hingga kepulangan.',

    home_testi_eyebrow: 'Kisah Jamaah (Sampel)',
    home_testi_title: 'Cerita Ketenangan &amp; Rasa Syukur',
    home_testi_sub: 'Cerita sampel jamaah yang menggambarkan standar pendampingan ramah pada pengalaman HaramainTravel.',
    home_testi_btn: 'Baca Semua Testimoni',

    faq_eyebrow: 'Pertanyaan Umum',
    faq_title: 'Kejelasan Sebelum Berangkat',
    faq_subtitle: 'Pertanyaan yang sering diajukan seputar paket sampel Umrah &amp; Haji, persiapan dokumen, serta cakupan prototipe.',
    faq_1_q: 'Apakah harga, hotel, dan jadwal di HaramainTravel merupakan penawaran komersial nyata?',
    faq_1_a: 'Tidak. HaramainTravel adalah merek fiktif untuk proyek UI/UX dan User Acceptance Testing (UAT) akademik. Seluruh harga IDR, tanggal keberangkatan, akomodasi hotel, penerbangan, dan keterangan izin bersifat data sampel ilustratif.',
    faq_2_q: 'Dokumen apa saja yang umumnya disiapkan sebelum Umrah atau Haji?',
    faq_2_a: 'Jamaah umumnya menyiapkan paspor aktif (minimal masa berlaku 6–8 bulan), pas foto terbaru, sertifikat vaksinasi wajib (seperti meningitis), serta dokumen identitas/hubungan keluarga. Kunjungi <a href="guide.html" style="text-decoration: underline; color: var(--sage-dark);">Panduan Perjalanan</a> untuk checklist interaktif.',
    faq_3_q: 'Bagaimana cara membandingkan paket sampel Umrah dan Haji?',
    faq_3_a: 'Anda dapat memfilter paket berdasarkan kategori, durasi, dan anggaran di halaman <a href="packages.html" style="text-decoration: underline; color: var(--sage-dark);">Semua Paket</a>, lalu klik "Lihat Detail" pada kartu mana pun untuk melihat fasilitas dan itinerary harian.',
    faq_4_q: 'Apakah bimbingan manasik sebelum keberangkatan termasuk dalam paket sampel?',
    faq_4_a: 'Ya, setiap paket sampel Umrah maupun Haji mencakup sesi manasik terstruktur sebelum berangkat serta pendampingan Mutawif di Makkah dan Madinah.',

    home_cta_title: 'Siap Merencanakan Perjalanan Suci Anda?',
    home_cta_desc: 'Coba formulir konsultasi interaktif kami atau lihat pratinjau alur WhatsApp untuk menguji pengalaman pengguna HaramainTravel.',
    home_cta_wa: 'WhatsApp (0857-7388-7136)',
    home_cta_form: 'Buka Formulir Kontak',

    // Packages Pages
    bc_home: 'Beranda',
    bc_all_pkg: 'Semua Paket',
    bc_umrah: 'Paket Umrah',
    bc_hajj: 'Paket Haji',
    bc_detail: 'Detail Paket',
    bc_guide: 'Panduan Perjalanan',
    bc_gallery: 'Galeri',
    bc_testi: 'Testimoni',
    bc_about: 'Tentang Kami',
    bc_contact: 'Hubungi Kami',

    pkg_hero_title: 'Paket Sampel Umrah &amp; Haji',
    pkg_hero_sub: 'Filter dan bandingkan seluruh katalog sampel fiktif berdasarkan durasi, jarak hotel, dan estimasi anggaran IDR.',
    pkg_notice: '<strong>Disclaimer UAT Akademik:</strong> Harga paket dalam IDR, jarak hotel, rute penerbangan, dan tanggal keberangkatan merupakan data fiktif untuk pengujian prototipe dan bukan pemesanan atau izin perjalanan resmi.',
    pill_all: 'Semua Paket',
    pill_umrah: 'Paket Umrah',
    pill_hajj: 'Paket Haji',
    lbl_search: 'Cari Kata Kunci',
    ph_search: 'Hotel, Thaif, Ramadan, Khusus...',
    lbl_category: 'Kategori',
    opt_cat_all: 'Semua Kategori',
    opt_cat_umrah: 'Umrah',
    opt_cat_hajj: 'Haji',
    lbl_duration: 'Durasi',
    opt_dur_all: 'Semua Durasi',
    opt_dur_short: '9–12 Hari',
    opt_dur_med: '13–24 Hari',
    opt_dur_long: '25+ Hari',
    lbl_budget: 'Estimasi Anggaran (IDR)',
    opt_bud_all: 'Semua Anggaran',
    opt_bud_u40: 'Di bawah IDR 40 Jt',
    opt_bud_40_200: 'IDR 40 Jt – 200 Jt',
    opt_bud_o200: 'Di atas IDR 200 Jt',
    lbl_sort: 'Urutkan',
    opt_sort_rec: 'Rekomendasi',
    opt_sort_pa: 'Harga: Termurah',
    opt_sort_pd: 'Harga: Tertinggi',
    opt_sort_da: 'Durasi Terpendek',
    btn_reset_filters: 'Atur Ulang Filter',
    results_hint: 'Klik <strong>Lihat Detail</strong> pada kartu mana pun untuk melihat rencana perjalanan &amp; fasilitas.',

    umrah_hero_title: 'Paket Umrah Sampel',
    umrah_hero_sub: 'Program Umrah berirama tenang dengan bimbingan manasik, penginapan pilihan di Madinah dan Makkah, serta pendampingan Mutawif.',
    umrah_notice: '<strong>Data Sampel Fiktif:</strong> Seluruh harga Umrah (IDR), tanggal berangkat, maskapai, dan jarak hotel merupakan simulasi untuk pengujian UI/UX akademik.',
    umrah_cta_title: 'Butuh Bantuan Memilih Program Umrah?',
    umrah_cta_desc: 'Pelajari panduan persiapan Umrah kami atau kirimkan pertanyaan konsultasi sampel untuk keluarga dan jamaah lansia.',
    umrah_cta_btn1: 'Baca Panduan Ibadah',
    umrah_cta_btn2: 'Hubungi Konsultan',
    link_view_all_pkg: 'Lihat Semua Paket (Umrah &amp; Haji)',

    hajj_hero_title: 'Paket Haji Sampel',
    hajj_hero_sub: 'Program ilustratif Haji Khusus, Mujamalah/Furoda, dan Pendampingan Terbimbing yang dirancang demi kesiapan manasik dan layanan Masyair.',
    hajj_notice: '<strong>Pemberitahuan Data Sampel Fiktif:</strong> Kuota, visa, dan izin Haji resmi diatur oleh pemerintah serta otoritas Arab Saudi. Seluruh angka di sini adalah sampel fiktif untuk demonstrasi UI/UX dan UAT.',
    hajj_cta_title: 'Mempersiapkan Perjalanan Seumur Hidup?',
    hajj_cta_desc: 'Tinjau ringkasan persiapan Haji, dokumen penting, serta checklist interaktif sebelum mengirim konsultasi sampel.',
    hajj_cta_btn1: 'Lihat Panduan Haji',
    hajj_cta_btn2: 'Hubungi Konsultan',

    detail_notice: '<strong>Pemberitahuan Sampel UAT Akademik:</strong> Seluruh harga paket, jarak hotel, jadwal penerbangan, dan keterangan izin di bawah ini adalah data sampel fiktif untuk pengujian UI/UX.',

    // Guide
    guide_hero_title: 'Panduan Ibadah &amp; Persiapan Perjalanan',
    guide_hero_sub: 'Materi edukatif mencakup kesiapan Umrah dan Haji, dokumen perjalanan umum, rukun dasar ibadah, serta checklist interaktif.',
    tab_all: 'Semua Bagian',
    tab_umrah: 'Persiapan Umrah',
    tab_hajj: 'Persiapan Haji',
    tab_docs: 'Dokumen Wajib',
    tab_checklist: 'Checklist Perjalanan',
    tab_basics: 'Informasi Dasar Ibadah',

    guide_umrah_badge: 'Kesiapan Spiritual &amp; Praktis',
    guide_umrah_title: 'Persiapan Umrah',
    guide_umrah_intro: 'Persiapan Umrah dimulai dari niat yang tulus dan memahami langkah sunnah agar ibadah terasa tenang dan tidak terburu-buru.',
    guide_u1: '<strong>Pembaruan Niat &amp; Hati:</strong> Memohon ampunan, menyelesaikan amanah/utang, dan mempelajari doa-doa harian singkat.',
    guide_u2: '<strong>Kebugaran Fisik:</strong> Biasakan jalan kaki santai 20–30 menit setiap hari beberapa pekan sebelumnya untuk kenyamanan thawaf dan sa’i.',
    guide_u3: '<strong>Pendalaman Manasik:</strong> Pahami batas Miqat, larangan ihram, tujuh putaran thawaf, dan sa’i antara Shafa dan Marwah.',
    guide_u4: '<strong>Kesiapan Cuaca:</strong> Bawa pakaian berbahan sejuk, kacamata hitam pelindung UV, pelembap tanpa pewangi, dan sandal jalan yang nyaman.',

    guide_hajj_badge: 'Kesiapan Masyair &amp; Stamina',
    guide_hajj_title: 'Persiapan Haji',
    guide_hajj_intro: 'Ibadah Haji memerlukan stamina lebih, kesabaran, dan pemahaman kondisi lapangan di Mina, Arafah, dan Muzdalifah pada hari-hari Zulhijjah.',
    guide_h1: '<strong>Fiqih Haji Mendalam:</strong> Pelajari perbedaan Tamattu’, Ifrad, dan Qiran serta ketentuan dam/hadyu.',
    guide_h2: '<strong>Stamina &amp; Hidrasi:</strong> Latih ketahanan berjalan lebih awal dan siapkan cairan elektrolit untuk aktivitas luar ruang.',
    guide_h3: '<strong>Tas Ringkas Masyair:</strong> Siapkan tas harian untuk Arafah &amp; Muzdalifah berisi sajadah lipat, air minum, obat pribadi, dan power bank.',
    guide_h4: '<strong>Kesabaran &amp; Ukhuwah:</strong> Jaga ketenangan di tengah keramaian sesuai adab Al-Qur’an dalam berhaji.',

    guide_docs_badge: 'Ringkasan Edukatif Dokumen',
    guide_docs_title: 'Dokumen yang Umumnya Diperlukan',
    guide_docs_intro: 'Ketentuan dokumen diperbarui secara berkala oleh otoritas imigrasi dan kesehatan. Berikut ringkasan edukatif dokumen perjalanan:',
    guide_d1_t: 'Paspor Aktif',
    guide_d1_d: 'Umumnya mensyaratkan masa berlaku minimal 6–8 bulan dari tanggal rencana kepulangan serta halaman kosong yang cukup.',
    guide_d2_t: 'Kesehatan &amp; Vaksinasi',
    guide_d2_d: 'Sertifikat vaksinasi internasional (seperti Meningitis ACWY) dan ringkasan medis pribadi bagi kondisi khusus.',
    guide_d3_t: 'Identitas &amp; Catatan Visa',
    guide_d3_d: 'KTP, Kartu Keluarga (untuk pendamping), pas foto latar putih terbaru, dan salinan cetak visa digital.',

    chk_eyebrow: 'Alat Persiapan Interaktif',
    chk_title: 'Checklist Perjalanan Pribadi',
    chk_reset: 'Reset Checklist',
    chk_1: 'Paspor (masa berlaku 6–8+ bulan) &amp; salinan scan digital',
    chk_2: 'Dua pasang kain ihram (pria) / busana longgar nyaman (wanita)',
    chk_3: 'Sandal jalan yang sudah nyaman dipakai &amp; kantong serut sandal',
    chk_4: 'Sertifikat vaksinasi &amp; obat-obatan resep pribadi',
    chk_5: 'Sabun tanpa pewangi, pelembap bibir &amp; tabir surya non-parfum untuk ihram',
    chk_6: 'Buku doa saku, sajadah travel tipis &amp; tasbih digital',
    chk_7: 'Adaptor colokan universal (Tipe G), power bank &amp; kabel pengisi daya',
    chk_8: 'Tas punggung ringan &amp; botol minum isi ulang',
    chk_9: 'Gunting kecil (untuk tahallul setelah keluar area Masjid al-Haram)',
    chk_10: 'Kartu kontak darurat, kartu alamat hotel &amp; uang tunai Riyal secukupnya',

    basics_eyebrow: 'Dasar Edukatif Ibadah',
    basics_title: 'Informasi Dasar Haji &amp; Umrah',
    basics_u_title: 'Empat Rukun Umrah',
    basics_u_1: '<strong>Ihram:</strong> Memasuki keadaan suci dengan niat di batas Miqat yang ditentukan.',
    basics_u_2: '<strong>Thawaf:</strong> Mengelilingi Ka’bah tujuh kali berlawanan arah jarum jam dimulai dari garis Hajar Aswad.',
    basics_u_3: '<strong>Sa’i:</strong> Berjalan tujuh kali antara bukit Shafa dan Marwah disertai dzikir dan doa.',
    basics_u_4: '<strong>Tahallul:</strong> Memotong atau mencukur rambut sebagai tanda berakhirnya larangan ihram.',
    basics_h_title: 'Rukun Utama Haji',
    basics_h_1: '<strong>Ihram:</strong> Berniat haji pada waktu dan Miqat yang telah ditetapkan.',
    basics_h_2: '<strong>Wukuf di Arafah:</strong> Berdiam, berdoa, dan bermunajat di Padang Arafah pada 9 Zulhijjah—inti ibadah Haji.',
    basics_h_3: '<strong>Thawaf Ifadah:</strong> Melaksanakan thawaf rukun Haji mengelilingi Ka’bah.',
    basics_h_4: '<strong>Sa’i &amp; Tertib:</strong> Menyelesaikan sa’i antara Shafa dan Marwah serta rangkaian Mina/Jamarat secara tertib.',

    // Gallery
    gal_hero_title: 'Galeri Tanah Suci',
    gal_hero_sub: 'Jelajahi suasana tenang Masjid al-Haram, Ka’bah, Masjid Nabawi, Makkah, dan Madinah. Klik gambar mana saja untuk memperbesar.',
    gal_f_all: 'Semua Suasana',
    gal_c1_t: 'Masjid al-Haram saat Senja',
    gal_c1_s: 'Makkah Al-Mukarramah &middot; Pelataran Mataf',
    gal_c2_t: 'Ka’bah Al-Musyarrafah &amp; Kiswah',
    gal_c2_s: 'Pusat Masjid al-Haram &middot; Makkah',
    gal_c3_t: 'Masjid Nabawi &amp; Kubah Hijau',
    gal_c3_s: 'Madinah Al-Munawwarah &middot; Pelataran Payung',
    gal_c4_t: 'Kolonade Marmer Agung',
    gal_c4_s: 'Masjid al-Haram &middot; Ruang Ibadah Utama',
    gal_c5_t: 'Cakrawala Fajar Kota Makkah',
    gal_c5_s: 'Lembah Makkah &amp; Pemandangan Menara Jam',
    gal_c6_t: 'Pelataran Teduh Madinah',
    gal_c6_s: 'Madinah Al-Munawwarah &middot; Selasar Marmer',
    gal_prev: 'Sebelumnya',
    gal_next: 'Berikutnya',

    // Testimonials
    testi_hero_title: 'Refleksi &amp; Kisah Jamaah',
    testi_hero_sub: 'Kisah sampel yang menggambarkan bagaimana keluarga, jamaah pemula, dan lansia merasakan kejelasan layanan dan ketenangan beribadah.',
    testi_notice: '<strong>Konten Sampel Fiktif:</strong> Ulasan dan peringkat di bawah ini merupakan testimoni persona simulasi yang disusun untuk evaluasi UI/UX dan UAT akademik.',
    testi_f_all: 'Semua Kisah',
    testi_f_umrah: 'Kisah Umrah',
    testi_f_hajj: 'Kisah Haji',
    testi_cta_title: 'Mulai Menjelajahi Paket Sampel',
    testi_cta_desc: 'Telusuri rencana perjalanan sampel Umrah dan Haji kami atau uji alur formulir konsultasi.',
    testi_cta_btn1: 'Jelajahi Paket',
    testi_cta_btn2: 'Kirim Pertanyaan Demo',

    // About
    about_hero_title: 'Tentang HaramainTravel',
    about_hero_sub: '“Perjalanan Iman, Perjalanan Seumur Hidup.” — Konsep merek perjalanan ibadah Islam modern yang tenang, terpercaya, dan fokus pada kekhusyukan.',
    about_story_eyebrow: 'Kisah Merek Kami',
    about_story_title: 'Keramahan yang Tenang untuk Perjalanan Ibadah',
    about_story_p1: 'HaramainTravel dirancang sebagai antarmuka biro perjalanan Haji dan Umrah modern di mana calon jamaah dapat mempelajari rencana perjalanan tanpa tampilan yang penuh sesak atau taktik penjualan agresif.',
    about_story_p2: 'Setiap elemen desain—mulai dari latar krem gading yang lembut, warna hijau sage, hingga rincian paket yang transparan—mencerminkan prinsip utama kami: ibadah yang khusyuk berawal dari hati yang tenang sebelum berangkat.',
    about_notice: '<strong>Transparansi Prototipe:</strong> HaramainTravel saat ini adalah merek fiktif untuk proyek UI/UX &amp; User Acceptance Testing (UAT) akademik. Tidak ada klaim izin operasional resmi maupun lisensi kementerian.',
    about_val_eyebrow: 'Prinsip Pemandu',
    about_val_title: 'Visi, Misi &amp; Nilai',
    about_v1_t: 'Visi Kami',
    about_v1_d: 'Menghadirkan standar layanan perjalanan ibadah yang tenang dan transparan, di mana teknologi menyederhanakan logistik demi kekhusyukan beribadah.',
    about_v2_t: 'Misi Kami',
    about_v2_d: 'Memadukan edukasi manasik sesuai sunnah dengan perencanaan perjalanan yang jelas dan ramah bagi keluarga maupun lansia.',
    about_v3_t: 'Kepercayaan &amp; Kejelasan',
    about_v3_d: 'Menyampaikan fasilitas termasuk, tidak termasuk, serta persiapan dokumen secara jujur tanpa informasi tersembunyi.',
    about_team_eyebrow: 'Tim Pembimbing Sampel',
    about_team_title: 'Persona Pembimbing &amp; Mutawif Fiktif',
    about_team_sub: 'Profil kepemimpinan ilustratif yang merepresentasikan keahlian di balik konsep layanan HaramainTravel.',
    team_1_name: 'Ust. Hasan Al-Faruq (Sampel)',
    team_1_role: 'Penasihat Spiritual Utama &amp; Direktur Manasik',
    team_1_desc: 'Persona ilustratif yang memandu lokakarya Fiqih Umrah &amp; Haji sebelum keberangkatan serta koordinasi Mutawif.',
    team_2_name: 'dr. Aisyah Putri (Sampel)',
    team_2_role: 'Penanggung Jawab Kesehatan Jamaah &amp; Lansia',
    team_2_desc: 'Persona ilustratif yang menyusun tips kebugaran pra-keberangkatan, pola hidrasi, dan dukungan mobilitas lansia.',
    team_3_name: 'Rizky Pratama (Sampel)',
    team_3_role: 'Koordinator Keramahan &amp; Logistik',
    team_3_desc: 'Persona ilustratif yang memastikan kelancaran pengarahan bandara, check-in hotel, dan informasi jadwal harian.',

    // Sample Testimonials Quotes & Personas
    t_badge_umrah: 'Umrah',
    t_badge_hajj: 'Haji',
    t1_q: '“Kejelasan manasik sebelum berangkat dan jarak hotel yang tenang membuat orang tua saya mudah fokus beribadah di Masjid Nabawi.”',
    t1_n: 'Ahmad &amp; Rahma (Sampel)',
    t1_m: 'Umrah Harmony 12H &middot; Jakarta',
    t2_q: '“Rencana perjalanan yang tertata dan bimbingan Mutawif yang tenang saat thawaf dan sa’i menghilangkan kebingungan pada umrah pertama kami.”',
    t2_n: 'Nadia Hakim (Sampel)',
    t2_m: 'Umrah Serenity 9H &middot; Bandung',
    t3_q: '“Selama hari-hari Arafah dan Mina, komunikasi yang jelas dan dukungan tim medis menjaga rombongan kami tetap tenang dan terawat.”',
    t3_n: 'Fauzan Santoso (Sampel)',
    t3_m: 'Haji Khusus 25H &middot; Surabaya',
    t4_q: '“Pengaturan sahur dan berbuka puasa selama Awal Ramadan sangat rapi dan tepat waktu, memberi ketenangan untuk Tarawih setiap malam.”',
    t4_n: 'Siti Mariam (Sampel)',
    t4_m: 'Umrah Ramadan 14H &middot; Yogyakarta',
    t5_q: '“Sesi manasik privat sebelum berangkat membantu keluarga kami memahami setiap rukun dan sunnah dengan penuh keyakinan.”',
    t5_n: 'Irfan &amp; Zahra (Sampel)',
    t5_m: 'Haji Furoda 21H &middot; Medan',
    t6_q: '“Ritme rombongan 35 hari memberi waktu istirahat yang cukup di sela ziarah serta pagi yang tenang membaca Al-Qur’an di Masjid Nabawi.”',
    t6_n: 'Hendra Alamsyah (Sampel)',
    t6_m: 'Haji Pendampingan 35H &middot; Makassar',

    // Contact
    contact_hero_title: 'Kontak &amp; Konsultasi (Demo)',
    contact_hero_sub: 'Uji formulir konsultasi dengan validasi JavaScript atau buka alur konsultasi WhatsApp (0857-7388-7136) untuk evaluasi UI/UX dan UAT.',
    contact_notice: '<strong>Pemberitahuan Prototipe:</strong> Harga paket, detail kantor, dan formulir konsultasi di bawah ini merupakan bagian dari prototipe UI/UX &amp; UAT akademik. Pengiriman formulir divalidasi di sisi klien tanpa menyimpan data ke server.',
    contact_card_badge: 'Informasi Kontak',
    contact_card_title: 'Hubungi Kami',
    contact_card_sub: 'Ingin meninjau paket sampel atau mendiskusikan kebutuhan aksesibilitas dan rombongan keluarga dalam prototipe UAT ini?',
    contact_office_lbl: '<strong>Kantor Demo:</strong> Jl. Kemang Raya No. 48, Jakarta Selatan (Contoh)',
    contact_wa_lbl: '<strong>WhatsApp / Kontak:</strong> <a href="tel:+6285773887136" style="text-decoration: underline;">0857-7388-7136</a> (+62 857-7388-7136)',
    contact_email_lbl: '<strong>Email Demo:</strong> hello@haramaintravel.example',
    contact_hours_lbl: '<strong>Jam Layanan Sampel:</strong> Senin–Sabtu, 09:00 – 17:00 WIB',
    contact_wa_btn: 'Konsultasi WhatsApp (0857-7388-7136)',
    contact_uat_t: 'Tips Pengujian UAT',
    contact_uat_d: 'Coba kirim formulir dalam keadaan kosong atau dengan format email/nomor telepon yang salah untuk menguji pesan error aksesibel, lalu isi data valid untuk melihat ringkasan konfirmasi.',
    form_title: 'Formulir Konsultasi Ibadah',
    form_req_note: 'Kolom bertanda <span aria-hidden="true">*</span><span class="sr-only">bintang</span> wajib diisi untuk pengujian validasi formulir.',
    form_lbl_name: 'Nama Lengkap *',
    form_ph_name: 'cth., Muhammad Farhan',
    form_lbl_email: 'Alamat Email *',
    form_ph_email: 'nama@contoh.com',
    form_lbl_phone: 'Nomor WhatsApp / Telepon *',
    form_lbl_pkg: 'Minat Paket Sampel *',
    form_opt_default: 'Pilih paket sampel...',
    form_opt_general: 'Bimbingan Manasik / Panduan Perjalanan Umum',
    form_lbl_window: 'Rencana Keberangkatan (Opsional)',
    form_ph_window: 'cth., November 2026 / 2 Dewasa',
    form_lbl_msg: 'Pertanyaan atau Catatan Konsultasi *',
    form_ph_msg: 'Tuliskan pilihan durasi, kebutuhan keluarga/lansia, atau pertanyaan Anda...',
    form_consent: 'Saya memahami bahwa ini adalah prototipe UI/UX &amp; UAT akademik fiktif dan tidak ada pemesanan resmi yang dikirimkan. *',
    form_submit: 'Kirim Konsultasi Demo',
    form_ok_title: 'Validasi Formulir Demo Berhasil',
    form_ok_desc: 'Terima kasih telah menguji alur konsultasi HaramainTravel. Karena prototipe UI/UX akademik ini tidak memiliki backend, <strong>tidak ada data pendaftaran nyata yang dikirim ke sistem agen</strong>.',
    form_ok_again: 'Kirim Konsultasi Demo Lainnya'
  };

  let currentLang = 'en';
  const originalTextMap = new Map();
  const originalHtmlMap = new Map();
  const originalPhMap = new Map();
  let originalDocTitle = '';

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'id' || paramLang === 'en') return paramLang;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'en';
  }

  function captureOriginals() {
    if (!originalDocTitle) {
      originalDocTitle = document.title;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (!originalTextMap.has(el)) {
        originalTextMap.set(el, el.textContent);
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      if (!originalHtmlMap.has(el)) {
        originalHtmlMap.set(el, el.innerHTML);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      if (!originalPhMap.has(el)) {
        originalPhMap.set(el, el.getAttribute('placeholder') || '');
      }
    });
  }

  function applyTranslations(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    document.documentElement.lang = currentLang;

    const pageKey = document.body ? document.body.getAttribute('data-page') : '';
    if (currentLang === 'id' && pageKey && PAGE_TITLES_ID[pageKey]) {
      document.title = PAGE_TITLES_ID[pageKey];
    } else if (originalDocTitle) {
      document.title = originalDocTitle;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (currentLang === 'id' && ID_TEXT[key] !== undefined) {
        el.textContent = ID_TEXT[key];
      } else if (originalTextMap.has(el)) {
        el.textContent = originalTextMap.get(el);
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (currentLang === 'id' && ID_TEXT[key] !== undefined) {
        el.innerHTML = ID_TEXT[key];
      } else if (originalHtmlMap.has(el)) {
        el.innerHTML = originalHtmlMap.get(el);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (currentLang === 'id' && ID_TEXT[key] !== undefined) {
        el.setAttribute('placeholder', ID_TEXT[key]);
      } else if (originalPhMap.has(el)) {
        el.setAttribute('placeholder', originalPhMap.get(el));
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch {
      // Ignore storage errors
    }

    window.dispatchEvent(new CustomEvent('haramain:langchange', { detail: { lang: currentLang } }));
  }

  function bindLanguageButtons() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      if (btn.getAttribute('data-lang-bound') === 'true') return;
      btn.setAttribute('data-lang-bound', 'true');
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-btn');
        applyTranslations(nextLang);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    captureOriginals();
    bindLanguageButtons();
    const initial = detectInitialLang();
    applyTranslations(initial);
  });

  window.HaramainI18n = {
    getLang: () => currentLang,
    setLang: (lang) => {
      captureOriginals();
      applyTranslations(lang);
    }
  };
})();
