import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';

import { LoginPasswordPageRoutingModule } from './login-password-routing.module';

import { LoginPasswordPage } from './login-password.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoginPasswordPageRoutingModule,
    TranslateModule
  ],
  declarations: [LoginPasswordPage]
})
export class LoginPasswordPageModule {}
