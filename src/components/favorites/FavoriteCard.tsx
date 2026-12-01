import { FavoriteSnapshot } from '../../hooks/useFavorites';
import { WeatherCondition } from '../../types/weather';
import Temperature from '../common/Temperature';
import WeatherIcon from '../common/WeatherIcon';

interface Props {
  snapshot: FavoriteSnapshot | { city: FavoriteSnapshot['city']; temperature: null; condition: null };
  onSelect: () => void;
  onRemove?: () => void;
  compact?: boolean;
}

const FavoriteCard = ({ snapshot, onSelect, onRemove, compact }: Props) => {
  const { city, temperature, condition } = snapshot;
  const cond: WeatherCondition = (condition as WeatherCondition) ?? 'clear';

  return (
    <button
      onClick={onSelect}
      className={`glass glass-hover group relative w-full overflow-hidden rounded-4xl text-left ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      {onRemove && (
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.stopPropagation();
              onRemove();
            }
          }}
          className="absolute right-3 top-3 z-10 hidden rounded-full bg-slate-950/60 p-1.5 text-slate-400 transition hover:text-red-400 group-hover:block"
          aria-label={`Remove ${city.name}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </span>
      )}

      <p className="font-medium text-white">{city.name}</p>
      <p className="mt-0.5 text-[11px] text-slate-500">
        {[city.admin1, city.country].filter(Boolean).join(', ')}
      </p>
      <div className="mt-3 flex items-center justify-between">
        {temperature !== null ? (
          <Temperature celsius={temperature} size="lg" className="display-num text-white" />
        ) : (
          <span className="display-num text-2xl text-slate-600">–</span>
        )}
        <WeatherIcon condition={cond} size={compact ? 30 : 40} />
      </div>
    </button>
  );
};

export default FavoriteCard;
