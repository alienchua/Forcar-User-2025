import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { ForcaredetailsPageRoutingModule } from './forcaredetails-routing.module';

import { ForcaredetailsPage } from './forcaredetails.page';
import { SwiperDirective } from '../directives/swiper.directive';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForcaredetailsPageRoutingModule,
    SwiperDirective,
    TranslateModule,
  ],
  declarations: [ForcaredetailsPage],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class ForcaredetailsPageModule {}
