import { TemperatureUnit, WindUnit } from '../types/weather';

export const celsiusToFahrenheit = (c: number): number => (c * 9) / 5 + 32;

export const displayTemperature = (celsius: number, unit: TemperatureUnit): number =>
  unit === 'fahrenheit' ? Math.round(celsiusToFahrenheit(celsius)) : Math.round(celsius);

export const formatTemperature = (celsius: number, unit: TemperatureUnit): string =>
  `${displayTemperature(celsius, unit)}°`;

export const kmhToMph = (kmh: number): number => kmh / 1.609344;
export const kmhToMs = (kmh: number): number => kmh / 3.6;

export const displayWind = (kmh: number, unit: WindUnit): number => {
  if (unit === 'mph') return Math.round(kmhToMph(kmh));
  if (unit === 'ms') return Math.round(kmhToMs(kmh));
  return Math.round(kmh);
};

export const formatWind = (kmh: number, unit: WindUnit): string =>
  `${displayWind(kmh, unit)} ${unit === 'kmh' ? 'km/h' : unit === 'mph' ? 'mph' : 'm/s'}`;

export const windDirectionLabel = (degrees: number): string => {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(degrees / 22.5) % 16];
};
