import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Ad, AdListResponse, AdResponse } from '../interfaces/ad-list-response';

@Service()
export class AdService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/ads`;

  getAll(): Observable<AdListResponse> {
    return this.http.get<AdListResponse>(this.baseUrl);
  }

  create(ad: Partial<Ad>): Observable<AdResponse> {
    return this.http.post<AdResponse>(this.baseUrl, ad);
  }

  update(id: number, ad: Partial<Ad>): Observable<AdResponse> {
    return this.http.put<AdResponse>(`${this.baseUrl}/${id}`, ad);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
