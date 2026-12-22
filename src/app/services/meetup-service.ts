import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Meetup, MeetupListResponse, MeetupResponse } from '../interfaces/meetup-list-response';

@Service()
export class MeetupService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/meetups`;

  getAll(): Observable<MeetupListResponse> {
    return this.http.get<MeetupListResponse>(this.baseUrl);
  }

  create(meetup: Partial<Meetup>): Observable<MeetupResponse> {
    return this.http.post<MeetupResponse>(this.baseUrl, meetup);
  }

  update(id: number, meetup: Partial<Meetup>): Observable<MeetupResponse> {
    return this.http.put<MeetupResponse>(`${this.baseUrl}/${id}`, meetup);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  join(id: number): Observable<MeetupResponse> {
    return this.http.post<MeetupResponse>(`${this.baseUrl}/${id}/join`, {});
  }

  leave(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/leave`);
  }
}
