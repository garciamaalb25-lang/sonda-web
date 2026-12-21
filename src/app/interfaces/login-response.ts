import { User } from './user-list-response';

export interface LoginResponse {
  token: string
  user: User
}
