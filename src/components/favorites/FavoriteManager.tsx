import { useFavorites, useFavoriteSnapshots } from '../../hooks/useFavorites';
import { useWeatherStore } from '../../store/weatherStore';
import { useFavoritesStore } from '../../store/favoritesStore';
import FavoriteCard from './FavoriteCard';

const FavoriteManager = () => {
  const { cities } = useFavorites();
  const snapshots = useFavoriteSnapshots(cities);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);
  const reorderFavorites = useFavoritesStore((s) => s.reorderFavorites);
  const selectCity = useWeatherStore((s) => s.selectCity);

  if (cities.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-12 text-center">
        <p className="text-slate-400">
          No favorites yet. Search a city and tap the heart to save it here.
        </p>
      </div>
    );
  }

  const snapshotFor = (cityId: string) =>
    snapshots.find((s) => s.city.id === cityId) ?? {
      city: cities.find((c) => c.id === cityId)!,
      temperature: null,
      condition: null,
    };

  return (
    <div>
      <p className="mb-4 text-xs text-slate-500">
        Drag cards to reorder · click to open · ✕ to remove
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map((city, index) => (
          <div
            key={city.id}
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', String(index))}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const from = Number(e.dataTransfer.getData('text/plain'));
              if (!Number.isNaN(from)) reorderFavorites(from, index);
            }}
          >
            <FavoriteCard
              snapshot={snapshotFor(city.id)}
              onSelect={() => selectCity(city)}
              onRemove={() => removeFavorite(city.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoriteManager;
