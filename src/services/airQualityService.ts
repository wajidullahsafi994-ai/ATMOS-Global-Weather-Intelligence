import { fetchAirQuality } from './weatherService';
import { AirQuality } from '../types/weather';

export { fetchAirQuality };

export interface AqiMeta {
  label: string;
  color: string;
}

/** European AQI banding. */
export const aqiMeta = (aqi: number): AqiMeta => {
  if (aqi <= 20) return { label: 'Good', color: '#22c55e' };
  if (aqi <= 40) return { label: 'Fair', color: '#84cc16' };
  if (aqi <= 60) return { label: 'Moderate', color: '#eab308' };
  if (aqi <= 80) return { label: 'Poor', color: '#f97316' };
  if (aqi <= 100) return { label: 'Very poor', color: '#ef4444' };
  return { label: 'Extremely poor', color: '#7f1d1d' };
};

export const fetchAirQualityForCity = async (
  latitude: number,
  longitude: number
): Promise<AirQuality | null> => {
  try {
    return await fetchAirQuality(latitude, longitude);
  } catch {
    return null;
  }
};
