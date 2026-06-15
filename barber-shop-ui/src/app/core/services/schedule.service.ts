import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Schedule, SchedulePayload } from '../models/schedule.model';

@Injectable({
  providedIn: 'root',
})
export class ScheduleService {
  private readonly apiUrl = `${environment.apiUrl}/schedules`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Schedule[]> {
    return this.http.get<Schedule[]>(this.apiUrl);
  }

  getById(id: number): Observable<Schedule> {
    return this.http.get<Schedule>(`${this.apiUrl}/${id}`);
  }

  getByDate(date: string): Observable<Schedule[]> {
    return this.http.get<Schedule[]>(`${this.apiUrl}/by-date`, { params: { date } });
  }

  create(schedule: SchedulePayload): Observable<Schedule> {
    return this.http.post<Schedule>(this.apiUrl, schedule);
  }

  complete(id: number): Observable<Schedule> {
    return this.http.patch<Schedule>(`${this.apiUrl}/${id}/complete`, {});
  }

  cancel(id: number): Observable<Schedule> {
    return this.http.patch<Schedule>(`${this.apiUrl}/${id}/cancel`, {});
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
