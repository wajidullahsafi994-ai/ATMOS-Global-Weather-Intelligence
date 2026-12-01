export interface City {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone: string;
  population?: number;
}

export interface SearchHistoryEntry {
  city: City;
  searchedAt: number;
}
