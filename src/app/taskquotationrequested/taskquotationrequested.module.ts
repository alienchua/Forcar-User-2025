import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { TaskquotationrequestedPageRoutingModule } from './taskquotationrequested-routing.module';

import { TaskquotationrequestedPage } from './taskquotationrequested.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TaskquotationrequestedPageRoutingModule,
    TranslateModule
  ],
  declarations: [TaskquotationrequestedPage]
})
export class TaskquotationrequestedPageModule {}
