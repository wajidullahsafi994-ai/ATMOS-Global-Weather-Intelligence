import { City } from '../../types/city';
import { formatCurrentTime } from '../../utils/dateFormatter';

interface Props {
  city: City;
  timezone?: string;
  localTime?: string;
}

const CityInformation = ({ city, timezone }: Props) => (
  <div className="grid gap-3 sm:grid-cols-2">
    <div>
      <p className="text-xs uppercase tracking-wider text-slate-500">Location</p>
      <p className="text-sm text-white">
        {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°
      </p>
    </div>
    <div>
      <p className="text-xs uppercase tracking-wider text-slate-500">Country</p>
      <p className="text-sm text-white">
        {city.admin1 ? `${city.admin1}, ` : ''}
        {city.country}
      </p>
    </div>
    <div>
      <p className="text-xs uppercase tracking-wider text-slate-500">Local time</p>
      <p className="text-sm text-white">
        {timezone && timezone !== 'auto'
          ? formatCurrentTime(timezone)
          : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </p>
    </div>
    <div>
      <p className="text-xs uppercase tracking-wider text-slate-500">Population</p>
      <p className="text-sm text-white">
        {city.population ? city.population.toLocaleString() : '—'}
      </p>
    </div>
  </div>
);

export default CityInformation;
