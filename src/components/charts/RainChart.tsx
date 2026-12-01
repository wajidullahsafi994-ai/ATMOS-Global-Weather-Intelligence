import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import { useWeatherStore } from '../../store/weatherStore';
import { formatHour } from '../../utils/dateFormatter';

const RainChart = () => {
  const data = useWeatherStore((s) => s.data);
  if (!data) return null;

  const nowMs = Date.now();
  const series = data.hourly
    .filter((h) => new Date(h.time).getTime() >= nowMs)
    .slice(0, 24)
    .map((h) => ({
      time: formatHour(h.time),
      chance: h.precipitationProbability,
      mm: h.precipitation,
    }));

  if (series.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Precipitation
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={series} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
          <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
          <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} unit="%" domain={[0, 100]} />
          <Tooltip
            contentStyle={{
              background: '#0f172a',
              border: '1px solid #334155',
              borderRadius: '12px',
              color: '#f1f5f9',
            }}
          />
          <Bar dataKey="chance" radius={[4, 4, 0, 0]}>
            {series.map((s, i) => (
              <Cell key={i} fill={s.chance > 50 ? '#38bdf8' : '#334155'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RainChart;
