import { useFavorites, useFavoriteSnapshots } from '../../hooks/useFavorites';
import { useWeatherStore } from '../../store/weatherStore';
import FavoriteCard from '../favorites/FavoriteCard';
import { Link } from 'react-router-dom';

const FavoriteCities = () => {
  const { cities } = useFavorites();
  const snapshots = useFavoriteSnapshots(cities);
  const selectCity = useWeatherStore((s) => s.selectCity);

  if (cities.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-6 text-center">
        <p className="text-sm text-slate-400">
          No favorite cities yet. Tap the heart on any city to pin it here.
        </p>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Favorite cities
        </h3>
        <Link to="/favorites" className="text-xs text-atmos-400 hover:text-atmos-300">
          Manage →
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {snapshots.length > 0
          ? snapshots.map((s) => (
              <FavoriteCard
                key={s.city.id}
                snapshot={s}
                onSelect={() => selectCity(s.city)}
                compact
              />
            ))
          : cities.map((c) => (
              <div
                key={c.id}
                className="h-24 animate-pulse rounded-2xl bg-slate-800/50"
              />
            ))}
      </div>
    </section>
  );
};

export default FavoriteCities;
