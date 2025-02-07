import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { FormallPageRoutingModule } from './formall-routing.module';

import { FormallPage } from './formall.page';
import { SwiperDirective } from '../directives/swiper.directive';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FormallPageRoutingModule,
    TranslateModule,
    SwiperDirective
  ],
  declarations: [FormallPage],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class FormallPageModule {}
