import { useWeatherStore } from '../store/weatherStore';
import { Wind } from 'lucide-react';

const AirQuality = () => {
  const selectedCity = useWeatherStore((s) => s.selectedCity);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="heading-display text-4xl mb-2">Air quality</h1>
        {selectedCity && (
          <p className="text-sm opacity-60">
            {selectedCity.name}, {selectedCity.country}
          </p>
        )}
      </div>

      {/* Placeholder - Will be fully implemented in task #11 */}
      <div className="aura-card p-12 text-center">
        <Wind className="w-16 h-16 mx-auto mb-4 opacity-40" strokeWidth={1.5} />
        <h2 className="text-xl font-medium mb-2">Air Quality Monitoring</h2>
        <p className="opacity-60 max-w-md mx-auto">
          Air quality index, pollutant levels, and 24-hour trends will be displayed here.
          Implementation coming soon.
        </p>
      </div>
    </div>
  );
};

export default AirQuality;
