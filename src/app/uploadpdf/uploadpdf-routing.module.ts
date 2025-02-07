import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { UploadpdfPage } from './uploadpdf.page';

const routes: Routes = [
  {
    path: '',
    component: UploadpdfPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UploadpdfPageRoutingModule {}
