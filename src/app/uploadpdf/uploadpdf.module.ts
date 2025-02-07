import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { UploadpdfPageRoutingModule } from './uploadpdf-routing.module';

import { UploadpdfPage } from './uploadpdf.page';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    UploadpdfPageRoutingModule,
    TranslateModule
  ],
  declarations: [UploadpdfPage]
})
export class UploadpdfPageModule {}
