import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { InsurancePageRoutingModule } from './insurance-routing.module';

import { InsurancePage } from './insurance.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    InsurancePageRoutingModule,
    TranslateModule
  ],
  declarations: [InsurancePage]
})
export class InsurancePageModule {}
