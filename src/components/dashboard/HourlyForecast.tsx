import { useWeatherStore } from '../../store/weatherStore';
import WeatherIcon from '../common/WeatherIcon';
import Temperature from '../common/Temperature';
import { formatHour } from '../../utils/dateFormatter';
import Skeleton from '../common/Skeleton';

const HourlyForecast = () => {
  const data = useWeatherStore((s) => s.data);
  const loading = useWeatherStore((s) => s.loading);

  if (loading) return <Skeleton className="h-40 rounded-4xl" />;

  const hourly = data?.hourly ?? [];
  const nowMs = Date.now();
  const upcoming = hourly
    .filter((h) => new Date(h.time).getTime() >= nowMs)
    .slice(0, 24);

  if (upcoming.length === 0) return null;

  return (
    <section className="animate-fade-up glass rounded-4xl p-6" style={{ animationDelay: '80ms' }}>
      <h3 className="label-caps mb-5">Next 24 hours</h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {upcoming.map((h, i) => (
          <div
            key={h.time}
            className={`glass glass-hover flex min-w-[76px] flex-col items-center gap-2 rounded-3xl px-3 py-4 ${
              i === 0 ? 'bg-atmos-500/10' : ''
            }`}
          >
            <span className="text-[11px] tabular-nums text-slate-400">
              {i === 0 ? 'Now' : formatHour(h.time)}
            </span>
            <WeatherIcon condition={h.condition} size={30} isDay={h.isDay} />
            <Temperature celsius={h.temperature} size="md" className="display-num text-white" />
            <span className="text-[10px] tabular-nums text-atmos-400/80">
              {h.precipitationProbability}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HourlyForecast;
