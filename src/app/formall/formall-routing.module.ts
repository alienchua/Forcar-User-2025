import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FormallPage } from './formall.page';

const routes: Routes = [
  {
    path: '',
    component: FormallPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FormallPageRoutingModule {}
