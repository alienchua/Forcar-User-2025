import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForsupporttowingPage } from './forsupporttowing.page';

const routes: Routes = [
  {
    path: '',
    component: ForsupporttowingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForsupporttowingPageRoutingModule {}
