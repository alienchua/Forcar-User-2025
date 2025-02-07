import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';

import { IonicModule } from '@ionic/angular';

import { FormalllistPageRoutingModule } from './formalllist-routing.module';

import { FormalllistPage } from './formalllist.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FormalllistPageRoutingModule,
    TranslateModule
  ],
  declarations: [FormalllistPage]
})
export class FormalllistPageModule {}
