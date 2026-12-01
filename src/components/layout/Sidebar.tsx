import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'Dashboard', icon: 'M3 12l9-9 9 9M5 10v10h14V10' },
  { to: '/forecast', label: 'Forecast', icon: 'M3 17l6-6 4 4 7-7M14 8h6v6' },
  { to: '/map', label: 'World Map', icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2c3 3 3 15 0 20M12 2c-3 3-3 15 0 20' },
  { to: '/explore', label: 'Explore', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
  { to: '/favorites', label: 'Favorites', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
  { to: '/settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
];

const Sidebar = () => (
  <aside className="fixed inset-y-0 left-0 z-30 hidden w-20 flex-col items-center gap-1.5 border-r border-white/[0.06] bg-night-900/60 py-7 backdrop-blur-2xl md:flex md:w-20 lg:w-60 lg:items-stretch lg:px-4">
    <NavLink
      to="/"
      className="mb-10 flex flex-col items-center gap-3 lg:flex-row lg:pl-2"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-atmos-400/30 to-violet-accent/20 ring-1 ring-white/10">
        <img src="/logo/atmos-logo.svg" alt="ATMOS logo" className="h-7 w-7" />
      </span>
      <span className="hidden text-[15px] font-semibold tracking-[0.3em] text-white lg:block">
        ATMOS
      </span>
    </NavLink>

    <nav className="flex w-full flex-col gap-1">
      {LINKS.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `group flex items-center gap-3.5 rounded-2xl px-3.5 py-3 text-[13px] font-medium transition-all duration-300 ${
              isActive
                ? 'bg-white/[0.07] text-atmos-300 shadow-glass'
                : 'text-slate-500 hover:bg-white/[0.04] hover:text-slate-200'
            }`
          }
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={icon} />
          </svg>
          <span className="hidden lg:block">{label}</span>
        </NavLink>
      ))}
    </nav>

    <div className="mt-auto hidden px-3 text-[10px] uppercase tracking-widest2 text-slate-600 lg:block">
      Global Weather Intelligence
    </div>
  </aside>
);

export default Sidebar;
