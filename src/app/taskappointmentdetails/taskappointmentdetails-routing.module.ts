import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TaskappointmentdetailsPage } from './taskappointmentdetails.page';

const routes: Routes = [
  {
    path: '',
    component: TaskappointmentdetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TaskappointmentdetailsPageRoutingModule {}
