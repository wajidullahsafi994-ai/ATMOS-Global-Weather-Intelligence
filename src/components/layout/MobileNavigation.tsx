import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'Home', icon: 'M3 12l9-9 9 9M5 10v10h14V10' },
  { to: '/forecast', label: 'Forecast', icon: 'M3 17l6-6 4 4 7-7' },
  { to: '/map', label: 'Map', icon: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z' },
  { to: '/explore', label: 'Explore', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
  { to: '/favorites', label: 'Saved', icon: 'M12 21C8 17 4 13.5 4 9.5 4 6.5 6.5 4 9.5 4c1.5 0 2.5.5 2.5.5S13 4 14.5 4C17.5 4 20 6.5 20 9.5c0 4-4 7.5-8 11.5z' },
];

const MobileNavigation = () => (
  <nav className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-around rounded-4xl border border-white/[0.07] bg-night-900/80 py-2.5 shadow-glass backdrop-blur-2xl md:hidden">
    {LINKS.map(({ to, label, icon }) => (
      <NavLink
        key={to}
        to={to}
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 rounded-2xl px-3 py-1 text-[10px] font-medium transition ${
            isActive ? 'text-atmos-300' : 'text-slate-500'
          }`
        }
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={icon} />
        </svg>
        {label}
      </NavLink>
    ))}
  </nav>
);

export default MobileNavigation;
