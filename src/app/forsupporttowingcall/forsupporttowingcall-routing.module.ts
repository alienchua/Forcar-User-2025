import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForsupporttowingcallPage } from './forsupporttowingcall.page';

const routes: Routes = [
  {
    path: '',
    component: ForsupporttowingcallPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForsupporttowingcallPageRoutingModule {}
