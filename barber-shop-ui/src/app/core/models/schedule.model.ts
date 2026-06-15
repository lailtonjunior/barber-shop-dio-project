import { BarberService } from './barber-service.model';
import { Client } from './client.model';

export type ScheduleStatus = 'SCHEDULED' | 'COMPLETED' | 'CANCELED';

export interface Schedule {
  id?: number;
  clientId?: number;
  serviceId?: number;
  client?: Client;
  service?: BarberService;
  date: string;
  time: string;
  status: ScheduleStatus;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SchedulePayload {
  clientId: number;
  serviceId: number;
  date: string;
  time: string;
  notes?: string;
}
