import { City } from '../../types/city';

interface Props {
  city: City;
  onSelect: () => void;
}

const CitySuggestion = ({ city, onSelect }: Props) => (
  <button
    onClick={onSelect}
    className="glass glass-hover flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-left"
  >
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-atmos-500/10 text-[11px] font-semibold text-atmos-300 ring-1 ring-white/[0.07]">
      {city.countryCode}
    </span>
    <span className="flex flex-col">
      <span className="text-sm font-medium text-white">{city.name}</span>
      <span className="text-[11px] text-slate-500">
        {[city.admin1, city.country].filter(Boolean).join(', ')}
      </span>
    </span>
    <span className="ml-auto text-[10px] tabular-nums text-slate-600">
      {city.latitude.toFixed(1)}°, {city.longitude.toFixed(1)}°
    </span>
  </button>
);

export default CitySuggestion;
