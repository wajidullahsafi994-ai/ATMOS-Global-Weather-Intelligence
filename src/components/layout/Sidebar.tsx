import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Calendar,
  Globe2,
  Heart,
  Settings,
  Cloud,
} from 'lucide-react';
import { useSettingsStore } from '../../store/settingsStore';

const navigation = [
  { name: 'Overview', path: '/', icon: Home },
  { name: 'Forecast', path: '/forecast', icon: Calendar },
  { name: 'World Map', path: '/map', icon: Globe2 },
  { name: 'Favorites', path: '/favorites', icon: Heart },
  { name: 'Settings', path: '/settings', icon: Settings },
];

const Sidebar = () => {
  const location = useLocation();
  const darkMode = useSettingsStore((s) => s.darkMode);

  return (
    <div className={`fixed left-0 top-0 h-screen w-32 ${
      darkMode 
        ? 'bg-slate-800 border-slate-700' 
        : 'bg-cream-100 border-cream-200'
    } border-r flex flex-col shadow-sm`}>
      {/* Logo */}
      <div className={`p-6 border-b ${darkMode ? 'border-slate-700' : 'border-cream-200'}`}>
        <Link to="/" className="flex flex-col items-center gap-2">
          <div className="relative">
            <Cloud className="w-10 h-10 text-primary" strokeWidth={2.5} />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full" />
          </div>
          <div className="text-center">
            <div className={`${darkMode ? 'text-white' : 'text-gray-800'} font-bold text-lg tracking-tight`}>ATMOS</div>
            <div className={`text-[9px] ${darkMode ? 'text-gray-400' : 'text-gray-500'} leading-tight`}>
              Global Weather Intelligence
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`
                    flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl
                    transition-all duration-200
                    ${
                      isActive
                        ? 'bg-primary text-white shadow-lg shadow-primary/30'
                        : darkMode
                        ? 'text-gray-400 hover:text-white hover:bg-slate-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" strokeWidth={2} />
                  <span className="text-[10px] font-medium text-center leading-tight">
                    {item.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Globe Illustration */}
      <div className={`p-4 border-t ${darkMode ? 'border-slate-700' : 'border-cream-200'}`}>
        <div className="relative">
          {/* Globe */}
          <div className="relative w-16 h-16 mx-auto mb-3">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-purple/20 blur-xl" />
            <Globe2
              className="relative w-full h-full text-primary/60"
              strokeWidth={1.5}
            />
            {/* Orbital rings */}
            <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-spin-slow" />
            <div
              className="absolute inset-2 border border-primary/10 rounded-full"
              style={{ animation: 'spinSlow 12s linear infinite reverse' }}
            />
          </div>

          {/* Tagline */}
          <div className={`text-center text-[9px] leading-tight ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            <div className={`font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>One World.</div>
            <div>Every Weather.</div>
            <div>Real-Time Intelligence.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
