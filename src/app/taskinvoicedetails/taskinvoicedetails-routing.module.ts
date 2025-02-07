import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TaskinvoicedetailsPage } from './taskinvoicedetails.page';

const routes: Routes = [
  {
    path: '',
    component: TaskinvoicedetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TaskinvoicedetailsPageRoutingModule {}
