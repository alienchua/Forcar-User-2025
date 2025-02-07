import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { FormalldetailsPageRoutingModule } from './formalldetails-routing.module';

import { FormalldetailsPage } from './formalldetails.page';
import { SwiperDirective } from '../directives/swiper.directive';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FormalldetailsPageRoutingModule,
    TranslateModule,
    SwiperDirective
  ],
  declarations: [FormalldetailsPage],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class FormalldetailsPageModule {}
