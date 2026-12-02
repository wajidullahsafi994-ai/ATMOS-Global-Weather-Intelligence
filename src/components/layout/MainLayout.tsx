import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileNavigation from './MobileNavigation';
import CitySearch from '../search/CitySearch';
import { useSettingsStore } from '../../store/settingsStore';

const MainLayout = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const animationsEnabled = useSettingsStore((s) => s.animationsEnabled);
  const darkMode = useSettingsStore((s) => s.darkMode);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !searchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  return (
    <div
      className={`relative min-h-screen ${
        darkMode
          ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100'
          : 'bg-gradient-to-br from-sky-100 via-sky-50 to-blue-50 text-gray-800'
      } ${animationsEnabled ? '' : 'no-anim'}`}
    >
      <div className="relative">
        <Sidebar />
        <div className="ml-32">
          <Header onSearchClick={() => setSearchOpen(true)} />
          <main className="p-6">
            <Outlet />
          </main>
        </div>
        <MobileNavigation />
        {searchOpen && <CitySearch onClose={() => setSearchOpen(false)} />}
      </div>
    </div>
  );
};

export default MainLayout;
