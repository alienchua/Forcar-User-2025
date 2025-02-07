import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MycardetailsPage } from './mycardetails.page';

const routes: Routes = [
  {
    path: '',
    component: MycardetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MycardetailsPageRoutingModule {}
