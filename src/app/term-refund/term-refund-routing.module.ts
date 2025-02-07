import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TermRefundPage } from './term-refund.page';

const routes: Routes = [
  {
    path: '',
    component: TermRefundPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TermRefundPageRoutingModule {}
