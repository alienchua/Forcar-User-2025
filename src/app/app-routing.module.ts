import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'forcare',
    loadChildren: () => import('./forcare/forcare.module').then(m => m.ForcarePageModule)
  },
  {
    path: 'insurance',
    loadChildren: () => import('./insurance/insurance.module').then(m => m.InsurancePageModule)
  },
  {
    path: 'promotion',
    loadChildren: () => import('./promotion/promotion.module').then(m => m.PromotionPageModule)
  },
  {
    path: 'promo-details',
    loadChildren: () => import('./promo-details/promo-details.module').then(m => m.PromoDetailsPageModule)
  },
  {
    path: 'mycar',
    loadChildren: () => import('./mycar/mycar.module').then(m => m.MycarPageModule)
  },
  {
    path: 'mycardetails',
    loadChildren: () => import('./mycardetails/mycardetails.module').then(m => m.MycardetailsPageModule)
  },
  {
    path: 'forchannel',
    loadChildren: () => import('./forchannel/forchannel.module').then(m => m.ForchannelPageModule)
  },
  {
    path: 'forsupport',
    loadChildren: () => import('./forsupport/forsupport.module').then(m => m.ForsupportPageModule)
  },
  {
    path: 'formall',
    loadChildren: () => import('./formall/formall.module').then(m => m.FormallPageModule)
  },
  {
    path: 'forsupporttowing',
    loadChildren: () => import('./forsupporttowing/forsupporttowing.module').then(m => m.ForsupporttowingPageModule)
  },
  {
    path: 'forsupportbattery',
    loadChildren: () => import('./forsupportbattery/forsupportbattery.module').then(m => m.ForsupportbatteryPageModule)
  },
  {
    path: 'forchanneldetails',
    loadChildren: () => import('./forchanneldetails/forchanneldetails.module').then(m => m.ForchanneldetailsPageModule)
  },
  {
    path: 'formalldetails',
    loadChildren: () => import('./formalldetails/formalldetails.module').then(m => m.FormalldetailsPageModule)
  },
  {
    path: 'taskquotation',
    loadChildren: () => import('./taskquotation/taskquotation.module').then(m => m.TaskquotationPageModule)
  },
  {
    path: 'taskquotationdetails',
    loadChildren: () => import('./taskquotationdetails/taskquotationdetails.module').then(m => m.TaskquotationdetailsPageModule)
  },
  {
    path: 'taskappointment',
    loadChildren: () => import('./taskappointment/taskappointment.module').then(m => m.TaskappointmentPageModule)
  },
  {
    path: 'taskappointmentdetails',
    loadChildren: () => import('./taskappointmentdetails/taskappointmentdetails.module').then(m => m.TaskappointmentdetailsPageModule)
  },
  {
    path: 'selectdate',
    loadChildren: () => import('./selectdate/selectdate.module').then(m => m.SelectdatePageModule)
  },
  {
    path: 'selecttime',
    loadChildren: () => import('./selecttime/selecttime.module').then(m => m.SelecttimePageModule)
  },
  {
    path: 'forcaredetails',
    loadChildren: () => import('./forcaredetails/forcaredetails.module').then(m => m.ForcaredetailsPageModule)
  },
  {
    path: 'taskinvoice',
    loadChildren: () => import('./taskinvoice/taskinvoice.module').then(m => m.TaskinvoicePageModule)
  },
  {
    path: 'taskinvoicedetails',
    loadChildren: () => import('./taskinvoicedetails/taskinvoicedetails.module').then(m => m.TaskinvoicedetailsPageModule)
  },
  {
    path: 'taskquotationrequested',
    loadChildren: () => import('./taskquotationrequested/taskquotationrequested.module').then(m => m.TaskquotationrequestedPageModule)
  },
  {
    path: 'taskquotationrejected',
    loadChildren: () => import('./taskquotationrejected/taskquotationrejected.module').then(m => m.TaskquotationrejectedPageModule)
  },
  {
    path: 'terms',
    loadChildren: () => import('./terms/terms.module').then(m => m.TermsPageModule)
  },
  {
    path: 'favorite',
    loadChildren: () => import('./favorite/favorite.module').then(m => m.FavoritePageModule)
  },
  {
    path: 'support-create',
    loadChildren: () => import('./support-create/support-create.module').then(m => m.SupportCreatePageModule)
  },
  {
    path: 'support-detail',
    loadChildren: () => import('./support-detail/support-detail.module').then(m => m.SupportDetailPageModule)
  },
  {
    path: 'support-ticket',
    loadChildren: () => import('./support-ticket/support-ticket.module').then(m => m.SupportTicketPageModule)
  },
  {
    path: 'profile-edit',
    loadChildren: () => import('./profile-edit/profile-edit.module').then(m => m.ProfileEditPageModule)
  },
  {
    path: 'forchannelnewslist',
    loadChildren: () => import('./forchannelnewslist/forchannelnewslist.module').then(m => m.ForchannelnewslistPageModule)
  },
  {
    path: 'login-signup',
    loadChildren: () => import('./login-signup/login-signup.module').then(m => m.LoginSignupPageModule)
  },
  {
    path: 'login-password',
    loadChildren: () => import('./login-password/login-password.module').then(m => m.LoginPasswordPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'selector',
    loadChildren: () => import('./selector/selector.module').then(m => m.SelectorPageModule)
  },
  {
    path: 'term-pp',
    loadChildren: () => import('./term-pp/term-pp.module').then(m => m.TermPpPageModule)
  },
  {
    path: 'term-refund',
    loadChildren: () => import('./term-refund/term-refund.module').then(m => m.TermRefundPageModule)
  },
  {
    path: 'uploadpdf',
    loadChildren: () => import('./uploadpdf/uploadpdf.module').then(m => m.UploadpdfPageModule)
  },
  {
    path: 'vouchers',
    loadChildren: () => import('./vouchers/vouchers.module').then(m => m.VouchersPageModule)
  },
  {
    path: 'downloader',
    loadChildren: () => import('./downloader/downloader.module').then(m => m.DownloaderPageModule)
  },
  {
    path: 'playground',
    loadChildren: () => import('./playground/playground.module').then(m => m.PlaygroundPageModule)
  },
  {
    path: 'setting',
    loadChildren: () => import('./setting/setting.module').then(m => m.SettingPageModule)
  },
  {
    path: 'forcardetail-rating',
    loadChildren: () => import('./forcardetail-rating/forcardetail-rating.module').then(m => m.ForcardetailRatingPageModule)
  },
  {
    path: 'voucher-detail',
    loadChildren: () => import('./voucher-detail/voucher-detail.module').then(m => m.VoucherDetailPageModule)
  },
  {
    path: 'support',
    loadChildren: () => import('./support/support.module').then(m => m.SupportPageModule)
  },
  {
    path: 'invoice-details',
    loadChildren: () => import('./invoice-details/invoice-details.module').then(m => m.InvoiceDetailsPageModule)
  },
  {
    path: 'loan1',
    loadChildren: () => import('./loan1/loan1.module').then(m => m.Loan1PageModule)
  },
  {
    path: 'loan2',
    loadChildren: () => import('./loan2/loan2.module').then(m => m.Loan2PageModule)
  },
  {
    path: 'loan3',
    loadChildren: () => import('./loan3/loan3.module').then(m => m.Loan3PageModule)
  },
  {
    path: 'tab4',
    loadChildren: () => import('./tab4/tab4.module').then(m => m.Tab4PageModule)
  },
  {
    path: 'loan21',
    loadChildren: () => import('./loan21/loan21.module').then(m => m.Loan21PageModule)
  },
  {
    path: 'loan22',
    loadChildren: () => import('./loan22/loan22.module').then(m => m.Loan22PageModule)
  },
  {
    path: 'loan-bill',
    loadChildren: () => import('./loan-bill/loan-bill.module').then(m => m.LoanBillPageModule)

  },
  {
    path: 'loan-document',
    loadChildren: () => import('./loan-document/loan-document.module').then(m => m.LoanDocumentPageModule)
  },  {
    path: 'batteryhistory',
    loadChildren: () => import('./batteryhistory/batteryhistory.module').then( m => m.BatteryhistoryPageModule)
  },
  {
    path: 'batteryhistorydetail',
    loadChildren: () => import('./batteryhistorydetail/batteryhistorydetail.module').then( m => m.BatteryhistorydetailPageModule)
  },
  {
    path: 'forsupportemergencycall',
    loadChildren: () => import('./forsupportemergencycall/forsupportemergencycall.module').then( m => m.ForsupportemergencycallPageModule)
  },
  {
    path: 'forsupporttowingcall',
    loadChildren: () => import('./forsupporttowingcall/forsupporttowingcall.module').then( m => m.ForsupporttowingcallPageModule)
  },
  {
    path: 'formalllist',
    loadChildren: () => import('./formalllist/formalllist.module').then( m => m.FormalllistPageModule)
  },
  {
    path: 'formallwishlist',
    loadChildren: () => import('./formallwishlist/formallwishlist.module').then( m => m.FormallwishlistPageModule)
  },


];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }

