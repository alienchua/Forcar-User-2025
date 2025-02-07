import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Loan22Page } from './loan22.page';

const routes: Routes = [
  {
    path: '',
    component: Loan22Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Loan22PageRoutingModule {}
