import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { BarberService } from '../../../core/models/barber-service.model';
import { BarberServiceService } from '../../../core/services/barber-service.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-service-list',
  templateUrl: './service-list.component.html',
  styleUrl: './service-list.component.scss',
  standalone: false,
})
export class ServiceListComponent implements OnInit {
  services: BarberService[] = [];
  displayedColumns = ['name', 'price', 'durationMinutes', 'active', 'actions'];

  constructor(
    private readonly barberServiceService: BarberServiceService,
    private readonly dialog: MatDialog,
    private readonly snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices(): void {
    this.barberServiceService.getAll().subscribe({
      next: services => (this.services = services),
      error: () => this.showMessage('Erro ao carregar serviços.'),
    });
  }

  toggleActive(service: BarberService): void {
    if (!service.id) {
      return;
    }

    const request = service.active
      ? this.barberServiceService.deactivate(service.id)
      : this.barberServiceService.activate(service.id);

    request.subscribe({
      next: () => {
        this.showMessage(`Serviço ${service.active ? 'desativado' : 'ativado'} com sucesso.`);
        this.loadServices();
      },
      error: () => this.showMessage('Erro ao alterar status do serviço.'),
    });
  }

  deleteService(service: BarberService): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Excluir serviço',
        message: `Deseja excluir ${service.name}?`,
        confirmText: 'Excluir',
      },
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (!confirmed || !service.id) {
        return;
      }

      this.barberServiceService.delete(service.id).subscribe({
        next: () => {
          this.showMessage('Serviço excluído com sucesso.');
          this.loadServices();
        },
        error: () => this.showMessage('Erro ao excluir serviço.'),
      });
    });
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, 'Fechar', { duration: 3500 });
  }
}
