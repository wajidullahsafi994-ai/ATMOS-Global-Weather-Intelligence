import { useCallback, useState } from 'react';
import { reverseGeocode } from '../services/geocodingService';
import { City } from '../types/city';

interface GeolocationState {
  city: City | null;
  loading: boolean;
  error: string | null;
  /** Resolves with the located city (or null on failure) and updates state. */
  request: () => Promise<City | null>;
}

export const useGeolocation = (): GeolocationState => {
  const [city, setCity] = useState<City | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback((): Promise<City | null> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        setError('Geolocation is not supported by your browser');
        resolve(null);
        return;
      }
      setLoading(true);
      setError(null);

      const finish = (result: City | null, message: string | null) => {
        setCity(result);
        setError(message);
        setLoading(false);
        resolve(result);
      };

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const found = await reverseGeocode(
              pos.coords.latitude,
              pos.coords.longitude
            );
            finish(found, null);
          } catch (err) {
            finish(null, (err as Error).message);
          }
        },
        (err) => finish(null, err.message),
        { timeout: 10000, maximumAge: 300000 }
      );
    });
  }, []);

  return { city, loading, error, request };
};
