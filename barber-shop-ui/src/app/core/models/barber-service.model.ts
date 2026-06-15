export interface BarberService {
  id?: number;
  name: string;
  description?: string;
  price: number;
  durationMinutes: number;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}
