import { useState } from 'react';
import { useWeatherStore } from '../../store/weatherStore';
import { DailyForecastItem } from '../../types/weather';
import { conditionMeta } from '../../utils/weatherCodes';
import { relativeDay, formatHour } from '../../utils/dateFormatter';
import { formatWind } from '../../utils/temperature';
import { useSettingsStore } from '../../store/settingsStore';
import WeatherIcon from '../common/WeatherIcon';
import Temperature from '../common/Temperature';
import Skeleton from '../common/Skeleton';

const ForecastDetails = () => {
  const data = useWeatherStore((s) => s.data);
  const loading = useWeatherStore((s) => s.loading);
  const windUnit = useSettingsStore((s) => s.windUnit);
  const [expandedDate, setExpandedDate] = useState<string | null>(null);

  if (loading) return <Skeleton className="h-96" />;
  const daily = data?.daily ?? [];
  if (daily.length === 0) return null;

  const toggle = (date: string) =>
    setExpandedDate((prev) => (prev === date ? null : date));

  return (
    <div className="space-y-3">
      {daily.map((day: DailyForecastItem) => {
        const expanded = expandedDate === day.date;
        const hours = (data?.hourly ?? []).filter(
          (h) => h.time.startsWith(day.date) && new Date(h.time).getHours() % 3 === 0
        );
        return (
          <div
            key={day.date}
            className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50"
          >
            <button
              onClick={() => toggle(day.date)}
              className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-slate-800/40"
            >
              <div className="w-24">
                <p className="font-medium text-white">{relativeDay(day.date)}</p>
                <p className="text-xs text-slate-500">
                  {conditionMeta(day.condition).label}
                </p>
              </div>
              <WeatherIcon condition={day.condition} size={40} />
              <div className="ml-auto flex items-center gap-4">
                <span className="text-xs text-atmos-300">
                  {day.precipitationProbability}%
                </span>
                <Temperature celsius={day.minTemperature} className="text-slate-400" />
                <Temperature celsius={day.maxTemperature} className="text-white" />
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className={`text-slate-500 transition ${expanded ? 'rotate-180' : ''}`}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </button>

            {expanded && (
              <div className="border-t border-slate-800 p-4">
                <div className="mb-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-slate-500">Sunrise</p>
                    <p className="text-white">{formatHour(day.sunrise)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Sunset</p>
                    <p className="text-white">{formatHour(day.sunset)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Max wind</p>
                    <p className="text-white">{formatWind(day.maxWind, windUnit)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">UV index</p>
                    <p className="text-white">{day.uvIndexMax.toFixed(1)}</p>
                  </div>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {hours.map((h) => (
                    <div
                      key={h.time}
                      className="flex min-w-[64px] flex-col items-center gap-1.5 rounded-xl bg-slate-800/50 p-2"
                    >
                      <span className="text-[11px] text-slate-400">
                        {formatHour(h.time)}
                      </span>
                      <WeatherIcon condition={h.condition} size={24} isDay={h.isDay} />
                      <Temperature celsius={h.temperature} size="sm" className="text-white" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ForecastDetails;
