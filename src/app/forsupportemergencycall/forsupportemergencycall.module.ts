import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ForsupportemergencycallPageRoutingModule } from './forsupportemergencycall-routing.module';
import { TranslateModule } from '@ngx-translate/core';
import { ForsupportemergencycallPage } from './forsupportemergencycall.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForsupportemergencycallPageRoutingModule,
    TranslateModule
  ],
  declarations: [ForsupportemergencycallPage]
})
export class ForsupportemergencycallPageModule {}
