import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForcardetailRatingPage } from './forcardetail-rating.page';

const routes: Routes = [
  {
    path: '',
    component: ForcardetailRatingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForcardetailRatingPageRoutingModule {}
