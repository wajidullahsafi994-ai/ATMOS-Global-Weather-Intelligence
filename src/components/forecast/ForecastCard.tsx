import { DailyForecastItem } from '../../types/weather';
import { conditionMeta } from '../../utils/weatherCodes';
import { relativeDay, formatDateShort } from '../../utils/dateFormatter';
import WeatherIcon from '../common/WeatherIcon';
import Temperature from '../common/Temperature';

interface Props {
  day: DailyForecastItem;
}

const ForecastCard = ({ day }: Props) => (
  <div className="glass glass-hover tilt-card flex flex-col items-center gap-2 rounded-4xl p-5">
    <div className="text-center">
      <p className="text-sm font-medium text-white">{relativeDay(day.date)}</p>
      <p className="text-[11px] text-slate-500">{formatDateShort(day.date)}</p>
    </div>
    <WeatherIcon condition={day.condition} size={42} />
    <p className="text-[11px] text-slate-400">{conditionMeta(day.condition).label}</p>
    <div className="flex items-baseline gap-2">
      <Temperature celsius={day.maxTemperature} size="lg" className="display-num text-white" />
      <Temperature celsius={day.minTemperature} size="lg" className="display-num text-slate-500" />
    </div>
    <p className="text-[10px] tabular-nums text-atmos-400/80">
      💧 {day.precipitationSum.toFixed(1)}mm · {day.precipitationProbability}%
    </p>
  </div>
);

export default ForecastCard;
