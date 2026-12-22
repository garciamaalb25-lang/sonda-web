import { Zone } from './zone-list-response';

export interface SpotListResponse {
  data: Spot[]
}

export interface SpotResponse {
  data: Spot
}

export interface Spot {
  id: number
  zone_id: number
  name: string
  latitude: number
  longitude: number
  bottom_type: string
  min_depth: number
  max_depth: number
  legal_status: string
  access_type: string
  species?: string
  description?: string
  validated: boolean
  user_id?: number
  zone?: Zone
}
