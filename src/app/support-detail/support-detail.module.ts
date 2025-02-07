import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { SupportDetailPageRoutingModule } from './support-detail-routing.module';

import { SupportDetailPage } from './support-detail.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SupportDetailPageRoutingModule,
    TranslateModule
  ],
  declarations: [SupportDetailPage]
})
export class SupportDetailPageModule {}
