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
    <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        7-day forecast
      </h3>
      <ul className="divide-y divide-slate-800">
        {daily.map((d) => {
          const barStart = ((d.minTemperature - weekMin) / range) * 100;
          const barWidth = ((d.maxTemperature - d.minTemperature) / range) * 100;
          return (
          <li key={d.date} className="flex items-center gap-4 py-3">
            <div className="w-20">
              <p className="text-sm font-medium text-white">{relativeDay(d.date)}</p>
              <p className="text-xs text-slate-500">{formatDateShort(d.date)}</p>
            </div>
            <WeatherIcon condition={d.condition} size={36} />
            <div className="ml-auto flex items-center gap-4">
              <span className="text-xs text-atmos-300">
                {d.precipitationProbability}%
              </span>
              <Temperature celsius={d.minTemperature} className="text-slate-400" />
              <div className="relative h-1.5 w-16 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="absolute h-full rounded-full bg-gradient-to-r from-atmos-400 to-orange-400"
                  style={{
                    left: `${barStart}%`,
                    width: `${Math.max(barWidth, 6)}%`,
                  }}
                />
              </div>
              <Temperature celsius={d.maxTemperature} className="text-white" />
            </div>
          </li>
          );
        })}
      </ul>
    </section>
  );
};

export default WeeklyForecast;
