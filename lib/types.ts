export type PortalService = 'culture' | 'fit' | 'health';
export type PortalHost = 'culture.vz.gay' | 'fit.vz.gay' | 'health.vz.gay';
export type Language = 'id' | 'en';
export type ThemeMode = 'light' | 'dark';

// ============================================================================
// VZ Culture (culture.vz.gay) — Core Cultural Education & Heritage Types
// ============================================================================

export type CulturePillar =
  | 'history'
  | 'traditions'
  | 'arts'
  | 'languages'
  | 'heritage';

export type WorldRegionId =
  | 'nusantara_sea'
  | 'east_asia'
  | 'mena_africa'
  | 'europe_med'
  | 'americas_oceania';

export type UnescoDesignation =
  | 'intangible_heritage'
  | 'world_heritage_site'
  | 'memory_of_the_world'
  | 'living_tradition';

export interface CulturalHeritageEntry {
  id: string;
  accessionCode: string; // e.g. "VZC-2026-ID-01"
  pillar: CulturePillar;
  region: WorldRegionId;
  countryOrOriginId: string;
  countryOrOriginEn: string;
  eraOrCentury: string;
  unescoStatus: UnescoDesignation;
  unescoYear?: number;
  titleId: string;
  titleEn: string;
  subtitleId: string;
  subtitleEn: string;
  summaryId: string;
  summaryEn: string;
  curatorialEssayId: string[];
  curatorialEssayEn: string[];
  keyElementsId: string[];
  keyElementsEn: string[];
  coordinates: {
    lat: number;
    lon: number;
    placeLabel: string;
  };
}

export interface CuratorialFieldNote {
  id: string;
  recordedAt: string; // ISO date or YYYY-MM-DD
  heritageId: string;
  title: string;
  pillar: CulturePillar;
  region: WorldRegionId;
  reflectionNote: string;
  citationStyle: 'APA' | 'MLA' | 'CHICAGO';
}

export type CulturalStudyCategory =
  | 'cultural_essay'
  | 'tradition_modernity'
  | 'literature_poetics'
  | 'study_module'
  | 'book_review_bulletin';

export interface CulturalStudyArticle {
  id: string;
  slug: string;
  category: CulturalStudyCategory;
  publishedDate: string;
  authorName: string;
  authorAffiliationId: string;
  authorAffiliationEn: string;
  readingMinutes: number;
  titleId: string;
  titleEn: string;
  abstractId: string;
  abstractEn: string;
  paragraphsId: string[];
  paragraphsEn: string[];
  keyConcepts: string[];
  referenceSource: string;
  publicationYear: number;
}

export interface SavedStudyReflection {
  id: string;
  studyId: string;
  studyTitle: string;
  category: CulturalStudyCategory;
  noteBody: string;
  formattedCitation: string;
  savedAt: string;
}

export type ScriptSystemId =
  | 'aksara_jawa'
  | 'aksara_sunda'
  | 'lontara_bugis'
  | 'aksara_bali'
  | 'jawi_pegon'
  | 'ipa_phonetic';

export interface ScriptTransliterationResult {
  inputLatin: string;
  scriptId: ScriptSystemId;
  scriptNameId: string;
  scriptNameEn: string;
  transliteratedOutput: string;
  phoneticIpa: string;
  syllableCount: number;
  syllables: string[];
  historicalOriginId: string;
  historicalOriginEn: string;
}

export interface LanguageFamilySpec {
  id: string;
  familyNameId: string;
  familyNameEn: string;
  geographicSpreadId: string;
  geographicSpreadEn: string;
  estimatedLanguages: number;
  estimatedSpeakersMillions: number;
  representativeLanguages: string[];
  vitalityStatus: 'thriving' | 'vulnerable' | 'endangered';
  sampleEtymology: {
    conceptId: string;
    conceptEn: string;
    cognates: Array<{ lang: string; word: string; script: string }>;
  };
}

export type CulturalForumTopic =
  | 'history_archipelago'
  | 'living_traditions'
  | 'literature_book_review'
  | 'language_script'
  | 'global_exchange';

export interface TimelineReply {
  id: string;
  authorName: string;
  isAnonymous?: boolean;
  body: string;
  createdAt: string;
}

export interface CulturalCommunityPost {
  id: string;
  authorName: string;
  authorHandle: string;
  isAnonymous?: boolean;
  topic: CulturalForumTopic;
  regionLabel?: string;
  referenceWork?: string;
  body: string;
  createdAt: string;
  appreciations: number;
  appreciatedByMe?: boolean;
  replies: TimelineReply[];
}

// ============================================================================
// Compatibility & Shared Ecosystem Types (BMI / Connectors / RSS / Environment)
// ============================================================================

export type BmiStandard = 'asia_pacific' | 'who_global';
export type BiologicalSex = 'male' | 'female';
export type ActivityMultiplierKey = 'sedentary' | 'light' | 'moderate' | 'active' | 'athlete';

export type BmiCategoryCode =
  | 'underweight'
  | 'normal'
  | 'overweight'
  | 'obese_1'
  | 'obese_2';

export interface BmiLogEntry {
  id: string;
  recordedAt: string; // ISO date or YYYY-MM-DD
  weightKg: number;
  heightCm: number;
  bmi: number;
  standard: BmiStandard;
  category: BmiCategoryCode;
  waistCm?: number;
  note?: string;
  // Cultural field-note metadata stored alongside local device records
  heritageTitle?: string;
  pillar?: CulturePillar;
  region?: WorldRegionId;
}

export type WorkoutCategory =
  | 'running'
  | 'cycling'
  | 'strength'
  | 'hiit'
  | 'swimming'
  | 'yoga'
  | 'walking';

export type WorkoutIntensity = 'light' | 'moderate' | 'vigorous';

export interface WorkoutEntry {
  id: string;
  date: string;
  title: string;
  category: WorkoutCategory;
  durationMin: number;
  distanceKm?: number;
  elevationM?: number;
  intensity: WorkoutIntensity;
  caloriesKcal: number;
  avgHeartRate?: number;
  source:
    | 'manual'
    | 'timer'
    | 'gpx_import'
    | 'strava'
    | 'google_fit'
    | 'garmin'
    | 'apple_health'
    | 'vz_green';
  notes?: string;
}

export type ConnectorId =
  | 'strava'
  | 'google_fit'
  | 'garmin'
  | 'apple_health'
  | 'fitbit'
  | 'vz_green';

export interface ConnectorSecretFieldSpec {
  key: string;
  labelId: string;
  labelEn: string;
  placeholder: string;
  required: boolean;
  isSecret: boolean;
  helperId: string;
  helperEn: string;
}

export interface MaskedConnectorSecretItem {
  varKey: string;
  maskedPreview: string;
  updatedAt: string;
  algorithm: 'AES-256-GCM';
}

export interface ConnectorVaultSummary {
  providerId: ConnectorId;
  name: string;
  protocol: string;
  capabilities: string[];
  connected: boolean;
  lastSyncedAt: string | null;
  syncedActivitiesCount: number;
  lastSyncStatus?: 'ok' | 'error' | null;
  lastSyncMessage?: string | null;
  configuredVars: MaskedConnectorSecretItem[];
}

export interface FitnessConnector {
  id: ConnectorId;
  name: string;
  protocol: string;
  capabilities: string[];
  connected: boolean;
  lastSyncedAt: string | null;
  syncedActivitiesCount: number;
  oauthReadyEnvVar: string;
  configuredVars?: MaskedConnectorSecretItem[];
  lastSyncStatus?: 'ok' | 'error' | null;
  lastSyncMessage?: string | null;
}

export interface NusantaraMealItem {
  id: string;
  nameId: string;
  nameEn: string;
  serving: string;
  caloriesKcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  carbonKgCo2e: number;
  mealTime: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface LoggedMeal {
  id: string;
  mealId: string;
  nameId: string;
  nameEn: string;
  caloriesKcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  carbonKgCo2e: number;
  loggedAt: string;
}

export type AirQualityLevel =
  | 'good'
  | 'moderate'
  | 'unhealthy_sensitive'
  | 'unhealthy'
  | 'very_unhealthy'
  | 'hazardous';

export type OutdoorReadinessLevel = 'optimal' | 'caution' | 'indoor_recommended';

export interface EnvironmentReadinessData {
  fetchedAt: string;
  sourceMode: 'live_open_meteo' | 'cached_fallback';
  cityId: string;
  cityName: string;
  province: string;
  lat: number;
  lon: number;
  airQuality: {
    usAqi: number;
    pm25: number;
    pm10: number;
    ozone: number;
    co2Ppm: number;
    level: AirQualityLevel;
  };
  weather: {
    temperatureC: number;
    humidityPct: number;
    windSpeedKmh: number;
    uvIndex: number;
  };
  readiness: {
    level: OutdoorReadinessLevel;
    score: number;
    hydrationBonusMl: number;
    fitAdviceId: string;
    fitAdviceEn: string;
    healthAdvisoryId: string;
    healthAdvisoryEn: string;
  };
  hourlyAqi: Array<{ hour: string; aqi: number; tempC: number }>;
}

export type HealthFeedScope = 'national_gov' | 'global_authority' | 'medical_research';

export interface HealthFeedItem {
  id: string;
  sourceId: string;
  sourceName: string;
  scope: HealthFeedScope;
  title: string;
  summary: string;
  url: string;
  publishedAt: string;
  category: string;
}

export interface HealthFeedSourceStatus {
  id: string;
  name: string;
  scope: HealthFeedScope;
  portalUrl: string;
  status: 'live' | 'fallback';
  count: number;
}

export interface HealthFeedsPayload {
  fetchedAt: string;
  items: HealthFeedItem[];
  sources: HealthFeedSourceStatus[];
}

export interface SportsTimelinePost {
  id: string;
  authorName: string;
  authorHandle: string;
  topic: 'running' | 'strength' | 'cycling' | 'nutrition' | 'milestone';
  body: string;
  metricSummary?: string;
  createdAt: string;
  cheers: number;
  cheeredByMe?: boolean;
  replies: TimelineReply[];
}

export type RecoveryTopic =
  | 'injury_rehab'
  | 'mental_wellness'
  | 'post_illness'
  | 'healthy_habits'
  | 'general_support';

export type RecoveryMood = 'improving' | 'steady' | 'need_support' | 'milestone';

export interface RecoveryTimelinePost {
  id: string;
  authorName: string;
  isAnonymous: boolean;
  topic: RecoveryTopic;
  mood: RecoveryMood;
  milestoneLabel?: string;
  body: string;
  createdAt: string;
  encouragements: {
    semangat: number;
    peluk: number;
    bangga: number;
  };
  myReactions?: Array<'semangat' | 'peluk' | 'bangga'>;
  replies: TimelineReply[];
}

export interface DailyWellnessCheckin {
  id: string;
  date: string;
  sleepHours: number;
  waterGlasses: number;
  restingHrBpm: number;
  moodScore: 1 | 2 | 3 | 4 | 5;
  stressLevel: 1 | 2 | 3 | 4 | 5;
  rehabChecklist: {
    mobilityStretch: boolean;
    medicationOrSupplements: boolean;
    screenFreeWindDown: boolean;
    sunlightWalk: boolean;
  };
  note: string;
}
