import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TermPpPage } from './term-pp.page';

const routes: Routes = [
  {
    path: '',
    component: TermPpPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TermPpPageRoutingModule {}
