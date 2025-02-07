import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SelecttimePage } from './selecttime.page';

const routes: Routes = [
  {
    path: '',
    component: SelecttimePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SelecttimePageRoutingModule {}
