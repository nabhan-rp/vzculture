'use client';

import { RefreshCw, MapPin, Wind, Thermometer, Droplets, Sun } from 'lucide-react';
import { MONITORED_CITIES } from '@/lib/environmentMonitor';
import type { EnvironmentReadinessData, Language, PortalService } from '@/lib/types';

interface EnvironmentReadinessBarProps {
  portal: PortalService;
  lang: Language;
  cityId: string;
  data: EnvironmentReadinessData;
  loading: boolean;
  onChangeCity: (nextCityId: string) => void;
  onRefresh: () => void;
}

export function EnvironmentReadinessBar({
  portal,
  lang,
  cityId,
  data,
  loading,
  onChangeCity,
  onRefresh,
}: EnvironmentReadinessBarProps) {
  const readinessLabel =
    data.readiness.level === 'optimal'
      ? lang === 'id'
        ? 'Kondisi Konservasi & Kunjungan Optimal'
        : 'Optimal Conservation & Field Visit'
      : data.readiness.level === 'caution'
        ? lang === 'id'
          ? 'Waspada Kelembapan / UV · Pagi & Sore'
          : 'Moderate UV / Humidity · Morning/Evening'
        : lang === 'id'
          ? 'Disarankan Kunjungan Galeri Dalam Ruang'
          : 'Indoor Gallery Visit Recommended';

  const readinessTone =
    data.readiness.level === 'optimal'
      ? 'text-emerald-700 dark:text-emerald-400'
      : data.readiness.level === 'caution'
        ? 'text-amber-700 dark:text-amber-400'
        : 'text-rose-700 dark:text-rose-400';

  const cultureConservationNoteId =
    data.readiness.level === 'optimal'
      ? 'Suhu, kelembapan, dan kualitas udara mendukung observasi situs candi terbuka maupun konservasi fasad batu.'
      : data.readiness.level === 'caution'
        ? 'Paparan UV atau kelembapan cukup tinggi — jadwalkan observasi situs terbuka pada pagi/sore hari dan jaga sirkulasi ruang penyimpanan lontar.'
        : 'Kelembapan atau partikel udara tinggi — utamakan kunjungan ruang galeri museum tertutup dan pantau dehumidifikasi ruang naskah kuno.';

  const cultureConservationNoteEn =
    data.readiness.level === 'optimal'
      ? 'Temperature, humidity, and air quality are optimal for open-air heritage site observation and stone facade stability.'
      : data.readiness.level === 'caution'
        ? 'Elevated UV or relative humidity — schedule open-air site visits for morning/late afternoon and monitor palm-leaf manuscript storage humidity.'
        : 'High humidity or particulate levels — prioritize climate-controlled indoor museum galleries and verify archival dehumidification.';

  const advice =
    portal === 'culture'
      ? lang === 'id'
        ? `Kondisi mikroklimat kawasan cagar budaya ${data.cityName} (${data.weather.temperatureC}°C, kelembapan ${data.weather.humidityPct}%, AQI ${data.airQuality.usAqi}). ${cultureConservationNoteId}`
        : `Microclimate conditions across the ${data.cityName} heritage zone (${data.weather.temperatureC}°C, ${data.weather.humidityPct}% RH, AQI ${data.airQuality.usAqi}). ${cultureConservationNoteEn}`
      : portal === 'fit'
        ? lang === 'id'
          ? data.readiness.fitAdviceId
          : data.readiness.fitAdviceEn
        : lang === 'id'
          ? data.readiness.healthAdvisoryId
          : data.readiness.healthAdvisoryEn;

  const maxAqi = Math.max(100, ...data.hourlyAqi.map((h) => h.aqi));

  return (
    <section
      aria-label={
        lang === 'id'
          ? 'Pemantauan Iklim & Konservasi Kawasan Cagar Budaya VZ Green'
          : 'VZ Green Heritage Site Climate & Conservation Readiness'
      }
      className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 sm:p-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-stone-100 dark:border-stone-800">
        <div>
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {lang === 'id'
              ? 'Integrasi Ekologi Budaya VZ Green (Open-Meteo)'
              : 'VZ Green Cultural Ecology Intelligence (Open-Meteo)'}
            <span aria-hidden="true"> · </span>
            <span>
              {data.sourceMode === 'live_open_meteo'
                ? lang === 'id'
                  ? 'Data Langsung'
                  : 'Live Telemetry'
                : lang === 'id'
                  ? 'Referensi Lokal'
                  : 'Cached Baseline'}
            </span>
          </p>
          <h2 className="mt-1 font-display text-lg font-semibold text-stone-900 dark:text-white flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span>
              {lang === 'id'
                ? 'Iklim & Kesiapan Konservasi Kawasan Cagar Budaya'
                : 'Heritage Zone Microclimate & Conservation Readiness'}
            </span>
            <span className={`text-sm font-semibold ${readinessTone}`}>
              {readinessLabel} ({data.readiness.score}/100)
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="env-city-select" className="sr-only">
            {lang === 'id' ? 'Pilih Kawasan Cagar Budaya' : 'Select Heritage Zone City'}
          </label>
          <div className="relative flex items-center">
            <MapPin className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
            <select
              id="env-city-select"
              value={cityId}
              onChange={(e) => onChangeCity(e.target.value)}
              className="pl-9 pr-8 py-2 text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-700/30"
            >
              {MONITORED_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}, {c.province}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            aria-label={lang === 'id' ? 'Segarkan data iklim situs' : 'Refresh site climate data'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="whitespace-nowrap">
              {lang === 'id' ? 'Segarkan' : 'Refresh'}
            </span>
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Metrics Grid */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-lg bg-stone-50 dark:bg-stone-950/60">
            <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
              <Wind className="w-3.5 h-3.5" />
              <span>US AQI</span>
            </div>
            <p className="mt-1 font-mono text-2xl font-semibold text-stone-900 dark:text-white tabular-nums">
              {data.airQuality.usAqi}
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400 font-mono tabular-nums">
              PM2.5 {data.airQuality.pm25} µg/m³
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-stone-50 dark:bg-stone-950/60">
            <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
              <Thermometer className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Suhu & Kelembapan' : 'Temp & Humidity'}</span>
            </div>
            <p className="mt-1 font-mono text-2xl font-semibold text-stone-900 dark:text-white tabular-nums">
              {data.weather.temperatureC}°C
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400 font-mono tabular-nums">
              RH {data.weather.humidityPct}% · {data.weather.windSpeedKmh} km/j
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-stone-50 dark:bg-stone-950/60">
            <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
              <Sun className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Paparan UV & CO2' : 'UV Exposure & CO2'}</span>
            </div>
            <p className="mt-1 font-mono text-2xl font-semibold text-stone-900 dark:text-white tabular-nums">
              UV {data.weather.uvIndex}
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400 font-mono tabular-nums">
              CO₂ {data.airQuality.co2Ppm} ppm
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-stone-50 dark:bg-stone-950/60">
            <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
              <Droplets className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Stabilitas Naskah/Batu' : 'Artifact RH Buffer'}</span>
            </div>
            <p className="mt-1 font-mono text-2xl font-semibold text-stone-900 dark:text-white tabular-nums">
              {data.weather.humidityPct <= 75 ? 'Stabil' : 'Lembap'}
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              {lang === 'id' ? 'Konservasi batu & lontar' : 'Stone & palm-leaf preservation'}
            </p>
          </div>
        </div>

        {/* Mini Hourly AQI Window Chart + Advisory */}
        <div className="lg:col-span-4 space-y-3">
          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">{advice}</p>
          <div className="pt-1">
            <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 mb-1.5">
              <span>{lang === 'id' ? 'Jendela Iklim Situs Hari Ini' : 'Today Site Climate Window'}</span>
              <a
                href="https://green.vz.gay/carbon"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-stone-300 hover:text-stone-900 dark:hover:text-white"
              >
                green.vz.gay
              </a>
            </div>
            <div className="grid grid-cols-6 gap-1.5 items-end h-12">
              {data.hourlyAqi.map((slot) => {
                const heightPct = Math.max(18, Math.round((slot.aqi / maxAqi) * 100));
                const barTone =
                  slot.aqi <= 50
                    ? 'bg-emerald-600 dark:bg-emerald-400'
                    : slot.aqi <= 100
                      ? 'bg-amber-600 dark:bg-amber-400'
                      : 'bg-rose-600 dark:bg-rose-400';
                return (
                  <div key={slot.hour} className="flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      title={`${slot.hour} · AQI ${slot.aqi} · ${slot.tempC}°C`}
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-sm ${barTone} opacity-85`}
                    />
                    <span className="text-[10px] font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                      {slot.hour.slice(0, 2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
