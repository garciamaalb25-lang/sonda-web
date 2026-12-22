export interface TideListResponse {
  data: Tide[]
}

export interface TideResponse {
  data: Tide
}

export interface Tide {
  id: number
  forecast_id: number
  type: string
  time: string
  height: number
}
