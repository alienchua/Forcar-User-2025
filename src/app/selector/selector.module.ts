import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { SelectorPageRoutingModule } from './selector-routing.module';

import { SelectorPage } from './selector.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SelectorPageRoutingModule,
    TranslateModule
  ],
  declarations: [SelectorPage]
})
export class SelectorPageModule {}
