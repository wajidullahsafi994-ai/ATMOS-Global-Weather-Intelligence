import CurrentWeather from '../components/dashboard/CurrentWeather';
import WeatherHighlights from '../components/dashboard/WeatherHighlights';
import HourlyForecast from '../components/dashboard/HourlyForecast';
import WeeklyForecast from '../components/dashboard/WeeklyForecast';
import WeatherDetails from '../components/dashboard/WeatherDetails';
import FavoriteCities from '../components/dashboard/FavoriteCities';
import TemperatureChart from '../components/charts/TemperatureChart';
import { useWeatherStore } from '../store/weatherStore';

const Dashboard = () => {
  const hasCity = useWeatherStore((s) => s.selectedCity !== null);

  if (!hasCity) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <img src="/logo/atmos-logo.svg" alt="" className="h-20 w-20" />
        <h1 className="text-3xl font-semibold text-white">Welcome to ATMOS</h1>
        <p className="max-w-md text-slate-400">
          Search for a city (top bar) or use the locator button to see live
          weather, forecasts, charts and air quality.
        </p>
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
