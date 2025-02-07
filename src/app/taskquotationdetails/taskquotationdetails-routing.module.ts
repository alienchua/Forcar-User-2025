import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TaskquotationdetailsPage } from './taskquotationdetails.page';

const routes: Routes = [
  {
    path: '',
    component: TaskquotationdetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TaskquotationdetailsPageRoutingModule {}
