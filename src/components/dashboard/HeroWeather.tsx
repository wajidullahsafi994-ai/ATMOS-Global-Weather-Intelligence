import { useWeatherStore } from '../../store/weatherStore';
import { useThemeStore } from '../../store/themeStore';
import { useWeather } from '../../hooks/useWeather';
import { useCityImage } from '../../hooks/useCityImage';
import { conditionMeta } from '../../utils/weatherCodes';
import { Droplets, Wind, Eye, Sun } from 'lucide-react';
import Temperature from '../common/Temperature';
import Loading from '../common/Loading';
import ErrorMessage from '../common/ErrorMessage';

const HeroWeather = () => {
  const city = useWeatherStore((s) => s.selectedCity);
  const resolvedTheme = useThemeStore((s) => s.resolvedTheme);
  const { data, loading, error } = useWeather(city);
  const { imageUrl } = useCityImage(city);
  
  const isNight = resolvedTheme === 'night';

  if (!city) return null;
  if (loading) return <Loading label="Loading weather" />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return null;

  const { current, daily } = data;
  const meta = conditionMeta(current.condition);

  // Get today's UV index
  const uvIndex = daily[0]?.uvIndexMax ?? 0;
  const uvLevel = uvIndex < 3 ? 'Low' : uvIndex < 6 ? 'Moderate' : uvIndex < 8 ? 'High' : 'Very High';

  return (
    <div className="relative h-[480px] rounded-3xl overflow-hidden">
      {/* City Photo Background */}
      {imageUrl ? (
        <>
          <img
            src={imageUrl}
            alt={`${city.name} cityscape`}
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          {/* Gradient overlay for text readability */}
          <div className="hero-photo absolute inset-0" />
        </>
      ) : (
        /* Fallback: neutral terrain/sky treatment */
        <div className={`absolute inset-0 ${
          isNight 
            ? 'bg-gradient-to-br from-aura-night-bg via-aura-night-surface to-aura-night-bg' 
            : 'bg-gradient-to-br from-aura-day-bg via-aura-day-surface to-aura-day-bg'
        }`} />
      )}

      {/* Content Overlay */}
      <div className="relative h-full flex flex-col justify-between p-8">
        {/* Top: Location + Elevation */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-baseline gap-3 mb-1">
              <h1 className="heading-display text-5xl text-white drop-shadow-lg">
                {city.name}
              </h1>
              {current.isDay !== undefined && (
                <span className="text-sm text-white/80 drop-shadow">
                  {current.isDay ? '☀️' : '🌙'}
                </span>
              )}
            </div>
            <p className="text-white/90 text-sm drop-shadow">
              {city.admin1 && `${city.admin1}, `}
              {city.country}
            </p>
          </div>
          
          {/* Photo Attribution - placeholder for future */}
          {imageUrl && (
            <div className="text-white/50 text-[10px] drop-shadow max-w-xs text-right">
              {/* Attribution will be added when image service provides it */}
            </div>
          )}
        </div>

        {/* Bottom: Weather Info */}
        <div>
          {/* Large Temperature + Condition */}
          <div className="mb-6">
            <div className="flex items-start gap-4 mb-2">
              <Temperature
                celsius={current.temperature}
                size="hero"
                className="heading-display text-8xl font-light text-white drop-shadow-lg leading-none"
              />
            </div>
            <div className="flex items-baseline gap-4">
              <h2 className="text-3xl font-serif font-normal text-white drop-shadow-lg">
                {meta.label}
              </h2>
              <span className="text-white/80 text-lg drop-shadow">
                Feels like <Temperature celsius={current.apparentTemperature} />
              </span>
            </div>
          </div>

          {/* Quick Stats Row */}
          <div className="grid grid-cols-4 gap-4">
            {/* Wind */}
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isNight 
                  ? 'bg-aura-night-surface/60 border border-aura-night-border/50' 
                  : 'bg-aura-day-surface/60 border border-aura-day-border/50'
              } backdrop-blur-sm`}>
                <Wind className="w-5 h-5 text-white drop-shadow" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs text-white/70 drop-shadow">Wind</div>
                <div className="text-sm font-medium text-white drop-shadow metric-value">
                  {current.windSpeed} km/h
                </div>
              </div>
            </div>

            {/* Humidity */}
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isNight 
                  ? 'bg-aura-night-surface/60 border border-aura-night-border/50' 
                  : 'bg-aura-day-surface/60 border border-aura-day-border/50'
              } backdrop-blur-sm`}>
                <Droplets className="w-5 h-5 text-white drop-shadow" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs text-white/70 drop-shadow">Humidity</div>
                <div className="text-sm font-medium text-white drop-shadow metric-value">
                  {current.humidity}%
                </div>
              </div>
            </div>

            {/* Visibility */}
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isNight 
                  ? 'bg-aura-night-surface/60 border border-aura-night-border/50' 
                  : 'bg-aura-day-surface/60 border border-aura-day-border/50'
              } backdrop-blur-sm`}>
                <Eye className="w-5 h-5 text-white drop-shadow" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs text-white/70 drop-shadow">Visibility</div>
                <div className="text-sm font-medium text-white drop-shadow metric-value">
                  {(current.visibility / 1000).toFixed(0)} km
                </div>
              </div>
            </div>

            {/* UV Index */}
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isNight 
                  ? 'bg-aura-night-surface/60 border border-aura-night-border/50' 
                  : 'bg-aura-day-surface/60 border border-aura-day-border/50'
              } backdrop-blur-sm`}>
                <Sun className="w-5 h-5 text-white drop-shadow" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs text-white/70 drop-shadow">UV Index</div>
                <div className="text-sm font-medium text-white drop-shadow metric-value">
                  {uvIndex.toFixed(1)} <span className="text-xs">{uvLevel}</span>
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
