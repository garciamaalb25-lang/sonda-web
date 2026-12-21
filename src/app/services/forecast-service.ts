import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Forecast, ForecastListResponse } from '../interfaces/forecast-list-response';
import { ForecastResponse } from '../interfaces/forecast-response';

@Service()
export class ForecastService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/forecasts`;

  getAll(): Observable<ForecastListResponse> {
    return this.http.get<ForecastListResponse>(this.baseUrl);
  }

  create(forecast: Partial<Forecast>): Observable<ForecastResponse> {
    return this.http.post<ForecastResponse>(this.baseUrl, forecast);
  }

  update(id: number, forecast: Partial<Forecast>): Observable<ForecastResponse> {
    return this.http.put<ForecastResponse>(`${this.baseUrl}/${id}`, forecast);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
