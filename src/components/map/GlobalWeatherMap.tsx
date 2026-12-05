import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchBulkTemperatures } from '../../services/weatherService';
import { useSettingsStore } from '../../store/settingsStore';
import { displayTemperature } from '../../utils/temperature';
import { useWeatherStore } from '../../store/weatherStore';
import MapControls from './MapControls';
import MapWeatherPopup from './MapWeatherPopup';

interface MapPoint {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

const MAJOR_CITIES: MapPoint[] = [
  { id: 'ny', name: 'New York', country: 'US', latitude: 40.71, longitude: -74.01 },
  { id: 'la', name: 'Los Angeles', country: 'US', latitude: 34.05, longitude: -118.24 },
  { id: 'mex', name: 'Mexico City', country: 'MX', latitude: 19.43, longitude: -99.13 },
  { id: 'bsa', name: 'São Paulo', country: 'BR', latitude: -23.55, longitude: -46.63 },
  { id: 'lon', name: 'London', country: 'GB', latitude: 51.51, longitude: -0.13 },
  { id: 'par', name: 'Paris', country: 'FR', latitude: 48.86, longitude: 2.35 },
  { id: 'ber', name: 'Berlin', country: 'DE', latitude: 52.52, longitude: 13.4 },
  { id: 'mad', name: 'Madrid', country: 'ES', latitude: 40.42, longitude: -3.7 },
  { id: 'rom', name: 'Rome', country: 'IT', latitude: 41.9, longitude: 12.5 },
  { id: 'mow', name: 'Moscow', country: 'RU', latitude: 55.76, longitude: 37.62 },
  { id: 'cai', name: 'Cairo', country: 'EG', latitude: 30.04, longitude: 31.24 },
  { id: 'lag', name: 'Lagos', country: 'NG', latitude: 6.52, longitude: 3.38 },
  { id: 'nai', name: 'Nairobi', country: 'KE', latitude: -1.29, longitude: 36.82 },
  { id: 'jnb', name: 'Johannesburg', country: 'ZA', latitude: -26.2, longitude: 28.05 },
  { id: 'dub', name: 'Dubai', country: 'AE', latitude: 25.2, longitude: 55.27 },
  { id: 'ist', name: 'Istanbul', country: 'TR', latitude: 41.01, longitude: 28.98 },
  { id: 'del', name: 'Delhi', country: 'IN', latitude: 28.61, longitude: 77.21 },
  { id: 'mum', name: 'Mumbai', country: 'IN', latitude: 19.08, longitude: 72.88 },
  { id: 'bkk', name: 'Bangkok', country: 'TH', latitude: 13.76, longitude: 100.5 },
  { id: 'sin', name: 'Singapore', country: 'SG', latitude: 1.35, longitude: 103.82 },
  { id: 'jak', name: 'Jakarta', country: 'ID', latitude: -6.21, longitude: 106.85 },
  { id: 'hkg', name: 'Hong Kong', country: 'HK', latitude: 22.32, longitude: 114.17 },
  { id: 'sha', name: 'Shanghai', country: 'CN', latitude: 31.23, longitude: 121.47 },
  { id: 'pek', name: 'Beijing', country: 'CN', latitude: 39.9, longitude: 116.41 },
  { id: 'sel', name: 'Seoul', country: 'KR', latitude: 37.57, longitude: 126.98 },
  { id: 'tok', name: 'Tokyo', country: 'JP', latitude: 35.68, longitude: 139.69 },
  { id: 'syd', name: 'Sydney', country: 'AU', latitude: -33.87, longitude: 151.21 },
  { id: 'akl', name: 'Auckland', country: 'NZ', latitude: -36.85, longitude: 174.76 },
];

const tempColor = (c: number): string => {
  if (c <= -10) return '#4338ca';
  if (c <= 0) return '#3b82f6';
  if (c <= 10) return '#22d3ee';
  if (c <= 20) return '#4ade80';
  if (c <= 30) return '#fbbf24';
  return '#ef4444';
};

const GlobalWeatherMap = () => {
  const unit = useSettingsStore((s) => s.temperatureUnit);
  const selectCity = useWeatherStore((s) => s.selectCity);
  const [temps, setTemps] = useState<Record<string, number | null>>({});
  const [selected, setSelected] = useState<MapPoint | null>(null);
  const [loading, setLoading] = useState(true);

  const center = useMemo(() => L.latLng(20, 10), []);
  const mapApiKey = import.meta.env.VITE_MAP_API_KEY || '';

  useEffect(() => {
    setLoading(true);
    fetchBulkTemperatures(MAJOR_CITIES)
      .then((values) => {
        const map: Record<string, number | null> = {};
        MAJOR_CITIES.forEach((c, i) => (map[c.id] = values[i]));
        setTemps(map);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="relative h-[calc(100vh-12rem)] min-h-[480px] overflow-hidden rounded-4xl border border-white/[0.08]">
      <MapContainer
        center={center}
        zoom={2}
        minZoom={2}
        maxZoom={10}
        scrollWheelZoom
        worldCopyJump
        className="h-full w-full"
        attributionControl={false}
      >
        <TileLayer
          url={
            mapApiKey
              ? `https://api.tomtom.com/map/1/tile/basic/main/{z}/{x}/{y}.png?key=${mapApiKey}`
              : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          }
          subdomains={mapApiKey ? [] : ["abcd"]}
          attribution={
            mapApiKey
              ? '&copy; <a href="https://tomtom.com">TomTom</a>'
              : '&copy; <a href="https://carto.com">CARTO</a>'
          }
        />
        {MAJOR_CITIES.map((point) => {
          const temp = temps[point.id];
          return (
            <CircleMarker
              key={point.id}
              center={[point.latitude, point.longitude]}
              radius={temp !== null && temp !== undefined ? 8 : 5}
              pathOptions={{
                color: temp != null ? tempColor(temp) : '#64748b',
                fillOpacity: 0.85,
                weight: 1,
              }}
              eventHandlers={{
                click: () => setSelected(point),
              }}
            >
              <Tooltip direction="top">
                <span className="font-medium">{point.name}</span>
                {temp != null
                  ? ` · ${displayTemperature(temp, unit)}°`
                  : ''}
              </Tooltip>
            </CircleMarker>
          );
        })}
      </MapContainer>

      <MapControls loading={loading} pointCount={MAJOR_CITIES.length} />
      {selected && (
        <MapWeatherPopup
          point={selected}
          onClose={() => setSelected(null)}
          onSelectCity={() => {
            selectCity({
              id: selected.id,
              name: selected.name,
              country: selected.country,
              countryCode: selected.country,
              latitude: selected.latitude,
              longitude: selected.longitude,
              timezone: 'auto',
            });
          }}
        />
      )}
    </div>
  );
};

export default GlobalWeatherMap;
