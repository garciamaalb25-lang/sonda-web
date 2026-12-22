export interface MeetupListResponse {
  data: Meetup[]
}

export interface MeetupResponse {
  data: Meetup
}

export interface Meetup {
  id: number
  spot_id: number
  title: string
  date_time: string
  max_participants: number
  min_level: string
  status: string
  meeting_point: string
  description?: string
  user_id?: number
  participants_count?: number
}
