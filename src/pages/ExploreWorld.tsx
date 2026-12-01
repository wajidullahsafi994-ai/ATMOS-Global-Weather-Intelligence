import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchCities } from '../services/geocodingService';
import { useWeatherStore } from '../store/weatherStore';
import { City } from '../types/city';
import CityImage from '../components/city/CityImage';
import Skeleton from '../components/common/Skeleton';

const FEATURED = [
  'Tokyo', 'Paris', 'New York', 'Dubai', 'Sydney', 'Rio de Janeiro',
  'Cape Town', 'Istanbul', 'Singapore', 'Reykjavik', 'Mumbai', 'Vancouver',
];

const ExploreWorld = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const selectCity = useWeatherStore((s) => s.selectCity);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled(FEATURED.map((name) => searchCities(name, 1)))
      .then((results) => {
        if (cancelled) return;
        const found = results
          .filter((r) => r.status === 'fulfilled')
          .map((r) => (r as PromiseFulfilledResult<City[]>).value[0])
          .filter((c): c is City => !!c);
        setCities(found);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  const open = (city: City) => {
    selectCity(city);
    navigate('/');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">Explore the World</h1>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {loading &&
          Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-56" />)}

        {cities.map((city) => (
          <button
            key={city.id}
            onClick={() => open(city)}
            className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 text-left transition hover:border-atmos-500/40"
          >
            <CityImage city={city} height="h-36" />
            <div className="p-4">
              <p className="font-medium text-white">{city.name}</p>
              <p className="text-xs text-slate-500">
                {[city.admin1, city.country].filter(Boolean).join(', ')}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExploreWorld;
