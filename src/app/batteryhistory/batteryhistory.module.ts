import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import {TranslateModule} from '@ngx-translate/core';

import { BatteryhistoryPageRoutingModule } from './batteryhistory-routing.module';

import { BatteryhistoryPage } from './batteryhistory.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BatteryhistoryPageRoutingModule,
    TranslateModule
  ],
  declarations: [BatteryhistoryPage]
})
export class BatteryhistoryPageModule {}
