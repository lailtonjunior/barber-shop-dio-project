import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';

import { BarberService } from '../../../core/models/barber-service.model';
import { BarberServiceService } from '../../../core/services/barber-service.service';

@Component({
  selector: 'app-service-form',
  templateUrl: './service-form.component.html',
  styleUrl: './service-form.component.scss',
  standalone: false,
})
export class ServiceFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  serviceId?: number;
  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
    price: [0, [Validators.required, Validators.min(0.01)]],
    durationMinutes: [30, [Validators.required, Validators.min(1)]],
    active: [true],
  });

  constructor(
    private readonly barberServiceService: BarberServiceService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly snackBar: MatSnackBar,
  ) {}

  get isEditMode(): boolean {
    return !!this.serviceId;
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.serviceId = id;
      this.barberServiceService.getAll().subscribe({
        next: services => {
          const service = services.find(item => item.id === id);
          if (service) {
            this.form.patchValue(service);
          }
        },
        error: () => this.showMessage('Erro ao carregar serviço.'),
      });
    }
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue() as BarberService;
    const request = this.serviceId
      ? this.barberServiceService.update(this.serviceId, payload)
      : this.barberServiceService.create(payload);

    request.subscribe({
      next: () => {
        this.showMessage(`Serviço ${this.isEditMode ? 'atualizado' : 'cadastrado'} com sucesso.`);
        this.router.navigate(['/services']);
      },
      error: () => this.showMessage('Erro ao salvar serviço.'),
    });
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, 'Fechar', { duration: 3500 });
  }
}
