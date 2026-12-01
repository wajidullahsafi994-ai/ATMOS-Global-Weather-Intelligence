import ForecastDetails from '../components/forecast/ForecastDetails';
import ForecastCard from '../components/forecast/ForecastCard';
import { useWeatherStore } from '../store/weatherStore';
import TemperatureChart from '../components/charts/TemperatureChart';
import RainChart from '../components/charts/RainChart';
import WindChart from '../components/charts/WindChart';

const Forecast = () => {
  const city = useWeatherStore((s) => s.selectedCity);
  const data = useWeatherStore((s) => s.data);

  if (!city) {
    return <p className="text-slate-400">Select a city first to see its forecast.</p>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-light tracking-tight text-white">
        Forecast · {city.name}
        <span className="ml-2 text-base font-normal text-slate-400">7 days</span>
      </h1>

      <div className="grid gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {data?.daily.map((d) => <ForecastCard key={d.date} day={d} />)}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <TemperatureChart />
        <RainChart />
        <WindChart />
      </div>

      <ForecastDetails />
    </div>
  );
};

export default Forecast;
