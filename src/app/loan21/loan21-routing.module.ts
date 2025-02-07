import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Loan21Page } from './loan21.page';

const routes: Routes = [
  {
    path: '',
    component: Loan21Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Loan21PageRoutingModule {}
