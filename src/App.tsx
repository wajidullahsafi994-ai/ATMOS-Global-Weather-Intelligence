import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Forecast from './pages/Forecast';
import WorldMap from './pages/WorldMap';
import ExploreWorld from './pages/ExploreWorld';
import Favorites from './pages/Favorites';
import AirQuality from './pages/AirQuality';
import Settings from './pages/Settings';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/forecast" element={<Forecast />} />
        <Route path="/world-map" element={<WorldMap />} />
        <Route path="/explore" element={<ExploreWorld />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/air-quality" element={<AirQuality />} />
        <Route path="/settings" element={<Settings />} />
        {/* Legacy route redirect */}
        <Route path="/map" element={<Navigate to="/world-map" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
