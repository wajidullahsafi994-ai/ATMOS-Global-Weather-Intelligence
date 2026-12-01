import { DailyForecastItem } from '../../types/weather';
import { conditionMeta } from '../../utils/weatherCodes';
import { relativeDay, formatDateShort } from '../../utils/dateFormatter';
import WeatherIcon from '../common/WeatherIcon';
import Temperature from '../common/Temperature';

interface Props {
  day: DailyForecastItem;
}

const ForecastCard = ({ day }: Props) => (
  <div className="flex flex-col items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 transition hover:border-atmos-500/40">
    <div className="text-center">
      <p className="font-medium text-white">{relativeDay(day.date)}</p>
      <p className="text-xs text-slate-500">{formatDateShort(day.date)}</p>
    </div>
    <WeatherIcon condition={day.condition} size={44} />
    <p className="text-xs text-slate-400">{conditionMeta(day.condition).label}</p>
    <div className="flex items-baseline gap-2">
      <Temperature celsius={day.maxTemperature} className="font-medium text-white" />
      <Temperature celsius={day.minTemperature} className="text-slate-400" />
    </div>
    <p className="text-[11px] text-atmos-300">
      💧 {day.precipitationSum.toFixed(1)}mm · {day.precipitationProbability}%
    </p>
  </div>
);

export default ForecastCard;
