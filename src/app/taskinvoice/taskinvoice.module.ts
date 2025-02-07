import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { TaskinvoicePageRoutingModule } from './taskinvoice-routing.module';

import { TaskinvoicePage } from './taskinvoice.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TaskinvoicePageRoutingModule,
    TranslateModule
  ],
  declarations: [TaskinvoicePage]
})
export class TaskinvoicePageModule {}
