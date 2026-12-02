import { Link } from 'react-router-dom';
import { ArrowRight, Thermometer, Droplets, Wind, CloudRain, Gauge, Leaf } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import Temperature from '../common/Temperature';

const WeatherDetailsGrid = () => {
  const data = useWeatherStore((s) => s.data);

  if (!data) return null;
  const { current } = data;

  // Calculate AQI level
  const getAQILevel = (value: number) => {
    if (value <= 50) return { level: 'Good', color: 'text-green-400' };
    if (value <= 100) return { level: 'Moderate', color: 'text-yellow-400' };
    if (value <= 150) return { level: 'Unhealthy', color: 'text-orange-400' };
    return { level: 'Hazardous', color: 'text-red-400' };
  };

  // Mock AQI value (you can replace with actual data if available)
  const aqiValue = 32;
  const aqi = getAQILevel(aqiValue);

  const metrics = [
    {
      icon: Thermometer,
      label: 'Feels Like',
      value: <Temperature celsius={current.apparentTemperature} className="text-white" />,
      unit: '',
      color: 'text-orange-400',
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: current.pressure,
      unit: 'hPa',
      color: 'text-blue-400',
    },
    {
      icon: CloudRain,
      label: 'Rain Chance',
      value: data.hourly[0]?.precipitationProbability ?? 0,
      unit: '%',
      color: 'text-cyan-400',
    },
    {
      icon: Wind,
      label: 'Wind Gust',
      value: Math.round(current.windGusts),
      unit: 'km/h',
      color: 'text-sky-400',
    },
    {
      icon: Leaf,
      label: 'AQI',
      value: aqiValue,
      unit: aqi.level,
      color: aqi.color,
    },
    {
      icon: Droplets,
      label: 'Humidity',
      value: current.humidity,
      unit: '%',
      color: 'text-blue-300',
    },
  ];

  return (
    <div className="bg-navy-900/60 backdrop-blur-sm border border-navy-800/50 rounded-3xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Weather Details</h3>
        <Link
          to="/forecast"
          className="flex items-center gap-1 text-sm text-primary hover:text-primary-light transition-colors"
        >
          More Details
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </Link>
      </div>

      {/* 2x3 Grid */}
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="bg-navy-800/40 hover:bg-navy-800/60 border border-navy-700/50 rounded-2xl p-4 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-navy-900/50 flex items-center justify-center ${metric.color}`}>
                  <Icon className="w-5 h-5" strokeWidth={2} />
                </div>
              </div>
              <div className="text-xs text-gray-400 mb-1">{metric.label}</div>
              <div className="flex items-baseline gap-1">
                {typeof metric.value === 'number' ? (
                  <span className="text-2xl font-semibold text-white">{metric.value}</span>
                ) : (
                  <span className="text-2xl font-semibold">{metric.value}</span>
                )}
                <span className="text-sm text-gray-500">{metric.unit}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherDetailsGrid;
