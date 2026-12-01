import { City } from './city';
import { HourlyForecastItem, DailyForecastItem, CurrentWeather } from './weather';

export interface CityForecast {
  city: City;
  current: CurrentWeather;
  hourly: HourlyForecastItem[];
  daily: DailyForecastItem[];
  fetchedAt: number;
}
