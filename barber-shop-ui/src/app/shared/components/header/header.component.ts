import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  standalone: false,
})
export class HeaderComponent {
  readonly links = [
    { label: 'Início', path: '/', icon: 'dashboard' },
    { label: 'Clientes', path: '/clients', icon: 'groups' },
    { label: 'Serviços', path: '/services', icon: 'content_cut' },
    { label: 'Agendamentos', path: '/schedules', icon: 'event_available' },
  ];
}
