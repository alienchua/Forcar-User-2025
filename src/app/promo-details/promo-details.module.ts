import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { PromoDetailsPageRoutingModule } from './promo-details-routing.module';

import { PromoDetailsPage } from './promo-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PromoDetailsPageRoutingModule,
    TranslateModule
  ],
  declarations: [PromoDetailsPage]
})
export class PromoDetailsPageModule {}
