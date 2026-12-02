import { useWeatherStore } from '../../store/weatherStore';
import { useWeather } from '../../hooks/useWeather';
import { useCityImage } from '../../hooks/useCityImage';
import { conditionMeta } from '../../utils/weatherCodes';
import { Droplets, Wind, Eye, Sun } from 'lucide-react';
import Temperature from '../common/Temperature';
import Loading from '../common/Loading';
import ErrorMessage from '../common/ErrorMessage';

const HeroWeather = () => {
  const city = useWeatherStore((s) => s.selectedCity);
  const { data, loading, error } = useWeather(city);
  const { imageUrl } = useCityImage(city);

  if (!city) return null;
  if (loading) return <Loading label="Loading weather" />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return null;

  const { current } = data;
  const meta = conditionMeta(current.condition);

  // UV Index level
  const uvIndex = data.daily[0]?.uvIndexMax ?? 0;
  const uvLevel = uvIndex < 3 ? 'Low' : uvIndex < 6 ? 'Moderate' : uvIndex < 8 ? 'High' : 'Very High';

  return (
    <div className="relative h-[400px] rounded-3xl overflow-hidden bg-white shadow-lg">
      {/* Background city image */}
      {imageUrl && (
        <>
          <img
            src={imageUrl}
            alt={city.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Lighter gradient overlay for better image visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
        </>
      )}

      {/* Content overlay */}
      <div className="relative h-full flex flex-col justify-between p-8">
        {/* Location badge */}
        <div className="flex items-center gap-2 self-start">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/95 backdrop-blur-md border border-gray-200 rounded-full shadow-sm">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            <span className="text-gray-800 font-medium text-sm">{city.name}</span>
            {city.countryCode && (
              <span className="text-xs text-gray-600">{city.countryCode}</span>
            )}
          </div>
        </div>

        {/* Weather info */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg">
          {/* Temperature - large display */}
          <div className="flex items-start gap-3 mb-4">
            <Temperature
              celsius={current.temperature}
              size="hero"
              className="text-7xl font-light text-gray-900 leading-none"
            />
          </div>

          {/* Condition */}
          <div className="mb-6">
            <h2 className="text-2xl font-medium text-gray-800 mb-1">{meta.label}</h2>
            <p className="text-gray-600">
              Feels like <Temperature celsius={current.apparentTemperature} className="text-gray-800" />
            </p>
          </div>

          {/* Atmospheric metrics row */}
          <div className="flex items-center gap-4 flex-wrap">
            {/* Humidity */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
              <div>
                <div className="text-xs text-gray-500">Humidity</div>
                <div className="text-sm font-semibold text-gray-800">{current.humidity}%</div>
              </div>
            </div>

            {/* Wind */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center">
                <Wind className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
              <div>
                <div className="text-xs text-gray-500">Wind</div>
                <div className="text-sm font-semibold text-gray-800">{current.windSpeed} km/h</div>
              </div>
            </div>

            {/* Visibility */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center">
                <Eye className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
              <div>
                <div className="text-xs text-gray-500">Visibility</div>
                <div className="text-sm font-semibold text-gray-800">
                  {(current.visibility / 1000).toFixed(0)} km
                </div>
              </div>
            </div>

            {/* UV Index */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center">
                <Sun className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
              <div>
                <div className="text-xs text-gray-500">UV Index</div>
                <div className="text-sm font-semibold text-gray-800">
                  {uvIndex.toFixed(1)} {uvLevel}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroWeather;
