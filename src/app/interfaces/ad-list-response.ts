export interface AdListResponse {
  data: Ad[]
}

export interface AdResponse {
  data: Ad
}

export interface AdPhoto {
  id: number
  url: string
  ad_id: number
}

export interface Ad {
  id: number
  title: string
  category: string
  brand?: string
  price: number
  condition: string
  city: string
  main_photo_url?: string
  status: string
  description?: string
  user_id?: number
  photos?: AdPhoto[]
}
