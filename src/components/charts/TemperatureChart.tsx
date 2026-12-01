import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useWeatherStore } from '../../store/weatherStore';
import { useSettingsStore } from '../../store/settingsStore';
import { formatHour } from '../../utils/dateFormatter';
import { celsiusToFahrenheit } from '../../utils/temperature';

const TemperatureChart = () => {
  const data = useWeatherStore((s) => s.data);
  const unit = useSettingsStore((s) => s.temperatureUnit);

  if (!data) return null;

  const nowMs = Date.now();
  const series = data.hourly
    .filter((h) => new Date(h.time).getTime() >= nowMs)
    .slice(0, 24)
    .map((h) => ({
      time: formatHour(h.time),
      value: unit === 'fahrenheit' ? celsiusToFahrenheit(h.temperature) : h.temperature,
    }));

  if (series.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Temperature (°{unit === 'celsius' ? 'C' : 'F'})
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={series} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
          <defs>
            <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
          <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
          <Tooltip
            contentStyle={{
              background: '#0f172a',
              border: '1px solid #334155',
              borderRadius: '12px',
              color: '#f1f5f9',
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#0ea5e9"
            strokeWidth={2}
            fill="url(#tempFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TemperatureChart;
