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
        <WeatherOrb condition="partly-cloudy" size={180} className="animate-float-y" />
        <div>
          <p className="text-xs uppercase tracking-widest text-gray-500">
            Global Weather Intelligence
          </p>
          <h1 className="mt-2 text-4xl font-light tracking-tight text-white">
            A beautiful weather experience
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-400">
            Press{' '}
            <kbd className="rounded-md border border-navy-700 bg-navy-800 px-1.5 py-0.5 text-[11px]">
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
