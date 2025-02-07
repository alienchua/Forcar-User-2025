import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';
import { MycardetailsPageRoutingModule } from './mycardetails-routing.module';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { MycardetailsPage } from './mycardetails.page';
import { SwiperDirective } from '../directives/swiper.directive';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MycardetailsPageRoutingModule,
    TranslateModule,
    PdfViewerModule,
    SwiperDirective
  ],
  declarations: [MycardetailsPage],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class MycardetailsPageModule {}
