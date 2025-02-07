import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';
import { ForchannelPageRoutingModule } from './forchannel-routing.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { ForchannelPage } from './forchannel.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForchannelPageRoutingModule,
    TranslateModule,
    NgxPaginationModule
  ],
  declarations: [ForchannelPage]
})
export class ForchannelPageModule {}
