import { useEffect } from 'react';
import { useWeatherStore } from '../store/weatherStore';
import { useThemeStore } from '../store/themeStore';

/**
 * Hook to sync theme with weather data
 * Extracts sunrise/sunset from current weather and updates theme store
 */
export function useThemeSync() {
  const weatherData = useWeatherStore((state) => state.data);
  const selectedCity = useWeatherStore((state) => state.selectedCity);
  const { setSunData, updateResolvedTheme, mode } = useThemeStore();

  useEffect(() => {
    if (!weatherData || !selectedCity) {
      return;
    }

    // Extract sunrise/sunset from weather data
    // Open-Meteo provides sunrise/sunset in the daily data
    const { daily, timezone } = weatherData;
    
    if (daily && daily.length > 0 && daily[0].sunrise && daily[0].sunset) {
      const sunrise = daily[0].sunrise;
      const sunset = daily[0].sunset;
      const tz = timezone || 'UTC';

      // Update theme store with sun data
      setSunData(sunrise, sunset, tz);
    }
  }, [weatherData, selectedCity, setSunData]);

  // Update resolved theme every minute if in AUTO mode
  useEffect(() => {
    if (mode !== 'auto') {
      return;
    }

    const interval = setInterval(() => {
      updateResolvedTheme();
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [mode, updateResolvedTheme]);
}
