import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { TaskquotationdetailsPageRoutingModule } from './taskquotationdetails-routing.module';

import { TaskquotationdetailsPage } from './taskquotationdetails.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TaskquotationdetailsPageRoutingModule,
    TranslateModule
  ],
  declarations: [TaskquotationdetailsPage]
})
export class TaskquotationdetailsPageModule {}
