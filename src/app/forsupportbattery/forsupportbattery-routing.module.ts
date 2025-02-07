import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForsupportbatteryPage } from './forsupportbattery.page';

const routes: Routes = [
  {
    path: '',
    component: ForsupportbatteryPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForsupportbatteryPageRoutingModule {}
