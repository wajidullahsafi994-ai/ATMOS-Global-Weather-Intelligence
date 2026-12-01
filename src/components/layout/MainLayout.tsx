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
      className={`aurora-bg relative min-h-screen overflow-x-clip text-slate-100 ${
        animationsEnabled ? '' : 'no-anim'
      }`}
    >
      {/* drifting aurora blobs */}
      {animationsEnabled && (
        <>
          <div
            className="aurora-blob animate-aurora-shift left-[-10%] top-[-15%] h-[36rem] w-[36rem]"
            style={{ background: 'rgba(47,168,224,0.10)' }}
          />
          <div
            className="aurora-blob animate-aurora-shift right-[-12%] top-[10%] h-[40rem] w-[40rem]"
            style={{ background: 'rgba(139,124,246,0.09)', animationDelay: '-8s' }}
          />
        </>
      )}

      <div className="relative">
        <Sidebar />
        <div className="md:ml-20 lg:ml-60">
          <Header onSearchClick={() => setSearchOpen(true)} />
          <main className="mx-auto max-w-7xl p-4 pb-28 md:p-8 md:pb-10 lg:px-10">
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
