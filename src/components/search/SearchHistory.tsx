import { SearchHistoryEntry } from '../../types/city';

interface Props {
  history: SearchHistoryEntry[];
  onSelect: (cityId: string) => void;
  onClear: () => void;
}

const SearchHistory = ({ history, onSelect, onClear }: Props) => (
  <div className="p-4">
    <div className="mb-2 flex items-center justify-between">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        Recent searches
      </h3>
      <button
        onClick={onClear}
        className="text-xs text-slate-500 hover:text-slate-300"
      >
        Clear
      </button>
    </div>
    <ul className="flex flex-wrap gap-2">
      {history.map(({ city }) => (
        <li key={city.id}>
          <button
            onClick={() => onSelect(city.id)}
            className="rounded-full border border-slate-700 px-3 py-1.5 text-sm text-slate-300 transition hover:border-atmos-500/50 hover:text-white"
          >
            {city.name}
            <span className="ml-2 text-xs text-slate-500">{city.countryCode}</span>
          </button>
        </li>
      ))}
    </ul>
  </div>
);

export default SearchHistory;
