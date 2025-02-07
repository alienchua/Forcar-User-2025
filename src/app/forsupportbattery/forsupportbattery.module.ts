import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { ForsupportbatteryPageRoutingModule } from './forsupportbattery-routing.module';

import { ForsupportbatteryPage } from './forsupportbattery.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForsupportbatteryPageRoutingModule,
    TranslateModule
  ],
  declarations: [ForsupportbatteryPage]
})
export class ForsupportbatteryPageModule {}
