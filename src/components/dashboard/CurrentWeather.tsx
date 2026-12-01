import { useWeatherStore } from '../../store/weatherStore';
import { useWeather } from '../../hooks/useWeather';
import { conditionMeta } from '../../utils/weatherCodes';
import { formatDateLong, formatCurrentTime } from '../../utils/dateFormatter';
import { formatWind, windDirectionLabel } from '../../utils/temperature';
import { useSettingsStore } from '../../store/settingsStore';
import { useFavorites } from '../../hooks/useFavorites';
import WeatherOrb from '../common/WeatherOrb';
import Temperature from '../common/Temperature';
import Loading from '../common/Loading';
import ErrorMessage from '../common/ErrorMessage';

const CurrentWeather = () => {
  const city = useWeatherStore((s) => s.selectedCity);
  const { data, loading, error } = useWeather(city);
  const windUnit = useSettingsStore((s) => s.windUnit);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!city) {
    return (
      <div className="glass flex h-72 flex-col items-center justify-center gap-3 rounded-4xl text-slate-400">
        <p className="label-caps">No city selected</p>
        <p className="text-sm">Search for a city to see live conditions.</p>
      </div>
    );
  }

  if (loading) return <Loading label="Fetching current weather" />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return null;

  const { current } = data;
  const meta = conditionMeta(current.condition);
  const favorite = isFavorite(city.id);
  const localTime =
    data.timezone && data.timezone !== 'auto'
      ? formatCurrentTime(data.timezone)
      : null;

  return (
    <section className="glass animate-fade-up relative overflow-hidden rounded-4xl p-6 sm:p-10">
      {/* subtle inner aurora tint per condition */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            current.isDay && current.condition === 'clear'
              ? 'radial-gradient(40rem 24rem at 85% 15%, rgba(251,191,36,0.12), transparent 60%)'
              : 'radial-gradient(40rem 24rem at 85% 15%, rgba(76,201,240,0.1), transparent 60%)',
        }}
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center">
        {/* Left: identity + numbers */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="label-caps">{formatDateLong(current.time)}</p>
              <h1 className="mt-1 flex items-baseline gap-2 text-4xl font-light tracking-tight text-white sm:text-5xl">
                {city.name}
                <span className="text-base font-normal text-slate-500">
                  {city.countryCode}
                </span>
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                {localTime && <span className="tabular-nums">{localTime} · </span>}
                {meta.label}
              </p>
            </div>
            <button
              onClick={() => toggleFavorite(city)}
              aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
              className={`glass glass-hover rounded-2xl p-3 ${
                favorite ? 'text-atmos-400' : 'text-slate-400'
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill={favorite ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M12 21C8 17 4 13.5 4 9.5 4 6.5 6.5 4 9.5 4c1.5 0 2.5.5 2.5.5S13 4 14.5 4C17.5 4 20 6.5 20 9.5c0 4-4 7.5-8 11.5z" />
              </svg>
            </button>
          </div>

          <div className="mt-8 flex items-start gap-4">
            <Temperature
              celsius={current.temperature}
              size="hero"
              className="display-num text-[6rem] leading-[0.9] text-white sm:text-[8rem]"
            />
            <div className="mt-4 space-y-1 text-sm text-slate-400">
              <p>
                Feels{' '}
                <Temperature celsius={current.apparentTemperature} className="text-slate-200" />
              </p>
              <p>
                {formatWind(current.windSpeed, windUnit)}{' '}
                <span className="text-slate-600">
                  {windDirectionLabel(current.windDirection)}
                </span>
              </p>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-x-6 gap-y-4 border-t border-white/[0.06] pt-6 sm:grid-cols-6">
            {[
              ['Humidity', `${current.humidity}%`],
              ['Pressure', `${current.pressure}`],
              ['Clouds', `${current.cloudCover}%`],
              ['Precip', `${current.precipitation}mm`],
              ['Visibility', `${(current.visibility / 1000).toFixed(1)}km`],
              ['UV max', String(data.daily[0]?.uvIndexMax?.toFixed(1) ?? '–')],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="label-caps">{label}</dt>
                <dd className="mt-1 text-sm font-medium tabular-nums text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: 3D orb */}
        <div className="flex items-center justify-center lg:pl-6">
          <WeatherOrb
            condition={current.condition}
            isDay={current.isDay}
            size={260}
            className="animate-float-y"
          />
        </div>
      </div>
    </section>
  );
};

export default CurrentWeather;
