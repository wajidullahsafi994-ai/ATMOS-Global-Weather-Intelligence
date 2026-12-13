import { useWeatherStore } from '../store/weatherStore';
import WeatherOrb from '../components/common/WeatherOrb';

// Import components
import HeroWeather from '../components/dashboard/HeroWeather';
import SevenDayForecast from '../components/dashboard/SevenDayForecast';
import HourlyChart from '../components/dashboard/HourlyChart';
import GlobalWeatherMap from '../components/dashboard/GlobalWeatherMap';
import WeatherDetailsGrid from '../components/dashboard/WeatherDetailsGrid';
import FavoriteCitiesGrid from '../components/dashboard/FavoriteCitiesGrid';

const Dashboard = () => {
  const hasCity = useWeatherStore((s) => s.selectedCity !== null);

  if (!hasCity) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-6 text-center">
        <WeatherOrb condition="partly-cloudy" size={180} className="animate-fade-in" />
        <div>
          <p className="label-caps mb-2">
            Weather Field Station
          </p>
          <h1 className="heading-display text-5xl mb-3">
            ATMOS AURA
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed opacity-60">
            Press{' '}
            <kbd className="aura-card px-2 py-1 text-xs">
              /
            </kbd>{' '}
            to search any city on Earth
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8">
      {/* Hero Section - Full width top */}
      <div className="lg:col-span-8">
        <HeroWeather />
      </div>
      
      {/* 7-Day Forecast - Top right */}
      <div className="lg:col-span-4">
        <SevenDayForecast />
      </div>

      {/* 24-Hour Chart - Left column */}
      <div className="lg:col-span-6">
        <HourlyChart />
      </div>

      {/* Global Map - Right column */}
      <div className="lg:col-span-6">
        <GlobalWeatherMap />
      </div>

      {/* Weather Details - Bottom left */}
      <div className="lg:col-span-5">
        <WeatherDetailsGrid />
      </div>

      {/* Favorite Cities - Bottom right */}
      <div className="lg:col-span-7">
        <FavoriteCitiesGrid />
      </div>
    </div>
  );
};

export default Dashboard;
