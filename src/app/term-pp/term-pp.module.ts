import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TermPpPageRoutingModule } from './term-pp-routing.module';

import { TermPpPage } from './term-pp.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TermPpPageRoutingModule
  ],
  declarations: [TermPpPage]
})
export class TermPpPageModule {}
