import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

import { BarberService } from '../../../core/models/barber-service.model';
import { Client } from '../../../core/models/client.model';
import { BarberServiceService } from '../../../core/services/barber-service.service';
import { ClientService } from '../../../core/services/client.service';
import { ScheduleService } from '../../../core/services/schedule.service';

@Component({
  selector: 'app-schedule-form',
  templateUrl: './schedule-form.component.html',
  styleUrl: './schedule-form.component.scss',
  standalone: false,
})
export class ScheduleFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  clients: Client[] = [];
  services: BarberService[] = [];
  form = this.fb.nonNullable.group({
    clientId: [0, [Validators.required, Validators.min(1)]],
    serviceId: [0, [Validators.required, Validators.min(1)]],
    date: [new Date(), [Validators.required]],
    time: ['', [Validators.required]],
    notes: [''],
  });

  constructor(
    private readonly clientService: ClientService,
    private readonly barberServiceService: BarberServiceService,
    private readonly scheduleService: ScheduleService,
    private readonly router: Router,
    private readonly snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.clientService.getAll().subscribe({
      next: clients => (this.clients = clients),
      error: () => this.showMessage('Erro ao carregar clientes.'),
    });

    this.barberServiceService.getAll().subscribe({
      next: services => (this.services = services.filter(service => service.active)),
      error: () => this.showMessage('Erro ao carregar serviços.'),
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.scheduleService
      .create({
        clientId: value.clientId,
        serviceId: value.serviceId,
        date: this.formatDate(value.date),
        time: value.time,
        notes: value.notes,
      })
      .subscribe({
        next: () => {
          this.showMessage('Agendamento criado com sucesso.');
          this.router.navigate(['/schedules']);
        },
        error: () => this.showMessage('Erro ao criar agendamento.'),
      });
  }

  private formatDate(date: Date): string {
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, 'Fechar', { duration: 3500 });
  }
}
