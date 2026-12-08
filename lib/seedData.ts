import type {
  BmiLogEntry,
  CulturalCommunityPost,
  DailyWellnessCheckin,
  FitnessConnector,
  LoggedMeal,
  NusantaraMealItem,
  RecoveryTimelinePost,
  SavedStudyReflection,
  SportsTimelinePost,
  WorkoutEntry,
} from './types';

// Production-empty user & community collections (aligned with green.vz.gay/community zero-dummy policy)
export const SEED_BMI_HISTORY: BmiLogEntry[] = [];
export const SEED_WORKOUTS: WorkoutEntry[] = [];
export const SEED_LOGGED_MEALS: LoggedMeal[] = [];
export const SEED_SPORTS_TIMELINE: SportsTimelinePost[] = [];
export const SEED_RECOVERY_TIMELINE: RecoveryTimelinePost[] = [];
export const SEED_WELLNESS_CHECKINS: DailyWellnessCheckin[] = [];
export const SEED_CULTURAL_COMMUNITY_TIMELINE: CulturalCommunityPost[] = [];
export const SEED_SAVED_STUDY_REFLECTIONS: SavedStudyReflection[] = [];

// Available cultural archive & ecosystem connector definitions (all start disconnected in production)
export const SEED_CONNECTORS: FitnessConnector[] = [
  {
    id: 'strava',
    name: 'Europeana Open Culture API',
    protocol: 'REST API + IIIF Manifest',
    capabilities: ['Arsip Museum Eropa', 'Naskah Kuno', 'Peta Sejarah'],
    connected: false,
    lastSyncedAt: null,
    syncedActivitiesCount: 0,
    oauthReadyEnvVar: 'EUROPEANA_API_KEY',
  },
  {
    id: 'google_fit',
    name: 'Smithsonian Open Access',
    protocol: 'OAuth 2.0 / Open Metadata API',
    capabilities: ['Artefak Asia & Nusantara', 'Fotografi Arkeologi', 'Etnografi'],
    connected: false,
    lastSyncedAt: null,
    syncedActivitiesCount: 0,
    oauthReadyEnvVar: 'SMITHSONIAN_API_KEY',
  },
  {
    id: 'garmin',
    name: 'UNESCO World Heritage Sync',
    protocol: 'HTTPS XML / GeoJSON Feed',
    capabilities: ['Situs Warisan Dunia', 'Warisan Takbenda', 'Memory of the World'],
    connected: false,
    lastSyncedAt: null,
    syncedActivitiesCount: 0,
    oauthReadyEnvVar: 'UNESCO_FEED_TOKEN',
  },
  {
    id: 'apple_health',
    name: 'Arsip Manuskrip & XML Lokal',
    protocol: 'TEI-XML / GPX Heritage Importer',
    capabilities: ['Koordinat Cagar Budaya', 'Metadata Katalog', 'Transkripsi Naskah'],
    connected: false,
    lastSyncedAt: null,
    syncedActivitiesCount: 0,
    oauthReadyEnvVar: 'LOCAL_ARCHIVE_IMPORT',
  },
  {
    id: 'fitbit',
    name: 'Wikidata & Wikimedia Heritage',
    protocol: 'SPARQL & Commons OAuth 2.0',
    capabilities: ['Leksikon Bahasa Daerah', 'Aksara Nusantara', 'Silsilah Sejarah'],
    connected: false,
    lastSyncedAt: null,
    syncedActivitiesCount: 0,
    oauthReadyEnvVar: 'WIKIDATA_ACCESS_TOKEN',
  },
  {
    id: 'vz_green',
    name: 'VZ Green & Ekologi Budaya (green.vz.gay)',
    protocol: 'VZ Ecosystem Bridge',
    capabilities: ['Iklim Situs Cagar Budaya', 'Kearifan Ekologi Adat', 'Indeks Konservasi'],
    connected: false,
    lastSyncedAt: null,
    syncedActivitiesCount: 0,
    oauthReadyEnvVar: 'VZ_GREEN_URL',
  },
];

// Reference Nusantara & World Culinary Heritage Catalog (Cultural gastronomy & ecological footprint)
export const NUSANTARA_MEAL_CATALOG: NusantaraMealItem[] = [
  {
    id: 'meal-oat-pisang',
    nameId: 'Bubur Tinutuan Manado & Daun Kemangi (Warisan Kuliner Sulawesi)',
    nameEn: 'Manadonese Tinutuan Herbal Porridge (Sulawesi Culinary Heritage)',
    serving: '1 mangkuk tradisi (320 g)',
    caloriesKcal: 340,
    proteinG: 12,
    carbsG: 56,
    fatG: 8,
    carbonKgCo2e: 0.34,
    mealTime: 'breakfast',
  },
  {
    id: 'meal-nasi-merah-ayam',
    nameId: 'Nasi Tumpeng Beras Merah & Ayam Ingkung Rempah Jawa',
    nameEn: 'Javanese Red-Rice Tumpeng & Spiced Heritage Chicken',
    serving: '1 porsi (380 g)',
    caloriesKcal: 485,
    proteinG: 39,
    carbsG: 54,
    fatG: 11,
    carbonKgCo2e: 1.05,
    mealTime: 'lunch',
  },
  {
    id: 'meal-tempe-sayur-asem',
    nameId: 'Tempe Ragi Tradisional Warisan Nusantara & Sayur Asem',
    nameEn: 'Traditional Fermented Tempe & Tamarind Heritage Soup',
    serving: '1 porsi (360 g)',
    caloriesKcal: 410,
    proteinG: 21,
    carbsG: 58,
    fatG: 10,
    carbonKgCo2e: 0.42,
    mealTime: 'lunch',
  },
  {
    id: 'meal-ikan-kembung',
    nameId: 'Ikan Kuah Kuning Banda Neira (Rempah Pala & Kunyit Maluku)',
    nameEn: 'Banda Neira Yellow Spiced Fish (Maluku Nutmeg & Turmeric)',
    serving: '1 porsi (350 g)',
    caloriesKcal: 445,
    proteinG: 34,
    carbsG: 46,
    fatG: 13,
    carbonKgCo2e: 0.68,
    mealTime: 'dinner',
  },
  {
    id: 'meal-gado-gado',
    nameId: 'Gado-Gado Betawi & Lawar Sayur Bali',
    nameEn: 'Betawi Gado-Gado & Balinese Botanical Lawar',
    serving: '1 porsi (310 g)',
    caloriesKcal: 365,
    proteinG: 18,
    carbsG: 34,
    fatG: 17,
    carbonKgCo2e: 0.48,
    mealTime: 'dinner',
  },
  {
    id: 'meal-telur-ubi',
    nameId: 'Jamu Kunyit Asam & Ubi Cilembu Panggang Priangan',
    nameEn: 'Traditional Jamu Botanical Elixir & Priangan Roasted Sweet Potato',
    serving: '1 paket sajian (240 g)',
    caloriesKcal: 295,
    proteinG: 15,
    carbsG: 38,
    fatG: 10,
    carbonKgCo2e: 0.36,
    mealTime: 'snack',
  },
];

// Official Indonesian & international cultural preservation institutions directory
export const OFFICIAL_HEALTH_HOTLINES = [
  {
    id: 'kemendikbud-bpk',
    nameId: 'Direktorat Jenderal Kebudayaan & Balai Pelestarian Kebudayaan (BPK)',
    nameEn: 'Directorate General of Culture & Cultural Preservation Centers (BPK)',
    phone: '177 (ULT Kemendikbudristek)',
    descId: 'Layanan pelaporan temuan objek diduga cagar budaya (ODCB), registrasi warisan budaya takbenda, dan fasilitasi komunitas budaya.',
    descEn: 'Official reporting for suspected cultural heritage discoveries, intangible heritage registration, and cultural community facilitation.',
    url: 'https://kebudayaan.kemdikbud.go.id/',
  },
  {
    id: 'perpusnas-naskah',
    nameId: 'Perpustakaan Nasional RI — Pusat Pernaskahan Nusantara (Khastara)',
    nameEn: 'National Library of Indonesia — Nusantara Manuscript Center (Khastara)',
    phone: '0800-1-737787',
    descId: 'Akses koleksi digital ribuan naskah kuno Nusantara (Babad, Hikayat, Lontara, Kakawin) dan layanan konservasi filologi.',
    descEn: 'Open digital access to thousands of ancient archipelago manuscripts (Babad, Hikayat, Lontara, Kakawin) and philological conservation.',
    url: 'https://khastara.perpusnas.go.id/',
  },
  {
    id: 'badan-bahasa',
    nameId: 'Badan Pengembangan dan Pembinaan Bahasa (Peta Bahasa Daerah)',
    nameEn: 'Agency for Language Development and Cultivation (Regional Languages Map)',
    phone: '(021) 4706287',
    descId: 'Dokumentasi 718+ bahasa daerah di Indonesia, program Revitalisasi Bahasa Daerah (Tunas Bahasa Ibu), dan KBBI daring.',
    descEn: 'Documentation of 718+ regional languages in Indonesia, Mother-Tongue Revitalization programs, and the official dictionary.',
    url: 'https://petabahasa.kemdikbud.go.id/',
  },
  {
    id: 'unesco-ich',
    nameId: 'UNESCO World Heritage & Intangible Cultural Heritage Centre',
    nameEn: 'UNESCO World Heritage & Intangible Cultural Heritage Centre',
    phone: 'UNESCO Paris / Jakarta Office',
    descId: 'Registri internasional Situs Warisan Dunia, Warisan Budaya Takbenda Kemanusiaan, dan Memory of the World.',
    descEn: 'International registry for World Heritage Sites, Intangible Cultural Heritage of Humanity, and Memory of the World.',
    url: 'https://ich.unesco.org/',
  },
];

// Built-in GPX heritage trail sample (Borobudur–Mendut–Pawon Cultural Corridor)
export const SAMPLE_GPX_TRACK = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="VZ Culture Heritage Trail">
  <trk>
    <name>Jalur Cagar Budaya Borobudur - Pawon - Mendut</name>
    <trkseg>
      <trkpt lat="-7.6079" lon="110.2038"><ele>265</ele><time>2026-12-05T05:30:00Z</time></trkpt>
      <trkpt lat="-7.6062" lon="110.2124"><ele>258</ele><time>2026-12-05T05:35:00Z</time></trkpt>
      <trkpt lat="-7.6061" lon="110.2195"><ele>252</ele><time>2026-12-05T05:41:00Z</time></trkpt>
      <trkpt lat="-7.6054" lon="110.2248"><ele>249</ele><time>2026-12-05T05:47:00Z</time></trkpt>
      <trkpt lat="-7.6048" lon="110.2300"><ele>246</ele><time>2026-12-05T05:53:00Z</time></trkpt>
    </trkseg>
  </trk>
</gpx>`;
