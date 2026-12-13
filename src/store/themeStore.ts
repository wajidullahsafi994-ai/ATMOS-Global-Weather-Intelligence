import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'auto' | 'day' | 'night';
export type ResolvedTheme = 'day' | 'night';

interface ThemeState {
  // User preference: auto, day, or night
  mode: ThemeMode;
  
  // Computed theme based on mode + time/location
  resolvedTheme: ResolvedTheme;
  
  // Sunrise/sunset data for AUTO mode
  sunrise: string | null; // ISO time string
  sunset: string | null; // ISO time string
  timezone: string | null; // e.g., "America/New_York"
  
  // Actions
  setMode: (mode: ThemeMode) => void;
  setSunData: (sunrise: string, sunset: string, timezone: string) => void;
  updateResolvedTheme: () => void;
}

/**
 * Determines if current time is during daylight hours
 * based on sunrise/sunset times in the city's timezone
 */
function isDaylight(
  sunrise: string | null,
  sunset: string | null,
  timezone: string | null
): boolean {
  if (!sunrise || !sunset || !timezone) {
    // Fallback: use simple 6am-6pm logic in local time
    const hour = new Date().getHours();
    return hour >= 6 && hour < 18;
  }

  try {
    const now = new Date();
    
    // Parse sunrise/sunset as local times in the target timezone
    // Format expected: "2024-12-01T06:30:00" or "06:30:00"
    const sunriseDate = new Date(sunrise);
    const sunsetDate = new Date(sunset);
    
    return now >= sunriseDate && now < sunsetDate;
  } catch (error) {
    console.error('Error parsing sun data:', error);
    // Fallback
    const hour = new Date().getHours();
    return hour >= 6 && hour < 18;
  }
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: 'auto', // Default to AUTO mode
      resolvedTheme: 'night', // Default resolved theme
      sunrise: null,
      sunset: null,
      timezone: null,

      setMode: (mode) => {
        set({ mode });
        // Immediately update resolved theme when mode changes
        get().updateResolvedTheme();
      },

      setSunData: (sunrise, sunset, timezone) => {
        set({ sunrise, sunset, timezone });
        // Update resolved theme when sun data changes (only relevant for AUTO mode)
        if (get().mode === 'auto') {
          get().updateResolvedTheme();
        }
      },

      updateResolvedTheme: () => {
        const { mode, sunrise, sunset, timezone } = get();
        
        let newResolvedTheme: ResolvedTheme;
        
        switch (mode) {
          case 'day':
            newResolvedTheme = 'day';
            break;
          case 'night':
            newResolvedTheme = 'night';
            break;
          case 'auto':
            newResolvedTheme = isDaylight(sunrise, sunset, timezone) ? 'day' : 'night';
            break;
          default:
            newResolvedTheme = 'night';
        }
        
        set({ resolvedTheme: newResolvedTheme });
        
        // Apply theme to document body
        applyThemeToBody(newResolvedTheme);
      },
    }),
    { 
      name: 'atmos-theme',
      // Don't persist sunrise/sunset/timezone (they should be fetched fresh)
      partialize: (state) => ({ mode: state.mode }),
    }
  )
);

/**
 * Applies the resolved theme to the document body
 */
function applyThemeToBody(theme: ResolvedTheme) {
  const body = document.body;
  
  // Remove all theme classes
  body.classList.remove('day-theme', 'night-theme');
  
  // Add the appropriate theme class
  body.classList.add(`${theme}-theme`);
  
  // Update dark mode class for compatibility
  if (theme === 'day') {
    body.classList.remove('dark');
  } else {
    body.classList.add('dark');
  }
}

// Initialize theme on load
if (typeof window !== 'undefined') {
  const store = useThemeStore.getState();
  store.updateResolvedTheme();
}
