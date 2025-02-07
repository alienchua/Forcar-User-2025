import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';
import { ForcarePageRoutingModule } from './forcare-routing.module';
import { ForcarePage } from './forcare.page';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForcarePageRoutingModule,
    TranslateModule,
    NgxPaginationModule
  ],
  declarations: [ForcarePage]
})
export class ForcarePageModule { }
