import { useWeatherStore } from '../../store/weatherStore';
import { useSettingsStore } from '../../store/settingsStore';
import { formatWind, windDirectionLabel } from '../../utils/temperature';
import Temperature from '../common/Temperature';

const WeatherDetails = () => {
  const data = useWeatherStore((s) => s.data);
  const windUnit = useSettingsStore((s) => s.windUnit);

  if (!data) return null;
  const { current, hourly } = data;

  const nowMs = Date.now();
  const upcoming = hourly.filter((h) => new Date(h.time).getTime() >= nowMs);
  const minToday = Math.min(...upcoming.slice(0, 24).map((h) => h.temperature));
  const maxToday = Math.max(...upcoming.slice(0, 24).map((h) => h.temperature));

  const rows: Array<[string, string]> = [
    ['Feels like', ''],
    ['Humidity', `${current.humidity}%`],
    ['Pressure', `${current.pressure} hPa`],
    ['Wind', formatWind(current.windSpeed, windUnit)],
    ['Wind direction', windDirectionLabel(current.windDirection)],
    ['Wind gusts', formatWind(current.windGusts, windUnit)],
    ['Cloud cover', `${current.cloudCover}%`],
    ['Visibility', `${(current.visibility / 1000).toFixed(1)} km`],
    ['Precipitation', `${current.precipitation} mm`],
    ['Min / Max today', ''],
  ];

  return (
    <section className="glass animate-fade-up rounded-4xl p-6" style={{ animationDelay: '160ms' }}>
      <h3 className="label-caps mb-5">Details</h3>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-4">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between border-b border-white/[0.05] pb-2.5">
            <dt className="text-sm text-slate-400">{label}</dt>
            <dd className="text-sm font-medium text-white">
              {label === 'Feels like' ? (
                <Temperature celsius={current.apparentTemperature} />
              ) : label === 'Min / Max today' ? (
                <>
                  <Temperature celsius={minToday} className="text-slate-400" />{' '}
                  / <Temperature celsius={maxToday} />
                </>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default WeatherDetails;
