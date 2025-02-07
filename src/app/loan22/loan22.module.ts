import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Loan22PageRoutingModule } from './loan22-routing.module';

import { Loan22Page } from './loan22.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Loan22PageRoutingModule
  ],
  declarations: [Loan22Page]
})
export class Loan22PageModule {}
