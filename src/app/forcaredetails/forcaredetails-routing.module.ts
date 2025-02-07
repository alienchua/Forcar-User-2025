import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForcaredetailsPage } from './forcaredetails.page';

const routes: Routes = [
  {
    path: '',
    component: ForcaredetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForcaredetailsPageRoutingModule {}
