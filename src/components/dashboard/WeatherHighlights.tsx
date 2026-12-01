import { ReactNode } from 'react';
import { useWeatherStore } from '../../store/weatherStore';
import { useAirQuality } from '../../hooks/useWeather';
import { aqiMeta } from '../../services/airQualityService';
import { useSettingsStore } from '../../store/settingsStore';
import { formatWind, windDirectionLabel } from '../../utils/temperature';
import { formatHour } from '../../utils/dateFormatter';

const HighlightCard = ({
  title,
  children,
  delay = '0ms',
}: {
  title: string;
  children: ReactNode;
  delay?: string;
}) => (
  <div
    className="glass glass-hover animate-fade-up rounded-4xl p-6"
    style={{ animationDelay: delay }}
  >
    <h3 className="label-caps mb-4">{title}</h3>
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
      <HighlightCard title="Sun" delay="40ms">
        <div className="flex items-center justify-around">
          <div className="text-center">
            <p className="display-num text-2xl text-atmos-400">{formatHour(today.sunrise)}</p>
            <p className="mt-1 text-[11px] text-slate-500">Sunrise</p>
          </div>
          <div className="text-center">
            <p className="display-num text-2xl text-amber-300">{formatHour(today.sunset)}</p>
            <p className="mt-1 text-[11px] text-slate-500">Sunset</p>
          </div>
        </div>
      </HighlightCard>

      <HighlightCard title="Wind" delay="80ms">
        <div className="flex items-center gap-5">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-atmos-500/10 text-atmos-400"
            style={{ transform: `rotate(${current.windDirection}deg)` }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M12 3v18M12 3l-4 4M12 3l4 4" />
            </svg>
          </div>
          <div>
            <p className="display-num text-3xl text-white">
              {formatWind(current.windSpeed, windUnit)}
            </p>
            <p className="text-[11px] text-slate-500">
              From {windDirectionLabel(current.windDirection)} · gusts{' '}
              {formatWind(current.windGusts, windUnit)}
            </p>
          </div>
        </div>
      </HighlightCard>

      <HighlightCard title="Air quality" delay="120ms">
        {aqiInfo ? (
          <div className="flex items-center gap-5">
            <span
              className="display-num flex h-14 w-14 items-center justify-center rounded-2xl text-xl text-night-950"
              style={{ backgroundColor: aqiInfo.color }}
            >
              {Math.round(aqi!.europeanAqi)}
            </span>
            <div>
              <p className="text-lg font-medium text-white">{aqiInfo.label}</p>
              <p className="text-[11px] tabular-nums text-slate-500">
                PM2.5 {aqi!.pm2_5.toFixed(1)} · PM10 {aqi!.pm10.toFixed(1)} · O₃{' '}
                {aqi!.ozone.toFixed(0)}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-500">Air quality unavailable.</p>
        )}
      </HighlightCard>

      <HighlightCard title="UV index" delay="160ms">
        <div className="flex items-center gap-5">
          <p className="display-num text-3xl text-white">{today.uvIndexMax.toFixed(1)}</p>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.min(today.uvIndexMax * 10, 100)}%`,
                background: 'linear-gradient(90deg, #34d399, #fbbf24, #ef4444)',
              }}
            />
          </div>
        </div>
      </HighlightCard>
    </div>
  );
};

export default WeatherHighlights;
