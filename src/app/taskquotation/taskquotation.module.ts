import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { TaskquotationPageRoutingModule } from './taskquotation-routing.module';

import { TaskquotationPage } from './taskquotation.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TaskquotationPageRoutingModule,
    TranslateModule
  ],
  declarations: [TaskquotationPage]
})
export class TaskquotationPageModule {}
