import { useState } from 'react';
import { useWeatherStore } from '../../store/weatherStore';

type TabType = 'temp' | 'rain' | 'wind';

const HourlyChart = () => {
  const [activeTab, setActiveTab] = useState<TabType>('temp');
  const data = useWeatherStore((s) => s.data);
  const hourly = data?.hourly ?? [];

  if (hourly.length === 0) return null;

  // Get next 24 hours
  const nowMs = Date.now();
  const upcoming = hourly
    .filter((h) => new Date(h.time).getTime() >= nowMs)
    .slice(0, 24);

  if (upcoming.length === 0) return null;

  // Sample every 3 hours for display
  const sampled = upcoming.filter((_, i) => i % 3 === 0);

  // Calculate data ranges
  const temps = sampled.map((h) => h.temperature);
  const rain = sampled.map((h) => h.precipitationProbability);
  const wind = sampled.map((h) => h.windSpeed);

  const tempMin = Math.min(...temps);
  const tempMax = Math.max(...temps);

  const rainMax = Math.max(...rain, 1);
  const windMax = Math.max(...wind, 1);

  // Get current peak based on tab
  const getPeakValue = () => {
    if (activeTab === 'temp') {
      const peakIdx = temps.indexOf(tempMax);
      return { value: `${Math.round(tempMax)}°C`, index: peakIdx };
    }
    if (activeTab === 'rain') {
      const peakIdx = rain.indexOf(Math.max(...rain));
      return { value: `${Math.round(Math.max(...rain))}%`, index: peakIdx };
    }
    const peakIdx = wind.indexOf(Math.max(...wind));
    return { value: `${Math.round(Math.max(...wind))} km/h`, index: peakIdx };
  };

  const peak = getPeakValue();

  // Calculate SVG path for area chart
  const width = 400;
  const height = 150;
  const padding = 20;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const getYPosition = (value: number, min: number, max: number) => {
    const range = max - min || 1;
    const normalized = (value - min) / range;
    return padding + chartHeight - normalized * chartHeight;
  };

  const createPath = () => {
    const points = sampled.map((h, i) => {
      const x = padding + (i / (sampled.length - 1)) * chartWidth;
      let y: number;

      if (activeTab === 'temp') {
        y = getYPosition(h.temperature, tempMin, tempMax);
      } else if (activeTab === 'rain') {
        y = getYPosition(h.precipitationProbability, 0, rainMax);
      } else {
        y = getYPosition(h.windSpeed, 0, windMax);
      }

      return { x, y };
    });

    // Create area path
    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`;

    return { linePath, areaPath, points };
  };

  const { linePath, areaPath, points } = createPath();

  return (
    <div className="bg-white backdrop-blur-sm border border-gray-200 rounded-3xl p-6 shadow-lg">
      {/* Header with tabs */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">24-Hour Temperature</h3>
        
        {/* Tabs */}
        <div className="flex items-center gap-1 bg-sky-50 border border-sky-200 rounded-full p-1">
          <button
            onClick={() => setActiveTab('temp')}
            className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
              activeTab === 'temp'
                ? 'bg-primary text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Temp
          </button>
          <button
            onClick={() => setActiveTab('rain')}
            className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
              activeTab === 'rain'
                ? 'bg-primary text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Rain
          </button>
          <button
            onClick={() => setActiveTab('wind')}
            className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
              activeTab === 'wind'
                ? 'bg-primary text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Wind
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto"
          style={{ maxHeight: '200px' }}
        >
          {/* Gradient definition */}
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#03A9F4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#03A9F4" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Area fill */}
          <path d={areaPath} fill="url(#chartGradient)" />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#03A9F4"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Peak marker */}
          {peak.index >= 0 && peak.index < points.length && (
            <>
              <circle
                cx={points[peak.index].x}
                cy={points[peak.index].y}
                r="4"
                fill="#03A9F4"
              />
              <text
                x={points[peak.index].x}
                y={points[peak.index].y - 12}
                textAnchor="middle"
                fill="#03A9F4"
                fontSize="12"
                fontWeight="600"
              >
                {peak.value}
              </text>
            </>
          )}
        </svg>

        {/* Time labels */}
        <div className="flex justify-between mt-3 px-5">
          {['12AM', '6AM', '12PM', '6PM', '12AM'].map((time, i) => (
            <span key={i} className="text-xs text-gray-500">
              {time}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HourlyChart;
