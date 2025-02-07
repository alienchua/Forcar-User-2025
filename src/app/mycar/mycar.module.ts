import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { MycarPageRoutingModule } from './mycar-routing.module';

import { MycarPage } from './mycar.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MycarPageRoutingModule,
    TranslateModule
  ],
  declarations: [MycarPage]
})
export class MycarPageModule {}
