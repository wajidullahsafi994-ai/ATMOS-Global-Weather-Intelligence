import { useWeatherStore } from '../../store/weatherStore';
import { useAirQuality } from '../../hooks/useWeather';
import { aqiMeta } from '../../services/airQualityService';
import { useSettingsStore } from '../../store/settingsStore';
import { formatWind, windDirectionLabel } from '../../utils/temperature';
import { formatHour } from '../../utils/dateFormatter';

const HighlightCard = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
    <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
      {title}
    </h3>
    {children}
  </div>
);

const WeatherHighlights = () => {
  const city = useWeatherStore((s) => s.selectedCity);
  const data = useWeatherStore((s) => s.data);
  const aqi = useAirQuality(city);
  const windUnit = useSettingsStore((s) => s.windUnit);

  if (!data) return null;

  const { current, daily } = data;
  const today = daily[0];
  const aqiInfo = aqi ? aqiMeta(aqi.europeanAqi) : null;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <HighlightCard title="Sunrise & Sunset">
        <div className="flex items-center justify-around">
          <div className="text-center">
            <p className="text-lg font-medium text-atmos-300">{formatHour(today.sunrise)}</p>
            <p className="text-xs text-slate-500">Sunrise</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-medium text-orange-300">{formatHour(today.sunset)}</p>
            <p className="text-xs text-slate-500">Sunset</p>
          </div>
        </div>
      </HighlightCard>

      <HighlightCard title="Wind">
        <div className="flex items-center gap-4">
          <svg width="44" height="44" viewBox="0 0 24 24" className="text-atmos-400" style={{ transform: `rotate(${current.windDirection}deg)` }}>
            <path d="M12 3v18M12 3l-4 4M12 3l4 4" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
          <div>
            <p className="text-2xl font-medium text-white">
              {formatWind(current.windSpeed, windUnit)}
            </p>
            <p className="text-xs text-slate-500">
              From {windDirectionLabel(current.windDirection)}
            </p>
          </div>
        </div>
      </HighlightCard>

      <HighlightCard title="Air Quality">
        {aqiInfo ? (
          <div className="flex items-center gap-4">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-slate-950"
              style={{ backgroundColor: aqiInfo.color }}
            >
              {Math.round(aqi!.europeanAqi)}
            </span>
            <div>
              <p className="text-lg font-medium text-white">{aqiInfo.label}</p>
              <p className="text-xs text-slate-500">
                PM2.5 {aqi!.pm2_5.toFixed(1)} · PM10 {aqi!.pm10.toFixed(1)}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-500">Air quality unavailable.</p>
        )}
      </HighlightCard>

      <HighlightCard title="UV Index">
        <p className="text-2xl font-medium text-white">{today.uvIndexMax.toFixed(1)}</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-500"
            style={{ width: `${Math.min(today.uvIndexMax * 10, 100)}%` }}
          />
        </div>
      </HighlightCard>
    </div>
  );
};

export default WeatherHighlights;
