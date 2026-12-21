import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { License, LicenseListResponse, LicenseResponse } from '../interfaces/license-list-response';

@Service()
export class LicenseService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/licenses`;

  getAll(): Observable<LicenseListResponse> {
    return this.http.get<LicenseListResponse>(this.baseUrl);
  }

  create(license: Partial<License>): Observable<LicenseResponse> {
    return this.http.post<LicenseResponse>(this.baseUrl, license);
  }

  update(id: number, license: Partial<License>): Observable<LicenseResponse> {
    return this.http.put<LicenseResponse>(`${this.baseUrl}/${id}`, license);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
