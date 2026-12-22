import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Spot, SpotListResponse, SpotResponse } from '../interfaces/spot-list-response';

@Service()
export class SpotService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/spots`;

  getAll(): Observable<SpotListResponse> {
    return this.http.get<SpotListResponse>(this.baseUrl);
  }

  create(spot: Partial<Spot>): Observable<SpotResponse> {
    return this.http.post<SpotResponse>(this.baseUrl, spot);
  }

  update(id: number, spot: Partial<Spot>): Observable<SpotResponse> {
    return this.http.put<SpotResponse>(`${this.baseUrl}/${id}`, spot);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
