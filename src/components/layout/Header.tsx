import { Moon, Sun, Search } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { useSettingsStore } from '../../store/settingsStore';

interface Props {
  onSearchClick: () => void;
}

const Header = ({ onSearchClick }: Props) => {
  const { selectedCity } = useWeatherStore();
  const { darkMode, setDarkMode, temperatureUnit, setTemperatureUnit } = useSettingsStore();

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center gap-4 px-6 bg-navy-950/80 backdrop-blur-xl border-b border-navy-800/50">
      {/* Search Bar */}
      <button
        onClick={onSearchClick}
        className="flex-1 max-w-2xl flex items-center gap-3 px-5 py-3 bg-navy-800/40 hover:bg-navy-800/60 border border-navy-700/50 rounded-full text-left transition-all duration-200"
      >
        <Search className="w-4 h-4 text-gray-400" strokeWidth={2} />
        {selectedCity ? (
          <span className="text-sm text-gray-300">
            {selectedCity.name}
          </span>
        ) : (
          <span className="text-sm text-gray-500">Search cities...</span>
        )}
        <kbd className="ml-auto hidden sm:block px-2 py-1 text-xs text-gray-500 bg-navy-900/50 border border-navy-700/50 rounded">
          /
        </kbd>
      </button>

      {/* Temperature Unit Toggle */}
      <div className="flex items-center gap-1 bg-navy-800/40 border border-navy-700/50 rounded-full p-1">
        <button
          onClick={() => setTemperatureUnit('celsius')}
          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
            temperatureUnit === 'celsius'
              ? 'bg-primary text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          °C
        </button>
        <button
          onClick={() => setTemperatureUnit('fahrenheit')}
          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
            temperatureUnit === 'fahrenheit'
              ? 'bg-primary text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          °F
        </button>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="flex items-center justify-center w-10 h-10 bg-navy-800/40 hover:bg-navy-800/60 border border-navy-700/50 rounded-full transition-all duration-200"
        aria-label="Toggle theme"
      >
        {darkMode ? (
          <Moon className="w-4 h-4 text-gray-300" strokeWidth={2} />
        ) : (
          <Sun className="w-4 h-4 text-yellow-400" strokeWidth={2} />
        )}
      </button>
    </header>
  );
};

export default Header;
