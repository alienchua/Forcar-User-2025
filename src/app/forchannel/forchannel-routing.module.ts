import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForchannelPage } from './forchannel.page';

const routes: Routes = [
  {
    path: '',
    component: ForchannelPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForchannelPageRoutingModule {}
