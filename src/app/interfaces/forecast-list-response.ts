import { Zone } from './zone-list-response';

export interface ForecastListResponse {
  data: Forecast[]
}

export interface Forecast {
  id: number
  zone_id: number
  zone?: Zone
  date: string
  visibility: number
  visibility_level: string
  water_temperature: number
  air_temperature: number
  wind_speed: number
  wind_direction: string
  wave_height: number
  suitable: boolean
  tides?: Tide[]
}

export interface Tide {
  id: number
  forecast_id: number
  type: string
  time: string
  height: number
}
