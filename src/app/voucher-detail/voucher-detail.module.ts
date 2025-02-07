import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { VoucherDetailPageRoutingModule } from './voucher-detail-routing.module';

import { VoucherDetailPage } from './voucher-detail.page';
import { SwiperDirective } from '../directives/swiper.directive';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VoucherDetailPageRoutingModule,
    TranslateModule,
    SwiperDirective
  ],
  declarations: [VoucherDetailPage],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class VoucherDetailPageModule {}
