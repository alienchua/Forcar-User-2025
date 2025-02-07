import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LoanBillPageRoutingModule } from './loan-bill-routing.module';
import { TranslateModule } from '@ngx-translate/core';
import { LoanBillPage } from './loan-bill.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoanBillPageRoutingModule,
    TranslateModule
  ],
  declarations: [LoanBillPage]
})
export class LoanBillPageModule {}
