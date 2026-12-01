import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useWeatherStore } from '../../store/weatherStore';
import { useSettingsStore } from '../../store/settingsStore';
import { formatHour } from '../../utils/dateFormatter';
import { kmhToMph, kmhToMs } from '../../utils/temperature';

const WindChart = () => {
  const data = useWeatherStore((s) => s.data);
  const unit = useSettingsStore((s) => s.windUnit);

  if (!data) return null;

  const convert = (kmh: number) =>
    unit === 'mph' ? kmhToMph(kmh) : unit === 'ms' ? kmhToMs(kmh) : kmh;

  const nowMs = Date.now();
  const series = data.hourly
    .filter((h) => new Date(h.time).getTime() >= nowMs)
    .slice(0, 24)
    .map((h) => ({
      time: formatHour(h.time),
      wind: Math.round(convert(h.windSpeed)),
    }));

  if (series.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Wind ({unit === 'kmh' ? 'km/h' : unit})
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={series} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
          <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
          <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: '#0f172a',
              border: '1px solid #334155',
              borderRadius: '12px',
              color: '#f1f5f9',
            }}
          />
          <Line
            type="monotone"
            dataKey="wind"
            stroke="#34d399"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WindChart;
