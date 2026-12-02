import { Moon, Sun, Search } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { useSettingsStore } from '../../store/settingsStore';

interface Props {
  onSearchClick: () => void;
}

const Header = ({ onSearchClick }: Props) => {
  const { selectedCity } = useWeatherStore();
  const { darkMode, toggleDarkMode, temperatureUnit, setTemperatureUnit } = useSettingsStore();

  return (
    <header className={`sticky top-0 z-20 flex h-20 items-center gap-4 px-6 backdrop-blur-xl border-b shadow-sm ${
      darkMode
        ? 'bg-slate-800/80 border-slate-700'
        : 'bg-white/80 border-gray-200'
    }`}>
      {/* Search Bar */}
      <button
        onClick={onSearchClick}
        className={`flex-1 max-w-2xl flex items-center gap-3 px-5 py-3 border rounded-full text-left transition-all duration-200 ${
          darkMode
            ? 'bg-slate-700 hover:bg-slate-600 border-slate-600'
            : 'bg-sky-50 hover:bg-sky-100 border-sky-200'
        }`}
      >
        <Search className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} strokeWidth={2} />
        {selectedCity ? (
          <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
            {selectedCity.name}
          </span>
        ) : (
          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Search cities...</span>
        )}
        <kbd className={`ml-auto hidden sm:block px-2 py-1 text-xs border rounded ${
          darkMode
            ? 'text-gray-400 bg-slate-800 border-slate-600'
            : 'text-gray-500 bg-white border-gray-300'
        }`}>
          /
        </kbd>
      </button>

      {/* Temperature Unit Toggle */}
      <div className={`flex items-center gap-1 border rounded-full p-1 ${
        darkMode
          ? 'bg-slate-700 border-slate-600'
          : 'bg-sky-50 border-sky-200'
      }`}>
        <button
          onClick={() => setTemperatureUnit('celsius')}
          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
            temperatureUnit === 'celsius'
              ? 'bg-primary text-white shadow-md'
              : darkMode
              ? 'text-gray-400 hover:text-white'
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
              : darkMode
              ? 'text-gray-400 hover:text-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          °F
        </button>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleDarkMode}
        className={`flex items-center justify-center w-10 h-10 border rounded-full transition-all duration-200 ${
          darkMode
            ? 'bg-slate-700 hover:bg-slate-600 border-slate-600'
            : 'bg-sky-50 hover:bg-sky-100 border-sky-200'
        }`}
        aria-label="Toggle theme"
      >
        {darkMode ? (
          <Moon className="w-4 h-4 text-gray-300" strokeWidth={2} />
        ) : (
          <Sun className="w-4 h-4 text-yellow-500" strokeWidth={2} />
        )}
      </button>
    </header>
  );
};

export default Header;
