import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LoanDocumentPageRoutingModule } from './loan-document-routing.module';
import { TranslateModule } from '@ngx-translate/core';
import { LoanDocumentPage } from './loan-document.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoanDocumentPageRoutingModule,
    TranslateModule
  ],
  declarations: [LoanDocumentPage]
})
export class LoanDocumentPageModule { }
