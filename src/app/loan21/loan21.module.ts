import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Loan21PageRoutingModule } from './loan21-routing.module';

import { Loan21Page } from './loan21.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Loan21PageRoutingModule
  ],
  declarations: [Loan21Page]
})
export class Loan21PageModule {}
