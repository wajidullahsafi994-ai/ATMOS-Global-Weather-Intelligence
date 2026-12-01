import { City } from '../../types/city';

interface Props {
  city: City;
  onSelect: () => void;
}

const CitySuggestion = ({ city, onSelect }: Props) => (
  <button
    onClick={onSelect}
    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-slate-800"
  >
    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-atmos-500/20 text-sm font-bold text-atmos-300">
      {city.countryCode}
    </span>
    <span className="flex flex-col">
      <span className="font-medium text-white">{city.name}</span>
      <span className="text-xs text-slate-400">
        {[city.admin1, city.country].filter(Boolean).join(', ')}
      </span>
    </span>
    <span className="ml-auto text-xs text-slate-500">
      {city.latitude.toFixed(1)}°, {city.longitude.toFixed(1)}°
    </span>
  </button>
);

export default CitySuggestion;
