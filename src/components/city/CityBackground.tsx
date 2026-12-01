import { ReactNode } from 'react';
import { WeatherCondition } from '../../types/weather';

const GRADIENTS: Record<WeatherCondition, string> = {
  clear: 'from-orange-400/30 via-atmos-500/20 to-slate-900',
  'partly-cloudy': 'from-slate-400/20 via-atmos-500/15 to-slate-900',
  cloudy: 'from-slate-500/20 via-slate-600/15 to-slate-900',
  fog: 'from-slate-400/25 via-slate-500/15 to-slate-900',
  drizzle: 'from-atmos-600/25 via-atmos-500/15 to-slate-900',
  rain: 'from-atmos-700/30 via-atmos-600/20 to-slate-900',
  snow: 'from-sky-300/20 via-slate-400/15 to-slate-900',
  sleet: 'from-sky-400/20 via-slate-500/15 to-slate-900',
  thunderstorm: 'from-slate-700/30 via-slate-800/20 to-slate-900',
  hail: 'from-slate-600/25 via-slate-700/15 to-slate-900',
};

interface Props {
  condition: WeatherCondition;
  children: ReactNode;
}

const CityBackground = ({ condition, children }: Props) => (
  <div
    className={`rounded-2xl bg-gradient-to-br p-6 shadow-glass ring-1 ring-white/10 ${GRADIENTS[condition]}`}
  >
    {children}
  </div>
);

export default CityBackground;
