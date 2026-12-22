export interface SeaReportListResponse {
  data: SeaReport[]
}

export interface SeaReportResponse {
  data: SeaReport
}

export interface SeaReport {
  id: number
  zone_id: number
  spot_id: number
  date: string
  visibility: number
  water_temperature: number
  wind_direction: string
  wave_height: number
  comment?: string
  user_id?: number
}
