import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { User, UserListResponse } from '../interfaces/user-list-response';
import { UserResponse } from '../interfaces/user-response';

@Service()
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/users`;

  getAll(): Observable<UserListResponse> {
    return this.http.get<UserListResponse>(this.baseUrl);
  }

  create(user: Partial<User>): Observable<UserResponse> {
    return this.http.post<UserResponse>(this.baseUrl, user);
  }

  update(id: number, user: Partial<User>): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.baseUrl}/${id}`, user);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
