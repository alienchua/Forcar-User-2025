import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LoanBillPage } from './loan-bill.page';

const routes: Routes = [
  {
    path: '',
    component: LoanBillPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LoanBillPageRoutingModule {}
