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
      className={`relative min-h-screen bg-navy-950 text-slate-100 ${
        animationsEnabled ? '' : 'no-anim'
      }`}
    >
      {/* Subtle gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-navy-900/50 via-transparent to-purple-dark/10 pointer-events-none" />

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
