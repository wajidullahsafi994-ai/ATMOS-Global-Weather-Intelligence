import { useGeolocation } from '../../hooks/useGeolocation';
import { useWeatherStore } from '../../store/weatherStore';
import { useSettingsStore } from '../../store/settingsStore';

interface Props {
  loading: boolean;
  pointCount: number;
}

const MapControls = ({ loading, pointCount }: Props) => {
  const { loading: geoLoading, request } = useGeolocation();
  const selectCity = useWeatherStore((s) => s.selectCity);
  const unit = useSettingsStore((s) => s.temperatureUnit);

  const handleLocate = async () => {
    const located = await request();
    if (located) selectCity(located);
  };

  return (
    <div className="absolute left-3 top-3 z-[1000] flex flex-col gap-2 rounded-xl bg-slate-950/80 p-3 text-xs text-slate-300 backdrop-blur">
      <p className="font-semibold text-white">Live temperatures</p>
      <p>{loading ? `Loading ${pointCount} cities…` : `${pointCount} major cities`}</p>
      <p className="text-slate-500">Unit: °{unit === 'celsius' ? 'C' : 'F'}</p>
      <button
        onClick={handleLocate}
        className="mt-1 flex items-center gap-1.5 rounded-lg bg-atmos-500/20 px-2.5 py-1.5 font-medium text-atmos-300 transition hover:bg-atmos-500/30"
      >
        {geoLoading ? 'Locating…' : 'My location'}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      </button>
    </div>
  );
};

export default MapControls;
