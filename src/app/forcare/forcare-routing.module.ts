import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForcarePage } from './forcare.page';

const routes: Routes = [
  {
    path: '',
    component: ForcarePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForcarePageRoutingModule {}
