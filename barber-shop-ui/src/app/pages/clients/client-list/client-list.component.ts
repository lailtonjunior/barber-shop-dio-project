import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Client } from '../../../core/models/client.model';
import { ClientService } from '../../../core/services/client.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.scss',
  standalone: false,
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  displayedColumns = ['name', 'email', 'phone', 'actions'];

  constructor(
    private readonly clientService: ClientService,
    private readonly dialog: MatDialog,
    private readonly snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clientService.getAll().subscribe({
      next: clients => (this.clients = clients),
      error: () => this.showMessage('Erro ao carregar clientes.'),
    });
  }

  deleteClient(client: Client): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Excluir cliente',
        message: `Deseja excluir ${client.name}?`,
        confirmText: 'Excluir',
      },
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (!confirmed || !client.id) {
        return;
      }

      this.clientService.delete(client.id).subscribe({
        next: () => {
          this.showMessage('Cliente excluído com sucesso.');
          this.loadClients();
        },
        error: () => this.showMessage('Erro ao excluir cliente.'),
      });
    });
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, 'Fechar', { duration: 3500 });
  }
}
