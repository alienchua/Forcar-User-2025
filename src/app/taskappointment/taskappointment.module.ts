import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { TaskappointmentPageRoutingModule } from './taskappointment-routing.module';

import { TaskappointmentPage } from './taskappointment.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TaskappointmentPageRoutingModule,
    TranslateModule
  ],
  declarations: [TaskappointmentPage]
})
export class TaskappointmentPageModule {}
