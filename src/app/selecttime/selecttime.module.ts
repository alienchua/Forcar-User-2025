import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { SelecttimePageRoutingModule } from './selecttime-routing.module';

import { SelecttimePage } from './selecttime.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SelecttimePageRoutingModule,
    TranslateModule
  ],
  declarations: [SelecttimePage]
})
export class SelecttimePageModule {}
