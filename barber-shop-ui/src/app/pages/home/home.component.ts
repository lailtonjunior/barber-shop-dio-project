import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { forkJoin } from 'rxjs';

import { BarberService } from '../../core/models/barber-service.model';
import { Client } from '../../core/models/client.model';
import { Schedule } from '../../core/models/schedule.model';
import { BarberServiceService } from '../../core/services/barber-service.service';
import { ClientService } from '../../core/services/client.service';
import { ScheduleService } from '../../core/services/schedule.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: false,
})
export class HomeComponent implements OnInit {
  clients: Client[] = [];
  services: BarberService[] = [];
  schedules: Schedule[] = [];
  upcomingSchedules: Schedule[] = [];

  constructor(
    private readonly clientService: ClientService,
    private readonly barberServiceService: BarberServiceService,
    private readonly scheduleService: ScheduleService,
    private readonly snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  private loadDashboard(): void {
    forkJoin({
      clients: this.clientService.getAll(),
      services: this.barberServiceService.getAll(),
      schedules: this.scheduleService.getAll(),
    }).subscribe({
      next: ({ clients, services, schedules }) => {
        this.clients = clients;
        this.services = services;
        this.schedules = schedules;
        this.upcomingSchedules = this.getUpcomingSchedules(schedules);
      },
      error: () => this.showError('Não foi possível carregar o dashboard.'),
    });
  }

  private getUpcomingSchedules(schedules: Schedule[]): Schedule[] {
    const now = new Date();

    return schedules
      .filter(schedule => schedule.status === 'SCHEDULED')
      .filter(schedule => new Date(`${schedule.date}T${schedule.time || '00:00'}`) >= now)
      .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
      .slice(0, 5);
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Fechar', { duration: 4000 });
  }
}
