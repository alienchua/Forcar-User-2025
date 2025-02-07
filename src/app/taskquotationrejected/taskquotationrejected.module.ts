import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { TaskquotationrejectedPageRoutingModule } from './taskquotationrejected-routing.module';

import { TaskquotationrejectedPage } from './taskquotationrejected.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TaskquotationrejectedPageRoutingModule,
    TranslateModule
  ],
  declarations: [TaskquotationrejectedPage]
})
export class TaskquotationrejectedPageModule {}
