import { useEffect, useState } from 'react';
import { cachedCityImage } from '../services/cityImageService';
import { City } from '../types/city';
import { FALLBACK_IMAGES } from '../utils/imageFallback';
import { WeatherCondition } from '../types/weather';

export const useCityImage = (city: City | null, condition: WeatherCondition = 'clear') => {
  const [url, setUrl] = useState<string>(FALLBACK_IMAGES[condition]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!city) {
      setUrl(FALLBACK_IMAGES[condition]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    cachedCityImage(city)
      .then((found) => {
        if (!cancelled) setUrl(found ?? FALLBACK_IMAGES[condition]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [city?.id, city?.name]); // eslint-disable-line react-hooks/exhaustive-deps

  return { imageUrl: url, loading };
};
