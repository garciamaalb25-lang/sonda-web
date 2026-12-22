import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Tide, TideListResponse, TideResponse } from '../interfaces/tide-list-response';

@Service()
export class TideService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/tides`;

  getAll(): Observable<TideListResponse> {
    return this.http.get<TideListResponse>(this.baseUrl);
  }

  create(tide: Partial<Tide>): Observable<TideResponse> {
    return this.http.post<TideResponse>(this.baseUrl, tide);
  }

  update(id: number, tide: Partial<Tide>): Observable<TideResponse> {
    return this.http.put<TideResponse>(`${this.baseUrl}/${id}`, tide);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
