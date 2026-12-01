import { displayTemperature } from '../../utils/temperature';
import { useSettingsStore } from '../../store/settingsStore';
import { TemperatureUnit } from '../../types/weather';

interface Props {
  celsius: number;
  unit?: TemperatureUnit;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showUnit?: boolean;
  className?: string;
}

const SIZES: Record<string, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-2xl',
  xl: 'text-4xl',
  hero: 'text-7xl font-thin',
};

export default function Temperature({
  celsius,
  unit,
  size = 'md',
  showUnit = false,
  className = '',
}: Props) {
  const storeUnit = useSettingsStore((s) => s.temperatureUnit);
  const activeUnit = unit ?? storeUnit;
  const value = displayTemperature(celsius, activeUnit);

  return (
    <span className={`${SIZES[size]} ${className}`}>
      {value}
      {showUnit ? `°${activeUnit === 'celsius' ? 'C' : 'F'}` : '°'}
    </span>
  );
}
