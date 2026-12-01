import { API_CONFIG, requestParams } from '../config/api';
import { conditionFromCode } from '../utils/weatherCodes';
import { AirQuality, WeatherData } from '../types/weather';

const HOURLY_FIELDS = [
  'temperature_2m',
  'apparent_temperature',
  'precipitation_probability',
  'precipitation',
  'windspeed_10m',
  'weathercode',
  'is_day',
];

const DAILY_FIELDS = [
  'weathercode',
  'temperature_2m_max',
  'temperature_2m_min',
  'sunrise',
  'sunset',
  'uv_index_max',
  'precipitation_sum',
  'precipitation_probability_max',
  'windspeed_10m_max',
];

interface OpenMeteoResponse {
  current: Record<string, number | string>;
  hourly: Record<string, (number | string)[]>;
  daily: Record<string, (number | string)[]>;
  timezone: string;
}

interface OpenMeteoAirResponse {
  hourly: {
    time: string[];
    pm10: number[];
    pm2_5: number[];
    european_aqi: number[];
    us_aqi: number[];
    ozone: number[];
    nitrogen_dioxide: number[];
  };
}

/**
 * Fetch full weather data for a location.
 * Provider swap point: replace the Open-Meteo URL + mapping when your API key arrives.
 */
export async function fetchWeather(
  latitude: number,
  longitude: number,
  timezone = 'auto'
): Promise<WeatherData> {
  const params = requestParams({
    latitude,
    longitude,
    timezone,
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relativehumidity_2m',
      'surface_pressure',
      'windspeed_10m',
      'winddirection_10m',
      'windgusts_10m',
      'weathercode',
      'is_day',
      'precipitation',
      'cloudcover',
      'visibility',
    ].join(','),
    hourly: HOURLY_FIELDS.join(','),
    daily: DAILY_FIELDS.join(','),
    forecast_days: 7,
  });

  const res = await fetch(`${API_CONFIG.weatherUrl}?${params}`);
  if (!res.ok) throw new Error(`Weather request failed (${res.status})`);
  const raw = (await res.json()) as OpenMeteoResponse;

  const c = raw.current;
  const current = {
    temperature: c.temperature_2m as number,
    apparentTemperature: c.apparent_temperature as number,
    humidity: c.relativehumidity_2m as number,
    pressure: c.surface_pressure as number,
    windSpeed: c.windspeed_10m as number,
    windDirection: c.winddirection_10m as number,
    windGusts: c.windgusts_10m as number,
    isDay: (c.is_day as number) === 1,
    weatherCode: c.weathercode as number,
    condition: conditionFromCode(c.weathercode as number),
    time: c.time as string,
    precipitation: c.precipitation as number,
    cloudCover: c.cloudcover as number,
    visibility: c.visibility as number,
    uvIndex: 0, // current uv not offered; daily max is used on the dashboard
  };

  const h = raw.hourly;
  const hourly = (h.time as string[]).map((time, i) => ({
    time,
    temperature: h.temperature_2m[i] as number,
    apparentTemperature: h.apparent_temperature[i] as number,
    precipitationProbability: (h.precipitation_probability?.[i] ?? 0) as number,
    precipitation: h.precipitation[i] as number,
    windSpeed: h.windspeed_10m[i] as number,
    weatherCode: h.weathercode[i] as number,
    condition: conditionFromCode(h.weathercode[i] as number),
    isDay: (h.is_day[i] as number) === 1,
  }));

  const d = raw.daily;
  const daily = (d.time as string[]).map((date, i) => ({
    date,
    maxTemperature: d.temperature_2m_max[i] as number,
    minTemperature: d.temperature_2m_min[i] as number,
    maxWind: d.windspeed_10m_max[i] as number,
    precipitationSum: d.precipitation_sum[i] as number,
    precipitationProbability: (d.precipitation_probability_max?.[i] ?? 0) as number,
    sunrise: d.sunrise[i] as string,
    sunset: d.sunset[i] as string,
    weatherCode: d.weathercode[i] as number,
    condition: conditionFromCode(d.weathercode[i] as number),
    uvIndexMax: d.uv_index_max[i] as number,
  }));

  return { current, hourly, daily, timezone: raw.timezone };
}

export async function fetchAirQuality(
  latitude: number,
  longitude: number
): Promise<AirQuality> {
  const params = requestParams({
    latitude,
    longitude,
    hourly: 'pm10,pm2_5,european_aqi,us_aqi,ozone,nitrogen_dioxide',
    forecast_days: 1,
    timezone: 'auto',
  });

  const res = await fetch(`${API_CONFIG.airQualityUrl}?${params}`);
  if (!res.ok) throw new Error(`Air quality request failed (${res.status})`);
  const raw = (await res.json()) as OpenMeteoAirResponse;

  // Use the hour closest to now
  const now = Date.now();
  let idx = 0;
  let bestDiff = Infinity;
  (raw.hourly.time || []).forEach((t, i) => {
    const diff = Math.abs(new Date(t + 'Z').getTime() - now);
    if (diff < bestDiff) {
      bestDiff = diff;
      idx = i;
    }
  });

  return {
    pm10: raw.hourly.pm10?.[idx] ?? 0,
    pm2_5: raw.hourly.pm2_5?.[idx] ?? 0,
    europeanAqi: raw.hourly.european_aqi?.[idx] ?? 0,
    usAqi: raw.hourly.us_aqi?.[idx] ?? 0,
    ozone: raw.hourly.ozone?.[idx] ?? 0,
    nitrogenDioxide: raw.hourly.nitrogen_dioxide?.[idx] ?? 0,
  };
}

/** Fetch current temperature for many points (used by the world map).
 *  Open-Meteo accepts comma-joined coordinates and returns an array,
 *  so all points are fetched in a single request. */
export async function fetchBulkTemperatures(
  points: { latitude: number; longitude: number }[]
): Promise<(number | null)[]> {
  if (points.length === 0) return [];
  try {
    const params = requestParams({
      latitude: points.map((p) => p.latitude).join(','),
      longitude: points.map((p) => p.longitude).join(','),
      current: 'temperature_2m',
    });
    const res = await fetch(`${API_CONFIG.weatherUrl}?${params}`);
    if (!res.ok) throw new Error(String(res.status));
    const raw = (await res.json()) as
      | { current: { temperature_2m: number } }
      | Array<{ current: { temperature_2m: number } }>;

    const list = Array.isArray(raw) ? raw : [raw];
    return points.map((_, i) => list[i]?.current?.temperature_2m ?? null);
  } catch {
    return points.map(() => null);
  }
}
