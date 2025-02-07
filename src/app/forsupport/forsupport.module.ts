import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { ForsupportPageRoutingModule } from './forsupport-routing.module';

import { ForsupportPage } from './forsupport.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForsupportPageRoutingModule,
    TranslateModule
  ],
  declarations: [ForsupportPage]
})
export class ForsupportPageModule {}
