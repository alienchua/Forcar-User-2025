import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForsupportPage } from './forsupport.page';

const routes: Routes = [
  {
    path: '',
    component: ForsupportPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForsupportPageRoutingModule {}
