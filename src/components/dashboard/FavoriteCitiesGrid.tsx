import { Link } from 'react-router-dom';
import { ArrowRight, Cloud } from 'lucide-react';
import { useFavorites, useFavoriteSnapshots } from '../../hooks/useFavorites';
import { useCityImage } from '../../hooks/useCityImage';
import { useWeatherStore } from '../../store/weatherStore';
import WeatherIcon from '../common/WeatherIcon';
import Temperature from '../common/Temperature';
import { WeatherCondition } from '../../types/weather';

const FavoriteCityCard = ({ 
  snapshot, 
  onSelect 
}: { 
  snapshot: any; 
  onSelect: () => void;
}) => {
  const { city, temperature, condition } = snapshot;
  const { imageUrl } = useCityImage(city);
  const cond: WeatherCondition = (condition as WeatherCondition) ?? 'partly-cloudy';

  return (
    <button
      onClick={onSelect}
      className="relative h-48 rounded-2xl overflow-hidden bg-navy-900 hover:scale-[1.02] transition-transform duration-200 group"
    >
      {/* City photo background */}
      {imageUrl ? (
        <>
          <img
            src={imageUrl}
            alt={city.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/40 to-transparent" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center">
          <Cloud className="w-16 h-16 text-navy-700" strokeWidth={1.5} />
        </div>
      )}

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-4">
        {/* City name */}
        <div>
          <h4 className="text-white font-semibold text-lg">{city.name}</h4>
        </div>

        {/* Weather info */}
        <div className="flex items-center justify-between">
          {temperature !== null ? (
            <Temperature 
              celsius={temperature} 
              className="text-3xl font-semibold text-white"
            />
          ) : (
            <span className="text-3xl font-semibold text-gray-400">–</span>
          )}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-2">
            <WeatherIcon condition={cond} size={24} />
          </div>
        </div>
      </div>
    </button>
  );
};

const FavoriteCitiesGrid = () => {
  const { cities } = useFavorites();
  const snapshots = useFavoriteSnapshots(cities);
  const selectCity = useWeatherStore((s) => s.selectCity);

  // Default cities if no favorites (London, Tokyo, Dubai, Paris)
  const defaultCities = [
    { id: 'london', name: 'London', temperature: 12, condition: 'partly-cloudy' },
    { id: 'tokyo', name: 'Tokyo', temperature: 16, condition: 'clear' },
    { id: 'dubai', name: 'Dubai', temperature: 28, condition: 'clear' },
    { id: 'paris', name: 'Paris', temperature: 14, condition: 'cloudy' },
  ];

  const displayCities = snapshots.length > 0 
    ? snapshots.slice(0, 4) 
    : defaultCities.map(c => ({ 
        city: { 
          id: c.id, 
          name: c.name, 
          latitude: 0, 
          longitude: 0, 
          country: '', 
          countryCode: '',
          timezone: 'auto'
        }, 
        temperature: c.temperature, 
        condition: c.condition 
      }));

  return (
    <div className="bg-navy-900/60 backdrop-blur-sm border border-navy-800/50 rounded-3xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Favorite Cities</h3>
        <Link
          to="/favorites"
          className="flex items-center gap-1 text-sm text-primary hover:text-primary-light transition-colors"
        >
          Manage
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </Link>
      </div>

      {/* Cities Grid - 2x2 or 4 cards */}
      {cities.length === 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {displayCities.map((snapshot) => (
            <FavoriteCityCard
              key={snapshot.city.id}
              snapshot={snapshot}
              onSelect={() => {
                // For default cities, would need to implement search/selection
                console.log('Select city:', snapshot.city.name);
              }}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {displayCities.map((snapshot) => (
            <FavoriteCityCard
              key={snapshot.city.id}
              snapshot={snapshot}
              onSelect={() => selectCity(snapshot.city)}
            />
          ))}
        </div>
      )}

      {cities.length === 0 && (
        <p className="mt-4 text-center text-sm text-gray-500">
          Tap the heart icon on any city to add it to favorites
        </p>
      )}
    </div>
  );
};

export default FavoriteCitiesGrid;
