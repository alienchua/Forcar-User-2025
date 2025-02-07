import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { ForcardetailRatingPageRoutingModule } from './forcardetail-rating-routing.module';

import { ForcardetailRatingPage } from './forcardetail-rating.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForcardetailRatingPageRoutingModule,
    TranslateModule
  ],
  declarations: [ForcardetailRatingPage]
})
export class ForcardetailRatingPageModule {}
