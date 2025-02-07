import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { TaskinvoicedetailsPageRoutingModule } from './taskinvoicedetails-routing.module';

import { TaskinvoicedetailsPage } from './taskinvoicedetails.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TaskinvoicedetailsPageRoutingModule,
    TranslateModule
  ],
  declarations: [TaskinvoicedetailsPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TaskinvoicedetailsPageModule {}
