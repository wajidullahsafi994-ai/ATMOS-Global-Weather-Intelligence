import { conditionMeta } from '../../utils/weatherCodes';
import { WeatherCondition } from '../../types/weather';

interface Props {
  condition: WeatherCondition;
  size?: number;
  className?: string;
  isDay?: boolean;
}

const Icon = ({ condition, size = 48, className = '', isDay = true }: Props) => {
  const { icon } = conditionMeta(condition);
  const stroke = isDay ? '#f59e0b' : '#94a3b8';

  switch (icon) {
    case 'sunny':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="32" cy="32" r="12" fill={stroke} />
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1={32 + 18 * Math.cos((i * Math.PI) / 4)}
              y1={32 + 18 * Math.sin((i * Math.PI) / 4)}
              x2={32 + 24 * Math.cos((i * Math.PI) / 4)}
              y2={32 + 24 * Math.sin((i * Math.PI) / 4)}
              stroke={stroke}
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );
    case 'cloudy':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M18 44h26a9 9 0 0 0 1-17.94A13 13 0 0 0 21 24.1 10 10 0 0 0 18 44z"
            fill="#cbd5e1"
          />
        </svg>
      );
    case 'rainy':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M18 40h26a9 9 0 0 0 1-17.94A13 13 0 0 0 21 20.1 10 10 0 0 0 18 40z"
            fill="#cbd5e1"
          />
          <line x1="24" y1="46" x2="22" y2="56" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <line x1="33" y1="46" x2="31" y2="58" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <line x1="42" y1="46" x2="40" y2="54" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'snowy':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M18 38h26a9 9 0 0 0 1-17.94A13 13 0 0 0 21 18.1 10 10 0 0 0 18 38z"
            fill="#e2e8f0"
          />
          <circle cx="24" cy="48" r="2.5" fill="#bae6fd" />
          <circle cx="33" cy="52" r="2.5" fill="#bae6fd" />
          <circle cx="42" cy="48" r="2.5" fill="#bae6fd" />
        </svg>
      );
    case 'storm':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M18 38h26a9 9 0 0 0 1-17.94A13 13 0 0 0 21 18.1 10 10 0 0 0 18 38z"
            fill="#94a3b8"
          />
          <path d="M34 42l-8 12h6l-3 10 11-14h-7l4-8h-3z" fill="#facc15" />
        </svg>
      );
  }
};

export default Icon;
