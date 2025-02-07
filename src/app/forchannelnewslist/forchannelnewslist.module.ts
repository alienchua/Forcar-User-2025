import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { ForchannelnewslistPageRoutingModule } from './forchannelnewslist-routing.module';

import { ForchannelnewslistPage } from './forchannelnewslist.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForchannelnewslistPageRoutingModule,
    TranslateModule
  ],
  declarations: [ForchannelnewslistPage]
})
export class ForchannelnewslistPageModule {}
