import { DatePipe } from '@angular/common';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationExtras } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import firebase from 'firebase';
import { SelectdatePage } from '../selectdate/selectdate.page';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone:false
})
export class Tab2Page implements OnInit {

  constructor(
    private nav: NavController,
    private http: HttpClient,
    private modal: ModalController,
    private actroute: ActivatedRoute,
    private datepipe: DatePipe,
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

  date = new Date().getTime();
  tab = 0;
  userid = ''
  quotation = []
  appointment = []
  invoice = []
  keyword = '';
  datestart = ''
  dateend = '';
  loadedQuotation = false;
  loadedApt = false;
  loadedInv = false;
  pageQuotation = 1;
  pageAppointment = 1;
  pageInvoice = 1;

  ngOnInit() {
    this.actroute.queryParams.subscribe(s => {

      firebase.auth().onAuthStateChanged(a => {
        if (a) {

          this.userid = a.uid
          // a['status'] == "Complete" && 
          this.http.post('https://api.forcar.com.my:3000/selectuserappointment', { userid: a.uid }).subscribe(f => {
            let today = new Date().getTime()
            this.appointment = f['data'].filter(a => new Date(a['appointment_date']).getTime() > today).sort((a, b) => a.appointment_date - b.appointment_date)//  && this.date < a.appointment_date // request no need see time
            f['data'] ? this.loadedApt = true : '';
            console.log(this.appointment)
          })

          this.http.post('https://api.forcar.com.my:3000/selectuserquotations', { userid: a.uid }).subscribe(f => {
            this.quotation = f['data'].filter(a => a['status'] == 'Complete' || a['status'] == 'Pending' || a['status'] == 'Rejected').sort((a, b) => a.appointment_date - b.appointment_date)
            f['data'] ? this.loadedQuotation = true : '';
          })

          this.http.post('https://api.forcar.com.my:3000/selectuserorders', { userid: a.uid }).subscribe(f => {
            this.invoice = f['data'].sort((a, b) => b.date - a.date);
            f['data'] ? this.loadedInv = true : '';

            console.log(this.invoice[0])
            let temp = this.invoice[0]

            // console.log(temp['price'])
            // console.log(temp['total_recieve'])
            // console.log(temp['voucher_discount'])

          })

        }

      })
    })

    this.datestart = new Date('01 Jan 2022').toISOString();
    this.dateend = new Date(this.datepipe.transform(new Date().setDate(new Date().getDate() + 5), 'dd MMM yyyy')).toISOString();
  }

  jsonparser(x) {
    return JSON.parse(x)[0]?.['name'];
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
      this.datestart = data;
      this.pageQuotation = 1;
      this.pageAppointment = 1;
      this.pageInvoice = 1;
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
      this.dateend = data;
      this.pageQuotation = 1;
      this.pageAppointment = 1;
      this.pageInvoice = 1;
    }
  }

  quotationAll() {

    let s: NavigationExtras = {
      queryParams: {
        id: this.userid,
      }
    }

    this.nav.navigateForward(['taskquotation'], s)
  }

  quotationDetails(x) {

    this.nav.navigateForward('taskquotationdetails?id=' + x.quotation_id)
  }

  appointmentAll() {
    this.nav.navigateForward('taskappointment?id=' + this.userid)
  }

  appointmentDetails(x) {
    this.nav.navigateForward('taskappointmentdetails?id=' + x.appointment_id)
  }

  invoiceAll() {
    this.nav.navigateForward('taskinvoice?id=' + this.userid)
  }

  invoiceDetails(x) {
    this.nav.navigateForward('taskinvoicedetails?id=' + x.quotation_id)
  }

  filterer(x) {
    return (x || []).filter(a => ((a['car_plate'] || '') + (a['invoice_id'] || '')).toLowerCase().includes(this.keyword.toLowerCase())).filter(a => (
      (new Date(a['date']) >= new Date(new Date(this.datestart).getTime() - 57600000) && new Date(a['date']) <= new Date(new Date(this.dateend).getTime() + 28800000))
    ))
  }

  checkfullpaid(x) {
    // console.log( Math.round(x['price'] - x['total_recieve']) - Math.round(x['voucher_discount'] || 0) )
    return Math.round(x['price'] - x['total_recieve']) - Math.round(x['voucher_discount'] || x['voucherdiscount'] || 0) > 0
  }

  vouchercounter(x) {
    return (x['voucher_name'] ? (x['voucher_type'] == 'Amount' ? x['voucher_discount'] : (x['price'] * x['voucher_discount'] / 100)) : 0)
  }

  toInvoice() {
    this.nav.navigateForward('invoice-details')
  }
  
}
