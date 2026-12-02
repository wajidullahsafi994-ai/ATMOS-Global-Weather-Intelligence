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
    <header className="sticky top-0 z-20 flex h-20 items-center gap-4 px-6 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      {/* Search Bar */}
      <button
        onClick={onSearchClick}
        className="flex-1 max-w-2xl flex items-center gap-3 px-5 py-3 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-full text-left transition-all duration-200"
      >
        <Search className="w-4 h-4 text-gray-500" strokeWidth={2} />
        {selectedCity ? (
          <span className="text-sm text-gray-700 font-medium">
            {selectedCity.name}
          </span>
        ) : (
          <span className="text-sm text-gray-500">Search cities...</span>
        )}
        <kbd className="ml-auto hidden sm:block px-2 py-1 text-xs text-gray-500 bg-white border border-gray-300 rounded">
          /
        </kbd>
      </button>

      {/* Temperature Unit Toggle */}
      <div className="flex items-center gap-1 bg-sky-50 border border-sky-200 rounded-full p-1">
        <button
          onClick={() => setTemperatureUnit('celsius')}
          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
            temperatureUnit === 'celsius'
              ? 'bg-primary text-white shadow-md'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          °C
        </button>
        <button
          onClick={() => setTemperatureUnit('fahrenheit')}
          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
            temperatureUnit === 'fahrenheit'
              ? 'bg-primary text-white shadow-md'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          °F
        </button>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="flex items-center justify-center w-10 h-10 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-full transition-all duration-200"
        aria-label="Toggle theme"
      >
        {darkMode ? (
          <Moon className="w-4 h-4 text-gray-600" strokeWidth={2} />
        ) : (
          <Sun className="w-4 h-4 text-yellow-500" strokeWidth={2} />
        )}
      </button>
    </header>
  );
};

export default Header;
