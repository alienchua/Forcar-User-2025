import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TaskinvoicePage } from './taskinvoice.page';

const routes: Routes = [
  {
    path: '',
    component: TaskinvoicePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TaskinvoicePageRoutingModule {}
