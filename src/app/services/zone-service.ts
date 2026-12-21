import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Zone, ZoneListResponse, ZoneResponse } from '../interfaces/zone-list-response';

@Service()
export class ZoneService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/zones`;

  getAll(): Observable<ZoneListResponse> {
    return this.http.get<ZoneListResponse>(this.baseUrl);
  }

  create(zone: Partial<Zone>): Observable<ZoneResponse> {
    return this.http.post<ZoneResponse>(this.baseUrl, zone);
  }

  update(id: number, zone: Partial<Zone>): Observable<ZoneResponse> {
    return this.http.put<ZoneResponse>(`${this.baseUrl}/${id}`, zone);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
