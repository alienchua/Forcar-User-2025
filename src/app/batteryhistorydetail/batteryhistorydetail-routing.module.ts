import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BatteryhistorydetailPage } from './batteryhistorydetail.page';

const routes: Routes = [
  {
    path: '',
    component: BatteryhistorydetailPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BatteryhistorydetailPageRoutingModule {}
