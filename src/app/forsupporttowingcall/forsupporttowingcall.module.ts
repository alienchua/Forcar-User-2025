import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ForsupporttowingcallPageRoutingModule } from './forsupporttowingcall-routing.module';
import { TranslateModule } from '@ngx-translate/core';
import { ForsupporttowingcallPage } from './forsupporttowingcall.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForsupporttowingcallPageRoutingModule,
    TranslateModule
  ],
  declarations: [ForsupporttowingcallPage]
})
export class ForsupporttowingcallPageModule {}
