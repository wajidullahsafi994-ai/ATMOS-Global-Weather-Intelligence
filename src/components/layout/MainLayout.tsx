import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileNavigation from './MobileNavigation';
import CitySearch from '../search/CitySearch';
import { useSettingsStore } from '../../store/settingsStore';

const MainLayout = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const animationsEnabled = useSettingsStore((s) => s.animationsEnabled);

  return (
    <div
      className={`min-h-screen bg-slate-950 text-slate-100 ${
        animationsEnabled ? '' : 'no-anim'
      }`}
    >
      <Sidebar />
      <div className="md:ml-20 lg:ml-56">
        <Header onSearchClick={() => setSearchOpen(true)} />
        <main className="p-4 pb-24 md:p-8 md:pb-8">
          <Outlet />
        </main>
      </div>
      <MobileNavigation />
      {searchOpen && <CitySearch onClose={() => setSearchOpen(false)} />}
    </div>
  );
};

export default MainLayout;
