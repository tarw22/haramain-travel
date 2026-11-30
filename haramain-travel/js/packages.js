/**
 * HaramainTravel — Bilingual Sample Packages Dataset, Filtering & Package Detail Renderer (EN / ID)
 * NOTE: All prices, schedules, hotels, flights, and permit references are fictional sample data
 * created for academic UI/UX and User Acceptance Testing (UAT).
 */

(function () {
  'use strict';

  const HARAMAIN_PACKAGES = [
    {
      id: 'umrah-serenity-9d',
      category: 'umrah',
      name: 'Umrah Serenity 9 Days',
      badge: 'Sample Classic',
      featured: true,
      priceIdr: 29500000,
      priceDisplay: 'IDR 29.500.000',
      durationDays: 9,
      durationLabel: '9 Days / 7 Nights',
      departureSchedule: 'Sample: 14 Nov 2026',
      departureMonth: '2026-11',
      hotelMakkah: 'Hotel Al-Noor Heritage ★4 (450m sample)',
      hotelMadinah: 'Hotel Rawdah Courtyard ★4 (280m sample)',
      hotelTier: 4,
      flight: 'Sample Direct Airline (CGK – JED)',
      facilities: ['Guided Manasik', 'Full-Board Meals', 'Ziyarah Makkah & Madinah', 'Mutawif Companion'],
      image: 'assets/images/kaaba-closeup.svg',
      imageAlt: 'Illustrated architectural view of the Kaaba in Masjid al-Haram',
      overview:
        'A peaceful 9-day sample Umrah itinerary designed for first-time pilgrims and families seeking balanced worship time in Makkah and Madinah with guided spiritual preparation.',
      included: [
        'Sample round-trip economy flight ticket (Jakarta CGK – Jeddah JED)',
        'Sample Umrah visa administration & travel insurance documentation',
        '3 nights Madinah hotel & 4 nights Makkah hotel (quad-sharing sample)',
        'Three daily Indonesian & Middle Eastern buffet meals',
        'Air-conditioned coach for city transfers and Ziyarah tours',
        'Pre-departure Manasik seminar, luggage set, and Ihram/Mukena kit',
        'Dedicated Indonesian-speaking Mutawif & tour leader'
      ],
      excluded: [
        'Passport issuance or renewal fees',
        'Personal laundry, phone calls, and optional room upgrades',
        'Recommended vaccinations (e.g., meningitis) at local clinics',
        'Domestic connecting flights outside Jakarta (CGK)',
        'Excess baggage fees beyond airline allowance'
      ],
      departureInfo: {
        airport: 'Soekarno-Hatta International Airport (CGK), Terminal 3 (Sample)',
        airline: 'Sample Direct Carrier — Economy Class',
        baggage: '30 kg checked + 7 kg cabin + 5L Zamzam sample allowance',
        groupSize: 'Up to 35 pilgrims per group (Sample)',
        permitNote: 'Fictional UAT sample data — not a live government permit or commercial booking.'
      },
      itinerary: [
        {
          day: 'Day 1',
          title: 'Departure from Jakarta & Arrival in Madinah',
          description: 'Gather at CGK Terminal 3 for briefing, depart on sample flight, and transfer to Madinah hotel for rest.'
        },
        {
          day: 'Day 2',
          title: 'Masjid Nabawi Worship & Raudhah Orientation',
          description: 'Guided visit around Masjid Nabawi courtyard, Baqi area exterior, and scheduled worship reflection.'
        },
        {
          day: 'Day 3',
          title: 'Madinah Historical Ziyarah',
          description: 'Morning visit to Quba Mosque, Mount Uhud, and Qiblatain Mosque followed by free worship time.'
        },
        {
          day: 'Day 4',
          title: 'Miqat at Bir Ali & First Umrah in Makkah',
          description: 'Assume Ihram at Bir Ali, travel via coach or Haramain train option to Makkah, and perform Tawaf, Sa’i, and Tahallul.'
        },
        {
          day: 'Day 5–6',
          title: 'Worship & Spiritual Reflections in Masjid al-Haram',
          description: 'Dedicated days for five daily prayers in Masjid al-Haram, optional Tawaf Sunnah, and group religious study.'
        },
        {
          day: 'Day 7',
          title: 'Makkah Ziyarah & Optional Second Umrah',
          description: 'Guided visit to Jabal Rahmah, Mina, Muzdalifah, and Miqat Ji’ranah for those wishing a second Umrah.'
        },
        {
          day: 'Day 8–9',
          title: 'Tawaf Wada & Return Flight Home',
          description: 'Perform farewell Tawaf Wada, transfer to Jeddah Airport, and arrive back in Jakarta.'
        }
      ]
    },
    {
      id: 'umrah-harmony-12d',
      category: 'umrah',
      name: 'Umrah Harmony 12 Days + Thaif',
      badge: 'Sample Popular',
      featured: true,
      priceIdr: 36800000,
      priceDisplay: 'IDR 36.800.000',
      durationDays: 12,
      durationLabel: '12 Days / 10 Nights',
      departureSchedule: 'Sample: 05 Dec 2026',
      departureMonth: '2026-12',
      hotelMakkah: 'Hotel Safa Suites ★5 (180m sample)',
      hotelMadinah: 'Hotel Dar Al-Salam ★5 (120m sample)',
      hotelTier: 5,
      flight: 'Sample Full-Service Carrier (CGK – MED)',
      facilities: ['5-Star Courtyard Access', 'Haramain High-Speed Rail', 'Thaif City Tour', 'Private Audio Guide'],
      image: 'assets/images/masjid-nabawi.svg',
      imageAlt: 'Illustrated view of Masjid Nabawi with Green Dome and shading umbrellas',
      overview:
        'An extended 12-day spiritual retreat featuring 5-star courtyard-proximity hotels, a high-speed train transfer between Madinah and Makkah, and a scenic day journey to historic Thaif.',
      included: [
        'Sample round-trip full-service flight (CGK – MED / JED – CGK)',
        'Haramain High-Speed Railway ticket (Madinah – Makkah sample)',
        '5-star hotel stays within walking distance of both Haramain courtyards',
        'Full-board buffet dining + traditional Thaif lunch experience',
        'Wireless audio receiver headset for clear Mutawif guidance during Tawaf & Sa’i',
        'Umrah preparation seminar & complete travel kit'
      ],
      excluded: [
        'Personal passport processing & clinic vaccination fees',
        'Single or double room supplement upgrades (sample options available)',
        'Personal shopping, spa, or extra room service expenses',
        'Domestic flights to Jakarta'
      ],
      departureInfo: {
        airport: 'Soekarno-Hatta International Airport (CGK) (Sample)',
        airline: 'Sample Full-Service International Airline',
        baggage: '30 kg checked + 7 kg cabin (Sample)',
        groupSize: '25–30 pilgrims for calm group pacing (Sample)',
        permitNote: 'Fictional academic UAT dataset — prices and train slots are illustrative only.'
      },
      itinerary: [
        {
          day: 'Day 1–2',
          title: 'Arrival in Madinah & Courtyard Orientation',
          description: 'Direct arrival into Madinah, check-in near Masjid Nabawi, and evening welcome briefing.'
        },
        {
          day: 'Day 3–4',
          title: 'Madinah Ziyarah & Spiritual Reflection',
          description: 'Visit Quba Mosque, Uhud Martyrs site, date orchard, and attend evening Tazkirah.'
        },
        {
          day: 'Day 5',
          title: 'High-Speed Rail to Makkah & Umrah Ritual',
          description: 'Miqat intention before boarding the Haramain High-Speed Rail, followed by guided Umrah in Makkah.'
        },
        {
          day: 'Day 6–8',
          title: 'Masjid al-Haram Devotion & Makkah Ziyarah',
          description: 'Unhurried worship days plus educational Ziyarah around Arafah, Mina, and Hira Cultural District.'
        },
        {
          day: 'Day 9',
          title: 'Scenic Day Excursion to Thaif',
          description: 'Guided journey to the cool highlands of Thaif, visiting historic mosques and rose gardens.'
        },
        {
          day: 'Day 10–12',
          title: 'Final Prayers, Tawaf Wada & Return Home',
          description: 'Complete final worship in Masjid al-Haram, perform Tawaf Wada, and return via Jeddah.'
        }
      ]
    },
    {
      id: 'umrah-ramadan-14d',
      category: 'umrah',
      name: 'Umrah Early Ramadan 14 Days',
      badge: 'Sample Seasonal',
      featured: true,
      priceIdr: 44500000,
      priceDisplay: 'IDR 44.500.000',
      durationDays: 14,
      durationLabel: '14 Days / 12 Nights',
      departureSchedule: 'Sample: 18 Feb 2027',
      departureMonth: '2027-02',
      hotelMakkah: 'Hotel Zamzam Pavilion ★5 (100m sample)',
      hotelMadinah: 'Hotel Nabawi Residence ★5 (90m sample)',
      hotelTier: 5,
      flight: 'Sample Direct Airline (CGK – JED)',
      facilities: ['Suhoor & Iftar Dining', 'Tarawih Near Haram', 'Senior-Friendly Pace', 'Medical Coordinator'],
      image: 'assets/images/masjid-haram-arches.svg',
      imageAlt: 'Illustrated golden marble colonnade inside Masjid al-Haram',
      overview:
        'Experience the tranquil first weeks of Ramadan in Makkah and Madinah with arranged Suhoor and Iftar hospitality, steps away from both grand mosques.',
      included: [
        'Sample direct round-trip flight & Ramadan Umrah visa processing',
        '5-star accommodation 90–100m from Masjid Nabawi and Masjid al-Haram plazas',
        'Daily curated Suhoor and Iftar meals plus Zamzam water access',
        'Dedicated senior-friendly pace & accompanying health coordinator',
        'Two guided Umrah opportunities & historical Ziyarah'
      ],
      excluded: [
        'Passport issuance & vaccination certificates',
        'Private wheelchair assistant fees (arranged upon request)',
        'Personal donations, souvenirs, and laundry'
      ],
      departureInfo: {
        airport: 'Soekarno-Hatta International Airport (CGK) (Sample)',
        airline: 'Sample Direct Carrier',
        baggage: '35 kg seasonal checked allowance (Sample)',
        groupSize: '25 pilgrims maximum (Sample)',
        permitNote: 'Illustrative academic prototype data — Ramadan dates follow lunar sighting.'
      },
      itinerary: [
        {
          day: 'Day 1–5',
          title: 'Madinah Welcome & First Ramadan Nights',
          description: 'Arrive and settle into Madinah hotel, experience Iftar in the courtyard, and nightly Tarawih.'
        },
        {
          day: 'Day 6',
          title: 'Miqat Bir Ali & Umrah in Makkah',
          description: 'Travel to Makkah in Ihram and complete Umrah rituals together with Mutawif guidance.'
        },
        {
          day: 'Day 7–12',
          title: 'Ramadan Devotion, Suhoor & Quran Study',
          description: 'Six full days of prayer, Qur’an khatam circles, and Ziyarah tours scheduled comfortably around fasting.'
        },
        {
          day: 'Day 13–14',
          title: 'Tawaf Wada & Return Flight',
          description: 'Farewell Tawaf and return transfer to Jeddah Airport.'
        }
      ]
    },
    {
      id: 'hajj-mabrur-khusus-25d',
      category: 'hajj',
      name: 'Hajj Khusus Al-Mabrur 25 Days',
      badge: 'Sample Hajj Khusus',
      featured: true,
      priceIdr: 189000000,
      priceDisplay: 'IDR 189.000.000',
      durationDays: 25,
      durationLabel: '25 Days / 23 Nights',
      departureSchedule: 'Sample: May 2027 (1448H)',
      departureMonth: '2027-05',
      hotelMakkah: 'Hotel Haramain Towers ★5 (150m sample)',
      hotelMadinah: 'Hotel Madinah Oasis ★5 (100m sample)',
      hotelTier: 5,
      flight: 'Sample Direct Hajj Charter (CGK – JED)',
      facilities: ['Air-Conditioned Arafah Tent', '3x Intensive Manasik', 'Dedicated Scholar & Doctor', 'Mina Transit Apartment'],
      image: 'assets/images/makkah-skyline.svg',
      imageAlt: 'Illustrated sunrise skyline over Makkah and Masjid al-Haram',
      overview:
        'A comprehensive 25-day sample Hajj Khusus program designed around smooth Masha’ir logistics, thorough Manasik classes, and attentive elder care.',
      included: [
        'Sample Hajj Khusus visa administration & Masha’ir service package',
        '5-star Makkah and Madinah hotels plus Mina transit accommodation',
        'Upgraded air-conditioned Arafah & Mina camp hospitality (sample)',
        'Three pre-departure Manasik workshops & simulation practice',
        'Accompanying Islamic scholar (Pembimbing Ibadah) & licensed medical team'
      ],
      excluded: [
        'Hadyu / Dam sacrificial animal fee (guided transparently on site)',
        'Personal passport, health checkup, and domestic travel',
        'Optional private room upgrades'
      ],
      departureInfo: {
        airport: 'Soekarno-Hatta International Airport (CGK) — Hajj Gate (Sample)',
        airline: 'Sample Direct Hajj Flight',
        baggage: '32 kg checked + 7 kg cabin (Sample)',
        groupSize: '40 pilgrims per Maktab group (Sample)',
        permitNote: 'Fictional sample package for UI/UX testing. Official Hajj Khusus quotas are regulated by authorities.'
      },
      itinerary: [
        {
          day: 'Day 1–6',
          title: 'Madinah Arrival & Arba’in / Masjid Nabawi Worship',
          description: 'Arrival in Madinah, calm worship schedule, Ziyarah, and final Hajj ritual briefing.'
        },
        {
          day: 'Day 7–12',
          title: 'Umrah Tamattu’ & Makkah Preparation',
          description: 'Travel via Miqat Bir Ali to Makkah, complete Umrah Tamattu’, and prepare spiritually for Tarwiyah.'
        },
        {
          day: 'Day 13–18',
          title: 'Peak Hajj Days (Mina, Arafah, Muzdalifah & Jamrah)',
          description: 'Guided Wukuf at Arafah, Mabit at Muzdalifah, stoning of Jamarat, Tawaf Ifadah, and Sa’i.'
        },
        {
          day: 'Day 19–25',
          title: 'Post-Hajj Reflection, Tawaf Wada & Return',
          description: 'Rest and recovery in Makkah, farewell Tawaf Wada, and flight home.'
        }
      ]
    },
    {
      id: 'hajj-furoda-21d',
      category: 'hajj',
      name: 'Hajj Mujamalah / Furoda 21 Days',
      badge: 'Sample Executive',
      featured: true,
      priceIdr: 285000000,
      priceDisplay: 'IDR 285.000.000',
      durationDays: 21,
      durationLabel: '21 Days / 19 Nights',
      departureSchedule: 'Sample: Late May 2027 (1448H)',
      departureMonth: '2027-05',
      hotelMakkah: 'Hotel Clockwise Grand ★5 (50m sample)',
      hotelMadinah: 'Hotel Haram Gate ★5 (60m sample)',
      hotelTier: 5,
      flight: 'Sample Business-Class Option (CGK – MED)',
      facilities: ['Zero-Wait Sample Concept', 'Haram-View Room Option', 'Executive Masha’ir Coach', '1-on-1 Manasik'],
      image: 'assets/images/madinah-courtyard.svg',
      imageAlt: 'Illustrated peaceful marble courtyard in Madinah at late afternoon',
      overview:
        'A streamlined 21-day executive Hajj sample package showcasing premium hospitality, minimal walking distance to Masjid al-Haram, and dedicated private guidance.',
      included: [
        'Sample Mujamalah / Furoda visa processing workflow',
        'Direct arrival flight & executive coach transfers',
        '5-star front-row hotels in Madinah and Makkah (twin-sharing sample)',
        'VIP Masha’ir camp hospitality with buffet dining & medical support',
        'Private Manasik session & dedicated senior Mutawif'
      ],
      excluded: [
        'Hadyu / Dam sacrifice fees',
        'Personal medical insurance add-ons & vaccinations',
        'Personal shopping and additional hotel incidentals'
      ],
      departureInfo: {
        airport: 'Soekarno-Hatta International Airport (CGK) Executive Lounge (Sample)',
        airline: 'Sample Full-Service Business / Premium Economy',
        baggage: '40 kg checked + 10 kg cabin (Sample)',
        groupSize: '20 pilgrims boutique cohort (Sample)',
        permitNote: 'Fictional UAT sample package — not a verified Furoda visa offer.'
      },
      itinerary: [
        {
          day: 'Day 1–5',
          title: 'Madinah Executive Stay & Spiritual Orientation',
          description: 'Check-in steps from Masjid Nabawi, calm worship schedule, and private historical tour.'
        },
        {
          day: 'Day 6–9',
          title: 'Makkah Front-Row Stay & Umrah Tamattu’',
          description: 'High-speed transfer to Makkah, guided Umrah Tamattu’, and spiritual lectures.'
        },
        {
          day: 'Day 10–15',
          title: 'Masha’ir Peak Rituals (Arafah, Muzdalifah, Mina)',
          description: 'Coordinated executive transport during Arafah Wukuf, Muzdalifah, and Jamarat days.'
        },
        {
          day: 'Day 16–21',
          title: 'Tawaf Ifadah, Rest & Departure',
          description: 'Complete Tawaf Ifadah, rest at front-row hotel, perform Tawaf Wada, and return.'
        }
      ]
    },
    {
      id: 'hajj-companion-35d',
      category: 'hajj',
      name: 'Hajj Guided Companion 35 Days',
      badge: 'Sample Classic Hajj',
      featured: false,
      priceIdr: 145000000,
      priceDisplay: 'IDR 145.000.000',
      durationDays: 35,
      durationLabel: '35 Days / 33 Nights',
      departureSchedule: 'Sample: May 2027 (1448H)',
      departureMonth: '2027-05',
      hotelMakkah: 'Hotel Safa Residence ★4 (500m sample)',
      hotelMadinah: 'Hotel Markaziyah Inn ★4 (250m sample)',
      hotelTier: 4,
      flight: 'Sample Scheduled Hajj Carrier (CGK – JED)',
      facilities: ['Full 35-Day Companion', 'Weekly Health Checks', 'Group Study Circles', '24/7 Mutawif Desk'],
      image: 'assets/images/hero-haram.svg',
      imageAlt: 'Illustrated serene twilight panorama of Masjid al-Haram and the Kaaba',
      overview:
        'Designed for pilgrims who appreciate an unhurried 35-day spiritual stay across Madinah and Makkah with steady community study circles and attentive guidance.',
      included: [
        'Sample scheduled Hajj return flight & visa coordination',
        '4-star hotels in Madinah & Makkah with shuttle support',
        'Full-board meals & regular hydration care',
        'Weekly health checkups & dedicated Mutawif hospitality desk'
      ],
      excluded: [
        'Hadyu / Dam sacrifice fees',
        'Personal expenses, laundry, and optional excursions'
      ],
      departureInfo: {
        airport: 'Soekarno-Hatta International Airport (CGK) (Sample)',
        airline: 'Sample Scheduled Carrier',
        baggage: '30 kg checked + 7 kg cabin (Sample)',
        groupSize: '45 pilgrims per cohort (Sample)',
        permitNote: 'Fictional sample package for academic UAT evaluation.'
      },
      itinerary: [
        {
          day: 'Day 1–9',
          title: 'Madinah 8-Day Worship Program',
          description: 'Unrushed 40-prayer worship window in Masjid Nabawi and historical Ziyarah.'
        },
        {
          day: 'Day 10–18',
          title: 'Makkah Arrival, Umrah & Pre-Arafah Study',
          description: 'Complete Umrah Tamattu’ and attend daily Fiqh of Hajj preparation circles.'
        },
        {
          day: 'Day 19–24',
          title: 'Masha’ir Rituals',
          description: 'Guided observance of Tarwiyah, Arafah, Muzdalifah, and Days of Tashreeq.'
        },
        {
          day: 'Day 25–35',
          title: 'Post-Hajj Makkah Stay & Return',
          description: 'Peaceful final week near Masjid al-Haram followed by Tawaf Wada and return home.'
        }
      ]
    }
  ];

  const ID_PACKAGE_TRANSLATIONS = {
    'umrah-serenity-9d': {
      name: 'Umrah Serenity 9 Hari',
      badge: 'Sampel Klasik',
      durationLabel: '9 Hari / 7 Malam',
      departureSchedule: 'Sampel: 14 Nov 2026',
      hotelMakkah: 'Hotel Al-Noor Heritage ★4 (450m sampel)',
      hotelMadinah: 'Hotel Rawdah Courtyard ★4 (280m sampel)',
      flight: 'Maskapai Langsung Sampel (CGK – JED)',
      facilities: ['Manasik Terbimbing', 'Makan 3x Sehari', 'Ziarah Makkah & Madinah', 'Pendamping Mutawif'],
      overview:
        'Rencana perjalanan Umrah sampel 9 hari yang tenang bagi jamaah pemula dan keluarga yang menginginkan keseimbangan waktu ibadah di Makkah dan Madinah dengan bimbingan spiritual.',
      included: [
        'Tiket pesawat pulang-pergi kelas ekonomi sampel (Jakarta CGK – Jeddah JED)',
        'Administrasi visa Umrah sampel & dokumen asuransi perjalanan',
        '3 malam hotel Madinah & 4 malam hotel Makkah (sampel sekamar berempat)',
        'Makan prasmanan menu Indonesia & Timur Tengah tiga kali sehari',
        'Bus ber-AC untuk transfer antar kota dan tur Ziarah',
        'Seminar manasik sebelum berangkat, set koper, dan perlengkapan Ihram/Mukena',
        'Mutawif & tour leader berbahasa Indonesia'
      ],
      excluded: [
        'Biaya pembuatan atau perpanjangan paspor',
        'Laundry pribadi, telepon, dan upgrade kamar opsional',
        'Vaksinasi yang dianjurkan (seperti meningitis) di klinik setempat',
        'Penerbangan domestik penghubung di luar Jakarta (CGK)',
        'Biaya kelebihan bagasi di luar ketentuan maskapai'
      ],
      departureInfo: {
        airport: 'Bandara Internasional Soekarno-Hatta (CGK), Terminal 3 (Sampel)',
        airline: 'Maskapai Langsung Sampel — Kelas Ekonomi',
        baggage: '30 kg bagasi + 7 kg kabin + 5L air Zamzam (sampel)',
        groupSize: 'Hingga 35 jamaah per rombongan (Sampel)',
        permitNote: 'Data sampel fiktif UAT — bukan izin resmi pemerintah atau pemesanan komersial.'
      },
      itinerary: [
        { day: 'Hari 1', title: 'Keberangkatan dari Jakarta & Tiba di Madinah', description: 'Berkumpul di Terminal 3 CGK untuk briefing, terbang dengan penerbangan sampel, lalu istirahat di hotel Madinah.' },
        { day: 'Hari 2', title: 'Ibadah di Masjid Nabawi & Orientasi Raudhah', description: 'Kunjungan terbimbing di pelataran Masjid Nabawi, area luar Baqi, dan ibadah berjamaah.' },
        { day: 'Hari 3', title: 'Ziarah Sejarah Kota Madinah', description: 'Kunjungan pagi ke Masjid Quba, Jabal Uhud, dan Masjid Qiblatain dilanjutkan ibadah mandiri.' },
        { day: 'Hari 4', title: 'Miqat di Bir Ali & Umrah Pertama di Makkah', description: 'Mengambil niat Ihram di Bir Ali, perjalanan ke Makkah, lalu melaksanakan Thawaf, Sa’i, dan Tahallul.' },
        { day: 'Hari 5–6', title: 'Ibadah & Kajian Spiritual di Masjid al-Haram', description: 'Hari khusus untuk shalat lima waktu di Masjid al-Haram, Thawaf Sunnah, dan kajian kelompok.' },
        { day: 'Hari 7', title: 'Ziarah Makkah & Umrah Kedua Opsional', description: 'Kunjungan ke Jabal Rahmah, Mina, Muzdalifah, dan Miqat Ji’ranah bagi jamaah yang ingin Umrah kedua.' },
        { day: 'Hari 8–9', title: 'Thawaf Wada & Penerbangan Pulang', description: 'Melaksanakan Thawaf Wada perpisahan, transfer ke Bandara Jeddah, dan kembali ke Jakarta.' }
      ]
    },
    'umrah-harmony-12d': {
      name: 'Umrah Harmony 12 Hari + Thaif',
      badge: 'Sampel Favorit',
      durationLabel: '12 Hari / 10 Malam',
      departureSchedule: 'Sampel: 05 Des 2026',
      hotelMakkah: 'Hotel Safa Suites ★5 (180m sampel)',
      hotelMadinah: 'Hotel Dar Al-Salam ★5 (120m sampel)',
      flight: 'Maskapai Full-Service Sampel (CGK – MED)',
      facilities: ['Akses Pelataran ★5', 'Kereta Cepat Haramain', 'Wisata Kota Thaif', 'Audio Guide Nirkabel'],
      overview:
        'Perjalanan spiritual 12 hari dengan hotel bintang 5 dekat pelataran masjid, perjalanan kereta cepat antara Madinah dan Makkah, serta kunjungan harian ke kota sejuk Thaif.',
      included: [
        'Tiket pesawat full-service sampel (CGK – MED / JED – CGK)',
        'Tiket Kereta Cepat Haramain (Madinah – Makkah sampel)',
        'Hotel bintang 5 dalam jarak jalan kaki dari pelataran Masjid Nabawi & Masjid al-Haram',
        'Makan prasmanan penuh + jamuan makan siang khas Thaif',
        'Perangkat headset audio nirkabel untuk bimbingan Mutawif saat Thawaf & Sa’i',
        'Seminar persiapan Umrah & perlengkapan lengkap'
      ],
      excluded: [
        'Pengurusan paspor pribadi & biaya vaksinasi di klinik',
        'Upgrade kamar berdua atau sendiri (opsi sampel tersedia)',
        'Belanja pribadi, spa, dan layanan kamar tambahan',
        'Tiket penerbangan domestik menuju Jakarta'
      ],
      departureInfo: {
        airport: 'Bandara Internasional Soekarno-Hatta (CGK) (Sampel)',
        airline: 'Maskapai Internasional Full-Service Sampel',
        baggage: '30 kg bagasi + 7 kg kabin (Sampel)',
        groupSize: '25–30 jamaah untuk ritme perjalanan yang tenang (Sampel)',
        permitNote: 'Dataset UAT akademik fiktif — harga dan jadwal kereta bersifat ilustratif.'
      },
      itinerary: [
        { day: 'Hari 1–2', title: 'Tiba di Madinah & Orientasi Pelataran', description: 'Kedatangan langsung di Madinah, check-in dekat Masjid Nabawi, dan pengarahan malam.' },
        { day: 'Hari 3–4', title: 'Ziarah Madinah & Refleksi Ibadah', description: 'Mengunjungi Masjid Quba, kawasan Uhud, kebun kurma, serta tausiyah malam.' },
        { day: 'Hari 5', title: 'Kereta Cepat ke Makkah & Pelaksanaan Umrah', description: 'Niat Miqat sebelum naik Kereta Cepat Haramain, dilanjutkan pelaksanaan Umrah terbimbing.' },
        { day: 'Hari 6–8', title: 'Kekhusyukan di Masjid al-Haram & Ziarah Makkah', description: 'Ibadah tenang ditambah Ziarah edukatif menuju Arafah, Mina, dan Distrik Budaya Hira.' },
        { day: 'Hari 9', title: 'Kunjungan Sehari ke Dataran Tinggi Thaif', description: 'Perjalanan terbimbing ke kota sejuk Thaif, mengunjungi masjid bersejarah dan kebun mawar.' },
        { day: 'Hari 10–12', title: 'Ibadah Penutup, Thawaf Wada & Pulang', description: 'Menyempurnakan ibadah di Masjid al-Haram, Thawaf Wada, dan kepulangan via Jeddah.' }
      ]
    },
    'umrah-ramadan-14d': {
      name: 'Umrah Awal Ramadan 14 Hari',
      badge: 'Sampel Musiman',
      durationLabel: '14 Hari / 12 Malam',
      departureSchedule: 'Sampel: 18 Feb 2027',
      hotelMakkah: 'Hotel Zamzam Pavilion ★5 (100m sampel)',
      hotelMadinah: 'Hotel Nabawi Residence ★5 (90m sampel)',
      flight: 'Maskapai Langsung Sampel (CGK – JED)',
      facilities: ['Menu Sahur & Berbuka', 'Tarawih Dekat Haram', 'Ritme Ramah Lansia', 'Koordinator Kesehatan'],
      overview:
        'Rasakan ketenangan pekan-pekan awal Ramadan di Makkah dan Madinah dengan sajian Sahur dan Berbuka yang tertata rapi, hanya beberapa langkah dari kedua masjid suci.',
      included: [
        'Penerbangan langsung pulang-pergi sampel & pengurusan visa Umrah Ramadan',
        'Akomodasi bintang 5 berjarak 90–100m dari pelataran Masjid Nabawi dan Masjid al-Haram',
        'Sajian Sahur dan Berbuka Puasa harian serta ketersediaan air Zamzam',
        'Ritme perjalanan ramah lansia & koordinator kesehatan pendamping',
        'Kesempatan dua kali Umrah terbimbing & Ziarah bersejarah'
      ],
      excluded: [
        'Pembuatan paspor & sertifikat vaksinasi',
        'Jasa pendorong kursi roda pribadi (dapat diatur sesuai permintaan)',
        'Sedekah pribadi, suvenir, dan laundry'
      ],
      departureInfo: {
        airport: 'Bandara Internasional Soekarno-Hatta (CGK) (Sampel)',
        airline: 'Maskapai Langsung Sampel',
        baggage: '35 kg bagasi musiman (Sampel)',
        groupSize: 'Maksimal 25 jamaah (Sampel)',
        permitNote: 'Data prototipe akademik ilustratif — tanggal Ramadan mengikuti rukyat resmi.'
      },
      itinerary: [
        { day: 'Hari 1–5', title: 'Penyambutan Madinah & Malam Awal Ramadan', description: 'Tiba dan beristirahat di hotel Madinah, berbuka puasa bersama, dan Tarawih berjamaah.' },
        { day: 'Hari 6', title: 'Miqat Bir Ali & Umrah di Makkah', description: 'Berangkat menuju Makkah dalam keadaan Ihram dan menunaikan Umrah bersama Mutawif.' },
        { day: 'Hari 7–12', title: 'Ibadah Ramadan, Sahur & Tadarus Al-Qur’an', description: 'Enam hari penuh ibadah, lingkaran khatam Al-Qur’an, dan Ziarah yang disesuaikan waktu puasa.' },
        { day: 'Hari 13–14', title: 'Thawaf Wada & Penerbangan Pulang', description: 'Thawaf perpisahan dan pengantaran menuju Bandara Jeddah.' }
      ]
    },
    'hajj-mabrur-khusus-25d': {
      name: 'Haji Khusus Al-Mabrur 25 Hari',
      badge: 'Sampel Haji Khusus',
      durationLabel: '25 Hari / 23 Malam',
      departureSchedule: 'Sampel: Mei 2027 (1448H)',
      hotelMakkah: 'Hotel Haramain Towers ★5 (150m sampel)',
      hotelMadinah: 'Hotel Madinah Oasis ★5 (100m sampel)',
      flight: 'Penerbangan Charter Haji Sampel (CGK – JED)',
      facilities: ['Tenda Arafah Ber-AC', '3x Manasik Intensif', 'Pembimbing & Dokter', 'Apartemen Transit Mina'],
      overview:
        'Program sampel Haji Khusus 25 hari yang dirancang demi kelancaran logistik Masyair, kelas Manasik mendalam, dan perhatian penuh bagi jamaah senior.',
      included: [
        'Administrasi visa Haji Khusus sampel & paket layanan Masyair',
        'Hotel bintang 5 di Makkah dan Madinah serta apartemen transit Mina',
        'Tenda Arafah & Mina ber-AC yang nyaman (sampel)',
        'Tiga kali lokakarya Manasik sebelum keberangkatan beserta simulasi praktik',
        'Pembimbing Ibadah bersertifikat & tim dokter pendamping'
      ],
      excluded: [
        'Biaya hewan dam / hadyu (dipandu secara transparan di lokasi)',
        'Paspor pribadi, pemeriksaan kesehatan, dan perjalanan domestik',
        'Upgrade kamar pribadi opsional'
      ],
      departureInfo: {
        airport: 'Bandara Internasional Soekarno-Hatta (CGK) — Jalur Haji (Sampel)',
        airline: 'Penerbangan Langsung Haji Sampel',
        baggage: '32 kg bagasi + 7 kg kabin (Sampel)',
        groupSize: '40 jamaah per kelompok Maktab (Sampel)',
        permitNote: 'Paket sampel fiktif untuk uji UI/UX. Kuota Haji Khusus resmi diatur oleh otoritas berwenang.'
      },
      itinerary: [
        { day: 'Hari 1–6', title: 'Kedatangan Madinah & Ibadah Masjid Nabawi', description: 'Tiba di Madinah, jadwal ibadah tenang, Ziarah, dan pemantapan manasik Haji.' },
        { day: 'Hari 7–12', title: 'Umrah Tamattu’ & Persiapan di Makkah', description: 'Perjalanan via Miqat Bir Ali ke Makkah, menunaikan Umrah Tamattu’, dan persiapan Tarwiyah.' },
        { day: 'Hari 13–18', title: 'Puncak Ibadah Haji (Mina, Arafah, Muzdalifah & Jamrah)', description: 'Bimbingan Wukuf di Arafah, Mabit di Muzdalifah, lontar Jamarat, Thawaf Ifadah, dan Sa’i.' },
        { day: 'Hari 19–25', title: 'Pemulihan Pasca-Haji, Thawaf Wada & Kepulangan', description: 'Waktu istirahat di Makkah, Thawaf Wada perpisahan, dan penerbangan pulang.' }
      ]
    },
    'hajj-furoda-21d': {
      name: 'Haji Mujamalah / Furoda 21 Hari',
      badge: 'Sampel Eksekutif',
      durationLabel: '21 Hari / 19 Malam',
      departureSchedule: 'Sampel: Akhir Mei 2027 (1448H)',
      hotelMakkah: 'Hotel Clockwise Grand ★5 (50m sampel)',
      hotelMadinah: 'Hotel Haram Gate ★5 (60m sampel)',
      flight: 'Opsi Kelas Bisnis Sampel (CGK – MED)',
      facilities: ['Konsep Sampel Tanpa Antre', 'Opsi Kamar View Haram', 'Bus Eksekutif Masyair', 'Manasik Privat 1-on-1'],
      overview:
        'Paket sampel Haji eksekutif 21 hari yang menampilkan kenyamanan menginap tepat di barisan terdepan Masjid al-Haram dan bimbingan privat.',
      included: [
        'Alur pengurusan visa Mujamalah / Furoda sampel',
        'Penerbangan langsung & transfer bus eksekutif',
        'Hotel bintang 5 barisan depan di Madinah dan Makkah (sampel sekamar berdua)',
        'Tenda VIP Masyair dengan hidangan prasmanan & dukungan medis',
        'Sesi Manasik privat & Mutawif senior khusus'
      ],
      excluded: [
        'Biaya hadyu / dam',
        'Asuransi medis tambahan pribadi & vaksinasi',
        'Belanja pribadi serta pengeluaran hotel di luar paket'
      ],
      departureInfo: {
        airport: 'Soekarno-Hatta (CGK) Lounge Eksekutif (Sampel)',
        airline: 'Maskapai Full-Service Kelas Bisnis / Ekonomi Premium (Sampel)',
        baggage: '40 kg bagasi + 10 kg kabin (Sampel)',
        groupSize: '20 jamaah kelompok butik (Sampel)',
        permitNote: 'Paket sampel UAT fiktif — bukan penawaran visa Furoda terverifikasi.'
      },
      itinerary: [
        { day: 'Hari 1–5', title: 'Menginap Eksekutif di Madinah & Orientasi Ibadah', description: 'Check-in beberapa langkah dari Masjid Nabawi, jadwal ibadah tenang, dan tur sejarah privat.' },
        { day: 'Hari 6–9', title: 'Hotel Barisan Depan Makkah & Umrah Tamattu’', description: 'Transfer cepat ke Makkah, Umrah Tamattu’ terbimbing, dan kajian rohani.' },
        { day: 'Hari 10–15', title: 'Puncak Masyair (Arafah, Muzdalifah, Mina)', description: 'Transportasi eksekutif terkoordinasi selama Wukuf Arafah, Muzdalifah, dan hari Tasyrik.' },
        { day: 'Hari 16–21', title: 'Thawaf Ifadah, Istirahat & Kepulangan', description: 'Menyelesaikan Thawaf Ifadah, beristirahat nyaman, Thawaf Wada, lalu pulang.' }
      ]
    },
    'hajj-companion-35d': {
      name: 'Haji Pendampingan Terbimbing 35 Hari',
      badge: 'Sampel Haji Klasik',
      durationLabel: '35 Hari / 33 Malam',
      departureSchedule: 'Sampel: Mei 2027 (1448H)',
      hotelMakkah: 'Hotel Safa Residence ★4 (500m sampel)',
      hotelMadinah: 'Hotel Markaziyah Inn ★4 (250m sampel)',
      flight: 'Maskapai Haji Terjadwal Sampel (CGK – JED)',
      facilities: ['Pendampingan Penuh 35 Hari', 'Cek Kesehatan Berkala', 'Kajian Kelompok', 'Meja Mutawif 24/7'],
      overview:
        'Dirancang bagi jamaah yang menikmati masa tinggal spiritual 35 hari tanpa terburu-buru di Madinah dan Makkah dengan kajian rutin dan pendampingan penuh perhatian.',
      included: [
        'Penerbangan Haji terjadwal sampel & koordinasi visa',
        'Hotel bintang 4 di Madinah & Makkah dengan dukungan shuttle',
        'Makan lengkap tiga kali sehari & layanan hidrasi rutin',
        'Pemeriksaan kesehatan mingguan & meja layanan Mutawif'
      ],
      excluded: [
        'Biaya hadyu / dam',
        'Pengeluaran pribadi, laundry, dan wisata tambahan'
      ],
      departureInfo: {
        airport: 'Bandara Internasional Soekarno-Hatta (CGK) (Sampel)',
        airline: 'Maskapai Terjadwal Sampel',
        baggage: '30 kg bagasi + 7 kg kabin (Sampel)',
        groupSize: '45 jamaah per kloter (Sampel)',
        permitNote: 'Paket sampel fiktif untuk evaluasi UAT akademik.'
      },
      itinerary: [
        { day: 'Hari 1–9', title: 'Program Ibadah 8 Hari di Madinah', description: 'Kesempatan shalat berjamaah tanpa terburu-buru di Masjid Nabawi dan Ziarah sejarah.' },
        { day: 'Hari 10–18', title: 'Tiba di Makkah, Umrah & Kajian Pra-Arafah', description: 'Menunaikan Umrah Tamattu’ dan mengikuti halaqah persiapan fiqih Haji setiap hari.' },
        { day: 'Hari 19–24', title: 'Rangkaian Ibadah Masyair', description: 'Pelaksanaan terbimbing Tarwiyah, Arafah, Muzdalifah, dan Hari-Hari Tasyrik.' },
        { day: 'Hari 25–35', title: 'Ibadah Pasca-Haji di Makkah & Pulang', description: 'Sepekan terakhir yang damai di dekat Masjid al-Haram dilanjutkan Thawaf Wada dan pulang.' }
      ]
    }
  };

  const UI_TEXT = {
    en: {
      catUmrah: 'Umrah Sample',
      catHajj: 'Hajj Sample',
      daysUnit: 'Days',
      samplePerPax: 'Sample / pax',
      makkahLabel: 'Makkah:',
      madinahLabel: 'Madinah:',
      viewDetails: 'View Details',
      showingPrefix: 'Showing',
      samplePkgSingular: 'sample package',
      samplePkgPlural: 'sample packages',
      emptyTitle: 'No sample packages match your filters',
      emptyDesc: 'Try broadening your search keyword, duration, or budget range.',
      resetAll: 'Reset All Filters',
      quickSwitch: 'Quick Switch Sample Package (UAT):',
      overviewHeading: 'Package Overview',
      includedHeading: 'Included Facilities',
      excludedHeading: 'Excluded Facilities',
      itineraryHeading: 'Sample Itinerary',
      itinerarySub: 'Structured day-by-day spiritual flow designed for clarity and comfort (illustrative UAT schedule).',
      departureHeading: 'Departure Information',
      depDateLbl: 'Sample Departure Date:',
      depHubLbl: 'Departure Hub:',
      depFlightLbl: 'Flight Arrangement:',
      depBaggageLbl: 'Baggage Allowance:',
      depGroupLbl: 'Group Cohort:',
      depNoteLbl: 'Prototype Note:',
      fictionalBadge: 'Fictional Sample Package',
      indicativePax: 'Indicative / pax',
      lblDuration: 'Duration:',
      lblDeparture: 'Departure:',
      lblMakkahHotel: 'Makkah Hotel:',
      lblMadinahHotel: 'Madinah Hotel:',
      lblFlight: 'Flight:',
      waBtn: 'WhatsApp Consultation (0857-7388-7136)',
      formBtn: 'Submit Inquiry Form',
      backUmrah: 'Back to Umrah Packages',
      backHajj: 'Back to Hajj Packages',
      sidebarNote: 'WhatsApp Contact: 0857-7388-7136. Simulated package figures are for academic UAT only.'
    },
    id: {
      catUmrah: 'Sampel Umrah',
      catHajj: 'Sampel Haji',
      daysUnit: 'Hari',
      samplePerPax: 'Sampel / orang',
      makkahLabel: 'Makkah:',
      madinahLabel: 'Madinah:',
      viewDetails: 'Lihat Detail',
      showingPrefix: 'Menampilkan',
      samplePkgSingular: 'paket sampel',
      samplePkgPlural: 'paket sampel',
      emptyTitle: 'Tidak ada paket sampel yang sesuai filter',
      emptyDesc: 'Coba ubah kata kunci pencarian, durasi, atau rentang anggaran.',
      resetAll: 'Atur Ulang Semua Filter',
      quickSwitch: 'Ganti Cepat Paket Sampel (UAT):',
      overviewHeading: 'Ringkasan Paket',
      includedHeading: 'Fasilitas Termasuk',
      excludedHeading: 'Tidak Termasuk',
      itineraryHeading: 'Contoh Rencana Perjalanan',
      itinerarySub: 'Alur perjalanan spiritual harian yang tertata demi kejelasan dan kenyamanan (jadwal UAT ilustratif).',
      departureHeading: 'Informasi Keberangkatan',
      depDateLbl: 'Tanggal Berangkat Sampel:',
      depHubLbl: 'Bandara Keberangkatan:',
      depFlightLbl: 'Penerbangan:',
      depBaggageLbl: 'Ketentuan Bagasi:',
      depGroupLbl: 'Kapasitas Rombongan:',
      depNoteLbl: 'Catatan Prototipe:',
      fictionalBadge: 'Paket Sampel Fiktif',
      indicativePax: 'Estimasi / orang',
      lblDuration: 'Durasi:',
      lblDeparture: 'Keberangkatan:',
      lblMakkahHotel: 'Hotel Makkah:',
      lblMadinahHotel: 'Hotel Madinah:',
      lblFlight: 'Penerbangan:',
      waBtn: 'Konsultasi WhatsApp (0857-7388-7136)',
      formBtn: 'Kirim Formulir Konsultasi',
      backUmrah: 'Kembali ke Paket Umrah',
      backHajj: 'Kembali ke Paket Haji',
      sidebarNote: 'Kontak WhatsApp: 0857-7388-7136. Angka paket simulasi hanya untuk keperluan UAT akademik.'
    }
  };

  window.HARAMAIN_PACKAGES = HARAMAIN_PACKAGES;

  function getLang() {
    return window.HaramainI18n && typeof window.HaramainI18n.getLang === 'function'
      ? window.HaramainI18n.getLang()
      : 'en';
  }

  function localizePkg(pkg) {
    if (getLang() !== 'id') return pkg;
    const tr = ID_PACKAGE_TRANSLATIONS[pkg.id];
    if (!tr) return pkg;
    return {
      ...pkg,
      ...tr,
      departureInfo: { ...pkg.departureInfo, ...(tr.departureInfo || {}) }
    };
  }

  function createPackageCardHTML(rawPkg) {
    const t = UI_TEXT[getLang()] || UI_TEXT.en;
    const pkg = localizePkg(rawPkg);
    const categoryLabel = pkg.category === 'umrah' ? t.catUmrah : t.catHajj;
    const facilitiesHtml = pkg.facilities
      .slice(0, 3)
      .map((item) => `<span class="facility-chip">${item}</span>`)
      .join('');

    return `
      <article class="package-card">
        <div class="package-media">
          <img src="${pkg.image}" alt="${pkg.imageAlt}" loading="lazy" />
          <div class="package-media-badges">
            <span class="badge badge--gold">${pkg.badge}</span>
            <span class="badge badge--sage">${pkg.durationDays} ${t.daysUnit}</span>
          </div>
        </div>
        <div class="package-body">
          <span class="package-category">${categoryLabel}</span>
          <h3 class="package-title">${pkg.name}</h3>

          <div class="package-price-box">
            <span class="package-price">${pkg.priceDisplay}</span>
            <span class="package-price-note">${t.samplePerPax}</span>
          </div>

          <div class="package-meta">
            <div class="package-meta-item">
              <i data-lucide="calendar"></i>
              <span>${pkg.departureSchedule} &middot; ${pkg.durationLabel}</span>
            </div>
            <div class="package-meta-item">
              <i data-lucide="building-2"></i>
              <span><strong>${t.makkahLabel}</strong> ${pkg.hotelMakkah}</span>
            </div>
            <div class="package-meta-item">
              <i data-lucide="landmark"></i>
              <span><strong>${t.madinahLabel}</strong> ${pkg.hotelMadinah}</span>
            </div>
            <div class="package-meta-item">
              <i data-lucide="plane"></i>
              <span>${pkg.flight}</span>
            </div>
          </div>

          <div class="package-facilities">
            ${facilitiesHtml}
          </div>

          <div class="package-footer">
            <a href="package-detail.html?id=${encodeURIComponent(pkg.id)}" class="btn btn--primary btn--block">
              ${t.viewDetails}
              <i data-lucide="arrow-right"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderFeaturedPackages() {
    const umrahContainer = document.getElementById('featured-umrah-grid');
    const hajjContainer = document.getElementById('featured-hajj-grid');

    if (umrahContainer) {
      const umrahList = HARAMAIN_PACKAGES.filter((p) => p.category === 'umrah' && p.featured).slice(0, 3);
      umrahContainer.innerHTML = umrahList.map(createPackageCardHTML).join('');
    }

    if (hajjContainer) {
      const hajjList = HARAMAIN_PACKAGES.filter((p) => p.category === 'hajj').slice(0, 3);
      hajjContainer.innerHTML = hajjList.map(createPackageCardHTML).join('');
    }

    if (window.HaramainUI) window.HaramainUI.refreshIcons();
  }

  function initPackagesCatalog() {
    const grid = document.getElementById('packages-catalog-grid');
    if (!grid) return;

    const defaultCategory = grid.getAttribute('data-default-category') || 'all';
    const params = new URLSearchParams(window.location.search);
    const urlCategory = params.get('type');

    const categoryEl = document.getElementById('filter-category');
    const searchEl = document.getElementById('filter-search');
    const durationEl = document.getElementById('filter-duration');
    const budgetEl = document.getElementById('filter-budget');
    const sortEl = document.getElementById('filter-sort');
    const resetBtn = document.getElementById('filter-reset');
    const countEl = document.getElementById('results-count');
    const pills = document.querySelectorAll('[data-category-pill]');

    let activeCategory = urlCategory || defaultCategory;

    if (categoryEl) {
      categoryEl.value = activeCategory;
    }

    const syncPills = () => {
      pills.forEach((pill) => {
        const val = pill.getAttribute('data-category-pill');
        pill.classList.toggle('is-active', val === activeCategory);
      });
    };

    const applyFilters = () => {
      const t = UI_TEXT[getLang()] || UI_TEXT.en;
      const searchVal = (searchEl ? searchEl.value : '').trim().toLowerCase();
      const durationVal = durationEl ? durationEl.value : 'all';
      const budgetVal = budgetEl ? budgetEl.value : 'all';
      const sortVal = sortEl ? sortEl.value : 'recommended';

      let filtered = HARAMAIN_PACKAGES.filter((rawPkg) => {
        const pkg = localizePkg(rawPkg);
        if (activeCategory !== 'all' && pkg.category !== activeCategory) return false;

        if (searchVal) {
          const haystack = `${rawPkg.name} ${pkg.name} ${pkg.hotelMakkah} ${pkg.hotelMadinah} ${pkg.flight} ${pkg.facilities.join(' ')}`.toLowerCase();
          if (!haystack.includes(searchVal)) return false;
        }

        if (durationVal === 'short' && pkg.durationDays > 12) return false;
        if (durationVal === 'medium' && (pkg.durationDays < 13 || pkg.durationDays > 24)) return false;
        if (durationVal === 'long' && pkg.durationDays < 25) return false;

        if (budgetVal === 'under-40' && pkg.priceIdr >= 40000000) return false;
        if (budgetVal === '40-200' && (pkg.priceIdr < 40000000 || pkg.priceIdr > 200000000)) return false;
        if (budgetVal === 'over-200' && pkg.priceIdr <= 200000000) return false;

        return true;
      });

      if (sortVal === 'price-asc') {
        filtered = [...filtered].sort((a, b) => a.priceIdr - b.priceIdr);
      } else if (sortVal === 'price-desc') {
        filtered = [...filtered].sort((a, b) => b.priceIdr - a.priceIdr);
      } else if (sortVal === 'duration-asc') {
        filtered = [...filtered].sort((a, b) => a.durationDays - b.durationDays);
      }

      if (countEl) {
        const noun = filtered.length === 1 ? t.samplePkgSingular : t.samplePkgPlural;
        countEl.textContent = `${t.showingPrefix} ${filtered.length} ${noun}`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${t.emptyTitle}</h3>
            <p style="margin-bottom: 1.25rem;">${t.emptyDesc}</p>
            <button type="button" class="btn btn--primary" id="empty-reset-btn">${t.resetAll}</button>
          </div>
        `;
        const emptyReset = document.getElementById('empty-reset-btn');
        if (emptyReset) emptyReset.addEventListener('click', resetAll);
        return;
      }

      grid.innerHTML = filtered.map(createPackageCardHTML).join('');
      if (window.HaramainUI) window.HaramainUI.refreshIcons();
    };

    const resetAll = () => {
      activeCategory = defaultCategory;
      if (categoryEl) categoryEl.value = activeCategory;
      if (searchEl) searchEl.value = '';
      if (durationEl) durationEl.value = 'all';
      if (budgetEl) budgetEl.value = 'all';
      if (sortEl) sortEl.value = 'recommended';
      syncPills();
      applyFilters();
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        activeCategory = pill.getAttribute('data-category-pill');
        if (categoryEl) categoryEl.value = activeCategory;
        syncPills();
        applyFilters();
      });
    });

    if (categoryEl) {
      categoryEl.addEventListener('change', () => {
        activeCategory = categoryEl.value;
        syncPills();
        applyFilters();
      });
    }

    [searchEl, durationEl, budgetEl, sortEl].forEach((el) => {
      if (el) el.addEventListener(el === searchEl ? 'input' : 'change', applyFilters);
    });

    if (resetBtn) resetBtn.addEventListener('click', resetAll);

    window.addEventListener('haramain:langchange', applyFilters);

    syncPills();
    applyFilters();
  }

  function renderPackageDetail() {
    const detailRoot = document.getElementById('package-detail-root');
    if (!detailRoot) return;

    const t = UI_TEXT[getLang()] || UI_TEXT.en;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const rawPkg = HARAMAIN_PACKAGES.find((item) => item.id === id) || HARAMAIN_PACKAGES[0];
    const pkg = localizePkg(rawPkg);

    document.title = `${pkg.name} | HaramainTravel`;

    const breadcrumbName = document.getElementById('detail-breadcrumb-name');
    const titleEl = document.getElementById('detail-title');
    const subtitleEl = document.getElementById('detail-subtitle');
    const badgeEl = document.getElementById('detail-badge');

    if (breadcrumbName) breadcrumbName.textContent = pkg.name;
    if (titleEl) titleEl.textContent = pkg.name;
    if (subtitleEl) subtitleEl.textContent = pkg.overview;
    if (badgeEl) badgeEl.textContent = `${pkg.category === 'hajj' && getLang() === 'id' ? 'HAJI' : pkg.category.toUpperCase()} • ${pkg.badge}`;

    const switcherLinks = HARAMAIN_PACKAGES.map((item) => {
      const loc = localizePkg(item);
      const activeClass = item.id === pkg.id ? 'is-active' : '';
      return `<a href="package-detail.html?id=${encodeURIComponent(item.id)}" class="filter-pill ${activeClass}">${loc.name}</a>`;
    }).join('');

    const includedHtml = pkg.included
      .map((line) => `<li><i data-lucide="check-circle-2"></i><span>${line}</span></li>`)
      .join('');

    const excludedHtml = pkg.excluded
      .map((line) => `<li><i data-lucide="x-circle"></i><span>${line}</span></li>`)
      .join('');

    const itineraryHtml = pkg.itinerary
      .map(
        (step) => `
        <div class="itinerary-day">
          <div class="itinerary-day-header">
            <span class="itinerary-day-badge">${step.day}</span>
            <h4>${step.title}</h4>
          </div>
          <p>${step.description}</p>
        </div>
      `
      )
      .join('');

    detailRoot.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <p style="font-size: 0.82rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin-bottom: 0.5rem;">
          ${t.quickSwitch}
        </p>
        <div class="filter-pills" style="margin-bottom: 0;">${switcherLinks}</div>
      </div>

      <div class="detail-layout">
        <div>
          <div class="detail-hero-img">
            <img src="${pkg.image}" alt="${pkg.imageAlt}" />
          </div>

          <div class="detail-card">
            <h2>${t.overviewHeading}</h2>
            <p style="margin-bottom: 1rem;">${pkg.overview}</p>
            <div class="package-facilities" style="margin-bottom: 0;">
              ${pkg.facilities.map((f) => `<span class="facility-chip">${f}</span>`).join('')}
            </div>
          </div>

          <div class="grid grid-2" style="margin-bottom: 1.5rem;">
            <div class="detail-card" style="margin-bottom: 0;">
              <h3>${t.includedHeading}</h3>
              <ul class="check-list check-list--included">${includedHtml}</ul>
            </div>
            <div class="detail-card" style="margin-bottom: 0;">
              <h3>${t.excludedHeading}</h3>
              <ul class="check-list check-list--excluded">${excludedHtml}</ul>
            </div>
          </div>

          <div class="detail-card">
            <h2>${t.itineraryHeading}</h2>
            <p style="font-size: 0.9rem; margin-bottom: 1.15rem;">
              ${t.itinerarySub}
            </p>
            <div class="itinerary-list">${itineraryHtml}</div>
          </div>

          <div class="detail-card" style="margin-bottom: 0;">
            <h2>${t.departureHeading}</h2>
            <div class="package-meta" style="margin-bottom: 0;">
              <div class="package-meta-item">
                <i data-lucide="calendar"></i>
                <span><strong>${t.depDateLbl}</strong> ${pkg.departureSchedule} (${pkg.durationLabel})</span>
              </div>
              <div class="package-meta-item">
                <i data-lucide="map-pin"></i>
                <span><strong>${t.depHubLbl}</strong> ${pkg.departureInfo.airport}</span>
              </div>
              <div class="package-meta-item">
                <i data-lucide="plane"></i>
                <span><strong>${t.depFlightLbl}</strong> ${pkg.departureInfo.airline}</span>
              </div>
              <div class="package-meta-item">
                <i data-lucide="luggage"></i>
                <span><strong>${t.depBaggageLbl}</strong> ${pkg.departureInfo.baggage}</span>
              </div>
              <div class="package-meta-item">
                <i data-lucide="users"></i>
                <span><strong>${t.depGroupLbl}</strong> ${pkg.departureInfo.groupSize}</span>
              </div>
              <div class="package-meta-item">
                <i data-lucide="info"></i>
                <span><strong>${t.depNoteLbl}</strong> ${pkg.departureInfo.permitNote}</span>
              </div>
            </div>
          </div>
        </div>

        <aside class="detail-sidebar">
          <div class="detail-card">
            <span class="badge badge--demo" style="margin-bottom: 0.75rem;">${t.fictionalBadge}</span>
            <h2 style="font-size: 1.45rem; margin-bottom: 0.35rem;">${pkg.name}</h2>
            <div class="package-price-box" style="margin-block: 0.9rem 1.2rem;">
              <span class="package-price">${pkg.priceDisplay}</span>
              <span class="package-price-note">${t.indicativePax}</span>
            </div>

            <div class="package-meta" style="margin-bottom: 1.35rem;">
              <div class="package-meta-item">
                <i data-lucide="clock"></i>
                <span><strong>${t.lblDuration}</strong> ${pkg.durationLabel}</span>
              </div>
              <div class="package-meta-item">
                <i data-lucide="calendar"></i>
                <span><strong>${t.lblDeparture}</strong> ${pkg.departureSchedule}</span>
              </div>
              <div class="package-meta-item">
                <i data-lucide="building-2"></i>
                <span><strong>${t.lblMakkahHotel}</strong> ${pkg.hotelMakkah}</span>
              </div>
              <div class="package-meta-item">
                <i data-lucide="landmark"></i>
                <span><strong>${t.lblMadinahHotel}</strong> ${pkg.hotelMadinah}</span>
              </div>
              <div class="package-meta-item">
                <i data-lucide="plane"></i>
                <span><strong>${t.lblFlight}</strong> ${pkg.flight}</span>
              </div>
            </div>

            <div style="display: grid; gap: 0.75rem;">
              <button type="button" class="btn btn--primary btn--block" data-wa-demo data-package="${pkg.name}">
                <i data-lucide="message-circle"></i>
                ${t.waBtn}
              </button>
              <a href="contact.html?package=${encodeURIComponent(pkg.id)}" class="btn btn--outline btn--block">
                <i data-lucide="file-text"></i>
                ${t.formBtn}
              </a>
              <a href="${pkg.category === 'hajj' ? 'hajj-packages.html' : 'umrah-packages.html'}" class="btn btn--ghost btn--block">
                <i data-lucide="arrow-left"></i>
                ${pkg.category === 'hajj' ? t.backHajj : t.backUmrah}
              </a>
            </div>

            <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 1rem;">
              ${t.sidebarNote}
            </p>
          </div>
        </aside>
      </div>
    `;

    if (window.HaramainUI) {
      window.HaramainUI.refreshIcons();
      window.HaramainUI.bindWhatsAppButtons();
    }
  }

  function initPackageDetailPage() {
    if (!document.getElementById('package-detail-root')) return;
    window.addEventListener('haramain:langchange', renderPackageDetail);
    renderPackageDetail();
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('haramain:langchange', renderFeaturedPackages);
    renderFeaturedPackages();
    initPackagesCatalog();
    initPackageDetailPage();
  });
})();
