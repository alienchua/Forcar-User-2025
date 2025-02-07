import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { ForsupporttowingPageRoutingModule } from './forsupporttowing-routing.module';

import { ForsupporttowingPage } from './forsupporttowing.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForsupporttowingPageRoutingModule,
    TranslateModule
  ],
  declarations: [ForsupporttowingPage]
})
export class ForsupporttowingPageModule {}
