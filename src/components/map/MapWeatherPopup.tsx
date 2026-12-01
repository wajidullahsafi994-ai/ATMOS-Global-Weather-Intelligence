import { useEffect, useState } from 'react';
import { WeatherData } from '../../types/weather';
import { fetchWeather } from '../../services/weatherService';
import { conditionMeta } from '../../utils/weatherCodes';
import { useSettingsStore } from '../../store/settingsStore';
import { formatWind } from '../../utils/temperature';
import Temperature from '../common/Temperature';
import WeatherIcon from '../common/WeatherIcon';
import Skeleton from '../common/Skeleton';

interface Props {
  point: { id: string; name: string; country: string; latitude: number; longitude: number };
  onClose: () => void;
  onSelectCity: () => void;
}

const MapWeatherPopup = ({ point, onClose, onSelectCity }: Props) => {
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const windUnit = useSettingsStore((s) => s.windUnit);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(null);
    fetchWeather(point.latitude, point.longitude)
      .then((d) => !cancelled && setData(d))
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [point.id, point.latitude, point.longitude]);

  return (
    <div className="absolute bottom-6 left-1/2 z-[1000] w-72 -translate-x-1/2 rounded-2xl border border-slate-700 bg-slate-900/95 p-4 shadow-glass backdrop-blur">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-semibold text-white">{point.name}</p>
        <button onClick={onClose} className="text-slate-500 hover:text-white" aria-label="Close">
          ✕
        </button>
      </div>

      {error && <p className="text-xs text-red-400">Failed to load: {error}</p>}

      {!data && !error && <Skeleton className="h-24" />}

      {data && (
        <div className="flex items-center gap-3">
          <WeatherIcon
            condition={data.current.condition}
            size={48}
            isDay={data.current.isDay}
          />
          <div>
            <Temperature celsius={data.current.temperature} size="xl" className="text-white" />
            <p className="text-xs text-slate-400">
              {conditionMeta(data.current.condition).label}
            </p>
            <p className="text-xs text-slate-500">
              {formatWind(data.current.windSpeed, windUnit)} · {data.current.humidity}% humidity
            </p>
          </div>
          <button
            onClick={onSelectCity}
            className="ml-auto self-end rounded-lg bg-atmos-500/20 px-3 py-1.5 text-xs font-medium text-atmos-300 transition hover:bg-atmos-500/30"
          >
            View city
          </button>
        </div>
      )}
    </div>
  );
};

export default MapWeatherPopup;
