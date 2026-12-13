import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileNavigation from './MobileNavigation';
import CitySearch from '../search/CitySearch';
import { useSettingsStore } from '../../store/settingsStore';
import { useThemeSync } from '../../hooks/useThemeSync';

const MainLayout = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const animationsEnabled = useSettingsStore((s) => s.animationsEnabled);
  
  // Sync theme with weather data
  useThemeSync();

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
      className={`relative min-h-screen ${animationsEnabled ? '' : 'no-anim'}`}
    >
      <div className="relative">
        <Sidebar />
        <div className="ml-20">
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
