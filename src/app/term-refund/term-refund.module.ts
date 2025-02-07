import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { TermRefundPageRoutingModule } from './term-refund-routing.module';

import { TermRefundPage } from './term-refund.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TermRefundPageRoutingModule,
    TranslateModule
  ],
  declarations: [TermRefundPage]
})
export class TermRefundPageModule {}
