import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FormalllistPage } from './formalllist.page';

const routes: Routes = [
  {
    path: '',
    component: FormalllistPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FormalllistPageRoutingModule {}
