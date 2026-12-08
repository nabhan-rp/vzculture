import type {
  CulturalHeritageEntry,
  CulturalStudyArticle,
  CulturalStudyCategory,
  CulturePillar,
  Language,
  LanguageFamilySpec,
  ScriptSystemId,
  ScriptTransliterationResult,
  WorldRegionId,
} from './types';

// ============================================================================
// 1. Five Core Pillars & Global Regions Metadata
// ============================================================================

export const CULTURE_PILLARS: Array<{
  id: CulturePillar;
  labelId: string;
  labelEn: string;
  shortDescId: string;
  shortDescEn: string;
}> = [
  {
    id: 'history',
    labelId: 'Sejarah',
    labelEn: 'History',
    shortDescId: 'Jejak peradaban, jalur rempah maritim, prasasti, dan historiografi global.',
    shortDescEn: 'Civilizational milestones, maritime spice routes, inscriptions, and global historiography.',
  },
  {
    id: 'traditions',
    labelId: 'Tradisi',
    labelEn: 'Traditions',
    shortDescId: 'Kearifan ekologi adat, ritus komunitas, filosofi hidup, dan kebiasaan turun-temurun.',
    shortDescEn: 'Indigenous ecological wisdom, community rites, living philosophies, and ancestral customs.',
  },
  {
    id: 'arts',
    labelId: 'Seni',
    labelEn: 'Arts',
    shortDescId: 'Seni pertunjukan, instrumen musik tradisional, arsitektur, dan kriya tekstil.',
    shortDescEn: 'Performing arts, traditional musical instruments, architecture, and textile craftsmanship.',
  },
  {
    id: 'languages',
    labelId: 'Bahasa & Aksara',
    labelEn: 'Languages & Scripts',
    shortDescId: 'Paleografi aksara tradisional, naskah kuno, etimologi, dan keragaman bahasa.',
    shortDescEn: 'Traditional script palaeography, ancient manuscripts, etymology, and linguistic diversity.',
  },
  {
    id: 'heritage',
    labelId: 'Warisan Budaya',
    labelEn: 'Cultural Heritage',
    shortDescId: 'Cagar budaya dunia UNESCO, warisan takbenda, dan pelestarian lintas generasi.',
    shortDescEn: 'UNESCO World Heritage sites, intangible heritage, and intergenerational conservation.',
  },
];

export const WORLD_REGIONS: Array<{
  id: WorldRegionId;
  labelId: string;
  labelEn: string;
}> = [
  {
    id: 'nusantara_sea',
    labelId: 'Nusantara & Asia Tenggara',
    labelEn: 'Nusantara & Southeast Asia',
  },
  {
    id: 'east_asia',
    labelId: 'Asia Timur',
    labelEn: 'East Asia',
  },
  {
    id: 'mena_africa',
    labelId: 'Timur Tengah & Afrika',
    labelEn: 'Middle East & Africa',
  },
  {
    id: 'europe_med',
    labelId: 'Eropa & Mediterania',
    labelEn: 'Europe & Mediterranean',
  },
  {
    id: 'americas_oceania',
    labelId: 'Amerika & Oseania',
    labelEn: 'Americas & Oceania',
  },
];

// ============================================================================
// 2. Curated Global & Archipelago Cultural Heritage Atlas Catalog
// ============================================================================

export const CULTURAL_HERITAGE_CATALOG: CulturalHeritageEntry[] = [
  {
    id: 'borobudur-spice-route',
    accessionCode: 'VZC-2026-ID-01',
    pillar: 'history',
    region: 'nusantara_sea',
    countryOrOriginId: 'Jawa Tengah & Kepulauan Maluku, Indonesia',
    countryOrOriginEn: 'Central Java & Maluku Islands, Indonesia',
    eraOrCentury: 'Abad ke-8 – ke-16 M / 8th–16th Century CE',
    unescoStatus: 'world_heritage_site',
    unescoYear: 1991,
    titleId: 'Mandala Borobudur & Kosmopolitanisme Jalur Rempah Nusantara',
    titleEn: 'Borobudur Mandala & Nusantara Maritime Spice Route Cosmopolitanism',
    subtitleId: 'Relief kapal bercadik Samudraraksa dan jaringan pelayaran lintas samudra',
    subtitleEn: 'Samudraraksa outrigger ship reliefs and trans-oceanic maritime networks',
    summaryId:
      'Relief Candi Borobudur mengabadikan sebelas panel kapal bercadik Nusantara yang menghubungkan kepulauan penghasil cengkih dan pala dengan Samudra Hindia jauh sebelum era kolonial.',
    summaryEn:
      'Borobudur Temple reliefs preserve eleven panels of Nusantara outrigger vessels that linked clove and nutmeg islands across the Indian Ocean long before the colonial era.',
    curatorialEssayId: [
      'Di dinding batu andesit Candi Borobudur yang dibangun pada abad ke-8 hingga ke-9 Masehi, terpahat relief kapal kayu bercadik ganda yang kini dikenal sebagai kapal Samudraraksa. Relief tersebut bukan sekadar ornamen religius, melainkan bukti arkeologis bahwa pelaut Nusantara telah menguasai navigasi angin muson lintas Samudra Hindia hingga pesisir Afrika Timur dan Madagaskar.',
      'Jalur Rempah Nusantara membentuk ruang perjumpaan intelektual, bahasa, dan estetika yang cair. Pelabuhan-pelabuhan seperti Sriwijaya, Ternate, Tidore, Banda, Banten, dan Makassar menjadi simpul pertukaran komoditas cengkih, pala, kapur barus, sekaligus naskah keilmuan dan seni arsitektur.',
    ],
    curatorialEssayEn: [
      'Carved into the andesite stone walls of 8th–9th century Borobudur Temple are reliefs of double-outrigger wooden vessels known today as the Samudraraksa ships. These carvings stand as archaeological testimony that Nusantara mariners mastered monsoon navigation across the Indian Ocean to East Africa and Madagascar.',
      'The Nusantara Spice Route fostered a fluid crossroads of intellect, language, and aesthetics. Ports from Srivijaya, Ternate, Tidore, and Banda to Banten and Makassar served as vibrant nodes exchanging cloves, nutmeg, camphor, manuscripts, and architectural knowledge.',
    ],
    keyElementsId: [
      '2.672 panel relief naratif dan 504 arca Buddha berstruktur kosmologi tiga ranah (Kamadhatu, Rupadhatu, Arupadhatu)',
      'Teknologi lambung ikat-pasak dan cadik keseimbangan maritim Austronesia',
      'Sistem drainase batu tersembunyi (jaladwara) dan rekayasa sambungan batu tanpa perekat semen',
    ],
    keyElementsEn: [
      '2,672 narrative relief panels and 504 structures arranged across three cosmological realms (Kamadhatu, Rupadhatu, Arupadhatu)',
      'Austronesian lashed-lug hull technology and balancing outrigger marine engineering',
      'Concealed stone water drainage (jaladwara) and mortarless interlocking stone masonry',
    ],
    coordinates: {
      lat: -7.6079,
      lon: 110.2038,
      placeLabel: 'Magelang, Jawa Tengah (7.6079° S, 110.2038° E)',
    },
  },
  {
    id: 'subak-tri-hita-karana',
    accessionCode: 'VZC-2026-ID-02',
    pillar: 'traditions',
    region: 'nusantara_sea',
    countryOrOriginId: 'Bali, Indonesia',
    countryOrOriginEn: 'Bali, Indonesia',
    eraOrCentury: 'Sejak Abad ke-9 M / Since 9th Century CE',
    unescoStatus: 'world_heritage_site',
    unescoYear: 2012,
    titleId: 'Lanskap Kultur Subak & Etika Ekologi Tri Hita Karana',
    titleEn: 'Subak Cultural Landscape & Tri Hita Karana Ecological Ethics',
    subtitleId: 'Tata kelola air kooperatif demokratis berbasis pura air dan keseimbangan ekosistem',
    subtitleEn: 'Democratic cooperative water governance anchored in water temples and ecological balance',
    summaryId:
      'Sistem irigasi tradisional Subak di Bali mengintegrasikan hidrologi pertanian terasering, musyawarah petani yang setara, serta filosofi Tri Hita Karana tanpa pestisida sintetis.',
    summaryEn:
      'Bali’s traditional Subak irrigation network integrates terraced hydrology, egalitarian farmer assemblies, and the Tri Hita Karana philosophy without synthetic pesticides.',
    curatorialEssayId: [
      'Prasasti Sukawana (882 M) dan Prasasti Klungkung (1072 M) mencatat keberadaan istilah "kasuwakan", yang merujuk pada organisasi pengelolaan air persawahan secara kolektif di Bali. Berbeda dari sistem irigasi feodal terpusat, Subak dikelola secara otonom dan demokratis melalui musyawarah krama subak.',
      'Inti dari tradisi ini adalah filosofi Tri Hita Karana: keselarasan antara manusia dengan Tuhan (Parahyangan), manusia dengan sesama warga (Pawongan), serta manusia dengan alam lingkungan (Palemahan). Sinkronisasi jadwal tanam dan pembagian debit air dari Pura Ulun Danu Batur terbukti secara ilmiah menekan hama secara alami sekaligus menjaga kesuburan tanah vulkanik selama lebih dari seribu tahun.',
    ],
    curatorialEssayEn: [
      'The Sukawana Inscription (882 CE) and Klungkung Inscription (1072 CE) document the term "kasuwakan," referring to collective rice-terrace water associations in Bali. Unlike centralized feudal irrigation, Subak operates autonomously and democratically through farmer assemblies (krama subak).',
      'At its core lies the Tri Hita Karana philosophy: harmony between humanity and the divine (Parahyangan), among fellow community members (Pawongan), and with the natural environment (Palemahan). Synchronized planting schedules coordinated through water temples naturally suppress pests while preserving volcanic soil fertility across a millennium.',
    ],
    keyElementsId: [
      'Pembagian air adil menggunakan bangunan bagi kayu/batu bertakik (tektek)',
      'Hukum adat tertulis (Awig-Awig Subak) yang disepakati bersama oleh seluruh petani anggota',
      'Siklus pengendalian hama biologis melalui jadwal bero dan genangan air serempak',
    ],
    keyElementsEn: [
      'Equitable water allocation using calibrated notched weirs (tektek)',
      'Codified customary bylaws (Awig-Awig Subak) ratified collectively by member farmers',
      'Biological pest control cycles achieved through synchronized fallow and flooding intervals',
    ],
    coordinates: {
      lat: -8.3685,
      lon: 115.1319,
      placeLabel: 'Jatiluwih & Batur, Bali (8.3685° S, 115.1319° E)',
    },
  },
  {
    id: 'wayang-gamelan-poetics',
    accessionCode: 'VZC-2026-ID-03',
    pillar: 'arts',
    region: 'nusantara_sea',
    countryOrOriginId: 'Jawa, Bali, Sunda & Lombok, Indonesia',
    countryOrOriginEn: 'Java, Bali, Sunda & Lombok, Indonesia',
    eraOrCentury: 'Sejak Abad ke-9 M (Prasasti Balitung 907 M)',
    unescoStatus: 'intangible_heritage',
    unescoYear: 2003,
    titleId: 'Dramaturgi Wayang, Akustik Gamelan & Kosmologi Bayangan',
    titleEn: 'Wayang Dramaturgy, Gamelan Acoustics & Shadow Cosmology',
    subtitleId: 'Sintesis sastra lisan, seni tatah kulit, dan sistem laras Slendro-Pelog',
    subtitleEn: 'Synthesis of oral literature, leather filigree carving, and Slendro-Pelog tuning systems',
    summaryId:
      'Pertunjukan Wayang dan ansambel Gamelan memadukan filsafat etika, improvisasi sastra sang dalang, serta mikrotonalitas akustik perunggu yang diakui UNESCO sebagai Warisan Budaya Takbenda.',
    summaryEn:
      'Wayang theatre and Gamelan ensembles unite ethical philosophy, a puppeteer’s literary improvisation, and bronze microtonal acoustics recognized by UNESCO as Intangible Cultural Heritage.',
    curatorialEssayId: [
      'Prasasti Mantyasih yang dikeluarkan oleh Raja Dyah Balitung pada tahun 907 Masehi memuat kalimat "si Galigi mawayang buat Hyang", menandai dokumentasi tertulis tertua pertunjukan wayang di Nusantara. Layar kelir putih melambangkan semesta yang terbentang, lampu blencong memancarkan cahaya kehidupan, dan bayangan wayang mencerminkan dinamika batin manusia.',
      'Pengiring utamanya, ansambel Gamelan, menggunakan sistem laras non-diatonis Slendro (5 nada) dan Pelog (7 nada) dengan struktur musikal kolotomik (siklus gongan). Setiap perangkat gamelan memiliki karakter frekuensi ombak (detuning halus) yang unik, menciptakan ruang kontemplasi kolektif sekaligus dialog sosial melalui adegan gara-gara.',
    ],
    curatorialEssayEn: [
      'The Mantyasih Inscription issued by King Dyah Balitung in 907 CE records the phrase "si Galigi mawayang buat Hyang," marking the earliest written attestation of wayang performance in the archipelago. The stretched white screen symbolizes the cosmos, the oil lamp radiates life, and the cast shadows mirror human moral tension.',
      'Its companion Gamelan ensemble employs non-diatonic Slendro (pentatonic) and Pelog (heptatonic) tuning scales structured around cyclical colotomic gong intervals. Each gamelan set carries a distinct acoustic shimmer (ombak), creating both collective contemplation and lively civic satire during comic intermezzi.',
    ],
    keyElementsId: [
      'Teknik tatah sungging (ukir kulit kerbau halus dan pewarnaan gradasi berlapis)',
      'Struktur musikal kolotomik Gamelan (gong ageng, kenong, kempul, bonang, gendèr)',
      'Sastra lisan sulukan (tembang suasana) dan lakon carangan (adaptasi reflektif kontekstual)',
    ],
    keyElementsEn: [
      'Tatah sungging craft (intricate water-buffalo parchment perforation and layered polychrome painting)',
      'Colotomic Gamelan architecture (gong ageng, kenong, kempul, bonang, gender metallophones)',
      'Oral sulukan mood chants and carangan branch narratives reflecting contemporary ethics',
    ],
    coordinates: {
      lat: -7.5755,
      lon: 110.8243,
      placeLabel: 'Surakarta & Yogyakarta (7.5755° S, 110.8243° E)',
    },
  },
  {
    id: 'la-galigo-lontara',
    accessionCode: 'VZC-2026-ID-04',
    pillar: 'languages',
    region: 'nusantara_sea',
    countryOrOriginId: 'Sulawesi Selatan, Indonesia',
    countryOrOriginEn: 'South Sulawesi, Indonesia',
    eraOrCentury: 'Abad ke-14 – ke-19 M / 14th–19th Century CE',
    unescoStatus: 'memory_of_the_world',
    unescoYear: 2011,
    titleId: 'Epos Sureq Galigo & Paleografi Aksara Lontara Bugis-Makassar',
    titleEn: 'Sureq Galigo Epic & Bugis-Makassar Lontara Script Palaeography',
    subtitleId: 'Karya sastra terpanjang dunia dalam metrum pentasilabik Bahasa Bugis Kuno',
    subtitleEn: 'One of the world’s longest literary epics composed in Old Bugis pentasyllabic meter',
    summaryId:
      'Naskah Sureq Galigo terdiri atas lebih dari 300.000 baris puisi bersuku kata lima yang ditulis dengan aksara Lontara berbasis geometri sulapa eppa (empat unsur semesta).',
    summaryEn:
      'The Sureq Galigo manuscript corpus spans over 300,000 five-syllable poetic lines written in Lontara script rooted in the sulapa eppa (four cosmic elements) geometry.',
    curatorialEssayId: [
      'Sureq Galigo (atau I La Galigo) merupakan ensiklopedia puitik masyarakat Bugis yang merangkai kisah penciptaan dunia, pelayaran Sawerigading melintasi nusantara, hingga tatanan hukum adat dan kosmologi agraris-maritim. Dengan panjang sekitar 6.000 halaman folio (lebih dari 300.000 baris), naskah ini melampaui jumlah baris Mahabharata maupun Homerus.',
      'Aksara Lontara yang digunakan untuk menyalin epos ini merupakan sistem tulisan abugida turunan Brahmi yang beradaptasi dengan media daun lontar. Bentuk visual huruf Lontara yang bersudut tegas merepresentasikan konsep filosofis "Sulapa Eppa Walasuji"—empat sisi belah ketupat yang melambangkan tanah, air, api, dan angin serta keseimbangan karakter manusia.',
    ],
    curatorialEssayEn: [
      'Sureq Galigo (I La Galigo) stands as a poetic encyclopedia of Bugis civilization, weaving together cosmogony, the maritime voyages of Sawerigading, customary law, and agrarian-nautical wisdom. Extending across roughly 6,000 folio pages (over 300,000 lines), the corpus exceeds the line count of both the Mahabharata and Homeric epics.',
      'The Lontara script used to transcribe the epic is a Brahmic-derived abugida tailored to palm-leaf inscription. Its crisp angular strokes embody the philosophical principle of "Sulapa Eppa Walasuji"—the four-sided lozenge representing earth, water, fire, and wind alongside balanced human virtue.',
    ],
    keyElementsId: [
      '23 aksara dasar Lontara (ka, ga, nga, ngka, pa, ba, ma, mpa...) dengan tanda diakritik vokal (anrong lontaraq)',
      'Metrum puisi ketat 5 suku kata (atau 4–5 segmen ritmis) dalam bahasa Bugis sastra tinggi',
      'Konservasi manuskrip di Museum La Galigo Makassar dan Perpustakaan Universitas Leiden',
    ],
    keyElementsEn: [
      '23 base Lontara consonant glyphs with vowel diacritic markers (anrong lontaraq)',
      'Strict pentasyllabic poetic meter composed in elevated literary Old Bugis',
      'Manuscript preservation across the La Galigo Museum in Makassar and Leiden University Library',
    ],
    coordinates: {
      lat: -5.1342,
      lon: 119.4051,
      placeLabel: 'Makassar & Luwu, Sulawesi Selatan (5.1342° S, 119.4051° E)',
    },
  },
  {
    id: 'batik-tenun-ikat-philosophy',
    accessionCode: 'VZC-2026-ID-05',
    pillar: 'heritage',
    region: 'nusantara_sea',
    countryOrOriginId: 'Jawa, Sumatera, Nusa Tenggara & Kalimantan, Indonesia',
    countryOrOriginEn: 'Java, Sumatra, Nusa Tenggara & Kalimantan, Indonesia',
    eraOrCentury: 'Abad ke-12 M – Sekarang / 12th Century CE – Present',
    unescoStatus: 'intangible_heritage',
    unescoYear: 2009,
    titleId: 'Semiotika Batik Tulis & Geometri Tenun Ikat Nusantara',
    titleEn: 'Hand-Drawn Batik Semiotics & Archipelago Ikat Weaving Geometry',
    subtitleId: 'Kriya rintang warna malam lebah, pewarna nabati tarum-soga, dan filosofi siklus hidup',
    subtitleEn: 'Beeswax resist dyeing, natural indigo-soga botanical pigments, and life-cycle symbolism',
    summaryId:
      'Setiap motif Batik Tulis dan Tenun Ikat Nusantara menyimpan kode filosofis siklus kehidupan manusia, doa keselamatan, serta pengetahuan kimia pewarnaan nabati berkelanjutan.',
    summaryEn:
      'Every Nusantara hand-drawn Batik and Ikat textile motif encodes philosophical life-cycle milestones, blessings of protection, and sustainable botanical dye chemistry.',
    curatorialEssayId: [
      'Batik tulis bukan sekadar ragam hias permukaan kain, melainkan bahasa visual yang menemani manusia sejak dalam kandungan (upacara mitoni), pernikahan (motif Sido Asih dan Truntum), hingga kepergian (motif Slobog). Proses membatik dengan canting tembaga dan malam (lilin lebah) melatih kesabaran meditatif ("mbatik manah" — melukis hati).',
      'Di kawasan timur Nusantara—mulai dari Sumba, Flores, Timor, hingga Bali (Tenun Gringsing Desa Tenganan)—teknik ikat lungsi dan ikat pakan menuntut perhitungan matematis yang presisi sebelum benang ditenun. Pewarna biru dari fermentasi daun tarum (Indigofera) dan merah mengkudu (Morinda citrifolia) mencerminkan etika produksi yang ramah ekologis.',
    ],
    curatorialEssayEn: [
      'Hand-drawn batik is far more than surface ornament; it is a visual language accompanying human life from prenatal rites (mitoni) and marriage (Sido Asih and Truntum motifs) to remembrance (Slobog). Applying molten beeswax through a copper canting spout cultivates meditative patience ("mbatik manah" — drawing from the heart).',
      'Across eastern Nusantara—from Sumba, Flores, and Timor to Bali’s double-ikat Gringsing textiles in Tenganan—warp and weft resist-dyeing requires exact mathematical planning prior to weaving. Fermented indigo (Indigofera) blues and morinda root (Morinda citrifolia) reds exemplify ecologically regenerative craft.',
    ],
    keyElementsId: [
      'Teknik rintang warna menggunakan canting tulis, malam lebah, dan celup berulang (mbabar)',
      'Geometri fraktal pada motif Kawung, Parang, Mega Mendung, dan Tenun Ikat Ganda Gringsing',
      'Ekstraksi pigmen alami: daun tom/tarum (biru), kulit kayu tingi & tegeran (cokelat soga), akar mengkudu (merah)',
    ],
    keyElementsEn: [
      'Wax-resist dyeing using copper canting pens, beeswax resin, and multi-stage immersion baths (mbabar)',
      'Fractal geometry across Kawung, Parang, Mega Mendung, and double-ikat Gringsing patterns',
      'Botanical pigment chemistry: fermented Indigofera (blue), soga bark (warm brown), and Morinda root (crimson)',
    ],
    coordinates: {
      lat: -6.8898,
      lon: 109.6746,
      placeLabel: 'Pekalongan, Yogyakarta & Sumba Timur (6.8898° S, 109.6746° E)',
    },
  },
  {
    id: 'kyoto-chanoyu-wabi-sabi',
    accessionCode: 'VZC-2026-JP-06',
    pillar: 'traditions',
    region: 'east_asia',
    countryOrOriginId: 'Kyoto & Uji, Jepang',
    countryOrOriginEn: 'Kyoto & Uji, Japan',
    eraOrCentury: 'Abad ke-15 – ke-16 M (Periode Muromachi)',
    unescoStatus: 'intangible_heritage',
    unescoYear: 2013,
    titleId: 'Estetika Wabi-Sabi, Tradisi Chanoyu & Lanskap Budaya Kyoto',
    titleEn: 'Wabi-Sabi Aesthetics, Chanoyu Tea Tradition & Kyoto Cultural Landscape',
    subtitleId: 'Filosofi Ichi-go Ichi-e (satu pertemuan, satu kesempatan) dan arsitektur ruang teh Sukiya',
    subtitleEn: 'Ichi-go Ichi-e philosophy (one encounter, one moment) and Sukiya teahouse architecture',
    summaryId:
      'Tradisi upacara teh Chanoyu dan budaya kuliner Washoku di Jepang mengajarkan kesadaran penuh atas musim, kesederhanaan asimetris, serta penghormatan setara antar tamu.',
    summaryEn:
      'Japan’s Chanoyu tea synthesis and Washoku culinary heritage cultivate seasonal mindfulness, asymmetrical simplicity, and egalitarian hospitality.',
    curatorialEssayId: [
      'Diperhalus oleh Sen no Rikyu pada abad ke-16, tradisi Chanoyu (Chado — Jalan Teh) mengubah ruang minum teh bangsawan yang mewah menjadi pondok kayu dan tanah liat sederhana (soan). Pintu masuk ruang teh yang rendah (nijiriguchi) mengharuskan setiap tamu—termasuk samurai yang wajib meletakkan pedangnya di luar—menunduk masuk dalam kesetaraan penuh.',
      'Estetika Wabi-Sabi menemukan keindahan dalam ketidaksempurnaan alami, jejak waktu (patina), dan kefanaan musim. Prinsip "Ichi-go Ichi-e" mengingatkan bahwa setiap perjumpaan manusia tidak akan pernah terulang persis sama, sehingga tuan rumah dan tamu hadir dengan ketulusan serta perhatian utuh.',
    ],
    curatorialEssayEn: [
      'Refined by Sen no Rikyu in the 16th century, Chanoyu (Chado — The Way of Tea) transformed opulent aristocratic tea parlors into rustic timber-and-clay hermitage huts (soan). The low crawl-in entrance (nijiriguchi) required every guest—including samurai who left their swords outside—to bow and enter as equals.',
      'Wabi-Sabi aesthetics celebrate organic imperfection, the patina of time, and seasonal impermanence. The principle of "Ichi-go Ichi-e" reminds participants that every human gathering happens only once in a lifetime, inviting complete sincerity and presence.',
    ],
    keyElementsId: [
      'Empat prinsip etika Chado: Wa (Harmoni), Kei (Hormat), Sei (Kemurnian), dan Jaku (Ketenangan)',
      'Keramik mangkuk teh Raku buatan tangan dan kaligrafi gulungan tokonoma sesuai musim',
      'Warisan budaya kuliner Washoku berbasis keseimbangan lima warna dan lima rasa alami',
    ],
    keyElementsEn: [
      'Four Chado ethical pillars: Wa (Harmony), Kei (Respect), Sei (Purity), and Jaku (Tranquility)',
      'Hand-formed Raku tea bowls and seasonal tokonoma alcove calligraphy scrolls',
      'Washoku culinary heritage balancing five seasonal colors and five natural flavor profiles',
    ],
    coordinates: {
      lat: 35.0116,
      lon: 135.7681,
      placeLabel: 'Kyoto, Jepang (35.0116° N, 135.7681° E)',
    },
  },
  {
    id: 'house-of-wisdom-calligraphy',
    accessionCode: 'VZC-2026-MENA-07',
    pillar: 'history',
    region: 'mena_africa',
    countryOrOriginId: 'Baghdad, Kairo, Fez & Cordoba',
    countryOrOriginEn: 'Baghdad, Cairo, Fez & Cordoba',
    eraOrCentury: 'Abad ke-8 – ke-14 M / 8th–14th Century CE',
    unescoStatus: 'intangible_heritage',
    unescoYear: 2021,
    titleId: 'Gerakan Penerjemahan Lintas Peradaban, Astrolab & Seni Kaligrafi',
    titleEn: 'Cross-Civilizational Translation Movement, Astrolabes & Calligraphy',
    subtitleId: 'Transmisi naskah filsafat, optika, astronomi maritim, dan proporsi geometris khat',
    subtitleEn: 'Transmission of philosophical, optical, and astronomical manuscripts and geometric script proportions',
    summaryId:
      'Jaringan perpustakaan dari Baghdad hingga Al-Qarawiyyin Fez dan Cordoba merawat naskah Yunani, Sanskerta, Persia, dan Arab serta melahirkan metode eksperimental ilmiah modern.',
    summaryEn:
      'Library networks from Baghdad to Al-Qarawiyyin in Fez and Cordoba preserved Greek, Sanskrit, Persian, and Arabic texts while pioneering experimental scientific methods.',
    curatorialEssayId: [
      'Antara abad ke-8 hingga ke-13 M, pusat-pusat keilmuan seperti Baitul Hikmah di Baghdad, Universitas Al-Qarawiyyin di Fez (didirikan oleh Fatima al-Fihri pada 859 M), dan perpustakaan Cordoba mengumpulkan sarjana lintas latar budaya dan keyakinan. Mereka menerjemahkan, menguji ulang, dan mengembangkan karya matematika, kedokteran, optika (Ibn al-Haytham), hingga kartografi (Al-Idrisi).',
      'Seiring berkembangnya tradisi perbukuan dengan teknologi kertas dari Samarkand, seni kaligrafi Arab dirumuskan secara matematis oleh Ibn Muqlah melalui sistem proporsi titik belah ketupat (al-khatt al-mansub) untuk gaya Kufi, Naskh, Thuluth, dan Maghribi—yang pada tahun 2021 ditetapkan UNESCO sebagai Warisan Budaya Takbenda.',
    ],
    curatorialEssayEn: [
      'Between the 8th and 13th centuries CE, learning centers including Baghdad’s House of Wisdom, Al-Qarawiyyin in Fez (founded by Fatima al-Fihri in 859 CE), and Cordoba’s libraries convened scholars across diverse faiths and languages. They translated, tested, and expanded treatises on algebra, medicine, optics (Ibn al-Haytham), and cartography (Al-Idrisi).',
      'Alongside paper-making technology transmitted via Samarkand, Arabic calligraphy was mathematically codified by Ibn Muqlah using rhombic dot proportions (al-khatt al-mansub) across Kufic, Naskh, Thuluth, and Maghribi styles—inscribed by UNESCO as Intangible Cultural Heritage in 2021.',
    ],
    keyElementsId: [
      'Teori proporsi kaligrafi al-khatt al-mansub berbasis ukuran pena buluh (qalam) dan titik geometris',
      'Instrumen astronomi astrolab kuningan untuk penentuan koordinat lintang dan waktu pelayaran',
      'Tradisi anotasi margin (hashiyah) dan kolofon verifikasi penyalinan naskah ilmiah',
    ],
    keyElementsEn: [
      'Proportional calligraphy theory (al-khatt al-mansub) calibrated to reed pen (qalam) nib width and rhombic dots',
      'Brass astrolabe astronomical instruments calculating latitude coordinates and celestial navigation',
      'Scholarly marginalia (hashiyah) and colophon transmission verification protocols',
    ],
    coordinates: {
      lat: 34.0647,
      lon: -4.9735,
      placeLabel: 'Fez & Baghdad (34.0647° N, 4.9735° W)',
    },
  },
  {
    id: 'mediterranean-theatre-renaissance',
    accessionCode: 'VZC-2026-EU-08',
    pillar: 'arts',
    region: 'europe_med',
    countryOrOriginId: 'Athena, Epidaurus & Florence, Eropa-Mediterania',
    countryOrOriginEn: 'Athens, Epidaurus & Florence, Europe-Mediterranean',
    eraOrCentury: 'Abad ke-5 SM – Abad ke-16 M / 5th Century BCE – 16th Century CE',
    unescoStatus: 'world_heritage_site',
    unescoYear: 1988,
    titleId: 'Akustik Teater Epidaurus, Agora Sipil & Humanisme Renaisans',
    titleEn: 'Epidaurus Theatre Acoustics, Civic Agora & Renaissance Humanism',
    subtitleId: 'Arsitektur amfiteater batu kapur akustik dan kebangkitan studi humaniora',
    subtitleEn: 'Acoustic limestone amphitheatre engineering and the revival of studia humanitatis',
    summaryId:
      'Teater terbuka Epidaurus di Yunani memadukan geometri akustik batu kapur dengan fungsi teater sebagai ruang refleksi etika publik warga kota.',
    summaryEn:
      'The open-air theatre of Epidaurus in Greece unites limestone acoustic geometry with drama’s civic role as a public forum for ethical reflection.',
    curatorialEssayId: [
      'Dirancang oleh Polykleitos Muda pada abad ke-4 SM, Teater Epidaurus memiliki 55 baris tempat duduk batu kapur berundak yang mampu menampung 14.000 penonton. Penelitian akustik modern membuktikan bahwa profil berpori dan kemiringan undakan batu kapur tersebut bekerja sebagai penyaring frekuensi rendah alami, meredam derau angin sehingga bisikan aktor di panggung orkestra terdengar jernih hingga baris paling atas.',
      'Di kawasan Mediterania, panggung drama dan ruang Agora menjadi wahana pendidikan kewargaan: tempat masyarakat mempertanyakan dilema keadilan, hukum, dan empati kemanusiaan. Tradisi dialog kritis ini kemudian menghidupkan kembali kurikulum studia humanitatis (tata bahasa, retorika, sejarah, puisi, dan filsafat moral) pada era Renaisans.',
    ],
    curatorialEssayEn: [
      'Designed by Polykleitos the Younger in the 4th century BCE, the Theatre of Epidaurus features 55 tiered limestone seating rows accommodating 14,000 spectators. Modern acoustic research demonstrates that the corrugated limestone geometry acts as a natural low-frequency filter, suppressing wind murmur so an unamplified voice on the orchestra floor carries clearly to the highest tier.',
      'Across the Mediterranean, civic theatre and the Agora functioned as laboratories of public education where citizens examined justice, law, and human empathy—later inspiring the Renaissance studia humanitatis curriculum (grammar, rhetoric, history, poetry, and moral philosophy).',
    ],
    keyElementsId: [
      'Geometri akustik undakan batu kapur yang meredam frekuensi derau di bawah 500 Hz',
      'Kurikulum humaniora klasik: tata bahasa, retorika, puisi, sejarah, dan filsafat etika',
      'Konservasi arsip naskah cetak awal (incunabula) di perpustakaan publik Eropa',
    ],
    keyElementsEn: [
      'Tiered limestone acoustic geometry filtering ambient background noise below 500 Hz',
      'Classical humanities curriculum uniting grammar, rhetoric, poetics, history, and moral philosophy',
      'Archival preservation of early printed incunabula across European public libraries',
    ],
    coordinates: {
      lat: 37.5961,
      lon: 23.0794,
      placeLabel: 'Epidaurus & Florence (37.5961° N, 23.0794° E)',
    },
  },
  {
    id: 'qhapaq-nan-quipu-andes',
    accessionCode: 'VZC-2026-AM-09',
    pillar: 'heritage',
    region: 'americas_oceania',
    countryOrOriginId: 'Pegunungan Andes (Peru, Bolivia, Ekuador, Chile) & Pasifik',
    countryOrOriginEn: 'Andes Mountains (Peru, Bolivia, Ecuador, Chile) & Pacific',
    eraOrCentury: 'Abad ke-13 – ke-16 M / 13th–16th Century CE',
    unescoStatus: 'world_heritage_site',
    unescoYear: 2014,
    titleId: 'Jaringan Jalan Raya Andes Qhapaq Ñan & Semiotika Simpul Quipu',
    titleEn: 'Qhapaq Ñan Andean Road System & Quipu Knotted-Cord Semiotics',
    subtitleId: 'Rekayasa jembatan gantung serat rumput Q’eswachaka dan pencatatan desimal tiga dimensi',
    subtitleEn: 'Q’eswachaka woven-grass suspension bridges and three-dimensional decimal recording',
    summaryId:
      'Jaringan jalan pegunungan Qhapaq Ñan sepanjang 30.000 km menghubungkan komunitas Andes dengan sistem pencatatan informasi berbasis simpul tali kapas dan wol alpaka (Quipu).',
    summaryEn:
      'The 30,000-kilometer Qhapaq Ñan mountain road network connected Andean communities using a three-dimensional knotted cotton and alpaca-wool information system (Quipu).',
    curatorialEssayId: [
      'Membentang lebih dari 30.000 kilometer melewati puncak pegunungan Andes setinggi 5.000 meter hingga lembah pesisir Pasifik, Qhapaq Ñan merupakan pencapaian infrastruktur komunal yang dibangun selama berabad-abad oleh masyarakat adat Andes. Hingga hari ini, komunitas Quechua di Huinchiri masih merajut ulang jembatan gantung rumput Q’eswachaka setiap tahun melalui gotong royong minka.',
      'Untuk mengelola sensus penduduk, cadangan pangan lumbung (qullqa), dan kalender astronomi tanpa aksara tinta di atas kertas, para ahli arsip (khipukamayuq) menggunakan Quipu: perangkat tali pintal tiga dimensi di mana posisi, jenis simpul, arah pilinan, dan warna serat merekam angka sistem desimal sekaligus narasi sejarah.',
    ],
    curatorialEssayEn: [
      'Spanning over 30,000 kilometers across 5,000-meter Andean passes down to Pacific coastal valleys, Qhapaq Ñan represents a monumental communal infrastructure built over centuries by Indigenous Andean peoples. Today, Quechua communities in Huinchiri still hand-reweave the Q’eswachaka grass suspension bridge annually through collective minka labor.',
      'To administer census records, communal granaries (qullqa), and astronomical calendars without ink-on-paper script, master archivists (khipukamayuq) engineered the Quipu: a three-dimensional tactile cord system where knot topology, ply direction, spacing, and fiber color encoded base-10 numerical data and historical chronicles.',
    ],
    keyElementsId: [
      'Sistem kode simpul desimal Quipu (simpul tunggal, simpul panjang, dan simpul angka delapan)',
      'Tradisi gotong royong tahunan perajutan jembatan serat rumput q’oya (Q’eswachaka)',
      'Pertanian terasering mikro-iklim (andenes) untuk konservasi keanekaragaman genetik kentang dan quinoa',
    ],
    keyElementsEn: [
      'Base-10 Quipu knot taxonomy (single overhand knots, long-turn knots, and figure-eight knots)',
      'Annual communal reweaving of the Q’eswachaka woven-grass suspension bridge',
      'Micro-climatic agricultural terraces (andenes) conserving potato and quinoa agrobiodiversity',
    ],
    coordinates: {
      lat: -13.532,
      lon: -71.9675,
      placeLabel: 'Cusco & Lembah Andes (13.5320° S, 71.9675° W)',
    },
  },
];

export function filterCulturalHeritage(
  entries: CulturalHeritageEntry[],
  pillarOrOpts?:
    | CulturePillar
    | 'all'
    | {
        pillar?: CulturePillar | 'all';
        region?: WorldRegionId | 'all';
        query?: string;
      },
  regionArg: WorldRegionId | 'all' = 'all',
  queryArg = ''
): CulturalHeritageEntry[] {
  const pillar =
    typeof pillarOrOpts === 'object' && pillarOrOpts !== null
      ? (pillarOrOpts.pillar ?? 'all')
      : (pillarOrOpts ?? 'all');
  const region =
    typeof pillarOrOpts === 'object' && pillarOrOpts !== null
      ? (pillarOrOpts.region ?? 'all')
      : regionArg;
  const rawQuery =
    typeof pillarOrOpts === 'object' && pillarOrOpts !== null
      ? (pillarOrOpts.query ?? '')
      : queryArg;
  const q = rawQuery.trim().toLowerCase();
  return entries.filter((entry) => {
    if (pillar !== 'all' && entry.pillar !== pillar) return false;
    if (region !== 'all' && entry.region !== region) return false;
    if (!q) return true;
    const haystack = [
      entry.accessionCode,
      entry.titleId,
      entry.titleEn,
      entry.subtitleId,
      entry.subtitleEn,
      entry.summaryId,
      entry.summaryEn,
      entry.countryOrOriginId,
      entry.countryOrOriginEn,
      ...entry.keyElementsId,
      ...entry.keyElementsEn,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

// ============================================================================
// 3. Cultural Studies, Essays, Poetics & Introductory Modules Library
// ============================================================================

export const STUDY_CATEGORIES: Array<{
  id: CulturalStudyCategory;
  labelId: string;
  labelEn: string;
}> = [
  {
    id: 'cultural_essay',
    labelId: 'Esai Kultural',
    labelEn: 'Cultural Essays',
  },
  {
    id: 'tradition_modernity',
    labelId: 'Tradisi & Modernitas',
    labelEn: 'Tradition & Modernity',
  },
  {
    id: 'literature_poetics',
    labelId: 'Sastra & Bahasa',
    labelEn: 'Literature & Poetics',
  },
  {
    id: 'study_module',
    labelId: 'Modul Pengantar',
    labelEn: 'Study Modules',
  },
  {
    id: 'book_review_bulletin',
    labelId: 'Bedah Buku & Buletin',
    labelEn: 'Book Reviews & Bulletins',
  },
];

export const CULTURAL_STUDIES_CATALOG: CulturalStudyArticle[] = [
  {
    id: 'study-tradition-digital-literacy',
    slug: 'tradisi-lisan-ke-literasi-digital',
    category: 'tradition_modernity',
    publishedDate: '2026-12-06',
    authorName: 'Redaksi Kuratorial VZ Culture',
    authorAffiliationId: 'Divisi Studi Budaya & Media Digital · culture.vz.gay',
    authorAffiliationEn: 'Cultural Studies & Digital Media Division · culture.vz.gay',
    readingMinutes: 6,
    titleId: 'Dari Tradisi Lisan ke Ruang Digital: Menakar Arah Literasi Budaya di Era Algoritma',
    titleEn: 'From Oral Tradition to Digital Space: Navigating Cultural Literacy in the Algorithmic Era',
    abstractId:
      'Bagaimana warisan tradisi lisan, naskah nusantara, dan pembacaan kritis dapat bertahan serta bertransformasi secara produktif di tengah percepatan arus informasi instan.',
    abstractEn:
      'How oral traditions, archipelago manuscripts, and critical cultural reading endure and transform productively amidst rapid algorithmic information flows.',
    paragraphsId: [
      'Pendidikan dan kebudayaan adalah dua poros yang menggerakkan peradaban manusia. Sepanjang lintasan sejarah, masyarakat merawat pengetahuan melalui tradisi lisan, pembacaan naskah bersama (macapat, hikayat, sureq), hingga diskusi terbuka di beranda komunitas. Namun di era digital kontemporer, cara kita berinteraksi dengan produk budaya mengalami pergeseran mendasar akibat kurasi algoritmik yang mengutamakan kecepatan daripada kedalaman.',
      'Ketika artefak budaya, tradisi daerah, atau gagasan sejarah hanya dikonsumsi sebagai potongan visual berdurasi beberapa detik, konteks filosofis dan sejarah sosial di baliknya kerap tereduksi. Pembacaan pasif semacam ini berisiko memosisikan publik semata-mata sebagai konsumen tren, bukan sebagai partisipan aktif yang memproduksi pengetahuan dan merawat memori kolektif.',
      'Literasi budaya kritis menawarkan jembatan antara warisan tradisi dan inovasi teknologi. Digitalisasi aksara, katalog terbuka warisan budaya, serta ruang baca esai publik memungkinkan generasi muda menelusuri kembali akar sejarahnya sambil menguji gagasan secara rasional. Dengan demikian, teknologi tidak menggusur tradisi, melainkan menjadi medium dokumentasi dan emansipasi intelektual lintas generasi.',
    ],
    paragraphsEn: [
      'Education and culture form the twin axes that propel human civilization. Throughout history, communities sustained knowledge through oral transmission, communal manuscript recitation (macapat, hikayat, sureq), and open civic dialogue. In the contemporary digital era, however, our engagement with cultural works is reshaped by algorithmic curation that privileges speed over contemplation.',
      'When cultural artifacts, regional traditions, or historical ideas are consumed merely as fleeting fragments, their underlying philosophical and social contexts risk being flattened. Passive consumption turns citizens into mere trend consumers rather than active stewards of collective memory and critical inquiry.',
      'Critical cultural literacy bridges ancestral heritage and technological innovation. Open script digitization, accessible heritage catalogs, and public essay reading rooms empower learners to trace historical roots while examining ideas rigorously—turning digital tools into instruments of preservation and intellectual emancipation.',
    ],
    keyConcepts: ['Literasi Budaya', 'Tradisi Lisan', 'Humaniora Digital', 'Memori Kolektif'],
    referenceSource: 'VZ Culture Open Monograph Series, Vol. 1 (2026)',
    publicationYear: 2026,
  },
  {
    id: 'study-public-sphere-dialogue',
    slug: 'ruang-publik-kultural-dan-dialog-setara',
    category: 'cultural_essay',
    publishedDate: '2026-12-05',
    authorName: 'Tim Riset Humaniora Terbuka VZ',
    authorAffiliationId: 'Kajian Sosiologi Budaya & Ruang Publik · culture.vz.gay',
    authorAffiliationEn: 'Cultural Sociology & Public Sphere Studies · culture.vz.gay',
    readingMinutes: 7,
    titleId: 'Ruang Publik Kultural: Dialog Rasional, Balai Komunitas, dan Demokrasi Pengetahuan',
    titleEn: 'The Cultural Public Sphere: Rational Dialogue, Community Halls, and Knowledge Democracy',
    abstractId:
      'Telaah komparatif mengenai konsep ruang publik (public sphere) dari salon sastra Eropa hingga balai banjar, pendapa, dan lepau kopi di Nusantara sebagai laboratorium pertukaran gagasan.',
    abstractEn:
      'A comparative examination of the public sphere from European literary salons to Nusantara community halls (banjar, pendapa, and coffee houses) as laboratories of civic discourse.',
    paragraphsId: [
      'Dalam kajian sosiologi komunikasi dan kebudayaan, konsep ruang publik (public sphere) merujuk pada arena sosial tempat warga berkumpul sebagai pribadi yang setara untuk mendiskusikan persoalan bersama secara rasional. Dalam sejarah Eropa modern, kedai kopi, perpustakaan independen, dan jurnal sastra berperan sebagai ruang deliberatif yang memungkinkan masyarakat sipil bertukar argumen melampaui sekat feodalisme.',
      'Apabila kita menoleh ke sejarah sosial Nusantara dan Asia, institusi ruang publik deliberatif sesungguhnya telah lama berakar dalam arsitektur maupun adat lokal. Balai Banjar di Bali, Kerapatan Adat Nagari dan lepau di Sumatera Barat, hingga tradisi sarasehan di pendapa Jawa menunjukkan bagaimana keputusan komunal, pengelolaan air, dan ekspresi seni dibahas melalui musyawarah terbuka.',
      'Tantangan ruang publik hari ini adalah menjaga agar ruang diskusi—baik luring maupun daring—tetap bertumpu pada etika saling mendengar, kekuatan argumen yang terverifikasi, serta keterbukaan akses pendidikan bagi siapa saja tanpa diskriminasi status ekonomi maupun latar belakang geografis.',
    ],
    paragraphsEn: [
      'In cultural sociology, the public sphere denotes a social arena where citizens gather as equals to deliberate on shared concerns through reasoned dialogue. In early modern European history, coffee houses, independent reading societies, and literary journals served as deliberative spaces where civil society exchanged arguments beyond feudal hierarchies.',
      'Looking across Nusantara and Asian social history reveals deeply rooted indigenous counterparts. The Balai Banjar in Bali, Kerapatan Adat halls and coffeehouses in West Sumatra, and open sarasehan gatherings in Javanese pendapas illustrate how communal governance, resource stewardship, and artistic life were negotiated through participatory assembly.',
      'Today’s cultural challenge lies in keeping both physical and digital forums grounded in mutual listening, verifiable reasoning, and open educational access for all learners regardless of socioeconomic status or geography.',
    ],
    keyConcepts: ['Public Sphere', 'Musyawarah Budaya', 'Sosiologi Sastra', 'Akses Pengetahuan Terbuka'],
    referenceSource: 'Jurnal Kajian Budaya Terbuka VZ Culture, Edisi Desember 2026',
    publicationYear: 2026,
  },
  {
    id: 'study-literature-emancipation',
    slug: 'sastra-sebagai-memori-dan-empati-kemanusiaan',
    category: 'literature_poetics',
    publishedDate: '2026-12-04',
    authorName: 'Kurator Sastra & Filologi VZ Culture',
    authorAffiliationId: 'Pustaka Sastra Dunia & Nusantara · culture.vz.gay',
    authorAffiliationEn: 'World & Archipelago Literary Archive · culture.vz.gay',
    readingMinutes: 5,
    titleId: 'Sastra, Empati Lintas Budaya, dan Kesaksian Sejarah dalam Karya Tulis',
    titleEn: 'Literature, Cross-Cultural Empathy, and Historical Testimony in the Written Word',
    abstractId:
      'Mengapa karya sastra, puisi, dan cerita pendek mampu merekam pengalaman batin sejarah yang tidak tertangkap oleh angka statistik semata.',
    abstractEn:
      'Why literature, poetry, and short fiction capture the interior human experience of history that raw statistics alone cannot record.',
    paragraphsId: [
      'Sastra tidak pernah sekadar rangkaian kata indah yang terpisah dari realitas zamannya. Di balik setiap bait puisi, struktur novel, maupun naskah drama, tersimpan kesaksian atas pergulatan nilai, harapan, dan luka sejarah umat manusia. Ketika laporan sejarah resmi hanya mencatat tanggal peristiwa dan angka statistik, karya sastra justru merawat suara batin manusia sehari-hari.',
      'Melalui membaca karya sastra dari kebudayaan yang berbeda—mulai dari tetralogi sejarah Nusantara, haiku klasik Jepang, puisi Rumi dan Hafez, hingga realisme magis Amerika Latin—pembaca diajak melampaui batas prasangka geografis. Sastra melatih imajinasi etis: kemampuan untuk merasakan martabat dan penderitaan orang lain yang hidup di belahan bumi maupun abad yang berbeda.',
      'Karena itulah pelestarian naskah sastra daerah dan penerjemahan lintas bahasa menjadi pilar utama edukasi budaya global. Ketika sebuah bahasa atau tradisi sastra tetap dibaca dan dipelajari, maka satu cara unik manusia dalam memaknai dunia tetap hidup.',
    ],
    paragraphsEn: [
      'Literature is never merely ornamental phrasing detached from its historical moment. Within every poetic stanza, novelistic arc, and dramatic text resides testimony to human values, aspirations, and historical turning points. Where official chronicles record dates and statistics, literature preserves the lived interiority of everyday people.',
      'By reading literary works across cultures—from Nusantara historical narratives and classical Japanese haiku to Persian mystical verse and Latin American fiction—readers cross geographical prejudices. Literature cultivates ethical imagination: the capacity to recognize the dignity and struggles of people living across distant regions and centuries.',
      'For this reason, preserving regional manuscripts and fostering cross-linguistic translation stand at the heart of international cultural education. Whenever a literary tradition continues to be read, a unique human way of understanding the world remains alive.',
    ],
    keyConcepts: ['Poetika Sejarah', 'Sastra Bandingan', 'Imajinasi Etis', 'Filologi Nusantara'],
    referenceSource: 'Seri Apresiasi Sastra Dunia VZ Culture (2026)',
    publicationYear: 2026,
  },
  {
    id: 'study-module-cultural-semiotics',
    slug: 'modul-01-semiotika-dan-pembacaan-simbol-budaya',
    category: 'study_module',
    publishedDate: '2026-12-03',
    authorName: 'Laboratorium Kurikulum VZ Culture',
    authorAffiliationId: 'Modul Pengantar Studi Budaya Terbuka · culture.vz.gay',
    authorAffiliationEn: 'Open Introductory Cultural Studies Modules · culture.vz.gay',
    readingMinutes: 8,
    titleId: 'Modul Pengantar 01: Semiotika Budaya, Representasi, dan Dekode Makna Artefak',
    titleEn: 'Introductory Module 01: Cultural Semiotics, Representation, and Decoding Artifact Meaning',
    abstractId:
      'Panduan terstruktur memahami bagaimana tanda visual, motif tekstil, arsitektur vernakular, dan praktik keseharian mengomunikasikan makna sosial-budaya.',
    abstractEn:
      'A structured curriculum module explaining how visual signs, textile motifs, vernacular architecture, and everyday practices communicate socio-cultural meaning.',
    paragraphsId: [
      'Dalam disiplin Studi Budaya (Cultural Studies), kebudayaan dipahami bukan hanya sebagai koleksi benda antik di museum, melainkan sebagai keseluruhan praktik produksi dan pertukaran makna (shared meanings) di dalam masyarakat. Setiap artefak budaya—baik itu motif batik Kawung, tata ruang rumah panggung tradisional, maupun idiom bahasa sehari-hari—bekerja sebagai sistem tanda (semiotika).',
      'Pembacaan semiotik membedakan dua lapis makna: tingkat denotasi (bentuk fisik yang tampak secara langsung, seperti pola empat bulatan simetris pada kain) dan tingkat konotasi/mitos kultural (nilai filosofis yang disepakati komunitas, seperti keseimbangan empat penjuru mata angin dan pengendalian diri). Selain itu, makna tidak pernah bersifat tunggal atau beku; ia selalu bernegosiasi dengan konteks sejarah dan pembacanya (encoding/decoding).',
      'Dalam mempraktikkan analisis budaya di lapangan, peneliti dan pelajar diajak melakukan tiga langkah utama: (1) Observasi material dan teknis pembuatan artefak; (2) Penelusuran konteks sejarah serta istilah asli dalam bahasa lokal; dan (3) Dialog etis dengan komunitas pemilik budaya agar interpretasi tetap akurat dan menghormati narasumber.',
    ],
    paragraphsEn: [
      'Within Cultural Studies, culture is understood not merely as a collection of museum antiquities, but as the living practices through which communities produce and exchange shared meanings. Every cultural artifact—whether a Kawung batik pattern, the spatial layout of a vernacular stilt house, or an everyday linguistic idiom—functions as a system of signs (semiotics).',
      'Semiotic analysis distinguishes two interconnected layers: denotation (the literal material form, such as four symmetrical lobes on woven cloth) and cultural connotation (the philosophical values recognized by the community, such as cardinal harmony and self-restraint). Meaning is never static; it is continually negotiated across historical contexts and interpretive communities (encoding/decoding).',
      'When conducting cultural field study, learners apply three foundational steps: (1) Material and technical observation of how the work is crafted; (2) Historical and lexical tracing using indigenous terminology; and (3) Ethical dialogue with the source community to ensure respectful, accurate documentation.',
    ],
    keyConcepts: ['Semiotika Budaya', 'Encoding & Decoding', 'Representasi', 'Metode Etnografi'],
    referenceSource: 'Kurikulum Terbuka VZ Culture — Modul Dasar 01 (2026)',
    publicationYear: 2026,
  },
  {
    id: 'study-book-review-maritime-ecology',
    slug: 'bedah-buku-kosmologi-maritim-dan-ekologi-adat',
    category: 'book_review_bulletin',
    publishedDate: '2026-12-02',
    authorName: 'Forum Bedah Buku & Buletin VZ Culture',
    authorAffiliationId: 'Buletin Literasi Sejarah & Ekologi Budaya · culture.vz.gay',
    authorAffiliationEn: 'Historical Literacy & Cultural Ecology Bulletin · culture.vz.gay',
    readingMinutes: 6,
    titleId: 'Catatan Bedah Buku: Kosmologi Maritim Nusantara dan Hukum Adat Konservasi Laut (Sasi & Awig-Awig)',
    titleEn: 'Book Review & Bulletin: Archipelago Maritime Cosmology and Customary Marine Conservation (Sasi & Awig-Awig)',
    abstractId:
      'Ringkasan diskusi bedah buku mengenai bagaimana hukum adat Sasi di Maluku dan Papua menjaga keberlanjutan ekosistem pesisir berabad-abad sebelum istilah konservasi modern lahir.',
    abstractEn:
      'A synthesis of book review discussions examining how customary Sasi law in Maluku and Papua sustained coastal ecosystems centuries before modern conservation terminology emerged.',
    paragraphsId: [
      'Salah satu tema paling relevan dalam studi kebudayaan kontemporer adalah hubungan antara kearifan lokal dan keberlanjutan ekologis. Dalam catatan bedah buku edisi ini, kita menelaah bagaimana masyarakat kepulauan di Maluku dan Raja Ampat mempraktikkan "Sasi Laut"—sebuah pranata adat yang melarang pengambilan hasil laut tertentu (seperti teripang, lola, dan lobster) pada kawasan dan rentang waktu yang telah disepakati bersama.',
      'Ketika masa "Tutup Sasi" diberlakukan oleh Kewang (penjaga lingkungan adat), ekosistem terumbu karang dan biota laut diberikan waktu penuh untuk beregenerasi dan berkembang biak. Pelanggaran terhadap Sasi tidak hanya dipandang sebagai pelanggaran ekonomi, melainkan ketidakseimbangan relasi etis antara manusia, leluhur, dan alam.',
      'Pembacaan kritis terhadap literatur antropologi maritim ini membuktikan bahwa tradisi adat bukanlah penghambat kemajuan, melainkan sistem pengetahuan empiris yang sangat presisi dalam menjaga ketahanan pangan dan kelestarian biosfer.',
    ],
    paragraphsEn: [
      'One of the most vital themes in contemporary cultural studies is the nexus between indigenous knowledge and ecological resilience. In this book review bulletin, we examine how island communities across Maluku and Raja Ampat practice "Sasi Laut"—a customary institution prohibiting the harvest of specific marine species (such as trochus shells, sea cucumbers, and spiny lobsters) within designated zones and regeneration seasons.',
      'During the "Closed Sasi" period overseen by the Kewang (customary ecological guardians), coral reefs and marine populations are granted uninterrupted time to spawn and recover. Violating Sasi is understood not merely as an economic infraction, but as a rupture in the ethical covenant linking humanity, ancestors, and nature.',
      'Critical engagement with maritime anthropological literature demonstrates that customary traditions are far from static relics; they operate as empirically refined knowledge systems safeguarding biodiversity and community food security.',
    ],
    keyConcepts: ['Sasi Laut Maluku', 'Antropologi Maritim', 'Ekologi Adat', 'Bedah Buku Budaya'],
    referenceSource: 'Buletin Bedah Buku VZ Culture, Edisi 04 (Desember 2026)',
    publicationYear: 2026,
  },
];

export function filterCulturalStudies(
  articles: CulturalStudyArticle[],
  categoryOrOpts?:
    | CulturalStudyCategory
    | 'all'
    | {
        category?: CulturalStudyCategory | 'all';
        query?: string;
      },
  queryArg = ''
): CulturalStudyArticle[] {
  const category =
    typeof categoryOrOpts === 'object' && categoryOrOpts !== null
      ? (categoryOrOpts.category ?? 'all')
      : (categoryOrOpts ?? 'all');
  const rawQuery =
    typeof categoryOrOpts === 'object' && categoryOrOpts !== null
      ? (categoryOrOpts.query ?? '')
      : queryArg;
  const q = rawQuery.trim().toLowerCase();
  return articles.filter((art) => {
    if (category !== 'all' && art.category !== category) return false;
    if (!q) return true;
    const haystack = [
      art.titleId,
      art.titleEn,
      art.abstractId,
      art.abstractEn,
      art.authorName,
      ...art.keyConcepts,
      ...art.paragraphsId,
      ...art.paragraphsEn,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

/**
 * Pure deterministic academic citation generator for VZ Culture study articles & heritage entries.
 */
export function formatAcademicCitation(
  item:
    | CulturalStudyArticle
    | {
        author: string;
        year: number;
        title: string;
        source: string;
        url: string;
      },
  style: 'APA' | 'MLA' | 'CHICAGO' | 'BIBTEX',
  lang: Language = 'id'
): string {
  const isArticle = 'titleId' in item;
  const cleanTitle = (isArticle ? (lang === 'id' ? item.titleId : item.titleEn) : item.title).trim();
  const cleanAuthor = (isArticle ? item.authorName : item.author).trim();
  const cleanSource = (isArticle ? item.referenceSource : item.source).trim();
  const year = isArticle ? item.publicationYear : item.year;
  const cleanUrl = (
    isArticle ? `https://culture.vz.gay/studies#${item.slug}` : item.url
  ).trim();

  if (style === 'MLA') {
    return `${cleanAuthor}. "${cleanTitle}." ${cleanSource}, ${year}, ${cleanUrl}.`;
  }
  if (style === 'CHICAGO') {
    return `${cleanAuthor}. "${cleanTitle}." ${cleanSource} (${year}). ${cleanUrl}.`;
  }
  if (style === 'BIBTEX') {
    const citeKey = `vzculture_${year}_${cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .slice(0, 20)
      .replace(/_+$/, '')}`;
    return `@article{${citeKey},\n  author = {${cleanAuthor}},\n  title = {${cleanTitle}},\n  journal = {${cleanSource}},\n  year = {${year}},\n  url = {${cleanUrl}}\n}`;
  }
  // Default APA 7th Edition
  return `${cleanAuthor}. (${year}). ${cleanTitle}. ${cleanSource}. ${cleanUrl}`;
}

// ============================================================================
// 4. Interactive Archipelago & Global Script Transliterator + Language Vitality
// ============================================================================

export const SCRIPT_SYSTEMS: Array<{
  id: ScriptSystemId;
  nameId: string;
  nameEn: string;
  originId: string;
  originEn: string;
  samplePhrase: string;
  unicodeRange: string;
}> = [
  {
    id: 'aksara_jawa',
    nameId: 'Aksara Jawa (Hanacaraka / Carakan)',
    nameEn: 'Javanese Script (Hanacaraka / Carakan)',
    originId: 'Turunan Aksara Kawi-Brahmi di Jawa Tengah & Jawa Timur (sejak abad ke-8–15 M).',
    originEn: 'Derived from Kawi-Brahmic script in Central and East Java (8th–15th century CE).',
    samplePhrase: 'budaya nusantara jaya',
    unicodeRange: 'Unicode U+A980–U+A9DF',
  },
  {
    id: 'aksara_sunda',
    nameId: 'Aksara Sunda Baku (Kaganga)',
    nameEn: 'Standard Sundanese Script (Kaganga)',
    originId: 'Dikodifikasi dari Prasasti Kawali & naskah Sunda Kuno abad ke-14–16 M.',
    originEn: 'Codified from the Kawali Inscriptions and 14th–16th century Old Sundanese manuscripts.',
    samplePhrase: 'budaya sunda lestari',
    unicodeRange: 'Unicode U+1B80–U+1BBF',
  },
  {
    id: 'lontara_bugis',
    nameId: 'Aksara Lontara (Sulapa Eppa Bugis-Makassar)',
    nameEn: 'Lontara Script (Bugis-Makassar Sulapa Eppa)',
    originId: 'Aksara abugida geometris Sulawesi Selatan untuk penyalinan Sureq Galigo & lontaraq.',
    originEn: 'Geometric abugida of South Sulawesi used for Sureq Galigo and palm-leaf chronicles.',
    samplePhrase: 'sipakatau sipakainge',
    unicodeRange: 'Unicode U+1A00–U+1A1F',
  },
  {
    id: 'aksara_bali',
    nameId: 'Aksara Bali (Hanacaraka Bali)',
    nameEn: 'Balinese Script (Aksara Wreastra & Swalalita)',
    originId: 'Aksara lontar Bali untuk penulisan kakawin, usada (pengobatan), dan awig-awig subak.',
    originEn: 'Balinese palm-leaf script used for kakawin poetry, usada medicine, and Subak bylaws.',
    samplePhrase: 'tri hita karana',
    unicodeRange: 'Unicode U+1B00–U+1B7F',
  },
  {
    id: 'jawi_pegon',
    nameId: 'Aksara Jawi & Pegon (Arab-Melayu Nusantara)',
    nameEn: 'Jawi & Pegon Script (Nusantara Perso-Arabic)',
    originId: 'Adaptasi abjad Arab dengan huruf tambahan fonem Nusantara (ca چ, nga ڠ, pa ڤ, ga ݢ, nya ڽ).',
    originEn: 'Adapted Arabic script adding distinct Nusantara phoneme letters (ca چ, nga ڠ, pa ڤ, ga ݢ, nya ڽ).',
    samplePhrase: 'warisan ilmu budaya',
    unicodeRange: 'Unicode U+0600–U+077F',
  },
  {
    id: 'ipa_phonetic',
    nameId: 'Transkripsi Fonetik Internasional (IPA)',
    nameEn: 'International Phonetic Alphabet (IPA)',
    originId: 'Standar notasi fonetik linguistik universal untuk pemetaan struktur suku kata dan artikulasi.',
    originEn: 'Universal linguistic phonetic notation mapping syllable boundaries and articulation.',
    samplePhrase: 'bhinneka tunggal ika',
    unicodeRange: 'Unicode U+0250–U+02AF',
  },
];

const DIGRAPH_TOKENS = ['ng', 'ny', 'sy', 'kh', 'dh', 'th'] as const;

/**
 * Splits a Latin phrase into normalized phonetic syllables for Nusantara & global script rendering.
 */
export function tokenizeIntoSyllables(rawInput: string): string[] {
  const cleaned = rawInput
    .trim()
    .toLowerCase()
    .replace(/[^a-z\s-]/g, ' ')
    .replace(/\s+/g, ' ');
  if (!cleaned) return [];

  const words = cleaned.split(' ').filter(Boolean);
  const syllables: string[] = [];

  for (const word of words) {
    let i = 0;
    while (i < word.length) {
      if (word[i] === '-') {
        i += 1;
        continue;
      }
      // Check consonant or digraph onset
      let onset = '';
      const twoChar = word.slice(i, i + 2);
      if ((DIGRAPH_TOKENS as readonly string[]).includes(twoChar)) {
        onset = twoChar;
        i += 2;
      } else if (!'aiueo'.includes(word[i])) {
        onset = word[i];
        i += 1;
      }

      // Check vowel nucleus
      let nucleus = '';
      if (i < word.length && 'aiueo'.includes(word[i])) {
        nucleus = word[i];
        i += 1;
      }

      // Check optional coda consonant if next char is end of word or followed by another consonant
      let coda = '';
      if (i < word.length && !'aiueo-'.includes(word[i])) {
        const nextTwo = word.slice(i, i + 2);
        const afterThat = (DIGRAPH_TOKENS as readonly string[]).includes(nextTwo)
          ? word[i + 2]
          : word[i + 1];
        if (!afterThat || !'aiueo'.includes(afterThat)) {
          if ((DIGRAPH_TOKENS as readonly string[]).includes(nextTwo)) {
            coda = nextTwo;
            i += 2;
          } else {
            coda = word[i];
            i += 1;
          }
        }
      }

      const syl = `${onset}${nucleus}${coda}`;
      if (syl) syllables.push(syl);
    }
  }

  return syllables;
}

const JAWA_CONSONANT_MAP: Record<string, string> = {
  h: 'ꦲ',
  n: 'ꦤ',
  c: 'ꦕ',
  r: 'ꦫ',
  k: 'ꦏ',
  d: 'ꦢ',
  t: 'ꦠ',
  s: 'ꦱ',
  w: 'ꦮ',
  l: 'ꦭ',
  p: 'ꦥ',
  dh: 'ꦝ',
  j: 'ꦗ',
  y: 'ꦪ',
  ny: 'ꦚ',
  m: 'ꦩ',
  g: 'ꦒ',
  b: 'ꦧ',
  th: 'ꦛ',
  ng: 'ꦔ',
  f: 'ꦥ꦳',
  v: 'ꦮ꦳',
  z: 'ꦗ꦳',
  sy: 'ꦱ꦳',
  kh: 'ꦏ꦳',
  q: 'ꦏ',
  x: 'ꦏꦱ',
};

const JAWA_VOWEL_SIGN: Record<string, string> = {
  a: '',
  i: 'ꦶ',
  u: 'ꦸ',
  e: 'ꦺ',
  o: 'ꦺꦴ',
};

const SUNDA_CONSONANT_MAP: Record<string, string> = {
  k: 'ᮊ',
  g: 'ᮌ',
  ng: 'ᮍ',
  c: 'ᮎ',
  j: 'ᮏ',
  ny: 'ᮑ',
  t: 'ᮒ',
  d: 'ᮓ',
  n: 'ᮔ',
  p: 'ᮕ',
  b: 'ᮘ',
  m: 'ᮙ',
  y: 'ᮚ',
  r: 'ᮛ',
  l: 'ᮜ',
  w: 'ᮝ',
  s: 'ᮞ',
  h: 'ᮠ',
  f: 'ᮦ',
  v: 'ᮧ',
  z: 'ᮐ',
  sy: 'ᮯ',
  kh: 'ᮮ',
  dh: 'ᮓ',
  th: 'ᮒ',
  q: 'ᮊ',
  x: 'ᮞ',
};

const SUNDA_VOWEL_SIGN: Record<string, string> = {
  a: '',
  i: 'ི',
  u: 'ུ',
  e: 'é',
  o: 'ᮧ',
};

const LONTARA_CONSONANT_MAP: Record<string, string> = {
  k: 'ᨀ',
  g: 'ᨁ',
  ng: 'ᨂ',
  p: 'ᨄ',
  b: 'ᨅ',
  m: 'ᨆ',
  t: 'ᨈ',
  d: 'ᨉ',
  n: 'ᨊ',
  c: 'ᨌ',
  j: 'ᨍ',
  ny: 'ᨎ',
  y: 'ᨐ',
  r: 'ᨑ',
  l: 'ᨒ',
  w: 'ᨓ',
  s: 'ᨔ',
  h: 'ᨖ',
  f: 'ᨄ',
  v: 'ᨓ',
  z: 'ᨍ',
  sy: 'ᨔ',
  kh: 'ᨀ',
  dh: 'ᨉ',
  th: 'ᨈ',
  q: 'ᨀ',
  x: 'ᨔ',
};

const LONTARA_VOWEL_SIGN: Record<string, string> = {
  a: '',
  i: 'ᨗ',
  u: 'ᨘ',
  e: 'ᨙ',
  o: 'ᨚ',
};

const BALI_CONSONANT_MAP: Record<string, string> = {
  h: 'ᬳ',
  n: 'ᬦ',
  c: 'ᬘ',
  r: 'ᬭ',
  k: 'ᬓ',
  d: 'ᬤ',
  t: 'ᬢ',
  s: 'ᬲ',
  w: 'ᬯ',
  l: 'ᬮ',
  p: 'ᬧ',
  dh: 'ᬥ',
  j: 'ᬚ',
  y: 'ᬬ',
  ny: 'ஞ',
  m: 'ᬫ',
  g: 'ᬕ',
  b: 'ᬪ',
  th: 'ᬣ',
  ng: 'ᬗ',
  f: 'ᬧ',
  v: 'ᬯ',
  z: 'ᬚ',
  sy: 'ᬲ',
  kh: 'ᬓ',
  q: 'ᬓ',
  x: 'ᬲ',
};

const BALI_VOWEL_SIGN: Record<string, string> = {
  a: '',
  i: 'ᬶ',
  u: 'ᬸ',
  e: 'ᬾ',
  o: 'ᭀ',
};

const JAWI_MAP: Record<string, string> = {
  a: 'ا',
  b: 'ب',
  c: 'چ',
  d: 'د',
  dh: 'د',
  e: 'ي',
  f: 'ف',
  g: 'ݢ',
  h: 'ه',
  i: 'ي',
  j: 'ج',
  k: 'ک',
  kh: 'خ',
  l: 'ل',
  m: 'م',
  n: 'ن',
  ng: 'ڠ',
  ny: 'ڽ',
  o: 'و',
  p: 'ڤ',
  q: 'ق',
  r: 'ر',
  s: 'س',
  sy: 'ش',
  t: 'ت',
  th: 'ط',
  u: 'و',
  v: 'ۏ',
  w: 'و',
  x: 'س',
  y: 'ي',
  z: 'ز',
};

function splitSyllableParts(syl: string): { onset: string; nucleus: string; coda: string } {
  let idx = 0;
  let onset = '';
  const two = syl.slice(0, 2);
  if ((DIGRAPH_TOKENS as readonly string[]).includes(two)) {
    onset = two;
    idx = 2;
  } else if (syl.length > 0 && !'aiueo'.includes(syl[0])) {
    onset = syl[0];
    idx = 1;
  }

  let nucleus = '';
  if (idx < syl.length && 'aiueo'.includes(syl[idx])) {
    nucleus = syl[idx];
    idx += 1;
  }

  const coda = syl.slice(idx);
  return { onset, nucleus, coda };
}

function renderAbugidaSyllable(
  syl: string,
  consonantMap: Record<string, string>,
  vowelMap: Record<string, string>,
  virama: string,
  ngCodaSign: string,
  rCodaSign: string,
  hCodaSign: string
): string {
  const { onset, nucleus, coda } = splitSyllableParts(syl);
  const effectiveOnset = onset || 'h';
  const baseGlyph = consonantMap[effectiveOnset] || consonantMap.h || '';
  const vowelGlyph = nucleus ? (vowelMap[nucleus] ?? '') : virama;

  let codaGlyph = '';
  if (coda === 'ng') {
    codaGlyph = ngCodaSign;
  } else if (coda === 'r') {
    codaGlyph = rCodaSign;
  } else if (coda === 'h') {
    codaGlyph = hCodaSign;
  } else if (coda) {
    const codaBase = consonantMap[coda] || '';
    if (codaBase) {
      codaGlyph = `${codaBase}${virama}`;
    }
  }

  return `${baseGlyph}${vowelGlyph}${codaGlyph}`;
}

/**
 * Pure deterministic transliterator converting Latin input into Archipelago & Global Scripts
 * with phonetic IPA breakdown and syllable analysis.
 */
export function transliterateToArchipelagoScript(
  rawInput: string,
  scriptId: ScriptSystemId = 'aksara_jawa'
): ScriptTransliterationResult {
  const spec = SCRIPT_SYSTEMS.find((s) => s.id === scriptId) || SCRIPT_SYSTEMS[0];
  const cleanInput = rawInput.trim() || spec.samplePhrase;
  const syllables = tokenizeIntoSyllables(cleanInput);

  const phoneticIpa =
    syllables.length > 0
      ? `[${syllables
          .map((s) =>
            s
              .replace(/ng/g, 'ŋ')
              .replace(/ny/g, 'ɲ')
              .replace(/sy/g, 'ʃ')
              .replace(/kh/g, 'x')
              .replace(/c/g, 'tʃ')
              .replace(/j/g, 'dʒ')
          )
          .join(' · ')}]`
      : '[—]';

  let output = '';
  if (scriptId === 'aksara_jawa') {
    output = syllables
      .map((s) =>
        renderAbugidaSyllable(s, JAWA_CONSONANT_MAP, JAWA_VOWEL_SIGN, '꧀', 'ꦁ', 'ꦂ', 'ꦃ')
      )
      .join('');
  } else if (scriptId === 'aksara_sunda') {
    output = syllables
      .map((s) =>
        renderAbugidaSyllable(
          s,
          SUNDA_CONSONANT_MAP,
          { a: '', i: 'ᮤ', u: 'ᮥ', e: 'ᮦ', o: 'ᮧ' },
          '᮪',
          'ᮀ',
          'ᮁ',
          'ᮂ'
        )
      )
      .join(' ');
  } else if (scriptId === 'lontara_bugis') {
    output = syllables
      .map((s) =>
        renderAbugidaSyllable(s, LONTARA_CONSONANT_MAP, LONTARA_VOWEL_SIGN, '', '', '', '')
      )
      .join(' ');
  } else if (scriptId === 'aksara_bali') {
    output = syllables
      .map((s) =>
        renderAbugidaSyllable(s, BALI_CONSONANT_MAP, BALI_VOWEL_SIGN, '᭄', 'ᬂ', 'ᬃ', 'ᬄ')
      )
      .join('');
  } else if (scriptId === 'jawi_pegon') {
    output = syllables
      .map((s) => {
        const { onset, nucleus, coda } = splitSyllableParts(sylOrEmpty(s));
        const o = onset ? (JAWI_MAP[onset] ?? '') : 'ا';
        const n = nucleus ? (JAWI_MAP[nucleus] ?? '') : '';
        const c = coda ? (JAWI_MAP[coda] ?? '') : '';
        return `${o}${n}${c}`;
      })
      .join(' ');
  } else {
    output = phoneticIpa;
  }

  return {
    inputLatin: cleanInput,
    scriptId: spec.id,
    scriptNameId: spec.nameId,
    scriptNameEn: spec.nameEn,
    transliteratedOutput: output || phoneticIpa,
    phoneticIpa,
    syllableCount: syllables.length,
    syllables,
    historicalOriginId: spec.originId,
    historicalOriginEn: spec.originEn,
  };
}

function sylOrEmpty(s: string): string {
  return s || '';
}

export const LANGUAGE_FAMILY_CATALOG: LanguageFamilySpec[] = [
  {
    id: 'austronesian',
    familyNameId: 'Rumpun Bahasa Austronesia (Nusantara, Pasifik & Madagaskar)',
    familyNameEn: 'Austronesian Language Family (Nusantara, Pacific & Madagascar)',
    geographicSpreadId: 'Indonesia, Malaysia, Filipina, Taiwan, Polinesia, Selandia Baru (Māori) hingga Madagaskar',
    geographicSpreadEn: 'Indonesia, Malaysia, Philippines, Taiwan, Polynesia, New Zealand (Māori) to Madagascar',
    estimatedLanguages: 1257,
    estimatedSpeakersMillions: 386,
    representativeLanguages: [
      'Bahasa Indonesia / Melayu',
      'Jawa',
      'Sunda',
      'Bugis',
      'Tagalog',
      'Māori',
      'Malagasy',
    ],
    vitalityStatus: 'thriving',
    sampleEtymology: {
      conceptId: 'Bilangan "Lima" & "Mata" (Proto-Austronesia *lima & *mata)',
      conceptEn: 'Numeral "Five" & "Eye" (Proto-Austronesian *lima & *mata)',
      cognates: [
        { lang: 'Indonesia / Jawa / Bali', word: 'lima / mata', script: 'ꦭꦶꦩ · ꦩꦠ' },
        { lang: 'Bugis (Lontara)', word: 'lima / mata', script: 'ᨒᨗᨆ · ᨆᨈ' },
        { lang: 'Tagalog (Filipina)', word: 'lima / mata', script: 'limá · matá' },
        { lang: 'Māori (Aotearoa)', word: 'rima / mata', script: 'rima · mata' },
        { lang: 'Malagasy (Madagaskar)', word: 'dimy / maso', script: 'dimy · maso' },
      ],
    },
  },
  {
    id: 'papuan_trans_new_guinea',
    familyNameId: 'Rumpun Bahasa Papua & Halmahera Utara (Trans-New Guinea & West Papuan)',
    familyNameEn: 'Papuan & North Halmahera Language Families (Trans-New Guinea & West Papuan)',
    geographicSpreadId: 'Papua, Pegunungan Tengah, Kepulauan Maluku Utara (Ternate, Tidore), dan Timor-Alor-Pantar',
    geographicSpreadEn: 'Papua, Central Highlands, North Maluku (Ternate, Tidore), and Timor-Alor-Pantar',
    estimatedLanguages: 860,
    estimatedSpeakersMillions: 4.5,
    representativeLanguages: ['Dani (Hubula)', 'Mee (Ekari)', 'Sentani', 'Ternate', 'Tidore', 'Abui'],
    vitalityStatus: 'vulnerable',
    sampleEtymology: {
      conceptId: 'Salam Persaudaraan & Ekologi Lembah ("Wa Wa" & Air Kehidupan)',
      conceptEn: 'Kinship Greeting & Valley Ecology ("Wa Wa" & Living Water)',
      cognates: [
        { lang: 'Ternate / Tidore', word: 'jou / suba (hormat)', script: 'جوو · سوبا' },
        { lang: 'Hubula (Lembah Baliem)', word: 'nayak / wam', script: 'nayak · wam' },
        { lang: 'Sentani (Jayapura)', word: 'fa / bu (air)', script: 'fa · bu' },
      ],
    },
  },
  {
    id: 'sino_tibetan_japonic',
    familyNameId: 'Rumpun Bahasa Sino-Tibet, Japonik & Koreanik (Asia Timur)',
    familyNameEn: 'Sino-Tibetan, Japonic & Koreanic Language Sphere (East Asia)',
    geographicSpreadId: 'Tiongkok, Jepang, Korea, Taiwan, Tibet, Myanmar, dan komunitas diaspora Asia Tenggara',
    geographicSpreadEn: 'China, Japan, Korea, Taiwan, Tibet, Myanmar, and Southeast Asian diaspora',
    estimatedLanguages: 455,
    estimatedSpeakersMillions: 1580,
    representativeLanguages: ['Mandarin / Hokkien / Hakka', 'Jepang (Nihongo)', 'Korea (Hangeul)', 'Burma'],
    vitalityStatus: 'thriving',
    sampleEtymology: {
      conceptId: 'Konsep "Teh" (茶) — Jalur Darat "Cha" vs Jalur Laut Hokkien "Te"',
      conceptEn: 'Concept of "Tea" (茶) — Overland "Cha" vs Maritime Hokkien "Te"',
      cognates: [
        { lang: 'Hokkien Amoy -> Indonesia', word: 'tê -> teh', script: '茶 (tê)' },
        { lang: 'Mandarin / Kanton', word: 'chá / caa4', script: '茶 (chá)' },
        { lang: 'Jepang (Kanji/Kana)', word: 'o-cha / cha', script: 'お茶 (o-cha)' },
        { lang: 'Arab / Persia / Swahili', word: 'shāy / chāy / chai', script: 'شاي (shāy)' },
      ],
    },
  },
  {
    id: 'afroasiatic_indo_european',
    familyNameId: 'Rumpun Bahasa Afro-Asiatik & Indo-Eropa (Jalur Sutera & Samudra Hindia)',
    familyNameEn: 'Afroasiatic & Indo-European Families (Silk Road & Indian Ocean)',
    geographicSpreadId: 'Asia Selatan (Sanskerta/Hindi), Timur Tengah (Arab/Persia), Eropa, Amerika, dan Afrika Utara',
    geographicSpreadEn: 'South Asia (Sanskrit/Hindi), Middle East (Arabic/Persian), Europe, Americas, and North Africa',
    estimatedLanguages: 825,
    estimatedSpeakersMillions: 3800,
    representativeLanguages: ['Sanskerta / Hindi', 'Arab', 'Persia', 'Inggris', 'Spanyol', 'Yunani', 'Latin'],
    vitalityStatus: 'thriving',
    sampleEtymology: {
      conceptId: 'Kata Serapan Keilmuan & Budaya di Nusantara ("Budaya", "Aksara", "Ilmu", "Sejarah")',
      conceptEn: 'Cultural & Scholarly Loanwords in Nusantara ("Budaya", "Aksara", "Ilmu", "Sejarah")',
      cognates: [
        { lang: 'Sanskerta -> Indonesia', word: 'buddhi + dayā -> budaya', script: 'बुद्धि ·ꦲꦏ꧀ꦱꦫ' },
        { lang: 'Sanskerta -> Nusantara', word: 'akṣara -> aksara', script: 'अक्षर (akṣara)' },
        { lang: 'Arab -> Nusantara', word: 'ʿilm / shajarah -> ilmu / sejarah', script: 'علم · شجرة' },
      ],
    },
  },
];

export interface LanguageVitalityResult {
  score: number;
  grade: 'thriving' | 'vulnerable' | 'endangered' | 'critically_endangered';
  status: 'safe' | 'vulnerable' | 'endangered' | 'critically_endangered';
  labelId: string;
  labelEn: string;
  recommendationId: string;
  recommendationEn: string;
}

/**
 * Pure UNESCO-aligned Language Vitality & Endangerment Index calculator (0–100).
 */
export function calculateLanguageVitalityIndex(params: {
  intergenerationalTransmissionPct?: number; // 0-100
  activeSpeakersCount?: number;
  digitalAndSchoolDocumentationPct?: number; // 0-100
  intergenerationalTransmission?: number; // 1-5 scale
  speakerCount?: number;
  documentationScore?: number; // 1-5 scale
}): LanguageVitalityResult {
  const rawTransmission =
    params.intergenerationalTransmissionPct ??
    ((params.intergenerationalTransmission ?? 3) * 20);
  const rawDoc =
    params.digitalAndSchoolDocumentationPct ?? ((params.documentationScore ?? 3) * 20);
  const rawSpeakers = params.activeSpeakersCount ?? params.speakerCount ?? 0;

  const transmission = Math.min(100, Math.max(0, rawTransmission));
  const docLevel = Math.min(100, Math.max(0, rawDoc));
  const speakers = Math.max(0, rawSpeakers);

  const speakerFactor =
    speakers >= 1_000_000
      ? 100
      : speakers >= 100_000
        ? 82
        : speakers >= 10_000
          ? 62
          : speakers >= 1_000
            ? 38
            : speakers > 0
              ? 18
              : 0;

  const score = Math.round(transmission * 0.55 + speakerFactor * 0.25 + docLevel * 0.2);

  if (score >= 75) {
    return {
      score,
      grade: 'thriving',
      status: 'safe',
      labelId: 'Aman & Berkembang (Safe / Thriving)',
      labelEn: 'Safe & Thriving',
      recommendationId:
        'Transmisi antar-generasi kuat. Pertahankan kurikulum muatan lokal, digitalisasi aksara, dan publikasi sastra kontemporer.',
      recommendationEn:
        'Strong intergenerational transmission. Maintain local school curricula, script digitization, and contemporary literary publishing.',
    };
  }
  if (score >= 50) {
    return {
      score,
      grade: 'vulnerable',
      status: 'vulnerable',
      labelId: 'Rentan (Vulnerable — Perlu Penguatan Ranah Muda)',
      labelEn: 'Vulnerable (Youth Domain Reinforcement Needed)',
      recommendationId:
        'Anak-anak masih menuturkan bahasa ini di rumah, namun penggunaannya menyempit di ruang publik dan digital. Perluas kamus terbuka dan media kreatif.',
      recommendationEn:
        'Children still speak the language at home, but usage narrows in public and digital spaces. Expand open dictionaries and youth media.',
    };
  }
  if (score >= 25) {
    return {
      score,
      grade: 'endangered',
      status: 'endangered',
      labelId: 'Terancam (Definitely Endangered)',
      labelEn: 'Definitely Endangered',
      recommendationId:
        'Generasi muda mulai jarang menggunakan bahasa ibu sebagai bahasa utama. Prioritaskan perekaman korpus lisan, modul dwibahasa, dan sanggar komunitas.',
      recommendationEn:
        'Younger generations rarely use the mother tongue as primary speech. Prioritize oral corpus recording, bilingual modules, and community workshops.',
    };
  }
  return {
    score,
    grade: 'critically_endangered',
    status: 'critically_endangered',
    labelId: 'Sangat Terancam Punah (Critically Endangered)',
    labelEn: 'Critically Endangered',
    recommendationId:
      'Penutur aktif tersisa pada kelompok lansia. Diperlukan dokumentasi linguistik darurat (audio-visual, kamus fonetik, dan revitalisasi berbasis komunitas).',
    recommendationEn:
      'Active speakers remain mostly among elders. Urgent linguistic documentation (audio-visual archives, phonetic lexicons, and community revitalization) is required.',
  };
}

export function getPillarLabel(pillar: CulturePillar, lang: Language): string {
  const found = CULTURE_PILLARS.find((p) => p.id === pillar);
  if (!found) return pillar;
  return lang === 'id' ? found.labelId : found.labelEn;
}

export function getRegionLabel(region: WorldRegionId, lang: Language): string {
  const found = WORLD_REGIONS.find((r) => r.id === region);
  if (!found) return region;
  return lang === 'id' ? found.labelId : found.labelEn;
}
