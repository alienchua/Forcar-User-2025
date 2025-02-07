import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LoanDocumentPage } from './loan-document.page';

const routes: Routes = [
  {
    path: '',
    component: LoanDocumentPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LoanDocumentPageRoutingModule {}
