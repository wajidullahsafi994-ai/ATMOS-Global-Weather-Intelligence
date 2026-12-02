import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import WeatherIcon from '../common/WeatherIcon';
import Temperature from '../common/Temperature';

const SevenDayForecast = () => {
  const data = useWeatherStore((s) => s.data);
  const daily = data?.daily ?? [];

  if (daily.length === 0) return null;

  // Show only 7 days
  const week = daily.slice(0, 7);

  // Get day names
  const getDayName = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Mon';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tue';
    
    // Return short day name
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const getDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.getDate();
  };

  return (
    <div className="bg-white backdrop-blur-sm border border-gray-200 rounded-3xl p-6 h-[400px] flex flex-col shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">7-Day Forecast</h3>
        <Link
          to="/forecast"
          className="flex items-center gap-1 text-sm text-primary hover:text-primary-dark transition-colors"
        >
          View Details
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </Link>
      </div>

      {/* Forecast cards - vertical layout */}
      <div className="flex-1 flex flex-col justify-between">
        {week.map((d) => (
          <div
            key={d.date}
            className="flex items-center justify-between py-2 hover:bg-sky-50 rounded-lg px-2 transition-colors"
          >
            {/* Day and Date */}
            <div className="w-16">
              <div className="text-sm font-semibold text-gray-800">
                {getDayName(d.date)}
              </div>
              <div className="text-xs text-gray-500">
                Dec {getDate(d.date)}
              </div>
            </div>

            {/* Weather Icon */}
            <div className="flex-shrink-0">
              <WeatherIcon condition={d.condition} size={28} />
            </div>

            {/* Temperature Range */}
            <div className="flex items-center gap-3">
              <Temperature
                celsius={d.maxTemperature}
                className="text-sm font-semibold text-gray-800"
              />
              <div className="w-8 h-1 bg-gradient-to-r from-primary/50 to-primary/20 rounded-full" />
              <Temperature
                celsius={d.minTemperature}
                className="text-sm text-gray-500"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SevenDayForecast;
