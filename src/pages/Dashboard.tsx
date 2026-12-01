import CurrentWeather from '../components/dashboard/CurrentWeather';
import WeatherHighlights from '../components/dashboard/WeatherHighlights';
import HourlyForecast from '../components/dashboard/HourlyForecast';
import WeeklyForecast from '../components/dashboard/WeeklyForecast';
import WeatherDetails from '../components/dashboard/WeatherDetails';
import FavoriteCities from '../components/dashboard/FavoriteCities';
import TemperatureChart from '../components/charts/TemperatureChart';
import WeatherOrb from '../components/common/WeatherOrb';
import { useWeatherStore } from '../store/weatherStore';

const Dashboard = () => {
  const hasCity = useWeatherStore((s) => s.selectedCity !== null);

  if (!hasCity) {
    return (
      <div className="scene flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center">
        <WeatherOrb condition="partly-cloudy" size={180} className="animate-float-y" />
        <div>
          <p className="label-caps">Global Weather Intelligence</p>
          <h1 className="mt-2 text-4xl font-light tracking-tight text-white">
            A beautiful weather experience
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Press{' '}
            <kbd className="rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 text-[11px]">
              /
            </kbd>{' '}
            to search any city on Earth, or tap the locator in the header to use
            your current position.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <CurrentWeather />
      <WeatherHighlights />
      <HourlyForecast />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WeeklyForecast />
        </div>
        <WeatherDetails />
      </div>
      <TemperatureChart />
      <FavoriteCities />
    </div>
  );
};

export default Dashboard;
