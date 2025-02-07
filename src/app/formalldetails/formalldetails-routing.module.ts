import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FormalldetailsPage } from './formalldetails.page';

const routes: Routes = [
  {
    path: '',
    component: FormalldetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FormalldetailsPageRoutingModule {}
