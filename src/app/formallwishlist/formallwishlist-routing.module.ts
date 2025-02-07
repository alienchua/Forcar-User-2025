import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FormallwishlistPage } from './formallwishlist.page';

const routes: Routes = [
  {
    path: '',
    component: FormallwishlistPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FormallwishlistPageRoutingModule {}
