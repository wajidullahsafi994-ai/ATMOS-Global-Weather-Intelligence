import { useWeatherStore } from '../../store/weatherStore';
import WeatherIcon from '../common/WeatherIcon';
import Temperature from '../common/Temperature';
import { relativeDay, formatDateShort } from '../../utils/dateFormatter';

const WeeklyForecast = () => {
  const data = useWeatherStore((s) => s.data);
  const daily = data?.daily ?? [];

  if (daily.length === 0) return null;

  const weekMin = Math.min(...daily.map((d) => d.minTemperature));
  const weekMax = Math.max(...daily.map((d) => d.maxTemperature));
  const range = Math.max(weekMax - weekMin, 1);

  return (
    <section className="animate-fade-up glass rounded-4xl p-6" style={{ animationDelay: '120ms' }}>
      <h3 className="label-caps mb-4">7-day forecast</h3>
      <ul className="divide-y divide-white/[0.05]">
        {daily.map((d) => {
          const barStart = ((d.minTemperature - weekMin) / range) * 100;
          const barWidth = Math.max(
            ((d.maxTemperature - d.minTemperature) / range) * 100,
            6
          );
          return (
            <li key={d.date} className="group flex items-center gap-4 py-3.5">
              <div className="w-20">
                <p className="text-sm font-medium text-white">{relativeDay(d.date)}</p>
                <p className="text-[11px] text-slate-500">{formatDateShort(d.date)}</p>
              </div>
              <WeatherIcon condition={d.condition} size={32} />
              <span className="ml-auto text-[11px] tabular-nums text-atmos-400/80">
                {d.precipitationProbability}%
              </span>
              <Temperature celsius={d.minTemperature} className="display-num text-slate-500" />
              <div className="relative h-1 w-20 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="absolute h-full rounded-full"
                  style={{
                    left: `${barStart}%`,
                    width: `${barWidth}%`,
                    background:
                      'linear-gradient(90deg, #4CC9F0, #FBBF24)',
                  }}
                />
              </div>
              <Temperature celsius={d.maxTemperature} className="display-num text-white" />
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default WeeklyForecast;
