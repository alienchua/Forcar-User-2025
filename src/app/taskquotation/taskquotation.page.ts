import { DatePipe } from '@angular/common';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationExtras } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController, NavParams } from '@ionic/angular';
import { SelectdatePage } from '../selectdate/selectdate.page';

@Component({
  selector: 'app-taskquotation',
  templateUrl: './taskquotation.page.html',
  styleUrls: ['./taskquotation.page.scss'],
  standalone: false
})
export class TaskquotationPage implements OnInit {

  constructor(
    public router: IonRouterOutlet,
    private nav: NavController,
    private modal: ModalController,
    private http: HttpClient,
    private actroute: ActivatedRoute,
    private datepipe: DatePipe,
    private storage: Storage,
    private translate: TranslateService,
  ) {
    // this.storage.create().then(() => {
      this.storage.get('lang').then(data => {
        
        if (data) {
          translate.use(data);
        }else{
          this.translate.setDefaultLang('en');
        }
      })
    // });
   }

  tab = 0;
  datestart = ''
  dateend = ''

  requested = [
    // { name: 'WWJ 2222', request: 1657014546000, on: 1658014546000, time: 1658014546000, status: false, price: 200 },
    // { name: 'WWJ 1223', request: 1657024546000, on: 1658024546000, time: 1658024546000, status: false, price: 200 },
    // { name: 'WWJ 32', request: 1657034546000, on: 1658034546000, time: 1658034546000, status: true, price: 200 },
    // { name: 'WWJ 666', request: 1657044546000, on: 1658044546000, time: 1658044546000, status: true, price: 200 },
    // { name: 'WWJ 4567', request: 1657054546000, on: 1658054546000, time: 1658054546000, status: false, price: 200 }
  ]
  quotation = []
  rejected = [
    // { name: 'WWJ 5522', request: 1657014546000, on: 1658014546000, time: 1658014546000 },
    // { name: 'WWJ 88', request: 1657024546000, on: 1658024546000, time: 1658024546000 },
    // { name: 'WWJ 888', request: 1657034546000, on: 1658034546000, time: 1658034546000 },
    // { name: 'WWJ 3388', request: 1657044546000, on: 1658044546000, time: 1658044546000 },
    // { name: 'WWJ 1123', request: 1657054546000, on: 1658054546000, time: 1658054546000 }
  ]
  keyword = '';

  ngOnInit() {

    this.actroute.queryParams.subscribe(s => {

      this.datestart = new Date('02 Jan 2022').toISOString();
      this.dateend = new Date(this.datepipe.transform(new Date().setDate(new Date().getDate()+5), 'dd MMM yyyy')).toISOString();

      this.http.post('https://api.forcar.com.my:3000/selectuserquotations', { userid: s.id }).subscribe(f => {
        console.log(f)

        this.quotation = f['data'].filter(a => a['status'] == 'Complete' || a['status'] == 'Pending').sort((a, b) => a.appointment_date - b.appointment_date)
        console.log('quotation', this.quotation)
        // this.received = this.quotaionlist.filter(a => a['attachment'] && a['status'] == 'Complete')
        // this.complete = this.quotaionlist.filter( a => a['appointment_date'] && a['status'] == 'Complete' )
        // this.reject = (this.reject || []).concat(this.quotaionlist.filter(a => a['status'] == 'Reject' || a['status'] == 'Cancel'));
      })

      this.http.post('https://api.forcar.com.my:3000/getuserrequest', { id: s.id }).subscribe(f => {
        console.log(f['data'])
        let temp = f['data']
        this.requested = temp.filter(a => a['status'] == 'Pending').sort((a, b) => a.date - b.date);
        this.rejected = temp.filter(a => a['status'] == 'Reject' || a['status'] == 'Cancel').sort((a, b) => b.date - a.date);

        console.log('requested', this.requested)
        console.log('rejected', this.rejected)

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

  quotationDetails(x) {

    this.nav.navigateForward('taskquotationdetails?id=' + x.quotation_id)
  }

  quotationRequested(x) {
    this.nav.navigateForward('taskquotationrequested?id=' + x.request_id)
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  filterer(x) {

    return (x || []).filter(a => ((a['user_name'] || '') + (a['car_plate'] || '') + (a['buyer_name'] || '')).toLowerCase().includes(this.keyword.toLowerCase())).filter(a => (
      (new Date(a['date']) >= new Date(new Date(this.datestart).getTime() - 57600000) && new Date(a['date']) <= new Date(new Date(this.dateend).getTime() + 28800000))
    ))
  }
}
