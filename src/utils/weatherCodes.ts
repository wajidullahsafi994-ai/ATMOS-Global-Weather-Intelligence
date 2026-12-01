import { WeatherCondition } from '../types/weather';

/**
 * WMO weather interpretation codes (used by Open-Meteo).
 * When you plug in a custom API, map its codes/conditions to these.
 */
const WMO_MAP: Record<number, WeatherCondition> = {
  0: 'clear',
  1: 'clear',
  2: 'partly-cloudy',
  3: 'cloudy',
  45: 'fog',
  48: 'fog',
  51: 'drizzle',
  53: 'drizzle',
  55: 'drizzle',
  56: 'sleet',
  57: 'sleet',
  61: 'rain',
  63: 'rain',
  65: 'rain',
  66: 'sleet',
  67: 'sleet',
  71: 'snow',
  73: 'snow',
  75: 'snow',
  77: 'snow',
  80: 'rain',
  81: 'rain',
  82: 'rain',
  85: 'snow',
  86: 'snow',
  95: 'thunderstorm',
  96: 'thunderstorm',
  99: 'thunderstorm',
};

export const conditionFromCode = (code: number): WeatherCondition =>
  WMO_MAP[code] ?? 'clear';

export interface ConditionMeta {
  label: string;
  icon: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'storm';
}

const CONDITION_META: Record<WeatherCondition, ConditionMeta> = {
  clear: { label: 'Clear', icon: 'sunny' },
  'partly-cloudy': { label: 'Partly cloudy', icon: 'cloudy' },
  cloudy: { label: 'Cloudy', icon: 'cloudy' },
  fog: { label: 'Fog', icon: 'cloudy' },
  drizzle: { label: 'Drizzle', icon: 'rainy' },
  rain: { label: 'Rain', icon: 'rainy' },
  snow: { label: 'Snow', icon: 'snowy' },
  sleet: { label: 'Sleet', icon: 'snowy' },
  thunderstorm: { label: 'Thunderstorm', icon: 'storm' },
  hail: { label: 'Hail', icon: 'storm' },
};

export const conditionMeta = (condition: WeatherCondition): ConditionMeta =>
  CONDITION_META[condition];
