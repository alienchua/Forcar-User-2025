import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { SelectdatePageRoutingModule } from './selectdate-routing.module';

import { SelectdatePage } from './selectdate.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SelectdatePageRoutingModule,
    TranslateModule
  ],
  declarations: [SelectdatePage]
})
export class SelectdatePageModule {}
