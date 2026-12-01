/**
 * Central API configuration.
 *
 * The app currently uses Open-Meteo (free, no key required). When your API
 * key arrives, either:
 *   1. Set VITE_WEATHER_API_KEY in .env and set VITE_API_PROVIDER=custom,
 *      then adapt the fetchers in src/services/*, or
 *   2. Keep open-meteo (it needs no key).
 *
 * Everything network-related is routed through this file, so swapping
 * providers touches only the services layer.
 */

const env = import.meta.env as Record<string, string | undefined>;

export const API_CONFIG = {
  provider: env.VITE_API_PROVIDER || 'open-meteo',
  apiKey: env.VITE_WEATHER_API_KEY || '',

  weatherUrl: 'https://api.open-meteo.com/v1/forecast',
  airQualityUrl: 'https://air-quality-api.open-meteo.com/v1/air-quality',
  geocodingUrl: 'https://geocoding-api.open-meteo.com/v1/search',
  reverseGeocodingUrl: 'https://api.bigdatacloud.net/data/reverse-geocode-client',
  cityImageSearchUrl: 'https://en.wikipedia.org/w/rest.php/v1/search/page',
  cityImageSummaryUrl: 'https://en.wikipedia.org/api/rest_v1/page/summary',

  get hasApiKey(): boolean {
    return this.apiKey.length > 0;
  },
};

export const API_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json',
};

export const requestParams = (extra: Record<string, string | number | undefined>): string => {
  const params = new URLSearchParams();
  Object.entries({ ...extra }).forEach(([k, v]) => {
    if (v !== undefined) params.set(k, String(v));
  });
  return params.toString();
};
