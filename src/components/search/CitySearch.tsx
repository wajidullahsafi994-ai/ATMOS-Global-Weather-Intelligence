import { useEffect, useRef, useState } from 'react';
import { useCitySearch } from '../../hooks/useCitySearch';
import { useWeatherStore } from '../../store/weatherStore';
import SearchResults from './SearchResults';
import SearchHistory from './SearchHistory';
import Skeleton from '../common/Skeleton';

interface Props {
  onClose: () => void;
}

const CitySearch = ({ onClose }: Props) => {
  const [query, setQuery] = useState('');
  const { results, loading, error } = useCitySearch(query);
  const { selectCity, searchHistory, clearSearchHistory } = useWeatherStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSelect = (cityId: string) => {
    const city =
      results.find((c) => c.id === cityId) ??
      searchHistory.find((e) => e.city.id === cityId)?.city;
    if (city) {
      selectCity(city);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-night-950/70 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-fade-up mt-20 w-full max-w-xl overflow-hidden rounded-4xl border border-white/[0.08] bg-night-900/95 shadow-glass backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4CC9F0" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any city worldwide…"
            className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-slate-500"
          />
          <button
            onClick={onClose}
            className="glass rounded-lg px-2 py-1 text-[10px] text-slate-400"
          >
            ESC
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {loading && (
            <div className="space-y-2 p-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-14" />
              ))}
            </div>
          )}

          {error && (
            <p className="p-4 text-sm text-red-400">Could not search: {error}</p>
          )}

          {!loading && !error && query.length >= 2 && (
            <SearchResults results={results} onSelect={handleSelect} />
          )}

          {query.length < 2 && searchHistory.length > 0 && (
            <SearchHistory
              history={searchHistory}
              onSelect={handleSelect}
              onClear={clearSearchHistory}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CitySearch;
