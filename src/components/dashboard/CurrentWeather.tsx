import { useWeatherStore } from '../../store/weatherStore';
import { useWeather } from '../../hooks/useWeather';
import { conditionMeta } from '../../utils/weatherCodes';
import { formatDateLong } from '../../utils/dateFormatter';
import { formatWind, windDirectionLabel } from '../../utils/temperature';
import { useSettingsStore } from '../../store/settingsStore';
import { useFavorites } from '../../hooks/useFavorites';
import WeatherIcon from '../common/WeatherIcon';
import Temperature from '../common/Temperature';
import Loading from '../common/Loading';
import ErrorMessage from '../common/ErrorMessage';
import CityBackground from '../city/CityBackground';

const CurrentWeather = () => {
  const city = useWeatherStore((s) => s.selectedCity);
  const { data, loading, error } = useWeather(city);
  const windUnit = useSettingsStore((s) => s.windUnit);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!city) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 text-slate-400">
        <p>Search for a city to see the current weather.</p>
      </div>
    );
  }

  if (loading) return <Loading label="Fetching current weather" />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return null;

  const { current } = data;
  const meta = conditionMeta(current.condition);
  const favorite = isFavorite(city.id);

  return (
    <CityBackground condition={current.condition}>
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-white">
              {city.name}
              <span className="ml-2 text-base font-normal text-slate-300">
                {city.countryCode}
              </span>
            </h1>
            <p className="text-sm text-slate-300">{formatDateLong(current.time)}</p>
            <p className="mt-1 text-lg text-slate-200">{meta.label}</p>
          </div>
          <button
            onClick={() => toggleFavorite(city)}
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            className={`rounded-full p-2.5 transition ${
              favorite
                ? 'bg-atmos-500/30 text-atmos-300'
                : 'bg-black/20 text-slate-300 hover:text-white'
            }`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={favorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M12 21C8 17 4 13.5 4 9.5 4 6.5 6.5 4 9.5 4c1.5 0 2.5.5 2.5.5S13 4 14.5 4C17.5 4 20 6.5 20 9.5c0 4-4 7.5-8 11.5z" />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-6">
          <WeatherIcon condition={current.condition} size={96} isDay={current.isDay} />
          <div>
            <Temperature celsius={current.temperature} size="hero" className="text-white" />
            <p className="text-sm text-slate-300">
              Feels like{' '}
              <Temperature celsius={current.apparentTemperature} className="text-white" />
            </p>
          </div>
          <div className="ml-auto hidden text-right text-sm text-slate-200 sm:block">
            <p>{formatWind(current.windSpeed, windUnit)}</p>
            <p className="text-slate-400">{windDirectionLabel(current.windDirection)}</p>
            <p className="text-slate-400">Gusts {formatWind(current.windGusts, windUnit)}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center sm:grid-cols-6">
          {[
            ['Humidity', `${current.humidity}%`],
            ['Pressure', `${current.pressure} hPa`],
            ['Clouds', `${current.cloudCover}%`],
            ['Precip', `${current.precipitation} mm`],
            ['Visibility', `${(current.visibility / 1000).toFixed(1)} km`],
            ['UV (max today)', String(data.daily[0]?.uvIndexMax ?? '–')],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-black/25 px-2 py-3">
              <p className="text-xs text-slate-400">{label}</p>
              <p className="text-sm font-medium text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </CityBackground>
  );
};

export default CurrentWeather;
