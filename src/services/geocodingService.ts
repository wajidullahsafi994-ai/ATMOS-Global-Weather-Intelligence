import { API_CONFIG, requestParams } from '../config/api';
import { City } from '../types/city';

interface OpenMeteoGeoResult {
  id: number;
  name: string;
  country: string;
  country_code: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone: string;
  population?: number;
}

interface GeoResponse {
  results?: OpenMeteoGeoResult[];
}

const toCity = (r: OpenMeteoGeoResult): City => ({
  id: String(r.id),
  name: r.name,
  country: r.country,
  countryCode: r.country_code,
  admin1: r.admin1,
  latitude: r.latitude,
  longitude: r.longitude,
  timezone: r.timezone,
  population: r.population,
});

/** Search cities by name (Open-Meteo geocoding, no key required). */
export async function searchCities(query: string, count = 8, language = 'en'): Promise<City[]> {
  if (query.trim().length < 2) return [];
  const params = requestParams({ name: query.trim(), count, language, format: 'json' });
  const res = await fetch(`${API_CONFIG.geocodingUrl}?${params}`);
  if (!res.ok) throw new Error(`Geocoding request failed (${res.status})`);
  const data = (await res.json()) as GeoResponse;
  return (data.results ?? []).map(toCity);
}

/** Look up the nearest city for coordinates (used by geolocation). */
export async function reverseGeocode(latitude: number, longitude: number): Promise<City> {
  const params = requestParams({
    latitude,
    longitude,
    localityLanguage: 'en',
  });
  const res = await fetch(`${API_CONFIG.reverseGeocodingUrl}?${params}`);
  if (!res.ok) throw new Error(`Reverse geocoding failed (${res.status})`);
  const data = (await res.json()) as {
    city?: string;
    locality?: string;
    countryName?: string;
    countryCode?: string;
    principalSubdivision?: string;
  };

  const name = data.city || data.locality || 'Current location';
  return {
    id: `geo-${latitude.toFixed(3)},${longitude.toFixed(3)}`,
    name,
    country: data.countryName ?? '',
    countryCode: data.countryCode ?? '',
    admin1: data.principalSubdivision,
    latitude,
    longitude,
    timezone: 'auto',
  };
}
