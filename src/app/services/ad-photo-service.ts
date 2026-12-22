import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AdPhoto } from '../interfaces/ad-list-response';

@Service()
export class AdPhotoService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/ad-photos`;

  create(photo: Partial<AdPhoto>): Observable<{ data: AdPhoto }> {
    return this.http.post<{ data: AdPhoto }>(this.baseUrl, photo);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
