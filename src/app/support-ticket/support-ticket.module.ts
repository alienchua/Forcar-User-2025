import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { SupportTicketPageRoutingModule } from './support-ticket-routing.module';

import { SupportTicketPage } from './support-ticket.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SupportTicketPageRoutingModule,
    TranslateModule
  ],
  declarations: [SupportTicketPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SupportTicketPageModule {}
