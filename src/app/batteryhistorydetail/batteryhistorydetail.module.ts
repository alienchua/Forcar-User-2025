import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';

import { BatteryhistorydetailPageRoutingModule } from './batteryhistorydetail-routing.module';

import { BatteryhistorydetailPage } from './batteryhistorydetail.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BatteryhistorydetailPageRoutingModule,
    TranslateModule
  ],
  declarations: [BatteryhistorydetailPage]
})
export class BatteryhistorydetailPageModule {}
