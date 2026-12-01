import { useWeatherStore } from '../../store/weatherStore';
import WeatherIcon from '../common/WeatherIcon';
import Temperature from '../common/Temperature';
import { formatHour } from '../../utils/dateFormatter';
import Skeleton from '../common/Skeleton';

const HourlyForecast = () => {
  const data = useWeatherStore((s) => s.data);
  const loading = useWeatherStore((s) => s.loading);

  if (loading) return <Skeleton className="h-40" />;

  const hourly = data?.hourly ?? [];
  const nowMs = Date.now();
  const upcoming = hourly
    .filter((h) => new Date(h.time).getTime() >= nowMs)
    .slice(0, 24);

  if (upcoming.length === 0) return null;

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Next 24 hours
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {upcoming.map((h, i) => (
          <div
            key={h.time}
            className={`flex min-w-[72px] flex-col items-center gap-2 rounded-xl px-3 py-3 ${
              i === 0 ? 'bg-atmos-500/15' : ''
            }`}
          >
            <span className="text-xs text-slate-400">
              {i === 0 ? 'Now' : formatHour(h.time)}
            </span>
            <WeatherIcon condition={h.condition} size={32} isDay={h.isDay} />
            <Temperature celsius={h.temperature} size="sm" className="text-white" />
            <span className="text-[10px] text-atmos-300">
              {h.precipitationProbability}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HourlyForecast;
