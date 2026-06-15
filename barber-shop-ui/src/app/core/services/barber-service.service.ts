import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { BarberService } from '../models/barber-service.model';

@Injectable({
  providedIn: 'root',
})
export class BarberServiceService {
  private readonly apiUrl = `${environment.apiUrl}/services`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<BarberService[]> {
    return this.http.get<BarberService[]>(this.apiUrl);
  }

  create(service: BarberService): Observable<BarberService> {
    return this.http.post<BarberService>(this.apiUrl, service);
  }

  update(id: number, service: BarberService): Observable<BarberService> {
    return this.http.put<BarberService>(`${this.apiUrl}/${id}`, service);
  }

  activate(id: number): Observable<BarberService> {
    return this.http.patch<BarberService>(`${this.apiUrl}/${id}/activate`, {});
  }

  deactivate(id: number): Observable<BarberService> {
    return this.http.patch<BarberService>(`${this.apiUrl}/${id}/deactivate`, {});
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
