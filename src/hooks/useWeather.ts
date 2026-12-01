import { useEffect, useState } from 'react';
import { useWeatherStore } from '../store/weatherStore';
import { fetchWeather, fetchAirQuality } from '../services/weatherService';
import { AirQuality } from '../types/weather';

interface Coords {
  latitude: number;
  longitude: number;
}

export const useWeather = (city: Coords | null) => {
  const { data, loading, error, lastUpdated, setData, setLoading, setError } =
    useWeatherStore();

  useEffect(() => {
    if (!city) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchWeather(city.latitude, city.longitude)
      .then((wd) => {
        if (!cancelled) setData(wd);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message || 'Failed to load weather data');
      });

    return () => {
      cancelled = true;
    };
  }, [city?.latitude, city?.longitude]); // eslint-disable-line react-hooks/exhaustive-deps

  return { data, loading, error, lastUpdated };
};

export const useAirQuality = (city: Coords | null): AirQuality | null => {
  const [aqi, setAqi] = useState<AirQuality | null>(null);

  useEffect(() => {
    if (!city) return;
    let cancelled = false;
    setAqi(null);
    fetchAirQuality(city.latitude, city.longitude)
      .then((r) => {
        if (!cancelled) setAqi(r);
      })
      .catch(() => {
        if (!cancelled) setAqi(null);
      });
    return () => {
      cancelled = true;
    };
  }, [city?.latitude, city?.longitude]);

  return aqi;
};
