import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { City } from '../types/city';

interface FavoritesState {
  cities: City[];
  addFavorite: (city: City) => void;
  removeFavorite: (cityId: string) => void;
  isFavorite: (cityId: string) => boolean;
  reorderFavorites: (from: number, to: number) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      cities: [],
      addFavorite: (city) => {
        if (!get().cities.some((c) => c.id === city.id)) {
          set({ cities: [...get().cities, city] });
        }
      },
      removeFavorite: (cityId) =>
        set({ cities: get().cities.filter((c) => c.id !== cityId) }),
      isFavorite: (cityId) => get().cities.some((c) => c.id === cityId),
      reorderFavorites: (from, to) => {
        const cities = [...get().cities];
        const [moved] = cities.splice(from, 1);
        cities.splice(to, 0, moved);
        set({ cities });
      },
    }),
    { name: 'atmos-favorites' }
  )
);
