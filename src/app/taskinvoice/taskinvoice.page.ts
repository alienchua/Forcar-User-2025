import { DatePipe } from '@angular/common';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { SelectdatePage } from '../selectdate/selectdate.page';

@Component({
  selector: 'app-taskinvoice',
  templateUrl: './taskinvoice.page.html',
  styleUrls: ['./taskinvoice.page.scss'],
  standalone: false
})
export class TaskinvoicePage implements OnInit {

  constructor(
    private nav: NavController,
    private modal: ModalController,
    private http: HttpClient,
    private actRoute: ActivatedRoute,
    private datepipe: DatePipe,
    public router: IonRouterOutlet,
    private storage: Storage,
    private translate: TranslateService,
  ) {
    // this.storage.create().then(() => {
      this.storage.get('lang').then(data => {

        if (data) {
          translate.use(data);
        } else {
          this.translate.setDefaultLang('en');
        }
      })
    // });
  }

  tab = 0;
  datestart = ''
  dateend = ''

  topay = []
  paid = []
  void = []
  keyword = '';
  date = new Date().getTime();

  checkfullpaid(x) {
    return Math.round(x['price'] - x['total_recieve']) - Math.round(x['voucher_discount']);
  }

  ngOnInit() {
    this.datestart = new Date('02 Jan 2022').toISOString();
    this.dateend = new Date(this.datepipe.transform(new Date().setDate(new Date().getDate()), 'dd MMM yyyy')).toISOString();

    // this.dateend = new Date(this.datepipe.transform(new Date().setDate(new Date().getDate()+5), 'dd MMM yyyy')).toISOString();

    this.actRoute.queryParams.subscribe(a => {

      this.http.post('https://api.forcar.com.my:3000/selectuserorders', { userid: a.id }).subscribe(f => {
        this.topay = f['data'].filter(a => this.checkfullpaid(a) > 0 && a['status'] != 'Cancel').reverse();
        this.paid = f['data'].filter(a => this.checkfullpaid(a) < 1 && a['status'] != 'Cancel').reverse();
        this.void = f['data'].filter(a => (a['status'] == 'Cancel')).reverse();

        console.log(this.topay, this.paid, this.void)

      })

    })

  }

  async datestartfilter() {
    const modal = await this.modal.create({
      component: SelectdatePage,
      // breakpoints: [0.55],
      // initialBreakpoint: 0.7,
      componentProps: { date: this.datestart }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.datestart = data
    }
  }

  async dateendfilter() {
    const modal = await this.modal.create({
      component: SelectdatePage,
      // breakpoints: [0.55],
      // initialBreakpoint: 0.7,
      componentProps: { date: this.dateend }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.dateend = data
    }
  }


  toDetails(x) {
    this.nav.navigateForward('taskinvoicedetails?id=' + x.quotation_id)
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  filterer(x) {
    return (x || []).filter(a => ((a['car_plate'] || '')).toLowerCase().includes(this.keyword.toLowerCase())).filter(a => (
      (new Date(a['date']) >= new Date(new Date(this.datestart).getTime() - 57600000) && new Date(a['date']) <= new Date(new Date(this.dateend).getTime() + 28800000))
    ))
  }

}
