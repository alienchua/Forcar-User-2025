import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { ForchanneldetailsPageRoutingModule } from './forchanneldetails-routing.module';

import { ForchanneldetailsPage } from './forchanneldetails.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForchanneldetailsPageRoutingModule,
    TranslateModule
  ],
  declarations: [ForchanneldetailsPage]
})
export class ForchanneldetailsPageModule {}
