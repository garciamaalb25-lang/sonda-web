export interface ZoneListResponse {
  data: Zone[]
}

export interface ZoneResponse {
  data: Zone
}

export interface Zone {
  id: number
  name: string
  province: string
  latitude: number
  longitude: number
}
