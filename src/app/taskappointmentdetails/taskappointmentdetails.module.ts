import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { TaskappointmentdetailsPageRoutingModule } from './taskappointmentdetails-routing.module';

import { TaskappointmentdetailsPage } from './taskappointmentdetails.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TaskappointmentdetailsPageRoutingModule,
    TranslateModule
  ],
  declarations: [TaskappointmentdetailsPage]
})
export class TaskappointmentdetailsPageModule {}
