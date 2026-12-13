import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Calendar,
  Globe2,
  Heart,
  Settings,
  Compass,
  Wind,
} from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';

const navigation = [
  { name: 'Dashboard', path: '/', icon: Home, label: 'Dashboard overview' },
  { name: 'Forecast', path: '/forecast', icon: Calendar, label: 'Weather forecast' },
  { name: 'World Map', path: '/world-map', icon: Globe2, label: 'Interactive world map' },
  { name: 'Explore', path: '/explore', icon: Compass, label: 'Explore world cities' },
  { name: 'Favorites', path: '/favorites', icon: Heart, label: 'Saved cities' },
  { name: 'Air Quality', path: '/air-quality', icon: Wind, label: 'Air quality index' },
  { name: 'Settings', path: '/settings', icon: Settings, label: 'App settings' },
];

const Sidebar = () => {
  const location = useLocation();
  const resolvedTheme = useThemeStore((s) => s.resolvedTheme);
  const isNight = resolvedTheme === 'night';

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen w-20 border-r flex flex-col transition-colors duration-200 ${
        isNight 
          ? 'bg-aura-night-surface border-aura-night-border' 
          : 'bg-aura-day-surface border-aura-day-border'
      }`}
      aria-label="Main navigation"
    >
      {/* Brand Logo */}
      <div className={`h-16 flex items-center justify-center border-b ${
        isNight ? 'border-aura-night-border' : 'border-aura-day-border'
      }`}>
        <Link 
          to="/" 
          className="flex flex-col items-center gap-1 touch-target group"
          aria-label="ATMOS home"
        >
          {/* ATMOS Logo - Gradient A with Globe and Orbital Ring */}
          <svg 
            width="36" 
            height="36" 
            viewBox="0 0 100 100" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-200 group-hover:scale-110"
          >
            <defs>
              {/* Cyan to Blue Gradient */}
              <linearGradient id="atmosGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00D9FF" />
                <stop offset="50%" stopColor="#0EA5E9" />
                <stop offset="100%" stopColor="#1E40AF" />
              </linearGradient>
            </defs>
            
            {/* Letter A */}
            <path 
              d="M 30 85 L 50 20 L 70 85 M 38 60 L 62 60" 
              stroke="url(#atmosGradient)" 
              strokeWidth="12" 
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            
            {/* Globe at bottom */}
            <circle cx="50" cy="80" r="10" fill="#1E40AF" opacity="0.6" />
            <circle cx="50" cy="80" r="10" stroke="#00D9FF" strokeWidth="1" fill="none" />
            
            {/* Orbital Ring */}
            <ellipse 
              cx="50" 
              cy="50" 
              rx="45" 
              ry="20" 
              stroke="#00D9FF" 
              strokeWidth="2" 
              fill="none" 
              opacity="0.8"
              transform="rotate(-20 50 50)"
            />
            
            {/* Orbital Dot */}
            <circle cx="80" cy="30" r="4" fill="#00D9FF">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 50 50"
                to="360 50 50"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4" aria-label="Main">
        <ul className="space-y-1 px-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  className={`
                    flex flex-col items-center gap-1 py-3 px-1 rounded-xl
                    transition-all duration-150 touch-target
                    ${
                      isActive
                        ? isNight
                          ? 'bg-aura-night-accent/20 text-aura-night-accent'
                          : 'bg-aura-day-accent/20 text-aura-day-accent'
                        : isNight
                        ? 'text-aura-night-text opacity-60 hover:opacity-100 hover:bg-aura-night-bg/50'
                        : 'text-aura-day-text opacity-60 hover:opacity-100 hover:bg-aura-day-bg/50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-[9px] font-medium text-center leading-tight">
                    {item.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
