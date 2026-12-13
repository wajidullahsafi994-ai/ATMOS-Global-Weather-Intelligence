import { Search, Sun, Moon, Clock as ClockIcon } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { useThemeStore } from '../../store/themeStore';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

interface Props {
  onSearchClick: () => void;
}

// Get route label from pathname
function getRouteLabel(pathname: string): string {
  const routes: Record<string, string> = {
    '/': 'DASHBOARD',
    '/forecast': 'FORECAST',
    '/world-map': 'WORLD MAP',
    '/explore': 'EXPLORE WORLD',
    '/favorites': 'FAVORITES',
    '/air-quality': 'AIR QUALITY',
    '/settings': 'SETTINGS',
  };
  return routes[pathname] || 'WEATHER FIELD STATION';
}

// Format local time for selected city
function formatLocalTime(timezone: string | null, use24Hour: boolean): string {
  try {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      hour: 'numeric',
      minute: '2-digit',
      hour12: !use24Hour,
      timeZone: timezone || undefined,
    };
    return new Intl.DateTimeFormat('en-US', options).format(now);
  } catch {
    // Fallback to local time
    const options: Intl.DateTimeFormatOptions = {
      hour: 'numeric',
      minute: '2-digit',
      hour12: !use24Hour,
    };
    return new Intl.DateTimeFormat('en-US', options).format(new Date());
  }
}

const Header = ({ onSearchClick }: Props) => {
  const location = useLocation();
  const { selectedCity, data } = useWeatherStore();
  const { mode, setMode, resolvedTheme } = useThemeStore();
  const [localTime, setLocalTime] = useState('');
  
  const isNight = resolvedTheme === 'night';
  const routeLabel = getRouteLabel(location.pathname);

  // Update local time every minute
  useEffect(() => {
    const updateTime = () => {
      const timezone = data?.timezone || null;
      setLocalTime(formatLocalTime(timezone, false)); // TODO: get use24Hour from settings
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, [data?.timezone]);

  // Cycle through theme modes: auto -> day -> night -> auto
  const cycleTheme = () => {
    const nextMode = mode === 'auto' ? 'day' : mode === 'day' ? 'night' : 'auto';
    setMode(nextMode);
  };

  return (
    <header 
      className={`sticky top-0 z-20 h-16 flex items-center gap-6 px-6 border-b backdrop-blur-sm transition-colors duration-200 ${
        isNight
          ? 'bg-aura-night-surface/80 border-aura-night-border'
          : 'bg-aura-day-surface/80 border-aura-day-border'
      }`}
    >
      {/* Left: Brand + Route Label */}
      <div className="flex items-center gap-4">
        <div className="flex items-baseline gap-2">
          <span className={`text-sm font-semibold tracking-wide ${
            isNight ? 'text-aura-night-text' : 'text-aura-day-text'
          }`}>
            ATMOS AURA
          </span>
          <span className={`text-xs ${
            isNight ? 'text-aura-night-text opacity-40' : 'text-aura-day-text opacity-40'
          }`}>
            /
          </span>
          <span className={`text-xs tracking-wider ${
            isNight ? 'text-aura-night-text opacity-60' : 'text-aura-day-text opacity-60'
          }`}>
            {routeLabel}
          </span>
        </div>
      </div>

      {/* Center: Search Bar */}
      <button
        onClick={onSearchClick}
        className={`flex-1 max-w-lg flex items-center gap-3 px-4 py-2 border rounded-full text-left transition-all duration-150 touch-target ${
          isNight
            ? 'bg-aura-night-bg/50 hover:bg-aura-night-bg border-aura-night-border hover:border-aura-night-accent/50'
            : 'bg-aura-day-bg/50 hover:bg-aura-day-bg border-aura-day-border hover:border-aura-day-accent/50'
        }`}
        aria-label="Search for a city"
      >
        <Search 
          className={`w-4 h-4 ${isNight ? 'text-aura-night-text opacity-40' : 'text-aura-day-text opacity-40'}`} 
          strokeWidth={2} 
          aria-hidden="true"
        />
        {selectedCity ? (
          <span className={`text-sm ${isNight ? 'text-aura-night-text' : 'text-aura-day-text'}`}>
            {selectedCity.name}
          </span>
        ) : (
          <span className={`text-sm ${isNight ? 'text-aura-night-text opacity-50' : 'text-aura-day-text opacity-50'}`}>
            Search any city
          </span>
        )}
        <kbd 
          className={`ml-auto hidden sm:block px-2 py-0.5 text-xs border rounded ${
            isNight
              ? 'text-aura-night-text opacity-40 bg-aura-night-bg border-aura-night-border'
              : 'text-aura-day-text opacity-40 bg-aura-day-bg border-aura-day-border'
          }`}
        >
          /
        </kbd>
      </button>

      {/* Right: Local Time + Theme Control */}
      <div className="flex items-center gap-4">
        {/* Local Time */}
        {localTime && (
          <div className="hidden md:flex items-center gap-2">
            <span className={`text-xs tracking-wide ${
              isNight ? 'text-aura-night-text opacity-40' : 'text-aura-day-text opacity-40'
            }`}>
              Local time
            </span>
            <div className="flex items-center gap-1.5">
              <ClockIcon 
                className={`w-3.5 h-3.5 ${isNight ? 'text-aura-night-text opacity-60' : 'text-aura-day-text opacity-60'}`} 
                strokeWidth={2}
                aria-hidden="true"
              />
              <time className={`text-sm font-medium tabular-nums ${
                isNight ? 'text-aura-night-text' : 'text-aura-day-text'
              }`}>
                {localTime}
              </time>
            </div>
          </div>
        )}

        {/* Theme Control */}
        <button
          onClick={cycleTheme}
          className={`flex items-center justify-center w-10 h-10 border rounded-full transition-all duration-150 touch-target ${
            isNight
              ? 'bg-aura-night-bg/50 hover:bg-aura-night-bg border-aura-night-border hover:border-aura-night-accent/50'
              : 'bg-aura-day-bg/50 hover:bg-aura-day-bg border-aura-day-border hover:border-aura-day-accent/50'
          }`}
          aria-label={`Theme: ${mode}. Click to change.`}
          title={`Theme: ${mode.toUpperCase()}`}
        >
          {mode === 'auto' ? (
            <div className="relative w-4 h-4">
              <Sun 
                className={`absolute inset-0 w-4 h-4 ${
                  isNight ? 'text-aura-night-text opacity-60' : 'text-aura-day-accent'
                }`} 
                strokeWidth={2}
                aria-hidden="true"
              />
              <Moon 
                className={`absolute inset-0 w-4 h-4 ${
                  isNight ? 'text-aura-night-accent' : 'text-aura-day-text opacity-40'
                }`} 
                strokeWidth={2}
                style={{ clipPath: 'inset(0 50% 0 0)' }}
                aria-hidden="true"
              />
            </div>
          ) : mode === 'day' ? (
            <Sun 
              className={`w-4 h-4 ${isNight ? 'text-aura-night-text opacity-60' : 'text-aura-day-accent'}`} 
              strokeWidth={2}
              aria-hidden="true"
            />
          ) : (
            <Moon 
              className={`w-4 h-4 ${isNight ? 'text-aura-night-accent' : 'text-aura-day-text opacity-60'}`} 
              strokeWidth={2}
              aria-hidden="true"
            />
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
