export interface LicenseListResponse {
  data: License[]
}

export interface LicenseResponse {
  data: License
}

export interface License {
  id: number
  user_id: number
  number: string
  type: string
  region: string
  issue_date: string
  expiration_date: string
  valid: boolean
}
