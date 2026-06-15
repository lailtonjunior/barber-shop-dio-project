import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ClientFormComponent } from './pages/clients/client-form/client-form.component';
import { ClientListComponent } from './pages/clients/client-list/client-list.component';
import { HomeComponent } from './pages/home/home.component';
import { ScheduleFormComponent } from './pages/schedules/schedule-form/schedule-form.component';
import { ScheduleListComponent } from './pages/schedules/schedule-list/schedule-list.component';
import { ServiceFormComponent } from './pages/services/service-form/service-form.component';
import { ServiceListComponent } from './pages/services/service-list/service-list.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'clients', component: ClientListComponent },
  { path: 'clients/new', component: ClientFormComponent },
  { path: 'clients/:id/edit', component: ClientFormComponent },
  { path: 'services', component: ServiceListComponent },
  { path: 'services/new', component: ServiceFormComponent },
  { path: 'services/:id/edit', component: ServiceFormComponent },
  { path: 'schedules', component: ScheduleListComponent },
  { path: 'schedules/new', component: ScheduleFormComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
