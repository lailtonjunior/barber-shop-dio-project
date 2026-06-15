import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Schedule, ScheduleStatus } from '../../../core/models/schedule.model';
import { ScheduleService } from '../../../core/services/schedule.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-schedule-list',
  templateUrl: './schedule-list.component.html',
  styleUrl: './schedule-list.component.scss',
  standalone: false,
})
export class ScheduleListComponent implements OnInit {
  schedules: Schedule[] = [];
  dateFilter = new FormControl<Date | null>(null);
  displayedColumns = ['date', 'client', 'service', 'status', 'actions'];

  constructor(
    private readonly scheduleService: ScheduleService,
    private readonly dialog: MatDialog,
    private readonly snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadSchedules();
  }

  loadSchedules(): void {
    this.scheduleService.getAll().subscribe({
      next: schedules => (this.schedules = schedules),
      error: () => this.showMessage('Erro ao carregar agendamentos.'),
    });
  }

  filterByDate(): void {
    const date = this.dateFilter.value;
    if (!date) {
      this.loadSchedules();
      return;
    }

    this.scheduleService.getByDate(this.formatDate(date)).subscribe({
      next: schedules => (this.schedules = schedules),
      error: () => this.showMessage('Erro ao filtrar agendamentos.'),
    });
  }

  clearFilter(): void {
    this.dateFilter.reset();
    this.loadSchedules();
  }

  complete(schedule: Schedule): void {
    if (!schedule.id) {
      return;
    }

    this.scheduleService.complete(schedule.id).subscribe({
      next: () => {
        this.showMessage('Agendamento concluído.');
        this.refreshCurrentView();
      },
      error: () => this.showMessage('Erro ao concluir agendamento.'),
    });
  }

  cancel(schedule: Schedule): void {
    if (!schedule.id) {
      return;
    }

    this.scheduleService.cancel(schedule.id).subscribe({
      next: () => {
        this.showMessage('Agendamento cancelado.');
        this.refreshCurrentView();
      },
      error: () => this.showMessage('Erro ao cancelar agendamento.'),
    });
  }

  deleteSchedule(schedule: Schedule): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Excluir agendamento',
        message: 'Deseja excluir este agendamento?',
        confirmText: 'Excluir',
      },
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (!confirmed || !schedule.id) {
        return;
      }

      this.scheduleService.delete(schedule.id).subscribe({
        next: () => {
          this.showMessage('Agendamento excluído com sucesso.');
          this.refreshCurrentView();
        },
        error: () => this.showMessage('Erro ao excluir agendamento.'),
      });
    });
  }

  statusLabel(status: ScheduleStatus): string {
    const labels: Record<ScheduleStatus, string> = {
      SCHEDULED: 'Agendado',
      COMPLETED: 'Concluído',
      CANCELED: 'Cancelado',
    };

    return labels[status] || status;
  }

  statusClass(status: ScheduleStatus): string {
    return `status-${status.toLowerCase()}`;
  }

  private refreshCurrentView(): void {
    this.dateFilter.value ? this.filterByDate() : this.loadSchedules();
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
