import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForchannelnewslistPage } from './forchannelnewslist.page';

const routes: Routes = [
  {
    path: '',
    component: ForchannelnewslistPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForchannelnewslistPageRoutingModule {}
