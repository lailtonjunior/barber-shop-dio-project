import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';

import { ClientService } from '../../../core/services/client.service';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.scss',
  standalone: false,
})
export class ClientFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  clientId?: number;
  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
  });

  constructor(
    private readonly clientService: ClientService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly snackBar: MatSnackBar,
  ) {}

  get isEditMode(): boolean {
    return !!this.clientId;
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.clientId = id;
      this.clientService.getById(id).subscribe({
        next: client => this.form.patchValue(client),
        error: () => this.showMessage('Erro ao carregar cliente.'),
      });
    }
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const request = this.clientId
      ? this.clientService.update(this.clientId, this.form.getRawValue())
      : this.clientService.create(this.form.getRawValue());

    request.subscribe({
      next: () => {
        this.showMessage(`Cliente ${this.isEditMode ? 'atualizado' : 'cadastrado'} com sucesso.`);
        this.router.navigate(['/clients']);
      },
      error: () => this.showMessage('Erro ao salvar cliente.'),
    });
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, 'Fechar', { duration: 3500 });
  }
}
