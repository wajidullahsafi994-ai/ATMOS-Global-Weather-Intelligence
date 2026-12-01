import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { City, SearchHistoryEntry } from '../types/city';
import { WeatherData } from '../types/weather';

interface WeatherState {
  selectedCity: City | null;
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;
  searchHistory: SearchHistoryEntry[];
  selectCity: (city: City) => void;
  setData: (data: WeatherData | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  pushSearch: (city: City) => void;
  clearSearchHistory: () => void;
}

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set, get) => ({
      selectedCity: null,
      data: null,
      loading: false,
      error: null,
      lastUpdated: null,
      searchHistory: [],
      selectCity: (city) => {
        set({ selectedCity: city, error: null });
        get().pushSearch(city);
      },
      setData: (data) =>
        set({ data, lastUpdated: data ? Date.now() : null, loading: false }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error, loading: false }),
      pushSearch: (city) => {
        const history = get().searchHistory.filter((e) => e.city.id !== city.id);
        set({ searchHistory: [{ city, searchedAt: Date.now() }, ...history].slice(0, 10) });
      },
      clearSearchHistory: () => set({ searchHistory: [] }),
    }),
    {
      name: 'atmos-weather',
      partialize: (state) => ({
        selectedCity: state.selectedCity,
        searchHistory: state.searchHistory,
      }),
    }
  )
);
