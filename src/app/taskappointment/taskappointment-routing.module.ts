import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TaskappointmentPage } from './taskappointment.page';

const routes: Routes = [
  {
    path: '',
    component: TaskappointmentPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TaskappointmentPageRoutingModule {}
