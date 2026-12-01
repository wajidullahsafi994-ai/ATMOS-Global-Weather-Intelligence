import { useWeatherStore } from '../../store/weatherStore';
import { useGeolocation } from '../../hooks/useGeolocation';

interface Props {
  onSearchClick: () => void;
}

const Header = ({ onSearchClick }: Props) => {
  const { selectCity, selectedCity } = useWeatherStore();
  const { loading, request } = useGeolocation();

  const handleLocate = async () => {
    const located = await request();
    if (located) selectCity(located);
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-white/[0.06] bg-night-950/60 px-4 backdrop-blur-2xl md:px-8">
      <div className="flex items-center gap-3 md:hidden">
        <img src="/logo/atmos-logo.svg" alt="" className="h-8 w-8" />
        <span className="text-sm font-semibold tracking-[0.25em] text-white">ATMOS</span>
      </div>

      <button
        onClick={onSearchClick}
        className="glass glass-hover ml-auto flex max-w-md flex-1 items-center gap-2.5 rounded-full px-4 py-2.5 text-left text-[13px] text-slate-500 md:ml-0"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        {selectedCity ? (
          <span className="text-slate-400">
            <span className="text-slate-200">{selectedCity.name}</span>
            <span className="text-slate-500"> — search cities…</span>
          </span>
        ) : (
          'Search cities…'
        )}
        <kbd className="ml-auto hidden rounded-md border border-white/10 px-1.5 text-[10px] text-slate-500 sm:block">
          /
        </kbd>
      </button>

      <button
        onClick={handleLocate}
        title="Use my location"
        className="glass glass-hover flex items-center justify-center rounded-full p-2.5 text-slate-400"
        aria-label="Use my location"
      >
        {loading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-atmos-400" />
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
        )}
      </button>
    </header>
  );
};

export default Header;
