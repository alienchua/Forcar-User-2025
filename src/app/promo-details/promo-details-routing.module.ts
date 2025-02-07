import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PromoDetailsPage } from './promo-details.page';

const routes: Routes = [
  {
    path: '',
    component: PromoDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PromoDetailsPageRoutingModule {}
