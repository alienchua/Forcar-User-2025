import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FormallwishlistPageRoutingModule } from './formallwishlist-routing.module';
import { FormallwishlistPage } from './formallwishlist.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FormallwishlistPageRoutingModule,
    TranslateModule
  ],
  declarations: [FormallwishlistPage]
})
export class FormallwishlistPageModule {}
