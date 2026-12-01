import { City } from '../../types/city';
import { useCityImage } from '../../hooks/useCityImage';
import { WeatherCondition } from '../../types/weather';
import { FALLBACK_IMAGES } from '../../utils/imageFallback';

interface Props {
  city: City | null;
  condition?: WeatherCondition;
  height?: string;
}

const CityImage = ({ city, condition = 'clear', height = 'h-40' }: Props) => {
  const { imageUrl, loading } = useCityImage(city, condition);

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl ${height}`}>
      {loading && <div className="absolute inset-0 animate-pulse bg-slate-800" />}
      <img
        src={imageUrl}
        alt={city ? `${city.name} cityscape` : 'City'}
        onError={(e) => {
          (e.target as HTMLImageElement).src = FALLBACK_IMAGES[condition];
        }}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loading ? 'opacity-0' : 'opacity-100'
        }`}
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
    </div>
  );
};

export default CityImage;
