export type WeatherCondition =
  | 'clear'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'sleet'
  | 'thunderstorm'
  | 'hail';

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  windDirection: number;
  windGusts: number;
  isDay: boolean;
  condition: WeatherCondition;
  weatherCode: number;
  time: string;
  precipitation: number;
  cloudCover: number;
  visibility: number;
  uvIndex: number;
}

export interface HourlyForecastItem {
  time: string;
  temperature: number;
  apparentTemperature: number;
  precipitationProbability: number;
  precipitation: number;
  windSpeed: number;
  condition: WeatherCondition;
  weatherCode: number;
  isDay: boolean;
}

export interface DailyForecastItem {
  date: string;
  maxTemperature: number;
  minTemperature: number;
  maxWind: number;
  precipitationSum: number;
  precipitationProbability: number;
  sunrise: string;
  sunset: string;
  condition: WeatherCondition;
  weatherCode: number;
  uvIndexMax: number;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyForecastItem[];
  daily: DailyForecastItem[];
  timezone: string;
}

export type TemperatureUnit = 'celsius' | 'fahrenheit';
export type WindUnit = 'kmh' | 'mph' | 'ms';

export interface AirQuality {
  pm10: number;
  pm2_5: number;
  europeanAqi: number;
  usAqi: number;
  ozone: number;
  nitrogenDioxide: number;
}
