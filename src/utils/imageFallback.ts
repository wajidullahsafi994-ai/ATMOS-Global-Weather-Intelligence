import { WeatherCondition } from '../types/weather';

export const FALLBACK_IMAGES: Record<WeatherCondition, string> = {
  clear: '/images/default-weather.jpg',
  'partly-cloudy': '/images/default-weather.jpg',
  cloudy: '/images/default-weather.jpg',
  fog: '/images/default-weather.jpg',
  drizzle: '/images/default-weather.jpg',
  rain: '/images/default-weather.jpg',
  snow: '/images/default-weather.jpg',
  sleet: '/images/default-weather.jpg',
  thunderstorm: '/images/default-weather.jpg',
  hail: '/images/default-weather.jpg',
};

/**
 * Returns a safe image URL: the preferred URL when provided, otherwise a
 * condition-appropriate fallback. Also usable as an onError handler target.
 */
export const withFallback = (url: string | undefined, condition: WeatherCondition): string =>
  url && url.trim().length > 0 ? url : FALLBACK_IMAGES[condition];
