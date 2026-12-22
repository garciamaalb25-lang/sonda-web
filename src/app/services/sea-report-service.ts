import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SeaReport, SeaReportListResponse, SeaReportResponse } from '../interfaces/sea-report-list-response';

@Service()
export class SeaReportService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/sea-reports`;

  getAll(): Observable<SeaReportListResponse> {
    return this.http.get<SeaReportListResponse>(this.baseUrl);
  }

  create(seaReport: Partial<SeaReport>): Observable<SeaReportResponse> {
    return this.http.post<SeaReportResponse>(this.baseUrl, seaReport);
  }

  update(id: number, seaReport: Partial<SeaReport>): Observable<SeaReportResponse> {
    return this.http.put<SeaReportResponse>(`${this.baseUrl}/${id}`, seaReport);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
