import { NavLink } from 'react-router-dom';
import { useGeolocation } from '../../hooks/useGeolocation';
import { useWeatherStore } from '../../store/weatherStore';

const LINKS = [
  { to: '/', label: 'Dashboard' },
  { to: '/forecast', label: 'Forecast' },
  { to: '/map', label: 'World Map' },
  { to: '/explore', label: 'Explore' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/settings', label: 'Settings' },
];

interface Props {
  onSearchClick: () => void;
}

const Header = ({ onSearchClick }: Props) => {
  const { selectCity } = useWeatherStore();
  const { loading, request } = useGeolocation();

  const handleLocate = async () => {
    const located = await request();
    if (located) selectCity(located);
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/80 px-4 backdrop-blur-md md:px-8">
      <div className="flex items-center gap-3 md:hidden">
        <img src="/logo/atmos-logo.svg" alt="" className="h-8 w-8" />
        <span className="text-lg font-bold tracking-widest text-white">ATMOS</span>
      </div>

      <button
        onClick={onSearchClick}
        className="ml-auto flex max-w-md flex-1 items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 px-4 py-2 text-left text-sm text-slate-400 transition hover:border-atmos-500/50 hover:text-slate-300 md:ml-0"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        Search cities…
      </button>

      <nav className="hidden items-center gap-1 md:flex">
        {LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                isActive ? 'text-atmos-300' : 'text-slate-400 hover:text-slate-200'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLocate}
        title="Use my location"
        className="flex items-center justify-center rounded-full p-2 text-slate-400 transition hover:bg-slate-800 hover:text-atmos-300"
        aria-label="Use my location"
      >
        {loading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-600 border-t-atmos-400" />
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
        )}
      </button>
    </header>
  );
};

export default Header;
