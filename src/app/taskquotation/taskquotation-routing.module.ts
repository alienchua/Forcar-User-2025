import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TaskquotationPage } from './taskquotation.page';

const routes: Routes = [
  {
    path: '',
    component: TaskquotationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TaskquotationPageRoutingModule {}
