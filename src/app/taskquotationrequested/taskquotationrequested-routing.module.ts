import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TaskquotationrequestedPage } from './taskquotationrequested.page';

const routes: Routes = [
  {
    path: '',
    component: TaskquotationrequestedPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TaskquotationrequestedPageRoutingModule {}
