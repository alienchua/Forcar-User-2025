import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BatteryhistoryPage } from './batteryhistory.page';

const routes: Routes = [
  {
    path: '',
    component: BatteryhistoryPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BatteryhistoryPageRoutingModule {}
