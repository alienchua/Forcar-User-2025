import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SelectdatePage } from './selectdate.page';

const routes: Routes = [
  {
    path: '',
    component: SelectdatePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SelectdatePageRoutingModule {}
