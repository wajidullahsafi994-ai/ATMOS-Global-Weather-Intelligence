import { useCallback, useEffect, useState } from 'react';
import { useFavoritesStore } from '../store/favoritesStore';
import { City } from '../types/city';
import { fetchWeather } from '../services/weatherService';

export const useFavorites = () => {
  const { cities, addFavorite, removeFavorite, reorderFavorites } = useFavoritesStore();
  const isFavorite = useCallback(
    (cityId: string) => useFavoritesStore.getState().cities.some((c) => c.id === cityId),
    []
  );

  const toggleFavorite = useCallback(
    (city: City) => {
      const exists = useFavoritesStore.getState().cities.some((c) => c.id === city.id);
      if (exists) removeFavorite(city.id);
      else addFavorite(city);
    },
    [addFavorite, removeFavorite]
  );

  return { cities, toggleFavorite, reorderFavorites, isFavorite };
};

export interface FavoriteSnapshot {
  city: City;
  temperature: number | null;
  condition: string | null;
}

/** Loads a compact current-weather snapshot for every favorite city. */
export const useFavoriteSnapshots = (cities: City[]): FavoriteSnapshot[] => {
  const [snapshots, setSnapshots] = useState<FavoriteSnapshot[]>([]);

  useEffect(() => {
    let cancelled = false;
    if (cities.length === 0) {
      setSnapshots([]);
      return;
    }
    Promise.allSettled(
      cities.map(async (city) => {
        const data = await fetchWeather(city.latitude, city.longitude);
        return {
          city,
          temperature: data.current.temperature,
          condition: data.current.condition,
        };
      })
    ).then((results) => {
      if (!cancelled) {
        setSnapshots(
          results.map((r, i) =>
            r.status === 'fulfilled'
              ? r.value
              : { city: cities[i], temperature: null, condition: null }
          )
        );
      }
    });
    return () => {
      cancelled = true;
    };
  }, [cities.map((c) => c.id).join(',')]); // eslint-disable-line react-hooks/exhaustive-deps

  return snapshots;
};
