import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TemperatureUnit, WindUnit } from '../types/weather';

interface SettingsState {
  temperatureUnit: TemperatureUnit;
  windUnit: WindUnit;
  use24Hour: boolean;
  darkMode: boolean;
  animationsEnabled: boolean;
  setTemperatureUnit: (unit: TemperatureUnit) => void;
  setWindUnit: (unit: WindUnit) => void;
  setUse24Hour: (value: boolean) => void;
  setDarkMode: (value: boolean) => void;
  setAnimationsEnabled: (value: boolean) => void;
  toggleDarkMode: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      temperatureUnit: 'celsius',
      windUnit: 'kmh',
      use24Hour: false,
      darkMode: false, // Default to light mode
      animationsEnabled: true,
      setTemperatureUnit: (unit) => set({ temperatureUnit: unit }),
      setWindUnit: (unit) => set({ windUnit: unit }),
      setUse24Hour: (value) => set({ use24Hour: value }),
      setDarkMode: (value) => set({ darkMode: value }),
      setAnimationsEnabled: (value) => set({ animationsEnabled: value }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    { name: 'atmos-settings' }
  )
);
